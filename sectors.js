(()=>{
 'use strict';
 const host=document.querySelector('#pick.sx-block');
 if(!host)return;
 const el=s=>host.querySelector(s),list=el('.sx-list'),view=el('.sx-view');
 const t=(ar,en)=>document.documentElement.lang==='en'?en:ar;
 const icons={
  arrow:'M4 12h16m-7-7 7 7-7 7',
  home:'M2 11 12 3l10 8M5 9v12h14V9m-9 12v-7h4v7',
  mall:'M4 11v10h16V11M2 9l3-6h14l3 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM10 21v-6h4v6',
  office:'M3 21h18M5 21V3h10v18m0-12h5v12M8 7h.2m3.5 0h.2M8 11h.2m3.5 0h.2M8 15h.2m3.5 0h.2',
  event:'M3 5h18v14H3zM7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4',
  map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15',
  hotel:'M2 5v15M2 15h20v5M11 15V8h7a4 4 0 0 1 4 4v3M5 10a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 0 1-3.6 0',
  reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',ok:'m4 12 5 5L20 6',
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l4 2',
  tick:'M3 4h18v16H3zM7 9h10m-10 5h5',
  people:'M3 20v-2a6 6 0 0 1 12 0v2M5.5 7a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0M16 4a3.5 3.5 0 0 1 0 7m1 2q4 1 4 7'
 };
 const glyph=key=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>';
 const sectors=[
  ['home','مشاريع سكنية','Residential','booking'],
  ['mall','مراكز تجارية','Shopping centres','operations'],
  ['office','مقار الشركات','Corporate offices','booking'],
  ['event','معارض وفعاليات','Events','events'],
  ['map','أسواق ووجهات','Destinations','guide'],
  ['hotel','فنادق ومنتجعات','Hotels & resorts','booking']
 ];
 const idea=document.createElement('a');
 idea.className='sx-idea';
 idea.href='#contact';
 view.after(idea);
 let sector=0,a=0,b=0,phase=0;
 const line=(icon,label,value,code=false)=>'<div class="sx-line">'+glyph(icon)+'<span>'+label+'</span><b'+(code?' dir="ltr" class="sx-code"':'')+'>'+value+'</b></div>';
 const heading=(name,detail)=>'<h3>'+name+'</h3><p>'+detail+'</p>';
 const box=content=>'<div class="sx-box">'+content+'</div>';
 function options(key,label,items){
  return '<div class="sx-options" role="group" aria-label="'+label+'">'+items.map((v,i)=>'<button type="button" data-sx="'+key+i+'" aria-pressed="'+((key==='a'?a:b)===i)+'">'+v+'</button>').join('')+'</div>'
 }
 const action=label=>'<button type="button" class="sx-cta" data-sx="go">'+label+'</button>';
 const success=label=>'<div class="sx-result">'+glyph('ok')+'<span>'+label+'</span></div>';
 function floor(){
  const unit=(x,index,id)=>'<g data-sx="a'+index+'" cursor="pointer" transform="translate('+x+' 9)"><rect width="139" height="100" rx="6" fill="'+(a===index?'#ffda72':'#fffcf5')+'"/><path d="M0 52h24m17 0h36M77 0v32m0 12v34m0 13v9M77 56h18m15 0h29M0 78h22m14 0h41"/><g stroke="none" fill="#c9beaa"><rect x="7" y="8" width="26" height="33" rx="3"/><rect x="40" y="8" width="27" height="33" rx="3"/><rect x="86" y="8" width="43" height="12" rx="4"/><rect x="98" y="27" width="19" height="8" rx="3"/></g><text x="108" y="84" fill="#211d15" stroke="none" font-family="Arial" font-size="17" font-weight="700" text-anchor="middle">'+id+'</text></g>';
  return '<svg aria-hidden="true" class="sx-diagram" viewBox="0 0 328 118" stroke="#5c5445" stroke-width="1.4" fill="none"><rect width="328" height="118" rx="11" fill="#e8e1d2" stroke="none"/><path d="M151 48h26v31h-26zm0 6h26m-26 6h26m-26 6h26m-26 6h26" stroke="#9e9076"/>'+unit(t(179,10),0,'A1')+unit(t(10,179),1,'A2')+'</svg>';
 }
 function route(){
  const paths=['M164 124V74H62V57','M164 124V74H267V57','M164 124V74H216V97'];
  const spots=[[62,34,'mall'],[267,34,'tick'],[216,115,'hotel']];
  const shapes=spots.map(([x,y,key],i)=>'<g data-sx="a'+i+'" cursor="pointer" transform="translate('+x+' '+y+')"><rect x="-37" y="-20" width="74" height="40" rx="8" fill="'+(a===i?'#ffcd42':'#d5d1c5')+'"/><path transform="translate(-11 -11) scale(.92)" d="'+icons[key]+'" fill="none" stroke="#211d15" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></g>').join('');
  return '<svg aria-hidden="true" class="sx-diagram" viewBox="0 0 328 148"><rect width="328" height="148" rx="12" fill="#f2eddf"/><path d="M118 17h92v35h-92zM25 95h108v38H25zm249 0h32v38h-32z" fill="#d8deca"/>'+shapes+'<path d="M20 74h286M62 54v20m205-20v20m-51 0v21m-52-21v54" stroke="#d6d0bf" stroke-width="10" fill="none" stroke-linecap="round"/><path class="sx-route" d="'+paths[a]+'" stroke="#28251f" stroke-width="4" stroke-linejoin="round" fill="none" pathLength="1"/><circle cx="164" cy="124" r="8" fill="#ffbd18" stroke="#27241d" stroke-width="3"/></svg>';
 }
 function booking(hotel){
  const units=hotel?[t('جولة بحرية','Boat tour'),t('جولة تراثية','Heritage walk')]:['A1','A2'];
  const slots=hotel?['15:00','16:30','18:00']:['10:00','12:00','16:00'];
  const label=hotel?t('النشاط','Activity'):t('الوحدة','Unit');
  const when=t('الموعد','Time');
  return heading(hotel?t('حجز أنشطة النزلاء','Guest activities'):t('موعد لمعاينة شقة','Apartment viewing'),
   hotel?t('اختر نشاطًا ووقتًا لعرضهما في جدول الفريق.','Pick an activity and add it to the team schedule.'):t('اختر وحدة من المخطط وموعدًا لمعاينتها.','Pick an apartment and a time for your visit.'))+
   (hotel?'':floor())+options('a',label,units)+options('b',when,slots)+
   (hotel?box(line('event',t('جدول الفريق','Team schedule'),phase?units[a]+' · '+slots[b]:t('لا حجوزات','No bookings'))):'')+
   (phase?success(hotel?t('أُضيف الحجز إلى الجدول','Added to the schedule'):t('تم حجز المعاينة','Viewing confirmed')+' · <bdi>'+units[a]+' · '+slots[b]+'</bdi>'):action(hotel?t('تأكيد الحجز','Book activity'):t('تأكيد المعاينة','Book viewing')))
 }
 function content(){
  switch(sector){
   case 0:return booking(false);
   case 1:{
    const reasons=[t('التكييف','Cooling'),t('الإضاءة','Lighting'),t('المصعد','Lift')];
    const status=[t('مسودة','Draft'),t('بانتظار الفني','Assigned'),t('قيد الإصلاح','In progress'),t('مغلق','Closed')];
    return heading(t('بلاغ صيانة','Maintenance ticket'),t('جرّب دور المستأجر ثم الفني حتى إغلاق البلاغ.','Play the tenant, then the technician, to resolve an issue.'))+
     (!phase?options('a',t('نوع العطل','Issue'),reasons):'')+
     box(line('tick',t('البلاغ','Ticket'),phase?'M-104':t('جديد','New'))+line('mall',t('العطل','Issue'),reasons[a])+line('time',t('الحالة','Status'),status[phase]))+
     (phase===3?success(t('اكتمل الإصلاح وأُغلق البلاغ','Repair complete and ticket closed')):action([t('رفع البلاغ','Submit ticket'),t('بدء الإصلاح','Start repair'),t('إتمام الإصلاح','Complete repair')][phase]))
   }
   case 2:{
    const rooms=[t('قاعة أ','Room A'),t('قاعة ب','Room B')],times=['09:00','11:00','14:00'];
    return heading(t('حجز قاعة اجتماع','Meeting room booking'),t('اختر القاعة وموعد الاجتماع لتضيفه إلى جدول اليوم.','Choose a room and time to add a meeting to today’s schedule.'))+
     options('a',t('القاعة','Room'),rooms)+options('b',t('الوقت','Time'),times)+
     box(line('people',t('سعة القاعة','Capacity'),a?t('12 شخصًا','12 people'):t('6 أشخاص','6 people'))+line('time',t('موعد الاجتماع','Meeting time'),times[b],true))+
     (phase?success(t('تم حجز ','Booked ')+rooms[a]+' · <bdi>'+times[b]+'</bdi>'):action(t('حجز القاعة','Book room')))
   }
   case 3:{
    return heading(t('تسجيل الحضور','Event check-in'),t('أصدر تذكرة ثم سجّل دخول الزائر عند البوابة.','Issue a ticket and check the guest in at the gate.'))+
     box(line('tick',t('رمز الدخول','Entry code'),phase?'EV-049':'—',true)+line('event',t('حالة التذكرة','Ticket'),[t('لم تصدر','Pending'),t('جاهزة','Ready'),t('مستخدمة','Used')][phase])+line('people',t('عدد الحضور','Attendance'),phase===2?'49 / 80':'48 / 80'))+
     (phase===2?success(t('تم الدخول وتحديث عدد الحضور','Guest checked in and count updated')):action(phase?t('تسجيل الدخول بالرمز','Check in with code'):t('إصدار تذكرة','Issue ticket')))
   }
   case 4:{
    return heading(t('دليل الوجهات','Visitor directions'),t('اختر وجهتك لعرض المسار من المدخل الرئيسي.','Choose a stop to see the route from the main entrance.'))+
     options('a',t('الوجهة','Destination'),[t('المتجر','Shop'),t('التذاكر','Tickets'),t('الفندق','Hotel')])+route()+
     box(line('map',t('المسافة','Distance'),[t('120 مترًا','120 m'),t('110 أمتار','110 m'),t('80 مترًا','80 m')][a]))
   }
   case 5:return booking(true);
  }
 }
 function render(focusKey){
  view.innerHTML=content();
  if(sectors[sector][0]==='home'){
   const design=document.createElement('a');
   design.className='sx-idea';design.href='#rooms';design.dataset.roomUnit=a;
   design.textContent=t('جرّب تأثيث الشقة ','Furnish apartment ')+(a?'B1':'A1');
   view.append(design)
  }
  if(!focusKey){
   const [key,,,kind]=sectors[sector],label=t('أبغى هالفكرة لمشروعي','Use this idea for my project');
   idea.dataset.idea=kind;
   idea.dataset.exampleId=key;
   idea.innerHTML='<span>'+label+'</span>'+glyph('arrow');
   idea.setAttribute('aria-label',label+' — '+view.querySelector('h3').textContent);
  }
  if(focusKey){
   const target=view.querySelector('button[data-sx="'+focusKey+'"]')||view.querySelector('.sx-result');
   if(target){if(target.classList.contains('sx-result'))target.tabIndex=-1;target.focus({preventScroll:true})}
  }
 }
 function select(i){
  sector=i;a=0;b=0;phase=0;
  Array.from(list.children).forEach((button,n)=>button.setAttribute('aria-pressed',String(n===sector)));
  render()
 }
 function init(){
  el('#sx-title').textContent=t('كيف تستفيد منشأتك؟','How it fits your business');
  el('.sx-intro').textContent=t('اختر قطاعك وجرّب فكرة نقدر نطوّرها لك.','Choose your sector and try an idea we can build for you.');
  list.setAttribute('aria-label',t('من نخدم','Who we serve'));
  list.innerHTML=sectors.map(([key,ar,en],i)=>'<button type="button" aria-pressed="'+(i===sector)+'" data-sector="'+i+'">'+glyph(key)+t(ar,en)+'</button>').join('');
  el('.sx-tag').textContent=t('تجربة توضيحية','Demo only');
  el('.sx-reset').innerHTML=glyph('reset')+t('إعادة التجربة','Restart');
  render();
 }
 list.addEventListener('click',e=>{
  const option=e.target.closest('[data-sector]');
  if(option&&Number(option.dataset.sector)!==sector)select(Number(option.dataset.sector))
 });
 el('.sx-reset').addEventListener('click',()=>select(sector));
 view.addEventListener('click',e=>{
  const button=e.target.closest('[data-sx]');
  if(!button)return;
  const key=button.dataset.sx;
  if(key==='go')phase++;
  else{
   const i=Number(key.slice(1));
   if((key[0]==='a'?a:b)===i)return;
   if(key[0]==='a')a=i;else b=i;
   phase=0;
  }
  render(key)
 });
 document.querySelectorAll('.offers [data-example]').forEach(link=>{
  link.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
   const i=sectors.findIndex(([key])=>key===link.dataset.example);
   if(i!==-1&&sector!==i)select(i)
  })
 });
 window.addEventListener('studio-locale',init);init()
})();
