// On-device Quran speech recognition: tarteel-ai/whisper-base-ar-quran (ONNX export "iqbalaesthetic/Basira", Apache-2.0)
let pipeline=null;
async function lib(){ if(pipeline) return; const T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js'); T.env.allowLocalModels=false; pipeline=T.pipeline; }
let asr = null, loading = null;
const MODEL = 'iqbalaesthetic/Basira';
async function load() {
  if (asr) return asr;
  if (loading) return loading;
  const prog = {};
  const cb = p => {
    if (p.status === 'progress' && p.file) { prog[p.file] = [p.loaded || 0, p.total || 0];
      let l = 0, t = 0; for (const k in prog) { l += prog[k][0]; t += prog[k][1]; }
      self.postMessage({ type: 'progress', loaded: l, total: t }); }
  };
  loading = (async () => {
    try { await lib(); asr = await pipeline('automatic-speech-recognition', MODEL, { device: 'wasm', dtype: 'q8', progress_callback: cb }); }
    catch (e) { loading = null; throw e; }
    return asr;
  })();
  return loading;
}
self.onmessage = async e => {
  const m = e.data;
  try {
    if (m.type === 'load') { await load(); self.postMessage({ type: 'ready' }); }
    else if (m.type === 'run') {
      const a = await load();
      const out = await a(m.audio, { language: 'arabic', task: 'transcribe', chunk_length_s: 0 });
      self.postMessage({ type: 'text', id: m.id, text: (out && out.text) || '' });
    }
  } catch (err) { self.postMessage({ type: 'error', id: m.id, message: String(err && err.message || err) }); }
};
