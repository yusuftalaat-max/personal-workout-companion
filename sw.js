const key='stride-preview-1',files=['./','index.html','app.js','icon.svg','app.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stride-preview-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(files.some(f=>new URL(f,self.registration.scope).href===e.request.url))e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}