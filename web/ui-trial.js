/* ATHAR UI TRIAL — local preview only. Adds body.uitrial + tactile calendar on Today.
   Toggle off from the calendar card (localStorage athar-uitrial=off); ?uitrial=on re-enables. */
(function(){
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('uitrial')==='on')localStorage.removeItem('athar-uitrial');
    if(q.get('uitrial')==='off')localStorage.setItem('athar-uitrial','off');
    if(localStorage.getItem('athar-uitrial')!=='off')document.body.classList.add('uitrial');
  }catch(e){document.body.classList.add('uitrial')}
  /* The opening view of Today shows the Hijri date only. The Gregorian calendar has a fixed place just below it,
     reached by scrolling up or by touching that date; it never covers the opening view.
     Two quick taps on the calendar (or on the date) hide it and that is remembered; one tap on the date brings it back. */
  var hid=false,dT=0; try{hid=localStorage.getItem('athar-utcal')==='hidden'}catch(e){}
  function setHid(v){hid=v;try{v?localStorage.setItem('athar-utcal','hidden'):localStorage.removeItem('athar-utcal')}catch(e){}
    place(); if(v)try{window.__AX.toast(ar()?'أُخفي التقويم. المس التاريخ الهجري ليعود.':'Calendar hidden. Tap the Hijri date to bring it back.')}catch(e){}}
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
    card.querySelector('.ut-evtxt').textContent=(new Date().getHours()<12&&new Date().getHours()>=3?(A?'أذكار الصباح · خطة الحفظ':'Morning adhkar · Hifz plan'):(A?'أذكار المساء · خطة الحفظ':'Evening adhkar · Hifz plan'));
  }
  /* turns the card look off and on again for the whole app */
  function lookT(){var on=document.body.classList.contains('uitrial');return ar()?(on?'تصميم البطاقات · إيقاف':'تصميم البطاقات · تشغيل'):(on?'Card look · off':'Card look · on')}
  function build(){
    var A=ar();card=document.createElement('section');card.className='ut-cal';card.id='ut-cal';
    card.innerHTML='<div class="ut-top"><div class="ut-toggle" role="tablist">'
      +'<button type="button" data-m="week">'+(A?'أسبوع':'Week')+'</button>'
      +'<button type="button" data-m="month">'+(A?'شهر':'Month')+'</button></div>'
      +'<button type="button" class="ut-off">'+lookT()+'</button></div>'
      +'<div class="ut-dayrow"><div class="ut-daynum"></div><div class="ut-daymeta"><b class="ut-wd"></b><div class="ut-md"></div><div class="ut-hj"></div></div></div>'
      +'<div class="ut-well"><div class="ut-grid"></div></div>'
      +'<div class="ut-event"><button type="button" class="ut-pill">🕌 <b class="ut-evtxt"></b></button>'
      +'<button type="button" class="ut-plus" aria-label="'+(A?'إضافة تذكير':'Add reminder')+'">+</button></div>';
    card.querySelectorAll('.ut-toggle button').forEach(function(b){b.onclick=function(){mode=b.dataset.m;render()}});
    card.querySelector('.ut-off').onclick=function(){var on=document.body.classList.toggle('uitrial');try{on?localStorage.removeItem('athar-uitrial'):localStorage.setItem('athar-uitrial','off')}catch(e){}this.textContent=lookT()};
    card.querySelector('.ut-pill').onclick=function(){location.hash='#azkarplus'};
    card.querySelector('.ut-plus').onclick=function(){location.hash='#more'};
    var t0=0;card.addEventListener('click',function(e){if(e.target.closest('button')){t0=0;return}if(e.timeStamp-t0<400){t0=0;setHid(true)}else t0=e.timeStamp});
    card.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();setHid(true)}});
    render();return card;
  }
  function place(){
    var X=window.__AX,scr=document.querySelector('#app .scr'),today=scr&&(scr.matches('.fs-today')||X&&X.cur&&X.cur.r==='today')?scr:null,old=document.getElementById('ut-cal');
    if(!today){card=null;return}
    today.classList.add('ut-today');
    var A=ar(),h=today.querySelector('[data-hijri]');
    if(h&&!h.classList.contains('ut-date')){h.classList.add('ut-date');h.setAttribute('role','button');h.tabIndex=0;h.title=A?'التقويم الميلادي':'Gregorian calendar'}
    if(hid){if(old)old.remove();card=null;return}
    if(old){card=old;return}
    var hero=today.querySelector(':scope > .hero'); build();
    if(hero)hero.after(card); else today.appendChild(card);
  }
  function flip(e){
    var h=e.target.closest&&e.target.closest('#app .ut-today .ut-date'); if(!h)return;
    if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();e.stopPropagation();
    if(dT){clearTimeout(dT);dT=0;if(!hid)setHid(true);return}
    dT=setTimeout(function(){dT=0;if(hid)setHid(false);show()},300);
  }
  function show(){
    if(!card)return;
    var a=document.getElementById('app'),calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    a.scrollTo({top:a.scrollTop+card.getBoundingClientRect().top-a.getBoundingClientRect().top-14,behavior:calm?'auto':'smooth'});
  }
  document.addEventListener('click',flip,true);
  document.addEventListener('keydown',flip,true);
  new MutationObserver(function(){place()}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
  place();
})();
