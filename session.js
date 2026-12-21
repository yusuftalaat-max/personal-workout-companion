const library={
101:['squat','Dumbbell squat','سكوات بالدمبل','Weights at shoulders. Keep heels down as you sit back, then stand.','ثبّت الدمبل عند الكتفين والكعبين على الأرض. انزل ثم قف.',105,'Same movement without weights','نفس الحركة دون أوزان'],
102:['row','Bent-over row','تجديف بالدمبل','Hinge at the hips. Keep your back steady and draw your elbows toward your ribs.','انحن من الوركين وثبّت الظهر واسحب المرفقين نحو الضلوع.',106,'Seated pull with a band','سحب جالس بشريط مقاومة'],
103:['press','Seated shoulder press','ضغط كتف جالس','Support your back. Press smoothly overhead, then lower to shoulder height.','اسند ظهرك وارفع الدمبل بسلاسة ثم أنزله إلى مستوى الكتفين.'],
104:['curl','Biceps curl','ثني الذراعين','Elbows by your sides. Curl both weights and lower slowly.','ثبّت المرفقين بجانب الجسم وارفع الدمبل ثم أنزله ببطء.',107,'Same weights, neutral grip','نفس الدمبل بقبضة محايدة'],
105:['air','Bodyweight squat','سكوات بوزن الجسم','Reach forward as you sit back. Keep heels down and stand tall.','مد ذراعيك عند النزول. ثبّت الكعبين ثم قف.'],
106:['band','Seated band row','تجديف بشريط مقاومة','Secure the band around both feet. Sit tall and draw your elbows back.','ثبّت الشريط حول القدمين واجلس باستقامة ثم اسحب المرفقين للخلف.'],
107:['hammer','Alternating hammer curl','ثني تبادلي بقبضة محايدة','Palms face in. Alternate arms and count each side separately.','وجّه الكفين للداخل وبدّل بين الذراعين واحسب لكل جانب.']
}
const kit={squat:['Dumbbells','دمبل'],press:['Dumbbells + bench','دمبل ومقعد'],band:['Resistance band','شريط مقاومة'],air:['No equipment','دون معدات']}
function demoPlan(rows=[[101,8,8],[102,8,8],[103,8,8],[104,8,8]],custom=false){
 let items={}
 for(let [id,[clip,en,ar,c,d,alt,a,b]] of Object.entries(library)){
 let gear=kit[clip]?clip:'squat'
 items[id]={clip,gear,eq:kit[gear][0],image:motion[clip][1],name:[en,ar],cue:[c,d],targets:[8,8],alts:alt?[{id:String(alt),reason:[a,b]}]:[]}
 }
 if(!Array.isArray(rows)||!rows.length||rows.length>4)throw Error()
 let ids=[]
 for(let r of rows){
 if(!Array.isArray(r)||r.length<2||r.length>9||!Number.isInteger(r[0])||r[0]<101||r[0]>104||ids.includes(String(r[0]))||!r.slice(1).every(n=>Number.isInteger(n)&&n>0&&n<=50))throw Error()
 ids.push(String(r[0]));let e=items[r[0]];e.targets=r.slice(1);for(let a of e.alts)items[a.id].targets=e.targets
 }
 return {version:1,key:'stride-demo',rest:60,items,days:[{name:custom?['My workout','تماريني']:['Full body','الجسم بالكامل'],ids}],cycle:1,rows,custom,notes:['','']}
}
const demo=()=>P?.key==='stride-demo'
let invited
if(location.hash.startsWith('#session=')){
 const token=location.hash.slice(9)
 window.history.replaceState(null,'',location.pathname+location.search)
 try{invited=demoPlan(JSON.parse(atob(token)),true)}catch{console.warn('Invalid session')}
}
function film(id){
 let e=item(id)
 return '<div class="film"><video muted autoplay loop playsinline preload="auto" aria-label="'+T(e.name)+'" poster="'+e.image+'" src="'+motion[e.clip][0]+'"></video><button data-go="movie" aria-label="'+tx('Pause or play demo','إيقاف أو تشغيل العرض')+'">Ⅱ</button></div>'+
 '<div class="gear">'+(motion[e.gear][2]?'<img alt="" src="'+motion[e.gear][2]+'">':'')+T(kit[e.gear])+'</div><div class="cue">'+T(e.cue)+'</div>'
}
function dashboard(){
 const d=P.days[day],count=d.ids.reduce((n,id)=>n+item(id).targets.length,0)
 return '<section class="cover" style="background-image:linear-gradient(90deg,#071710fa,#07171099 57%,#07171042),url('+motion.squat[2]+')"><b>'+tx('STRENGTH   /   SESSION','تمارين القوة')+'</b><h1>'+T(d.name)+'</h1><span>'+d.ids.length+tx(' exercises',' تمارين')+' · '+count+tx(' sets',' مجموعات')+' · '+S.rest+tx('s rest','ث راحة')+'</span></section>'+
 main('start',tx('Start workout  →','ابدأ التمرين  ←'))+
 '<div class="label">'+tx('TODAY’S LINEUP','تمارين اليوم')+'</div>'+
 d.ids.map((id,j)=>{let e=item(id);return btn('preview:'+id,'<small>0'+(j+1)+'</small>'+pic(id)+'<span>'+T(e.name)+'<br><small>'+T(kit[e.gear])+' · '+e.targets.join(' / ')+'</small></span><b>›</b>','tile')}).join('')+
 row(btn('history',tx('History','السجل')),btn('settings',tx('Settings','الإعدادات')))+
 (P.custom?btn('resetdemo',tx('Return to demo','العودة للتجربة')):'')+
 fold(tx('Session notes & credits','عن التمارين والمصادر'),p(tx('General demo. Use familiar movements and comfortable loads. Stop if you feel pain.','تجربة عامة. اختر حركات مألوفة وأوزانا مريحة وتوقف عند الألم.'))+p('Video by Capt. Matthew Holfinger, U.S. Marine Corps Training and Education Command, via DVIDS. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.')+'<a href="https://github.com/yusuftalaat-max/personal-workout-companion#media" target="_blank" rel="noreferrer">DVIDS ↗</a>')
}
function demoBusy(q){
 let e=item(q.id),alts=e.alts.filter(a=>safe(a.id)&&!S.w.q.some(v=>v.id===a.id)&&!S.w.log.some(v=>v.id===a.id))
 return h(tx('Equipment busy?','الجهاز مشغول؟'))+
 alts.map(a=>'<b>'+T(a.reason)+'</b>'+h(T(item(a.id).name))+film(a.id)+main('use:'+a.id,tx('Available · use this','متاح · استخدم البديل'))).join('')+
 (!alts.length?card(tx('No matching substitute. Come back later or skip this exercise.','لا يوجد بديل مناسب. عُد لاحقا أو تخطّ التمرين.')):'')+row(options())
}
function demoLift(w,q,last){
 const e=item(q.id),i=q.i,n=e.targets[i],load=!['band','air'].includes(e.gear)
 return row('<b>'+tx('Exercise ','تمرين ')+(w.total-w.q.length+1)+' / '+w.total+'</b>','<small>'+tx('Set ','مجموعة ')+(i+1)+' / '+e.targets.length+'</small>')+
 h(T(e.name))+film(q.id)+
 '<div class="dose"><strong>'+n+tx(e.clip==='hammer'?' each side':' reps',e.clip==='hammer'?' لكل جانب':' تكرارات')+'</strong>'+btn('edit',tx('Adjust','تعديل')+(last?.kg&&load?' · '+esc(last.kg)+' kg':''))+'</div>'+
 '<div id="inputs" '+(q.reps||q.kg?'':'hidden')+'>'+row('<label>'+tx('Reps','التكرار')+'<input id=reps type=number min=1 max=999 inputmode=numeric value="'+esc(q.reps??n)+'"></label>','<label '+(load?'':'hidden')+'>'+tx('kg per hand','كجم لكل يد')+'<input id=kg type=number min=0 max=9999 step=any inputmode=decimal placeholder="–" value="'+esc(q.kg??last?.kg??'')+'"></label>')+'</div>'+
 main('log',tx('✓  Complete set','✓  إنهاء المجموعة'))+
 row(btn('busy',tx('Machine busy','الجهاز مشغول')),btn('pause',tx('Pause','توقف مؤقت')),btn('pain',tx('Pain','ألم'),'warn'))+
 fold(tx('More options','خيارات أخرى'),options()+(w.undo?btn('undo',tx('Undo last set','تراجع عن آخر مجموعة')):''))
}
function demoRest(w){
 const q=current(),e=item(q.id)
 return '<div class=center><b>'+tx('REST','استراحة')+'</b><div class=clock></div></div>'+row('<b>'+tx('UP NEXT','التالي')+'</b>','<small>'+tx('Set ','مجموعة ')+(q.i+1)+' / '+e.targets.length+'</small>')+h(T(e.name)+' · '+e.targets[q.i]+tx(e.clip==='hammer'?' per side':' reps',e.clip==='hammer'?' لكل جانب':' تكرارات'))+
 film(q.id)+main('endtimer',tx('End rest','إنهاء الراحة'))+row(btn('extend','+30 s'),btn('pause',tx('Pause','توقف مؤقت')))
}