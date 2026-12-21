const root=document.querySelector('main'),now=Date.now
let profile='',db,P,S={next:0,h:[],blocked:[],photos:{},available:{},ar:false},view='',day=0,update=false
const tx=(a,b)=>S.ar?b:a,T=a=>esc(a[+S.ar]),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function save(plan=false){
 const t=db.transaction('data','readwrite'),s=t.objectStore('data')
 if(plan)s.put(P,profile+'plan')
 s.put(S,profile+'state')
 t.onabort=()=>alert(tx('Storage failed. Export your data.','تعذر الحفظ. صدّر بياناتك'))
}
const req=indexedDB.open('stride-preview',1)
req.onupgradeneeded=()=>req.result.createObjectStore('data')
req.onsuccess=()=>{db=req.result;let t=db.transaction('data'),s=t.objectStore('data'),a=s.get('state'),b=s.get('plan'),x=s.get('demo-state'),y=s.get('demo-plan')
 t.oncomplete=()=>{if(b.result&&b.result.key!=='stride-demo'&&new URLSearchParams(location.search).has('preview'))profile='demo-'
 S=(profile?x:a).result||S;P=(profile?y:b).result||demoPlan();if(invited&&!S.w&&demo()){P=invited;save(true)}S.rest??=60;day=S.next;render()}}
req.onerror=()=>root.textContent='Enable browser storage'
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(r=>{
 function check(){if(r.waiting&&navigator.serviceWorker.controller){update=true;const f=document.querySelector('footer');if(f)f.textContent=version()}}
 check();r.onupdatefound=()=>{r.installing?.addEventListener('statechange',check)}
})
const version=()=> 'STRIDE   /   PREVIEW 1.1'+(update?tx(' · Close all app tabs to update',' · أغلق التطبيق للتحديث'):'')
const btn=(action,label,c='')=>'<button class="'+c+'" data-go="'+action+'">'+label+'</button>',main=(a,b)=>btn(a,b,'primary'),row=(...x)=>'<div class=row>'+x.join('')+'</div>',card=(x,c='')=>'<section class="card '+c+'">'+x+'</section>',h=x=>'<h2>'+x+'</h2>',p=x=>'<p>'+x+'</p>',fold=(n,x)=>'<details><summary>'+n+'</summary>'+x+'</details>',file=(n,k='plan')=>'<label class=file>'+n+'<input hidden style="display:none" type=file accept="'+(k=='plan'?'.json,application/json':'image/*')+'" data-key="'+k+'"></label>'
const item=id=>P.items[id],pic=id=>'<img alt="" src="'+esc(item(id).image)+'">',tile=(id,a='preview',extra='')=>btn(a+':'+id,pic(id)+'<span>'+T(item(id).name)+'<br><small>'+esc(item(id).eq)+' · '+item(id).targets.join(' / ')+'</small>'+extra+'</span>','tile')
const fmt=s=>[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')
const current=()=>S.w?.q[0],blocked=id=>S.blocked.includes(id),safe=id=>!blocked(id)&&S.available[item(id).eq]!==false
function guide(id){if(demo())return film(id)+main("start",tx("Start workout","ابدأ التمرين"))
 let e=item(id),url=new URL(e.video),v=url.searchParams.get('v')||url.pathname.split('/').pop()
 return '<img class=demo alt="'+T(e.name)+'" src="'+e.image+'">'+
 fold(tx('▶  Watch demo · online','▶  شاهد الشرح · إنترنت'),'<div data-video="'+esc(v)+'">'+btn('play',tx('Load YouTube loop','تشغيل يوتيوب بالتكرار'))+'</div><a target=_blank rel=noreferrer href="'+esc(e.video)+'">YouTube ↗</a>')+
 fold(tx('Setup & notes','الجهاز والملاحظات'),esc(e.eq)+' · p. '+esc(e.page)+p(esc(e.note))+(S.photos[id]?'<img class=demo src="'+esc(S.photos[id])+'">':'')+file(tx('Add equipment photo','أضف صورة الجهاز'),id))
}
function home(){if(demo())return dashboard()
 let d=P.days[day],days=P.days.map((v,i)=>btn('day:'+i,(i<P.cycle?i+1+' · ':'')+T(v.name),i===day?'selected':'')).join('')
 return card('<b>'+ (day===S.next?tx('UP NEXT','التالي'):tx('YOUR CHOICE','اختيارك'))+'</b><h1>'+T(d.name)+'</h1>'+p(d.ids.length?d.ids.length+tx(' exercises · ',' تمارين · ')+d.ids.reduce((n,id)=>n+item(id).targets.length,0)+tx(' sets',' مجموعة'):tx('Recovery day','يوم راحة'))+main(d.ids.length?'start':'restday',d.ids.length?tx('Start workout →','ابدأ التمرين ←'):tx('Show next day','عرض اليوم التالي')),'hero')+
 row(btn('history',tx('History','السجل')),btn('settings',tx('Settings','الإعدادات')),P.cardio?btn('cardio',tx('Cardio','كارديو')):'')+
 fold(tx('Week & extras','الأسبوع والإضافات'),days+p(T(P.notes)))+d.ids.map(id=>tile(id)).join('')
}
function settings(){
 return h(tx('Rest in seconds','الراحة بالثواني'))+row(...[60,90,120,180].map(v=>btn('time:'+v,v,v==S.rest?'selected':'')))+
 btn('sound',tx('Voice','الصوت')+' · '+(S.voice?'✓':'–'))+btn('export',tx('Export private backup','تصدير نسخة خاصة'))+file(tx('Replace plan or restore backup','استبدال الخطة أو استعادة نسخة'))+
 h(tx('Exercise restrictions','التمارين المحظورة'))+p(tx('Tap to block or unblock.','اضغط للحظر أو الإلغاء'))+Object.keys(P.items).map(id=>tile(id,'block',blocked(id)?' ⛔':'')).join('')
}
function history(){
 return h(tx('Workout history','سجل التمارين'))+(!S.h.length?p(tx('No sessions yet','لا توجد حصص بعد')):'')+S.h.map(w=>card('<b>'+esc(w.name)+'</b> · '+new Date(w.start).toLocaleDateString()+
 p(fmt(Math.round(w.ms/1000))+' · '+esc(w.status))+fold(tx('Details','التفاصيل'),w.events.map(e=>'<article>'+esc(e)+'</article>').join('')+w.log.map(l=>'<article>'+esc(l.name)+' · '+l.n+'/'+l.target+' '+tx('reps','عدة')+' · '+esc(l.kg||'—')+' kg · '+fmt(l.sec)+'</article>').join('')))).join('')||''
}
function busy(q){if(demo())return demoBusy(q)
 const e=item(q.id),choices=e.alts.filter(a=>!blocked(a.id)&&!S.w.q.some(v=>v.id===a.id)&&!S.w.log.some(v=>v.id===a.id)&&item(a.id).targets.join()==e.targets.join())
 return h(tx('Machine busy','الجهاز مشغول'))+p(T(e.name))+choices.map(a=>{
 let f=item(a.id),v=S.available[f.eq]
 return card(h(T(f.name))+p(esc(f.eq)+' · '+T(a.reason))+guide(a.id)+p(tx('Use only if familiar and cleared for you. Check load separately.','اختر فقط تمرينا مألوفا ومناسبا لك وراجع الوزن.'))+
 (v===true?main('swap:'+a.id,tx('Use instead','استبدال')):btn('confirm:'+a.id,(v===false?tx('Unavailable','غير متاح'):tx('Unconfirmed','غير مؤكد'))+' · '+tx('Confirm available','تأكيد التوفر')))+
 (v!==false?btn('missing:'+a.id,tx('Unavailable today','غير متاح اليوم')):''))}).join('')+
 (!choices.length?p(tx('No matching alternative in your plan.','لا يوجد بديل مطابق في خطتك.')):'')+options()
}
function options(){return (S.w.q.length>1?btn('defer',tx('Move to end','تأجيل للنهاية')):'')+btn('skip',tx('Skip exercise','تخطي التمرين'))}
function timer(w){if(demo()&&!blocked(current().id))return demoRest(w)
 let q=current()
 return card('<div class=center><b>'+(q?tx('REST · NEXT','راحة · التالي'):tx('CARDIO','كارديو'))+'</b></div><div class=clock></div>'+
 (q?h(T(item(q.id).name))+p(esc(item(q.id).eq)+' · '+(q.i+1)+' / '+item(q.id).targets.length+' · '+item(q.id).targets[q.i]+tx(' reps',' عدة'))+guide(q.id):'')+
 main('endtimer',q?tx('End rest','إنهاء الراحة'):tx('Finish cardio','إنهاء الكارديو'))+row(btn('extend','+30 s'),btn('pause',tx('Pause','إيقاف مؤقت'))))
}
function workout(){
 let w=S.w,q=current()
 if(w.paused)return card(h(esc(w.name))+main('resume',tx('Resume','متابعة'))+btn('stop',tx('End & save partial','إنهاء وحفظ الجزء المنجز'),'warn'))
 if(w.until)return timer(w)
 if(!q)return main('go',tx('Start countdown','ابدأ العد'))
 if(blocked(q.id))return h(tx('Exercise blocked','تمرين محظور'))+p(T(item(q.id).name))+options()+btn('pause',tx('Pause','إيقاف مؤقت'))
 if(view==='busy'||!safe(q.id))return busy(q)+btn('pause',tx('Pause','إيقاف مؤقت'))
 let e=item(q.id),i=q.i,n=e.targets[i],last=[...w.log].reverse().find(l=>l.id===q.id&&l.kg)||S.h.flatMap(x=>x.log.slice().reverse()).find(l=>l.id===q.id&&l.key===P.key&&l.kg)
 if(demo())return demoLift(w,q,last)
 return '<small>'+esc(w.name)+' · '+(w.total-w.q.length+1)+' / '+w.total+'</small><progress value="'+i+'" max="'+e.targets.length+'"></progress>'+
 h(T(e.name))+'<b>'+esc(e.eq)+'</b>'+guide(q.id)+
 card(row('<b>'+tx('Set ','مجموعة ')+(i+1)+' / '+e.targets.length+'</b>','<strong>'+e.targets.map((a,j)=>j===i?'<b>['+a+']</b>':a).join(' · ')+'</strong>')+
 row('<label>'+tx('Reps','التكرار')+'<input id=reps type=number min=1 max=999 inputmode=numeric value="'+esc(q.reps??n)+'"></label>','<label>'+tx('Load','الوزن')+' · kg<input id=kg type=number min=0 max=9999 step=any inputmode=decimal placeholder="–" value="'+esc(q.kg??last?.kg??'')+'"></label>')+
 main('log',tx('✓  Complete set','✓  إنهاء المجموعة')))+row(btn('busy',tx('Machine busy','الجهاز مشغول')),btn('pause',tx('Pause','توقف مؤقت')),btn('pain',tx('Pain','ألم'),'warn'))+fold(tx('Next / previous / skip','التالي / السابق / تخطي'),options()+(w.undo?btn('undo',tx('Undo last set','تراجع عن آخر مجموعة')):''))
}
function render(){
 document.documentElement.dir=S.ar?'rtl':'ltr';document.documentElement.lang=S.ar?'ar':'en'
 let id=view.split(':')[1],back=view&&!['done'].includes(view)
 root.innerHTML='<header><strong>❯❯ STRIDE</strong>'+ (back?btn('back',tx('Back','رجوع')):'')+btn('lang',S.ar?'EN':'عربي')+'</header>'+
 (!P?card('<b>01 / 01</b><h1>'+tx('Bring your plan.','خطتك معك.')+'</h1>'+p(tx('Choose your private JSON file once. Your workouts stay in this browser.','اختر ملف JSON الخاص مرة واحدة. تبقى التمارين في هذا المتصفح.'))+file(tx('Choose plan','اختر الخطة')),'hero'):
 S.w?workout():view==='history'?history():view==='settings'?settings():id?h(T(item(id).name))+guide(id):view==='done'?card(h(tx('Session saved','تم الحفظ'))+p(S.h[0].log.length+tx(' sets · ',' مجموعة · ')+fmt(Math.round(S.h[0].ms/1000)))+main('back',tx('Next session','الحصة التالية'))+btn('history',tx('History','السجل'))):home())+'<footer>'+version()+'</footer>'
 const v=root.querySelector('video')
 if(v){const b=root.querySelector('[data-go=movie]');v.muted=true;v.onpause=()=>b.textContent='▶';v.onplaying=()=>b.textContent='Ⅱ';v.play().catch(()=>b.textContent='▶')}
 tick()
}
function speak(s){
 if(!S.voice||!window.speechSynthesis)return
 let msg=new SpeechSynthesisUtterance(s);msg.lang=S.ar?'ar-SA':'en-US';speechSynthesis.cancel();speechSynthesis.speak(msg)
}
function finish(status){
 let w=S.w;w.ms=(w.paused||now())-w.start-w.breaks;w.status=status
 if(status==='Complete'&&w.day<P.cycle&&w.log.length)S.next=(w.day+1)%P.cycle
 delete w.undo;S.h.unshift(w);S.w=null;S.available={};day=S.next;view='done'
}
function advance(){
 let w=S.w;w.q.shift();if(!w.q.length)finish(w.log.length?'Complete':'Skipped')
}
function act(a,id){
 let w=S.w,q=current(),t=now()
 view=''
 switch(a){
 case 'day':day=+id;break
 case 'preview':view=a+':'+id;break
 case 'history':case 'settings':case 'busy':view=a;break
 case 'resetdemo':P=demoPlan();day=S.next=0;save(true);break
 case 'lang':S.ar=!S.ar;break
 case 'block':S.blocked=blocked(id)?S.blocked.filter(i=>i!==id):S.blocked.concat(id);view='settings';break
 case 'sound':S.voice=!S.voice;speak(tx('Voice on','تم تشغيل الصوت'));view='settings';break
 case 'time':S.rest=+id;view='settings';break
 case 'restday':day=S.next=(day+1)%P.cycle;break
 case 'start':case 'cardio':{
 let d=P.days[day],c=a==='cardio'
 S.w={name:c?'Cardio':d.name[+S.ar],day:c?null:day,start:t,breaks:0,ready:t,total:d.ids.length,q:c?[]:d.ids.map(id=>({id,i:0})),log:[],events:[],until:c?t+P.cardio*60000:0}
 break}
 case 'log':{
 let r=document.querySelector('#reps'),k=document.querySelector('#kg')
 if(!r.value||!r.checkValidity()||!k.checkValidity()||!Number.isInteger(+r.value))return alert(tx('Check your entries','راجع القيم'))
 let e=item(q.id)
 w.undo=structuredClone(w.q)
 w.log.push({key:P.key,id:q.id,name:e.name[+S.ar]+' · '+e.eq,n:+r.value,target:e.targets[q.i],kg:k.value,sec:Math.max(0,Math.round((t-w.ready)/1000))})
 delete q.reps;delete q.kg
 if(++q.i>=e.targets.length)advance()
 if(S.w){w.until=t+S.rest*1000;speak(tx('Rest','راحة'))}
 break}
 case 'undo':if(w.undo){w.q=w.undo;w.log.pop();delete w.undo;w.ready=t}break
 case 'pause':w.paused=t;break
 case 'resume':{let diff=t-w.paused;w.breaks+=diff;w.ready+=diff;if(w.until)w.until+=diff;delete w.paused;break}
 case 'stop':finish('Partial');break
 case 'pain':S.blocked.push(q.id);w.events.push('Pain · '+item(q.id).name[+S.ar]);finish('Pain');break
 case 'extend':w.until+=30000;break
 case 'endtimer':if(q){w.until=0;w.ready=t;speak(item(q.id).name[+S.ar])}else finish('Cardio');break
 case 'missing':case 'confirm':S.available[item(id).eq]=a==='confirm';view='busy';break
 case 'defer':case 'skip':case 'swap':
 w.events.push(a+' · '+item(q.id).name[+S.ar]+(id?' → '+item(id).name[+S.ar]:''));w.ready=t;delete w.undo
 if(a==='skip')advance()
 else if(a==='swap')w.q[0]={id,i:q.i}
 else w.q.push(w.q.shift())
 break
 case 'export':{
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify({plan:P,state:S})],{type:'application/json'}));link.download='Stride-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);view='settings';break}
 }
 save();render();scrollTo(0,0)
}
function tick(){
 let w=S.w;if(!w?.until||w.paused)return
 let s=Math.ceil((w.until-now())/1000)
 if(s<=0)return act('endtimer')
 let c=document.querySelector('.clock');if(c)c.textContent=fmt(s)
}
setInterval(tick,250);document.addEventListener('visibilitychange',tick)
root.onclick=e=>{
 let b=e.target.closest('button');if(!b)return
 if(b.dataset.go==='lang'){S.ar=!S.ar;save();render();return}
 if(b.dataset.go==='edit'){const d=document.querySelector('#inputs');d.hidden=!d.hidden;return}
 if(b.dataset.go==='movie'){let v=root.querySelector('video');if(v.paused)v.play().catch(()=>{});else v.pause();return}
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
 if(!Array.isArray(state.blocked)||!state.photos||!state.available||!Array.isArray(state.h)||state.w||!plan.days[state.next])throw Error()
 if(P&&P.key!==plan.key&&!data.state){state.photos={};state.blocked=S.blocked.length?Object.keys(plan.items):[]}
 P=plan;S=state;day=S.next;view='';save(true)
 navigator.storage?.persist?.()
 }else{
 let im=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height))
 c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.photos[id]=c.toDataURL('image/jpeg',.8);save()
 }
 render()
 }catch(err){alert(tx('Cannot open file. Check the format.','تعذر فتح الملف. راجع التنسيق.'))}
}