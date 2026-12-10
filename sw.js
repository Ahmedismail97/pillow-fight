const C="pf4-v9",CORE=["./","index.html","config.js","manifest.webmanifest","logo.jpg","icon-32.png","icon-192.png","icon-180.png","cards/half.jpg","cards/kitchen.jpg","cards/amputee.jpg","cards/jackpot.jpg","cards/silent.jpg","cards/2v1.jpg","cards/replay.jpg","cards/lava.jpg","cards/freeze.jpg","cards/pickpocket.jpg","cards/friendly.jpg","cards/blackmagic.jpg","cards/boss.jpg","cards/heist.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET")return;
  if(u.origin===location.origin){ // network first, fall back to cache
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
  }else if(/gstatic\.com\/firebasejs|fonts\.(googleapis|gstatic)\.com/.test(u.href)){ // cache first for libraries and fonts
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));
  }
});
