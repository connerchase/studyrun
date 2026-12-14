/* StudyRun offline cache: the app opens with no connection once it has loaded once. */
const C="studyrun-v3",CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const LIB="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",LIBS=[LIB+"pdf.min.js",LIB+"pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).then(()=>Promise.all(LIBS.map(u=>fetch(u,{mode:"cors"}).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{}))))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put("index.html",cp));}return res;}).catch(()=>caches.match("index.html").then(x=>x||caches.match("./"))));return;}
  if(r.url.startsWith(LIB)){e.respondWith(caches.match(r.url).then(x=>x||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r.url,cp));return res;})));return;}
  if(new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})));
});
