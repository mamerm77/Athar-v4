/* Picture tiles: every tool on Explore and More stands in a small prayer niche under the sky of one of the five prayers.
   The scenes are drawn for ATHAR in code; the objects are ATHAR's own 3D icons. Nothing is removed: buttons keep their own actions. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.ic) return setTimeout(boot, 200);
const { L, ic } = X;
const SKY = { isha: ['#0d1a44', '#2b4a8c', '#8fb4e8', '#16275c'], dhuhr: ['#2d86b8', '#8fd0de', '#fff1c4', '#2f7f86'], fajr: ['#3b3272', '#a583b4', '#ffd9c0', '#4b3b78'], maghrib: ['#5a2450', '#d06a55', '#ffd08a', '#6b2c4a'], asr: ['#a8652a', '#e8b45c', '#fff0bd', '#8a5422'] };
let n = 0;
const star = (x, y, r) => `<path transform="translate(${x} ${y})" d="${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, q = i % 2 ? r * .765 : r; return (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); }).join('')}Z"/>`;
const NET = [[0, 0], [40, 0], [80, 0], [120, 0], [20, 20], [60, 20], [100, 20], [0, 40], [120, 40]].map(([x, y]) => star(x, y, 13)).join('');
const scene = k => { const p = SKY[k], i = 'pt' + (++n); return `<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><radialGradient id="${i}g" cy=".62" r=".62"><stop stop-color="${p[2]}" stop-opacity=".95"/><stop offset=".55" stop-color="${p[2]}" stop-opacity=".34"/><stop offset="1" stop-color="${p[2]}" stop-opacity="0"/></radialGradient></defs><rect width="120" height="120" fill="url(#${i})"/><g fill="none" stroke="${p[2]}" stroke-width=".8" opacity=".3">${NET}</g><path d="M18 104V60C18 34 40 24 60 8c20 16 42 26 42 52v44z" fill="url(#${i}g)"/><path d="M18 104V60C18 34 40 24 60 8c20 16 42 26 42 52v44" fill="none" stroke="${p[2]}" stroke-width="1.6" opacity=".75"/><path d="M0 100h120v20H0z" fill="${p[3]}"/><path d="M0 100h120" stroke="${p[2]}" stroke-width="1.2" opacity=".5"/><ellipse cx="60" cy="103" rx="32" ry="5" fill="#0a0f1e" opacity=".38"/></svg>`; };
/* two pages that shared one picture now each have their own */
const OWN = { learn: 'r-learnq', newmuslim: 'r-qpath', creation: 'r-grove' };
const dress = (b, k) => { if (b.classList.contains('pt')) return; const img = b.querySelector('img'); if (!img) return;
  const own = OWN[b.dataset.goto]; if (own) { img.removeAttribute('srcset'); img.src = `icons3d/${own}.webp`; }
  const old = img.closest('span'), w = document.createElement('span'); w.className = 'pt-p'; const r = b.dataset.goto || b.dataset.act, plain = () => { w.innerHTML = scene(k); w.append(img); };
  /* the finished picture; if it cannot load, the drawn niche and the 3D icon stand in its place */
  if (r && /^\w+$/.test(r)) { const f = new Image(288, 288); f.className = 'pt-f'; f.alt = ''; f.loading = 'lazy'; f.decoding = 'async'; f.onerror = plain; f.src = `art/tiles/${r}.webp`; w.append(f); } else plain(); if (img.parentNode !== w) img.remove(); if (old && b.contains(old)) old.remove(); b.prepend(w); b.className = 'pt'; };
const h2 = t => Object.assign(document.createElement('h2'), { textContent: t });
const explore = el => { const G = [...el.querySelectorAll('.xp-i')]; if (!G.length) return; const K = ['isha', 'dhuhr', 'fajr', 'maghrib', 'asr'];
  G.forEach((g, i) => { g.className = 'pt-g'; g.querySelectorAll('button').forEach(b => dress(b, K[i % 5])); });
  const first = G[0].previousElementSibling, second = G[1] && G[1].previousElementSibling, big = el.querySelector('.xp-bg'), car = el.querySelector('.xp-car'), dt = el.querySelector('.xp-dt'), all = el.querySelector('.btn[data-goto="more"]');
  first.textContent = L('القرآن والحديث والذكر', 'Qur’an, Hadith and dhikr');
  if (second && big) second.before(h2(L('شاهد واستمع', 'Watch and listen')), big);
  if (all && car) all.before(h2(L('مختارات', 'Picks')), car, dt);
  first.insertAdjacentHTML('beforebegin', `<button type="button" class="pt-s" data-goto="search">${ic('search', 19)} ${L('ابحث في أثر', 'Search ATHAR')}</button>`);
  const t = el.querySelector('.title'), m = t && t.querySelector('.sb-trigger'); if (t && !t.querySelector('[data-goto="settings"]')) { const s = `<button type="button" class="ib" data-goto="settings" aria-label="${L('الإعدادات', 'Settings')}">${ic('settings', 20)}</button>`; m ? m.insertAdjacentHTML('beforebegin', s) : t.insertAdjacentHTML('beforeend', s); } };
const MK = ['fajr', 'isha', 'dhuhr', 'isha', 'asr', 'maghrib', 'maghrib', 'dhuhr', 'fajr', 'asr', 'dhuhr'];
const more = el => el.querySelectorAll('.hub-s').forEach((h, i) => h.querySelectorAll('.grid4').forEach(g => { g.classList.add('pt-g'); g.querySelectorAll('.tile').forEach(b => dress(b, MK[i % MK.length])); }));
const today = el => { const a = el.querySelector('.fs-hero-acts'), d = el.querySelector('.heroDock'); if (!a || !d || d.querySelector('.pt-r')) return;
  a.classList.add('pt-a'); a.insertAdjacentHTML('afterbegin', `<button type="button" class="ib" data-goto="explore" aria-label="${L('استكشف', 'Explore')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2.4"/><rect x="13" y="3" width="8" height="8" rx="2.4"/><rect x="3" y="13" width="8" height="8" rx="2.4"/><rect x="13" y="13" width="8" height="8" rx="2.4"/></svg></button>`);
  const m = el.querySelector('.tminis'); if (m) m.hidden = true;
  d.insertAdjacentHTML('beforeend', `<div class="pt-r">${[['quran', 'book', L('القرآن', 'Qur’an')], ['qibla', 'compass', L('القبلة', 'Qibla')], ['tasbih', 'drop', L('التسبيح', 'Tasbih')]].map(([r, i, t]) => `<button type="button" data-goto="${r}">${ic(i, 18)}${t}</button>`).join('')}</div>`); };
const DO = { explore, more, today }; let q = 0;
const run = () => { q = 0; const r = (X.cur || {}).r, el = document.getElementById('app'); document.body.classList.toggle('pt-today', r === 'today'); if (DO[r] && el) try { DO[r](el); } catch (e) {} };
new MutationObserver(() => { if (!q) q = requestAnimationFrame(run); }).observe(document.getElementById('app'), { childList: true, subtree: true }); run(); };
boot(); })();
