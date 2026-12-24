const key='stride12-v6',files=['./','index.html','app.js','session.js','media0.js', 'media1.js', 'media2.js', 'media3.js', 'builder.js','functional.js','motion.js','icon.svg','app.webmanifest']
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls.map(f=>new Request(f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stride12-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 const clean=e.request.url.split(/[?#]/)[0]
 if(urls.includes(clean))e.respondWith(caches.open(key).then(c=>c.match(clean)).then(r=>r||fetch(e.request)))
}

