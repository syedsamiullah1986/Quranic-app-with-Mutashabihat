const SHELL='quran-shell-v220', DATA='quran-data-v2';
const DATAREV = '39';
const SHELLFILES=['./','index.html','manifest.json'];
const CORE=["./", "index.html", "fonts.css", "manifest.json", "meta.json", "ix.json", "zlinks.json", "icon-192.png", "apple-touch-icon.png", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/noto-naskh-arabic-arabic-400-normal.woff2", "fonts/noto-naskh-arabic-arabic-600-normal.woff2", "fonts/noto-naskh-arabic-arabic-700-normal.woff2", "fonts/noto-nastaliq-urdu-arabic-400-normal.woff2", "fonts/noto-nastaliq-urdu-arabic-600-normal.woff2"];
const EN_ALL=["en/kanz.json", "en/z.json", "en/mean.json", "en/terms.json", "en/c/00.json", "en/c/01.json", "en/c/02.json", "en/c/03.json", "en/c/04.json", "en/c/05.json", "en/c/06.json", "en/c/07.json", "en/c/08.json", "en/c/09.json", "en/c/10.json", "en/c/11.json", "en/c/12.json", "en/c/13.json", "en/c/14.json", "en/c/15.json", "en/c/16.json", "en/c/17.json", "en/c/18.json", "en/c/19.json", "en/c/20.json", "en/c/21.json", "en/c/22.json", "en/c/23.json", "en/c/24.json", "en/c/25.json", "en/c/26.json", "en/c/27.json", "en/c/28.json", "en/c/29.json", "en/c/30.json", "en/n/00.json", "en/n/01.json", "en/n/02.json", "en/n/03.json", "en/n/04.json", "en/n/05.json", "en/n/06.json", "en/n/07.json", "en/n/08.json", "en/n/09.json", "en/n/10.json", "en/n/11.json", "en/n/12.json", "en/n/13.json", "en/n/14.json", "en/n/15.json", "en/n/16.json", "en/n/17.json", "en/n/18.json", "en/n/19.json", "en/n/20.json", "en/n/21.json", "en/n/22.json", "en/n/23.json", "en/n/24.json", "en/n/25.json", "en/n/26.json", "en/n/27.json", "en/n/28.json", "en/n/29.json", "en/n/30.json"];
const ALL=["learn.json", "abwab.json", "asma.json", "c/00.json", "c/01.json", "c/02.json", "c/03.json", "c/04.json", "c/05.json", "c/06.json", "c/07.json", "c/08.json", "c/09.json", "c/10.json", "c/11.json", "c/12.json", "c/13.json", "c/14.json", "c/15.json", "c/16.json", "c/17.json", "c/18.json", "c/19.json", "c/20.json", "c/21.json", "c/22.json", "c/23.json", "c/24.json", "c/25.json", "c/26.json", "c/27.json", "c/28.json", "c/29.json", "c/30.json", "huruf.json", "icon-512.png", "icon-maskable.png", "img/00.webp", "img/01.webp", "img/02.webp", "img/03.webp", "img/04.webp", "img/05.webp", "img/06.webp", "img/07.webp", "img/08.webp", "img/09.webp", "img/10.webp", "img/11.webp", "img/12.webp", "img/13.webp", "img/14.webp", "img/15.webp", "img/16.webp", "img/17.webp", "img/18.webp", "img/19.webp", "img/20.webp", "img/21.webp", "img/22.webp", "img/23.webp", "img/24.webp", "img/25.webp", "img/26.webp", "img/27.webp", "img/28.webp", "img/29.webp", "img/30.webp", "img/z.webp", "img/z613.png", "img/z614.png", "img/z615.png", "img/z616.png", "img/z617.png", "img/z618.png", "img/z619.png", "img/z620.png", "img/z621.png", "img/z622.png", "img/z623.png", "img/z624.png", "img/z625.png", "img/z626.png", "img/z627.png", "img/z628.png", "img/z629.png", "img/z630.png", "img/z631.png", "img/z632.png", "img/z633.png", "img/z634.png", "img/z635.png", "img/z636.png", "img/z637.png", "img/z638.png", "img/z639.png", "img/z640.png", "img/z641.png", "img/z642.png", "img/z643.png", "img/z644.png", "img/z645.png", "img/z646.png", "img/z647.png", "img/z648.png", "img/z649.png", "img/z650.png", "img/z651.png", "img/z652.png", "img/z653.png", "img/z654.png", "img/z655.png", "img/z656.png", "img/z657.png", "img/z658.png", "img/z659.png", "img/z660.png", "img/z661.png", "img/z662.png", "img/z663.png", "img/z664.png", "img/z665.png", "img/z666.png", "img/z667.png", "img/z668.png", "img/z669.png", "img/z670.png", "img/z671.png", "img/z672.png", "img/z673.png", "img/z674.png", "img/z675.png", "img/z676.png", "img/z677.png", "img/z678.png", "img/z679.png", "img/z680.png", "terms.json", "fonts/indopak.woff2", "icon-1024.png", "apple-touch-icon-1024.png", "favicon.png", "search1.json", "rafi.json", "jal.json"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const sh=await caches.open(SHELL);await sh.addAll(SHELLFILES.map(u=>new Request(u,{cache:'reload'})));
  const d=await caches.open(DATA);for(const f of CORE){if(!SHELLFILES.includes(f)&&!(await caches.match(f))){try{await d.add(f)}catch(x){}}}
  await self.skipWaiting();})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();const d=await caches.open(DATA);
  for(const k of ks){if(k===SHELL||k===DATA||k==='quran-audio')continue;
    if(!k.startsWith('quran-shell')){const old=await caches.open(k);for(const r of await old.keys()){if(r.url.includes('/c/'))continue;if(!(await d.match(r)))await d.put(r,await old.match(r))}}
    await caches.delete(k)}
  // word-position data changed: drop old copies so they are downloaded again
  const mark=await d.match('__datarev');const rev=mark?await mark.text():'';
  if(rev!==DATAREV){for(const r of await d.keys()){if(r.url.includes('/c/')||r.url.endsWith('terms.json')||r.url.endsWith('abwab.json')||r.url.endsWith('rafi.json'))await d.delete(r)}await d.put('__datarev',new Response(DATAREV))}
  await self.clients.claim()})())});
function coi(r){try{const p=new URL(r.url||'x:/').pathname;if(r.type==='opaque'||!(p.endsWith('/')||p.endsWith('.html')||p.endsWith('/asr.js')))return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})}catch(x){return r}}
function timeout(ms){return new Promise((_,rej)=>setTimeout(()=>rej(new Error('t')),ms))}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  const p=u.pathname,isShell=p.endsWith('/')||p.endsWith('/index.html')||p.endsWith('/manifest.json')||p.endsWith('/fonts.css')||p.endsWith('/meta.json')||p.endsWith('/ztext.json')||p.endsWith('/terms.json')||p.endsWith('/learn.json')||p.endsWith('/asr.js');
  if(isShell){ // network first: always get the newest app when online
    e.respondWith((async()=>{const c=await caches.open(SHELL);const key=p.endsWith('/')?'./':e.request;
      const net=fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok)c.put(key,r.clone());return coi(r)});
      try{const r=await Promise.race([net,timeout(6000)]);if(r.ok)return r;throw 0}
      catch(x){const old=(await c.match(key,{ignoreSearch:true}))||(await caches.match(e.request,{ignoreSearch:true}))||(await c.match('./'))||(await c.match('index.html'));
        if(old)return coi(old);
        // nothing saved: keep waiting for the network instead of showing an error page
        try{return await net}catch(y){try{return await fetch(e.request)}catch(z){return new Response('<meta charset=utf-8><body style="font:18px sans-serif;text-align:center;padding:3em;direction:rtl">انٹرنیٹ دستیاب نہیں۔ دوبارہ کوشش کریں۔<br><br><button onclick="location.reload()" style="font-size:18px;padding:.5em 1.5em">دوبارہ لوڈ کریں</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}}}})());
    return}
  e.respondWith((async()=>{
    const hit=await caches.match(e.request,{ignoreSearch:true}); if(hit)return hit;
    try{const r=await fetch(e.request); if(r.ok)(await caches.open(DATA)).put(e.request,r.clone()); return r}
    catch(err){return Response.error()}
  })());
});
self.addEventListener('message',e=>{
  if(e.data!=='download-all'&&e.data!=='download-all-en')return;
  const LIST=e.data==='download-all-en'?ALL.concat(EN_ALL):ALL;
  const port=e.ports[0];
  e.waitUntil((async()=>{
    const c=await caches.open(DATA);const missing=[];
    for(const f of LIST){if(!(await caches.match(f)))missing.push(f)}
    let done=0,fail=0;if(port)port.postMessage({done:0,total:missing.length,fail:0});
    for(const f of missing){
      try{const r=await fetch(f,{cache:'no-cache'}); if(r.ok)await c.put(f,r); else fail++;}catch(x){fail++}
      done++; if(port)port.postMessage({done,total:missing.length,fail});
    }
  })());
});
