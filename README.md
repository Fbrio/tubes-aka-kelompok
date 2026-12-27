# Fibonacci Iteratif vs Rekursif: Skala Setara dengan Penduduk Kota Bandung

Tugas Besar Analisis Kompleksitas Algoritma
Kelas IF-49-11 (REG11), Dosen: OAS

**Situs:** https://fbrio.github.io/tubes-aka-kelompok/

## Anggota
- Reinold Efrat Ohena Haluk
- M Febrio Lasmana
- Kevin Yudha Darinding

## Topik
Membandingkan efisiensi Fibonacci iteratif Θ(n) dan rekursif Θ(φⁿ), serta membandingkan pertumbuhan model Fibonacci dengan data penduduk Kota Bandung (BPS).

## Pembeda
1. Indeks Fibonacci yang setara jumlah penduduk (n*).
2. Lama pertumbuhan penduduk yang setara dengan satu langkah Fibonacci (τ).
3. Ukuran input uji acuan (n = 33) diturunkan dari n*.

## Fitur Aplikasi
- Pilihan algoritma: iteratif, rekursif, atau keduanya
- Ukuran input (n) ditentukan pengguna
- Tabel perbandingan running time
- Grafik running time (linear dan logaritmik)
- Panel skala setara dan unduh hasil CSV

## Teknologi
Algoritma, rumus skala, dan pengukur waktu ditulis dalam Go, lalu dikompilasi ke WebAssembly. Tampilan memakai HTML, JavaScript, dan Chart.js.

## Struktur
| File | Isi |
|---|---|
| `fib.go` | Algoritma Fibonacci dan rumus skala |
| `main.go` | Pengukur waktu dan jembatan ke halaman web |
| `fib_test.go` | Pengujian |
| `index.html`, `js/` | Tampilan dan Web Worker |
| `data/` | Data penduduk |
| `Result/` | Hasil uji (CSV) |
| `docs/` | Analisis dan tangkapan layar |

## Membangun ulang (PowerShell)
```powershell
$env:GOOS="js"; $env:GOARCH="wasm"
go build -o main.wasm
Copy-Item "$(go env GOROOT)\lib\wasm\wasm_exec.js" js\
Remove-Item Env:GOOS, Env:GOARCH
go test
```
Untuk Go 1.23 ke bawah, ganti `lib\wasm` dengan `misc\wasm`.

Situs harus dibuka lewat server web (misalnya GitHub Pages), bukan dengan membuka `index.html` langsung.

## Hasil singkat
Pada n = 33, rekursif sekitar 800 ribu kali lebih lambat daripada iteratif. Selengkapnya di [docs/analisis.md](docs/analisis.md).

Tautan Situs : 
https://fbrio.github.io/tubes-aka-kelompok/
