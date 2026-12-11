const V="sheet-v10";
const CORE=["./","index.html","spells.json","creatures.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET")return;
  // network first for the page so updates arrive when online; cache for everything when offline
  const same=new URL(e.request.url).origin==location.origin;
  e.respondWith(fetch(e.request,same?{cache:"no-cache"}:{}).then(r=>{if(r.ok||r.type=="opaque"){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
