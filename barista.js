(()=>{
'use strict'
const host=document.getElementById('barista')
if(!host||host.shadowRoot)return
const root=host.attachShadow({mode:'open'}), html=document.documentElement
const t=(ar,en)=>html.lang==='en'?en:ar
const syncTheme=()=>host.toggleAttribute('night',html.dataset.theme==='dark')
syncTheme()
new MutationObserver(syncTheme).observe(html,{attributes:true,attributeFilter:['data-theme']})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
root.innerHTML=`<style>
:host{display:block;scroll-margin-top:86px;--g:#ffbf1a;--k:#1b1712;--fg:#1b1712;--mut:#635d54;--bg:#fffdf8;--border:#ded6c7;--wash:#f4eee3;--ok:#197256;font:inherit;line-height:1.45;text-align:start;isolation:isolate}
:host([night]){--fg:#fff9eb;--bg:#211f1c;--mut:#c5beb0;--border:#50493f;--wash:#302c26;--ok:#71ddb0}
*{box-sizing:border-box}
button{color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;font:inherit;font-weight:650;font-size:1rem;line-height:1.35;border-radius:12px;touch-action:manipulation;min-height:46px;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s,transform .15s}
button:disabled{opacity:.46;cursor:default}
button:active:enabled{transform:scale(.98)}
button:focus-visible,[tabindex="0"]:focus-visible{outline:3px solid #318fc1;outline-offset:2px}
.wrap{overflow:hidden;background:var(--bg);border:1px solid var(--border);border-radius:26px;color:var(--fg);box-shadow:0 14px 28px -20px #21160038}
header{padding:16px clamp(14px,3vw,36px);background:var(--k);color:#fff9ef;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
header>small{color:#dbd3c7;font-size:.86rem}
nav{display:flex;align-items:center;gap:12px;flex:1 1 auto;max-width:540px}
nav b{display:flex;align-items:center;gap:7px;color:#c4bcaf;font-size:.95rem;white-space:nowrap}
nav .on {color:var(--g)}
nav svg{width:21px;height:21px}
nav i{height:1px;background:#5d5448;flex:1}
main{display:grid;grid-template-columns:1fr 1.05fr;align-items:stretch}
section{min-width:0;padding:clamp(18px,3.2vw,44px);display:flex;flex-direction:column;justify-content:center;gap:18px}
h3,p,h4{margin:0}
h3{font-size:clamp(1.45rem,2.4vw,2rem);line-height:1.33}
h3:focus{outline:none}
h4{font-size:1.06rem}
p{color:var(--mut);font-size:1rem}
.choice,.actions,.line{display:flex;align-items:center;gap:8px}
.line{justify-content:space-between}
.choice button{flex:1;align-self:stretch;border:1px solid var(--border);padding:7px 4px}
.choice [aria-pressed=true]{color:var(--bg);background:var(--fg);border-color:var(--fg)}
.actions{margin-top:6px}
.actions button{display:flex;align-items:center;justify-content:center;gap:15px;min-height:52px;padding:10px}
.primary{background:var(--g);color:var(--k);flex:1}
.primary svg{width:22px}
:host([dir=ltr]) .primary svg{transform:scaleX(-1)}
.actions .back{font-size:.93rem;color:var(--mut)}
.stage{position:relative;display:grid;align-items:center;background:var(--wash);min-width:0}
.product{background:radial-gradient(ellipse at 43% 28%,#ffeab1,#ffbf1a 77%);overflow:hidden;color:var(--k)}
.product:before{content:'';position:absolute;inset:-60%;background:repeating-radial-gradient(ellipse at 47% 50%,transparent 0 21px,#fff5 22px,transparent 23px);transform:rotate(-36deg)}
.product img{display:block;width:100%;height:100%;position:absolute;inset:0;object-fit:contain;user-select:none;-webkit-user-drag:none;pointer-events:none}
.spin{width:79%;aspect-ratio:850/616;position:relative;place-self:center;touch-action:pan-y;cursor:grab;outline-offset:3px}
.spin:active{cursor:grabbing}
.product small{position:absolute;bottom:11px;width:100%;font-size:.86rem;font-weight:650;display:flex;align-items:center;justify-content:center;gap:6px;pointer-events:none}
.product small svg{width:22px}
.ticket{display:flex;gap:12px;align-items:center;padding:10px 0;border-block:1px dashed var(--border)}
.ticket img{width:74px;height:auto}
.ticket div{flex:1}
.ticket small{color:var(--mut)}
.ticket strong{display:block;font-size:1.04rem}
.status{display:flex;gap:7px;align-items:center;font-size:.94rem;color:var(--mut)}
.status i,.dots i{width:10px;height:10px;border-radius:50%;background:var(--g)}
.status b{color:var(--fg)}
.map{padding:clamp(8px,1.4vw,26px);background-color:var(--wash);background-image:radial-gradient(#a89f9044 .8px,transparent .8px);background-size:14px 14px}
.floor{position:relative;direction:ltr;max-width:510px;width:100%;justify-self:center}
.floor>svg{display:block;width:100%;height:auto}
.room{position:absolute;width:28%;height:34%;display:flex;align-items:center;justify-content:center;color:var(--k)}
.room span{border-radius:8px;padding:3px 11px;font-size:1.02rem;background:#fffdf7;box-shadow:0 3px 8px #60420826;line-height:1.45;font-weight:750}
.room.selected span{color:var(--g);background:var(--k)}
.room.selected:before{content:"";position:absolute;inset:0;border:2px solid #b07405;border-radius:9px}
.stats{padding:clamp(15px,3vw,35px);gap:10px;align-content:center;display:grid}
.stats .choice{margin-bottom:7px;gap:4px}
.stats .choice button{font-size:.93rem}
.stats .choice button[aria-pressed=false]{background:var(--bg)}
.stock{display:grid;gap:10px}
.stock .line{font-size:.94rem}
.track{height:6px;border-radius:6px;background:var(--border);overflow:hidden;margin-top:4px}
.track i{display:block;height:100%;background:var(--g);border-radius:6px}
.done{color:var(--ok);display:flex;align-items:center;gap:6px;font-weight:bold}
.done svg{width:25px}
.log{max-height:207px;overflow:auto;overscroll-behavior:contain}
.log .line{border-bottom:1px solid var(--border);padding:9px 0}
.log small{font-size:.85rem;color:var(--mut)}
@media(hover:hover){button:enabled:hover{box-shadow:0 0 0 2px #d58c1477}.primary:hover{background:#ffca43}}
@media(max-width:790px){
 .wrap{border-radius:19px}main{display:flex;flex-direction:column}.stage{order:-1}
 header{justify-content:center;padding:11px 14px;gap:6px}header>small{font-size:.8rem}
 nav{gap:7px;max-width:410px;flex-basis:100%}nav b{font-size:.88rem;gap:4px}nav svg{width:18px;height:18px}
 .spin{height:clamp(138px,22svh,194px);width:auto;max-width:100%;margin:4px 0 29px}
 .product small{bottom:7px;font-size:.79rem}section{padding:16px;gap:11px}.actions{margin-top:2px}
 .floor{max-width:392px}.room span{font-size:.94rem;padding:3px 8px}.choice button{font-size:.93rem}
 .ticket img{width:56px}.ticket{padding:8px 0;gap:9px}.stats{order:1;gap:7px}.stats .choice{margin:0}
 .actions button{min-height:47px}.status{font-size:.89rem}p{font-size:.95rem}
}
@media(max-width:380px){nav svg{display:none}section{padding:13px}.choice button,.stats .choice button{font-size:.83rem}nav b{font-size:.85rem}.room span{font-size:.9rem}}
@media(max-height:735px) and (max-width:790px){
 :host([data-step="6"]) section{gap:7px;padding-block:12px}
 :host([data-step="6"]) .ticket{display:none}
 :host([data-step="6"]) h3{font-size:1.28rem}
 .stats{gap:5px;padding-block:10px}
 .stock{gap:6px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
.live{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
</style><span class="live" role="status" aria-atomic="true"></span><div class="wrap"></div>`
const $=s=>root.querySelector(s)
const mount=$('.wrap')
const drinks={latte:['كابتشينو','Cappuccino'],black:['قهوة سوداء','Black coffee'],tea:['شاي','Tea']}
const levels=[['بدون سكر','No sugar'],['ملعقة','1 spoon'],['ملعقتين','2 spoons']]
const places={A1:[197,62],A2:[329,62],M1:[197,214],M2:[329,214]}
const ingredients={coffee:['كبسولات قهوة','Coffee pods'],milk:['حصص حليب','Milk portions'],tea:['أكياس شاي','Tea bags'],sugar:['ملاعق سكر','Sugar spoons'],cup:['أكواب','Cups']}
const initial={coffee:8,milk:4,tea:4,sugar:24,cup:12}
const recipe={latte:['coffee','milk','cup'],black:['coffee','cup'],tea:['tea','cup']}
const qty=(k,order)=>k==='sugar'?order.sugar:Number(recipe[order.drink].includes(k))
let step=0,drink='latte',sugar=0,place='A1',stock={...initial},orders=[],report=0,departed=0,frameId=0
const available=d=>recipe[d].every(k=>stock[k]>0)
const title=d=>t(...drinks[d])
const dest=d=> (d.startsWith('M')?t('غرفة الاجتماع ','Meeting room '):t('مكتب ','Desk '))+'<bdi>'+d+'</bdi>'
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const icons=['M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4 21v-2c0-3 3-5 8-5s8 2 8 5v2','M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M6 2v2m5-2v2','M4 3v17h17M9 15v-5m5 5V4m5 11V8']
function heading(){
 const roles=[t('الموظف','Employee'),t('الضيافة','Hospitality'),t('الإدارة','Manager')]
 const active=step<2?0:step===6?2:1
 return '<header><nav aria-label="'+t('مراحل الطلب','Order journey')+'">'+roles.map((r,i)=>'<b '+(i===active?'class="on" aria-current="step"':'')+'>'+icon(icons[i])+r+'</b>').join('<i></i>')+'</nav><small>'+t('محاكاة فقط، ما ينرسل طلب فعلي','Demo only. No real order is sent.')+'</small></header>'
}
const choices=(key,arr,value)=>'<div class="choice">'+arr.map(([k,n,disabled])=>'<button data-'+key+'="'+k+'" aria-pressed="'+(k===value)+'" '+(disabled?'disabled':'')+'>'+n+'</button>').join('')+'</div>'
const actions=(next,second='',other='back')=>'<div class="actions"><button class="primary" data-action="next">'+next+icon('M20 12H4m7-7-7 7 7 7')+'</button>'+(second?'<button class="back" data-action="'+other+'">'+second+'</button>':'')+'</div>'
const ticket=()=>'<div class="ticket"><img src="./'+drink+'.webp" alt=""><div><strong>'+title(drink)+' · '+t(...levels[sugar])+'</strong><small>'+dest(place)+'</small></div></div>'
function product(){
 const label=t('اسحب لتدوير الكوب','Drag to rotate the cup')
 return '<div class="stage product"><div class="spin" tabindex="0" role="img" aria-label="'+title(drink)+'، '+label+'"><img alt="" src="./'+drink+'.webp" draggable="false"></div><small>'+icon('M19 8c6 3 2 8-6 8H4m4-4-4 4 4 4M5 12C-1 9 3 5 11 5h8m-4-4 4 4-4 4')+label+'</small></div>'
}
function bindCup(){
 const spin=$('.spin')
 let active=null,x=0,start=0,angle=0,sheet
 function turn(a){
  angle=((a%16)+16)%16
  if(!sheet){
   sheet=new Image()
   sheet.onload=()=>{spin.style.backgroundImage='url("'+sheet.src+'")';spin.style.backgroundSize='400% 400%';spin.firstChild.hidden=true;spin.firstChild.style.visibility='hidden'}
   sheet.src='./'+drink+'-angles.webp'
  }
  spin.style.backgroundPosition=(angle%4)*100/3+'% '+Math.floor(angle/4)*100/3+'%'
 }
 spin.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;active=e.pointerId;spin.setPointerCapture(active);x=e.clientX;start=angle;turn(angle)}
 spin.onpointermove=e=>{if(active===e.pointerId)turn(start+Math.round((e.clientX-x)/10))}
 spin.onpointerup=spin.onpointercancel=()=>active=null
 spin.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(angle+(e.key==='ArrowLeft'?-1:1))}}
}
function floor(){
 const [dx,dy]=places[place], s=dy>138?1:-1
 const path='M61 138 H'+(dx-16)+'q16 0 16 '+s*16+' V'+(dy-s*30)
 const plant='<g id="plant"><circle fill="#8a643b" r="9"/><ellipse rx="4" ry="9" cy="-4" fill="#5c7f58" transform="rotate(-35)"/><ellipse rx="4" ry="9" cy="-5" fill="#829453" transform="rotate(55)"/><ellipse rx="4" ry="9" cy="-5" fill="#486949" transform="rotate(139)"/><ellipse rx="4" ry="8" cy="-3" fill="#a1b56f" transform="rotate(205)"/></g>'
 const plan=`<svg viewBox="0 0 400 276" aria-hidden="true">
 <defs>
  ${plant}
  <pattern id="tiles" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fcf6e8" stroke="#ede3d1"/></pattern>
  <g id="chair" stroke="#494943" stroke-width="1.3"><rect x="-8" y="-9" rx="5" width="16" height="17" fill="#6a6e67"/><rect x="-9" y="-10" rx="2" width="18" height="5" fill="#41453f"/></g>
  <g id="office">
   <rect x="-57" y="-46" width="114" height="92" rx="9" fill="#efe3ce"/>
   <rect x="-39" y="-33" width="77" height="31" fill="#a66f34" rx="5"/>
   <rect x="-39" y="-37" width="77" height="32" fill="#d6ab77" rx="4"/>
   <rect x="-16" y="-33" width="32" height="6" fill="#343331" rx="2"/>
   <rect x="-12" y="-24" width="24" height="9" fill="#f2f1e8" rx="2"/>
   <use href="#plant" x="40" y="29"/>
   <use href="#chair" transform="translate(0 22) rotate(180)"/>
   <rect x="-48" y="9" width="15" height="31" rx="3" fill="#c5a87b"/><path d="M-45 15h10m-10 6h10" stroke="#9a744e" stroke-width="3"/>
  </g>
  <g id="meeting">
   <rect x="-57" y="-46" width="114" height="92" rx="9" fill="#efe3ce"/>
   ${[-25,0,25].map(x=>'<use href="#chair" x="'+x+'" y="-28"/><use href="#chair" transform="translate('+x+' 28) rotate(180)"/>').join('')}
   <rect x="-42" y="-19" width="84" height="41" rx="14" fill="#a77646"/>
   <rect x="-42" y="-22" width="84" height="41" rx="14" fill="#dfb380"/>
   <rect x="48" y="-21" rx="2" width="5" height="42" fill="#413b34"/>
   <use href="#plant" x="-41" y="32"/>
  </g>
 </defs>
 <rect x="6" y="11" width="388" height="262" rx="15" fill="#65513d" />
 <rect x="6" y="6" width="388" height="262" rx="15" fill="url(#tiles)" stroke="#413a31" stroke-width="4"/>
 <path d="M12 12h95v97H12zM12 168h95v93H12z" fill="#e9dbc3"/>
 <path d="M32 44h50v48H32zM32 182h50v46H32z" fill="#cebc9f" opacity=".5"/>
 <path d="M26 44h56v20H26zM26 182h56v20H26z" fill="#a47f58"/>
 <path d="M26 40h56v21H26zM26 178h56v21H26z" fill="#e1b680"/>
 <path d="M46 45h15v10H46zm0 138h15v10H46z" fill="#645b52"/>
 <use href="#chair" transform="translate(51 74) rotate(180)"/><use href="#chair" transform="translate(51 213) rotate(180)"/>
 <use href="#plant" x="24" y="24"/><use href="#plant" x="91" y="248"/>
 <path d="M111 6v110M111 161v106M263 6v106M263 163v104 M112 112h30m-31 52h30 M252 112h24m-24 52h24M386 112h5m-5 52h5" stroke="#574e41" stroke-width="4" fill="none"/>
 <path d="M157 6h78m54 0h76M157 268h78m54 0h76" stroke="#9db9bb" stroke-width="4"/>
 ${Object.entries(places).map(([key,[x,y]])=>'<use href="#'+(key[0]==='A'?'office':'meeting')+'" x="'+x+'" y="'+y+'"/>').join('')}
 <path d="${path}" fill="none" stroke="#927029" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>
 <path id="route" d="${path}" fill="none" stroke="#efad06" stroke-width="7" stroke-linecap="round" opacity="${step===5?1:0}"/>
 <rect x="12" y="111" width="50" height="54" rx="8" fill="#302a22"/>
 <g stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="#ffbf1a" stroke-width="2.6" transform="translate(21 120) scale(1.5)"><path d="${icons[1]}"/><path d="M3 22h16"/></g>
 ${step>=4?'<g id="courier" transform="translate(61 138)"><circle cy="2" r="15" fill="#664000" opacity=".3"/><circle r="15" fill="#ffbf1a" stroke="#302a22" stroke-width="2"/><path stroke="#201b16" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="2" transform="translate(-9 -9) scale(.8)" d="'+icons[1]+'"/></g>':''}
 </svg>`
 const area=step===1?'button':'div'
 const buttons=Object.entries(places).map(([key,[x,y]])=>'<'+area+' class="room '+(place===key?'selected':'')+'" style="left:'+(x/4-14)+'%;top:'+(y/2.76-17)+'%"'+(step===1?' data-place="'+key+'" aria-label="'+dest(key).replace(/<[^>]+>/g,'')+'" aria-pressed="'+(place===key)+'"':'')+'><span>'+key+'</span></'+area+'>').join('')
 return '<div class="stage map"><div class="floor">'+plan+buttons+'</div></div>'
}
function runCourier(){
 const route=$('#route'),marker=$('#courier')
 const len=route.getTotalLength()
 function move(){
  const progress=step===5?1:Math.min(1,(performance.now()-departed)/2850)
  const n=reduce.matches?1:progress*(2-progress)
  const pos=route.getPointAtLength(len*n)
  marker.setAttribute('transform','translate('+pos.x+' '+pos.y+')')
  route.setAttribute('stroke-dasharray',len*n+' '+(len+1))
  route.setAttribute('opacity','1')
  if(progress<1)frameId=requestAnimationFrame(move)
  else if(step===4){const focused=!!root.activeElement;step=5;draw(focused?'[data-action=next]':'')}
 }
 move()
}
function stats(){
 const names=[t('المخزون','Stock'),t('الاستهلاك','Usage'),t('الطلبات','Orders')]
 let body=''
 if(report===0){
  body='<p>'+t('المتبقي بعد التسليم','Stock after delivery')+'</p><div class="stock">'+Object.keys(stock).map(k=>{
   const used=qty(k,{drink,sugar})
   return '<div><div class="line"><span>'+t(...ingredients[k])+'</span><bdi dir="ltr">'+(used?'<small style="color:var(--ok)">−'+used+' · </small>':'')+stock[k]+' / '+initial[k]+'</bdi></div><div class="track"><i style="width:'+stock[k]*100/initial[k]+'%"></i></div></div>'
  }).join('')+'</div>'
 }else if(report===1){
  body='<p>'+t('المشروبات المقدّمة في التجربة','Drinks served in this demo')+'</p>'+Object.keys(drinks).map(d=>{
   const n=orders.filter(o=>o.drink===d).length
   return '<div><div class="line"><span>'+title(d)+'</span><b>'+n+'</b></div><div class="track"><i style="width:'+n*100/orders.length+'%"></i></div></div>'
  }).join('')+'<small>'+t('إجمالي الأكواب المستخدمة','Total cups used')+' · '+orders.length+'</small>'
 }else body='<p>'+t('طلبات مسلّمة','Delivered orders')+' · '+orders.length+'</p><div class="log">'+orders.slice().reverse().map((o,i)=>'<div class="line"><div>'+title(o.drink)+'<br><small>'+dest(o.place)+' · '+t(...levels[o.sugar])+'</small></div><bdi>#'+(orders.length-i)+'</bdi></div>').join('')+'</div>'
 return '<div class="stage stats">'+choices('report',names.map((name,i)=>[i,name]),report)+body+'</div>'
}
function view(){
 const back=t('رجوع','Back')
 if(step===0)return product()+'<section><h3>'+t('وش تشرب اليوم؟','What would you like?')+'</h3>'+choices('drink',Object.keys(drinks).map(d=>[d,title(d)+(available(d)?'':t(' · نفد',' · Out')), !available(d)]),drink)+'<h4>'+t('كم ملعقة سكر؟','How much sugar?')+'</h4>'+choices('sugar',levels.map((v,i)=>[i,t(...v),stock.sugar<i]),sugar)+actions(t('حدّد موقعك على الخريطة','Choose a location'))+'</section>'
 if(step===1)return floor()+'<section><h3>'+t('وين نوصّل طلبك؟','Where should we deliver?')+'</h3><p>'+t('اضغط على مكتب (A) أو غرفة اجتماع (M) في الخريطة.','Tap a desk (A) or a meeting room (M) on the map.')+'</p>'+ticket()+actions(t('أرسل الطلب للضيافة','Send order to pantry'),back)+'</section>'
 if(step===6){
  const remain=Object.keys(drinks).some(available)
  return stats()+'<section><div class="done">'+icon('M3 12l6 6L21 5')+t('تم التسليم','Delivered')+'</div><h3>'+t('المخزون تحدّث تلقائيًا','Stock updated automatically')+'</h3>'+ticket()+'<p>'+t('تابع استهلاك كل صنف وراجع الطلبات المسلّمة. الأرقام تخصّ تجربتك هنا فقط.','Track usage and review delivered orders. All figures are for this demo only.')+'</p>'+actions(remain?t('طلب جديد','New order'):t('أعد تعبئة المخزون','Restock and restart'),remain?t('تصفير التجربة','Reset demo'):'','reset')+'</section>'
 }
 const [headline,status,cta]=[
  [t('وصلك طلب جديد','New order received'),t('بانتظار القبول','Awaiting acceptance'),t('اقبل وابدأ التحضير','Accept and prepare')],
  [t('جهّز المشروب','Prepare the drink'),t('قيد التحضير','Preparing'),t('جاهز، ابدأ التوصيل','Start delivery')],
  [t('تابع مشوار الطلب','Follow the delivery'),t('في الطريق','On the way'),t('تخطَّ الحركة','Skip animation')],
  [t('وصلت للموقع','At the destination'),t('بانتظار التسليم','Ready to hand over'),t('أكّد التسليم','Confirm delivery')]
 ][step-2]
 return floor()+'<section><h3>'+headline+'</h3>'+ticket()+'<div class="status"><i></i>'+t('حالة طلب الموظف','Employee sees')+'<b>'+status+'</b></div>'+actions(cta,step===2?t('تعديل الطلب','Edit order'):'')+'</section>'
}
function draw(focus=''){
 cancelAnimationFrame(frameId)
 host.dir=html.dir||t('rtl','ltr')
 host.dataset.step=step
 mount.innerHTML=heading()+'<main>'+view()+'</main>'
 const headingEl=$('h3')
 headingEl.tabIndex=-1
 for(const b of root.querySelectorAll('button'))b.type='button'
 if(step===0)bindCup()
 if(step===4||step===5)runCourier()
 $('.live').textContent=headingEl.textContent+($('section .status b')?' · '+$('section .status b').textContent:'')
 if(focus){
  const el=$(focus)
  if(el)el.focus({preventScroll:true})
  if(focus==='h3'){
   const {top,bottom}=host.getBoundingClientRect()
   if(top<74||bottom>innerHeight&&top>96)host.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
  }
 }
}
function reset(){
 orders=[];stock={...initial};drink='latte';sugar=0;place='A1';step=0;report=0
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const d=b.dataset
 if(d.action){
  if(d.action==='reset')reset()
  else if(d.action==='back')step=Math.max(0,step-1)
  else if(step===6){
   const first=Object.keys(drinks).find(available)
   if(!first)reset()
   else{step=0;if(!available(drink))drink=first;sugar=Math.min(stock.sugar,sugar)}
  }else{
   if(step===5){
    const order={drink,sugar,place}
    if(!available(drink)||sugar>stock.sugar)return
    for(const k of Object.keys(stock))stock[k]-=qty(k,order)
    orders.push(order);report=0
   }
   if(step===3)departed=performance.now()
   step++
  }
  return draw('h3')
 }
 if(d.drink)drink=d.drink
 if(d.sugar)sugar=Number(d.sugar)
 if(d.place)place=d.place
 if(d.report)report=Number(d.report)
 const key=Object.keys(d)[0]
 draw('[data-'+key+'="'+d[key]+'"]')
})
window.addEventListener('studio-locale',()=>draw())
draw()
})()
