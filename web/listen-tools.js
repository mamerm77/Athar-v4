/* ATHAR listening tools (3.99.42): the sleep timer's window and the random reciter. Both work on the one recitation engine in app.js. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.MP || !X.SLP) return setTimeout(boot, 150);
const L = X.L, num = X.num, esc = X.esc, S = () => X.S, MP = X.MP, SL = X.SLP;
const css = document.createElement('style'); css.textContent = `
.lt-big{text-align:center;padding:8px 0 14px}.lt-big b{display:block;font-family:var(--display);font-size:2.5rem;font-weight:400;line-height:1.3}
.lt-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.lt-row .btn{min-height:48px;flex:1 1 7rem}
.lt-h{margin:18px 0 8px;font-size:.875rem;opacity:.8}.lt-chips{display:flex;flex-wrap:wrap;gap:8px}.lt-chips .chip{min-height:44px;min-width:56px;justify-content:center}
.lt-own{display:flex;gap:8px;margin-top:10px}.lt-own input{flex:1;min-width:0}.lt-note{font-size:.875rem;line-height:1.7;opacity:.8;margin:12px 2px 0}
.lt-rec{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:8px 0 16px}.lt-rec h3{margin:6px 0 0;font-size:1.375rem;font-weight:600;line-height:1.5}.lt-rec p{margin:0;font-size:.9375rem;line-height:1.7;opacity:.85}
.lt-rec>:first-child{width:112px!important;height:112px!important;font-size:2.5rem!important;border-radius:50%}`; document.head.append(css);
const chip = (k, v, t, on, dis) => `<button type="button" class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}" data-${k}="${v}" ${dis ? 'disabled' : ''}>${t}</button>`;
const mins = s => { const m = Math.max(1, Math.ceil(s / 60)); return S().lang === 'ar' ? (m === 1 ? 'دقيقة واحدة' : m === 2 ? 'دقيقتان' : num(m) + (m % 100 > 2 && m % 100 < 11 ? ' دقائق' : ' دقيقة')) : num(m) + ' ' + L('د', 'min'); };
const ENDS = () => [['ayah', L('نهاية الآية', 'End of ayah')], ['surah', L('نهاية السورة', 'End of surah')], ['juz', L('نهاية الجزء', 'End of juz')], ['list', L('نهاية القائمة', 'End of playlist')]];
const hasList = () => !!(MP.pl || (MP.qq && MP.qq.length) || (S().recQ || []).length);

/* ── sleep timer ── */
function sleepSheet() { const s = S(), w = X.sheet(L('مؤقت النوم', 'Sleep timer'), '<div data-lt></div>'), box = w.querySelector('[data-lt]'); let last = '';
  const draw = () => { const f = s.slpFade == null ? 30 : +s.slpFade, k = SL.kind, rep = MP.loop || MP.repeat === 'ayah' || MP.eachN > 1;
    const now = SL.due ? L('تتوقف عند نهاية هذه الآية', 'Stops at the end of this ayah') : k ? (ENDS().find(x => x[0] === k) || [])[1] : SL.left > 0 ? mins(SL.left) : '';
    const html = (now ? `<div class="lt-big" role="status"><span class="note">${k || SL.due ? L('تتوقف التلاوة عند', 'Recitation stops at') : L('باقٍ من الاستماع', 'Listening left')}</span><b>${esc(now)}</b><div class="lt-row">${k || SL.due ? '' : `<button type="button" class="btn s2" data-lt-more="5">+${num(5)} ${L('د', 'min')}</button><button type="button" class="btn s2" data-lt-more="10">+${num(10)} ${L('د', 'min')}</button>`}<button type="button" class="btn s2" data-lt-off>${L('إلغاء المؤقت', 'Turn off')}</button></div></div>` : '') +
      `<h3 class="lt-h">${L('أوقف التلاوة بعد', 'Stop recitation after')}</h3><div class="lt-chips">${[5, 10, 15, 20, 30, 45, 60, 90].map(m => chip('mslp', m, num(m) + ' ' + L('د', 'min'), !now && +s.slpLast === m)).join('')}</div>
      <div class="lt-own"><input class="field" type="number" inputmode="numeric" min="1" max="480" data-lt-own aria-label="${L('عدد الدقائق', 'Minutes')}" placeholder="${L('دقائق أخرى (1–480)', 'Minutes (1–480)')}"><button type="button" class="btn s2" data-lt-go>${L('ابدأ', 'Start')}</button></div>
      <h3 class="lt-h">${L('أو عند', 'Or at the')}</h3><div class="lt-chips">${ENDS().filter(x => x[0] !== 'list' || hasList()).map(([a, t]) => chip('mslp', a, t, k === a)).join('')}</div>` +
      (rep ? `<p class="lt-note">${L('التكرار مفعّل: تتوقف عند نهاية الدورة الحالية.', 'Repeat is on: it stops at the end of the current round.')}</p>` : '') +
      (SL.volume() ? `<h3 class="lt-h">${L('خفض الصوت تدريجيًا في آخر', 'Lower the voice gradually over the last')}</h3><div class="lt-chips">${[[0, L('بلا خفض', 'No fade')], [10, num(10) + ' ' + L('ث', 's')], [30, num(30) + ' ' + L('ث', 's')], [60, num(60) + ' ' + L('ث', 's')]].map(([v, t]) => chip('lt-fade', v, t, f === v)).join('')}</div>` : '') +
      `<p class="lt-note">${L('يُحسب وقت التلاوة المسموعة فقط. إذا أوقفتها توقف العدّ.', 'Only the time you really hear is counted. When you pause, the timer waits.')}${SL.volume() ? '' : ' ' + L('هذا الجهاز لا يسمح بخفض الصوت من داخل التطبيق، فتتوقف التلاوة عند نهاية الآية.', 'This device does not let the app lower the volume, so recitation stops at the end of an ayah.')}</p>`;
    if (html === last) return; const own = box.querySelector('[data-lt-own]'), v = own && own.value, fo = own && document.activeElement === own; last = html; box.innerHTML = html; if (v) box.querySelector('[data-lt-own]').value = v; if (fo) box.querySelector('[data-lt-own]').focus(); };
  const start = x => { SL.set(x); if (+x > 0) { s.slpLast = +x; X.save(); } w.close(); X.toast(+x > 0 ? L('ضُبط المؤقت', 'Timer set') + ': ' + mins(x * 60) : L('ضُبط المؤقت', 'Timer set') + ': ' + (ENDS().find(y => y[0] === x) || [])[1]); };
  w.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.mslp) start(+d.mslp > 0 ? +d.mslp : d.mslp); else if (d.ltMore) { SL.more(+d.ltMore); draw(); } else if ('ltOff' in d) { SL.off(); w.close(); X.toast(L('أُلغي المؤقت', 'Timer off')); } else if (d.ltFade) { s.slpFade = +d.ltFade; X.save(); draw(); } else if ('ltGo' in d) own(); });
  const own = () => { const v = Math.round(+box.querySelector('[data-lt-own]').value); if (v >= 1 && v <= 480) start(v); else X.toast(L('اكتب عددًا من 1 إلى 480', 'Type a number from 1 to 480')); };
  w.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-lt-own]')) own(); });
  draw(); const t = setInterval(() => w.isConnected ? draw() : clearInterval(t), 1000); return w; }

/* ── random reciter: another voice, the same ayah ── */
const warsh = k => /^warsh\//.test(k), slow = k => /mujawwad|muallim/i.test(k);
const here = () => { const s = S(), r = MP.active ? (MP.pend || MP) : s.resume || s.lastRecite || {}; return { s: +r.s >= 1 && +r.s <= 114 ? +r.s : 1, v: +r.v || 1 }; };
/* the same riwaya as the page and the voice before; offline, only the voices that hold this surah on the device */
function pool(rule) { const s = S(), cur = X.mpRec(), F = s.gfav || [], h = here(), off = navigator.onLine === false; return X.RECITERS.map(x => x[0]).filter(k => k !== cur && warsh(k) === warsh(cur) && (!off || ((s.audioDl || {})[k] || {})[h.s]) && (rule === 'fav' ? F.includes(k) : rule === 'new' ? !F.includes(k) : rule === 'slow' ? slow(k) : true)); }
function pick(rule) { const s = S(), p = pool(rule), old = s.rndLast || [], f = p.filter(k => !old.includes(k)), l = f.length ? f : p; if (!l.length) return ''; const n = new Uint32Array(1); crypto.getRandomValues(n); const k = l[n[0] % l.length]; s.rndLast = [k, ...old.filter(x => x !== k)].slice(0, 5); X.save(); return k; }
function hearFrom(k) { const h = here(), base = k === S().reciter ? null : k; if (MP.active && !MP.pend && MP.list && MP.list.length) { MP.rec = base; MP.logged = false; X.mpLoadAyah(MP.s, MP.v, true); } else X.mpStartFrom(h.s, h.v, null, null, { rec: base, force: 1 }); }
function randomSheet() { const s = S(), was = X.mpRec(), w = X.sheet(L('قارئ عشوائي', 'Random reciter'), '<div data-lt></div>'), box = w.querySelector('[data-lt]'); let k = '', last = '';
  const RULES = () => [['any', L('أي قارئ', 'Any reciter')], ['fav', L('من المفضّلين', 'From my favourites')], ['new', L('من غير المفضّلين', 'Not in my favourites')], ['slow', L('تلاوة متأنية', 'Slow recitation')]];
  const draw = () => { const F = s.gfav || [], h = here(), bad = k && MP.active && MP.error, r = k && X.RECITERS.find(x => x[0] === k), kept = k && s.reciter === k;
    const html = (k ? `<div class="lt-rec" role="status">${X.recAvatar(k, 112)}<h3>${esc(X.recName(k))}</h3><p>${warsh(k) ? L('رواية ورش', 'Warsh') : L('رواية حفص', 'Hafs')}${slow(k) ? ' · ' + L('تلاوة متأنية', 'Slow recitation') : ''}</p><p>${bad ? esc(L('لم يعمل صوت هذا القارئ الآن. جرّب قارئًا آخر.', 'This reciter could not play right now. Try another.')) : `${L('من الآية نفسها', 'From the same ayah')}: ${esc(X.mpName(h.s))} ${num(h.v)}`}</p></div>
      <div class="lt-row"><button type="button" class="btn" data-rnd-go>${L('قارئ آخر', 'Another')}</button><button type="button" class="btn s2" data-rnd-keep ${kept ? 'disabled' : ''}>${kept ? L('صار قارئك', 'Now your reciter') : L('اجعله قارئي', 'Make him my reciter')}</button></div>
      <div class="lt-row" style="margin-top:8px"><button type="button" class="btn s2" data-rnd-fav aria-pressed="${F.includes(k)}">${F.includes(k) ? L('في المفضّلين', 'In favourites') : L('أضف إلى المفضّلين', 'Add to favourites')}</button>${was !== k ? `<button type="button" class="btn s2" data-rnd-back>${L('ارجع إلى', 'Back to')} ${esc(X.recName(was))}</button>` : ''}</div>` : `<p class="lt-note">${L('لا يوجد قارئ يناسب هذا الاختيار الآن.', 'No reciter fits this choice right now.')}</p>`) +
      `<h3 class="lt-h">${L('اختر من', 'Choose from')}</h3><div class="lt-chips">${RULES().map(([v, t]) => chip('rnd-rule', v, t, (s.rndRule || 'any') === v, !pool(v).length)).join('')}</div>`;
    if (html !== last) { last = html; const f = document.activeElement && box.contains(document.activeElement) ? [...document.activeElement.attributes].find(a => a.name.startsWith('data-rnd')) : 0; box.innerHTML = html; if (f) { const b = box.querySelector(`[${f.name}${f.value ? `="${f.value}"` : ''}]`); b && b.focus({ preventScroll: true }); } } };
  const go = () => { const n = pick(s.rndRule || 'any'); if (n) { k = n; hearFrom(n); } draw(); };
  w.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('rndGo' in d) go(); else if (d.rndRule) { s.rndRule = d.rndRule; X.save(); go(); } else if ('rndKeep' in d) { s.reciter = k; MP.rec = null; X.save(); draw(); X.mpRender(); } else if ('rndFav' in d) { const F = s.gfav = s.gfav || [], i = F.indexOf(k); i < 0 ? F.push(k) : F.splice(i, 1); X.save(); draw(); } else if ('rndBack' in d) { if (s.reciter === k) s.reciter = was; hearFrom(was); X.save(); w.close(); } });
  if (!pool(s.rndRule || 'any').length) s.rndRule = 'any';
  go(); const t = setInterval(() => w.isConnected ? draw() : clearInterval(t), 700); return w; }
window.ATHAR_LISTEN = { sleep: sleepSheet, random: randomSheet, pool, pick };
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lt-sleep],[data-lt-random]'); if (!b) return; e.preventDefault(); const sh = b.closest('.sheet'); if (sh && sh.close) sh.close(true); X.ensureQuran().then(() => 'ltSleep' in b.dataset ? sleepSheet() : randomSheet()).catch(() => X.toast(X.T('err'))); });
};
boot();
})();
