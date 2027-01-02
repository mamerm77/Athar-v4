/* ATHAR create screens (studio, widgets, fonts, greet, gvideo, spread, dawah). Split out of app.js in 3.39.45 so they load only when first opened.
   The code is unchanged; it reads the app's shared names (S, L, render, ...) through window.__AX. */
with(window.__AX){(function(){"use strict";
SCREENS.spread=(el,p)=>{
  const copyId=printedCopyId(p), mMeta=printedMeta(copyId), HP=copyId==='new', TJ=copyId==='tj', W=copyId==='warsh', K0=HP?'new':TJ?'tj':W?'warsh':'green';
  const single=n=>go('printed',{page:n,copy:copyId},false);
  let pg=Math.max(1,Math.min(604,p.page||1));
  if(!spreadFits()||(!HP&&!printedCopyState(copyId).ready)){ setTimeout(()=>{ if(cur.r==='spread') single(pg); },0); return; }
  const pc=pageCol(), dark=(pc.bg==='#060606'||pc.bg==='#1D2433');
  const filter=dark&&TJ?'invert(1) hue-rotate(180deg) brightness(1.1)':dark?'invert(1) sepia(.25) brightness(.95)':S.pageColor==='sepia'?'sepia(.6) contrast(1.05)':'none';
  el.innerHTML=`<div class="scr fs spread" data-root style="background:${pc.bg};color:${dark?'#f4f1e6':'#14231d'}">
    <div class="spread-bar">
      <button type="button" class="ib" data-back aria-label="${T('back')}"><span class="flip">${ic('back',20)}</span></button>
      <b class="grow" data-h style="color:inherit"></b>
      <span dir="ltr" style="display:inline-flex;gap:8px"><button type="button" class="chip" data-nx>${L('التالي','Next')}</button><button type="button" class="chip" data-pv>${L('السابق','Previous')}</button></span>
      <button type="button" class="chip" data-play>${ic('play',16)} ${L('استماع','Play')}</button>
      <button type="button" class="chip" data-one>${L('صفحة واحدة','One page')}</button>
    </div>
    <div class="spread-pages" dir="ltr" data-stage><div class="spread-pg"><img data-l alt=""></div><div class="spread-pg"><img data-r alt=""></div></div>
    <div data-hl></div></div>`;
  const L_=$('[data-l]',el), R_=$('[data-r]',el), layer=$('[data-hl]',el), st=$('[data-stage]',el);
  L_.style.filter=R_.style.filter=filter;
  const right=()=>pg%2?pg:pg-1;
  const url=n=>TJ?clrTj(n,1):HP?hafsPackURL(n):W?wURL(n).then(u=>cropURL('w'+n,u)):mpURL(n);
  const recitePage=()=>MP.active&&window.MUSHAF_META?mqPage(W?'warsh':'new',MP.s,MP.v):0;
  const draw=()=>{ layer.querySelectorAll('[data-amp-hl]').forEach(n=>n.remove()); if(!MP.active||cur.r!=='spread') return;
    mqTrack({kind:K0,get img(){ return recitePage()===right()?R_:L_; },layer,page:()=>recitePage(),off:()=>{ const q=recitePage(); return q!==right()&&q!==right()+1; },live:()=>cur.r==='spread'&&document.contains(layer)}); };
  const show=(n,turned)=>{ if(turned&&!MQ.auto) MQ.man=Date.now(); pg=Math.max(1,Math.min(604,n)); const r=right(), l=r+1;
    cur.p={page:r,copy:copyId}; try{ history.replaceState({r:'spread',p:cur.p,n:hist.length},'',formatHash('spread',cur.p)); }catch(e){}
    if(W) S.pageW=pg; else S.page=pg; save();
    const sn=pageSurah(r); $('[data-h]',el).textContent=`${(D&&D[sn-1])?D[sn-1][rtl()?0:1]:''} · ${L('الصفحتان','Pages')} ${num(r)}–${num(l)}`;
    layer.innerHTML=''; MQ.sig='';
    [[R_,r],[L_,l]].forEach(([im,k])=>{ im.alt=`${L('صفحة','Page')} ${num(k)}`; url(k).then(u=>{ if(right()===r&&document.contains(im)) im.src=u; }).catch(()=>{ toast(T('err')); }); });
    draw(); };
  const step=d=>show(right()+2*d,true);
  window.__printedReciteDraw=draw;
  window.__printedFollow=(sr,v)=>{ if(cur.r!=='spread'||!window.MUSHAF_META) return; const q=mqPage(W?'warsh':'new',sr,v); if(q&&q!==right()&&q!==right()+1&&mqMayTurn()){ MQ.auto=1; try{ show(q); }finally{ MQ.auto=0; } } };
  $('[data-back]',el).onclick=()=>back();
  $('[data-nx]',el).onclick=()=>step(1);
  $('[data-pv]',el).onclick=()=>step(-1);
  $('[data-one]',el).onclick=()=>{ S.spread=false; save(); single(right()); };
  $('[data-play]',el).onclick=()=>{ meta().then(()=>{ if(mpHere()) return mpToggle(); const vs=pageVerses(right()); if(!vs.length) return toast(T('err')); mpOpen(vs,0,{cont:'page'}); }); };
  /* swiping right brings the next pages, as in a right-to-left book */
  /* holding an ayah opens the same actions as on the single page: tafsir, bookmark, share, listen */
  let x0=null,y0=0,hold=0;
  const ayahAt=(x,y)=>{ const im=[R_,L_].find(i=>{ const q=i.getBoundingClientRect(); return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom; }); if(!im) return; const n=im===R_?right():right()+1, kind=K0;
    Promise.all([meta(),HP||TJ?geomLoad(kind).catch(()=>{}):0]).then(()=>{ if(cur.r!=='spread') return; const h=mqHit(kind,n,im,x,y); if(!h) return; posSet(h.s,h.v,mMeta.riw,n); ayahSheet(h.s,h.v,{press:{kind,img:im,page:()=>n},fromPrinted:true,pg:n,copyId}); }); };
  st.onpointerdown=e=>{ x0=e.clientX; y0=e.clientY; clearTimeout(hold); hold=setTimeout(()=>{ if(x0==null) return; x0=null; hapt(10); ayahAt(e.clientX,e.clientY); },450); };
  st.onpointermove=e=>{ if(x0!=null&&(Math.abs(e.clientX-x0)>14||Math.abs(e.clientY-y0)>14)) clearTimeout(hold); };
  st.onpointerup=e=>{ clearTimeout(hold); if(x0==null) return; const dx=e.clientX-x0; x0=null; if(Math.abs(dx)>50) step(dx>0?1:-1); else if(Math.abs(dx)<12&&Math.abs(e.clientY-y0)<12) __qbToggle(); };
  st.onpointercancel=()=>{ clearTimeout(hold); x0=null; }; st.oncontextmenu=e=>{ e.preventDefault(); clearTimeout(hold); x0=null; ayahAt(e.clientX,e.clientY); };
  document.onkeydown=e=>{ if(cur.r!=='spread') return; if(e.key==='ArrowLeft') step(1); else if(e.key==='ArrowRight') step(-1); };
  window.onresize=()=>{ if(cur.r!=='spread') return; if(!spreadFits()) single(right()); else { MQ.sig=''; draw(); } };
  Promise.all([meta(),ensureQuran().catch(()=>{})]).then(()=>{ if(cur.r==='spread'&&el.isConnected) show(pg); });
};
SCREENS.greet=(el,p)=>{ const O0=[['fitr',L('عيد الفطر','Eid al-Fitr'),'عيد مبارك','تقبّل الله منّا ومنكم'],['adha',L('عيد الأضحى','Eid al-Adha'),'عيد أضحى مبارك','تقبّل الله منّا ومنكم'],['ramadan',L('رمضان','Ramadan'),'رمضان مبارك','أعاده الله علينا وعليكم بالخير'],['jumuah',L('الجمعة','Jumuʿah'),'جمعة مباركة','نسأل الله أن يتقبّل منا ومنكم']]; const O=SEASONS.map(z=>{ const o=O0.find(x=>x[0]===z[0]); return [z[0],L(z[1],z[2]),z[1],o?o[3]:'']; });
  const k=p.k||seasonNow()||'fitr', o=O.find(x=>x[0]===k), name=p.n||'', WL=gWishes(k), wi=(p.b||0)%Math.max(1,WL.length), wish=!ENT()?'':(WL[wi]||''), GA=p.m&&artOf(S.art), GIM=GA?Object.assign(new Image(),{src:GA.src}):null;
  el.innerHTML=`<div class="scr">${title(L('بطاقات التهنئة','Greeting cards'))}<div class="chips" style="flex-wrap:wrap">${O.map(x=>`<button class="chip ${x[0]===k?'on':''}" data-k="${x[0]}">${x[1]}</button>`).join('')}</div>
   <canvas data-cv width="1080" height="1080" role="img" aria-label="${L('معاينة بطاقة التهنئة','Greeting card preview')}" style="width:100%;border-radius:1rem;margin:.5rem 0;background:#0B2A22"></canvas><p class="note" data-greet-loading role="status" style="margin:0 0 .5rem">${L('جارٍ تجهيز المعاينة…','Preparing the preview…')}</p><input class="field" data-to placeholder="${L('إلى: اسمه (اختياري)','To: their name (optional)')}" value="${esc(p.to||'')}" maxlength="30" style="margin-bottom:8px"><input class="field" data-n placeholder="${L('من: اسمك (اختياري)','From: your name (optional)')}" value="${esc(name)}" maxlength="30">
   <div class="chips" style="margin-top:8px;flex-wrap:wrap">${S.lang!=='ar'&&WL.length>1?`<button class="chip" data-bl>${ic('sparkle',14)} ${L('دعاء آخر','Another wish')}</button>`:''}<button class="chip ${p.m?'on':''}" data-mp>${p.m?'✓ ':''}${L('صورة المسجد خلفها','Mosque picture behind')}</button></div>${wish?`<p class="note" style="margin-top:6px">${T('draft')}</p>`:''}
   <div class="grid2" style="margin-top:10px"><button class="btn" data-sh>${ic('image',16)} ${T('share')}</button><button class="btn s2" data-dl>${L('تنزيل','Download')}</button></div></div>`;
  const cv=$('[data-cv]',el), x=cv.getContext('2d'), draw=()=>{ if(GIM&&GIM.complete&&GIM.naturalWidth){ const sc=Math.max(1080/GIM.width,1080/GIM.height); x.drawImage(GIM,(1080-GIM.width*sc)/2,(1080-GIM.height*sc)/2,GIM.width*sc,GIM.height*sc); } else tplDraw(x,k,1080,1080); const sh=x.createLinearGradient(0,0,0,1080); sh.addColorStop(0,'rgba(5,8,20,.55)'); sh.addColorStop(.6,'rgba(5,8,20,.25)'); sh.addColorStop(1,'rgba(5,8,20,.5)'); x.fillStyle=sh; x.fillRect(0,0,1080,1080);
    x.strokeStyle='#c9a54a'; x.lineWidth=10; x.strokeRect(50,50,980,980); x.lineWidth=3; x.strokeRect(78,78,924,924);
    
    x.textAlign='center'; x.direction='rtl'; x.fillStyle='#e9cf86'; x.font='bold 120px Amiri, "Noto Naskh Arabic", serif'; x.shadowColor='rgba(0,0,0,.6)'; x.shadowBlur=16; let fz=120; while(fz>56){ x.font='bold '+fz+'px Amiri, "Noto Naskh Arabic", serif'; if(x.measureText(o[2]).width<900) break; fz-=8; } x.fillText(o[2],540,330); x.font='56px Amiri, "Noto Naskh Arabic", serif'; x.fillStyle='#f3e6c4'; if(o[3]) x.fillText(o[3],540,440);
    if(wish){ x.direction='ltr'; x.font='500 38px Manrope, sans-serif'; x.fillStyle='#fffaf0'; const ws=wish.split(/\s+/), WLs=[]; let ln=''; for(const w2 of ws){ const t2=ln?ln+' '+w2:w2; if(x.measureText(t2).width>840&&ln){ WLs.push(ln); ln=w2; } else ln=t2; } if(ln) WLs.push(ln); WLs.slice(0,5).forEach((l2,i2)=>x.fillText(l2,540,550+i2*54)); x.direction='rtl'; }
    const n=$('[data-n]',el).value.trim(), to=$('[data-to]',el).value.trim(); if(to){ x.font='46px Amiri, serif'; x.fillStyle='#f3e6c4'; x.fillText(to,540,190); } if(n){ x.font='40px Amiri, serif'; x.fillStyle='#e9cf86aa'; x.fillText(n,540,880); } x.font='26px sans-serif'; x.fillStyle='#e9cf8666'; x.fillText('أثر طيّب · Athar Tayyib',540,980); };
  draw(); (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{ draw(); const ln=$('[data-greet-loading]',el); if(ln) ln.remove(); }); el.oninput=draw; if(GIM) GIM.onload=()=>draw();
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b||!$('[data-n]',el)) return; const keep={k,n:$('[data-n]',el).value,to:$('[data-to]',el).value,b:p.b||0,m:!!p.m};
    if(b.dataset.k){ cur.p={...keep,k:b.dataset.k,b:0}; return render(); } if('bl' in b.dataset){ cur.p={...keep,b:(p.b||0)+1}; return render(); } if('mp' in b.dataset){ cur.p={...keep,m:!p.m}; return render(); }
    if('dl' in b.dataset){ const a=document.createElement('a'); a.href=cv.toDataURL('image/png'); a.download='athar-'+k+'.png'; a.click(); }
    if('sh' in b.dataset) cv.toBlob(bl=>{ const f=new File([bl],'athar-'+k+'.png',{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})) navigator.share({files:[f]}).catch(()=>{}); else { const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=f.name; a.click(); } }); }; };
SCREENS.gvideo=el=>{ const st=el._v=el._v||{cat:0,s:1,a:1,b:3,fmt:'916'}; const CATS=[L('آية اليوم','Verse of the day'),L('مقدمة سورة','Surah introduction'),L('دعاء','Dua'),L('رمضان','Ramadan'),L('رقية','Ruqyah'),L('قبل النوم','Before sleep')], n=D[st.s-1][4].length; st.b=Math.min(st.b,n); st.a=Math.min(st.a,st.b);
  const V=S.gvids=S.gvids||[];
  el.innerHTML=`<div class="scr">${title(L('مقاطعي','My generations'),L('فيديو للآيات بتلاوتها، بلا موسيقى','A verse video with its recitation, no music'))}
   <div class="card"><div class="chips" style="flex-wrap:wrap">${CATS.map((c,i)=>`<button class="chip ${st.cat===i?'on':''}" data-ct="${i}">${c}</button>`).join('')}</div>
    <select class="field" data-s style="margin:8px 0">${D.map((x,i)=>`<option value="${i+1}" ${st.s===i+1?'selected':''}>${num(i+1)}. ${esc(x[1])}</option>`).join('')}</select>
    <div class="grid2"><label>${L('من آية','From ayah')}<input class="field" type="number" min="1" max="${n}" value="${st.a}" data-a></label><label>${L('إلى آية','To ayah')}<input class="field" type="number" min="1" max="${n}" value="${st.b}" data-b></label></div>
    <div class="chips" style="margin-top:8px"><button class="chip ${st.fmt==='916'?'on':''}" data-fm="916">9:16</button><button class="chip ${st.fmt==='11'?'on':''}" data-fm="11">1:1</button></div></div>
   <canvas data-cv width="720" height="${st.fmt==='916'?1280:720}" style="width:${st.fmt==='916'?'60%':'100%'};display:block;margin:0 auto 10px;border-radius:14px"></canvas>
   <button class="btn w" data-mk>${ic('image',18)} ${L('أنشئ الفيديو','Create the video')}</button><p class="note" data-st></p>
   ${V.length?`<div class="eyebrow" style="margin:12px 4px 6px">${L('مقاطعك','Your videos')}</div>${V.map((x,i)=>`<div class="card set-row"><span class="grow"><b>${esc(SNM(D[x.s-1]))} ${num(x.a)}–${num(x.b)}</b><span class="note">${new Date(x.at).toLocaleDateString(LOC())} · ${L('محفوظ في التنزيلات','saved to downloads')}</span></span><button class="ib" data-del="${i}">✕</button></div>`).join('')}`:''}</div>`;
  const cv=$('[data-cv]',el), x=cv.getContext('2d'), W=cv.width, Hh=cv.height;
  const draw=v=>{ const g=x.createLinearGradient(0,0,0,Hh); g.addColorStop(0,'#13243f'); g.addColorStop(1,'#0b1527'); x.fillStyle=g; x.fillRect(0,0,W,Hh); x.strokeStyle='#c9a54a'; x.lineWidth=6; x.strokeRect(24,24,W-48,Hh-48);
    x.textAlign='center'; x.direction='rtl'; x.fillStyle='#e9cf86'; x.font='bold 30px Amiri, serif'; x.fillText(CATS[st.cat],W/2,90); x.font='40px Amiri, serif'; x.fillText(SNM(D[st.s-1]),W/2,150);
    const t=D[st.s-1][4][(v||st.a)-1][0]+' ﴿'+arN(v||st.a)+'﴾'; x.fillStyle='#f3e6c4'; x.font='44px Amiri, "Noto Naskh Arabic", serif'; const words=t.split(' '), lines=[]; let ln=''; words.forEach(w=>{ const tt=ln?ln+' '+w:w; if(x.measureText(tt).width>W-110){ lines.push(ln); ln=w; } else ln=tt; }); lines.push(ln);
    const y0=Hh/2-lines.length*36; lines.forEach((l,i)=>x.fillText(l,W/2,y0+i*72)); x.font='22px sans-serif'; x.fillStyle='#e9cf8699'; x.fillText(`${SNM(D[st.s-1])} ${st.s}:${v||st.a} · أثر طيّب · Athar Tayyib`,W/2,Hh-60); };
  (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>draw());
  el.onchange=e=>{ if(e.target.matches('[data-s]')){ st.s=+e.target.value; st.a=1; st.b=Math.min(3,D[st.s-1][4].length); return render(); } if(e.target.matches('[data-a],[data-b]')){ st.a=Math.max(1,+$('[data-a]',el).value|0); st.b=Math.max(st.a,+$('[data-b]',el).value|0); draw(); } };
  el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.ct){ st.cat=+b.dataset.ct; return render(); } if(b.dataset.fm){ st.fmt=b.dataset.fm; return render(); } if(b.dataset.del){ V.splice(+b.dataset.del,1); save(); return render(); }
    if('mk' in b.dataset){ const msg=$('[data-st]',el); if(!cv.captureStream||!window.MediaRecorder) return toast(L('هذا المتصفح لا يدعم إنشاء الفيديو','This browser cannot make videos'));
      b.disabled=true; const vs=cv.captureStream(30); let C2,dest; try{ C2=new (window.AudioContext||window.webkitAudioContext)(); dest=C2.createMediaStreamDestination(); }catch(_){}
      const stream=new MediaStream([...vs.getVideoTracks(),...(dest?dest.stream.getAudioTracks():[])]); const rec=new MediaRecorder(stream,{mimeType:MediaRecorder.isTypeSupported('video/mp4')?'video/mp4':'video/webm'}); const chunks=[]; rec.ondataavailable=ev=>chunks.push(ev.data); rec.start();
      for(let v=st.a;v<=st.b;v++){ draw(v); msg.textContent=L(`جارٍ التسجيل: آية ${num(v)}`,`Recording ayah ${v}`); await new Promise(res=>{ audioSrc(st.s,v).then(u=>{ const a=new Audio(); a.crossOrigin='anonymous'; a.src=u; try{ if(C2){ const s2=C2.createMediaElementSource(a); s2.connect(dest); s2.connect(C2.destination); } }catch(_){} a.onended=res; a.onerror=()=>setTimeout(res,3000); a.play().catch(()=>setTimeout(res,3000)); }).catch(()=>setTimeout(res,3000)); }); }
      rec.onstop=()=>{ const bl=new Blob(chunks,{type:rec.mimeType}), A2=document.createElement('a'); A2.href=URL.createObjectURL(bl); A2.download=`athar-${st.s}-${st.a}-${st.b}.${rec.mimeType.includes('mp4')?'mp4':'webm'}`; A2.click(); V.unshift({s:st.s,a:st.a,b:st.b,at:Date.now()}); save(); msg.textContent=L('تم حفظ الفيديو','Video saved'); b.disabled=false; if(el.isConnected) setTimeout(render,600); }; rec.stop(); } }; };
SCREENS.widgets=(el)=>{
  const STORE='athar.widgets.v1';
  const loadCfg=()=>{ try{ return JSON.parse(localStorage.getItem(STORE)||'{}')||{}; }catch(e){ return {}; } };
  const saveCfg=c=>{ try{ localStorage.setItem(STORE,JSON.stringify(c)); }catch(e){} };
  const DEFAULT_ORDER=['wudu','walk','pray','quran','tasbih'];
  const cfg=Object.assign({
    size:'medium', stackIdx:0, stackPaused:false,
    order:DEFAULT_ORDER.slice(), disabled:[],
    wuduSteps:[false,false,false,false], wuduAt:'',
    tasbihCount:0, tasbihPhase:0,
    duaCount:0, ayahReveal:false,
    riyadAmin:false, riyadSaved:false,
    ramFastToday:false, activeRem:''
  },loadCfg());
  if(!Array.isArray(cfg.order)||!cfg.order.length) cfg.order=DEFAULT_ORDER.slice();
  if(!Array.isArray(cfg.disabled)) cfg.disabled=[];
  if(!Array.isArray(cfg.wuduSteps)||cfg.wuduSteps.length!==4) cfg.wuduSteps=[false,false,false,false];

  const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prayers=['fajr','dhuhr','asr','maghrib','isha'];
  const pLabels={fajr:L('الفجر','Fajr'),dhuhr:L('الظهر','Dhuhr'),asr:L('العصر','Asr'),maghrib:L('المغرب','Maghrib'),isha:L('العشاء','Isha')};
  const AYAH_POOL=[
    {ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا',en:'Indeed, with hardship comes ease.',src:L('سورة الشرح 94:6','Quran 94:6')},
    {ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',en:'Unquestionably, by the remembrance of Allah hearts are assured.',src:L('سورة الرعد 13:28','Quran 13:28')},
    {ar:'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',en:'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',src:L('سورة البقرة 2:152','Quran 2:152')},
    {ar:'وَقُل رَّبِّ زِدْنِي عِلْمًا',en:'And say, "My Lord, increase me in knowledge."',src:L('سورة طه 20:114','Quran 20:114')},
    {ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',en:'Sufficient for us is Allah, and He is the best Disposer of affairs.',src:L('سورة آل عمران 3:173','Quran 3:173')},
    {ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً',en:'Our Lord, give us in this world that which is good and in the Hereafter that which is good.',src:L('سورة البقرة 2:201','Quran 2:201')},
    {ar:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',en:'Allah does not charge a soul except with that within its capacity.',src:L('سورة البقرة 2:286','Quran 2:286')}
  ];
  const tasPhases=[L('سبحان الله','SubhanAllah'),L('الحمد لله','Alhamdulillah'),L('الله أكبر','Allahu Akbar')];
  let stackTimer=null, compassBound=false, stackInteracting=false;
  let dk='', now=new Date(), isFri=false, st=null, curPair=null, nextPair=null, curKey=null, curDate=null, nextKey=null, nextDate=null, nextName='', nextTimeStr='', nextCdStr='', minsToNext=null, minsSinceCur=null, iqSt=null, activeIqKey=null, iqOff=null, hijriTxt='', ram=null, isRam=false, ramPrep=false, suhIft=null, ramYear=now.getFullYear(), ramFastDone=false, trkDay={}, doneCount=0, khPages=0, khPct=0, tasDay=0, streak=0, hasLoc=false, qDeg=null, wxTxt='', lastAyah=null, ayahOfDay=AYAH_POOL[Math.abs(Math.floor((now-new Date(now.getFullYear(),0,0))/864e5))%AYAH_POOL.length], riyadPost=null, stackItems=[];
  const autoPhase=()=>{
    if(iqSt&&(iqSt.state==='adhan'||iqSt.state==='iqamah')) return 'pray';
    if(minsToNext!=null&&minsToNext<=15&&minsToNext>10) return 'wudu';
    if(minsToNext!=null&&minsToNext<=10&&minsToNext>=0) return 'walk';
    if(minsSinceCur!=null&&iqOff!=null){
      if(minsSinceCur>=0&&minsSinceCur<=iqOff+10) return 'pray';
      if(minsSinceCur>iqOff+10&&minsSinceCur<=iqOff+25) return 'quran';
    }
    return 'tasbih';
  };
  const refreshLive=()=>{
    now=new Date();
    dk=typeof dayKey==='function'?dayKey(now):now.toISOString().slice(0,10);
    if(cfg.wuduDate!==dk){ cfg.wuduSteps=[false,false,false,false]; cfg.wuduAt=''; cfg.wuduIso=''; cfg.wuduDate=dk; saveCfg(cfg); }
    isFri=now.getDay()===5;
    st=(typeof pstate==='function')?pstate():null;
    curPair=st&&Array.isArray(st.cur)?st.cur:null;
    nextPair=st&&Array.isArray(st.next)?st.next:null;
    curKey=curPair?curPair[0]:null; curDate=curPair?curPair[1]:null;
    nextKey=nextPair?nextPair[0]:null; nextDate=nextPair?nextPair[1]:null;
    nextName=nextKey?(typeof T==='function'?T(nextKey):nextKey):'';
    nextTimeStr=nextDate?(typeof hm==='function'?hm(nextDate):nextDate.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})):'';
    nextCdStr=nextDate?(typeof cd==='function'?cd(nextDate):`${Math.max(0,Math.round((+nextDate-Date.now())/6e4))}m`):'';
    minsToNext=nextDate?Math.round((+nextDate-Date.now())/6e4):null;
    minsSinceCur=curDate?Math.round((Date.now()-+curDate)/6e4):null;
    iqSt=(typeof iqamahState==='function')?iqamahState():null;
    activeIqKey=curKey||nextKey;
    iqOff=(activeIqKey&&typeof iqamahOffFor==='function')?iqamahOffFor(activeIqKey):null;
    hijriTxt=(typeof window.hijri==='function')?window.hijri(now):(typeof hijri==='function'?hijri(now):'');
    ram=(typeof ramSt==='function')?ramSt(now):null;
    isRam=!!(ram&&ram.active);
    ramPrep=!!(ram&&ram.prep);
    suhIft=(isRam&&typeof ramSuhIft==='function')?ramSuhIft(now):null;
    ramYear=(ram&&ram.y)||now.getFullYear();
    ramFastDone=!!((S.fastLog&&S.fastLog[ramYear]&&S.fastLog[ramYear][dk])||(cfg.ramFastDate===dk&&cfg.ramFastToday));
    trkDay=(S.trk&&S.trk[dk])||{};
    doneCount=prayers.filter(k=>trkDay[k]).length;
    khPages=(S.kh&&S.kh.on)?Math.min(604,Math.max(0,+S.kh.pos||0)):0;
    khPct=Math.round(Math.min(100,khPages*100/604));
    tasDay=(S.tasDay&&S.tasDay[dk])||0;
    streak=(()=>{ let n=0; const d=new Date(now); for(let i=0;i<365;i++){ const k=typeof dayKey==='function'?dayKey(d):d.toISOString().slice(0,10); if(S.exc&&S.exc[k]){ d.setDate(d.getDate()-1); continue; } const t=(S.trk||{})[k]||{}; if(prayers.some(x=>t[x])){ n++; d.setDate(d.getDate()-1); } else break; } return n; })();
    hasLoc=!!(S.loc&&typeof S.loc.lat==='number'&&typeof S.loc.lng==='number');
    qDeg=(hasLoc&&typeof qiblaDeg==='function')?Math.round(qiblaDeg()):null;
    const wxCur=S.wx&&S.wx.cur;
    const wxFresh=!!(wxCur&&S.wx.at&&Date.now()-S.wx.at<3*3600e3&&wxCur.temperature_2m!=null);
    wxTxt=wxFresh?`${Math.round(wxCur.temperature_2m)}°C · Open-Meteo`:'';
    lastAyah=S.last&&S.last.s?{s:+S.last.s,v:+S.last.v||1}:null;
    const doy=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
    ayahOfDay=AYAH_POOL[Math.abs(doy)%AYAH_POOL.length];
    riyadPost=(typeof ryPosts==='function'&&ryPosts().length)?ryPosts()[0]:null;
    stackItems=[
      {id:'next',label:L('الصلاة القادمة','Next Prayer'),val:nextName?`${nextName}${nextTimeStr?' · '+nextTimeStr:''}${nextCdStr?' ('+nextCdStr+')':''}`:L('اضبط الموقع لعرض المواقيت','Set location for times'),go:'salah'},
      {id:'phase',label:L('المرحلة الحالية','Current Phase'),val:({wudu:L('وضوء (-15د)','Wudu (-15m)'),walk:L('مشي للمسجد (-10د)','Walk to masjid (-10m)'),pray:L('الأذان / الإقامة','Adhan / Iqama'),quran:L('قراءة القرآن','Reading Qur’an'),tasbih:L('التسبيح بعد الصلاة','Post-prayer Tasbih')})[autoPhase()],go:'widgets'},
      ...(isFri?[{id:'fri',label:L('تذكير الجمعة','Friday Reminder'),val:L('سورة الكهف والصدقة والصلاة على النبي ﷺ','Surah Al-Kahf, charity & salawat'),go:'adhkar'}]:[]),
      ...(isRam?[{id:'ram',label:L('رمضان','Ramadan'),val:suhIft&&suhIft.next?`${suhIft.next.k==='suh'?L('السحور','Suhoor'):L('الإفطار','Iftar')} · ${typeof hm==='function'?hm(suhIft.next.at):''}`:L('متابعة السحور والإفطار والصيام','Suhoor, iftar & fast check'),go:'ramadan'}]:[])
    ];
  };

  const silSvg=k=>{
    const svgs={
      wudu:`<svg class="wg-sil" viewBox="0 0 64 40" role="img" aria-label="${L('رمز الوضوء وقطرات الماء','Wudu and water droplets silhouette')}"><path d="M12 28c6-10 14-10 20 0M44 10c4 6 6 10 6 14a6 6 0 1 1-12 0c0-4 2-8 6-14z" fill="currentColor" opacity=".82"/></svg>`,
      walk:`<svg class="wg-sil" viewBox="0 0 64 40" role="img" aria-label="${L('رمز المشي إلى المسجد','Walking to masjid silhouette')}"><path d="M8 34h48M40 34V18l8-6 8 6v16M48 6v4M18 14a3 3 0 1 1 0 .01M18 17l-4 9m4-9 5 7m-5-1-3 11m3-11 4 11" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
      pray:`<svg class="wg-sil" viewBox="0 0 64 40" role="img" aria-label="${L('رمز هيئات الصلاة','Prayer posture silhouettes')}"><circle cx="14" cy="10" r="3" fill="currentColor"/><path d="M14 14v12l-3 8m3-8 3 8M30 16a3 3 0 1 1 0 .01M30 19h8l2 15M52 28c-4 0-6-3-6-6s3 0 6 2 5 6 2 8H44" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
      quran:`<svg class="wg-sil" viewBox="0 0 64 40" role="img" aria-label="${L('رمز مصحف مفتوح','Open mushaf silhouette')}"><path d="M8 12c8-3 16-1 24 4 8-5 16-7 24-4v20c-8-3-16-1-24 4-8-5-16-7-24-4z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M32 16v20" stroke="currentColor" stroke-width="2"/></svg>`,
      tasbih:`<svg class="wg-sil" viewBox="0 0 64 40" role="img" aria-label="${L('رمز مسبحة التسبيح','Tasbih beads silhouette')}"><circle cx="32" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 5"/></svg>`
    };
    return svgs[k]||'';
  };



  const remMeta={
    wudu:{title:L('الوضوء (-15 دقيقة)','Wudu (-15 min)'),sub:L('قائمة خطوات + ملاحظة توفير الماء','Checklist + water-saving note'),go:'adhkar'},
    walk:{title:L('المشي للمسجد (-10 دقائق)','Walking to masjid (-10 min)'),sub:L('دعاء الخروج والمسافة','Leaving-home du‘a & distance'),go:'adhkar'},
    pray:{title:L('الصلاة عند الأذان / الإقامة','Praying at adhan / iqama'),sub:L('هيئات الصلاة + الصامت + التتبع','Postures + silent mode + tracker'),go:'salah'},
    quran:{title:L('قراءة القرآن بعد الصلاة','Reading Qur’an after prayer'),sub:L('متابعة الورد أو آخر آية','Continue wird or last ayah'),go:lastAyah?'reader':'quran'},
    tasbih:{title:L('التسبيح بعد الصلاة','Tasbih after prayer'),sub:L('33 / 33 / 33 حلقة متدرجة','33 / 33 / 33 phased tap circle'),go:'tasbih'}
  };

  const renderRemBody=k=>{
    if(k==='wudu'){
      const steps=[L('النية والتسمية','Intention & Bismillah'),L('غسل الكفين والمضمضة والاستنشاق','Hands, rinse mouth & nose'),L('غسل الوجه والذراعين','Face & arms'),L('مسح الرأس وغسل القدمين','Wipe head & wash feet')];
      return `<div class="wg-steps">${steps.map((t,i)=>`<button type="button" class="chip ${cfg.wuduSteps[i]?'on':''}" data-wg-wstep="${i}" style="min-height:44px;justify-content:flex-start">${cfg.wuduSteps[i]?'✓ ':'○ '}${t}</button>`).join('')}</div>
        <p class="note" style="margin:6px 0">${L('حافظ على الماء ولو كنت على نهر جارٍ.','Save water even by a flowing river.')}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-wg-wudu style="min-height:44px">${L('تأكيد الوضوء','Mark wudu done')}</button>${cfg.wuduAt?`<span class="note" aria-live="polite">${L('آخر وضوء:','Last wudu:')} ${esc(cfg.wuduAt)}</span>`:`<span class="note">${L('لم يُسجّل اليوم','Not logged yet')}</span>`}</div>`;
    }
    if(k==='walk'){
      const hasMosque=!!(S.mosque&&S.mosque.dist);
      return `<p class="note" style="margin:4px 0">${L('دعاء الخروج من المنزل (راجع حصن المسلم/الأذكار الموثّقة).','Dua when leaving home (open sourced adhkar).')}</p>
        <p class="note" style="margin:4px 0">${hasMosque?`${L('المسافة:','Distance:')} ${esc(String(S.mosque.dist))}`:L('المسافة / وقت المغادرة غير مضبوطين — أضفهما من الإعدادات.','Distance / leave-by not set — configure in settings.')}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn s2 sm" data-goto="adhkar" style="min-height:44px">${L('فتح الأذكار','Open Adhkar')}</button><button type="button" class="btn s2 sm" data-goto="settings" style="min-height:44px">${L('إعداد الموقع/المسجد','Setup location/mosque')}</button></div>`;
    }
    if(k==='pray'){
      const iqama=iqOff!=null?`${num(iqOff)} ${L('د بعد الأذان (تقدير/إعداد التطبيق — غير مؤكد من المسجد)','min after adhan (app estimate/setting — not mosque-confirmed)')}`:L('غير مضبوط','Not set');
      return `<p class="note" style="margin:4px 0">${L('تذكير: فعّل الوضع الصامت قبل الدخول في الصلاة.','Reminder: switch phone to silent mode before prayer.')} · ${L('الإقامة:','Iqama:')} <b>${iqama}</b></p>
        <div class="row" style="gap:6px;flex-wrap:wrap">${prayers.map(p=>`<button type="button" class="chip ${trkDay[p]?'on':''}" data-wg-ptick="${p}" style="min-height:44px">${trkDay[p]?'✓ ':''}${pLabels[p]}</button>`).join('')}</div>`;
    }
    if(k==='quran'){
      return `<p class="note" style="margin:4px 0">${khPages?`${L('الختمة:','Khatmah:')} ${num(khPages)}/604 (${num(khPct)}%)`:L('لا توجد ختمة نشطة — ابدأ وردك من صفحة القرآن.','No active khatmah — start your wird in Qur’an.')}${lastAyah?` · ${L('آخر آية:','Last ayah:')} ${num(lastAyah.s)}:${num(lastAyah.v)}`:''}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-goto="${lastAyah?'reader':'quran'}" ${lastAyah?`data-p='{"s":${lastAyah.s},"v":${lastAyah.v}}'`:''} style="min-height:44px">${L('متابعة القراءة','Continue reading')}</button><button type="button" class="btn s2 sm" data-goto="khatmah" style="min-height:44px">${L('الختمة','Khatmah')}</button></div>`;
    }
    return `<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">
      <button type="button" class="wg-tap-circle" data-wg-tas aria-label="${L('تسبيح','Tap tasbih')} ${esc(tasPhases[cfg.tasbihPhase])}"><span class="wg-tas-num">${num(cfg.tasbihCount)}/33</span><span class="note">${esc(tasPhases[cfg.tasbihPhase])}</span></button>
      <div><button type="button" class="btn s2 sm" data-wg-tas-rst style="min-height:44px">${L('إعادة ضبط','Reset')}</button><p class="note" style="margin-top:6px">${L('تسبيح اليوم:','Today total:')} ${num(tasDay)}</p></div>
    </div>`;
  };

  const draw=()=>{
    refreshLive();
    const si=cfg.stackIdx%stackItems.length;
    const sItem=stackItems[si];
    const visibleOrder=cfg.order.filter(k=>!cfg.disabled.includes(k));
    const wantRem=cfg.activeRem||autoPhase();
    const activeRem=visibleOrder.includes(wantRem)?wantRem:(visibleOrder[0]||'');
    const ringDash=Math.round((khPct/100)*188.5);
    const fmtTime=d=>d?(typeof hm==='function'?hm(d):new Date(d).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})):'';
    const ramText=isRam?(suhIft?`${L('السحور:','Suhoor:')} ${fmtTime(suhIft.suh)} · ${L('الإفطار:','Iftar:')} ${fmtTime(suhIft.ift)}${suhIft.next?` · ${L('القادم:','Next:')} ${suhIft.next.k==='suh'?L('السحور','Suhoor'):L('الإفطار','Iftar')} (${typeof cd==='function'?cd(suhIft.next.at):fmtTime(suhIft.next.at)})`:''}`:L('رمضان نشط — تابع الصيام اليوم','Ramadan active — tick today’s fast')):(ramPrep&&ram.toGo!=null?`${L('متبقي على رمضان:','Ramadan in:')} ${num(ram.toGo)} ${L('يوم','days')}`:L('ليس رمضان الآن — يظهر العد التنازلي تلقائياً عند دخول الشهر.','Not currently Ramadan — countdown activates when the month begins.'));
    const wContract=getWidgetState(new Date(),(S.loc&&typeof S.loc.lat==='number')?{lat:S.loc.lat,lng:S.loc.lng,tz:Intl.DateTimeFormat().resolvedOptions().timeZone}:null,{method:S.method,asrHanafi:!!S.asrHanafi,highLat:S.highLat||'',iqamahOffsets:S.iqamahOff||{},hijriOff:S.hijriOff||0});
    const wContractLine=wContract.locationSet&&wContract.nextPrayer?`${L('الصلاة القادمة','Next prayer')}: ${T(wContract.nextPrayer.id)} · ${num(wContract.nextPrayer.countdownMin)} ${L('د','min')} (${L('آية اليوم','Ayah of day')} ${num(wContract.ayahOfDay.s)}:${num(wContract.ayahOfDay.v)})`:`${L('اختر مدينتك لعرض أوقات الصلاة','Choose your city to see prayer times')} · ${L('آية اليوم','Ayah of day')} ${num(wContract.ayahOfDay.s)}:${num(wContract.ayahOfDay.v)}`;
    /* one ayah of the day for the whole page: the widget contract picks it, the cards below show the same verse */
    { const A0=wContract.ayahOfDay; const vv=(A0&&typeof D!=='undefined'&&D&&D[A0.s-1]&&D[A0.s-1][4])?D[A0.s-1][4][A0.v-1]:null; if(vv&&vv[0]){ const tr=(typeof window.trText==='function')?window.trText(A0.s,A0.v):''; ayahOfDay={ar:vv[0],en:tr||(Array.isArray(vv)&&typeof vv[1]==='string'&&/[a-z]/i.test(vv[1])?vv[1]:''),src:`${SNM(D[A0.s-1])} ${num(A0.s)}:${num(A0.v)}`}; } }
    /* 3.39.45: a mock home screen where each size shows different content, the way real widgets do (report P1-9/11) */
    const wgHome=()=>{
      const hmx=ms=>ms!=null?(typeof hm==='function'?hm(new Date(ms)):new Date(ms).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})):'';
      const NP=wContract.nextPrayer, npName=NP?T(NP.id):'', npTime=NP?hmx(NP.atMs):'', npCd=NP?(typeof cd==='function'?cd(new Date(NP.atMs)):''):'';
      const five=(wContract.prayers||[]).filter(x=>prayers.includes(x.id)&&x.atMs!=null);
      const A=wContract.ayahOfDay, AV=(A&&typeof D!=='undefined'&&D&&D[A.s-1]&&D[A.s-1][4]&&D[A.s-1][4][A.v-1])?D[A.s-1][4][A.v-1][0]:'';
      const aTxt=AV||(ayahOfDay&&ayahOfDay.ar)||'', aRef=AV?`${esc(SNM(D[A.s-1]))} ${num(A.s)}:${num(A.v)}`:esc((ayahOfDay&&ayahOfDay.src)||'');
      const noLoc=!wContract.locationSet;
      const prayerSmall=`<button type="button" class="hw hw-s" data-goto="${noLoc?'place':'salah'}"><span class="hw-k">${ic('mosque',14)} ${L('الصلاة القادمة','Next prayer')}</span>${noLoc?`<b class="hw-big" style="font-size:18px">${L('حدّد مدينتك','Set your city')}</b>`:`<b class="hw-big">${esc(npName)}</b><span class="hw-t">${esc(npTime)}</span><span class="hw-sub">${esc(npCd)}</span>`}</button>`;
      const ayahSmall=`<button type="button" class="hw hw-s hw-ayah" data-goto="${A?'reader':'quran'}" ${A?`data-p='{"s":${A.s},"v":${A.v}}'`:''}><span class="hw-k">${ic('book',14)} ${L('آية اليوم','Ayah of the day')}</span><span class="ar hw-ar">${esc(aTxt)}</span><span class="hw-sub">${aRef}</span></button>`;
      const qiblaSmall=`<button type="button" class="hw hw-s" data-goto="qibla"><span class="hw-k">${ic('compass',14)} ${L('القبلة','Qibla')}</span><span class="hw-dial" aria-hidden="true"><i style="transform:rotate(${qDeg!=null?qDeg:0}deg)"></i></span><span class="hw-sub">${qDeg!=null?`${num(qDeg)}°`:L('حدّد مدينتك','Set your city')}</span></button>`;
      const wirdSmall=`<button type="button" class="hw hw-s" data-goto="khatmah"><span class="hw-k">${ic('book',14)} ${L('الختمة','Khatmah')}</span><span class="hw-ring" style="--p:${khPct}"><b>${num(khPct)}%</b></span><span class="hw-sub">${S.kh&&S.kh.on?`${num(khPages)} / ${num(604)}`:L('ابدأ ختمة','Start one')}</span></button>`;
      const hij=hijriTxt?esc(hijriTxt):'';
      const prayerMedium=`<button type="button" class="hw hw-m" data-goto="${noLoc?'place':'salah'}"><div class="hw-col"><span class="hw-k">${hij||L('الصلاة القادمة','Next prayer')}</span>${noLoc?`<b class="hw-big" style="font-size:18px">${L('حدّد مدينتك','Set your city')}</b>`:`<b class="hw-big">${esc(npName)} <small>${esc(npTime)}</small></b><span class="hw-sub">${esc(npCd)}</span>`}</div><div class="hw-col hw-col-ar"><span class="ar hw-ar">${esc(aTxt)}</span><span class="hw-sub">${aRef}</span></div></button>`;
      const habitsMedium=`<button type="button" class="hw hw-m" data-goto="tracker"><div class="hw-col"><span class="hw-k">${L('صلوات اليوم','Prayers today')}</span><span class="hw-dots">${prayers.map(k=>`<i class="${trkDay[k]?'on':''}" title="${esc(pLabels[k])}"></i>`).join('')}</span><span class="hw-sub"><bdi dir="ltr">${num(doneCount)} / ${num(5)}</bdi></span></div><div class="hw-col"><span class="hw-k">${L('التسبيح اليوم','Tasbih today')}</span><b class="hw-big">${num(tasDay)}</b><span class="hw-sub">${S.kh&&S.kh.on?`${L('الختمة','Khatmah')} ${num(khPct)}%`:''}</span></div></button>`;
      const prayerLarge=`<button type="button" class="hw hw-l" data-goto="${noLoc?'place':'salah'}"><div class="between"><span class="hw-k">${hij}</span><span class="hw-k">${noLoc?'':esc(npCd)}</span></div>${noLoc?`<b class="hw-big" style="margin:18px 0">${L('حدّد مدينتك لعرض المواقيت','Set your city to see prayer times')}</b>`:`<ul class="hw-list">${five.map(x=>`<li class="${NP&&NP.id===x.id?'nx':''}"><span>${trkDay[x.id]?'✓ ':''}${esc(T(x.id))}</span><span>${esc(hmx(x.atMs))}</span></li>`).join('')}</ul>`}<span class="ar hw-ar hw-ar-l">${esc(aTxt)}</span><span class="hw-sub">${aRef}</span></button>`;
      const tiles=cfg.size==='small'?[prayerSmall,ayahSmall,qiblaSmall,wirdSmall]:cfg.size==='medium'?[prayerMedium,habitsMedium]:cfg.size==='large'?[prayerLarge]:[prayerLarge,habitsMedium];
      const sizes=[['small',L('صغير','Small')],['medium',L('متوسط','Medium')],['large',L('كبير','Large')],['xlarge',L('كبير جدًا','X-Large')]];
      return `<div class="card wg-preview"><div class="between" style="gap:8px;margin-bottom:10px"><b>${L('معاينة الشاشة الرئيسية','Home-screen preview')}</b></div>
        <div class="chips wg-szchips" role="group" aria-label="${L('حجم الأداة','Widget size')}">${sizes.map(([sz,lb])=>`<button type="button" class="chip ${cfg.size===sz?'on':''}" data-wg-sz="${sz}" aria-pressed="${cfg.size===sz}">${lb}</button>`).join('')}</div>
        <div class="hs hs-${esc(cfg.size)}">${tiles.join('')}</div></div>`;
    };
    el.innerHTML=`<div class="scr wg-scr" style="padding-bottom:120px">
      ${title(L('الأدوات المصغّرة','Widgets'),L('بطاقات سريعة لما تحتاجه الآن','Quick cards for what you need now'))}
      ${wgHome()}
      <div class="card wg-install">
        <details class="uh-how"><summary>${L('ضعه على شاشتك الرئيسية','Get it on your home screen')}</summary>
        <ol class="wg-steps">
          <li>${L('في آيفون: افتح أثر طيّب في Safari، ثم مشاركة، ثم «إضافة إلى الشاشة الرئيسية».','iPhone: open Athar Tayyib in Safari, tap Share, then Add to Home Screen.')}</li>
          <li>${L('في أندرويد: افتحه في Chrome، ثم ⋮، ثم «تثبيت التطبيق».','Android: open it in Chrome, tap ⋮, then Install app.')}</li>
          <li>${L('اضغط مطوّلًا على أيقونة أثر طيّب لتصل مباشرة إلى:','Long-press the Athar Tayyib icon to jump straight to:')}</li>
        </ol></details>
        <div class="wg-shortcuts">${[['today','icon-today.webp',L('اليوم','Today')],['quran','icon-quran-3d.webp',L('القرآن','Qur’an')],['salah','icon-prayers-3d.webp',L('الصلاة','Prayers')],['tasbih','icon-tasbih-3d.webp',L('التسبيح','Tasbih')],['widgets','icon-downloads-storage-3d.webp',L('الأدوات','Widgets')]].map(([r,ico,lb])=>`<button type="button" class="wg-sc" data-goto="${r}"><img src="icons3d/${ico}" alt="" width="40" height="40" loading="lazy"><span>${esc(lb)}</span></button>`).join('')}</div>
        <p class="note" style="margin:8px 0 0">${L('أدوات الشاشة الرئيسية تُضاف من تطبيق أثر طيّب على أندرويد: افتح «إضافة» ثم «شاشة الهاتف». ومن أي متصفح يمكنك وضع أيقونة أثر طيّب واختصاراتها. كل شيء يبقى على جهازك.','Home-screen widgets are added from the Athar Tayyib app on Android: open Add, then Phone home screen. From any browser you can place the Athar Tayyib icon and its shortcuts. Everything stays on your device.')}</p>
      </div>

      <div class="card">
        <div class="between" style="flex-wrap:wrap;gap:8px;margin-bottom:8px">
          <b>${L('رحلة بطاقات التذكير','Reminder-card journey')}</b>
          <span class="note">${L('المرحلة التلقائية:','Auto phase:')} ${esc(remMeta[autoPhase()].title)}</span>
        </div>
        <div class="chips" style="margin-bottom:10px" role="tablist" aria-label="${L('معاينة بطاقات التذكير','Preview reminder cards')}">
          ${cfg.order.map(k=>`<button type="button" role="tab" aria-selected="${activeRem===k}" class="chip ${activeRem===k?'on':''}" data-wg-rem="${k}" style="min-height:44px;${cfg.disabled.includes(k)?'opacity:.5;text-decoration:line-through':''}">${esc(remMeta[k].title.split(' ')[0])}</button>`).join('')}
        </div>
        ${visibleOrder.length?cfg.order.filter(k=>k===activeRem).map(k=>`<div class="wg-rem-card">
          <div class="between" style="gap:8px;align-items:center"><div><b>${esc(remMeta[k].title)}</b><div class="note">${esc(remMeta[k].sub)}</div></div>${silSvg(k)}</div>
          <div style="margin-top:8px">${renderRemBody(k)}</div>
        </div>`).join(''):`<p class="note">${L('جميع البطاقات معطّلة. فعّل إحداها من الإعدادات أدناه.','All cards are disabled. Enable one below.')}</p>`}
        <details style="margin-top:10px"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer">${L('تخصيص البطاقات (ترتيب / تفعيل)','Customize cards (reorder / toggle)')}</summary>
          <div class="wg-cfg-list">${cfg.order.map((k,i)=>`<div class="between" style="padding:6px 0;border-bottom:1px solid var(--line);gap:6px">
            <label class="row" style="gap:6px;min-height:44px"><input type="checkbox" data-wg-tog="${k}" ${cfg.disabled.includes(k)?'':'checked'}> <span>${esc(remMeta[k].title)}</span></label>
            <div class="row" style="gap:4px">
              <button type="button" class="chip" data-wg-up="${k}" ${i===0?'disabled':''} aria-label="${L('أعلى','Move up')}" style="min-height:44px;min-width:44px">↑</button>
              <button type="button" class="chip" data-wg-dn="${k}" ${i===cfg.order.length-1?'disabled':''} aria-label="${L('أسفل','Move down')}" style="min-height:44px;min-width:44px">↓</button>
            </div>
          </div>`).join('')}</div>
        </details>
      </div>

      <details class="wg-more" ${cfg.moreOpen?'open':''}><summary class="btn s2 w" style="min-height:48px;margin:4px 0 12px">${L('بطاقات أخرى: الورد، الآية، القبلة، العدّادات','More cards: wird, ayah, Qibla, counters')}</summary>
      <div class="wg-grid">
        <div class="card">
          <b>${L('حلقة الورد / الختمة','Wird / Khatmah ring')}</b>
          <div class="row" style="gap:12px;align-items:center;margin:8px 0">
            <svg width="72" height="72" viewBox="0 0 72 72" role="img" aria-label="${num(khPct)}%"><circle cx="36" cy="36" r="30" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="36" cy="36" r="30" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="${ringDash} 188.5" transform="rotate(-90 36 36)"/><text x="36" y="40" text-anchor="middle" font-size="14" fill="currentColor">${num(khPct)}%</text></svg>
            <div><div class="note">${khPages?`${num(khPages)}/604 ${L('صفحة','pages')}`:L('0 — لم تبدأ الختمة بعد','0 — no khatmah started')}</div><button type="button" class="btn s2 sm" data-goto="khatmah" style="margin-top:6px;min-height:44px">${L('فتح الختمة','Open Khatmah')}</button></div>
          </div>
        </div>

        <div class="card">
          <b>${L('آية اليوم','Ayah of the day')}</b>
          <p class="ar" style="font-size:1.25rem;line-height:1.8;margin:.375rem 0">${ayahOfDay.ar}</p>
          <p class="note" style="margin:0 0 .375rem"><b>${esc(ayahOfDay.src)}</b></p>
          <button type="button" class="btn s2 sm" data-wg-ayah style="min-height:2.75rem">${cfg.ayahReveal?L('إخفاء الترجمة','Hide translation'):L('إظهار الترجمة','Reveal translation')}</button>
          ${cfg.ayahReveal?`<p class="note" style="margin-top:.375rem" aria-live="polite">${esc(ayahOfDay.en)}</p>`:''}
        </div>

        <div class="card">
          <b>${L('رمضان (السحور / الإفطار)','Ramadan (Suhoor / Iftar)')}</b>
          <p class="note" style="margin:6px 0">${esc(ramText)}</p>
          <div class="row" style="gap:8px;flex-wrap:wrap">${isRam?`<button type="button" class="chip ${ramFastDone?'on':''}" data-wg-fast style="min-height:44px">${ramFastDone?'✓ ':''}${L('صمت اليوم','Fasted today')}</button>`:''}<button type="button" class="btn s2 sm" data-goto="ramadan" style="min-height:44px">${L('رمضان','Ramadan')}</button></div>
        </div>

        <div class="card">
          <b>${L('بوصلة القبلة','Qibla compass')}</b>
          <p class="note" style="margin:6px 0" data-wg-qdeg>${qDeg!=null?`${L('الاتجاه:','Bearing:')} ${num(qDeg)}°`:L('الموقع غير مضبوط — لا يوجد اتجاه حقيقي بعد.','Location not set — no bearing available yet.')}</p>
          <div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn s2 sm" data-wg-qperm style="min-height:44px">${L('تفعيل البوصلة','Enable sensor')}</button><button type="button" class="btn s2 sm" data-goto="qibla" style="min-height:44px">${L('القبلة','Qibla')}</button></div>
        </div>

        <div class="card">
          <b>${L('عدّاد الدعاء','Du‘a counter')}</b>
          <div class="between" style="margin:8px 0"><span style="font-size:24px;font-weight:700" aria-live="polite">${num(cfg.duaCount)}</span><div class="row" style="gap:6px"><button type="button" class="btn sm" data-wg-dua style="min-height:44px">+1</button><button type="button" class="btn s2 sm" data-wg-dua-rst style="min-height:44px">${L('تصفير','Reset')}</button></div></div>
        </div>

        <div class="card">
          <b>${L('الأثر والاستمرارية','Trace / Streak')}</b>
          <p class="note" style="margin:6px 0">${doneCount||streak?`${L('صلوات اليوم:','Today:')} ${num(doneCount)}/5 · ${L('أيام متتالية:','Streak:')} ${num(streak)}`:L('لا توجد بيانات مسجّلة بعد.','No logged days yet.')}</p>
          <button type="button" class="btn s2 sm" data-goto="trace" style="min-height:44px">${L('فتح الأثر','Open Trace')}</button>
        </div>

        <div class="card">
          <b>${L('بطاقة رياض المسلم','Riyad card')}</b>
          <p class="note" style="margin:6px 0">${riyadPost?esc(String(riyadPost.tx||riyadPost.text||'').slice(0,80)):L('لا توجد منشورات محلية بعد.','No local posts yet.')}</p>
          <div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="chip ${cfg.riyadAmin?'on':''}" data-wg-amin style="min-height:44px">${cfg.riyadAmin?'✓ ':''}${L('آمين','Amin')}</button><button type="button" class="chip ${cfg.riyadSaved?'on':''}" data-wg-rsave style="min-height:44px">${cfg.riyadSaved?'✓ ':''}${L('حفظ محلي','Save local')}</button><button type="button" class="btn s2 sm" data-goto="riyad" style="min-height:44px">${L('رياض','Riyad')}</button></div>
        </div>

        <div class="card">
          <b>${L('تذكير صدقة الجمعة','Friday charity reminder')}</b>
          <p class="note" style="margin:6px 0">${isFri?L('اليوم الجمعة — الصدقة من خير الأعمال (لا توجد روابط دفع داخل التطبيق).','It is Friday — charity is a blessed deed (no payment links in app).'):L('يُفعّل التذكير المميّز يوم الجمعة. لا توجد روابط دفع أو جمع تبرعات.','Highlighted on Fridays. No payment or fundraising links.')}</p>
        </div>
      </div></details>
    </div>`;

    el.querySelectorAll('[data-wg-sz]').forEach(b=>b.onclick=()=>{ cfg.size=b.dataset.wgSz; saveCfg(cfg); draw(); });
    { const dm=$('.wg-more',el); if(dm) dm.ontoggle=()=>{ cfg.moreOpen=dm.open; saveCfg(cfg); }; }
    if($('[data-wg-sprev]',el)) $('[data-wg-sprev]',el).onclick=()=>{ cfg.stackIdx=(cfg.stackIdx-1+stackItems.length)%stackItems.length; saveCfg(cfg); draw(); };
    if($('[data-wg-snext]',el)) $('[data-wg-snext]',el).onclick=()=>{ cfg.stackIdx=(cfg.stackIdx+1)%stackItems.length; saveCfg(cfg); draw(); };
    if($('[data-wg-spause]',el)) $('[data-wg-spause]',el).onclick=()=>{ cfg.stackPaused=!cfg.stackPaused; saveCfg(cfg); draw(); };
    el.querySelectorAll('[data-wg-rem]').forEach(b=>b.onclick=()=>{ cfg.activeRem=b.dataset.wgRem; saveCfg(cfg); draw(); });
    el.querySelectorAll('[data-wg-tog]').forEach(c=>c.onchange=()=>{ const k=c.dataset.wgTog; cfg.disabled=c.checked?cfg.disabled.filter(x=>x!==k):Array.from(new Set([...cfg.disabled,k])); saveCfg(cfg); draw(); });
    el.querySelectorAll('[data-wg-up]').forEach(b=>b.onclick=()=>{ const k=b.dataset.wgUp, i=cfg.order.indexOf(k); if(i>0){ [cfg.order[i-1],cfg.order[i]]=[cfg.order[i],cfg.order[i-1]]; saveCfg(cfg); draw(); } });
    el.querySelectorAll('[data-wg-dn]').forEach(b=>b.onclick=()=>{ const k=b.dataset.wgDn, i=cfg.order.indexOf(k); if(i>=0&&i<cfg.order.length-1){ [cfg.order[i+1],cfg.order[i]]=[cfg.order[i],cfg.order[i+1]]; saveCfg(cfg); draw(); } });
    el.querySelectorAll('[data-wg-wstep]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.wgWstep; cfg.wuduSteps[i]=!cfg.wuduSteps[i]; saveCfg(cfg); draw(); });
    const wb=$('[data-wg-wudu]',el); if(wb) wb.onclick=()=>{ const n=new Date(); cfg.wuduIso=n.toISOString(); cfg.wuduDate=dk; cfg.wuduAt=n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}); saveCfg(cfg); if(navigator.vibrate) try{navigator.vibrate(15);}catch(e){} draw(); };
    el.querySelectorAll('[data-wg-ptick]').forEach(b=>b.onclick=()=>{ const p=b.dataset.wgPtick; S.trk=S.trk||{}; S.trk[dk]=S.trk[dk]||{}; S.trk[dk][p]=!S.trk[dk][p]; save(); draw(); });
    const tb=$('[data-wg-tas]',el); if(tb) tb.onclick=()=>{ cfg.tasbihCount++; if(cfg.tasbihCount>=33){ cfg.tasbihCount=0; cfg.tasbihPhase=(cfg.tasbihPhase+1)%3; } S.tasDay=S.tasDay||{}; S.tasDay[dk]=(S.tasDay[dk]||0)+1; save(); saveCfg(cfg); if(navigator.vibrate) try{navigator.vibrate(12);}catch(e){} draw(); };
    const tr=$('[data-wg-tas-rst]',el); if(tr) tr.onclick=()=>{ cfg.tasbihCount=0; cfg.tasbihPhase=0; saveCfg(cfg); draw(); };
    $('[data-wg-ayah]',el).onclick=()=>{ cfg.ayahReveal=!cfg.ayahReveal; saveCfg(cfg); draw(); };
    const fb=$('[data-wg-fast]',el); if(fb) fb.onclick=()=>{ const next=!ramFastDone; cfg.ramFastToday=next; cfg.ramFastDate=dk; saveCfg(cfg); S.fastLog=S.fastLog||{}; S.fastLog[ramYear]=S.fastLog[ramYear]||{}; if(next) S.fastLog[ramYear][dk]=true; else delete S.fastLog[ramYear][dk]; save(); draw(); };
    $('[data-wg-dua]',el).onclick=()=>{ cfg.duaCount++; saveCfg(cfg); if(navigator.vibrate) try{navigator.vibrate(10);}catch(e){} draw(); };
    $('[data-wg-dua-rst]',el).onclick=()=>{ cfg.duaCount=0; saveCfg(cfg); draw(); };
    $('[data-wg-amin]',el).onclick=()=>{ cfg.riyadAmin=!cfg.riyadAmin; saveCfg(cfg); draw(); };
    $('[data-wg-rsave]',el).onclick=()=>{ cfg.riyadSaved=!cfg.riyadSaved; saveCfg(cfg); draw(); };
    $('[data-wg-qperm]',el).onclick=()=>{
      const out=$('[data-wg-qdeg]',el);
      const bind=()=>{ if(compassBound) return; compassBound=true; window.addEventListener('deviceorientation',ev=>{ if(ev.alpha!=null&&out){ out.textContent=`${L('اتجاه الجهاز:','Heading:')} ${Math.round(ev.alpha)}°${qDeg!=null?` · ${L('القبلة:','Qibla:')} ${num(qDeg)}°`:''}`; } },{passive:true}); };
      if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){ DeviceOrientationEvent.requestPermission().then(r=>{ if(r==='granted') bind(); else if(out) out.textContent=L('تم رفض إذن البوصلة.','Compass permission denied.'); }).catch(()=>{}); }
      else if(typeof DeviceOrientationEvent!=='undefined') bind();
      else if(out) out.textContent=L('الحساس غير مدعوم على هذا الجهاز.','Sensor not supported on this device.');
    };
    const scrEl=el.querySelector('.wg-scr');
    if(scrEl){
      scrEl.addEventListener('focusin',()=>{ stackInteracting=true; });
      scrEl.addEventListener('focusout',()=>{ stackInteracting=false; });
      scrEl.addEventListener('pointerdown',()=>{ stackInteracting=true; setTimeout(()=>{ stackInteracting=false; },4000); });
    }
    const updateStackDom=()=>{
      const i=cfg.stackIdx%stackItems.length, it=stackItems[i];
      const body=$('[data-wg-stack-body]',el), idxEl=$('[data-wg-stack-idx]',el), openEl=$('[data-wg-sopen]',el);
      if(body) body.innerHTML=`<b>${esc(it.label)}</b><p class="note" style="margin:4px 0">${esc(it.val)}</p>`;
      if(idxEl) idxEl.textContent=`${num(i+1)}/${num(stackItems.length)}`;
      if(openEl) openEl.setAttribute('data-goto',it.go);
    };
    if(stackTimer) clearInterval(stackTimer);
    if(!cfg.stackPaused&&!reduced&&stackItems.length>1){
      stackTimer=setInterval(()=>{ if(!document.body.contains(el)||!el.querySelector('.wg-scr')){ clearInterval(stackTimer); return; } if(stackInteracting) return; cfg.stackIdx=(cfg.stackIdx+1)%stackItems.length; saveCfg(cfg); updateStackDom(); },8000);
    }
  };
  draw();
};
SCREENS.dawah=(el,q)=>{
  const STORE='athar.dawah.v1';
  const load=()=>{ try{ return JSON.parse(localStorage.getItem(STORE)||'{}')||{}; }catch(_){ return {}; } };
  const persist=d=>{ try{ localStorage.setItem(STORE,JSON.stringify(d)); }catch(_){} };
  const cfg=Object.assign({
    tab:(q&&q.tab)||'what',
    query:'',
    modesty:'strict',
    hideMusic:true,
    hideMixed:true,
    steps:{},
    askNote:'',
    hiddenChannels:[],
    reportNotes:{},
    catFilter:'all'
  },load());
  if(!cfg.steps||typeof cfg.steps!=='object') cfg.steps={};
  if(!Array.isArray(cfg.hiddenChannels)) cfg.hiddenChannels=[];
  if(!cfg.reportNotes||typeof cfg.reportNotes!=='object') cfg.reportNotes={};

  const TABS=[
    ['what',L('ما هو الإسلام','What is Islam')],
    ['pillars',L('الأركان','Pillars & Faith')],
    ['newmuslim',L('مسلم جديد','New Muslim')],
    ['faq',L('أسئلة شائعة','FAQ')],
    ['stories',L('قصص الهداية','Stories')],
    ['materials',L('مواد حسب اللغة','Materials')],
    ['cards',L('بطاقات للمشاركة','Share Cards')],
    ['media',L('صوت ومرئيات','Audio & Video')],
    ['ask',L('اسأل عالماً','Ask Q&A')],
    ['orgs',L('جهات موثوقة','Trusted Orgs')],
    ['adab',L('أدب الدعوة','Adab')],
    ['channels',L('القنوات المنتقاة','Channels')]
  ];

  const PILLARS=[
    {t:L('الشهادتان','Shahada (Testimony of Faith)'),d:L('الإقرار بأن لا إله إلا الله وأن محمداً رسول الله.','Testifying that there is no deity worthy of worship except Allah and Muhammad ﷺ is His messenger.'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)'),g:'quran'},
    {t:L('إقام الصلاة','Salah (Five Daily Prayers)'),d:L('الصلة اليومية بين العبد وربه في أوقات محددة.','Daily connection with Allah at five prescribed times.'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)'),g:'salah'},
    {t:L('إيتاء الزكاة','Zakah (Obligatory Charity)'),d:L('تطهير المال ومواساة المحتاجين وفق النصاب الشرعي.','Purifying wealth and supporting those in need.'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)'),g:'riyad'},
    {t:L('صوم رمضان','Sawm (Fasting Ramadan)'),d:L('الإمساك عن المفطرات من الفجر إلى الغروب طاعةً لله وتزكيةً للنفس.','Fasting from dawn to sunset in devotion and self-restraint.'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)'),g:'adhkar'},
    {t:L('حج البيت','Hajj (Pilgrimage)'),d:L('قصد بيت الله الحرام لمن استطاع إليه سبيلاً.','Pilgrimage to the Kaaba in Makkah for those able.'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)'),g:'quran'}
  ];

  const ARTICLES=[
    {t:L('الإيمان بالله','Belief in Allah'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')},
    {t:L('الإيمان بالملائكة','Belief in the Angels'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')},
    {t:L('الإيمان بالكتب السماوية','Belief in the Revealed Books'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')},
    {t:L('الإيمان بالرسل','Belief in the Messengers'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')},
    {t:L('الإيمان باليوم الآخر','Belief in the Last Day'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')},
    {t:L('الإيمان بالقدر خيره وشره','Belief in Divine Decree (Qadar)'),s:L('حديث جبريل (مسلم)','Hadith of Jibril (Muslim)')}
  ];

  const NEW_STEPS=[
    {id:'shahada',t:L('فهم معنى الشهادتين بهدوء','Reflect on the meaning of the Shahada'),d:L('لا إله إلا الله: توحيد الله في العبادة. محمد رسول الله ﷺ: اتباع هديه برحمة ووسطية.','Affirming Allah alone is worthy of worship and following the gentle guidance of Prophet Muhammad ﷺ.'),go:'quran',gl:L('افتح القرآن','Open Qur’an')},
    {id:'wudu',t:L('تعلّم الوضوء خطوة بخطوة','Learn wudu step by step'),d:L('ابدأ بالطهارة البسيطة دون تعقيد أو حرج.','Start with simple purification calmly — no shame in taking it step by step.'),go:'widgets',gl:L('خطوات الوضوء','Wudu checklist')},
    {id:'salah',t:L('أساسيات الصلاة اليومية','Learn prayer basics'),d:L('ابدأ بالصلوات الخمس وتعلّم الفاتحة بالتدريج.','Begin building your daily prayer rhythm at a sustainable pace.'),go:'salah',gl:L('مواقيت الصلاة','Prayer times')},
    {id:'quran',t:L('ابدأ بالقرآن الكريم','Start reading the Qur’an'),d:L('اقرأ سورة الفاتحة وسوراً قصيرة من جزء عمّ مع المعاني.','Read Al-Fatiha and short surahs with clear translation and reflection.'),go:'reader',p:{s:1,v:1},gl:L('سورة الفاتحة 1:1','Al-Fatiha 1:1')},
    {id:'community',t:L('تواصل مع مسجد محلي أو صحبة صالحة','Connect with a local masjid or trusted community'),d:L('المسجد المحلي يقدّم دعماً إنسانياً وتعليماً مباشراً موثوقاً.','A local masjid provides human guidance, welcome, and reliable learning.'),go:'adhkar',gl:L('الأذكار اليومية','Daily Adhkar')},
    {id:'pace',t:L('تدرّج بلا استعجال ولا لوم','Keep a gentle, no-shame learning pace'),d:L('الإيمان رحلة؛ كل خطوة صادقة محبوبة عند الله.','Faith is a lifelong journey; every sincere step counts.')}
  ];

  const FAQS=[
    {id:'allah',q:L('من هو الله في الإسلام؟','Who is Allah in Islam?'),a:L('الله هو الإله الواحد الأحد الذي لا شريك له، الخالق الرحيم الذي لم يلد ولم يولد ولم يكن له كفواً أحد.','Allah is the One, unique Creator, merciful and transcendent — with no partners, equals, or children.'),s:L('سورة الإخلاص 112:1-4','Qur’an 112:1-4'),go:'reader',p:{s:112,v:1}},
    {id:'prophet',q:L('من هو محمد ﷺ؟','Who is Prophet Muhammad ﷺ?'),a:L('هو آخر الأنبياء والمرسلين، أُرسل رحمةً للعالمين. لا نُصوّر الأنبياء في أثر طيّب احتراماً لهم.','He is the final prophet sent as a mercy to all worlds. Athar never depicts prophets.'),s:L('سورة الأنبياء 21:107','Qur’an 21:107'),go:'reader',p:{s:21,v:107}},
    {id:'whypray',q:L('لماذا يصلي المسلم خمس مرات يومياً؟','Why do Muslims pray five times a day?'),a:L('لتجديد الصلة بالله، وطمأنينة القلب، وتنظيم اليوم حول الذكر والشكر.','To renew connection with Allah, steady the heart, and anchor the day in remembrance and gratitude.'),s:L('سورة طه 20:14','Qur’an 20:14'),go:'salah'},
    {id:'quran',q:L('ما هو القرآن الكريم؟','What is the Qur’an?'),a:L('كلام الله المنزل على نبيه محمد ﷺ هدايةً للناس، محفوظ نصاً وتلاوةً عبر الأجيال.','The revealed word of God to Prophet Muhammad ﷺ, preserved and recited across generations.'),s:L('سورة البقرة 2:2','Qur’an 2:2'),go:'quran'},
    {id:'women',q:L('ما مكانة المرأة في الإسلام؟','What is the status of women in Islam?'),a:L('كرّم الإسلام المرأة إنساناً متساويةً في الكرامة والأجر والمسؤولية، وحفظ حقوقها في العلم والمال والأسرة.','Islam honors women with equal spiritual worth, dignity, and accountability, alongside protected rights.'),s:L('سورة النحل 16:97','Qur’an 16:97'),go:'reader',p:{s:16,v:97}},
    {id:'jesus',q:L('كيف يرى المسلمون عيسى عليه السلام؟','How do Muslims view Jesus (peace be upon him)?'),a:L('نؤمن بأن عيسى نبي ورسول كريم من أولي العزم، وُلد بمعجزة، وهو بشر كريم وليس إلهاً ولا ابناً لله.','Muslims honor Jesus as a noble prophet and messenger, born miraculously, revered as a servant of God.'),s:L('سورة آل عمران 3:45','Qur’an 3:45'),go:'reader',p:{s:3,v:45}}
  ];

  const MATERIALS=[
    {lang:'ar',label:L('العربية (Arabic)','Arabic (العربية)'),items:[
      {t:L('القرآن الكريم والتلاوة','Qur’an & Recitation'),go:'quran',st:L('متوفر داخل التطبيق','Available in-app')},
      {t:L('الأذكار اليومية','Daily Adhkar'),go:'adhkar',st:L('متوفر داخل التطبيق','Available in-app')},
      {t:L('القاعدة النورانية','Qaida Nooraniyah'),go:'qaida',st:L('متوفر داخل التطبيق','Available in-app')}
    ]},
    {lang:'en',label:L('الإنجليزية (English)','English'),items:[
      {t:L('القرآن مع المعاني','Qur’an with translation'),go:'quran',st:L('متوفر داخل التطبيق','Available in-app')},
      {t:L('أدعية ربنا','Rabbana Duas'),go:'rabbana',st:L('متوفر داخل التطبيق','Available in-app')},
      {t:L('دليل المسلم الجديد','New Muslim guide'),go:'dawah',st:L('مسودة بانتظار مراجعة عالم','Pending scholar review')}
    ]},
    {lang:'ur',label:L('الأردية (Urdu)','Urdu (اردو)'),items:[
      {t:L('مواد تعريفية موثّقة','Verified introductory materials'),st:L('قيد المراجعة — لا روابط خارجية مضافة بعد','Pending review — no external URLs added yet')}
    ]},
    {lang:'id',label:L('الإندونيسية (Bahasa Indonesia)','Indonesian (Bahasa Indonesia)'),items:[
      {t:L('مواد تعريفية موثّقة','Verified introductory materials'),st:L('قيد المراجعة — لا روابط خارجية مضافة بعد','Pending review — no external URLs added yet')}
    ]}
  ];

  const CARDS=[
    {id:'c1',tpl:'teal',ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا',en:'Indeed, with hardship comes ease.',src:'Qur’an 94:6'},
    {id:'c2',tpl:'gold',ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',en:'Unquestionably, by the remembrance of Allah hearts are assured.',src:'Qur’an 13:28'},
    {id:'c3',tpl:'night',ar:'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',en:'And We have not sent you, [O Muhammad], except as a mercy to the worlds.',src:'Qur’an 21:107'}
  ];

  const CHANNELS=[]; // Intentionally empty — honest under-review allowlist (no invented channels/URLs/counts)
  const CHANNEL_CATS=[
    ['all',L('الكل','All')],
    ['quran',L('قرآن','Qur’an')],
    ['advice',L('تزكية ونصائح','Advice')],
    ['charity',L('خير وصدقة','Charity')],
    ['human-development',L('تطوير ذات','Human dev')],
    ['dawah',L('دعوة','Dawah')],
    ['family',L('أسرة','Family')],
    ['kids',L('أطفال','Kids')]
  ];

  const matchesQ=txt=>{
    const needle=(cfg.query||'').trim().toLowerCase();
    if(!needle) return true;
    return String(txt||'').toLowerCase().includes(needle);
  };

  const pendingBadge=()=>`<span class="dw-badge pending">${L('بانتظار مراجعة عالم','Scholar review pending')}</span>`;

  const applyModestyPreset=preset=>{
    cfg.modesty=preset;
    if(preset==='strict'){ cfg.hideMusic=true; cfg.hideMixed=true; }
    else if(preset==='family'){ cfg.hideMusic=true; cfg.hideMixed=false; }
    else { cfg.hideMusic=false; cfg.hideMixed=false; }
    persist(cfg);
  };

  const filteredChannels=()=>CHANNELS.filter(ch=>{
    if(cfg.hiddenChannels.includes(ch.id)) return false;
    if(cfg.catFilter!=='all'&&ch.category!==cfg.catFilter) return false;
    if(cfg.hideMusic&&ch.modesty&&ch.modesty.music) return false;
    if(cfg.hideMixed&&ch.modesty&&ch.modesty.mixed) return false;
    return matchesQ(`${ch.name} ${ch.category} ${ch.language} ${ch.source||''}`);
  });

  const renderSection=()=>{
    const needle=(cfg.query||'').trim();
    if(needle){
      const idx=[
        {tab:'what',t:L('ما هو الإسلام','What is Islam'),d:L('التعريف بالإسلام وسورة الإخلاص 112:1-2','Introduction to Islam, Allah, submission, peace, Qur’an 112:1-2')},
        ...PILLARS.map(x=>({tab:'pillars',t:x.t,d:x.d+' '+x.s+' pillars five أركان الإسلام'})),
        ...ARTICLES.map(x=>({tab:'pillars',t:x.t,d:x.s+' articles six faith إيمان أركان'})),
        ...NEW_STEPS.map(x=>({tab:'newmuslim',t:x.t,d:x.d+' new muslim checklist مسلم جديد'})),
        ...FAQS.map(x=>({tab:'faq',t:x.q,d:x.a+' '+x.s+' faq أسئلة شائعة'})),
        {tab:'stories',t:L('قصص الهداية','Convert Stories'),d:L('مؤجّل بانتظار الموافقة والإشراف','Gated consent moderation empty')},
        ...MATERIALS.flatMap(m=>m.items.map(it=>({tab:'materials',t:`${m.label}: ${it.t}`,d:it.st+' materials languages مواد لغة'}))),
        ...CARDS.map(c=>({tab:'cards',t:c.ar,d:c.en+' '+c.src+' share card بطاقة مشاركة'})),
        {tab:'media',t:L('الصوت والمرئيات القصيرة','Short Audio & Video'),d:L('بث التلاوة والمرئيات المقفولة','stream recitation audio video gated embeds')},
        {tab:'ask',t:L('اسأل عالماً (ملاحظة خاصة)','Ask Q&A (Private Note)'),d:L('لا فتوى ذكاء اصطناعي ملاحظة محلية','no ai fatwa scholar private note local')},
        {tab:'orgs',t:L('جهات موثوقة وإرشاد بشري','Trusted Orgs & Mentor Handoff'),d:L('مسجد محلي إرشاد بشري','local masjid mentor criteria')},
        {tab:'adab',t:L('أدب الدعوة','Inviting with Adab'),d:L('حكمة ورفق لا ضغط ولا إزعاج 16:125','kindness wisdom no pressure consent privacy')},
        {tab:'channels',t:L('القنوات المنتقاة','Curated Channels (Allowlist)'),d:L('احتشام موسيقى مختلط معايير','modesty music mixed allowlist filter')}
      ].filter(x=>matchesQ(x.t+' '+x.d));
      const tabLabel=k=>{ const f=TABS.find(z=>z[0]===k); return f?f[1]:k; };
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('نتائج البحث عبر كل الأقسام','Search results across all sections')}</h3><span class="dw-badge">${num(idx.length)}</span></div>
        <div style="display:grid;gap:8px;margin-top:8px">${idx.length?idx.map(x=>`<div class="dw-card" style="padding:12px">
          <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(x.t)}</b><span class="dw-badge">${esc(tabLabel(x.tab))}</span></div>
          <p class="note" style="margin:0">${esc(x.d)}</p>
          <div class="row" style="justify-content:flex-end"><button type="button" class="chip" data-dw-tab="${x.tab}" style="min-height:44px">${L('فتح القسم','Open section')}</button></div>
        </div>`).join(''):`<p class="note">${L('لا توجد نتائج مطابقة في أي قسم.','No matching items in any section.')}</p>`}</div>
      </div>`;
    }
    const t=cfg.tab;
    if(t==='what'){
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('ما هو الإسلام؟','What is Islam?')}</h3>${pendingBadge()}</div>
        <p>${L('الإسلام هو الاستسلام لله الواحد الأحد بالمحبة والطاعة، واتباع هدي الأنبياء الذين ختمهم الله بنبيه محمد ﷺ.','Islam means sincere devotion and peace in submitting to the One God, Allah, following the guidance carried by all prophets and sealed by Prophet Muhammad ﷺ.')}</p>
        <div class="dw-card teal" style="margin:10px 0">
          <div class="dw-ayah" dir="rtl">قُلْ هُوَ اللَّهُ أَحَدٌ · اللَّهُ الصَّمَدُ</div>
          <p style="margin:0;text-align:center">${L('«قل هو الله أحد، الله الصمد»','Say, “He is Allah, [who is] One, Allah, the Eternal Refuge.”')}</p>
          <div style="text-align:center"><span class="dw-src">${L('سورة الإخلاص 112:1-2','Qur’an 112:1-2')}</span></div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn sm" data-goto="reader" data-p='{"s":112,"v":1}' style="min-height:44px">${L('اقرأ سورة الإخلاص','Read Al-Ikhlas')}</button>
          <button type="button" class="btn s2 sm" data-goto="quran" style="min-height:44px">${L('تصفّح القرآن','Browse Qur’an')}</button>
        </div>
      </div>`;
    }
    if(t==='pillars'){
      const pItems=PILLARS.filter(x=>matchesQ(x.t+' '+x.d+' '+x.s));
      const aItems=ARTICLES.filter(x=>matchesQ(x.t+' '+x.s));
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('أركان الإسلام الخمسة','Five Pillars of Islam')}</h3>${pendingBadge()}</div>
        <div class="dw-grid" style="margin-top:8px">${pItems.map(x=>`<div class="dw-card"><b>${esc(x.t)}</b><p class="note" style="margin:0">${esc(x.d)}</p><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><span class="dw-src">${esc(x.s)}</span><button type="button" class="chip" data-goto="${x.g}" style="min-height:44px">${L('افتح','Open')}</button></div></div>`).join('')||`<p class="note">${L('لا نتائج مطابقة.','No matching items.')}</p>`}</div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 8px">${L('أركان الإيمان الستة','Six Articles of Faith')}</h3>
        <div class="dw-grid">${aItems.map(x=>`<div class="dw-card"><b>${esc(x.t)}</b><span class="dw-src">${esc(x.s)}</span></div>`).join('')||`<p class="note">${L('لا نتائج مطابقة.','No matching items.')}</p>`}</div>
        <p class="note" style="margin-top:8px">${L('لا نُدرج أرقام أحاديث غير مؤكدة؛ نكتفي بذكر «حديث جبريل (مسلم)».','Unverified hadith numbers are never invented; generic “Hadith of Jibril (Muslim)” is used.')}</p>
      </div>`;
    }
    if(t==='newmuslim'){
      const items=NEW_STEPS.filter(x=>matchesQ(x.t+' '+x.d));
      const doneCnt=NEW_STEPS.filter(x=>cfg.steps[x.id]).length;
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('خطواتك الأولى كمسلم جديد','New Muslim First Steps')}</h3><span class="dw-badge">${num(doneCnt)}/${num(NEW_STEPS.length)}</span></div>
        <p class="note">${L('قائمة هادئة بلا أي لوم أو استعجال؛ تقدّمك محفوظ محلياً على جهازك فقط.','A gentle, no-shame checklist. Your progress is saved locally on this device only.')}</p>
        <div style="display:grid;gap:8px;margin-top:8px">${items.map(x=>{
          const on=!!cfg.steps[x.id];
          return `<div class="dw-card" style="padding:10px">
            <button type="button" class="dw-check-item ${on?'done':''}" data-dw-step="${x.id}" aria-pressed="${on}">
              <span aria-hidden="true">${on?'✓':'○'}</span>
              <span><b>${esc(x.t)}</b><br><span class="note">${esc(x.d)}</span></span>
            </button>
            ${x.go?`<div class="row" style="justify-content:flex-end"><button type="button" class="chip" data-goto="${x.go}" ${x.p?`data-p='${esc(JSON.stringify(x.p))}'`:''} style="min-height:44px">${esc(x.gl||L('افتح','Open'))}</button></div>`:''}
          </div>`;
        }).join('')||`<p class="note">${L('لا نتائج مطابقة.','No matching items.')}</p>`}</div>
      </div>`;
    }
    if(t==='faq'){
      const items=FAQS.filter(x=>matchesQ(x.q+' '+x.a+' '+x.s));
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('أسئلة شائعة','Frequently Asked Questions')}</h3>${pendingBadge()}</div>
        <div style="display:grid;gap:10px;margin-top:8px">${items.map(x=>`<div class="dw-card"><b>${esc(x.q)}</b><p style="margin:0">${esc(x.a)}</p><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><span class="dw-src">${esc(x.s)}</span>${x.go?`<button type="button" class="chip" data-goto="${x.go}" ${x.p?`data-p='${esc(JSON.stringify(x.p))}'`:''} style="min-height:44px">${L('اقرأ المصدر','Open source')}</button>`:''}</div></div>`).join('')||`<p class="note">${L('لا نتائج مطابقة.','No matching items.')}</p>`}</div>
        <div class="dw-card" style="margin-top:10px">
          <b>${L('سؤال فقهي أو حكم خاص؟','Personal ruling or fatwa question?')}</b>
          <p class="note" style="margin:0">${L('لا يقدّم أثر طيّب أي فتاوى أو إجابات ذكاء اصطناعي. تواصل مع عالم مؤهل أو إمام مسجدك المحلي.','Athar does NOT provide AI fatwas or personal rulings. Please consult a qualified scholar or local imam.')}</p>
        </div>
      </div>`;
    }
    if(t==='stories'){
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('قصص الهداية','Convert Stories')}</h3><span class="dw-badge pending">${L('غير متاح بعد · يحتاج موافقة وإشرافًا','Not available yet · needs consent and moderation')}</span></div>
        <p>${L('لا توجد قصص بعد. ستظهر القصص هنا فقط بموافقة أصحابها، ويمكنهم سحبها متى شاؤوا.','No stories yet. Stories will appear here only with their owners’ consent, and they can withdraw them at any time.')}</p>
      </div>`;
    }
    if(t==='materials'){
      return `<div class="card">
        <h3 style="margin:0 0 8px">${L('مواد حسب اللغة','Materials by Language')}</h3>
        <div class="dw-grid">${MATERIALS.map(m=>`<div class="dw-card"><b>${esc(m.label)}</b>${m.items.map(it=>`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><span>${esc(it.t)} <span class="note">(${esc(it.st)})</span></span>${it.go?`<button type="button" class="chip" data-goto="${it.go}" style="min-height:44px">${L('افتح','Open')}</button>`:''}</div>`).join('')}</div>`).join('')}</div>
      </div>`;
    }
    if(t==='cards'){
      const items=CARDS.filter(x=>matchesQ(x.ar+' '+x.en+' '+x.src));
      return `<div class="card">
        <h3 style="margin:0 0 6px">${L('بطاقات دعوية للمشاركة','Shareable Dawah Cards')}</h3>
        <p class="note">${L('تصميم أصلي خالٍ من صور الأشخاص أو الأنبياء، مع إظهار المصدر دائماً.','Original CSS cards with zero people or prophet depictions and always-visible source chips.')}</p>
        <div class="dw-grid" style="margin-top:8px">${items.map(c=>`<div class="dw-card ${c.tpl}">
          <div class="dw-ayah" dir="rtl">${esc(c.ar)}</div>
          ${!ENT()?'':`<p style="margin:0;text-align:center">${esc(c.en)}</p>`}
          <div class="row" style="justify-content:center"><span class="dw-src">${esc(c.src)}</span></div>
          <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap;margin-top:6px">
            <button type="button" class="chip" data-dw-copy="${c.id}" style="min-height:44px">${L('نسخ النص','Copy text')}</button>
            <button type="button" class="chip" data-dw-dl="${c.id}" style="min-height:44px">${L('حفظ صورة','Save PNG')}</button>
          </div>
        </div>`).join('')}</div>
      </div>`;
    }
    if(t==='media'){
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('الصوت والمرئيات القصيرة','Short Audio & Video')}</h3><span class="dw-badge pending">${L('المقاطع الخارجية غير متاحة بعد','Outside videos not available yet')}</span></div>
        <p>${L('لا نضمّن أي مقاطع فيديو خارجية غير مراجعة. يمكنك الاستماع الآن إلى بث التلاوة الموثّق داخل التطبيق.','No unreviewed external video embeds are loaded. Listen to the existing in-app recitation stream below.')}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn sm" data-goto="stream" style="min-height:44px">${L('فتح بث التلاوة','Open Recitation Stream')}</button>
          <button type="button" class="btn s2 sm" data-goto="reels" style="min-height:44px">${L('بطاقات هادئة (ريلز)','Calm Reels')}</button>
        </div>
      </div>`;
    }
    if(t==='ask'){
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('اسأل عالماً (ملاحظة خاصة)','Ask Q&A (Private Note)')}</h3><span class="dw-badge pending">${L('لا يُرسل · لا فتوى ذكاء اصطناعي','Not sent · No AI fatwa')}</span></div>
        <p class="note">${L('لا يمكن إرسال الأسئلة بعد. اكتب سؤالك هنا كملاحظة خاصة لتسأل عنه عالمًا أو إمام مسجدك.','Questions can’t be sent yet. Write yours here as a private note to ask a trusted scholar or your local imam.')}</p>
        <textarea class="field" data-dw-ask rows="4" dir="auto" aria-label="${L('ملاحظة سؤال خاصة','Private question note')}" placeholder="${L('اكتب سؤالك كملاحظة محلية فقط (لن يُرسل)...','Write your question as a local-only note (not sent)...')}">${esc(cfg.askNote||'')}</textarea>
        <div class="row" style="justify-content:space-between;gap:8px;margin-top:8px;flex-wrap:wrap">
          <span class="note">${L('محلي فقط — لا يغادر هذا الجهاز.','Local-only — never leaves this device.')}</span>
          <button type="button" class="btn s2 sm" data-dw-ask-save style="min-height:44px">${L('حفظ الملاحظة محلياً','Save local note')}</button>
        </div>
      </div>`;
    }
    if(t==='orgs'){
      return `<div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('جهات موثوقة وإرشاد بشري','Trusted Orgs & Mentor Handoff')}</h3><span class="dw-badge pending">${L('قيد التحقق','Being checked')}</span></div>
        <p>${L('لا نُدرج أسماء جهات أو روابط لم يتم التحقق منها داخل التطبيق بعد. الإرشاد البشري يكون عبر مسجدك المحلي أو جهة موثوقة — لا توجد دردشة أو مطابقة داخل التطبيق.','No unverified organizations or external URLs are seeded yet. Human mentorship happens through your local masjid or a trusted organization — no in-app matching or chat.')}</p>
        <ul class="note" style="margin:8px 0;padding-inline-start:20px">
          <li>${L('معايير الاعتماد: ترخيص رسمي، شفافية مالية، مراجعة شرعية، سياسة خصوصية وأمان.','Criteria: registered entity, transparency, scholar oversight, privacy & safeguarding policy.')}</li>
        </ul>
      </div>`;
    }
    if(t==='adab'){
      return `<div class="card">
        <h3 style="margin:0 0 8px">${L('أدب الدعوة','Inviting with Adab')}</h3>
        <ul style="margin:0;padding-inline-start:20px;display:grid;gap:6px">
          <li>${L('الحكمة والموعظة الحسنة والرفق في الكلام.','Wisdom, gentle counsel, and kindness.')}</li>
          <li>${L('لا إكراه، لا ضغط، لا إزعاج أو رسائل متكررة.','No pressure, no coercion, and no spam.')}</li>
          <li>${L('احترام الموافقة والخصوصية دائماً.','Always respect consent and privacy.')}</li>
        </ul>
        <p class="note" style="margin-top:8px"><span class="dw-src">${L('سورة النحل 16:125','Qur’an 16:125')}</span></p>
      </div>`;
    }
    // channels
    const list=filteredChannels();
    return `<div class="card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><h3 style="margin:0">${L('القنوات المنتقاة (قائمة سماح، وليست خلاصة)','Curated Channels (Allowlist, NOT a feed)')}</h3><span class="dw-badge pending">${L('قائمة فارغة قيد المراجعة','Empty · Under review')}</span></div>
      <p class="note">${L('لا توصيات خوارزمية، لا إعلانات، لا تضمين تلقائي. كل قناة تُراجع وفق ضوابط الاحتشام والمصدر والموسيقى (إعداد مستخدم).','No algorithmic recommendations, no ads, no auto-embeds. Every channel requires modesty, source verification, and music-label review.')}</p>
      <div class="dw-card" style="margin:8px 0">
        <b>${L('معيار الاحتشام والفلترة','Modesty and filter standard')}</b>
        <div class="chips" style="margin:6px 0">
          ${[['strict',L('صارم','Strict')],['family',L('عائلي','Family')],['seeker',L('باحث','Seeker')]].map(([k,l])=>`<button type="button" class="chip ${cfg.modesty===k?'on':''}" data-dw-mod="${k}" aria-pressed="${cfg.modesty===k}" style="min-height:44px">${l}</button>`).join('')}
        </div>
        <div class="row" style="gap:12px;flex-wrap:wrap">
          <label class="row note" style="gap:6px;min-height:44px"><input type="checkbox" data-dw-hm ${cfg.hideMusic?'checked':''}> ${L('إخفاء المصنّف بموسيقى','Hide music-labelled')}</label>
          <label class="row note" style="gap:6px;min-height:44px"><input type="checkbox" data-dw-hx ${cfg.hideMixed?'checked':''}> ${L('إخفاء المختلط','Hide mixed-gender')}</label>
        </div>
      </div>
      <div class="chips" style="margin:8px 0">${CHANNEL_CATS.map(([k,l])=>`<button type="button" class="chip ${cfg.catFilter===k?'on':''}" data-dw-cat="${k}" aria-pressed="${cfg.catFilter===k}" style="min-height:44px">${l}</button>`).join('')}</div>
      ${list.length?`<div class="dw-grid">${list.map(ch=>`<div class="dw-card"><b>${esc(ch.name)}</b><span class="note">${esc(ch.category)} · ${esc(ch.language)}</span><span class="dw-src">${esc(ch.source||'')}</span><div class="row" style="gap:6px"><button type="button" class="chip" data-dw-chhide="${esc(ch.id)}" style="min-height:44px">${L('إخفاء','Hide')}</button></div></div>`).join('')}</div>`:
      `<div class="dw-card" style="text-align:center;padding:20px">
        <b>${L('لا توجد قنوات معتمدة بعد','No approved channels yet')}</b>
        <p class="note" style="margin:4px 0 0">${L('نرفض إضافة روابط أو حسابات غير موثّقة. راجع docs/DAWAH-GOVERNANCE-GATED.md لمعايير المراجعة وحقول كل قناة (الاسم، الفئة، اللغة، المصدر/العالم، آخر مراجعة، وسوم الموسيقى والاختلاط).','We do not invent handles, URLs, or counts. See docs/DAWAH-GOVERNANCE-GATED.md for review criteria and required fields (name, category, language, scholar/source, last reviewed, modesty labels).')}</p>
      </div>`}
      <p class="note" style="margin-top:8px">${L('ملاحظة للأهل: يُنصح بمتابعة الأطفال عند استكشاف أي محتوى خارجي مستقبلاً.','Parental note: supervise children when accessing any future approved external link-outs.')}</p>
    </div>`;
  };

  const draw=()=>{
    el.innerHTML=`<div class="scr dw-scr" style="padding-bottom:120px">
      ${title(L('الدعوة والتعريف بالإسلام','Dawah & Learning'),L('محتوى منتقى من مصادر موثوقة، بلا فتاوى آلية','Chosen from trusted sources, no AI fatwas'))}
      <div class="card note" style="padding:10px 14px;margin:0 0 10px">${L('يعمل دون إنترنت · خصوصية كاملة: كل التفضيلات والملاحظات محفوظة محلياً فقط على جهازك.','Works offline · Privacy-first: all ticks, filters, and notes stay local on your device.')}</div>
      <div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:wrap">
        <input class="field grow" type="search" data-dw-q value="${esc(cfg.query||'')}" aria-label="${L('ابحث في الدعوة','Search inside Dawah')}" placeholder="${L('ابحث بالعربية أو الإنجليزية...','Search in Arabic or English...')}" style="min-height:44px">
        <button type="button" class="btn s2 sm" data-goto="studio" style="min-height:44px">${L('استوديو البطاقات','Studio')}</button>
        <button type="button" class="btn s2 sm" data-goto="riyad" style="min-height:44px">${L('رياض','Riyad')}</button>
      </div>
      <div class="dw-tabs" role="tablist" aria-label="${L('أقسام الدعوة','Dawah sections')}">
        ${TABS.map(([k,l])=>`<button type="button" role="tab" aria-selected="${cfg.tab===k}" class="chip ${cfg.tab===k?'on':''}" data-dw-tab="${k}">${l}</button>`).join('')}
      </div>
      <div data-dw-body>${renderSection()}</div>
    </div>`;

    const qIn=$('[data-dw-q]',el);
    if(qIn) qIn.oninput=()=>{ cfg.query=qIn.value; persist(cfg); const b=$('[data-dw-body]',el); if(b) b.innerHTML=renderSection(); };

    el.onchange=ev=>{
      if(ev.target.matches('[data-dw-hm]')){ cfg.hideMusic=ev.target.checked; persist(cfg); const b=$('[data-dw-body]',el); if(b) b.innerHTML=renderSection(); }
      if(ev.target.matches('[data-dw-hx]')){ cfg.hideMixed=ev.target.checked; persist(cfg); const b=$('[data-dw-body]',el); if(b) b.innerHTML=renderSection(); }
    };

    el.onclick=ev=>{
      const hit=sel=>ev.target.closest(sel);
      let b;
      if(b=hit('[data-dw-tab]')){ cfg.tab=b.dataset.dwTab; persist(cfg); draw(); return; }
      if(b=hit('[data-dw-step]')){ const id=b.dataset.dwStep; cfg.steps[id]=!cfg.steps[id]; persist(cfg); const body=$('[data-dw-body]',el); if(body) body.innerHTML=renderSection(); return; }
      if(b=hit('[data-dw-mod]')){ applyModestyPreset(b.dataset.dwMod); const body=$('[data-dw-body]',el); if(body) body.innerHTML=renderSection(); return; }
      if(b=hit('[data-dw-cat]')){ cfg.catFilter=b.dataset.dwCat; persist(cfg); const body=$('[data-dw-body]',el); if(body) body.innerHTML=renderSection(); return; }
      if(b=hit('[data-dw-chhide]')){ const id=b.dataset.dwChhide; if(!cfg.hiddenChannels.includes(id)) cfg.hiddenChannels.push(id); persist(cfg); const body=$('[data-dw-body]',el); if(body) body.innerHTML=renderSection(); return; }
      if(hit('[data-dw-ask-save]')){ const ta=$('[data-dw-ask]',el); cfg.askNote=ta?ta.value:''; persist(cfg); toast(L('حُفظت الملاحظة محلياً (لم تُرسل)','Note saved locally (not sent)')); return; }
      if(b=hit('[data-dw-copy]')){
        const c=CARDS.find(x=>x.id===b.dataset.dwCopy);
        if(c){
          const txt=`${c.ar}\n${c.en}\n— ${c.src}`;
          if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(()=>toast(L('تم النسخ','Copied'))).catch(()=>toast(L('تعذّر النسخ','Could not copy')));
          else toast(txt.slice(0,80));
        }
        return;
      }
      if(b=hit('[data-dw-dl]')){
        const c=CARDS.find(x=>x.id===b.dataset.dwDl);
        if(c){
          try{
            const cv=document.createElement('canvas'); cv.width=1080; cv.height=1080;
            const g=cv.getContext('2d');
            g.fillStyle=c.tpl==='gold'?'#f0dfb0':c.tpl==='night'?'#13243f':'#124c48';
            g.fillRect(0,0,1080,1080);
            g.fillStyle=c.tpl==='gold'?'#1f241f':'#f7f3e8';
            g.textAlign='center';
            g.font='bold 52px sans-serif'; g.fillText(c.ar,540,420);
            g.font='34px sans-serif'; g.fillText(c.en.slice(0,60),540,560);
            g.font='28px sans-serif'; g.fillText(c.src,540,860);
            const a=document.createElement('a'); a.href=cv.toDataURL('image/png'); a.download=`athar-dawah-${c.id}.png`; a.click();
            toast(L('تم حفظ البطاقة','Card saved'));
          }catch(_){ toast(L('تعذّر حفظ البطاقة','Could not save card')); }
        }
        return;
      }
    };
  };
  draw();
};
SCREENS.studio=(el,q)=>{
  const STORE='athar.studio.v1';
  const dayKey=()=>{ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const dateHash=str=>{ let h=0; for(let i=0;i<str.length;i++) h=(h*31+str.charCodeAt(i))>>>0; return h; };
  const load=()=>{ try{ return JSON.parse(localStorage.getItem(STORE)||'{}')||{}; }catch(_){ return {}; } };
  let lastStoreErr='';
  const persist=data=>{
    try{ localStorage.setItem(STORE,JSON.stringify(data)); lastStoreErr=''; return true; }
    catch(e){ lastStoreErr=L('مساحة التخزين ممتلئة — لم تُحفظ التغييرات.','Storage is full — changes could not be saved.'); toast(lastStoreErr); return false; }
  };

  const TPLS={
    night:{name:()=>L('ليلي','Night'),bg1:'#0f1e36',bg2:'#1c3556',fg:'#f6f1e3',acc:'#d9b66c',border:'rgba(217,182,108,.4)'},
    gold:{name:()=>L('ذهبي','Gold'),bg1:'#f3e6c4',bg2:'#e6d099',fg:'#232018',acc:'#7a5a18',border:'rgba(122,90,24,.35)'},
    green:{name:()=>L('أخضر','Green'),bg1:'#0e3d38',bg2:'#175c54',fg:'#f5f3ec',acc:'#d9be7a',border:'rgba(217,190,122,.4)'},
    minimal:{name:()=>L('بسيط','Minimal'),bg1:'#f6f4ee',bg2:'#ebe6dc',fg:'#1f2622',acc:'#2b5f57',border:'rgba(31,38,34,.18)'},
    /* 3.39.45: templates on ATHAR's own art (buildings and skies only, no people) */
    starry:{name:()=>L('مسجد الليل','Night mosque'),bg1:'#0b1530',bg2:'#1a2a4f',fg:'#fbf6e8',acc:'#f1cf7a',border:'rgba(241,207,122,.45)',art:'art/mosque-starry.webp',veil:['rgba(6,10,26,.86)','rgba(6,10,26,.15)']},
    silhouette:{name:()=>L('هلال','Crescent'),bg1:'#141a4a',bg2:'#0c1030',fg:'#fbf6e8',acc:'#e9d08a',border:'rgba(233,208,138,.4)',art:'art/mosque-silhouette.webp',veil:['rgba(14,18,56,.80)','rgba(14,18,56,.0)']},
    dusk:{name:()=>L('غروب','Sunset'),bg1:'#3a2552',bg2:'#c4706a',fg:'#fff8ef',acc:'#ffd9a0',border:'rgba(255,217,160,.45)',art:'art/dusk05.webp',veil:['rgba(38,20,56,.85)','rgba(38,20,56,.05)']},
    parchment:{name:()=>L('رقّ','Parchment'),bg1:'#efe6d2',bg2:'#ddd0b3',fg:'#2a2116',acc:'#7a5a18',border:'rgba(122,90,24,.4)',art:'art/m19.webp',veil:['rgba(246,240,226,.92)','rgba(246,240,226,.05)']}
  };
  const ART_IMG={}; const artImg=src=>{ if(!src) return Promise.resolve(null); if(ART_IMG[src]&&ART_IMG[src].complete) return Promise.resolve(ART_IMG[src]); return new Promise(res=>{ const im=ART_IMG[src]||new Image(); ART_IMG[src]=im; im.onload=()=>res(im); im.onerror=()=>res(null); if(!im.src) im.src=src; else if(im.complete) res(im); }); };
  const FONTS={amiriq:['Amiri Quran',L('أميري قرآن','Amiri Quran')],kfg:['KFGQPC Hafs',L('مجمع الملك فهد – حفص','KFGQPC Hafs')],dk:['DigitalKhatt',L('الخط الرقمي','DigitalKhatt')],me:['me_quran',L('ME Quran','ME Quran')],amiri:['Amiri',L('أميري','Amiri')],sch:['Scheherazade New',L('شهرزاد','Scheherazade')],naskh:['Noto Naskh Arabic',L('نسخ','Naskh')]};
  const defFontKey=()=>({'Amiri Quran':'amiriq','KFGQPC Hafs':'kfg','DigitalKhatt':'dk','me_quran':'me','Scheherazade New':'sch','Amiri':'amiri','Noto Naskh Arabic':'naskh'})[S.fonts&&S.fonts.q]||'amiriq';
  const cardFontFam=()=>(S.fonts&&(S.fonts.card||S.fonts.h))||'';
  const TSZ={s:.85,m:1,l:1.2};
  /* Arabic size follows the length of the verse so short ayat fill the card and long ones still fit */
  const arScale=t=>{ const n=String(t||'').length; return n<45?1.55:n<90?1.25:n<160?1:.82; };
  const SIZES={'1:1':{w:1080,h:1080,ar:'1/1'},'4:5':{w:1080,h:1350,ar:'4/5'},'9:16':{w:1080,h:1920,ar:'9/16'}};

  const AYAHS=[
    {ar:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾',en:'For indeed, with hardship will be ease. Indeed, with hardship will be ease.',src:'Qur’an 94:5–6',s:94,v:5},
    {ar:'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',en:'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',src:'Qur’an 2:152',s:2,v:152},
    {ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',en:'Unquestionably, by the remembrance of Allah hearts are assured.',src:'Qur’an 13:28',s:13,v:28},
    {ar:'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',en:'And whoever relies upon Allah — then He is sufficient for him.',src:'Qur’an 65:3',s:65,v:3},
    {ar:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',en:'Allah does not charge a soul except with that within its capacity.',src:'Qur’an 2:286',s:2,v:286},
    {ar:'رَبِّ زِدْنِي عِلْمًا',en:'My Lord, increase me in knowledge.',src:'Qur’an 20:114',s:20,v:114},
    {ar:'وَقُولُوا لِلنَّاسِ حُسْنًا',en:'And speak to people good words.',src:'Qur’an 2:83',s:2,v:83}
  ];

  const PLATFORMS=[
    {id:'whatsapp',n:'WhatsApp',note:L('غير متاح بعد','Not available yet')},
    {id:'telegram',n:'Telegram',note:L('غير متاح بعد','Not available yet')},
    {id:'instagram',n:'Instagram',note:L('غير متاح بعد','Not available yet')},
    {id:'tiktok',n:'TikTok',note:L('غير متاح بعد','Not available yet')},
    {id:'youtube',n:'YouTube',note:L('غير متاح بعد','Not available yet')},
    {id:'x',n:'X',note:L('غير متاح بعد','Not available yet')}
  ];

  const defCfg={
    tab:(q&&q.tab)||'card',
    autoGen:true,
    lang:'auto',
    defaultTpl:'starry',
    defaultSize:'4:5',
    cap:5,
    quietPrayer:true,
    types:{ayah:true,morning:true,evening:true,prayer:true,charity:true,friday:true,ramadan:true},
    musicFree:true,
    nasheedGated:false,
    queue:[],
    queueDate:'',
    drafts:[],
    audit:[],
    exports:[],
    activeId:'',
    videoDur:8
  };
  const cfg=Object.assign({},defCfg,load());
  cfg.types=Object.assign({},defCfg.types,cfg.types||{});
  if(!Array.isArray(cfg.queue)) cfg.queue=[];
  if(!Array.isArray(cfg.drafts)) cfg.drafts=[];
  if(!Array.isArray(cfg.audit)) cfg.audit=[];
  if(!Array.isArray(cfg.exports)) cfg.exports=[];

  const logAudit=(action,ref='')=>{
    cfg.audit.unshift({at:new Date().toISOString(),action,ref});
    if(cfg.audit.length>40) cfg.audit=cfg.audit.slice(0,40);
  };

  const genToday=()=>{
    const dk=dayKey();
    const h=dateHash(dk);
    const ay=AYAHS[h%AYAHS.length];
    const items=[];
    const srcAr=x=>x.replace(/^Qur[’']an /,'القرآن ').replace('Morning Adhkar','أذكار الصباح').replace('Evening Adhkar','أذكار المساء').replace('Hisn al-Muslim','حصن المسلم');
    const base=(type,titleAr,titleEn,ar,en,src,scholarPending,refl,go,goP)=>({
      id:`${dk}-${type}`,type,titleAr,titleEn,ar,en,source:S.lang==='ar'?srcAr(src):src,
      reflection:refl,noTr:S.lang==='ar',caption:S.lang==='ar'?`${ar}\n— ${srcAr(src)}`:`${en}\n— ${src}`,alt:S.lang==='ar'?`${titleAr}: ${ar} (${srcAr(src)})`:`${titleEn}: ${en} (${src})`,
      hashtags:'#ATHAR #DailyReminder',template:cfg.defaultTpl||'night',size:cfg.defaultSize||'4:5',
      scholarPending,status:'queued',scheduledFor:'',
      rights:{own:false,source:true,noPeople:false},
      go:go||null,goP:goP||null,createdAt:new Date().toISOString(),locked:true
    });
    if(cfg.types.ayah) items.push(base('ayah','آية اليوم','Ayah of the day',ay.ar,ay.en,ay.src,false,'', 'reader',{s:ay.s,v:ay.v}));
    if(cfg.types.morning) items.push(base('morning','خاطرة الصباح','Morning khatira','أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ','We have reached the morning and at this very time all sovereignty belongs to Allah.','Morning Adhkar',true,'','adhkar',null));
    if(cfg.types.evening) items.push(base('evening','خاطرة المساء','Evening khatira','أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ','We have reached the evening and at this very time all sovereignty belongs to Allah.','Evening Adhkar',true,'','adhkar',null));
    if(cfg.types.prayer){
      const ps=(typeof pstate==='function')?pstate():null;
      const np=ps&&ps.next?(typeof T==='function'?T(ps.next[0]):ps.next[0]):L('الصلاة','Salah');
      items.push(base('prayer','تذكير بالصلاة','Prayer reminder','إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',`Indeed, prayer has been decreed upon the believers a decree of specified times. Next: ${np}.`,'Qur’an 4:103',false,'','salah',null));
    }
    if(cfg.types.charity) items.push(base('charity','صدقة وإحسان','Charity & kindness','وَقُولُوا لِلنَّاسِ حُسْنًا','A gentle word, a small charity, or a quiet act of service brings light to the day.','Qur’an 2:83',true,'','riyad',null));
    if(cfg.types.friday && new Date().getDay()===5){
      items.push(base('friday','تذكير الجمعة','Friday reminder','اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ','O Allah, send peace and blessings upon our Prophet Muhammad ﷺ.','Friday Sunnah',false,'','salah',null));
    }
    const rSt=(typeof ramSt==='function')?ramSt():null;
    if(cfg.types.ramadan && rSt && (rSt.active||rSt.prep||rSt==='active'||rSt==='prep')){
      items.push(base('ramadan','تذكير رمضان','Ramadan reminder','شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ','The month of Ramadan in which was revealed the Qur’an.','Qur’an 2:185',false,'','quran',null));
    }
    return items.slice(0,Math.max(1,Number(cfg.cap)||5));
  };

  if(cfg.autoGen && cfg.queueDate!==dayKey()){
    cfg.queue=genToday();
    cfg.queueDate=dayKey();
    logAudit('auto-gen',cfg.queueDate);
    persist(cfg);
  }
  const allItems=()=>[...cfg.queue,...cfg.drafts];
  const getActive=()=>{
    const found=allItems().find(x=>x.id===cfg.activeId);
    if(found) return found;
    const first=cfg.queue[0]||cfg.drafts[0]||null;
    if(first) cfg.activeId=first.id;
    return first;
  };
  /* 3.39.45: one card maker for the whole app: Riyad, a verse's share button or Today can open Card Studio on any verse */
  if(q&&q.s&&q.v&&typeof D!=='undefined'&&D&&D[q.s-1]&&D[q.s-1][4]&&D[q.s-1][4][q.v-1]){
    const vs=D[q.s-1][4][q.v-1], id=`verse-${q.s}-${q.v}`, src=`${SNM(D[q.s-1])} ${q.s}:${q.v}`;
    if(!cfg.drafts.some(x=>x.id===id)) cfg.drafts.unshift({id,type:'ayah',titleAr:'آية',titleEn:'Ayah',ar:vs[0],en:vs[1]||'',source:src,reflection:'',caption:`${vs[1]||''}\n— ${src}`,alt:`${vs[1]||''} (${src})`,hashtags:'#ATHAR',template:q.tpl||cfg.defaultTpl||'starry',size:cfg.defaultSize||'4:5',scholarPending:false,status:'draft',scheduledFor:'',rights:{own:false,source:true,noPeople:false},go:'reader',goP:{s:q.s,v:q.v},noTr:String(vs[0]).length>220,createdAt:new Date().toISOString(),locked:true});
    cfg.activeId=id; cfg.tab='card'; persist(cfg);
  }
  const updateItem=(id,patch)=>{
    let idx=cfg.queue.findIndex(x=>x.id===id);
    if(idx>=0){ cfg.queue[idx]=Object.assign({},cfg.queue[idx],patch); return cfg.queue[idx]; }
    idx=cfg.drafts.findIndex(x=>x.id===id);
    if(idx>=0){ cfg.drafts[idx]=Object.assign({},cfg.drafts[idx],patch); return cfg.drafts[idx]; }
    return null;
  };

  const renderCardToCanvas=(item,sizeKey,opts={})=>{
    const sz=SIZES[sizeKey]||SIZES['4:5'];
    const tpl=TPLS[item.template]||TPLS.night;
    const cv=document.createElement('canvas');
    cv.width=sz.w; cv.height=sz.h;
    const g=cv.getContext('2d');
    const gr=g.createLinearGradient(0,0,sz.w,sz.h);
    gr.addColorStop(0,tpl.bg1); gr.addColorStop(1,tpl.bg2);
    g.fillStyle=gr; g.fillRect(0,0,sz.w,sz.h);
    const im=tpl.art&&ART_IMG[tpl.art]&&ART_IMG[tpl.art].complete&&ART_IMG[tpl.art].naturalWidth?ART_IMG[tpl.art]:null;
    if(im){ const sc=Math.max(sz.w/im.naturalWidth,sz.h/im.naturalHeight), iw=im.naturalWidth*sc, ih=im.naturalHeight*sc; g.drawImage(im,(sz.w-iw)/2,sz.h-ih,iw,ih);
      const vg=g.createLinearGradient(0,0,0,sz.h); vg.addColorStop(0,tpl.veil[0]); vg.addColorStop(.55,tpl.veil[0]); vg.addColorStop(1,tpl.veil[1]); g.fillStyle=vg; g.fillRect(0,0,sz.w,sz.h); }
    // Modest geometric frame (no people/prophet imagery)
    g.strokeStyle=tpl.border; g.lineWidth=4;
    g.strokeRect(48,48,sz.w-96,sz.h-96);
    g.lineWidth=1.5;
    g.strokeRect(64,64,sz.w-128,sz.h-128);
    // Center subtle diamond
    g.beginPath(); g.moveTo(sz.w/2,96); g.lineTo(sz.w/2+18,114); g.lineTo(sz.w/2,132); g.lineTo(sz.w/2-18,114); g.closePath();
    g.fillStyle=tpl.acc; g.fill();
    g.textAlign='center'; g.fillStyle=tpl.fg;
    const wrap=(text,maxW,lineH,startY,font)=>{
      g.font=font;
      const words=String(text||'').split(/\s+/);
      let line='', y=startY;
      for(const w of words){
        const test=line?line+' '+w:w;
        if(g.measureText(test).width>maxW && line){ g.fillText(line,sz.w/2,y); line=w; y+=lineH; }
        else line=test;
      }
      if(line) g.fillText(line,sz.w/2,y);
      return y+lineH;
    };
    const mid=sz.h*0.34;
    const _cf=cardFontFam();
    g.font=_cf?`bold 30px '${_cf}',sans-serif`:'bold 30px sans-serif'; g.fillStyle=tpl.acc;
    g.fillText(item.titleEn||item.titleAr,sz.w/2,188);
    g.fillStyle=tpl.fg;
    const fam=(FONTS[item.font]||FONTS[defFontKey()])[0], fpx=Math.round(54*arScale(item.ar)*(TSZ[item.tsz]||1));
    let y=wrap(item.ar,sz.w-200,Math.round(fpx*1.65),tpl.art?sz.h*0.24:mid,`${fam==='Amiri Quran'?'':'bold '}${fpx}px '${fam}', Amiri, serif`);
    if(!item.noTr) y=wrap(item.en,sz.w-220,46,Math.max(y+28,tpl.art?sz.h*0.24:sz.h*0.56),'34px sans-serif');
    if(item.reflection){
      g.fillStyle=tpl.acc;
      y=wrap(item.reflection,sz.w-240,38,y+22,'italic 28px sans-serif');
    }
    // Locked source chip burned into export
    g.fillStyle=tpl.acc; g.font=_cf?`bold 26px '${_cf}',sans-serif`:'bold 26px sans-serif';
    g.fillText(`🔒 ${item.source} · Athar Tayyib`,sz.w/2,sz.h-98);
    if(opts.progress!==undefined){
      g.fillStyle=tpl.acc;
      g.fillRect(64,sz.h-68,(sz.w-128)*Math.max(0,Math.min(1,opts.progress)),6);
    }
    return cv;
  };

  const TABS=[
    ['card',L('البطاقة','Card Studio')],
    ['video',L('الفيديو','Video Studio')],
    ['queue',L('قائمة اليوم','Today’s Queue')],
    ['drafts',L('المسودات','Drafts')],
    ['settings',L('الإعدادات','Settings')]
  ];

  const renderQuietBanner=()=>{
    if(!cfg.quietPrayer) return '';
    const ps=(typeof pstate==='function')?pstate():null;
    const nxt=ps&&ps.next?(typeof T==='function'?T(ps.next[0]):ps.next[0]):L('غير متوفر','Unavailable');
    return `<div class="note" style="padding:8px 12px;border-radius:10px;background:rgba(200,160,60,.12);margin-bottom:8px">🕌 ${L('هدوء أوقات الصلاة مفعّل محلياً. الصلاة القادمة:','Prayer-aware quiet times ON locally. Next prayer:')} <b>${esc(nxt)}</b></div>`;
  };

  const renderQueue=()=>{
    const rows=cfg.queue.map(it=>`
      <div class="card" data-st-item="${esc(it.id)}" style="margin-bottom:10px">
        <div class="between" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <b>${esc(L(it.titleAr,it.titleEn))}</b>
          <span class="chip" style="font-size:13px">${ic('lock',14)} ${esc(it.source)}</span>
        </div>
        ${it.scholarPending?`<p class="note" style="margin:0 0 6px;font-size:13px">⏳ ${L('مسودة بانتظار مراجعة عالم (ليست فتوى)','Draft pending scholar review (not a fatwa)')}</p>`:''}
        <p class="ayah" dir="rtl" lang="ar" style="margin:4px 0 6px;font-size:19px">${esc(it.ar)}</p>
        ${it.noTr?'':`<p class="note" style="margin:0 0 8px">${esc(it.en)}</p>`}
        ${it.reflection?`<p class="note" style="margin:0 0 8px;border-inline-start:2px solid var(--acc,#c9a55c);padding-inline-start:8px">${esc(it.reflection)}</p>`:''}
        <div class="between note" style="font-size:13px;margin-bottom:8px">
          <span>${L('الحالة','Status')}: <b>${esc(it.status)}</b>${it.scheduledFor?` · ${esc(it.scheduledFor)}`:''}</span>
          ${it.go?`<button type="button" class="chip" data-goto="${esc(it.go)}" ${it.goP?`data-p='${esc(JSON.stringify(it.goP))}'`:''}>${L('فتح في التطبيق','Open in app')}</button>`:''}
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button type="button" class="chip ${it.status==='approved'?'on':''}" data-st-act="approve" data-st-id="${esc(it.id)}" style="min-height:44px">✓ ${L('موافقة','Approve')}</button>
          <button type="button" class="chip" data-st-act="edit" data-st-id="${esc(it.id)}" style="min-height:44px">${L('تعديل','Edit')}</button>
          <button type="button" class="chip ${it.status==='scheduled'?'on':''}" data-st-act="schedule" data-st-id="${esc(it.id)}" style="min-height:44px">${L('جدولة محلية','Schedule local')}</button>
          <button type="button" class="chip ${it.status==='rejected'?'on':''}" data-st-act="reject" data-st-id="${esc(it.id)}" style="min-height:44px">${L('رفض','Reject')}</button>
        </div>
      </div>`).join('');
    const auditRows=cfg.audit.slice(0,8).map(a=>`<div class="between note" style="font-size:13px;padding:3px 0;border-bottom:1px solid rgba(128,128,128,.12)"><span>${esc(a.action)}${a.ref?' · '+esc(a.ref):''}</span><span>${esc(a.at.slice(0,16).replace('T',' '))}</span></div>`).join('');
    return `
      ${renderQuietBanner()}
      <div class="card note" style="margin-bottom:10px;font-size:13px">
        ${L('الجدولة محلية للتذكير فقط ولا تنشر تلقائياً أبداً.','Scheduling is a local reminder queue only — it NEVER auto-posts.')}
      </div>
      ${rows||`<div class="card note" style="text-align:center;padding:24px">${L('لا توجد عناصر اليوم. فعّل التوليد التلقائي من الإعدادات.','No items for today. Enable auto-generation in Settings.')}</div>`}
      <div class="card" style="margin-top:12px">
        <div class="eyebrow">${L('السجل','History')}</div>
        <div style="margin-top:6px">${auditRows||`<p class="note">${L('لا توجد أحداث بعد.','No events yet.')}</p>`}</div>
      </div>`;
  };

  const renderCardStudio=()=>{
    const it=getActive();
    if(!it) return `<div class="card note">${L('اختر أو أنشئ مسودة أولاً.','Select or generate a draft first.')}</div>`;
    const tpl=TPLS[it.template]||TPLS.night;
    const sz=SIZES[it.size]||SIZES['4:5'];
    const ready=it.rights&&it.rights.own&&it.rights.noPeople;
    return `
      <div class="card" style="margin-bottom:10px">
        <div class="eyebrow">${L('معاينة حية','Live preview')} (${esc(it.size)})</div>
        <div class="st-card" style="margin:10px auto;max-width:340px;aspect-ratio:${sz.ar};background:${tpl.art?`linear-gradient(180deg,${tpl.veil[0]} 0%,${tpl.veil[0]} 55%,${tpl.veil[1]} 100%),url('${tpl.art}') center bottom/cover,`:''}linear-gradient(135deg,${tpl.bg1},${tpl.bg2});color:${tpl.fg};border:2px solid ${tpl.border};border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:${tpl.art?'flex-start':'space-between'};gap:${tpl.art?'14px':'0'};text-align:center">
          <div data-st-title style="font-size:13px;color:${tpl.acc};font-weight:700;${cardFontFam()?`font-family:'${cardFontFam()}',Amiri,serif`:''}">${esc(L(it.titleAr,it.titleEn))}</div>
          <div>
            <p data-st-ayah dir="rtl" lang="ar" style="font-family:'${(FONTS[it.font]||FONTS[defFontKey()])[0]}',Amiri,serif;font-size:${Math.round(19*arScale(it.ar)*(TSZ[it.tsz]||1))}px;margin:6px 0;line-height:1.75">${esc(it.ar)}</p>
            ${it.noTr?'':`<p style="font-size:13px;margin:6px 0;opacity:.92">${esc(it.en)}</p>`}
            ${it.reflection?`<p style="font-size:13px;margin:6px 0;color:${tpl.acc};font-style:italic">${esc(it.reflection)}</p>`:''}
          </div>
          <div data-st-source style="font-size:13px;color:${tpl.acc};font-weight:700;${tpl.art?'margin-top:auto;':''}${cardFontFam()?`font-family:'${cardFontFam()}',Amiri,serif`:''}">${ic('lock',14)} ${esc(it.source)} · Athar Tayyib</div>
        </div>
        <div class="eyebrow" style="text-align:center;margin-top:6px">${L('القالب','Template')}</div>
        <div class="chips st-tpls" style="justify-content:center;margin:8px 0">
          ${Object.entries(TPLS).map(([k,v])=>`<button type="button" class="chip ${it.template===k?'on':''}" data-st-tpl="${k}" style="min-height:44px">${v.name()}</button>`).join('')}
        </div>
        <div class="chips" style="justify-content:center;margin:8px 0">
          ${Object.keys(SIZES).map(k=>`<button type="button" class="chip ${it.size===k?'on':''}" data-st-size="${k}" style="min-height:44px">${k}</button>`).join('')}
        </div>
        <div class="eyebrow" style="text-align:center">${L('الخط وحجم النص','Font and text size')}</div>
        <div class="chips" style="justify-content:center;margin:8px 0">
          ${Object.entries(FONTS).map(([k,f])=>`<button type="button" class="chip ${(FONTS[it.font]?it.font:defFontKey())===k?'on':''}" data-st-font="${k}" style="font-family:'${f[0]}',serif">${f[1]}</button>`).join('')}
        </div>
        <div class="chips" style="justify-content:center;margin:8px 0">
          ${[['s',L('صغير','Small')],['m',L('متوسط','Medium')],['l',L('كبير','Large')]].map(([k,l])=>`<button type="button" class="chip ${(it.tsz||'m')===k?'on':''}" data-st-tsz="${k}">${l}</button>`).join('')}
          <button type="button" class="chip ${it.noTr?'':'on'}" data-st-tr aria-pressed="${!it.noTr}">${L('الترجمة','Translation')}</button>
        </div>
      </div>
      <div class="card" style="margin-bottom:10px">
        <p class="note" style="margin:0 0 6px;font-size:13px">${ic('lock',14)} ${L('نص الآية/المصدر مقفل وغير قابل للتعديل.','Scripture text and source chip are locked and read-only.')}</p>
        <label class="note">${L('تأملك الشخصي (بكلماتك)','Your own reflection (editable)')}</label>
        <textarea class="field" data-st-refl rows="2" style="margin:4px 0 8px">${esc(it.reflection||'')}</textarea>
        <label class="note">${L('التعليق / الوصف','Caption')}</label>
        <textarea class="field" data-st-cap rows="2" style="margin:4px 0 8px">${esc(it.caption||'')}</textarea>
        <label class="note">${L('النص البديل (Alt text)','Alt text')}</label>
        <input class="field" data-st-alt value="${esc(it.alt||'')}" style="margin:4px 0 8px">
        <label class="note">${L('الوسوم','Hashtags')}</label>
        <input class="field" data-st-tags value="${esc(it.hashtags||'')}" style="margin:4px 0 8px">
      </div>
      <div class="card" style="margin-bottom:10px">
        <div class="eyebrow">${L('قائمة الحقوق والموافقة قبل التصدير','Rights & consent checklist before export')}</div>
        <label class="row note" style="gap:8px;margin:6px 0"><input type="checkbox" data-st-chk="own" ${it.rights&&it.rights.own?'checked':''}> ${L('التأمل من كتابتي أو لدي إذن بمشاركته','Own reflection or permission to share')}</label>
        <label class="row note" style="gap:8px;margin:6px 0"><input type="checkbox" checked disabled> ${L('شريحة المصدر مدمجة ومقفلة','Source chip included & locked')}</label>
        <label class="row note" style="gap:8px;margin:6px 0"><input type="checkbox" data-st-chk="noPeople" ${it.rights&&it.rights.noPeople?'checked':''}> ${L('لا صور لأشخاص أو أنبياء','No people / prophet imagery')}</label>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          <button type="button" class="btn sm" data-st-png ${ready?'':'aria-disabled="true"'} style="min-height:44px">${L('تنزيل PNG','Download PNG')}</button>
          <button type="button" class="btn s2 sm" data-st-copycap style="min-height:44px">${L('نسخ التعليق','Copy caption')}</button>
          <button type="button" class="btn s2 sm" data-st-share style="min-height:44px">${L('مشاركة','Share')}</button>
          <button type="button" class="btn s2 sm" data-st-savedraft style="min-height:44px">${L('حفظ في المسودات','Save to drafts')}</button>
        </div>
      </div>`;
  };

  const renderVideoStudio=()=>{
    const it=getActive();
    if(!it) return `<div class="card note">${L('اختر أو أنشئ مسودة أولاً.','Select or generate a draft first.')}</div>`;
    const tpl=TPLS[it.template]||TPLS.night;
    const canRec=typeof MediaRecorder!=='undefined' && typeof HTMLCanvasElement!=='undefined' && typeof HTMLCanvasElement.prototype.captureStream==='function';
    const warnEmpty=!String(it.caption||'').trim() || !String(it.alt||'').trim();
    return `
      <div class="card" style="margin-bottom:10px">
        <div class="eyebrow">${L('معاينة فيديو 9:16 (بدون صوت)','9:16 Animated Preview (no audio)')}</div>
        <div style="margin:10px auto;width:220px;aspect-ratio:9/16;background:linear-gradient(160deg,${tpl.bg1},${tpl.bg2});color:${tpl.fg};border:2px solid ${tpl.border};border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;text-align:center">
          <span style="font-size:13px;color:${tpl.acc};font-weight:700">${esc(L(it.titleAr,it.titleEn))}</span>
          <div>
            <p dir="rtl" lang="ar" style="font-family:Amiri,serif;font-size:16px;line-height:1.7;margin:6px 0">${esc(it.ar)}</p>
            ${it.noTr?'':`<p style="font-size:13px;opacity:.9;margin:6px 0">${esc(it.en)}</p>`}
          </div>
          <span style="font-size:13px;color:${tpl.acc};font-weight:700">${ic('lock',14)} ${esc(it.source)}</span>
        </div>
        <label class="note">${L('المدة (ثانية):','Duration (seconds):')} <b>${cfg.videoDur}s</b></label>
        <input type="range" min="5" max="15" value="${cfg.videoDur}" data-st-vdur style="width:100%;margin:6px 0">
        <p class="note" style="font-size:13px;margin:4px 0">🔇 ${L('الصوت غير مضمّن — افتح التلاوة في','Audio isn’t included — open the recitation in')}: <button type="button" class="chip" data-goto="stream">${L('بث التلاوة','Stream')}</button> <button type="button" class="chip" data-goto="reader" ${it.go==='reader'&&it.goP?`data-p='${esc(JSON.stringify(it.goP))}'`:''}>${L('المصحف','Reader')}</button></p>
        <p class="note" style="font-size:13px;margin:4px 0">🎵 ${L('بلا موسيقى. لا تتوفر أناشيد بعد.','No music. Nasheeds aren’t available yet.')}</p>
        ${warnEmpty?`<p class="note" style="color:#b45309;font-size:13px;margin:6px 0">${L('التعليق أو النص البديل فارغ — يفضّل تعبئته قبل التصدير.','Caption or Alt text is empty — please fill before exporting.')}</p>`:''}
        <p class="note" style="font-size:13px;margin:6px 0">${canRec?L('تصدير WebM مدعوم في هذا المتصفح.','WebM export is supported in this browser.'):L('تصدير WebM غير مدعوم هنا — استخدم تنزيل PNG كبديل.','WebM export is unsupported in this browser — use PNG fallback.')}</p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
          <button type="button" class="btn sm" data-st-webm ${canRec?'':'disabled'} style="min-height:44px">${L('تصدير WebM','Export WebM')}</button>
          <button type="button" class="btn s2 sm" data-st-png-fb style="min-height:44px">${L('تنزيل PNG بديل','PNG fallback')}</button>
        </div>
      </div>`;
  };

  const renderDrafts=()=>{
    const list=cfg.drafts.map(d=>`
      <div class="card" style="margin-bottom:8px">
        <div class="between" style="gap:8px;flex-wrap:wrap">
          <b>${esc(L(d.titleAr,d.titleEn))}</b>
          <span class="chip" style="font-size:13px">${esc(d.template)} · ${esc(d.size)}</span>
        </div>
        <p class="note" style="margin:4px 0">${esc(d.en)}</p>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
          <button type="button" class="chip" data-st-load="${esc(d.id)}" style="min-height:44px">${L('فتح في الاستوديو','Open')}</button>
          <button type="button" class="chip" data-st-dup="${esc(d.id)}" style="min-height:44px">${L('نسخ','Duplicate')}</button>
          <button type="button" class="chip" data-st-del="${esc(d.id)}" style="min-height:44px">${L('حذف','Delete')}</button>
        </div>
      </div>`).join('');
    const hist=cfg.exports.slice(0,10).map(x=>`<div class="between note" style="font-size:13px;padding:3px 0"><span>${esc(x.kind)} · ${esc(x.source)}</span><span>${esc(x.at.slice(0,16).replace('T',' '))}</span></div>`).join('');
    return `
      ${lastStoreErr?`<div class="card note" style="color:#b91c1c">${esc(lastStoreErr)}</div>`:''}
      ${list||`<div class="card note" style="text-align:center;padding:24px">${L('لا توجد مسودات محفوظة بعد.','No saved drafts yet.')}</div>`}
      <div class="card" style="margin-top:12px">
        <div class="eyebrow">${L('سجل التصدير المحلي','Local export history')}</div>
        <div style="margin-top:6px">${hist||`<p class="note">${L('لم يتم التصدير بعد.','No exports yet.')}</p>`}</div>
      </div>`;
  };

  const renderAutopost=()=>`
    <div class="card note" style="margin-bottom:10px">
      ${L('النشر التلقائي مقفول بالكامل. لا توجد رموز أو تسجيل دخول أو نشر تلقائي في هذا الإصدار. كل مشاركة يقوم بها المستخدم يدوياً.','Auto-posting is strictly GATED. No tokens, login, or posting code exists in this build. Every share is user-initiated.')}
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px">
      ${PLATFORMS.map(p=>`<div class="card"><b style="display:block;margin-bottom:4px">${esc(p.n)}</b><span class="chip" style="font-size:13px">${esc(p.note)}</span></div>`).join('')}
    </div>
    <p class="note" style="margin-top:10px;font-size:13px">${L('انظر docs/CARDS-VIDEO-AUTOPOST-GATED.md لمتطلبات الموافقة، المعاينة، الهدوء، الحدود، الإلغاء، التدقيق وشروط الخدمة.','See docs/CARDS-VIDEO-AUTOPOST-GATED.md for per-platform consent, preview, quiet times, cap, source/modesty check, revoke, audit, and ToS requirements.')}</p>`;

  const renderSettings=()=>`
    <div class="card" style="margin-bottom:10px">
      <div class="eyebrow">${L('توليد اليوم','Daily auto-generation')}</div>
      <label class="row note" style="gap:8px;margin:8px 0"><input type="checkbox" data-st-set="autoGen" ${cfg.autoGen?'checked':''}> ${L('توليد قائمة اليوم محلياً عند الفتح','Auto-generate today’s queue locally on open')}</label>
      <label class="row note" style="gap:8px;margin:8px 0"><input type="checkbox" data-st-set="quietPrayer" ${cfg.quietPrayer?'checked':''}> ${L('احترام هدوء أوقات الصلاة','Prayer-aware quiet times')}</label>
      <label class="note">${L('الحد الأقصى اليومي','Daily frequency cap')}</label>
      <input class="field" type="number" min="1" max="7" data-st-setcap value="${cfg.cap}" style="margin:4px 0 8px;max-width:120px">
      <label class="note">${L('القالب الافتراضي','Default template')}</label>
      <div class="chips" style="margin:6px 0">${Object.entries(TPLS).map(([k,v])=>`<button type="button" class="chip ${cfg.defaultTpl===k?'on':''}" data-st-deftpl="${k}" style="min-height:44px">${v.name()}</button>`).join('')}</div>
      <div class="eyebrow" style="margin-top:10px">${L('أنواع المحتوى','Content types')}</div>
      <div class="chips" style="margin:6px 0">
        ${Object.keys(defCfg.types).map(t=>`<label class="chip ${cfg.types[t]?'on':''}" style="min-height:44px"><input type="checkbox" data-st-type="${t}" ${cfg.types[t]?'checked':''} style="margin-inline-end:6px">${esc(t)}</label>`).join('')}
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="btn s2 sm" data-st-regen style="min-height:44px">${L('إعادة توليد اليوم','Regenerate today')}</button>
        <button type="button" class="btn s2 sm" data-st-revoke style="min-height:44px">${L('إلغاء ومسح القائمة','Revoke & clear queue')}</button>
      </div>
      <p class="note" style="margin-top:10px;font-size:13px">${ic('lock',14)} ${L('الخصوصية: كل البيانات محلية على هذا الجهاز فقط.','Privacy: all data stays locally on this device only.')}</p>
    </div>`;

  const renderBody=()=>{
    if(cfg.tab==='card') return renderCardStudio();
    if(cfg.tab==='video') return renderVideoStudio();
    if(cfg.tab==='drafts') return renderDrafts();
    if(cfg.tab==='autopost') return renderAutopost();
    if(cfg.tab==='settings') return renderSettings();
    return renderQueue();
  };

  const draw=()=>{
    el.innerHTML=`<div class="scr studio" style="padding-bottom:120px">
      ${title(L('استوديو البطاقات والفيديو','Cards & Video Studio'),L('نصوص موثّقة فقط · يبقى ما تصنعه على جهازك حتى تشاركه','Sourced texts only · what you make stays on your device until you share it'))}
      <div class="chips" style="margin-bottom:10px;flex-wrap:wrap">
        ${TABS.map(([k,l])=>`<button type="button" class="chip ${cfg.tab===k?'on':''}" data-st-tab="${k}" aria-pressed="${cfg.tab===k}" style="min-height:44px">${l}</button>`).join('')}
      </div>
      <div data-st-body>${renderBody()}</div>
    </div>`;

    el.oninput=ev=>{
      const it=getActive();
      if(!it) return;
      if(ev.target.matches('[data-st-refl]')){ updateItem(it.id,{reflection:ev.target.value}); persist(cfg); }
      if(ev.target.matches('[data-st-cap]')){ updateItem(it.id,{caption:ev.target.value}); persist(cfg); }
      if(ev.target.matches('[data-st-alt]')){ updateItem(it.id,{alt:ev.target.value}); persist(cfg); }
      if(ev.target.matches('[data-st-tags]')){ updateItem(it.id,{hashtags:ev.target.value}); persist(cfg); }
      if(ev.target.matches('[data-st-vdur]')){ cfg.videoDur=Number(ev.target.value)||8; persist(cfg); const b=$('[data-st-body]',el); if(b) b.innerHTML=renderBody(); }
    };
    el.onchange=ev=>{
      const it=getActive();
      if(ev.target.matches('[data-st-chk]') && it){
        const k=ev.target.dataset.stChk;
        const r=Object.assign({},it.rights||{own:false,source:true,noPeople:false});
        r[k]=ev.target.checked;
        updateItem(it.id,{rights:r}); persist(cfg);
      }
      if(ev.target.matches('[data-st-set]')){ cfg[ev.target.dataset.stSet]=ev.target.checked; persist(cfg); }
      if(ev.target.matches('[data-st-type]')){ cfg.types[ev.target.dataset.stType]=ev.target.checked; persist(cfg); }
      if(ev.target.matches('[data-st-setcap]')){ cfg.cap=Math.max(1,Math.min(7,Number(ev.target.value)||5)); persist(cfg); }
    };
    el.onclick=ev=>{
      const hit=sel=>ev.target.closest(sel);
      let b;
      if(b=hit('[data-st-tab]')){ cfg.tab=b.dataset.stTab; persist(cfg); draw(); return; }
      if(b=hit('[data-st-act]')){
        const id=b.dataset.stId, act=b.dataset.stAct;
        if(act==='approve'){ updateItem(id,{status:'approved'}); logAudit('approve',id); persist(cfg); draw(); toast(L('تمت الموافقة محلياً','Approved locally')); return; }
        if(act==='reject'){ updateItem(id,{status:'rejected'}); logAudit('reject',id); persist(cfg); draw(); toast(L('تم الرفض محلياً','Rejected locally')); return; }
        if(act==='schedule'){ updateItem(id,{status:'scheduled',scheduledFor:dayKey()+' 09:00'}); logAudit('schedule-local',id); persist(cfg); draw(); toast(L('جُدول كتذكير محلي فقط','Scheduled as local reminder only')); return; }
        if(act==='edit'){ cfg.activeId=id; cfg.tab='card'; persist(cfg); draw(); return; }
      }
      if(b=hit('[data-st-tpl]')){ const it=getActive(); if(it){ updateItem(it.id,{template:b.dataset.stTpl}); persist(cfg); draw(); const t=TPLS[b.dataset.stTpl]; if(t&&t.art) artImg(t.art); } return; }
      if(b=hit('[data-st-size]')){ const it=getActive(); if(it){ updateItem(it.id,{size:b.dataset.stSize}); persist(cfg); draw(); } return; }
      if(b=hit('[data-st-font]')){ const it=getActive(); if(it){ updateItem(it.id,{font:b.dataset.stFont}); persist(cfg); draw(); } return; }
      if(b=hit('[data-st-tsz]')){ const it=getActive(); if(it){ updateItem(it.id,{tsz:b.dataset.stTsz}); persist(cfg); draw(); } return; }
      if(hit('[data-st-tr]')){ const it=getActive(); if(it){ updateItem(it.id,{noTr:!it.noTr}); persist(cfg); draw(); } return; }
      if(b=hit('[data-st-deftpl]')){ cfg.defaultTpl=b.dataset.stDeftpl; persist(cfg); draw(); return; }
      if(hit('[data-st-savedraft]')){
        const it=getActive();
        if(it){
          const copy=Object.assign({},it,{id:'draft-'+Date.now(),locked:true,createdAt:new Date().toISOString()});
          cfg.drafts.unshift(copy); logAudit('save-draft',copy.id);
          if(persist(cfg)) toast(L('تم الحفظ في المسودات','Saved to drafts'));
        }
        return;
      }
      if(b=hit('[data-st-load]')){ cfg.activeId=b.dataset.stLoad; cfg.tab='card'; persist(cfg); draw(); return; }
      if(b=hit('[data-st-dup]')){
        const d=cfg.drafts.find(x=>x.id===b.dataset.stDup);
        if(d){ cfg.drafts.unshift(Object.assign({},d,{id:'draft-'+Date.now()})); persist(cfg); draw(); }
        return;
      }
      if(b=hit('[data-st-del]')){ cfg.drafts=cfg.drafts.filter(x=>x.id!==b.dataset.stDel); logAudit('delete-draft',b.dataset.stDel); persist(cfg); draw(); return; }
      if(hit('[data-st-png]') || hit('[data-st-png-fb]')){
        const it=getActive();
        if(!it) return;
        const isFb=!!hit('[data-st-png-fb]');
        if(!isFb && !(it.rights&&it.rights.own&&it.rights.noPeople)){
          toast(L('أكمل قائمة الحقوق والموافقة أولاً','Complete the rights & consent checklist first'));
          return;
        }
        const tp=TPLS[it.template]||{}, fam=(FONTS[it.font]||FONTS[defFontKey()])[0], _cf=cardFontFam();
        Promise.all([artImg(tp.art), (document.fonts&&document.fonts.load)?document.fonts.load(`54px '${fam}'`).catch(()=>{}):null, (_cf&&document.fonts&&document.fonts.load)?document.fonts.load(`400 30px '${_cf}'`,'بسم الله').catch(()=>{}):null]).then(()=>{ try{
          const cv=renderCardToCanvas(it,isFb?'9:16':it.size);
          const a=document.createElement('a'); a.href=cv.toDataURL('image/png'); a.download=`athar-studio-${it.id}.png`; a.click();
          cfg.exports.unshift({at:new Date().toISOString(),kind:isFb?'PNG-9:16':'PNG-'+it.size,source:it.source});
          logAudit('export-png',it.id); persist(cfg);
          toast(L('تم تنزيل البطاقة','Card downloaded'));
        }catch(_){ toast(L('تعذّر التصدير','Export failed')); } });
        return;
      }
      if(hit('[data-st-copycap]')){
        const it=getActive();
        if(it){
          const txt=`${it.caption||it.en}\n${it.hashtags||''}\n— ${it.source}`.trim();
          if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(()=>toast(L('تم النسخ','Copied'))).catch(()=>toast(L('تعذّر النسخ','Could not copy')));
          else toast(txt.slice(0,80));
        }
        return;
      }
      if(hit('[data-st-share]')){
        const it=getActive();
        if(!it) return;
        const txt=`${it.caption||it.en}\n— ${it.source}`;
        if(navigator.share) navigator.share({title:it.titleEn||'Athar Tayyib',text:txt}).catch(()=>{});
        else toast(L('المشاركة غير مدعومة هنا — استخدم تنزيل PNG','Share unavailable — use Download PNG'));
        return;
      }
      if(hit('[data-st-webm]')){
        const it=getActive(); if(!it) return;
        if(typeof MediaRecorder==='undefined' || !HTMLCanvasElement.prototype.captureStream){
          toast(L('WebM غير مدعوم — استخدم PNG','WebM unsupported — use PNG fallback')); return;
        }
        try{
          const cv=renderCardToCanvas(it,'9:16',{progress:0});
          const stream=cv.captureStream(15);
          const rec=new MediaRecorder(stream,{mimeType:'video/webm'});
          const chunks=[];
          rec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
          rec.onstop=()=>{
            const blob=new Blob(chunks,{type:'video/webm'});
            const url=URL.createObjectURL(blob);
            const a=document.createElement('a'); a.href=url; a.download=`athar-studio-${it.id}.webm`; a.click();
            setTimeout(()=>URL.revokeObjectURL(url),4000);
            cfg.exports.unshift({at:new Date().toISOString(),kind:'WebM-9:16',source:it.source});
            logAudit('export-webm',it.id); persist(cfg);
            toast(L('تم تنزيل الفيديو','Video downloaded'));
          };
          rec.start();
          setTimeout(()=>rec.stop(),Math.min(2000,Math.max(800,cfg.videoDur*150)));
          toast(L('جاري إنشاء WebM…','Recording WebM…'));
        }catch(_){ toast(L('تعذّر تصدير WebM — استخدم PNG','WebM export failed — use PNG fallback')); }
        return;
      }
      if(hit('[data-st-regen]')){ cfg.queue=genToday(); cfg.queueDate=dayKey(); logAudit('regen',cfg.queueDate); persist(cfg); draw(); toast(L('تم التوليد محلياً','Regenerated locally')); return; }
      if(hit('[data-st-revoke]')){ cfg.autoGen=false; cfg.queue=[]; cfg.queueDate=''; logAudit('revoke-clear'); persist(cfg); draw(); toast(L('تم الإيقاف ومسح القائمة','Disabled and cleared queue')); return; }
    };
  };
  draw();
};
const VERIFIED_FONTS=[
  {id:'Amiri Quran',ar:'أميري قرآن',en:'Amiri Quran',file:'fonts/fs/amiri-quran-arabic-400-normal.woff2',lic:'SIL OFL 1.1',src:'Khaled Hosny / Fontsource',proofAr:'مُدقّق للرسم العثماني (وزن 400)',proofEn:'Proofread Uthmani Naskh (weight 400)',bold:0,ctxs:['reader']},
  {id:'KFGQPC Hafs',ar:'مجمع الملك فهد — حفص (QPC v2.2)',en:'KFGQPC Hafs (QPC v2.2)',file:'fonts/kfgqpc-hafs-v22.woff2',lic:'KFGQPC Waqf / QUL CC BY 4.0',src:'King Fahd Complex via QUL',proofAr:'مُدقّق لمصحف المدينة برواية حفص (وزن 400)',proofEn:'Proofread Madinah Hafs script (weight 400)',bold:0,ctxs:['reader']},
  {id:'DigitalKhatt',ar:'الخط الرقمي القرآني (DigitalKhatt v2)',en:'DigitalKhatt Qur’an v2',file:'fonts/digitalkhatt-v2.woff2',lic:'Open Qur’anic Font / QUL bundle',src:'DigitalKhatt via QUL',proofAr:'مُدقّق للرسم العثماني المتصل (وزن 400)',proofEn:'Proofread OpenType Uthmani shaping (weight 400)',bold:0,ctxs:['reader']},
  {id:'me_quran',ar:'مصحف ME Quran',en:'ME Quran',file:'fonts/me-quran.woff2',lic:'Open Waqf / Tanzil & QUL',src:'Meor Ridzuan via Tanzil/QUL',proofAr:'مُدقّق لنص تنزيل العثماني (وزن 400)',proofEn:'Proofread for Tanzil Uthmani text (weight 400)',bold:0,ctxs:['reader']},
  {id:'Scheherazade New',ar:'شهرزاد الجديد',en:'Scheherazade New',file:'fonts/fs/scheherazade-new-arabic-400/700.woff2',lic:'SIL OFL 1.1',src:'SIL International',proofAr:'نسخ عربي واسع التشكيل (يدعم العريض 700)',proofEn:'Extended vocalized Naskh (supports Bold 700)',bold:700,ctxs:['reader','adhkar','cards']},
  {id:'Amiri',ar:'أميري نسخ',en:'Amiri Naskh',file:'fonts/fs/amiri-arabic-400/700.woff2',lic:'SIL OFL 1.1',src:'Khaled Hosny / Bulaq revival',proofAr:'نسخ بولاقي للأذكار والمتون (يدعم العريض 700)',proofEn:'Classical Naskh for adhkar & prose (Bold 700)',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Noto Naskh Arabic',ar:'نوتو نسخ عربي',en:'Noto Naskh Arabic',file:'fonts/fs/noto-naskh-arabic-400/600/700.woff2',lic:'SIL OFL 1.1',src:'Google Noto / Monotype',proofAr:'نسخ واضح للأذكار والواجهة (يدعم العريض 700)',proofEn:'Clear Naskh for adhkar & UI (Bold 700)',bold:700,ctxs:['adhkar','ui','headings','cards']},
  {id:'IBM Plex Sans Arabic',ar:'آي بي إم بليكس عربي',en:'IBM Plex Sans Arabic',file:'fonts/fs/ibm-plex-sans-arabic-400/600.woff2',lic:'SIL OFL 1.1',src:'IBM / Bold Monday',proofAr:'خط حديث للعناوين والأذكار (وزن 600)',proofEn:'Modern UI, headings & adhkar (Semi-bold 600)',bold:700,ctxs:['adhkar','ui','headings','cards']},
  {id:'Reem Kufi',ar:'ريم كوفي (للعناوين والبطاقات)',en:'Reem Kufi (Headings & Cards)',file:'fonts/fs/reem-kufi-arabic-400/600.woff2',lic:'SIL OFL 1.1',src:'Khaled Hosny',proofAr:'كوفي فاطمي للعناوين والبطاقات فقط (لا للمصحف)',proofEn:'Display Kufi for headings/cards only (not Mushaf)',bold:700,ctxs:['headings','cards']},
  {id:'Noto Kufi Arabic',ar:'نوتو كوفي (للعناوين والبطاقات)',en:'Noto Kufi Arabic (Headings & Cards)',file:'fonts/fs/noto-kufi-arabic-400/600.woff2',lic:'SIL OFL 1.1',src:'Google Noto',proofAr:'كوفي هندسي للعناوين والواجهة فقط (لا للمصحف)',proofEn:'Geometric Kufi for headings/UI only (not Mushaf)',bold:700,ctxs:['adhkar','ui','headings','cards']},
  {id:'Manrope',ar:'مانروب',en:'Manrope',file:'fonts/fs/manrope-latin-400/600/700.woff2',lic:'SIL OFL 1.1',src:'Mikhail Sharanda / Fontsource',proofAr:'خط واجهة التطبيق اللاتينية والأرقام',proofEn:'UI body font (Latin & numerals)',bold:700,ctxs:['ui']},
  {id:'Atkinson Hyperlegible',ar:'واضح جدًا (أتكينسون)',en:'Atkinson Hyperlegible',file:'fonts/fs/atkinson-hyperlegible-latin-400/700.woff2',lic:'SIL OFL 1.1',src:'Braille Institute / Fontsource',proofAr:'خط واضح جدًا لواجهة التطبيق',proofEn:'High-legibility UI body font',bold:700,ctxs:['ui']},
  {id:'Aref Ruqaa',ar:'عارف رقعة (للعناوين والبطاقات)',en:'Aref Ruqaa (Headings & Cards)',file:'fonts/fs/aref-ruqaa-arabic-400/700.woff2',lic:'SIL OFL 1.1',src:'Abdullah Aref',proofAr:'رقعة كلاسيكي للعناوين والبطاقات (يدعم العريض 700)',proofEn:'Classical Ruq’ah for headings/cards (Bold 700)',bold:700,ctxs:['headings','cards']},
  {id:'Noto Nastaliq Urdu',ar:'نوتو نستعليق أردو (للترجمة والبطاقات)',en:'Noto Nastaliq Urdu (Urdu & Cards)',file:'fonts/fs/noto-nastaliq-urdu-arabic-400/600.woff2',lic:'SIL OFL 1.1',src:'Google Noto',proofAr:'نستعليق للنصوص الأردية والبطاقات (ليس مصحف إندوباك)',proofEn:'Urdu Nastaliq prose/cards (not IndoPak Mushaf)',bold:600,ctxs:['cards']},
  {id:'Readex Pro',ar:'ريدكس برو',en:'Readex Pro',file:'fonts/ar/readex-pro.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Cairo',ar:'القاهرة',en:'Cairo',file:'fonts/ar/cairo.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Alexandria',ar:'الإسكندرية',en:'Alexandria',file:'fonts/ar/alexandria.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Tajawal',ar:'تجوال',en:'Tajawal',file:'fonts/ar/tajawal.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Almarai',ar:'المراعي',en:'Almarai',file:'fonts/ar/almarai.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Rubik',ar:'روبيك',en:'Rubik',file:'fonts/ar/rubik.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Mada',ar:'مدى',en:'Mada',file:'fonts/ar/mada.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Zain',ar:'زين',en:'Zain',file:'fonts/ar/zain.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Markazi Text',ar:'مركزي',en:'Markazi Text',file:'fonts/ar/markazi-text.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'الأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Lateef',ar:'لطيف',en:'Lateef',file:'fonts/ar/lateef.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'الأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Harmattan',ar:'هرمتان',en:'Harmattan',file:'fonts/ar/harmattan.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'الأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Alkalami',ar:'القلم',en:'Alkalami',file:'fonts/ar/alkalami.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'الأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:0,ctxs:['adhkar','headings','cards']},
  {id:'Ruwudu',ar:'روودو',en:'Ruwudu',file:'fonts/ar/ruwudu.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'الأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Rakkas',ar:'رقّاص',en:'Rakkas',file:'fonts/ar/rakkas.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Katibeh',ar:'كاتبة',en:'Katibeh',file:'fonts/ar/katibeh.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'El Messiri',ar:'المسيري',en:'El Messiri',file:'fonts/ar/el-messiri.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']},
  {id:'Mirza',ar:'ميرزا',en:'Mirza',file:'fonts/ar/mirza.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']},
  {id:'Jomhuria',ar:'جمهورية',en:'Jomhuria',file:'fonts/ar/jomhuria.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Lalezar',ar:'لاله‌زار',en:'Lalezar',file:'fonts/ar/lalezar.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Marhey',ar:'مرحي',en:'Marhey',file:'fonts/ar/marhey.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']},
  {id:'Vibes',ar:'فايبس',en:'Vibes',file:'fonts/ar/vibes.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Blaka',ar:'بلاكا',en:'Blaka',file:'fonts/ar/blaka.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Badeen Display',ar:'بدين',en:'Badeen Display',file:'fonts/ar/badeen-display.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Qahiri',ar:'قاهري',en:'Qahiri',file:'fonts/ar/qahiri.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Kufam',ar:'كوفام',en:'Kufam',file:'fonts/ar/kufam.woff2',lic:'SIL OFL 1.1',src:'Google Fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']},
  {id:'Bouazzi Maghribi',ar:'المغربي البوعزي',en:'Bouazzi Maghribi',file:'fonts/ar/bouazzi-maghribi.woff2',lic:'SIL OFL 1.1',src:'github.com/aleftypefoundry/bouazzi-maghribi',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن، لا واجهة التطبيق',proofEn:'Headings & cards only — never Qur’an ayah text, never UI body',bold:0,ctxs:['headings','cards']},
  {id:'LaylaThuluth',ar:'الثلث',en:'LaylaThuluth',file:'fonts/ar/layla-thuluth.ttf',lic:'SIL OFL 1.1',src:'Mohammed Isam via Fedora layla-fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن، لا واجهة التطبيق؛ وزن واحد، نصوص قصيرة غير مشكولة',proofEn:'Headings & cards only — never Qur’an ayah text, never UI body; single weight, short unvocalized text',bold:0,ctxs:['headings','cards']},
  {id:'LaylaDiwani',ar:'الديواني',en:'LaylaDiwani',file:'fonts/ar/layla-diwani.ttf',lic:'SIL OFL 1.1',src:'Mohammed Isam via Fedora layla-fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن، لا واجهة التطبيق؛ وزن واحد، نصوص قصيرة غير مشكولة',proofEn:'Headings & cards only — never Qur’an ayah text, never UI body; single weight, short unvocalized text',bold:0,ctxs:['headings','cards']},
  {id:'LaylaRuqaa',ar:'رقعة ليلى',en:'LaylaRuqaa',file:'fonts/ar/layla-ruqaa.ttf',lic:'SIL OFL 1.1',src:'Mohammed Isam via Fedora layla-fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن، لا واجهة التطبيق؛ وزن واحد، نصوص قصيرة غير مشكولة',proofEn:'Headings & cards only — never Qur’an ayah text, never UI body; single weight, short unvocalized text',bold:0,ctxs:['headings','cards']},
  {id:'LaylaKoufi',ar:'كوفي ليلى',en:'LaylaKoufi',file:'fonts/ar/layla-koufi.ttf',lic:'SIL OFL 1.1',src:'Mohammed Isam via Fedora layla-fonts',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن، لا واجهة التطبيق؛ وزن واحد، نصوص قصيرة غير مشكولة',proofEn:'Headings & cards only — never Qur’an ayah text, never UI body; single weight, short unvocalized text',bold:0,ctxs:['headings','cards']},
  {id:'Noto Sans Arabic',ar:'نوتو سانس',en:'Noto Sans Arabic',file:'fonts/ar/noto-sans-arabic-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','adhkar','headings','cards']},
  {id:'Vazirmatn',ar:'وزير متن',en:'Vazirmatn',file:'fonts/ar/vazirmatn-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','adhkar','headings','cards']},
  {id:'Estedad',ar:'استعداد',en:'Estedad',file:'fonts/ar/estedad-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Beiruti',ar:'بيروتي',en:'Beiruti',file:'fonts/ar/beiruti-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Alyamama',ar:'اليمامة',en:'Alyamama',file:'fonts/ar/alyamama-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Fustat',ar:'الفسطاط',en:'Fustat',file:'fonts/ar/fustat-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Changa',ar:'تشانغا',en:'Changa',file:'fonts/ar/changa-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Baloo Bhaijaan 2',ar:'بالو بهايجان',en:'Baloo Bhaijaan 2',file:'fonts/ar/baloo-bhaijaan-2-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Playpen Sans Arabic',ar:'بلاي بن (خط يد)',en:'Playpen Sans Arabic',file:'fonts/ar/playpen-sans-arabic-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Mikhak',ar:'ميخك',en:'Mikhak',file:'fonts/ar/mikhak-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'واجهة التطبيق والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'UI, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['ui','headings','cards']},
  {id:'Parastoo',ar:'پرستو',en:'Parastoo',file:'fonts/ar/parastoo-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'للأذكار والعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Adhkar, headings & cards only — never Qur’an ayah text',bold:700,ctxs:['adhkar','headings','cards']},
  {id:'Gulzar',ar:'گلزار (نستعليق)',en:'Gulzar',file:'fonts/ar/gulzar-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:0,ctxs:['headings','cards']},
  {id:'Lemonada',ar:'ليمونادة',en:'Lemonada',file:'fonts/ar/lemonada-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']},
  {id:'Handjet',ar:'هاندجت',en:'Handjet',file:'fonts/ar/handjet-400.woff2',lic:'SIL OFL 1.1',src:'Google Fonts / Fontsource',proofAr:'للعناوين والبطاقات فقط — لا لنص القرآن',proofEn:'Headings & cards only — never Qur’an ayah text',bold:700,ctxs:['headings','cards']}
];
const GATED_FONTS=[
  ['mushaf-kufi','الكوفي المصحفي القديم','Classical Mushaf Kufi','غير مضمّن — بانتظار خط كوفي مصحفي مرخّص ومُدقّق لعلامات الوقف','Not in repo — licence & Uthmani waqf-mark proofreading pending'],
  ['quran-ruqaa','الرقعة المشكول للمتون والمصحف','Vocalized Qur’an Ruq’ah','غير مضمّن للتلاوة المشكولة — بانتظار تدقيق تراكب الحركات والترخيص','Not in repo for full-tashkeel scripture — harakat collision & licence audit pending'],
  ['indopak-nastaliq','مصحف نستعليق / إندوباك (١٥ سطراً)','Nastaliq / IndoPak Qur’an Mushaf','غير مضمّن — نوتو نستعليق للأردية فقط ولا يُستبدل به رسم المصحف','Not in repo — Noto Nastaliq is Urdu-only; never substituted for IndoPak Qur’an symbols'],
  ['warsh-qalun','خطوط ورش وقالون الرقمية (Uthmanic Warsh / Qalun)','Warsh & Qalun Uthmanic Fonts','تُستخدم داخل قسم القراءات (مسودة بانتظار الاعتماد العلمي)','Used inside the Qira’at section (draft awaiting scholar certification)']
];
SCREENS.fonts=(el)=>{
  let sample='fatiha', pvOpen=false, qText='', cmpOpen=false, cmpCtx='reader', cmpSize=28, cmpIds=[];
  const openInfo=new Set();
  const getDraft=()=>({
    q:(S.fonts&&S.fonts.q)||'Amiri Quran',
    ar:(S.fonts&&S.fonts.ar)||'Amiri',
    ui:(S.fonts&&S.fonts.ui)||'',
    h:(S.fonts&&S.fonts.h)||'',
    card:(S.fonts&&S.fonts.card)||'',
    z:+(S.fonts&&S.fonts.z)||100,
    w:+(S.fonts&&S.fonts.w)||500,
    as:(S.fonts&&S.fonts.as!=null)?+S.fonts.as:2,
    qs:(S.fonts&&S.fonts.qs!=null)?+S.fonts.qs:2,
    fs:S.fs||26,
    qlh:+(S.fonts&&S.fonts.qlh)||2.1,
    arlh:+(S.fonts&&S.fonts.arlh)||1.85,
    qb:!!(S.fonts&&S.fonts.qb),
    arb:!!(S.fonts&&S.fonts.arb)
  });
  let draft=getDraft();
  if(!(D&&D.length)) ensureQuran().then(()=>{ if(cur.r==='fonts'&&el.isConnected) draw(); }).catch(()=>{});

  const ico=(file,sz=40)=>`<img data-fn-icon src="icons3d/${file}" width="${sz}" height="${sz}" loading="lazy" alt="" style="flex:none;border-radius:10px">`;
  const SMP={
    reader:'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    adhkar:'أستغفر الله وأتوب إليه',
    ui:'أثر طيّب Athar Tayyib ١٢٣',
    headings:'أثر طيّب رفيقك',
    cards:'بطاقة مشاركة'
  };
  const SEC_META=[
    ['reader','icon-quran-3d.webp',L('قارئ القرآن','Qur’an Reader'),L('خطوط مصحف موثّقة فقط','Verified Qur’an script fonts only')],
    ['adhkar','icon-adhkar-3d.webp',L('الأذكار والنصوص','Adhkar & Arabic Text'),L('للأذكار والمتون العربية','For adhkar & Arabic prose')],
    ['ui','icon-settings-3d.webp',L('واجهة التطبيق','App UI'),L('الأزرار والقوائم والنصوص العامة','Buttons, menus & general UI')],
    ['headings','icon-arabic-3d.webp',L('العناوين','Headings'),L('الخطوط الزخرفية للعناوين فقط — لا لنص القرآن','Display fonts for headings only — never Qur’an ayah text')],
    ['cards','icon-create-card.webp',L('البطاقات واستوديو البطاقات','Cards & Card Studio'),L('الآية تتبع خط القرآن أعلاه؛ العنوان يتبع خط البطاقات','Ayah follows Qur’an font above; title/source follows card font')]
  ];
  const curFor=(ctx)=>ctx==='reader'?draft.q:ctx==='adhkar'?draft.ar:ctx==='ui'?draft.ui:ctx==='headings'?draft.h:draft.card;
  const setFor=(ctx,val)=>{ if(ctx==='reader') draft.q=val||'Amiri Quran'; else if(ctx==='adhkar') draft.ar=val||'Amiri'; else if(ctx==='ui') draft.ui=val||''; else if(ctx==='headings') draft.h=val||''; else draft.card=val||''; };

  const qSampleHTML=()=>{
    const sty=`font-family:'${draft.q}',serif;font-size:${draft.fs}px;line-height:${draft.qlh};font-weight:${(draft.qb&&FONT_BOLD_WEIGHT[draft.q])||400};direction:rtl;text-align:center`;
    if(!(D&&D.length)) return `<p class="note" data-fn-pv-q>${T('loading')}</p>`;
    if(sample==='kursi'){
      const ay=D[1]&&D[1][4]&&D[1][4][254]?D[1][4][254][0]:'';
      return `<div data-fn-pv-q style="${sty}">${esc(ay)} <span class="mark">${arN(255)}</span></div>`;
    }
    const fatiha=(D[0]&&D[0][4]||[]).slice(0,2).map((v,i)=>`${esc(v[0])} <span class="mark">${arN(i+1)}</span>`).join(' ');
    return `<div data-fn-pv-q style="${sty}">${fatiha}</div>`;
  };

  const rowHTML=(ctx,f,isDefault=false,isGallery=false)=>{
    const id=isDefault?'':f.id;
    const sel=curFor(ctx)===id;
    const ik=ctx+'|'+id;
    const infoOn=openInfo.has(ik);
    const fam=isDefault?(ctx==='cards'?draft.ar:''):f.id;
    const nm=isDefault?(ctx==='ui'?L('افتراضي النمط','Style default'):ctx==='headings'?L('افتراضي السمة','Theme default'):L('يتبع الأذكار','Follow adhkar')):`${esc(f.ar)} · ${esc(f.en)}`;
    const searchKey=isDefault?'default افتراضي':`${f.ar} ${f.en} ${f.id}`.toLowerCase();
    const licLine=isDefault?'':`<div data-fn-lic="${esc(ik)}" class="note" ${infoOn?'':'hidden'} style="font-size:12px;padding:6px 10px 8px;border-top:1px solid var(--line)">${esc(f.lic)}${L('',' · '+esc(f.src))} — ${esc(L(f.proofAr||'',f.proofEn||''))}</div>`;
    const smpSty=isGallery?'font-size:20px;line-height:1.45;text-align:center;margin-top:4px':'font-size:26px;line-height:1.9;text-align:start;margin-top:4px';
    return `<div class="card" data-fn-row data-fn-skey="${esc(searchKey)}" style="margin:0;padding:0;overflow:hidden;${sel?'border:2px solid var(--accent)':''}">
      <div style="display:flex;align-items:stretch;min-height:44px">
        <button type="button" class="tap" data-fn-pick="${esc(id)}" data-fn-ctxpick="${ctx}" aria-pressed="${sel}" style="flex:1;min-width:0;min-height:44px;padding:${isGallery?'6px 8px':'10px 12px'};background:none;border:0;color:inherit;text-align:start;cursor:pointer">
          <div style="font-size:13px;line-height:1.25;opacity:.85;display:flex;align-items:center;gap:4px"><b>${sel?'✓ ':''}${nm}</b></div>
          <div data-fn-sample ${fam?`data-fn-fam="${esc(fam)}"`:''} dir="rtl" style="${smpSty};overflow-wrap:anywhere;${sel&&fam?`font-family:'${esc(fam)}',serif`:''}">${SMP[ctx]}</div>
        </button>
        ${isDefault?'':`<button type="button" class="ib" data-fn-info="${esc(ik)}" aria-expanded="${infoOn}" aria-label="${L('معلومات الترخيص','Licence info')}" style="width:44px;min-width:44px;min-height:44px;align-self:flex-start;border:0;background:none;color:var(--ink2);font-size:16px">ⓘ</button>`}
      </div>
      ${licLine}
    </div>`;
  };

  const applyFilter=(q)=>{
    qText=q;
    const ql=q.trim().toLowerCase();
    let totalVis=0;
    el.querySelectorAll('[data-fn-section]').forEach(sec=>{
      if(sec.dataset.fnSection==='sizes') return;
      let vis=0;
      sec.querySelectorAll('[data-fn-row]').forEach(row=>{
        const hit=!ql||(row.dataset.fnSkey||'').includes(ql);
        row.hidden=!hit;
        if(hit){ vis++; totalVis++; }
      });
      sec.hidden=ql?vis===0:false;
    });
    const nr=el.querySelector('[data-fn-noresults]');
    if(nr) nr.hidden=!(ql&&totalVis===0);
  };

  const observeLazy=()=>{
    const nodes=[...el.querySelectorAll('[data-fn-sample][data-fn-fam]')];
    if(!nodes.length) return;
    const loadFam=n=>{ const f=n.dataset.fnFam; if(f&&!n.style.fontFamily) n.style.fontFamily=`'${f}',serif`; };
    if(typeof IntersectionObserver==='undefined'){ nodes.forEach(loadFam); return; }
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){ loadFam(en.target); io.unobserve(en.target); } });
    },{rootMargin:'400px'});
    nodes.forEach(n=>io.observe(n));
  };

  const rng=(k,lab,min,max,step,show)=>`<label style="display:block;margin:10px 0"><div class="between"><span>${lab}</span><b>${show(draft[k])}</b></div><input type="range" min="${min}" max="${max}" step="${step}" value="${draft[k]}" data-fn-rng="${k}" aria-label="${esc(lab)}" style="width:100%;min-height:44px"></label>`;

  const compareHTML=()=>{
    if(!cmpOpen) return '';
    const list=VERIFIED_FONTS.filter(f=>f.ctxs.includes(cmpCtx));
    if(!cmpIds.length){ const d=curFor(cmpCtx); cmpIds=(d&&list.some(f=>f.id===d))?[d]:list.slice(0,2).map(f=>f.id); }
    cmpIds=cmpIds.filter(id=>list.some(f=>f.id===id)).slice(0,3);
    const txt=cmpCtx==='reader'?((D&&D[0]&&D[0][4]&&D[0][4][0])?D[0][4][0][0]:SMP.reader):SMP[cmpCtx];
    return `<div class="card" data-fn-compare style="margin-top:10px;border:2px solid var(--accent)">
      <div class="between" style="gap:8px;margin-bottom:8px"><b>${L('مقارنة الخطوط (حتى ٣)','Compare Fonts (max 3)')}</b><button type="button" class="chip" data-fn-compare-close style="min-height:44px">✕</button></div>
      <div class="chips" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">${SEC_META.map(([ctx,,hd])=>`<button type="button" class="chip ${cmpCtx===ctx?'on':''}" data-fn-cmp-ctx="${ctx}" style="min-height:44px">${hd}</button>`).join('')}</div>
      <div class="chips" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">${list.map(f=>`<button type="button" class="chip ${cmpIds.includes(f.id)?'on':''}" data-fn-cmp-pick="${esc(f.id)}" style="min-height:44px">${esc(f.ar)}</button>`).join('')}</div>
      <label style="display:block;margin:8px 0"><div class="between"><span>${L('حجم المعاينة','Preview size')}</span><b data-fn-cmp-sizeval>${num(cmpSize)}px</b></div><input type="range" min="16" max="48" step="1" value="${cmpSize}" data-fn-cmp-size style="width:100%;min-height:44px"></label>
      <div style="display:grid;gap:8px">${cmpIds.map(id=>{ const f=list.find(x=>x.id===id); if(!f) return ''; return `<div class="card" style="margin:0;padding:10px"><div class="between" style="gap:8px;margin-bottom:6px"><b>${esc(f.ar)} · ${esc(f.en)}</b><button type="button" class="chip" data-fn-cmp-select="${esc(f.id)}" style="min-height:44px">${L('اختيار','Select')}</button></div><div data-fn-cmp-sample dir="rtl" style="font-family:'${esc(f.id)}',serif;font-size:${cmpSize}px;line-height:1.8">${esc(txt)}</div></div>`; }).join('')}</div>
    </div>`;
  };

  const draw=()=>{
    const dirty=JSON.stringify(draft)!==JSON.stringify(getDraft());
    const cardFam=draft.card||draft.h||draft.ar||'Amiri';
    el.innerHTML=`<div class="scr" style="padding-bottom:240px">
      ${title(L('الخطوط','Fonts'),L('كل إعدادات الخطوط والأحجام والأوزان في صفحة واحدة','All font, size, and weight settings on one page'),'',true)}

      ${thCard()}
      <div data-fn-toolbar style="position:sticky;top:calc(env(safe-area-inset-top) + 48px);z-index:8;background:var(--bg);padding:8px 0;border-bottom:1px solid var(--line)">
        <div class="row" style="gap:6px;margin-bottom:8px">
          <input type="search" class="field grow" data-fn-search value="${esc(qText)}" placeholder="${L('ابحث عن خط','Search fonts')}" aria-label="${L('ابحث عن خط','Search fonts')}" style="min-height:44px">
          <button type="button" class="chip" data-fn-compare-open style="min-height:44px;flex:none">${L('قارن','Compare')}</button>
        </div>
        <div data-fn-catbar style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px">
          ${SEC_META.map(([ctx,icon,hd])=>`<button type="button" class="chip" data-fn-cat="${ctx}" style="min-height:44px;display:inline-flex;align-items:center;gap:6px;flex:none">${ico(icon,20)}<span>${hd}</span></button>`).join('')}
          <button type="button" class="chip" data-fn-cat="sizes" style="min-height:44px;display:inline-flex;align-items:center;gap:6px;flex:none">${ico('icon-zoom.webp',20)}<span>${L('الأحجام','Sizes')}</span></button>
        </div>
      </div>

      <p class="note" data-fn-noresults hidden style="margin:12px 4px;text-align:center">${L('لا توجد خطوط مطابقة.','No matching fonts found.')}</p>
      ${compareHTML()}

      ${SEC_META.map(([ctx,icon,hd,sub])=>{
        const list=VERIFIED_FONTS.filter(f=>f.ctxs.includes(ctx));
        const hasDef=ctx==='ui'||ctx==='headings'||ctx==='cards';
        const isGallery=ctx==='headings'||ctx==='cards';
        return `<div class="card" data-fn-section="${ctx}" style="margin-top:10px">
          <div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${ico(icon)}<div><b>${hd}</b><div class="note">${sub}</div></div></div>
          <div style="display:grid;${isGallery?'grid-template-columns:repeat(2,minmax(0,1fr));':''}gap:8px">${hasDef?rowHTML(ctx,null,true,isGallery):''}${list.map(f=>rowHTML(ctx,f,false,isGallery)).join('')}</div>
        </div>`;
      }).join('')}

      <div class="card" data-fn-section="sizes" style="margin-top:10px">
        <div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${ico('icon-zoom.webp')}<div><b>${L('الأحجام والأوزان','Sizes & Weights')}</b><div class="note">${L('تُطبّق بعد الضغط على «تطبيق»','Applied when you tap Apply')}</div></div></div>
        ${rng('z',L('حجم خط التطبيق','App text size'),85,140,5,v=>num(v)+'%')}
        ${rng('w',L('سُمك خط التطبيق','App text weight'),400,700,100,v=>num(v))}
        ${rng('as',L('سُمك الخط العربي','Arabic stroke weight'),0,6,1,v=>num(v))}
        ${rng('fs',L('حجم خط القرآن','Qur’an text size'),20,44,1,v=>num(v)+'px')}
        ${rng('qs',L('سُمك خط القرآن','Qur’an stroke weight'),0,6,1,v=>num(v))}
        ${rng('qlh',L('تباعد أسطر القرآن','Qur’an line-height'),1.6,2.6,0.1,v=>Number(v).toFixed(1))}
        ${rng('arlh',L('تباعد أسطر الأذكار','Adhkar line-height'),1.6,2.6,0.1,v=>Number(v).toFixed(1))}

      </div>

      <div class="card" data-fn-gated style="margin-top:10px">
        <div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${ico('icon-library-3d.webp')}<div><b>${L('خطوط بانتظار الترخيص أو التدقيق','Gated Fonts')}</b></div></div>
        ${GATED_FONTS.map(([id,ar,en,whyAr,whyEn])=>`<div data-fn-gated-item="${id}" style="border-top:1px solid var(--line);padding:8px 0"><b>${esc(ar)} · ${esc(en)}</b><div class="note">${esc(L(whyAr,whyEn))}</div></div>`).join('')}
      </div>

      <div class="card" data-fn-pronunciation style="margin-top:10px">
        <div class="row" style="gap:10px;align-items:center;margin-bottom:6px">${ico('icon-listen-3d.webp')}<div><b>${L('حوكمة النطق والخطوط','Pronunciation & Font Governance')}</b><div class="note">${L('جميع الخطوط المضمّنة مرخّصة (SIL OFL 1.1 / QUL) وتُحمّل عند الاختيار فقط.','All bundled fonts are licensed (SIL OFL 1.1 / QUL) and load lazily.')}</div></div></div>
      </div>

      <div data-fn-preview style="position:fixed;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 84px);z-index:12;padding:8px;border-radius:14px;background:var(--cardSolid,var(--bg));border:1px solid var(--accent);box-shadow:0 6px 24px rgba(0,0,0,.28)">
        <div class="between" style="gap:6px;margin-bottom:6px">
          <div style="min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:14px"><b>${esc(draft.q)}</b> · <span dir="rtl" style="font-family:'${esc(draft.q)}',serif">بِسْمِ اللَّهِ</span></div>
          <button type="button" class="chip" data-fn-pv-toggle aria-expanded="${pvOpen}" style="min-height:44px;flex:none">${pvOpen?L('إخفاء','Hide'):L('معاينة','Preview')}</button>
        </div>
        ${pvOpen?`<div style="max-height:38vh;overflow:auto;padding-top:6px;border-top:1px solid var(--line);margin-bottom:6px">
          <div class="chips" style="gap:6px;margin-bottom:6px"><button type="button" class="chip ${sample==='fatiha'?'on':''}" data-fn-smp="fatiha" style="min-height:44px">${L('الفاتحة','Al-Fatihah')}</button><button type="button" class="chip ${sample==='kursi'?'on':''}" data-fn-smp="kursi" style="min-height:44px">${L('آية الكرسي','Ayat al-Kursi')}</button></div>
          <div data-fn-pv-ui style="font-family:${draft.ui?`'${draft.ui}',system-ui`:'inherit'};font-size:${14*draft.z/100}px;font-weight:${draft.w};margin-bottom:4px">${L('واجهة التطبيق · أثر طيّب ١٢٣','App UI · Athar Tayyib 123')}</div>
          <div data-fn-pv-h dir="rtl" style="font-family:${draft.h?`'${draft.h}',serif`:'inherit'};font-size:18px;font-weight:700;margin-bottom:4px">أثر طيّب — رفيقك اليومي</div>
          <div data-fn-pv-card-title dir="rtl" style="font-family:'${cardFam}',serif;font-size:14px;font-weight:700;color:var(--accent)">${L('بطاقة مشاركة','Card Studio default')}</div>
          <div data-fn-pv-card-ayah dir="rtl" style="font-family:'${draft.q}',serif;font-size:16px;margin-bottom:4px">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
          <div data-fn-pv-ar dir="rtl" style="font-family:'${draft.ar}',serif;line-height:${draft.arlh};font-weight:${(draft.arb&&FONT_BOLD_WEIGHT[draft.ar])||400};margin-bottom:4px">أستغفر الله وأتوب إليه</div>
          ${qSampleHTML()}
        </div>`:''}
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
          <button type="button" class="btn" data-fn-apply style="min-height:44px" ${dirty?'':'disabled style="opacity:.5"'}>${L('تطبيق','Apply')}</button>
          <button type="button" class="btn s2" data-fn-undo style="min-height:44px">${L('تراجع','Undo')}</button>
          <button type="button" class="btn s2" data-fn-reset style="min-height:44px">${L('الافتراضي','Defaults')}</button>
        </div>
      </div>
    </div>`;

    if(qText) applyFilter(qText);
    observeLazy();

    el.oninput=ev=>{
      const s=ev.target.closest('[data-fn-search]'); if(s){ applyFilter(s.value); return; }
      const cs=ev.target.closest('[data-fn-cmp-size]'); if(cs){ cmpSize=+cs.value; const sv=el.querySelector('[data-fn-cmp-sizeval]'); if(sv) sv.textContent=num(cmpSize)+'px'; el.querySelectorAll('[data-fn-cmp-sample]').forEach(n=>n.style.fontSize=cmpSize+'px'); return; }
      const r=ev.target.closest('[data-fn-rng]'); if(r){ draft[r.dataset.fnRng]=+r.value; draw(); }
    };
    el.onclick=ev=>{
      const hit=sel=>ev.target.closest(sel);
      let b;
      if(b=hit('[data-fn-info]')){ const k=b.dataset.fnInfo; if(openInfo.has(k)) openInfo.delete(k); else openInfo.add(k); const line=el.querySelector(`[data-fn-lic="${k}"]`); if(line) line.hidden=!openInfo.has(k); b.setAttribute('aria-expanded',String(openInfo.has(k))); return; }
      if(b=hit('[data-fn-cat]')){ const sec=el.querySelector(`[data-fn-section="${b.dataset.fnCat}"]`); if(sec) sec.scrollIntoView({behavior:'smooth',block:'start'}); return; }
      if(hit('[data-fn-pv-toggle]')){ pvOpen=!pvOpen; draw(); return; }
      if(hit('[data-fn-compare-open]')){ cmpOpen=!cmpOpen; draw(); return; }
      if(hit('[data-fn-compare-close]')){ cmpOpen=false; draw(); return; }
      if(b=hit('[data-fn-cmp-ctx]')){ cmpCtx=b.dataset.fnCmpCtx; cmpIds=[]; draw(); return; }
      if(b=hit('[data-fn-cmp-pick]')){ const id=b.dataset.fnCmpPick; if(cmpIds.includes(id)) cmpIds=cmpIds.filter(x=>x!==id); else if(cmpIds.length<3) cmpIds.push(id); draw(); return; }
      if(b=hit('[data-fn-cmp-select]')){ setFor(cmpCtx,b.dataset.fnCmpSelect); toast(L('تم اختيار الخط — اضغط تطبيق للحفظ','Font selected — tap Apply to save')); draw(); return; }
      if(b=hit('[data-fn-smp]')){ sample=b.dataset.fnSmp; draw(); return; }
      if(b=hit('[data-fn-pick]')){ setFor(b.dataset.fnCtxpick,b.dataset.fnPick); draw(); return; }
      if(hit('[data-fn-boldq]')){ if(FONT_BOLD_WEIGHT[draft.q]){ draft.qb=!draft.qb; draw(); } return; }
      if(hit('[data-fn-boldar]')){ if(FONT_BOLD_WEIGHT[draft.ar]){ draft.arb=!draft.arb; draw(); } return; }
      if(hit('[data-fn-undo]')){ draft=getDraft(); draw(); return; }
      if(hit('[data-fn-apply]')){
        S.fonts=Object.assign({},S.fonts||{},{
          q:draft.q,ar:draft.ar,ui:draft.ui,h:draft.h,card:draft.card,
          z:draft.z,w:draft.w,as:draft.as,qs:draft.qs,qlh:draft.qlh,arlh:draft.arlh,
          qb:!!(draft.qb&&FONT_BOLD_WEIGHT[draft.q]),arb:!!(draft.arb&&FONT_BOLD_WEIGHT[draft.ar])
        });
        S.fs=draft.fs; FD=null; applyFonts(); save(); hapt(10);
        toast(L('تم تطبيق وحفظ إعدادات الخطوط','Font settings applied and saved'));
        draw(); return;
      }
      if(hit('[data-fn-reset]')){
        S.fonts={ui:'',ar:'Amiri',q:'Amiri Quran',h:'',card:'',z:100,w:500,as:2,qs:2,qlh:2.1,arlh:1.85,qb:false,arb:false};
        S.fs=26; FD=null; draft=getDraft(); applyFonts(); save(); hapt(8);
        toast(L('تمت استعادة الخطوط الافتراضية','Default fonts restored'));
        draw(); return;
      }
    };
  };
  draw();
};
})();}
