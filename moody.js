/*! MIT License

Copyright (c) 2026 nicorvn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

S3D Studio build · dark, copy and loader only. Localized labels, keyboard/touch sizing and clipboard confirmation. */
/*! moody, made by nicorvn (x.com/nicorvn). MIT license: https://moody-ball.pages.dev/license.txt */
(()=>{const CSS_TEXT=`:host{display:inline-block;position:relative;width:320px;max-width:100%;aspect-ratio:1;vertical-align:top;-webkit-user-select:none;user-select:none}
:host([hidden]){display:none}
:host([disabled]){filter:grayscale(1);opacity:.55;cursor:not-allowed}
*{margin:0;box-sizing:border-box}
#fit{position:absolute;inset:0}
.sq{position:absolute;left:0;top:0;width:480px;height:480px;border-radius:104px;display:grid;place-content:center;justify-items:center;background:#fff;font:500 15px/1.3 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;color:#17171a;-webkit-font-smoothing:antialiased}
.t{display:block;overflow:hidden}.t>svg{position:absolute;inset:0;display:block}.t svg text{pointer-events:none}
.sq text{font-family:-apple-system,system-ui,"Segoe UI",Roboto,sans-serif;font-weight:600;letter-spacing:-.025em;text-anchor:middle}
.bare .sq{pointer-events:none;color:inherit;background:none!important;overflow:visible;border-radius:0}.bare .bg{display:none}.bare .h,.bare .b,.bare .t input{pointer-events:auto}.bare .t>svg{overflow:visible}.bare .out{fill:currentColor}.bare .outs{stroke:currentColor}
.b{all:unset;display:block;width:372px;height:140px;border-radius:70px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.b:focus-visible{outline:6px solid #3d7bff;outline-offset:8px}.b svg{display:block;overflow:visible;pointer-events:none}
.sw{position:relative;width:296px;height:164px;border-radius:82px}
.sw:before{content:"";position:absolute;inset:-58px -8px}
:host(moody-dark) #fit{top:50%;bottom:auto;aspect-ratio:296/164;transform:translateY(-50%)}
.h{all:unset;position:absolute;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}.h[hidden]{display:none}
.h:focus-visible{outline:6px solid #3d7bff;outline-offset:5px}.h.grab{cursor:grab;touch-action:none}.h.grab:active{cursor:grabbing}.h.plain{cursor:default}.h.plain:focus-visible{outline-offset:-10px}
.t input{all:unset;position:absolute;box-sizing:border-box;font-family:-apple-system,system-ui,"Segoe UI",Roboto,sans-serif;font-weight:600;letter-spacing:-.02em;color:#17171a;cursor:text;caret-color:#3d7bff;user-select:text;-webkit-user-select:text}.t input::placeholder{color:#6f6f6a;opacity:1}
.live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(forced-colors:active){.h:focus-visible,.b:focus-visible{outline-color:Highlight}}
`;
// ---- core: springs, eyes, drawing helpers
const mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},f1=x=>x.toFixed(2)
const MQ=matchMedia('(prefers-reduced-motion:reduce)'),G=window.moody||={calm:null},calm=()=>G.calm??MQ.matches,H=1/240,W=372,HOME=70,WALL=366,INK='#17171a'
const mk=v=>({v,t:v,d:0}),spr=(s,k,c)=>{s.d+=((s.t-s.v)*k-s.d*c)*H;s.v+=s.d*H},rnd=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)}
const NS='http://www.w3.org/2000/svg',el=(p,t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e},set=(e,a)=>{for(const k in a)e.setAttribute(k,a[k])}
const rgb=(a,b,k)=>`rgb(${a.map((x,i)=>Math.round(mix(x,b[i],cl(k)))).join()})`
// text is measured on a canvas, so it also works while the element is hidden
const FF='-apple-system,system-ui,"Segoe UI",Roboto,sans-serif',CX=document.createElement('canvas').getContext('2d'),meas=(t,fs)=>{CX.font=`600 ${fs}px ${FF}`;return CX.measureText(t).width-.025*fs*t.length}
const fit=(t,fs,max)=>Math.min(fs,fs*max/Math.max(1,meas(t,fs))),chars=(t,fs,cx)=>{const w=meas(t,fs);return[...t].map((ch,i,A)=>{const a=meas(A.slice(0,i).join(''),fs),b=meas(A.slice(0,i+1).join(''),fs);return{ch,c:ch,x:cx-w/2+(a+b)/2,h:(b-a)/2}}).filter(l=>l.ch.trim())}
const wrap=(t,fs,max)=>{const L=[''];for(const w of t.split(/\s+/)){const n=(L.at(-1)+' '+w).trim();meas(n,fs)<=max||!L.at(-1)?L[L.length-1]=n:L.push(w)}return L}
// one outline for every kind of eye: open, scared, half shut, asleep, squeezed
const N=26,smax=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k/4}
function eye(cx,cy,o,w,q,dir,z,sl,cv=1){const hw=mix(8.5,9.6,w)-2,hh=mix(17,22.5,w)-2,st=hh-hw,lid=-hh+2*hh*(1-cl(o))-9*sm(.84,1,o)*(1-cl(Math.abs(sl)*5)),k=sm(.02,.34,o),P=[],add=(c,n,side,y0)=>{const X=hw*c,Y=Math.min(st+hw*Math.sqrt(Math.max(0,1-c*c)),smax(lid-1.2+sl*X*dir+Math.abs(sl)*hw*.9,y0,5*cl(1.6-o+Math.abs(sl)*2))),m=2+cv*(3.5-7*c*c),d=-14*cv*c/12.5
  let x=mix(12.5*c,X,k),y=mix(m,Y,k);const v=cl(y0/hh,-1,1);x=mix(x,dir*(7-14*Math.abs(v)),q);y=mix(y,10.5*v,q);P.push(f1(cx+x*z)+' '+f1(cy+y*z))}
 for(let i=0;i<=N;i++){const a=Math.PI*(1-i/N);add(Math.cos(a),0,-1,-st-hw*Math.sin(a))}for(const u of[-.5,0,.5])add(1,0,1,st*u)
 for(let i=0;i<=N;i++){const a=Math.PI*i/N;add(Math.cos(a),0,1,st+hw*Math.sin(a))}for(const u of[.5,0,-.5])add(-1,0,1,st*u);return'M'+P.join('L')+'Z'}
const SPIRAL=(()=>{let d='';for(let i=0;i<=44;i++){const a=i/44*Math.PI*4.1,r=.8+a*.93;d+=(i?'L':'M')+f1(Math.cos(a)*r)+' '+f1(Math.sin(a)*r)}return d})()

const SH={drop:'M0 -15C6 -6 10 0 10 6A10 10 0 0 1 -10 6C-10 0 -6 -6 0 -15Z',dot:'M-1 0A1 1 0 1 1 1 0A1 1 0 1 1 -1 0Z',heart:'M0 11C-15 1 -14 -11 -6.5 -11C-3 -11 -1 -9 0 -6.5C1 -9 3 -11 6.5 -11C14 -11 15 1 0 11Z',star:'M0 -12L3.5 -4.2L12 -3.4L5.6 2.2L7.5 10.5L0 6.2L-7.5 10.5L-5.6 2.2L-12 -3.4L-3.5 -4.2Z',zed:'M-7 -8H7L-7 8H7'}
const COL={gray:'#dededa',yellow:'#ffc53d',orange:'#ff9d4d',pink:'#ff9dbb',red:'#ff5a4d',green:'#7bdc92',sky:'#7cc6ff',lilac:'#b9a9ff',ink:INK}
const HEX=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tr=(e,x,y,r=0,sx=1,sy=1)=>e.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`)
const TI={white:'#ffffff',green:'#d6f5dd',red:'#ffd9d3',orange:'#ffe6d0',yellow:'#ffefc4',lime:'#eaf4cd',pink:'#ffdfe8',sky:'#d9edff',lilac:'#e6e0ff'}
// happy eye: the pill widens and the lower lid pushes it up
function joy(cx,cy,z,h,w){const hw=mix(8.5+w*1.1,13,h)-2,hh=mix(17+w*5.5,12.5,h)-2,rr=Math.min(hw,hh),st=hh-rr,P=[];for(let i=0;i<=24;i++){const a=Math.PI*(1-i/24);P.push([hw*Math.cos(a),-st-rr*Math.sin(a)])}for(let i=0;i<=24;i++){const a=Math.PI*i/24,X=Math.cos(a);P.push([hw*X,mix(st+rr*Math.sin(a),3.4-7*(1-X*X),h)])}return'M'+P.map(p=>f1(cx+p[0]*z)+' '+f1(cy+p[1]*z)).join('L')+'Z'}
class Face{
 constructor(c,g,o={}){Object.assign(this,{c,x:0,y:0,gap:20,es:1,ax:8,ay:7,ink:INK,at:[240,240],mouth:0,my:26,mw:13,ph:rnd(c.faces.length+c.id.length*7)*3.6},o)
  const S=(k,v,a,b)=>this[k]=c.sp(v,a,b);S('o',1,560,43);S('w',0,520,36);S('ch',0,620,44);S('sl',0,300,30);S('cv',1,900,60);S('lx',0,190,23);S('ly',0,190,23);S('dz',0,1000,58);S('hp',0,460,20);S('tg',0,260,20);S('mo',0,420,30);S('sm',.5,300,26)
  this.g=el(g,'g');this.G=el(this.g,'g',{fill:this.ink,stroke:this.ink,'stroke-linejoin':'round'});this.E=[0,1].map(()=>el(this.G,'path'))
  this.D=[0,1].map(()=>el(this.g,'path',{d:SPIRAL,fill:'none',stroke:this.ink,'stroke-width':3.9,'stroke-linecap':'round'}));if(this.mouth){this.M=el(this.g,'path',{fill:this.ink,stroke:this.ink,'stroke-width':6.5,'stroke-linejoin':'round'});this.L=el(this.g,'path',{fill:'#ff7d98'})};c.faces.push(this)}
 idle(){const c=this.c;this.o.t=(c.t+this.ph)%3.9>3.77?0:1;this.w.t=this.ch.t=this.sl.t=this.dz.t=this.hp.t=this.tg.t=this.mo.t=0;this.sm.t=.5;this.cv.t=1;if(c.mx!=null)this.look(c.mx,c.my);else{const k=Math.floor((c.t+this.ph)/1.7),q=calm()?1:rnd(k*7+this.ph*31);this.lx.t=q<.42?(rnd(k*3+this.ph*17)*2-1)*.95:0;this.ly.t=q<.42?(rnd(k*5+this.ph*13)-.5)*.7:0}}
 look(x,y,k=170){const dx=x-this.at[0],dy=y-this.at[1],d=Math.hypot(dx,dy)||1,m=Math.min(1,d/k);this.lx.t=dx/d*m;this.ly.t=dy/d*m}
 happy(){this.o.t=1;this.w.t=this.ch.t=this.sl.t=0;this.hp.t=1}
 draw(){const dz=cl(this.dz.v),k=this.es*(1-sm(0,.5,dz)),dk=sm(.5,1,dz),ex=this.x+this.lx.v*this.ax,ey=this.y+this.ly.v*this.ay,t=this.c.t,gp=this.gap
  set(this.G,{'stroke-width':f1(mix(4,6.8,Math.max(cl(this.ch.v),1-sm(.02,.34,this.o.v)))*k),visibility:k<.05?'hidden':'visible'})
  for(const i of[0,1]){const X=ex+(i?gp:-gp);const hp=cl(this.hp.v,0,1.2);this.E[i].setAttribute('d',hp>.02?joy(X,ey-hp*2+(calm()?0:Math.sin(t*15)*1.3*hp),Math.max(0,k),hp,cl(this.w.v)*(1-cl(hp))):eye(X,ey,cl(this.o.v,0,1.05),cl(this.w.v,0,1.2),cl(this.ch.v),i?-1:1,Math.max(0,k),this.sl.v,cl(this.cv.v,-1,1)))
   set(this.D[i],{transform:`translate(${f1(X)} ${f1(ey)}) rotate(${f1((i?-1:1)*t*330)}) scale(${(dk*this.es*1.16).toFixed(3)})`,visibility:dk<.05?'hidden':'visible'});}
  if(this.M){const m=cl(this.mo.v,0,1.25),s=this.sm.v,w=this.mw*mix(1,1.12,cl(m)),y=ey+this.my-s*3,a=mix(s*13,3,cl(m)),D=mix(a,this.mw*2.5,cl(m,0,1.2)),V=this.mouth===2&&m<.07?'hidden':'visible';set(this.M,{visibility:V,d:`M${f1(ex-w)} ${f1(y)}Q${f1(ex)} ${f1(y+a)} ${f1(ex+w)} ${f1(y)}C${f1(ex+w*.96)} ${f1(y+D*.86)} ${f1(ex-w*.96)} ${f1(y+D*.86)} ${f1(ex-w)} ${f1(y)}Z`})
   const dp=D*.645,tg=cl(this.tg.v,0,1.2),tw=this.mw*.52,ty=y+dp,th=dp*.40;set(this.L,{visibility:m<.3?'hidden':V,d:tg>.02?`M${f1(ex-tw)} ${f1(ty-th)}V${f1(ty+tg*20)}A${f1(tw)} ${f1(tw)} 0 0 0 ${f1(ex+tw)} ${f1(ty+tg*20)}V${f1(ty-th)}Z`:`M${f1(ex-tw)} ${f1(ty-th*.35)}Q${f1(ex)} ${f1(ty-th*1.7)} ${f1(ex+tw)} ${f1(ty-th*.35)}Q${f1(ex)} ${f1(ty+th*.55)} ${f1(ex-tw)} ${f1(ty-th*.35)}Z`})}}}
// ---- what every component gets: options, events and cleanup
class Base{
 constructor(host,root,o,id){Object.assign(this,{host,root,o,id,api:{},ac:new AbortController,off:false,mute:false,busy:false})}
 on(t,k,f){t.addEventListener(k,f,{signal:this.ac.signal})}
 emit(k='change',d){if(this.mute)return;this.host._sync();this.host.dispatchEvent(new CustomEvent(k,{detail:d||{value:this.val?.()},bubbles:true,composed:true}))}
 pad(k,n){const d=DEF[this.id].o[k],v=this.o[k];return Array.from({length:n},(_,i)=>v[i]||d[i])}
 role(r,l){this.sq.setAttribute('role',r);if(l)this.sq.setAttribute('aria-label',l)}
}
// ---- a 480x480 tile: faces, springs, hit areas and particles
class Tile extends Base{
 constructor(host,root,o,id){super(host,root,o,id);this.t=rnd(id.length*3+id.charCodeAt(0)+id.charCodeAt(1))*3;this.s=9;this.m='idle';this.faces=[];this.S=[];this.fx=[];this.H=[];this.cnt=0;this.step=()=>{};this.paint=()=>{}
  root.innerHTML='<div class="sq t"><svg width=480 height=480 viewBox="0 0 480 480" aria-hidden=true></svg></div>';this.sq=root.firstChild;this.v=this.sq.firstChild;this.bR=el(this.v,'rect',{class:'bg',width:480,height:480,fill:'#ffffff'});this.bC=el(this.v,'circle',{class:'bg',r:0});this.fc=this.bF='#ffffff';this.fu=1;this.gk=el(this.v,'g');this.r=el(this.v,'g');this.gf=el(this.v,'g');this.fe=[];this.n=this.sp(0,430,17)}
 sp(v,k=300,c=20){const s=mk(v);s.k=k;s.c=c;this.S.push(s);return s}
 go(m){this.m=m;this.s=0}
 g(p=this.r){return el(p,'g')}
 face(g,o){return new Face(this,g,o)}
 body(g,tag,a,fill,sh=6){const s=sh?el(g,tag,{...a,fill:'#000',opacity:.13,transform:`translate(0 ${sh})`}):null,b=el(g,tag,{...a,fill});return{b,s,set(a){set(b,a);if(s)set(s,a)},fill(f){b.setAttribute('fill',f)}}}
 box(g,w,h,r,fill,sh){return this.body(g,'rect',{x:-w/2,y:-h/2,width:w,height:h,rx:r},fill,sh)}
 tx(g,t,x,y,fs=36,o={}){const e=el(g,'text',{x,y:y+fs*.355,'font-size':fs,fill:INK,...o});e.textContent=t;return e}
 hit(label,x,y,w,h,r,fn,o={}){const b=document.createElement(o.tag||'button');if(!o.tag)b.type='button';b.className='h '+(o.cls||'');b.setAttribute('aria-label',label);for(const k in o.attr||{})b.setAttribute(k,o.attr[k]);const q={el:b,h:false,d:false,f:false,get on(){return q.h||q.f},move(x,y,w,h){b.style.left=x-w/2+'px';b.style.top=y-h/2+'px';b.style.width=w+'px';b.style.height=h+'px'},show(v){if(b.hidden===v){b.hidden=!v;if(!v)q.h=q.d=q.f=false}}};b.style.borderRadius=r+'px';q.move(x,y,w,h)
  b.onclick=e=>fn&&fn(e);b.onpointerenter=e=>{if(e.pointerType!=='touch')q.h=true};b.onpointerleave=()=>{q.h=q.d=false};b.onpointerdown=()=>q.d=true;b.onpointerup=b.onpointercancel=()=>{q.d=false};b.onfocus=()=>q.f=b.matches(':focus-visible');b.onblur=()=>{q.f=q.d=false};b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')q.d=true;o.key&&o.key(e)};b.onkeyup=()=>{q.d=false};this.sq.append(b);this.H.push(q);return q}
 input(o,x,y,w,h){const i=document.createElement('input');for(const k in o)i.setAttribute(k,o[k]);for(const k of['autocomplete','autocorrect','autocapitalize'])if(!o[k])i.setAttribute(k,'off');i.spellcheck=false;i.style.cssText+=`;left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px`;this.sq.append(i);return i}
 over(){const s=document.createElementNS(NS,'svg');set(s,{width:480,height:480,viewBox:'0 0 480 480','aria-hidden':true});s.style.pointerEvents='none';this.sq.append(s);return el(s,'g')}
 say(t){if(this.mute)return;(this.live||=(()=>{const d=document.createElement('div');d.className='live';d.setAttribute('role','status');this.sq.append(d);return d})()).textContent=t}
 flood(k,x=240,y=240){if(k===this.fc)return;this.bR.setAttribute('fill',this.bF=this.fc);this.fc=k;this.fu=0;set(this.bC,{cx:x,cy:y,fill:k,r:0})}
 fit(e,fs,max){const n=fit(e.textContent,fs,max);e.y0??=+e.getAttribute('y')-fs*.355;set(e,{'font-size':f1(n),y:f1(e.y0+n*.355)});return e}
 kick(d){if(!calm())this.n.d+=d}
 add(f){if(!calm()&&this.fx.length<46)this.fx.push({k:'drop',t:0,l:.6,g:1150,r:1,dr:0,vx:0,vy:0,...f})}
 burst(x,y,n,cs,o={}){const{ra=0,rb=ra,r,l,pw=1,...q}=o;for(let i=0;i<n;i++){const R=k=>rnd(++this.cnt+k),a=(i/n+R(0)*.8/n)*Math.PI*2,v=mix(240,820,R(5))*pw;this.add({k:'dot',x:x+Math.cos(a)*ra,y:y+Math.sin(a)*rb,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(q.k?90:0),c:cs[i%cs.length],r:r?r*mix(.6,1.3,R(9)):mix(5,11,R(9)),dr:q.k?3.2:5,g:q.k?620:200,l:l?l*mix(.7,1.35,R(2)):mix(.35,.6,R(2)),a0:R(3)*72,sp:(R(4)-.5)*520,...q})}}
 look(x,y){const r=this.sq.getBoundingClientRect(),u=r.width/480;this.mx=(x-r.x)/u;this.my=(y-r.y)/u}
 away(){this.mx=null}
 adv(){this.t+=H;this.s+=H;if(this.fu<1)this.fu=calm()?1:Math.min(1,this.fu+H/.62);for(const f of this.faces)f.idle();this.step();if(this.off)for(const f of this.faces){for(const k of['o','w','ch','sl','hp','mo','tg','dz'])f[k].t=0;f.cv.t=1;f.lx.t=0;f.ly.t=.4}for(const s of this.S)spr(s,s.k,s.c);this.n.t=0
  for(const f of this.fx){f.t+=H;f.vy+=f.g*H;f.vx*=1-f.dr*H;f.vy*=1-f.dr*H;f.x+=f.vx*H;f.y+=f.vy*H}this.fx=this.fx.filter(f=>f.t<f.l)}
 draw(){if(this.bF!==this.fc){const u=this.fu;this.bC.setAttribute('r',f1(690*(1-(1-u)**2.4)));if(u===1){this.bR.setAttribute('fill',this.bF=this.fc);this.bC.setAttribute('r',0)}}this.paint();for(const f of this.faces)f.draw();this.r.setAttribute('transform',`translate(${f1(this.n.v)} 0)`)
  while(this.fe.length<this.fx.length)this.fe.push(el(this.gf,'path'));this.fe.forEach((e,i)=>{const f=this.fx[i];if(!f)return e.setAttribute('visibility','hidden');const P=f.bk?this.gk:this.gf;if(e.parentNode!==P)P.append(e);const u=f.t/f.l,s=Math.max(0,sm(0,.16,u)*(1-sm(.62,1,u))*f.r),z=f.k==='zed',dt=f.k==='dot',h=f.k==='heart'||f.k==='star',a=Math.atan2(f.vy,f.vx)*57.3,x=dt?1+Math.min(1.6,Math.hypot(f.vx,f.vy)/480):1
   set(e,{visibility:'visible',d:SH[f.k],fill:z?'none':f.c||'#4aa8ff',stroke:z?INK:'none','stroke-width':4.4,'stroke-linejoin':'round','stroke-linecap':'round',transform:`translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(h||z?(f.sp?f.a0+f.sp*f.t:Math.sin(f.t*4+f.r*7)*16):dt?a:a-90)}) scale(${(s*x).toFixed(3)} ${(s/Math.sqrt(x)).toFixed(3)})`})})}}
const AM=()=>calm()?0:1,DEF={}
// T(tag, defaults, options, build): options.v names the value attribute, options.box is the crop used by "bare"
const T=(id,o,x,fn)=>DEF[id]={id,o,v:'value',m:[],...x,fn}

// ---- sleepy dark mode: goes to bed when you turn off the light
T('dark',{checked:false,label:'Dark mode'},{raw:1,v:'checked',box:[92,158,296,164]},c=>{const o=c.o,TRACK=c.bare?[196,196,191]:[222,222,218];c.root.innerHTML=`<div class=sq data-i=row><button type=button class="b sw" data-i=sw role=switch aria-checked=false >
<svg width=296 height=164 viewBox="0 0 296 164" aria-hidden=true><defs><clipPath id=dark-tr><rect width=296 height=164 rx=82 /></clipPath></defs><rect data-i=bg width=296 height=164 rx=82 /><g clip-path="url(#dark-tr)">
<ellipse data-i=sd rx=68 ry=66 fill="#000" opacity=.13 /><g data-i=kn><circle data-i=kc r=70 /><path data-i=e0 fill="#17171a" stroke="#17171a" stroke-width=4 stroke-linejoin=round /><path data-i=e1 fill="#17171a" stroke="#17171a" stroke-width=4 stroke-linejoin=round /></g>
<path data-i=bs fill="#0b1f63" opacity=.2 /><path data-i=bl fill="#2f6bff"/><path data-i=fo fill="#a9c4ff"/></g></svg></button></div>`;const $=i=>c.root.querySelector(`[data-i=${i}]`);const row=$('row'),K0='x r b c n q w p'.split(' ');const st0=()=>({t:0,on:false,since:9,press:false,hover:false,hs:0,hit:false,m:0,...Object.fromEntries(K0.map(k=>[k,mk(0)])),eye:[mk(1),mk(1)],lx:mk(0),ly:mk(0),px:0,py:0})
let S=st0(),painted=-100,rest=''
c.skipFrame=n=>{
 if(S.since<1.25||S.press||S.hover||Math.abs(S.lx.d)+Math.abs(S.ly.d)>.015){painted=n;rest='';return false}
 // In daylight, redraw only around blinks. Let a sleeping face breathe at a lower rate.
 const pose=S.on?(calm()?'still':'sleep'):(S.t%3.7>3.50||S.t%3.7<.36?'blink':'awake')
 if(rest===pose&&(pose==='awake'||pose==='still'||(pose==='sleep'&&n-painted<46)))return true
 rest=pose;painted=n;return false
}
function flip(v=!S.on){S.on=v;S.since=0;S.hit=false;S.hover=false;$('sw').setAttribute('aria-checked',v);c.emit()
 if(calm()){S.m=+v;for(const k of['x','r','b','n']){S[k].v=+v;S[k].d=0}}}
function step(){S.t+=H;S.since+=H;S.hs=S.hover?S.hs+H:0;const o=S.on,s=S.since
 S.x.t=S.r.t=S.n.t=+o;S.b.t=o?(s>.07?1:0):0;S.q.t=S.press?1:0
 // the tile changes theme in .16s, once the ball is already rolling
 if(s>(o?.07:.12))S.m=cl(S.m+(o?1:-1)*H/.16)
 const ph=S.t%3.7,bl=c.off||!o&&s>1.6&&ph>3.56?0:1,peek=o&&s>.9&&S.hs>.10
 S.eye[0].t=o?(s<.20?.62:0):(s<.80?.52:bl)
 S.eye[1].t=o?(s<.32?.62:peek?.56:0):(s<.24?.56:s<1.0?.40:bl)
 const a=-S.r.v*82*Math.PI/180,lx=o&&!peek?0:S.px,ly=o&&!peek?0:S.py;S.lx.t=lx*Math.cos(a)-ly*Math.sin(a);S.ly.t=lx*Math.sin(a)+ly*Math.cos(a)
 spr(S.x,270,23);spr(S.r,210,17);spr(S.b,o?210:360,o?25:34);S.c.t=cl(S.b.d*4,-34,15);spr(S.c,240,17);spr(S.n,60,16);spr(S.q,700,38);S.eye.forEach(e=>spr(e,520,42));spr(S.lx,170,22);spr(S.ly,170,22)
 if(!S.hit&&(o?S.x.v>1:S.x.v<0)&&s<1){S.hit=true;S.w.d+=(o?1:-1)*Math.min(1,Math.abs(S.x.d)/5)*330}
 spr(S.w,420,17);S.p.t=S.press?1:0;spr(S.p,520,26)}
function draw(){const br=calm()?0:Math.sin(S.t*2.3),z=cl(S.b.v)*(S.on?1:0),v=cl(Math.abs(S.x.d)/8)
 // the ball never goes through the wall: the overshoot squashes it
 const raw=S.x.v,ov=raw>1?raw-1:raw<0?raw:0,sq=cl(Math.abs(ov)*1.5,0,.16),pr=S.q.v*.085*(1-v),sx=(1+.11*v)*(1-sq)+pr,sy=(1-.07*v)*(1+sq*.45)-pr*.35
 let x=mix(82,214,cl(raw));x=cl(x,12+70*sx,284-70*sx)
 const cy=82,g=1+.010*br*z;$('kn').setAttribute('transform',`translate(${f1(x)} ${cy}) scale(${(sx*g).toFixed(4)} ${(sy*g).toFixed(4)}) rotate(${(S.r.v*82+br*1.4*z).toFixed(2)})`)
 const m=(a,b)=>Math.round(mix(a,b,cl(S.n.v)));$('kc').setAttribute('fill',`rgb(${m(255,232)},${m(255,236)},${m(255,250)})`)
 $('sd').setAttribute('cx',f1(x));$('sd').setAttribute('cy',89)
 S.eye.forEach((e,i)=>{$('e'+i).setAttribute('d',eye((i?24:-24)+S.lx.v*10,-6-12*cl(S.r.v)+S.ly.v*8,cl(e.v,0,1.05),0,0,1,1.06,0));$('e'+i).setAttribute('stroke-width',f1(mix(4,6.8,1-sm(.02,.34,e.v))))})
 const e=mix(-84,146,S.b.v)+br*3.5*z,c=20+S.c.v+br*3*z,P=(o,k=0)=>`${f1(e+o)} -12Q${f1(e+o+c*2-k)} 82 ${f1(e+o)} 176`,fw=20
 $('bl').setAttribute('d','M'+P(0)+'H-140V-12Z');$('bs').setAttribute('d','M'+P(fw+9)+'H-140V-12Z')
 $('fo').setAttribute('d','M'+P(fw)+`L${f1(e)} 176Q${f1(e+c*2)} 82 ${f1(e)} -12Z`)
 row.style.transform=`translate3d(${f1(S.w.v)}px,0,0) rotate(${(S.w.v*.09).toFixed(3)}deg) scale(${(1-.012*S.p.v).toFixed(4)})`
 const q=sm(0,1,S.m),C=(a,b)=>`rgb(${a.map((x,i)=>Math.round(mix(x,b[i],q))).join()})`
 row.style.background=C([255,255,255],[18,18,21]);$('bg').setAttribute('fill',C(TRACK,[46,46,53]))}

const b=$('sw');b.setAttribute('aria-label',o.label);b.onclick=()=>flip();b.onpointerenter=()=>S.hover=true;b.onpointerleave=()=>S.hover=false;b.onpointerdown=()=>S.press=true;for(const k of['pointerup','pointercancel'])c.on(window,k,()=>S.press=false)
Object.assign(c,{sq:row,adv:step,draw,act:()=>flip(),val:()=>S.on,set:v=>{if(v!==S.on)flip(v)},look(x,y){const r=b.getBoundingClientRect(),u=r.width/296;S.px=cl(((x-r.x)/u-mix(82,214,cl(S.x.v)))/330,-1,1);S.py=cl(((y-r.y)/u-82)/330,-1,1)},away(){S.px=S.py=0}})})

// ---- the ball and the bouncing letters, shared by the newer pieces
const Ball=(c,g,at,o={})=>{const bg=c.g(g),sh=el(bg,'ellipse',{fill:'#000',opacity:.13}),bo=el(bg,'ellipse',{fill:'#fff'}),f=c.face(bg,{y:-5,gap:20,es:1,ax:8,ay:7,at,...o});return{g:bg,f,put(x,y,rot,rx,ry,z=1){for(const e of[bo,sh])set(e,{rx:f1(Math.max(2,rx)),ry:f1(Math.max(2,ry))});set(sh,{cx:f1(6*Math.sin(rot/57.3)),cy:f1(6*Math.cos(rot/57.3))});tr(bg,x,y,rot,z,z);f.at=[x,y]}}}
const Word=(c,g,t,fs,max,cx,cy,fill=INK)=>{const F=fit(t,fs,max),L=(/[\u0600-\u06ff]/.test(t)?[{ch:t,x:cx}]:chars(t,F,cx)).map(l=>({...l,e:c.tx(g,l.ch,0,0,F,{fill}),k:c.sp(0,520,22)}));return{L,F,show(on,s=9){L.forEach((l,i)=>{const v=on&&s>i*.04;l.k.t=v?1:0;l.k.k=v?520:1100;l.k.c=v?22:64})},draw(fx=x=>x,sx=1,dy=0){L.forEach(l=>{const k=cl(l.k.v,0,1.3);l.e.setAttribute('visibility',k<.08||sx<.05?'hidden':'visible');l.e.setAttribute('transform',`translate(${f1(fx(l.x))} ${f1(cy+dy+(1-cl(k))*18)}) scale(${(k*sx).toFixed(3)} ${k.toFixed(3)})`)})},fill(v){L.forEach(l=>l.e.setAttribute('fill',v))}}}
const pill=(c,g,id)=>{el(el(c.r,'clipPath',{id}),'rect',{x:54,y:170,width:372,height:140,rx:70});const r=el(g,'rect',{x:54,y:170,width:372,height:140,rx:70,fill:COL.gray}),i=c.g(g);i.setAttribute('clip-path',`url(#${id})`);return[r,i]}
const flip=(c,h,o={})=>{let V=false;const a=o.attr||'aria-pressed';h.el.setAttribute(a,false);const put=v=>{V=!!v;h.el.setAttribute(a,V);o.name&&h.el.setAttribute('aria-label',o.name(V))};c.val=()=>V;c.set=v=>{put(v);o.snap?.(V)};return v=>{put(v??!V);o.go(V);c.emit()}}
// focus ring that follows the silhouette instead of the hit box
const halo=(c,h,g,d,w=0)=>{const G=el(g,'g',{visibility:'hidden'}),mk=(k,s)=>el(G,'path',{d,fill:w?'none':k,stroke:k,'stroke-width':w+s,'stroke-linejoin':'round','stroke-linecap':'round'});mk('#3d7bff',28);mk('#ffffff',16);g.prepend(G);h.el.style.outline='none';const f=()=>G.setAttribute('visibility',h.el.matches(':focus-visible')?'visible':'hidden');for(const k of['focus','keydown','keyup'])c.on(h.el,k,f);c.on(h.el,'blur',f)}

// ---- real copy: a second ball comes out of the first, and it leaves Copied written between the two
T('copy',{text:'',label:'Copy link',done:'Copied'},{m:['copy'],v:'text',box:[32,166,416,148]},c=>{const o=c.o,CY=240,R=59,XR=376,XL=104,g=c.g();el(g,'rect',{x:32,y:168,width:416,height:144,rx:50,fill:COL.gray});el(el(c.r,'clipPath',{id:'cp'}),'rect',{x:32,y:168,width:416,height:144,rx:50});const gi=c.g(g);gi.setAttribute('clip-path','url(#cp)');const fl=el(gi,'circle',{cx:XR,cy:CY,fill:'#1464c8'}),A=Word(c,g,o.label,46,232,182,CY),D=Word(c,g,o.done,42,140,240,CY,'#fff'),B2=Ball(c,g,[XR,CY]),B1=Ball(c,g,[XR,CY]),x=c.sp(XR,150,19),k=c.sp(0,120,21),s=c.sp(0,420,14),s2=c.sp(0,420,14),q=c.sp(0,620,34);let t0=-9,ok=true,hit=true
 // Wait for clipboard confirmation before displaying or announcing success.
 let writing=false
 const val=()=>o.text||location.href,go=async()=>{
  if(writing||c.t-t0<.2)return
  writing=true
  const v=val()
  try{await navigator.clipboard.writeText(v);ok=true}catch{ok=false}
  writing=false
  if(c.ac.signal.aborted)return
  t0=c.t;hit=false;s.d-=4*AM()
  if(ok)c.say(o.done);else{c.say('');c.kick(-200)}
  c.emit('copy',{ok})
 },h=c.hit(o.label,240,CY,416,144,50,()=>go());c.act=c.api.copy=go;c.val=()=>o.text
 c.step=()=>{const t=c.t-t0,on=t<1.9&&ok;x.t=on&&(t>.07||calm())?XL:XR;if(calm()){x.v=x.t;x.d=0}k.t=on?1:0;s.t=s2.t=0;q.t=h.d?1:0;if(on&&!hit&&x.v<XL+5){hit=true;s2.d-=4*AM()}A.L.forEach(l=>{const v=l.x<x.v-R+4;l.k.t=v?1:0;l.k.k=v?520:1100;l.k.c=v?22:64});D.show(on&&t>.32,t-.32)
  for(const[f,d]of[[B1.f,-1],[B2.f,1]]){if(!ok&&t<1.4){f.sl.t=-.6;f.o.t=.7}else if(on){if(t<.42){f.w.t=1;f.lx.t=d}else if(t<1.7)f.happy()}else if(h.on)f.w.t=.4}}
 c.paint=()=>{const a=cl(s.v,-.25,.06),b=cl(s2.v,-.25,.06),v=cl(Math.abs(x.d)/5200,0,.15),X=cl(x.v,XL-3,XR),n=(XR-X)/(XR-XL),z=1-.03*q.v;fl.setAttribute('r',f1(Math.max(0,k.v)*380));B2.g.setAttribute('visibility',n<.01?'hidden':'visible');B2.f.g.setAttribute('display',n<.01?'none':'inline');B2.put(X,CY,-360*cl(n),R*(1-b*.45+v),R*(1+b-v*.5));B1.put(XR,CY,0,R*(1-a*.45),R*(1+a),z);A.draw();D.draw()}})

// ---- hamster wheel: it runs while you wait, and now and then it trips and goes all the way round
T('loader',{finished:false,label:'Loading',done:'Done'},{v:'finished',m:['finish','start'],box:[74,34,332,412]},c=>{const o=c.o,C=240,CY=200,Q=152,R=64,RO=Q-10-R,D=57.2958,g=c.g(),dk=el(g,'circle',{r:Q,fill:'#f5b301'}),gd=el(g,'circle',{fill:'#1fb562',r:0}),mg=c.g(g),MK=Array.from({length:14},(_,i)=>el(mg,'path',{d:'M0 -139V-121',stroke:'#fff','stroke-width':9,'stroke-linecap':'round',opacity:.42,transform:`rotate(${f1(i*360/14)})`})),B=Ball(c,g,[C,CY+RO]),f=B.f,A=Word(c,g,o.label,44,300,C,408),E=Word(c,g,o.done,44,300,C,408)
 let an=0,ph=0,st=0,t0=-9,tl=-9,nx=3.2,mode='run',a0=0;const w=c.sp(300,60,13),s=c.sp(0,420,14),z=c.sp(1,420,14),k=c.sp(0,120,21),q=c.sp(0,620,34),b=c.sp(0,120,11),y=c.sp(0,150,14),lab=F=>F?o.done:o.label,h=c.hit(o.label,C,232,310,400,120,()=>go()),go=flip(c,h,{name:lab,go:F=>{t0=tl=c.t;c.say(lab(F));c.host.setAttribute('aria-busy',!F);if(F){mode='over';a0=b.v;s.d-=3*AM()}else{mode='run';nx=c.t+2.6;s.d-=2.6*AM()}},snap:F=>{k.v=k.t=F?1:0;w.v=F?0:300;mode=F?'rest':'run';y.v=y.t=F?1:0;b.v=0}});h.el.removeAttribute('aria-pressed');c.act=go;c.api.finish=()=>{if(!c.val())go(true)};c.api.start=()=>{if(c.val())go(false)};h.el.setAttribute('aria-label',lab(false));halo(c,h,g,`M0 -${Q}A${Q} ${Q} 0 1 1 0 ${Q}A${Q} ${Q} 0 1 1 0 -${Q}Z`)
 c.step=()=>{const F=c.val(),t=c.t-t0;s.t=0;z.t=1;q.t=h.d?1:0;k.t=F?1:0;A.show(!F&&c.t-tl>.1);E.show(F&&c.t-tl>.3,c.t-tl-.3);w.t=F?0:calm()?70:h.on?420:300;w.k=F?160:60;w.c=F?26:13;an+=w.v*H;y.t=mode==='rest'?1:0
  if(mode==='run'){ph+=H*w.v/300*4.6;b.t=calm()?0:Math.sin(c.t*1.9)*13;if(Math.floor(ph)!==st){st=Math.floor(ph);s.d-=2.3*AM()}f.lx.t=1;f.ly.t=.1;f.w.t=nx-c.t<.5?1:.3;if(c.t>nx&&!calm()){mode='trip';t0=c.t;a0=b.v}}
  else if(mode==='trip'){const u=cl(t/.95),e=u*u*(3-2*u);b.v=mix(a0,360,e);b.d=0;b.t=b.v;f.dz.t=1;if(u>=1){b.v=0;b.t=0;mode='woke';t0=c.t;s.d-=4*AM()}}
  else if(mode==='woke'){ph+=H*4.6;b.t=0;if(t<.7)f.dz.t=1;else f.w.t=.6;if(t>.95){mode='run';nx=c.t+mix(3.4,5.6,rnd(++c.cnt))}}
  else if(mode==='over'){const u=calm()?1:cl(t/.62),e=1-(1-u)**2.2;b.v=mix(a0>180?a0-360:a0,-360,e);b.d=0;b.t=b.v;f.w.t=1;if(u>=1){b.v=b.t=0;mode='rest';t0=c.t-.62;s.d-=5*AM();z.d+=1.2*AM();c.burst(C,CY,9,['#1fb562','#8fe0b0'],{ra:150,bk:1,pw:.6})}}
  else if(t<3||h.on)f.happy()}
 c.paint=()=>{const v=z.v-.025*q.v,kk=cl(s.v,-.25,.06),r=b.v/D,ro=mix(RO,0,cl(y.v,0,1.05)),hop=mode==='run'||mode==='woke'?Math.abs(Math.sin(ph*Math.PI))*9*AM():0,rr=R*mix(1,1.3,cl(y.v,0,1.1)),n=rr/59;tr(g,C,CY,0,v,v);gd.setAttribute('r',f1(cl(k.v)*Q));mg.setAttribute('transform',`rotate(${f1(an%360)})`);for(const m of MK)m.setAttribute('opacity',f1(.42*(1-cl(k.v))));f.es=n;f.gap=20*n;f.y=-5*n;const X=-Math.sin(r)*(ro-hop),Y=Math.cos(r)*(ro-hop);B.put(X,Y,b.v+(mode==='run'?9:0),rr*(1-kk*.45),rr*(1+kk));f.at=[C+X,CY+Y]}
 const od=A.draw,oe=E.draw;for(const l of[...A.L,...E.L]){l.e.setAttribute('class','out');c.r.append(l.e)};const pt=c.paint;c.paint=()=>{pt();od();oe()}})

// ---- the elements: one shared clock, attributes in, events out
const LIVE=new Set,kebab=k=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),parse=(s,d)=>typeof d==='boolean'?s!==null&&s!=='false':s===null?d:typeof d==='number'?(s.trim()===''||isNaN(+s)?d:+s):Array.isArray(d)?s.split(',').map(x=>x.trim()).filter(Boolean):s
const plain=(v,d)=>Array.isArray(d)?(Array.isArray(v)?v:String(v??'').split(',').map(x=>x.trim()).filter(Boolean)):typeof d==='boolean'?!!v&&v!=='false':typeof d==='number'?(isNaN(+v)?d:+v):String(v??'')
let mouse=null,fine=false,acc=0,last=0,raf=0
const away=()=>{mouse=null;for(const h of LIVE)h.c.away()}
addEventListener('pointermove',e=>{mouse=[e.clientX,e.clientY];fine=e.pointerType==='mouse'},{passive:true});document.documentElement.addEventListener('pointerleave',away);addEventListener('pointerup',e=>{if(e.pointerType==='touch')away()})
const tick=n=>{raf=LIVE.size?requestAnimationFrame(tick):0;
 if(document.hidden||n-last<15)return;
 acc+=Math.min(.05,Math.max(0,n-last)/1000);last=n;const k=Math.floor(acc/H);acc-=k*H;const A=[...LIVE].filter(h=>h.seen||h.c.busy);if(mouse)for(const h of A)if(h.seen){h.c.fine=fine;if(!h.c.off&&h.clientWidth)h.c.look(...mouse)}if(G.still)return;for(const h of A){for(let i=0;i<k;i++)h.c.adv();if(h.seen&&(!h.c.skipFrame||!h.c.skipFrame(n)))h.c.draw()}}
const IO=new IntersectionObserver(E=>E.forEach(e=>e.target.seen=e.isIntersecting),{rootMargin:'60px'}),RO=new ResizeObserver(E=>E.forEach(e=>e.target._fit()))
const make=d=>{const V=d.v,KEYS=Object.fromEntries(Object.keys(d.o).map(k=>[kebab(k),k]))
 class Moody extends HTMLElement{
  static formAssociated=true
  static observedAttributes=[...Object.keys(KEYS),'tile','disabled']
  constructor(){super();this.attachShadow({mode:'open',delegatesFocus:true}).innerHTML=`<style>${CSS_TEXT}:host(:not([tile])){width:${Math.round((typeof d.box==='function'?d.box(d.o):d.box)[2]*.7)}px}</style><div id=fit></div>`;this._in=this.attachInternals?.();this.seen=true}
  connectedCallback(){for(const k of new Set(['value',V,'disabled','tile']))if(Object.hasOwn(this,k)){const v=this[k];delete this[k];this[k]=v}this._build();LIVE.add(this);IO.observe(this);RO.observe(this);if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  disconnectedCallback(){this._keep=this.c.val?.();this.c.ac.abort();LIVE.delete(this);IO.unobserve(this);RO.unobserve(this)}
  attributeChangedCallback(k,a,b){if(!this.c||a===b||!this.isConnected)return;if(k==='disabled')return this._off();if(KEYS[k]===V&&this.c.set)return void(this.value=parse(b,d.o[V]));this._keep=this.c.val?.();if(!this._q){this._q=true;queueMicrotask(()=>{this._q=false;if(this.isConnected){this.c.ac.abort();this._build()}})}}
  _build(){const o={};for(const k in KEYS)o[KEYS[k]]=parse(this.getAttribute(k),d.o[KEYS[k]]);const box=this.shadowRoot.getElementById('fit'),D=d.o[V];if(this._first===undefined)this._first=o[V];if(this._keep!==undefined&&d.set!==0)o[V]=this._keep
   const c=this.c=new(d.raw?Base:Tile)(this,box,o,d.id);c.mute=true;c.bare=!this.hasAttribute('tile');box.className=(this._bare=c.bare)?'bare':'';d.fn(c)
   if(c.set&&o[V]!==undefined&&JSON.stringify(c.val())!==JSON.stringify(plain(o[V],D))){c.set(plain(o[V],D));for(let i=0;i<900;i++)c.adv();if(c.fx)c.fx=[]}
   c.mute=false;this._off();this._fit();c.draw();this._sync()}
  _off(){const c=this.c,v=this.hasAttribute('disabled');c.off=v;c.sq.inert=v;if(v)c.away()}
  _fit(){const b=this._bare?(typeof d.box==="function"?d.box(this.c.o):d.box):[0,0,480,480],w=this.clientWidth;if(this._bare){this.style.aspectRatio=b[2]+'/'+b[3]}else if(this.style.aspectRatio)this.style.aspectRatio='';if(!w)return;const s=this.c.sq.style;s.zoom=w/b[2];s.left=-b[0]+'px';s.top=-b[1]+'px'}
  _sync(){const v=this.value;this._in?.setFormValue?.(v===undefined||v===null||v===false?null:v===true?'on':String(v))}
  formResetCallback(){if(this._first!==undefined)this.value=this._first}
  get value(){return this.c?.val?.()}
  set value(v){const c=this.c;if(!c){this._keep=plain(v,d.o[V]);return}if(!c.set)return;c.mute=true;try{c.set(plain(v,d.o[V]))}finally{c.mute=false}this._sync()}
  get form(){return this._in?.form??null}get name(){return this.getAttribute('name')||''}set name(v){this.setAttribute('name',v)}
 }
 if(V!=='value'&&V)Object.defineProperty(Moody.prototype,V,{get(){return this.value},set(v){this.value=v},configurable:true})
 for(const k of['disabled','tile'])Object.defineProperty(Moody.prototype,k,{get(){return this.hasAttribute(k)},set(v){this.toggleAttribute(k,!!v)},configurable:true})
 for(const m of d.m)Moody.prototype[m]=function(...a){return this.c?.api[m]?.(...a)}
 return Moody}
for(const k in DEF)if(!customElements.get('moody-'+k))customElements.define('moody-'+k,make(DEF[k]))
G.components={...G.components,...Object.fromEntries(Object.values(DEF).map(d=>[d.id,{defaults:d.o,value:d.v,methods:d.m}]))}

})()