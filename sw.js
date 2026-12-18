const VERSION='v9';
const C='valbrume-'+VERSION;
const F=['.', 'index.html', 'manifest.webmanifest', 'icon.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(F.map(async u=>{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin)return;const isIndex=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html');e.respondWith((async()=>{try{const r=await fetch(e.request.url,{cache:'no-store',credentials:'same-origin'});if(r.ok){const c=await caches.open(C);await c.put(isIndex?'index.html':e.request,r.clone())}return r}catch(err){const hit=await caches.match(e.request,{ignoreSearch:true});if(hit)return hit;if(isIndex){const idx=await caches.match('index.html');if(idx)return idx}throw err}})())});
