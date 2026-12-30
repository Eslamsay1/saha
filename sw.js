const SHELL='yardscan-shell-v2',LIBS='yardscan-libs-v1';
const FILES=['app.html','app.json','t192.png','t512.png'];
const HOSTS=['cdn.jsdelivr.net','tessdata.projectnaptha.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
const own=u.origin===location.origin&&FILES.some(f=>u.pathname===new URL(f,location).pathname);
if(own){e.respondWith((async()=>{const c=await caches.open(SHELL),key=u.origin+u.pathname;
try{const res=await fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(res.ok){await c.put(key,res.clone());return res}throw 0}
catch(x){return(await c.match(key))||Response.error()}})())}
else if(HOSTS.includes(u.hostname)){e.respondWith((async()=>{const c=await caches.open(LIBS),hit=await c.match(r);if(hit)return hit;
const res=await fetch(r);if(res.ok||res.type==='opaque')e.waitUntil(c.put(r,res.clone()));return res})())}});
