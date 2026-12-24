// Immutable release assets + network-first navigation. A new shell is cached
// atomically before activation; older tabs retain their matching scripts.
const version='1.3.5',key='stride12-v8'
const core=['app.135.js','session.135.js','builder.135.js','functional.135.js','functional-media.135.js']
const files=['./','index.html',...core,'media0.js','media1.js','media2.js','media3.js','motion.js','icon.svg','app.webmanifest',"demos135/ab-wheel.jpg","demos135/dead-bug.jpg","demos135/dead-bug.mp4","demos135/hip-dips.jpg","demos135/hip-dips.mp4","demos135/hip-switch.jpg","demos135/hip-switch.mp4","demos135/kb-deadlift.jpg","demos135/kb-deadlift.mp4","demos135/pallof.jpg","demos135/pallof.mp4","demos135/plank.jpg","demos135/plank.mp4","demos135/rdl.jpg","demos135/rdl.mp4","demos135/reverse-crunch.jpg","demos135/reverse-crunch.mp4","demos135/reverse-lunge.jpg","demos135/reverse-lunge.mp4","demos135/suitcase.jpg","demos135/suitcase.mp4","demos135/swing.jpg","demos135/swing.mp4","demos135/woodchop.jpg","demos135/woodchop.mp4"]
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href))
const shell=new URL('index.html',self.registration.scope).href
const base=self.registration.scope
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll([...urls].map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(clients.claim())
async function navigation(req){
 // Don't serve stale cached HTML when online. Don't replace the offline
 // shell with a newer HTML document until all its dependencies are installed.
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500)
 try{const r=await fetch(req,{cache:'no-store',signal:controller.signal});if(r.ok)return r}catch{}finally{clearTimeout(timer)}
 return (await caches.open(key)).match(shell)
}
async function cachedAsset(req,clean){
 const c=await caches.open(key)
 let r=await c.match(req.url)||await c.match(clean)
 if(!r){
  for(const k of (await caches.keys()).filter(k=>k.startsWith('stride12-')&&k!==key)){
   r=await (await caches.open(k)).match(req.url);if(r)break
  }
 }
 if(!r)return fetch(req)
 const range=req.headers.get('Range')
 if(range&&clean.endsWith('.mp4')){
  const bytes=await r.arrayBuffer(),m=/^bytes=(\d*)-(\d*)$/.exec(range)
  if(!m)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}})
  const start=m[1]?Number(m[1]):Math.max(0,bytes.byteLength-Number(m[2]))
  const end=m[1]&&m[2]?Math.min(bytes.byteLength-1,Number(m[2])):bytes.byteLength-1
  if(start>end||start>=bytes.byteLength)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}})
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})
 }
 return r
}
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url),clean=u.origin+u.pathname
 if(e.request.mode==='navigate'&&(clean===base||clean===shell)){
  e.respondWith(navigation(e.request));return
 }
 if(urls.has(u.href)||urls.has(clean)||(clean.startsWith(base)&&/\.(js|mp4|jpg|webp)$/.test(u.pathname))){
  e.respondWith(cachedAsset(e.request,clean))
 }
}
self.onmessage=e=>{
 if(e.data?.type==='stride-version'&&e.ports?.[0])e.ports[0].postMessage(version)
}
