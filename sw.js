const V="mates-v202612090030";const CORE=["./","./index.html","./motor.js","./gens-num.js","./gens-marc.js","./gens-fra.js","./gens-geo.js","./gens-alg.js","./gens-extra.js","./gens-formats.js","./gens-real.js","./gens-geo2.js","./gens-2eso.js","./gens-more.js","./unitats.js","./widgets.js","./app.js","./fitxes.html","./fitxes/v1/gens-2eso.js","./fitxes/v1/gens-alg.js","./fitxes/v1/gens-extra.js","./fitxes/v1/gens-formats.js","./fitxes/v1/gens-fra.js","./fitxes/v1/gens-geo.js","./fitxes/v1/gens-geo2.js","./fitxes/v1/gens-marc.js","./fitxes/v1/gens-num.js","./fitxes/v1/gens-real.js","./fitxes/v1/motor.js","./fitxes/v1/unitats.js","./fitxes/v1/widgets.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // Xarxa primer per a la pàgina i el codi (així les novetats arriben de seguida); memòria cau si no hi ha connexió.
  if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")||u.pathname.endsWith(".js")){
    e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{const c=res.clone();caches.open(V).then(ca=>ca.put(r.mode==="navigate"?"./index.html":r,c));return res;}).catch(()=>caches.match(r.mode==="navigate"?"./index.html":r)));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c));}return res;})));});
