const SHELL='quran-shell-v2', DATA='quran-data-v1';
const SHELLFILES=['./','index.html','manifest.json'];
const CORE=["./", "index.html", "fonts.css", "manifest.json", "meta.json", "ix.json", "zlinks.json", "icon-192.png", "apple-touch-icon.png", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/noto-naskh-arabic-arabic-400-normal.woff2", "fonts/noto-naskh-arabic-arabic-600-normal.woff2", "fonts/noto-naskh-arabic-arabic-700-normal.woff2", "fonts/noto-nastaliq-urdu-arabic-400-normal.woff2", "fonts/noto-nastaliq-urdu-arabic-600-normal.woff2"];
const ALL=["abwab.json", "asma.json", "c/00.json", "c/01.json", "c/02.json", "c/03.json", "c/04.json", "c/05.json", "c/06.json", "c/07.json", "c/08.json", "c/09.json", "c/10.json", "c/11.json", "c/12.json", "c/13.json", "c/14.json", "c/15.json", "c/16.json", "c/17.json", "c/18.json", "c/19.json", "c/20.json", "c/21.json", "c/22.json", "c/23.json", "c/24.json", "c/25.json", "c/26.json", "c/27.json", "c/28.json", "c/29.json", "c/30.json", "huruf.json", "icon-512.png", "icon-maskable.png", "img/00.webp", "img/01.webp", "img/02.webp", "img/03.webp", "img/04.webp", "img/05.webp", "img/06.webp", "img/07.webp", "img/08.webp", "img/09.webp", "img/10.webp", "img/11.webp", "img/12.webp", "img/13.webp", "img/14.webp", "img/15.webp", "img/16.webp", "img/17.webp", "img/18.webp", "img/19.webp", "img/20.webp", "img/21.webp", "img/22.webp", "img/23.webp", "img/24.webp", "img/25.webp", "img/26.webp", "img/27.webp", "img/28.webp", "img/29.webp", "img/30.webp", "img/z.webp", "img/z613.png", "img/z614.png", "img/z615.png", "img/z616.png", "img/z617.png", "img/z618.png", "img/z619.png", "img/z620.png", "img/z621.png", "img/z622.png", "img/z623.png", "img/z624.png", "img/z625.png", "img/z626.png", "img/z627.png", "img/z628.png", "img/z629.png", "img/z630.png", "img/z631.png", "img/z632.png", "img/z633.png", "img/z634.png", "img/z635.png", "img/z636.png", "img/z637.png", "img/z638.png", "img/z639.png", "img/z640.png", "img/z641.png", "img/z642.png", "img/z643.png", "img/z644.png", "img/z645.png", "img/z646.png", "img/z647.png", "img/z648.png", "img/z649.png", "img/z650.png", "img/z651.png", "img/z652.png", "img/z653.png", "img/z654.png", "img/z655.png", "img/z656.png", "img/z657.png", "img/z658.png", "img/z659.png", "img/z660.png", "img/z661.png", "img/z662.png", "img/z663.png", "img/z664.png", "img/z665.png", "img/z666.png", "img/z667.png", "img/z668.png", "img/z669.png", "img/z670.png", "img/z671.png", "img/z672.png", "img/z673.png", "img/z674.png", "img/z675.png", "img/z676.png", "img/z677.png", "img/z678.png", "img/z679.png", "img/z680.png", "terms.json"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const sh=await caches.open(SHELL);await sh.addAll(SHELLFILES.map(u=>new Request(u,{cache:'reload'})));
  const d=await caches.open(DATA);for(const f of CORE){if(!SHELLFILES.includes(f)&&!(await d.match(f))){try{await d.add(f)}catch(x){}}}
  await self.skipWaiting();})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  const isShell=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/manifest.json');
  e.respondWith((async()=>{
    const key=u.pathname.endsWith('/')?'./':e.request;
    const c=await caches.open(isShell?SHELL:DATA);
    const hit=await c.match(key,{ignoreSearch:true}); if(hit)return hit;
    try{const r=await fetch(e.request); if(r.ok)c.put(e.request,r.clone()); return r}
    catch(err){return (await caches.match('index.html'))||Response.error()}
  })());
});
self.addEventListener('message',e=>{
  if(e.data!=='download-all')return;
  const port=e.ports[0];
  e.waitUntil((async()=>{
    const c=await caches.open(DATA); let done=0,fail=0;
    for(const f of ALL){
      try{ if(!(await c.match(f))){const r=await fetch(f); if(r.ok)await c.put(f,r); else fail++;} }catch(x){fail++}
      done++; if(port)port.postMessage({done,total:ALL.length,fail});
    }
  })());
});
