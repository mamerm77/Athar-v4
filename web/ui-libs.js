/* ATHAR ui-libs preview branch: number-flow + motion/mini + @dnd-kit/dom,
   bundled locally in vendor/ui-libs.bundle.js (offline, no CDN, no React).
   Additive only: no page rewrite, no feature removal, SANAD untouched,
   Qur'an text never animated. */
(function(){
'use strict';
var libs=window.__atharUILibs; if(!libs) return;
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var AR='٠١٢٣٤٥٦٧٨٩';
function parseNum(t){ t=String(t||'').trim().replace(/[٠-٩]/g,function(c){return AR.indexOf(c)}).replace(/[^0-9.-]/g,''); var n=parseFloat(t); return isFinite(n)?n:null; }
function isArDigits(t){ return /[٠-٩]/.test(t||''); }
function makeFlow(val,ar,pad){
  var f=document.createElement('number-flow');
  f.locales=ar?'ar-EG':'en-US';
  f.format=pad?{minimumIntegerDigits:2,useGrouping:false}:{useGrouping:true};
  if(reduced){ f.animated=false; }
  f.update(val); return f;
}
/* 1a. Tasbih / istighfar counters: [data-n] numeric displays */
function enhanceCounter(el){
  if(el.dataset.uiFlow) return; var v=parseNum(el.textContent); if(v===null) return;
  el.dataset.uiFlow='1'; var ar=isArDigits(el.textContent);
  if(ar){ /* NumberFlow renders Arabic-Indic digits blank (verified headless);
             keep exact digits, pulse with Motion instead. */
    new MutationObserver(function(){ if(!reduced) try{libs.animate(el,{transform:['scale(1.06)','scale(1)']},{duration:.18,easing:[.22,1,.36,1]})}catch(e){} })
      .observe(el,{childList:true,characterData:true,subtree:true}); return; }
  var flow=makeFlow(v,ar,false); el.textContent=''; el.appendChild(flow);
  new MutationObserver(function(){
    if(el.contains(flow)&&el.childNodes.length===1) return;
    var nv=parseNum(el.textContent); if(nv===null) return;
    ar=isArDigits(el.textContent); flow.locales=ar?'ar-EG':'en-US';
    el.textContent=''; el.appendChild(flow); flow.update(nv);
  }).observe(el,{childList:true,characterData:true,subtree:true});
}
/* 1b. Prayer countdown: [data-cd] "H:MM:SS" -> three rolling segments */
function enhanceCountdown(el){
  if(el.dataset.uiFlow) return;
  var m=String(el.textContent||'').trim().match(/^([0-9٠-٩]+)[:：]([0-9٠-٩]{2})(?:[:：]([0-9٠-٩]{2}))?$/);
  if(!m) return; el.dataset.uiFlow='1';
  if(isArDigits(el.textContent)) return; /* exact Arabic digits preserved, see counter note */
  var ar=isArDigits(el.textContent), parts=m.slice(1).filter(function(x){return x!==undefined});
  var flows=parts.map(function(p,i){ return makeFlow(parseNum(p),ar,i>0); });
  function render(){ el.textContent=''; flows.forEach(function(f,i){ if(i)el.appendChild(document.createTextNode(':')); el.appendChild(f); }); }
  render();
  new MutationObserver(function(){
    if(el.contains(flows[0])) return;
    var mm=String(el.textContent||'').trim().match(/^([0-9٠-٩]+)[:：]([0-9٠-٩]{2})(?:[:：]([0-9٠-٩]{2}))?$/);
    if(!mm) return; var ps=mm.slice(1).filter(function(x){return x!==undefined});
    render(); ps.forEach(function(p,i){ if(flows[i])flows[i].update(parseNum(p)); });
  }).observe(el,{childList:true,characterData:true,subtree:true});
}
/* 2. Page enter motion (Motion mini), never on Qur'an/reader routes */
var SACRED=/(quran|majeed|tayiba|reader|printed|spread|golden|qpages|qread)/i;
var lastHash='';
function pageEnter(){
  if(reduced||SACRED.test(window.ATHAR_MAP.hash())) return;
  var app=document.getElementById('app'); if(!app||!app.firstElementChild) return;
  try{ libs.animate(app.firstElementChild,{opacity:[0,1],transform:['translateY(8px)','translateY(0)']},{duration:.24,easing:[.22,1,.36,1]}); }catch(e){}
}
/* 3. Reorder home Quick Tools by drag (dnd-kit Sortable), RTL + keyboard.
   Order persists in its own key; app state (S.tkeys) is not touched. */
var ORDER_KEY='athar.uiLibs.tqxOrder';
function savedOrder(){ try{return JSON.parse(localStorage.getItem(ORDER_KEY)||'[]')}catch(e){return[]} }
function applyOrder(grid){
  var order=savedOrder(); if(!order.length) return;
  var btns=[].slice.call(grid.querySelectorAll('button[data-goto]'));
  btns.sort(function(a,b){ var ia=order.indexOf(a.dataset.goto),ib=order.indexOf(b.dataset.goto);
    return (ia<0?999:ia)-(ib<0?999:ib); }).forEach(function(b){grid.appendChild(b)});
}
var live=document.createElement('div'); live.setAttribute('aria-live','polite');
live.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
document.body.appendChild(live);
function enhanceGrid(grid){
  if(grid.dataset.uiDnd) return; grid.dataset.uiDnd='1'; applyOrder(grid);
  var manager=new libs.DragDropManager();
  [].slice.call(grid.querySelectorAll('button[data-goto]')).forEach(function(btn,i){
    btn.setAttribute('aria-roledescription','sortable shortcut');
    new libs.Sortable({id:btn.dataset.goto,index:i,element:btn,group:'tqx',
      transition:reduced?null:{duration:240,easing:'cubic-bezier(.22,1,.36,1)'}},manager);
  });
  manager.monitor.addEventListener('dragend',function(){
    var ids=[...new Set([].slice.call(grid.querySelectorAll('button[data-goto]')).map(function(b){return b.dataset.goto}))];
    try{localStorage.setItem(ORDER_KEY,JSON.stringify(ids))}catch(e){}
    live.textContent=(document.documentElement.lang==='ar'?'تم حفظ ترتيب الاختصارات':'Shortcut order saved');
  });
}
function scan(){
  document.querySelectorAll('.msb-count [data-n], [data-n]').forEach(function(el){
    if(el.children.length===0&&parseNum(el.textContent)!==null&&el.textContent.trim().length<=7) enhanceCounter(el);
  });
  document.querySelectorAll('[data-cd]').forEach(enhanceCountdown);
  document.querySelectorAll('.tqx-grid').forEach(enhanceGrid);
  if(window.ATHAR_MAP.hash()!==lastHash){ lastHash=window.ATHAR_MAP.hash(); pageEnter(); }
}
new MutationObserver(function(){ requestAnimationFrame(scan); })
  .observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
scan();
window.__atharUILibsReady=true;
})();
