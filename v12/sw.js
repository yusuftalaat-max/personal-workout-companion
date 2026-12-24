// Build the complete new offline shell before activating it. Version the core
// script URLs so a previous cached HTML page cannot accidentally load a mixed
// collection of old and new JavaScript during activation.
const key='stride12-v7',core=['app.js','session.js','builder.js','functional.js']
const files=['./','index.html',...core.map(f=>f+'?v=134'),'media0.js','media1.js','media2.js','media3.js','motion.js','icon.svg','app.webmanifest']
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href))
const legacy=new Set(core.map(f=>new URL(f,self.registration.scope).href))
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll([...urls].map(f=>new Request(f,{cache:'reload'})))
 // An old iOS/PWA tab may stay open indefinitely. Activation must not depend
 // on closing every tab. Existing pages keep their current running code.
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(clients.claim())
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url),clean=u.origin+u.pathname
 if(urls.has(u.href)||urls.has(clean)){
  const target=urls.has(u.href)?u.href:clean
  e.respondWith(caches.open(key).then(c=>c.match(target)).then(r=>r||fetch(e.request)))
 }else if(legacy.has(clean)&&!u.search){
  // Allow a prior HTML document still loading to finish using its previous
  // shell, rather than handing it a new script with different dependencies.
  e.respondWith((async()=>{
   for(const k of (await caches.keys()).filter(k=>k.startsWith('stride12-')&&k!==key)){
    const r=await (await caches.open(k)).match(clean)
    if(r)return r
   }
   return fetch(e.request)
  })())
 }
}
// The update helper can confirm this exact worker is active without reading
// private plans, local storage or the application database.
self.onmessage=e=>{
 if(e.data?.type==='stride-version'&&e.ports?.[0])e.ports[0].postMessage('1.3.4')
}
