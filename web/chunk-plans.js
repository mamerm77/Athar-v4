/* ATHAR plans screens (gkhatmah, khplans, flow, atrace, qalign, hifzcomp, recall, tguide, ramadan, mosques, planner, goals, tinygoal, qada, qadasalah, nafl, rakah). Split out of app.js in 3.39.45 so they load only when first opened.
   The code is unchanged; it reads the app's shared names (S, L, render, ...) through window.__AX. */
with(window.__AX){(function(){"use strict";
const SLOT_IDS=['morning','midday','afternoon','evening'], SLOT_COL={morning:'#F6C35B',midday:'#4FC3F7',afternoon:'#FF8A65',evening:'#9C7CF4'};
const DEF_T={1:['20:00'],2:['06:30','20:00'],3:['06:30','13:00','20:00'],4:['06:30','12:30','16:00','20:00']};
const IP=()=>S.iplan=S.iplan||{base:S.ist.goal||100,n:2,times:DEF_T[2].slice(),wk:1,paused:false,alerts:false,life:0,lifeBy:''};
const ipToday=(d=new Date())=>{ const P=IP(); const we=[0,6].includes(d.getDay()); return Math.round(P.base*(we?P.wk:1)/10)*10||P.base; };
function ipSlots(){ const P=IP(), ids=P.n===1?['evening']:P.n===2?['morning','evening']:P.n===3?['morning','midday','evening']:SLOT_IDS; const tot=ipToday(), each=Math.round(tot/P.n/10)*10||Math.round(tot/P.n);
  const hr=(S.ist.hour||{})[dayKey()]||Array(24).fill(0); const tm=P.times.map(t=>{ const [h,m]=t.split(':').map(Number); return h; });
  return ids.map((id,i)=>{ const from=i===0?0:tm[i], to=i===ids.length-1?24:tm[i+1]; const done=hr.slice(from,to).reduce((a,b)=>a+b,0); return {id,time:P.times[i],target:each,done}; }); }
SCREENS.planner=el=>{ const P=IP(), sl=ipSlots(), tot=ipToday(), td=S.ist.day[dayKey()]||0;
  const needLife=P.life&&P.lifeBy?Math.max(0,Math.ceil((P.life-S.ist.total)/Math.max(1,(new Date(P.lifeBy)-new Date())/864e5))):0;
  const hr=(S.ist.hour||{})[dayKey()]||Array(24).fill(0), mx=Math.max(1,...hr);
  el.innerHTML=`<div class="scr">${title(T('pl_title'),T('pl_sub'))}
    <div class="card"><div class="between"><div><div class="eyebrow">${T('todayc')}</div><div class="disp" style="font-size:30px">${num(td)} <span class="mut" style="font-size:16px">/ ${num(tot)}</span></div></div>${P.paused?`<span class="tag">${T('pl_paused')}</span>`:''}</div>
      <div style="display:flex;gap:2px;align-items:flex-end;height:46px;margin-top:10px">${hr.map((n,h)=>`<i title="${h}:00" style="flex:1;height:${Math.max(2,n/mx*46)}px;border-radius:2px;background:${SLOT_COL[sl.find((x,i)=>{ const a=+x.time.split(':')[0], b=sl[i+1]?+sl[i+1].time.split(':')[0]:24; return h>=(i?a:0)&&h<b; })?.id]||'var(--accent)'};opacity:${n?1:.2}"></i>`).join('')}</div><div class="between note"><span>00</span><span>12</span><span>24</span></div></div>
    ${sl.map(x=>`<div class="card row" style="gap:12px"><span style="width:12px;height:42px;border-radius:6px;background:${SLOT_COL[x.id]}"></span><div class="grow"><b>${T('sl_'+x.id)}</b> <span class="note">${x.time}</span><div class="prog" style="margin-top:6px"><i style="width:${Math.min(100,x.done/x.target*100)}%;background:${SLOT_COL[x.id]}"></i></div></div><div style="text-align:end"><b>${num(x.done)}</b><div class="note">/ ${num(x.target)}</div></div></div>`).join('')}
    <button class="btn w" data-goto="athar" style="margin-bottom:12px">${ic('drop',18)} ${T('ist')}</button>
    <div class="card"><div class="eyebrow" style="margin-bottom:8px">${T('pl_daily')}</div><div class="chips" style="flex-wrap:wrap">${[100,300,500,1000,2000,3000].map(n=>`<button class="chip ${P.base===n?'on':''}" data-base="${n}">${num(n)}</button>`).join('')}</div>
      <div class="eyebrow" style="margin:12px 0 8px">${T('pl_slots')}</div><div class="seg">${[1,2,3,4].map(n=>`<button data-n="${n}" class="${P.n===n?'on':''}">${num(n)}</button>`).join('')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${P.times.map((t,i)=>`<label class="chip" style="gap:6px">${T('sl_'+(P.n===1?'evening':P.n===2?['morning','evening'][i]:P.n===3?['morning','midday','evening'][i]:SLOT_IDS[i]))}<input type="time" data-tm="${i}" value="${t}" style="border:0;background:none;color:inherit;font:inherit"></label>`).join('')}</div>
      <div class="eyebrow" style="margin:12px 0 8px">${T('pl_weekend')}</div><div class="seg">${[[1,'×1'],[1.5,'×1.5'],[2,'×2'],[.5,'×½']].map(([m,l])=>`<button data-wk="${m}" class="${P.wk===m?'on':''}">${l}</button>`).join('')}</div>
      <label class="between" style="min-height:48px;margin-top:8px"><span>${T('pl_rem')}</span><input type="checkbox" data-al ${P.alerts?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label>
      <label class="between" style="min-height:48px"><span>${T('pl_pause')}</span><input type="checkbox" data-pz ${P.paused?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label></div>
    <div class="card"><div class="eyebrow" style="margin-bottom:8px">${T('pl_life')}</div><div class="row" style="gap:8px"><input class="field" inputmode="numeric" data-lt placeholder="100000" value="${P.life||''}" style="flex:1"><input class="field" type="date" data-lb value="${P.lifeBy||''}" style="flex:1"></div>
      <p class="note" style="margin-top:8px">${P.life&&P.lifeBy?T('pl_need',{n:num(needLife)}):T('pl_lifehint')}</p></div>
    <p class="note">${T('pl_note')}</p></div>`;
  el.onclick=e=>{ const b=e.target.closest('[data-base],[data-n],[data-wk]'); if(!b) return; hapt(8);
    if(b.dataset.base){ P.base=+b.dataset.base; S.ist.goal=P.base; } if(b.dataset.n){ P.n=+b.dataset.n; P.times=DEF_T[P.n].slice(); } if(b.dataset.wk) P.wk=+b.dataset.wk; save(); scheduleAlerts(); const y=$('#app').scrollTop; render(); $('#app').scrollTop=y; };
  $$('[data-tm]',el).forEach(i=>i.onchange=()=>{ P.times[+i.dataset.tm]=i.value; P.times.sort(); save(); scheduleAlerts(); render(); });
  $('[data-al]',el).onchange=e=>{ P.alerts=e.target.checked; save(); askNotify(); }; $('[data-pz]',el).onchange=e=>{ P.paused=e.target.checked; save(); scheduleAlerts(); render(); };
  $('[data-lt]',el).onchange=e=>{ P.life=parseInt(e.target.value)||0; save(); render(); }; $('[data-lb]',el).onchange=e=>{ P.lifeBy=e.target.value; save(); render(); }; };
const RM_SRC={qada:[['bukhari',1950],['muslim',1146]],fast:[['bukhari',1969],['muslim',1156]],last:[['bukhari',1914],['muslim',1082]]};
const FS_R=['private','baby','ill','travel','other'];
SCREENS.ramadan=el=>{ const now=new Date(), r=ramSt(now), rd=ramDays(now), ry=rd.y, nDays=rd.days.length||30;
  const prep=S.ramPrep=S.ramPrep||{}, fs=(S.fastLog=S.fastLog||{})[ry]=(S.fastLog[ry]||{}), tar=(S.tarLog=S.tarLog||{})[ry]=(S.tarLog[ry]||{});
  const sel=Math.min(nDays,Math.max(1,el._sel||r.day||1)), si=ramSuhIft(now), tn=tarNight(r,now);
  const head=r.active?(r.day?FX('rm_day',{d:num(r.day)}):TV('rm_on_manual')):r.prep?(r.toGo?FX('rm_togo',{n:num(r.toGo)}):TV('rm_prep_s')):TV('rm_off_line');
  const nk=tn>=21?ry+'-'+tn:null, v=fs[sel], fasted=Object.entries(fs).filter(([k,x])=>+k>=1&&+k<=30&&x&&x.s==='fast').length;
  const tarCount=Object.entries(tar).filter(([k,x])=>+k>=1&&+k<=nDays&&x).length;
  const tarLabel=tarCount===1?TV('rn_tar_n1'):(tarCount>=nDays&&nDays>0?TV('rn_tar_done'):FX('rn_tar_n',{n:num(tarCount)}));
  const tarPref=['any','8','20','home'].includes(S.tarPref)?S.tarPref:'any';
  const locHasCity=!!(S.locSet&&S.loc&&S.loc.city);
  const locSrcTxt=(locHasCity?esc(cityName())+' · ':L('المدينة غير محددة (مثال: دبي) · ','City not set (example: Dubai) · '))+esc(mName(S.method));
  const l10Day=(S.ramL10=S.ramL10||{})[dayKey()]||{};
  const l10Items=[['qiyam',L('قيام الليل','Qiyam / Night prayer')],['quran',L('ورد القرآن','Qur’an portion')],['dua',L('الدعاء','Personal du‘a')],['sadaqa',L('صدقة خفية','Quiet charity')]];
  const fsDayAria=(d,x,fut)=>`${FX('fs_day',{d:num(d)})}, ${fut?TV('rm_future'):(x?(x.s==='fast'?TV('fs_fasted'):TV('fs_excused')):TV('fs_unmarked'))}`;
  const tarAria=(n,on,fut)=>`${FX('rm_tar_night',{n:num(n)})}, ${fut?TV('rm_future'):(on?TV('rm_tar_prayed'):TV('rm_tar_unmarked'))}`;
  el.innerHTML=`<div class="scr">${title(TV('rm_title'))}<div ${box}><b style="font-size:18px">${head}</b><div class="note" data-hijri style="margin-top:3px">${hijri(now)}</div><p class="note" style="margin-top:4px">${TV('rm_moon')}</p><button type="button" class="chip ${S.ramSim?'on':''}" data-ramadan-sim style="margin-top:8px;min-height:44px" aria-pressed="${!!S.ramSim}">${L('رمضان تجريبي (للتحقق)','Simulated Ramadan (verification)')}</button></div>
   ${(r.active||S.ramSim)?(si?`<div class="grid2" style="margin-bottom:6px">${[['suhoor','rm_suhoor',si.suh,si.suhIsTmr],['imsak','rm_imsak',new Date(si.suh.getTime()-10*6e4),si.suhIsTmr],['iftar','rm_iftar',si.ift,si.iftIsTmr]].map(([ck,k,at,isTmr])=>`<div ${box} style="margin:0;min-width:0"><div class="note" style="overflow-wrap:anywhere">${TV(k)}</div><div class="note" style="margin-top:2px;font-weight:700">${TV(isTmr?'rm_tomorrow':'rm_today')}</div><div style="font-size:24px;font-weight:800;color:var(--accent);font-variant-numeric:tabular-nums" dir="ltr">${tm(at)}</div><div class="rm-cd-live" style="font-size:14px" data-rm-cd="${ck}" data-ram-count="${ck}">${FX('rm_in_live',{t:`<bdi dir="ltr">${rmClock(at,now)}</bdi>`})}</div></div>`).join('')}</div><div class="between note" data-rm-loc-src style="gap:8px;flex-wrap:wrap;margin:0 2px 12px"><span>${locSrcTxt}</span>${locHasCity?'':`<button type="button" class="chip" data-goto="place" style="min-height:36px">${L('حدّد مدينتك','Set city')}</button>`}</div>`:`<button class="btn w" data-goto="prayers" style="margin-bottom:12px">${TV('rm_need_loc')}</button>`)
   +`<div ${box}><b>${TV('fs_title')}</b><p class="note" style="margin:4px 0 8px">${TV('fs_sub')}</p><div class="rm-grid">${Array.from({length:nDays},(_,i)=>{ const d=i+1, x=fs[d], fut=!!(r.day&&d>r.day); return `<button type="button" class="rm-cell${x?' on':''}" data-fsd="${d}" ${fut?'disabled':''} ${sel===d?'aria-current="true"':''} aria-label="${esc(fsDayAria(d,x,fut))}"><span>${num(d)}</span><span aria-hidden="true">${x?(x.s==='fast'?'✓':'☾'):''}</span></button>`; }).join('')}</div>
     <p style="margin:8px 0">${FX('fs_count',{n:num(fasted)})}</p><b>${FX('fs_day',{d:num(sel)})}</b><div class="chips" style="margin-top:6px;flex-wrap:wrap"><button type="button" class="chip rm-chip-44 ${v&&v.s==='fast'?'on':''}" data-fsv="fast" aria-pressed="${!!(v&&v.s==='fast')}">✓ ${TV('fs_fasted')}</button><button type="button" class="chip rm-chip-44 ${v&&v.s==='exc'?'on':''}" data-fsv="exc" aria-pressed="${!!(v&&v.s==='exc')}">☾ ${TV('fs_excused')}</button>${v?`<button type="button" class="chip rm-chip-44" data-fsv="">${TV('fs_clear')}</button>`:''}</div>
     ${v&&v.s==='exc'?`<div class="chips" style="flex-wrap:wrap">${FS_R.map(k=>`<button type="button" class="chip rm-chip-44 ${v.r===k?'on':''}" data-fsr="${k}" aria-pressed="${v.r===k}">${TV('fsr_'+k)}</button>`).join('')}</div><p class="note">${TV('fs_exc_note')}</p>`:''}</div>`
   +`<div ${box} data-tar-card><b>${TV('rn_tar_t')}</b><p class="note" style="margin:4px 0 6px">${TV('rn_tar_s')}</p><p class="note" style="margin:0 0 8px">${TV('rn_tar_home')}</p><div class="chips" role="group" aria-label="${esc(TV('rn_tar_t'))}" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">${[['any',L('أي قدر ميسّر','Gentle / Any')],['8',L('٨ ركعات','8 rak‘ahs')],['20',L('٢٠ ركعة','20 rak‘ahs')],['home',L('قيام في البيت','Home Qiyam')]].map(([pk,pl])=>`<button type="button" class="chip ${tarPref===pk?'on':''}" data-tar-pref="${pk}" aria-pressed="${tarPref===pk}" style="min-height:40px">${pl}</button>`).join('')}</div><div class="rm-grid">${Array.from({length:nDays},(_,i)=>{ const n=i+1, on=!!tar[n], fut=!!(r.day&&n>tn); return `<button type="button" class="rm-cell${on?' on':''}" data-tarn="${n}" ${fut?'disabled':''} aria-pressed="${on}" aria-label="${esc(tarAria(n,on,fut))}"><span>${num(n)}</span><span aria-hidden="true">${on?'✓':''}</span></button>`; }).join('')}</div>
     <p style="margin:8px 0 4px" data-tar-count>${tarLabel}</p><div class="rm-tar-acts">${tarCount>0?`<button type="button" class="chip" data-tar-clear>${TV('rn_tar_clear')}</button>`:''}${el._tarUndo?`<button type="button" class="chip on" data-tar-undo>${TV('rm_undo')}</button>`:''}</div></div>`
   +`<div ${box} data-rm-last10><div class="between" style="gap:8px;flex-wrap:wrap"><b>${L('تركيز العشر الأواخر','Last ten nights focus')}</b><div class="chips" style="gap:4px">${[21,23,25,27,29].map(onN=>`<span class="tag" style="${tn===onN?'background:var(--accent);color:#fff':''}">${num(onN)}</span>`).join('')}</div></div><p class="note" style="margin:4px 0 8px">${L('الليالي الوترية مميّزة · متابعة محلية لطيفة بلا ضغط أو سلسلة','Odd nights highlighted · gentle local check-ins (no streaks or shame)')}</p>${l10Items.map(([lk,lb])=>`<label style="display:flex;gap:10px;align-items:center;min-height:44px;border-top:1px solid var(--line);cursor:pointer"><input type="checkbox" data-rm-l10="${lk}" ${l10Day[lk]?'checked':''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"><span>${lb}</span></label>`).join('')}<button type="button" class="btn s2 w sm" data-goto="dualist" style="margin-top:8px;min-height:44px">${L('فتح قائمة أدعيتي الخاصة','Open personal du‘a list')}</button></div>`:''}
   ${r.active&&nk?dlHtml(nk):''}
   ${!r.active?`<div ${box}><b>${TV('rm_prep_t')}</b><p class="note" style="margin:4px 0 6px">${TV('rm_prep_s')}</p>${['qada','fast','niyyah','dua','quran','sleep'].map(k=>`<label style="display:flex;gap:10px;align-items:flex-start;min-height:48px;padding:6px 0;border-top:1px solid var(--line)"><input type="checkbox" data-rmp="${k}" ${prep[k]?'checked':''} style="width:22px;height:22px;flex:none;margin-top:2px;accent-color:var(--accent)"><span><b>${TV('rmp_'+k)}</b><span class="note" style="display:block">${TV('rmp_'+k+'_s')}</span>${RM_SRC[k]?srcLine(bk(RM_SRC[k])):''}</span></label>`).join('')}${r.prep&&r.h.d>=28?`<p style="margin-top:8px">${TV('rm_last')}</p>${srcLine(bk(RM_SRC.last))}`:''}</div>`:''}
   ${typeof ramadanKhatmahCard==='function'?ramadanKhatmahCard():''}
   ${ramTable(rd)}
   <div class="chips" style="flex-wrap:wrap"><button type="button" class="chip rm-chip-44" data-goto="dualist">${FX('dl_open',{n:num(dlGet().items.length)})}</button><button type="button" class="chip rm-chip-44" data-goto="fitr">${Lg('زكاة الفطر والفدية','Zakat al-Fitr and Fidya')}</button><button type="button" class="chip rm-chip-44" data-goto="zakat">${TV('rm_zk')}</button><button type="button" class="chip rm-chip-44" data-goto="letter">${TV('rm_ltr')}</button></div>
   <div ${box}><b>${TV('rm_mode')}</b><div class="chips" style="margin-top:8px;flex-wrap:wrap">${['auto','on','off'].map(m=>`<button type="button" class="chip rm-chip-44 ${r.mode===m?'on':''}" data-rmm="${m}" aria-pressed="${r.mode===m}">${TV('rm_m_'+m)}</button>`).join('')}</div></div></div>`;
  const _sb=el.querySelector('[data-ramadan-sim]'); if(_sb) _sb.onclick=()=>{ S.ramSim=!S.ramSim; save(); render(); };
  el.onclick=e=>{ const d=e.target.closest('[data-fsd]'); if(d&&!d.disabled){ el._sel=+d.dataset.fsd; return render(); } const sv=e.target.closest('[data-fsv]'); if(sv){ const s2=sv.dataset.fsv; if(s2) fs[sel]={s:s2,...(s2==='exc'?{r:'other'}:{})}; else delete fs[sel]; save(); return render(); }
    const tnBtn=e.target.closest('[data-tarn]'); if(tnBtn&&!tnBtn.disabled){ const n=+tnBtn.dataset.tarn; el._tarUndo=null; if(tar[n]) delete tar[n]; else tar[n]=1; save(); return render(); }
    if(e.target.closest('[data-tar-clear]')){ el._tarUndo=Object.assign({},tar); S.tarLog[ry]={}; save(); toast(TV('rm_tar_cleared')); return render(); }
    if(e.target.closest('[data-tar-undo]')){ if(el._tarUndo){ S.tarLog[ry]=Object.assign({},el._tarUndo); el._tarUndo=null; save(); } return render(); }
    const rr=e.target.closest('[data-fsr]'); if(rr&&fs[sel]){ fs[sel].r=rr.dataset.fsr; save(); return render(); } const m=e.target.closest('[data-rmm]'); if(m){ S.ramMode=m.dataset.rmm==='auto'?undefined:m.dataset.rmm; save(); render(); }
    const rp=e.target.closest('[data-ram-pace]'); if(rp){ const rk=(S.khp||[]).find(x=>x.ramadan&&!x.fin); if(rk){ rk.ramPace=rp.dataset.ramPace; rk.bound=rk.ramPace==='strict'?'juz':'hizb'; save(); toast(rk.ramPace==='strict'?L('تم التبديل: جزء يوميًا','Switched: 1 juz a day'):L('تم التبديل: وتيرة أسبوعية مرنة','Switched: gentle weekly pace')); render(); } return; }
    const rs=e.target.closest('[data-ram-start]'); if(rs){ const pace=rs.dataset.ramStart==='weekly'?'weekly':'strict'; S.khp=S.khp||[]; S.khp.unshift({id:'ram'+Date.now().toString(36),t:'read',a:1,b:604,done:0,log:{},mix:{},exc:{},skip:{},bound:pace==='strict'?'juz':'hizb',ramadan:true,ramPace:pace,end:khDayStart()+30*864e5,at:Date.now(),lastAt:Date.now()}); save(); toast(pace==='strict'?L('بدأت ختمة رمضان: ٣٠ وردًا (جزء يوميًا)','Started Ramadan Khatmah: 30 awrad (1 juz/day)'):L('بدأت ختمة رمضان: ٣٠ وردًا (مرنة بلا دين)','Started Ramadan Khatmah: 30 awrad (flexible weekly)')); render(); return; }
    if(e.target.closest('[data-ram-mercy]')){ const rk=(S.khp||[]).find(x=>x.ramadan&&!x.fin); if(rk&&typeof khMercySheet==='function') khMercySheet(rk,()=>render()); return; }
    if(e.target.closest('[data-open-khatm-dua]')){ openKhatmDua(); return; }
    const tp=e.target.closest('[data-tar-pref]'); if(tp){ S.tarPref=tp.dataset.tarPref; save(); render(); return; }
    const r29=e.target.closest('[data-ram-29]'); if(r29){ const rk=(S.khp||[]).find(x=>x.ramadan&&!x.fin); if(rk&&typeof khRamadan29Sheet==='function') khRamadan29Sheet(rk,()=>render()); return; } };
  $$('[data-rm-l10]',el).forEach(c=>c.onchange=()=>{ const dk=dayKey(); S.ramL10=S.ramL10||{}; S.ramL10[dk]=S.ramL10[dk]||{}; S.ramL10[dk][c.dataset.rmL10]=c.checked; save(); });
  $$('[data-rmp]',el).forEach(c=>c.onchange=()=>{ c.checked?prep[c.dataset.rmp]=Date.now():delete prep[c.dataset.rmp]; save(); }); dlBind(el,nk,render); };
function posterStatus(){ const e=skyNow().e, lg=S.lang||'en';
  const k=e<-2?'windows-lit':e<6?'sunset':'day';
  const T={
    ar:{'windows-lit':'النوافذ مضاءة',sunset:'شفق / غروب',day:'ضوء النهار'},
    en:{'windows-lit':'Windows lit',sunset:'Twilight',day:'Daylight'},
    ur:{'windows-lit':'کھڑکیاں روشن',sunset:'شفق',day:'دن کی روشنی'},
    id:{'windows-lit':'Jendela menyala',sunset:'Senja',day:'Cahaya siang'}
  };
  return {k,label:(T[lg]||T.en)[k]}; }
SCREENS.mosques=el=>{ const A=window.ART||[], i0=Math.max(0,A.findIndex(x=>x.id===S.art)), nearId=mqNear(), ps=posterStatus(), lg=S.lang||'en';
  const ownLbl={
    attach:{ar:'إرفاق صورتك الخاصة لليوم',en:'Attach your own photo for Today',ur:'آج کے لیے اپنی تصویر لگائیں',id:'Lampirkan foto sendiri untuk Hari Ini'}[lg]||'Attach your own photo for Today',
    remove:{ar:'إزالة الصورة المرفقة',en:'Remove attached photo',ur:'لگائی گئی تصویر ہٹائیں',id:'Hapus foto terlampir'}[lg]||'Remove attached photo',
    hint:{ar:'محلية على جهازك فقط — لا تُرفع أبدًا، وتعمل دون إنترنت.',en:'Stored locally on your device only — never uploaded, works offline.',ur:'صرف آپ کے آلے پر محفوظ — کبھی اپ لوڈ نہیں ہوتی، آف لائن کام کرتی ہے۔',id:'Disimpan lokal di perangkat Anda saja — tidak pernah diunggah, berfungsi offline.'}[lg]||'Stored locally on your device only — never uploaded, works offline.'
  };
  const cardLabel=(x,i)=>{ if(!x) return ''; const [n,c]=String(artName(x.name)).split(' · '), km=mqKm(x.id), on=(S.pageArt||{}).today===x.id; const parts=[n]; if(c) parts.push(c); if(km!=null) parts.push(num(km)+' '+L('كم','km')); if(x.id===nearId) parts.push(L('الأقرب إليك','Nearest to you')); if(on) parts.push(L('يظهر في اليوم','Showing on Today')); if(artLocked(x.id)) parts.push(L('افتحه','Unlock')+' '+artPrice(x.id)); parts.push(num(i+1)+' / '+num(A.length)); return parts.join(', '); };
  el.innerHTML=`<div class="scr">${title(L('المساجد','Mosques'),UH(L('اسحب بين مساجد العالم واختر ما يظهر في شاشة اليوم','Swipe through mosques of the world and choose the one on your Today screen')))}
   <div data-car role="region" aria-roledescription="carousel" aria-label="${esc(L('معرض المساجد','Mosque carousel'))}" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 8% 10px;margin:0 -16px;scrollbar-width:none">${A.map((x,i)=>{ const [n,c]=String(artName(x.name)).split(' · '), km=mqKm(x.id); return `<figure data-i="${i}" data-poster="${ps.k}" tabindex="0" role="group" aria-roledescription="slide" aria-label="${esc(cardLabel(x,i))}" class="mq-poster">${window.ENVSKY&&ENVSKY.layer(x.id)?`<canvas data-env data-mode="poster" data-art="${esc(x.id)}" aria-hidden="true" style="width:100%;height:100%;display:block"></canvas>`:`<img src="${x.src}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover">`}<span class="pill mq-status" data-poster-status="${ps.k}">${esc(ps.label)}</span><figcaption style="position:absolute;inset:auto 0 0 0;padding:60px 18px 18px;background:linear-gradient(transparent,rgba(0,0,0,.76));color:#fff"><div style="font-family:var(--display);font-size:26px;line-height:1.15">${esc(n)}</div>${c||km!=null?`<div style="font-size:14px;opacity:.9">${c?esc(c):''}${km!=null?(c?' · ':'')+num(km)+' '+L('كم','km'):''}</div>`:''}</figcaption>${x.id===nearId?`<span class="pill" style="position:absolute;top:14px;inset-inline-end:14px;color:#1a1a2e;background:var(--accent);border-color:transparent;font-weight:700">${L('الأقرب إليك','Nearest to you')}</span>`:''}${artLocked(x.id)?`<span class="lockb" style="top:${x.id===nearId?'54px':'14px'}">${ic('lock',13)} ${artPrice(x.id)}</span>`:''}</figure>`; }).join('')}</div>
   <div data-dots class="note" aria-live="polite" aria-atomic="true" style="text-align:center;margin:2px 0 10px">${num(i0+1)} / ${num(A.length)}</div>
   <div class="card" style="margin-bottom:8px"><div class="eyebrow" style="margin-bottom:8px">${L('استخدم هذا المسجد في','Use this mosque on')}</div><div class="chips" data-pages style="flex-wrap:wrap"></div><p class="note" style="margin-top:6px">${UH(L('لكل صفحة مسجدها الخاص. اضغط مرة أخرى لإزالته من الصفحة.','Each page can have its own mosque. Tap again to remove it from that page.'))}</p></div>
   <button class="btn" data-showtoday style="width:100%;margin-bottom:8px"></button><div class="grid2 mq-actions"><button class="btn s2" data-prev>${ic('play',16)} ${L('معاينة عبر اليوم','Preview through the day')}</button><button class="btn s2" data-goto="gallery">${ic('grid',16)} ${L('شبكة','Grid')}</button></div>
   <div class="card" style="margin-top:8px"><label class="btn s2" style="width:100%;min-height:44px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px">${ic('plus',16)} ${esc(ownLbl.attach)}<input type="file" accept="image/*" data-attach-img hidden></label>${S.ownArt?`<button class="btn s2 sm" data-remove-img style="width:100%;margin-top:8px;min-height:44px">${ic('x',15)} ${esc(ownLbl.remove)}</button>`:''}<p class="note" style="margin:6px 0 0;text-align:center">${esc(ownLbl.hint)}</p></div>${artStore()?`<button class="btn s2 sm" data-artrestore style="width:100%;margin-top:8px;min-height:44px">${L('استعادة المشتريات','Restore purchases')}</button><p class="note" style="margin-top:6px;text-align:center">${L('كل صورة مسجد بـ {p} مرة واحدة. صور الحرمين والأقصى وأقرب مسجد إليك مجانية.','Each mosque picture is {p}, once. The two Holy Mosques, Al-Aqsa, and your nearest mosque are free.').replace('{p}',artPrice())}</p>`:''}</div>`;
  const car=$('[data-car]',el), pg=$('[data-pages]',el), dots=$('[data-dots]',el); let idx=i0;
  const scrollToIdx=(i,focus=false)=>{ const j=Math.max(0,Math.min(A.length-1,i)); idx=j; const f=car.children[j]; if(f){ car.scrollTo({left:f.offsetLeft-(car.clientWidth-f.clientWidth)/2,behavior:'smooth'}); if(focus) f.focus({preventScroll:true}); } upd(); };
  const upd=()=>{ const id=A[idx]&&A[idx].id, P=S.pageArt=S.pageArt||{}, all=SCENE_PAGES.every(([r])=>P[r]===id);
    pg.innerHTML=`<button class="chip ${all?'on':''}" data-pa="all">${all?'✓ ':''}${L('كل الصفحات','All pages')}</button>`+SCENE_PAGES.map(([r,k])=>`<button class="chip ${P[r]===id?'on':''}" data-pa="${r}">${P[r]===id?'✓ ':''}${T(k)}</button>`).join('');
    [...car.children].forEach((f,i)=>{ const ax=A[i]; if(ax) f.setAttribute('aria-label',cardLabel(ax,i)); const used=SCENE_PAGES.filter(([r])=>P[r]===(ax||{}).id).length; let b=f.querySelector('.usedb'); if(used){ if(!b){ b=document.createElement('span'); b.className='pill usedb'; b.style.cssText='position:absolute;top:14px;inset-inline-start:14px;color:#fff'; f.appendChild(b); } b.textContent='✓ '+num(used)+' '+L(used>2&&used<11?'صفحات':'صفحة',used===1?'page':'pages'); } else b&&b.remove(); });
    dots.textContent=num(idx+1)+' / '+num(A.length);
    const sb=$('[data-showtoday]',el); if(sb&&A[idx]){ const on=(S.pageArt||{}).today===A[idx].id; sb.className='btn'+(on?' s2':''); sb.setAttribute('aria-pressed',on?'true':'false'); sb.innerHTML=artLocked(A[idx].id)?`${ic('lock',16)} ${L('افتحه','Unlock')} · ${artPrice(A[idx].id)}`:on?`${ic('check',16)} ${L('يظهر في اليوم','Showing on Today')}`:`${ic('sparkle',16)} ${L('اعرضه في اليوم','Show on Today')}`; } };
  $('[data-showtoday]',el).onclick=()=>{ const a=A[idx]; if(!a) return; if(artLocked(a.id)) return artBuySheet(a.id,()=>{ if(el.isConnected) render(); }); S.pageArt=S.pageArt||{}; S.pageArt.today=a.id; S.art=a.id; save(); hapt(12); toast(L('سيظهر في شاشة اليوم','Now on your Today screen')); upd(); };
  $('[data-prev]',el).onclick=()=>A[idx]&&previewMosque(A[idx].id);
  pg.onclick=e=>{ const b=e.target.closest('[data-pa]'); if(!b||!A[idx]) return; const id=A[idx].id, P=S.pageArt=S.pageArt||{}, r=b.dataset.pa; if(artLocked(id)&&!Object.values(P).includes(id)) return artBuySheet(id,()=>{ if(el.isConnected) render(); });
    if(r==='all'){ const all=SCENE_PAGES.every(([p])=>P[p]===id); SCENE_PAGES.forEach(([p])=>{ if(all) delete P[p]; else P[p]=id; }); }
    else if(P[r]===id) delete P[r]; else P[r]=id;
    if(P.today) S.art=P.today; save(); hapt(10); upd(); };
  requestAnimationFrame(()=>{ const f=car.children[i0]; if(f) car.scrollLeft=f.offsetLeft-(car.clientWidth-f.clientWidth)/2; upd(); });
  car.addEventListener('click',e=>{ const f=e.target.closest('figure[data-i]'); if(f) previewMosque(A[+f.dataset.i].id); });
  car.addEventListener('keydown',e=>{ const f=e.target.closest('figure[data-i]'); const k=e.key; if((k==='Enter'||k===' ')&&f){ e.preventDefault(); previewMosque(A[+f.dataset.i].id); return; }
    const step=k==='ArrowRight'?(rtl()?-1:1):k==='ArrowLeft'?(rtl()?1:-1):0;
    if(step){ e.preventDefault(); scrollToIdx((f?+f.dataset.i:idx)+step,true); }
    else if(k==='Home'){ e.preventDefault(); scrollToIdx(0,true); }
    else if(k==='End'){ e.preventDefault(); scrollToIdx(A.length-1,true); } });
  car.addEventListener('scroll',()=>{ const c=car.scrollLeft+car.clientWidth/2; let best=0,bd=1e9; [...car.children].forEach((f,i)=>{ const d=Math.abs(f.offsetLeft+f.clientWidth/2-c); if(d<bd){ bd=d; best=i; } }); if(best!==idx){ idx=best; upd(); } },{passive:true});
};
const Lg=(a,b)=>L(a,b);
function ramTable(rd){ const {y,days}=rd||ramDays(), log=(S.fastLog||{})[y]||{}, today=dayKey(), mLbl=mName(effMethod());
  return `<details class="card" ${el_open_rt?'open':''} data-rt><summary style="min-height:44px;display:flex;align-items:center;font-weight:700;cursor:pointer">${FX('rm_tbl_title',{y:num(y)})}</summary>
   <div class="rm-tbl-wrap"><div class="rm-tbl-head"><span class="note">#</span><span class="note">${TV('rm_tbl_date')}</span><span class="note" style="text-align:center">${TV('rm_suhoor')}</span><span class="note" style="text-align:center">${TV('rm_iftar')}</span><span class="note" style="text-align:center">✓</span></div>
   ${days.map(([n,d])=>{ const t=ptimes(d)||[], f=(t.find(z=>z[0]==='fajr')||[])[1], m=(t.find(z=>z[0]==='maghrib')||[])[1], on=dayKey(d)===today; return `<div class="rm-tbl-row${on?' on':''}" ${on?`aria-current="date" aria-label="${esc(FX('rm_day',{d:num(n)})+' — '+TV('rm_tbl_today'))}"`:''}><span>${num(n)}</span><span>${d.toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short'})}</span><span class="rm-tbl-tm" dir="ltr">${hm(f)}</span><span class="rm-tbl-tm" dir="ltr">${hm(m)}</span><span style="text-align:center">${log[n]?(log[n].s==='fast'?'✓':'☾'):''}</span></div>`; }).join('')}</div>
   <p class="note" style="margin-top:8px">${TV('rm_moon')} ${FX('rm_tbl_method',{m:esc(mLbl)})}</p></details>`; }
function previewMosque(id){ const old=document.getElementById('pv'); old&&old.remove(); const a=artOf(id); if(!a) return; const d=document.createElement('div'); d.id='pv'; document.body.appendChild(d);
  let h=new Date().getHours()+new Date().getMinutes()/60; const st=()=>{ const t=new Date(); t.setHours(Math.floor(h),Math.round((h%1)*60),0,0); return t; };
  const marks=(ptimes(new Date())||[]).map(([k,t])=>[k,t.getHours()+t.getMinutes()/60]);
  const draw=()=>{ const t=st(), k=skyNow(t); d.innerHTML=`${sceneHTML(id,t)}<div class="pvtop"><div><div style="font-family:var(--display);font-size:24px">${esc(String(artName(a.name)).split(' · ')[0])}</div><div style="font-size:14px;opacity:.85">${L('معاينة','Preview')} · ${hm(t)} · ${esc({night:L('ليل','Night'),fajr:L('الفجر','Fajr light'),isha:L('العشاء','Late dusk'),dawn:L('الشروق','Dawn'),dusk:L('الغروب','Dusk'),morning:L('صباح','Morning'),evening:L('مساء','Evening'),day:L('نهار','Day')}[k.phase]||'')}</div></div><button class="ib" data-pvx style="color:#fff;background:rgba(0,0,0,.35)">${ic('close',20)}</button></div>
    <div class="pvbar"><div style="position:relative;height:16px;margin-bottom:2px">${marks.map(([k,x])=>`<span style="position:absolute;left:${x/24*100}%;transform:translateX(-50%);font-size:13px;opacity:.85">${T(k).slice(0,3)}</span>`).join('')}</div>
     <input type="range" min="0" max="23.75" step="0.25" value="${h}" data-pvt style="width:100%;accent-color:#e3b75a" aria-label="${L('الوقت','Time')}">
     <div class="chips" style="margin:8px 0">${[['now',L('الآن','Now')],...marks.filter(([k])=>k!=='sunrise').map(([k,x])=>[x+.05,T(k)])].map(([v,l])=>`<button class="chip" data-pvj="${v}" style="color:#fff;border-color:rgba(255,255,255,.35)">${l}</button>`).join('')}</div>
     <details data-pvfx ${d._fx?'open':''} style="margin:0 0 8px"><summary style="min-height:36px;display:flex;align-items:center;cursor:pointer;font-weight:700">${L('المؤثرات والأصوات','Effects and sounds')}</summary><div style="margin-top:6px">${fxPanel('p')}<label class="row" style="gap:8px;margin:8px 0;min-height:36px"><input type="checkbox" data-pvamb ${S.ambient?'checked':''} style="width:20px;height:20px;accent-color:#e3b75a"> ${L('أصوات الطبيعة','Ambient sounds')}</label>${S.ambient?sndPanel('p'):''}</div></details>
     <div class="grid2"><button class="btn" data-pvtoday>${L('اعرضه في اليوم','Use on Today')}</button><button class="btn s2" data-pvpages style="color:#fff">${L('اختر الصفحات','Choose pages')}</button></div></div>`; };
  draw(); d.addEventListener('input',e=>{ if(e.target.matches('[data-pvt]')){ h=+e.target.value; draw(); const r=d.querySelector('[data-pvt]'); r&&r.focus(); } });
  d.addEventListener('toggle',e=>{ if(e.target.matches('[data-pvfx]')) d._fx=e.target.open; },true);
  d.addEventListener('change',e=>{ if(e.target.matches('[data-pvamb]')){ S.ambient=e.target.checked; save(); S.ambient?ambStart():ambStop(); d._fx=true; draw(); } });
  d.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.pfx||b.dataset.psnd){ b.dataset.pfx?fxToggle(b.dataset.pfx):sndToggle(b.dataset.psnd); d._fx=true; draw(); return; } if('pvx' in b.dataset||'pvpages' in b.dataset){ d.remove(); const y=$('#app').scrollTop; render(); $('#app').scrollTop=y; return; }
    if(b.dataset.pvj){ h=b.dataset.pvj==='now'?new Date().getHours()+new Date().getMinutes()/60:Math.max(0,+b.dataset.pvj); draw(); }
    if('pvtoday' in b.dataset){ (S.pageArt=S.pageArt||{}).today=id; S.art=id; save(); d.remove(); toast(L('سيظهر في شاشة اليوم','Now showing on Today')); render(); } }); }
function flowWrite(cfg){ try{ localStorage.setItem(FLOW_KEY,JSON.stringify(cfg)); }catch(_){} }
SCREENS.qada=el=>{ const Q=S.qada=S.qada||{}, hy=+((hp?hp(new Date()):{y:1448}).y)||1448; const yr=el._y||hy-1; const Y=Q[yr]=Q[yr]||{owed:0,done:[]};
  el.innerHTML=`${gqStyle}<div class="gq gapp" data-root><div class="gscr">${gHead(L('قضاء رمضان','Ramadan make-up'))}
   <div class="gchips scroll">${[hy-3,hy-2,hy-1,hy].map(y=>`<button class="gpill sm ${y===yr?'on':''}" data-qy="${y}">${S.lang==="ar"&&S.arDigits?arN(y):y} ${L("هـ","AH")}</button>`).join('')}</div>
   <div class="gcard"><div class="between"><b>${L('أيام عليّ قضاؤها','Days I owe')}</b><span class="gchips"><button class="gico" data-qo="-1">−</button><b style="min-width:2ch;text-align:center">${num(Y.owed)}</b><button class="gico" data-qo="1">+</button></span></div>
    <p class="gsub" style="margin-top:6px">${Y.owed?L(`قضيت ${num(Y.done.length)} من ${num(Y.owed)}`,`Made up ${Y.done.length} of ${Y.owed}`):L('لا يوجد عليك قضاء لهذا العام.','Nothing to make up for this year.')}</p>
    ${Y.owed?(()=>{ const rem=Math.max(0,Y.owed-Y.done.length), pc=Q.pace||'week', perDay=pc==='day'?1:1/7, days=rem?Math.ceil(rem/perDay):0, eta=new Date(Date.now()+days*864e5).toLocaleDateString(LOC(),{year:'numeric',month:'short',day:'numeric'}); return `<div class="between" style="margin-top:8px;gap:8px;flex-wrap:wrap"><label class="note">${L('الوتيرة','Pace')}: <select class="field" data-qada-pace style="min-height:44px"><option value="day" ${pc==='day'?'selected':''}>${L('يومياً','Per day')}</option><option value="week" ${pc==='week'?'selected':''}>${L('أسبوعياً','Per week')}</option></select></label><span class="note" data-qada-eta>${rem?L(`التاريخ التقديري: ${eta} (تقدير فقط)`,`Est. finish: ${eta} (estimate only)`):L('اكتمل ✓','Complete ✓')}</span></div>`; })():''}</div>
   ${Y.owed?`<div class="gcard qgrid">${[...Array(Y.owed)].map((_,i)=>`<button class="qd ${Y.done.includes(i)?'on':''}" data-qd="${i}">${Y.done.includes(i)?ic('check',14):num(i+1)}</button>`).join('')}</div>`:''}
   <p class="note">${L('سجلّ خاص بك على هذا الجهاز. للأحكام راجع عالمًا مؤهلًا.','A private log on this device. For rulings, ask a qualified scholar.')}</p></div>${gTabBar('gapp')}</div>`;
  el.onchange=e=>{ const ps=e.target.closest('[data-qada-pace]'); if(ps){ Q.pace=ps.value; save(); render(); } };
  el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.qy){ el._y=+b.dataset.qy; return render(); } if(b.dataset.qo){ Y.owed=Math.max(0,Math.min(30,Y.owed+(+b.dataset.qo))); Y.done=Y.done.filter(i=>i<Y.owed); save(); return render(); } if(b.dataset.qd!=null){ const i=+b.dataset.qd, k=Y.done.indexOf(i); k<0?Y.done.push(i):Y.done.splice(k,1); save(); hapt(8); render(); } }; };
const NAFL=[['duha',L('الضحى','Duha')],['witr',L('الوتر','Witr')],['tahajjud',L('قيام الليل','Night prayer')],['rawatib',L('السنن الرواتب','Sunnah rawatib')]];
SCREENS.nafl=el=>{ const k=dayKey(), d=(S.nafl||{})[k]||{}; el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('النوافل','Voluntary prayers'),new Date().toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long'}))}
   <div class="card">${NAFL.map(([id,n])=>`<label class="between" data-sunnah-row="${id}" style="min-height:52px;border-bottom:1px solid var(--line)"><b>${n}</b><input type="checkbox" data-nf="${id}" ${d[id]?'checked':''} style="width:24px;height:24px;accent-color:var(--accent)"></label>`).join('')}<label class="between" style="min-height:52px"><b>${L('صلاة الجماعة (محلي)','Congregational prayer (local)')}</b><input type="checkbox" data-nf="jamaah" data-jamaah ${d.jamaah?'checked':''} style="width:24px;height:24px;accent-color:var(--accent)"></label></div>
   <p class="note">${L('خاص بجهازك، للتذكير لا للمقارنة.','Private to your device, a reminder, not a score.')}</p></div>`;
  el.querySelectorAll('[data-nf]').forEach(c=>c.onchange=()=>{ S.nafl=S.nafl||{}; const o=S.nafl[k]=S.nafl[k]||{}; o[c.dataset.nf]=c.checked?1:0; save(); }); };
SCREENS.rakah=el=>{ let n=0; const draw=()=>{ el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('عدّاد الركعات','Rak‘ah counter'),UH(L('اضغط في أي مكان بعد كل ركعة','Tap anywhere after each rak‘ah')))}<button data-rk style="width:100%;height:55vh;border-radius:28px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:120px" class="disp">${num(n)}</button><div class="grid2" style="margin-top:12px"><button class="btn s2" data-rm>−1</button><button class="btn s2" data-r0>${L('تصفير','Reset')}</button></div><p class="note">${L('أداة مساعدة على التذكّر فقط.','A memory aid only.')}</p></div>`; $('[data-rk]',el).onclick=()=>{ n++; hapt&&hapt(); draw(); }; $('[data-rm]',el).onclick=()=>{ n=Math.max(0,n-1); draw(); }; $('[data-r0]',el).onclick=()=>{ n=0; draw(); }; }; draw(); };
SCREENS.qadasalah=el=>{ const P=['fajr','dhuhr','asr','maghrib','isha'], Q=S.qada=S.qada||{}; Q.owe=Q.owe||{}; Q.done=Q.done||{};
  el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('صلوات القضاء','Prayers to make up'),L('تقدير تكتبه بنفسك','Your own estimate'))}
   <div class="card"><div class="eyebrow">${L('تقدير سريع: عدد الأيام','Quick estimate: number of days')}</div><div class="row" style="gap:8px;margin-top:6px"><input class="field" type="number" min="0" data-qd placeholder="${L('أيام','Days')}"><button class="btn sm" data-qset>${L('طبّق على الخمس','Apply to all five')}</button></div></div>
   ${P.map(p=>{ const o=+Q.owe[p]||0, d=+Q.done[p]||0; return `<div class="card"><div class="between"><b>${T(p)}</b><span class="note">${num(Math.max(0,o-d))} ${L('متبقية','left')}</span></div><div class="row" style="gap:8px;margin-top:8px;align-items:center"><input class="field" type="number" min="0" value="${o}" data-qo="${p}" style="max-width:110px"><span class="note">${L('عليّ','owed')}</span><button class="btn sm" data-qp="${p}" style="margin-inline-start:auto">+1 ${L('قضيت','made up')}</button></div><div style="height:6px;background:var(--line);border-radius:6px;margin-top:8px"><i style="display:block;height:100%;width:${o?Math.min(100,d/o*100):0}%;background:var(--accent);border-radius:6px"></i></div></div>`; }).join('')}
   <p class="note">${L('للحكم الشرعي في القضاء ارجع إلى عالم.','For the ruling on making up prayers, ask a scholar.')}</p></div>`;
  el.querySelectorAll('[data-qo]').forEach(i=>i.onchange=()=>{ Q.owe[i.dataset.qo]=Math.max(0,+i.value||0); save(); SCREENS.qadasalah(el); });
  el.querySelectorAll('[data-qp]').forEach(b=>b.onclick=()=>{ Q.done[b.dataset.qp]=(+Q.done[b.dataset.qp]||0)+1; save(); hapt&&hapt(); SCREENS.qadasalah(el); });
  $('[data-qset]',el).onclick=()=>{ const d=+$('[data-qd]',el).value||0; P.forEach(p=>Q.owe[p]=d); save(); SCREENS.qadasalah(el); }; };
SCREENS.goals=el=>{ const G=S.goals=S.goals||{pages:0,istg:0}, k=dayKey(), td=(S.goalLog||{})[k]||{};
  const row=(id,lab)=>{ const g=+G[id]||0, v=+td[id]||0; return `<div class="card"><div class="between"><b>${lab}</b><span class="note">${num(v)} / ${num(g)}</span></div><div style="height:8px;background:var(--line);border-radius:6px;margin:8px 0"><i style="display:block;height:100%;width:${g?Math.min(100,v/g*100):0}%;background:var(--accent);border-radius:6px"></i></div><div class="row" style="gap:8px"><input class="field" type="number" min="0" value="${g}" data-gg="${id}" style="max-width:110px"><span class="note">${L('الهدف اليومي','Daily goal')}</span><button class="btn sm" data-ga="${id}" style="margin-inline-start:auto">+1</button></div></div>`; };
  el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('أهدافي اليومية','My daily goals'),L('خاصة بك، بلا مقارنة','Private, no comparison'))}${row('pages',L('صفحات القرآن','Qur’an pages'))}${row('istg',L('الاستغفار','Istighfar'))}</div>`;
  el.querySelectorAll('[data-gg]').forEach(i=>i.onchange=()=>{ G[i.dataset.gg]=Math.max(0,+i.value||0); save(); SCREENS.goals(el); });
  el.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{ S.goalLog=S.goalLog||{}; const o=S.goalLog[k]=S.goalLog[k]||{}; o[b.dataset.ga]=(+o[b.dataset.ga]||0)+1; save(); SCREENS.goals(el); }); };
function mpSegs(g,vs){ const lo=y=>{ let b=0; g.l.forEach((l,i)=>{ if(Math.abs(l[0]-y)<Math.abs(g.l[b][0]-y)) b=i; }); return b; }, MW=.021;
  return vs.map((a,i)=>{ const e=g.m[i], le=lo(e[1]); let ls, sx; if(i){ const p=g.m[i-1]; ls=lo(p[1]); sx=p[0]-MW; if(sx<=g.l[ls][1]+.01){ ls++; while(ls<le&&g.l[ls][3]!=='t') ls++; sx=g.l[ls][2]; } } else { ls=le; while(ls>0&&g.l[ls-1][3]==='t') ls--; sx=g.l[ls][2]; }
    const b=[]; for(let k=ls;k<=le;k++){ const l=g.l[k]; if(l[3]!=='t') continue; const x1=k===ls?Math.min(sx,l[2]):l[2], x0=k===le?e[0]+MW:l[1]; if(x1-x0>.004) b.push([x0,x1,l[0],l[4]]); } return {s:a.s,v:a.v,b}; }); }
function recDue(){ const R=S.recall||{}, n=Date.now(); return Object.keys(R).filter(k=>R[k].due<=n).map(Number).sort((a,b)=>R[a].due-R[b].due); }
SCREENS.recall=async(el,p={})=>{ if(!p.pg){ const d=recDue(), last=(S.last&&S.last.page)||S.page||1, A=Object.keys(S.recall||{}).length;
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('صفحة التسميع','Recall page'),L('سمّع من حفظك على شكل الصفحة المطبوعة','Recite from memory on the shape of the printed page'))}<div class="card"><p>${L('يُغطّى نص الصفحة وتبقى أرقام الآيات في مواضعها. سمّع، ثم اكشف آية آية وقيّم نفسك، فتعود الصفحة إليك في موعد مناسب.','The page text is covered and the ayah numbers stay in place. Recite, reveal ayah by ayah, then rate yourself; the page comes back when it is due.')}</p><div class="row" style="gap:8px;margin-top:12px"><input class="field" type="number" min="1" max="604" value="${last}" data-rpg aria-label="${L('رقم الصفحة','Page number')}" style="max-width:120px"><button class="btn grow" data-rgo>${L('ابدأ','Start')}</button></div></div>
     <div class="eyebrow" style="margin:14px 4px 8px">${L('حان وقت مراجعتها','Due for review')} · ${num(d.length)}</div>${d.length?`<div class="chips" style="flex-wrap:wrap">${d.map(x=>`<button class="chip" data-goto="recall" data-p='{"pg":${x}}'>${L('ص ','p. ')}${num(x)}</button>`).join('')}</div>`:`<p class="note">${A?L('لا صفحات مستحقة اليوم.','No pages due today.'):L('لم تسمّع أي صفحة بعد.','You have not recalled a page yet.')}</p>`}</div>`;
    $('[data-rgo]',el).onclick=()=>go('recall',{pg:Math.max(1,Math.min(604,+$('[data-rpg]',el).value||1))}); return; }
  const pg=Math.max(1,Math.min(604,+p.pg)); el.innerHTML=`<div class="scr rcl"><div class="between" style="margin-bottom:8px"><button class="ib" data-goto="recall" data-p='{}' aria-label="${T('back')==='back'?L('رجوع','Back'):T('back')}"><span class="flip">${ic('back',20)}</span></button><b>${L('صفحة','Page')} ${num(pg)}</b><button class="btn s2 sm" data-eye aria-pressed="false">${L('اكشف الكل','Reveal all')}</button></div><div class="rclp" data-rp dir="ltr"><p class="note" style="padding:60px 0;text-align:center">${T('loading')}</p></div><div class="grid2" style="margin-top:10px"><button class="btn" data-rn>${L('اكشف الآية التالية','Reveal the next ayah')}</button><button class="btn s2" data-goto="playlist" data-ply>${ic('headphones',16)} ${L('كرّر هذه الصفحة','Repeat this page')}</button></div><div data-rate></div><div class="between" style="margin-top:10px"><button class="btn s2 sm" data-goto="recall" data-p='{"pg":${Math.min(604,pg+1)}}' ${pg>603?'disabled':''}>${L('التالية','Next page')}</button><button class="btn s2 sm" data-goto="recall" data-p='{"pg":${Math.max(1,pg-1)}}' ${pg<2?'disabled':''}>${L('السابقة','Previous page')}</button></div><p class="note" data-peek style="margin-top:8px;text-align:center"></p></div>`;
  const key=cur.p, live=()=>cur.r==='recall'&&cur.p===key; try{ await ensureQuran(); await meta(); const G=await mpGeom(), u=await hafsPackURL(pg); if(!live()) return; const vs=pageMarks(pg), g=G[pg]; if(!g||g.m.length!==vs.length) throw new Error('geom'); const seg=mpSegs(g,vs), box=$('[data-rp]',el);
    const same=vs.filter(x=>x.s===vs[0].s); $('[data-ply]',el).dataset.p=JSON.stringify({s:vs[0].s,a:vs[0].v,b:same[same.length-1].v});
    box.innerHTML=`<img src="${u}" alt="${L(`صفحة ${num(pg)} مغطاة النص`,`Page ${pg} with its text covered`)}">`+seg.map((a,i)=>a.b.map(([x0,x1,y,h])=>`<button type="button" class="rcv${pg<3?' w':''}" data-i="${i}" aria-label="${L('اكشف الآية','Reveal ayah')} ${a.s}:${a.v}" style="left:${(x0*100-.5).toFixed(2)}%;width:${((x1-x0)*100+1).toFixed(2)}%;top:${((y-h*.56)*100).toFixed(2)}%;height:${(h*112).toFixed(2)}%"></button>`).join('')).join('');
    const open=new Set(); let peek=0; const paint=()=>{ box.querySelectorAll('.rcv').forEach(b=>b.classList.toggle('open',open.has(+b.dataset.i))); const all=open.size===vs.length, e=$('[data-eye]',el); e.textContent=all?L('غطِّ الكل','Cover all'):L('اكشف الكل','Reveal all'); e.setAttribute('aria-pressed',all); $('[data-rn]',el).disabled=all; $('[data-peek]',el).textContent=peek?L(`كشفت ${num(peek)} مرة في هذه الجلسة. لك وحدك.`,`You revealed ${peek} times this session. Only you see this.`):'';
      $('[data-rate]',el).innerHTML=all?`<div class="card" style="margin-top:10px"><b>${L('كيف كان تسميعك؟','How did it go?')}</b><div class="chips" style="margin-top:8px;flex-wrap:wrap">${[['ok',L('متقن','Fluent')],['mid',L('ترددت','Hesitated')],['re',L('أحتاج إعادة الحفظ','Need to relearn')]].map(([k,n])=>`<button class="chip" data-rt="${k}">${n}</button>`).join('')}</div></div>`:''; };
    box.onclick=e=>{ const b=e.target.closest('.rcv'); if(!b) return; const i=+b.dataset.i; if(!open.has(i)){ open.add(i); peek++; hapt(8); paint(); } };
    $('[data-eye]',el).onclick=()=>{ if(open.size===vs.length) open.clear(); else vs.forEach((_,i)=>open.add(i)); paint(); };
    $('[data-rn]',el).onclick=()=>{ const i=vs.findIndex((_,j)=>!open.has(j)); if(i>=0){ open.add(i); peek++; hapt(8); paint(); } };
    $('[data-rate]',el).onclick=e=>{ const b=e.target.closest('[data-rt]'); if(!b) return; const R=S.recall=S.recall||{}, o=R[pg]||{iv:0}, iv=b.dataset.rt==='ok'?Math.min(120,Math.max(3,(o.iv||0)*2)):b.dataset.rt==='mid'?2:1; R[pg]={r:b.dataset.rt,iv,at:Date.now(),due:Date.now()+iv*864e5-36e5}; save(); hapt(14); toast(L(`تعود إليك بعد ${num(iv)} يوم`,`It comes back in ${iv} day${iv>1?'s':''}`)); go('recall',{}); }; paint();
  }catch(e){ if(live()) $('[data-rp]',el).innerHTML=`<div class="card note">${L('تعذّر تحميل الصفحة. تحقق من الاتصال أو نزّل المصحف.','Could not load this page. Check your connection or download the Mushaf.')}<button class="btn s2 w" data-goto="downloads" style="margin-top:8px">${L('التنزيلات','Downloads')}</button></div>`; } };
const KT=()=>({read:[L('ختمة تلاوة','Recitation'),'book',L('تقرأ وردك من المصحف','Read your portion from the Mushaf')],hifz:[L('ختمة حفظ','Memorisation'),'headphones',L('تكرار صوتي مع سكتة لتردّد','Audio repetition with a pause for you to repeat')],rev:[L('ختمة مراجعة','Review'),'layers',L('تسميع على الصفحة المغطاة','Recall on the covered page')],tad:[L('ختمة تدبّر','Reflection'),'heart',L('الآية ثم تفسيرها','Each ayah, then its tafsir')],lis:[L('ختمة استماع','Listening'),'headphones',L('تتقدّم وحدها مع ما تسمعه فعلًا','Moves forward by itself with what you really hear')]});
function khRamadan29Sheet(k,onAfter){
  const tot=kpTot(k), left=Math.max(1,tot-(k.done||0));
  const curEnd=k.end||(khDayStart()+30*864e5);
  const end29=curEnd-864e5, days29=Math.max(1,Math.ceil((end29-khDayStart())/864e5)), per29=Math.ceil(left/days29);
  const endSh=curEnd+864e5, daysSh=Math.max(1,Math.ceil((endSh-khDayStart())/864e5)), perSh=Math.ceil(left/daysSh);
  const w=sheet(L('إعادة جدولة شهر ٢٩ يومًا','29-day crescent re-plan'),`<p class="note" style="margin-bottom:10px">${L('إن ثبت دخول العيد في ليلة ٣٠، اختر ما يريحك قبل التأكيد:','If Eid begins on night 30, choose whichever pace feels calm:')}</p>
    <div class="card" style="margin-bottom:8px"><b>${L('إتمام الختمة ليلة ٢٩','Finish on Night 29')}</b><div class="note" style="margin:4px 0 8px">${L(`المعاينة: ~${num(per29)} ص/يوم لـ${num(days29)} أيام · ${khFmtDate(end29)}`,`Preview: ~${per29} p./day for ${days29} days · ${khFmtDate(end29)}`)}</div><button type="button" class="btn s2 w sm" data-r29="29" style="min-height:44px">${L('اختر ليلة ٢٩','Choose Night 29')}</button></div>
    <div class="card"><b>${L('إتمام الجزء ٣٠ في شوال','Finish Juz 30 in Shawwal')}</b><div class="note" style="margin:4px 0 8px">${L(`المعاينة: ~${num(perSh)} ص/يوم بهدوء · ${khFmtDate(endSh)}`,`Preview: ~${perSh} p./day calmly · ${khFmtDate(endSh)}`)}</div><button type="button" class="btn s2 w sm" data-r29="sh" style="min-height:44px">${L('اختر شوال','Choose Shawwal')}</button></div>`);
  w.addEventListener('click',e=>{
    const b=e.target.closest('[data-r29]'); if(!b) return;
    if(b.dataset.r29==='29'){ k.end=end29; k.per=null; toast(L('تم التعديل إلى ٢٩ يومًا','Adjusted to 29 days')); }
    else { k.end=endSh; k.per=null; toast(L('تم نقل الختم إلى شوال بهدوء','Moved finish calmly to Shawwal')); }
    khSavePlan(k); w.close(); if(onAfter) onAfter(); else render();
  });
  return w;
}
function ramadanKhatmahCard(){
  const rk=(Array.isArray(S.khp)?S.khp:[]).find(x=>x&&x.ramadan&&!x.fin);
  if(!rk) return `<div class="card" data-ram-kh><b>${L('ختمة رمضان','Ramadan Khatmah')}</b><p class="note" style="margin:4px 0 8px">${L('اختر وتيرة ثابتة (٣٠ وردًا · جزء يوميًا) أو مرنة أسبوعية دون دين أو تراكم.','Choose a steady 30-awrad (1 juz/day) preset or a gentle weekly pace with skip-without-debt.')}</p><button type="button" class="btn w sm" data-ram-start="strict" style="min-height:44px;margin-bottom:6px">${L('ابدأ ٣٠ وردًا · جزء يوميًا','Start 30-awrad · 1 juz/day')}</button><button type="button" class="btn s2 w sm" data-ram-start="weekly" style="min-height:44px;margin-bottom:6px">${L('ابدأ ٣٠ وردًا · مرنة أسبوعيًا بلا دين','Start 30-awrad · flexible weekly (skip without debt)')}</button><button type="button" class="btn s2 w sm" data-goto="khplans" data-p='{"n":1,"ramadan":1}' style="min-height:44px">${L('تخصيص الخطة','Customise plan')}</button></div>`;
  const w=khWirdInfo(rk);
  return `<div class="card" data-ram-kh><div class="between"><b>${L('ختمة رمضان','Ramadan Khatmah')}</b><span class="tag">${L('الجزء','Juz')} ${num(w.juzStart)}</span></div>
    <p class="note" style="margin:4px 0 8px">${esc(w.startLbl)} – ${esc(w.endLbl)} · ${L('ص','p.')} ${num(w.startPg)}–${num(w.endPg)}</p>
    <div class="seg" style="margin-bottom:8px"><button type="button" class="${rk.ramPace==='strict'?'on':''}" data-ram-pace="strict">${L('جزء يوميًا','1 juz/day')}</button><button type="button" class="${rk.ramPace==='weekly'?'on':''}" data-ram-pace="weekly">${L('مرنة أسبوعيًا','Flexible weekly')}</button></div>
    <div class="grid2" style="margin-bottom:6px"><button type="button" class="btn s2 sm" data-ram-mercy style="min-height:44px">${L('تعديل الوتيرة / تخطّي اليوم','Adjust pace / Skip today')}</button><button type="button" class="btn s2 sm" data-ram-29 style="min-height:44px">${L('خيار ٢٩ يومًا','29-day re-plan')}</button></div>
    <div class="grid2"><button type="button" class="btn s2 sm" data-open-khatm-dua style="min-height:44px">${L('دعاء ختم القرآن','Du‘a al-Khatm')}</button><button type="button" class="btn s2 sm" data-goto="khplans" style="min-height:44px">${L('عرض الخطة','Open plan')}</button></div></div>`;
}
SCREENS.khplans=(el,p={})=>{ const K=S.khp=S.khp||[], X=KT(), t=dayKey();
  if(!window.MUSHAF_META) meta().then(()=>{ if(cur.r==='khplans'&&el.isConnected) render(); }).catch(()=>{});
  if(p.n){
    const f=el._k=el._k||{t:'read',a:1,b:30,m:'d',d:p.ramadan?30:30,per:1,rem:'',bound:p.ramadan?'juz':'hizb',ramadan:!!p.ramadan,ramPace:p.ramadan?'strict':'strict'};
    const pages=(f.b===30?604:JUZP(f.b+1)-1)-JUZP(f.a)+1, per=f.m==='d'?Math.ceil(pages/f.d):f.per, days=f.m==='d'?f.d:Math.ceil(pages/f.per);
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(f.ramadan?L('ختمة رمضان','Ramadan Khatmah'):L('خطة جديدة','New plan'))}${Object.entries(X).map(([k,x])=>`<button class="card row" data-kt="${k}" aria-pressed="${f.t===k}" style="width:100%;text-align:start;gap:12px;${f.t===k?'border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)':''}"><span style="color:var(--accent)">${ic(x[1],24)}</span><span class="grow"><b>${x[0]}</b><span class="note" style="display:block">${x[2]}</span></span>${f.t===k?ic('check',18):''}</button>`).join('')}
     <div class="card"><div class="grid2"><label>${L('من الجزء','From juz')}<select class="field" data-ka>${[...Array(30)].map((_,i)=>`<option ${f.a===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label><label>${L('إلى الجزء','To juz')}<select class="field" data-kb>${[...Array(30)].map((_,i)=>`<option ${f.b===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label></div>
     <label class="between" style="min-height:44px;margin-top:8px"><span><b>${L('ختمة رمضان','Ramadan Khatmah')}</b></span><input type="checkbox" data-kram ${f.ramadan?'checked':''} style="width:22px;height:22px;accent-color:var(--accent)"></label>
     ${f.ramadan?`<div class="seg" style="margin:6px 0 10px"><button type="button" data-krp="strict" class="${f.ramPace==='strict'?'on':''}">${L('ثابت: جزء يوميًا','Strict: 1 juz/day')}</button><button type="button" data-krp="weekly" class="${f.ramPace==='weekly'?'on':''}">${L('مرن: أسبوعي دون تراكم','Flexible: skip without pressure')}</button></div>`:''}
     <div class="eyebrow" style="margin:10px 0 6px">${L('نهاية الورد عند','End daily portion at')}</div>
     <div class="chips" style="flex-wrap:wrap;margin-bottom:10px">${[['hizb',L('حزب','Hizb')],['juz',L('جزء','Juz')],['surah',L('سورة','Surah')],['none',L('صفحات محددة','Exact pages')]].map(([bk,bl])=>`<button type="button" class="chip ${f.bound===bk?'on':''}" data-kbd="${bk}">${bl}</button>`).join('')}</div>
     <div class="seg" style="margin:12px 0"><button data-km="d" class="${f.m==='d'?'on':''}">${L('بعدد الأيام','By days')}</button><button data-km="p" class="${f.m==='p'?'on':''}">${L('بصفحات اليوم','By pages a day')}</button></div><input class="field" type="number" min="1" max="${f.m==='d'?3650:604}" data-kv value="${f.m==='d'?f.d:f.per}">
     <p class="note" data-kx style="margin-top:8px">${L(`${num(pages)} صفحة: نحو ${num(per)} في اليوم لمدة ${num(days)} يومًا`,`${pages} pages: about ${per} a day for ${days} days`)}</p>
     <label style="display:block;margin-top:10px">${L('تذكير يومي مشروط (فقط إن لم يُقرأ الورد)','Conditional daily reminder (only if unread)')}<select class="field" data-kr><option value="">${L('بلا تذكير','None')}</option>${P5.map(x=>`<option value="${x}" ${f.rem===x?'selected':''}>${L('بعد','After')} ${T(x)}</option>`).join('')}</select></label></div><button class="btn w" data-kok>${L('ابدأ الخطة','Start the plan')}</button></div>`;
    el.onchange=e=>{ const d=e.target.dataset; if('ka' in d){ f.a=+e.target.value; f.b=Math.max(f.a,f.b); } else if('kb' in d){ f.b=+e.target.value; f.a=Math.min(f.a,f.b); } else if('kv' in d) f[f.m==='d'?'d':'per']=Math.max(1,+e.target.value||1); else if('kr' in d) f.rem=e.target.value; else if('kram' in d){ f.ramadan=e.target.checked; if(f.ramadan){ f.d=30; f.bound=f.ramPace==='strict'?'juz':'hizb'; } } else return; SCREENS.khplans(el,p); };
    el.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset; if(d.kt){ f.t=d.kt; return SCREENS.khplans(el,p); } if(d.km){ f.m=d.km; return SCREENS.khplans(el,p); } if(d.kbd){ f.bound=d.kbd; return SCREENS.khplans(el,p); } if(d.krp){ f.ramPace=d.krp; f.bound=d.krp==='strict'?'juz':'hizb'; return SCREENS.khplans(el,p); }
      if('kok' in d){ const id=Date.now().toString(36), k={id,t:f.t,a:JUZP(f.a),b:f.b===30?604:JUZP(f.b+1)-1,done:0,log:{},mix:{},exc:{},bound:f.bound||'hizb',ramadan:!!f.ramadan,ramPace:f.ramadan?(f.ramPace||'strict'):null,at:Date.now(),lastAt:Date.now()}; if(f.m==='d') k.end=khDayStart(t)+f.d*864e5; else k.per=f.per; K.unshift(k); if(f.rem) (S.rems=S.rems||[]).push({id:'kp'+id,kpId:id,cond:'unread',t:X[f.t][0]+': '+L('ورد اليوم','today’s portion'),ref:f.rem,dir:'after',min:15,days:'all',on:true}); el._k=null; el.onchange=null; save(); if(f.rem) try{ scheduleAlerts(); }catch(x){} go('khplans',{}); } }; return; }
  el.onchange=null; el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('خطط الختمة','Khatmah plans'),L('تلاوة وحفظ ومراجعة وتدبّر واستماع','Recite, memorise, review, reflect and listen'))}${K.filter(k=>!k.fin).map(k=>{ const x=X[k.t], pc=Math.round((k.done||0)/kpTot(k)*100), w=khWirdInfo(k), mixLine=khCreditMixLine(w.mixToday); return `<div class="card noshx"><div class="between"><div class="row" style="gap:10px"><span style="color:var(--accent)">${ic(x[1],24)}</span><div><b>${x[0]}${k.ramadan?' · '+L('رمضان','Ramadan'):''}</b><div class="note">${L('ص ','p. ')}${num(k.a)}–${num(k.b)} · ${num(pc)}%${k.bound&&k.bound!=='none'?' · '+L({juz:'نهاية جزء',hizb:'نهاية حزب',surah:'نهاية سورة'}[k.bound]||'',{juz:'juz end',hizb:'hizb end',surah:'surah end'}[k.bound]||''):''}</div></div></div><button class="ib" data-kq="${k.id}" aria-label="${L('خيارات الخطة','Plan options')}">${ic('more',18)}</button></div><div style="height:8px;background:var(--line);border-radius:6px;margin:10px 0"><i style="display:block;height:100%;width:${pc}%;background:var(--accent);border-radius:6px"></i></div>${k.off?`<p class="note">${L('متوقفة مؤقتًا','Paused')}</p>`:`<p class="note"><b>${esc(w.startLbl)} – ${esc(w.endLbl)}</b> · ${L('ص','p.')} ${num(w.startPg)}${w.endPg>w.startPg?'–'+num(w.endPg):''}${w.boundaryLbl?' ('+esc(w.boundaryLbl)+')':''}</p>${mixLine?`<p class="note" style="margin-top:2px">${esc(mixLine)}</p>`:''}<div class="grid2" style="margin-top:8px"><button class="btn" data-kg="${k.id}">${w.status==='partial'?L('تابع','Continue'):L('ابدأ','Open')}</button><button class="btn s2" data-kd="${k.id}">${ic('check',16)} ${L(`أتممت ${num(w.pages)}`,`Done ${w.pages}`)}</button></div><div class="grid2" style="margin-top:6px"><button class="btn s2 sm" data-kpap="${k.id}" style="min-height:44px">${L('ورقي / الموضع','Paper / position')}</button><button class="btn s2 sm" data-kmer="${k.id}" style="min-height:44px">${L('تعديل الوتيرة','Adjust pace')}</button></div>`}</div>`; }).join('')||`<div class="card">${Object.values(X).map(x=>`<div class="row" style="gap:12px;min-height:52px"><span style="color:var(--accent)">${ic(x[1],22)}</span><span><b>${x[0]}</b><span class="note" style="display:block">${x[2]}</span></span></div>`).join('')}</div>`}
   <button class="btn w" data-goto="khplans" data-p='{"n":1}'>＋ ${L('خطة جديدة','New plan')}</button><div class="grid2" style="margin-top:8px"><button class="btn s2" data-goto="fawasil">${ic('bookmark',16)} ${L('الفواصل','Fawasil')}</button><button class="btn s2" data-goto="khatmah">${L('الختمة الحالية','My original khatmah')}</button></div>${K.some(k=>k.fin)?`<div class="eyebrow" style="margin:16px 4px 8px">${L('اكتملت','Completed')}</div>${K.filter(k=>k.fin).map(k=>`<div class="card between"><b>${X[k.t][0]}</b><span class="note">${new Date(k.fin).toLocaleDateString(LOC())}</span></div>`).join('')}`:''}<p class="note" style="margin-top:10px">${L('إن غبت يومًا يمكنك تعديل الوتيرة برفق دون تراكم.','If you skip a day, adjust your pace gently with no pressure.')}</p></div>`;
  const by=id=>K.find(k=>k.id===id); el.onclick=async e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
    if(d.kg){ const k=by(d.kg), pg=kpNext(k); if(k.t==='read') return go('printed',{page:pg,copy:'new',pack:'hafs-printed'}); if(k.t==='rev') return go('recall',{pg}); if(k.t==='lis'){ await ensureQuran(); await meta(); k.goal=k.log[t]?k.goal:kpPortion(k); const [ls,lv]=khPos(k); return mpStartFrom(ls,lv,null,null,{cont:'plan',force:1}); } await ensureQuran(); await meta(); const v=pageVerses(pg); if(!v.length) return; const [s,a]=v[0]; if(k.t==='tad') return go('itafsir',{s,v:a}); const m=v.filter(x=>x[0]===s); return go('playlist',{s,a,b:m[m.length-1][1],ra:3,gap:-1}); }
    if(d.kd) return khCompleteWird(by(d.kd),()=>SCREENS.khplans(el,p));
    if(d.kpap) return khPaperSheet(by(d.kpap),()=>SCREENS.khplans(el,p));
    if(d.kmer) return khMercySheet(by(d.kmer),()=>SCREENS.khplans(el,p));
    if(d.kq){ const k=by(d.kq), w=sheet(X[k.t][0],`<div class="eyebrow" style="margin-bottom:6px">${L('نهاية الورد عند','End portion at')}</div><div class="chips" style="flex-wrap:wrap;margin-bottom:10px">${[['hizb',L('حزب','Hizb')],['juz',L('جزء','Juz')],['surah',L('سورة','Surah')],['none',L('صفحات محددة','Exact pages')]].map(([bk,bl])=>`<button type="button" class="chip ${(k.bound||'none')===bk?'on':''}" data-zbd="${bk}">${bl}</button>`).join('')}</div>${k.ramadan?`<div class="eyebrow" style="margin-bottom:6px">${L('وتيرة رمضان','Ramadan pace')}</div><div class="seg" style="margin-bottom:10px"><button type="button" class="${k.ramPace==='strict'?'on':''}" data-zrp="strict">${L('جزء يوميًا','1 juz/day')}</button><button type="button" class="${k.ramPace==='weekly'?'on':''}" data-zrp="weekly">${L('مرن أسبوعيًا','Flexible weekly')}</button></div><button type="button" class="btn s2 w" data-z="r29" style="margin-bottom:8px">${L('إعادة جدولة ٢٩ يومًا','29-day re-plan')}</button>`:''}<button type="button" class="btn s2 w" data-z="mercy" style="margin-bottom:8px">${L('تعديل الوتيرة برفق','Adjust pace gently')}</button><button type="button" class="btn s2 w" data-z="off">${k.off?L('استئناف','Resume'):L('إيقاف مؤقت','Pause')}</button><button type="button" class="btn s2 w" data-z="del" style="margin-top:8px">${L('حذف الخطة','Delete the plan')}</button>`);
      w.addEventListener('click',x=>{ const bd=x.target.closest('[data-zbd]'); if(bd){ k.bound=bd.dataset.zbd; khSavePlan(k); w.close(); return render(); } const rp=x.target.closest('[data-zrp]'); if(rp){ k.ramPace=rp.dataset.zrp; k.bound=k.ramPace==='strict'?'juz':'hizb'; khSavePlan(k); w.close(); return render(); } const z=x.target.closest('[data-z]'); if(!z) return; if(z.dataset.z==='r29'){ w.close(); return khRamadan29Sheet(k,()=>render()); } if(z.dataset.z==='mercy'){ w.close(); return khMercySheet(k,()=>render()); } if(z.dataset.z==='off'){ if(k.off){ const pMs=k.pausedAt?Math.max(0,Date.now()-k.pausedAt):0; if(k.end&&pMs) k.end+=pMs; k.off=false; delete k.pausedAt; } else { k.off=true; k.pausedAt=Date.now(); } khSavePlan(k); w.close(); render(); } else { const i=K.indexOf(k), rs=S.rems||[], ri=rs.findIndex(r=>r.id==='kp'+k.id), rr=ri>=0?rs[ri]:null; K.splice(i,1); if(rr) rs.splice(ri,1); save(); w.close(); render(); undoBar(L('حُذفت الخطة','Plan deleted'),()=>{ K.splice(i,0,k); if(rr) rs.push(rr); save(); render(); },5000); } }); } }; };
const TG_STOP=new Set('what who when where why how which does do did is are was were the a an of in on to for and or about with from by can could should would will i my me we you your it its this that there say says said tell quran islam allah muslim deal dealing help helps feel feeling feels get getting know need want wants please give find show some any more very much people person thing things good best ما ماذا من متى اين كيف لماذا هل عن في على الى إلى هو هي هذا هذه التي الذي قال القران الاسلام الله ان أن او أو مع كل'.split(' '));
const TG_SYN={anxiety:['anxious','fear','distress','grief'],anxious:['fear','distress','grief'],sad:['grief','sorrow'],sadness:['grief','sorrow'],worried:['fear','distress'],angry:['anger'],parents:['parent','mother','father'],money:['wealth','spending'],debt:['loan','debts'],death:['die','dying'],forgive:['forgiveness','repentance'],sin:['sins','repentance'],patient:['patience'],marriage:['marry','wives','spouses'],kids:['children'],travel:['journey'],food:['eat','eating'],sleep:['sleeping'],sick:['illness','sickness'],illness:['sickness','sick'],القلق:['خوف','حزن','هم'],الحزن:['حزن','هم'],الوالدين:['والدين','ابوين'],المال:['مال','اموال','انفاق'],الدين:['دين','قرض'],الموت:['موت'],الغضب:['غضب'],الزواج:['زواج','نكاح'],المرض:['مرض','مريض']};
SCREENS.tguide=async(el,p={})=>{ if(p.q&&el._tq!==p.q){ el._tq=p.q; el._t={q:p.q}; } const st=el._t=el._t||{q:''}; await ensureQuran(); await ensureHisn().catch(()=>{}); if(cur.r!=='tguide') return;
  const EX=[L('الصبر','patience'),L('بر الوالدين','kindness to parents'),L('التوبة','repentance'),L('السفر','travel'),L('الغضب','anger'),L('الصدقة','charity')];
  el.innerHTML=`<div class="scr" style="padding-bottom:110px">${title(L('دليل طيبة','Tayiba Guide'),L('يدلّك على المصادر، ولا يفتي','Points you to sources; gives no rulings'))}<form data-tf class="row" style="gap:8px"><input class="field grow" type="search" data-tq dir="auto" value="${esc(st.q)}" placeholder="${L('عمّ تبحث؟','What are you looking for?')}" aria-label="${L('عمّ تبحث؟','What are you looking for?')}"><button class="btn">${L('ابحث','Find')}</button></form><div class="chips" style="flex-wrap:wrap;margin-top:10px">${EX.map(x=>`<button class="chip" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div><div data-tr aria-live="polite" style="margin-top:14px"><p class="note">${L('اكتب سؤالًا أو موضوعًا. تظهر لك آيات وأدعية وسنن بمصادرها، ولا يكتب التطبيق جوابًا من عنده.','Type a question or a topic. You get ayahs, du‘as and sunnahs with their sources; the app does not write an answer of its own.')}</p></div></div>`;
  const R=$('[data-tr]',el), nz=t=>stripA(String(t).toLowerCase()).replace(/[؟?.,!،؛:"'‘’“”()]/g,' ').replace(/\s+/g,' ').trim(); let run=0;
  const find=async q=>{ st.q=q; const my=++run, raw=nz(q); let w=raw.split(' ').filter(x=>x.length>1&&!TG_STOP.has(x)); if(!w.length){ R.innerHTML=`<p class="note">${L('اكتب كلمة أوضح.','Try a more specific word.')}</p>`; return; }
    if(/\b(suicid|kill myself|end my life|want to die|self.?harm|hurt myself)|انتحار|انتحر|اقتل نفسي|انهي حياتي|اؤذي نفسي/.test(raw)){ R.innerHTML=`<div class="card" style="border-color:var(--accent)"><b>${L('يهمّنا أن تكون بأمان الآن.','Your safety matters most right now.')}</b><p style="margin-top:8px;line-height:1.7">${L('ما تشعر به ثقيل، ولست مضطرًا لحمله وحدك. تواصل الآن مع شخص تثق به وابقَ معه، أو اتصل برقم الطوارئ في بلدك.','What you are carrying is heavy, and you do not have to carry it alone. Please contact someone you trust now and stay with them, or call your local emergency number.')}</p></div>`; return; }
    R.innerHTML=`<p class="note">${T('loading')}</p>`; const ar=x=>/[\u0621-\u064A]/.test(x), bare=x=>ar(x)?x.replace(/^(وال|بال|فال|لل|ال)(?=..)/,''):x.replace(/(ing|ies|es|s)$/,''), W=w.map(x=>[bare(x),...(TG_SYN[x]||[]).map(y=>bare(nz(y)))]), tok=t=>nz(t).split(' ').map(bare), score=t=>{ const k=new Set(tok(t)); return W.reduce((a,g)=>a+(k.has(g[0])?2:g.slice(1).some(y=>k.has(y))?1:0),0); };
    let TP=[], TH={}; try{ TP=await qul('topics.json'); }catch(e){} try{ TH=await qget('meta/themes.json'); }catch(e){} if(my!==run) return;
    const need=W.length>1?3:1, tp=TP.map(t=>[score((t[0]||'')+' '+(t[1]||''))*10-tok(t[0]||'').length,t]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).filter((x,i,A)=>x[0]>=A[0][0]*.6).slice(0,5).map(x=>x[1]), th=[]; Object.keys(TH).forEach(s=>TH[s].forEach(x=>{ const c=score(x[2]); if(c>=need) th.push([c,+s,x]); })); th.sort((a,b)=>b[0]-a[0]);
    const seen=new Set(), ay=[]; const own=k=>{ const [s,v]=k.split(':').map(Number), a=D[s-1]&&D[s-1][4][v-1]; if(!a) return 0; const x=' '+arForms(a[0]).join(' ')+' ', e=tok(a[1]); return W.reduce((n,g)=>n+(g.some(y=>ar(y)?y.length>2&&x.includes(y):e.includes(y))?1:0),0); }; tp.slice(0,3).forEach(t=>{ const all=t[2].map((k,i)=>[own(k),i,k]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]), hit=all.filter(x=>x[0]>0); (hit.length>1?hit:all).slice(0,4).map(x=>x[2]).forEach(k=>{ if(!seen.has(k)){ seen.add(k); ay.push([k,t[1]&&rtl()?t[1]:t[0]]); } }); });
    const hs=H.map((c,i)=>[score(c.en+' '+c.ar),i]).filter(x=>x[0]>=Math.min(2,need)).sort((a,b)=>b[0]-a[0]).slice(0,5), su=SUNNAHS.map(x=>[score(x[1]),x]).filter(x=>x[0]>=Math.min(2,need)).sort((a,b)=>b[0]-a[0]).slice(0,5), rule=/\b(allowed|permissible|haram|halal|ruling|fatwa|must i|obligatory|sinful)\b|حكم|يجوز|حرام|حلال|فتوى|واجب|اثم/.test(raw), hd=t=>`<div class="eyebrow" style="margin:18px 4px 8px">${t}</div>`;
    R.innerHTML=(rule?`<div class="card" style="border-color:var(--accent)"><b>${L('هذا سؤال عن حكم شرعي.','This asks for a ruling.')}</b><p class="note" style="margin-top:6px">${L('الدليل لا يفتي. اعرض سؤالك وظروفك على عالم مؤهل أو جهة الإفتاء في بلدك. ما يلي للقراءة فقط.','The guide does not give rulings. Take your question and situation to a qualified scholar or your country’s fatwa authority. What follows is for reading only.')}</p></div>`:'')
      +(ay.length?hd(L('آيات','Ayahs'))+ay.slice(0,8).map(([k,t])=>{ const [s,v]=k.split(':').map(Number); return `<button class="card" data-goto="qtafsir" data-p='{"s":${s},"v":${v}}' style="width:100%;text-align:start"><span class="tag">${esc(D[s-1][rtl()?0:1])} ${num(s)}:${num(v)}</span> <span class="note">${esc(t)}</span><p class="ar" style="font-size:20px;line-height:1.9;margin-top:6px">${esc(ayT(k))}</p>${!ENT()?'':`<p class="note" ${trAttr()}>${esc(trT(s,v))}</p>`}</button>`; }).join(''):'')
      +(th.length?hd(L('مقاطع في موضوعك (بالإنجليزية)','Passages on this subject'))+th.slice(0,5).map(([c,s,x])=>`<button class="card between" data-goto="reader" data-p='{"s":${s},"v":${x[0]}}' style="width:100%;text-align:start"><span dir="ltr">${esc(x[2])}</span><span class="tag">${num(s)}:${num(x[0])}–${num(x[1])}</span></button>`).join(''):'')
      +(hs.length?hd(L('أدعية من حصن المسلم','Du‘as from Hisn al-Muslim'))+hs.map(([c,i])=>`<button class="card between" data-goto="adhkar" data-p='{"c":${i}}' style="width:100%;text-align:start"><b>${esc(rtl()?H[i].ar:H[i].en)}</b><span class="tag">${num(H[i].i.length)}</span></button>`).join(''):'')
      +(su.length?hd(L('سنن من الدرر السنية','Sunnahs from Dorar al-Saniyya'))+su.map(([c,x])=>`<div class="card"><b>${x[1]}</b><div class="note">${x[2]} · <a href="${x[3]}" target="_blank" rel="noopener">${L('الدليل','Evidence')}</a></div></div>`).join(''):'');
    if(!ay.length&&!th.length&&!hs.length&&!su.length) R.innerHTML+=`<div class="card note">${L('لم أجد مصدرًا مناسبًا لهذا. جرّب كلمة واحدة، أو ابحث في نص القرآن.','I found no matching source. Try a single word, or search the Qur’an text.')}<button class="btn s2 w" data-goto="qsearch" style="margin-top:8px">${L('بحث متقدم في القرآن','Advanced Qur’an search')}</button></div>`; else R.insertAdjacentHTML('beforeend',`<p class="note" style="margin-top:12px">${L('النتائج مطابقة كلمات لموضوعات QUL وفهارس التطبيق، وقد لا تناسب سؤالك كلها. اقرأ الآية في سياقها وتفسيرها.','Results are word matches against QUL topics and the app’s indexes, so some may not fit your question. Read each ayah in context and with its tafsir.')}</p>`); };
  $('[data-tf]',el).onsubmit=e=>{ e.preventDefault(); find($('[data-tq]',el).value); }; el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ $('[data-tq]',el).value=b.dataset.ex; find(b.dataset.ex); }); if(st.q) find(st.q); };
SCREENS.tinygoal=el=>{ const g=tinyGoalAdapt(); el.innerHTML=`<div class="scr">${title(L('هدف يومي صغير','Tiny daily goal'))}<div class="card"><label class="set-row"><span class="grow"><b>${L('تفعيل الهدف الصغير','Enable tiny goal')}</b></span><input type="checkbox" data-tg-on ${g.on?'checked':''} style="width:24px;height:24px;accent-color:var(--accent)"></label>
  <label class="set-row"><span class="grow"><b>${L('الوحدة','Target unit')}</b></span><select class="field" data-tg-unit style="max-width:140px"><option value="ayah" ${g.unit==='ayah'?'selected':''}>${L('آيات','ayahs')}</option><option value="min" ${g.unit==='min'?'selected':''}>${L('دقائق','min')}</option></select></label>
  <label class="set-row"><span class="grow"><b>${L('المقدار','Amount')}</b></span><input class="field" type="number" min="1" max="10" data-tg-num value="${g.target}" style="max-width:96px"></label>
  <p class="note" style="margin-top:10px">${L('يتكيّف بلطف: ينقص بعد يومين فائتين (أدنى ١) ويزيد بعد ٣ أيام مكتملة (أقصى ١٠).','Adapts gently down after 2 missed days and up after 3 done days.')}</p>
  <p class="note">${L('محفوظ محلياً. بلا ضغط.','Saved locally. No streaks, no pressure.')}</p></div></div>`;
  const on=el.querySelector('[data-tg-on]'), un=el.querySelector('[data-tg-unit]'), nm=el.querySelector('[data-tg-num]');
  if(on) on.onchange=()=>{ g.on=on.checked; save(); toast(T('saved')); };
  if(un) un.onchange=()=>{ g.unit=un.value==='min'?'min':'ayah'; save(); toast(T('saved')); };
  if(nm) nm.onchange=()=>{ g.target=Math.max(1,Math.min(10,+nm.value||1)); save(); toast(T('saved')); }; };
SCREENS.flow=(el,q={})=>{
  if(window.__flowIv){ clearInterval(window.__flowIv); window.__flowIv=0; }
  const buildSteps=dur=>{
    const ct=contTarget(), sg=flowTimeSuggest();
    const isEve=sg.key==='evening', isMorn=sg.key==='morning', isNight=sg.key==='night';
    const adhTitle=isEve?T('evening'):isMorn?T('morning'):T('adhkar');
    const adhParams=(isEve||isMorn)?{c:0,tod:isEve?'e':'m'}:{};
    const qStep=min=>({
      id:'quran',
      min,
      title:`${T('cont')} · ${ct.sNameRaw}`,
      sub:ct.posLabel+(ct.vwLbl?' · '+ct.vwLbl:''),
      route:ct.route,
      params:ct.params,
      status:'pending'
    });
    if(dur===2) return [
      qStep(1),
      {id:'dhikr',min:1,title:(isMorn||isEve)?adhTitle:T('ist'),sub:L('ذكر هادئ يناسب وقتك الآن','Calm remembrance for this moment'),route:(isMorn||isEve)?'adhkar':'athar',params:(isMorn||isEve)?adhParams:{},status:'pending'}
    ];
    if(dur===5) return [
      qStep(3),
      {id:'adhkar',min:1,title:adhTitle,sub:L('من حصن المسلم','From Hisn al-Muslim'),route:'adhkar',params:adhParams,status:'pending'},
      {id:'tasbih',min:1,title:`${T('tasbih')} / ${T('ist')}`,sub:L('تسبيح واستغفار بهدوء','Gentle tasbih and istighfar'),route:'tasbih',params:{},status:'pending'}
    ];
    if(dur===10) return [
      qStep(5),
      {id:'adhkar',min:2,title:adhTitle,sub:L('من حصن المسلم','From Hisn al-Muslim'),route:'adhkar',params:adhParams,status:'pending'},
      {id:'tasbih',min:2,title:T('tasbih'),sub:L('ورد التسبيح','Tasbih routine'),route:'tasbih',params:{},status:'pending'},
      {id:'reflect',min:1,title:isNight?T('mh_t'):T('jr_title'),sub:L('اختياري — خاطرة أو دعاء خاص','Optional — private note or reflection'),route:isNight?'reflect':'journal',params:{},optional:true,status:'pending'}
    ];
    const dueN=(typeof hzDue==='function')?hzDue().length:0;
    return [
      qStep(10),
      {id:'review',min:3,title:dueN?T('review'):T('quran'),sub:dueN?T('rv_due',{n:num(dueN)}):L('تصفّح السور أو العلامات','Browse surahs or bookmarks'),route:dueN?'review':'quran',params:{},status:'pending'},
      {id:'adhkar',min:3,title:adhTitle,sub:L('من حصن المسلم','From Hisn al-Muslim'),route:'adhkar',params:adhParams,status:'pending'},
      {id:'tasbih',min:2,title:`${T('tasbih')} · ${T('ist')}`,sub:L('ذكر هادئ بلا استعجال','Unhurried remembrance'),route:'tasbih',params:{},status:'pending'},
      {id:'journal',min:2,title:isNight?T('mh_t'):T('jr_title'),sub:L('اختياري — على جهازك فقط','Optional — private on this device'),route:isNight?'reflect':'journal',params:{},optional:true,status:'pending'}
    ];
  };

  const cfg=flowRead();
  const reqDur=[2,5,10,20].includes(+(q&&q.m))?+(q.m):0;
  const startSession=dur=>{
    cfg.lastDur=dur;
    cfg.session={dur,startedAt:Date.now(),elapsedSec:0,running:false,finished:false,steps:buildSteps(dur)};
    flowWrite(cfg);
  };
  if(reqDur){
    if(!cfg.session||cfg.session.dur!==reqDur||cfg.session.finished){
      startSession(reqDur);
    }else{
      cfg.lastDur=reqDur;
      flowWrite(cfg);
    }
  }else if(!cfg.session){
    startSession(cfg.lastDur||5);
  }

  const refreshStepsMeta=()=>{
    if(!cfg.session) return;
    const fresh=buildSteps(cfg.session.dur);
    cfg.session.steps=fresh.map((f,i)=>{
      const old=cfg.session.steps.find(x=>x.id===f.id)||cfg.session.steps[i];
      return Object.assign({},f,{status:(old&&['pending','done','skipped'].includes(old.status))?old.status:'pending'});
    });
  };
  if(!(D&&D.length)){
    ensureQuran().then(()=>{ if(cur.r==='flow'&&el.isConnected){ refreshStepsMeta(); flowWrite(cfg); draw(); } }).catch(()=>{});
  }else{
    refreshStepsMeta();
  }

  const fmtSec=sec=>{
    const s=Math.max(0,sec|0), m=Math.floor(s/60), r=s%60;
    return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`;
  };

  const syncTimer=()=>{
    if(window.__flowIv){ clearInterval(window.__flowIv); window.__flowIv=0; }
    if(cfg.session&&cfg.session.running&&!cfg.session.finished){
      window.__flowIv=setInterval(()=>{
        if(!el.isConnected||cur.r!=='flow'||!cfg.session||!cfg.session.running){
          clearInterval(window.__flowIv); window.__flowIv=0; return;
        }
        cfg.session.elapsedSec=(cfg.session.elapsedSec||0)+1;
        flowWrite(cfg);
        const tmEl=$('[data-fl-clock]',el);
        if(tmEl) tmEl.textContent=fmtSec(cfg.session.elapsedSec);
      },1000);
    }
  };

  const checkAllHandled=()=>{
    if(!cfg.session) return;
    if(cfg.session.steps.length&&cfg.session.steps.every(s=>s.status==='done'||s.status==='skipped')){
      cfg.session.finished=true;
      cfg.session.running=false;
    }
  };

  const draw=()=>{
    refreshStepsMeta();
    const ss=cfg.session;
    const dur=ss?ss.dur:(cfg.lastDur||5);
    const sg=flowTimeSuggest(), ct=contTarget();
    const nextIdx=ss&&!ss.finished?ss.steps.findIndex(s=>s.status==='pending'):-1;

    el.innerHTML=`<div class="scr" style="padding-bottom:120px">
      ${title(L('أثر فلو','ATHAR Flow'),L('خطوات هادئة على قدر وقتك — بلا نقاط ولا سلاسل ولا ضغط','Gentle steps sized to your time — no scores, no streaks, no pressure'))}
      <div class="card note" style="padding:10px 14px;margin:0 0 10px">
        ${L('مقترح محلي من موضع تلاوتك والوقت الحالي','Local suggestion from your reading place & current time')}: <b>${esc(ct.sNameRaw)} (${esc(ct.posLabel)})</b> · <b>${esc(sg.label)}</b>
      </div>

      <div class="card">
        <div class="eyebrow">${L('اختر المدة','Choose duration')}</div>
        <div class="chips" role="radiogroup" aria-label="${L('اختر مدة الجلسة','Choose session duration')}" style="gap:8px;margin-top:8px;flex-wrap:wrap">
          ${[2,5,10,20].map(m=>`<button type="button" role="radio" aria-checked="${dur===m}" class="chip ${dur===m?'on':''}" data-fl-dur="${m}" style="min-height:44px;flex:1 1 auto;justify-content:center">${num(m)} ${L('دقائق','min')}</button>`).join('')}
        </div>
      </div>

      ${ss?`
        <div class="card" aria-live="polite">
          <div class="between" style="gap:10px;flex-wrap:wrap">
            <div>
              <div class="eyebrow">${L('مؤقت استرشادي (للعرض فقط)','Gentle timer (display only)')}</div>
              <div style="font-size:26px;font-weight:700;font-variant-numeric:tabular-nums;margin-top:2px" data-fl-clock>${fmtSec(ss.elapsedSec||0)}</div>
              <div class="note" style="font-size:13px">${L('لا يقفل الخطوات أبداً ولا يحتسب تلقائياً.','Never locks steps or auto-counts.')}</div>
            </div>
            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="btn s2 sm" data-fl-tplay style="min-height:44px">${ss.running?L('إيقاف مؤقت','Pause'):T('start')}</button>
              <button type="button" class="btn s2 sm" data-fl-treset style="min-height:44px">${T('reset')}</button>
            </div>
          </div>
        </div>

        ${ss.finished?`
          <div class="card" data-fl-finished style="border:1px solid var(--accent);text-align:center;padding:22px 16px">
            <div class="eyebrow">${L('اكتملت الجلسة بهدوء','Session complete')}</div>
            <p style="font-size:16px;font-weight:700;margin:8px 0">${L('تقبّل الله وبارك في وقتك.','May Allah accept and bring calm to your time.')}</p>
            <p class="note" style="margin-bottom:14px">${L('بلا نقاط ولا تقييم — ارجع متى تيسّر لك.','No score and no streak — return whenever you wish.')}</p>
            <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap">
              <button type="button" class="btn sm" data-fl-restart style="min-height:44px">${L('بدء جلسة جديدة','Restart session')}</button>
              <button type="button" class="btn s2 sm" data-goto="today" style="min-height:44px">${T('today')}</button>
            </div>
          </div>
        `:''}

        <div data-fl-steps>
          ${ss.steps.map((st,idx)=>{
            const isNext=idx===nextIdx;
            const stBadge=st.status==='done'?L('✓ مكتمل','✓ Done'):st.status==='skipped'?L('متخطّى','Skipped'):isNext?L('الخطوة التالية','Next step'):'';
            return `<div class="card" data-fl-step="${esc(st.id)}" data-status="${st.status}" style="${isNext?'border:1px solid var(--accent);':''}${st.status!=='pending'?'opacity:.78;':''}">
              <div class="between" style="gap:8px;align-items:flex-start;flex-wrap:wrap">
                <div class="grow">
                  <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
                    <b>${num(idx+1)}. ${esc(st.title)}</b>
                    <span class="chip" style="min-height:26px;padding:2px 8px;font-size:13px">${num(st.min)} ${L('د','min')}</span>
                    ${stBadge?`<span class="note" style="font-weight:700;color:var(--accent)">${esc(stBadge)}</span>`:''}
                  </div>
                  <div class="note" style="margin-top:4px">${esc(st.sub||'')}</div>
                </div>
              </div>
              <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
                <button type="button" class="btn ${isNext?'':'s2'} sm" data-fl-open="${idx}" style="min-height:44px">${L('افتح','Open')}</button>
                <button type="button" class="btn s2 sm" data-fl-done="${idx}" aria-pressed="${st.status==='done'}" style="min-height:44px">${st.status==='done'?L('تراجع','Undo'):L('تم','Mark done')}</button>
                <button type="button" class="btn s2 sm" data-fl-skip="${idx}" aria-pressed="${st.status==='skipped'}" style="min-height:44px">${T('qs_skip')}</button>
              </div>
            </div>`;
          }).join('')}
        </div>

        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          ${!ss.finished?`<button type="button" class="btn s2 sm" data-fl-finish style="min-height:44px">${L('إنهاء بهدوء','Finish calmly')}</button>`:''}
          <button type="button" class="btn s2 sm" data-fl-restart style="min-height:44px">${L('إعادة البدء','Restart')}</button>
          <button type="button" class="btn s2 sm" data-fl-abandon style="min-height:44px">${L('مغادرة الجلسة (بلا تبعات)','Leave session (no penalty)')}</button>
        </div>
      `:''}
    </div>`;

    syncTimer();

    el.onclick=e=>{
      const hit=sel=>e.target.closest(sel);
      let b;
      if(b=hit('[data-fl-dur]')){
        const d=+b.dataset.flDur;
        if([2,5,10,20].includes(d)){
          startSession(d);
          try{ history.replaceState({r:'flow',p:{m:d},n:hist.length},'','#flow/'+d); cur.p={m:d}; }catch(_){}
          draw();
        }
        return;
      }
      if(hit('[data-fl-tplay]')){
        if(!cfg.session) return;
        cfg.session.running=!cfg.session.running;
        flowWrite(cfg); draw(); return;
      }
      if(hit('[data-fl-treset]')){
        if(!cfg.session) return;
        cfg.session.elapsedSec=0; cfg.session.running=false;
        flowWrite(cfg); draw(); return;
      }
      if(b=hit('[data-fl-open]')){
        const st=cfg.session&&cfg.session.steps[+b.dataset.flOpen];
        if(!st) return;
        if(cfg.session.running){ cfg.session.running=false; }
        flowWrite(cfg);
        go(st.route,st.params||{});
        return;
      }
      if(b=hit('[data-fl-done]')){
        const st=cfg.session&&cfg.session.steps[+b.dataset.flDone];
        if(!st) return;
        st.status=st.status==='done'?'pending':'done';
        if(st.status==='pending') cfg.session.finished=false;
        checkAllHandled();
        flowWrite(cfg); draw(); return;
      }
      if(b=hit('[data-fl-skip]')){
        const st=cfg.session&&cfg.session.steps[+b.dataset.flSkip];
        if(!st) return;
        st.status=st.status==='skipped'?'pending':'skipped';
        if(st.status==='pending') cfg.session.finished=false;
        checkAllHandled();
        flowWrite(cfg); draw(); return;
      }
      if(hit('[data-fl-finish]')){
        if(!cfg.session) return;
        cfg.session.finished=true; cfg.session.running=false;
        flowWrite(cfg); draw(); return;
      }
      if(hit('[data-fl-restart]')){
        const d=(cfg.session&&cfg.session.dur)||cfg.lastDur||5;
        startSession(d); draw();
        toast(L('بدأت جلسة جديدة بهدوء','Session restarted calmly')); return;
      }
      if(hit('[data-fl-abandon]')){
        if(window.__flowIv){ clearInterval(window.__flowIv); window.__flowIv=0; }
        cfg.session=null;
        flowWrite(cfg);
        toast(L('غادرت الجلسة بهدوء — بلا أي تبعات','Left session calmly — no penalty'));
        go('today',{}); return;
      }
    };
  };
  draw();
};
function gkhInit(){
  const g=S.gkh=S.gkh||{boards:[],curId:'',who:''};
  if(!Array.isArray(g.boards)) g.boards=[];
  const tk=dayKey();
  g.boards=g.boards.filter(b=>b&&!(b.autoDel&&b.autoDel<=tk));
  if(g.curId&&!g.boards.some(b=>b.id===g.curId)) g.curId=g.boards[0]?g.boards[0].id:'';
  if(!g.curId&&g.boards[0]) g.curId=g.boards[0].id;
  return g;
}
function gkhUnitLbl(u,i){
  if(u==='hizb') return L('الحزب ','Hizb ')+num(i);
  if(u==='quarter') return L('الربع ','Quarter ')+num(i);
  const a=JUZP(i), b=i<30?JUZP(i+1)-1:604;
  return L('الجزء ','Juz ')+num(i)+' ('+L('ص','p.')+' '+num(a)+'–'+num(b)+')';
}
function gkhSummaryText(b){
  const total=b.total||30, slots=b.slots||{};
  const done=[], pend=[], open=[];
  for(let i=1;i<=total;i++){ const sl=slots[i]; if(!sl) open.push(i); else if(sl.done) done.push(i); else pend.push(i+' ('+sl.by+')'); }
  const head=`${b.name} — ${done.length}/${total} ${L('مكتمل','done')}`;
  const pLine=pend.length?`${L('قيد القراءة بلطف: ','In progress gently: ')}${pend.slice(0,12).join(', ')}${pend.length>12?'…':''}`:'';
  const oLine=open.length?`${L('متاح للحجز: ','Open to claim: ')}${open.slice(0,12).join(', ')}${open.length>12?'…':''}`:'';
  return [head,pLine,oLine,L('لا ضغط ولا لوم — شارك التحديث برفق.','No pressure, no shame — gentle reminder.')].filter(Boolean).join('\n');
}
function gkhSanitizeImport(raw){
  const obj=JSON.parse(raw);
  if(!obj||obj.type!=='athar-gkh'||!obj.board||typeof obj.board!=='object') throw new Error('bad');
  const sb=obj.board;
  const unit=['juz','hizb','quarter'].includes(sb.unit)?sb.unit:'juz';
  const total=unit==='quarter'?120:unit==='hizb'?60:30;
  const clean={
    id:String(sb.id||('gk'+Date.now().toString(36))).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40)||('gk'+Date.now().toString(36)),
    name:String(sb.name||L('لوحة ختمة','Khatmah Board')).slice(0,80),
    niyyah:String(sb.niyyah||'').slice(0,200),
    unit, total,
    autoDel:/^\d{4}-\d{2}-\d{2}$/.test(String(sb.autoDel||''))?String(sb.autoDel):'',
    createdAt:+sb.createdAt||Date.now(),
    slots:{}
  };
  if(sb.slots&&typeof sb.slots==='object'){
    for(const k of Object.keys(sb.slots)){
      if(_BAD_KEYS.has(k)) continue;
      const idx=parseInt(k,10);
      if(!(idx>=1&&idx<=total)) continue;
      const v=sb.slots[k];
      if(!v||typeof v!=='object') continue;
      const by=String(v.by||'').trim().slice(0,60);
      if(!by) continue;
      clean.slots[idx]={by,done:!!v.done,at:+v.at||Date.now(),...(v.ext?{ext:true}:{})};
    }
  }
  return clean;
}
SCREENS.gkhatmah=(el)=>{
  const g=gkhInit();
  const flt=el._gkFlt=el._gkFlt||'all';
  let delConfirm=!!el._gkDelAsk;
  const draw=()=>{
    const b=g.boards.find(x=>x.id===g.curId)||null;
    const total=b?b.total:0, slots=b?(b.slots||{}):{};
    let doneN=0, claimN=0, nextOpen=0;
    if(b){ for(let i=1;i<=total;i++){ const sl=slots[i]; if(!sl){ if(!nextOpen) nextOpen=i; } else if(sl.done) doneN++; else claimN++; } }
    const sumTxt=b?gkhSummaryText(b):'';
    const waUrl=b?'https://wa.me/?text='+encodeURIComponent(sumTxt):'';
    const visible=[];
    if(b){ for(let i=1;i<=total;i++){ const sl=slots[i]; if(flt==='open'&&sl) continue; if(flt==='claimed'&&(!sl||sl.done)) continue; if(flt==='done'&&(!sl||!sl.done)) continue; visible.push(i); } }
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">
      ${title(L('ختمة جماعية','Group Khatmah'),L('خاصة على هذا الجهاز','Private on this device'))}
      <div class="card noshx" data-gk-honest style="border-color:var(--line);background:var(--soft)">
        <p class="note" style="margin:0">${L('هذه اللوحة على جهازك فقط ولا تحتاج حسابًا. شارك التقدّم مع المجموعة بنسخ الرسالة أو رمز اللوحة.','This board lives on your device and needs no account. Share progress with your group by copying the message or the board code.')}</p>
      </div>
      <div class="card" data-gk-create-card>
        <div class="eyebrow" style="margin-bottom:6px">${L('إنشاء لوحة محلية جديدة','Create local board')}</div>
        <input class="field" data-gk-new-name placeholder="${L('اسم اللوحة (مثال: ختمة العائلة)','Board name (e.g. Family Khatmah)')}" aria-label="${L('اسم اللوحة','Board name')}" style="margin-bottom:8px;min-height:44px">
        <input class="field" data-gk-new-niy placeholder="${L('نية خاصة','Private intention')}" aria-label="${L('نية خاصة','Private intention')}" style="margin-bottom:8px;min-height:44px">
        <div class="grid2" style="gap:8px;margin-bottom:8px">
          <select class="field" data-gk-new-unit aria-label="${L('التقسيم','Subdivision')}" style="min-height:44px"><option value="juz">${L('30 جزءًا','30 Juz')}</option><option value="hizb">${L('60 حزبًا','60 Hizb')}</option><option value="quarter">${L('120 ربعًا','120 Quarter-Juz')}</option></select>
          <input class="field" type="date" data-gk-new-del aria-label="${L('تاريخ الحذف التلقائي (اختياري)','Auto-delete date (optional)')}" style="min-height:44px">
        </div>
        <button type="button" class="btn w" data-gk-create style="min-height:44px">${L('إنشاء لوحة محلية','Create local board')}</button>
      </div>
      ${g.boards.length>1?`<div class="chips" style="flex-wrap:wrap;gap:6px;margin:8px 0">${g.boards.map(x=>`<button type="button" class="chip ${x.id===g.curId?'on':''}" data-gk-pick="${esc(x.id)}" style="min-height:40px">${esc(x.name)}</button>`).join('')}</div>`:''}
      ${b?`
      <div class="card" data-gk-board>
        <div class="between" style="gap:8px;flex-wrap:wrap"><b>${esc(b.name)}</b><span class="tag" data-gk-progress>${num(doneN)} / ${num(total)}</span></div>
        ${b.niyyah?`<p class="note" style="margin:4px 0 0">${L('نية خاصة','Private intention')}: ${esc(b.niyyah)}</p>`:''}
        <div style="height:8px;background:var(--line);border-radius:6px;margin:8px 0"><i style="display:block;height:100%;width:${Math.round(doneN/Math.max(1,total)*100)}%;background:var(--accent);border-radius:6px"></i></div>
        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
          <label class="note" style="flex:1;min-width:160px">${L('تاريخ الحذف التلقائي','Auto-delete date')}<input class="field" type="date" data-gk-autodel value="${esc(b.autoDel||'')}" style="margin-top:4px;min-height:42px"></label>
          ${delConfirm?`<button type="button" class="btn sm" data-gk-del-yes style="min-height:44px">${L('تأكيد الحذف','Confirm delete')}</button><button type="button" class="btn s2 sm" data-gk-del-no style="min-height:44px">${L('إلغاء','Cancel')}</button>`:`<button type="button" class="btn s2 sm" data-gk-del style="min-height:44px">${L('حذف اللوحة','Delete board')}</button>`}
        </div>
        <label class="note" style="display:block;margin-bottom:8px">${L('اسمك المحلي للحجز','Your local display name')}<input class="field" data-gk-who value="${esc(g.who||'')}" placeholder="${L('مثال: أمينة','e.g. Amina')}" style="margin-top:4px;min-height:44px"></label>
        ${nextOpen?`<button type="button" class="btn s2 w sm" data-gk-claim-next="${nextOpen}" style="min-height:44px;margin-bottom:8px">${L('التالي المقترح للحجز','Suggested next open')}: ${gkhUnitLbl(b.unit,nextOpen)}</button>`:`<p class="note">${L('جميع الأجزاء محجوزة أو مكتملة','All slots are claimed or done')}</p>`}
        <div class="card" style="background:var(--soft);margin:8px 0" data-gk-fair>
          <div class="eyebrow" style="margin-bottom:6px">${L('مساعد التوزيع العادل','Fair division helper')}</div>
          <div class="row" style="gap:6px;flex-wrap:wrap"><input class="field grow" data-gk-fair-in placeholder="${L('أسماء مفصولة بفاصلة أو عدد (مثل 3)','Comma-separated names or N (e.g. 3)')}" style="min-height:44px;min-width:160px"><button type="button" class="btn s2 sm" data-gk-fair-go style="min-height:44px">${L('توزيع عادل متوازن','Fair divide')}</button></div>
          ${el._gkFairOut?`<p class="note" data-gk-fair-out style="margin:6px 0 0">${esc(el._gkFairOut)}</p>`:''}
        </div>
        <div class="grid2" style="gap:6px;margin-bottom:8px">
          <button type="button" class="btn s2 sm" data-gk-rotate style="min-height:44px">${L('تدوير +١ للجولة القادمة','Rotate +1 for next round')}</button>
          <button type="button" class="btn s2 sm" data-gk-copy-msg style="min-height:44px">${L('نسخ رسالة لطيفة','Copy gentle update')}</button>
        </div>
        <a class="btn s2 w sm" href="${waUrl}" target="_blank" rel="noopener noreferrer" data-gk-wa style="min-height:44px;display:flex;align-items:center;justify-content:center;text-decoration:none">${L('مشاركة عبر واتساب (نص معدّ فقط)','Share via WhatsApp (prefilled text only)')} ↗</a>
      </div>
      <div class="chips" style="flex-wrap:wrap;gap:6px;margin:8px 0">${[['all',L('الكل','All')+' ('+num(total)+')'],['open',L('متاح','Open')+' ('+num(total-doneN-claimN)+')'],['claimed',L('محجوز','Claimed')+' ('+num(claimN)+')'],['done',L('مكتمل','Done')+' ('+num(doneN)+')']].map(([k,lb])=>`<button type="button" class="chip ${flt===k?'on':''}" data-gk-flt="${k}" style="min-height:40px">${lb}</button>`).join('')}</div>
      <div class="card" style="padding:4px 10px" data-gk-slots>
        ${visible.map(i=>{
          const sl=slots[i];
          const lbl=gkhUnitLbl(b.unit,i);
          if(!sl) return `<div class="between" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span class="grow" style="min-width:120px"><b>${lbl}</b></span><button type="button" class="btn s2 sm" data-gk-claim="${i}" style="min-height:40px">${L('حجز','Claim')}</button></div>`;
          if(sl.done) return `<div class="between" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span class="grow" style="min-width:120px"><b>✓ ${lbl}</b><span class="note" style="display:block">${esc(sl.by)}</span></span><button type="button" class="chip" data-gk-undo="${i}" style="min-height:40px">${L('تراجع','Undo')}</button></div>`;
          return `<div class="between" style="gap:6px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span class="grow" style="min-width:120px"><b>${lbl}</b><span class="note" style="display:block">${esc(sl.by)}${sl.ext?' · '+L('ممدّد برفق','Extended gently'):''}</span></span><span class="row" style="gap:4px;flex-wrap:wrap"><button type="button" class="btn sm" data-gk-done="${i}" style="min-height:40px">${L('تم','Done')}</button><button type="button" class="chip" data-gk-rescue="${i}" style="min-height:40px">${L('إنقاذ لطيف','Rescue gently')}</button><button type="button" class="chip" data-gk-rel="${i}" style="min-height:40px">${L('إلغاء الحجز','Release')}</button></span></div>`;
        }).join('')||`<p class="note" style="padding:10px 4px">${L('لا توجد أجزاء في هذا التصنيف.','No slots in this filter.')}</p>`}
      </div>`:`<div class="card note" data-gk-empty>${L('لا توجد لوحات بعد — أنشئ لوحة جديدة أو استورد رمز لوحة أدناه.','No boards yet — create a local board above or import a board code below.')}</div>`}
      <div class="card" data-gk-io style="margin-top:8px">
        <div class="eyebrow" style="margin-bottom:6px">${L('تصدير / استيراد رمز اللوحة (مشاركة يدوية)','Export / import board code (manual share)')}</div>
        <textarea class="field" data-gk-code rows="3" dir="ltr" placeholder="${L('ألصق رمز اللوحة هنا','{&quot;v&quot;:1,&quot;type&quot;:&quot;athar-gkh&quot;,...}')}" aria-label="${L('رمز اللوحة','Board code')}" style="font-size:13px;margin-bottom:8px"></textarea>
        <div class="grid2" style="gap:6px">
          <button type="button" class="btn s2 sm" data-gk-export ${b?'':'disabled'} style="min-height:44px">${L('تصدير رمز اللوحة','Export board code')}</button>
          <button type="button" class="btn s2 sm" data-gk-import style="min-height:44px">${L('استيراد رمز اللوحة','Import board code')}</button>
        </div>
      </div>
    </div>`;
    const whoEl=$('[data-gk-who]',el); if(whoEl) whoEl.oninput=()=>{ g.who=whoEl.value.trim().slice(0,60); save(); };
    const adEl=$('[data-gk-autodel]',el); if(adEl&&b) adEl.onchange=()=>{ b.autoDel=adEl.value||''; save(); toast(T('saved')); };
  };
  el.onclick=e=>{
    const btn=e.target.closest('button'); if(!btn) return;
    const d=btn.dataset, b=g.boards.find(x=>x.id===g.curId)||null;
    const who=()=>(($('[data-gk-who]',el)?.value)||g.who||'').trim().slice(0,60)||L('أنا','Me');
    if('gkCreate' in d){
      const name=($('[data-gk-new-name]',el)?.value||'').trim().slice(0,80)||L('ختمة العائلة','Family Khatmah');
      const niyyah=($('[data-gk-new-niy]',el)?.value||'').trim().slice(0,200);
      const unit=$('[data-gk-new-unit]',el)?.value||'juz';
      const autoDel=$('[data-gk-new-del]',el)?.value||'';
      const total=unit==='quarter'?120:unit==='hizb'?60:30;
      const nb={id:'gk'+Date.now().toString(36),name,niyyah,unit,total,autoDel,createdAt:Date.now(),slots:{}};
      g.boards.unshift(nb); g.curId=nb.id; el._gkDelAsk=false; delConfirm=false; save(); toast(T('saved')); draw(); return;
    }
    if(d.gkPick){ g.curId=d.gkPick; el._gkDelAsk=false; delConfirm=false; save(); draw(); return; }
    if(d.gkFlt){ el._gkFlt=d.gkFlt; draw(); return; }
    if('gkDel' in d){ el._gkDelAsk=true; delConfirm=true; draw(); return; }
    if('gkDelNo' in d){ el._gkDelAsk=false; delConfirm=false; draw(); return; }
    if('gkDelYes' in d&&b){
      const idx=g.boards.indexOf(b), snap=b;
      g.boards.splice(idx,1); g.curId=g.boards[0]?g.boards[0].id:''; el._gkDelAsk=false; delConfirm=false; save(); draw();
      undoBar(L('تم حذف اللوحة','Board deleted'),()=>{ g.boards.splice(idx,0,snap); g.curId=snap.id; save(); draw(); },5000);
      return;
    }
    if('gkClaimNext' in d&&b){ const idx=+d.gkClaimNext; b.slots[idx]={by:who(),done:false,at:Date.now()}; save(); draw(); return; }
    if(d.gkClaim&&b){ b.slots[+d.gkClaim]={by:who(),done:false,at:Date.now()}; save(); draw(); return; }
    if(d.gkDone&&b&&b.slots[+d.gkDone]){ b.slots[+d.gkDone].done=true; b.slots[+d.gkDone].at=Date.now(); save(); draw(); return; }
    if(d.gkUndo&&b&&b.slots[+d.gkUndo]){ b.slots[+d.gkUndo].done=false; save(); draw(); return; }
    if(d.gkRel&&b){ delete b.slots[+d.gkRel]; save(); draw(); return; }
    if(d.gkRescue&&b&&b.slots[+d.gkRescue]){
      const idx=+d.gkRescue, old=Object.assign({},b.slots[idx]), w=who();
      if(old.ext||old.by===w) delete b.slots[idx]; else b.slots[idx]={by:old.by,done:false,at:Date.now(),ext:true};
      save(); toast(L('تم إنقاذ الجزء برفق دون لوم','Slot rescued gently — no blame')); draw(); return;
    }
    if('gkFairGo' in d&&b){
      const raw=($('[data-gk-fair-in]',el)?.value||'').trim();
      let names=[];
      if(/^\d+$/.test(raw)){ const n=Math.max(2,Math.min(60,+raw)); names=Array.from({length:n},(_,i)=>L('مشارك ','Person ')+(i+1)); }
      else names=raw.split(/[,،]+/).map(x=>x.trim().slice(0,40)).filter(Boolean);
      if(!names.length){ toast(L('أدخل أسماءً أو عددًا (مثل 3)','Enter names or a count (e.g. 3)')); return; }
      const snap=JSON.parse(JSON.stringify(b.slots));
      const counts={}; names.forEach(n=>counts[n]=0);
      for(let i=1;i<=b.total;i++){ const owner=names[(i-1)%names.length]; counts[owner]++; const prev=b.slots[i]; b.slots[i]={by:owner,done:!!(prev&&prev.done&&prev.by===owner),at:Date.now()}; }
      el._gkFairOut=names.map(n=>`${n}: ${counts[n]}`).join(' · ');
      save(); draw();
      undoBar(L('تم التوزيع العادل','Fair division applied'),()=>{ b.slots=snap; el._gkFairOut=''; save(); draw(); },5000);
      return;
    }
    if('gkRotate' in d&&b){
      const snap=JSON.parse(JSON.stringify(b.slots)), nxt={};
      for(let i=1;i<=b.total;i++){ if(snap[i]) nxt[(i%b.total)+1]={by:snap[i].by,done:false,at:Date.now()}; }
      b.slots=nxt; save(); draw();
      undoBar(L('تم التدوير +١ للجولة القادمة','Rotated +1 for next round'),()=>{ b.slots=snap; save(); draw(); },5000);
      return;
    }
    if('gkCopyMsg' in d&&b){ copy(gkhSummaryText(b)); return; }
    if('gkExport' in d&&b){
      const code=JSON.stringify({v:1,type:'athar-gkh',board:b});
      const ta=$('[data-gk-code]',el); if(ta) ta.value=code;
      copy(code); return;
    }
    if('gkImport' in d){
      const raw=($('[data-gk-code]',el)?.value||'').trim();
      if(!raw){ toast(L('الصق رمز اللوحة أولًا','Paste a board code first')); return; }
      try{
        const nb=gkhSanitizeImport(raw);
        const ei=g.boards.findIndex(x=>x.id===nb.id);
        if(ei>=0) g.boards[ei]=nb; else g.boards.unshift(nb);
        g.curId=nb.id; save(); toast(L('تم استيراد اللوحة محليًا','Board imported locally')); draw();
      }catch(_){ toast(L('رمز اللوحة غير صالح','Invalid board code')); }
    }
  };
  draw();
};
const ATRACE_PRESETS=[[1,1],[1,2],[112,1],[112,2],[103,1],[108,1],[94,5],[20,114],[55,13],[2,201]];
function atrWrapLines(ctx,text,maxW){
  const words=String(text||'').trim().split(/\s+/).filter(Boolean);
  if(!words.length) return [];
  const lines=[]; let line='';
  for(const w of words){
    const test=line?line+' '+w:w;
    if(ctx.measureText(test).width>maxW&&line){ lines.push(line); line=w; } else line=test;
  }
  if(line) lines.push(line);
  return lines.slice(0,4);
}
SCREENS.atrace=async(el,p={})=>{
  const st=el._atr=el._atr||{s:Math.max(1,Math.min(114,+(p.s||112))),v:Math.max(1,+(p.v||1)),pass:1,peek:false,strokes:[]};
  el.innerHTML=`<div class="scr">${title(L('أثر الخط: تتبّع الآيات (مسودة)','Athar Trace: Ayahs (Draft)'))}<p class="note">${T('loading')}</p></div>`;
  try{ await ensureQuran(); }catch(_){}
  if(cur.r!=='atrace'||!el.isConnected) return;
  const draw=()=>{
    const su=(D&&D[st.s-1])||null;
    const maxV=su&&Array.isArray(su[4])?su[4].length:1;
    if(st.v>maxV) st.v=1;
    const ayText=(su&&su[4]&&su[4][st.v-1])?su[4][st.v-1][0]:'';
    const sName=su?SNM(su):sfb(st.s);
    const kids=!!S.atrKids;
    const cvH=kids?300:220;
    const showRef=st.pass===2||(st.pass===3&&st.peek);
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">
      ${title(L('أثر الخط: تتبّع الآيات (مسودة)','Athar Trace: Ayah practice (Draft)'),L('تدريب كتابي محلي · بلا نقاط أو تقييم','Local handwriting practice · no score or AI'))}
      <div class="card noshx" data-atr-honest data-no-print style="background:var(--soft);border-color:var(--line)">
        <div class="eyebrow" data-atr-src style="margin-bottom:4px">${esc(sName)} ${num(st.s)}:${num(st.v)} · ${L('المصدر: نص القرآن المضمّن في التطبيق (تنزيل)','Source: existing in-app Tanzil Qur’an text')}</div>
        <p class="note" style="margin:0">${L('للتدريب الشخصي فقط، وليس مصحفًا معتمدًا. لا يقيّم خطك.','For your own practice only. It is not a certified mushaf and doesn’t score your handwriting.')}</p>
      </div>
      <div class="card" data-no-print>
        <div class="chips" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">${ATRACE_PRESETS.map(([ps,pv])=>`<button type="button" class="chip ${st.s===ps&&st.v===pv?'on':''}" data-atr-pre="${ps}:${pv}" style="min-height:40px">${num(ps)}:${num(pv)}</button>`).join('')}</div>
        <div class="grid2" style="gap:8px;margin-bottom:8px">
          <select class="field" data-atr-s aria-label="${L('السورة','Surah')}" style="min-height:44px">${(D||[]).map((x,i)=>`<option value="${i+1}" ${st.s===i+1?'selected':''}>${num(i+1)}. ${esc(SNM(x))}</option>`).join('')}</select>
          <select class="field" data-atr-v aria-label="${L('الآية','Ayah')}" style="min-height:44px">${Array.from({length:maxV},(_,i)=>`<option value="${i+1}" ${st.v===i+1?'selected':''}>${L('آية','Ayah')} ${num(i+1)}</option>`).join('')}</select>
        </div>
        <div class="seg" role="group" aria-label="${L('مراحل التدريب الثلاث','3-pass practice flow')}" style="margin-bottom:8px">
          <button type="button" class="${st.pass===1?'on':''}" data-atr-pass="1" aria-pressed="${st.pass===1}" style="min-height:42px">${L('١. تتبّع','1. Trace')}</button>
          <button type="button" class="${st.pass===2?'on':''}" data-atr-pass="2" aria-pressed="${st.pass===2}" style="min-height:42px">${L('٢. نسخ بالمحاذاة','2. Copy beside')}</button>
          <button type="button" class="${st.pass===3?'on':''}" data-atr-pass="3" aria-pressed="${st.pass===3}" style="min-height:42px">${L('٣. غيبًا','3. Recall')}</button>
        </div>
        <div class="between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <button type="button" class="chip ${kids?'on':''}" data-atr-kids aria-pressed="${kids}" style="min-height:40px">${L('وضع الأطفال الكبير','Kids large mode')}</button>
          ${st.pass===3?`<button type="button" class="chip" data-atr-peek style="min-height:40px">${st.peek?L('إخفاء','Hide'):L('نظرة سريعة','Peek')}</button>`:`<span class="note" data-atr-strokes>${L('الخطوط','Strokes')}: ${num(st.strokes.length)}</span>`}
        </div>
        ${showRef?`<div class="card" data-atr-ref style="background:var(--soft);text-align:center;margin-bottom:8px"><p class="ar" dir="rtl" lang="ar" style="font-size:${kids?30:24}px;line-height:2;margin:0">${esc(ayText)}</p></div>`:''}
        <canvas data-atr-cv width="640" height="${cvH}" aria-label="${esc(L('لوحة تتبّع الآية ','Ayah tracing canvas ')+st.s+':'+st.v)}" style="width:100%;height:${cvH}px;border:1px solid var(--line);border-radius:14px;background:var(--soft);touch-action:none;display:block"></canvas>
        <div class="grid2" style="gap:8px;margin-top:8px">
          <button type="button" class="btn s2 sm" data-atr-undo style="min-height:44px">${L('تراجع عن خط','Undo stroke')}</button>
          <button type="button" class="btn s2 sm" data-atr-clear style="min-height:44px">${L('مسح','Clear')}</button>
        </div>
        <button type="button" class="btn s2 w sm" data-goto="trace" style="margin-top:8px;min-height:44px">${L('تتبّع الحروف الهجائية','Arabic letter tracing')}</button>
      </div>
      <div class="card" data-atr-print-card>
        <div class="between" style="gap:8px;flex-wrap:wrap;margin-bottom:8px" data-no-print><b>${L('ورقة تدريب قابلة للطباعة','Printable worksheet')}</b><button type="button" class="btn s2 sm" data-atr-print style="min-height:44px">${L('طباعة الورقة','Print worksheet')}</button></div>
        <div data-atr-worksheet style="padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--soft)">
          <div class="note" style="margin-bottom:6px"><b>${esc(sName)} ${num(st.s)}:${num(st.v)}</b> · ${L('مسودة تدريب — ليست مصحفًا معتمدًا','Draft practice — not a certified mushaf')}</div>
          <p class="ar" dir="rtl" lang="ar" style="font-size:${kids?28:22}px;line-height:2.1;color:rgba(120,120,120,0.42);margin:6px 0">${esc(ayText)}</p>
          <p class="ar" dir="rtl" lang="ar" style="font-size:${kids?28:22}px;line-height:2.1;color:rgba(120,120,120,0.32);margin:6px 0">${esc(ayText)}</p>
          <div style="border-bottom:1px dashed #999;height:36px;margin:6px 0"></div>
          <div style="border-bottom:1px dashed #999;height:36px;margin:6px 0"></div>
        </div>
      </div>
    </div>`;
    const cv=$('[data-atr-cv]',el), ctx=cv.getContext('2d');
    const penColor=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#2f9e5b';
    const paint=()=>{
      ctx.clearRect(0,0,cv.width,cv.height);
      // Ruled baseline guides
      ctx.save(); ctx.strokeStyle='rgba(128,128,128,0.28)'; ctx.lineWidth=1; ctx.setLineDash([6,6]);
      for(let y=kids?95:75;y<cv.height-20;y+=kids?90:70){ ctx.beginPath(); ctx.moveTo(20,y); ctx.lineTo(cv.width-20,y); ctx.stroke(); }
      ctx.restore();
      // Pass 1 faint guide text
      if(st.pass===1&&ayText){
        ctx.save(); ctx.fillStyle='rgba(128,128,128,0.28)'; ctx.font=`${kids?38:28}px "Amiri Quran", Amiri, serif`;
        ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.direction='rtl';
        const lines=atrWrapLines(ctx,ayText,cv.width-50);
        const step=kids?80:60, startY=cv.height/2-(lines.length-1)*step/2;
        lines.forEach((ln,i)=>ctx.fillText(ln,cv.width/2,startY+i*step));
        ctx.restore();
      }
      // User strokes
      ctx.save(); ctx.strokeStyle=penColor; ctx.lineWidth=kids?6:3.5; ctx.lineCap='round'; ctx.lineJoin='round';
      for(const sk of st.strokes){
        if(!sk.length) continue;
        ctx.beginPath(); ctx.moveTo(sk[0].x,sk[0].y);
        for(let i=1;i<sk.length;i++) ctx.lineTo(sk[i].x,sk[i].y);
        if(sk.length===1) ctx.lineTo(sk[0].x+0.1,sk[0].y+0.1);
        ctx.stroke();
      }
      ctx.restore();
      const sLbl=$('[data-atr-strokes]',el); if(sLbl) sLbl.textContent=`${L('الخطوط','Strokes')}: ${num(st.strokes.length)}`;
    };
    paint();
    let active=null;
    const pt=e=>{ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*(cv.width/(r.width||1)),y:(e.clientY-r.top)*(cv.height/(r.height||1))}; };
    cv.addEventListener('pointerdown',e=>{ active=[pt(e)]; st.strokes.push(active); paint(); });
    cv.addEventListener('pointermove',e=>{ if(!active) return; active.push(pt(e)); paint(); });
    const endDraw=()=>{ active=null; };
    cv.addEventListener('pointerup',endDraw);
    cv.addEventListener('pointercancel',endDraw);
    const sSel=$('[data-atr-s]',el), vSel=$('[data-atr-v]',el);
    if(sSel) sSel.onchange=()=>{ st.s=+sSel.value||1; st.v=1; st.strokes=[]; st.peek=false; draw(); };
    if(vSel) vSel.onchange=()=>{ st.v=+vSel.value||1; st.strokes=[]; st.peek=false; draw(); };
    el.onclick=e=>{
      const b=e.target.closest('button'); if(!b) return;
      const d=b.dataset;
      if(d.atrPre){ const [ps,pv]=d.atrPre.split(':').map(Number); st.s=ps; st.v=pv; st.strokes=[]; st.peek=false; draw(); return; }
      if(d.atrPass){ st.pass=+d.atrPass; st.peek=false; draw(); return; }
      if('atrKids' in d){ S.atrKids=!S.atrKids; save(); draw(); return; }
      if('atrPeek' in d){ st.peek=!st.peek; draw(); return; }
      if('atrUndo' in d){ if(!st.strokes.length){ toast(L('لا يوجد خط للتراجع عنه','There is no stroke to undo')); return; } st.strokes.pop(); paint(); return; }
      if('atrClear' in d){ st.strokes=[]; paint(); return; }
      if('atrPrint' in d){ try{ window.print(); }catch(_){ toast(L('الطباعة غير متاحة هنا','Printing unavailable here')); } }
    };
  };
  draw();
};
SCREENS.qalign=async(el,p={})=>{
  const st=el._qa=el._qa||{q:p.q||'',imgUrl:'',imgName:''};
  el.innerHTML=`<div class="scr">${title(L('مطابقة نص القرآن','Match Qur’an text'))}<p class="note">${T('loading')}</p></div>`;
  try{ await ensureQuran(); }catch(_){}
  if(cur.r!=='qalign'||!el.isConnected) return;
  const revImg=()=>{ if(st.imgUrl){ try{ URL.revokeObjectURL(st.imgUrl); }catch(_){} st.imgUrl=''; st.imgName=''; } };
  const calcMatches=txt=>{
    const q=String(txt||'').trim();
    if(!q||q.length<3||!D||!D.length) return [];
    const qToks=qfWords(q);
    const hits=qfAyahs(q,10);
    return hits.map(h=>{
      const ayTxt=(D[h.s-1]&&D[h.s-1][4]&&D[h.s-1][4][h.v-1])?D[h.s-1][4][h.v-1][0]:'';
      const aSet=new Set(qfWords(ayTxt));
      const matched=qToks.filter(w=>aSet.has(w)||[...aSet].some(a=>a.includes(w)||w.includes(a))).length;
      const pct=qToks.length?Math.round((matched/qToks.length)*100):0;
      return {s:h.s,v:h.v,ar:ayTxt,name:SNM(D[h.s-1]),pct:Math.min(100,Math.max(10,pct))};
    });
  };
  const drawRes=()=>{
    const box=$('[data-qa-res]',el); if(!box) return;
    const q=($('[data-qa-in]',el)?.value||'').trim();
    if(!q||q.length<3){ box.innerHTML=`<div class="card note">${L('الصق نصًا عربيًا من أي تطبيق صور/OCR أو اكتب جزءًا من آية (٣ أحرف على الأقل).','Paste recognized Arabic text from your own photo/OCR app or type an ayah fragment (min 3 characters).')}</div>`; return; }
    const rows=calcMatches(q);
    if(!rows.length){ box.innerHTML=`<div class="card note">${L('لم تُعثر على آيات مطابقة. جرّب إزالة الكلمات الإضافية أو كتابة جزء أقصر.','No matching ayahs found. Try removing extra words or typing a shorter fragment.')}</div>`; return; }
    box.innerHTML=`<p class="note" style="margin:6px 2px 8px">${L('اقتراحات تقريبية فقط — وليست توثيقًا أو اعتمادًا.','Estimated suggestions only — NOT certification.')}</p>`+rows.map(r=>`<div class="card" data-qa-hit="${r.s}:${r.v}" style="margin-bottom:8px">
      <div class="between" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">
        <span class="tag">${esc(r.name)} ${num(r.s)}:${num(r.v)}</span>
        <span class="chip" data-qa-est style="min-height:28px;font-size:13px">${L('تقدير التطابق','Overlap estimate')}: ~${num(r.pct)}%</span>
      </div>
      <p class="ar" dir="rtl" lang="ar" style="font-size:20px;line-height:1.9;margin:0 0 8px">${esc(r.ar)}</p>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button type="button" class="btn sm" data-goto="reader" data-p='{"s":${r.s},"v":${r.v}}' style="min-height:42px">${L('فتح في القارئ','Open in Reader')}</button>
        <button type="button" class="btn s2 sm" data-goto="wbw" data-p='{"s":${r.s},"v":${r.v}}' style="min-height:42px">${L('كلمة بكلمة','Word-by-word')}</button>
      </div>
    </div>`).join('');
  };
  el.innerHTML=`<div class="scr" style="padding-bottom:110px">
    ${title(L('مطابقة نص القرآن','Match Qur’an text'),L('الصور تبقى على جهازك','Images stay on your device'))}
    <div class="card noshx" data-qa-honest style="background:var(--soft);border-color:var(--line)">
      <p class="note" style="margin:0">${L('لا يقرأ أثر النص من الصور بعد. الصق النص من تطبيق آخر، والصورة تبقى على جهازك. النتائج تقديرية وليست اعتمادًا.','ATHAR can’t read text from photos yet. Paste the text from another app; your photo stays on your device. Results are estimates, not certification.')}</p>
    </div>
    <div class="card">
      <label class="eyebrow" for="qa-in" style="display:block;margin-bottom:6px">${L('الصق النص المتعرَّف عليه أو جزء الآية','Paste recognized text or ayah fragment')}</label>
      <textarea id="qa-in" class="field" data-qa-in rows="3" dir="auto" placeholder="${L('مثال: الله لا اله الا هو الحي القيوم…','Example: الله لا اله الا هو الحي القيوم…')}">${esc(st.q)}</textarea>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
        <button type="button" class="btn sm" data-qa-run style="min-height:44px">${L('مطابقة النص','Match pasted text')}</button>
        <button type="button" class="btn s2 sm" data-qa-clr style="min-height:44px">${L('مسح','Clear')}</button>
      </div>
    </div>
    <div class="card" data-qa-imgcard>
      <div class="eyebrow" style="margin-bottom:6px">${L('معاينة صورة محلية فقط (لا تُرفع)','Local image preview only (never uploaded)')}</div>
      <input type="file" accept="image/*" data-qa-file aria-label="${L('اختر صورة للمعاينة المحلية','Choose an image for local preview')}" style="width:100%;margin-bottom:8px">
      <div data-qa-prev></div>
    </div>
    <div data-qa-res></div>
  </div>`;
  const drawPrev=()=>{
    const pv=$('[data-qa-prev]',el); if(!pv) return;
    if(!st.imgUrl){ pv.innerHTML=`<p class="note" style="margin:0">${L('لا توجد صورة محددة. يمكنك اختيار لقطة شاشة لمعاينتها بجانب مربع النص دون رفعها.','No image selected. Pick a screenshot to preview it beside the text box with zero uploads.')}</p>`; return; }
    pv.innerHTML=`<div style="text-align:center"><img src="${st.imgUrl}" alt="${esc(st.imgName||'local preview')}" style="max-width:100%;max-height:240px;border-radius:10px;border:1px solid var(--line)"><div class="between" style="margin-top:6px;gap:6px"><span class="note">${esc(st.imgName)} · ${L('على جهازك فقط','On your device only')}</span><button type="button" class="chip" data-qa-rmimg style="min-height:36px">${L('إزالة','Clear preview')}</button></div></div>`;
  };
  drawPrev(); drawRes();
  const inp=$('[data-qa-in]',el);
  if(inp) inp.oninput=()=>{ st.q=inp.value; };
  const fi=$('[data-qa-file]',el);
  if(fi) fi.onchange=ev=>{
    const f=ev.target.files&&ev.target.files[0]; revImg();
    if(f){ st.imgUrl=URL.createObjectURL(f); st.imgName=f.name; }
    drawPrev();
  };
  el.onclick=e=>{
    const b=e.target.closest('button'); if(!b) return;
    if('qaRun' in b.dataset){ drawRes(); return; }
    if('qaClr' in b.dataset){ st.q=''; if(inp) inp.value=''; drawRes(); return; }
    if('qaRmimg' in b.dataset){ revImg(); if(fi) fi.value=''; drawPrev(); }
  };
};
SCREENS.hifzcomp=async(el,p={})=>{
  const st=el._hc=el._hc||{s:+(p.s||112),v:+(p.v||1),hidden:false,preset:'hide'};
  el.innerHTML=`<div class="scr">${title(L('رفيق الحفظ','Hifz Companion'))}<p class="note">${T('loading')}</p></div>`;
  try{ await ensureQuran(); }catch(_){}
  if(cur.r!=='hifzcomp'||!el.isConnected) return;
  const draw=()=>{
    S.hz=S.hz||{mem:{},rev:{},mist:{}};
    const due=typeof hzDue==='function'?hzDue():[];
    const su=(D&&D[st.s-1])||null, ayAr=(su&&su[4]&&su[4][st.v-1])?su[4][st.v-1][0]:'';
    const sName=su?SNM(su):sfb(st.s);
    const presets=[
      ['listen',L('تكرار واستماع','Repeat & Listen'),'reader',{s:st.s,v:st.v}],
      ['hide',L('إخفاء الآية واستذكار','Hide-verse recall'),'',{}],
      ['write',L('كتابة / استذكار','Write / Recall'),'atrace',{s:st.s,v:st.v}],
      ['small',L('جزء صغير يومي','Small portion'),'tinygoal',{}]
    ];
    el.innerHTML=`<div class="scr" style="padding-bottom:110px">
      ${title(L('رفيق الحفظ','Hifz Companion'),L('تقييم ذاتي محلي · بلا إجازة أو ذكاء اصطناعي','Self-rated local SRS · no AI scoring or ijaza'))}
      <div class="card noshx" data-hc-gate style="background:var(--soft);border-color:var(--line)">
        <p class="note" style="margin:0">${L('لا يصحّح أثر التسميع أو التجويد آليًا. الإجازة تكون من شيخ مؤهل فقط.','ATHAR doesn’t grade recitation or tajweed by machine. An ijaza only comes from a qualified teacher.')}</p>
      </div>
      <div class="card" data-hc-presets>
        <div class="eyebrow" style="margin-bottom:6px">${L('قوالب طرق الحفظ','Method presets')}</div>
        <div class="grid2" style="gap:8px">
          ${presets.map(([id,lb,rt,pr])=>`<button type="button" class="btn ${st.preset===id?'':'s2'} sm" data-hc-pre="${id}" ${rt?`data-hc-go="${rt}" data-hc-p='${esc(JSON.stringify(pr))}'`:''} style="min-height:44px">${lb}</button>`).join('')}
        </div>
      </div>
      <div class="card" data-hc-hidecard>
        <div class="between" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <b>${esc(sName)} ${num(st.s)}:${num(st.v)}</b>
          <button type="button" class="chip ${st.hidden?'on':''}" data-hc-toggle aria-pressed="${st.hidden}" style="min-height:38px">${st.hidden?L('إظهار الآية','Show ayah'):L('إخفاء الآية','Hide ayah')}</button>
        </div>
        <div data-hc-verse style="padding:14px;border-radius:12px;background:var(--soft);text-align:center;min-height:64px">
          ${st.hidden?`<span class="note">${L('الآية مخفية — حاول تسميعها ثم اضغط «إظهار الآية».','Ayah hidden — recite from memory, then tap Show ayah.')}</span>`:`<p class="ar" dir="rtl" lang="ar" style="font-size:22px;line-height:2;margin:0">${esc(ayAr)}</p>`}
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">
          ${[['again',L('إعادة','Again')],['hard',L('صعب','Hard')],['good',L('جيد','Good')],['easy',L('سهل','Easy')]].map(([g,lb])=>`<button type="button" class="chip" data-hc-grade="${g}" style="min-height:40px">${lb}</button>`).join('')}
        </div>
      </div>
      <div class="card" data-hc-srs>
        <div class="between" style="gap:6px;margin-bottom:6px"><b>${L('قائمة المراجعة الذاتية المستحقة (SRS)','Local SRS due list')}</b><span class="tag">${num(due.length)}</span></div>
        <p class="note" style="margin:0 0 8px">${due.length?due.slice(0,5).map(k=>esc(k)).join(' · '):L('لا توجد آيات مستحقة اليوم. استخدم التقييم الذاتي أعلاه لتسجيل مراجعة محلية.','No ayahs due today. Use the self-rating buttons above to log a local review.')}</p>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button type="button" class="btn s2 sm" data-goto="qsim" style="min-height:42px">${L('المتشابهات (مسودة)','Similar verses (draft)')}</button>
          <button type="button" class="btn s2 sm" data-hc-copy style="min-height:42px">${L('نسخ بطاقة التقدم للمعلم','Copy teacher progress card')}</button>
        </div>
      </div>
    </div>`;
    el.onclick=e=>{
      const b=e.target.closest('button'); if(!b) return;
      const d=b.dataset;
      if(d.hcPre){ st.preset=d.hcPre; if(d.hcGo){ go(d.hcGo,JSON.parse(d.hcP||'{}')); return; } draw(); return; }
      if('hcToggle' in d){ st.hidden=!st.hidden; draw(); return; }
      if(d.hcGrade){
        const k=`${st.s}:${st.v}`;
        if(typeof hzGrade==='function'){ try{ hzGrade(k,d.hcGrade==='again'?1:d.hcGrade==='hard'?2:d.hcGrade==='good'?3:4); }catch(_){} }
        S.hz.rev=S.hz.rev||{}; S.hz.rev[k]={at:Date.now(),grade:d.hcGrade}; save();
        toast(L('تم تسجيل التقييم الذاتي محليًا','Self-rated grade saved locally')); draw(); return;
      }
      if('hcCopy' in d){
        const txt=`ATHAR Hifz Progress (private local copy) · ${sName} ${st.s}:${st.v} · Due: ${due.length} · Self-rated only (not ijaza).`;
        try{ navigator.clipboard?.writeText(txt); }catch(_){}
        toast(L('تم نسخ بطاقة المعلم (خاصة)','Teacher progress card copied (private)'));
      }
    };
  };
  draw();
};
})();}
