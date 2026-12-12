// On-device Quran speech recognition (Whisper fine-tuned on Quran recitation by Tarteel AI, Apache-2.0)
//  fast:     omartariq612/whisper-tiny-ar-quran-onnx  (tarteel-ai/whisper-tiny-ar-quran)
//  accurate: iqbalaesthetic/Basira                    (tarteel-ai/whisper-base-ar-quran)
let T = null;
async function lib() {
  if (T) return T;
  T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js');
  T.env.allowLocalModels = false;
  try { if (self.crossOriginIsolated) T.env.backends.onnx.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 2); } catch (e) {}
  return T;
}
const MODELS = { fast: 'omartariq612/whisper-tiny-ar-quran-onnx', acc: 'iqbalaesthetic/Basira' };
let asr = null, cur = null, loading = null;
async function load(which) {
  which = MODELS[which] ? which : 'fast';
  if (asr && cur === which) return asr;
  if (loading && cur === which) return loading;
  cur = which; asr = null;
  const prog = {};
  const cb = p => {
    if (p.status === 'progress' && p.file) { prog[p.file] = [p.loaded || 0, p.total || 0];
      let l = 0, t = 0; for (const k in prog) { l += prog[k][0]; t += prog[k][1]; }
      self.postMessage({ type: 'progress', loaded: l, total: t }); }
  };
  loading = (async () => {
    try { const L = await lib(); asr = await L.pipeline('automatic-speech-recognition', MODELS[which], { device: 'wasm', dtype: 'q8', progress_callback: cb }); }
    catch (e) { loading = null; cur = null; throw e; }
    return asr;
  })();
  return loading;
}
self.onmessage = async e => {
  const m = e.data;
  try {
    if (m.type === 'load') { await load(m.model); self.postMessage({ type: 'ready', threads: (T && T.env.backends.onnx.wasm.numThreads) || 1, coi: !!self.crossOriginIsolated }); }
    else if (m.type === 'run') {
      const a = await load(m.model);
      const out = await a(m.audio, { max_new_tokens: 128 });
      self.postMessage({ type: 'text', id: m.id, text: (out && out.text) || '' });
    }
  } catch (err) { self.postMessage({ type: 'error', id: m.id, message: String(err && err.message || err) }); }
};
