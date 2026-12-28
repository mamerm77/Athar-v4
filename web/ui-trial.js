/* ATHAR UI TRIAL — local preview only. Adds body.uitrial + tactile calendar on Today.
   Toggle off from the calendar card (localStorage athar-uitrial=off); ?uitrial=on re-enables. */
(function(){
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('uitrial')==='on')localStorage.removeItem('athar-uitrial');
    if(q.get('uitrial')==='off')localStorage.setItem('athar-uitrial','off');
    if(localStorage.getItem('athar-uitrial')!=='off')document.body.classList.add('uitrial');
  }catch(e){document.body.classList.add('uitrial')}
  /* The day's date on Today is the Hijri one. The Gregorian calendar opens only when that date is
     tapped, closes on a second tap, and is never remembered: every opening of ATHAR starts closed. */
  var open=false;
  var mode='week', sel=new Date(); sel.setHours(0,0,0,0);
  function ar(){return document.documentElement.lang==='ar'||document.documentElement.dir==='rtl'}
  function hijri(d){try{return window.__AX.hijri(d)}catch(e){}try{return new Intl.DateTimeFormat(ar()?'ar-SA-u-ca-islamic':'en-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){return ''}}
  function fmt(d,o){try{return new Intl.DateTimeFormat(ar()?'ar-EG':'en-GB',o).format(d)}catch(e){return d.toDateString()}}
  function same(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
  function cell(d,today){
    var b=document.createElement('button');b.type='button';b.textContent=d.getDate();
    if(same(d,sel))b.className='sel'; if(same(d,today))b.classList.add('today');
    if(d.getDay()===5){var s=document.createElement('span');s.className='dot';b.appendChild(s)} /* Friday marker */
    b.setAttribute('aria-label',fmt(d,{weekday:'long',day:'numeric',month:'long'}));
    b.onclick=function(){sel=new Date(d);render()};
    return b;
  }
  function grid(el){
    el.innerHTML='';var today=new Date();today.setHours(0,0,0,0);
    var dow=ar()?['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت']:['Su','Mo','Tu','We','Th','Fr','Sa'];
    dow.forEach(function(x){var s=document.createElement('span');s.className='ut-dow';s.textContent=x;el.appendChild(s)});
    if(mode==='week'){
      var start=new Date(sel);start.setDate(sel.getDate()-sel.getDay());
      for(var i=0;i<7;i++){var d=new Date(start);d.setDate(start.getDate()+i);el.appendChild(cell(d,today))}
    }else{
      var first=new Date(sel.getFullYear(),sel.getMonth(),1),days=new Date(sel.getFullYear(),sel.getMonth()+1,0).getDate();
      for(var j=0;j<first.getDay();j++)el.appendChild(document.createElement('span'));
      for(var k=1;k<=days;k++)el.appendChild(cell(new Date(sel.getFullYear(),sel.getMonth(),k),today));
    }
  }
  var card=null;
  function render(){
    if(!card)return;
    var A=ar();
    card.querySelector('.ut-daynum').textContent=sel.getDate();
    card.querySelector('.ut-wd').textContent=fmt(sel,{weekday:'long'});
    card.querySelector('.ut-md').textContent=fmt(sel,{month:'long',year:'numeric'});
    card.querySelector('.ut-hj').textContent=hijri(sel);
    card.querySelectorAll('.ut-toggle button').forEach(function(b){b.classList.toggle('on',b.dataset.m===mode)});
    grid(card.querySelector('.ut-grid'));
    card.querySelector('.ut-evtxt').textContent=(A?'أذكار المساء · خطة الحفظ':'Evening adhkar · Hifz plan');
  }
  function build(){
    var A=ar();card=document.createElement('section');card.className='ut-cal';card.id='ut-cal';
    card.innerHTML='<div class="ut-top"><div class="ut-toggle" role="tablist">'
      +'<button type="button" data-m="week">'+(A?'أسبوع':'Week')+'</button>'
      +'<button type="button" data-m="month">'+(A?'شهر':'Month')+'</button></div>'
      +'<button type="button" class="ut-off">'+(A?'تجربة واجهة · إيقاف':'UI trial · off')+'</button></div>'
      +'<div class="ut-dayrow"><div class="ut-daynum"></div><div class="ut-daymeta"><b class="ut-wd"></b><div class="ut-md"></div><div class="ut-hj"></div></div></div>'
      +'<div class="ut-well"><div class="ut-grid"></div></div>'
      +'<div class="ut-event"><button type="button" class="ut-pill">🕌 <b class="ut-evtxt"></b></button>'
      +'<button type="button" class="ut-plus" aria-label="'+(A?'إضافة تذكير':'Add reminder')+'">+</button></div>';
    card.querySelectorAll('.ut-toggle button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;render()}});
    card.querySelector('.ut-off').onclick=function(){try{localStorage.setItem('athar-uitrial','off')}catch(e){}document.body.classList.remove('uitrial');open=false;place()};
    card.querySelector('.ut-pill').onclick=function(){location.hash='#azkarplus'};
    card.querySelector('.ut-plus').onclick=function(){location.hash='#more'};
    render();return card;
  }
  function place(){
    var today=document.querySelector('#app .scr.fs-today'),old=document.getElementById('ut-cal');
    if(!today){open=false;card=null;return}
    var A=ar(),h=today.querySelector('[data-hijri]');
    if(h){
      if(!h.classList.contains('ut-date')){h.classList.add('ut-date');h.setAttribute('role','button');h.tabIndex=0;
        h.setAttribute('aria-controls','ut-cal');h.title=A?'التقويم الميلادي':'Gregorian calendar'}
      if(h.getAttribute('aria-expanded')!==String(open))h.setAttribute('aria-expanded',String(open));
    }
    if(!open){if(old)old.remove();card=null;return}
    if(old){card=old;return}
    (today.querySelector('.heroDock')||today).appendChild(build());
  }
  function flip(e){
    var h=e.target.closest&&e.target.closest('#app .fs-today .ut-date'); if(!h)return;
    if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return}
    e.preventDefault();e.stopPropagation();
    open=!open; if(open){mode='week';sel=new Date();sel.setHours(0,0,0,0)} place();
  }
  document.addEventListener('click',flip,true);
  document.addEventListener('keydown',flip,true);
  new MutationObserver(function(){place()}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
  place();
})();
