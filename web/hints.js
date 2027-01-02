/* ATHAR: how-to-use hints are shown as a short highlight, never as fixed text on the page.
   UH(text) marks a hint. When a page draws it, the text leaves the layout (screen readers still find it) and appears once
   in a highlight for up to three seconds. It is shown once on this device, and never again. */
(() => { 'use strict';
const KEY = 'athar.hints.v1'; let once; try { once = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { once = new Set(); }
const id = s => { let h = 7; for (const c of s.replace(/[0-9٠-٩]+/g, '#')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); }, keep = s => { once.add(id(s)); try { localStorage.setItem(KEY, JSON.stringify([...once])); } catch (e) {} };
const ALL = new Set(), Q = []; let seen = new Set(), at = '', box = null, busy = 0, tm = 0;
window.UH = s => { if (typeof s === 'string' && s.trim()) ALL.add(s); return s; };
const here = () => { const c = (window.__AX && window.__AX.cur) || {}; return c.r || window.ATHAR_MAP.hash(); };
const next = () => { clearTimeout(tm); if (!Q.length) { busy = 0; if (box) box.classList.remove('in'); return; } busy = 1; const { s, r } = Q.shift(); if (r !== here()) return next();
  if (!box || !box.isConnected) { box = document.createElement('div'); box.className = 'uh-pop'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box); }
  keep(s); box.textContent = s; void box.offsetWidth; box.classList.add('in'); tm = setTimeout(() => { box.classList.remove('in'); setTimeout(next, 260); }, s.length < 45 ? 2200 : 2900); };
const say = s => { const r = here(); if (r !== at) { at = r; seen = new Set(); Q.length = 0; if (box) box.classList.remove('in'); clearTimeout(tm); busy = 0; } if (seen.has(s) || once.has(id(s))) return; seen.add(s); if (Q.length > 1) return; Q.push({ s, r }); if (!busy) { busy = 1; tm = setTimeout(next, 350); } };
/* a tip belongs to its own page: leaving the page takes it away */
const left = () => { if (at && here() !== at) { at = ''; seen = new Set(); Q.length = 0; if (box) box.classList.remove('in'); clearTimeout(tm); busy = 0; } };
/* the highlight waits until the place it speaks about is really in view */
const io = new IntersectionObserver(es => es.forEach(e => { const t = e.target; if (!e.isIntersecting) return; io.unobserve(t); if (t.checkVisibility && !t.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return void setTimeout(() => t.isConnected && io.observe(t), 400); /* a page still fading in */ say(t._uh); }));
const mark = (e, s) => { e.classList.add('uh-off'); e._uh = s; io.observe(e); };
const scan = n => { if (!ALL.size) return; const el = n.nodeType === 3 ? n.parentNode : n; if (!el || el.nodeType !== 1 || (box && box.contains(el)) || /^(SCRIPT|STYLE)$/.test(el.tagName)) return; const all = el.textContent; if (!all) return;
  for (const s of ALL) { if (!all.includes(s)) continue; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), hit = []; while (w.nextNode()) if (w.currentNode.data.includes(s) && !w.currentNode.parentNode.closest('.uh-off,.uh-pop,button,textarea')) hit.push(w.currentNode);
    for (const t of hit) { const p = t.parentNode, whole = p !== document.body && p.textContent.replace(/[‹›·\s]/g, '') === s.replace(/[‹›·\s]/g, ''); if (whole) mark(p, s); else { const i = t.data.indexOf(s), z = document.createElement('span'); z.textContent = s; mark(z, s); const b = document.createTextNode(t.data.slice(i + s.length)); t.data = t.data.slice(0, i).replace(/\s·\s*$/, ''); t.after(z, b); } }
  } };
const css = document.createElement('style'); css.textContent = `.uh-off{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}
.uh-pop{position:fixed;z-index:2147483000;inset-inline:0;margin-inline:auto;width:max-content;max-width:min(80vw,380px);bottom:calc(env(safe-area-inset-bottom) + 104px);padding:11px 18px;border-radius:18px;background:rgba(4,21,15,.1);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);color:#fff;border:0;text-shadow:0 0 2px #04150f,0 0 3px #04150f,0 0 4px #04150f,0 0 6px #04150f,0 1px 10px #04150f,0 0 16px #04150f;font-size:16px;font-weight:700;line-height:1.55;text-align:center;opacity:0;transform:translateY(10px);transition:opacity .22s,transform .22s;pointer-events:none}
.uh-pop.in{opacity:1;transform:none}@media (prefers-reduced-motion:reduce){.uh-pop{transition:none;transform:none}}
.uh-how>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:700;list-style:none}.uh-how>summary::-webkit-details-marker{display:none}.uh-how>summary::after{content:"";width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);flex:none;margin-inline-end:4px}.uh-how[open]>summary::after{transform:rotate(225deg)}`;
document.head.appendChild(css);
const go = () => { new MutationObserver(ms => { left(); for (const m of ms) { if (m.type === 'characterData') scan(m.target); else m.addedNodes.forEach(scan); } }).observe(document.body, { childList: true, subtree: true, characterData: true }); scan(document.body); };
document.body ? go() : document.addEventListener('DOMContentLoaded', go);
})();
