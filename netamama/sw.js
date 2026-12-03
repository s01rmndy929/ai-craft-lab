const prefix='netamama-fe-', cacheName=prefix+'20261203-1';
const assets=['./','index.html','app.js','style.css','official.js','trace.js','sim.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','night.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);try{const res=await fetch(e.request,{cache:'no-cache'});if(res.ok)await c.put(e.request,res.clone());return res}catch(err){const local=await c.match(e.request,{ignoreSearch:true});if(local)return local;if(e.request.mode==='navigate')return await c.match('./')||Response.error();return Response.error()}})());
});
