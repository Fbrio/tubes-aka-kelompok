// Algoritma dan rumus skala (Go murni, bisa diuji dengan `go test`).
package main

import (
	"math"
	"math/big"
)

// Iteratif: Theta(n) waktu, O(1) ruang
func fibIter(n int) uint64 {
	var a, b uint64 = 0, 1
	for range n {
		a, b = b, a+b
	}
	return a
}

// Rekursif naif: Theta(phi^n) waktu, O(n) ruang
func fibRec(n int) uint64 {
	if n < 2 {
		return uint64(n)
	}
	return fibRec(n-1) + fibRec(n-2)
}

// Iteratif math/big untuk n besar
func fibBig(n int) *big.Int {
	a, b := big.NewInt(0), big.NewInt(1)
	for range n {
		a.Add(a, b)
		a, b = b, a
	}
	return a
}

// n* = indeks Fibonacci yang setara jumlah penduduk p
func nStar(p float64) float64 { return math.Log(math.Sqrt(5)*p) / math.Log(math.Phi) }

// laju pertumbuhan tahunan majemuk
func rate(p0, p1, dt float64) float64 { return math.Pow(p1/p0, 1/dt) - 1 }

// tahun pertumbuhan yang setara satu langkah Fibonacci
func tau(r float64) float64 { return math.Log(math.Phi) / math.Log(1+r) }

// jumlah panggilan rekursif teoretis C(n) = 2*F(n+1) - 1
func callsRec(n int) uint64 { return 2*fibIter(n+1) - 1 }
