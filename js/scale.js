const PHI = (1 + Math.sqrt(5)) / 2;

// n* = ln(sqrt(5)*P) / ln(phi)   (dari pendekatan Binet F(n) ~ phi^n / sqrt(5))
const nStar = P => Math.log(Math.sqrt(5) * P) / Math.log(PHI);

// laju pertumbuhan tahunan majemuk dari dua titik data
const rate = (p0, p1, dt) => Math.pow(p1 / p0, 1 / dt) - 1;

// tau = ln(phi) / ln(1+r)  -> berapa tahun penduduk tumbuh x phi (1 "langkah Fibonacci")
const tau = r => Math.log(PHI) / Math.log(1 + r);

// jumlah panggilan rekursif teoretis C(n) = 2*F(n+1) - 1 (aman untuk n <= 77)
const callsRec = n => 2 * fibIter(n + 1) - 1;
