const root=document.querySelector('main'),now=Date.now
let profile='',db,P,S={next:0,h:[],blocked:[],photos:{},available:{},ar:false},view='',day=0,update=false
const tx=(a,b)=>S.ar?b:a,T=a=>esc(a[+S.ar]),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const journal='stride12-pending'
function save(plan=false){
 const revision=crypto.randomUUID()
 S.revision=revision
 try{
  const {photos,...pending}=S
  localStorage.setItem(journal,JSON.stringify({key:P.key,pending}))
 }catch{}
 const t=db.transaction('data','readwrite'),s=t.objectStore('data')
 if(plan){
  s.put(P,profile+'plan')
  if(P.revision==='p12-1'&&!demo())s.put(P,profile+'original')
 }
 s.put(S,profile+'state')
 t.oncomplete=()=>{try{
  if(JSON.parse(localStorage.getItem(journal))?.pending.revision===revision)localStorage.removeItem(journal)
 }catch{}}
 t.onabort=()=>alert(tx('Storage failed. Export your data.','تعذر الحفظ. صدّر بياناتك'))
}
const H=window.history
let token=location.hash.startsWith('#unlock=')?location.hash.slice(8):''
if(location.hash)H.replaceState(null,'',location.pathname+location.search)
const privateEntry=!!token||new URLSearchParams(location.search).has('coach')
let loaded=false
function selectOriginal(){
 if(S.active){
  S.positions??={}
  S.positions[S.active]=S.next
  S.active=''
  S.next=S.positions.base||0
 }
 if(!P.days[S.next])S.next=0
 delete S.returnOriginal
}
function protect(obj){
 if(!obj||typeof obj!=='object'||Object.isFrozen(obj))return obj
 for(const v of Object.values(obj))protect(v)
 return Object.freeze(obj)
}
async function unlock(){
 try{
  root.textContent='Opening your workout…  ·  جارٍ فتح التمرين'
  if(!/^[A-Za-z0-9_-]{43}$/.test(token))throw Error()
  const bytes=Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')+'='),c=>c.charCodeAt(0))
  token=''
  const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt'])
  const parts=await Promise.all(Array.from({length:10},async(_,i)=>{
   let response=await fetch('bundle'+i+'.bin',{referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error()
   return response.arrayBuffer()
  }))
  let payload=await new Blob(parts).arrayBuffer()
  let clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:payload.slice(0,12)},key,payload.slice(12))
  let plan=await new Response(new Blob([clear]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
  validate(plan)
  plan.revision='p12-1';P=plan
 }catch{root.innerHTML='<h2>Could not open the plan</h2>Use the full private link online in a current browser. <p dir="rtl">افتح الرابط الخاص بالكامل مع الإنترنت.</p><a href="./">Home · الرئيسية</a>';return false}
 return true
}
const req=indexedDB.open('stride-preview',1)
profile='v12-'
req.onupgradeneeded=()=>req.result.createObjectStore('data')
req.onsuccess=()=>{
 db=req.result
 const t=db.transaction('data'),s=t.objectStore('data'),a=s.get(profile+'state'),b=s.get(profile+'plan'),legacy=s.get('state'),old=s.get('plan'),original=s.get(profile+'original')
 t.oncomplete=async()=>{
  S=a.result||S;P=b.result
  if(!a.result&&legacy.result){
   S.h=legacy.result.h||[];S.ar=!!legacy.result.ar
   if(old.result&&old.result.key!=='stride-demo'){S.blocked=legacy.result.blocked||[];S.photos=legacy.result.photos||{};S.next=legacy.result.next||0;P=old.result}
  }
  try{
   const pending=JSON.parse(localStorage.getItem(journal))
   if(P&&pending?.key===P.key&&pending.pending.revision!==S.revision){
    S={...pending.pending,photos:S.photos};save()
   }
  }catch{}
  const previous=P
  const backup=original.result
  if((!P||demo())&&backup?.revision==='p12-1')P=backup
  if((!P||demo())&&old.result?.key&&old.result.key!=='stride-demo'&&!token)P=old.result
  if(token&&P?.revision==='p12-1'&&!demo())token=''
  if(token&&!await unlock())return
  if(privateEntry&&(!P||demo())){
   root.textContent='Open your full private Stride link to access the coach plan. · افتح رابط سترايد الخاص بالكامل لعرض خطة المدرب'
   return
  }
  if(!P)P=demoPlan()
  const recovered=P!==previous&&!demo()
  if(!demo()&&(privateEntry||recovered)){
   if(S.w){
    S.returnOriginal=true
    if(previous?.key==='stride-demo'&&!S.active)S.w.sourceDemo=previous
   }else selectOriginal()
  }
  selected=S.active||"";if(!active().days[S.next])S.next=0;park()
  buildBank();S.rest??=P.rest;const added=ensureFunctionalPlan();day=S.next;loaded=true
  if(!backup&&P.revision==='p12-1'&&!recovered&&b.result)db.transaction('data','readwrite').objectStore('data').put(P,profile+'original')
  if(!b.result||recovered)save(true)
  else if(privateEntry||added)save()
  H.scrollRestoration='manual';resetRoute();render()
 }
}
req.onerror=()=>root.textContent='Enable browser storage'

if('serviceWorker'in navigator){
 const release='1.3.5'
 async function checkActive(){
  const c=navigator.serviceWorker.controller;if(!c)return
  const ch=new MessageChannel();const v=await new Promise(resolve=>{const timeout=setTimeout(()=>resolve(null),1500);ch.port1.onmessage=e=>{clearTimeout(timeout);resolve(e.data)};c.postMessage({type:'stride-version'},[ch.port2])})
  if(v&&v!==release&&v.localeCompare(release,undefined,{numeric:true})>0)readyUpdate()
 }
 function readyUpdate(){
  update=true
  const f=document.querySelector('footer')
  if(f)f.innerHTML=version()+btn('refresh',tx('Update Stride','تحديث سترايد'))
 }
 navigator.serviceWorker.addEventListener('controllerchange',checkActive)
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{
  let checked=0
  function check(){
   if(r.waiting&&navigator.serviceWorker.controller)checkActive()
   if(navigator.onLine&&Date.now()-checked>60000){
    checked=Date.now();r.update().catch(()=>{})
   }
  }
  check();checkActive()
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
 }).catch(()=>{})
}
const version=()=> 'STRIDE   /   PREVIEW 1.3.5'+(update?tx(' · Update ready',' · تحديث جاهز'):'')
const btn=(action,label,c='')=>'<button class="'+c+'" data-go="'+action+'">'+label+'</button>',main=(a,b)=>btn(a,b,'primary'),row=(...x)=>'<div class=row>'+x.join('')+'</div>',card=(x,c='')=>'<section class="card '+c+'">'+x+'</section>',h=x=>'<h2>'+x+'</h2>',p=x=>'<p>'+x+'</p>',fold=(n,x)=>'<details><summary>'+n+'</summary>'+x+'</details>',file=(n,k='plan')=>'<label class=file>'+n+'<input hidden style="display:none" type=file accept="'+(k=='plan'?'.json,application/json':'image/*')+'" data-key="'+k+'"></label>'
const item=lookup,pic=id=>item(id).photo||item(id).image?'<img alt="" src="'+esc(item(id).photo||item(id).image)+'">':'',tile=(id,a='preview',extra='')=>btn(a+':'+id,pic(id)+'<span>'+T(item(id).name)+'<br><small>'+gear(item(id))+' · '+item(id).targets.join(' / ')+(item(id).timed?tx(' sec',' ث'):item(id).perSide?tx(' per side',' لكل جانب'):'')+'</small>'+extra+'</span>','tile')
const fmt=s=>[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')
const current=()=>S.w?.q[0],blocked=id=>S.blocked.includes(id),safe=id=>!blocked(id)&&S.available[item(id).eq]!==false
const arabic={'T-bar':'جهاز تي بار',Pulldown:'جهاز السحب العلوي','Dumbbell + bench':'دمبل ومقعد','Pec deck':'جهاز تفتيح الصدر والكتف الخلفي',Dumbbell:'دمبل',Barbell:'بار','Roman chair':'مقعد تمديد الظهر','Smith + bench':'جهاز سميث ومقعد','Press machine':'جهاز ضغط الكتف',Cable:'بكرة كابل','Barbell + rack':'بار وحامل','Leg extension':'جهاز تمديد الركبة','Leg press':'جهاز دفع الأرجل','Leg curl':'جهاز ثني الركبة',Smith:'جهاز سميث','Seated row':'جهاز التجديف جالسا','Row machine':'جهاز التجديف','Cable + rope':'كابل بحبل',Mat:'حصيرة',Bench:'مقعد'}
const gear=e=>e.clip?T(kit[e.gear]):esc(S.ar?arabic[e.eq]||e.eq:e.eq)
const sets=e=>'<bdi dir=ltr>'+e.targets.join(' · ')+'</bdi>'
function guide(id){
 const e=item(id)
 if(e.functional)return functionalGuide(e);if(e.generic)return genericGuide(e);if(e.clip)return film(id)
 let video=e.movie?'<div class="film"><video muted autoplay loop playsinline aria-label="'+T(e.name)+'" poster="'+e.photo+'" src="'+e.movie+'"></video>'+btn('movie','Ⅱ')+'</div>':''
 const picture='<img class=demo alt="'+T(e.name)+'" src="'+e.image+'">'
 const photo=S.photos[id]||e.photo
 return (video||picture)+'<div class="gear">'+gear(e)+'</div><div class="cue">'+(e.cue?T(e.cue):'')+'</div>'+
 fold(tx('Setup · notes · tutorial ↗','الجهاز والملاحظات والشرح ↗'),(photo?p(S.photos[id]?tx('Your photo','صورتك'):tx('Reference only · gym model unconfirmed','صورة توضيحية · طراز النادي غير مؤكد'))+'<img class=demo src="'+esc(photo)+'">':'')+(video?picture:'')+
 (e.note?'<article dir="auto" style="white-space:pre-line">'+esc(e.note)+'</article>'+p(tx('Original notes · confirm units and changes.','ملاحظات أصلية · تأكد من الوحدات والتغييرات.')):'')+
 '<a target="_blank" rel="noreferrer" href="'+esc(e.video)+'">'+tx('Coach tutorial ↗','شرح المدرب ↗')+'</a>'+file(tx('Add my equipment photo','أضف صورة جهازك'),id)+
 '<small>PDF · '+esc(e.page)+(video?' · <a target="_blank" rel="noreferrer" href="'+esc(e.credit)+'">Goulart / wger · '+tx('trimmed clip and still','مقطع مقتطع وصورة')+'</a><a target="_blank" rel="noreferrer" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>':'')+'</small>')
}
function planDay(i){
 const d=active().days[i],n=d.ids.reduce((sum,id)=>sum+item(id).targets.length,0)
 return card('<b>'+(i<active().cycle?tx('DAY ','اليوم ')+(i+1):tx('EXTRA','إضافي'))+'</b><h1>'+T(d.name)+'</h1>'+p(n?d.ids.length+tx(' exercises · ',' تمارين · ')+n+tx(' sets',' مجموعة'):tx('Recovery day','يوم راحة'))+
 (n?(S.w&&!S.w.sourceDemo&&(S.active||'')===selected&&S.w.day===i?main('continue',tx('Resume workout','متابعة التمرين')):main('start',tx('Start workout →','ابدأ التمرين ←'))):main('restday',tx('Continue to next day','الانتقال لليوم التالي'))),'hero')+
 (d.paired?p(tx('Alternate one set of each exercise, then rest and repeat before the next block.','بدّل مجموعة من كل تمرين ثم استرح وكرر قبل المجموعة التالية.'))+Array.from({length:Math.ceil(d.ids.length/2)},(_,j)=>card(h(blockName(j))+d.ids.slice(j*2,j*2+2).map(id=>tile(id,'preview',blocked(id)?' ⛔':'')).join(''))).join(''):d.ids.map(id=>tile(id,'preview',blocked(id)?' ⛔':'')).join(''))
}
function plan(){
 return h(esc(planTitle(active()))||tx('My Training Plan','خطتي التدريبية'))+active().days.map((d,i)=>btn('day:'+i,'<b>'+(i<active().cycle?i+1:'＋')+'</b><span>'+T(d.name)+'</span><small>'+(d.ids.length?d.ids.length+tx(' exercises',' تمارين'):tx('Recovery','راحة'))+'</small>',i===position(selected)?'tile selected':'tile')).join('')+
 (active().cardio?btn('cardio',tx('Start cardio · ','ابدأ الكارديو · ')+active().cardio+tx(' min',' دقيقة')):'')+p(T(active().notes))
}
function detail(id){
 let e=item(id)
 return h(T(e.name))+p(e.targets.length+(e.timed?tx(' sets · seconds ',' مجموعات · ثوان '):tx(' sets · reps ',' مجموعات · التكرارات '))+sets(e)+(e.rest?tx(' · Rest ',' · راحة ')+e.rest+tx("s","ث"):""))+guide(id)+btn('back',tx('Return to list','العودة للقائمة'))
}
function queue(){
 let w=S.w
 return h(esc(w.name))+main('return',tx('Return to workout','العودة للتمرين'))+
 w.order.map(orig=>{
 let q=w.q.find(x=>x.orig===orig),id=q?.id||w.actual[orig]||orig,done=w.log.filter(l=>l.original===orig).length
 let state=w.skipped.includes(orig)?tx('Skipped','تم التخطي'):!q?tx('Completed','مكتمل'):q===current()?tx('Current','الحالي'):q.deferred?tx('Deferred','مؤجل'):tx('Pending','قادم')
 return '<article>'+row('<b>'+state+'</b>','<small>'+done+' / '+item(orig).targets.length+'</small>')+tile(id,'preview')+(id!==orig?p(tx('Instead of ','بديل عن ')+T(item(orig).name)):'')+
 (q&&q!==current()&&!w.timing&&!blocked(id)?btn('jump:'+orig,tx('Move here','انتقل هنا')):'')+'</article>'
 }).join('')
}
function busy(q){
 const e=item(q.id)
 const choices=e.alts.filter(a=>safe(a.id)&&!S.w.order.includes(a.id)&&!S.w.q.some(v=>v.id===a.id)&&!S.w.log.some(v=>v.id===a.id)&&(S.w.config||item(a.id).targets.join()===e.targets.join()))
 return h(e.functional?tx('Choose an alternative','اختر بديلاً'):tx('Equipment busy?','الجهاز مشغول؟'))+choices.map(a=>'<b>'+T(a.reason)+'</b>'+h(T(item(a.id).name))+guide(a.id)+p(tx('Use only if familiar and suitable. Check the load.','اختر حركة مألوفة ومناسبة وراجع الوزن.'))+main('use:'+a.id,tx('Available · use this','متاح · استخدم البديل'))).join('')+
 (!choices.length?card(tx('No matching substitute. Defer or skip.','لا يوجد بديل مناسب. أجّل التمرين أو تخطّه.')):'')+row(options())
}

function settings(){
 return fold(tx('Navigation diagnostics','تشخيص التنقل'),p(version()+' · '+(navigator.serviceWorker?.controller?'SW':'Web')+' · '+document.documentElement.lang+' · '+innerWidth+' × '+innerHeight+' · '+(S.w?(S.w.paused?'paused':'running'):'idle')+' · '+(H.state?.epoch===epoch?'route OK':'route reset')))+p(tx('Data and backups stay on this device unless you share them. Backups are unencrypted.','تبقى البيانات والنسخ محليا ما لم تشاركها. النسخ الاحتياطية غير مشفرة.'))+h(tx('Rest in seconds','الراحة بالثواني'))+row(...[60,90,120,180].map(v=>btn('time:'+v,v,v==S.rest?'selected':'')))+
 btn('sound',tx('Voice','الصوت')+' · '+(S.voice?'✓':'–'))+btn('export',tx('Export private backup','تصدير نسخة خاصة'))+(S.w?'':file(tx('Replace plan or restore backup','استبدال الخطة أو استعادة نسخة')))+
 h(tx('Exercise restrictions','التمارين المحظورة'))+p(tx('Tap to block or unblock.','اضغط للحظر أو الإلغاء'))+Object.keys(bank).map(id=>tile(id,'block',blocked(id)?' ⛔':'')).join('')
}
function workoutHistory(){
 return h(tx('Workout history','سجل التمارين'))+(!S.h.length?p(tx('No sessions yet','لا توجد حصص بعد')):'')+S.h.map(w=>card('<b>'+esc(w.name)+(w.planTitle?' · '+esc(w.planTitle):'')+'</b> · '+new Date(w.start).toLocaleDateString()+
 p(fmt(Math.round(w.ms/1000))+' · '+esc(w.status))+fold(tx('Details','التفاصيل'),w.events.map(e=>'<article>'+esc(e)+'</article>').join('')+w.log.map(l=>'<article>'+esc(l.name)+(l.original&&l.original!==l.id&&l.key===P.key&&item(l.original)?' ← '+T(item(l.original).name):'')+' · '+l.n+'/'+l.target+' '+(l.timed?tx('sec','ث'):tx('reps','عدة'))+' · '+esc(l.kg||'—')+' kg · '+fmt(l.sec)+'</article>').join('')))).join('')||''
}

function options(){return (S.w.q.length>1?btn('defer',tx('Move to end','تأجيل للنهاية')):'')+btn('skip',tx('Skip exercise','تخطي التمرين'))}
function timed(q,running){
 const e=item(q.id)
 return h(T(e.name))+p(tx('Set ','مجموعة ')+(q.i+1)+' / '+e.targets.length)+guide(q.id)+'<div class=clock>'+fmt(e.targets[q.i])+'</div>'+
 (e.load&&!running?'<label>'+tx('Load · kg (optional)','الوزن · كجم (اختياري)')+'<input id=kg type=number min=0 max=9999 step=any inputmode=decimal value="'+esc(q.kg??S.h.flatMap(x=>x.log.slice().reverse()).find(l=>l.id===q.id&&l.key===P.key&&l.kg)?.kg??'')+'"></label>':'')+(running?'':main('begin',tx('Start timer','ابدأ المؤقت')))+row(running?btn('skip',tx('Skip','تخط')):btn('busy',e.functional?tx('Alternative / busy','بديل / مشغول'):tx('Machine busy','الجهاز مشغول')),btn('pause',tx('Pause','توقف مؤقت')),btn('pain',tx('Pain','ألم'),'warn'))
}
function timer(w){if(w.timing)return timed(current(),true)
if(current()&&!blocked(current().id))return demoRest(w)
 let q=current()
 return card('<div class=center><b>'+(q?tx('REST · NEXT','راحة · التالي'):tx('CARDIO','كارديو'))+'</b></div><div class=clock></div>'+
 (q&&!blocked(q.id)?h(T(item(q.id).name))+p(esc(item(q.id).eq)+' · '+(q.i+1)+' / '+item(q.id).targets.length+' · '+item(q.id).targets[q.i]+tx(' reps',' عدة'))+guide(q.id):'')+
 main('endtimer',q?tx('End rest','إنهاء الراحة'):tx('Finish cardio','إنهاء الكارديو'))+row(btn('extend','+30 s'),btn('pause',tx('Pause','إيقاف مؤقت'))))
}
function workout(){
 let w=S.w,q=current()
 if(w.paused)return card(h(esc(w.name))+main('resume',tx('Resume','متابعة'))+btn('stop',tx('End & save partial','إنهاء وحفظ الجزء المنجز'),'warn'))
 if(w.until)return functionalBlock(w)+timer(w)
 if(!q)return main('go',tx('Start countdown','ابدأ العد'))
 if(blocked(q.id))return h(tx('Exercise blocked','تمرين محظور'))+p(T(item(q.id).name))+options()+btn('pause',tx('Pause','إيقاف مؤقت'))
 if(view==='busy'||!safe(q.id))return busy(q)+btn('pause',tx('Pause','إيقاف مؤقت'))
 let e=item(q.id),i=q.i,n=e.targets[i],last=[...w.log].reverse().find(l=>l.id===q.id&&l.kg)||S.h.flatMap(x=>x.log.slice().reverse()).find(l=>l.id===q.id&&l.key===P.key&&l.kg)
 return functionalBlock(w)+(e.timed?timed(q,false):demoLift(w,q,last))
}
let epoch=0,depth=0
const route=()=>({epoch,depth,view,day,y:scrollY,origin,di,left:document.querySelector('.groups')?.scrollLeft})
function park(){
 if(S.w&&!S.w.paused){S.w.paused=now();save()}
}
function resetRoute(next=''){
 epoch=Date.now()+Math.random();depth=0;view=next
 H.replaceState({...route(),y:0},'')
}
function go(next,i=day){
 if(inSession()&&!['work','list','busy'].includes(next)&&!next.startsWith('preview:'))park()
 H.replaceState(route(),'');if(next.startsWith('preview:'))origin=view;day=i;view=next;depth++
 H.pushState({...route(),y:0},'');render();scrollTo(0,0)
}
window.addEventListener('popstate',({state:r})=>{
 if(!loaded)return
 const leaving=inSession()
 if(r?.epoch===epoch&&!(r.view==='editor'&&!draft?.days[r.di])&&!(r.view==='review'&&!picks.length)){view=r.view;day=r.day;depth=r.depth;origin=r.origin;di=r.di}
 else {day=S.next;resetRoute()}
 if(leaving&&!inSession())park()
 render();if(r?.left&&document.querySelector(".groups"))document.querySelector(".groups").scrollLeft=r.left;scrollTo(0,r?.epoch===epoch?r.y:0)
})
function controls(a,id){
 const w=S.w
 if(a==='continue'&&w){
  selected=S.active||'';day=w.day??S.next
  if(w.paused)act('resume')
  else {resetRoute('work');render();scrollTo(0,0)}
  return true
 }
 if(a==='back'){if(depth)H.back();else{day=S.next;resetRoute();render()}return true}
 if(a==='return'){go('work');return true}
 if(a==='home'){park();day=S.next;resetRoute();render();scrollTo(0,0);return true}
 if(a==='refresh'){if(['editPlan','editor','pick','review'].includes(view)&&!confirm(tx('Reload now? Unsaved plan edits will be lost.','إعادة التحميل الآن؟ ستفقد تعديلات الخطة غير المحفوظة.')))return true;park();location.reload();return true}
 if(a==='preview'){go('preview:'+id);return true}
 if(a==='day'){go('day',+id);return true}
 if(['plan','history','settings'].includes(a)){if(view!==a)go(a);return true}
 if(['list','busy'].includes(a)&&w){go(a);return true}
 if(a==='jump'&&w){
  const j=w.q.findIndex(x=>x.orig===id)
  if(j>0&&!w.timing&&!blocked(w.q[j].id)){
   w.q[0].deferred=true;w.q.unshift(w.q.splice(j,1)[0]);w.ready=w.paused||now();delete w.undo
   save();go('work')
  }
  return true
 }
 return false
}
const localDemoData=new Map()
function localVideo(url){
 if(!localDemoData.has(url)){
  const promise=fetch(url).then(r=>{if(!r.ok)throw Error('Demo unavailable');return r.blob()}).then(blob=>new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)}))
  localDemoData.set(url,promise);promise.catch(()=>localDemoData.delete(url))
 }
 return localDemoData.get(url)
}
function render(){
 document.documentElement.dir=S.ar?'rtl':'ltr';document.documentElement.lang=S.ar?'ar':'en'
 const id=view.startsWith('preview:')?view.split(':')[1]:null,w=S.w
 if(!id)origin=view
 const page={plans,bank:bankPage,pick:bankPage,review:bankPage,editPlan:editor,editor:editDay}[view]
 const content=page?page():id?detail(id):w&&inSession()?(view==='list'?queue():workout()):view==='history'?workoutHistory():view==='settings'?settings():view==='plan'?plan():view==='day'?planDay(day):view==='done'?card(h(tx('Session saved','تم الحفظ'))+p(S.h[0].log.length+tx(' sets · ',' مجموعة · ')+fmt(Math.round(S.h[0].ms/1000)))+main('home',tx('Home','الرئيسية'))+btn('history',tx('History','السجل'))):plans()
 root.innerHTML='<header><strong>❯❯ STRIDE</strong>'+ (view==='work'&&w?.order.length?btn('list',tx('Workout list','قائمة التمرين')):view&&view!=='done'?btn('back',tx('‹ Back','رجوع ›')):'')+btn('settings','⚙')+btn('lang',S.ar?'EN':'عربي')+'</header>'+
 content+'<footer>'+version()+(update?btn('refresh',tx('Update Stride','تحديث سترايد')):'')+'</footer><nav>'+[['home','Home','الرئيسية'],['bank','Exercises','التمارين'],['history','History','السجل']].map(([k,en,ar])=>btn(k,tx(en,ar),k===(origin||'home')?'current':'')).join('')+'</nav>'
 narrow()
 root.querySelector('[data-go=settings]')?.setAttribute('aria-label',tx('Settings','الإعدادات'))
 for(const v of root.querySelectorAll('video')){
  const b=v.closest('.film')?.querySelector('[data-go=movie]');if(!b)continue
  b.setAttribute('aria-label',tx('Play or pause','تشغيل أو إيقاف'));v.muted=true;v.onpause=()=>b.textContent='▶';v.onplaying=()=>b.textContent='❚❚'
  if(v.dataset.local){
   // Decode locally bundled clips from the offline cache into a media data URL.
   // This also avoids engine-specific HTTP range and URL safety restrictions.
   b.disabled=true
   localVideo(v.dataset.local).then(src=>{if(!v.isConnected)return;v.src=src;b.disabled=false;v.play().catch(()=>b.textContent='▶')}).catch(()=>{if(v.isConnected){b.disabled=true;b.textContent='▶';b.title=tx('Demo unavailable offline; see the reference image.','العرض غير متاح دون اتصال؛ شاهد الصورة.')}})
  }else v.play().catch(()=>b.textContent='▶')
 }
 tick()
}

function speak(s){
 if(!S.voice||!window.speechSynthesis)return
 let msg=new SpeechSynthesisUtterance(s);msg.lang=S.ar?'ar-SA':'en-US';speechSynthesis.cancel();speechSynthesis.speak(msg)
}
function finish(status){
 let w=S.w;w.ms=(w.paused||now())-w.start-w.breaks;w.status=status
 if(!w.sourceDemo&&w.day!==null&&status==='Complete'&&w.day<active().cycle&&w.log.length)S.next=(w.day+1)%active().cycle
 delete w.undo;delete w.sourceDemo;S.h.unshift(w);S.w=null;if(S.returnOriginal)selectOriginal();S.available={};day=S.next;view='done'
}
function advance(){
 let w=S.w;w.q.shift();if(!w.q.length)finish(w.log.length?'Complete':'Skipped')
}
function act(a,id){
 let w=S.w,q=current(),t=now()
 if(a==='bank'&&inSession())park()
 if(manage(a,id)||controls(a,id))return
 if(w&&['start','cardio'].includes(a)){
  if(!confirm(tx('Save the unfinished workout as partial and start this one? Cancel keeps your workout.','حفظ التمرين الحالي كتمرين جزئي وبدء هذا التمرين؟ الإلغاء يحتفظ بالتمرين الحالي.')))return
  const chosen=day;finish('Partial');day=chosen
 }
 view=''
 switch(a){
 
 case 'resetdemo':P=demoPlan();day=S.next=0;save(true);break
 case 'lang':S.ar=!S.ar;break
 case 'block':S.blocked=blocked(id)?S.blocked.filter(i=>i!==id):S.blocked.concat(id);view='settings';break
 case 'sound':S.voice=!S.voice;speak(tx('Voice on','تم تشغيل الصوت'));view='settings';break
 case 'time':S.rest=+id;view='settings';break
 case 'restday':{
 day=(day+1)%active().cycle
 if(selected===(S.active||''))S.next=day
 else{S.positions??={};S.positions[selected||'base']=day}
 save();go('day',day);return}
 case 'start':case 'cardio':{
 adopt();let d=active().days[day],c=a==='cardio'
 S.w={config:d.config?structuredClone(d.config):null,paired:!c&&!!d.paired,planTitle:active().title,name:c?'Cardio':d.name[+S.ar],day:c?null:day,start:t,breaks:0,ready:t,total:d.ids.length,order:c?[]:d.ids.slice(),actual:{},skipped:[],q:c?[]:d.ids.map(id=>({id,orig:id,i:0})),log:[],events:[],until:c?t+active().cardio*60000:0}
 break}
 case 'begin':{let input=document.querySelector('#kg');if(input){if(!input.checkValidity()){alert(tx('Check your entries','راجع القيم'));return}q.kg=input.value}w.timing=true;w.ready=t;w.until=t+item(q.id).targets[q.i]*1000;break}
 case 'log':{
 let r=document.querySelector('#reps'),k=document.querySelector('#kg')
 if(w.timing){r={value:item(q.id).targets[q.i],checkValidity:()=>true};k={value:q.kg??'',checkValidity:()=>true};delete w.timing;w.until=0}
 if(!r.value||!r.checkValidity()||!k.checkValidity()||!Number.isInteger(+r.value))return alert(tx('Check your entries','راجع القيم'))
 let e=item(q.id)
 w.undo=structuredClone(w.q)
 w.log.push({timed:!!e.timed,original:q.orig,key:P.key,id:q.id,name:e.name[+S.ar]+' · '+e.eq,n:+r.value,target:e.targets[q.i],kg:k.value,sec:e.timed?e.targets[q.i]:Math.max(0,Math.round((t-w.ready)/1000))})
 delete q.reps;delete q.kg
 if(++q.i>=e.targets.length)advance()
 else if(w.paired&&w.q[1]&&pairFor(w,w.q[1].orig)===pairFor(w,q.orig)){w.q.splice(0,1);w.q.splice(1,0,q)}
 if(S.w){w.until=t+(e.rest||S.rest)*1000;speak(tx('Rest','راحة'))}
 break}
 case 'undo':if(w.undo){w.q=w.undo;w.log.pop();delete w.undo;w.ready=t}break
 case 'pause':w.paused=t;break
 case 'resume':{let diff=t-w.paused;w.breaks+=diff;w.ready+=diff;if(w.until)w.until+=diff;delete w.paused;break}
 case 'stop':finish('Partial');break
 case 'pain':S.blocked.push(q.id);w.events.push('Pain · '+item(q.id).name[+S.ar]);finish('Pain');break
 case 'extend':w.until+=30000;break
 case 'endtimer':if(w.timing)return act('log');if(q){w.until=0;w.ready=t;speak(item(q.id).name[+S.ar])}else finish('Cardio');break
 case 'missing':case 'confirm':S.available[item(id).eq]=a==='confirm';view='busy';break
 case 'defer':case 'skip':case 'swap':
 if(w.timing){delete w.timing;w.until=0}w.events.push(a+' · '+item(q.id).name[+S.ar]+(id?' → '+item(id).name[+S.ar]:''));w.ready=t;delete w.undo
 if(a==='skip'){w.skipped.push(q.orig);advance()}
 else if(a==='swap'){w.actual[q.orig]=id;w.q[0]={id,i:q.i,orig:q.orig}}
 else {q.deferred=true;w.q.push(w.q.shift())}
 break
 case 'export':{
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify({plan:P,state:S})],{type:'application/json'}));link.download='Stride-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);view='settings';break}
 }
 if(view==='done'){resetRoute();view='done'}else if(view!=='settings')resetRoute(S.w?'work':'')
 save();render();if(view!=='settings')scrollTo(0,0)
}
function tick(){
 let w=S.w;if(!w?.until||w.paused||!inSession())return
 let s=Math.ceil((w.until-now())/1000)
 if(s<=0){
 if(current()&&view!=='work'&&!w.timing){w.until=0;w.ready=now();save();return}
 return act('endtimer')
 }
 let c=document.querySelector('.clock');if(c)c.textContent=fmt(s)
}
setInterval(tick,250);document.addEventListener('visibilitychange',tick)
root.onclick=e=>{
 let b=e.target.closest('button');if(!b)return
 if(b.dataset.go==='lang'){S.ar=!S.ar;save();render();return}
 if(b.dataset.go==='edit'){const d=document.querySelector('#inputs');d.hidden=!d.hidden;return}
 if(b.dataset.go==='movie'){let v=b.closest('.film')?.querySelector('video');if(!v)return;if(v.paused)v.play().catch(()=>{});else v.pause();return}
 if(b.dataset.go.startsWith('use:')){let id=b.dataset.go.split(':')[1];if(!safe(id))return;S.available[item(id).eq]=true;act('swap',id);return}
 if(b.dataset.go==='play'){
 let d=b.parentNode,v=d.dataset.video
 if(/^[a-zA-Z0-9_-]{11}$/.test(v))d.innerHTML='<iframe allow="autoplay; fullscreen" src="https://www.youtube-nocookie.com/embed/'+v+'?autoplay=1&loop=1&playlist='+v+'"></iframe>'
 return
 }
 act(...b.dataset.go.split(':'))
}
root.oninput=e=>{if(['kg','reps'].includes(e.target.id)){current()[e.target.id]=e.target.value;save()}}
function validate(p){
 if(p.version!==1||!p.key||!Array.isArray(p.days)||!Number.isInteger(p.cycle)||p.cycle<1||p.cycle>p.days.length||!Array.isArray(p.notes))throw Error()
 for(let [id,e] of Object.entries(p.items)){
 if(!/^\d+$/.test(id)||!/^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(e.image)||!/^https:\/\/(www\.)?youtube\.com\//.test(e.video)||!Array.isArray(e.name)||!Array.isArray(e.alts)||!e.targets.length||!e.targets.every(n=>Number.isInteger(n)&&n>0)||e.alts.some(a=>!Object.hasOwn(p.items,a.id)))throw Error()
 }
 for(let d of p.days)if(!Array.isArray(d.name)||d.ids.some(i=>!Object.hasOwn(p.items,i)))throw Error()
}
root.onchange=async e=>{
 let f=e.target.files?.[0],id=e.target.dataset.key;if(!f)return
 try{
 if(id==='plan'){
 let data=JSON.parse(await f.text()),plan=data.plan||data;if(plan.key==='stride-demo')plan=demoPlan(plan.rows,plan.custom);else validate(plan)
 if(P&&!confirm(tx('Replace plan? A backup restore also replaces history. Export first.','استبدال الخطة؟ استعادة النسخة تستبدل السجل أيضا. صدّر أولا.')))return
 let state=data.state||{...S,next:0,rest:plan.rest||90}
 if(state.active&&!state.plans?.[state.active])throw Error()
 if(!Array.isArray(state.blocked)||!state.photos||!state.available||!Array.isArray(state.h)||state.w||!(state.plans?.[state.active]||plan).days[state.next])throw Error()
 if(P&&P.key!==plan.key&&!data.state){state.photos={};state.blocked=S.blocked.length?Object.keys(plan.items):[]}
 const allowed={...demoPlan().items,...plan.items}
 for(let [key,x] of Object.entries(state.plans||{})){
 if(!/^[a-f0-9-]{36}$/.test(key)||key!==x.id||!x.days?.length||!Number.isInteger(x.cycle)||x.cycle<1||x.cycle>x.days.length)throw Error()
 for(let d of x.days){
 if(!Array.isArray(d.name)||new Set(d.ids).size!==d.ids.length)throw Error()
 for(let i of d.ids){
 let c=d.config[i]
 if(!/^\d+$/.test(i)||(!allowed[i]&&!(+i>=201&&+i<=213)&&!functionalIds.has(i))||!c.targets.length||![...c.targets,c.rest].every(n=>Number.isInteger(n)&&n>0))throw Error()
 }
 }
 }
 P=plan;S=state;buildBank();ensureFunctionalPlan();day=S.next;resetRoute();save(true)
 navigator.storage?.persist?.()
 }else{
 let im=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height))
 c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.photos[id]=c.toDataURL('image/jpeg',.8);save()
 }
 render()
 }catch(err){alert(tx('Cannot open file. Check the format.','تعذر فتح الملف. راجع التنسيق.'))}
}
window.addEventListener('pageshow',e=>{if(e.persisted&&loaded)controls('home')})
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#unlock='))location.reload()})

