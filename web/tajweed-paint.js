/* Tajweed colours without cutting words, for Safari and every iPhone browser.
   A coloured letter used to be its own <span> inside the word. Safari on iPhone can then stop joining the letters where the colour changes:
   the word is drawn broken and wider than the room kept for it, and runs past the card. Here the ayah becomes one whole piece of text again,
   and the colours are painted over it (CSS custom highlights). Where a phone is too old for that, invisible joiners keep the letters joined. */
(() => { const ua = navigator.userAgent; if (!/AppleWebKit/.test(ua) || /Chrome|Chromium|Android|Edg/.test(ua)) return;
  const HL = window.CSS && CSS.highlights && window.Highlight, SETS = {}, isTj = n => n.nodeType === 1 && n.localName === 'span' && /^tj-[\w-]+$/.test(n.className) && n.textContent && !n.firstElementChild;
  /* letters that join to the one after them; marks are looked through */
  const MARK = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08ff]/, DUAL = /[\u0626\u0628\u062a-\u062e\u0633-\u063a\u0640-\u0647\u0649\u064a\u06cc]/, LETTER = /[\u0622-\u063a\u0640-\u064a\u0671\u06cc]/;
  const joins = (a, b) => { let i = a.length - 1; while (i >= 0 && MARK.test(a[i])) i--; let j = 0; while (j < b.length && MARK.test(b[j])) j++; return i >= 0 && j < b.length && DUAL.test(a[i]) && LETTER.test(b[j]); };
  /* only the ayahs near the screen carry colour marks; a long surah has thousands, and painting them all at once is slow */
  const OWN = new WeakMap(), on = p => (OWN.get(p) || []).forEach(([k, r]) => { if (!SETS[k]) CSS.highlights.set(k, SETS[k] = new Highlight()); SETS[k].add(r); }), off = p => (OWN.get(p) || []).forEach(([k, r]) => SETS[k] && SETS[k].delete(r));
  const io = HL && new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on(e.target) : off(e.target)), { rootMargin: '500px 0px' });
  const prune = () => { for (const k in SETS) for (const r of [...SETS[k]]) if (!r.startContainer.isConnected) SETS[k].delete(r); };
  const whole = p => { const mine = []; let run = []; const flush = () => { if (run.some(isTj)) { let s = ''; const at = []; for (const n of run) { const t = n.textContent; if (isTj(n)) at.push([n.className, s.length, s.length + t.length]); s += t; }
        const T = document.createTextNode(s); run[0].before(T); run.forEach(n => n.remove()); for (const [k, a, b] of at) mine.push([k, new StaticRange({ startContainer: T, startOffset: a, endContainer: T, endOffset: b })]); } run = []; };
    for (const n of [...p.childNodes]) if (n.nodeType === 3 || isTj(n)) run.push(n); else flush(); flush(); off(p); OWN.set(p, mine); io.unobserve(p); io.observe(p); };
  const joiner = p => { const L = [...p.childNodes].filter(n => n.nodeType === 3 || isTj(n)); for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1]; if (a.nextSibling !== b || !(isTj(a) || isTj(b)) || /\u200d$/.test(a.textContent) || !joins(a.textContent, b.textContent)) continue; a.textContent += '\u200d'; b.textContent = '\u200d' + b.textContent; } };
  const fix = root => { const S = new Set(); (root.matches && isTj(root) ? [root] : [...root.querySelectorAll('span[class^="tj-"]')]).forEach(n => isTj(n) && n.parentElement && S.add(n.parentElement)); S.forEach(HL ? whole : joiner); return S.size; };
  let t = 0; const mo = new MutationObserver(ms => { let n = 0; for (const m of ms) for (const a of m.addedNodes) if (a.nodeType === 1 && a.isConnected) n += fix(a); mo.takeRecords(); if (HL && !t) t = setTimeout(() => { t = 0; prune(); }, 4000); });
  mo.observe(document.documentElement, { childList: true, subtree: true }); fix(document.documentElement); window.ATHAR_TJPAINT = { hl: !!HL, sets: SETS }; })();
