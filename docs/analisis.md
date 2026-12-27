# Analisis Fibonacci Iteratif vs Rekursif

## 1. Analisis teoretis
Ukuran input: n (indeks Fibonacci). Operasi dasar: penjumlahan.

**Iteratif.** Loop berjalan n kali dengan satu penjumlahan per putaran:
C(n) = Σ(i=0..n−1) 1 = n ∈ Θ(n). Ruang tambahan O(1).

**Rekursif.** A(n) = A(n−1) + A(n−2) + 1 untuk n > 1, dengan A(0) = A(1) = 0.
Ini relasi rekurensi linier non-homogen dengan b = 1 dan p(n) = 1.
Persamaan karakteristik: (r² − r − 1)(r − 1) = 0, akarnya φ, ψ = 1 − φ, dan 1.
Dengan nilai awal diperoleh A(n) = F(n+1) − 1 ∈ Θ(φⁿ).
Jumlah panggilan fungsi: C(n) = 2·F(n+1) − 1. O(2ⁿ) juga benar, tetapi bukan batas ketat.
Ruang O(n) karena kedalaman stack rekursi.

Tidak ada best case atau worst case menurut susunan data, karena untuk n tertentu jumlah operasinya selalu sama. Pada pengujian, "skenario terbaik" adalah n ≤ 1 (kasus basis) dan "terburuk" adalah n = 40 (batas aplikasi).

## 2. Implementasi dan lingkungan uji
Algoritma dan pengukur waktu ditulis dalam Go 1.22.2, dikompilasi ke WebAssembly, dan dijalankan di browser. Tampilan memakai HTML dan JavaScript.

AMD Ryzen 5 7535HS (3,30 GHz), RAM 8 GB, Windows 11 Home 26H2 (build 26300.10251), Google Chrome 159.0.8154.110 64-bit.

## 3. Hasil (median 3 sesi)
| n | Iteratif (ns) | Rekursif (ms) | Rasio rek/iter | C(n) |
|---:|---:|---:|---:|---:|
| 1 | 8,43 | 0,0000122 | 1 | 1 |
| 5 | 14,42 | 0,0000772 | 5 | 15 |
| 10 | 22,15 | 0,000734 | 33 | 177 |
| 20 | 38,24 | 0,0893 | 2.334 | 21.891 |
| 30 | 55,60 | 10,98 | 197.395 | 2.692.537 |
| 33 | 58,27 | 46,50 | 798.015 | 11.405.773 |
| 35 | 63,04 | 121,9 | 1.933.752 | 29.860.703 |
| 40 | 69,05 | 1.355 | 19.624.628 | 331.160.281 |

## 4. Teori dibandingkan hasil
- **Rekursif.** Pencocokan eksponensial untuk n = 15–40 menghasilkan basis **1,6182** (R² = 0,999997), sedangkan φ = 1,6180. Waktu per panggilan stabil sekitar 4,05–4,16 ns untuk n ≥ 10, sehingga waktu sebanding dengan C(n).
- **Iteratif.** Pencocokan linier untuk n = 5–40 menghasilkan waktu ≈ 6,21 + 1,60·n ns (R² = 0,998), sesuai Θ(n). Konstanta 6,21 ns diduga berasal dari biaya pemanggilan fungsi.
- **Perbandingan.** Pada n = 1 keduanya setara secara praktis. Selisihnya membesar secara eksponensial: pada n = 33 (acuan data) rekursif sekitar 800 ribu kali lebih lambat.
- **Ekstrapolasi.** Rekursif untuk n = 50 diperkirakan sekitar 167 detik. Ini perhitungan, bukan hasil uji.

## 5. Iteratif dengan n besar (math/big, 1 sesi)
| n | 50 | 100 | 500 | 1.000 | 5.000 | 10.000 |
|---|---:|---:|---:|---:|---:|---:|
| Waktu (ms) | 0,0023 | 0,0041 | 0,0195 | 0,0488 | 0,439 | 1,600 |

Dari n = 1.000 ke 10.000 (10 kali), waktu naik sekitar 33 kali, lebih cepat daripada linier. Penyebab yang sesuai teori: panjang bit F(n) sebanding dengan n, sehingga satu penjumlahan bilangan besar tidak lagi berbiaya konstan dan biaya bit totalnya O(n²). Hasil ini tidak dibandingkan langsung dengan uji uint64.

## 6. Skala Setara dengan penduduk Kota Bandung
n* = ln(√5·P)/ln φ dan τ = ln φ / ln(1+r).

| Tahun | Penduduk | Jenis data | n* | τ dari data sebelumnya (tahun) |
|---|---:|---|---:|---:|
| 2010 | 2.394.873 | Sensus | 32,20 | – |
| 2015 | 2.480.615 | SUPAS | 32,27 | 68,4 |
| 2020 | 2.444.160 | Sensus | 32,24 | tidak terdefinisi |
| 2021 | 2.452.940 | Proyeksi interim | 32,25 | 134,2 |
| 2022 | 2.484.148 | Proyeksi | 32,27 | 38,1 |
| 2023 | 2.506.603 | Proyeksi | 32,29 | 53,5 |

- n* hampir tidak berubah (32,20–32,29) karena bersifat logaritmik terhadap P. Semua tahun berada di antara F(32) dan F(33), sehingga n = 33 dipakai sebagai input acuan.
- τ sangat sensitif karena laju r kecil. Untuk 2010–2023 secara keseluruhan, τ ≈ 137 tahun.
- Penurunan 2015–2020 membandingkan dua jenis data berbeda (SUPAS dan sensus), jadi tidak disimpulkan penyebabnya.

## 7. Keterbatasan
- Waktu yang diukur adalah waktu WebAssembly di browser, bukan program Go native.
- Waktu iteratif hanya puluhan nanodetik, sehingga peka terhadap ketelitian timer dan optimasi browser.
- Pengujian hanya pada satu laptop dan satu browser.
- Fibonacci bukan model penduduk. Skala ini hanya ilustrasi pertumbuhan eksponensial dibandingkan laju nyata.

## 8. Kesimpulan
Versi iteratif jauh lebih efisien, yaitu Θ(n) waktu dan O(1) ruang, dibandingkan Θ(φⁿ) waktu dan O(n) ruang pada rekursif. Hasil uji sesuai dengan teori.
