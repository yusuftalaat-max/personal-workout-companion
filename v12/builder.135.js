const additions=[
[73,'Barbell bench press','ضغط صدر بالبار','Barbell + bench','Keep feet planted. Lower to chest level with control. Use a spotter.','ثبّت القدمين وأنزل البار بتحكم لمستوى الصدر مع مساعد.'],
[95,'Cable curl','ثني بالكابل','Cable','Keep elbows close and wrists straight. Lower slowly.','ثبّت المرفقين بجانبك وحافظ على استقامة الرسغين.',104],
[366,'Seated leg curl','ثني الساق جالسا','Leg curl','Align knees with the pivot. Curl the pad down, then ease back.','حاذِ الركبتين مع المحور واسحب الوسادة للأسفل ثم عد ببطء.'],
[475,'Pull-up','عقلة','Pull-up bar','Pull elbows down without swinging. Lower under control.','اسحب المرفقين للأسفل دون تأرجح وانزل بتحكم.'],
[507,'Romanian deadlift','رفعة رومانية','Barbell','Hinge at the hips with soft knees. Keep the bar close.','ادفع الوركين للخلف مع ثني بسيط للركبة وأبق البار قريبا.'],
[294,'Barbell hip thrust','دفع الحوض بالبار','Barbell + bench','Brace upper back against bench. Lift hips without arching the back.','اسند أعلى الظهر وارفع الحوض دون تقويس الظهر.'],
[590,'Seated calf raise','رفع السمانة جالسا','Calf machine','Place pads above knees. Raise heels and lower slowly.','ضع الوسادتين أعلى الركبتين وارفع الكعبين ثم انزل ببطء.'],
[465,'Preacher curl','ثني على مسند','Preacher bench','Keep upper arms supported. Curl without lifting shoulders.','ثبّت العضدين على المسند واثن المرفقين دون رفع الكتفين.',104],
[275,'Cable hammer curl','ثني مطرقة بالكابل','Cable + rope','Keep palms facing in and elbows by your sides.','وجّه الكفين للداخل وثبّت المرفقين بجانبك.',107],
[238,'Dumbbell fly','تفتيح بالدمبل','Dumbbell + bench','Keep a slight bend in the elbows. Bring weights together in an arc.','اثن المرفقين قليلا وضم الدمبل في مسار قوسي.'],
[458,'Forearm plank','بلانك','Mat','Elbows under shoulders. Keep hips level and breathe.','ضع المرفقين تحت الكتفين وثبّت الحوض وتنفس.',0,30],
[1615,'Treadmill walk','مشي على السير','Treadmill','Attach safety clip. Start slowly and walk upright.','ثبّت مشبك الأمان وابدأ ببطء مع استقامة الجسم.',213,300],
[1618,'Stationary bike','دراجة ثابتة','Bike','Adjust seat for a slight knee bend at the bottom. Start easy.','اضبط المقعد لثني بسيط للركبة أسفل الحركة وابدأ بهدوء.',212,300]]
let bank={},draft,di=0,picks=[],filter='',query='',replaceId='',kitFilter=''
let selected=''
const active=()=>S.plans?.[selected]||P
const position=id=>id===(S.active||'')?S.next:(S.positions?.[id||'base']||0)
const inSession=()=>['work','list','busy'].includes(view)||(view.startsWith('preview:')&&origin==='list')
function buildBank(){
 if(!demo())protect(P)
 bank={...demoPlan().items}
 additions.forEach(([k,en,ar,eq,c,d,alt,timed],i)=>{
 bank[i+201]={...clips[k],generic:true,name:[en,ar],eq,cue:[c,d],timed,targets:timed?[timed]:[10,10,10],alts:alt?[{id:String(alt),reason:['Similar exercise · adjust effort','تمرين مشابه · اضبط الجهد']}]:[]}
 })
 Object.assign(bank,structuredClone(P.items))
 addFunctionalBank()
 Object.assign(arabic,{'Barbell + bench':'بار ومقعد','Pull-up bar':'عقلة','Calf machine':'جهاز السمانة','Preacher bench':'مسند الذراعين',Treadmill:'سير',Bike:'دراجة'})
}
function genericGuide(e){
 return (e.movie?'<div class=film><video playsinline muted autoplay loop poster="'+e.image+'" src="'+e.movie+'"></video>'+btn('movie','Ⅱ')+'</div>':'<img class=demo src="'+e.image+'" alt="'+T(e.name)+'">')+'<div class=gear>'+gear(e)+'</div><div class=cue>'+T(e.cue)+'</div>'+fold(tx('Reference equipment · credits','معدات توضيحية · المصادر'),'<a href="'+e.credit+'" target="_blank" rel="noreferrer">'+esc(e.author)+' / wger · '+tx('adapted','معدّل')+'</a><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>')
}
const groups=[
['Chest','صدر',/bench press|flat press|incline press|chest fly|low fly|dumbbell fly/],
['Back','ظهر',/row|pulldown|pull-up|back extension|shrugs|face pull/],
['Shoulders','أكتاف',/shoulder|delt|lateral raise|face pull|shrugs/],
['Biceps','بايسبس',/^(?!.*leg).*curl|pull-up/],
['Triceps','ترايسبس',/triceps|pushdown|skull|bench press|shoulder press/],
['Forearms','ساعد',/hammer|pull-up/],
['Legs','أرجل',/squat|leg (extension|press|curl)|lunges|calf|deadlift/],
['Quads','أمامية',/squat|leg (extension|press)|lunges/],
['Hamstrings','خلفية',/leg curl|deadlift/],
['Calves','سمانة',/calf/],
['Glutes','أرداف',/squat|lunges|deadlift|hip thrust|leg press/],
['Core','بطن',/crunch|scissors|sit-up|leg raises|plank|back extension/],
['Cardio','كارديو',/bike|treadmill/],
['Full body','جسم كامل',/deadlift|dumbbell squat/],['Mobility','مرونة',/hip switches/]]
const matches=(id,g)=>bank[id].groups?.includes(g[0])||g[2].test(bank[id].name[0].toLowerCase())
const draftDay=()=>draft.days[di]
function lookup(id){
 let e=(inSession()&&S.w?.sourceDemo?.items[id])||P.items[id]||bank[id];if(!e)return
 let w=inSession()?S.w:null,orig=w?.q.find(q=>q.id===id)?.orig||id
 let cfg=w?w.config?.[orig]:selected?active().days[day]?.config?.[id]:null
 if(!w&&origin==='bank')cfg=null
 if(!w&&['editor','pick','review'].includes(origin)&&draft)cfg=draftDay()?.config[id]
 if(cfg&&w&&e.functional&&orig!==id&&functionalIds.has(orig))cfg={...cfg,targets:cfg.targets.map(()=>e.targets[0])}
 return cfg?{...e,...cfg}:e
}
let origin=''
function plans(){
 const w=S.w
 return (w?main('continue',tx('Resume workout','متابعة التمرين')+' · '+esc(w.name)):'')+
 h(tx('My plans','خططي'))+(demo()?p(tx('No account needed. Your plans and workout history stay on this device.','لا حاجة إلى حساب. تبقى خططك وسجل تمارينك على هذا الجهاز.')):'')+
 [P,...Object.values(S.plans||{})].map(x=>{
 const id=x===P?'':x.id,locked=w&&id===(S.active||'')
 const name=id?esc(planTitle(x)):demo()?tx('Starter workout','تمرين البداية'):tx('Coach plan','خطة المدرب')
 const next=x.days[position(id)]||x.days[0]
 return card(btn('select:'+id,'<span><b>'+name+'</b><br><small>'+x.cycle+tx(' days · Next · ',' أيام · التالي · ')+T(next.name)+'</small></span><b>'+tx('›','‹')+'</b>','tile')+
 row(btn('duplicate:'+id,tx('Duplicate','نسخ')),id&&!locked?btn('modify:'+id,tx('Edit','تعديل'))+btn('delete:'+id,tx('Delete','حذف'),'warn'):''),id?'':'hero')
 }).join('')+(!S.plans?.[functionalPlanId]&&![...functionalIds].some(id=>P.items[id])?btn('addFunctional',tx('＋ Add functional strength plan','＋ أضف خطة القوة الوظيفية')):'')+main('new',tx('＋ Create new plan','＋ إنشاء خطة جديدة'))
}
function adopt(){
 const next=position(selected)
 S.positions??={};S.positions[S.active||'base']=S.next
 S.active=selected;S.next=next
}
const entry=(key,value,type='text')=>'<input data-field="'+key+'" type="'+type+'" '+(type==='number'?'min="1" max="86400" inputmode="numeric"':'maxlength="64"')+' value="'+esc(value)+'">'
function editor(){
 return h(tx('Plan name','اسم الخطة'))+entry('title',draft.title)+draft.days.map((d,i)=>row(btn('editDay:'+i,T(d.name)+' · '+(d.rest?tx('Rest','راحة'):d.ids.length)+' ›'),btn('removeDay:'+i,'×','tiny warn'))).join('')+
 row(btn('addDay',tx('＋ Training day','＋ يوم تدريب')),btn('restDay',tx('＋ Rest day','＋ يوم راحة')))+main('savePlan',tx('Save plan','حفظ الخطة'))
}
function editDay(){
 let d=draftDay()
 return h(tx('Day name','اسم اليوم'))+entry('name',d.name[+S.ar])+(d.rest?'':btn('choose',tx('＋ Add exercises','＋ أضف تمارين'),'selected')+p(tx('New targets are editable defaults.','الأهداف الجديدة قيم افتراضية قابلة للتعديل.'))+d.ids.map((id,i)=>{
 let e=bank[id],c=d.config[id]
 return card(row(pic(id),btn('preview:'+id,T(e.name)))+row(i?btn('up:'+id,'↑'):'',i<d.ids.length-1?btn('down:'+id,'↓'):'',btn('choose:'+id,tx('Replace','استبدال')),btn('remove:'+id,tx('Remove','حذف'),'warn'))+
 '<details data-config="'+id+'" '+(d.ids.length<=2?'open':'')+'><summary>'+c.targets.length+tx(' sets · ',' مجموعات · ')+c.targets.join(' / ')+(e.timed?tx(' sec',' ث'):'')+' · '+tx('Edit','تعديل')+'</summary>'+row(btn('minus:'+id,'−'),'<b>'+c.targets.length+tx(' sets',' مجموعات')+'</b>',btn('plus:'+id,'＋'))+
 p(e.timed?tx('Seconds per set','ثوان لكل مجموعة'):tx('Reps per set','تكرارات المجموعة'))+'<div class=nums>'+c.targets.map((n,j)=>entry(id+':'+j,n,'number')).join('')+'</div>'+
 (c.targets.length>1?btn('copy:'+id,tx('Copy first to all','نسخ الأولى للجميع')):'')+row(tx('Rest · seconds','راحة بالثواني'),entry(id+':rest',c.rest,'number'))+'</details>')
 }).join(''))+main('back',tx('Done','تم'))
}
function bankPage(){
 let picking=view!=='bank',review=view==='review',ids=Object.keys(bank)
 return h(review?tx('Review selection','راجع الاختيارات'):tx('Exercises','التمارين'))+(review?'':'<input type=search placeholder="'+tx('Search exercises','ابحث عن تمرين')+'" value="'+esc(query)+'"><select><option value="">'+tx('All equipment','جميع المعدات')+'</option>'+[...new Set(ids.map(i=>bank[i].eq))].map(eq=>'<option '+(eq===kitFilter?'selected':'')+' value="'+esc(eq)+'">'+gear({eq})+'</option>').join('')+'</select><div class=groups>'+btn('group',tx('All','الكل'),!filter?'selected':'')+groups.map(g=>{
 let id=ids.find(i=>matches(i,g));return id?btn('group:'+g[0],pic(id)+tx(...g),filter===g[0]?'selected':''):''
 }).join('')+'</div>')+
 (review?picks:ids).map(id=>{
 let e=bank[id],sel=picks.includes(id)
 return '<div class=row data-bank="'+id+'">'+btn('preview:'+id,pic(id)+'<span>'+T(e.name)+'<br><small>'+gear(e)+(blocked(id)?' ⛔':'')+'</small></span>','tile')+(picking?draftDay().ids.includes(id)||blocked(id)?'<small>–</small>':btn('pick:'+id,sel?'✓':'＋','tiny '+(sel?'selected':'')):'')+'</div>'
 }).join('')+(picking&&picks.length?main(review?'apply':'review',(review?tx('Add','إضافة'):tx('Review','مراجعة'))+' · '+picks.length):'')
}
function narrow(){
 let g=groups.find(g=>g[0]===filter)
 document.querySelectorAll('[data-bank]').forEach(el=>{
 let i=el.dataset.bank,e=bank[i]
 el.hidden=view!=='review'&&!!((g&&!matches(i,g))||(kitFilter&&kitFilter!==e.eq)||!e.name.join(' ').toLowerCase().includes(query.toLowerCase().trim()))
 })
}
document.addEventListener('input',({target:t})=>{
 if(t.type==='search'){query=t.value;narrow()}
 if(t.tagName==='SELECT'){kitFilter=t.value;narrow()}
 if(!t.dataset.field)return
 let [k,j]=t.dataset.field.split(':')
 if(k==='title')draft.title=t.value
 else if(k==='name')draftDay().name=[t.value,t.value]
 else if(t.checkValidity()&&+t.value>0){
 let c=draftDay().config[k];if(j==='rest')c.rest=+t.value;else {c.targets[j]=+t.value
 t.closest('details').querySelector('summary').textContent=c.targets.length+tx(' sets · ',' مجموعات · ')+c.targets.join(' / ')+(bank[k].timed?tx(' sec',' ث'):'')+' · '+tx('Edit','تعديل')}
 }
})
document.addEventListener('change',({target:t})=>{
 if(t.dataset.field&&t.type==='number'&&(!t.checkValidity()||!+t.value)){
 let [k,j]=t.dataset.field.split(':'),c=draftDay().config[k];t.value=j==='rest'?c.rest:c.targets[j]
 }
})
function manage(a,id=''){

 let x=id?S.plans?.[id]:P,d=draft?.days[di],c=d?.config[id],i=d?.ids.indexOf(id)
 switch(a){
 case 'plans':case 'bank':if(view!==a){if(a==='bank'&&['pick','review'].includes(view))filter=query=kitFilter='';go(a)}return true
 case 'addFunctional':if(ensureFunctionalPlan(true))save();controls('home');return true
 case 'select':selected=id;go('plan',position(id));return true
 case 'delete':if(id&&confirm(tx('Delete this plan?','حذف الخطة؟'))){
 delete S.plans[id];if(S.active===id){selected='';adopt()}save();controls('home')}return true
 case 'new':case 'modify':case 'duplicate':
 draft=a==='new'?{title:'',days:[]}:{title:(id?x.title:tx('My workout','تماريني'))+(a==='duplicate'?tx(' copy',' نسخة'):''),cycle:x.cycle,cardio:x.cardio,notes:x.notes?.slice(),days:x.days.map(d=>({name:d.name.slice(),paired:!!d.paired,rest:!d.ids.length,ids:d.ids.slice(),config:structuredClone(d.config||Object.fromEntries(d.ids.map(i=>[i,{targets:(P.items[i]||bank[i]).targets.slice(),rest:S.rest}])))}))}
 draft.id=a==='modify'?id:crypto.randomUUID();go('editPlan');return true
 case 'addDay':case 'restDay':{
 let n=draft.days.length+1,r=a==='restDay';draft.days.push({name:r?['Rest','راحة']:['Day '+n,'يوم '+n],ids:[],config:{},rest:r});delete draft.cycle
 if(!r){di=n-1;go('editor');return true}break}
 case 'removeDay':draft.days.splice(+id,1);delete draft.cycle;break
 case 'editDay':di=+id;go('editor');return true
 case 'choose':picks=[];replaceId=id;filter=query=kitFilter='';go('pick');return true
 case 'group':filter=id;break
 case 'pick':picks=picks.includes(id)?picks.filter(i=>i!==id):replaceId?[id]:[...picks,id];break
 case 'review':go('review');return true
 case 'apply':
 for(let k of picks){
 if(replaceId){d.ids.splice(d.ids.indexOf(replaceId),1,k);delete d.config[replaceId]}
 else d.ids.push(k)
 d.config[k]={targets:bank[k].timed?[bank[k].timed]:[10,10,10],rest:S.rest}
 }
 picks=[];replaceId='';H.go(-2);return true
 case 'up':case 'down':d.ids.splice(i,1);d.ids.splice(i+(a==='up'?-1:1),0,id);break
 case 'remove':d.ids.splice(i,1);delete d.config[id];break
 case 'plus':if(c.targets.length<30)c.targets.push(c.targets.at(-1));break
 case 'minus':if(c.targets.length>1)c.targets.pop();break
 case 'copy':c.targets.fill(c.targets[0]);break
 case 'savePlan':
 if(!draft.title.trim()||!draft.days.some(d=>d.ids.length)||draft.days.some(d=>!d.name[0].trim()||(!d.rest&&!d.ids.length)))return alert(tx('Name your plan and add exercises to each training day.','سم الخطة وأضف تمارين لكل يوم تدريب.')),true
 draft.cycle??=draft.days.length;draft.notes??=['',''];S.plans??={};S.plans[draft.id]=structuredClone(draft);if(S.active===draft.id&&S.next>=draft.cycle)S.next=0;save();controls('home');return true
 default:return false
 }
 let expanded=[...document.querySelectorAll('[data-config][open]')].map(n=>n.dataset.config)
 let left=document.querySelector('.groups')?.scrollLeft,y=scrollY;render();for(let el of document.querySelectorAll('[data-config]'))if(expanded.includes(el.dataset.config))el.open=true
 if(left)document.querySelector('.groups').scrollLeft=left;scrollTo(0,y);return true
}

