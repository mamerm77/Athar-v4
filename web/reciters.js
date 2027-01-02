/* ATHAR reciter pages (3.99.45): every voice in one list (#gaudio), and a page for each (#greciter).
   Draws and presses only: sound comes from the engine in app.js, files from its audioDownload, lists from playlists.js.
   Playing a reciter here never changes the reciter of the whole app; "Use in the whole app" does. The last place with each voice is S.recAt, on this device only. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.MP || !X.estMB || !window.ATHAR_LISTS || !window.ATHAR_HOME) return setTimeout(boot, 120);
const L = X.L, num = X.num, esc = X.esc, ic = X.ic, MP = X.MP, LS = window.ATHAR_LISTS, S = () => X.S, D = () => X.D || [], R = X.RECITERS, $ = (q, e) => (e || document).querySelector(q);
const css = document.createElement('style'); css.textContent = `
.rcs-h{display:flex;gap:10px;align-items:center;margin-bottom:10px}.rcs-h .field{flex:1;min-width:0;min-height:48px}
.rcs-row{display:flex;align-items:center;gap:4px;min-height:64px;border-bottom:1px solid rgba(246,241,228,.12)}.rcs-row:last-child{border-bottom:0}
.rcs-m{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:60px;padding:6px 4px;text-align:start;background:none;border:0;color:#f6f1e4;font:inherit;cursor:pointer;border-radius:12px}.rcs-m .t{flex:1;min-width:0;margin:0}.rcs-m b,.rcs-m small{display:block;overflow-wrap:anywhere}.rcs-m b{font-weight:600;line-height:1.6}.rcs-m small{font-size:.8125rem;line-height:1.6;color:#d5cfbd}
.rcs-n{width:34px;flex:none;text-align:center;font-size:.9375rem;color:#e3c684}
.rcs-b{min-width:46px;height:46px;flex:none;display:grid;place-items:center;padding:0 4px;border:0;border-radius:50%;background:none;color:#f6f1e4;font:inherit;font-size:.8125rem;cursor:pointer}.rcs-b.ok{color:#f0cf87}.rcs-b.fav{font-size:1.375rem;color:#f0cf87}
.rcs-row.now .rcs-m b{color:#f5d995}.rcs-row.now .rcs-n{font-weight:700}
.rcs-top{display:flex;align-items:center;gap:16px;margin:4px 0 16px}.rcs-top .t{flex:1;min-width:0}.rcs-top h2{margin:0;font-size:1.375rem;line-height:1.5;color:#f6f1e4;overflow-wrap:anywhere}.rcs-top p{margin:2px 0 0;font-size:.875rem;line-height:1.7;color:#d5cfbd}
.rcs-off{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px 0 10px}.rcs-off span{flex:1;min-width:9rem;font-size:.875rem;line-height:1.7;color:#d5cfbd}.rcs-off .btn{min-height:46px}
.rcs-sh{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px 8px;padding:4px}.rcs-sh button{flex:0 0 84px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 2px;background:none;border:0;border-radius:16px;color:#f6f1e4;font:inherit;font-size:.8125rem;line-height:1.5;text-align:center;cursor:pointer}.rcs-sh .rav{margin:0}.rcs-sh button>span:last-child{margin:0;overflow-wrap:anywhere}
.rcs-ph{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.rcs-ph .chip{position:relative;min-height:44px;cursor:pointer}
.rcs-c{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px 0 10px}.rcs-c .chip{flex:none;min-height:44px}
body.ls-on #app#app#app .scr.lhm .chip{background:#0e2f27!important;color:#f6f1e4!important;border:1px solid rgba(246,241,228,.28)!important;box-shadow:none!important}body.ls-on #app#app#app .scr.lhm .chip.on{background:#e3b65a!important;color:#1c1404!important;border-color:#e3b65a!important;font-weight:700}body.ls-on #app#app#app .scr.lhm .field{background:#0e2f27!important;color:#f6f1e4!important;border:1px solid rgba(246,241,228,.28)!important;box-shadow:none!important}body.ls-on #app#app#app .scr.lhm .field::placeholder{color:#d5cfbd!important;opacity:1}
.pl-acts .btn[data-gplay=go]{flex:1 1 100%}.rcs-m:focus-visible,.rcs-b:focus-visible,.rcs-sh button:focus-visible{outline:3px solid #f0cf87;outline-offset:-2px}`; document.head.append(css);

/* ── what is known about a voice: only what its own name or folder says ── */
const warsh = k => /^warsh\//.test(k), style = k => /mujawwad/i.test(k) ? 'mj' : /muallim/i.test(k) ? 'tc' : /murattal/i.test(k) ? 'mr' : '', STY = () => ({ mj: L('مجوّد', 'Mujawwad'), tc: L('المصحف المعلّم', 'Teaching'), mr: L('مرتّل', 'Murattal') });
const about = k => [warsh(k) ? L('رواية ورش', 'Warsh') : L('رواية حفص', 'Hafs'), STY()[style(k)]].filter(Boolean).join(' · ');
const held = k => (S().audioDl || {})[k] || {}, favs = () => S().gfav = Array.isArray(S().gfav) ? S().gfav : [];
const place = k => { const s = S(), a = (s.recAt || {})[k]; const p = a || (s.resume && s.resume.rec === k ? s.resume : null) || (s.lhist || []).find(h => h.r === k); return p && +p.s >= 1 && +p.s <= 114 ? { s: +p.s, v: +p.v || 1, ct: +p.ct || 0 } : null; };
const at = p => X.mpName(p.s) + ' · ' + L('الآية', 'ayah') + ' ' + num(p.v), mb = b => b >= 1048576e3 ? num((b / 1073741824).toFixed(1)) + ' ' + L('ج.ب', 'GB') : num(Math.max(.1, b / 1048576).toFixed(b < 10485760 ? 1 : 0)) + ' ' + L('م.ب', 'MB');
const fold = t => X.stripA(String(t || '')).toLowerCase().replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[-'’]/g, ' ').trim();
const start = (k, s, v, ct) => X.mpStartFrom(s, v || 1, null, null, { ct, rec: k === S().reciter ? null : k, force: 1 });
const star = k => { const F = favs(), i = F.indexOf(k); i < 0 ? F.push(k) : F.splice(i, 1); X.save(); return i < 0; };
const starBtn = k => { const on = favs().includes(k); return `<button type="button" class="rcs-b fav" data-gfav="${esc(k)}" aria-pressed="${on}" aria-label="${esc(L('مفضّل', 'Favourite') + ': ' + X.recName(k))}">${on ? '★' : '☆'}</button>`; };
const starred = b => { const on = star(b.dataset.gfav); b.textContent = on ? '★' : '☆'; b.setAttribute('aria-pressed', on); };
const open = k => `data-goto="greciter" data-p='${esc(JSON.stringify({ r: k }))}'`;

/* ── all voices ── */
let pick = 'all', word = '';
function library(el) {
  const F = [['all', L('الكل', 'All')], ['fav', L('المفضّلون', 'Favourites')], ['off', L('على هذا الجهاز', 'On this device')], ['mj', L('مجوّد', 'Mujawwad')], ['tc', L('المعلّم', 'Teaching')], ['ws', L('ورش', 'Warsh')]];
  const hit = k => pick === 'all' || (pick === 'fav' ? favs().includes(k) : pick === 'off' ? Object.keys(held(k)).length : pick === 'ws' ? warsh(k) : style(k) === pick);
  const row = r => { const k = r[0], p = place(k), n = Object.keys(held(k)).length, sub = [about(k), p ? at(p) : '', n ? L('سور محفوظة', 'Saved surahs') + ': ' + num(n) : ''].filter(Boolean).join(' · '); return `<div class="rcs-row"><button type="button" class="rcs-m" ${open(k)}>${X.recAvatar(k, 46)}<span class="t"><b>${esc(X.recName(k))}</b><small>${esc(sub)}</small></span></button>${pick === 'fav' && !word && favs().indexOf(k) > 0 ? `<button type="button" class="rcs-b" data-rup="${esc(k)}" aria-label="${esc(L('إلى أعلى', 'Move up') + ': ' + X.recName(k))}">↑</button>` : ''}${starBtn(k)}</div>`; };
  const list = () => { const w = fold(word), A = (pick === 'fav' ? favs().map(k => R.find(r => r[0] === k)).filter(Boolean) : R).filter(r => hit(r[0]) && (!w || fold(r[1] + ' ' + r[2] + ' ' + about(r[0])).includes(w))); $('[data-gn]', el).textContent = num(A.length); $('[data-gl]', el).innerHTML = A.map(row).join('') || `<p class="note" style="padding:18px 4px;line-height:1.8">${w ? L('لا قارئ بهذا الاسم.', 'No reciter with that name.') : pick === 'fav' ? L('اضغط النجمة بجانب القارئ ليظهر هنا.', 'Press the star beside a reciter and they appear here.') : L('لا توجد سور محفوظة بعد. افتح صفحة قارئ ونزّل سورة.', 'No surahs saved yet. Open a reciter’s page and download one.')}</p>`; };
  el.innerHTML = `<div class="scr lhm">${X.title(L('القرّاء', 'Reciters'), '')}
   <input class="field" type="search" data-gs dir="auto" value="${esc(word)}" placeholder="${esc(L('ابحث باسم القارئ أو الرواية', 'Search by name or riwaya'))}" aria-label="${esc(L('ابحث باسم القارئ أو الرواية', 'Search by name or riwaya'))}" style="width:100%;min-height:48px;margin-bottom:10px">
   <div class="rcs-c" role="group" aria-label="${esc(L('اعرض', 'Show'))}">${F.map(([k, t]) => `<button type="button" class="chip ${pick === k ? 'on' : ''}" aria-pressed="${pick === k}" data-rcf="${k}">${t}</button>`).join('')}</div>
   ${shelf()}
   <div class="eyebrow" style="margin:6px 4px 8px">${L('التلاوات', 'Recitations')} · <span data-gn></span></div>
   <div class="card" style="padding:2px 8px!important" data-gl></div>
   <div class="lt-row" style="margin-top:12px"><button type="button" class="btn s2" data-lt-random>${L('قارئ عشوائي', 'Random reciter')}</button><button type="button" class="btn s2" data-goto="stream">${L('بث التلاوة', 'Recitation Stream')}</button></div></div>`;
  list(); $('[data-gs]', el).oninput = e => { word = e.target.value; list(); };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.rup) { const F = favs(), i = F.indexOf(b.dataset.rup); F.splice(i - 1, 0, F.splice(i, 1)[0]); X.save(); list(); const n = el.querySelector(`[data-rup="${CSS.escape(b.dataset.rup)}"]`) || el.querySelector('[data-rup]'); n && n.focus(); } else if (b.dataset.gfav) { starred(b); if (pick === 'fav') list(); } else if (b.dataset.rcf) { pick = b.dataset.rcf; el.querySelectorAll('[data-rcf]').forEach(x => { const on = x.dataset.rcf === pick; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); list(); } }; }
/* the voices this person uses: last heard first, then favourites. Nothing is suggested. */
function shelf() { const A = [...new Set([...(S().recRecent || []), ...favs()])].filter(k => R.some(r => r[0] === k)).slice(0, 12); return A.length ? `<div class="eyebrow" style="margin:12px 4px 6px">${L('قرّاؤك', 'Your reciters')}</div><div class="rcs-sh" data-rcs-shelf>${A.map(k => `<button type="button" ${open(k)}>${X.recAvatar(k, 62)}<span>${esc(X.recName(k))}</span></button>`).join('')}</div>` : ''; }

/* ── downloads: one line, one surah at a time, and it goes on when the page is left ── */
const Q = []; let run = null;
const inQ = (k, s) => Q.some(x => x.k === k && x.s === s), isRun = (k, s) => run && run.k === k && run.s === s;
function dlBtn(k, s) { const n = esc(X.mpName(s)); if (isRun(k, s)) return ['', num(run.p) + '%', L('أوقف تنزيل', 'Stop downloading') + ' ' + n]; if (inQ(k, s)) return ['', '…', L('في الانتظار. اضغط للإلغاء:', 'Waiting. Press to cancel:') + ' ' + n]; return held(k)[s] ? ['ok', ic('check', 18), L('محفوظة على هذا الجهاز', 'Saved on this device') + ': ' + n] : ['', ic('download', 18), L('نزّل', 'Download') + ' ' + n]; }
function paintDl(k, s) { const root = $('#app [data-rcs]'); if (!root || root.dataset.rcs !== k) return; (s ? [s] : D().map((_, i) => i + 1)).forEach(n => { const b = $(`[data-gds="${n}"]`, root); if (!b) return; const [c, h, l] = dlBtn(k, n); b.className = 'rcs-b ' + c; b.innerHTML = h; b.setAttribute('aria-label', l); }); offline(root, k); }
function offline(root, k) { const H = held(k), n = Object.keys(H).length, sz = Object.values(H).reduce((a, b) => a + (+b || 0), 0), busy = run && run.k === k || Q.some(x => x.k === k), t = $('[data-off]', root), b = $('[data-gdl]', root); if (t) t.textContent = L('على هذا الجهاز', 'On this device') + ': ' + num(n) + ' / ' + num(114) + (n ? ' · ' + mb(sz) : ''); if (b) { b.textContent = busy ? L('أوقف التنزيل', 'Stop') : n === 114 ? L('كل السور محفوظة', 'All saved') : L('نزّل كل السور', 'Download all'); b.disabled = !busy && n === 114; } }
async function pump() { if (run) return; let bad = 0; while (Q.length) { const { k, s } = Q.shift(); if (held(k)[s]) continue; run = { k, s, p: 0, ac: new AbortController() }; paintDl(k, s);
    try { await X.audioDownload(s, (v, n) => { if (!run) return; const p = Math.round(v / n * 100); if (p !== run.p) { run.p = p; const b = $(`#app [data-rcs="${CSS.escape(k)}"] [data-gds="${s}"]`); if (b) b.textContent = num(p) + '%'; } }, k, run.ac.signal); }
    catch (e) { if (e && (e.message === 'quota' || (e.name === 'AbortError' && !run.ac.signal.aborted))) Q.length = 0; else if (!(e && e.name === 'AbortError')) bad++; if (bad > 2) Q.length = 0; }
    run = null; paintDl(k, Q.length ? s : 0); }
  if (bad) X.toast(L('لم يكتمل تنزيل بعض السور. تحقّق من الاتصال وأعد المحاولة.', 'Some surahs did not finish. Check your connection and try again.')); }
function stop(k) { for (let i = Q.length - 1; i >= 0; i--) if (Q[i].k === k) Q.splice(i, 1); if (run && run.k === k) run.ac.abort(); paintDl(k); }
function one(k, s) { if (isRun(k, s)) return run.ac.abort(); const i = Q.findIndex(x => x.k === k && x.s === s); if (i >= 0) { Q.splice(i, 1); return paintDl(k, s); } if (held(k)[s]) return gone(k, s); Q.push({ k, s }); paintDl(k, s); pump(); }
function ask(t, note, yes, fn) { const w = X.sheet(t, `<p class="note" style="margin-bottom:14px;line-height:1.8">${note}</p><div class="lt-row"><button type="button" class="btn" data-y>${yes}</button><button type="button" class="btn s2" data-x>${L('إلغاء', 'Cancel')}</button></div>`); $('[data-y]', w).onclick = () => { w.close(); fn(); }; }
function gone(k, s) { ask(X.mpName(s), L('هذه السورة محفوظة على هذا الجهاز وتعمل دون إنترنت.', 'This surah is saved on this device and plays offline.'), L('احذفها من الجهاز', 'Remove from this device'), async () => { await X.audioDelete(s, k); paintDl(k, s); X.toast(L('حُذفت من الجهاز', 'Removed from this device')); }); }

/* ── one reciter ── */
let only = false, find = '', who = '';
function page(el, p) { const r = R.find(x => x[0] === p.r) || R.find(x => x[0] === S().reciter) || R[0], k = r[0]; if (who !== k) { who = k; only = false; find = ''; }
  const pl = place(k), mine = S().reciter === k;
  el.innerHTML = `<div class="scr lhm" data-rcs="${esc(k)}">${X.title(L('القارئ', 'Reciter'), '', starBtn(k))}
   <div class="rcs-top">${X.recAvatar(k, 92)}<div class="t"><h2>${esc(X.recName(k))}</h2><p>${esc(about(k))}${mine ? ' · ' + L('قارئك الحالي', 'Your reciter') : ''}</p><div class="rcs-ph"><label class="chip">${ic('plus', 16)} ${X.recOwn(k) ? L('غيّر الصورة', 'Change picture') : L('أضف صورة', 'Add a picture')}<input type="file" accept="image/*" data-rph-in class="sr"></label>${X.recOwn(k) ? `<button type="button" class="chip" data-rph-rm>${L('احذفها', 'Remove it')}</button>` : ''}</div></div></div>
   <div class="pl-acts" style="margin-top:0"><button type="button" class="btn" data-gplay="${pl ? 'go' : '1'}">${ic('play', 16)} ${pl ? L('أكمل', 'Continue') + ' · ' + esc(at(pl)) : L('تشغيل', 'Play')}</button><button type="button" class="btn s2" data-gshuf>${L('ترتيب عشوائي', 'Shuffle')}</button>${mine ? '' : `<button type="button" class="btn s2" data-gdef>${L('استخدمه في كل التطبيق', 'Use in the whole app')}</button>`}</div>
   <div class="rcs-off"><span data-off role="status"></span><button type="button" class="btn s2" data-gdl></button></div>
   ${(A => A.length ? `<div class="eyebrow" style="margin:4px 4px 6px">${L('في قوائمك', 'In your playlists')}</div><div class="rcs-c">${A.map(l => `<button type="button" class="chip" data-goto="glist" data-p='${esc(JSON.stringify({ id: l.id }))}'>${esc(l.n)}</button>`).join('')}</div>` : '')(LS.all().filter(l => l.items.some(x => x.rec === k)))}
   <div class="rcs-h"><input class="field" type="search" data-rcq dir="auto" value="${esc(find)}" placeholder="${esc(L('ابحث عن سورة', 'Search for a surah'))}" aria-label="${esc(L('ابحث عن سورة', 'Search for a surah'))}"><button type="button" class="chip ${only ? 'on' : ''}" aria-pressed="${only}" data-rco style="min-height:48px;flex:none">${L('المحفوظة فقط', 'Saved only')}</button></div>
   <div class="card" style="padding:2px 8px!important" data-rcl></div></div>`;
  X.audioVerify().then(n => { if (n && el.isConnected && X.cur.r === 'greciter') X.render(); }); const root = $('[data-rcs]', el), draw = () => { const q = fold(find), dig = find.trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), A = D().map((d, i) => [i + 1, d]).filter(([s, d]) => (!only || held(k)[s]) && (!q || (/^\d+$/.test(dig) ? String(s) === dig : fold(d[0] + ' ' + d[1]).includes(q))));
    $('[data-rcl]', el).innerHTML = A.map(([s, d]) => { const [c, h, l] = dlBtn(k, s); return `<div class="rcs-row" data-sr="${s}"><button type="button" class="rcs-m" data-gps="${s}" aria-label="${esc(L('تشغيل', 'Play') + ' ' + X.mpName(s))}"><span class="rcs-n">${num(s)}</span><span class="t"><b>${esc(X.mpName(s))}</b><small>${L('الآيات', 'Ayahs')}: ${num(d[4].length)}</small></span></button><button type="button" class="rcs-b ${c}" data-gds="${s}" aria-label="${esc(l)}">${h}</button><button type="button" class="rcs-b" data-rcm="${s}" aria-label="${esc(L('خيارات', 'Options') + ': ' + X.mpName(s))}">${ic('more', 18)}</button></div>`; }).join('') || `<p class="note" style="padding:18px 4px;line-height:1.8">${q ? L('لا سورة بهذا الاسم.', 'No surah with that name.') : L('لا توجد سور محفوظة لهذا القارئ بعد.', 'No saved surahs for this reciter yet.')}</p>`; offline(root, k); now(); };
  $('[data-rph-in]', el).onchange = e => { const f = e.target.files[0]; if (f) X.recOwnSet(k, f).then(() => { X.toast(L('أُضيفت الصورة، وهي محفوظة على هذا الجهاز فقط.', 'Picture added. It stays on this device.')); X.render(); }).catch(() => X.toast(L('تعذّرت قراءة هذه الصورة', 'This picture could not be read'))); };
  draw(); $('[data-rcq]', el).oninput = e => { find = e.target.value; draw(); };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.gfav) return starred(b); if ('rco' in d) { only = !only; b.classList.toggle('on', only); b.setAttribute('aria-pressed', only); return draw(); }
    if (d.gplay) { const z = place(k); z ? start(k, z.s, z.v, z.ct) : start(k, 1, 1); return X.go('gplayer', {}); }
    if ('gshuf' in d) { X.mpList(D().map((_, i) => ({ s: i + 1, rec: k })), 0, { id: 'rec', mix: 1 }); return X.go('gplayer', {}); }
    if ('rphRm' in d) return X.recOwnSet(k, null).then(() => X.render());
    if ('gdef' in d) { S().reciter = k; X.save(); X.toast(L('قارئك الآن في كل التطبيق', 'Now your reciter in the whole app') + ': ' + X.recName(k)); return X.render(); }
    if (d.gps) { const s = +d.gps; return MP.active && MP.s === s && X.mpRec() === k ? X.mpToggle() : start(k, s, 1); }
    if (d.gds) return one(k, +d.gds);
    if ('gdl' in d) { if (run && run.k === k || Q.some(x => x.k === k)) return stop(k); const A = D().map((_, i) => i + 1).filter(s => !held(k)[s]), M = A.reduce((a, s) => a + X.estMB(s, k), 0); return ask(L('نزّل كل السور', 'Download all'), L('الحجم المتوقع', 'Expected size') + ': ' + mb(M * 1048576) + '. ' + L('يستمر التنزيل ما دام التطبيق مفتوحًا، ويمكنك إيقافه في أي وقت.', 'It goes on while the app is open, and you can stop it at any time.'), L('نزّل', 'Download'), () => { A.forEach(s => { if (!inQ(k, s) && !isRun(k, s)) Q.push({ k, s }); }); paintDl(k); pump(); }); }
    if (d.rcm) { const s = +d.rcm, w = X.sheet(X.mpName(s), `<p class="note" style="margin-bottom:12px">${esc(X.recName(k))}</p><div class="pl-acts"><button type="button" class="btn" data-z="play">${L('تشغيل', 'Play')}</button><button type="button" class="btn s2" data-z="next">${L('شغّله بعد الحالي', 'Play next')}</button><button type="button" class="btn s2" data-z="to">${L('أضف إلى قائمة', 'Add to a playlist')}</button><button type="button" class="btn s2" data-z="read">${L('استمع مع القراءة', 'Listen and read')}</button>${held(k)[s] ? `<button type="button" class="btn s2" data-z="del">${L('احذفها من الجهاز', 'Remove from this device')}</button>` : ''}</div>`);
      w.addEventListener('click', q => { const z = q.target.closest('[data-z]'); if (!z) return; const t = z.dataset.z; w.close(t === 'to' || t === 'del' || t === 'read'); if (t === 'play') start(k, s, 1); else if (t === 'next') { (S().recQ = S().recQ || []).unshift({ s, rec: k }); X.save(); X.toast(L('سيُشغَّل بعد الحالي', 'Plays next')); } else if (t === 'to') LS.addSheet([{ s, rec: k }]); else if (t === 'read') { start(k, s, 1); X.go('reader', { s }); } else if (t === 'del') gone(k, s); }); } }; }
/* the row that is playing */
function now() { const root = $('#app [data-rcs]'); if (!root) return; const s = MP.active && !MP.dua && X.mpRec() === root.dataset.rcs ? MP.s : 0; root.querySelectorAll('.rcs-row').forEach(x => { const on = +x.dataset.sr === s; if (x.classList.contains('now') !== on) { x.classList.toggle('now', on); const m = $('.rcs-m', x); on ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); } }); }
const prev = window.__lsHook; window.__lsHook = () => { prev && prev(); now(); };
window.ATHAR_RECS = { library, page, shelf };
if (/^(gaudio|greciter|gmedia)$/.test(X.cur.r)) X.ensureQuran().then(() => X.render()).catch(() => {});
};
boot();
})();
