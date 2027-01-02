/* ATHAR 3.99.72: the same step for the mushafs that are not made of pages (Quran Majeed, Quran Tayiba, the riwayat mushaf):
   one button opens the page you are on in the King Fahd Complex coloured tajweed mushaf, and the way back returns here. app.js draws the page itself. */
(() => { 'use strict';
const boot = () => { const X = window.__AX, app = document.getElementById('app'); if (!X || !X.SCREENS || !app) return setTimeout(boot, 250);
const { L } = X;
const open = () => { const c = X.cur, P = X.S.pos || {}, p = c.p || {}, s = c.r === 'qread' || c.r === 'qpages' ? +(X.S.qr || {}).s || P.s || 1 : P.s || 1, v = c.r === 'qread' || c.r === 'qpages' ? +(X.S.qr || {}).v || (s === P.s ? P.v : 1) || 1 : P.v || 1;
  X.meta().then(() => { X.S.tjFrom = { r: c.r, p: { r: p.r }, v: [X.S.mpFrame ? 1 : 0, X.S.mushafZoomMode || 0] }; X.S.mpFrame = 0; X.S.mushafZoomMode = 0; X.S.mushafWordsMax = false; X.save(); ['qmjsheet', 'qtsheet'].forEach(i => { const e = document.getElementById(i); if (e) e.dataset.tjgo = 1; }); X.hapt && X.hapt(8); X.go('printed', { copy: 'tj', step: 1, s, v, page: X.posPageFor(s, v) }, false); }); };
const btn = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('data-tj-open', ''); b.setAttribute('aria-label', L('افتح الصفحة نفسها في مصحف التجويد الملوّن', 'Open the same page in the coloured tajweed mushaf')); b.title = L('تجويد ملوّن', 'Coloured tajweed'); b.innerHTML = `<img src="art/obj/tajweed.webp" alt="" width="30" height="30" decoding="async">`; b.onclick = e => { e.stopPropagation(); open(); }; return b; };
const look = () => { let h = document.querySelector('#qmjsheet .qfs'); if (h && !h.querySelector('[data-tj-open]')) h.prepend(btn('qb tj-in'));
  h = document.querySelector('#qtsheet header .qtctl'); if (h && !h.parentNode.querySelector('[data-tj-open]')) h.before(btn('qtb tj-in'));
  if (X.cur && (X.cur.r === 'qpages' || X.cur.r === 'qread')) { const t = app.querySelector('.qfs-top'); if (t && !t.querySelector('[data-tj-open]')) t.lastElementChild.before(btn('ib tj-in')); } };
const ob = new MutationObserver(() => { clearTimeout(look.t); look.t = setTimeout(look, 80); }); ob.observe(document.body, { childList: true }); ob.observe(app, { childList: true }); look(); };
boot(); })();
