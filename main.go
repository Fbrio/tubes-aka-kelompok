//go:build js && wasm

// Pengukur waktu dan jembatan agar fungsi Go bisa dipanggil halaman web.
package main

import (
	"slices"
	"syscall/js"
	"time"
)

var sink uint64 // menampung hasil agar pemanggilan tidak dibuang compiler

// Median 5 percobaan (ms); n kecil diulang sampai total >= 50 ms
func ukur(alg string, n int) float64 {
	pakai := func() {
		switch alg {
		case "iter":
			sink += fibIter(n)
		case "rec":
			sink += fibRec(n)
		default:
			sink += uint64(fibBig(n).BitLen())
		}
	}
	reps := 1
	jalan := func() time.Duration {
		t := time.Now()
		for range reps {
			pakai()
		}
		return time.Since(t)
	}
	pakai() // pemanasan
	for jalan() < 50*time.Millisecond && reps < 1<<24 {
		reps *= 2
	}
	var h []float64
	for range 5 {
		h = append(h, float64(jalan().Nanoseconds())/float64(reps)/1e6)
	}
	slices.Sort(h)
	return h[2]
}

func ekspor(nama string, f func(a []js.Value) any) {
	js.Global().Set(nama, js.FuncOf(func(_ js.Value, a []js.Value) any { return f(a) }))
}

func main() {
	ekspor("ukur", func(a []js.Value) any { return ukur(a[0].String(), a[1].Int()) })
	ekspor("fibIter", func(a []js.Value) any { return float64(fibIter(a[0].Int())) })
	ekspor("fibBig", func(a []js.Value) any { return fibBig(a[0].Int()).String() })
	ekspor("nStar", func(a []js.Value) any { return nStar(a[0].Float()) })
	ekspor("rate", func(a []js.Value) any { return rate(a[0].Float(), a[1].Float(), a[2].Float()) })
	ekspor("tau", func(a []js.Value) any { return tau(a[0].Float()) })
	ekspor("callsRec", func(a []js.Value) any { return float64(callsRec(a[0].Int())) })
	select {} // tetap hidup agar fungsi bisa dipanggil
}
