/* Standalone purchase request sandbox. Nothing is sent to a server or stored. */
(()=>{
 'use strict';
 const el=document.querySelector('#prApp');
 if(!el)return;
 const lang=(ar,en)=>document.documentElement.lang==='en'?en:ar;
 const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const paths={
 file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 12h8m-8 4h5',
 tick:'m5 12 4.5 4.5 9.5-10',
 close:'m6 6 12 12M6 18 18 6',
 reset:'M3 11a9 9 0 1 1 2.2 7.2M3 4v7h7',
 send:'m21 3-7 18-4-7-7-4Zm0 0L10 14',
 history:'M3.2 9.6a9 9 0 1 1 1.2 7M3 4v6h6m3-3v5l3 2',
 back:'M9 5 3 11l6 6M3 11h12a6 6 0 0 1 6 6v2',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2'
 };
 function ico(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
 const labels={
  manager:['مدير الإدارة','Manager'],finance:['المالية','Finance'],staff:['الموظف','Employee'],
  design:['التصميم','Design'],ops:['التشغيل','Operations'],it:['تقنية المعلومات','IT'],sales:['المبيعات','Sales'],
  submit:['رفع الطلب','Submitted'],again:['إعادة رفع الطلب','Resubmitted'],pass:['موافقة وإحالة إلى المالية','Approved and sent to Finance'],approve:['اعتماد نهائي','Final approval'],
  revise:['إعادة للتعديل','Returned for changes'],reject:['رفض الطلب','Rejected'],
  subject:['شراء حاسبين محمولين','Purchase two laptops'],why:['لتجهيز محطتي عمل جديدتين في فريق التصميم.','For two new workstations in the design team.']
 };
 const t=k=>lang(...labels[k]);
 const number=value=>Number(value).toLocaleString('en-US',{maximumFractionDigits:2});
 const money=v=>'<bdi dir="ltr">'+number(v)+'</bdi> '+lang('ر.س','SAR');
 const limit=5000;
 const displayTime=d=>d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const get=key=>el.querySelector('[name="'+key+'"]');
 let id=0,form,step,deciding,events,logOpen,returnNote,latest,revision;
 const read=k=>form[k]===null?t(k):form[k];
 function parse(value){
  const s=value.trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/٫/g,'.').replace(/٬/g,',');
  if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(s))return 0;
  const n=Number(s.replace(/,/g,''));
  return n>0&&n<=999999999.99?n:0
 }
 const total=()=>parse(form.amount);
 const two=()=>total()>limit;
 function begin(){
  id++;form={subject:null,dept:'design',amount:'12000',why:null,reason:''};
  step='staff';deciding='';events=[];revision=0;returnNote='';logOpen=false;latest=null
 }
 const code=()=> 'PR-'+String(id).padStart(3,'0');
 const stageName=()=>step==='approved'?lang('تم اعتماد الطلب','Request approved'):step==='rejected'?lang('تم رفض الطلب','Request rejected'):step==='staff'?(returnNote?lang('عدّل الطلب وأعد رفعه','Edit and resubmit'):lang('ارفع طلب شراء','Submit a purchase request')):step==='manager'?lang('راجع الطلب كمدير الإدارة','Review as manager'):lang('راجع الطلب كمسؤول المالية','Review as Finance');
 function progress(){
  const keys=two()?['staff','manager','finance']:['staff','manager'];
  const pos=step==='approved'?keys.length:keys.indexOf(step==='rejected'?latest.actor:step);
  return keys.map((k,i)=>'<li class="'+(i<pos?'done':i===pos?(step==='rejected'?'stop':'now'):'')+'" '+(i===pos?'aria-current="step"':'')+'><span>'+(i<pos?ico('tick'):step==='rejected'&&i===pos?ico('close'):i+1)+'</span>'+t(k)+'</li>').join('')
 }
 function route(){
  if(!total())return lang('أدخل مبلغًا موجبًا لمعرفة مسار الاعتماد.','Enter a positive amount to preview the approval route.');
  return two()?lang('يعتمد المدير الطلب أولًا، ثم ينتقل إلى المالية.','The manager reviews first, then Finance.'):lang('تكفي موافقة مدير الإدارة لهذا المبلغ.','Only the manager needs to approve this amount.')
 }
 function row(k,v){return '<div><dt>'+k+'</dt><dd dir="auto">'+v+'</dd></div>'}
 function details(){
  return '<dl class="pr-summary">'+row(lang('موضوع الطلب','Request'),esc(read('subject')))+row(lang('الإدارة','Department'),t(form.dept))+row(lang('المبلغ','Amount'),money(total()))+(read('why').trim()?row(lang('المبرّر','Reason'),esc(read('why'))):'')+'</dl>'
 }
 function log(){
  if(!events.length)return '';
  return '<details class="pr-log" '+(logOpen?'open':'')+'><summary>'+ico('history')+lang('سجل الطلب','Request history')+' ('+events.length+')</summary><ol>'+events.map(e=>
   '<li><div><b>'+t(e.actor)+'</b><span>'+t(e.action)+(e.action==='submit'||e.action==='again'?' · '+money(e.amount):'')+'</span>'+(e.note?'<p dir="auto">'+esc(e.note)+'</p>':'')+'</div><time dir="ltr">'+displayTime(e.time)+'</time></li>').join('')+'</ol></details>'
 }
 const action=(name,label,icon='',kind='pr-primary')=>'<button type="button" class="'+kind+'" data-action="'+name+'">'+(icon?ico(icon):'')+label+'</button>';
 const error='<div class="pr-error" role="alert" hidden></div>';
 function draft(){
  return (returnNote?'<div class="pr-return"><b>'+lang('ملاحظة من ','Returned by ')+t(latest.actor)+'</b><p dir="auto">'+esc(returnNote)+'</p></div>':'')+
  '<form class="pr-form" novalidate autocomplete="off"><label>'+lang('موضوع الطلب','Request title')+'<input type="text" name="subject" dir="auto" required maxlength="90" value="'+esc(read('subject'))+'"></label>'+
  '<div class="pr-pair"><label>'+lang('الإدارة','Department')+'<select name="dept">'+['design','ops','it','sales'].map(k=>'<option value="'+k+'" '+(k===form.dept?'selected':'')+'>'+t(k)+'</option>').join('')+'</select></label>'+
  '<label>'+lang('المبلغ الإجمالي (ر.س)','Total (SAR)')+'<input type="text" inputmode="decimal" name="amount" dir="ltr" required maxlength="17" value="'+esc(form.amount)+'"></label></div>'+
  '<label>'+lang('مبرّر الطلب (اختياري)','Reason (optional)')+'<textarea name="why" rows="2" maxlength="170" dir="auto">'+esc(read('why'))+'</textarea></label>'+
  '<p class="pr-route" aria-live="polite">'+route()+'</p>'+error+'<button type="submit" class="pr-primary">'+ico('send')+(returnNote?lang('إعادة رفع الطلب','Resubmit request'):lang('رفع الطلب','Submit request'))+'</button></form>'
 }
 function review(){
  if(deciding){
   const reject=deciding==='reject';
   return '<form class="pr-form" novalidate autocomplete="off"><p class="pr-case" dir="auto">'+esc(read('subject'))+' · '+money(total())+'</p><label>'+ (reject?lang('سبب الرفض','Reason for rejection'):lang('وش يحتاج يتعدّل؟','What needs to change?'))+
    '<textarea name="reason" maxlength="180" rows="3" required placeholder="'+(reject?lang('اكتب سبب الرفض للموظف','Explain the decision to the employee'):lang('مثلاً، وضّح عدد الأجهزة المطلوبة.','For example, specify how many devices are needed.'))+'">'+esc(form.reason)+'</textarea></label>'+error+
    '<button type="submit" class="pr-primary '+(reject?'pr-danger':'')+'">'+(reject?lang('تأكيد الرفض','Confirm rejection'):lang('تأكيد الإعادة للموظف','Return to employee'))+'</button>'+action('cancel',lang('العودة للمراجعة','Back to review'),'','pr-text')+'</form>'
  }
  return details()+'<p class="pr-route">'+(step==='finance'?lang('وافق مدير الإدارة. القرار النهائي الآن عند المالية.','The manager approved. Finance makes the final decision.'):route())+'</p>'+
   action('accept',step==='manager'&&two()?lang('موافقة وإحالة للمالية','Approve and send to Finance'):lang('اعتماد الطلب','Approve request'),'tick')+
   '<div class="pr-alts">'+action('revise',lang('إعادة للتعديل','Return for changes'),'back','pr-text')+action('reject',lang('رفض الطلب','Reject request'),'close','pr-text pr-no')+'</div>'
 }
 function result(){
  const ok=step==='approved';
  return '<div class="pr-final"><div class="pr-stamp">'+ico(ok?'tick':'close')+'</div><h3>'+stageName()+'</h3><p>'+lang('القرار النهائي من ','Final decision by ')+t(latest.actor)+'</p></div>'+
   (ok?'':'<div class="pr-return"><b>'+lang('سبب الرفض','Reason for rejection')+'</b><p dir="auto">'+esc(latest.note)+'</p></div>')+
   details()+action('new',lang('جرّب طلبًا جديدًا','Try another request'),'reset')
 }
 function draw(move=false){
  const finished=step==='approved'||step==='rejected';
  el.dataset.step=step;
  el.setAttribute('aria-label',lang('تجربة طلب شراء واعتماده','Purchase request demo'));
  el.innerHTML='<div class="pr-head"><div>'+ico('file')+'<bdi dir="ltr">'+code()+'</bdi><span>'+lang('تجريبي','Demo')+'</span></div>'+
    (finished?'':action('new',lang('إعادة البدء','Start over'),'reset','pr-reset'))+'</div>'+
    '<div class="pr-body"><ol class="pr-trail" aria-label="'+lang('مسار الاعتماد','Approval route')+'">'+progress()+'</ol>'+
    (finished?result():'<h3>'+stageName()+'</h3>'+(step==='staff'?draft():review()))+log()+'</div>';
  const history=el.querySelector('details');
  if(history)history.ontoggle=()=>{if(history.isConnected)logOpen=history.open};
  const heading=el.querySelector('h3');heading.tabIndex=-1;
  if(!move)document.querySelector('#prLive').textContent='';
  if(move){
    heading.focus({preventScroll:true});
    const rect=el.getBoundingClientRect();
    if(rect.top<65||rect.top>innerHeight*.33)el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    document.querySelector('#prLive').textContent=stageName()
  }
 }
 function record(action,note=''){
  latest={actor:step,action,time:new Date(),amount:total(),note,revision};
  events.push(latest)
 }
 function clearError(){
  const box=el.querySelector('.pr-error');
  if(box)box.hidden=true;
  el.querySelectorAll('[aria-invalid]').forEach(n=>n.removeAttribute('aria-invalid'))
 }
 function problem(key,text){
  const field=get(key),errorEl=el.querySelector('.pr-error');
  field.setAttribute('aria-invalid','true');errorEl.hidden=false;errorEl.textContent=text;field.focus()
 }
 function sync(field){
  if(!field.name||!Object.hasOwn(form,field.name))return;
  form[field.name]=field.value;
  clearError();
  if(field.name==='amount'){
    el.querySelector('.pr-trail').innerHTML=progress();
    el.querySelector('.pr-route').textContent=route()
  }
 }
 el.addEventListener('input',e=>sync(e.target));el.addEventListener('change',e=>sync(e.target));
 el.addEventListener('submit',e=>{
  e.preventDefault();
  if(step==='staff'){
    if(!read('subject').trim())return problem('subject',lang('اكتب موضوع الطلب.','Enter a request title.'));
    if(!total())return problem('amount',lang('أدخل مبلغًا من 0.01 إلى 999,999,999.99 ريال بمنزلتين عشريتين كحد أقصى.','Enter 0.01 to 999,999,999.99 SAR with at most two decimal places.'));
    revision++;record(revision===1?'submit':'again');step='manager';returnNote='';
  }else if(deciding){
    const msg=form.reason.trim();
    if(!msg)return problem('reason',lang('أضف ملاحظة توضح السبب للموظف.','Explain your decision to the employee.'));
    record(deciding,msg);
    if(deciding==='reject'){step='rejected';logOpen=true}else{step='staff';returnNote=msg}
    deciding='';form.reason=''
  }else return;
  draw(true)
 });
 el.addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]');
  if(!b||!el.contains(b))return;
  const a=b.dataset.action;
  if(a==='new')begin();
  else if(step==='manager'||step==='finance'){
   if(a==='cancel'){deciding='';form.reason=''}
   else if(a==='revise'||a==='reject'){deciding=a}
   else if(a==='accept'&&!deciding){
    if(step==='manager'&&two()){record('pass');step='finance'}
    else{record('approve');step='approved';logOpen=true}
   }else return
  }else return;
  draw(true)
 });
 window.addEventListener('studio-budget-demo',e=>{
  if(![3000,12000].includes(e.detail?.amount))return;
  if(step==='approved'||step==='rejected')begin();
  if(step==='staff'&&events.length===0&&form.subject===null&&form.why===null&&form.dept==='design'){
   form.amount=String(e.detail.amount);draw()
  }
 });
 window.addEventListener('studio-locale',()=>draw());
 begin();draw()
})();
