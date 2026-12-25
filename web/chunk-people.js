/* ATHAR people screens (profile, family, stream, boards, review, sanad, feedback, reports, privacy, legacy, gift, prayfor, letter). Split out of app.js in 3.39.45 so they load only when first opened.
   The code is unchanged; it reads the app's shared names (S, L, render, ...) through window.__AX. */
with(window.__AX){(function(){"use strict";
const PF_HAD={src:'Sahih Muslim 2732',ar:'مَا مِنْ عَبْدٍ مُسْلِمٍ يَدْعُو لِأَخِيهِ بِظَهْرِ الْغَيْبِ إِلَّا قَالَ الْمَلَكُ: وَلَكَ بِمِثْلٍ'};
SCREENS.prayfor=el=>{ const v=(window.QURAN_DATA||[])[58]?.[4]?.[9]||['','']; let en=String(v[1]||''); const j=en.indexOf('Our Lord'); if(j>0) en=en.slice(j); const n=S.pfN|0;
  el.innerHTML=`<div class="scr">${title(TV('pf_title'))}<p style="line-height:1.6;margin:0 4px 12px">${TV('pf_off')}</p>
   <div ${box}><b>${TV('pf_ummah')}</b><p class="ar" style="font-family:'Amiri Quran','Amiri',serif;font-size:21px;line-height:2.1;margin-top:8px;text-align:center">${esc(v[0])}</p>${S.lang==='ar'?'':`<p class="mut" style="font-size:13.5px;margin-top:6px">${esc(en)}</p>`}<p class="note" style="margin-top:6px">${TV('pf_ayref')}</p>
   <button class="btn w" data-did style="margin-top:12px">${TV('pf_did_u')}</button>${n?`<p class="note" style="margin-top:6px;text-align:center">${num(n)} ✓</p>`:''}
   <button type="button" class="btn s2 w" data-ry-share data-ry-type="dua" data-ry-ref="Qur’an 59:10" data-ry-tx="${esc(v[0])}" style="margin-top:8px;min-height:44px">${L('حفظ كمسودة خاصة في رياض المسلم','Save as private Riyad draft')}</button>
   <p class="note" style="margin-top:6px">${L('الدعاء العام المجتمعي غير متاح حالياً ويحتاج إلى إشراف ومراجعة. هذا الدعاء يبقى خاصاً على جهازك.','Public community du‘a is not live and needs moderation. This draft stays private on your device.')}</p></div>
   <details ${box}><summary style="min-height:44px;display:flex;align-items:center;font-weight:700;cursor:pointer">${TV('pf_how')}</summary><ul style="margin:6px 0 0 18px;line-height:1.7">${['pf_g1','pf_g2','pf_g3','pf_g4'].map(k=>`<li>${TV(k)}</li>`).join('')}</ul>
   <p class="ar" style="font-size:19px;line-height:1.9;margin-top:10px">${PF_HAD.ar}</p>${S.lang==='ar'?'':`<p class="mut" style="font-size:13px">${TV('pf_had')}</p>`}${srcLine(ASRC(PF_HAD.src))}</details>
   <button class="btn s2 w" data-goto="dualist">${ic('list',16)} ${FX('dl_open',{n:num(dlGet().items.length)})}</button></div>`;
  $('[data-did]',el).onclick=()=>{ S.pfN=n+1; save(); hapt(10); el.innerHTML=`<div class="scr">${title(TV('pf_title'))}<div ${box} style="text-align:center;padding:28px 16px"><div style="font-size:22px;font-weight:800">${TV('pf_thanks')}</div><p style="margin-top:8px;line-height:1.6">${TV('pf_thanks_s')}</p><button class="btn w" data-back2 style="margin-top:14px">${TV('pf_done')}</button></div></div>`; $('[data-back2]',el).onclick=()=>back(); }; };
const LTR_MAX=4000;
const ltrKey=async()=>{ let k=await kv('letter-key'); if(!k){ k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']); await kv('letter-key',k); } return k; };
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))), ub=s2=>Uint8Array.from(atob(s2),c=>c.charCodeAt(0));
const ltrOpens=y=>{ const x=new Date(); x.setHours(12,0,0,0); for(let i=0;i<420;i++){ const h=hp(x); if(h.y===y&&h.m===9) return new Date(x); x.setDate(x.getDate()+1); } return null; };
SCREENS.letter=el=>{ const s=ltrSt(), can=!!(window.crypto&&crypto.subtle&&window.indexedDB), env=`<div style="text-align:center;font-size:54px;margin:6px 0">✉️</div>`; const wd=s.L?FX('ltr_written',{d:new Date(s.L.at).toLocaleDateString(LOC())}):'';
  let h=''; if(s.st==='none') h=`<p style="line-height:1.6;margin-bottom:10px">${TV('ltr_intro')}</p>${can?`<textarea class="field" data-t maxlength="${LTR_MAX}" rows="9" dir="auto" placeholder="${esc(TV('ltr_ph'))}" style="min-height:200px;line-height:1.6"></textarea><p class="note" data-c style="text-align:end">0 / ${num(LTR_MAX)}</p><button class="btn w" data-seal disabled>${TV('ltr_seal')}</button><p class="note" style="margin-top:8px">${TV('ltr_private')}</p>`:`<p>${TV('ltr_nocrypto')}</p>`}`;
  else if(s.st==='sealed'){ const at=ltrOpens(s.L.y), days=at?Math.max(1,Math.round((at-new Date())/864e5)):null; h=`${env}<p style="text-align:center;font-weight:700">${FX('ltr_sealed',{y:s.L.y})}</p><p class="note" style="text-align:center;margin-bottom:12px">${wd}${days?' · '+FX('ltr_days',{n:num(days)}):''}</p>${el._warn?`<div ${box} style="border-color:#e0b24a"><b>${TV('ltr_warn_t')}</b><p style="margin:6px 0 10px">${FX('ltr_warn',{y:s.L.y})}</p><div class="grid2"><button class="btn" data-keep>${TV('ltr_keep')}</button><button class="btn s2" data-open>${TV('ltr_go_early')}</button></div></div>`:`<button class="btn s2 w" data-early>${TV('ltr_early')}</button>`}<button class="btn s2 w" data-del style="margin-top:8px">${TV('ltr_del')}</button>`; }
  else if(s.st==='ready') h=`${env}<p style="text-align:center;font-weight:700">${TV('ltr_ready')}</p><p class="note" style="text-align:center;margin-bottom:12px">${wd}</p><button class="btn w" data-open>${TV('ltr_open')}</button>`;
  else h=`<p class="note">${wd}${s.L.early?' · '+TV('ltr_was_early'):''}</p><div ${box} data-body dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7">…</div><div class="grid2"><button class="btn" data-new>${TV('ltr_new')}</button><button class="btn s2" data-del>${TV('ltr_del')}</button></div>`;
  el.innerHTML=`<div class="scr">${title(TV('ltr_title'))}${h}</div>`;
  if(s.st==='open'){ (async()=>{ try{ const k=await kv('letter-key'); const t=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(s.L.iv)},k,ub(s.L.ct))); $('[data-body]',el).textContent=t; }catch(e){ $('[data-body]',el).textContent=TV('ltr_lost'); } })(); }
  const ta=$('[data-t]',el), sb=$('[data-seal]',el); ta&&(ta.oninput=()=>{ $('[data-c]',el).textContent=num(ta.value.length)+' / '+num(LTR_MAX); sb.disabled=!ta.value.trim(); });
  el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.matches('[data-seal]')){ b.disabled=true; try{ const k=await ltrKey(), iv=crypto.getRandomValues(new Uint8Array(12)), ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(ta.value.trim())); const h0=hp(new Date()); S.ltr={y:h0.m>=9?h0.y+1:h0.y,at:Date.now(),iv:b64(iv),ct:b64(ct)}; save(); toast(TV('ltr_done')); render(); }catch(x){ b.disabled=false; toast(TV('ltr_fail')); } }
    if(b.matches('[data-early]')){ el._warn=1; render(); } if(b.matches('[data-keep]')){ el._warn=0; render(); }
    if(b.matches('[data-open]')){ if(ltrSt().st==='sealed') S.ltr.early=true; S.ltr.opened=Date.now(); el._warn=0; save(); render(); }
    if(b.matches('[data-del],[data-new]')){ const old=S.ltr; S.ltr=null; save(); render(); toast(TV(b.matches('[data-del]')?'ltr_deleted':'ltr_cleared')); el._undo=old; } }; };
const rpText=r=>`ATHAR ${window.ATHAR_VER||'3.39.5'} · ${r.where}${r.ref?' · '+r.ref:''}\n${TV('tbc_'+r.cat)}${r.note?': '+r.note:''}\n${r.at}`;
SCREENS.reports=el=>{ const R=S.reports=S.reports||[];
  el.innerHTML=`<div class="scr">${title(TV('tb_list'),R.length?FX('tb_list_s',{n:num(R.length)}):'')}${R.length?R.map((r,i)=>`<div class="card"><pre dir="auto" style="white-space:pre-wrap;font:inherit;font-size:13px;margin:0">${esc(rpText(r))}</pre><button class="chip" data-d="${i}" style="margin-top:8px">${TV('tb_del')}</button></div>`).join('')+`<div class="grid2"><button class="btn" data-all>⇪ ${TV('tb_all')}</button><button class="btn s2" data-clr>${TV('tb_clear')}</button></div><p class="note" style="margin-top:8px">${TV('rp_how')}</p>`:`<div class="card note">${TV('tb_list_none')}</div>`}<button class="btn s2 w" data-new style="margin-top:12px">⚐ ${TV('tb_rep_t')}</button></div>`;
  el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.d){ R.splice(+b.dataset.d,1); save(); toast(TV('tb_rdel')); return render(); }
    if('clr' in b.dataset){ S.reports=[]; save(); return render(); } if('new' in b.dataset){ reportSheet(''); return; }
    if('all' in b.dataset){ const t=R.map(rpText).join('\n\n'); try{ if(navigator.share) await navigator.share({title:'ATHAR',text:t}); else{ await navigator.clipboard.writeText(t); toast(TV('tb_copied')); } }catch(x){} } }; };
SCREENS.privacy=el=>{ const li=k=>`<li style="margin:4px 0">${TV(k)}</li>`;
  el.innerHTML=`<div class="scr">${title(TV('pv_title'))}
   <div class="card"><b>${L('لا إعلانات. لا تتبّع. لا بيع بيانات. لا حساب مطلوب.','No ads. No tracking. No data sale. No account needed.')}</b><p class="note" style="margin-top:6px">${L('الاتصالات الفعلية: الطقس من Open-Meteo عند تفعيله، وصوت التلاوة من مصادر القرّاء، والنسخ الاحتياطي السحابي اختياري فقط إذا فعّلت الحساب؛ الخطوط والبيانات محلية.','Actual network calls: weather from Open-Meteo when enabled, recitation audio from reciter sources, optional sign-in backup only if you enable an account; fonts and core data are local.')}</p></div>
   <p style="line-height:1.6;margin:0 4px 10px">${TV('pv_intro')}</p>
   <div class="card"><b>${TV('pv_toggle')}</b><p class="note" style="margin-top:4px">${TV('pv_off_s')}</p></div>
   <div class="card"><b>${TV('pv_never')}</b><ul style="margin:6px 0 0 18px;line-height:1.55">${li('pv_n1')+li('pv_n2')+li('pv_n3')+li('pv_n4')}</ul></div>
   <div class="card"><b>${TV('pv_device')}</b><p style="margin-top:4px;line-height:1.55">${TV('pv_device_s')}</p></div>
   <div class="card"><b>${TV('pv_acc')}</b><ul style="margin:6px 0 0 18px;line-height:1.55">${li('pv_a1')+li('pv_a2')+li('pv_a4')}</ul></div>
   <button class="btn w" data-exp>${TV('pv_exp')}</button></div>`;
  $('[data-exp]',el).onclick=()=>{ try{ backupFile(); }catch(x){ go('account'); } }; };
SCREENS.legacy=(el,p)=>{ __host=el; __v61.openLegacy(p&&p.tab); };
SCREENS.gift=(el,p)=>{ __host=el; __v61.openGift({count:p&&p.count}); };
SCREENS.review=el=>{ const due=hzDue(), k=due[0];
  if(k&&!(D&&D.length)){ el.innerHTML=`<div class="scr"><p class="note">${T('loading')}</p></div>`; ensureQuran().then(()=>cur.r==='review'&&render()); return; }
  if(!k){ el.innerHTML=`<div class="scr" style="padding-top:calc(env(safe-area-inset-top) + 10px)">${title(T('review'),T('rv_due',{n:num(0)}))}<div class="card" style="text-align:center;padding:22px 16px"><div style="color:var(--accent);display:flex;justify-content:center;margin-bottom:8px">${ic('layers',40,1.4)}</div><p class="note" style="margin:0 0 6px">${T('rv_none')}</p><p class="mut" style="font-size:13.5px;margin:0">${L(`محفوظك: ${num(Object.keys(S.hz.mem).length)} آية. تظهر الآيات هنا للمراجعة في أوقات متباعدة بعد أن تعلّمها «محفوظة».`,`Memorised so far: ${Object.keys(S.hz.mem).length} ayahs. Ayahs come back here at growing intervals once they are marked as memorised.`)}</p></div>
   <div class="card"><b>${L('كيف تبدأ','How to start')}</b><ol class="mut" style="margin:8px 0 0;padding-inline-start:20px;font-size:14px;line-height:1.7"><li>${L('افتح المصحف وشغّل وضع الحفظ.','Open the Mushaf and turn on Hifz mode.')}</li><li>${L('سمّع من حفظك ثم اضغط ✓ لكل آية أتقنتها، أو «احفظ السورة».','Recite from memory and tap ✓ for each ayah you got right, or “Memorise surah”.')}</li><li>${L('عد إلى هنا غدًا لتراجعها.','Come back here tomorrow to review it.')}</li></ol></div>
   <div class="grid2"><button class="btn" data-goto="printed">${ic('book',18)} ${T('openm')}</button><button class="btn s2" data-goto="reader" data-p='{"s":1}'>${ic('list',18)} ${L('القارئ','Reader')}</button></div></div>`; return; }
  const [s,v]=k.split(':').map(Number), a=D[s-1][4][v-1], prev=v>1?D[s-1][4][v-2][0]:'', mist=S.hz.mist[k]||[];
  el.innerHTML=`<div class="scr" style="padding-top:calc(env(safe-area-inset-top) + 10px)">${title(T('review'),T('rv_due',{n:num(due.length)}))}
    <div class="card"><div class="between"><span class="tag">${esc(SNM(D[s-1]))} ${s}:${v}</span>${mist.length?`<span class="tag" style="background:#c0444a22;color:#c0444a">⚑ ${num(mist.length)}</span>`:''}${(S.hz.peek||{})[k]?`<span class="note">${L('مرات النظر','Peeks')}: ${num(S.hz.peek[k])}</span>`:''}</div>
    ${prev?`<p class="ayah mut" style="font-size:19px;margin-top:10px;opacity:.7">… ${esc(prev.split(' ').slice(-6).join(' '))} <span class="mark">${arN(v-1)}</span></p>`:''}
    <div data-h style="margin-top:10px;filter:blur(9px);transition:filter .3s;user-select:none"><p class="ayah" style="font-size:${S.fs}px">${esc(a[0])} <span class="mark">${arN(v)}</span></p></div>
    <p class="ayah" data-part style="font-size:${S.fs}px;display:none;margin-top:8px"></p>
    <div class="row" data-steps style="gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap"><button type="button" class="chip" data-w="1" style="min-height:44px">${L('الكلمة التالية','Next word')}</button><button type="button" class="chip" data-w="3" style="min-height:44px">${L('ثلاث كلمات','Three words')}</button></div>
    <div class="grid2" style="margin-top:10px"><button class="btn s2" data-sh>${T('rv_show')}</button><button class="btn" data-rcv>${ic('mic',16)} ${T('rc_start')}</button></div></div>
    <div class="grid2" data-gr style="display:none"><button class="btn s2" data-ag>${T('rv_again')}</button><button class="btn" data-ok>${ic('check',18)} ${T('hz_good')}</button></div></div>`;
  el.onclick=e=>{ if(e.target.closest('[data-rcv]')) return reciteSheet(s,v,()=>render());
    const w=e.target.closest('[data-w]'); if(w){ const all=a[0].split(' '), pt=$('[data-part]',el); el._sh=el._shk===k?el._sh:0; el._shk=k; el._sh=Math.min(all.length,(el._sh||0)+ +w.dataset.w); pt.style.display='block'; pt.textContent=all.slice(0,el._sh).join(' ')+(el._sh<all.length?' …':''); (S.hz.peek=S.hz.peek||{})[k]=(S.hz.peek[k]||0)+1; save(); return; }
    if(e.target.closest('[data-sh]')){ $('[data-h]',el).style.filter='none'; (S.hz.peek=S.hz.peek||{})[k]=(S.hz.peek[k]||0)+1; save(); $('[data-steps]',el).remove(); $('[data-part]',el).style.display='none'; e.target.closest('.grid2').remove(); $('[data-gr]',el).style.display='grid'; }
    if(e.target.closest('[data-ok]')){ const r=hzGrade(k,true); toast(T('hz_nextrev',{d:num(r.iv)})); render(); }
    if(e.target.closest('[data-ag]')) tagSheet(s,v,render); }; };
const SANAD_SUGS_AR=['افتحلي الكهف','عايز أقرأ يس','شغّللي الفاتحة','وين القبلة','افتح 18:10','المصحف','الصلاة القادمة','ورد اليوم','التاريخ الهجري','أذكار الصباح','التسبيح','الحفظ','القبلة','حاسبة الزكاة','التنزيلات','الإعدادات','مساعدة'];
const SANAD_SUGS_EN=['open 18:10','mushaf','next prayer',"today's wird",'hijri date','morning adhkar','tasbih','hifz','qibla','zakat calculator','downloads','settings','help'];
SCREENS.sanad=(el)=>{
  if(!(typeof D!=='undefined'&&D&&D.length)&&typeof ensureQuran==='function') ensureQuran().catch(()=>{});
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const log=el._slog=el._slog||[{role:'bot',kind:'info',msg:L('أهلًا بك. أساعدك في التنقل وفتح الآيات والمواقيت والتذكيرات محليًا.','Welcome. I can help you navigate, open ayahs, check prayer times, and start a calm timer offline.')}];
  let tmrLeft=0, tmrId=el._stmr||0, activeRec=null, micListening=false, micTimer=0, sanadStatus='';
  const getMode=()=>['faceless','voice-only','off'].includes(S.sanadMode)?S.sanadMode:'faceless';
  const getSize=()=>S.sanadSize==='small'?'small':'medium';
  const paintTimer=()=>{ const tEl=$('[data-sanad-tmr]',el); if(!tEl) return; if(tmrLeft<=0){ tEl.style.display='none'; tEl.textContent=''; return; } tEl.style.display='block'; const mm=Math.floor(tmrLeft/60), ss=tmrLeft%60; tEl.textContent=`${L('المؤقت','Timer')}: ${num(mm)}:${String(ss).padStart(2,'0')}`; };
  const startTimer=mins=>{ clearInterval(el._stmr); tmrLeft=mins*60; paintTimer(); el._stmr=setInterval(()=>{ tmrLeft=Math.max(0,tmrLeft-1); if(!el.isConnected){ clearInterval(el._stmr); return; } paintTimer(); if(tmrLeft===0){ clearInterval(el._stmr); atharAnnounce(L('انتهى المؤقت','Timer finished'),'polite'); toast(L('انتهى المؤقت','Timer finished')); } },1000); };
  const setStatus=msg=>{ sanadStatus=msg||''; const st=$('[data-sanad-status]',el); if(st) st.textContent=sanadStatus||(getMode()==='off'?L('سند متوقف: الصوت والرمز معطّلان. اختر «بلا وجه» أو «صوت فقط» أعلاه للتفعيل.','SANAD is off: voice and avatar are disabled. Choose Faceless or Voice-only above to enable.'):(!SR?L('الإدخال الصوتي غير متاح في هذا المتصفح. اكتب أمرك أو اختر اقتراحًا.','Voice input is unavailable in this browser. Type a command or pick a suggestion.'):'')); };
  const paintMic=()=>{ const mic=$('[data-sanad-mic]',el); if(!mic||!SR||getMode()==='off') return; mic.classList.toggle('on',micListening); mic.setAttribute('aria-pressed',micListening?'true':'false'); mic.setAttribute('aria-label',micListening?L('إيقاف الاستماع الصوتي','Stop voice listening'):L('إدخال صوتي (عند الضغط فقط)','Voice input (tap only)')); mic.innerHTML=`${ic(micListening?'pause':'mic',16)} <span>${micListening?L('إيقاف','Stop'):L('صوت','Voice')}</span>`; };
  const stopMic=(msg)=>{ clearTimeout(micTimer); micTimer=0; const r=activeRec; activeRec=null; micListening=false; if(r){ try{ r.stop(); }catch(_){} } if(msg!==undefined) setStatus(msg); paintMic(); };
  const run=(raw,focusSel)=>{
    if(getMode()==='off') return;
    const r=sanadParse(raw);
    log.push({role:'user',msg:String(raw||'').trim()});
    log.push({role:'bot',kind:r.kind,msg:r.msg,act:r});
    atharAnnounce(r.msg,r.kind==='refuse'?'assertive':'polite');
    if(r.kind==='dhikr_timer'&&r.mins) startTimer(r.mins);
    else if(r.kind==='recitation'&&r.action==='pause'){ try{ if(MP&&MP.playing) mpToggle(); if(window.__streamAu&&!window.__streamAu.paused) window.__streamAu.pause(); }catch(_){} }
    else if(r.kind==='recitation'&&r.action==='play'){ try{ mpStartFrom(r.s||1,r.v||1); }catch(_){} }
    draw(focusSel);
  };
  const actBtn=(m)=>{
    const a=m&&m.act; if(!a||a.kind==='refuse'||a.kind==='unknown'||a.kind==='help') return '';
    if(a.kind==='open_ayah') return `<button type="button" class="chip" data-sanad-open='${esc(JSON.stringify({r:'reader',p:{s:a.s,v:a.v}}))}' style="margin-top:6px">${L('افتح الآن','Open now')}</button>`;
    if(a.kind==='open_page') return `<button type="button" class="chip" data-sanad-open='${esc(JSON.stringify({r:'printed',p:{page:a.page,copy:'new'}}))}' style="margin-top:6px">${L('افتح الصفحة','Open page')}</button>`;
    if(a.kind==='search') return `<button type="button" class="chip" data-sanad-open='${esc(JSON.stringify({r:'search',p:{q:a.q}}))}' style="margin-top:6px">${L('افتح البحث','Open search')}</button>`;
    if(a.route) return `<button type="button" class="chip" data-sanad-open='${esc(JSON.stringify({r:a.route,p:a.p||{}}))}' style="margin-top:6px">${L('انتقل الآن','Go now')}</button>`;
    return '';
  };
  const draw=(focusSel)=>{
    const mode=getMode();
    const sz=getSize();
    const isOff=mode==='off';
    const showAvatar=mode==='faceless';
    const sugs=S.lang==='ar'?SANAD_SUGS_AR:SANAD_SUGS_EN;
    const langNote=(S.lang==='ur'||S.lang==='id')?`<p class="note" data-sanad-lang-note style="margin:4px 0 0;opacity:.85">${L('الأوامر مدعومة بالعربية والإنجليزية (دعم أساسي للأردية والإندونيسية).','Commands work in Arabic and English (basic Urdu/Indonesian fallback).')}</p>`:'';
    const modeNote=isOff
      ?L('الإيقاف: الصوت والرمز معطّلان بالكامل. لن يغطي القرآن أبدًا.','Off: voice and avatar are completely disabled. Never covers the Qur’an.')
      :mode==='voice-only'
        ?L('صوت فقط: الرمز مخفي، والإدخال الصوتي عند الضغط فقط (بلا استماع دائم). لا يغطي القرآن أبدًا.','Voice-only: avatar hidden; voice is tap-only (no always-listening). Never covers the Qur’an.')
        :L('بلا وجه: رمز هندسي فقط دون وجه بشري أو شخصية ثلاثية الأبعاد. الصوت عند الضغط فقط ولا يغطي القرآن أبدًا.','Faceless: geometric emblem only, no human face or 3D character. Voice is tap-only and never covers the Qur’an.');
    const statusTxt=isOff
      ?L('سند متوقف: الصوت والرمز معطّلان. اختر «بلا وجه» أو «صوت فقط» أعلاه للتفعيل.','SANAD is off: voice and avatar are disabled. Choose Faceless or Voice-only above to enable.')
      :(sanadStatus||(!SR?L('الإدخال الصوتي غير متاح في هذا المتصفح. اكتب أمرك أو اختر اقتراحًا.','Voice input is unavailable in this browser. Type a command or pick a suggestion.'):''));
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">
      ${title(L('سند — مساعد التنقل','SANAD — Offline Helper'),L('يعمل على جهازك دون اتصال','Works on your device, even offline'))}
      <div class="card noshx" data-sanad-controls>
        <div class="eyebrow" style="margin-bottom:8px">${L('عرض سند والصوت','SANAD display & voice')}</div>
        <div class="chips" role="group" aria-label="${L('عرض سند والصوت','SANAD display & voice')}" style="flex-wrap:wrap;gap:6px">
          <button type="button" class="chip ${mode==='faceless'?'on':''}" data-sanad-mode="faceless" aria-pressed="${mode==='faceless'?'true':'false'}" style="min-height:44px">${L('بلا وجه','Faceless')}</button>
          <button type="button" class="chip ${mode==='voice-only'?'on':''}" data-sanad-mode="voice-only" aria-pressed="${mode==='voice-only'?'true':'false'}" style="min-height:44px">${L('صوت فقط','Voice-only')}</button>
          <button type="button" class="chip ${mode==='off'?'on':''}" data-sanad-mode="off" aria-pressed="${mode==='off'?'true':'false'}" style="min-height:44px">${L('إيقاف','Off')}</button>
        </div>
        <div class="chips" role="group" aria-label="${L('حجم سند','SANAD size')}" style="flex-wrap:wrap;gap:6px;margin-top:8px">
          <button type="button" class="chip ${sz==='small'?'on':''}" data-sanad-size="small" aria-pressed="${sz==='small'?'true':'false'}" style="min-height:44px">${L('صغير','Small')}</button>
          <button type="button" class="chip ${sz==='medium'?'on':''}" data-sanad-size="medium" aria-pressed="${sz==='medium'?'true':'false'}" style="min-height:44px">${L('متوسط','Medium')}</button>
        </div>
        <p class="note" data-sanad-mode-note style="margin:8px 0 0">${modeNote}</p>
      </div>
      <div class="card noshx" style="display:flex;gap:12px;align-items:center">
        ${showAvatar?`<div class="sanad-av" data-sanad-av-mode="faceless" data-sanad-av-size="${sz}" aria-hidden="true" style="width:${sz==='small'?44:56}px;height:${sz==='small'?44:56}px;border-radius:14px;background:var(--soft);display:flex;align-items:center;justify-content:center;flex:none;border:1px solid var(--line)">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" role="img" aria-label="SANAD geometric lantern">
            <rect x="12" y="11" width="12" height="16" rx="4" stroke="var(--accent)" stroke-width="2" fill="var(--accent)" fill-opacity="0.15"/>
            <path d="M15 11V8a3 3 0 0 1 6 0v3M14 27h8M18 16v6M15 19h6" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
            ${reduced?'':'<circle cx="18" cy="19" r="9" stroke="var(--accent)" stroke-opacity="0.3" stroke-width="1"/>'}
          </svg>
        </div>`:''}
        <div class="grow">
          <b>${L('سند (مسودة محلية)','SANAD (Local helper)')}</b>
          <p class="note" data-sanad-honest style="margin:4px 0 0">${L('مساعد تنقل دون اتصال — ليس عالمًا. لا فتوى، لا إجازة، لا تقييم أو حكم على التلاوة. استشر عالمًا مؤهلًا للأحكام الشرعية.','Offline navigation helper — not a scholar. No fatwa, no ijaza, no recitation scoring or judgement. Consult a qualified scholar for religious rulings.')}</p>
          ${langNote}
        </div>
      </div>
      ${isOff?`<div class="card noshx" data-sanad-off-banner role="status" style="border-color:var(--line);background:var(--soft)"><b>${L('سند متوقف الآن','SANAD is turned off')}</b><p class="note" style="margin:4px 0 0">${L('تم تعطيل الصوت والرمز والأوامر. يمكنك التفعيل في أي وقت من الخيارات أعلاه أو من الإعدادات.','Voice, avatar, and commands are disabled. Re-enable any time from the controls above or Settings.')}</p></div>`:''}
      <div class="card noshx" data-sanad-tmr style="display:none;text-align:center;font-weight:700;font-size:20px" aria-live="polite"></div>
      <div class="card noshx" data-sanad-log aria-live="polite" style="display:flex;flex-direction:column;gap:8px;max-height:320px;overflow:auto">
        ${log.slice(-12).map(m=>`<div style="align-self:${m.role==='user'?'flex-end':'flex-start'};max-width:90%;padding:8px 12px;border-radius:12px;background:${m.role==='user'?'var(--accent)':'var(--soft)'};color:${m.role==='user'?'#fff':'inherit'};border:1px solid var(--line)">
          <div>${esc(m.msg)}</div>
          ${actBtn(m)}
        </div>`).join('')}
      </div>
      <div class="chips" style="flex-wrap:wrap;margin:8px 0">${sugs.map((s,i)=>`<button type="button" class="chip" data-sanad-sug="${esc(s)}" data-sanad-si="${i}" ${isOff?'disabled aria-disabled="true"':''} style="min-height:40px${isOff?';opacity:.5':''}">${esc(s)}</button>`).join('')}</div>
      <form class="row" data-sanad-form style="gap:8px;margin-top:6px">
        <input class="field grow" data-sanad-in type="text" ${isOff?'disabled aria-disabled="true"':''} placeholder="${L('اكتب أمرًا مثل: افتح 18:10…','Type a command like: open 18:10…')}" aria-label="${L('أمر سند','SANAD command')}" style="min-height:44px">
        ${isOff||!SR?`<button type="button" class="btn s2" data-sanad-mic disabled aria-disabled="true" aria-label="${isOff?L('الصوت معطّل لأن سند متوقف','Voice disabled while SANAD is off'):L('الإدخال الصوتي غير متاح في هذا المتصفح','Voice input unavailable in this browser')}" style="min-height:44px;min-width:44px;display:inline-flex;align-items:center;gap:6px;padding:0 12px;opacity:.55">${ic('mic',16)} <span>${L('صوت','Voice')}</span></button>`:`<button type="button" class="btn s2 ${micListening?'on':''}" data-sanad-mic aria-pressed="${micListening?'true':'false'}" aria-label="${micListening?L('إيقاف الاستماع الصوتي','Stop voice listening'):L('إدخال صوتي (عند الضغط فقط)','Voice input (tap only)')}" style="min-height:44px;min-width:44px;display:inline-flex;align-items:center;gap:6px;padding:0 12px">${ic(micListening?'pause':'mic',16)} <span>${micListening?L('إيقاف','Stop'):L('صوت','Voice')}</span></button>`}
        <button type="submit" class="btn" data-sanad-go ${isOff?'disabled aria-disabled="true"':''} style="min-height:44px${isOff?';opacity:.55':''}">${L('إرسال','Send')}</button>
      </form>
      <p class="note" data-sanad-status role="status" aria-live="polite" style="margin:6px 2px 0;min-height:1.3em">${esc(statusTxt)}</p>
      <div class="card noshx" data-sanad-dialects style="margin-top:10px">
        <div class="eyebrow" style="margin-bottom:6px">${L('أمثلة اللهجات (توجيه حتمي فقط)','Dialect examples (deterministic routing only)')}</div>
        <div class="chips" style="flex-wrap:wrap;gap:6px">
          ${['عايز أقرأ يس','افتحلي الكهف','شغل آية الكرسي'].map(dx=>`<button type="button" class="chip" data-sanad-sug="${esc(dx)}" ${isOff?'disabled aria-disabled="true"':''} style="min-height:38px${isOff?';opacity:.5':''}">${esc(dx)}</button>`).join('')}
        </div>
        <p class="note" data-sanad-n9-gate style="margin:6px 0 0;font-size:12px">${L('الذكاء الاصطناعي والصور ثلاثية الأبعاد والفتوى وتقييم التلاوة مقفلة (مراجعة شرعية والخصوصية).','AI, 3D avatar, fatwa & recitation scoring remain gated (scholar review & privacy).')}</p>
      </div>
      <div class="card noshx" data-sanad-selfrep style="margin-top:8px">
        <div class="eyebrow" style="margin-bottom:6px">${L('إبلاغ ذاتي عن مشكلة بالتطبيق (محلي فقط)','Report an app problem (local only)')}</div>
        <textarea class="field" data-sr-txt rows="2" placeholder="${L('اكتب وصف المشكلة — لا يُرسل لأي خادم…','Describe the issue — never sent to any server…')}"></textarea>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
          <button type="button" class="btn sm" data-sr-save style="min-height:42px">${L('حفظ محليًا','Save locally')}</button>
          <button type="button" class="btn s2 sm" data-sr-copy style="min-height:42px">${L('نسخ التقرير','Copy report')}</button>
        </div>
        <p class="note" data-sr-stat style="margin:6px 0 0;font-size:12px">${L('محفوظ على هذا الجهاز فقط بلا إرسال أو تتبّع.','Saved on this device only — zero sending or tracking.')}</p>
      </div>
    </div>`;
    paintTimer();
    { const lg=$('[data-sanad-log]',el); if(lg) lg.scrollTop=lg.scrollHeight; } /* 3.38.3: newest reply in view */
    el.querySelectorAll('[data-sanad-size]').forEach(b=>b.onclick=()=>{
      const next=b.dataset.sanadSize==='small'?'small':'medium';
      if(getSize()===next) return;
      S.sanadSize=next; save();
      draw('[data-sanad-size="'+next+'"]');
    });
    el.querySelectorAll('[data-sanad-mode]').forEach(b=>b.onclick=()=>{
      const next=b.dataset.sanadMode;
      if(!['faceless','voice-only','off'].includes(next)||getMode()===next) return;
      S.sanadMode=next; save();
      if(next==='off') stopMic('');
      else setStatus('');
      const lbl=next==='off'
        ?L('تم إيقاف سند (تعطيل الصوت والرمز).','SANAD turned off (voice and avatar disabled).')
        :next==='voice-only'
          ?L('تم تفعيل وضع الصوت فقط (إخفاء الرمز).','SANAD voice-only enabled (avatar hidden).')
          :L('تم تفعيل وضع بلا وجه.','SANAD faceless mode enabled.');
      atharAnnounce(lbl,'polite');
      draw('[data-sanad-mode="'+next+'"]');
    });
    const form=$('[data-sanad-form]',el), inp=$('[data-sanad-in]',el);
    form.onsubmit=e=>{ e.preventDefault(); if(getMode()==='off') return; const v=inp.value.trim(); if(!v){ const msg=L('اكتب أمرًا أولًا، أو اختر أحد الاقتراحات أعلاه.','Type a command first, or choose a suggestion above.'); setStatus(msg); atharAnnounce(msg,'polite'); inp.focus(); return; } setStatus(''); inp.value=''; run(v,'[data-sanad-in]'); };
    el.querySelectorAll('[data-sanad-sug]').forEach(b=>b.onclick=()=>{ if(getMode()==='off') return; setStatus(''); run(b.dataset.sanadSug,'[data-sanad-si="'+b.dataset.sanadSi+'"]'); });
    el.querySelectorAll('[data-sanad-open]').forEach(b=>b.onclick=()=>{ try{ const x=JSON.parse(b.dataset.sanadOpen); go(x.r,x.p||{}); }catch(_){} });
    const srSave=$('[data-sr-save]',el), srCopy=$('[data-sr-copy]',el), srTxt=$('[data-sr-txt]',el), srStat=$('[data-sr-stat]',el);
    if(srSave&&srTxt) srSave.onclick=()=>{ const v=srTxt.value.trim(); if(!v) return; S.sanadReports=S.sanadReports||[]; S.sanadReports.unshift({at:new Date().toISOString(),ver:APP_VER,build:APP_BUILD,text:v.slice(0,500)}); if(S.sanadReports.length>20) S.sanadReports.length=20; save(); srTxt.value=''; if(srStat) srStat.textContent=L('حُفظ البلاغ محليًا على هذا الجهاز (عدد المحفوظات: ','Saved locally on this device (count: ')+num(S.sanadReports.length)+')'; toast(L('حُفظ محليًا','Saved locally')); };
    if(srCopy&&srTxt) srCopy.onclick=()=>{ const v=(srTxt.value.trim()||((S.sanadReports&&S.sanadReports[0])?S.sanadReports[0].text:'')); const out=`ATHAR ${APP_VER} (${APP_BUILD}) local report: ${v||'(empty)'}`; try{ navigator.clipboard?.writeText(out); }catch(_){} toast(L('تم نسخ التقرير','Report copied')); };
    const mic=$('[data-sanad-mic]',el);
    if(mic&&SR&&!isOff) mic.onclick=()=>{
      if(getMode()==='off') return;
      if(micListening){ stopMic(L('توقف الاستماع.','Stopped listening.')); return; }
      try{
        const rec=new SR(); rec.continuous=false; rec.interimResults=false;
        rec.lang=S.lang==='ar'?'ar-SA':S.lang==='ur'?'ur-PK':S.lang==='id'?'id-ID':'en-US';
        activeRec=rec; micListening=true;
        setStatus(L('أستمع الآن (عند الضغط فقط — اضغط مجددًا للإيقاف)…','Listening (tap only — tap again to stop)…'));
        paintMic();
        clearTimeout(micTimer);
        micTimer=setTimeout(()=>{ if(activeRec===rec&&micListening){ const msg=L('انتهت مهلة الاستماع دون صوت. حاول مرة أخرى أو اكتب أمرك.','Listening timed out with no speech detected. Try again or type your command.'); stopMic(msg); atharAnnounce(msg,'polite'); toast(msg); } },10000);
        rec.onresult=ev=>{ if(activeRec!==rec) return; clearTimeout(micTimer); micTimer=0; activeRec=null; micListening=false; const txt=ev.results&&ev.results[0]&&ev.results[0][0]?ev.results[0][0].transcript:''; setStatus(''); paintMic(); if(txt) run(txt,'[data-sanad-in]'); };
        rec.onerror=ev=>{ if(activeRec!==rec) return; clearTimeout(micTimer); micTimer=0; activeRec=null; micListening=false; const code=ev&&ev.error||''; const msg=/not-allowed|service-not-allowed/i.test(code)?L('لم يُسمح باستخدام الميكروفون. اسمح بالوصول أو اكتب أمرك.','Microphone permission was denied. Allow access or type your command.'):code==='no-speech'?L('لم يُلتقط صوت. اضغط زر الصوت للمحاولة مجددًا أو اكتب أمرك.','No speech detected. Tap Voice to try again, or type your command.'):L('الميكروفون غير متاح. اكتب أمرك أو اختر اقتراحًا.','Microphone unavailable. Type your command or pick a suggestion.'); setStatus(msg); paintMic(); atharAnnounce(msg,'polite'); toast(msg); };
        rec.onend=()=>{ if(activeRec!==rec) return; clearTimeout(micTimer); micTimer=0; activeRec=null; micListening=false; paintMic(); };
        rec.start();
      }catch(_){ const msg=L('الميكروفون غير متاح. اكتب أمرك أو اختر اقتراحًا.','Microphone unavailable. Type your command or pick a suggestion.'); stopMic(msg); atharAnnounce(msg,'polite'); toast(msg); }
    };
    if(focusSel){ const fe=$(focusSel,el); fe&&fe.focus({preventScroll:true}); }
    /* 3.39.45: after a reply the command box must stay above the bottom bar (report M6) */
    { const fm=$('[data-sanad-go]',el); const box=fm&&fm.closest('form'); if(box&&$('[data-sanad-log] > *',el)){ requestAnimationFrame(()=>{ const nav=document.querySelector('#nav>*'), nb=nav?nav.getBoundingClientRect().top:innerHeight, r=box.getBoundingClientRect(), app=$('#app'); if(app&&r.bottom>nb-8) app.scrollTop+=r.bottom-(nb-16); }); } }
  };
  draw();
};
SCREENS.feedback=el=>{ el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('أبلغ عن مشكلة أو اقترح ميزة','Report a problem or suggest a feature'),L('يُرسل فقط ما تختاره أنت','Only what you choose is sent'))}
   <div class="card"><div class="chips" style="margin-bottom:10px">${[['bug',L('مشكلة','Problem')],['idea',L('اقتراح','Idea')],['content',L('خطأ في نص','Text error')]].map(([k,t],i)=>`<button class="chip ${i?'':'on'}" data-fk="${k}">${t}</button>`).join('')}</div>
   <textarea class="field" data-ft rows="6" placeholder="${L('ماذا حدث؟ وفي أي شاشة؟','What happened, and on which screen?')}" style="width:100%"></textarea>
   <label class="between" style="min-height:44px"><span>${L('أرفق معلومات الجهاز والإصدار','Attach device and version details')}</span><input type="checkbox" data-fd checked style="width:22px;height:22px;accent-color:var(--accent)"></label>
   <p class="note" data-fprev style="white-space:pre-wrap;font-size:12px"></p>
   <div class="grid2" style="margin-top:8px"><button class="btn s2" data-fcp>${L('نسخ','Copy')}</button><button class="btn" data-fsend>${ic('share',18)} ${L('إرسال','Send')}</button></div>
   <button class="btn s2" data-fgh style="width:100%;margin-top:8px">GitHub</button></div></div>`;
  let kind='bug'; const info=()=>`ATHAR ${window.ATHAR_VER||'3.39.5'} · ${PLAT()} · ${S.lang} · ${navigator.userAgent.replace(/\s+/g,' ').slice(0,120)} · ${innerWidth}×${innerHeight}`;
  const body=()=>`[${kind}] ${$('[data-ft]',el).value.trim()}${$('[data-fd]',el).checked?'\n\n— '+info():''}`;
  const pv=()=>{ $('[data-fprev]',el).textContent=$('[data-fd]',el).checked?info():''; }; pv(); $('[data-fd]',el).onchange=pv;
  el.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{ kind=b.dataset.fk; el.querySelectorAll('[data-fk]').forEach(x=>x.classList.toggle('on',x===b)); });
  $('[data-fcp]',el).onclick=()=>shareText('cp',body()); $('[data-fsend]',el).onclick=()=>shareText('sys',body());
  $('[data-fgh]',el).onclick=()=>!$('[data-ft]',el).value.trim()?toast(L('اكتب شيئًا أولًا','Write something first')):window.open('https://github.com/mamerm77/Athar-v2/issues/new?title='+encodeURIComponent('['+kind+'] '+$('[data-ft]',el).value.trim().slice(0,60))+'&body='+encodeURIComponent(body()),'_blank','noopener'); };
SCREENS.stream=(el)=>{ const R=(typeof RECITERS!=='undefined'?RECITERS:[]);
  let s=Math.max(1,Math.min(114,+(S.streamS||1))), v=1, rec=S.reciter||(R[0]&&R[0][0])||'', loop=!!S.streamLoop, sleepMin=0, sleepT=0;
  let playing=false, errMsg='', au=window.__streamAu||(window.__streamAu=new Audio());
  const aCount=sn=>((D&&D[sn-1]&&D[sn-1][4])?D[sn-1][4].length:7);
  const draw=()=>{ const su=(D&&D[s-1])||['Surah '+s,'Surah '+s], tot=aCount(s);
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('بث التلاوة','Recitation Stream'),L('قائمة آيات وسور متواصلة من نفس القرّاء والمصادر','Continuous ayah-by-ayah queue using existing reciters'))}
      <div class="card">
        <label class="eyebrow" for="st_rec">${L('القارئ','Reciter')}</label>
        <select id="st_rec" class="field" data-st-rec style="margin-top:6px;min-height:44px">${R.map(r=>`<option value="${esc(r[0])}" ${r[0]===rec?'selected':''}>${esc(rtl()?(r[2]||r[1]):r[1])}</option>`).join('')}</select>
        <div style="text-align:center;margin:18px 0">
          <div class="tag">${L('سورة','Surah')} ${num(s)} · ${L('آية','Ayah')} ${num(v)}/${num(tot)}</div>
          <div class="ar" style="font-size:28px;font-weight:700;margin-top:6px">${esc(rtl()?su[0]:su[1])}</div>
          <div class="note" data-st-stat style="margin-top:4px">${errMsg|| (playing?L('جارٍ التشغيل','Playing'):L('متوقف','Paused'))}</div>
          ${errMsg?`<button type="button" class="btn s2 sm" data-st-retry style="min-height:44px;margin-top:8px">${L('إعادة المحاولة','Retry')}</button>`:''}
        </div>
        <div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn s2" data-st-prev style="min-height:44px" aria-label="${L('السورة السابقة','Previous surah')}">‹ ${L('السابقة','Prev')}</button>
          <button type="button" class="btn" data-st-play style="min-height:44px;min-width:110px">${playing?L('إيقاف مؤقت','Pause'):L('تشغيل','Play')}</button>
          <button type="button" class="btn s2" data-st-next style="min-height:44px" aria-label="${L('السورة التالية','Next surah')}">${L('التالية','Next')} ›</button>
        </div>
        <label class="between" style="min-height:44px;margin-top:12px"><span>${L('تكرار القائمة (1–114)','Loop queue (1–114)')}</span><input type="checkbox" data-st-loop ${loop?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label>
        <div class="chips" style="margin-top:8px;flex-wrap:wrap">${[0,15,30,60].map(m=>`<button type="button" class="chip ${sleepMin===m?'on':''}" data-st-slp="${m}" style="min-height:44px">${m?num(m)+' '+L('د','min'):L('مؤقت النوم: إيقاف','Sleep: Off')}</button>`).join('')}</div>
        <p class="note" style="margin-top:8px">${L('لا توجد مصادر موسيقى أو خوادم جديدة. يتوقف البث بصدق عند نهاية القائمة ما لم تُفعّل التكرار.','No music or new hosts. Queue stops honestly at surah 114 unless loop is enabled.')}</p>
      </div></div>`;
    const stat=$('[data-st-stat]',el);
    const setPos=()=>{ try{ if('mediaSession' in navigator&&navigator.mediaSession.setPositionState&&isFinite(au.duration)&&au.duration>0){ navigator.mediaSession.setPositionState({duration:au.duration,playbackRate:au.playbackRate||1,position:Math.max(0,Math.min(au.duration,au.currentTime||0))}); } }catch(_){} };
    const seekTo=t=>{ if(!isFinite(au.duration)||au.duration<=0) return; au.currentTime=Math.max(0,Math.min(au.duration-0.05,t)); setPos(); };
    const setMS=()=>{ try{ if('mediaSession' in navigator){ const m=navigator.mediaSession, rObj=R.find(x=>x[0]===rec)||R[0]; m.metadata=new MediaMetadata({title:`${rtl()?su[0]:su[1]} · ${s}:${v}`,artist:rObj?(rtl()?(rObj[2]||rObj[1]):rObj[1]):'ATHAR',album:'ATHAR · أثر',artwork:[192,512].map(z=>({src:new URL(`icons/icon-${z}.png`,document.baseURI).href,sizes:`${z}x${z}`,type:'image/png'}))}); m.playbackState=playing?'playing':'paused'; const H={play:()=>{ if(!playing){ playNow(); draw(); } },pause:()=>{ au.pause(); playing=false; try{ m.playbackState='paused'; }catch(_){} atharAnnounce(L('توقفت التلاوة مؤقتًا','Stream paused'),'polite'); draw(); },stop:()=>{ au.pause(); au.currentTime=0; playing=false; try{ m.playbackState='none'; }catch(_){} atharAnnounce(L('توقفت التلاوة','Stream stopped'),'polite'); draw(); },nexttrack:()=>{ if(s<114){ s++; v=1; } else if(loop){ s=1; v=1; } S.streamS=s; save(); draw(); if(playing) playNow(); },previoustrack:()=>{ s=s>1?s-1:(loop?114:1); v=1; S.streamS=s; save(); draw(); if(playing) playNow(); },seekbackward:d=>seekTo((au.currentTime||0)-(d&&d.seekOffset||10)),seekforward:d=>seekTo((au.currentTime||0)+(d&&d.seekOffset||10)),seekto:d=>{ if(d&&isFinite(d.seekTime)) seekTo(d.seekTime); }}; Object.keys(H).forEach(k=>{ try{ m.setActionHandler(k,H[k]); }catch(_){} }); setPos(); } }catch(_){} };
    au.ontimeupdate=setPos; au.onloadedmetadata=setPos;
    const playNow=()=>{ errMsg=''; try{ const u=typeof ayahURL==='function'?ayahURL(s,v,rec):''; if(!u){ playing=false; errMsg=L('تعذّر تحديد رابط التلاوة','Recitation URL unavailable'); atharAnnounce(errMsg,'assertive'); draw(); return; } au.src=u; if(stat) stat.textContent=L('جارٍ التحميل…','Buffering…'); playing=true; setMS(); au.play().then(()=>{ errMsg=''; if(stat) stat.textContent=L('جارٍ التشغيل','Playing'); try{ if('mediaSession' in navigator) navigator.mediaSession.playbackState='playing'; }catch(_){} atharAnnounce(`${L('تشغيل','Playing')} ${rtl()?su[0]:su[1]} ${s}:${v}`,'polite'); }).catch(()=>{ playing=false; errMsg=L('تعذّر التشغيل — تحقّق من الاتصال وأعد المحاولة','Playback unavailable — check connection and retry'); try{ if('mediaSession' in navigator) navigator.mediaSession.playbackState='paused'; }catch(_){} atharAnnounce(errMsg,'assertive'); draw(); }); }catch(_){ playing=false; errMsg=L('خطأ في التشغيل','Playback error'); atharAnnounce(errMsg,'assertive'); draw(); } };
    au.onended=()=>{ const totNow=aCount(s); if(v<totNow){ v++; draw(); playNow(); } else if(s<114){ s++; v=1; S.streamS=s; save(); draw(); playNow(); } else if(loop){ s=1; v=1; S.streamS=s; save(); draw(); playNow(); } else { playing=false; draw(); } };
    $('[data-st-rec]',el).onchange=e=>{ rec=e.target.value; S.reciter=rec; save(); if(playing) playNow(); };
    $('[data-st-loop]',el).onchange=e=>{ loop=e.target.checked; S.streamLoop=loop; save(); };
    $('[data-st-prev]',el).onclick=()=>{ s=s>1?s-1:(loop?114:1); v=1; S.streamS=s; save(); draw(); if(playing) playNow(); };
    $('[data-st-next]',el).onclick=()=>{ if(s<114){ s++; v=1; } else if(loop){ s=1; v=1; } S.streamS=s; save(); draw(); if(playing) playNow(); };
    $('[data-st-play]',el).onclick=()=>{ if(playing){ au.pause(); playing=false; try{ if('mediaSession' in navigator) navigator.mediaSession.playbackState='paused'; }catch(_){} atharAnnounce(L('توقفت التلاوة مؤقتًا','Stream paused'),'polite'); draw(); } else { playNow(); draw(); } };
    const rb=$('[data-st-retry]',el); if(rb) rb.onclick=()=>{ playNow(); draw(); };
    el.querySelectorAll('[data-st-slp]').forEach(b=>b.onclick=()=>{ sleepMin=+b.dataset.stSlp; clearTimeout(sleepT); if(sleepMin>0) sleepT=setTimeout(()=>{ au.pause(); playing=false; sleepMin=0; if(cur.r==='stream') draw(); },sleepMin*60000); draw(); });
  }; draw(); };
SCREENS.boards=(el)=>{ const B=S.boards=S.boards||{optIn:false,name:''};
  const draw=()=>{
    if(!B.optIn){ el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('لوحة التقدم الخاصة','Private Boards'),L('اختيارية ومحلية على جهازك فقط','Opt-in and local to your device only'))}
      <div class="card">
        <b>${L('متوقفة افتراضياً','Off by default')}</b>
        <p class="note" style="margin:6px 0 12px">${L('لا يوجد متسابقون وهميون أو ترتيب عام. تُقارن إنجازاتك الخاصة هذا الأسبوع بالأسبوع الماضي على هذا الجهاز فقط، مع احترام أيام الاستراحة والأعذار.','No fake people or public ranking. Compare your own tracked progress this week vs last week on this device only, respecting mercy pause and excused days.')}</p>
        <button type="button" class="btn w" data-bd-on style="min-height:44px">${L('تفعيل لوحتي الخاصة (محلياً)','Enable my private board (local)')}</button>
        <p class="note" style="margin-top:8px">${L('اللوحة المجتمعية العامة مقفلة حتى تتوفر الحسابات والإشراف.','Community leaderboards remain gated until accounts + moderation are live.')}</p>
      </div></div>`;
      $('[data-bd-on]',el).onclick=()=>{ B.optIn=true; save(); draw(); }; return; }
    const sumDays=(offStart,count)=>{ let pr=0, pg=0, ts=0; const exc=S.exc||{}; for(let i=offStart;i<offStart+count;i++){ const d=new Date(); d.setDate(d.getDate()-i); const k=dayKey(d); if(exc[k]) continue; const t=(S.trk||{})[k]||{}; pr+=['fajr','dhuhr','asr','maghrib','isha'].filter(x=>t[x]).length; pg+=((S.pread||{})[k]||[]).length; ts+=(S.tasDay||{})[k]||0; } return {pr,pg,ts}; };
    const wk=sumDays(0,7), prev=sumDays(7,7);
    const allKeys=new Set([...Object.keys(S.trk||{}),...Object.keys(S.pread||{}),...Object.keys(S.tasDay||{})]);
    let bPr=0, bPg=0, bTs=0; const exc=S.exc||{};
    allKeys.forEach(k=>{ if(exc[k]) return; const pr=['fajr','dhuhr','asr','maghrib','isha'].filter(x=>((S.trk||{})[k]||{})[x]).length; const pg=((S.pread||{})[k]||[]).length; const ts=(S.tasDay||{})[k]||0; if(pr>bPr) bPr=pr; if(pg>bPg) bPg=pg; if(ts>bTs) bTs=ts; });
    const khPct=(S.kh&&Array.isArray(S.kh.pages))?Math.round(Math.min(100,S.kh.pages.length*100/604)):null;
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('لوحة التقدم الخاصة','Private Boards'),L('أنت مقابل نفسك · لا يغادر شيء جهازك','You vs yourself · nothing leaves your device'))}
      <div class="card">
        <label class="eyebrow" for="bd_name">${L('اسمك المحلي المستعار','Local pseudonym')}</label>
        <input id="bd_name" class="field" data-bd-name value="${esc(B.name||'')}" placeholder="${L('أنت','You')}" style="margin-top:6px;min-height:44px">
      </div>
      <div class="card">
        <div class="between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${L('الصلوات المسجّلة','Logged prayers')}</span><b>${num(wk.pr)} <span class="note">(${L('الأسبوع الماضي','last wk')}: ${num(prev.pr)})</span></b></div>
        <div class="between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${L('الصفحات المقروءة','Pages read')}</span><b>${num(wk.pg)} <span class="note">(${L('الأسبوع الماضي','last wk')}: ${num(prev.pg)})</span></b></div>
        <div class="between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${L('التسبيح','Tasbih')}</span><b>${num(wk.ts)} <span class="note">(${L('الأسبوع الماضي','last wk')}: ${num(prev.ts)})</span></b></div>
        <div class="between" style="padding:6px 0"><span>${L('أفضل يوم شخصي','Personal best (single day)')}</span><b>${num(bPr)}/5 · ${num(bPg)} ${L('ص','p')} · ${num(bTs)}</b></div>
        ${khPct!==null?`<div class="between" style="padding:6px 0;border-top:1px solid var(--line)"><span>${L('تقدّم الختمة','Khatmah progress')}</span><b>${num(khPct)}%</b></div>`:''}
        <p class="note" style="margin-top:8px">${L('تُستثنى أيام الأعذار والاستراحة ولا يُخصم منها.','Mercy pause and excused days are excluded and never penalised.')}</p>
      </div>
      <div class="grid2" style="gap:8px">
        <button type="button" class="btn s2" data-bd-hide style="min-height:44px">${L('إخفاء اللوحة','Hide board')}</button>
        <button type="button" class="btn s2" data-bd-del style="min-height:44px">${L('حذف بيانات اللوحة','Delete board data')}</button>
      </div></div>`;
    $('[data-bd-name]',el).oninput=e=>{ B.name=e.target.value; save(); };
    $('[data-bd-hide]',el).onclick=()=>{ B.optIn=false; save(); draw(); };
    $('[data-bd-del]',el).onclick=()=>{ delete S.boards; save(); SCREENS.boards(el); };
  }; draw(); };
SCREENS.profile=(el)=>{
  const KEY='athar.profile.v1';
  const AV_SHAPES=['circle','octagram','arch','diamond'];
  const AV_COLS=['#124c48','#2a6f68','#8b6914','#3d4f7c','#6c3a4a','#2f4858'];
  const COVERS=[
    {id:'teal-dawn',ar:'فجر فيروزي',en:'Teal Dawn',bg:'linear-gradient(135deg,#0f3d3e 0%,#1f6e6a 55%,#d4b475 100%)'},
    {id:'sand-arch',ar:'قوس الرمل',en:'Sand Arch',bg:'linear-gradient(135deg,#3e3528 0%,#7b6342 60%,#e6d5b8 100%)'},
    {id:'night-stars',ar:'ليل ساكن',en:'Quiet Night',bg:'linear-gradient(135deg,#0f1c2e 0%,#1e3a5f 60%,#486581 100%)'},
    {id:'sage-grid',ar:'زيتوني هادئ',en:'Calm Sage',bg:'linear-gradient(135deg,#25392f 0%,#3e6150 60%,#a8c3b0 100%)'}
  ];
  const TAG_POOL=[
    ['quran','القرآن','Quran'],['hadith','الحديث','Hadith'],['dhikr','الأذكار','Dhikr'],
    ['fiqh','الفقه','Fiqh'],['history','السيرة والتاريخ','Seerah & History'],['arabic','العربية','Arabic'],
    ['family','الأسرة','Family'],['reflection','خواطر','Reflections']
  ];
  const DEF={
    pseudonym:'',
    avInitial:'',
    avShape:'octagram',
    avColor:'#124c48',
    cover:'teal-dawn',
    bio:'',
    interests:['quran','dhikr'],
    lang:S.lang||'ar',
    hideCounts:true,
    privacy:{
      defaultAud:'private',
      hideProfile:false,
      womenLockdown:false,
      noStrangerContact:true,
      pseudonymOnly:true,
      circleOnly:false,
      childSafe:true,
      dmEnabled:false,
      sections:{bio:'private',interests:'private',content:'private',circles:'private'}
    },
    previewAud:'private',
    circles:[],
    follows:{scholars:[],creators:[],orgs:[]},
    joins:[],
    safety:{blocked:[],muted:[],reports:[]}
  };
  const load=()=>{
    try{
      const r=JSON.parse(localStorage.getItem(KEY)||'null');
      if(!r||typeof r!=='object') return JSON.parse(JSON.stringify(DEF));
      const p=Object.assign({},DEF.privacy,r.privacy||{});
      p.sections=Object.assign({},DEF.privacy.sections,(r.privacy&&r.privacy.sections)||{});
      return Object.assign({},DEF,r,{
        privacy:p,
        interests:Array.isArray(r.interests)?r.interests.slice(0,12):DEF.interests.slice(),
        circles:Array.isArray(r.circles)?r.circles:[],
        follows:Object.assign({scholars:[],creators:[],orgs:[]},r.follows||{}),
        joins:Array.isArray(r.joins)?r.joins:[],
        safety:Object.assign({blocked:[],muted:[],reports:[]},r.safety||{})
      });
    }catch(_){ return JSON.parse(JSON.stringify(DEF)); }
  };
  const persist=c=>{ try{ localStorage.setItem(KEY,JSON.stringify(c)); }catch(_){} };
  const audLabel=a=>({
    private:L('خاص (أنت فقط)','Private (only you)'),
    circle:L('الدائرة','Circle'),
    followers:L('المتابعون','Followers'),
    public:L('عام (مغلق)','Public (gated)')
  })[a]||a;
  const avRadius=sh=>sh==='circle'?'50%':sh==='diamond'?'12px':sh==='arch'?'50% 50% 10px 10px':'16px';
  const avTransform=sh=>sh==='diamond'?'rotate(45deg)':'none';
  const avInnerTransform=sh=>sh==='diamond'?'rotate(-45deg)':'none';
  const cfg=load();
  let tab='profile';

  const cardText=()=>{
    const name=cfg.pseudonym.trim()||L('مستخدم أثر (محلي)','ATHAR User (Local)');
    const tags=cfg.interests.map(k=>{ const f=TAG_POOL.find(x=>x[0]===k); return f?L(f[1],f[2]):k; }).join(', ');
    return [
      `ATHAR · ${L('بطاقة ملف محلي (غير منشورة)','Local Profile Card (Unpublished)')}`,
      `${L('الاسم المستعار','Pseudonym')}: ${name}`,
      `${L('الخصوصية','Privacy')}: ${cfg.privacy.hideProfile?L('مخفي','Hidden'):audLabel(cfg.privacy.defaultAud)}`,
      cfg.bio.trim()?`${L('نبذة','Bio')}: ${cfg.bio.trim()}`:'',
      tags?`${L('الاهتمامات','Interests')}: ${tags}`:'',
      `${L('ملاحظة: لا يوجد رابط عام أو ملف سحابي بعد — تصدير نصي محلي فقط.','Note: No public link or cloud profile yet — local text export only.')}`
    ].filter(Boolean).join('\n');
  };

  const renderPreview=()=>{
    const pa=cfg.previewAud||'private';
    const showBio=pa==='private'||(!cfg.privacy.hideProfile&&cfg.privacy.sections.bio===pa)||(pa==='circle'&&cfg.privacy.sections.bio==='circle');
    const showInt=pa==='private'||(!cfg.privacy.hideProfile&&cfg.privacy.sections.interests===pa)||(pa==='circle'&&cfg.privacy.sections.interests==='circle');
    const showCirc=pa==='private'||(pa==='circle'&&cfg.privacy.sections.circles==='circle');
    const cov=COVERS.find(c=>c.id===cfg.cover)||COVERS[0];
    const ini=(cfg.avInitial||cfg.pseudonym.trim().charAt(0)||'أ').slice(0,2);
    const hiddenToOthers=pa!=='private'&&cfg.privacy.hideProfile;
    return `<div class="card" style="padding:0;overflow:hidden;border:1px solid var(--line,rgba(128,128,128,.25))">
      <div style="height:68px;background:${cov.bg};position:relative" aria-hidden="true"></div>
      <div style="padding:12px 14px">
        <div class="row" style="gap:10px;align-items:center;margin-top:-32px;margin-bottom:8px">
          <div style="width:52px;height:52px;background:${esc(cfg.avColor)};border:3px solid var(--bg,#fff);border-radius:${avRadius(cfg.avShape)};transform:${avTransform(cfg.avShape)};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:20px" aria-hidden="true"><span style="transform:${avInnerTransform(cfg.avShape)}">${esc(ini)}</span></div>
          <div class="grow" style="padding-top:18px">
            <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
              <b>${hiddenToOthers?L('ملف مخفي','Hidden profile'):esc(cfg.pseudonym.trim()||L('بدون اسم مستعار','No pseudonym yet'))}</b>
              <span class="chip" style="font-size:12px;min-height:24px;padding:2px 8px;opacity:.75" title="${L('مغلق حتى التحقق','Gated until verified')}">${L('شارة موثّق: مغلقة','Verified badge: gated')}</span>
            </div>
            <div class="note" style="font-size:12px">${L('معاينة كـ','Preview as')}: <b>${audLabel(pa)}</b> · ${L('معاينة محلية فقط — لا يُنشر شيء','Local preview only — nothing published')}</div>
          </div>
        </div>
        ${hiddenToOthers?`<p class="note">${L('هذا الملف مخفي عن هذا الجمهور.','This profile is hidden from this audience.')}</p>`:`
          ${showBio?`<p style="margin:6px 0;font-size:14px">${esc(cfg.bio.trim()||L('لا توجد نبذة بعد.','No bio yet.'))}</p>`:`<p class="note">${L('النبذة مخفية عن هذا الجمهور.','Bio hidden from this audience.')}</p>`}
          ${showInt&&cfg.interests.length?`<div class="chips" style="gap:6px;margin-top:6px">${cfg.interests.map(k=>{const f=TAG_POOL.find(x=>x[0]===k);return `<span class="chip" style="min-height:28px;font-size:12px">${esc(f?L(f[1],f[2]):k)}</span>`;}).join('')}</div>`:''}
          ${cfg.hideCounts?`<p class="note" style="margin-top:8px;font-size:12px">${L('الأعداد مخفية (إعداد الخصوصية)','Counts hidden (privacy setting)')}</p>`:`<div class="row note" style="gap:12px;margin-top:8px;font-size:12px"><span>${L('الدوائر','Circles')}: <b>${cfg.circles.length}</b></span><span>${L('المتابَعة','Following')}: <b>0</b></span><span>${L('المجتمعات','Communities')}: <b>0</b></span></div>`}
          ${showCirc?`<p class="note" style="margin-top:4px;font-size:12px">${L('الدوائر المحلية','Local circles')}: ${cfg.circles.length}</p>`:''}
        `}
      </div>
    </div>`;
  };

  const draw=()=>{
    el.innerHTML=`<div class="scr" style="padding-bottom:120px">
      ${title(L('الملف الشخصي والدوائر','Profile & Circles'),L('أساس محلي وخاص — بدون حسابات أو نشر عام بعد','Private local foundation — no accounts or public posting yet'))}
      <div class="card note" style="padding:10px 14px;margin:0 0 10px">${L('هذا الملف محفوظ محلياً على جهازك فقط (افتراضي: خاص). لا يوجد أشخاص وهميون ولا أعداد وهمية ولا تواصل مع غرباء.','Stored locally on this device only (default: PRIVATE). No fake people, no fake counts, no stranger contact.')}</div>
      <div class="seg" role="tablist" aria-label="${L('أقسام الملف','Profile sections')}" style="margin-bottom:10px">
        ${[['profile',L('الملف','Profile')],['relations',L('الدوائر والمتابعة','Circles & Follow')],['privacy',L('الخصوصية والأمان','Privacy & Safety')],['share',L('المحتوى والتصدير','Content & Export')]].map(([k,l])=>`<button type="button" role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-pf-tab="${k}" style="min-height:44px">${l}</button>`).join('')}
      </div>

      ${tab==='profile'?`
        <div class="card">
          <div class="eyebrow">${L('الهوية المحلية (اسم مستعار)','Local Identity (Pseudonym)')}</div>
          <label class="note" style="display:block;margin-top:8px">${L('الاسم المستعار / اسم العرض (لا يُطلب الاسم الحقيقي)','Pseudonym / display name (no real name required)')}</label>
          <input class="field" data-pf-name maxlength="32" value="${esc(cfg.pseudonym)}" placeholder="${L('مثال: طالب علم','e.g. Seeker')}" style="min-height:44px;margin-top:4px">
          <div class="note" style="font-size:12px;margin-top:4px" data-pf-name-err>${cfg.pseudonym.length}/32 · ${L('محلي فقط، غير مسجل عالمياً','Local only, not globally registered')}</div>

          <div class="eyebrow" style="margin-top:14px">${L('الصورة الرمزية الأصلية (حرف وهندسة ولون)','Original Avatar (Initial, Geometry, Colour)')}</div>
          <div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap;align-items:center">
            <input class="field" data-pf-ini maxlength="2" value="${esc(cfg.avInitial)}" placeholder="${L('حرف','Init')}" aria-label="${L('حرف الصورة الرمزية','Avatar initial')}" style="width:76px;min-height:44px;text-align:center">
            ${AV_SHAPES.map(sh=>`<button type="button" class="chip ${cfg.avShape===sh?'on':''}" data-pf-shape="${sh}" style="min-height:44px" aria-pressed="${cfg.avShape===sh}">${sh}</button>`).join('')}
          </div>
          <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
            ${AV_COLS.map(col=>`<button type="button" data-pf-col="${col}" aria-label="${L('لون','Color')} ${col}" style="width:44px;height:44px;border-radius:50%;background:${col};border:${cfg.avColor===col?'3px solid var(--fg,#111)':'2px solid transparent'}"></button>`).join('')}
          </div>

          <div class="eyebrow" style="margin-top:14px">${L('الغلاف الأصلي (تدرّج هادئ)','Original Cover (Calm Gradient)')}</div>
          <div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap">
            ${COVERS.map(cv=>`<button type="button" class="chip ${cfg.cover===cv.id?'on':''}" data-pf-cov="${cv.id}" style="min-height:44px" aria-pressed="${cfg.cover===cv.id}">${L(cv.ar,cv.en)}</button>`).join('')}
          </div>

          <div class="eyebrow" style="margin-top:14px">${L('النبذة (تذكير بقواعد المحتوى)','Bio (Content-rules reminder)')}</div>
          <textarea class="field" data-pf-bio rows="3" maxlength="240" dir="auto" placeholder="${L('اكتب نبذة هادئة بدون معلومات شخصية حساسة…','Write a calm bio without sensitive personal info…')}" style="margin-top:6px">${esc(cfg.bio)}</textarea>
          <div class="between note" style="font-size:12px;margin-top:4px"><span data-pf-bio-len>${cfg.bio.length}/240</span><span>${L('تذكير: تجنّب مشاركة الهاتف أو العنوان أو الاسم الحقيقي','Reminder: avoid phone, address, or real name')}</span></div>

          <div class="eyebrow" style="margin-top:14px">${L('الاهتمامات والوسوم','Interests & Tags')}</div>
          <div class="chips" style="gap:6px;margin-top:6px;flex-wrap:wrap">
            ${TAG_POOL.map(([k,ar,en])=>`<button type="button" class="chip ${cfg.interests.includes(k)?'on':''}" data-pf-tag="${k}" aria-pressed="${cfg.interests.includes(k)}" style="min-height:44px">${L(ar,en)}</button>`).join('')}
          </div>

          <div class="eyebrow" style="margin-top:14px">${L('اللغة المفضّلة','Preferred Language')}</div>
          <div class="row" style="gap:8px;margin-top:6px">
            <button type="button" class="chip ${cfg.lang==='ar'?'on':''}" data-pf-lang="ar" style="min-height:44px">العربية</button>
            <button type="button" class="chip ${cfg.lang==='en'?'on':''}" data-pf-lang="en" style="min-height:44px">English</button>
          </div>
          <p class="note" style="margin-top:10px;font-size:12px">${L('شارة العالم/الصانع الموثّق: مغلقة (غير موثّق — لا شارات وهمية).','Verified scholar/creator badge: Gated (not verified — never fake).')}</p>
        </div>

        <div class="eyebrow" style="margin:12px 4px 6px">${L('معاينة الملف كما يراه الجمهور','Preview As Others Would See')}</div>
        <div class="chips" role="radiogroup" aria-label="${L('جمهور المعاينة','Preview audience')}" style="gap:6px;margin-bottom:8px;flex-wrap:wrap">
          ${['private','circle','followers','public'].map(a=>`<button type="button" class="chip ${cfg.previewAud===a?'on':''}" data-pf-paud="${a}" aria-checked="${cfg.previewAud===a}" style="min-height:44px">${audLabel(a)}</button>`).join('')}
        </div>
        ${renderPreview()}
      `:''}

      ${tab==='relations'?`
        <div class="card">
          <div class="eyebrow">${L('الدوائر الخاصة (محلي)','Private Circles (Local)')}</div>
          <div class="row" style="gap:8px;margin-top:8px">
            <input class="field grow" data-pf-cname maxlength="40" placeholder="${L('اسم دائرة جديدة (مثال: الأسرة)','New circle name (e.g. Family)')}" style="min-height:44px">
            <button type="button" class="btn sm" data-pf-cadd style="min-height:44px">${L('إنشاء','Create')}</button>
          </div>
          ${cfg.circles.length?cfg.circles.map(c=>`<div class="between" style="gap:8px;padding:10px 0;border-bottom:1px solid var(--line,rgba(128,128,128,.15));flex-wrap:wrap">
            <div class="grow"><b>${esc(c.name)}</b><div class="note" style="font-size:12px">${L('0 أعضاء — إضافة الأعضاء مغلقة حتى تتوفر الحسابات','0 members — member invites gated until accounts live')}</div></div>
            <button type="button" class="btn s2 sm" data-pf-cren="${esc(c.id)}" style="min-height:44px">${L('إعادة تسمية','Rename')}</button>
            <button type="button" class="btn s2 sm" data-pf-cdel="${esc(c.id)}" style="min-height:44px">${L('حذف','Delete')}</button>
          </div>`).join(''):`<p class="note" style="margin-top:10px">${L('لا توجد دوائر بعد. أنشئ دائرة محلية لتنظيم خصوصيتك.','No circles yet. Create a local circle to organize privacy.')}</p>`}
        </div>

        <div class="card">
          <div class="eyebrow">${L('المتابعة (فارغة — بدون أشخاص وهميين)','Follow (Empty — No Fake People)')}</div>
          <p class="note" style="margin-top:6px">${L('العلماء: 0 · صنّاع المحتوى: 0 · المؤسسات: 0. لن نعرض قوائم وهمية قبل التحقق والحسابات.','Scholars: 0 · Creators: 0 · Orgs: 0. No seeded fake people or orgs before verification and accounts.')}</p>
        </div>

        <div class="card">
          <div class="eyebrow">${L('الانضمام إلى مسجد / مجتمع (مغلق)','Join Masjid / Community (Gated)')}</div>
          <p class="note" style="margin-top:6px">${L('فارغ ومغلق حتى يتوفر التحقق والإشراف المحلي.','Empty and gated until verification and moderation live.')}</p>
        </div>

        <div class="card">
          <div class="eyebrow">${L('الأعداد والاقتراحات','Counts & Suggestions')}</div>
          <label class="row" style="gap:8px;margin-top:8px;min-height:44px"><input type="checkbox" data-pf-hcnt ${cfg.hideCounts?'checked':''}> <span>${L('إخفاء الأعداد دائماً (افتراضي مفعّل)','Hide counts (default ON)')}</span></label>
          <p class="note" style="margin-top:4px">${L('الاقتراحات: لا يوجد. لا تتبع ولا خوارزميات توصية.','Suggestions: None. No tracking and no recommendation algorithms.')}</p>
        </div>
      `:''}

      ${tab==='privacy'?`
        <div class="card">
          <div class="eyebrow">${L('وضع حماية النساء (إعداد سريع)','Women Lockdown Preset')}</div>
          <p class="note" style="margin-top:4px">${L('يُخفي الملف، يمنع تواصل الغرباء، الاسم المستعار فقط، والدوائر فقط.','Hides profile, blocks stranger contact, pseudonym-only, circle-only.')}</p>
          <button type="button" class="btn ${cfg.privacy.womenLockdown?'':'s2'} sm" data-pf-women style="min-height:44px;margin-top:8px">${cfg.privacy.womenLockdown?L('✓ وضع الحماية مفعّل','✓ Lockdown Preset ON'):L('تفعيل وضع حماية النساء','Enable Women Lockdown Preset')}</button>
        </div>

        <div class="card">
          <div class="eyebrow">${L('ضوابط الخصوصية (محفوظة محلياً)','Privacy Controls (Persisted Locally)')}</div>
          <label class="row" style="gap:8px;min-height:44px"><input type="checkbox" data-pf-hide ${cfg.privacy.hideProfile?'checked':''}> <span>${L('إخفاء الملف بالكامل','Hide profile completely')}</span></label>
          <label class="row" style="gap:8px;min-height:44px"><input type="checkbox" data-pf-nosc ${cfg.privacy.noStrangerContact?'checked':''}> <span>${L('منع تواصل الغرباء','No stranger contact')}</span></label>
          <label class="row" style="gap:8px;min-height:44px"><input type="checkbox" data-pf-ponly ${cfg.privacy.pseudonymOnly?'checked':''}> <span>${L('الاسم المستعار فقط','Pseudonym-only mode')}</span></label>
          <label class="row" style="gap:8px;min-height:44px"><input type="checkbox" data-pf-conly ${cfg.privacy.circleOnly?'checked':''}> <span>${L('الدوائر فقط','Circle-only mode')}</span></label>
          <div class="note" style="margin-top:8px"><b>${L('الرسائل الخاصة (DM)','Direct Messages (DM)')}:</b> ${L('معطّلة ومغلقة','Disabled / gated')}</div>
          <div class="note" style="margin-top:6px"><b>${L('حماية الأطفال والوالدين','Child Safety & Parental Note')}:</b> ${L('الافتراضي خاص بالكامل بدون مراسلة أو ظهور عام. يُنصح بإشراف ولي الأمر.','Default is strictly PRIVATE with no messaging or public discovery. Parental guidance recommended.')}</div>
        </div>

        <div class="card">
          <div class="eyebrow">${L('الجمهور لكل قسم','Audience Per Section')}</div>
          ${[['bio',L('النبذة','Bio')],['interests',L('الاهتمامات','Interests')],['content',L('المحتوى','Content')],['circles',L('الدوائر','Circles')]].map(([sec,lbl])=>`<div class="between" style="gap:8px;margin-top:8px;flex-wrap:wrap">
            <span>${lbl}</span>
            <select class="field" data-pf-sec="${sec}" aria-label="${lbl}" style="width:auto;min-height:44px">
              ${['private','circle','followers','public'].map(a=>`<option value="${a}" ${cfg.privacy.sections[sec]===a?'selected':''}>${audLabel(a)}</option>`).join('')}
            </select>
          </div>`).join('')}
        </div>

        <div class="card">
          <div class="eyebrow">${L('الحظر والكتم والإبلاغ (أساس محلي فارغ)','Block, Mute & Report (Local Empty Foundation)')}</div>
          <p class="note" style="margin-top:6px">${L('المحظورون','Blocked')}: <b>${cfg.safety.blocked.length}</b> · ${L('المكتومون','Muted')}: <b>${cfg.safety.muted.length}</b> · ${L('البلاغات','Reports')}: <b>${cfg.safety.reports.length}</b></p>
          <p class="note" style="font-size:12px;margin-top:4px">${L('التنفيذ السحابي ومراجعة البلاغات مغلقة حتى تتوفر الحسابات والإشراف.','Server enforcement and report moderation are gated until accounts and moderation live.')}</p>
        </div>
      `:''}

      ${tab==='share'?`
        <div class="card">
          <div class="eyebrow">${L('رف محتواي','My Content Shelf')}</div>
          <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn s2 sm" data-goto="riyad" style="min-height:44px">${L('رياض المسلم','Riyad')}</button>
            <button type="button" class="btn s2 sm" data-goto="studio" style="min-height:44px">${L('استوديو البطاقات','Studio')}</button>
            <button type="button" class="btn s2 sm" data-goto="dawah" style="min-height:44px">${L('الدعوة والتعريف','Dawah')}</button>
          </div>
          <p class="note" style="margin-top:8px">${L('التعليقات: معطّلة ومغلقة بانتظار الإشراف والحسابات.','Comments: Governed, gated, and disabled pending moderation and accounts.')}</p>
        </div>

        <div class="card">
          <div class="eyebrow">${L('دعوة / تصدير بطاقة الملف (نص محلي فقط)','Invite / Export Profile Card (Local Text Only)')}</div>
          <p class="note" style="margin-top:4px">${L('لا يوجد رابط عام أو عنوان URL وهمي. يمكنك نسخ الاسم المستعار أو تصدير النص محلياً.','No public link or fake URL. Copy your pseudonym or export local text only.')}</p>
          <pre style="white-space:pre-wrap;font-size:12.5px;background:rgba(128,128,128,.08);padding:10px;border-radius:10px;margin:8px 0">${esc(cardText())}</pre>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="btn sm" data-pf-copy-name style="min-height:44px">${L('نسخ الاسم المستعار','Copy Pseudonym')}</button>
            <button type="button" class="btn s2 sm" data-pf-copy-card style="min-height:44px">${L('نسخ البطاقة النصية','Copy Text Card')}</button>
            <button type="button" class="btn s2 sm" data-pf-dl-card style="min-height:44px">${L('تنزيل .txt','Download .txt')}</button>
          </div>
        </div>
      `:''}
    </div>`;

    const nameIn=$('[data-pf-name]',el);
    if(nameIn) nameIn.oninput=()=>{
      cfg.pseudonym=nameIn.value.slice(0,32);
      persist(cfg);
      const err=$('[data-pf-name-err]',el);
      if(err) err.textContent=`${cfg.pseudonym.length}/32 · ${L('محلي فقط، غير مسجل عالمياً','Local only, not globally registered')}`;
    };
    const iniIn=$('[data-pf-ini]',el);
    if(iniIn) iniIn.oninput=()=>{ cfg.avInitial=iniIn.value.slice(0,2); persist(cfg); };
    const bioIn=$('[data-pf-bio]',el);
    if(bioIn) bioIn.oninput=()=>{
      cfg.bio=bioIn.value.slice(0,240);
      persist(cfg);
      const bl=$('[data-pf-bio-len]',el);
      if(bl) bl.textContent=`${cfg.bio.length}/240`;
    };

    el.onchange=ev=>{
      const t=ev.target;
      if(t.matches('[data-pf-hcnt]')){ cfg.hideCounts=t.checked; persist(cfg); draw(); return; }
      if(t.matches('[data-pf-hide]')){ cfg.privacy.hideProfile=t.checked; persist(cfg); return; }
      if(t.matches('[data-pf-nosc]')){ cfg.privacy.noStrangerContact=t.checked; persist(cfg); return; }
      if(t.matches('[data-pf-ponly]')){ cfg.privacy.pseudonymOnly=t.checked; persist(cfg); return; }
      if(t.matches('[data-pf-conly]')){ cfg.privacy.circleOnly=t.checked; persist(cfg); return; }
      if(t.matches('[data-pf-sec]')){ cfg.privacy.sections[t.dataset.pfSec]=t.value; persist(cfg); toast(L('تم حفظ خصوصية القسم','Section privacy saved')); return; }
    };

    el.onclick=e=>{
      const hit=sel=>e.target.closest(sel);
      let b;
      if(b=hit('[data-pf-tab]')){ tab=b.dataset.pfTab; draw(); return; }
      if(b=hit('[data-pf-shape]')){ cfg.avShape=b.dataset.pfShape; persist(cfg); draw(); return; }
      if(b=hit('[data-pf-col]')){ cfg.avColor=b.dataset.pfCol; persist(cfg); draw(); return; }
      if(b=hit('[data-pf-cov]')){ cfg.cover=b.dataset.pfCov; persist(cfg); draw(); return; }
      if(b=hit('[data-pf-tag]')){
        const k=b.dataset.pfTag, i=cfg.interests.indexOf(k);
        if(i>=0) cfg.interests.splice(i,1); else cfg.interests.push(k);
        persist(cfg); draw(); return;
      }
      if(b=hit('[data-pf-lang]')){ cfg.lang=b.dataset.pfLang; persist(cfg); draw(); return; }
      if(b=hit('[data-pf-paud]')){ cfg.previewAud=b.dataset.pfPaud; persist(cfg); draw(); return; }
      if(hit('[data-pf-cadd]')){
        const ni=$('[data-pf-cname]',el), v=(ni&&ni.value||'').trim();
        if(!v){ toast(L('أدخل اسم الدائرة','Enter a circle name')); return; }
        cfg.circles.push({id:'c'+Date.now(),name:v.slice(0,40),members:[]});
        persist(cfg); draw(); toast(L('تم إنشاء الدائرة محلياً','Circle created locally')); return;
      }
      if(b=hit('[data-pf-cren]')){
        const c=cfg.circles.find(x=>x.id===b.dataset.pfCren); if(!c) return;
        const v=(prompt(L('الاسم الجديد للدائرة','New circle name'),c.name)||'').trim();
        if(v){ c.name=v.slice(0,40); persist(cfg); draw(); }
        return;
      }
      if(b=hit('[data-pf-cdel]')){
        cfg.circles=cfg.circles.filter(x=>x.id!==b.dataset.pfCdel);
        persist(cfg); draw(); toast(L('تم حذف الدائرة','Circle deleted')); return;
      }
      if(hit('[data-pf-women]')){
        const on=!cfg.privacy.womenLockdown;
        cfg.privacy.womenLockdown=on;
        if(on){
          cfg.privacy.hideProfile=true;
          cfg.privacy.noStrangerContact=true;
          cfg.privacy.pseudonymOnly=true;
          cfg.privacy.circleOnly=true;
          cfg.privacy.defaultAud='circle';
        }
        persist(cfg); draw(); toast(on?L('تم تفعيل وضع حماية النساء','Women lockdown preset enabled'):L('تم إيقاف الإعداد السريع','Preset turned off')); return;
      }
      if(hit('[data-pf-copy-name]')){
        const v=cfg.pseudonym.trim();
        if(!v){ toast(L('أدخل اسماً مستعاراً أولاً','Enter a pseudonym first')); return; }
        if(navigator.clipboard) navigator.clipboard.writeText(v).then(()=>toast(L('تم نسخ الاسم المستعار','Pseudonym copied'))).catch(()=>toast(L('تعذّر النسخ','Copy failed')));
        return;
      }
      if(hit('[data-pf-copy-card]')){
        if(navigator.clipboard) navigator.clipboard.writeText(cardText()).then(()=>toast(L('تم نسخ البطاقة النصية','Text card copied'))).catch(()=>toast(L('تعذّر النسخ','Copy failed')));
        return;
      }
      if(hit('[data-pf-dl-card]')){
        const blob=new Blob([cardText()],{type:'text/plain;charset=utf-8'});
        const u=URL.createObjectURL(blob), a=document.createElement('a');
        a.href=u; a.download='athar-local-profile-card.txt'; a.click();
        setTimeout(()=>URL.revokeObjectURL(u),3000);
        toast(L('تم تنزيل البطاقة النصية','Text card downloaded')); return;
      }
    };
  };
  draw();
};
SCREENS.family=(el)=>{
  const fam=S.fam=S.fam||{proxies:[]};
  if(!Array.isArray(fam.proxies)) fam.proxies=[];
  const srOk=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
  const draw=()=>{
    const K=S.kh&&S.kh.on?S.kh:null;
    const pg=K?Math.min(604,(K.pos||0)+1):1;
    const gb=(S.gkh&&Array.isArray(S.gkh.boards))?S.gkh.boards:[];
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">
      ${title(L('وضع العائلة وكبار السن','Family & Elder Mode'),L('محلي على هذا الجهاز · بلا حساب أو انتحال','Local on this device · no accounts or impersonation'))}
      <div class="card noshx" data-no-print><p class="note" style="margin:0">${L('محفوظ على هذا الجهاز فقط — بلا حسابات ولا مزامنة سحابية، مع توضيح من قام بالتسجيل النيابي دائمًا (دون انتحال).','Saved on this device only — no accounts, no cloud sync, never impersonation. Proxy logs always show who marked them.')}</p></div>
      <div class="card" data-elder-card data-no-print>
        <div class="between" style="gap:8px;flex-wrap:wrap"><div><b>${L('وضع كبار السن','Elder mode')}</b><p class="note" style="margin:2px 0 0">${L('خط عربي أكبر (١٢٤٪)، أزرار أوسع، وبطاقة ورد مبسّطة في اليوم.','Larger Arabic type (124%), taller tap targets, and simplified Today card.')}</p></div><button type="button" class="btn ${S.elderMode?'':'s2'} sm" data-elder-toggle aria-pressed="${!!S.elderMode}" style="min-height:48px">${S.elderMode?L('مفعّل','On'):L('إيقاف','Off')}</button></div>
      </div>
      <div class="card" data-fam-wird-card data-no-print>
        <div class="eyebrow" style="margin-bottom:6px">${L('ورد اليوم بلمسة واحدة','One-tap personal wird')}</div>
        ${K?`<p class="note" style="margin:0 0 8px">${esc(K.name)} · ${L('الصفحة','Page')} ${num(K.pos||0)} / 604</p><button type="button" class="btn w" data-fam-open-wird style="min-height:52px;margin-bottom:8px">${ic('book',18)} ${L('افتح ورد اليوم','Open Today’s Wird')} (${L('ص','p.')} ${num(pg)})</button><div class="grid2" style="gap:6px"><button type="button" class="btn s2" data-fam-mark-wird style="min-height:48px">${ic('check',16)} ${L('تم الورد (+٢٠ ص)','Mark Wird Done')}</button>${el._famPrevPos!=null?`<button type="button" class="btn s2" data-fam-undo-wird style="min-height:48px">${ic('undo',16)} ${L('تراجع','Undo')}</button>`:''}</div>`:`<button type="button" class="btn w" data-fam-start-kh style="min-height:48px">${L('ابدأ ختمة هادئة (٣٠ يومًا)','Start gentle 30-day Khatmah')}</button>`}
      </div>
      <div class="card" data-fam-sanad-card data-no-print>
        <div class="eyebrow" style="margin-bottom:6px">${L('دخول صوتي لسند (عند الضغط فقط)','Voice-first SANAD entry')}</div>
        <p class="note" style="margin:0 0 8px">${srOk?L('الإدخال الصوتي عند الضغط متاح في هذا المتصفح (بلا استماع دائم).','Tap-only voice input is supported in this browser (no always-listening).'):L('التعرف الصوتي غير متاح في هذا المتصفح — يمكنك استخدام الأزرار الكبيرة أو الكتابة داخل سند.','Voice recognition unavailable in this browser — tap large command chips or type in SANAD.')}</p>
        <button type="button" class="btn s2 w" data-fam-sanad style="min-height:48px">${ic('mic',18)} ${L('فتح سند الصوتي','Voice-first SANAD')}</button>
      </div>
      <div class="card" data-fam-proxy-card data-no-print>
        <div class="eyebrow" style="margin-bottom:6px">${L('تسجيل نيابي لوالد أو فرد من العائلة (محلي فقط)','Proxy marking for parent / family member (local only)')}</div>
        <div class="grid2" style="gap:6px;margin-bottom:8px">
          <input class="field" data-px-name placeholder="${L('اسم القريب (مثال: أم أحمد)','Family member (e.g. Umm Ahmad)')}" style="min-height:44px">
          <input class="field" data-px-by placeholder="${L('سُجّل بواسطة (مثال: طارق)','Marked by (e.g. Tariq)')}" style="min-height:44px">
        </div>
        <button type="button" class="btn s2 w" data-px-add style="min-height:46px;margin-bottom:8px">${L('إضافة سجل نيابي محلي','Add proxy profile')}</button>
        ${fam.proxies.map(px=>`<div class="card" data-px-item="${esc(px.id)}" style="background:var(--soft);margin-top:8px">
          <b>${esc(px.name)}</b>
          <div class="note" data-px-label style="margin:2px 0 6px">${L(`سجل نيابي محلي على هذا الجهاز: ${esc(px.name)} (سُجّل بواسطة ${esc(px.by)})`,`Proxy log on this device: ${esc(px.name)} (marked by ${esc(px.by)})`)}</div>
          <div class="between" style="margin-bottom:6px"><span class="note">${L('التقدم المنفصل','Separate progress')}</span><b>${L('ص','p.')} ${num(px.pos||0)} / 604</b></div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm" data-px-mark="${esc(px.id)}" style="min-height:42px">+${num(20)} ${L('ص','p.')}</button>
            ${px.prev!=null?`<button type="button" class="chip" data-px-undo="${esc(px.id)}" style="min-height:42px">${L('تراجع','Undo')}</button>`:''}
            <button type="button" class="chip" data-px-del="${esc(px.id)}" style="min-height:42px">${L('حذف','Delete')}</button>
          </div>
        </div>`).join('')||`<p class="note" style="margin:0">${L('لا توجد سجلات نيابية بعد.','No proxy logs yet.')}</p>`}
      </div>
      <div class="card" data-fam-print-card>
        <div class="between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px" data-no-print><b>${L('تصدير تقدم قابل للطباعة','Printable progress export')}</b><button type="button" class="btn s2 sm" data-fam-print-btn style="min-height:44px">${L('طباعة / PDF','Print progress')}</button></div>
        <div data-fam-print-view style="padding:10px;border-radius:10px;background:var(--soft);border:1px solid var(--line);font-size:13px;line-height:1.6">
          <b>${L('ملخص التقدم المحلي — أثر','Local Progress Summary — ATHAR')} (${dayKey()})</b>
          <div>${L('الختمة الشخصية','Personal Khatmah')}: ${K?`${esc(K.name)} — ${num(K.pos||0)}/604`:L('لا توجد ختمة نشطة','None active')}</div>
          ${fam.proxies.map(px=>`<div>${esc(px.name)} (${L('سُجّل بواسطة','marked by')} ${esc(px.by)}): ${num(px.pos||0)}/604</div>`).join('')}
          ${gb.map(b=>{ const dn=Object.values(b.slots||{}).filter(x=>x&&x.done).length; return `<div>${L('لوحة جماعية محلية','Local group board')}: ${esc(b.name)} — ${num(dn)}/${num(b.total||30)}</div>`; }).join('')}
        </div>
      </div>
    </div>`;
  };
  el.onclick=e=>{
    const btn=e.target.closest('button'); if(!btn) return;
    const d=btn.dataset;
    if('elderToggle' in d){ S.elderMode=!S.elderMode; applyElderMode(); save(); toast(S.elderMode?L('تم تفعيل وضع كبار السن','Elder mode enabled'):L('تم إيقاف وضع كبار السن','Elder mode disabled')); draw(); return; }
    if('famStartKh' in d){ S.kh={on:1,name:L('ختمتي اليومية','My Daily Khatmah'),days:30,start:Date.now(),pos:0,cont:false}; save(); draw(); return; }
    if('famOpenWird' in d){ const pg=Math.min(604,((S.kh&&S.kh.pos)||0)+1); go('goldenr',{page:pg}); return; }
    if('famMarkWird' in d&&S.kh){ el._famPrevPos=S.kh.pos||0; S.kh.pos=Math.min(604,(S.kh.pos||0)+20); save(); toast(L('تم تسجيل الورد','Wird marked done')); draw(); return; }
    if('famUndoWird' in d&&S.kh&&el._famPrevPos!=null){ S.kh.pos=el._famPrevPos; el._famPrevPos=null; save(); draw(); return; }
    if('famSanad' in d){ go('sanad'); return; }
    if('pxAdd' in d){
      const name=($('[data-px-name]',el)?.value||'').trim().slice(0,60);
      const by=($('[data-px-by]',el)?.value||'').trim().slice(0,60)||L('أحد أفراد العائلة','Family member');
      if(!name){ toast(L('أدخل اسم القريب أولًا','Enter the family member’s name first')); return; }
      fam.proxies.push({id:'px'+Date.now().toString(36),name,by,pos:0,prev:null}); save(); toast(T('saved')); draw(); return;
    }
    if(d.pxMark){ const px=fam.proxies.find(x=>x.id===d.pxMark); if(px){ px.prev=px.pos||0; px.pos=Math.min(604,(px.pos||0)+20); save(); draw(); } return; }
    if(d.pxUndo){ const px=fam.proxies.find(x=>x.id===d.pxUndo); if(px&&px.prev!=null){ px.pos=px.prev; px.prev=null; save(); draw(); } return; }
    if(d.pxDel){ const i=fam.proxies.findIndex(x=>x.id===d.pxDel); if(i>=0){ fam.proxies.splice(i,1); save(); draw(); } return; }
    if('famPrintBtn' in d){ try{ window.print(); }catch(_){ toast(L('الطباعة غير متاحة هنا','Printing unavailable here')); } }
  };
  draw();
};
})();}
