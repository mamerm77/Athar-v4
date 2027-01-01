/* ATHAR · Tasmee' and Hifz studio (استوديو التسميع والحفظ)
   One place for reciting from memory and keeping what you memorised.
   Loaded on first use from app.js (mount(ctx)); everything stays on this device in S.hs.
   Qur'an text comes only from ATHAR's verified Tanzil data (window.QURAN_DATA). Look-alike verses: QUL similar.json.
   Speech checking uses ATHAR's own listener (phone speech plugin, Windows speech, or the browser), so it can be wrong:
   it is a practice aid and does not replace reciting to a teacher. */

let C=null; /* the app context, given by mount() */
const LS=()=>{ const S=C.S; const h=S.hs=S.hs||{}; h.ses=h.ses||[]; h.weak=h.weak||{}; h.junc=h.junc||{}; h.set=Object.assign({hide:'hidden',stuck:5,strict:'normal',rec:false,grade:true},h.set||{}); h.salah=h.salah||{}; h.quiz=h.quiz||{n:0,ok:0,log:[]}; return h; };
const D=()=>window.QURAN_DATA||[];
const L=(a,e)=>C.L(a,e), esc=t=>C.esc(t), num=n=>C.num(n);
const sn=s=>C.SNM(D()[s-1]);
const ref=(s,v)=>`${sn(s)} ${num(s)}:${num(v)}`;
const AY=(s,v)=>((D()[s-1]||[])[4]||[])[v-1];
const nAy=s=>((D()[s-1]||[])[4]||[]).length;
const kOf=(s,v)=>s+':'+v, kP=k=>k.split(':').map(Number);
const words=t=>String(t||'').split(/\s+/).filter(w=>C.normQ(w));
const byOrder=(a,b)=>{ const [s1,v1]=kP(a),[s2,v2]=kP(b); return s1-s2||v1-v2; };
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick=a=>a[Math.floor(Math.random()*a.length)];
const DAY=864e5;
const today=()=>C.dayKey();
const ayFont=px=>`font-family:'Amiri Quran','Amiri',serif;font-size:${px}px;line-height:2.25;direction:rtl;text-align:center`;
const NEW=()=>`<span class="hs-new">${L('جديد في أثر طيّب','New in Athar Tayyib')}</span>`;
const STRICT={lenient:.6,normal:.7,strict:.82};

/* ───────── style (once) ───────── */
function style(){ if(document.getElementById('hs-css')) return; const st=document.createElement('style'); st.id='hs-css'; st.textContent=`
.hs-new{display:inline-block;font-size:13px;font-weight:700;padding:1px 7px;border-radius:9px;background:var(--accent);color:var(--accentInk,#fff);vertical-align:middle;margin-inline-start:6px}
.hs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.hs-tile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:start;min-height:96px;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.hs-tile b{font-size:16px}.hs-tile .note{font-size:13px;line-height:1.4}
.hs-tile .hs-ic{color:var(--accent)}
.hs-text{${ayFont(26)};word-spacing:2px;padding:8px 4px}
.hs-w{display:inline-block;border-radius:6px;padding:0 1px;transition:color .2s,background .2s}
.hs-w.h{color:transparent;background:var(--soft);user-select:none}
.hs-w.fl{color:transparent;background:var(--soft);position:relative}.hs-w.fl::before{content:attr(data-f);position:absolute;inset-inline-start:4px;color:var(--ink2)}
.hs-w.ok{color:#2e9e5b}.hs-w.wrong{color:#b4690e;text-decoration:underline wavy;text-underline-offset:.4em}.hs-w.missed{color:#d98a1f;text-decoration:underline dotted;text-underline-offset:.4em}
.hs-w.hint{color:var(--accent);background:var(--soft)}.hs-w.next{box-shadow:0 2px 0 var(--accent)}.hs-w.hes{outline:1.5px dashed #6b6bd6;outline-offset:2px}
.hs-mk{${ayFont(18)};display:inline-block;color:var(--accent);margin:0 4px}
.hs-bar{position:sticky;bottom:calc(env(safe-area-inset-bottom) + 72px);z-index:5;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:10px;border-radius:18px;background:var(--cardSolid,var(--card));border:1px solid var(--line);box-shadow:0 6px 24px rgba(0,0,0,.18)}
.hs-alert{border-inline-start:4px solid var(--accent);padding:10px 12px;border-radius:12px;background:var(--soft);margin:8px 0;line-height:1.55}
.hs-alert.warn{border-color:#d9484e}
.hs-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:5px}
.hs-cell{min-height:54px;border-radius:10px;border:1px solid var(--line);font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--ink);cursor:pointer;padding:2px}
.hs-cell b{font-size:14px}
.hs-opt{display:block;width:100%;text-align:center;margin-top:8px;min-height:52px;padding:8px 10px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);${ayFont(20)};line-height:1.9;cursor:pointer}
.hs-opt.good{border-color:#2e9e5b;box-shadow:0 0 0 2px #2e9e5b55}.hs-opt.bad{border-color:#d9484e;box-shadow:0 0 0 2px #d9484e55}
.hs-chiprow{display:flex;flex-wrap:wrap;gap:6px}
.hs-ring{width:64px;height:64px}
.hs-row{display:flex;align-items:center;gap:10px;min-height:52px;border-top:1px solid var(--line);padding:6px 0}
.hs-row:first-child{border-top:0}
.hs-big{font-size:28px;font-weight:700}
@media (max-width:380px){.hs-text{font-size:23px}.hs-grid{grid-template-columns:1fr 1fr}}
`; document.head.appendChild(st); }

/* ───────── word aligner with a map back to what was heard ───────── */
/* live: the person is still reciting, so what lies ahead costs nothing and a misheard word stays next to its neighbours instead of landing at the far end */
function align(R,H,thr,live){ const m=R.length,n=H.length, sim=(a,b)=>C.wsim(a,b), gap=-.6;
  const S=[...Array(m+1)].map(()=>new Float32Array(n+1)), B=[...Array(m+1)].map(()=>new Uint8Array(n+1));
  for(let i=1;i<=m;i++){ S[i][0]=S[i-1][0]+gap; B[i][0]=1; } for(let j=1;j<=n;j++){ S[0][j]=S[0][j-1]+gap; B[0][j]=2; }
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){ const sm=sim(R[i-1],H[j-1]), d=S[i-1][j-1]+(sm>=thr?1:sm>=.45?-.2:-.8), l=S[i-1][j]+gap, u=S[i][j-1]+gap;
    if(d>=u&&d>=l){ S[i][j]=d; B[i][j]=0; } else if(l>=u){ S[i][j]=l; B[i][j]=1; } else { S[i][j]=u; B[i][j]=2; } }
  const res=Array(m).fill(null), hmap=Array(m).fill(-1), extra=[]; let i=m,j=n; if(live){ i=0; for(let k=1;k<=m;k++) if(S[k][n]>S[i][n]+1e-4) i=k; }
  while(i>0||j>0){ const b=i&&j?B[i][j]:i?1:2; if(b===0){ res[i-1]=sim(R[i-1],H[j-1])>=thr?'ok':'wrong'; hmap[i-1]=j-1; i--; j--; } else if(b===1){ res[i-1]='missed'; i--; } else { extra.push(j-1); j--; } }
  return {res,hmap,extra}; }

/* ───────── the session model: a list of ayahs and their words ───────── */
function buildSet(keys){ const W=[], A=[]; keys.forEach((k,ai)=>{ const [s,v]=kP(k), a=AY(s,v); if(!a) return; const ws=words(a[0]); A.push({k,s,v,from:W.length,n:ws.length}); ws.forEach((w,wi)=>W.push({w,ai:A.length-1,wi,st:null,t:0,hint:false,hes:false,mark:null})); }); return {W,A}; }
function rangeKeys(s,a,b){ const out=[]; for(let v=a;v<=b;v++) out.push(kOf(s,v)); return out; }
async function pageKeys(p){ const M=await C.meta(); if(!M||!M.vpage) return []; const out=[]; M.vpage.forEach((arr,si)=>arr.forEach((pg,vi)=>{ if(pg===p) out.push(kOf(si+1,vi+1)); })); return out.sort(byOrder); }
const memKeys=()=>Object.keys((C.S.hz||{}).mem||{}).sort(byOrder);

/* ───────── retention: how strong an ayah is now (0..1) and when it drops below a line ───────── */
function strength(k){ const hz=C.S.hz||{}; if(!hz.mem||!hz.mem[k]) return 0; const r=(hz.rev||{})[k]||{iv:0,due:hz.mem[k]}, last=r.due?r.due-(r.iv||0)*DAY:hz.mem[k], el=Math.max(0,(Date.now()-last)/DAY), st=Math.max(.7,(r.iv||0)*1.4+1);
  let R=Math.exp(-el/st); const sesAcc=lastAcc(k); if(sesAcc!=null) R=R*.7+sesAcc*.3; return Math.max(0,Math.min(1,R)); }
function dropDate(k,line=.8){ const hz=C.S.hz||{}; if(!hz.mem||!hz.mem[k]) return null; const r=(hz.rev||{})[k]||{iv:0}, st=Math.max(.7,(r.iv||0)*1.4+1), last=r.due?r.due-(r.iv||0)*DAY:hz.mem[k]; return last+(-Math.log(line))*st*DAY; }
function lastAcc(k){ const h=LS(); for(let i=h.ses.length-1;i>=0;i--){ const a=h.ses[i].ay&&h.ses[i].ay[k]; if(a) return a.ok/Math.max(1,a.n); } return null; }
const colFor=r=>r<=0?'transparent':r<.4?'#d9484e':r<.6?'#e0893a':r<.8?'#d8b23a':r<.9?'#7db35a':'#2e9e5b';

/* ───────── finding the place from the recitation itself: every word of the Qur'an, by its skeleton ───────── */
let QX=null; const qIndex=()=>{ if(QX) return QX; const W=[], ix=new Map(); D().forEach((su,si)=>su[4].forEach((a,vi)=>words(a[0]).forEach((w,wi)=>{ const k=C.skelQ(w); if(!ix.has(k)) ix.set(k,[]); ix.get(k).push(W.length); W.push([si+1,vi+1,wi,w]); }))); return QX={W,ix}; };
const LET={'الف':'ا','لام':'ل','ميم':'م','راء':'ر','را':'ر','صاد':'ص','كاف':'ك','هاء':'ه','ها':'ه','ياء':'ي','يا':'ي','عين':'ع','سين':'س','طاء':'ط','طا':'ط','حاء':'ح','حا':'ح','قاف':'ق','نون':'ن'};
/* phones write الٓمٓ as "ألف لام ميم": join the letter names back into one word */
function letters(H){ const o=[]; for(let i=0;i<H.length;i++){ let j=i, x=''; while(j<H.length&&LET[C.normQ(H[j])]&&j-i<5){ x+=LET[C.normQ(H[j])]; j++; } if(j-i>=2||(j-i===1&&i===0&&/^(قاف|صاد|نون)$/.test(C.normQ(H[i])))){ o.push(x); i=j-1; } else o.push(H[i]); } return o; }
const OPEN1='اعوذ بالله من الشيطان الرجيم'.split(' '), OPEN2='بسم الله الرحمن الرحيم'.split(' ');
const starts=(H,R)=>H.length>=R.length&&R.every((r,i)=>C.wsim(r,H[i])>=.6);
/* returns the likely places, best first. Asks for more words when it is not sure */
function findPlace(H0,near){ let H=H0, off=0; if(starts(H,OPEN1)){ H=H.slice(5); off+=5; } let bas=false; if(starts(H,OPEN2)){ bas=true; H=H.slice(4); off+=4; }
  if(H.length<3) return {need:1}; H=H.slice(0,14); const {W,ix}=qIndex(), V=new Map();
  H.forEach((h,hi)=>{ const P=ix.get(C.skelQ(h)); if(!P) return; const w=1/Math.log2(P.length+2); P.forEach(p=>{ const d=p-hi; if(d>=0) V.set(d,(V.get(d)||0)+w); }); });
  const top=[...V].map(([d,s])=>[d,s+((V.get(d-1)||0)+(V.get(d+1)||0))*.5]).sort((a,b)=>b[1]-a[1]).slice(0,60), seen=new Set(), R=[];
  top.forEach(([d])=>{ if([...seen].some(x=>Math.abs(x-d)<=2)) return; const ref=W.slice(d,d+H.length+2).map(x=>x[3]); if(ref.length<3) return; const f=align(ref.slice(0,H.length+1),H,.7), ok=f.res.filter(x=>x==='ok').length/H.length; seen.add(d); if(ok>=.6) R.push({d,ok}); });
  R.sort((a,b)=>b.ok-a.ok); if(!R.length) return {need:1}; const best=R[0].ok, tie=R.filter(x=>best-x.ok<.12);
  if(tie.length>1&&H0.length<off+10) return {need:1,n:tie.length}; if(H.length<4&&tie.length>1) return {need:1};
  if(tie.length>1&&near) tie.sort((a,b)=>Math.abs(a.d-near)-Math.abs(b.d-near)); if(bas&&W[tie[0].d][0]===1&&W[tie[0].d][1]===2&&W[tie[0].d][2]<2) return {hits:[{s:1,v:1,w:0,d:0,ok:1}],off:off-4,bas}; return {hits:tie.slice(0,4).map(x=>({s:W[x.d][0],v:W[x.d][1],w:W[x.d][2],d:x.d,ok:x.ok})),off,bas}; }

/* ───────── screens ───────── */
const MODES={}, ST={}; /* screen state lives here: #app is one element shared by every screen */
function screen(el,p={}){ style(); LS(); const m=p.m||'home';
  if(m!==ST.lastM){ /* a fresh visit to a tool starts it afresh; stop sound and microphone left running elsewhere */ if(ST.lv&&m!=='live'){ stopAll(ST.lv); ST.lv=null; } if(ST.Estop&&m!=='echo'){ ST.Estop(); ST.Estop=null; ST.E=null; } ['W','J','Z','Du','Wr'].forEach(k=>{ if(k!==({weak:'W',junction:'J',quiz:'Z',duel:'Du',write:'Wr'})[m]) ST[k]=null; }); ST.lastM=m; }
  (MODES[m]||MODES.home)(el,p); }
/* stop the microphone and recitation when the person leaves the studio */
setInterval(()=>{ if(!C) return; const r=C.cur(); if(r.r==='hifzstudio') return; if(ST.lv&&ST.lv.on){ stopAll(ST.lv); } if(ST.Estop){ ST.Estop(); ST.Estop=null; } ST.lastM=null; },700);

const TILES=()=>[
 ['free','sparkle',L('سمّع من أي موضع','Recite from anywhere'),L('ابدأ القراءة مباشرة، وأثر طيّب يعرف موضعك ويتابعك كلمة كلمة','Just start reciting; Athar Tayyib finds your place and follows word by word'),1],
 ['live','mic',L('تسميع حيّ','Live tasmee’'),L('سمّع سورة أو صفحة أو جزءًا من حفظك، والتطبيق يتابع كلمة كلمة','Recite a surah, page or juz from memory; the app follows word by word'),0],
 ['partner','users',L('مُسمِّع (معلّم أو صديق)','Listener mode (teacher or friend)'),L('شخص آخر يمسك الجوال ويعلّم أخطاءك بلمسة','Someone else holds the phone and marks your slips with a tap'),0],
 ['plan','calendar',L('خطة اليوم: جديد وقريب وقديم','Today’s plan: new, recent, old'),L('السبق والسبقي والمنزل، مع موعد الختم المتوقع','Sabaq, sabqi and manzil, with your expected finish date'),0],
 ['echo','headphones',L('سُلّم التلقين','Talqeen ladder'),L('استمع، ردّد، ثم أخفِ الكلمات درجة درجة','Listen, repeat, then hide the words step by step'),1],
 ['junction','link',L('مفاصل الحفظ','Junction drills'),L('درّب نهايات الآيات والصفحات وبدايات ما بعدها','Drill where ayahs and pages end and the next begins'),1],
 ['weak','flag',L('كلماتي الضعيفة','My weak words'),L('الكلمات التي تعثّرت فيها أو ترددت قبلها، تعود بتكرار متباعد','Words you slipped on or paused before come back at growing gaps'),0],
 ['quiz','sparkle',L('اختبارات الحفظ','Memory quizzes'),L('الآية التالية والسابقة، أكمل، رتّب، أي سورة، المتشابهات','Next and previous ayah, complete, order, which surah, look-alikes'),0],
 ['map','grid',L('خريطة الحفظ','Hifz map'),L('قوة حفظك لكل سورة اليوم، ومتى تحتاج مراجعتها','How strong each surah is today, and when it will need review'),1],
 ['salah','moon',L('مراجعة في الصلاة','Revise in your prayers'),L('يوزّع منزل اليوم على ركعات صلواتك','Spreads today’s manzil over the rak‘ahs of your prayers'),1],
 ['write','pen',L('اكتب من حفظك','Write from memory'),L('اكتب الآية ثم قارنها بالنص','Type the ayah, then compare it with the text'),0],
 ['duel','users',L('تحدٍّ بين اثنين','Duel for two'),L('على جهاز واحد، بالتناوب، بلا إنترنت','On one device, taking turns, no internet'),0],
 ['history','list',L('سجل جلسات التسميع','Tasmee’ history'),L('دقتك عبر الوقت، وأكثر الكلمات تعثرًا','Your accuracy over time and the words you miss most'),0]];

MODES.home=el=>{ const h=LS(), mem=memKeys(), due=C.hzDue?C.hzDue().length:0, last=h.ses[h.ses.length-1], weakDue=Object.values(h.weak).filter(x=>x.due<=Date.now()).length;
  const avg=mem.length?mem.reduce((a,k)=>a+strength(k),0)/mem.length:0;
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('التسميع والحفظ','Tasmee’ and hifz'),L('سمّع من حفظك وثبّته','Recite from memory and keep it'))}
   <div class="card noshx"><div class="between" style="gap:10px;align-items:center"><div><div class="eyebrow">${L('محفوظك','Memorised')}</div><div class="hs-big">${num(mem.length)} <span class="note" style="font-size:14px">${L('آية','ayahs')}</span></div>
   <div class="note">${L('قوة الحفظ اليوم','Strength today')}: <b style="color:${colFor(avg)}">${num(Math.round(avg*100))}%</b> · ${L('مراجعة مستحقة','due for review')}: ${num(due)} · ${L('كلمات ضعيفة','weak words')}: ${num(weakDue)}</div></div>${ring(avg)}</div>
   ${last?`<p class="note" style="margin-top:8px">${L('آخر جلسة','Last session')}: ${esc(last.title)} · ${num(Math.round(last.acc*100))}% · ${new Date(last.at).toLocaleDateString(C.LOC())}</p>`:''}
   <div class="grid2" style="margin-top:10px"><button class="btn" data-go="plan">${C.ic('calendar',16)} ${L('ابدأ خطة اليوم','Start today’s plan')}</button><button class="btn s2" data-go="live">${C.ic('mic',16)} ${L('تسميع الآن','Recite now')}</button></div></div>
   ${C.micSupported()?'':`<div class="hs-alert">${L('هذا المتصفح لا يدعم التعرّف على الكلام. يعمل التسميع الحيّ في تطبيق أثر طيّب على الجوال وWindows وفي Chrome وEdge وSafari. يمكنك هنا استعمال وضع المُسمِّع أو التصحيح الذاتي.','This browser has no speech recognition. Live tasmee’ works in the Athar Tayyib phone and Windows apps and in Chrome, Edge and Safari. Here you can use listener mode or check yourself.')}</div>`}
   <div class="hs-grid" style="margin-top:10px">${TILES().map(([m,i,t,d,n])=>`<button class="hs-tile" data-go="${m}"><span class="hs-ic">${C.ic(i,22)}</span><b>${t}${n?NEW():''}</b><span class="note">${d}</span></button>`).join('')}</div>
   <div class="grid2" style="margin-top:12px"><button class="btn s2" data-goto="review">${C.ic('layers',16)} ${L('مراجعة الآيات','Ayah review')}</button><button class="btn s2" data-goto="recall">${C.ic('book',16)} ${L('صفحة التسميع','Recall page')}</button></div>
   <p class="note" style="margin-top:12px">${L('التصحيح الآلي قد يخطئ، ولا يغني عن التلقي من معلّم متقن.','Automatic checking can be wrong and does not replace reciting to a qualified teacher.')}</p></div>`;
  el.onclick=e=>{ const b=e.target.closest('[data-go]'); if(b) C.go('hifzstudio',{m:b.dataset.go}); }; };
function ring(r){ const R=26, c=2*Math.PI*R; return `<svg class="hs-ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${R}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="32" cy="32" r="${R}" fill="none" stroke="${colFor(r)||'var(--accent)'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c*r).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/></svg>`; }

/* ───────── choosing what to recite ───────── */
function pickerHTML(P){ const d=D(), s=P.s||1, n=nAy(s);
  return `<div class="card noshx"><div class="seg" style="margin-bottom:10px">${[['surah',L('سورة','Surah')],['page',L('صفحة','Page')],['juz',L('جزء','Juz')],['mem',L('من محفوظي','From my hifz')]].map(([k,t])=>`<button data-pk="${k}" class="${P.by===k?'on':''}">${t}</button>`).join('')}</div>
   ${P.by==='surah'?`<label>${L('السورة','Surah')}<select class="field" data-ps>${d.map((x,i)=>`<option value="${i+1}" ${s===i+1?'selected':''}>${num(i+1)}. ${esc(C.SNM(x))}</option>`).join('')}</select></label>
     <div class="grid2" style="margin-top:8px"><label>${L('من آية','From ayah')}<input class="field" type="number" min="1" max="${n}" data-pa value="${P.a||1}"></label><label>${L('إلى آية','To ayah')}<input class="field" type="number" min="1" max="${n}" data-pb value="${Math.min(P.b||n,n)}"></label></div>`
   :P.by==='page'?`<label>${L('الصفحة (مصحف المدينة)','Page (Madinah Mushaf)')}<input class="field" type="number" min="1" max="604" data-pp value="${P.p||1}"></label>`
   :P.by==='juz'?`<div class="grid2"><label>${L('الجزء','Juz')}<select class="field" data-pj>${[...Array(30)].map((_,i)=>`<option ${P.j===i+1?'selected':''} value="${i+1}">${num(i+1)}</option>`).join('')}</select></label><label>${L('الربع','Quarter')}<select class="field" data-pq>${[0,1,2,3,4].map(q=>`<option value="${q}" ${(P.q|0)===q?'selected':''}>${q?num(q)+' / '+num(4):L('الجزء كله','Whole juz')}</option>`).join('')}</select></label></div>`
   :`<p class="note">${memKeys().length?L(`سيختار التطبيق ${num(Math.min(10,memKeys().length))} آيات متتالية من محفوظك، يبدأ بأضعفها.`,`The app picks ${Math.min(10,memKeys().length)} consecutive ayahs from your hifz, starting with the weakest.`):L('لا محفوظ مسجّل بعد. اختر سورة أو علّم ما تحفظه من «خطة اليوم».','Nothing marked as memorised yet. Choose a surah, or mark what you know in “Today’s plan”.')}</p>`}</div>`; }
async function pickerKeys(P){ if(P.by==='surah'){ const n=nAy(P.s||1), a=Math.max(1,Math.min(n,P.a||1)), b=Math.max(a,Math.min(n,P.b||n)); return rangeKeys(P.s||1,a,b); }
  if(P.by==='page') return pageKeys(Math.max(1,Math.min(604,P.p||1)));
  if(P.by==='juz'){ const j=P.j||1, p0=C.JUZP(j), p1=(j===30?605:C.JUZP(j+1))-1, q=P.q|0, span=p1-p0+1, a=q?p0+Math.floor(span*(q-1)/4):p0, b=q?p0+Math.floor(span*q/4)-1:p1; let out=[]; for(let p=a;p<=b;p++) out=out.concat(await pageKeys(p)); return [...new Set(out)].sort(byOrder); }
  const mem=memKeys(); if(!mem.length) return []; let w=mem[0], ws=2; mem.forEach(k=>{ const s=strength(k); if(s<ws){ ws=s; w=k; } }); const i=mem.indexOf(w); return mem.slice(Math.max(0,Math.min(i,mem.length-10)),Math.max(0,Math.min(i,mem.length-10))+10); }
function pickerWire(el,P,again){ el.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{ P.by=b.dataset.pk; again(); });
  const on=(sel,f)=>{ const x=el.querySelector(sel); if(x) x.onchange=()=>{ f(x.value); if(sel==='[data-ps]') again(); }; };
  on('[data-ps]',v=>{ P.s=+v; P.a=1; P.b=nAy(P.s); }); on('[data-pa]',v=>P.a=+v); on('[data-pb]',v=>P.b=+v); on('[data-pp]',v=>P.p=+v); on('[data-pj]',v=>P.j=+v); on('[data-pq]',v=>P.q=+v); }

/* ───────── LIVE TASMEE' ───────── */
MODES.live=(el,p)=>{ if(p.keys) return liveRun(el,p); if(ST.lv){ stopAll(ST.lv); ST.lv=null; } const P=ST.Plive=ST.Plive||{by:memKeys().length?'mem':'surah',s:(C.S.last&&C.S.last.s)||1}; const h=LS().set;
  const draw=()=>{ el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('تسميع حيّ','Live tasmee’'),L('سمّع من حفظك والنص مخفي','Recite from memory with the text hidden'))}${pickerHTML(P)}
   <div class="card noshx"><div class="eyebrow">${L('كيف يظهر النص','How the text shows')}</div><div class="hs-chiprow" style="margin-top:6px">${[['hidden',L('مخفي، يظهر بتسميعك','Hidden, revealed as you recite')],['first',L('الحرف الأول فقط','First letters only')],['shown',L('ظاهر','Visible')]].map(([k,t])=>`<button class="chip ${h.hide===k?'on':''}" data-hide="${k}">${t}</button>`).join('')}</div>
   <div class="eyebrow" style="margin-top:12px">${L('التلقين عند التوقف','Prompt when you stop')}</div><div class="hs-chiprow" style="margin-top:6px">${[0,3,5,8].map(s=>`<button class="chip ${h.stuck===s?'on':''}" data-stuck="${s}">${s?L(`بعد ${num(s)} ثوانٍ`,`After ${s} s`):L('بلا تلقين','Never')}</button>`).join('')}</div>
   <div class="eyebrow" style="margin-top:12px">${L('دقة المطابقة','How strict')}</div><div class="hs-chiprow" style="margin-top:6px">${[['lenient',L('متسامح','Lenient')],['normal',L('عادي','Normal')],['strict',L('صارم','Strict')]].map(([k,t])=>`<button class="chip ${h.strict===k?'on':''}" data-strict="${k}">${t}</button>`).join('')}</div>
   <label class="set-row" style="margin-top:10px"><span class="grow"><b>${L('سجّل صوتي لأسمع مواضع الخطأ','Record my voice to replay each slip')}</b> ${NEW()}<span class="note" style="display:block">${L('يبقى التسجيل في هذه الجلسة فقط ولا يُحفظ.','The recording stays in this session only and is not saved.')}</span></span><input type="checkbox" data-rec ${h.rec?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label>
   <label class="set-row"><span class="grow"><b>${L('حدّث مراجعة الآيات بالنتيجة','Update ayah review with the result')}</b></span><input type="checkbox" data-grade ${h.grade?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label></div>
   <button class="btn w" data-start>${C.ic('mic',18)} ${L('ابدأ التسميع','Start reciting')}</button></div>`;
    pickerWire(el,P,draw);
    el.querySelectorAll('[data-hide]').forEach(b=>b.onclick=()=>{ h.hide=b.dataset.hide; C.save(); draw(); });
    el.querySelectorAll('[data-stuck]').forEach(b=>b.onclick=()=>{ h.stuck=+b.dataset.stuck; C.save(); draw(); });
    el.querySelectorAll('[data-strict]').forEach(b=>b.onclick=()=>{ h.strict=b.dataset.strict; C.save(); draw(); });
    el.querySelector('[data-rec]').onchange=e=>{ h.rec=e.target.checked; C.save(); }; el.querySelector('[data-grade]').onchange=e=>{ h.grade=e.target.checked; C.save(); };
    el.querySelector('[data-start]').onclick=async()=>{ const keys=await pickerKeys(P); if(!keys.length) return C.toast(L('اختر ما تريد تسميعه أولًا.','Choose what to recite first.')); C.go('hifzstudio',{n:Date.now(),m:'live',keys:keys.join(','),title:titleFor(keys)}); }; };
  draw(); };
function titleFor(keys){ const [s1,v1]=kP(keys[0]), [s2,v2]=kP(keys[keys.length-1]); return s1===s2?`${sn(s1)} ${num(v1)}–${num(v2)}`:`${sn(s1)} ${num(v1)} – ${sn(s2)} ${num(v2)}`; }

/* recite from anywhere: no surah to choose first */
MODES.free=(el,p)=>{ const sig='free|'+(p.n||''); if(!ST.lv||ST.lv.sig!==sig){ if(ST.lv) stopAll(ST.lv); ST.lv=blank(sig); } const V=ST.lv; V.el=el; V.W.length?drawLive(V):drawFind(V); if(p.auto&&!V.auto){ V.auto=1; start(V); } };
const blank=sig=>({W:[],A:[],sig,free:true,keys:[],title:L('سمّع من أي موضع','Recite from anywhere'),on:false,pos:0,base:0,hc:0,committed:[],cur:[],t0:0,last:0,hints:0,peeks:0,alerts:[],L:null,rec:null,chunks:[],recT0:0,url:null,done:false,thr:STRICT[LS().set.strict]||.7,mk:'wrong'});
const FREE_NOTE=()=>L('المطابقة على رواية حفص، وللكلمات فقط: لا يسمع التشكيل ولا التجويد، وقد يخطئ. هو معين على المراجعة، وليس بديلًا عن المعلّم. قد يحوّل الهاتف أو المتصفح صوتك إلى نص على خوادم الشركة المصنّعة.','Matched against Hafs, words only: it cannot hear vowels or tajweed, and it can be wrong. It helps you revise and does not replace a teacher. Your phone or browser may turn speech into text on its maker’s servers.');
function drawFind(V){ const can=C.micSupported(); V.el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('سمّع من أي موضع','Recite from anywhere'),L('ابدأ القراءة وسأعرف موضعك','Start reciting and I will find your place'))}
  <div class="card noshx" style="text-align:center;padding:26px 16px"><p data-fs role="status" style="font-size:18px;line-height:1.7;margin:0 0 6px">${V.on?L('أستمع. اقرأ خمس كلمات أو أكثر.','Listening. Recite five words or more.'):L('اختر أي آية تحفظها، واضغط ابدأ ثم اقرأ.','Pick any ayah you know, press Start and recite.')}</p><p data-fh style="${ayFont(22)};min-height:56px;color:var(--ink2);margin:0">${esc(V.cur.slice(-14).join(' '))}</p>
  ${can?`<button class="btn w" data-mic style="margin-top:12px">${V.on?C.ic('pause',18)+' '+L('توقف','Stop'):C.ic('mic',18)+' '+L('ابدأ','Start')}</button>`:`<div class="hs-alert">${L('هذا المتصفح لا يدعم التعرّف على الكلام.','This browser has no speech recognition.')}</div>`}</div><p class="note" style="margin:12px 4px">${FREE_NOTE()}</p></div>`;
  const b=V.el.querySelector('[data-mic]'); if(b) b.onclick=()=>V.on?pause(V):start(V); }
function locate(V,final){ const H=V.committed.concat(V.cur).slice(V.hc), h=V.el.querySelector('[data-fh]'), s=V.el.querySelector('[data-fs]'); if(h) h.textContent=H.slice(-14).join(' '); if(!H.length||V.found) return;
  const last=C.S.last||{}, near=last.s?qIndex().W.findIndex(x=>x[0]===+last.s&&x[1]===+(last.v||1)):0, r=findPlace(H,near);
  if(!r.hits){ if(s) s.textContent=H.length>=16?L('لم أعرف الموضع بعد. ارجع إلى أول الآية واقرأها بهدوء.','I have not found the place yet. Go back to the start of the ayah and recite it calmly.'):r.n?L('هذه الكلمات في أكثر من موضع. أكمل القراءة.','These words appear in more than one place. Keep reciting.'):L('أستمع. أكمل القراءة.','Listening. Keep reciting.'); if(H.length>=30){ V.hc+=H.length-8; } return; }
  V.found=r.hits; begin(V,r.hits[0],r.off); }
function begin(V,hit,off=0){ const all=[]; for(let v=hit.v;v<=nAy(hit.s)&&all.length<40;v++) all.push(kOf(hit.s,v)); const B=buildSet(all); V.W=B.W; V.A=B.A; V.keys=all; V.at=hit; V.title=`${sn(hit.s)} · ${L('من الآية','from ayah')} ${num(hit.v)}`; for(let i=0;i<hit.w;i++){ V.W[i].st='unread'; V.W[i].locked=true; } V.pos=V.base=hit.w; V.last=Date.now(); C.hapt([12,40,12]);
  V.pre=V.committed.concat(V.pre||[]); V.cur=V.committed.concat(V.cur); V.committed=[]; V.hc+=off; drawLive(V); feed(V,false); }
function extend(V){ const e=V.A[V.A.length-1]; if(!e||V.W.length-V.pos>30) return; let s=e.s, v=e.v+1; if(v>nAy(s)){ s++; v=1; } if(s>114) return; const k=[]; for(;k.length<25&&v<=nAy(s);v++) k.push(kOf(s,v)); const B=buildSet(k), a0=V.A.length, w0=V.W.length; B.A.forEach(a=>{ a.from+=w0; V.A.push(a); }); B.W.forEach(w=>{ w.ai+=a0; V.W.push(w); }); V.keys=V.keys.concat(k); }

function liveRun(el,p){ const set=LS().set, partner=p.who==='partner', self=p.who==='self'||(!partner&&!C.micSupported());
  const keys=String(p.keys||'').split(',').filter(Boolean); if(!keys.length) return C.go('hifzstudio',{m:'live'},false);
  const sig=p.keys+'|'+(p.who||'')+'|'+(p.title||'')+'|'+(p.n||''); if(!ST.lv||ST.lv.sig!==sig){ if(ST.lv) stopAll(ST.lv); ST.lv=Object.assign(buildSet(keys),{sig,keys,title:p.title||titleFor(keys),on:false,pos:0,base:0,hc:0,committed:[],cur:[],t0:0,last:0,hints:0,peeks:0,alerts:[],L:null,rec:null,chunks:[],recT0:0,url:null,done:false,thr:STRICT[set.strict]||.7,partner,self,mk:'wrong'}); }
  const V=ST.lv; V.el=el; drawLive(V); if(p.auto&&!V.auto&&!partner&&!self){ V.auto=1; start(V); } }
function stopAll(V){ V.on=false; clearInterval(V.tick); try{ V.L&&V.L.stop(); }catch(e){} V.L=null; try{ V.rec&&V.rec.state!=='inactive'&&V.rec.stop(); }catch(e){} }

function wordHTML(V,i){ const w=V.W[i], set=LS().set, show=V.partner||V.self&&w.st||set.hide==='shown'||w.st==='ok'||w.st==='wrong'||w.st==='missed'||w.st==='hint'||w.st==='unread'||V.done;
  let cls='hs-w'; if(w.st) cls+=' '+w.st; else if(!show) cls+=set.hide==='first'?' fl':' h'; if(w.hes) cls+=' hes'; if(i===V.pos&&V.on&&!V.done) cls+=' next'; if(w.mark) cls+=' '+(w.mark==='hesitate'?'hes':w.mark==='tajweed'?'hint':w.mark==='forgot'?'missed':'wrong');
  const first=[...w.w].find(ch=>/[\u0621-\u064A\u0671]/.test(ch))||'';
  return `<span class="${cls}" data-wi="${i}" data-f="${esc(first)}ـ"${V.partner||V.self?' role="button" tabindex="0"':''}>${esc(w.w)}</span>`; }
function textHTML(V){ const till=V.free?(V.W[Math.min(V.pos,V.W.length-1)]||{ai:0}).ai+(V.done?0:1):1e9, since=V.free&&!V.done?Math.max(0,till-8):0; return V.A.map((a,ai)=>{ if(ai>till||ai<since) return ''; let h=''; if(a.v===1&&(ai===0||V.A[ai-1].s!==a.s)) h+=`<div class="note" style="text-align:center;margin:10px 0 2px;font-family:inherit">${esc(sn(a.s))}</div>`; for(let i=a.from;i<a.from+a.n;i++) h+=wordHTML(V,i)+' '; return h+`<span class="hs-mk">${C.arN(a.v)}</span> `; }).join(''); }
function drawLive(V){ const el=V.el, N=V.W.length, okN=V.W.filter(w=>w.st==='ok').length, doneN=V.W.filter(w=>w.st).length, pct=N?doneN/N:0;
  const head=V.partner?L('وضع المُسمِّع: المس الكلمة التي أخطأ فيها القارئ','Listener mode: tap each word the reciter slips on'):V.self?L('تصحيح ذاتي: سمّع، ثم اكشف آية آية وعلّم أخطاءك','Check yourself: recite, then reveal ayah by ayah and tap your slips'):'';
  el.innerHTML=`<div class="scr" style="padding-bottom:150px">${C.title(esc(V.title),V.partner?L('مُسمِّع','Listener'):V.self?L('تصحيح ذاتي','Self-check'):L('تسميع حيّ','Live tasmee’'))}
   ${head?`<p class="note" style="margin:0 4px 8px">${head}</p>`:''}
   ${V.partner||V.self?`<div class="hs-chiprow" style="margin:0 0 8px">${[['wrong',L('خطأ','Wrong word')],['forgot',L('نسيان (لُقّن)','Forgot (prompted)')],['tajweed',L('تجويد','Tajweed')],['hesitate',L('تردد','Hesitated')]].map(([k,t])=>`<button class="chip ${V.mk===k?'on':''}" data-mk="${k}">${t}</button>`).join('')}</div>`:''}
   ${V.free&&!V.done?`<div class="hs-chiprow" style="margin:0 0 8px">${(V.found||[]).length>1?`<span class="note" style="align-self:center">${L('أو تقصد:','Or did you mean:')}</span>`+V.found.filter(x=>x!==V.at).map((x,i)=>`<button class="chip" data-alt="${V.found.indexOf(x)}">${esc(ref(x.s,x.v))}</button>`).join(''):''}<button class="chip" data-reloc>${L('انتقلت إلى موضع آخر','I moved to another place')}</button></div>`:''}
   <div class="prog" style="margin:4px 0 8px${V.free?';display:none':''}"><i style="width:${(pct*100).toFixed(1)}%"></i></div>
   <div data-alerts>${V.alerts.slice(-2).map(a=>`<div class="hs-alert ${a.warn?'warn':''}">${a.h}</div>`).join('')}</div>
   <div class="card noshx"><div class="hs-text" data-txt>${textHTML(V)}</div></div>
   ${V.done?summaryHTML(V):''}${V.free||V.done&&!V.partner&&!V.self?`<p class="note" style="margin:10px 4px">${FREE_NOTE()}</p>`:''}
   ${V.done?'':`<div class="hs-bar">${V.partner||V.self?`${V.self?`<button class="btn s2" data-reveal>${L('اكشف الآية التالية','Reveal next ayah')}</button>`:''}<button class="btn" data-finish>${C.ic('check',16)} ${L('أنهِ وأظهر النتيجة','Finish and see result')}</button>`
     :`<button class="btn" data-mic>${V.on?C.ic('pause',16)+' '+L('إيقاف مؤقت','Pause'):C.ic('mic',16)+' '+(V.t0?L('تابع','Continue'):L('ابدأ','Start'))}</button><button class="btn s2" data-peek>${L('لمحة','Peek')}</button><button class="btn s2" data-finish>${L('إنهاء','Finish')}</button>`}
     <span class="note" style="width:100%;text-align:center">${V.partner||V.self?'':`✓ ${num(okN)}${V.free?'':' / '+num(N)} · ${L('تلقين','prompts')} ${num(V.hints)} · ${L('لمحات','peeks')} ${num(V.peeks)}`}</span></div>`}</div>`;
  wireLive(V); }
function paintWords(V){ const t=V.el.querySelector('[data-txt]'); if(!t) return drawLive(V); t.innerHTML=textHTML(V); const al=V.el.querySelector('[data-alerts]'); if(al) al.innerHTML=V.alerts.slice(-2).map(a=>`<div class="hs-alert ${a.warn?'warn':''}">${a.h}</div>`).join('');
  const N=V.W.length, done=V.W.filter(w=>w.st).length, bar=V.el.querySelector('.prog i'); if(bar) bar.style.width=(done/N*100).toFixed(1)+'%'; const st=V.el.querySelector('.hs-bar .note'); if(st&&!V.partner&&!V.self) st.textContent=`✓ ${num(V.W.filter(w=>w.st==='ok').length)}${V.free?'':' / '+num(N)} · ${L('تلقين','prompts')} ${num(V.hints)} · ${L('لمحات','peeks')} ${num(V.peeks)}`;
  const nx=t.querySelector('.next'); if(nx&&nx.getBoundingClientRect){ const r=nx.getBoundingClientRect(); if(r.bottom>innerHeight-170||r.top<60) try{ nx.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} } }

function wireLive(V){ const el=V.el;
  el.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{ V.mk=b.dataset.mk; drawLive(V); });
  const txt=el.querySelector('[data-txt]'); if(txt&&(V.partner||V.self)&&!V.done) txt.onclick=e=>{ const s=e.target.closest('[data-wi]'); if(!s) return; const w=V.W[+s.dataset.wi]; if(V.self&&!w.st&&!w.mark) return; w.mark=w.mark===V.mk?null:V.mk; C.hapt(8); paintWords(V); };
  const q=s=>el.querySelector(s);
  el.querySelectorAll('[data-alt]').forEach(b=>b.onclick=()=>{ const x=V.found[+b.dataset.alt]; V.committed=[]; V.hc=V.cur.length; begin(V,x,0); });
  q('[data-reloc]')&&(q('[data-reloc]').onclick=()=>{ V.W=[]; V.A=[]; V.found=null; V.pos=V.base=0; V.committed=[]; V.hc=V.cur.length; V.alerts=[]; drawFind(V); });
  q('[data-reveal]')&&(q('[data-reveal]').onclick=()=>{ const a=V.A.find(a=>V.W.slice(a.from,a.from+a.n).some(w=>!w.st)); if(!a) return; for(let i=a.from;i<a.from+a.n;i++) V.W[i].st=V.W[i].st||'shownself'; paintWords(V); });
  q('[data-finish]')&&(q('[data-finish]').onclick=()=>finish(V));
  q('[data-peek]')&&(q('[data-peek]').onclick=()=>{ const w=V.W[V.pos]; if(!w) return; V.peeks++; w.st=w.st||'hint'; w.hint=true; C.hapt(8); paintWords(V); setTimeout(()=>{ if(w.st==='hint'&&!V.done){ w.st=null; paintWords(V); } },2200); });
  q('[data-mic]')&&(q('[data-mic]').onclick=()=>V.on?pause(V):start(V));
  el.querySelectorAll('[data-replay]').forEach(b=>b.onclick=()=>replay(V,+b.dataset.replay));
  q('[data-save]')&&(q('[data-save]').onclick=()=>saveSession(V));
  q('[data-again]')&&(q('[data-again]').onclick=()=>{ const k=V.keys.join(','), t=V.title; stopAll(V); ST.lv=null; C.go('hifzstudio',{n:Date.now(),m:'live',keys:k,title:t,who:V.partner?'partner':V.self?'self':''},false); });
  q('[data-share]')&&(q('[data-share]').onclick=()=>shareReport(V));
  q('[data-drill]')&&(q('[data-drill]').onclick=()=>C.go('hifzstudio',{m:'weak'})); }

async function start(V){ V.on=true; if(!V.t0){ V.t0=Date.now(); V.last=Date.now(); } if(V.partner||V.self) return drawLive(V);
  /* a phone gives the microphone to one user at a time: recording there would leave the listening deaf */
  if(LS().set.rec&&PHONE&&!V.recT){ V.recT=1; C.toast(L('على الجوال يعمل التسميع بلا تسجيل صوتك، لأن الميكروفون لا يخدم الاثنين معًا.','On a phone tasmee’ runs without recording you, because the microphone cannot serve both at once.')); }
  if(LS().set.rec&&!PHONE&&!V.rec&&window.MediaRecorder&&navigator.mediaDevices) try{ const st=await navigator.mediaDevices.getUserMedia({audio:true}); V.stream=st; V.rec=new MediaRecorder(st); V.chunks=[]; V.rec.ondataavailable=x=>x.data.size&&V.chunks.push(x.data); V.rec.onstop=()=>{ st.getTracks().forEach(t=>t.stop()); if(V.chunks.length){ if(V.url) URL.revokeObjectURL(V.url); V.url=URL.createObjectURL(new Blob(V.chunks,{type:V.chunks[0].type})); if(V.done) drawLive(V); } }; V.rec.start(); V.recT0=Date.now(); }catch(e){ V.rec=null; }
  if(V.L&&V.hold){ V.hold=false; V.hc=V.cur.length; V.last=Date.now(); } else listen(V); clearInterval(V.tick); V.tick=setInterval(()=>stuckCheck(V),500); clearTimeout(V.dT); if(EARS) V.dT=setTimeout(()=>{ if(V.on&&!V.heard){ V.alerts.push({warn:true,h:DEAF()}); V.W.length?paintWords(V):C.toast(DEAF()); } },12000); redraw(V); }
const redraw=V=>V.W.length||!V.free?drawLive(V):drawFind(V);
/* in Safari on iPhone only the first listening after opening ATHAR hears, so a pause keeps that one open and ignores it */
const EARS=(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)))&&!(window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.SpeechRecognition);
const PHONE=EARS||/Android/.test(navigator.userAgent)||!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const DEAF=()=>L('لم يصلني صوتك. في الآيفون أغلق أثر طيّب تمامًا وافتحه، ثم ابدأ التسميع مباشرة.','Your voice did not reach me. On iPhone, close Athar Tayyib fully, open it again and start reciting straight away.');
function listen(V){ const seedless=V.free&&!V.W.length; if(!seedless){ V.cur=[]; V.hc=0; }
  const onT=t=>{ V.heard=1; const H=letters(String(t||'').split(/\s+/).filter(w=>C.normQ(w))); V.cur=V.pre?V.pre.concat(H):H; if(V.hold){ V.hc=V.cur.length; return; } feed(V,false); };
  const onE=()=>{ if(!V.W.length&&V.free){ V.committed=V.committed.concat(V.cur); V.cur=[]; V.pre=null; V.L=null; if(V.on) setTimeout(()=>{ if(V.on&&!V.L) listen(V); },250); return; } feed(V,true); V.pre=null; V.committed=V.committed.concat(V.cur.slice(V.hc)); V.cur=[]; V.L=null; if(V.on&&!V.done&&V.pos<V.W.length) setTimeout(()=>{ if(V.on&&!V.L&&!V.done) listen(V); },250); };
  /* the phone's several guesses are weighed against the words due next */
  const best=C.bestFor?C.bestFor(()=>V.W.slice(Math.max(0,V.base-6),V.pos+24).map(w=>w.w)):null;
  /* SANAD may already be listening ("listen to me recite"): go on with the same open microphone */
  const SN=window.ATHAR_SANAD, Lr=(SN&&SN.lend&&SN.lend(onT,onE,()=>{ V.L=null; pause(V); },best))||C.reciteListener(onT,onE,null,{recite:1,best});
  if(!Lr){ V.on=false; C.toast(L('التعرّف على الكلام غير متاح هنا.','Speech recognition is not available here.')); return; }
  V.L=Lr; Lr.start().catch(()=>{ V.on=false; V.L=null; C.toast(L('لم يُسمح باستخدام الميكروفون.','The microphone was not allowed.')); redraw(V); }); }
function pause(V){ V.on=false; clearInterval(V.tick); if(EARS&&V.L){ V.hold=true; } else try{ V.L&&V.L.stop(); }catch(e){} redraw(V); }

/* the heart of live checking: align what was heard since the last stable point, then move the stable point on */
function feed(V,final){ if(V.free&&!V.W.length) return locate(V,final); if(V.free) extend(V); const H=V.cur.slice(V.hc); if(!H.length&&!final) return; const N=V.W.length; if(V.base>=N) return;
  const span=Math.min(N,V.base+Math.ceil(H.length*1.6)+24), R=V.W.slice(V.base,span).map(w=>w.w), A=align(R,H,V.thr,true);
  let lastRef=-1; for(let i=0;i<R.length;i++) if(A.hmap[i]>=0) lastRef=i;
  const now=Date.now(); let moved=false;
  for(let i=0;i<=lastRef;i++){ const w=V.W[V.base+i], st=A.res[i]; if(w.st!==st&&!(w.st==='ok'&&st!=='ok')){ if(st==='ok'&&!w.t){ w.t=now-V.t0; w.rt=V.recT0?now-V.recT0:0; } if(st!=='ok'&&!w.t){ w.t=now-V.t0; w.rt=V.recT0?now-V.recT0:0; } w.st=st; moved=true; } }
  for(let i=lastRef+1;i<R.length;i++){ const w=V.W[V.base+i]; if(w.st&&w.st!=='hint'&&!w.locked) w.st=null; }
  const np=V.base+lastRef+1; if(np>V.pos){ const gap=now-V.last; if(gap>Math.max(3500,3*medianGap(V))&&V.pos<N&&V.pos>0) V.W[V.pos].hes=true; V.pos=np; V.last=now; }
  /* lock what is clearly behind us so long recitations stay quick */
  const keep=final?0:5; let lockRef=-1; for(let i=0;i<=lastRef;i++) if(A.hmap[i]>=0&&A.hmap[i]<=H.length-1-keep) lockRef=i;
  if(lockRef>=0){ for(let i=0;i<=lockRef;i++) V.W[V.base+i].locked=true; V.hc+=A.hmap[lockRef]+1; V.base+=lockRef+1; }
  if(final&&V.base<V.pos) V.base=V.pos;
  checkAyahEvents(V,A,R,H); if(moved||final) paintWords(V);
  if(V.pos>=N&&!V.done) setTimeout(()=>finish(V),700); }
function medianGap(V){ const t=V.W.filter(w=>w.t).map(w=>w.t).sort((a,b)=>a-b), g=[]; for(let i=1;i<t.length;i++) g.push(t[i]-t[i-1]); if(!g.length) return 1200; g.sort((a,b)=>a-b); return g[Math.floor(g.length/2)]; }
function stuckCheck(V){ const s=LS().set.stuck; if(!V.on||!s||V.done||V.pos>=V.W.length) return; if(Date.now()-V.last<s*1000) return; const w=V.W[V.pos]; if(w.st==='hint') return;
  w.st='hint'; w.hint=true; V.hints++; V.last=Date.now(); C.hapt([10,40,10]); paintWords(V); }

/* skipped ayahs, and slipping into a look-alike verse (NEW) */
let SIM=null; const simData=()=>SIM||(SIM=C.qul('similar.json').catch(()=>({})));
async function checkAyahEvents(V,A,R,H){ const cur=V.W[Math.min(V.pos,V.W.length-1)]; if(!cur) return; const a=V.A[cur.ai];
  /* whole ayah marked missed behind the reading point = skipped */
  V.A.forEach(x=>{ if(x.skipT) return; const ws=V.W.slice(x.from,x.from+x.n); if(x.from+x.n<=V.base&&ws.every(w=>w.st==='missed'&&w.locked)){ x.skipT=1; V.alerts.push({warn:true,h:L(`تجاوزت الآية ${num(x.v)} من ${esc(sn(x.s))}.`,`You skipped ayah ${x.v} of ${esc(sn(x.s))}.`)}); } });
  const tail=H.slice(-6); if(tail.length<4) return; const exp=V.W.slice(V.pos,V.pos+8).map(w=>w.w); const fit=seqFit(exp,tail); if(fit>=.5) return;
  const M=await simData(), near=(M[a.k]||[]).map(x=>x[0]); for(const k of near){ const [s,v]=kP(k), t=AY(s,v); if(!t) continue; const W=words(t[0]); if(seqFit(W,tail)>=.75&&!V.alerts.some(x=>x.k===k)){ const mine=words(AY(a.s,a.v)[0]); let i=0; while(i<mine.length&&i<W.length&&C.skelQ(mine[i])===C.skelQ(W[i])) i++;
      V.alerts.push({k,warn:true,h:`${L('يبدو أنك انتقلت إلى آية مشابهة','You seem to have moved into a look-alike ayah')}: <b>${esc(ref(s,v))}</b>. ${i<mine.length?L(`تفترقان عند «${esc(mine[i]||'')}» هنا مقابل «${esc(W[i]||'')}» هناك.`,`They part at “${esc(mine[i]||'')}” here, against “${esc(W[i]||'')}” there.`):''} ${NEW()}`}); const x=LS(); x.weak[a.k+':'+Math.min(i,mine.length-1)]=Object.assign(x.weak[a.k+':'+Math.min(i,mine.length-1)]||{n:0,iv:0},{kind:'similar',at:Date.now(),due:Date.now()}); C.save(); paintWords(V); break; } } }
function seqFit(ref,heard){ if(!ref.length||!heard.length) return 0; let best=0; for(let o=0;o<=Math.max(0,ref.length-heard.length);o++){ let s=0; heard.forEach((h,i)=>{ if(ref[o+i]) s+=C.wsim(ref[o+i],h); }); best=Math.max(best,s/heard.length); } return best; }

function finish(V){ if(V.done) return; stopAll(V); V.done=true; V.dur=V.t0?Date.now()-V.t0:0;
  if(!V.partner&&!V.self) V.W.forEach((w,i)=>{ if(!w.st) w.st=i<V.pos?'missed':'unread'; });
  if(V.self||V.partner) V.W.forEach(w=>{ w.st=w.mark?(w.mark==='hesitate'||w.mark==='tajweed'?'ok':w.mark==='forgot'?'missed':'wrong'):(w.st==='shownself'||V.partner?'ok':w.st||'ok'); if(w.mark==='hesitate') w.hes=true; if(w.mark==='forgot') w.hint=true; });
  drawLive(V); }
function stats(V){ const W=V.W.filter(w=>w.st!=='unread'), n=W.length, ok=W.filter(w=>w.st==='ok'&&!w.hint).length, half=W.filter(w=>w.st==='ok'&&w.hint).length, acc=n?(ok+half*.5)/n:0;
  const grade=acc>=.97?L('ممتاز','Excellent'):acc>=.9?L('جيد جدًا','Very good'):acc>=.75?L('جيد','Good'):L('يحتاج إعادة','Needs another go'); return {n,ok,acc,grade,wrong:W.filter(w=>w.st==='wrong').length,missed:W.filter(w=>w.st==='missed').length,hes:W.filter(w=>w.hes).length,tj:V.W.filter(w=>w.mark==='tajweed').length}; }
function summaryHTML(V){ const s=stats(V), slips=V.W.map((w,i)=>({w,i})).filter(x=>x.w.st==='wrong'||x.w.st==='missed'||x.w.hes||x.w.mark==='tajweed'||x.w.hint);
  const kind=w=>w.mark==='tajweed'?L('تجويد','tajweed'):w.st==='wrong'?(V.partner||V.self?L('خطأ','wrong word'):L('تحتاج مراجعة','needs another look')):w.st==='missed'?(w.hint?L('لُقّنت','prompted'):L('سقطت','left out')):w.hes?L('تردد','pause'):L('لُقّنت','prompted');
  const mins=Math.max(0,Math.round(V.dur/6e4));
  return `<div class="card noshx" style="margin-top:10px"><div class="between"><div><div class="eyebrow">${L('النتيجة','Result')}</div><div class="hs-big" style="color:${colFor(s.acc)}">${num(Math.round(s.acc*100))}%</div><b>${s.grade}</b></div>${ring(s.acc)}</div>
   <p class="note" style="margin-top:6px">${V.partner||V.self?`✗ ${num(s.wrong)} ${L('خطأ','wrong')}`:`${num(s.wrong)} ${L('تحتاج مراجعة','to look at again')}`} · ${num(s.missed)} ${L('سقط','left out')} · ⏸ ${num(s.hes)} ${L('تردد','pauses')}${s.tj?` · ${num(s.tj)} ${L('تجويد','tajweed')}`:''} · ${L('تلقين','prompts')} ${num(V.hints)} · ${L('لمحات','peeks')} ${num(V.peeks)}${mins?` · ${num(mins)} ${L('دقيقة','min')}`:''}</p>
   ${slips.length?`<div class="eyebrow" style="margin-top:10px">${L('مواضع التعثر','Where you slipped')}</div>${slips.slice(0,30).map(({w,i})=>{ const a=V.A[w.ai]; return `<div class="hs-row"><span class="grow"><span style="${ayFont(20)};display:inline">${esc(w.w)}</span> <span class="note">· ${esc(ref(a.s,a.v))} · ${kind(w)}</span></span>${V.url&&w.rt?`<button class="chip" data-replay="${i}" aria-label="${L('استمع إلى هذا الموضع','Hear this moment')}">${ic('play',16)} ${NEW()}</button>`:''}</div>`; }).join('')}`:`<p style="margin-top:8px">${L('لا أخطاء. بارك الله فيك.','No slips. May Allah bless you.')}</p>`}
   ${s.hes?`<p class="note" style="margin-top:6px">⏸ ${L('التردد: توقفت قبل هذه الكلمات أطول من عادتك، فهي تُضاف إلى كلماتك الضعيفة.','Pauses: you stopped before these words longer than usual, so they join your weak words.')} ${NEW()}</p>`:''}
   <div class="grid2" style="margin-top:12px"><button class="btn" data-save>${C.ic('check',16)} ${L('احفظ النتيجة','Save the result')}</button><button class="btn s2" data-again>${C.ic('undo',16)} ${L('أعد التسميع','Recite again')}</button></div>
   <div class="grid2" style="margin-top:8px"><button class="btn s2" data-share>${L('شارك التقرير','Share the report')}</button><button class="btn s2" data-drill>${L('درّب كلماتي الضعيفة','Drill my weak words')}</button></div></div>`; }
function replay(V,i){ const w=V.W[i]; if(!V.url||!w||!w.rt) return; const au=V.au=V.au||new Audio(); au.src=V.url; au.currentTime=Math.max(0,(w.rt-2500)/1000); au.play().catch(()=>{}); clearTimeout(V.rpT); V.rpT=setTimeout(()=>au.pause(),5000); }
function saveSession(V){ if(V.saved) return C.toast(L('حُفظت النتيجة.','Saved.')); V.saved=true; const h=LS(), s=stats(V), ay={};
  V.A.forEach(a=>{ const ws=V.W.slice(a.from,a.from+a.n).filter(w=>w.st!=='unread'); if(!ws.length) return; ay[a.k]={n:ws.length,ok:ws.filter(w=>w.st==='ok'&&!w.hint).length};
    if(h.set.grade&&C.hzGrade){ const r=ay[a.k].ok/ay[a.k].n; const bad=ws.find(w=>w.st!=='ok'); if(r>=.95&&!ws.some(w=>w.hint)) C.hzGrade(a.k,true); else C.hzGrade(a.k,false,bad?(bad.mark==='tajweed'?'tajweed':bad.st==='wrong'?'wrong':'forgot'):(ws.some(w=>w.hes)?'hesitate':'forgot')); } });
  V.W.forEach(w=>{ if(w.st==='wrong'||w.st==='missed'||w.hes||w.hint||w.mark){ const a=V.A[w.ai], k=a.k+':'+w.wi, o=h.weak[k]=h.weak[k]||{n:0,iv:0}; o.n++; o.kind=w.mark||(w.st==='wrong'?'wrong':w.st==='missed'?'forgot':w.hes?'hesitate':'forgot'); o.at=Date.now(); o.iv=0; o.due=Date.now(); } });
  h.ses.push({at:Date.now(),title:V.title,keys:V.keys.length>80?V.keys.slice(0,80):V.keys,acc:+s.acc.toFixed(3),n:s.n,wrong:s.wrong,missed:s.missed,hes:s.hes,hints:V.hints,peeks:V.peeks,dur:V.dur,who:V.partner?'partner':V.self?'self':'mic',ay});
  if(h.ses.length>300) h.ses.splice(0,h.ses.length-300); C.save(); C.toast(L('حُفظت النتيجة وأُضيفت الأخطاء إلى كلماتك الضعيفة.','Saved. Your slips were added to your weak words.')); }
function reportText(V){ const s=stats(V), lines=[`Athar Tayyib · ${L('تقرير تسميع','Tasmee’ report')}`,`${V.title}`,`${L('الدقة','Accuracy')}: ${Math.round(s.acc*100)}% (${s.grade})`,`${L('أخطاء','Wrong')}: ${s.wrong} · ${L('سقط','Left out')}: ${s.missed} · ${L('تردد','Pauses')}: ${s.hes} · ${L('تلقين','Prompts')}: ${V.hints}`];
  V.W.forEach(w=>{ if(w.st==='wrong'||w.st==='missed'||w.mark==='tajweed'){ const a=V.A[w.ai]; lines.push(`• ${a.s}:${a.v} «${w.w}»`); } }); lines.push(new Date().toLocaleString(C.LOC())); return lines.join('\n'); }
async function shareReport(V){ const t=reportText(V); try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ if(e&&e.name==='AbortError') return; } try{ await navigator.clipboard.writeText(t); C.toast(L('نُسخ التقرير.','Report copied.')); }catch(e){ C.sheet(L('التقرير','Report'),`<pre style="white-space:pre-wrap;font-family:inherit">${esc(t)}</pre>`); } }

/* ───────── listener (teacher) mode and self-check reuse the live screen ───────── */
MODES.partner=(el,p)=>{ if(p.keys) return liveRun(el,Object.assign({},p,{who:'partner'})); const P=ST.Ppart=ST.Ppart||{by:'surah',s:(C.S.last&&C.S.last.s)||1};
  const draw=()=>{ el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('وضع المُسمِّع','Listener mode'),L('للمعلّم أو الصديق أو أحد الوالدين','For a teacher, friend or parent'))}<div class="card noshx"><p style="line-height:1.6">${L('يقرأ الحافظ من حفظه، ويرى المُسمِّع النص كاملًا ويلمس كل كلمة أخطأ فيها. في النهاية تظهر الدرجة ويمكن مشاركة التقرير.','The reciter recites from memory. The listener sees the full text and taps each word that goes wrong. At the end you get a score and a report to share.')}</p></div>${pickerHTML(P)}
   <button class="btn w" data-start>${C.ic('users',18)} ${L('ابدأ','Start')}</button><button class="btn s2 w" data-self style="margin-top:8px">${L('تصحيح ذاتي بلا ميكروفون','Check myself without a microphone')}</button></div>`;
    pickerWire(el,P,draw); const go=async who=>{ const keys=await pickerKeys(P); if(!keys.length) return C.toast(L('اختر ما تريد تسميعه أولًا.','Choose what to recite first.')); C.go('hifzstudio',{n:Date.now(),m:'live',keys:keys.join(','),title:titleFor(keys),who}); };
    el.querySelector('[data-start]').onclick=()=>go('partner'); el.querySelector('[data-self]').onclick=()=>go('self'); };
  draw(); };

/* ───────── TODAY'S PLAN: sabaq (new), sabqi (recent), manzil (old) ───────── */
const ORDERS=()=>({back:[...Array(114)].map((_,i)=>114-i),fwd:[...Array(114)].map((_,i)=>i+1)});
function planGet(){ const h=LS(); return h.plan=h.plan||{dir:'back',pace:5,manzil:7,goal:'all',start:Date.now(),pause:0}; }
function planSeq(P){ const out=[]; ORDERS()[P.dir].forEach(s=>{ if(P.goal==='amma'&&s<78) return; if(P.goal==='tabarak'&&(s<67||s>77)) return; for(let v=1;v<=nAy(s);v++) out.push(kOf(s,v)); }); return out; }
function planToday(){ const P=planGet(), mem=C.S.hz.mem, seq=planSeq(P), left=seq.filter(k=>!mem[k]); const sabaq=[]; for(const k of left){ if(sabaq.length>=P.pace) break; if(sabaq.length&&kP(k)[0]!==kP(sabaq[0])[0]) break; sabaq.push(k); }
  const recentCut=Date.now()-7*DAY, all=memKeys(), sabqi=all.filter(k=>mem[k]>=recentCut).sort(byOrder), old=all.filter(k=>mem[k]<recentCut).sort(byOrder);
  const N=Math.max(1,P.manzil), day=Math.floor((Date.now()-P.start)/DAY), size=Math.ceil(old.length/N), manzil=old.slice((day%N)*size,(day%N)*size+size);
  const perDay=P.pace, eta=left.length?Date.now()+Math.ceil(left.length/perDay)*DAY:null; return {P,sabaq,sabqi,manzil,left:left.length,total:seq.length,eta}; }
MODES.plan=el=>{ const T=planToday(), P=T.P, h=LS(), td=(h.planDone||{})[today()]||{}, paused=P.pause&&P.pause>Date.now();
  const row=(id,t,sub,keys)=>`<div class="card noshx"><div class="between" style="gap:8px"><div class="grow"><b>${td[id]?'✓ ':''}${t}</b><div class="note">${sub}</div><div class="note" style="margin-top:4px">${keys.length?esc(titleFor(keys))+` · ${num(keys.length)} ${L('آية','ayahs')}`:L('لا شيء اليوم','Nothing today')}</div></div>${keys.length?`<button class="btn sm" data-run="${id}">${C.ic('mic',15)} ${L('سمّع','Recite')}</button>`:''}</div>${keys.length&&id==='sabaq'?`<div class="grid2" style="margin-top:8px"><button class="btn s2 sm" data-echo>${C.ic('headphones',15)} ${L('احفظ بالتلقين','Learn with talqeen')}</button><button class="btn s2 sm" data-memo>${L('حفظتها','I’ve memorised it')}</button></div>`:''}</div>`;
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('خطة اليوم','Today’s plan'),L('جديد · قريب · قديم','New · recent · old'))}
   ${paused?`<div class="hs-alert">${L(`الخطة متوقفة حتى ${new Date(P.pause).toLocaleDateString(C.LOC())}. محفوظك لا يضيع.`,`The plan is paused until ${new Date(P.pause).toLocaleDateString(C.LOC())}. Nothing you memorised is lost.`)} <button class="chip" data-unpause>${L('استأنف','Resume')}</button></div>`:''}
   ${paused?'':row('sabaq',L('السبق: الحفظ الجديد','Sabaq: new memorisation'),L(`${num(P.pace)} آيات في اليوم`,`${P.pace} ayahs a day`),T.sabaq)}
   ${row('sabqi',L('السبقي: ما حفظته هذا الأسبوع','Sabqi: what you learned this week'),L('يُسمَّع كل يوم سبعة أيام','Recited every day for seven days'),T.sabqi)}
   ${row('manzil',L('المنزل: المحفوظ القديم','Manzil: older memorisation'),L(`يُراجع كله كل ${num(P.manzil)} أيام`,`All of it comes round every ${P.manzil} days`),T.manzil)}
   <div class="card noshx"><div class="eyebrow">${L('توقّع الختم','Finish forecast')} ${NEW()}</div><div class="prog" style="margin:8px 0"><i style="width:${((T.total-T.left)/Math.max(1,T.total)*100).toFixed(1)}%"></i></div>
   <p>${T.eta?L(`بقي ${num(T.left)} آية من ${num(T.total)}. بهذه الوتيرة تنتهي نحو ${new Date(T.eta).toLocaleDateString(C.LOC(),{day:'numeric',month:'long',year:'numeric'})}.`,`${T.left} of ${T.total} ayahs left. At this pace you finish around ${new Date(T.eta).toLocaleDateString(C.LOC(),{day:'numeric',month:'long',year:'numeric'})}.`):L('أتممت هدفك. بارك الله لك.','You have reached your goal. May Allah bless it for you.')}</p></div>
   <div class="card noshx"><div class="eyebrow">${L('إعداد الخطة','Plan settings')}</div>
    <div class="hs-chiprow" style="margin-top:8px">${[['all',L('القرآن كله','Whole Qur’an')],['amma',L('جزء عمّ','Juz ‘Amma')],['tabarak',L('جزء تبارك','Juz Tabarak')]].map(([k,t])=>`<button class="chip ${P.goal===k?'on':''}" data-goal="${k}">${t}</button>`).join('')}</div>
    <div class="hs-chiprow" style="margin-top:8px">${[['back',L('من الناس إلى البقرة','From An-Nas back to Al-Baqarah')],['fwd',L('من البقرة إلى الناس','From Al-Baqarah forward')]].map(([k,t])=>`<button class="chip ${P.dir===k?'on':''}" data-dir="${k}">${t}</button>`).join('')}</div>
    <div class="grid2" style="margin-top:8px"><label>${L('آيات جديدة في اليوم','New ayahs a day')}<input class="field" type="number" min="1" max="40" data-pace value="${P.pace}"></label><label>${L('دورة المنزل بالأيام','Manzil cycle, days')}<input class="field" type="number" min="1" max="60" data-man value="${P.manzil}"></label></div>
    <div class="grid2" style="margin-top:8px"><button class="btn s2 sm" data-known>${L('علّم ما أحفظه مسبقًا','Mark what I already know')}</button><button class="btn s2 sm" data-pause>${L('أوقف الخطة أيامًا','Pause for a few days')}</button></div></div>
   <button class="btn s2 w" data-goto="hifzstudio" data-p='{"m":"salah"}'>${C.ic('moon',16)} ${L('وزّع المنزل على صلواتي','Spread the manzil over my prayers')}</button></div>`;
  const keysOf=id=>T[id]; el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
    if(d.run){ const k=keysOf(d.run); (h.planDone=h.planDone||{})[today()]=Object.assign(td,{[d.run]:1}); Object.keys(h.planDone).forEach(x=>{ if(x<C.dayKey(new Date(Date.now()-30*DAY))) delete h.planDone[x]; }); C.save(); return C.go('hifzstudio',{n:Date.now(),m:'live',keys:k.join(','),title:titleFor(k)}); }
    if('echo' in d) return C.go('hifzstudio',{m:'echo',keys:T.sabaq.join(',')});
    if('memo' in d){ T.sabaq.forEach(k=>{ if(!C.S.hz.mem[k]){ C.S.hz.mem[k]=Date.now(); } }); C.save(); C.toast(L('أُضيفت إلى محفوظك. ستعود في المراجعة.','Added to your hifz. It will come back for review.')); return MODES.plan(el); }
    if(d.goal){ P.goal=d.goal; C.save(); return MODES.plan(el); } if(d.dir){ P.dir=d.dir; C.save(); return MODES.plan(el); }
    if('unpause' in d){ P.pause=0; C.save(); return MODES.plan(el); }
    if('pause' in d){ const w=C.sheet(L('أوقف الخطة','Pause the plan'),`<div class="hs-chiprow">${[1,3,7,14].map(n=>`<button class="chip" data-pd="${n}">${L(`${num(n)} يوم`,`${n} day${n>1?'s':''}`)}</button>`).join('')}</div><p class="note" style="margin-top:8px">${L('لا يُضاف جديد في هذه الأيام، والمراجعة تبقى متاحة.','No new portion in these days; review stays open.')}</p>`); w.addEventListener('click',x=>{ const c=x.target.closest('[data-pd]'); if(!c) return; P.pause=Date.now()+(+c.dataset.pd)*DAY; C.save(); w.close(); MODES.plan(el); }); return; }
    if('known' in d) return knownSheet(()=>MODES.plan(el)); };
  const pc=el.querySelector('[data-pace]'), mn=el.querySelector('[data-man]'); pc.onchange=()=>{ P.pace=Math.max(1,Math.min(40,+pc.value||5)); C.save(); MODES.plan(el); }; mn.onchange=()=>{ P.manzil=Math.max(1,Math.min(60,+mn.value||7)); C.save(); MODES.plan(el); }; };
function knownSheet(after){ const mem=C.S.hz.mem, full=s=>{ const n=nAy(s); for(let v=1;v<=n;v++) if(!mem[kOf(s,v)]) return false; return true; };
  const w=C.sheet(L('ما أحفظه مسبقًا','What I already know'),`<p class="note" style="margin-bottom:8px">${L('علّم السور التي تحفظها. تدخل المنزل مباشرة ولا تظهر في الجديد.','Tick the surahs you know. They go straight into manzil and are skipped as new.')}</p><div class="hs-chiprow">${D().map((x,i)=>`<button class="chip ${full(i+1)?'on':''}" data-ks="${i+1}">${num(i+1)}. ${esc(C.SNM(x))}</button>`).join('')}</div>`,after);
  w.addEventListener('click',e=>{ const b=e.target.closest('[data-ks]'); if(!b) return; const s=+b.dataset.ks, on=!full(s), n=nAy(s); for(let v=1;v<=n;v++){ const k=kOf(s,v); if(on){ if(!mem[k]) mem[k]=Date.now()-14*DAY; } else delete mem[k]; } C.save(); b.classList.toggle('on',on); }); }

/* ───────── TALQEEN LADDER (listen, repeat, hide step by step) ───────── */
const STAGES=()=>[[L('استمع','Listen'),L('استمع والنص ظاهر','Listen with the text shown'),'shown',0],[L('ردّد مع النص','Repeat with the text'),L('يتلو القارئ ثم تردّد في السكتة','The reciter reads, then you repeat in the pause'),'shown',1],[L('ردّد بأوائل الحروف','Repeat with first letters'),L('تظهر أوائل الكلمات فقط','Only the first letters show'),'first',1],[L('ردّد والنص مخفي','Repeat with the text hidden'),L('تسمع ثم تردّد من حفظك','You hear it, then repeat from memory'),'hidden',1],[L('سمّع وحدك','Recite alone'),L('بلا استماع، والتطبيق يتحقق إن أمكن','No listening; the app checks you where it can'),'hidden',2]];
MODES.echo=(el,p)=>{ const keys=String(p.keys||'').split(',').filter(Boolean); if(!keys.length){ const P=ST.Pecho=ST.Pecho||{by:'surah',s:(C.S.last&&C.S.last.s)||1,a:1,b:3}; el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('سُلّم التلقين','Talqeen ladder'),L('خمس درجات من السماع إلى التسميع','Five steps from listening to reciting'))}<div class="card noshx"><ol style="margin:0;padding-inline-start:20px;line-height:1.8">${STAGES().map(s=>`<li><b>${s[0]}</b> · <span class="note">${s[1]}</span></li>`).join('')}</ol><p class="note" style="margin-top:6px">${L('اختر آيات قليلة، من آية إلى خمس.','Choose a few ayahs, one to five.')}</p></div>${pickerHTML(P)}<button class="btn w" data-start>${C.ic('headphones',18)} ${L('ابدأ','Start')}</button></div>`; pickerWire(el,P,()=>MODES.echo(el,p)); el.querySelector('[data-start]').onclick=async()=>{ const k=(await pickerKeys(P)).slice(0,8); if(!k.length) return; C.go('hifzstudio',{m:'echo',keys:k.join(',')}); }; return; }
  const E=ST.E&&ST.E.sig===p.keys?ST.E:(ST.E={sig:p.keys,keys,i:0,st:0,rep:0,reps:3,playing:false,au:null,heard:''});
  const k=E.keys[E.i], [s,v]=kP(k), a=AY(s,v), ws=words(a[0]), st=STAGES()[E.st], mode=st[2];
  const wv=ws.map(w=>{ const f=[...w].find(ch=>/[\u0621-\u064A\u0671]/.test(ch))||''; return mode==='shown'?`<span class="hs-w">${esc(w)}</span>`:mode==='first'?`<span class="hs-w fl" data-f="${esc(f)}ـ">${esc(w)}</span>`:`<span class="hs-w h">${esc(w)}</span>`; }).join(' ');
  el.innerHTML=`<div class="scr" style="padding-bottom:150px">${C.title(L('سُلّم التلقين','Talqeen ladder'),esc(ref(s,v))+` · ${num(E.i+1)} / ${num(E.keys.length)}`)}
   <div class="hs-chiprow" style="margin-bottom:8px">${STAGES().map((x,i)=>`<button class="chip ${i===E.st?'on':''}" data-stg="${i}">${num(i+1)}. ${x[0]}</button>`).join('')}</div>
   <div class="card noshx"><div class="hs-text">${wv} <span class="hs-mk">${C.arN(v)}</span></div><p class="note" style="text-align:center">${st[1]}${st[3]===1?' · '+L(`التكرار ${num(E.rep)} من ${num(E.reps)}`,`Repeat ${E.rep} of ${E.reps}`):''}</p>${E.heard?`<p class="note" style="text-align:center">${esc(E.heard)}</p>`:''}</div>
   <div class="hs-bar"><button class="btn" data-play>${E.playing?C.ic('pause',16)+' '+L('إيقاف','Stop'):C.ic('play',16)+' '+(st[3]===2?L('سمّع','Recite'):L('شغّل','Play'))}</button><button class="btn s2" data-next>${L('الدرجة التالية','Next step')}</button>
   <label class="note" style="display:flex;align-items:center;gap:6px">${L('مرات','times')}<select class="field" data-reps style="min-height:40px;width:auto">${[1,3,5,7,10].map(n=>`<option ${E.reps===n?'selected':''}>${n}</option>`).join('')}</select></label></div></div>`;
  const stop=()=>{ E.playing=false; clearTimeout(E.t); if(E.au){ E.au.pause(); } try{ E.L&&E.L.stop(); }catch(x){} };
  const loop=()=>{ if(!E.playing) return; const au=E.au=E.au||new Audio(); au.src=C.ayahURL(s,v); C.audioFallback&&C.audioFallback(au,C.S.reciter,s,v); au.onended=()=>{ if(!E.playing) return; const pause=st[3]===1?Math.max(2500,(au.duration||4)*1100):600; E.t=setTimeout(()=>{ E.rep++; if(E.rep>=E.reps){ E.rep=0; E.playing=false; if(E.st<STAGES().length-1) E.st++; C.hapt(14); return MODES.echo(el,p); } MODES.echo(el,p); loop(); },pause); }; au.play().catch(()=>{ E.playing=false; C.toast(L('تعذّر تشغيل التلاوة. تحقق من الاتصال.','Recitation could not play. Check your connection.')); MODES.echo(el,p); }); };
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
    if(d.stg){ stop(); E.st=+d.stg; E.rep=0; return MODES.echo(el,p); }
    if('next' in d){ stop(); E.rep=0; if(E.st<STAGES().length-1) E.st++; else { E.st=0; E.i=(E.i+1)%E.keys.length; } E.heard=''; return MODES.echo(el,p); }
    if('play' in d){ if(E.playing){ stop(); return MODES.echo(el,p); } if(st[3]===2){ if(!C.micSupported()){ C.toast(L('سمّع ثم اضغط «الدرجة التالية».','Recite, then press “Next step”.')); return; } E.playing=true; E.heard=''; E.L=C.reciteListener(t=>{ E.heard=t; },()=>{ E.playing=false; const A=align(ws,String(E.heard).split(/\s+/).filter(w=>C.normQ(w)),.7), ok=A.res.filter(x=>x==='ok').length/ws.length; C.toast(ok>=.9?L('أحسنت، تسميع سليم.','Well done, a clean recitation.'):L(`صحيح ${num(Math.round(ok*100))}%. أعد الدرجة السابقة.`,`${Math.round(ok*100)}% right. Try the step before again.`)); if(ok>=.9&&!C.S.hz.mem[k]){ C.S.hz.mem[k]=Date.now(); C.save(); } MODES.echo(el,p); }); if(!E.L){ E.playing=false; return; } E.L.start().catch(()=>{ E.playing=false; MODES.echo(el,p); }); return MODES.echo(el,p); }
      E.playing=true; MODES.echo(el,p); loop(); } };
  el.querySelector('[data-reps]').onchange=x=>{ E.reps=+x.target.value; };
  ST.Estop=stop; };

/* ───────── JUNCTION DRILLS (NEW): where one ayah or page ends and the next begins ───────── */
async function junctionPool(scope){ const M=await C.meta(), mem=memKeys(), base=scope&&scope.s?rangeKeys(scope.s,1,nAy(scope.s)):mem; const set=new Set(base), out=[];
  base.forEach(k=>{ const [s,v]=kP(k); const nk=v<nAy(s)?kOf(s,v+1):s<114?kOf(s+1,1):null; if(!nk||!set.has(nk)&&!(scope&&scope.s)) return; if(!AY(...kP(nk))) return;
    const pg=M&&M.vpage?M.vpage[s-1][v-1]:0, npg=M&&M.vpage?M.vpage[kP(nk)[0]-1][kP(nk)[1]-1]:0; out.push({a:k,b:nk,kind:kP(nk)[0]!==s?'surah':pg&&npg&&pg!==npg?'page':'ayah',pg,npg}); });
  return out; }
function juncDue(J){ const h=LS(); return J.map(j=>({j,o:h.junc[j.a+'>'+j.b]||{iv:0,due:0,n:0}})).sort((x,y)=>(x.o.due-y.o.due)||((y.j.kind==='page')-(x.j.kind==='page'))); }
MODES.junction=async(el,p)=>{ el.innerHTML=`<div class="scr">${C.title(L('مفاصل الحفظ','Junction drills'))}<p class="note">${C.T('loading')}</p></div>`;
  const scope=p.s?{s:+p.s}:null, J=await junctionPool(scope); if(C.cur().r!=='hifzstudio') return;
  if(!J.length){ el.innerHTML=`<div class="scr">${C.title(L('مفاصل الحفظ','Junction drills'))}<div class="card noshx"><p>${L('تحتاج آيتين متتاليتين على الأقل من محفوظك، أو اختر سورة.','You need at least two consecutive memorised ayahs, or choose a surah.')}</p><select class="field" data-js style="margin-top:8px">${D().map((x,i)=>`<option value="${i+1}">${num(i+1)}. ${esc(C.SNM(x))}</option>`).join('')}</select><button class="btn w" data-jgo style="margin-top:8px">${L('ابدأ','Start')}</button></div></div>`; el.querySelector('[data-jgo]').onclick=()=>C.go('hifzstudio',{m:'junction',s:+el.querySelector('[data-js]').value}); return; }
  const Q=ST.J&&ST.J.sig===(p.s||'mem')?ST.J:(ST.J={sig:p.s||'mem',list:juncDue(J).slice(0,12),i:0,ok:0,ans:null});
  const cur=Q.list[Q.i]; if(!cur){ el.innerHTML=`<div class="scr">${C.title(L('مفاصل الحفظ','Junction drills'))}<div class="card noshx" style="text-align:center"><div class="hs-big">${num(Q.ok)} / ${num(Q.list.length)}</div><p>${L('انتهت الجولة.','Round finished.')}</p><button class="btn w" data-again>${L('جولة أخرى','Another round')}</button></div></div>`; el.querySelector('[data-again]').onclick=()=>{ ST.J=null; MODES.junction(el,p); }; return; }
  const j=cur.j, [s,v]=kP(j.a), [s2,v2]=kP(j.b), aw=words(AY(s,v)[0]), bw=words(AY(s2,v2)[0]), opening=bw.slice(0,3).join(' ');
  const dist=shuffle(Object.keys(D()).length?J.filter(x=>x.b!==j.b).map(x=>words(AY(...kP(x.b))[0]).slice(0,3).join(' ')).filter(t=>t!==opening):[]).slice(0,3); const opts=Q.opts&&Q.optsFor===Q.i?Q.opts:(Q.opts=shuffle([opening,...[...new Set(dist)]].slice(0,4)),Q.optsFor=Q.i,Q.opts);
  const kindT=j.kind==='page'?L(`نهاية الصفحة ${num(j.pg)} ← بداية الصفحة ${num(j.npg)}`,`End of page ${j.pg} → start of page ${j.npg}`):j.kind==='surah'?L('نهاية السورة ← السورة التالية','End of surah → the next surah'):L('نهاية آية ← الآية التالية','End of an ayah → the next ayah');
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('مفاصل الحفظ','Junction drills'),`${num(Q.i+1)} / ${num(Q.list.length)}`)}
   <div class="card noshx"><div class="eyebrow">${kindT} ${NEW()}</div><p style="${ayFont(24)}">… ${esc(aw.slice(-5).join(' '))} <span class="hs-mk">${C.arN(v)}</span></p><p class="note" style="text-align:center">${esc(ref(s,v))}</p></div>
   <div class="eyebrow" style="margin:8px 4px">${L('بماذا تبدأ الآية التالية؟','How does the next ayah begin?')}</div>
   ${opts.map((o,i)=>`<button class="hs-opt ${Q.ans!=null?(o===opening?'good':i===Q.ans?'bad':''):''}" data-o="${i}">${esc(o)} …</button>`).join('')}
   ${Q.ans!=null?`<div class="card noshx" style="margin-top:10px"><p style="${ayFont(22)}">${esc(bw.join(' '))} <span class="hs-mk">${C.arN(v2)}</span></p><p class="note" style="text-align:center">${esc(ref(s2,v2))}</p><button class="btn w" data-nx style="margin-top:8px">${L('التالي','Next')}</button></div>`:`${C.micSupported()?`<button class="btn s2 w" data-say style="margin-top:10px">${C.ic('mic',16)} ${L('أو سمّع بدايتها','Or recite its opening')}</button>`:''}`}</div>`;
  const grade=good=>{ const h=LS(), key=j.a+'>'+j.b, o=h.junc[key]=h.junc[key]||{iv:0,n:0}; if(good){ o.n++; o.iv=o.iv?Math.min(120,Math.round(o.iv*2.2)):1; Q.ok++; } else { o.iv=0; } o.due=Date.now()+(good?o.iv*DAY:6e5); C.save(); };
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.o!=null&&Q.ans==null){ Q.ans=+b.dataset.o; grade(opts[Q.ans]===opening); C.hapt(opts[Q.ans]===opening?10:[20,40,20]); return MODES.junction(el,p); }
    if('nx' in b.dataset){ Q.i++; Q.ans=null; return MODES.junction(el,p); }
    if('say' in b.dataset){ let heard=''; const Lr=C.reciteListener(t=>{ heard=t; },()=>{ const A=align(bw.slice(0,4),String(heard).split(/\s+/).filter(w=>C.normQ(w)),.7), good=A.res.filter(x=>x==='ok').length>=Math.min(3,bw.length); Q.ans=good?opts.indexOf(opening):-1; grade(good); C.toast(good?L('صحيح.','Correct.'):L('ليست هي. انظر البداية الصحيحة.','Not quite. See the right opening.')); MODES.junction(el,p); }); if(!Lr) return; b.textContent=L('أستمع…','Listening…'); Lr.start().catch(()=>{}); setTimeout(()=>{ try{ Lr.stop(); }catch(x){} },6000); } }; };

/* ───────── WEAK WORDS (tathbeet) ───────── */
MODES.weak=el=>{ const h=LS(), all=Object.entries(h.weak).filter(([k])=>{ const [s,v]=kP(k); return AY(s,v); }), due=all.filter(([,o])=>o.due<=Date.now()).sort((a,b)=>b[1].n-a[1].n);
  const W=ST.W||(ST.W={q:due.slice(0,15),i:0,ok:0,ans:null});
  const kindT=k=>({wrong:L('خطأ','wrong'),forgot:L('نسيان','forgot'),hesitate:L('تردد','pause'),tajweed:L('تجويد','tajweed'),similar:L('متشابه','look-alike')})[k]||k;
  if(!W.q.length||W.i>=W.q.length){ const top=all.sort((a,b)=>b[1].n-a[1].n).slice(0,20);
    el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('كلماتي الضعيفة','My weak words'),L(`${num(all.length)} كلمة`,`${all.length} words`))}
     ${W.q.length?`<div class="card noshx" style="text-align:center"><div class="hs-big">${num(W.ok)} / ${num(W.q.length)}</div><p>${L('انتهت الجولة.','Round finished.')}</p></div>`:`<div class="card noshx"><p>${all.length?L('لا كلمات مستحقة الآن. تعود كل كلمة بعد مدة تطول كلما أصبت.','Nothing due now. Each word comes back after a gap that grows each time you get it right.'):L('تُجمع هنا الكلمات التي تخطئ فيها أو تتردد قبلها في التسميع الحيّ ووضع المُسمِّع.','Words you get wrong or pause before in live tasmee’ and listener mode collect here.')}</p></div>`}
     ${top.length?`<div class="card noshx">${top.map(([k,o])=>{ const [s,v,i]=kP(k), w=words(AY(s,v)[0])[i]||''; return `<div class="hs-row"><span class="grow"><span style="${ayFont(20)};display:inline">${esc(w)}</span> <span class="note">· ${esc(ref(s,v))} · ${kindT(o.kind)} · ×${num(o.n)}</span></span><button class="chip" data-wdel="${esc(k)}" aria-label="${L('أزل','Remove')}">✕</button></div>`; }).join('')}</div>`:''}
     <button class="btn s2 w" data-again>${L('حدّث','Refresh')}</button></div>`;
    el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.wdel){ delete h.weak[b.dataset.wdel]; C.save(); return MODES.weak(el); } if('again' in b.dataset){ ST.W=null; MODES.weak(el); } }; return; }
  const [k,o]=W.q[W.i], [s,v,wi]=kP(k), ws=words(AY(s,v)[0]), right=ws[wi];
  if(!W.opts||W.for!==W.i){ const pool=new Set(); words(AY(s,v)[0]).forEach(x=>pool.add(x)); for(let d=-3;d<=3;d++){ const a=AY(s,v+d); if(a) words(a[0]).forEach(x=>pool.add(x)); } const cands=shuffle([...pool].filter(x=>C.skelQ(x)!==C.skelQ(right))).sort((a,b)=>Math.abs(a.length-right.length)-Math.abs(b.length-right.length)).slice(0,6); W.opts=shuffle([right,...shuffle(cands).slice(0,3)]); W.for=W.i; }
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('كلماتي الضعيفة','My weak words'),`${num(W.i+1)} / ${num(W.q.length)}`)}
   <div class="card noshx"><p class="note" style="text-align:center">${esc(ref(s,v))} · ${kindT(o.kind)}</p><p style="${ayFont(24)}">${ws.map((x,i)=>i===wi?`<span class="hs-w ${W.ans!=null?(W.opts[W.ans]===right?'ok':'wrong'):'h'}" style="min-width:60px">${esc(W.ans!=null?right:x)}</span>`:esc(x)).join(' ')} <span class="hs-mk">${C.arN(v)}</span></p></div>
   <div class="eyebrow" style="margin:8px 4px">${L('ما الكلمة الناقصة؟','Which word is missing?')}</div>
   ${W.opts.map((x,i)=>`<button class="hs-opt ${W.ans!=null?(x===right?'good':i===W.ans?'bad':''):''}" data-o="${i}">${esc(x)}</button>`).join('')}
   ${W.ans!=null?`<button class="btn w" data-nx style="margin-top:10px">${L('التالي','Next')}</button>`:''}</div>`;
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.o!=null&&W.ans==null){ W.ans=+b.dataset.o; const good=W.opts[W.ans]===right; if(good){ W.ok++; o.iv=o.iv?Math.min(90,Math.round(o.iv*2.3)):1; o.due=Date.now()+o.iv*DAY; if(o.iv>=30){ delete h.weak[k]; } } else { o.iv=0; o.due=Date.now()+6e5; o.n++; } C.save(); C.hapt(good?10:[20,40,20]); return MODES.weak(el); }
    if('nx' in b.dataset){ W.i++; W.ans=null; MODES.weak(el); } }; };

/* ───────── QUIZZES ───────── */
const QTYPES=()=>[['next',L('الآية التالية','Next ayah')],['prev',L('الآية السابقة','Previous ayah')],['complete',L('أكمل الآية','Complete the ayah')],['surah',L('من أي سورة؟','Which surah?')],['order',L('رتّب الآيات','Put the ayahs in order')],['arrange',L('رتّب الكلمات','Arrange the words')],['similar',L('المتشابهات','Look-alikes')]];
async function makeQ(type,pool){ const ok=pool.filter(k=>AY(...kP(k))); if(!ok.length) return null; const k=pick(ok), [s,v]=kP(k), t=AY(s,v)[0], M=type==='similar'||type==='complete'?await simData():{};
  const sims=(M[k]||[]).map(x=>x[0]).filter(x=>AY(...kP(x))); const randK=()=>{ const s2=type==='surah'?Math.ceil(Math.random()*114):s, n=nAy(s2); return kOf(s2,1+Math.floor(Math.random()*n)); };
  const optsFrom=(right,gen)=>{ const set=new Set([right]); let g=0; while(set.size<4&&g++<40){ const x=gen(); if(x&&x!==right) set.add(x); } return shuffle([...set]); };
  if(type==='next'||type==='prev'){ const nv=type==='next'?v+1:v-1; if(nv<1||nv>nAy(s)) return makeQ(type,ok.filter(x=>x!==k).length?ok.filter(x=>x!==k):[kOf(s,type==='next'?1:2)]); const right=AY(s,nv)[0]; return {type,k,prompt:t,ask:type==='next'?L('ما الآية التالية؟','What comes next?'):L('ما الآية السابقة؟','What comes before?'),opts:optsFrom(right,()=>{ const r=randK(); return AY(...kP(r))[0]; }).map(x=>x),right,small:true}; }
  if(type==='complete'){ const W=words(t); if(W.length<4) return makeQ('next',ok); const cut=Math.ceil(W.length/2), right=W.slice(cut).join(' '); const others=sims.map(x=>words(AY(...kP(x))[0])).filter(w=>w.length>2).map(w=>w.slice(Math.ceil(w.length/2)).join(' ')); return {type,k,prompt:W.slice(0,cut).join(' ')+' …',ask:L('أكمل الآية','Complete the ayah'),opts:optsFrom(right,()=>others.length?others.shift():words(AY(...kP(randK()))[0]).slice(-Math.max(2,W.length-cut)).join(' ')),right,small:true}; }
  if(type==='surah'){ const right=String(s); return {type,k,prompt:t,ask:L('من أي سورة هذه الآية؟','Which surah is this ayah from?'),opts:optsFrom(right,()=>String(Math.ceil(Math.random()*114))),right,label:x=>`${num(+x)}. ${esc(sn(+x))}`}; }
  if(type==='order'){ const n=nAy(s); if(n<3) return makeQ('next',ok); const a=Math.min(Math.max(1,v-1),n-2), len=Math.min(4,n-a+1), seq=rangeKeys(s,a,a+len-1); return {type,k,seq,shuf:shuffle(seq),ask:L('المس الآيات بترتيبها في المصحف','Tap the ayahs in mushaf order'),picked:[]}; }
  if(type==='arrange'){ let W=words(t); if(W.length<3||W.length>14) { const short=ok.filter(x=>{ const n=words(AY(...kP(x))[0]).length; return n>=3&&n<=14; }); if(!short.length) return makeQ('next',ok); return makeQ('arrange',short); } return {type,k,seq:W.map((w,i)=>i),shuf:shuffle(W.map((w,i)=>i)),wordsOf:W,ask:L('المس الكلمات بترتيبها','Tap the words in order'),picked:[]}; }
  if(type==='similar'){ const withSim=ok.filter(x=>(M[x]||[]).length); if(!withSim.length) return makeQ('complete',ok); const k2=pick(withSim), [s2,v2]=kP(k2), prev=v2>1?AY(s2,v2-1)[0]:'', right=AY(s2,v2)[0], others=(M[k2]||[]).map(x=>AY(...kP(x[0]))).filter(Boolean).map(a=>a[0]).filter(x=>x!==right).slice(0,3); if(!others.length) return makeQ('complete',ok);
    return {type,k:k2,prompt:prev?('… '+words(prev).slice(-6).join(' ')):'',ask:L(`أيّ هذه الآيات هي ${ref(s2,v2)}؟`,`Which of these is ${ref(s2,v2)}?`),opts:shuffle([right,...others]),right,small:true}; } }
MODES.quiz=async(el,p)=>{ const Z=ST.Z=ST.Z||{type:'mix',scope:memKeys().length>=4?'mem':'surah',s:(C.S.last&&C.S.last.s)||1,q:null,i:0,n:10,ok:0,ans:null,run:false,miss:[]};
  const poolOf=()=>Z.scope==='mem'?memKeys():rangeKeys(Z.s,1,nAy(Z.s));
  if(!Z.run){ el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('اختبارات الحفظ','Memory quizzes'))}<div class="card noshx"><div class="eyebrow">${L('النوع','Type')}</div><div class="hs-chiprow" style="margin-top:6px"><button class="chip ${Z.type==='mix'?'on':''}" data-t="mix">${L('منوّع','Mixed')}</button>${QTYPES().map(([k,t])=>`<button class="chip ${Z.type===k?'on':''}" data-t="${k}">${t}</button>`).join('')}</div>
    <div class="eyebrow" style="margin-top:12px">${L('من أين','From')}</div><div class="hs-chiprow" style="margin-top:6px"><button class="chip ${Z.scope==='mem'?'on':''}" data-sc="mem" ${memKeys().length?'':'disabled'}>${L('محفوظي','My hifz')} · ${num(memKeys().length)}</button><button class="chip ${Z.scope==='surah'?'on':''}" data-sc="surah">${L('سورة','A surah')}</button></div>
    ${Z.scope==='surah'?`<select class="field" data-qs style="margin-top:8px">${D().map((x,i)=>`<option value="${i+1}" ${Z.s===i+1?'selected':''}>${num(i+1)}. ${esc(C.SNM(x))}</option>`).join('')}</select>`:''}</div>
    <button class="btn w" data-go>${L('ابدأ عشرة أسئلة','Start ten questions')}</button>${LS().quiz.n?`<p class="note" style="margin-top:8px">${L('مجموع إجاباتك الصحيحة','All-time correct')}: ${num(LS().quiz.ok)} / ${num(LS().quiz.n)}</p>`:''}</div>`;
    el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.t){ Z.type=b.dataset.t; return MODES.quiz(el,p); } if(b.dataset.sc){ Z.scope=b.dataset.sc; return MODES.quiz(el,p); } if('go' in b.dataset){ Z.run=true; Z.i=0; Z.ok=0; Z.q=null; Z.miss=[]; MODES.quiz(el,p); } };
    const qs=el.querySelector('[data-qs]'); if(qs) qs.onchange=()=>{ Z.s=+qs.value; }; return; }
  if(Z.i>=Z.n){ const h=LS(); el.innerHTML=`<div class="scr">${C.title(L('اختبارات الحفظ','Memory quizzes'))}<div class="card noshx" style="text-align:center"><div class="hs-big">${num(Z.ok)} / ${num(Z.n)}</div>${ring(Z.ok/Z.n)}<p>${Z.ok>=9?L('ممتاز','Excellent'):Z.ok>=7?L('جيد جدًا','Very good'):L('واصل المراجعة','Keep reviewing')}</p>
     ${Z.miss.length?`<button class="btn s2 w" data-rv>${L(`سمّع الآيات التي أخطأت فيها (${num(Z.miss.length)})`,`Recite the ayahs you missed (${Z.miss.length})`)}</button>`:''}<button class="btn w" data-again style="margin-top:8px">${L('جولة أخرى','Another round')}</button></div></div>`;
    el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if('again' in b.dataset){ Z.run=false; return MODES.quiz(el,p); } if('rv' in b.dataset){ const k=[...new Set(Z.miss)].sort(byOrder); C.go('hifzstudio',{n:Date.now(),m:'live',keys:k.join(','),title:L('ما أخطأت فيه','What I missed')}); } }; return; }
  if(!Z.q){ const t=Z.type==='mix'?pick(QTYPES())[0]:Z.type; Z.q=await makeQ(t,poolOf()); Z.ans=null; if(!Z.q){ Z.run=false; C.toast(L('لا آيات كافية.','Not enough ayahs.')); return MODES.quiz(el,p); } }
  const q=Z.q, lab=q.label||(x=>esc(x)), answered=Z.ans!=null;
  let body=''; if(q.type==='order'||q.type==='arrange'){ const item=x=>q.type==='order'?esc(words(AY(...kP(x))[0]).slice(0,7).join(' '))+' …':esc(q.wordsOf[x]);
    body=`<div class="card noshx" style="min-height:60px"><p style="${ayFont(20)}">${q.picked.map(x=>item(x)).join(q.type==='order'?'<br>':' ')}</p></div>${q.shuf.filter(x=>!q.picked.includes(x)).map(x=>`<button class="hs-opt" data-pk="${q.shuf.indexOf(x)}">${item(x)}</button>`).join('')}${answered?`<div class="hs-alert ${Z.ans?'':'warn'}">${Z.ans?L('صحيح.','Correct.'):L('الترتيب الصحيح:','The right order:')+`<p style="${ayFont(18)}">${q.seq.map(x=>item(x)).join(q.type==='order'?'<br>':' ')}</p>`}</div>`:''}`; }
  else body=`${q.prompt?`<div class="card noshx"><p style="${ayFont(q.type==='surah'?22:21)}">${esc(q.prompt)}</p></div>`:''}${q.opts.map((o,i)=>`<button class="hs-opt ${answered?(o===q.right?'good':i===Z.ans?'bad':''):''}" data-o="${i}" style="${q.small?'font-size:18px':''}${q.type==='surah'?';font-family:inherit':''}">${lab(o)}</button>`).join('')}`;
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(QTYPES().find(x=>x[0]===q.type)[1],`${num(Z.i+1)} / ${num(Z.n)} · ✓ ${num(Z.ok)}`)}<div class="eyebrow" style="margin:4px">${q.ask}</div>${body}${answered?`<p class="note" style="text-align:center;margin-top:8px">${esc(ref(...kP(q.k)))}</p><button class="btn w" data-nx style="margin-top:8px">${L('التالي','Next')}</button>`:''}</div>`;
  const mark=good=>{ Z.ans=q.type==='order'||q.type==='arrange'?good:Z.ans; if(good) Z.ok++; else Z.miss.push(...(q.seq&&q.type==='order'?q.seq:[q.k])); const h=LS(); h.quiz.n++; if(good) h.quiz.ok++; C.save(); C.hapt(good?10:[20,40,20]); };
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.o!=null&&!answered){ Z.ans=+b.dataset.o; mark(q.opts[Z.ans]===q.right); return MODES.quiz(el,p); }
    if(b.dataset.pk!=null&&!answered){ q.picked.push(q.shuf[+b.dataset.pk]); if(q.picked.length===q.seq.length){ const good=q.picked.every((x,i)=>x===q.seq[i]); Z.ans=good; mark(good); } return MODES.quiz(el,p); }
    if('nx' in b.dataset){ Z.i++; Z.q=null; Z.ans=null; MODES.quiz(el,p); } }; };

/* ───────── HIFZ MAP (NEW: strength today and a forecast of when it fades) ───────── */
MODES.map=(el,p)=>{ const mem=C.S.hz.mem; if(p.s){ const s=+p.s, n=nAy(s), ks=rangeKeys(s,1,n), m=ks.filter(k=>mem[k]), avg=m.length?m.reduce((a,k)=>a+strength(k),0)/m.length:0, drops=m.map(dropDate).filter(Boolean), next=drops.length?Math.min(...drops):null;
    el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(esc(sn(s)),L(`${num(m.length)} من ${num(n)} آية محفوظة`,`${m.length} of ${n} ayahs memorised`))}
     <div class="card noshx"><div class="between"><div><div class="eyebrow">${L('القوة اليوم','Strength today')}</div><div class="hs-big" style="color:${colFor(avg)}">${num(Math.round(avg*100))}%</div>${next?`<p class="note">${next<=Date.now()?L('تحتاج مراجعة الآن.','Needs review now.'):L(`تبدأ بالضعف نحو ${new Date(next).toLocaleDateString(C.LOC(),{day:'numeric',month:'long'})}.`,`Starts to fade around ${new Date(next).toLocaleDateString(C.LOC(),{day:'numeric',month:'long'})}.`)}</p>`:''}</div>${ring(avg)}</div>
     <div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:10px" dir="rtl">${ks.map(k=>{ const r=mem[k]?strength(k):0; return `<span title="${esc(k)}" style="width:14px;height:14px;border-radius:4px;background:${r?colFor(r):'var(--soft)'};border:1px solid var(--line)"></span>`; }).join('')}</div></div>
     <div class="grid2"><button class="btn" data-lv>${C.ic('mic',16)} ${L('سمّعها','Recite it')}</button><button class="btn s2" data-jn>${L('مفاصلها','Its junctions')}</button></div><button class="btn s2 w" data-qz style="margin-top:8px">${L('اختبار فيها','Quiz on it')}</button></div>`;
    el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if('lv' in b.dataset) C.go('hifzstudio',{n:Date.now(),m:'live',keys:(m.length?m:ks).join(','),title:sn(s)}); if('jn' in b.dataset) C.go('hifzstudio',{m:'junction',s}); if('qz' in b.dataset){ C.go('hifzstudio',{m:'quiz'}); } }; return; }
  const cells=D().map((x,i)=>{ const s=i+1, n=nAy(s); let c=0,t=0; for(let v=1;v<=n;v++){ const k=kOf(s,v); if(mem[k]){ c++; t+=strength(k); } } return {s,c,n,r:c?t/c:0}; });
  const memAy=cells.reduce((a,x)=>a+x.c,0), soon=memKeys().map(k=>({k,d:dropDate(k)})).filter(x=>x.d&&x.d<Date.now()+7*DAY).length;
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('خريطة الحفظ','Hifz map'),L(`${num(memAy)} آية · ${num(cells.filter(x=>x.c===x.n).length)} سورة كاملة`,`${memAy} ayahs · ${cells.filter(x=>x.c===x.n).length} whole surahs`))}
   <div class="card noshx"><p style="line-height:1.55">${L('كل مربع سورة. اللون يبين قوة حفظك اليوم، محسوبًا من فترات المراجعة ونتائج التسميع؛ والخط السفلي يبين كم حفظت منها.','Each square is a surah. The colour shows how strong it is today, from your review gaps and tasmee’ results; the bar shows how much of it you know.')} ${NEW()}</p>
   ${soon?`<p class="note" style="margin-top:6px">${L(`${num(soon)} آية ستضعف خلال أسبوع إن لم تراجعها.`,`${soon} ayahs will fade within a week unless you review them.`)}</p>`:''}
   <div class="hs-chiprow note" style="margin-top:8px">${[[.95,L('قوي','strong')],[.85,''],[.7,''],[.5,''],[.2,L('ضعيف','weak')]].map(([r,t])=>`<span style="display:inline-flex;align-items:center;gap:4px"><i style="width:12px;height:12px;border-radius:3px;background:${colFor(r)}"></i>${t}</span>`).join('')}</div></div>
   <div class="hs-map" dir="rtl">${cells.map(x=>`<button class="hs-cell" data-s="${x.s}" style="background:${x.c?colFor(x.r)+'33':'transparent'};border-color:${x.c?colFor(x.r):'var(--line)'}" aria-label="${esc(sn(x.s))}: ${num(x.c)} / ${num(x.n)}"><b>${num(x.s)}</b><span style="font-size:13px;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(sn(x.s))}</span><i style="display:block;height:3px;border-radius:2px;background:${x.c?colFor(x.r):'var(--line)'};width:${Math.round(x.c/x.n*100)}%;align-self:flex-start"></i></button>`).join('')}</div></div>`;
  el.onclick=e=>{ const b=e.target.closest('[data-s]'); if(b) C.go('hifzstudio',{m:'map',s:+b.dataset.s}); }; };

/* ───────── REVISE IN YOUR PRAYERS (NEW) ───────── */
const PR=['fajr','dhuhr','asr','maghrib','isha'];
MODES.salah=el=>{ const h=LS(), T=planToday(), base=T.manzil.length?T.manzil:T.sabqi.length?T.sabqi:memKeys().slice(0,40), d=today();
  if(!h.salah[d]||h.salah[d].sig!==base.join(',').slice(0,200)){ const parts=[]; const slots=PR.length*2, per=Math.max(1,Math.ceil(base.length/slots)); for(let i=0;i<base.length;i+=per) parts.push(base.slice(i,i+per)); h.salah={[d]:{sig:base.join(',').slice(0,200),parts,done:[]}}; C.save(); }
  const X=h.salah[d];
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('مراجعة في الصلاة','Revise in your prayers'),L('منزل اليوم موزّعًا على الركعات','Today’s manzil over the rak‘ahs'))}
   <div class="card noshx"><p style="line-height:1.6">${L('من عادة الحفّاظ تثبيت المحفوظ بالقراءة به في الصلاة. هذا اقتراح لتوزيع منزلك اليوم على الركعتين الأوليين من كل فريضة؛ اقرأ ما يناسبك، والتطويل يكون بما لا يشق على من خلفك.','Many huffaz keep their hifz by reciting it in prayer. This suggests a way to spread today’s manzil over the first two rak‘ahs of each obligatory prayer; recite what suits you, and if you lead others, keep it light for them.')} ${NEW()}</p><p class="note" style="margin-top:6px">${C.T('draft')}</p></div>
   ${base.length?PR.map((pr,pi)=>`<div class="card noshx"><b>${esc(C.T(pr))}</b>${[0,1].map(r=>{ const i=pi*2+r, part=X.parts[i]; return part?`<div class="hs-row"><button class="chip ${X.done.includes(i)?'on':''}" data-dn="${i}" aria-pressed="${X.done.includes(i)}">${X.done.includes(i)?'✓':num(r+1)}</button><span class="grow">${L('الركعة','Rak‘ah')} ${num(r+1)}: ${esc(titleFor(part))}<span class="note" style="display:block">${esc(words(AY(...kP(part[0]))[0]).slice(0,5).join(' '))} …</span></span></div>`:''; }).join('')}</div>`).join(''):`<div class="card noshx"><p>${L('لا محفوظ بعد. علّم ما تحفظه من «خطة اليوم».','Nothing memorised yet. Mark what you know in “Today’s plan”.')}</p></div>`}
   ${X.parts.length>10?`<p class="note">${L(`بقي ${num(X.parts.length-10)} جزء لقيام الليل أو السنن.`,`${X.parts.length-10} more part(s) for night prayer or sunnah prayers.`)}</p>`:''}</div>`;
  el.onclick=e=>{ const b=e.target.closest('[data-dn]'); if(!b) return; const i=+b.dataset.dn, j=X.done.indexOf(i); j<0?X.done.push(i):X.done.splice(j,1); if(j<0){ X.parts[i].forEach(k=>{ if(C.S.hz.mem[k]&&C.hzGrade){ const r=C.S.hz.rev[k]; if(!r||r.due<=Date.now()+DAY) C.hzGrade(k,true); } }); } C.save(); C.hapt(8); MODES.salah(el); }; };

/* ───────── WRITE FROM MEMORY ───────── */
MODES.write=(el,p)=>{ const Wr=ST.Wr=ST.Wr||{by:'surah',s:(C.S.last&&C.S.last.s)||1,a:1,b:1,txt:'',res:null};
  const k=kOf(Wr.s,Math.min(Wr.a,nAy(Wr.s))), [s,v]=kP(k), ref0=words(AY(s,v)[0]);
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('اكتب من حفظك','Write from memory'),esc(ref(s,v)))}
   <div class="grid2"><select class="field" data-ws>${D().map((x,i)=>`<option value="${i+1}" ${Wr.s===i+1?'selected':''}>${num(i+1)}. ${esc(C.SNM(x))}</option>`).join('')}</select><input class="field" type="number" min="1" max="${nAy(s)}" value="${v}" data-wa aria-label="${L('رقم الآية','Ayah number')}"></div>
   ${v>1?`<p class="note" style="margin-top:8px;text-align:center">${L('الآية السابقة تنتهي بـ','The ayah before ends with')}: <span style="${ayFont(18)};display:inline">… ${esc(words(AY(s,v-1)[0]).slice(-4).join(' '))}</span></p>`:''}
   <textarea class="field" data-wt dir="rtl" lang="ar" rows="4" style="margin-top:8px;font-size:20px;font-family:'Amiri','Amiri Quran',serif" placeholder="${L('اكتب الآية هنا، والتشكيل غير مطلوب','Type the ayah here; vowel marks are not needed')}">${esc(Wr.txt)}</textarea>
   <button class="btn w" data-chk style="margin-top:8px">${L('قارن بالنص','Compare with the text')}</button>
   ${Wr.res?`<div class="card noshx" style="margin-top:10px"><p style="${ayFont(22)}">${ref0.map((w,i)=>`<span class="hs-w ${Wr.res.res[i]}">${esc(w)}</span>`).join(' ')} <span class="hs-mk">${C.arN(v)}</span></p><p class="note" style="text-align:center">${num(Wr.res.res.filter(x=>x==='ok').length)} / ${num(ref0.length)} ${L('كلمة صحيحة','words right')}${Wr.res.extra.length?` · ${L('زيادة','extra')}: ${esc(Wr.res.extra.join(' '))}`:''}</p><button class="btn s2 w" data-wn>${L('الآية التالية','Next ayah')}</button></div>`:''}</div>`;
  const ta=el.querySelector('[data-wt]'); ta.oninput=()=>{ Wr.txt=ta.value; };
  el.querySelector('[data-ws]').onchange=e=>{ Wr.s=+e.target.value; Wr.a=1; Wr.txt=''; Wr.res=null; MODES.write(el,p); };
  el.querySelector('[data-wa]').onchange=e=>{ Wr.a=Math.max(1,Math.min(nAy(Wr.s),+e.target.value||1)); Wr.txt=''; Wr.res=null; MODES.write(el,p); };
  el.querySelector('[data-chk]').onclick=()=>{ const H=String(Wr.txt).split(/\s+/).filter(w=>C.normQ(w)); if(!H.length) return C.toast(L('اكتب الآية أولًا.','Type the ayah first.')); const A=align(ref0,H,.8); Wr.res={res:A.res,extra:A.extra.map(i=>H[i]).reverse()}; const r=A.res.filter(x=>x==='ok').length/ref0.length; if(r<1){ const bad=A.res.findIndex(x=>x!=='ok'); const h=LS(), kk=k+':'+bad, o=h.weak[kk]=h.weak[kk]||{n:0,iv:0}; o.n++; o.kind='wrong'; o.at=o.due=Date.now(); C.save(); } MODES.write(el,p); };
  const nx=el.querySelector('[data-wn]'); if(nx) nx.onclick=()=>{ if(Wr.a<nAy(Wr.s)) Wr.a++; else if(Wr.s<114){ Wr.s++; Wr.a=1; } Wr.txt=''; Wr.res=null; MODES.write(el,p); }; };

/* ───────── DUEL FOR TWO (pass the phone) ───────── */
MODES.duel=async(el,p)=>{ const Du=ST.Du=ST.Du||{a:'',b:'',s:(C.S.last&&C.S.last.s)||1,run:false,turn:0,sc:[0,0],i:0,n:10,q:null,ans:null};
  if(!Du.run){ el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('تحدٍّ بين اثنين','Duel for two'),UH(L('مرّرا الجوال بينكما','Pass the phone between you')))}<div class="card noshx"><div class="grid2"><input class="field" data-na placeholder="${L('اللاعب الأول','Player one')}" value="${esc(Du.a)}" maxlength="20"><input class="field" data-nb placeholder="${L('اللاعب الثاني','Player two')}" value="${esc(Du.b)}" maxlength="20"></div>
     <select class="field" data-ds style="margin-top:8px">${D().map((x,i)=>`<option value="${i+1}" ${Du.s===i+1?'selected':''}>${num(i+1)}. ${esc(C.SNM(x))}</option>`).join('')}</select><p class="note" style="margin-top:6px">${L('عشرة أسئلة، خمسة لكل لاعب، من السورة التي تختارانها.','Ten questions, five each, from the surah you choose.')}</p></div><button class="btn w" data-go>${L('ابدآ','Start')}</button></div>`;
    el.querySelector('[data-go]').onclick=()=>{ Du.a=el.querySelector('[data-na]').value.trim()||L('الأول','One'); Du.b=el.querySelector('[data-nb]').value.trim()||L('الثاني','Two'); Du.s=+el.querySelector('[data-ds]').value; Object.assign(Du,{run:true,turn:0,sc:[0,0],i:0,q:null,ans:null}); MODES.duel(el,p); }; return; }
  if(Du.i>=Du.n){ const w=Du.sc[0]===Du.sc[1]?L('تعادل','A draw'):(Du.sc[0]>Du.sc[1]?Du.a:Du.b)+' '+L('يفوز','wins'); el.innerHTML=`<div class="scr">${C.title(L('تحدٍّ بين اثنين','Duel for two'))}<div class="card noshx" style="text-align:center"><div class="hs-big">${esc(Du.a)} ${num(Du.sc[0])} · ${num(Du.sc[1])} ${esc(Du.b)}</div><p style="margin-top:6px"><b>${esc(w)}</b></p><button class="btn w" data-again style="margin-top:10px">${L('مرة أخرى','Again')}</button></div></div>`; el.querySelector('[data-again]').onclick=()=>{ Du.run=false; MODES.duel(el,p); }; return; }
  if(!Du.q){ Du.q=await makeQ(pick(['next','prev','complete','similar','next']),rangeKeys(Du.s,1,nAy(Du.s))); Du.ans=null; }
  const q=Du.q, who=Du.turn?Du.b:Du.a, answered=Du.ans!=null;
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L(`دور ${esc(who)}`,`${esc(who)}’s turn`),`${esc(Du.a)} ${num(Du.sc[0])} · ${num(Du.sc[1])} ${esc(Du.b)}`)}<div class="eyebrow" style="margin:4px">${q.ask}</div>${q.prompt?`<div class="card noshx"><p style="${ayFont(21)}">${esc(q.prompt)}</p></div>`:''}${(q.opts||[]).map((o,i)=>`<button class="hs-opt ${answered?(o===q.right?'good':i===Du.ans?'bad':''):''}" data-o="${i}" style="font-size:18px">${esc(o)}</button>`).join('')}${answered?`<button class="btn w" data-nx style="margin-top:10px">${L('مرّر الجوال','Pass the phone')}</button>`:''}</div>`;
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.o!=null&&!answered){ Du.ans=+b.dataset.o; if(q.opts[Du.ans]===q.right) Du.sc[Du.turn]++; C.hapt(q.opts[Du.ans]===q.right?10:[20,40,20]); return MODES.duel(el,p); } if('nx' in b.dataset){ Du.i++; Du.turn=1-Du.turn; Du.q=null; MODES.duel(el,p); } }; };

/* ───────── HISTORY ───────── */
MODES.history=el=>{ const h=LS(), S=h.ses.slice().reverse(), byS={}; h.ses.forEach(x=>{ (x.keys||[]).slice(0,1).forEach(k=>{ const s=kP(k)[0]; (byS[s]=byS[s]||[]).push(x.acc); }); });
  const wordsTop=Object.entries(h.weak).sort((a,b)=>b[1].n-a[1].n).slice(0,8);
  const spark=a=>{ const pts=a.slice(-12); if(pts.length<2) return ''; return `<svg viewBox="0 0 120 30" width="120" height="30" aria-hidden="true"><polyline fill="none" stroke="var(--accent)" stroke-width="2" points="${pts.map((v,i)=>`${(i/(pts.length-1)*116+2).toFixed(1)},${(28-v*26).toFixed(1)}`).join(' ')}"/></svg>`; };
  el.innerHTML=`<div class="scr" style="padding-bottom:120px">${C.title(L('سجل جلسات التسميع','Tasmee’ history'),L(`${num(h.ses.length)} جلسة`,`${h.ses.length} sessions`))}
   ${Object.keys(byS).length?`<div class="card noshx"><div class="eyebrow">${L('الدقة عبر الوقت لكل سورة','Accuracy over time by surah')}</div>${Object.entries(byS).slice(0,12).map(([s,a])=>`<div class="hs-row"><span class="grow">${esc(sn(+s))} <span class="note">· ${num(a.length)} ${L('جلسة','sessions')} · ${L('آخرها','last')} ${num(Math.round(a[a.length-1]*100))}%</span></span>${spark(a)}</div>`).join('')}</div>`:''}
   ${wordsTop.length?`<div class="card noshx"><div class="eyebrow">${L('أكثر الكلمات تعثرًا','Words you miss most')}</div><div class="hs-chiprow" style="margin-top:6px">${wordsTop.map(([k,o])=>{ const [s,v,i]=kP(k); return `<span class="chip"><span style="font-family:'Amiri Quran','Amiri',serif">${esc(words((AY(s,v)||[''])[0])[i]||'')}</span> · ${num(s)}:${num(v)} ×${num(o.n)}</span>`; }).join('')}</div></div>`:''}
   ${S.length?S.slice(0,60).map(x=>`<div class="card noshx"><div class="between"><b>${esc(x.title)}</b><b style="color:${colFor(x.acc)}">${num(Math.round(x.acc*100))}%</b></div><div class="note">${new Date(x.at).toLocaleString(C.LOC(),{dateStyle:'medium',timeStyle:'short'})} · ${x.who==='partner'?L('مُسمِّع','listener'):x.who==='self'?L('ذاتي','self'):L('ميكروفون','mic')} · ✗ ${num(x.wrong)} · ${L('سقط','out')} ${num(x.missed)} · ⏸ ${num(x.hes)}</div>${x.keys&&x.keys.length?`<button class="chip" data-re="${esc(x.keys.join(','))}" data-t="${esc(x.title)}" style="margin-top:6px">${C.ic('mic',14)} ${L('أعد','Again')}</button>`:''}</div>`).join(''):`<div class="card noshx"><p>${L('لا جلسات محفوظة بعد.','No saved sessions yet.')}</p></div>`}
   ${S.length?`<button class="btn s2 w" data-clr>${L('امسح السجل','Clear history')}</button>`:''}</div>`;
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.re) return C.go('hifzstudio',{n:Date.now(),m:'live',keys:b.dataset.re,title:b.dataset.t});
    if('clr' in b.dataset){ const w=C.sheet(L('امسح السجل','Clear history'),`<p class="note">${L('تُحذف الجلسات من هذا الجهاز. كلماتك الضعيفة ومراجعتك تبقيان.','Sessions are removed from this device. Your weak words and review stay.')}</p><button class="btn w" data-ok style="margin-top:10px">${L('امسح','Clear')}</button>`); w.addEventListener('click',x=>{ if(x.target.closest('[data-ok]')){ h.ses=[]; C.save(); w.close(); MODES.history(el); } }); } }; };

export function mount(ctx){ C=ctx; return {screen,_t:{align,findPlace,letters,begin,blank,buildSet,strength,dropDate,planToday,makeQ,junctionPool,seqFit,feedForTest:(V,cur,final)=>{ V.cur=cur; feed(V,final); }}}; }
