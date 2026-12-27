// Menjalankan benchmark Go di thread terpisah agar halaman tidak macet
importScripts('wasm_exec.js');
const go = new Go();
const siap = WebAssembly.instantiateStreaming(fetch('../main.wasm'), go.importObject)
  .then(r => { go.run(r.instance); });
onmessage = async e => {
  try {
    await siap;
    postMessage({ ms: ukur(e.data.alg, e.data.n) });
  } catch (err) {
    postMessage({ galat: String(err) });
  }
};
