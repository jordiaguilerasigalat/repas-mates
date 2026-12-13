const V="mates-v202612131014";const CORE=["./","./index.html","./motor.js","./gens-num.js","./gens-marc.js","./gens-fra.js","./gens-geo.js","./gens-alg.js","./gens-extra.js","./gens-formats.js","./gens-real.js","./gens-geo2.js","./gens-2eso.js","./gens-more.js","./gens-aud3.js","./gens-aud4.js","./gens-cur.js","./unitats.js","./widgets.js","./ext.js","./app.js","./examen.js","./premis.js","./calendari.js","./examen.html","./quinzet.js","./fitxes.html","./fitxes-b.html","./classe.html","./respon.js","./equiv.js","./borrador.js","./fitxes/v2/motor.js","./fitxes/v2/gens-num.js","./fitxes/v2/gens-marc.js","./fitxes/v2/gens-fra.js","./fitxes/v2/gens-geo.js","./fitxes/v2/gens-alg.js","./fitxes/v2/gens-extra.js","./fitxes/v2/gens-formats.js","./fitxes/v2/gens-real.js","./fitxes/v2/gens-geo2.js","./fitxes/v2/gens-2eso.js","./fitxes/v2/gens-more.js","./fitxes/v2/unitats.js","./fitxes/v2/widgets.js","./fitxes/v1/gens-2eso.js","./fitxes/v1/gens-alg.js","./fitxes/v1/gens-extra.js","./fitxes/v1/gens-formats.js","./fitxes/v1/gens-fra.js","./fitxes/v1/gens-geo.js","./fitxes/v1/gens-geo2.js","./fitxes/v1/gens-marc.js","./fitxes/v1/gens-num.js","./fitxes/v1/gens-real.js","./fitxes/v1/motor.js","./fitxes/v1/unitats.js","./fitxes/v1/widgets.js","./visites.js","./seguiment.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
// Instal·la amb còpies acabades de baixar (no les de la memòria del navegador).
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Xarxa primer per a les pàgines i el codi (així les novetats arriben de seguida). Si la xarxa no contesta
// en 4 s (cobertura dolenta al mòbil) o no n'hi ha, es fa servir la còpia guardada.
const net=(r,key,nav)=>new Promise((ok,ko)=>{let fet=false;const t=setTimeout(()=>{if(!fet)caches.match(key).then(m=>{if(m&&!fet){fet=true;ok(m)}})},4000);
  fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(key,c))}clearTimeout(t);if(!fet){fet=true;ok(res)}})
  .catch(()=>caches.match(key).then(m=>m||(nav?caches.match("./index.html"):null)).then(m=>{clearTimeout(t);if(fet)return;fet=true;m?ok(m):ko(new Error("sense connexió"))}))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")||u.pathname.endsWith(".js")){
    // Cada pàgina es guarda amb el seu nom (sense el ?...), així sense connexió s'obri la pàgina correcta.
    const key=new Request(u.origin+(u.pathname.endsWith("/")?u.pathname+"index.html":u.pathname));
    e.respondWith(net(r,key,r.mode==="navigate"));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c));}return res;})));});
