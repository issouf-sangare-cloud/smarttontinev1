const V="st-prod-v10",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const keep=(r,res)=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
/* Modules Firebase : gardés en cache pour que l'application s'ouvre hors ligne */
if(u.hostname==="www.gstatic.com"&&u.pathname.includes("/firebasejs/")){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>keep(r,res))));return}
if(u.origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>keep(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))))});
