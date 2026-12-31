(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const lang=(ar,en)=>document.documentElement.lang==='en'?en:ar;
const menu=$('.menu-toggle'),nav=$('#studio-nav');
function showMenu(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('expanded',open);if(open)nav.querySelector('a').focus({preventScroll:true})}
menu.onclick=()=>showMenu(!nav.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){showMenu(false);menu.focus()}});
const service=$('#coffee'),canvas=$('#cupModel'),image=$('#cupPic'),hint=$('#coffee .rotate'),back=$('#coffee .order-back'),next=$('#coffee .order-next');
let drink='latte',dest='desk',step=0,model=null,loading=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// A turntable of the same 3D geometry keeps interaction available without WebGL.
function turntable(){
 const still=document.createElement('canvas'),ctx=still.getContext('2d');
 still.width=600;still.height=435;still.className='turntable';still.tabIndex=0;
 still.setAttribute('role','img');
 canvas.after(still);
 let startX=0,base=0,frame=0,active=null,sheet=null,key='',request=null;
 function paint(){
  if(!sheet||!frame){still.style.opacity=0;image.hidden=false;return}
  ctx.clearRect(0,0,600,435);ctx.drawImage(sheet,(frame%4)*600,Math.floor(frame/4)*435,600,435,0,0,600,435);
  still.style.opacity=1;image.hidden=true
 }
 function load(){
  if(sheet||request)return;
  const img=new Image();request=img;
  img.onload=()=>{if(request===img){sheet=img;request=null;paint()}};
  img.onerror=()=>{if(request===img){hint.hidden=true;request=null;still.style.cursor='default'}};
  img.src='./'+key+'-angles.webp'
 }
 function set(type){
  key=type;request=null;sheet=null;active=null;frame=0;hint.hidden=false;still.style.cursor='grab';paint()
 }
 function turn(y){frame=((y%16)+16)%16;load();paint()}
 still.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')load()});
 still.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  startX=e.clientX;base=frame;active=e.pointerId;still.setPointerCapture(e.pointerId);still.style.cursor='grabbing';load()
 });
 still.addEventListener('pointermove',e=>{if(active===e.pointerId)turn(base+Math.round(16*(e.clientX-startX)/still.clientWidth))});
 still.addEventListener('lostpointercapture',()=>{active=null;still.style.cursor='grab'});
 still.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowLeft','Home'].includes(e.key)){e.preventDefault();turn(e.key==='Home'?0:frame+(e.key==='ArrowRight'?1:-1))}
 });
 set(drink);
 return {set,dispose(){request=null;sheet=null;still.remove()}}
}
function fallback(){
 model?.dispose();model=null;canvas.style.opacity='0';image.hidden=false;hint.hidden=true;
 canvas.tabIndex=-1;canvas.setAttribute('aria-hidden','true');model=turntable();labelModel()
}
function labelModel(){
 ($('#coffee .turntable')||canvas).setAttribute('aria-label',$('[data-drink="'+drink+'"]').textContent+lang('، اسحب أو استخدم الأسهم للتدوير',' · drag or use arrow keys to rotate'))
}
async function mount(){
 if(loading||model)return;
 loading=true;
 try{
  if(!window.WebGL2RenderingContext||!canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',premultipliedAlpha:true})){fallback();return}
  const {mountCup}=await import('./cup.js');
  model=mountCup(canvas,drink);canvas.style.opacity='1';image.hidden=true;hint.hidden=false;
  canvas.tabIndex=0;canvas.removeAttribute('aria-hidden');canvas.setAttribute('role','img');labelModel()
 }catch{fallback()}finally{loading=false}
}
canvas.addEventListener('webglcontextlost',fallback);
if('IntersectionObserver' in window){
 const watch=new IntersectionObserver(([e])=>{if(e.isIntersecting){watch.disconnect();mount()}},{rootMargin:'180px 0px'});watch.observe(service)
}else mount();
const cafeReport=$('#cafeLedger'),cafeDetails=$('#coffee .cafe-details-link');
const cafeChoices=$$('#coffee .beverages button,#coffee .destinations button');
const cafeRows=$$('#cafeLedger [data-cafe-toggle]');
const cafeRecipes={latte:['coffee','milk','cup'],black:['coffee','cup'],tea:['tea','cup']};
const cafeInitial={coffee:8,milk:4,tea:4,cup:12};
const cafeKeys=Object.keys(cafeRecipes),cafePaused=new Set();
let cafeStock={...cafeInitial},cafeServed={latte:0,black:0,tea:0};
const cafeReady=k=>cafeRecipes[k].every(i=>cafeStock[i]>0);
const cafeAvailable=k=>cafeReady(k)&&!cafePaused.has(k);
const cafeName=k=>$('#coffee [data-drink="'+k+'"]').textContent;
function cafeSelect(type){
 if(!type||type===drink)return;
 drink=type;image.src='./'+drink+'.webp';
 try{model?.set(drink)}catch{fallback()}
 if(!model&&!reduced.matches)image.animate?.([{transform:'translateY(4px)',opacity:.65},{transform:'none',opacity:1}],{duration:230});
}
function cafeDescribe(){
 const total=Object.values(cafeServed).reduce((sum,n)=>sum+n,0);
 const notice=$('#cafeLedger .cafe-note');
 if(!cafeKeys.some(cafeReady))notice.textContent=lang('نفد المخزون التجريبي. أعد التجربة لتعبئته.','No demo stock left. Reset the demo to restock.');
 else if(!cafeKeys.some(cafeAvailable))notice.textContent=lang('كل المشروبات متوقفة. فعّل صنفًا لاستقبال الطلبات الجديدة.','All drinks are paused. Enable a drink to take new orders.');
 else notice.textContent=lang('الطلبات المسلّمة ','Orders fulfilled ')+total+lang(' · جرّب إيقاف صنف من قائمة الموظف.',' · Toggle a drink on the employee menu.');
 for(const button of cafeRows){
  const key=button.dataset.cafeToggle,ready=cafeReady(key),available=cafeAvailable(key);
  button.disabled=!ready;
  button.setAttribute('aria-checked',String(available));
  button.setAttribute('aria-label',lang('إتاحة طلب ','Allow orders for ')+cafeName(key));
  button.querySelector('span').textContent=!ready?lang('نفد','Empty'):available?lang('متاح','Open'):lang('موقوف','Paused');
  $('#cafeLedger [data-cafe-count="'+key+'"]').textContent=cafeServed[key];
 }
 for(const meter of $$('#cafeLedger [data-cafe-stock]')){
  const key=meter.dataset.cafeStock,max=cafeInitial[key],left=cafeStock[key];
  meter.querySelector('b').textContent=left+' / '+max;
  meter.style.setProperty('--cafe-left',left*100/max+'%')
 }
}
function draw(){
 const first=cafeKeys.find(cafeAvailable);
 if(step===0&&!cafeAvailable(drink))cafeSelect(first);
 const item=cafeName(drink),place=$('#coffee [data-dest="'+dest+'"]').textContent;
 const spec=item+' · '+place,isPickup=dest==='pickup';
 const ingredient={latte:lang('قهوة وحليب وكوب','coffee, milk and a cup'),tea:lang('كيس شاي وكوب','a tea bag and a cup'),black:lang('قهوة وكوب','coffee and a cup')}[drink];
 const data=[
 [lang('الموظف','Employee'),lang('جرّب الطلب','Try a sample order'),'',''],
 [lang('فريق الضيافة','Hospitality team'),lang('قبول وبدء التحضير','Accept and prepare'),lang('طلب جديد','New order'),spec],
 [lang('فريق الضيافة','Hospitality team'),isPickup?lang('تأكيد الاستلام','Confirm pick-up'):lang('تأكيد التسليم','Confirm delivery'),lang('قيد التحضير','Preparing your drink'),spec],
 [lang('الإدارة','Management'),lang('جرّب طلبًا آخر','Try another order'),lang('تم التسليم','Delivered')+' · '+item,lang('خُصم من المخزون ','Stock used — ')+ingredient+'.']
 ][step];
 service.dataset.step=step;
 $('#coffee .phase').textContent=data[0];
 next.textContent=(!first&&(step===0||step===3))?lang('إعادة التجربة والمخزون','Reset demo and restock'):data[1];
 back.hidden=step===0||step===3;
 $('#coffee .options').hidden=step!==0;
 $('#coffee .order-info').hidden=step===0;
 $('#coffee .order-info strong').textContent=data[2];
 $('#coffee .order-info span').textContent=data[3];
 cafeDetails.hidden=step!==3;
 for(const b of cafeChoices){
  b.disabled=!!b.dataset.drink&&!cafeAvailable(b.dataset.drink);
  b.setAttribute('aria-pressed',String(!b.disabled&&(b.dataset.drink===drink||b.dataset.dest===dest)));
 }
 cafeDescribe();labelModel()
}
function cafeReset(){
 step=0;dest='desk';cafePaused.clear();cafeStock={...cafeInitial};
 cafeServed={latte:0,black:0,tea:0};cafeSelect('latte');draw()
}
cafeChoices.forEach(b=>b.onclick=()=>{
 if(b.dataset.drink)cafeSelect(b.dataset.drink);
 if(b.dataset.dest)dest=b.dataset.dest;
 draw()
});
next.onclick=()=>{
 if((step===0||step===3)&&!cafeKeys.some(cafeAvailable)){cafeReset();return}
 // A pause only affects new orders. In-flight drinks can still be served.
 if(step===2){
  if(!cafeReady(drink)){step=0;draw();return}
  for(const key of cafeRecipes[drink])cafeStock[key]--;
  cafeServed[drink]++
 }
 step=(step+1)%4;draw()
};
back.onclick=()=>{step=Math.max(0,step-1);draw();if(back.hidden)next.focus({preventScroll:true})};
for(const b of cafeRows)b.onclick=()=>{
 const k=b.dataset.cafeToggle;
 if(cafePaused.has(k))cafePaused.delete(k);else cafePaused.add(k);
 draw()
};
$('#cafeLedger .cafe-reset').onclick=cafeReset;
cafeDetails.onclick=()=>{
 cafeReport.focus({preventScroll:true});
 cafeReport.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'nearest'})
};

const needs=$$('.interest button'), brief=$('#brief');
const topics={
 custom: ['فكرة مشروع خاص','a custom project'],
 web: ['موقع أو منصة إلكترونية','a website or platform'],
 system: ['نظام لإدارة أعمالنا','business software'],
 auto: ['أتمتة الإجراءات والموافقات','automating workflows and approvals'],
 tour: ['محاكاة ثلاثية الأبعاد','a 3D simulation'],
 coffee: ['نظام ضيافة ذكية','a smart hospitality system']
};
const subjectLink=$('#contact a[href^="mailto"]'),waLink=$('#contact a[href*="wa.me/"]');
function refreshContact(){
 const selected=needs.filter(b=>b.getAttribute('aria-pressed')==='true');
 const custom=selected[0].dataset.need==='custom';
 const subject=selected.map(b=>b.textContent).join(' + ');
 const items=selected.map(b=>lang(...topics[b.dataset.need]));
 const topic=items.length===1?items[0]:items.slice(0,-1).join(lang('، ', ', '))+lang(' و',' and ')+items[items.length-1];
 const opening=custom?lang('مرحبًا فريق S3D، عندي فكرة مشروع وأود مناقشتها معكم.','Hello S3D, I have a project idea I’d like to discuss.'):lang('مرحبًا فريق S3D، أود مناقشة ','Hello S3D, I’m interested in ')+topic+'.';
 const detail=brief.value.trim();
 const message=opening+(detail?'\n\n'+detail:'');
 const encode=text=>encodeURIComponent(text.replace(/[\uD800-\uDFFF]/gu,'\uFFFD'));
 waLink.href='https://wa.me/966555091760?text='+encode(message);
 subjectLink.href='mailto:info@s3dtours.com?subject='+encode('S3D Studio | '+subject)+'&body='+encode(message.replace(/\r?\n/g,'\r\n'));
}
function updateSelection(keys){
 if(!keys.size) keys.add('custom');
 needs.forEach(el=>el.setAttribute('aria-pressed',String(keys.has(el.dataset.need))));
 refreshContact()
}
needs.forEach(b=>b.onclick=()=>{
 const key=b.dataset.need, keys=new Set();
 if(key!=='custom'){
  for(const n of needs)if(n.dataset.need!=='custom'&&n.getAttribute('aria-pressed')==='true')keys.add(n.dataset.need);
  if(keys.has(key))keys.delete(key);else keys.add(key)
 }
 updateSelection(keys)
});
for(const link of $$('a[data-topic]')){
 link.addEventListener('click',ev=>{
  if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  updateSelection(new Set(link.dataset.topic==='approvals'?['system','auto']:[link.dataset.topic]))
 })
}
brief.addEventListener('input',refreshContact);
window.addEventListener('pageshow',refreshContact);
function update(){draw();refreshContact()}
window.addEventListener('studio-locale',update);update()
})();

(()=>{
 const bar=document.getElementById('gallery-tools');
 const links=[...bar.querySelectorAll('button')];
 const panes=links.map(b=>document.getElementById(b.getAttribute('aria-controls')));
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 function display(panel,scroll){
  for(const [i,p] of panes.entries()){
   p.hidden=p!==panel;
   links[i].setAttribute('aria-expanded',String(!p.hidden));
  }
  if(scroll)bar.scrollIntoView({block:'start',behavior:calm.matches?'instant':'smooth'});
 }
 for(const [i,b] of links.entries()){
  b.addEventListener('click',()=>display(panes[i].hidden?panes[i]:null,true));
 }
 function deepLink(){
  const ref=location.hash.slice(1);
  const active=panes.find(p=>ref&&p.contains(document.getElementById(ref)));
  if(active)display(active,true);
 }
 window.addEventListener('hashchange',deepLink);
 deepLink();
})();
