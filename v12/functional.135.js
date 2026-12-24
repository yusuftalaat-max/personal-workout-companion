// Generic, editable complementary template. No private plan content.
const functionalPlanId='1d90f6f3-3d27-4b7e-91df-ab156e130731'
const functionalRows=[
 ['910001','Reverse lunge','اندفاع خلفي','No equipment',['Legs','Quads','Glutes'],8,30,'Step back slowly; hold a rack lightly for balance. Keep the front knee tracking with the toes; use a comfortable depth.','اخطُ للخلف ببطء واستند بخفة للتوازن. حافظ على اتجاه الركبة مع أصابع القدم وانزل بمدى مريح.','https://www.dvidshub.net/video/692857/reverse-lunge',true,false,false,'8–10'],
 ['910002','Cable Pallof press','ضغط بالوف بالكابل','Cable',['Core'],10,75,'Set the pulley at chest height. Stand side-on, press the handle forward without twisting, and return slowly.','اضبط البكرة على مستوى الصدر وقف جانبياً. ادفع المقبض للأمام دون التفاف وعد ببطء.','https://hawkesphysiotherapy.co.uk/exercise/cable-exercise-band-pallof-press/',true,false,true,'10','910013'],
 ['910003','Forearm plank','بلانك على الساعدين','Mat',['Core'],40,30,'Elbows under shoulders; brace and breathe. Keep hips level. Stop if your shoulder or back hurts.','ضع المرفقين تحت الكتفين وشد البطن وتنفس. ثبّت الحوض وتوقف عند ألم الكتف أو الظهر.','https://us.physitrack.com/home-exercise-video/plank-on-forearms',false,true,false,'35–45'],
 ['910004','Slow dead bug','ديد بغ ببطء','Mat',['Core'],8,75,'Lie on your back, knees raised. Keep your lower back steady. Extend opposite arm and leg only as far as comfortable.','استلقِ على ظهرك وارفع الركبتين. ثبّت أسفل الظهر ومد الذراع والساق المتعكسين بمدى مريح.','https://www.acefitness.org/resources/everyone/exercise-library/147/supine-dead-bug/',true,false,false,'8'],
 ['910005','Side plank hip dips','بلانك جانبي مع خفض الحوض','Mat',['Core'],6,30,'Advanced. Check shoulder loading with a physiotherapist first if painful. Forearm under shoulder; lower hips slightly and lift without twisting. If not ready, choose heel taps.','متقدم. استشر أخصائي علاج طبيعي إذا كان تحميل الكتف مؤلماً. ضع الساعد تحت الكتف واخفض الحوض قليلاً ثم ارفعه دون التفاف. البديل لمس الكعبين.','https://www.muscleandstrength.com/exercises/side-plank-with-hip-dip',true,false,false,'6–8','910014',true],
 ['910006','90/90 hip switches','تبديل الوركين ٩٠/٩٠','Mat',['Glutes','Mobility'],8,75,'Sit with bent knees; support yourself with hands. Rotate hips slowly side to side within a comfortable range; do not force the knees down.','اجلس مع ثني الركبتين واستند باليدين. حرّك الوركين ببطء من جانب لآخر بمدى مريح ولا تضغط الركبتين للأسفل.','https://theprehabguys.com/vimeo-video/90-90-hip-switch-stretch/',false,false,false,'8 total'],
 ['910007','Kettlebell swing','تأرجح الكيتل بيل','Kettlebell',['Glutes','Hamstrings','Full body'],10,30,'Advanced. Learn the hip hinge with a trainer first. Drive from hips, not arms; use two hands and keep swing below shoulder height. If not ready, use a kettlebell deadlift.','متقدم. تعلّم حركة مفصل الورك مع مدرب أولاً. ادفع بالوركين لا بالذراعين واستخدم اليدين حتى أقل من مستوى الكتف. البديل رفعة الكيتل بيل.','https://www.dvidshub.net/video/548744/kettlebell-swing',false,false,true,'10','910015',true],
 ['910008','Reverse crunch','كرنش عكسي','Mat',['Core'],12,75,'Lie down with bent knees. Gently curl pelvis toward ribs; lower slowly without swinging.','استلقِ مع ثني الركبتين. ارفع الحوض قليلاً باتجاه الضلوع ثم انزل ببطء دون تأرجح.','https://www.acefitness.org/resources/everyone/blog/5250/4-core-movements-for-beginners/',false,false,false,'12'],
 ['910009','Supported single-leg Romanian deadlift','رفعة رومانية على ساق واحدة مع دعم','Dumbbell',['Hamstrings','Glutes','Legs'],8,30,'Hold a rack for balance, start without load. Hinge at hips with soft knee, keep hips level; use a short range.','استند للحامل للتوازن وابدأ دون وزن. انحنِ من الوركين مع ثني خفيف للركبة وثبات الحوض وبمدى قصير.','https://www.acefitness.org/resources/everyone/exercise-library/127/single-arm-single-leg-romanian-dead-lift/',true,false,true,'8'],
 ['910010','Cable woodchopper','دوران الجذع بالكابل','Cable',['Core'],8,75,'Advanced. Cable at chest height, light load, turn smoothly through hips and trunk in a comfortable range. Allow feet to pivot; never twist a planted knee.','متقدم. اضبط الكابل على مستوى الصدر بوزن خفيف ولف الوركين والجذع بسلاسة بمدى مريح. اسمح للقدمين بالدوران ولا تلف الركبة المثبتة.','https://www.youtube.com/watch?v=7lYssrYsCRE',true,false,true,'8–10',null,true],
 ['910011','Kneeling ab wheel rollout','تمديد عجلة البطن من الركوع','Ab wheel + mat',['Core'],5,30,'Advanced and optional. Check shoulder load tolerance with a physiotherapist first if painful. Pad knees; brace and roll only a short distance without arching. Choose dead bug if not ready.','متقدم واختياري. استشر أخصائي علاج طبيعي إذا كان تحميل الكتف مؤلماً. ضع وسادة للركبتين وشد البطن وحرّك العجلة لمسافة قصيرة دون تقوس الظهر. البديل ديد بغ.','https://getmatchfit.uk/exercises/ab-wheel-rollout',false,false,false,'5–8','910004',true],
 ['910012','Suitcase carry','مشي بحمل وزن بجانب واحد','Dumbbell',['Core','Forearms','Full body'],40,75,'Walk on a clear level path. Keep shoulders and hips level; do not lean. Switch hands halfway (20 s each); choose a comfortable load.','امشِ على مسار مستوٍ وخالٍ. حافظ على مستوى الكتفين والوركين دون ميل. بدّل اليد بعد ٢٠ ثانية واختر وزناً مريحاً.','https://na.physitrack.com/home-exercise-video/suitcase-carry-with-a-dumbbell',false,true,true,'40'],
 ['910013','Band Pallof press','ضغط بالوف بشريط مقاومة','Resistance band',['Core'],10,75,'Secure the band at chest height. Stand side-on, press straight forward and resist rotation.','ثبّت الشريط عند مستوى الصدر وقف جانبياً وادفع للأمام دون دوران.','https://hawkesphysiotherapy.co.uk/exercise/cable-exercise-band-pallof-press/',true,false,false,'10'],
 ['910014','Supine heel taps','لمس الكعبين من الاستلقاء','Mat',['Core'],8,30,'Lie on back, knees raised, arms relaxed. Lower one heel toward the mat while keeping the lower back steady; alternate.','استلقِ وارفع الركبتين وأرخِ الذراعين. اخفض كعباً نحو الحصيرة مع ثبات أسفل الظهر وبدّل الجانبين.','https://www.youtube.com/watch?v=Xxv-9mA3qLc',true,false,false,'8'],
 ['910015','Kettlebell deadlift','رفعة الكيتل بيل','Kettlebell',['Legs','Glutes','Hamstrings'],10,30,'Stand over the bell. Hinge at hips and bend knees gently, then stand up without swinging.','قف فوق الوزن وانحنِ من الوركين مع ثني الركبتين قليلاً ثم قف دون تأرجح.','https://www.nasm.org/resource-center/exercise-library/kettlebell-deadlift',false,false,true,'10']
]
const functionalIds=new Set(functionalRows.map(r=>r[0]))
function addFunctionalBank(){
 for(const [id,en,ar,eq,groups,n,rest,cue,cueAr,url,perSide,timed,load,range,alt,advanced] of functionalRows){
  if(P.items[id])continue
  bank[id]={functional:true,name:[en,ar],eq,groups,cue:[cue,cueAr],tutorial:url,perSide,timed:timed?n:undefined,load,range,advanced,targets:[n,n],rest,alts:alt?[{id:alt,reason:['Alternative · adjust target and load to suit','بديل · اضبط التكرار والوزن حسب القدرة']}]:[]}
  if(functionalMedia[id])Object.assign(bank[id],{localDemo:functionalMedia[id],image:functionalMedia[id].poster})
  if(id==='910003'&&!bank[id].localDemo)Object.assign(bank[id],{image:clips[458]?.image,credit:clips[458]?.credit,author:clips[458]?.author})
  // Reuse a coach illustration only when the exercise title matches exactly; never
  // export it or use a different variation as the demonstration.
  const match=Object.values(P.items).find(v=>v.name?.[0]?.trim().toLowerCase()===en.toLowerCase())
  if(match?.image&&!bank[id].image)Object.assign(bank[id],{image:match.image,coachIllustration:true})
 }
 Object.assign(arabic,{'No equipment':'دون معدات','Kettlebell':'كيتل بيل','Ab wheel + mat':'عجلة البطن وحصيرة','Resistance band':'شريط مقاومة'})
}
function functionalTemplate(){
 const days=[['Workout A · Stability & mobility','تمرين أ · الثبات والمرونة'],['Workout B · Strength & dynamic core','تمرين ب · القوة والبطن الديناميكي']].map((name,i)=>{
  const rows=functionalRows.slice(i*6,i*6+6)
  return {name,rest:false,paired:true,ids:rows.map(r=>r[0]),config:Object.fromEntries(rows.map(r=>[r[0],{targets:[r[5],r[5]],rest:r[6]}]))}
 })
 return {id:functionalPlanId,title:'Functional Strength, Core & Mobility',titleAr:'القوة الوظيفية والبطن والمرونة',days,cycle:2,notes:['Start with one session weekly; add the second only if you recover well. Warm up for five minutes. Alternate one set of each exercise in a block, then rest; do not rush. Replace existing extra core work. Advanced movements are optional; learn them with a qualified trainer and seek physiotherapy guidance for painful joints. Stop for joint pain, instability or swelling.','ابدأ بحصة أسبوعياً وأضف الثانية إذا كان التعافي جيداً. أحمِ الجسم خمس دقائق. بدّل بين تمريني كل مجموعة ثم استرح دون استعجال. استبدل تمارين البطن الإضافية. التمارين المتقدمة اختيارية؛ تعلّمها مع مدرب واستشر أخصائي علاج طبيعي عند ألم المفاصل. توقف عند الألم أو عدم الثبات أو التورم.']}
}
function ensureFunctionalPlan(force=false){
 if([...functionalIds].some(id=>P.items[id]))return false
 if(S.functionalTemplateAdded&&!force)return false
 S.plans??={}
 if(!S.plans[functionalPlanId])S.plans[functionalPlanId]=functionalTemplate()
 S.functionalTemplateAdded=true
 return true
}
function functionalGuide(e){
 const m=e.localDemo
 const demo=m?.video?'<div class="film embedded"><video muted autoplay loop playsinline preload="auto" aria-label="'+T(e.name)+'" poster="'+esc(m.poster)+'" data-local="'+esc(m.video)+'"></video>'+btn('movie','Ⅱ')+'</div>':e.image?'<img class=demo src="'+esc(e.image)+'" alt="'+T(e.name)+'">':''
 return demo+(m?.note?p(T(m.note)):'')+
 '<div class=gear>'+gear(e)+(e.advanced?' · '+tx('Advanced · optional','متقدم · اختياري'):'')+'</div><div class=cue>'+T(e.cue)+'</div>'+
 (m?fold(tx('Source & optional tutorial','المصدر والشرح الاختياري'),'<a href="'+esc(m.source)+'" target="_blank" rel="noreferrer">'+esc(m.credit)+'</a><a href="'+esc(e.tutorial)+'" target="_blank" rel="noreferrer">'+tx('Additional tutorial ↗','شرح إضافي ↗')+'</a>'):'<a href="'+esc(e.tutorial)+'" target="_blank" rel="noreferrer">'+tx('View technique demonstration ↗','شاهد طريقة التمرين ↗')+'</a>')+
 (!m&&!e.image?p(tx('Online demonstration · no offline clip yet','عرض عبر الإنترنت · لا يوجد مقطع محلي بعد')):e.coachIllustration?p(tx('Illustration from your coach plan','رسم من خطة المدرب')):'')+
 (e.credit?fold(tx('Image credit','مصدر الصورة'),'<a href="'+esc(e.credit)+'" target="_blank" rel="noreferrer">'+esc(e.author)+' / wger</a><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>'):'')
}
function blockName(i){return tx('Block ','المجموعة ')+(i+1)}
function pairFor(w,orig){return w.paired?Math.floor(w.order.indexOf(orig)/2):-1}
function planTitle(x){return S.ar&&x.titleAr?x.titleAr:x.title}
function functionalBlock(w){const q=current();return w.paired&&q?p(blockName(pairFor(w,q.orig))+' · '+tx('Alternating sets','مجموعات بالتناوب')):''}
