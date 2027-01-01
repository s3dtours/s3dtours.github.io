(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const root=document.documentElement,main=$('main'),t=(ar,en)=>root.lang==='en'?en:ar
const pages={
 websites:['المواقع ومنصات الحجز','Websites & bookings','نعرض خدماتك ونربط المواعيد بجدول فريقك. جرّب حجز معاينة شقة من المخطط.','Show your services and sync bookings with your team. Try scheduling an apartment viewing.',0,'web'],
 systems:['أنظمة إدارة العمل','Business systems','نرتّب طلبات فريقك في مكان واحد. جرّب متابعة بلاغ صيانة من استلامه إلى إغلاقه.','Manage requests in one place. Follow a maintenance ticket from submission to closure.',1,'operations'],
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
const picture=[
 '<img src="./wide-arrival.webp" alt="">',
 '<svg viewBox="796 12 768 570" preserveAspectRatio="xMidYMid slice"><use href="#venueSource"/></svg>',
 '<svg viewBox="0 0 340 180" fill="none" stroke="#382c20" stroke-linejoin="round"><g transform="translate(165 -5) scale(1 .54) rotate(45)" stroke-width="3"><path fill="#e0b17d" d="M0 0h212v212H0z"/><path stroke="#fff5d9" stroke-width="10" d="M0 212V0h212M108 0v78m0 42v92M0 130h74"/><rect fill="#fef9ef" x="12" y="10" width="84" height="104" rx="5"/><path fill="#e5a531" d="M12 43h84v71H12z"/><rect x="19" y="16" width="31" height="20" rx="4"/><rect x="56" y="16" width="31" height="20" rx="4"/><rect x="125" y="48" width="74" height="108" fill="#ffecc0" stroke="none"/><path d="M124 66h25v78h42v26h-67z" fill="#326b5b"/><circle cx="174" cy="107" r="18" fill="#faf5e7"/><path d="M18 151h68v38H18z" fill="#faf3dd"/></g></svg>',
 '<img src="./black.webp" alt="">'
]
function gallery(sim){
 const title=label(sim?'simulation':'projects')
 $('.galleryPage').innerHTML='<h1>'+title+'</h1><p>'+(sim?t('اختر المكان اللي تبي تستكشفه.','Choose a space to explore.'):t('اختر مشروعًا وجرّبه بنفسك.','Pick a project to try.'))+'</p><div class="projectCards">'+projects.slice(0,sim?3:4).map(([id,ar,en,a,b],i)=>'<a href="#'+id+'"><div class="cover c'+i+'" aria-hidden="true">'+picture[i]+'</div><div class="projectText"><strong>'+t(ar,en)+'</strong><span>'+t(a,b)+'</span></div>'+arrow+'</a>').join('')+'</div>'+(sim?'<a href="#contact" class="btn" data-idea="tour">'+t('أبغى محاكاة لمشروعي','Plan my simulation')+'</a>':'')
}
const route=()=>{
 const k=location.hash.slice(1)
 if(Object.hasOwn(labels,k))return k
 return document.getElementById(k)?.closest('.tour-panel, main>section')?.id||k
}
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
  const parent=key==='projects'?'projects':projects.some(p=>p[0]===key)||pane?'projects':'services'
  crumbs.setAttribute('aria-label',t('مسار التنقل','Breadcrumbs'))
  crumbs.innerHTML='<a href="#top">'+t('الرئيسية','Home')+'</a><i>/</i>'+(key!==parent&&key!=='contact'&&key!=='gain'?'<a href="#'+parent+'">'+(parent==='projects'?label(parent):t('خدماتنا','Services'))+'</a><i>/</i>':'')+'<span aria-current="page">'+label(key)+'</span>'
  document.title=label(key)+' | S3D Studio'
 }else if(previous!=='home'&&!locale)document.title=t('S3D Studio | مواقع وأنظمة مخصّصة ومحاكاة ثلاثية الأبعاد','S3D Studio | Custom websites, systems and 3D simulation')
 nextStep.innerHTML=link('contact',t('ابدأ بفكرتك','Share your idea'),'btn')
 venueCTA.innerHTML=pane?'<a class="btn" href="#contact" data-idea="tour">'+t('أبغى محاكاة لمشروعي','Plan my simulation')+'</a>'+link('work',label('work')):''
 browse.innerHTML=link('projects',t('جرّب مشاريعنا','Explore our projects'))+link('pick',t('اختر قطاعك','Find your sector'))
 $('.offer-intro p').textContent=t('اختر نوع مشروعك عشان تشوف مثال عليه.','Choose a project type to see it in action.')
 $('.offers li:nth-child(4) small').textContent=t('جولات افتراضية وتصميم مساحات بالأثاث.','Virtual tours and interactive space planning.')
 for(const a of all('#studio-nav a')){
  if(a.hash==='#services'&&service||a.hash==='#projects'&&(pane||['work','hospitality','rooms'].includes(key))||a.hash==='#'+key)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(galleryPage)gallery(key==='simulation')
 if(service){
  const item=pages[key]
  if(!locale)$('#pick [data-sector="'+item[4]+'"]')?.click()
  $('#sx-title').textContent=label(key)
  $('.sx-intro').textContent=t(item[2],item[3])
  detail.innerHTML='<a href="#contact" data-idea="'+item[5]+'" class="btn">'+t('ابدأ مشروعك','Start your project')+'</a>'+(key==='systems'?link('hospitality',t('جرّب نظام الضيافة','Try the hospitality system')):link('pick',label('pick')))
 }else if(key==='pick'){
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
 if(a.hash===location.hash&&a.hash){e.preventDefault();display()}
},true)
display()
})()
