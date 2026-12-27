let _worker = null;
// alg: 'iter' | 'rec' | 'big'. Panggil berurutan dengan await.
function ukurDiWorker(alg, n) {
  _worker ??= new Worker('js/worker.js');
  return new Promise((resolve, reject) => {
    _worker.onmessage = e => e.data.galat ? reject(new Error(e.data.galat)) : resolve(e.data);
    _worker.onerror = reject;
    _worker.postMessage({ alg, n });
  });
}
