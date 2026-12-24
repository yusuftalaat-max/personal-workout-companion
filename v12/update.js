const statusEl=document.querySelector('#status'),retry=document.querySelector('#retry'),open=document.querySelector('#open'),note=document.querySelector('#note')
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
function workerVersion(worker){
 return new Promise(resolve=>{
  if(!worker)return resolve('')
  const channel=new MessageChannel()
  const timer=setTimeout(()=>{channel.port1.close();resolve('')},500)
  channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data)}
  try{worker.postMessage({type:'stride-version'},[channel.port2])}catch{clearTimeout(timer);resolve('')}
 })
}
async function updateApp(){
 retry.hidden=true;open.hidden=true;note.hidden=true
 statusEl.textContent='Checking for the latest app version…'
 try{
  if(!('serviceWorker'in navigator))throw Error('Unsupported')
  const registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
  await registration.update()
  for(let i=0;i<20;i++){
   const latest=await navigator.serviceWorker.getRegistration('./')
   const version=await workerVersion(latest?.active)
   if(version&&/^\d+\.\d+\.\d+$/.test(version)){
    statusEl.textContent='Update ready: Preview '+version+'. Your saved data was not cleared.'
    open.hidden=false;note.hidden=false;return
   }
   await pause(500)
  }
  throw Error('Update not active yet')
 }catch{
  statusEl.textContent='The update could not be confirmed yet. Connect to the internet and retry.'
  retry.hidden=false
 }
}
retry.addEventListener('click',updateApp)
updateApp()
