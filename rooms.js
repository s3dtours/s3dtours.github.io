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
const dim=o=>{
 if(!o.photo)return o.a%2?pieces[o.k].slice(2).reverse():pieces[o.k].slice(2)
 const a=o.a*Math.PI/2,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a))
 return [c*o.pw+s*o.pd,s*o.pw+c*o.pd]
}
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
function add(k,details={}){
 for(let a=0;a<2;a++){
  const o={k,x:0,y:0,a,...details},[w,h]=dim(o)
  const xs=o.photo?[(r.w-w)/2,.18,r.w-w-.18,0,r.w-w]:[0,r.w-w],ys=o.photo?[r.h-h-.18,(r.h-h)/2,r.h-h,0]:[0,r.h-h]
  for(const b of r.items){const [u,v]=dim(b);xs.push(b.x+u+.04,b.x-w-.04,b.x+u,b.x-w);ys.push(b.y+v+.04,b.y-h-.04,b.y+v,b.y-h)}
  for(const y of ys)for(const x of xs)if(move(o,x,y)){
   r.items.push(o);sel=o;update();return true
  }
 }
 msg(t('ما فيه مساحة كافية. حرّك قطعة أو احذفها.','No space. Move or remove an item.'))
}
let stream=null,draft=null,captureSeq=0
function stopCamera(){
 if(stream)for(const track of stream.getTracks())track.stop()
 stream=null
 const v=$('.photoBox video')
 if(v)v.srcObject=null
}
function surface(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c
}
function scalePhoto(src,w,h){
 const z=Math.min(1,1024/Math.max(w,h))
 const c=surface(Math.max(1,Math.round(w*z)),Math.max(1,Math.round(h*z)))
 c.getContext('2d').drawImage(src,0,0,c.width,c.height)
 return c
}
// Remove only border-connected background. The unmodified image stays available.
function isolate(c,outline){
 const w=c.width,h=c.height,tmp=surface(w,h),ctx=tmp.getContext('2d')
 if(outline){
  ctx.beginPath();for(const [x,y] of outline)ctx.lineTo(x,y)
  ctx.closePath();ctx.clip()
 }
 ctx.drawImage(c,0,0)
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data
 if(!outline){
  const q=new Int32Array(w*h)
  for(const seed of [0,w-1,(h-1)*w,w*h-1]){
   const base=seed*4
   if(!d[base+3])continue
   let tail=0
   const visit=p=>{
    const i=p*4
    if(!d[i+3])return
    if((d[i]-d[base])**2+(d[i+1]-d[base+1])**2+(d[i+2]-d[base+2])**2>54*54)return
    d[i+3]=0;q[tail++]=p
   }
   visit(seed)
   for(let j=0;j<tail;j++){
    const p=q[j]
    if(p%w)visit(p-1)
    if(p%w<w-1)visit(p+1)
    if(p>=w)visit(p-w)
    if(p<w*(h-1))visit(p+w)
   }
  }
  ctx.putImageData(pixels,0,0)
 }
 let x0=w,y0=h,x1=0,y1=0,count=0
 for(let i=0;i<w*h;i++)if(d[i*4+3]>40){
  const x=i%w,y=Math.floor(i/w)
  count++;x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)
 }
 if(count<w*h*.008||(!outline&&count>w*h*.97))return null
 const out=surface(x1-x0+1,y1-y0+1)
 out.getContext('2d').drawImage(tmp,-x0,-y0)
 return out
}
// Visual hull in local coordinates. X = width, Y = up, Z = toward the front.
function reconstruct(front,views,kind){
 const N=64,L=N+2,D=L*L
 function mask(src){
  if(!src)return null
  const b=surface(N,N),ctx=b.getContext('2d')
  ctx.drawImage(src,0,0,N,N)
  const data=ctx.getImageData(0,0,N,N).data
  const m=new Uint8Array(N*N)
  for(let i=0;i<m.length;i++)m[i]=data[i*4+3]>104?1:0
  return m
 }
 const f=mask(front),right=mask(views.right),left=mask(views.left),back=mask(views.back)
 const cells=new Uint8Array(D*L)
 const row=y=>f.subarray(y*N,(y+1)*N).reduce((a,b)=>a+b,0)/N
 const feet=row(60)<.65&&row(57)<.66
 if(kind==='auto')kind=feet?(row(36)<.55?'table':'seat'):'box'
 const flank=right||left
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const i=(N-y-1)*N
  if(!f[i+x]||back&&!back[i+N-1-x])continue
  const h=(y+.5)/N,edge=Math.abs((x+.5)/N-.5)
  for(let z=0;z<N;z++){
   const depth=(z+.5)/N
   if(right&&!right[i+N-1-z]||left&&!left[i+z])continue
   if(!flank){
    if(kind==='seat'&&h>.47&&depth>.24-.13*h&&(edge<.375||h>.68))continue
    if(kind==='bed'&&h>.5&&depth>.14)continue
    if((kind==='seat'||kind==='table')&&feet&&h<(kind==='seat'?.19:.78)&&depth>.14&&depth<.86)continue
    if(kind==='round'&&edge*edge+(depth-.5)**2>.25)continue
   }
   cells[(z+1)*D+(y+1)*L+x+1]=1
  }
 }
 // Shared vertices make all sides continuous. Smooth only the boundary.
 const ids=new Int32Array(D*L),xyz=[],tri=[]
 function vertex(v){
  if(ids[v])return ids[v]-1
  const id=xyz.length/3;ids[v]=id+1
  xyz.push((v%L-1)/N-.5,(Math.floor(v/L)%L-1)/N-.5,(Math.floor(v/D)-1)/N-.5)
  return id
 }
 function face(q,a,b){
  const i=vertex(q),j=vertex(q+a),k=vertex(q+a+b),l=vertex(q+b)
  tri.push(i,j,k,i,k,l)
 }
 for(let q=D;q<cells.length-D;q++)if(cells[q]){
  if(!cells[q-1])face(q,D,L)
  if(!cells[q+1])face(q+1,L,D)
  if(!cells[q-L])face(q,1,D)
  if(!cells[q+L])face(q+L,D,1)
  if(!cells[q-D])face(q,L,1)
  if(!cells[q+D])face(q+D,1,L)
  if(xyz.length>192000)return null
 }
 if(tri.length<72)return null
 const pos=new Float32Array(xyz),idx=new Uint16Array(tri),sum=new Float32Array(pos.length),counts=new Uint16Array(pos.length/3)
 function edge(a,b){
  counts[a]++;a*=3;b*=3
  sum[a]+=pos[b];sum[a+1]+=pos[b+1];sum[a+2]+=pos[b+2]
 }
 for(let k=0;k<4;k++){
  sum.fill(0);counts.fill(0)
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i],b=idx[i+1],c=idx[i+2]
   edge(a,b);edge(b,c);edge(c,a)
  }
  for(let i=0;i<pos.length;i++)pos[i]+=.58*(sum[i]/counts[Math.floor(i/3)]-pos[i])
 }
 const normals=new Float32Array(pos.length)
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
  const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2],u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
  for(let j=i;j<i+3;j++){
   const p=idx[j]*3
   normals[p]+=y*w-z*v;normals[p+1]+=z*u-x*w;normals[p+2]+=x*v-y*u
  }
 }
 for(let i=0;i<normals.length;i+=3){
  const l=Math.hypot(normals[i],normals[i+1],normals[i+2])||1
  normals[i]/=l;normals[i+1]/=l;normals[i+2]/=l
 }
 const atlas=surface(1024,1024),ctx=atlas.getContext('2d')
 const tex=surface(48,48),m=tex.getContext('2d')
 m.drawImage(front,0,0,48,48)
 const a=m.getImageData(0,0,48,48).data
 let R=0,G=0,B=0,T=0
 for(let i=0;i<a.length;i+=4)if(a[i+3]>180){R+=a[i];G+=a[i+1];B+=a[i+2];T++}
 if(!T)return null
 const base=[R/T,G/T,B/T].map(Math.round)
 ctx.fillStyle='rgb('+base.join(',')+')';ctx.fillRect(0,0,1024,1024)
 ctx.drawImage(front,0,0,512,512)
 if(views.back)ctx.drawImage(views.back,512,0,512,512)
 if(flank){
  for(let j=0;j<2;j++){
   const source=j?views.left:views.right
   ctx.save();ctx.translate(512*j+(source?0:512),512);ctx.scale(source?1:-1,1)
   ctx.drawImage(source||views.left||views.right,0,0,512,512);ctx.restore()
  }
 }
 return {pos,normals,idx,atlas,base}
}
let gpu=null,unavailable=false
function renderer(){
 if(gpu||unavailable)return gpu
 const output=surface(640,640)
 const gl=output.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'})
 if(!gl){unavailable=true;return}
 output.addEventListener('webglcontextlost',()=>{gpu=null;unavailable=true})
 const program=gl.createProgram()
 function shader(type,src){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 p,n;
 uniform vec3 dims,ex,ey,ez;
 varying vec3 point,normal,lightN;
 void main(){
   vec3 world=p*dims;
   gl_Position=vec4(dot(world,ex),dot(world,ey),-dot(world,ez),1.);
   point=p+0.5;normal=n;
   vec3 nn=normalize(n/dims);
   lightN=vec3(dot(nn,normalize(ex)),dot(nn,normalize(ey)),dot(nn,normalize(ez)));
 }`)
 shader(gl.FRAGMENT_SHADER,`
 precision mediump float;
 varying vec3 point,normal,lightN;
 uniform sampler2D atlas;
 uniform vec3 base;
 void main(){
   vec3 N=normalize(normal);
   float y=1.-point.y;
   vec2 uv=N.z>0.?vec2(point.x,y)*.5:vec2(1.-point.x*.5,y*.5);
   vec2 side=N.x>0.?vec2(1.-point.z,y)*.5+vec2(0.,.5):vec2(point.z,y)*.5+.5;
   vec3 weights=pow(abs(N),vec3(4.));
   weights/=max(.001,weights.x+weights.y+weights.z);
   vec3 col=texture2D(atlas,uv).rgb*weights.z+texture2D(atlas,side).rgb*weights.x+base*weights.y;
   float shade=.73+.45*max(0.,dot(normalize(lightN),normalize(vec3(-.45,.8,.65))));
   gl_FragColor=vec4(col*shade*(.86+.14*point.y),1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link')
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)
 const bufs=['p','n'].map(name=>{
  const b=gl.createBuffer(),i=gl.getAttribLocation(program,name)
  gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(i);return b
 })
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 const uniforms={}
 for(const name of ['dims','ex','ey','ez','base'])uniforms[name]=gl.getUniformLocation(program,name)
 let active=null
 gpu=(mesh,dims,axes)=>{
  if(active!==mesh){
   active=mesh
   for(let i=0;i<2;i++){
    gl.bindBuffer(gl.ARRAY_BUFFER,bufs[i]);gl.bufferData(gl.ARRAY_BUFFER,i?mesh.normals:mesh.pos,gl.STATIC_DRAW)
   }
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.idx,gl.STATIC_DRAW)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mesh.atlas)
   gl.generateMipmap(gl.TEXTURE_2D)
   gl.uniform3fv(uniforms.base,mesh.base.map(x=>x/255))
  }
  gl.uniform3fv(uniforms.dims,dims)
  ;['ex','ey','ez'].forEach((name,i)=>gl.uniform3fv(uniforms[name],axes[i]))
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,mesh.idx.length,gl.UNSIGNED_SHORT,0)
  return output
 }
 return gpu
}
// Software z-buffer for devices where WebGL is disabled.
function software(mesh,dims,axes,size){
 const c=surface(size,size),ctx=c.getContext('2d'),img=ctx.createImageData(size,size)
 const zbuf=new Float32Array(size*size).fill(-2),{pos,idx,normals:n,atlas}=mesh
 const tex=mesh.tex??=atlas.getContext('2d').getImageData(0,0,1024,1024).data
 const coord=mesh.coord??=new Float32Array(pos.length),rgb=mesh.rgb??=new Float32Array(pos.length)
 for(let i=0;i<pos.length;i+=3){
  const x=pos[i]*dims[0],y=pos[i+1]*dims[1],z=pos[i+2]*dims[2]
  for(let j=0;j<3;j++){
   const a=axes[j],d=x*a[0]+y*a[1]+z*a[2]
   coord[i+j]=j===2?d:(1+(j?-d:d))*size*.5
  }
  const nx=n[i],ny=n[i+1],nz=n[i+2],s=Math.abs(nx)>Math.abs(nz)
  const u=s?(nx>0?.5-pos[i+2]:1.5+pos[i+2]):(nz>0?.5+pos[i]:1.5-pos[i]),v=(s?1.5:.5)-pos[i+1]
  const k=(Math.min(1023,v*512|0)*1024+Math.min(1023,u*512|0))*4
  const shade=.85+.22*ny-.11*nx
  for(let j=0;j<3;j++)rgb[i+j]=shade*(Math.abs(ny)>.73?mesh.base[j]:tex[k+j])
 }
 const p=coord
 for(let t=0;t<idx.length;t+=3){
  const a=idx[t]*3,b=idx[t+1]*3,d=idx[t+2]*3
  const x=p[a],y=p[a+1],dx=p[b]-x,dy=p[b+1]-y,ex=p[d]-x,ey=p[d+1]-y,det=dx*ey-ex*dy
  if(det>=-.000001)continue
  const x0=Math.max(0,Math.ceil(Math.min(x,p[b],p[d]))),x1=Math.min(size-1,Math.max(x,p[b],p[d]))
  const y0=Math.max(0,Math.ceil(Math.min(y,p[b+1],p[d+1]))),y1=Math.min(size-1,Math.max(y,p[b+1],p[d+1]))
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
   const u=((i-x)*ey-(j-y)*ex)/det,v=((j-y)*dx-(i-x)*dy)/det,w=1-u-v
   if(Math.min(w,u,v)<-.0001)continue
   const k=j*size+i,z=p[a+2]*w+p[b+2]*u+p[d+2]*v
   if(z<zbuf[k])continue
   zbuf[k]=z
   for(let l=0;l<3;l++)img.data[k*4+l]=rgb[a+l]*w+rgb[b+l]*u+rgb[d+l]*v
   img.data[k*4+3]=255
  }
 }
 ctx.putImageData(img,0,0);return c
}
function modelFrame(o,angle,elevation,room=false,moving=false){
 const dims=[o.pw,o.ph,o.pd],span=Math.hypot(...dims)*1.045
 const k=2/span,cs=Math.cos(angle),sn=Math.sin(angle),up=Math.sin(elevation),co=Math.cos(elevation)
 const axes=[[cs*k,0,-sn*k],[-sn*up*k,co*k,-cs*up*k],[sn*co*k,up*k,cs*co*k]]
 let out
 try{out=renderer()?.(o.mesh,dims,axes)}catch{unavailable=true}
 if(!out)out=software(o.mesh,dims,axes,moving?230:400)
 return {out,span}
}
function inRoom(o,u,v){
 const tilt=top?Math.PI/2:Math.atan(Math.SQRT1_2)
 const angle=(top?0:Math.PI/4)+o.a*Math.PI/2
 const [x,y]=proj(o.x+u/2,o.y+v/2,top?0:o.ph/2)
 const tag=[o.a,top,o.pw,o.ph,o.pd].join('/')
 if(o.cache?.tag!==tag){
  const {out,span}=modelFrame(o,angle,tilt,true)
  const c=o.cache?.c||surface(400,400),ctx=c.getContext('2d');ctx.clearRect(0,0,400,400);ctx.drawImage(out,0,0,400,400)
  o.cache={c,span,tag}
 }
 const width=o.cache.span*sc*(top?1:Math.sqrt(1.5)),left=x-width/2,upper=y-width/2
 g.drawImage(o.cache.c,left,upper,width,width)
 o.hit=[left,upper,width]
}
function orbit(o){
 const box=$('dialog'),body=$('#photoBody')
 box.showModal();box.scrollTop=0
 body.innerHTML='<p>'+t('اسحب يمين ويسار للدوران، وفوق وتحت لتغيير زاوية النظر.','Drag sideways to rotate and vertically to tilt.')+'</p><div class="orbit"></div><div class="row tools">'+[t('أمام','Front'),t('يمين','Right'),t('خلف','Back'),t('يسار','Left'),t('أعلى','Top')].map(l=>'<button>'+l+'</button>').join('')+'</div><p dir="ltr">'+[o.pw,o.pd,o.ph].map(x=>Math.round(x*100)).join(' × ')+' cm</p><p>'+t('مجسّم تقريبي. الأجزاء غير المصوّرة تقديرية.','Approximate model. Unseen surfaces are estimated.')+'</p><button type="button" class="gold">'+t('رجوع للغرفة','Back to room')+'</button>'
 let yaw=Math.PI/4+o.a*Math.PI/2,pitch=.33,frame=0,move=null
 const frameBox=body.querySelector('.orbit')
 function draw(){
  frame=0
  if(!box.open||!frameBox.isConnected)return
  const {out}=modelFrame(o,yaw,pitch,false,!!move)
  if(frameBox.firstChild!==out)frameBox.replaceChildren(out)
 }
 function refresh(){if(!frame)frame=requestAnimationFrame(draw)}
 frameBox.onpointerdown=e=>{if(move)return;move=[e.clientX,e.clientY,yaw,pitch,e.pointerId];frameBox.setPointerCapture(e.pointerId)}
 frameBox.onpointermove=e=>{
  if(!move||move[4]!==e.pointerId)return
  yaw=move[2]-(e.clientX-move[0])*.014
  pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,move[3]+(e.clientY-move[1])*.011))
  refresh()
 }
 frameBox.onlostpointercapture=()=>{move=null;refresh()}
 body.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>{yaw=i*Math.PI/2;pitch=i===4?Math.PI/2:0;refresh()})
 body.querySelector('.gold').onclick=()=>box.close()
 draw()
}

let sendVenue=null,releaseClip=null
function movie(){
 const box=$('dialog'),body=$('#photoBody')
 if(!box.open)box.showModal()
 box.scrollTop=0
 body.innerHTML='<p>'+t('ابدأ من الأمام ولفّ دورة كاملة بسرعة ثابتة خلال ١٥–٣٠ ثانية. خلّ القطعة كاملة في وسط الكادر وعلى خلفية بسيطة.','Start at the front and circle once at a steady pace in 15–30 seconds. Keep the whole item centered against a simple background.')+'</p><div class="row"><button class="gold">'+t('صوّر فيديو','Record video')+'</button><button>'+t('اختر فيديو','Choose video')+'</button></div><input type="file" accept="video/*" capture="environment" hidden><input type="file" accept="video/*" hidden><p role="status"></p><div class="frames"></div>'
 const status=body.querySelector('[role=status]'),grid=body.querySelector('.frames')
 body.querySelectorAll('input').forEach((file,i)=>{
  body.querySelectorAll('button')[i].onclick=()=>file.click()
  file.onchange=async()=>{
   const f=file.files[0];file.value='';if(!f)return
   releaseClip?.();grid.replaceChildren()
   const url=URL.createObjectURL(f);let v=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto';v.style.cssText='position:fixed;top:5vh;left:5vw;width:96px;height:64px;opacity:.02;pointer-events:none';body.append(v)
   let dead=false,abort
   releaseClip=()=>{dead=true;abort?.();v.pause();v.remove();v.removeAttribute('src');v.load();URL.revokeObjectURL(url);releaseClip=null}
   const wait=(name,action)=>new Promise((resolve,reject)=>{
    const done=e=>{clearTimeout(timer);v.onerror=v['on'+name]=abort=null;e?.type===name?resolve():reject(Error())}
    const timer=setTimeout(done,18000)
    abort=v.onerror=v['on'+name]=done;action()
   })
   const fail=()=>{if(!dead){releaseClip();grid.replaceChildren();status.textContent=t('تعذّر قراءة الفيديو. اختر مقطعًا من ٣ إلى ٩٠ ثانية بصيغة يدعمها جهازك، أو استخدم صورة.','Choose a supported 3–90 second clip or use a photo.')}}
   status.textContent=t('نستخرج الزوايا على جهازك…','Extracting views on your device…')
   try{
    await wait('loadeddata',()=>{v.src=url;v.load()})
    if(!(v.duration>=3&&v.duration<=90&&v.videoWidth))throw Error()
    const labels=[t('أمام','Front'),t('يمين','Right'),t('خلف','Back'),t('يسار','Left')]
    const pics=[],ranges=[],titles=[],scratch=surface(1,1)
    grid.innerHTML='<p>'+t('راجع اللقطات الأربع. حرّك الشريط تحت كل لقطة لضبط الزاوية.','Check the four frames. Adjust the time under each view.')+'</p><div class="four"></div><div class="row"><button disabled>'+t('بدّل اليمين واليسار','Swap sides')+'</button><button disabled class="gold">'+t('استخدم اللقطات','Use frames')+'</button></div>'
     grid.hidden=true;const controls=grid.querySelectorAll('button')
    let swap=false
    const lock=b=>[...controls,...ranges].forEach(n=>n.disabled=b)
    async function read(i){
     const time=+ranges[i].value
     if(time!==v.currentTime)await wait('seeked',()=>v.currentTime=time)
     if(dead)throw Error()
     const c=scratch,k=Math.min(1,800/Math.max(v.videoWidth,v.videoHeight))
     c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k)
     const ctx=c.getContext('2d',{willReadFrequently:true})
     for(let j=0;j<10&&!dead;j++){
      if(j===3){
       v.pause();v.removeAttribute('src');v.load();v.remove()
       v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.style.cssText='position:fixed;top:5vh;left:5vw;width:96px;height:64px;opacity:.02;pointer-events:none';body.append(v)
       await wait('loadeddata',()=>{v.src=url;v.load()})
       await wait('seeked',()=>v.currentTime=Math.max(.001,time-.015))
      }
      if(j===1&&window.createImageBitmap){try{const bitmap=await createImageBitmap(v);ctx.drawImage(bitmap,0,0,c.width,c.height);bitmap.close()}catch{}}else ctx.drawImage(v,0,0,c.width,c.height)
      if(ctx.getImageData(c.width>>1,c.height>>1,1,1).data[3]){
       const out=pics[i];out.width=c.width;out.height=c.height
       out.getContext('2d').putImageData(ctx.getImageData(0,0,c.width,c.height),0,0)
       return
      }
      await new Promise(r=>setTimeout(r,60))
     }
     throw Error()
    }
    for(let i=0;i<4;i++){
     const l=document.createElement('label')
     l.innerHTML='<b></b><canvas></canvas><input dir="ltr" type="range" min="0" step=".01" disabled>'
     grid.querySelector('.four').append(l)
     const slider=l.querySelector('input')
     slider.max=v.duration-.04;slider.value=i?v.duration*i/4:.05
     titles.push(l.querySelector('b'));titles[i].textContent=labels[i]
     ranges.push(slider);pics.push(l.querySelector('canvas'))
     slider.onchange=async()=>{lock(true);try{await read(i);lock(false)}catch{fail()}}
     await read(i)
    }
    lock(false);grid.hidden=false;status.textContent=''
    controls[0].onclick=()=>{swap=!swap;titles[1].textContent=labels[swap?3:1];titles[3].textContent=labels[swap?1:3]}
    controls[1].onclick=()=>{
     const trim=c=>isolate(c)||c
     releaseClip()
     editPhoto(null,pics[0],{right:trim(pics[swap?3:1]),back:trim(pics[2]),left:trim(pics[swap?1:3])})
    }
   }catch{fail()}
  }
 })
}
window.addEventListener('s3d-furniture',e=>{
 sendVenue=e.detail
 $('#picTitle').textContent=sendVenue.label
 movie()
 const b=document.createElement('button')
 b.textContent=t('أو اختر صورة','Or use a photo')
 b.onclick=()=>{releaseClip?.();$('.shots input').click()}
 $('#photoBody').append(b)
})

function mountCamera(){
 const camera=t('صوّر أثاثك','Take a photo'),album=t('من الاستديو','From library')
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>'
 $('aside').insertAdjacentHTML('afterbegin','<div class="shots"><button type="button" class="gold">'+icon+camera+'</button><button type="button">'+album+'</button><input type="file" accept="image/*" hidden><input type="file" accept="image/*" capture="environment" hidden></div>')
 $('.edit .row').insertAdjacentHTML('beforeend',btn('measure',t('عدّل المجسّم','Edit model'))+btn('orbit',t('عرض 360°','View 360°')))
 $('.edit').insertAdjacentHTML('beforeend','<div class="spin" hidden><label>'+t('دوران المجسّم','Model rotation')+' <output></output></label><input dir="ltr" type="range" aria-label="'+t('دوران المجسّم','Model rotation')+'" min="0" max="360" step="1"></div>')
 root.querySelector('.foot').insertAdjacentHTML('afterend','<dialog class="photoBox" aria-labelledby="picTitle"><div class="row"><h3 id="picTitle">'+t('أثاثي في الغرفة','My furniture')+'</h3><button class="x" aria-label="'+t('إغلاق','Close')+'">×</button></div><div id="photoBody"></div><p class="privacy">'+t('الوسائط تبقى على جهازك وتختفي من التصميم عند تحديث الصفحة.','Media stays on your device and resets on reload.')+'</p></dialog>')
 const box=$('dialog'),[live,library]=root.querySelectorAll('.shots button'),[file,native]=root.querySelectorAll('.shots input')
 const clip=document.createElement('button')
 clip.textContent=t('فيديو ٣٦٠° حول الأثاث','360° furniture video')
 clip.style.flexBasis="100%";clip.style.gridColumn='1/-1';clip.onclick=movie;$('.shots').append(clip)
 const title=$('#picTitle').textContent
 box.onclose=()=>{if(box.open||!box.isConnected)return;releaseClip?.();sendVenue=null;$('#picTitle').textContent=title;captureSeq++;stopCamera();draft=null;box.querySelector('#photoBody').replaceChildren()}
 $('.x').onclick=()=>box.close()
 library.onclick=()=>file.click()
 live.onclick=async()=>{
  if(!navigator.mediaDevices?.getUserMedia){native.click();return}
  const seq=++captureSeq
  box.showModal()
  const body=$('#photoBody')
  body.innerHTML='<p>'+t('صوّر قطعة واحدة كاملة من الأمام، ويفضّل أمام خلفية سادة.','Frame one item from the front against a plain background.')+'</p><video playsinline autoplay muted></video><div class="row tools"><button class="gold" disabled>'+t('التقاط','Capture')+'</button><button class="file">'+t('كاميرا الجهاز','Device camera')+'</button></div>'
  const v=body.querySelector('video'),shot=body.querySelector('.gold')
  body.querySelector('.file').onclick=()=>{box.close();native.click()}
  v.onloadeddata=v.onplaying=()=>{shot.disabled=!v.videoWidth}
  shot.onclick=()=>{
   if(!v.videoWidth)return
   const image=scalePhoto(v,v.videoWidth,v.videoHeight)
   stopCamera();editPhoto(null,image)
  }
  try{
   const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1600},height:{ideal:1200}},audio:false})
   if(seq!==captureSeq||!box.open||document.hidden){media.getTracks().forEach(t=>t.stop());return}
   stream=media;v.muted=true;v.srcObject=media;await v.play()
  }catch(err){
   if(seq!==captureSeq||!box.open||!v.isConnected)return
   stopCamera();v.hidden=true;shot.hidden=true
   body.querySelector('p').textContent=t('تعذّر فتح المعاينة. جرّب كاميرا الجهاز أو اختر صورة من الاستديو.','Preview unavailable. Try the device camera or choose a picture.')
   const b=document.createElement('button');b.textContent=album;b.onclick=()=>{box.close();file.click()};body.append(b)
  }
 }
 for(const input of [file,native])input.onchange=async()=>{
  const f=input.files[0];input.value='';if(!f)return
  const seq=++captureSeq,url=URL.createObjectURL(f),img=new Image()
  try{
   img.src=url;await img.decode()
   if(seq!==captureSeq)return
   if(!img.naturalWidth||!img.naturalHeight||f.type==='image/svg+xml')throw Error()
   editPhoto(null,scalePhoto(img,img.naturalWidth,img.naturalHeight))
  }catch{
   if(seq===captureSeq)msg(t('تعذّر فتح الصورة. جرّب صورة JPG أو PNG.','Could not open the image. Try JPG or PNG.'))
  }finally{URL.revokeObjectURL(url)}
 }
}
window.addEventListener('pagehide',()=>{stopCamera();$('dialog')?.close()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stream){stopCamera();$('dialog')?.close()}})
function editPhoto(existing,image=existing.photo,angles={}){
 const box=$('dialog'),body=$('#photoBody')
 if(!box.open)box.showModal();box.scrollTop=0
 const field=(id,label,val)=>'<label>'+label+'<input type="number" name="'+id+'" inputmode="numeric" dir="ltr" required min="5" max="2000" step="1" value="'+val+'"></label>'
 body.innerHTML='<p id="tip">'+t('نولّد مجسّمًا تقريبيًا من الصورة. صحّح حدود القطعة والمقاسات بالسنتيمتر، خصوصًا العمق.','We generate an approximate 3D model. Check the outline and measurements in cm, especially depth.')+'</p><canvas></canvas><div class="tools row"><button>'+t('عزل الخلفية','Cut out')+'</button><button>'+t('تحديد يدوي','Trace')+'</button><button>'+t('الأصل','Original')+'</button></div><form>'+
 field('wide',t('العرض (سم)','Width (cm)'),Math.round((existing?.pw??.9)*100))+field('deep',t('العمق (سم)','Depth (cm)'),Math.round((existing?.pd??.75)*100))+
 field('high',t('الارتفاع (سم)','Height (cm)'),Math.round((existing?.ph??.9)*100))+'<span class="note" role="status"></span><button class="gold">'+(existing?t('حفظ التعديل','Save changes'):t('أضف المجسّم للغرفة','Add 3D model'))+'</button></form>'
 const view=body.querySelector('canvas'),ctx=view.getContext('2d'),[auto,trace,reset]=body.querySelectorAll('.tools button'),note=body.querySelector('.note')
 const views={...angles,...existing?.views}
 const helper=document.createElement('div')
 helper.className='assist'
 helper.innerHTML='<select aria-label="'+t('شكل القطعة','Shape')+'">'+[['تلقائي','Auto shape'],['كرسي أو كنبة','Chair or sofa'],['خزانة أو صندوق','Cabinet or box'],['طاولة','Table'],['سرير','Bed'],['دائري','Round']].map((x,i)=>'<option value="'+['auto','seat','box','table','bed','round'][i]+'">'+t(...x)+'</option>').join('')+'</select><details'+(Object.keys(views).length?' open':'')+'><summary>'+t('دقّة أعلى · أضف زوايا أخرى','Improve accuracy · Add views')+'</summary><p>'+t('صوّر كل جهة بشكل مستقيم أمام خلفية سادة، بنفس ارتفاع الكاميرا. اضغط الصورة لحذفها.','Shoot each face straight on against a plain background, keeping the camera level. Tap a thumbnail to remove it.')+'</p><div class="row"></div></details>'
 const form=body.querySelector('form')
 if(sendVenue)form.querySelector('button').textContent=sendVenue.label
 form.before(helper)
 const type=helper.querySelector('select')
 type.value=existing?.kind||'auto'
 let busy=0
 for(const [name,label] of [['right',t('يمين','Right')],['back',t('الخلف','Back')],['left',t('يسار','Left')]]){
  const b=document.createElement('button'),file=document.createElement('input')
  file.type='file';file.accept='image/*';file.hidden=true
  function refresh(){
   b.replaceChildren()
   if(views[name]){
    const thumb=surface(52,42);thumb.getContext('2d').drawImage(views[name],0,0,52,42);b.append(thumb)
   }
   b.append((views[name]?'× ':'+ ')+label)
  }
  b.type='button';refresh()
  b.onclick=()=>{if(views[name]){delete views[name];refresh()}else file.click()}
  file.onchange=async()=>{
   const f=file.files[0];file.value='';if(!f)return
   const url=URL.createObjectURL(f),im=new Image()
   busy++;b.disabled=true
   try{
    im.src=url;await im.decode()
    if(f.type==='image/svg+xml'||!im.naturalWidth)throw Error()
    const src=scalePhoto(im,im.naturalWidth,im.naturalHeight)
    views[name]=isolate(src)||src
    refresh()
   }catch{note.textContent=t('تعذّر فتح الصورة.','Image unavailable.')}
   finally{URL.revokeObjectURL(url);b.disabled=false;busy--}
  }
  helper.querySelector('.row').append(b,file)
 }
 let measured=!!existing
 const estimate=()=>{
  if(!measured&&draft)form.elements.high.value=Math.max(5,Math.min(300,Math.round(+form.elements.wide.value*draft.height/draft.width)))
 }
 form.elements.high.oninput=()=>{measured=true}
 form.elements.wide.oninput=estimate

 let outline=null,pen=null
 function preview(c){
  draft=c;estimate();view.width=c.width;view.height=c.height;ctx.drawImage(c,0,0)
  outline=null;trace.setAttribute('aria-pressed','false');note.textContent=''
 }
 const cutout=existing?image:isolate(image)
 preview(cutout||image)
 if(!cutout)note.textContent=t('راجع حدود القطعة واستخدم التحديد اليدوي إذا ظهرت الخلفية.','Trace the outline if the background is still visible.')
 auto.onclick=()=>{
  const cut=isolate(image)
  preview(cut||image)
  if(!cut)note.textContent=t('جرّب التحديد اليدوي لفصل القطعة عن الخلفية.','Try tracing the item to remove the background.')
 }
 reset.onclick=()=>preview(image)
 trace.onclick=()=>{
  preview(image);outline=[];trace.setAttribute('aria-pressed','true')
  note.textContent=t('ارسم بإصبعك حول القطعة ثم ارفعه لقصّها.','Trace around the item and lift to cut it out.')
 }
 const point=e=>{
  const b=view.getBoundingClientRect()
  return [(e.clientX-b.left)*view.width/b.width,(e.clientY-b.top)*view.height/b.height]
 }
 view.onpointerdown=e=>{
  if(!outline||pen!==null)return
  pen=e.pointerId;view.setPointerCapture(pen);outline=[point(e)]
  ctx.beginPath();ctx.moveTo(...outline[0]);ctx.strokeStyle='#ffbf19';ctx.lineWidth=3*view.width/view.clientWidth;ctx.lineJoin='round'
 }
 view.onpointermove=e=>{
  if(e.pointerId!==pen)return
  const pt=point(e);outline.push(pt);ctx.lineTo(...pt);ctx.stroke()
 }
 view.onpointercancel=()=>{pen=null;preview(image)}
 view.onpointerup=e=>{
  if(e.pointerId!==pen)return
  pen=null;const cut=outline.length>2&&isolate(image,outline)
  preview(cut||image)
  if(!cut)note.textContent=t('حدّد مساحة أكبر حول القطعة.','Trace a larger area.')
 }
 body.querySelector('form').onsubmit=e=>{
  e.preventDefault();e.stopPropagation()
  if(outline){note.textContent=t('أكمل التحديد أو اختر الأصل.','Finish tracing or choose Original.');return}
  const fields=e.target.elements,pw=+fields.wide.value/100,pd=+fields.deep.value/100
  if(busy){note.textContent=t('انتظر اكتمال الصور.','Please wait for the photos.');return}
  const photo=draft,ph=+fields.high.value/100,kind=type.value
  const mesh=reconstruct(photo,views,kind)
  if(!mesh){note.textContent=t('تعذّر مطابقة الحدود. راجع القص أو احذف الزوايا غير المتطابقة.','Check the outline or remove mismatched views.');return}
  const model={pw,pd,ph,kind,views,mesh,photo,cache:null}
  if(sendVenue){
   if(sendVenue.add(model))box.close()
   else note.textContent=t('راجع مساحة المكان وارتفاع القطعة (الحد ٢٦٠ سم).','Check floor space and height (max 260 cm).')
   return
  }
  let ok=false
  if(existing){
   const old={...existing}
   Object.assign(existing,model);limit(existing)
   if(fits(existing)){sel=existing;ok=true}else Object.assign(existing,old)
  }else ok=add('photo',model)
  if(!ok){
   note.textContent=t('المساحة المتاحة ما تكفي. راجع المقاسات أو أخلِ مكانًا للقطعة.','Not enough space. Check your dimensions or clear a spot.')
   return
  }
  box.close();update();msg(t('لفّ القطعة من الشريط أو افتح عرض 360°','Use the slider or open the 360° view'))
  canvas.scrollIntoView({block:'center',behavior:'instant'})
 }
}

const css=`
.captureTop.shots{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:560px;margin-block:12px}
.captureTop.shots button:first-child{grid-column:1/-1;background:#ffbf19;color:#211805;border-color:#ffbf19;font-size:16px}
.captureTop.shots button:nth-child(2){background:transparent;color:inherit;border:1px solid var(--hair)}
@media(max-width:930px){:host .bar{margin:10px 0;gap:8px}:host h2{font-size:26px;margin:0}:host .bar button,:host .bar select{font-size:16px;min-height:44px;padding:6px}}

.four{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-block:10px}.four label{min-width:0}.four input{width:100%;padding:0;accent-color:#d79900}.photoBox .four canvas{display:block;width:100%;height:14vh;object-fit:contain;background:#1a1916}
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
[hidden]{display:none!important}
.shots{display:flex;flex-wrap:wrap;gap:8px;grid-column:1/-1;order:0}
.shots button{flex:1 1 auto;font-weight:600;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 6px;font-size:14px;min-height:46px}
.shots svg{width:20px;height:20px;flex:none}
.photoBox{margin:auto;position:fixed;border:0;inset:0;background:var(--wh,#fffaf4);color:inherit;padding:18px;width:min(94vw,450px);max-height:93vh;max-height:93dvh;overflow:auto;border-radius:23px;box-shadow:0 15px 64px #0003;overscroll-behavior:contain}
.photoBox::backdrop{background:#130d09bd}
.photoBox .row{justify-content:space-between}
.photoBox h3{margin:0;font-size:20px}
.photoBox p{font-size:14px;line-height:1.55;margin:9px 0}
.photoBox button{font-size:14px;padding:7px 10px;flex:auto}
.photoBox .x{flex:none;width:38px;min-height:38px;padding:0;border-radius:50%;font-size:22px}
.photoBox video{width:100%;max-height:46vh;background:#15130f;object-fit:contain;border-radius:12px;display:block}
.photoBox canvas{width:auto;max-width:100%;height:auto;max-height:34vh;max-height:34dvh;margin:0 auto;touch-action:none;background:repeating-conic-gradient(#ede7de 0 25%,#faf8f4 0 50%) 50% / 18px 18px;border-radius:9px;cursor:crosshair}
.photoBox .tools{margin:9px 0}
.photoBox form{display:grid;grid-template-columns:1fr 1fr;margin-top:9px;align-items:end}
.photoBox label{font-size:13px;min-width:0}
.photoBox input{width:100%;font-size:16px;cursor:text}
.photoBox .gold,.photoBox .note{grid-column:1/-1;width:100%;font-weight:bold}
.photoBox .note{font-size:14px;color:#b95c27}
.photoBox .note:empty{display:none}
.photoBox .file{width:100%;margin-top:8px}
.photoBox .privacy{font-size:12px;margin-bottom:0}
@media(min-width:931px){.grid figure{align-self:stretch}.grid figure>canvas{height:100%;position:absolute;inset:0}.grid .cap{z-index:1}}
@media(max-width:930px){.grid .edit{grid-row:2}.grid .items{grid-row:4}.grid .shots{grid-row:1}}
@media(max-width:375px){.shots button{font-size:13px;gap:4px}.photoBox{padding:12px}}

.photoBox form{grid-template-columns:repeat(3,minmax(0,1fr))}
.photoBox label{font-size:12px}
.photoBox input{padding:6px 3px}
.photoBox canvas{max-height:25dvh}
.assist select{width:100%;font-size:16px}
.assist summary{cursor:pointer;padding-block:9px;font-size:14px;font-weight:600}
.assist canvas{max-width:50px}
.edit [data-id=orbit]{background:#ffbf19;color:#262013;font-weight:700}
.spin{margin-top:8px;display:flex;align-items:center;gap:14px}
.spin label{white-space:nowrap;font-weight:600}
.spin input{width:100%;min-width:0;accent-color:#da9200;padding:0;margin:0}
.orbit{background:radial-gradient(#fffaf0,#e6dece);overflow:hidden;border-radius:16px;touch-action:none;cursor:grab}
.photoBox .orbit canvas{display:block;background:none;width:100%;height:auto;max-height:none;pointer-events:none}
.edit .row button{min-width:26%}
@media(max-width:420px){.photoBox label{font-size:11px}.photoBox{padding:13px}.photoBox .tools button{font-size:13px;padding-inline:6px}}

`
const btn=(id,name,on)=>'<button type="button" data-id="'+id+'"'+(on===undefined?'':' aria-pressed="'+on+'"')+'>'+name+'</button>'
function select(id,caption,arr,val){return '<select aria-label="'+caption+'" id="'+id+'">'+arr.map((x,i)=>'<option value="'+i+'" '+(i===val?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
function render(){
 releaseClip?.();sendVenue=null;stopCamera();draft=null;captureSeq++
 r=rooms[key()]??=init();r.wall??=0;sel=null;drag=null
 cta.textContent=t('أبغى محاكاة لعقاري','Plan my property simulation')
 const input=(k,n)=>'<label>'+n+'<input required type="number" dir="ltr" min="2" max="20" step=".01" inputmode="decimal" name="'+k+'" value="'+fmt(r[k])+'"></label>'
 root.innerHTML='<style>'+css+'</style><h2>'+t('جرّب أثاثك في الشقة','Try your furniture')+'</h2>'+
 '<div class="bar"><div class="row">'+btn('apt',t('شقق تجريبية','Demo apartments'),!own)+btn('own',t('مساحتي','My space'),own)+'</div>'+
 (own?'<form>'+input('w',t('العرض (م)','Width (m)'))+input('h',t('الطول (م)','Depth (m)'))+'<button class="gold">'+t('طبّق','Apply')+'</button></form>':'<div class="row">'+select('level',t('الدور','Floor'),[t('الدور الأول','Floor 1'),t('الدور الثاني','Floor 2')],level-1)+select('unit',t('الشقة','Apartment'),['A','B'].map(l=>t('شقة ','Unit ')+l+level),unit)+select('zone',t('الغرفة','Room'),zones.map(z=>t(...z)),zone)+'</div>')+'</div>'+
 '<div class="grid"><figure><div class="cap row"><strong dir="ltr">'+fmt(r.w)+' × '+fmt(r.h)+' m · '+fmt(r.w*r.h)+' m²</strong>'+btn('top',top?t('مجسّم','3D view'):t('مخطط علوي','Top view'))+'</div><canvas tabindex="0" aria-label="'+t('توزيع الأثاث، اختر قطعة بالضغط أو بمفتاح المسافة وحرّكها بالأسهم','Room layout. Select with tap or space, move with arrow keys.')+'"></canvas><div class="hint" role="status"></div></figure>'+
 '<aside><div class="edit"><b></b><div class="row">'+btn('rotate',t('تدوير','Rotate'))+btn('remove',t('حذف','Remove'))+btn('save',t('حفظ صورة','Save image'))+'</div></div>'+
 '<div class="fin"><b>'+t('الأرضية','Flooring')+'</b><div class="palette">'+finishes.map((f,i)=>btn('f'+i,'<i style="background:'+f[2]+'"></i>'+t(...f),r.f===i)).join('')+'</div></div>'+
 '<div class="fin"><b>'+t('لون الجدران','Wall colour')+'</b><div class="palette walls">'+walls.map((f,i)=>btn('w'+i,'<i style="background:'+f[2]+'"></i>'+t(...f),r.wall===i)).join('')+'</div></div>'+
 '<div class="items"><b>'+t('أضف قطعة','Add furniture')+'</b><div class="catalog">'+Object.keys(pieces).map(k=>btn(k,t(...pieces[k]))).join('')+'</div></div></aside></div>'+
 '<div class="foot row"><p>'+t('المقاسات والأثاث للتجربة. احفظ صورة لتصميمك قبل مغادرة الصفحة.','Illustrative sizes and furniture. Save an image of your design before leaving.')+'</p></div>'
 mountCamera()
 const shots=$('.shots')
 $('.bar').before(shots)
 shots.classList.add('captureTop')
 shots.prepend(shots.lastElementChild)
 canvas=$('figure canvas');g=canvas.getContext('2d');resize()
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
 order.sort((a,b)=>Number(!!a.photo)-Number(!!b.photo))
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
  if(o.photo){
    if(!top&&sel===o&&!exporting)poly(quad(x,y,.02,u,v),null,"#ffb300",2)
    inRoom(o,u,v)
   }else switch(o.k){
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
  if(!o.photo&&sel===o&&!exporting)poly(quad(x,y,.02,u,v),null,'#ffb300',3)
 }
}
function msg(s){$('.hint').textContent=s}
function update(){
 paint()
 $('.edit b').innerHTML=sel?(sel.photo?t('مجسّمي','My model'):t(...pieces[sel.k]))+' · <bdi>'+(sel.mesh?[sel.pw,sel.pd,sel.ph]:dim(sel)).join(' × ')+' m</bdi>':t('اختر قطعة من الغرفة','Select an item in the room')
 $('[data-id=orbit]').hidden=$('[data-id=measure]').hidden=!sel?.mesh
 $('.spin').hidden=!sel?.mesh||top
 if(sel?.mesh){$('.spin input').value=Math.round(sel.a*90);$('.spin output').textContent=Math.round(sel.a*90)+'°'}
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
 if(!top){
  const box=canvas.getBoundingClientRect()
  for(const item of r.items.slice().reverse()){
   if(!item.hit)continue
   const [left,upper,size]=item.hit,dx=(e.clientX-box.left-left)/size,dy=(e.clientY-box.top-upper)/size
   if(dx>=0&&dx<1&&dy>=0&&dy<1&&item.cache.c.getContext('2d').getImageData(dx*400,dy*400,1,1).data[3]>32)return item
  }
 }
 const [x,y]=inv(e)
 return r.items.filter(o=>{
  const [u,v]=dim(o),z=top?0:({plant:.78,bed:.6,closet:2.1,sofa:.7,rug:.02,tv:1.08,fridge:1.84}[o.k]||.72)
  return Math.max(0,o.x-x,o.y-y)<=Math.min(z,o.x+u-x,o.y+v-y)
 }).sort((a,b)=>Number(a.k==='rug')-Number(b.k==='rug')||b.x+b.y-a.x-a.y)[0]
}
let spinFrame=0
root.addEventListener('input',e=>{
 if(!e.target.matches('.spin input')||!sel?.mesh)return
 const o=sel,angle=+e.target.value/90
 cancelAnimationFrame(spinFrame)
 spinFrame=requestAnimationFrame(()=>{
  if(sel!==o||!e.target.isConnected)return
  const [w,h]=dim(o),[u,v]=dim({...o,a:angle})
  if(move(o,o.x+(w-u)/2,o.y+(h-v)/2,angle))update()
  else {msg(t('حرّكها لمساحة أوسع أو استخدم عرض 360°','Move to a larger space or use View 360°'));e.target.value=Math.round(o.a*90)}
 })
})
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
 if(id==='orbit'&&sel?.mesh){orbit(sel);return}
 if(id==='measure'&&sel?.photo){editPhoto(sel);return}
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
 if(e.target.closest('dialog'))return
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
