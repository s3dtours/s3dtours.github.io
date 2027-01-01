(()=>{
'use strict'
const host=document.querySelector('#roomApp'),root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s)
const cta=document.createElement('a')
cta.href='#contact';cta.dataset.idea='tour';cta.dataset.roomRequest='';host.append(cta)
const t=(ar,en)=>document.documentElement.lang==='en'?en:ar
const pieces={
 bed:['سرير','Bed',1.8,2.1],sofa:['كنبة','Sofa',2.2,.88],tv:['تلفزيون','TV',1.6,.4],closet:['دولاب','Wardrobe',1.5,.6],table:['طاولة','Table',1.3,.74],chair:['كرسي','Chair',.5,.5],desk:['مكتب','Desk',1.35,.65],side:['كومود','Nightstand',.48,.45],plant:['نبتة','Plant',.45,.45],kitchen:['خزائن','Cabinets',1.8,.6],fridge:['ثلاجة','Fridge',.76,.72],rug:['سجادة','Rug',2,1.45]
}
const walls=[['عاجي','Ivory','#fffaf0'],['رملي','Sand','#ebccab'],['زيتوني','Sage','#a8b7a4'],['سماوي','Sky','#b1cad9']]
const finishes=[['بلوط','Oak','#c69160'],['رخام','Marble','#ece8df'],['جوز','Walnut','#865339'],['حجر','Stone','#b7afa4']]
const zones=[['غرفة النوم','Bedroom'],['الصالة','Living room'],['المطبخ','Kitchen']]
let level=1,unit=0,zone=0,own=false,top=false,sel=null,drag=null,r,canvas,g,W,H,sc,ox,oy,ready=false
const rooms={},key=()=>own?'custom':[level,unit,zone].join('-')
function init(){
 const d=unit*.7+(level-1)*.35,w=[4.6,5.6,3.9][zone]+d,h=[4,4.6,3.6][zone]+d
 const items=[
 [['rug',1.22,1.14],['bed',1.32,.08],['side',.72,.08],['side',3.24,.08],['plant',.16,1.42],['closet',w-.67,.12,1],['tv',1.43,h-.52,2]],
 [['rug',1.54,1.5],['sofa',1.45,.2],['plant',.43,.44],['table',1.88,1.82],['chair',3.7,1.95],['tv',1.8,h-.52,2]],
 [['kitchen',.14,.05],['fridge',w-.94,.1],['table',1.1,1.68],['chair',1.48,2.54],['plant',.1,h-.62]]
 ][zone]
 return own?{w:5,h:4,f:0,items:[]}:{w,h,f:(zone+unit)%4,items:items.map(([k,x,y,a=0])=>({k,x,y,a}))}
}
const dim=o=>o.a%2?[pieces[o.k][3],pieces[o.k][2]]:pieces[o.k].slice(2)
const fmt=n=>+n.toFixed(2)
function fits(o){
 const [w,h]=dim(o)
 return o.x>=-.001&&o.y>=-.001&&o.x+w<=r.w+.001&&o.y+h<=r.h+.001&&!r.items.some(b=>{
  if(b===o||(b.k==='rug')!==(o.k==='rug'))return false
  const [u,v]=dim(b)
  return o.x<b.x+u-.001&&o.x+w>b.x+.001&&o.y<b.y+v-.001&&o.y+h>b.y+.001
 })
}
function limit(o){
 const [w,h]=dim(o);o.x=Math.max(0,Math.min(o.x,r.w-w));o.y=Math.max(0,Math.min(o.y,r.h-h))
}
function move(o,x,y,a=o.a){
 const old={...o};Object.assign(o,{x,y,a});limit(o)
 if(!fits(o)){Object.assign(o,old);return false}
 return true
}
function add(k){
 for(let a=0;a<2;a++){
  const o={k,x:0,y:0,a},[w,h]=dim(o)
  const xs=[0,r.w-w],ys=[0,r.h-h]
  for(const b of r.items){const [u,v]=dim(b);xs.push(b.x+u+.04,b.x-w-.04,b.x+u,b.x-w);ys.push(b.y+v+.04,b.y-h-.04,b.y+v,b.y-h)}
  for(const y of ys)for(const x of xs)if(move(o,x,y)){
   r.items.push(o);sel=o;return update()
  }
 }
 msg(t('ما فيه مساحة كافية. حرّك قطعة أو احذفها.','No space. Move or remove an item.'))
}
const css=`
*{box-sizing:border-box}button,select,input{font:inherit;color:inherit;background:transparent;border:1px solid var(--hair);border-radius:11px;padding:8px 12px;min-height:43px;cursor:pointer;font-size:15px;line-height:1.35}
button:hover,select:hover{border-color:#ca8f19}button:focus-visible,select:focus-visible,input:focus-visible,canvas:focus-visible{outline:3px solid #dfa513}
button:disabled{opacity:.45;cursor:default}button[aria-pressed=true],.gold{color:#211805;background:#ffbf19;border-color:#ffbf19;font-weight:650}
h2,p{margin:0}h2{font-size:clamp(30px,4vw,58px);line-height:1.32;letter-spacing:-.02em;margin-block:8px 14px}
p{max-width:54em;color:var(--mut);line-height:1.8;font-size:clamp(16px,1.4vw,19px)}small{font-weight:600;font-size:15px}small:before{content:'';display:inline-block;height:2px;width:32px;background:#e7a500;vertical-align:middle;margin-inline-end:10px}
.row,.bar,.palette{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.bar{margin-block:24px 14px;justify-content:space-between}
select{background:var(--wh);max-width:100%;padding-inline:8px}
option{color:#201810;background:#fff}
.grid{display:grid;grid-template-columns:minmax(0,1.85fr) minmax(290px,1fr);gap:clamp(20px,3vw,48px)}
figure{margin:0;position:relative;min-width:0;overflow:hidden;border-radius:24px;background:radial-gradient(ellipse at 55% 30%,#fcf8ef,#e5dccc);color:#37281f;align-self:start}
canvas{width:100%;height:clamp(505px,42vw,600px);display:block;touch-action:none;direction:ltr}
.cap{position:absolute;top:13px;inset-inline:16px;justify-content:space-between;pointer-events:none;font-size:15px}
.cap button{pointer-events:auto;min-height:38px;border-color:#39250744;background:#fff9}
.hint{text-align:center;position:absolute;bottom:11px;inset-inline:8px;pointer-events:none;font-size:14px;line-height:1.45}
aside{min-width:0;display:flex;flex-direction:column;gap:16px;justify-content:center}
b{display:block;font-size:16px;margin-bottom:7px}.palette button{flex:1 0 20%;font-size:14px;padding:6px 3px}
.palette i{margin:auto auto 4px;width:30px;height:15px;display:block;border-radius:4px;box-shadow:inset 0 0 0 1px #0001}
.catalog{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.catalog button{font-size:14px;padding:5px 2px}.catalog button:before{content:'+';margin-inline-end:4px;color:#ad7915}
.edit{border-top:1px solid var(--hair);padding-top:11px}.edit button{flex:auto;font-size:14px;padding:6px}
.foot{margin-top:21px;justify-content:space-between}
::slotted(a){background:#ffbf19!important;color:#1e1607!important;text-decoration:none;border-radius:30px;padding:11px 24px;font-weight:650}
form{display:flex;align-items:end;gap:8px;flex-wrap:wrap}input{width:83px;display:block;text-align:center;cursor:text}label{font-size:14px}
@media(max-width:930px){.grid{grid-template-columns:100%;gap:15px}aside{display:grid;grid-template-columns:1fr 1fr;gap:12px}.catalog{grid-template-columns:repeat(4,1fr)}.items{grid-column:1/-1;grid-row:2}.bar{justify-content:start}canvas{height:410px}.edit{grid-column:1/-1}.items{grid-row:3}.edit{padding:0;border:0}}
@media(max-width:610px){aside{display:flex;gap:10px}.items{order:3}.edit{order:1}.palette{gap:6px}.fin{order:2}.cap{inset-inline:10px;top:8px;font-size:13px}.cap button{font-size:13px}canvas{height:clamp(280px,82vw,390px)}.hint{font-size:12px}.catalog{grid-template-columns:repeat(3,1fr)}.bar{gap:10px}.row{gap:6px}.bar button,select{font-size:14px;padding-inline:7px}.bar .row{width:100%}.bar .row>*{flex:auto}figure{border-radius:17px}.foot{gap:14px}::slotted(a){text-align:center;width:100%}input{width:75px}b{font-size:15px;margin-bottom:4px}}
`
const btn=(id,name,on)=>'<button type="button" data-id="'+id+'"'+(on===undefined?'':' aria-pressed="'+on+'"')+'>'+name+'</button>'
function select(id,caption,arr,val){return '<select aria-label="'+caption+'" id="'+id+'">'+arr.map((x,i)=>'<option value="'+i+'" '+(i===val?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
function render(){
 r=rooms[key()]??=init();r.wall??=0;sel=null;drag=null
 cta.textContent=t('أبغى محاكاة لعقاري','Plan my property simulation')
 const input=(k,n)=>'<label>'+n+'<input required type="number" dir="ltr" min="2" max="20" step=".01" inputmode="decimal" name="'+k+'" value="'+fmt(r[k])+'"></label>'
 root.innerHTML='<style>'+css+'</style><small>'+t('محاكاة عقارية · مثال تفاعلي','Property simulation · Interactive example')+'</small><h2>'+t('كيف بتبدو شقتك بأثاثك؟','How will your furniture fit?')+'</h2><p>'+t('نحوّل مخططات العمارة ومقاساتها إلى جولة في المبنى كامل، شقة شقة. يقدر عميلك يدخل كل غرفة، يجرّب توزيع الأثاث ويغيّر الأرضيات قبل ما يقرّر. ونقدر ننفّذ نفس التجربة لأي مساحة، من مكتب إلى محل.','We turn your plans and dimensions into a tour of the entire building, unit by unit. Visitors can try furniture layouts and flooring in each room before deciding. We can do the same for offices, shops and other spaces.')+'</p>'+
 '<div class="bar"><div class="row">'+btn('apt',t('شقق تجريبية','Demo apartments'),!own)+btn('own',t('مساحتي','My space'),own)+'</div>'+
 (own?'<form>'+input('w',t('العرض (م)','Width (m)'))+input('h',t('الطول (م)','Depth (m)'))+'<button class="gold">'+t('طبّق','Apply')+'</button></form>':'<div class="row">'+select('level',t('الدور','Floor'),[t('الدور الأول','Floor 1'),t('الدور الثاني','Floor 2')],level-1)+select('unit',t('الشقة','Apartment'),['A','B'].map(l=>t('شقة ','Unit ')+l+level),unit)+select('zone',t('الغرفة','Room'),zones.map(z=>t(...z)),zone)+'</div>')+'</div>'+
 '<div class="grid"><figure><div class="cap row"><strong dir="ltr">'+fmt(r.w)+' × '+fmt(r.h)+' m · '+fmt(r.w*r.h)+' m²</strong>'+btn('top',top?t('مجسّم','3D view'):t('مخطط علوي','Top view'))+'</div><canvas tabindex="0" aria-label="'+t('توزيع الأثاث، اختر قطعة بالضغط أو بمفتاح المسافة وحرّكها بالأسهم','Room layout. Select with tap or space, move with arrow keys.')+'"></canvas><div class="hint" role="status"></div></figure>'+
 '<aside><div class="edit"><b></b><div class="row">'+btn('rotate',t('تدوير','Rotate'))+btn('remove',t('حذف','Remove'))+btn('save',t('حفظ صورة','Save image'))+'</div></div>'+
 '<div class="fin"><b>'+t('الأرضية','Flooring')+'</b><div class="palette">'+finishes.map((f,i)=>btn('f'+i,'<i style="background:'+f[2]+'"></i>'+t(...f),r.f===i)).join('')+'</div></div>'+
 '<div class="fin"><b>'+t('لون الجدران','Wall colour')+'</b><div class="palette walls">'+walls.map((f,i)=>btn('w'+i,'<i style="background:'+f[2]+'"></i>'+t(...f),r.wall===i)).join('')+'</div></div>'+
 '<div class="items"><b>'+t('أضف قطعة','Add furniture')+'</b><div class="catalog">'+Object.keys(pieces).map(k=>btn(k,t(...pieces[k]))).join('')+'</div></div></aside></div>'+
 '<div class="foot row"><p>'+t('المقاسات والأثاث للتجربة. احفظ صورة لتصميمك قبل مغادرة الصفحة.','Illustrative sizes and furniture. Save an image of your design before leaving.')+'</p><slot></slot></div>'
 canvas=$('canvas');g=canvas.getContext('2d');resize()
}
const proj=(x,y,z=0)=>top?[ox+x*sc,oy+y*sc]:[ox+(x-y)*.866*sc,oy+((x+y)*.5-z)*sc]
function inv(e){
 const box=canvas.getBoundingClientRect(),x=(e.clientX-box.left-ox)/sc,y=(e.clientY-box.top-oy)/sc
 return top?[x,y]:[y+x/1.732,y-x/1.732]
}
function poly(points,color,stroke,width=1){
 g.beginPath();points.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath()
 if(color){g.fillStyle=color;g.fill()}
 if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
}
function paint(exporting=false){
 const {w,h,f}=r,wall=Math.min(2.6,.55*Math.max(w,h)),n=w+h
 sc=top?Math.min((W-35)/w,(H-99)/h):Math.min((W-22)/(.866*(n+.36)),(H-78)/(n*.5+wall+.27))
 ox=top?(W-sc*w)/2:W/2-(w-h)*sc*.433
 oy=top?(H-h*sc)/2+6:H/2+(wall-.5*n)*sc/2+5
 g.clearRect(0,0,W,H);g.lineJoin='round'
 const quad=(x,y,z,a,b)=>[proj(x,y,z),proj(x+a,y,z),proj(x+a,y+b,z),proj(x,y+b,z)]
 function block(x,y,z,a,b,c,col){
  const p=quad(x,y,z,a,b),q=quad(x,y,z+c,a,b)
  if(!top)for(const [i,j,d] of [[1,2,.28],[2,3,.12]]){
   const face=[p[i],p[j],q[j],q[i]]
   poly(face,col);poly(face,'rgba(35,19,9,'+d+')')
  }
  poly(q,col,'#41291315',.5)
 }
 g.shadowColor='#4b311e66';g.shadowBlur=20;g.shadowOffsetY=10;poly(quad(0,0,-.16,w,h),'#957d69');g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0
 block(0,0,-.16,w,h,.16,'#b09378')
 const tile=[.24,.79,.28,.66][f]
 for(let j=0;j*tile<h;j++){
  const y=j*tile,dx=f%2?tile:1.55
  for(let i=f%2?0:-(j%3)*.5;i<w;i+=dx){
   const x=Math.max(0,i),len=Math.min(w,i+dx)-x,dy=Math.min(tile,h-y)
   if(len<=0)continue
   const p=quad(x,y,0,len,dy);poly(p,finishes[f][2],'#6f533c65',.7)
   poly(p,'rgba(255,249,236,'+(.1+.095*Math.sin(i*35+j*18))+')')
   if(f%2===0)for(let m=1;m<5;m++)poly(quad(x,y+dy*m/5,0,len,.005),'#63391419')
  }
 }
 if(!top){
  block(-.1,-.1,0,w+.1,.1,wall,walls[r.wall][2]);block(-.1,0,0,.1,h,wall,walls[r.wall][2])
  block(0,0,0,w,.04,.11,'#bfa788');block(0,0,0,.04,h,.11,'#c8b395')
  const a=h*.23,b=h*.49
  block(.01,a,wall*.32,.035,b,wall*.55,'#a6bdc1')
  for(let i=0;i<3;i++)block(.055,a+.02+i*b/3,wall*.34,.02,b/3-.04,wall*.51,'#e2f5f6')
  block(.01,a-.05,wall*.30,.14,b+.1,.05,'#fffbf4')
  for(let i=0;i<6;i++)block(.04,a-.16+i*.05,.08,.1,.048,wall*.86,i%2?'#afa291':'#e4daca')
  poly([proj(0,a),proj(w*.48,a+.36),proj(w*.48,a+b+.36),proj(0,a+b)],'#fff7cb4d')
  for(let j=0;j<3;j++){
   const x=w*(.23+j*.105)
   block(x,.01,.62*wall,w*.092,.04,.26*wall,'#73503b')
   block(x+.02,.06,.62*wall+.02,w*.092-.04,.01,.26*wall-.04,['#d9b184','#fff5db','#718878'][j])
  }
 }
 const order=r.items.slice().sort((a,b)=>(a.k==='rug'?-1:b.k==='rug'?1:(a.x+a.y+(dim(a)[0]+dim(a)[1])*.5)-(b.x+b.y+(dim(b)[0]+dim(b)[1])*.5)))
 for(const o of order){
  const [u,v]=dim(o),x=o.x,y=o.y,a=o.a
  const B=(i,j,z,l,d,c,col)=>{
   const [X,Y,U,V]=[[i,j,l,d],[u-j-d,i,d,l],[u-i-l,v-j-d,l,d],[j,v-i-l,d,l]][a]
   block(x+X,y+Y,z,U,V,c,col)
  }
  const wood='#966444',oak='#d2a175',paper='#fffaf0',green='#467367',pine='#295349',dark='#332e2b'
  if(o.k!=='rug'){
   g.shadowColor='#37241462';g.shadowBlur=sc*.13;g.shadowOffsetY=3;poly(quad(x,y,0,u,v),'#4329164d');g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0
  }
  switch(o.k){
   case 'rug':
    B(0,0,0,2,1.45,.01,'#efe0ba');B(.06,.06,.01,1.88,1.33,.01,'#bd6b45');B(.09,.09,.02,1.82,1.27,.01,'#f4e7cc')
    for(let i=0;i<8;i++)B(.15+.225*i,.14,.031,.035,1.16,.001,'#d5b996');break
   case 'bed':
    B(0,0,0,1.8,2.1,.28,wood);B(0,0,.28,1.8,.13,.82,oak)
    B(.03,.14,.28,1.74,1.93,.23,paper);B(.01,.71,.51,1.78,1.38,.115,'#9fb9a9')
    B(.01,.74,.625,1.78,.24,.05,green)
    for(const i of [.12,.95]){B(i,.19,.51,.73,.39,.16,paper);B(i+.13,.43,.62,.44,.23,.13,'#e9c28d')}
    B(.01,1.56,.63,1.78,.37,.035,pine);break
   case 'tv':
    B(0,0,0,1.6,.4,.35,oak);B(.55,.09,.35,.5,.2,.05,dark);B(.09,.14,.4,1.42,.08,.81,'#17191c');B(.13,.22,.445,1.34,.015,.72,'#304457');break
   case 'sofa':
    B(0,0,0,2.2,.88,.35,pine);B(0,0,.35,2.2,.18,.54,green)
    for(let i=0;i<3;i++){B(.15+i*.64,.19,.35,.61,.67,.13,'#729785');B(.15+i*.64,.16,.48,.61,.17,.33,'#8ba795')}
    for(const i of [0,2.06])B(i,0,.35,.14,.88,.31,green);B(.28,.27,.5,.38,.18,.35,'#ebb25e');break
   case 'closet':
    B(0,0,0,1.5,.56,2.1,wood);for(let i=0;i<3;i++){B(.5*i,.56,.09,.48,.04,2,oak);B(.5*i+.06,.6,.86,.025,.01,.38,dark)}break
   case 'kitchen':
    B(0,0,0,1.8,.59,.86,green);B(0,0,.86,1.8,.6,.06,paper);B(.12,.11,.92,.6,.39,.02,'#8f9391');B(1.08,.08,.92,.58,.42,.025,dark);break
   case 'fridge':B(0,0,0,.76,.72,1.84,'#aab3b5');B(0,0,1.15,.76,.72,.03,dark);break
   case 'plant':{
    B(.07,.07,0,.31,.31,.44,'#be714d')
    const [cx,cy]=proj(x+.22,y+.22,.69)
    for(let i=0;i<12;i++){g.save();g.translate(cx,cy);g.rotate(i*2.39);g.beginPath();g.ellipse(sc*.11,0,sc*(.11+i*.006),sc*.06,0,0,7);g.fillStyle=['#305943','#738d51','#658740','#99ae64'][i%4];g.fill();g.restore()}break}
   default:{
    const z={side:.48,chair:.44,desk:.77,table:.68}[o.k],l=pieces[o.k][2],d=pieces[o.k][3]
    for(const i of [.04,l-.1])for(const j of [.04,d-.1])B(i,j,0,.06,.06,z,wood)
    B(0,0,z-.08,l,d,.08,o.k==='chair'?'#c6804a':oak)
    if(o.k==='chair')B(0,0,z,.5,.08,.43,wood)
    if(o.k==='side'){B(.16,.12,z,.12,.12,.24,wood);B(.08,.07,z+.24,.29,.28,.22,'#fff1bd')}
   }
  }
  if(sel===o&&!exporting)poly(quad(x,y,.02,u,v),null,'#ffb300',3)
 }
}
function msg(s){$('.hint').textContent=s}
function update(){
 paint()
 $('.edit b').innerHTML=sel?t(...pieces[sel.k])+' · <bdi>'+dim(sel).join(' × ')+' m</bdi>':t('اختر قطعة من الغرفة','Select an item in the room')
 for(const id of ['remove','rotate'])$('[data-id='+id+']').disabled=!sel
 msg(t('اسحب الأثاث لتغيير مكانه أو أضف قطعة جديدة','Drag to move furniture or add an item below'))
}
function resize(){
 if(!canvas||!canvas.clientWidth)return
 W=canvas.clientWidth;H=canvas.clientHeight
 const ratio=Math.min(2,devicePixelRatio||1)
 canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);g.setTransform(ratio,0,0,ratio,0,0);update()
}
function pick(e){
 const [x,y]=inv(e)
 return r.items.filter(o=>{
  const [u,v]=dim(o),z=top?0:({plant:.78,bed:.6,closet:2.1,sofa:.7,rug:.02,tv:1.08,fridge:1.84}[o.k]||.72)
  return Math.max(0,o.x-x,o.y-y)<=Math.min(z,o.x+u-x,o.y+v-y)
 }).sort((a,b)=>Number(a.k==='rug')-Number(b.k==='rug')||b.x+b.y-a.x-a.y)[0]
}
function down(e){
 if(e.target!==canvas||drag)return
 sel=pick(e)
 if(sel){
 const [x,y]=inv(e);drag={x:x-sel.x,y:y-sel.y,id:e.pointerId}
 canvas.setPointerCapture(e.pointerId)
 }
 update()
}
root.addEventListener('pointerdown',down)
root.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const [x,y]=inv(e)
 if(move(sel,Math.round((x-drag.x)*20)/20,Math.round((y-drag.y)*20)/20))update()
 else msg(t('المكان مشغول','Space occupied'))
})
for(const evt of ['pointercancel','pointerup','lostpointercapture'])root.addEventListener(evt,()=>{drag=null})
root.addEventListener('keydown',e=>{
 if(e.target!==canvas)return
 if(e.code==='Space'){e.preventDefault();sel=r.items[(r.items.indexOf(sel)+1)%r.items.length];update()}
 if(!sel||!e.key.startsWith('Arrow'))return
 e.preventDefault();move(sel,sel.x+.05*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),sel.y+.05*((e.key==='ArrowDown')-(e.key==='ArrowUp')));update()
})
root.addEventListener('click',e=>{
 const id=e.target.closest('button')?.dataset.id
 if(!id)return;drag=null
 if(id==='own'||id==='apt'){own=id==='own';render();return}
 if(id==='top'){top=!top;e.target.textContent=top?t('مجسّم','3D view'):t('مخطط علوي','Top view');update();return}
 if(id==='remove'&&sel){r.items.splice(r.items.indexOf(sel),1);sel=null;update();return}
 if(id==='rotate'&&sel){
  const [w,h]=dim(sel)
  if(move(sel,sel.x+(w-h)/2,sel.y+(h-w)/2,(sel.a+1)%4))update()
  else msg(t('حرّك القطعة لمساحة أوسع قبل التدوير','Move to a wider space to rotate'))
  return
 }
 if(id==='save'){
  paint(true);const image=document.createElement('canvas');image.width=canvas.width;image.height=canvas.height
  const ctx=image.getContext('2d');ctx.fillStyle='#f1eae0';ctx.fillRect(0,0,image.width,image.height);ctx.drawImage(canvas,0,0)
  ctx.fillStyle='#342718';ctx.font='bold '+Math.round(image.width/W*15)+'px sans-serif';ctx.fillText('S3D   /   '+fmt(r.w)+' × '+fmt(r.h)+' m   /   '+fmt(r.w*r.h)+' m²',25,42)
  const a=document.createElement('a');a.href=image.toDataURL();a.download='S3D-'+key()+'.png';a.click();paint();return
 }
 if(/^f\d$/.test(id)){r.f=+id[1];root.querySelectorAll('.palette:not(.walls) button').forEach((b,i)=>b.setAttribute('aria-pressed',i===r.f));update();return}
 if(/^w\d$/.test(id)){r.wall=+id[1];root.querySelectorAll('.walls button').forEach((b,i)=>b.setAttribute('aria-pressed',i===r.wall));if(top){top=false;$('[data-id=top]').textContent=t('مخطط علوي','Top view')}update();return}
 if(pieces[id])add(id)
})
root.addEventListener('change',e=>{
 const v=+e.target.value
 if(e.target.id==='level')level=v+1
 else if(e.target.id==='unit')unit=v
 else if(e.target.id==='zone')zone=v
 else return
 render()
})
root.addEventListener('submit',e=>{
 e.preventDefault()
 const {w,h}=e.target.elements,old={...r}
 r.w=w.valueAsNumber;r.h=h.valueAsNumber
 if(!r.items.every(fits)){Object.assign(r,old);msg(t('حرّك الأثاث داخل المقاس الجديد أولًا','Move furniture inside the new dimensions first'));return}
 render()
})
function start(){
 if(ready)return
 ready=true;render()
 new ResizeObserver(()=>{if(canvas.clientWidth!==W||canvas.clientHeight!==H)resize()}).observe(host)
 window.addEventListener('studio-locale',render)
}
document.addEventListener('click',e=>{
 const l=e.target.closest?.('a[data-room-unit]')
 if(l&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){own=false;level=1;zone=0;unit=+l.dataset.roomUnit;render()}
})
start()

})()
