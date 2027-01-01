(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const html=document.documentElement, t=(ar,en)=>html.lang==='en'?en:ar
const menu=$('.menu-toggle'),nav=$('#studio-nav')
function toggle(open){
 menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('expanded',open)
 if(open)nav.querySelector('a').focus({preventScroll:true})
}
menu.onclick=()=>toggle(!nav.classList.contains('expanded'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){toggle(false);menu.focus()}})
const briefs={
 home:['السلام عليكم فريق S3D، ودي أعرف أكثر عن مشاريعكم.','Hello S3D, I’d like to learn more about your projects.'],
 simulation:['السلام عليكم فريق S3D، أبغى محاكاة تفاعلية لمكاني مثل محاكي المعيقلية. وش تحتاجون من صور ومخططات لتحديد التكلفة والمدة؟','Hello S3D, I’m interested in an interactive tour like Al Muaiqiliyah. What photos or plans do you need for a quote and timeline?'],
 hospitality:['السلام عليكم فريق S3D، أبغى نظام ضيافة لمنشأتي مثل قهوة الديرة، مع خريطة المكاتب ومتابعة الطلبات والمخزون. ودي أعرف خطوات التنفيذ والتكلفة.','Hello S3D, I’d like a hospitality system like Dirah Coffee with an office map, order tracking and inventory. Could we discuss setup and pricing?'],
 rooms:['السلام عليكم فريق S3D، أبغى أعرض عمارتي وشققها بمحاكاة تتيح للعميل تجربة الأثاث والتشطيبات. وش تحتاجون لتقديم عرض؟','Hello S3D, I’d like an interactive building and apartment tour with furnishing and finish options. What do you need for a quote?']
}
const headings={
 home:['المحاكاة التفاعلية والضيافة الذكية','Interactive simulation and smart hospitality'],
 simulation:['المحاكاة التفاعلية','Interactive simulation'],
 rooms:['صمّم شقّتك','Apartment planner'],
 hospitality:['قهوة الديرة | الضيافة الذكية','Dirah Coffee | Smart hospitality']
}
const aliases={projects:'services',coffee:'hospitality',guide:'simulation',work:'simulation',pick:'services',contact:'services',gain:'services',websites:'services',systems:'services',automation:'services'}
const loaders=new Map()
function load(file,host){
 if(loaders.has(file))return loaders.get(file)
 const job=new Promise((resolve,reject)=>{
  const sc=document.createElement('script');sc.src='./'+file
  sc.onload=()=>{if(file.startsWith('experience'))window.applyVenueLocale?.(html.lang,html.dataset.theme);resolve()}
  sc.onerror=()=>{
   loaders.delete(file);sc.remove()
   const retry=document.createElement('button');retry.className='btn';retry.textContent=t('تعذّر التحميل، حاول مجدّدًا','Couldn’t load, retry')
   retry.onclick=()=>{retry.remove();load(file,host)};$(host).before(retry)
   reject(new Error(file))
  }
  document.head.append(sc)
 })
 loaders.set(file,job)
 return job
}
const controls=all('#gallery-tools button')
function panel(key){
 for(const btn of controls){
  const id=btn.getAttribute('aria-controls')
  btn.setAttribute('aria-expanded',String(id===key))
  $('#'+id).hidden=id!==key
 }
}
for(const b of controls)b.onclick=()=>{
 const id=b.getAttribute('aria-controls')
 panel($('#'+id).hidden?id:'')
 $('#gallery-tools').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
window.addEventListener('s3d-furniture',()=>{
 // A top-layer dialog needs visible ancestors even when launched from another project view.
 const section=$('#rooms'),dialog=$('#roomApp').shadowRoot?.querySelector('dialog')
 if(!dialog||!section.hidden)return
 section.hidden=false
 dialog.addEventListener('close',()=>{if(location.hash!=='#rooms')section.hidden=true},{once:true})
},true)
let page='',old=''
function localise(){
 document.title=t(...headings[page])+' | S3D Studio'
 for(const a of all('[data-wa]')){
  const topic=a.dataset.wa==='auto'?page:a.dataset.wa
  a.href='https://wa.me/966555091760?text='+encodeURIComponent(t(...briefs[topic]))
 }
}
function view(){
 const raw=location.hash.slice(1),key=Object.hasOwn(aliases,raw)?aliases[raw]:raw
 const target=document.getElementById(key)
 const section=target?.closest('main>section')?.id
 const next=['simulation','hospitality','rooms'].includes(section)?section:'home'
 if(page!==next){
  for(const modal of all('dialog[open]'))modal.close()
  $('#roomApp').shadowRoot?.querySelector('dialog[open]')?.close()
  panel('')
 }
 page=next
 for(const el of all('main>section,main>#story'))el.hidden=page==='home'?!['story','services'].includes(el.id):el.id!==page
 html.classList.toggle('innerPage',page!=='home')
 if(page!=='home')html.classList.add('past')
 for(const a of nav.querySelectorAll('a')){
  const active=page==='rooms'?'simulation':page==='home'&&key==='services'?'services':page
  if(a.hash==='#'+active)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(page==='simulation'||page==='rooms')load('rooms.js?v=two1','#roomApp').catch(()=>{})
 if(page==='simulation'){
  for(const image of all('#deck img[loading=lazy]'))image.loading='eager'
  const art=$('#venueSource')
  if(!art.hasAttribute('href'))art.setAttribute('href',art.dataset.src)
  load('experience.js?v=orbit2','#venues').catch(()=>{})
  if(key==='demo'||key==='aerial')panel(key)
 }
 if(page==='hospitality')load('barista.js?v=two1','#barista').catch(()=>{})
 if(page!=='simulation')$('#tourfilm').pause()
 localise()
 const jump=target&&['services','venues','apartments','order','aerial','demo','gallery-tools'].includes(key)
 if(jump)target.scrollIntoView({behavior:'instant',block:'start'})
 else window.scrollTo({top:0,behavior:'instant'})
 window.dispatchEvent(new Event('resize'))
 if(old&&old!==page&&!jump){
  const h=document.querySelector('main>section:not([hidden]) h1,main>#story:not([hidden]) h1')||$('#roomApp')
  h.tabIndex=-1;h.focus({preventScroll:true})
 }
 old=page
}
history.scrollRestoration='manual'
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button)return
 e.preventDefault()
 if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 view()
})
window.addEventListener('hashchange',view)
window.addEventListener('studio-locale',localise)
view()
})()
