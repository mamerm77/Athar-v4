/* ATHAR: reading that does not stop at the end of a surah. In the text readers, scrolling on past the end opens the next surah
   and pulling back past the start opens the one before it; auto-scroll goes on by itself. Page views turn to the next page the same way.
   Reaching the end is not enough: the reader has to keep scrolling, so the last ayahs are never taken away. */
(() => { 'use strict';
const boot = () => { const X = window.__AX, app = document.getElementById('app'); if (!X || !X.SCREENS || !app) return setTimeout(boot, 200);
const { L, esc } = X, NEED = 90; let pill = null, y0 = 0, t0 = null, wh = 0, wt = 0, edge = 0, edgeAt = 0, busy = 0, hold = 0;
const nm = s => X.SNM(X.D[s - 1]);
const where = () => { const c = X.cur || {}, p = c.p || {}; if (document.querySelector('#qmjsheet,#qtsheet,#layer .sheet,dialog[open]')) return null;
  if (c.r === 'reader') { const s = Math.max(1, Math.min(114, +p.s || 1)); return { s, next: s < 114 && nm(s + 1), prev: s > 1 && nm(s - 1), go: d => X.go('reader', { s: s + d, v: d > 0 ? 1 : X.D[s - 2][4].length, view: p.view, copy: p.copy }, false) }; }
  if (c.r === 'qread') { const s = +document.querySelector('#app [data-qs]')?.value || +p.s || 1; return { s, next: s < 114 && nm(s + 1), prev: s > 1 && nm(s - 1), go: d => { X.go('qread', { r: p.r, s: s + d }, false); app.scrollTop = 0; if (d < 0) { let n = 0; const f = () => { if (document.querySelector('#app [data-qreadbody]')) app.scrollTop = app.scrollHeight - app.clientHeight - 260; else if (n++ < 30) setTimeout(f, 100); }; setTimeout(f, 60); } } }; }
  if (c.r === 'qpages') { const b = d => document.querySelector(`#app [data-qpn="${d}"]`); return b(1) && { next: L('الصفحة التالية', 'Next page'), prev: L('الصفحة السابقة', 'Previous page'), go: d => { b(d).click(); app.scrollTop = 0; } }; }
  return null; };
const at = d => d > 0 ? app.scrollTop + app.clientHeight >= app.scrollHeight - 3 : app.scrollTop <= 1;
const show = (d, k, w) => { if (!pill) { pill = document.createElement('div'); pill.className = 'flow-p'; pill.setAttribute('aria-hidden', 'true'); document.body.appendChild(pill); } const n = d > 0 ? w.next : w.prev; pill.innerHTML = `<i style="transform:scaleX(${Math.min(1, k).toFixed(2)})"></i><span>${d > 0 ? '↓' : '↑'} ${esc(n)}</span>`; pill.classList.toggle('up', d < 0); pill.classList.add('in'); clearTimeout(hold); hold = setTimeout(hide, 700); };
const hide = () => pill && pill.classList.remove('in');
const turn = (d, w) => { if (busy) return; busy = 1; setTimeout(() => { busy = 0; }, 900); wh = 0; t0 = null; hide(); if (X.hapt) X.hapt(8); w.go(d); app.classList.remove('flow-n', 'flow-b'); void app.offsetWidth; app.classList.add(d > 0 ? 'flow-n' : 'flow-b'); setTimeout(() => app.classList.remove('flow-n', 'flow-b'), 320); };
const pull = (d, amount) => { const w = where(); if (!w || busy || !(d > 0 ? w.next : w.prev)) return; show(d, amount / NEED, w); if (amount >= NEED) turn(d, w); };
app.addEventListener('touchstart', e => { t0 = null; if (e.touches.length !== 1) return; y0 = e.touches[0].clientY; t0 = at(1) ? 1 : at(-1) ? -1 : 0; if (at(1) && at(-1)) t0 = 2; }, { passive: true });
app.addEventListener('touchmove', e => { if (!t0 || e.touches.length !== 1) return; const m = y0 - e.touches[0].clientY; if (m > 24 && t0 > 0 && at(1)) pull(1, m - 24); else if (m < -24 && t0 !== 1 && at(-1)) pull(-1, -m - 24); }, { passive: true });
app.addEventListener('wheel', e => { const d = Math.sign(e.deltaY); if (!d || e.ctrlKey) return; const n = Date.now(); if (!at(d)) { edge = 0; wh = 0; return; } if (edge !== d || n - wt > 1200) { if (edge !== d) edgeAt = n; edge = d; wh = 0; } wt = n; if (n - edgeAt < 350) return; wh += Math.min(60, Math.abs(e.deltaY)); pull(d, wh / 2.6); }, { passive: true });
/* auto-scroll waits at the end long enough to finish the last lines, then goes on */
let end = 0; setInterval(() => { if (!window.__asOn || !at(1)) { end = 0; return; } const w = where(); if (!w || !w.next) return; if (!end) { end = Date.now(); return; } if (Date.now() - end > 2500) { end = 0; turn(1, w); } }, 400);
const css = document.createElement('style'); css.textContent = `.flow-p{position:fixed;z-index:40;inset-inline:0;margin-inline:auto;bottom:calc(env(safe-area-inset-bottom) + 108px);width:max-content;max-width:80vw;padding:10px 20px;border-radius:999px;overflow:hidden;background:var(--cardSolid);color:var(--ink);border:1px solid var(--line);font-size:16px;font-weight:700;opacity:0;transition:opacity .18s;pointer-events:none}.flow-p.up{bottom:auto;top:calc(env(safe-area-inset-top) + 76px)}.flow-p.in{opacity:1}.flow-p i{position:absolute;inset:0;background:color-mix(in srgb,var(--accent) 34%,transparent);transform-origin:center;transform:scaleX(0)}.flow-p span{position:relative}
@keyframes flow-n{from{opacity:.2;transform:translateY(34px)}}@keyframes flow-b{from{opacity:.2;transform:translateY(-34px)}}.flow-n>*{animation:flow-n .28s ease-out}.flow-b>*{animation:flow-b .28s ease-out}@media (prefers-reduced-motion:reduce){.flow-n>*,.flow-b>*{animation:none}}
body:where([data-has~=qmjsheet] *):not(#z) .asbtn{z-index:81}`; document.head.appendChild(css); };
boot(); })();
