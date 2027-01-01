(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const root=document.documentElement,main=$('main'),t=(ar,en)=>root.lang==='en'?en:ar
const pages={
 websites:['المواقع ومنصات الحجز','Websites & bookings','نعرض خدماتك ونربط المواعيد بجدول فريقك. جرّب حجز معاينة شقة من المخطط.','Show your services and sync bookings with your team. Try scheduling an apartment viewing.',0,'web'],
 guide:['دليل الوجهات','Wayfinding','','',4,'guide'],
 systems:['الأنظمة والأتمتة','Systems & automation','نرتّب طلبات فريقك في مكان واحد. جرّب متابعة بلاغ صيانة من استلامه إلى إغلاقه.','Manage requests in one place. Follow a maintenance ticket from submission to closure.',1,'operations'],
 automation:['أتمتة الإجراءات','Workflow automation','نربط خطوات العمل عشان تتحدّث البيانات تلقائيًا. جرّب تسجيل دخول زائر وشاهد عدّاد الحضور.','Connect steps so records update automatically. Check in a visitor and see attendance change.',3,'events']
}
const projects=[
 ['work','محاكي المعيقلية','Al Muaiqiliyah','قارن صور السوق بالمحاكاة وابدأ جولتك.','Compare the real market with the simulation and explore.'],
 ['venues','المسرح والمجلس','Theatre & Majlis','جرّب مقعدك وغيّر توزيع الأثاث.','Try a seat and arrange furniture.'],
 ['rooms','صمّم شقتك','Apartment planner','اختر شقة وجرّب أثاثك من صورة أو فيديو.','Choose an apartment and add furniture from a photo or video.'],
 ['hospitality','قهوة الديرة','Dirah Coffee','تتبّع طلب الضيافة من التحضير إلى التسليم.','Follow a drink order from preparation to delivery.']
]
const extra={aerial:['المنطقة من الأعلى','Aerial view'],demo:['فيديو الجولة','Tour video'],pick:['أمثلة حسب القطاع','Industry demos'],gain:['كيف نبدأ؟','How it works'],contact:['وش فكرتك؟','Tell us your idea'],simulation:['المحاكاة ثلاثية الأبعاد','3D simulation'],projects:['من أعمالنا','Our projects']}
const labels={...extra,...pages,...Object.fromEntries(projects.map(([k,...v])=>[k,v]))}
const label=k=>t(...labels[k])
const arrow='<svg class="dirArrow" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h18M11 4l-8 8 8 8"/></svg>'
const link=(id,txt,cls='')=>'<a class="'+cls+'" href="#'+id+'">'+txt+arrow+'</a>'
const crumbs=document.createElement('nav')
crumbs.className='wrap trail';main.prepend(crumbs)
const browse=document.createElement('div')
browse.className='browse';$('.offer-intro p').after(browse)
const hub=$('#projects')
hub.innerHTML='<div class="wrap galleryPage"></div>'
const detail=document.createElement('div')
$('.sx-index').append(detail)
const nextStep=document.createElement('div')
$('#gain .wrap').append(nextStep)
const venueCTA=document.createElement('div')
venueCTA.className='wrap nextStep'
$('#work').append(venueCTA)
const offers=all('.offers a')
;['websites','systems','automation','simulation','contact'].forEach((key,i)=>offers[i].setAttribute("href","#"+key))
offers[2].closest('li').remove()
$('#studio-nav a[href="#pick"]').remove()
$('.offers').after(browse)
const picture=[
 '<img src="./wide-arrival.webp" alt="">',
 '<svg viewBox="796 12 768 570" preserveAspectRatio="xMidYMid slice"><use href="#venueSource"/></svg>',
 '<svg viewBox="0 0 340 180" fill="none" stroke="#382c20" stroke-linejoin="round"><g transform="translate(165 -5) scale(1 .54) rotate(45)" stroke-width="3"><path fill="#e0b17d" d="M0 0h212v212H0z"/><path stroke="#fff5d9" stroke-width="10" d="M0 212V0h212M108 0v78m0 42v92M0 130h74"/><rect fill="#fef9ef" x="12" y="10" width="84" height="104" rx="5"/><path fill="#e5a531" d="M12 43h84v71H12z"/><rect x="19" y="16" width="31" height="20" rx="4"/><rect x="56" y="16" width="31" height="20" rx="4"/><rect x="125" y="48" width="74" height="108" fill="#ffecc0" stroke="none"/><path d="M124 66h25v78h42v26h-67z" fill="#326b5b"/><circle cx="174" cy="107" r="18" fill="#faf5e7"/><path d="M18 151h68v38H18z" fill="#faf3dd"/></g></svg>',
 '<img src="./black.webp" alt="">'
]
function gallery(sim){
 const title=label(sim?'simulation':'projects')
 $('.galleryPage').innerHTML='<h1>'+title+'</h1><p>'+(sim?t('اختر المكان اللي تبي تستكشفه.','Choose a space to explore.'):t('اختر مشروعًا وجرّبه بنفسك.','Pick a project to try.'))+'</p><div class="projectCards">'+projects.slice(0,sim?3:4).map(([id,ar,en,a,b],i)=>'<a href="#'+id+'"><div class="cover c'+i+'" aria-hidden="true">'+picture[i]+'</div><div class="projectText"><strong>'+t(ar,en)+'</strong><span>'+t(a,b)+'</span></div>'+arrow+'</a>').join('')+'</div>'
}
const route=()=>{
 const k=location.hash.slice(1)
 if(Object.hasOwn(labels,k))return k
 return document.getElementById(k)?.closest('.tour-panel, main>section')?.id||k
}
const contexts={
 websites:['web','',[]],systems:['operations','',[]],automation:['events','event',[]],
 guide:['guide','map',[]],hospitality:['coffee','',[]],simulation:['tour','',[]],
 work:['tour','market',['outside']],aerial:['tour','market',['outside']],demo:['tour','market',['outside']],
 rooms:['tour','apartment',['inside','units','furnish','finishes','sizes']],venues:['tour','venue',['inside','furnish']]
}
const cases={websites:[0,2,5],systems:[1,3],automation:[3,1],guide:[4]}
const useCase=()=>Number($('#pick [data-sector][aria-pressed="true"]')?.dataset.sector??0)
function requestFor(k){
 const i=useCase()
 if(k==='pick'||k==='websites'&&i!==0||k==='systems'&&i===3||k==='automation'&&i===1){
  const ex=$('#pick .sx-demo>.sx-idea')
  return [ex.dataset.idea,ex.dataset.exampleId,[]]
 }
 return contexts[k]
}
const deliverables={
 websites:['موقع يعرض خدماتك ويستقبل طلبات العملاء. للحجوزات نحدّد معك المواعيد المتاحة وطريقة إدارتها.','A website for your services and enquiries. For bookings, we define availability and how your team manages it.'],
 systems:['لوحة تعرض حالة كل طلب والمسؤول عنه. نحدّد الصلاحيات والتنبيهات والتقارير حسب إجراءات فريقك.','A dashboard showing request status and ownership, with permissions, alerts and reports scoped to your workflow.'],
 automation:['إجراء يحدّث البيانات تلقائيًا عند كل خطوة، مع سجلّ يوضح وش تم ومتى.','A workflow with automatic updates and a record of what happened and when.'],
 guide:['خريطة تفاعلية تعرض الوجهات ومسارات الوصول لها من نقاط البداية المتفق عليها.','An interactive map showing destinations and routes from agreed starting points.'],
 hospitality:['واجهة للطلبات، ولوحة لفريق الضيافة، وتقارير للإدارة حسب المواقع والأصناف المتفق عليها.','An order form, a fulfilment dashboard and reports for the agreed locations and menu.'],
 simulation:['رابط تفاعلي لمشروعك يفتح من الجوال. نحدّد المواقع وزوايا العرض والتفاعلات معك قبل التنفيذ.','A mobile tour link for the spaces, viewpoints and interactions we agree on.'],
 rooms:['نموذج تفاعلي بمخططاتك ومقاساتك، يختار فيه العميل الشقة ويجرّب توزيع الأثاث والتشطيبات.','An interactive planner based on your floor plans and measurements, with unit selection, furniture and finishes.'],
 venues:['جولة داخلية لموقعك تتيح معاينة المقاعد وزوايا الرؤية وتجربة توزيع الأثاث.','An interior tour with seat previews, viewing angles and furniture placement.']
}
const delivery=document.createElement('div')
delivery.className='wrap delivery';main.append(delivery)
const wa=(key='')=>{
 const topic=Object.hasOwn(labels,key)?label(key):''
 const greeting=topic?t('مرحبًا فريق S3D، عندي استفسار عن '+topic,'Hello S3D, I have a question about '+topic):t('مرحبًا فريق S3D، ودي أناقش فكرة مشروع.','Hello S3D, I would like to discuss a project.')
 return '<a class="quickWa" target="_blank" rel="noopener" href="https://wa.me/966555091760?text='+encodeURIComponent(greeting)+'"><svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 21l1.3-4.6A9.5 9.5 0 1 1 8 20z"/><path d="M8 7q-2 1 1 5t6 4l2-2-3-1-1 1-3-3 1-1-1-3z"/></svg>'+t('واتساب','WhatsApp')+'</a>'
}
function flow(key,service,locale){
 const copy=[
 ['المواقع والمنصات','Websites & platforms','اعرض خدماتك واستقبل طلبات الحجز.','Show your services and accept bookings.'],
 ['الأنظمة والأتمتة','Systems & automation','تابع الطلبات وأتمت خطوات العمل.','Manage requests and automate tasks.'],
 null,
 ['المحاكاة ثلاثية الأبعاد','3D simulation','استكشف المكان وجرّب أثاثك فيه.','Explore spaces and try your furniture.'],
 ['عندي فكرة مختلفة','I have another idea','صف لنا احتياجك ونحدّد معك أول خطوة.','Tell us what you need and we’ll plan the first step.']
 ]
 copy.forEach((val,i)=>{if(val){offers[i].querySelector('b').textContent=t(...val);offers[i].querySelector('small').textContent=t(...val.slice(2))}})
 browse.innerHTML=wa()
 $('.offer-intro p').textContent=t('اختر نوع مشروعك وجرّب مثال عليه.','Choose a project type and try a demo.')
 const list=$('.sx-list')
 for(const b of list.children){
  const i=Number(b.dataset.sector)
  b.hidden=service&&!cases[key].includes(i)
  if(i===3&&service)b.lastChild.textContent=t('دخول الفعاليات','Event check-in')
  if(i===3&&!service)b.lastChild.textContent=t('معارض وفعاليات','Events')
 }
 if(service){
  const options=cases[key]
  if(!options.includes(useCase())||!locale&&previous!==key)list.children[options[0]].click()
  $('#sx-title').textContent=label(key)
  detail.innerHTML=''
  $('.sx-intro').textContent=''
 }
 const request=requestFor(key)
 const show=!!request&&key!=='pick'
 delivery.hidden=!show
 if(show){
  const topic=key==='systems'&&useCase()===3?'automation':key==='automation'&&useCase()===1?'systems':key
  const more=key==='systems'||key==='automation'?link('hospitality',t('جرّب نظام الضيافة','Try the hospitality system')):key==='simulation'?link('guide',t('جرّب دليل الوجهات','Try wayfinding')):''
  delivery.innerHTML='<div class="scope"><h3>'+t('وش تستلم؟','What you get')+'</h3><p>'+t(...(deliverables[topic]||deliverables.simulation))+'</p><details><summary>'+t('التنفيذ والدعم بعد الإطلاق','Delivery and support')+'</summary><p>'+t('نحدّد النطاق والمدة والتكلفة في العرض. تجرّب النسخة الأولى، ثم نختبرها على الجوال والكمبيوتر قبل الإطلاق. نوضّح في العرض مدة الدعم وما يشمله من إصلاحات، وأي تكلفة للتطوير الإضافي.','We agree on scope, timeline and cost in the proposal. You try a first version before mobile and desktop testing and launch. The proposal defines the support period, covered fixes and the cost of additional work.')+'</p></details></div><div class="decide"><a class="btn" href="#contact">'+t('ابدأ مشروعك','Start your project')+arrow+'</a>'+wa(topic)+'</div>'+more
 }
 if(key==='gain')nextStep.innerHTML='<div class="scope"><h3>'+t('بعد الإطلاق','After launch')+'</h3><p>'+t('نحدّد في عرض المشروع طريقة التسليم ومدة الدعم وقناة التواصل والإصلاحات المشمولة، ونفصل أي تطوير إضافي وتكلفته.','The proposal defines handover, support duration, contact channel, included fixes and any extra development costs.')+'</p></div><div class="decide">'+link('contact',t('ابدأ بفكرتك','Share your idea'),'btn')+wa()+'</div>'
}
$('#pick .sx-list').addEventListener('click',()=>{const k=route();if(Object.hasOwn(pages,k))flow(k,true,true)})

let previous='',lastHome=0
function display(locale=false){
 const key=route(),service=Object.hasOwn(pages,key),galleryPage=key==='projects'||key==='simulation'
 const home=!Object.hasOwn(labels,key)
 const pane=['venues','aerial','demo'].includes(key)
 const chosen=service?'pick':galleryPage?'projects':pane?'work':key
 if(!locale&&previous==='home'&&!home)lastHome=scrollY
 if(!locale&&previous!==key){
  for(const dlg of all('dialog[open]'))dlg.close()
  $('#roomApp')?.shadowRoot?.querySelector('dialog[open]')?.close()
 }
 root.classList.toggle('innerPage',!home)
 root.classList.toggle('detailPage',service)
 root.classList.toggle('venuePage',pane)
 root.classList.toggle('triple',key==='simulation')
 root.dataset.viewPage=home?'home':key
 for(const el of all('main>#story, main>section, main>#projects')){
   el.hidden=home?!['story','services'].includes(el.id):el.id!==chosen
 }
 crumbs.hidden=home
 if(!home){
  root.classList.add('past')
  const parent=key==='guide'?'simulation':key==='projects'?'projects':projects.some(p=>p[0]===key)||pane?'projects':'services'
  crumbs.setAttribute('aria-label',t('مسار التنقل','Breadcrumbs'))
  crumbs.innerHTML='<a href="#top">'+t('الرئيسية','Home')+'</a><i>/</i>'+(key!==parent&&key!=='contact'&&key!=='gain'?'<a href="#'+parent+'">'+(parent!=='services'?label(parent):t('خدماتنا','Services'))+'</a><i>/</i>':'')+'<span aria-current="page">'+label(key)+'</span>'
  document.title=label(key)+' | S3D Studio'
 }else if(previous!=='home'&&!locale)document.title=t('S3D Studio | مواقع وأنظمة مخصّصة ومحاكاة ثلاثية الأبعاد','S3D Studio | Custom websites, systems and 3D simulation')
 venueCTA.remove()
 flow(key,service,locale)
 for(const a of all('#studio-nav a')){
  if(a.hash==='#services'&&service||a.hash==='#projects'&&(pane||['work','hospitality','rooms'].includes(key))||a.hash==='#'+key)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(galleryPage)gallery(key==='simulation')
 if(key==='pick'){
  detail.replaceChildren()
  $('#sx-title').textContent=t('كيف تستفيد منشأتك؟','How it fits your business')
  $('.sx-intro').textContent=t('اختر قطاعك وجرّب فكرة نقدر نطوّرها لك.','Choose an industry and try a demo.')
 }
 if(chosen==='work'){
  for(const p of all('.tour-panel'))p.hidden=p.id!==key
  for(const b of all('#gallery-tools button'))b.setAttribute('aria-expanded',String(b.getAttribute('aria-controls')===key))
 }
 if(key!=='demo')$('#tourfilm')?.pause?.()
 if(!locale){
  const y=home&&key==='services'?$('#services').getBoundingClientRect().top+scrollY-66:home&&!key&&previous&&previous!=='home'?lastHome:0
  const align=()=>{scrollTo({top:Math.max(0,y),behavior:'instant'});window.dispatchEvent(new Event('resize'))}
  align()
  if(!home){const heading=main.querySelector(':scope > :not([hidden]) h1,:scope > :not([hidden]) h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
  previous=home?'home':key
 }
}
history.scrollRestoration='manual'
window.addEventListener('hashchange',()=>display())
window.addEventListener('studio-locale',()=>display(true))
document.addEventListener('click',e=>{
 const b=e.target.closest('#gallery-tools button')
 if(b){e.preventDefault();e.stopPropagation();const k=b.getAttribute('aria-controls');location.hash=route()===k?'work':k;return}
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 if(a.hash==='#contact'&&route()!=='contact'){
  const ctx=requestFor(route())
  if(ctx){
   a.dataset.idea=ctx[0];a.dataset.exampleId=ctx[1];a.dataset.defaults=ctx[2].join(' ')
  }else if(a.closest('header,#gain')){
   delete a.dataset.idea;delete a.dataset.exampleId;delete a.dataset.defaults
  }
 }
 if(a.hash===location.hash&&a.hash){e.preventDefault();display()}
},true)
display()
})()
