(()=>{
'use strict';
const $=s=>document.querySelector(s),root=document.documentElement;
const container=$('#story'),stage=$('#cinema'),rail=$('.timeline i'),photo=$('.realplace'),canvas=$('#flight');
const ctx=canvas.getContext('2d',{alpha:false}),next=$('#descend'),captions=[...document.querySelectorAll('.inscription')],steps=[...document.querySelectorAll('.transport nav button')];
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),portrait=matchMedia('(max-aspect-ratio:4/5)');
const clamp=x=>Math.max(0,Math.min(1,x));
function blend(a,b,p){const x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
let progress=-1,target=0,raf=0,prevTime=0,section=-1,goal=0,lastGoal=-1,displayed=-1,direction=1;
let still=reduce.matches,bank=null;
const economy=navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
const images=new Map(),pending=new Set();
function clearCache(){
 for(const [i,img] of images)if(Math.abs(i-goal)>(portrait.matches?3:6)&&i!==displayed){img.close?.();images.delete(i)}
}
function unpack(buffer,record){
 const data=new DataView(buffer);
 let pos=0;
 while(pos+13<buffer.byteLength){
   const i=data.getUint8(pos++);
   const size=data.getUint32(pos+4,true)+8;
   if(size<14||pos+size>data.byteLength)throw new Error('Invalid frame');
   record.source[i]=new Blob([buffer.slice(pos,pos+size)],{type:'image/webp'});
   pos+=size
 }
}
async function decode(blob){
 if(window.createImageBitmap){try{return await createImageBitmap(blob)}catch{}}
 const url=URL.createObjectURL(blob),img=new Image();
 try{img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
}
function scheduleDecode(i){
 if(!bank?.source[i]||images.has(i)||pending.has(i)||pending.size>=4)return;
 const rec=bank;pending.add(i);
 decode(rec.source[i]).then(bitmap=>{
   if(rec!==bank){bitmap.close?.();return}
   pending.delete(i);images.set(i,bitmap);paint()
 }).catch(()=>{if(rec===bank){pending.delete(i);rec.source[i]=null}})
}
let painting=0;function paint(){if(!painting)painting=requestAnimationFrame(()=>{painting=0;renderFrame()})}
function renderFrame(){
 if(!bank||still)return;
 let n=goal;
 for(let d=0;d<=168;d++){
   if(bank.source[goal-d]){n=goal-d;break}
   if(bank.source[goal+d]){n=goal+d;break}
 }
 let candidate=displayed<0?Infinity:Math.abs(displayed-goal),show=-1;
 for(const id of images.keys()){
   if(Math.abs(id-goal)<candidate){candidate=Math.abs(id-goal);show=id}
 }
 if(show!==-1){
   const frame=images.get(show);
   if(canvas.width!==frame.width)canvas.width=frame.width;
   ctx.drawImage(frame,0,0,canvas.width,canvas.height);canvas.style.opacity='1';displayed=show;photo.style.opacity=1-blend(.075,.185,progress)
 }
 scheduleDecode(n);
 for(let j=1;j<=3;j++)scheduleDecode(goal+direction*j);clearCache();
}
async function fetchStrip(rec,name){
 for(let attempt=0;attempt<2;attempt++){
  try{
    const res=await fetch('./'+rec.prefix+'-'+name+'.pack',{signal:rec.controller.signal});
    if(!res.ok)throw Error('Frame strip unavailable');
    unpack(await res.arrayBuffer(),rec);
    if(rec===bank)paint();
    return
  }catch(e){if(e.name==='AbortError'||rec!==bank)return}
 }
}
function startLoading(){
 bank?.controller.abort();bank=null;
 for(const bitmap of images.values())bitmap.close?.();
 images.clear();pending.clear();
 canvas.style.opacity='0';displayed=-1;
 if(still||!ctx||!activated)return;
 const rec={source:[],prefix:portrait.matches?'tall':'wide',controller:new AbortController()};
 bank=rec;
 const order=Array.from({length:14},(_,i)=>i);
 let workers=0;
 async function worker(){
   workers++;
   while(rec===bank&&order.length){
    if(target>=.98||target<=0)break;
    order.sort((a,b)=>Math.abs(a*12+6-goal)-Math.abs(b*12+6-goal));
    await fetchStrip(rec,order.shift())
   }
   workers--
 }
 fetchStrip(rec,'map').then(()=>{if(rec!==bank||economy)return;const populate=rec.resume=()=>{if(rec!==bank||target>=.98||target<=0||workers||!order.length)return; worker();worker();if(!portrait.matches)worker()};if(photo.complete||target>0)populate();else photo.addEventListener('load',populate,{once:true})})
}
// Each visit uses one orientation. Play continuous, individually rendered steps;
// use the original frame strips only for browsers without a usable video decoder.
const movie=$('#walkthrough'),landing=139/24;
let fallback=false,ready=false,activeSource='',wantedTime=null,playAttempt=null;
let skipping=false,skipReset=0,inView=true,chapter=0,manual=false,seekClock=0,lastTick=0;
function useFrames(){
 if(fallback||still)return;
 fallback=true;ready=false;
 movie.pause();stopClock();
 stage.removeAttribute('data-playing');
 stage.removeAttribute('data-level');
 startLoading();draw(progress);
}
function position(t){
 wantedTime=t;
 if(movie.readyState>=1&&activeSource&&!fallback){
  movie.currentTime=Math.min(t,Math.max(0,movie.duration-.04));
  wantedTime=null
 }
}
function refreshDepth(){
 stage.toggleAttribute('data-level',movie.currentTime>=4.4);
}
function stopClock(){
 if(seekClock)cancelAnimationFrame(seekClock);
 seekClock=lastTick=0
}
function canRun(){
 return !skipping&&!still&&!fallback&&!document.hidden&&inView&&progress>=.14&&target>.08&&!!activeSource
}
// When a phone disallows muted autoplay, advance decoded video frames on the same timeline.
function advance(t){
 seekClock=0;
 if(!canRun()||movie.ended||movie.currentTime>=movie.duration-.05){lastTick=0;return}
 if(!lastTick)lastTick=t;
 if(!movie.seeking&&movie.readyState>=2&&t-lastTick>=40){
  position(movie.currentTime+Math.min(.095,(t-lastTick)/1000));lastTick=t
 }
 seekClock=requestAnimationFrame(advance)
}
function playIfVisible(){
 if(!canRun()){
  if(!movie.paused||playAttempt)movie.pause();
  stopClock();return
 }
 if(movie.ended||playAttempt||!movie.paused)return;
 if(manual){if(!seekClock)seekClock=requestAnimationFrame(advance);return}
 const attempt=movie.play();
 playAttempt=attempt;
 attempt?.catch(err=>{
  if(playAttempt!==attempt||!canRun()||err.name==='AbortError')return;
  if(err.name==='NotAllowedError'){
   manual=true;seekClock=requestAnimationFrame(advance)
  }else useFrames()
 }).finally(()=>{if(playAttempt===attempt)playAttempt=null});
}
function openMovie(resume=0){
 if(still||fallback)return;
 const source=portrait.matches?'walkthrough-tall.mp4':'walkthrough-wide.mp4';
 if(source===activeSource)return;
 if(!movie.canPlayType('video/mp4')){useFrames();return}
 ready=false;stage.removeAttribute('data-playing');activeSource=source;
 playAttempt=null;manual=false;stopClock();movie.pause();
 movie.muted=true;movie.defaultMuted=true;movie.playsInline=true;
 movie.preload='auto';movie.src='./'+source;
 wantedTime=resume>0?resume:null;
 movie.load()
}
movie.addEventListener('loadedmetadata',()=>{if(wantedTime!==null)position(wantedTime)});
function firstFrame(){
 if(still||fallback||ready||movie.readyState<2||movie.seeking||!activeSource)return;
 ready=true;refreshDepth();draw(progress)
}
movie.addEventListener('loadeddata',firstFrame);
movie.addEventListener('canplay',()=>{firstFrame();playIfVisible()});
movie.addEventListener('seeked',()=>{firstFrame();refreshDepth()});
movie.addEventListener('timeupdate',refreshDepth);
movie.addEventListener('error',()=>{if(activeSource&&movie.error)useFrames()});
document.addEventListener('visibilitychange',playIfVisible);
window.addEventListener('pagehide',()=>{inView=false;playIfVisible()});
// Following a direct link past the tour should not start a movie download.
function bypass(){
 skipping=true;playIfVisible();
 clearTimeout(skipReset);
 skipReset=setTimeout(()=>{skipping=false;measure()},1600)
}
document.addEventListener('click',ev=>{
 const link=ev.target.closest?.('a[href^="#"]');
 if(link&&link.hash&&link.hash!=='#top'&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&
   !ev.defaultPrevented&&inView&&document.getElementById(link.hash.slice(1)))bypass()
});
function syncMovie(p){
 if(p<.075){
  if(chapter){chapter=0;movie.pause();position(0)}
 }else if(p>=.14){
  if(!chapter&&target>=.69&&wantedTime===null&&movie.currentTime<.1)position(landing);
  if(chapter===2&&p<.56&&movie.currentTime>=landing)position(0);
  chapter=p>=.685?2:p<.56?1:chapter||1
 }
 const showing=ready&&p>=.14;
 if(stage.hasAttribute('data-playing')!==showing)stage.toggleAttribute('data-playing',showing);
 playIfVisible();
 return showing?1:0
}
function textAt(node,visible,dy){
 const key=visible?'on':String(dy);
 if(node.dataset.phase===key)return;
 node.dataset.phase=key;
 node.inert=!visible;
 node.style.translate='0 '+(visible?0:dy)+'px';
 node.style.opacity=visible?1:0;
 node.style.visibility=visible?'visible':'hidden'
}
function draw(p){
 if(p<0)return;
 if(fallback&&!still){
  const rescue=displayed<0&&p>=.77;
  stage.toggleAttribute('data-rescue',rescue);
  photo.style.opacity=displayed<0&&!rescue?1:1-blend(.075,.185,p);
  goal=Math.round(clamp((p-.105)/.81)*168);
  if(goal!==lastGoal){direction=goal>=lastGoal?1:-1;lastGoal=goal;paint();clearCache()}
 }else photo.style.opacity=1-syncMovie(p);
 stage.toggleAttribute('data-unobstructed',p>=.59&&p<.77);
 textAt(captions[0],p<.155,-26);
 textAt(captions[1],p>=.205&&p<.59,p<.205?24:-24);
 textAt(captions[2],p>=.77,24);
 rail.style.transform='scaleX('+(0.025+clamp(p/.94)*.975)+')';
 const which=p<.20?0:p<.69?1:2;
 if(section!==which){
  section=which;
  steps.forEach((s,i)=>{if(i===which)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current')});
 }
 next.children[0].hidden=p>=.79||still;next.children[1].hidden=p<.79&&!still;
}
function tick(t){
 raf=0;
 const elapsed=Math.min(57,Math.max(8,t-prevTime||16));prevTime=t;
 progress=progress<0||still?target:progress+(target-progress)*(1-Math.exp(-elapsed/67));
 if(Math.abs(progress-target)<.00038)progress=target;
 draw(progress);
 if(progress!==target)raf=requestAnimationFrame(tick)
}
let activated=false;
function measure(){
 const rect=container.getBoundingClientRect();
 root.classList.toggle('past',rect.bottom<235);
 target=still?0:clamp(-rect.top/Math.max(1,rect.height-stage.offsetHeight));
 inView=rect.bottom>stage.offsetHeight*.42&&rect.top<innerHeight;
 if(skipping&&target>=1){clearTimeout(skipReset);skipping=false}
 if(!skipping&&!activated&&target>(economy ? .12 : .018)&&target<1){activated=true;openMovie(target>=.69?landing:0)}
 if(!inView||progress===target)playIfVisible();
 bank?.resume?.();
 if(!raf&&progress!==target)raf=requestAnimationFrame(tick)
}
function jump(i){
 if(i>2||still){$('#services').scrollIntoView({behavior:still?'instant':'smooth'});return}
 skipping=false;clearTimeout(skipReset);
 if(i&&!fallback){
  activated=true;openMovie(i===2?landing:0);
  position(i===2?landing:0);
  if(progress>=.14)playIfVisible()
 }
 const y=container.getBoundingClientRect().top+scrollY;
 scrollTo({top:y+[0,.409,.94][i]*(container.offsetHeight-stage.offsetHeight),behavior:'smooth'})
}
steps.forEach((s,i)=>s.addEventListener('click',()=>jump(i)));
next.onclick=()=>jump(progress<.30?1:progress<.79?2:3);
window.addEventListener('scroll',measure,{passive:true});
window.addEventListener('resize',measure);
window.addEventListener('pageshow',measure);
reduce.addEventListener('change',()=>{
 still=reduce.matches;progress=-1;chapter=0;
 if(still){
  activeSource='';movie.pause();stopClock();movie.removeAttribute('src');movie.load();
  ready=activated=fallback=false;wantedTime=null;
  stage.removeAttribute('data-rescue');stage.removeAttribute('data-playing');startLoading()
 }
 measure()
});
portrait.addEventListener('change',()=>{
 if(still||!activated)return;
 if(fallback)startLoading();
 else openMovie(movie.currentTime);
 measure()
});
measure();
})();
