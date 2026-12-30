/* The screen always comes back to its full size.
   An iPhone magnifies the page when a small box is touched (a page number, a list) and stays there; it can also leave the page pushed up after the keyboard closes.
   Two fingers on a bar beside a mushaf page magnify the whole app in the same way. This file prevents the first and undoes the rest. */
(() => { 'use strict';
const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), V = window.visualViewport, M = document.querySelector('meta[name=viewport]'); if (!M) return;
const base = M.content + (ios ? ',maximum-scale=1' : ''); if (ios) M.content = base; /* iPhones still let a person magnify on purpose with this; it only stops the automatic jump */
const typing = () => { const a = document.activeElement; return !!a && a !== document.body && (/^(TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable || (a.tagName === 'INPUT' && !/^(range|checkbox|radio|button|file|color|submit)$/.test(a.type))); };
const mushaf = () => !!document.querySelector('.mp-stage,.gq [data-stage],.spread,#qtsheet,.qfs-page');
let t = 0; function full() { if (typing()) return; if (window.scrollX || window.scrollY) window.scrollTo(0, 0); const d = document.documentElement, b = document.body; if (d.scrollTop) d.scrollTop = 0; if (b.scrollTop) b.scrollTop = 0;
  if (V && V.scale > 1.01) { M.content = 'width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover'; clearTimeout(t); t = setTimeout(() => { M.content = base; }, 350); } }
let q = 0; const soon = ms => { clearTimeout(q); q = setTimeout(full, ms); };
document.addEventListener('focusout', () => soon(140)); document.addEventListener('change', e => { if (e.target.tagName === 'SELECT') { if (mushaf()) e.target.blur(); soon(160); } }, true);
let h0 = V ? V.height : 0, w0 = innerWidth; if (V) V.addEventListener('resize', () => { const grew = V.height > h0 + 60; h0 = V.height; if (grew || innerWidth !== w0) { w0 = innerWidth; soon(120); } }); /* the keyboard went away, or the phone was turned */
/* over a mushaf page, two fingers belong to the page itself, never to the whole app */
['gesturestart', 'gesturechange'].forEach(k => document.addEventListener(k, e => { if (mushaf()) e.preventDefault(); }, { passive: false }));
document.addEventListener('touchmove', e => { if (e.touches.length > 1 && mushaf() && e.cancelable) e.preventDefault(); }, { passive: false });
let at = ''; setInterval(() => { const c = (window.__AX && window.__AX.cur) || {}, k = c.r + '|' + ((c.p && c.p.page) || ''); if (k !== at) { const first = !at; at = k; if (!first) soon(200); } }, 400);
window.ATHAR_VIEW = { full };
})();
