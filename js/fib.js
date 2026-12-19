// Iteratif: Theta(n) waktu, O(1) ruang
function fibIter(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) { const t = a + b; a = b; b = t; }
  return a;
}

// Rekursif naif: T(n) = T(n-1) + T(n-2) + Theta(1) -> Theta(phi^n), ruang O(n)
function fibRec(n) {
  return n < 2 ? n : fibRec(n - 1) + fibRec(n - 2);
}

// Iteratif BigInt: hanya untuk uji iteratif-saja (n besar), dilabeli terpisah di laporan
function fibIterBig(n) {
  let a = 0n, b = 1n;
  for (let i = 0; i < n; i++) { const t = a + b; a = b; b = t; }
  return a;
}

// Menghitung jumlah panggilan rekursif yang SEBENARNYA (untuk dicocokkan dengan C(n) teoretis)
function countCallsRec(n) {
  let c = 0;
  (function f(k) { c++; if (k >= 2) { f(k - 1); f(k - 2); } })(n);
  return c;
}
