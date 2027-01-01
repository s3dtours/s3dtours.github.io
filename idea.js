/* Project configurator. In-memory only. Messaging and mail open on explicit clicks. */
(()=>{
'use strict';
function sketch(kind, example, en){
 const ink='#29251e',gold='#ffbd18',bg='#faf6eb',paper='#fffef9',line='#e1d9c8',sand='#c7b99f',fog='#f1eada',green='#18765c';
 const r=(x,y,w,h,f=paper,a=6,s='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'" fill="'+f+'" stroke="'+s+'"/>',
 c=(x,y,n,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+f+'"/>',
 p=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',
 l=(d,s=ink,w=2)=>p(d,'none',s,w),
 g=(body,t)=>'<g transform="'+t+'">'+body+'</g>',
 many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
 card=(x,y,w,h,a=8)=>r(x,y+2,w,h,'#3629100b',a)+r(x,y,w,h,paper,a,line),
 bar=(x,y,w,f=sand,h=4)=>r(x,y,w,h,f,h/2),
 person=(x,y,f)=>c(x,y,10,f)+c(x,y-3,3,ink)+p('M'+(x-6)+' '+(y+5)+'q1-6 6-6t6 6Z',ink),
 check=(x,y,n)=>c(x,y,n,green)+g(l('M-5 0l3 3 7-7',paper,2.1),'translate('+x+' '+y+') scale('+(en?1:-1)*n/10+' '+n/10+')'),
 pin=(x,y)=>g(p('M0 0C-4-5-13-14-13-22a13 13 0 0 1 26 0C13-14 4-5 0 0Z',gold,ink,1.7)+c(0,-22,4.5,ink),'translate('+x+' '+y+')');
 let body='';
 switch(kind){
 case 'web':
  body=card(20,10,320,106,10)+c(37,23,5,gold)+bar(47,21,25,ink)+bar(206,21,22)+bar(236,21,22)+bar(266,21,17)+r(295,17,32,12,ink,6)+
    r(32,35,296,51,fog,6)+bar(44,45,90,ink,6)+bar(44,56,111,sand,3)+bar(44,63,74,sand,3)+r(44,71,39,10,gold,5)+
    c(268,52,12,gold)+p('M166 86Q199 50 231 64T310 86Z','#dfc9a2')+p('M205 86Q264 48 328 64V80Q328 86 322 86Z','#887354')+
    p('M252 86V61L271 51V86Z','#b69c72')+p('M271 86V51L296 60V86Z',paper)+p('M279 86V75a5 5 0 0 1 10 0v11Z',ink)+
    many(3,i=>g(r(0,0,15,13,[sand,gold,ink][i],3)+bar(21,1,42,ink)+bar(21,9,60,line,3),'translate('+(32+i*101)+' 93)'));
  break;
 case 'booking':{
  const symbol=example==='office'?'M-8 9V-9H3V9M3-3H9V9M-4-5h3m-3 5h3m-3 5h3M-10 9h21':example==='hotel'?'M-10-8V9M-10 4H10V9M-10 0H10V4M-2 0v-6h7a5 5 0 0 1 5 5M-5-3a2 2 0 1 1 0-4 2 2 0 0 1 0 4':example==='home'?'M-10 0 0-9 10 0M-7-2V9H7V-2M-2 9V3H2V9':'M0-10a10 10 0 1 1 0 20 10 10 0 1 1 0-20M0-6V0L4 3';
  body=card(21,14,166,101,10)+r(21,14,166,23,ink,9)+r(21,28,166,10,ink,0)+bar(80,24,48,paper)+
    l('M47 10v10M161 10v10',gold,5)+many(28,i=>{const x=41+(i%7)*21,y=50+Math.floor(i/7)*17;return i===17?c(x,y,8,gold)+l('M'+x+' '+(y-3)+'v6',ink,3):bar(x-4,y-2,8,i<3||i>25?line:i<17?sand:'#81755e')})+
    r(205,16,34,34,'#ffe3a1',9)+g(l(symbol,ink,1.8),'translate(222 33)')+bar(249,22,70,ink,6)+bar(249,35,53)+
    many(4,i=>g(r(0,0,64,23,i===1?gold:paper,6,i===1?'none':line)+bar(10,10,27,i===1?ink:sand)+(i===1?l(en?'M44 12l3 3 6-7':'M54 12l-3 3-6-7'):c(50,12,4,fog)),'translate('+(205+i%2*70)+' '+(59+29*Math.floor(i/2))+')'));
  break;
 }
 case 'operations':
  body=many(3,i=>g(r(0,0,101,107,fog,10)+c(13,14,4,[sand,gold,green][i])+bar(23,12,42,ink)+bar(80,12,10,sand)+
   many(i===1?1:2,j=>g(r(0,0,89,i===1?73:34,paper,6)+bar(8,8,30+j*8+i*5,ink)+bar(8,17,36+i*6,line)+(i===1?bar(8,25,30,line)+r(8,41,73,4,fog,2)+bar(8,41,47,gold)+person(71,58,sand)+r(8,54,23,8,'#ffe5a2',4):i===2?check(74,17,8):c(74,17,7,j?sand:gold)),'translate(6 '+(26+j*39)+')')),'translate('+(19+i*110)+' 10)'));
  break;
 case 'events':
  body=card(18,23,195,82,11)+r(26,31,48,66,gold,6)+p('M50 46l5 11 12 2-9 8 2 12-10-6-11 6 2-12-9-8 13-2Z',ink)+
   bar(85,42,59,ink,6)+bar(85,56,45)+bar(85,65,53,line)+r(85,79,34,10,fog,5)+
   c(159,23,7,bg)+c(159,105,7,bg)+many(9,i=>bar(158,34+7*i,2,sand,4))+
   many(10,i=>r(171+3*i,39,i%3===0?2:1,50,ink,0))+c(206,89,18,paper)+check(206,89,15)+
   c(285,62,44,line)+p('M285 62V18A44 44 0 1 1 243 75Z',gold)+c(285,62,35,bg)+
   person(273,65,sand)+person(297,65,sand)+c(285,58,12,bg)+person(285,58,gold);
  break;
 case 'guide':
  body=r(0,0,360,128,fog,0)+l('M-4 65H364M72-5V133M162-4V67M243-3V133M136 65v68M243 27h120',paper,13)+
   r(12,10,45,40,line)+r(88,10,58,40,'#d8e0c6')+r(177,9,51,40,line)+r(258,42,88,10,line)+r(259,79,89,40,'#d8e0c6')+r(12,80,45,36,line)+r(150,81,78,34,line)+
   many(3,i=>c(101+i*15,26+i%2*9,6,'#9eae88')+c(285+i*16,93+i%2*11,6,'#9eae88'))+
   l('M72 102V65H243V48',ink,7)+l('M72 102V65H243V48',gold,4)+c(72,102,9,ink)+c(72,102,4,paper)+pin(243,48);
  break;
 case 'tour':
  body=p('M34 75 180 15 326 75 180 126Z','#efe3ce')+
   p('M78 79 139 55 214 84 154 108Z','#c8b99e')+p('M95 49 151 71V102L95 80Z','#cba670')+p('M151 71 224 43V74L151 102Z','#f4d396')+p('M95 49 168 21 224 43 151 71Z','#ffedc9')+
   p('M108 49 168 26 211 43 151 66Z','#dbc199')+p('M110 52 168 30 209 46 151 66Z','#edd6af')+
   many(4,i=>g(p('M0 0l5 2v7L0 7Z','#6c5435'),'translate('+(103+i*11)+' '+(59+i*4.25)+')'))+
   many(5,i=>g(p('M0 0l6-2v6l-6 2Z','#6c5435'),'translate('+(159+i*12)+' '+(75-i*4.6)+')'))+
   p('M181 90V79Q187 68 194 74V85Z',ink)+l('M188 89l35 14 51-21',ink,5)+l('M188 89l35 14 51-21',gold,3)+c(274,82,5,ink)+pin(274,82)+
   many(3,i=>g(l('M0 0V-11','#93734b',3)+c(0,-13,8,'#9eaa75'),'translate('+[80,111,254][i]+' '+[81,96,67][i]+')'));
  break;
 case 'coffee':
  body=r(27,92,126,14,line,7)+p('M39 95H141Q136 108 90 108T39 95Z','#bda98a')+
   l('M128 54C161 45 153 82 121 78',sand,10)+l('M128 54C161 45 153 82 121 78',paper,6)+
   p('M45 47Q47 96 89 96T133 47Z',paper,sand)+p('M46 54Q50 95 89 95Q69 88 62 58Z',fog)+
   '<ellipse cx="89" cy="47" rx="44" ry="12" fill="'+paper+'" stroke="'+sand+'"/><ellipse cx="89" cy="48" rx="38" ry="8" fill="#975d35"/>'+
   p('M89 54Q62 44 78 43Q85 43 89 47Q95 41 103 44Q112 47 89 54Z','#ffebc7')+
   l('M78 29q-6-5 0-11M90 27q-7-5 0-11l1-4M102 29q-6-5 0-11',sand,2.5)+
   card(180,15,151,96,10)+bar(197,31,78,ink,6)+bar(197,46,54,line)+check(307,38,11)+
   l('M195 62H316',line,1)+l('M204 83h100',sand,2)+many(3,i=>c(204+i*50,83,8,gold)+c(204+i*50,83,3,ink));
  break;
 default:
  body=l('M89 64H137M221 64H244V33H273M244 64V95H273',sand,2)+
   card(32,38,58,52,10)+l('M47 67l9-9 7 6 12-11',ink,2.6)+bar(47,74,28,gold)+
   card(269,11,57,44,9)+bar(279,24,35,ink)+bar(279,33,23)+bar(279,42,29,line)+
   card(269,73,57,44,9)+check(297,95,12)+r(136,24,84,80,gold,19)+
   p('M154 87l4-15 31-31q4-4 8 0l4 4q4 4 0 8l-31 31Z',paper,ink,2)+
   p('M154 87l3-10 7 8Z',ink)+l('M159 72l11 11M182 48l12 12M166 76l21-21',ink,2)+
   c(113,64,4,ink)+c(244,64,4,ink);
 }
 return '<svg viewBox="0 0 360 128" width="100%" style="display:block;height:auto" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+r(0,0,360,128,bg,0)+(en?body:g(body,'translate(360 0) scale(-1 1)'))+'</svg>';
}

const section=document.querySelector('#contact');
const host=document.querySelector('#ideaApp');
if(!host||!section)return;
const en=()=>document.documentElement.lang==='en';
const t=(ar,eng)=>en()?eng:ar;
const get=s=>section.querySelector(s);
const href='https://wa.me/966555091760';
const mail='mailto:info@s3dtours.com';
const encode=s=>encodeURIComponent(s.replace(/[\uD800-\uDFFF]/gu,'\uFFFD'));
const icons={
 web:'M3 4h18v16H3zM3 9h18M7 13h4v3H7zm8 0h2m-2 3h2',
 booking:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
 operations:'M3 4h7v9H3zm11 0h7v5h-7zm0 9h7v7h-7zM3 17h7v3H3z',
 events:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2',
 guide:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
 tour:'m12 2 9 5v10l-9 5-9-5V7zm0 10L3 7m9 5 9-5m-9 5v10M7.5 4.5l9 5',
 coffee:'M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2M3 22h15',
 custom:'M9 17v-2a6 6 0 1 1 6 0v2zM10 21h4M3 4l1 1M20 5l1-1M2 11h1m18 0h1',
 next:'M3 12h17m-7-7 7 7-7 7',tick:'m5 12 4 4L19 6',edit:'M4 16 16 4q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zm10-10 4 4',
 copy:'M9 8h11v13H9zM6 16H4V3h11v2',chat:'M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5ZM8 10h8M8 14h5'
};
const icon=(name,cls='')=>'<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
const arrow=icon('next','ib-arr');
const types={
 web:['موقع أو منصة','Website or platform','يتصفّح الزائر خدماتك ويتواصل معك من صفحة كل خدمة.','Visitors explore your services and contact you from each service page.','pages contact book map languages admin'],
 booking:['منصة حجوزات','Booking platform','يختار العميل موعدًا متاحًا ويظهر الحجز في جدول فريقك.','A customer picks an open slot. The booking appears on your team’s calendar.','calendar notices change admin payment languages'],
 operations:['نظام لإدارة العمل','Business software','يسجّل الفريق المهمة ويتابع المسؤول حالتها حتى الإنجاز.','Your team logs tasks and tracks who is responsible until completion.','tasks roles reports alerts inventory connect'],
 events:['تنظيم فعاليات','Event management','يسجّل الزائر بياناته ويحصل على تذكرة، ويتحدّث عدد الحضور عند الدخول.','Guests register and receive tickets. Check-in updates the attendance count.','signup code checkin notices reports languages'],
 tour:['محاكاة ثلاثية الأبعاد','3D experience','يدخل الزائر الجولة من رابط ويستكشف الأماكن قبل زيارته.','A visitor opens a link and explores the space before visiting.','inside outside units furnish finishes sizes pins guide book languages'],
 guide:['دليل تفاعلي','Interactive guide','يختار الزائر وجهته ويشاهد الطريق إليها على الخريطة.','Visitors choose a destination and see their route on a map.','map search path code tour languages'],
 coffee:['نظام ضيافة','Hospitality system','يختار الموظف مشروبه ويتابع فريق الضيافة الطلب حتى التسليم.','Staff order drinks and the hospitality team tracks each order to delivery.','menu delivery alerts inventory reports roles'],
 custom:['فكرة ثانية','Another idea','صف لنا وش تبي تسهّل على عملائك أو فريقك، ونقترح لك أول خطوة.','Describe what you want to simplify for customers or staff. We’ll help you choose a starting point.','web admin book tasks reports tour']
};
const examples={
 apartment:['تصميم وتأثيث الشقق','Apartment planner',...types.tour.slice(2)],
 venue:['محاكاة المسرح والمجلس','Theatre and Majlis tour',...types.tour.slice(2)],
 market:['جولة افتراضية للموقع','Virtual site tour',...types.tour.slice(2)],
 home:['حجز معاينة عقار','Property viewings','يختار العميل وحدة من المخطط ويحجز موعدًا لمعاينتها.','Clients select a unit on a floor plan and schedule a viewing.','plan calendar notices change admin tour'],
 hotel:['حجز أنشطة النزلاء','Hotel activities','يختار النزيل نشاطًا ووقتًا، ويظهر الحجز في جدول الفريق.','Guests pick an activity and time. The booking appears on the team calendar.','menuAct calendar change alerts languages admin'],
 office:['حجز قاعات الاجتماعات','Meeting room booking','يشوف الموظف القاعات المتاحة حسب السعة ويحجز وقت الاجتماع.','Staff check available rooms by capacity and reserve a meeting time.','rooms calendar notices change roles connect'],
 mall:['بلاغات الصيانة','Maintenance tickets','يرفع المستأجر بلاغًا ويتابع عمل الفني حتى إغلاقه.','Tenants report issues and follow the technician’s progress through resolution.','tickets tasks photos alerts reports roles'],
 event:['تسجيل حضور الفعاليات','Event check-in',...types.events.slice(2)],
 map:['دليل الوجهات','Visitor directions',...types.guide.slice(2)]
};
const choices={
 pages:['عرض الخدمات','Service pages'],contact:['نموذج تواصل','Contact form'],book:['حجز مواعيد','Bookings'],map:['خريطة تفاعلية','Interactive map'],languages:['أكثر من لغة','Multiple languages'],admin:['لوحة تحكّم','Dashboard'],
 calendar:['جدول التوفر','Availability'],notices:['تذكير بالمواعيد','Reminders'],change:['تعديل الحجز','Rescheduling'],payment:['دفع إلكتروني','Online payment'],
 tasks:['توزيع المهام','Task assignment'],roles:['صلاحيات الفريق','Team roles'],reports:['تقارير','Reports'],alerts:['تنبيهات','Notifications'],inventory:['متابعة المخزون','Stock tracking'],connect:['ربط بنظام قائم','Integrations'],
 signup:['تسجيل الزوار','Registration'],code:['رمز QR','QR code'],checkin:['تسجيل الدخول','Check-in'],
 units:['استعراض الشقق','Apartment selector'],furnish:['توزيع الأثاث','Furniture layout'],finishes:['تغيير التشطيبات','Finish options'],sizes:['تصميم بالمقاسات','Design to scale'],
 inside:['جولة داخلية','Interior tour'],outside:['جولة خارجية','Exterior tour'],pins:['نقاط تفاعلية','Hotspots'],guide:['دليل للزائر','Visitor guide'],
 search:['بحث عن الوجهات','Place search'],path:['تحديد المسار','Directions'],tour:['جولة ثلاثية الأبعاد','3D tour'],
 menu:['قائمة مشروبات','Drink menu'],delivery:['تتبّع التسليم','Delivery status'],web:['موقع إلكتروني','Website'],plan:['مخطط تفاعلي','Floor plan'],menuAct:['قائمة الأنشطة','Activities'],rooms:['سعة القاعات','Room capacity'],tickets:['رفع البلاغات','Issue reporting'],photos:['إرفاق صور','Photo uploads']
};
const projects=new Map();
let step=0,kind='custom',example='',state;
function choose(key,id='',defaults=[]){
 if(!Object.hasOwn(types,key))return;
 kind=key; example=Object.hasOwn(examples,id)?id:'';
 const k=example||kind;
 if(!projects.has(k))projects.set(k,{needs:new Set(defaults.filter(v=>Object.hasOwn(choices,v))),note:''});
 state=projects.get(k);step=1;
}
const info=()=>examples[example]||types[kind];
const title=()=>t(...info());
const needs=()=>Array.from(state.needs,x=>t(...choices[x]));
const intro=()=>t('مرحبًا فريق S3D، عندي فكرة مشروع وأود مناقشتها معكم.','Hello S3D, I’d like to discuss a project idea.');
function message(){
 if(step===0)return intro();
 const items=needs(),note=state.note.trim();
 return [intro(),kind==='custom'?'':t('المشروع المقترح: ','Project: ')+title(),items.length?t('الاحتياجات: ','Features: ')+items.join(t('، ',', ')):'',note?t('تفاصيل الفكرة: ','Details: ')+note:'',t('وش تحتاجون مني عشان تقدّرون التكلفة والمدة؟','What do you need to estimate cost and timing?')].filter(Boolean).join('\n');
}
function updateDraft(){
 const msg=message();
 get('.ib-mail').href=mail+'?subject='+encode('S3D Studio | '+(step&&kind!=='custom'?title():t('فكرة مشروع','Project idea')))+'&body='+encode(msg.replace(/\n/g,'\r\n'));
 get('.ib-wa').href=href+'?text='+encode(msg);
}
function card(){
 const start=step===0;
 return '<div class="ib-card"><div class="ib-bar"><i></i>'+t('تصوّر مبدئي','Project concept')+'<span dir="ltr" aria-hidden="true">S3D</span></div>'+
 '<div class="ib-art">'+sketch(start?'custom':kind,start?'':example,en())+'</div><div class="ib-caption"><h4>'+
 (start?t('من الفكرة إلى أول تجربة','From idea to first prototype'):title())+'</h4><p>'+
 (start?t('اختر نوع المشروع، وحدّد احتياجاتك، وراجع رسالتك قبل فتح واتساب.','Pick a project, choose features and review the message before opening WhatsApp.'):t(info()[2],info()[3]))+'</p></div></div>';
}
function controls(){
 if(step===0)return '<p class="ib-lead">'+t('اختر أقرب وصف لفكرتك عشان تشوف تصوّرًا لها.','Choose the closest match to preview your idea.')+'</p><div class="ib-tiles">'+
 Object.entries(types).map(([k,v])=>'<button type="button" data-kind="'+k+'">'+icon(k)+'<span>'+t(...v)+'</span>'+arrow+'</button>').join('')+'</div>';
 if(step===1)return '<div class="ib-question"><h3>'+t('وش تحتاج في مشروعك؟','What do you need?')+'</h3><span>'+t('اختياري','Optional')+'</span></div>'+
 '<div class="ib-options" role="group" aria-label="'+t('مزايا المشروع','Project features')+'">'+info()[4].split(' ').map(k=>'<button type="button" data-feature="'+k+'" aria-pressed="'+state.needs.has(k)+'"><i>'+icon('tick')+'</i>'+t(...choices[k])+'</button>').join('')+'</div>'+
 '<label class="ib-label" for="ideaNote">'+t('فكرتك بكلماتك','Your idea in your own words')+' <small>'+t('(اختياري)','(optional)')+'</small></label>'+
 '<textarea id="ideaNote" maxlength="350" dir="auto" rows="2" placeholder="'+t('وش المشكلة اللي تبي تحلّها؟ ومن بيستخدم المشروع؟','What problem are you solving and who will use it?')+'"></textarea>'+
 '<button type="button" class="ib-primary" data-do="review">'+t('راجع رسالتك','Review message')+arrow+'</button>';
 return '<div class="ib-question"><h3>'+t('رسالتك لفريقنا','Message to our team')+'</h3><button class="ib-copy" type="button">'+icon('copy')+'<span>'+t('نسخ','Copy')+'</span></button></div>'+
 '<div class="ib-copy-status" role="status"></div><div class="ib-text" dir="auto" tabindex="0"></div><p class="ib-tip">'+t('يفتح واتساب بالرسالة جاهزة، وأنت ترسلها متى ما حبيت.','WhatsApp opens with your draft. You decide when to send it.')+'</p>';
}
function showBrief(){
 const text=get('.ib-text'),button=get('.ib-copy'),status=get('.ib-copy-status');
 text.textContent=message();
 function feedback(ok){
  if(!text.isConnected)return;
  status.textContent='';
  if(ok)return;
  const range=document.createRange(),selection=window.getSelection();
  range.selectNodeContents(text);
  selection?.removeAllRanges();
  selection?.addRange(range);
  status.textContent=t('تعذّر النسخ التلقائي. انسخ الرسالة يدويًا.','Automatic copy failed. Copy the message manually.');
 }
 const done=t('تم النسخ','Copied');
 if(window.customElements?.get('moody-copy')){
  const copy=document.createElement('moody-copy');
  copy.setAttribute('label',button.textContent);
  copy.setAttribute('done',done);
  // Pass the exact visible draft as a property, never as markup.
  copy.text=text.textContent;
  copy.addEventListener('copy',e=>{if(typeof e.detail?.ok==='boolean')feedback(e.detail.ok)});
  button.replaceWith(copy);
 }else{
  const label=button.querySelector('span'),initial=label.textContent;
  button.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(text.textContent);label.textContent=done;feedback(true)}
   catch{label.textContent=initial;feedback(false)}
  });
 }
}
function paint(move=false){
 section.dataset.phase=step;
 const back=step===1?t('تغيير الفكرة','Change idea'):t('تعديل الاختيارات','Edit choices');
 const titleText=step===0?t('وش فكرتك؟','What’s your idea?'):step===1?t('خصّص فكرتك','Shape your idea'):t('ملخّص فكرتك','Your project brief');
 host.innerHTML='<div class="ib-head"><div class="ib-progress"><span>'+t('الخطوة ','Step ')+(step+1)+t(' من 3',' of 3')+'</span><i aria-hidden="true"><b style="width:'+((step+1)*100/3)+'%"></b></i></div>'+
 (step?'<button type="button" data-do="back" class="ib-back">'+arrow+back+'</button>':'')+'</div>'+
 '<h2 id="ideaTitle" tabindex="-1">'+titleText+'</h2><aside class="ib-visual">'+card()+'</aside><div class="ib-panel">'+controls()+'</div>';
 const wa=get('.ib-wa');
 wa.hidden=step===1;
 wa.classList.toggle('ib-primary',step===2);
 wa.innerHTML=icon('chat')+ (step===0?t('أفضّل أشرحها على واتساب','Chat directly on WhatsApp'):t('فتح واتساب بالرسالة','Open in WhatsApp'));
 if(step===1)get('#ideaNote').value=state.note;
 if(step===2)showBrief();
 get('.ib-phone span').textContent=t('اتصل بالفريق','Call us');
 updateDraft();
 if(move){
  get('#ideaTitle').focus({preventScroll:true});
  section.scrollIntoView({block:'start',behavior:'instant'});
 }
}
section.addEventListener('input',e=>{
 if(e.target.id!=='ideaNote')return;
 state.note=e.target.value;updateDraft()
});
host.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const k=b.dataset.kind,f=b.dataset.feature,a=b.dataset.do;
 if(k){choose(k);paint(true);return}
 if(f&&step===1){
  if(state.needs.has(f))state.needs.delete(f);else state.needs.add(f);
  b.setAttribute('aria-pressed',String(state.needs.has(f)));updateDraft();return
 }
 if(a==='review'&&step===1){step=2;paint(true)}
 if(a==='back'&&step>0){step--;paint(true)}
});
document.addEventListener('click',e=>{
 if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
 const link=e.target.closest('a[href="#contact"]')
 if(!link)return
 if(!Object.hasOwn(types,link.dataset.idea)){step=0;kind='custom';example='';state=undefined}
 else choose(link.dataset.idea,link.dataset.exampleId,(link.dataset.defaults||'').split(' '))
 paint();
});
window.addEventListener('studio-locale',()=>paint());
paint();
})();
