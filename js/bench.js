let sink = 0; // menampung hasil agar mesin JS tidak membuang pemanggilan (dead-code elimination)

// Median dari beberapa percobaan; n kecil diulang banyak kali agar total >= ~50 ms
function medianTime(fn, n, trials = 5, minTotalMs = 50) {
  const pakai = () => {
    const r = fn(n);
    sink = (sink + (typeof r === 'bigint' ? Number(r & 0xFFFFn) : r)) % 1000003;
  };
  pakai(); // warm-up
  let reps = 1, total;
  for (;;) {
    const t0 = performance.now();
    for (let i = 0; i < reps; i++) pakai();
    total = performance.now() - t0;
    if (total >= minTotalMs || reps >= 1e7) break;
    reps *= 2;
  }
  const hasil = [total / reps];
  if (total > 500) trials = Math.min(trials, 3); // n besar sudah lambat
  for (let t = 1; t < trials; t++) {
    const t0 = performance.now();
    for (let i = 0; i < reps; i++) pakai();
    hasil.push((performance.now() - t0) / reps);
  }
  hasil.sort((a, b) => a - b);
  return hasil[Math.floor(hasil.length / 2)]; // median, hasil dalam ms
}

// Worker dibuat dari Blob supaya UI tidak hang saat fib(40) dan tetap jalan saat file dibuka langsung
function workerSource() {
  return `
    let sink = 0;
    ${fibIter.toString()}
    ${fibRec.toString()}
    ${fibIterBig.toString()}
    ${medianTime.toString()}
    onmessage = e => {
      const { alg, n, trials } = e.data;
      const fn = alg === 'iter' ? fibIter : alg === 'rec' ? fibRec : fibIterBig;
      postMessage({ alg, n, ms: medianTime(fn, n, trials) });
    };`;
}

let _worker = null;
// alg: 'iter' | 'rec' | 'big'. Panggil BERURUTAN dengan await (satu pekerjaan sekali jalan).
function ukurDiWorker(alg, n, trials = 5) {
  if (!_worker) {
    _worker = new Worker(URL.createObjectURL(new Blob([workerSource()], { type: 'text/javascript' })));
  }
  return new Promise((resolve, reject) => {
    _worker.onmessage = e => resolve(e.data);
    _worker.onerror = reject;
    _worker.postMessage({ alg, n, trials });
  });
}
