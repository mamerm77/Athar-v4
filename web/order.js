/* ATHAR button order, stage 1 (Qur'an pages).
   One reading bar: Listen, Index, Bookmark, View, More. One previous/next strip.
   Every button here presses the app's own existing control, so no feature is removed. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 200);
const L = X.L, ic = X.ic, num = X.num, esc = X.esc, $ = (s, r) => (r || document).querySelector(s), app = $('#app');
const press = (s, r) => { const b = $(s, r); if (b && !b.disabled) b.click(); return !!b; };
const LB = () => ({ play: L('استماع', 'Play'), pause: L('إيقاف', 'Pause'), idx: L('الفهرس', 'Index'), bm: L('علامة', 'Bookmark'), view: L('العرض', 'View'), more: L('المزيد', 'More') });
const bar = () => { const t = LB(), n = document.createElement('div'); n.className = 'ordbar'; n.setAttribute('role', 'toolbar'); n.setAttribute('aria-label', L('أدوات القارئ', 'Reader controls'));
  n.innerHTML = [['play', 'play'], ['idx', 'list'], ['bm', 'bookmark'], ['view', 'sun'], ['more', 'more']].map(([k, i]) => `<button type="button" data-ord="${k}" aria-label="${esc(t[k])}">${ic(i, 20)}<span>${esc(t[k])}</span></button>`).join(''); return n; };
const playing = (n, on) => { const b = $('[data-ord=play]', n), v = on ? '1' : '0'; if (!b || b.dataset.on === v) return; b.dataset.on = v; const t = LB()[on ? 'pause' : 'play']; b.setAttribute('aria-label', t); b.innerHTML = `${ic(on ? 'pause' : 'play', 20)}<span>${esc(t)}</span>`; };
const pressed = (b, on) => { const v = String(!!on); if (b && b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v); };

/* ---- previous / next ---- */
const cp = () => (X.cur && X.cur.p) || {}, ayN = s => { const D = X.D; return D && D[s - 1] ? D[s - 1][4].length : 0; };
const ayPos = () => { const p = cp(), s = +p.s || 1, v = +p.v || 1, n = ayN(s); return n ? L(`آية ${num(v)} من ${num(n)}`, `Ayah ${num(v)} of ${num(n)}`) : ''; };
const PN = {
  wbw: { p: '[data-wp]', n: '[data-wn]', row: 1, pos: ayPos },
  irab: { p: '[data-ir-prev]', n: '[data-ir-next]', pos: ayPos },
  qtafsir: { p: '[data-tp]', n: '[data-tn]', pos: ayPos },
  itafsir: { p: '[data-iv]', n: '[data-iv]', last: 1, main: '[data-ip]', pos: ayPos },
  qpage: { p: '[data-qprev]', n: '[data-qnext]', pos: () => L(`صفحة ${num((X.S.qPage || {})[X.S.qMush || 'v2'] || 1)} من ${num(604)}`, `Page ${num((X.S.qPage || {})[X.S.qMush || 'v2'] || 1)} of ${num(604)}`) },
  stream: { p: '[data-st-prev]', n: '[data-st-next]', main: '[data-st-play]', pos: () => { const t = $('#app .card .tag'); return t ? t.textContent.trim() : ''; } },
  qmatn: { p: '[data-qcn="-1"]', n: '[data-qcn="1"]', pos: () => { const s = $('[data-qch]', app); return s ? L(`باب ${num(s.selectedIndex + 1)} من ${num(s.options.length)}`, `Chapter ${num(s.selectedIndex + 1)} of ${num(s.options.length)}`) : ''; } },
  qcmp: { p: '[data-qnav="-1"]', n: '[data-qnav="1"]', pos: () => { const s = $('[data-qan]', app); return s ? s.textContent : ''; }, src: '[data-qan]' },
  qsci: { p: '[data-qnav="-1"]', n: '[data-qnav="1"]', pos: () => { const s = $('[data-qan]', app); return s ? s.textContent : ''; }, src: '[data-qan]' } };
let pn = null, sig = '';
const find = c => { const a = [...app.querySelectorAll(c.p)], b = [...app.querySelectorAll(c.n)]; return a.length && b.length ? [a[0], b[b.length - 1]] : null; };
const strip = () => { const r = (X.cur || {}).r, c = PN[r], f = c && find(c);
  if (!f) { if (pn && !pn.hidden) { pn.hidden = true; sig = ''; } document.body.classList.remove('ord-pn'); return; }
  const mid = c.main && $(c.main, app), jump = c.go && $(c.go, app);
  f.concat(mid || [], jump || [], (c.src && $(c.src, app)) || []).forEach(e => { if (!e.classList.contains('ord-src')) e.classList.add('ord-src'); });
  if (!pn) { pn = document.createElement('div'); pn.id = 'ord-pn'; pn.setAttribute('role', 'group'); document.body.appendChild(pn);
    pn.addEventListener('click', e => { const b = e.target.closest('[data-op]'), c2 = PN[(X.cur || {}).r]; if (!b || !c2) return; const g = find(c2); if (!g) return; const k = b.dataset.op; (k === 'prev' ? g[0] : k === 'next' ? g[1] : $(k === 'main' ? c2.main : c2.go, app) || { click() {} }).click(); setTimeout(strip, 30); }); }
  const mt = mid ? mid.textContent.trim() : jump ? jump.textContent.trim() : '', pos = c.pos(), on = mid && /pause|إيقاف/i.test(mt), s = [r, L('a', 'e'), f[0].disabled, f[1].disabled, mt, pos, !!(mid && mid.disabled)].join('|');
  if (s !== sig) { sig = s; const foc = document.activeElement && pn.contains(document.activeElement) ? document.activeElement.dataset.op : '';
    pn.setAttribute('aria-label', L('السابق والتالي', 'Previous and next'));
    pn.innerHTML = `<button type="button" data-op="prev" ${f[0].disabled ? 'disabled' : ''}><span class="flip">${ic('back', 18)}</span><span>${L('السابق', 'Previous')}</span></button><div class="m">${mid ? `<button type="button" class="btn" data-op="main" ${mid.disabled ? 'disabled' : ''}>${ic(on ? 'pause' : 'play', 18)}<span>${esc(mt)}</span></button>` : jump ? `<button type="button" data-op="go" aria-label="${esc(jump.getAttribute('aria-label') || mt)}"><span>${esc(mt)}</span></button>` : ''}${pos ? `<span class="pos" aria-live="polite">${esc(pos)}</span>` : ''}</div><button type="button" data-op="next" ${f[1].disabled ? 'disabled' : ''}><span>${L('التالي', 'Next')}</span><span class="flip">${ic('chev', 18)}</span></button>`;
    if (foc) { const q = $(`[data-op=${foc}]`, pn); q && q.focus(); } }
  pn.hidden = !!X.S.kidsMode; document.body.classList.toggle('ord-pn', !pn.hidden); seat(); };
/* sit above whatever is at the bottom: the navigation bar and the audio player */
const seat = () => { if (pn && !pn.hidden) seatOf(pn); };
const seatOf = pn => { let top = innerHeight; ['#nav .dock', '#nav>*', '.crystal', '#athar-mp'].forEach(q => document.querySelectorAll(q).forEach(e => { const b = e.getBoundingClientRect(), c = getComputedStyle(e); if (b.height > 20 && b.width > innerWidth * .3 && b.height < 260 && b.top > innerHeight * .4 && b.top < innerHeight && c.visibility !== 'hidden' && +c.opacity > .1 && !(e.closest('#nav') && document.body.classList.contains('navhide'))) top = Math.min(top, b.top); }));
  const v = `calc(${Math.max(0, Math.round(innerHeight - top))}px + ${top < innerHeight ? '10px' : '16px + env(safe-area-inset-bottom)'})`; if (pn.dataset.b !== v) { pn.dataset.b = v; pn.style.bottom = v; } };

/* ---- printed + reader: what left the bar goes into Index and View ---- */
const lastSheet = () => { const a = document.querySelectorAll('.sheet'); return a[a.length - 1]; };
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.mp-dock6 [data-idx],.mp-dock6 [data-rd-idx],.mp-dock6 [data-aa]'); if (!b) return; const view = 'aa' in b.dataset, dock = b.closest('.mp-dock6');
  setTimeout(() => { const w = lastSheet(), box = w && $('[data-b]', w); if (!box || $('.ord-row', box)) return;
    if (!view) { box.insertAdjacentHTML('afterbegin', `<div class="ord-row"><button type="button" class="btn s2" data-ord-srch>${ic('search', 18)} ${L('بحث في القرآن', 'Search the Qur’an')}</button></div>`);
      $('[data-ord-srch]', box).onclick = () => { w.close ? w.close(true) : w.remove(); setTimeout(() => press('[data-srch],[data-rd-srch]', dock), 60); }; }
    else { const z = $('#app [data-zoom-cycle]'); if (!z) return; box.insertAdjacentHTML('afterbegin', `<div class="ord-row"><button type="button" class="btn s2" data-ord-zoom aria-live="polite"></button></div>`); const q = $('[data-ord-zoom]', box), pt = () => { q.textContent = L('تكبير الصفحة: ', 'Page zoom: ') + z.textContent; }; pt(); q.onclick = () => { z.click(); pt(); }; } }, 0); });

/* ---- Majeed ---- */
const majeed = root => { const q = $('.qbar[data-bar]', root); if (!q || !$('[data-a=pp]', q)) return; let n = $('.ordbar', root);
  if (!n) { n = bar(); root.appendChild(n);
    ['smaller', 'bigger', 'tr', 'lay', 'lh', 'tj'].forEach(k => { const b = $(`[data-a=${k}]`, q); if (b) b.classList.add('ord-l', 'ord-v'); }); ['prevV', 'prevA', 'nextA', 'nextV', 'rep', 'slp', 'mem', 'study', 'mush'].forEach(k => { const b = $(`[data-a=${k}]`, q); if (b) b.classList.add('ord-l', 'ord-m'); });
    const th = $('.qgrp:last-of-type .qb.sm', q) || $('.qb.sm', q), thw = th && th.closest('.qgrp>*'); if (thw) { thw.classList.add('ord-v'); th.classList.add('ord-l'); }
    const ctl = $('[data-ctl]', root), rec = ctl && ctl.children[1]; if (rec) { rec.classList.add('ord-m', 'ord-wide'); q.prepend(rec); }
    const set = k => { const on = k && root.dataset.op !== k; if (on) root.dataset.op = k; else delete root.dataset.op; if (k !== 'idx' || !on) root.classList.remove('qopen'); ['view', 'more'].forEach(x => $(`[data-ord=${x}]`, n).setAttribute('aria-expanded', String(root.dataset.op === x))); };
    n.addEventListener('click', e => { const b = e.target.closest('[data-ord]'); if (!b) return; e.stopPropagation(); const k = b.dataset.ord; if (k === 'play') press('[data-a=pp]', q); else if (k === 'bm') press('[data-a=bm]', q); else if (k === 'idx') { const o = root.classList.contains('qopen'); set(); root.classList.toggle('qopen', !o); } else { root.classList.remove('qopen'); set(k); } sync(); });
    root.addEventListener('click', e => { if (root.dataset.op && !e.composedPath().some(x => x.matches && x.matches('.qbar,.ordbar,.qmenu,.qhd'))) set(); });
    const x = $('[data-x]', root); if (x) { x.innerHTML = `<span class="flip">${ic('back', 20)}</span>`; const t = L('رجوع', 'Back'); x.setAttribute('aria-label', t); x.title = t; } }
  if (root.classList.contains('qhide') && root.dataset.op) delete root.dataset.op;
  q.querySelectorAll('.ord-l').forEach(b => { const t = b.getAttribute('aria-label') || b.title || ''; if (b.dataset.ol !== t) b.dataset.ol = t; });
  playing(n, $('[data-a=pp]', q).getAttribute('aria-pressed') === 'true'); pressed($('[data-ord=bm]', n), $('[data-a=bm]', q).getAttribute('aria-pressed') === 'true'); };

/* ---- Tayiba ---- */
const tayiba = root => { const f = $('footer.qtplayer', root), pp = $('[data-a=pp]', root); if (!f || !pp) return; let n = $('.ordbar', root);
  if (!n) { n = bar(); f.appendChild(n); const mk = k => { const d = document.createElement('div'); d.className = 'ordpanel'; d.dataset.pn = k; d.hidden = true; root.appendChild(d); return d; }, I = mk('idx'), V = mk('view'), M = mk('more'), C = k => $(`[data-c="${k}"]`, root), A = k => $(`[data-a="${k}"]`, root);
    I.append(C('surah'), C('juz'), C('pageSel')); const z = document.createElement('div'); z.className = 'ordz'; z.append(A('zout'), A('zfit'), A('zin'), A('zreset')); V.append(z, C('layout'), C('paper'));
    const ay = document.createElement('div'); ay.className = 'ordz'; ay.append(A('prevA'), A('nextA')); M.append(C('reciter'), C('speed'), C('rep'), C('loop'), C('sleep'), A('mem'), ay, $('.qtsrc', root));
    [['prevA', L('الآية السابقة', 'Previous ayah')], ['nextA', L('الآية التالية', 'Next ayah')], ['mem', L('احفظ مقطعًا', 'Memorise a passage')]].forEach(([k, t]) => A(k).insertAdjacentHTML('beforeend', `<span>${esc(t)}</span>`));
    pp.classList.add('ord-src'); const sep = $('.qtpill i', root); sep && sep.remove();
    const set = k => [I, V, M].forEach(d => { d.hidden = d.dataset.pn !== k || !d.hidden; $(`[data-ord=${d.dataset.pn}]`, n).setAttribute('aria-expanded', String(!d.hidden)); });
    n.addEventListener('click', e => { const b = e.target.closest('[data-ord]'); if (!b) return; const k = b.dataset.ord; if (k === 'play') { set(); pp.click(); } else if (k === 'bm') { set(); press('[data-a=pagebm]', root); } else { z.hidden = !!$('[data-host]', root).hidden; set(k); } setTimeout(sync, 30); });
    $('main', root).addEventListener('pointerdown', () => set(), true);
    const x = $('header [data-x]', root); if (x) { x.innerHTML = `<span class="flip">${ic('back', 20)}</span>`; const t = L('رجوع', 'Back'); x.setAttribute('aria-label', t); x.title = t; }
    window.dispatchEvent(new Event('resize')); }
  playing(n, pp.dataset.on === '1'); pressed($('[data-ord=bm]', n), $('[data-a=pagebm]', root).getAttribute('aria-pressed') === 'true'); };

/* ---- golden mushaf: same bar inside its tap-to-show controls ---- */
const rows = (t, a, el) => { const w = X.sheet(t, `<div class="card list" style="padding:2px 12px">${a.map(([k, i, x]) => `<button type="button" class="li" data-gk="${k}" style="min-height:52px">${ic(i, 20)}<span class="grow">${esc(x)}</span><span class="flip">${ic('chev', 18)}</span></button>`).join('')}</div>`); w.addEventListener('click', e => { const b = e.target.closest('[data-gk]'); if (!b) return; w.close(true); setTimeout(() => press(`[data-${b.dataset.gk}]`, el), 60); }); };
const golden = root => { const bb = $('[data-bb]', root), bro = $('[data-bro]', root); if (!bb || !bro) return; let n = $('.ordbar', bb);
  if (!n) { n = bar(); bb.appendChild(n); n.addEventListener('click', e => { const b = e.target.closest('[data-ord]'); if (!b) return; e.stopPropagation(); const k = b.dataset.ord; if (k === 'play') press('[data-play]', root); else if (k === 'idx') press('[data-ix]', root); else if (k === 'bm') press('[data-rt] [data-bm]', root);
      else if (k === 'view') rows(L('العرض', 'View'), [['vm', 'menu', L('طريقة العرض', 'Reading layout')], ['set', 'settings', L('الألوان والمظهر', 'Colours and look')], ['zi', 'plus', L('تكبير', 'Zoom in')], ['zo', 'search', L('تصغير', 'Zoom out')]].map(r => r[0] === 'zo' ? ['zo', 'back', r[2]] : r), root);
      else rows(L('المزيد', 'More'), [['se', 'search', L('بحث في القرآن', 'Search the Qur’an')], ['kh', 'book', L('الختمة', 'Khatmah')], ['tafs', 'list', L('خيارات الآية', 'Ayah actions')], ['rep', 'undo', L('تكرار الصفحة', 'Repeat this page')]], root); setTimeout(sync, 60); }); }
  const d = bro.style.display === 'none' ? 'none' : ''; if (n.style.display !== d) n.style.display = d; const m = X.MP || {}; playing(n, m.active && (m.playing || m.loading)); };

/* ---- stage 2: one gold main button above the navigation, choices in one row (Today, Prayer, Adhkar, Khatmah, Settings) ---- */
/* the calm polish is for every ordinary page; the mushaf readers and the golden section keep their own look */
const PLAIN = { majeed: 1, tayiba: 1, printed: 1, spread: 1, reader: 1, golden: 1, goldenr: 1, goldenOld: 1, kids: 1, gkids: 1 };
const ONE = '.scr>button.btn.w:not(.s2),.scr>.card>button.btn.w:not(.s2)';
const MAIN = { calm: ONE, walk: ONE, car: ONE, letter: ONE, plan: ONE, khplans: ONE, reflect: '[data-sv]', hifzstudio: '.scr>.card .btn[data-go]:not(.s2)', review: '.btn[data-goto]:not(.s2)', salah: '[data-markall]', khatmah: 'button.btn.w[data-ok],.scr>button.btn.w:not(.s2)' };
let mb = null, msig = '';
const main = () => { const r = (X.cur || {}).r, q = MAIN[r], o = q && $(q, app), show = !!o && !(pn && !pn.hidden) && !X.S.kidsMode;
  if (!show) { if (mb && !mb.hidden) mb.hidden = true; msig = ''; document.body.classList.remove('ord-main'); return; }
  if (!o.classList.contains('ord-src')) o.classList.add('ord-src');
  if (!mb) { mb = document.createElement('div'); mb.id = 'ord-mb'; mb.innerHTML = '<button type="button" class="btn w"></button>'; document.body.appendChild(mb); mb.firstChild.onclick = () => { const z = $(MAIN[(X.cur || {}).r] || 'x-none', app); if (z) z.click(); setTimeout(sync, 30); }; }
  const s = o.innerHTML + o.disabled; if (s !== msig) { msig = s; mb.firstChild.innerHTML = o.innerHTML; mb.firstChild.disabled = o.disabled; }
  mb.hidden = false; document.body.classList.add('ord-main'); seatOf(mb); };
const rowUp = () => { app.querySelectorAll('.chips').forEach(c => { if (c.closest('details') || c.dataset.ordRow) return; const k = [...c.children]; if (k.length < 5 || getComputedStyle(c).flexWrap !== 'wrap') return; c.dataset.ordRow = 1; c.classList.add('ord-one');
    const on = c.querySelector('.on'); if (on) c.scrollLeft = on.offsetLeft - (c.clientWidth - on.offsetWidth) / 2;
    if (k.length > 8) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ord-all'; const l = () => { b.textContent = c.classList.contains('ord-one') ? L('عرض الكل', 'Show all') : L('صف واحد', 'One row'); b.setAttribute('aria-expanded', String(!c.classList.contains('ord-one'))); }; l(); b.onclick = e => { e.stopPropagation(); c.classList.toggle('ord-one'); l(); }; c.insertAdjacentElement('afterend', b); } });
  const st = $('.set-tabs', app); if (st && !st.dataset.ordRow) { st.dataset.ordRow = 1; const on = st.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); } };
const calm = () => { const on = !PLAIN[(X.cur || {}).r] && !$('#app .gq,#app .mp-dock6'); document.body.classList.toggle('calm', on); if (document.body.dataset.calmRoute !== (X.cur || {}).r) document.body.dataset.calmRoute = (X.cur || {}).r || ''; if (on) rowUp(); main(); };

let t = 0; const sync = () => { t = 0; try { calm(); } catch (e) { console.warn('order: calm', e); } try { strip(); } catch (e) { console.warn('order: strip', e); }
  try { let r; if ((r = document.getElementById('qmjsheet'))) majeed(r); if ((r = document.getElementById('qtsheet'))) tayiba(r); if ((r = $('#app .gq[data-root]'))) golden(r); } catch (e) { console.warn('order: bar', e); }
  const dk = $('#app .mp-dock6'); document.body.classList.toggle('ord-dock', !!dk); document.body.classList.toggle('ord-dockup', !!dk && !dk.closest('.chrome-off'));
  /* the golden section's inner pages had no way back at the top */
  const G = ['gapp', 'gqmap', 'gbeads', 'gaudio', 'qada']; if (G.includes((X.cur || {}).r) && !$('#app [data-back]')) { const row = $('#app .gq .ghead'); if (row && row.querySelector(':scope>b')) { const t = row.querySelector(':scope>b'), w = document.createElement('span'); w.className = 'ord-gb'; row.insertBefore(w, t); w.innerHTML = `<button type="button" class="gico" data-back aria-label="${L('رجوع', 'Back')}"><span class="flip">${ic('back', 20)}</span></button>`; w.appendChild(t); } } };
const ask = () => { if (!t) t = requestAnimationFrame(sync); };
new MutationObserver(ask).observe(app, { childList: true, subtree: true }); new MutationObserver(ask).observe(document.body, { childList: true });
setInterval(() => { if (!document.hidden) sync(); }, 600); addEventListener('resize', ask); sync(); window.ATHAR_ORDER = { sync, routes: Object.keys(PN) }; };
boot(); })();
