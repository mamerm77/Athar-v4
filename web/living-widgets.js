/* ATHAR living widgets: real cards that move, answer to touch and use the person's own data.
   Living Day: the sky, the mosque and the sun follow the prayer times. Drag the sun to look ahead; let go and it returns to now. Touch a passed prayer to mark it.
   Beads: touch, or turn the ring with a finger; every bead is one istighfar in the real count. Press and hold takes one back.
   Fasting glass (Ramadan), the open book of the khatmah, and a whole ayah that is never cut.
   Everything stops moving when it is off the screen, when motion is off in Settings, or when the phone asks for less motion. */
(() => { 'use strict';
const boot = () => { const X = window.__AX, app = document.getElementById('app'); if (!X || !X.SCREENS || !X.ptimes || !app) return setTimeout(boot, 200);
const { L, esc, num } = X, S = () => X.S, $ = (q, r) => r.querySelector(q), DAY = 864e5, MIN = 6e4;
const still = () => S().motion === 'off' || matchMedia('(prefers-reduced-motion:reduce)').matches;
const hm = t => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), nm = k => X.T(k);
const du = ms => { const m = Math.max(0, Math.round(ms / MIN)), h = Math.floor(m / 60), r = m % 60; return L(h ? `${num(h)} س ${num(r)} د` : `${num(r)} د`, h ? `${num(h)} h ${num(r)} min` : `${num(r)} min`); };
const hijriMonth = d => { try { return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).formatToParts(new Date(+d + (S().hijriOff || 0) * DAY)).find(p => p.type === 'month').value; } catch (e) { return 0; } };
let demo = 0; const ram = () => demo || hijriMonth(new Date()) === 9;
/* today's times, and the night on each side */
const times = () => { const now = Date.now(), a = X.ptimes(new Date()); if (!a) return null; const o = {}; a.forEach(([k, t]) => { o[k] = +t; }); const n = X.ptimes(new Date(now + DAY)); o.nf = n ? +n[0][1] : o.fajr + DAY; o.pi = o.isha - DAY; o.pm = o.maghrib - DAY; return o; };
const FARD = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const next = (o, t) => { const k = FARD.find(k => o[k] > t); return k ? [k, o[k]] : ['fajr', o.nf]; }, last = (o, t) => { const k = FARD.filter(k => o[k] <= t).pop(); return k ? [k, o[k]] : ['isha', o.pi]; };
/* sky colours through the day, tied to the prayer times */
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => 'rgb(' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k)) + ')';
const sky = (o, t) => { const m = MIN, K = [[o.fajr - DAY, '#0b1430', '#1c2c57'], [o.fajr - 50 * m, '#0e1838', '#22345f'], [o.fajr + 10 * m, '#25407a', '#c98a7c'], [o.sunrise, '#4f86bd', '#f6c08a'], [o.sunrise + 90 * m, '#2f7fc4', '#a9d3ec'], [o.dhuhr, '#1f74c2', '#8cc6ea'], [o.asr + 30 * m, '#3a80bd', '#cfdccb'], [o.maghrib - 35 * m, '#4b76a8', '#f3bd7c'], [o.maghrib + 4 * m, '#46487f', '#ee8157'], [o.maghrib + 40 * m, '#222f63', '#8a5a7d'], [o.isha, '#101b40', '#2a3a6a'], [o.isha + DAY, '#0b1430', '#1c2c57']]; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], k = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return [mix(a[1], b[1], k), mix(a[2], b[2], k)]; };
/* the one thing that matters now, and where it opens */
const moment = (o, t) => { const [k, at] = next(o, t), [a, was] = last(o, t), left = (at - t) / MIN, ago = (t - was) / MIN, third = t < o.fajr ? o.fajr - (o.fajr - o.pm) / 3 : o.nf - (o.nf - o.maghrib) / 3;
  if (ago <= 10) return ['prayer', L(`حان وقت ${nm(a)}`, `${nm(a)} now`), 'salah', {}];
  if (ram() && k === 'maghrib' && left <= 60) return ['ramadan', L('استعد للإفطار', 'Prepare iftar'), 'ramadan', {}];
  if (left <= 20) return ['wudu', L('وقت الوضوء', 'Time for wudu'), 'wudu', {}];
  if (ago <= 35) return ['tasbih', L('أذكار بعد الصلاة', 'After-prayer adhkar'), 'salahdua', {}];
  if (t >= third) return ['qiyam', L('الثلث الأخير من الليل', 'Last third of the night'), 'nafl', {}];
  if (a === 'fajr' && t < o.dhuhr - 120 * MIN) return ['adhkar', L('أذكار الصباح', 'Morning adhkar'), 'adhkar', { c: 0, tod: 'm' }];
  if (a === 'asr') return ['adhkar', L('أذكار المساء', 'Evening adhkar'), 'adhkar', { c: 0, tod: 'e' }];
  return ['quran', L('تابع القراءة', 'Continue reading'), 'printed', {}]; };

/* ---------- Living Day ---------- */
const XY = (o, t) => { const k = Math.max(0, Math.min(1, (t - o.fajr) / (o.isha - o.fajr))); return [22 + 316 * k, 190 - 112 * Math.sin(Math.PI * k)]; };
function day(el) { const o = times(); if (!o) { el.remove(); return () => {}; }
  el.innerHTML = `<div class="lw-sky"></div><svg class="lw-st" viewBox="0 0 360 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${[0, 1, 2].map(g => `<g class="g${g}">${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 97 + g * 41) % 360}" cy="${(i * 53 + g * 29) % 170}" r="${i % 4 ? .8 : 1.5}"/>`).join('')}</g>`).join('')}</svg>
   <i class="lw-orb"></i><img class="lw-cl a" src="art/env/cloud1.webp" alt=""><img class="lw-cl b" src="art/env/cloud3.webp" alt=""><div class="lw-mq"><img src="art/env/m02.webp" alt="${esc(L('المسجد النبوي', 'Al-Masjid an-Nabawi'))}"><img class="lw-lit" src="art/env/m02-l.webp" alt=""></div>
   <svg class="lw-arc" viewBox="0 0 360 300"><path class="p"/><g data-dots></g></svg><div class="lw-tx"><small></small><b></b><span></span></div><button type="button" class="lw-act"></button>
   <button type="button" class="lw-sun" role="slider" aria-label="${esc(L('اسحب الشمس لترى بقية اليوم', 'Drag the sun to see the rest of the day'))}" aria-valuemin="0" aria-valuemax="100"></button>`;
  let view = 0, back = 0, act = null, lastK = '', md = ''; const q = s => $(s, el), dots = q('[data-dots]');
  q('.p').setAttribute('d', Array.from({ length: 61 }, (_, i) => { const [x, y] = XY(o, o.fajr + (o.isha - o.fajr) * i / 60); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join(''));
  const marks = () => { const tr = (S().trk || {})[X.dayKey()] || {}, n = Date.now(); dots.innerHTML = FARD.map(k => { const [x, y] = XY(o, o[k]), past = o[k] <= n, on = tr[k] && past; return `<g data-p="${k}" role="button" tabindex="0" aria-pressed="${!!on}" aria-label="${esc(nm(k))} ${hm(o[k])}" transform="translate(${x} ${y})"><circle r="23" fill="transparent"/><circle class="d" r="10" fill="${on ? '#f2b648' : '#0d1a2e'}" fill-opacity="${past ? 1 : .5}"/>${on ? '<path d="M-4.500 0l3.200 3.300 5.600-6.600"/>' : ''}</g>`; }).join(''); };
  const paint = () => { const t = view || Date.now(), [k, at] = next(o, t), [c1, c2] = sky(o, t), night = t < o.fajr + 25 * MIN || t > o.maghrib + 18 * MIN, inDay = t >= o.fajr && t <= o.isha; q('.lw-sky').style.background = `linear-gradient(${c1},${c2} 82%)`;
    q('.lw-st').style.opacity = night ? .95 : 0; q('.lw-mq').classList.toggle('n', night); el.classList.toggle('night', night); const [x, y] = inDay ? XY(o, t) : [X.rtl() ? 60 : 300, 66], up = t >= o.sunrise && t <= o.maghrib;
    const w = el.clientWidth / 360, px = x * w, py = y * w; q('.lw-orb').style.transform = q('.lw-sun').style.transform = `translate(${px}px,${py}px)`; q('.lw-orb').className = 'lw-orb ' + (up ? 'sun' : 'moon'); q('.lw-orb').style.setProperty('--c', c1); q('.lw-sun').setAttribute('aria-valuenow', Math.round((x - 22) / 3.16)); q('.lw-sun').setAttribute('aria-valuetext', hm(t));
    const f = (t - o.fajr) / (o.isha - o.fajr) - .5; q('.lw-mq').style.transform = `translateX(calc(-50% + ${(-f * 10).toFixed(1)}px))`; q('.lw-tx small').textContent = view ? L('تنظر إلى الساعة ', 'Looking at ') + hm(t) : (ram() && demo ? L('معاينة رمضان', 'Ramadan preview') : X.hijri()); q('.lw-tx b').textContent = `${nm(k)} ${hm(at)}`; q('.lw-tx span').textContent = L('بعد ', 'in ') + du(at - t);
    act = moment(o, t); const key = act[0] + act[1]; if (key !== md) { md = key; const a = q('.lw-act'); a.innerHTML = `<img src="art/env/i-${act[0]}.webp" alt=""><span>${esc(act[1])}</span>`; if (!still()) a.animate([{ transform: 'translateY(10px) scale(.94)', opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); }
    if (view && lastK && lastK !== k) X.hapt(6); lastK = k; };
  const home = () => { cancelAnimationFrame(back); if (!view) return; const from = view, t0 = performance.now(), D = still() ? 1 : 620, go = n => { const p = Math.min(1, (n - t0) / D), e = 1 - Math.pow(1 - p, 4); view = p < 1 ? from + (Date.now() - from) * e : 0; paint(); if (p < 1) back = requestAnimationFrame(go); }; back = requestAnimationFrame(go); };
  const sun = q('.lw-sun'); let drag = 0, dx = 0, far = 0; const at = e => { const r = el.getBoundingClientRect(), k = Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * 360 - 22) / 316)); return o.fajr + (o.isha - o.fajr) * k; };
  sun.addEventListener('pointerdown', e => { drag = 1; dx = e.clientX; far = 0; cancelAnimationFrame(back); sun.setPointerCapture(e.pointerId); el.classList.add('grab'); X.hapt(8); e.preventDefault(); }); sun.addEventListener('pointermove', e => { if (!drag) return; if (!far && Math.abs(e.clientX - dx) < 6) return; far = 1; view = at(e); paint(); }); ['pointerup', 'pointercancel'].forEach(k => sun.addEventListener(k, () => { if (!drag) return; drag = 0; el.classList.remove('grab'); if (!far && k === 'pointerup') { const x = (dx - el.getBoundingClientRect().left) / el.clientWidth * 360, n = FARD.filter(f => o[f] <= Date.now()).find(f => Math.abs(XY(o, o[f])[0] - x) < 24); if (n) mark(null, n); } home(); }));
  sun.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); view = Math.max(o.fajr, Math.min(o.isha, (view || Date.now()) + d * 15 * MIN)); paint(); } else if (e.key === 'Escape') home(); }); sun.addEventListener('blur', home);
  const mark = (e, k0) => { const g = k0 ? 0 : e.target.closest('[data-p]'); if (!k0 && !g) return; const k = k0 || g.dataset.p; if (!X.fardMark(X.dayKey(), k)) return; X.hapt(12); marks(); const n = $(`[data-p="${k}"]`, dots); if (n.getAttribute('aria-pressed') === 'true' && !still()) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 10); c.setAttribute('class', 'burst'); n.prepend(c); c.addEventListener('animationend', () => c.remove()); } X.toast(n.getAttribute('aria-pressed') === 'true' ? L(`سُجّلت صلاة ${nm(k)}`, `${nm(k)} marked prayed`) : L(`أُزيلت علامة ${nm(k)}`, `${nm(k)} mark removed`)); };
  dots.addEventListener('click', mark); dots.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mark(e); } }); q('.lw-act').onclick = () => act && X.go(act[2], act[3]);
  marks(); paint(); const d0 = X.dayKey(); return () => { if (X.dayKey() !== d0) return 'new'; if (!drag && !view) { paint(); marks(); } }; }

/* ---------- beads ---------- */
function beads(el) { const N = 33, R = 61, A = 2 * Math.PI / N; el.innerHTML = `<svg viewBox="0 0 168 168" aria-hidden="true"><g data-r></g><path class="tk" d="M84 6l5 8h-10z"/></svg><button type="button" class="lw-n"><b></b><span>${esc(L('أستغفر الله', 'Astaghfirullah'))}</span></button>`;
  const ring = $('[data-r]', el), b = $('.lw-n', el), n = () => S().ist.day[X.dayKey()] || 0; let ang = 0, to = 0, v = 0, raf = 0, shown = -1;
  ring.innerHTML = Array.from({ length: N }, (_, i) => { const a = -Math.PI / 2 - i * A; return `<g transform="translate(${(84 + R * Math.cos(a)).toFixed(2)} ${(84 + R * Math.sin(a)).toFixed(2)})"><circle class="bd" r="5.400"/><circle class="hi" cx="-1.600" cy="-1.800" r="1.500"/></g>`; }).join('');
  const put = () => { ring.setAttribute('transform', `rotate(${(ang * 180 / Math.PI).toFixed(2)} 84 84)`); };
  const spin = () => { v += (to - ang) * .16; v *= .72; ang += v; put(); if (Math.abs(to - ang) > .0008 || Math.abs(v) > .0008) raf = requestAnimationFrame(spin); else { ang = to; put(); raf = 0; } };
  const show = () => { const c = n(); if (c === shown) return; shown = c; const r = c % N, full = c && !r; [...ring.children].forEach((g, i) => g.classList.toggle('on', full || i < r)); $('b', b).textContent = num(c); b.setAttribute('aria-label', L(`${num(c)} استغفار اليوم. المس لتضيف واحدة`, `${num(c)} istighfar today. Touch to add one`)); };
  const add = d => { if (d < 0 && !n()) return; X.addIst(d); show(); X.hapt(n() % N ? 7 : [12, 40, 22]); to = n() * A; if (still()) { ang = to; put(); } else { if (!raf) raf = requestAnimationFrame(spin); if (d > 0) $('b', b).animate([{ transform: 'scale(1.16)' }, { transform: 'none' }], { duration: 200, easing: 'ease-out' }); }
    if (d > 0 && !(n() % N) && !still()) { el.classList.remove('done'); void el.offsetWidth; el.classList.add('done'); } };
  /* turn the ring with a finger */
  let g = null, hold = 0, eat = 0; const ga = e => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  el.addEventListener('pointerdown', e => { if (e.button) return; g = { a: ga(e), s: 0, x: e.clientX, y: e.clientY }; clearTimeout(hold); hold = setTimeout(() => { if (g && !g.m) { eat = 1; add(-1); X.toast(L('أُنقصت واحدة', 'One taken back')); } }, 620); });
  el.addEventListener('pointermove', e => { if (!g) return; if (!g.m && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 9) return; if (!g.m) { g.m = 1; clearTimeout(hold); try { el.setPointerCapture(e.pointerId); } catch (x) {} } let d = ga(e) - g.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; g.a += d; g.s += d; while (g.s >= A * 2) { g.s -= A * 2; add(1); } if (g.s < 0) g.s = Math.max(g.s, -A); });
  ['pointerup', 'pointercancel'].forEach(k => el.addEventListener(k, () => { clearTimeout(hold); if (g && g.m) { eat = 1; setTimeout(() => { eat = 0; }, 60); } g = null; })); el.addEventListener('contextmenu', e => e.preventDefault());
  b.onclick = e => { if (eat) { eat = 0; return; } add(1); };
  ang = to = n() * A; put(); show(); return () => { if (shown !== n()) { show(); to = ang = n() * A; put(); } }; }

/* ---------- fasting glass ---------- */
function glass(el) { const o = times(); el.innerHTML = `<span class="lw-h"></span><b></b><svg viewBox="0 0 84 118" aria-hidden="true"><defs><clipPath id="lwg"><path d="M10 6h64l-8 104H18z"/></clipPath></defs><g clip-path="url(#lwg)"><rect width="84" height="118" fill="#ffffff80"/><g data-w><path class="w2" d="M-84 6q21-7 42 0t42 0 42 0 42 0 42 0V130H-84z"/><path class="w1" d="M-84 6q21 7 42 0t42 0 42 0 42 0 42 0V130H-84z"/></g></g><path d="M10 6h64l-8 104H18z" fill="none" stroke="#1f7a5c" stroke-width="2.500"/><path d="M14 30q28 8 56 0" fill="none" stroke="#c99a35" stroke-width="2.500"/></svg>`;
  let pc = 0; const paint = () => { const t = Date.now(), fast = o && t >= o.fajr && t < o.maghrib, f = !o ? 0 : fast ? (t - o.fajr) / (o.maghrib - o.fajr) : t >= o.maghrib && t < o.isha ? 1 : 0; $('.lw-h', el).textContent = fast ? L('الإفطار بعد', 'Iftar in') : L('ينتهي السحور', 'Suhoor ends'); $('b', el).textContent = !o ? '' : fast ? (pc ? num(Math.round(f * 100)) + '%' : du(o.maghrib - t)) : hm(t < o.fajr ? o.fajr : o.nf); $('[data-w]', el).style.transform = `translateY(${(104 - 98 * f).toFixed(1)}px)`; };
  el.onclick = () => { pc = !pc; X.hapt(5); paint(); if (!still()) { el.classList.remove('slosh'); void el.offsetWidth; el.classList.add('slosh'); } }; paint(); return paint; }

/* ---------- the open book ---------- */
function book(el) { const pos = () => { const k = S().kh; return Math.max(1, Math.min(604, k && k.on ? (k.pos || 0) + 1 : S().page || 1)); }; let pg = pos();
  el.innerHTML = `<b></b><span class="lw-h"></span><div class="lw-bk" aria-hidden="true"><i class="e l"></i><i class="e r"></i><i class="pp l"></i><i class="pp r"></i><i class="fl"></i></div>`;
  const paint = () => { const a = X.posAyahFor ? X.posAyahFor(pg) : { s: 1 }; $('b', el).textContent = X.D && X.D[a.s - 1] ? X.SNM(X.D[a.s - 1]) : ''; $('.lw-h', el).textContent = L(`صفحة ${num(pg)} من ${num(604)}`, `Page ${num(pg)} of ${num(604)}`); const k = pg / 604; $('.e.r', el).style.width = 3 + 17 * k + 'px'; $('.e.l', el).style.width = 3 + 17 * (1 - k) + 'px'; el.setAttribute('aria-label', L(`افتح المصحف على صفحة ${num(pg)}. اسحب لتقليب الصفحات`, `Open the mushaf at page ${num(pg)}. Swipe to turn pages`)); };
  const flip = d => { const n = Math.max(1, Math.min(604, pg + d)); if (n === pg) return; pg = n; X.hapt(5); paint(); if (still()) return; $('.fl', el).animate(d > 0 ? [{ transform: 'rotateY(180deg)', opacity: 1 }, { transform: 'rotateY(0deg)', opacity: 1 }] : [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(180deg)', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.4,.1,.3,1)' }); };
  let x0 = null, moved = 0; el.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; try { el.setPointerCapture(e.pointerId); } catch (x) {} }); el.addEventListener('pointermove', e => { if (x0 == null) return; const d = e.clientX - x0; if (Math.abs(d) > 26) { flip(d > 0 ? 1 : -1); x0 = e.clientX; moved = 1; } }); ['pointerup', 'pointercancel'].forEach(k => el.addEventListener(k, () => { x0 = null; }));
  el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); flip(d); } }); el.onclick = () => { if (moved) { moved = 0; return; } X.go('printed', { page: pg, copy: S().printedDef || 'new' }); };
  Promise.all([X.ensureQuran && X.ensureQuran(), X.meta && X.meta()]).then(() => { if (el.isConnected) paint(); }).catch(() => {}); paint(); return () => {}; }

/* ---------- a whole ayah ---------- */
const POOL = [[94, 5], [2, 152], [13, 28], [65, 3], [39, 53], [2, 186], [29, 69], [16, 97], [3, 173], [20, 114], [2, 286]];
function ayah(el) { let i = Math.floor(Date.now() / DAY) % POOL.length; el.innerHTML = `<button type="button" class="lw-ay" dir="rtl" lang="ar"></button><div class="lw-af"><button type="button" class="chip" data-o></button><button type="button" class="chip" data-nx>${esc(L('آية أخرى', 'Another ayah'))}</button></div>`;
  const p = $('.lw-ay', el), draw = () => { const [s, v] = POOL[i], t = X.D[s - 1][4][v - 1][0]; $('[data-o]', el).textContent = `${X.SNM(X.D[s - 1])} ${num(s)}:${num(v)}`; p.innerHTML = t.split(' ').map((w, k) => `<span style="animation-delay:${Math.min(1400, k * 70)}ms">${esc(w)}</span>`).join(' '); let z = 27; do { p.style.fontSize = z + 'px'; } while (p.scrollHeight > 172 && --z > 17); };
  const open = () => { const [s, v] = POOL[i]; X.go('reader', { s, v }); }; p.onclick = $('[data-o]', el).onclick = open; $('[data-nx]', el).onclick = () => { i = (i + 1) % POOL.length; X.hapt(5); draw(); };
  Promise.resolve(X.ensureQuran && X.ensureQuran()).then(() => { if (el.isConnected) { draw(); if (document.fonts) document.fonts.ready.then(() => el.isConnected && draw()); } }).catch(() => el.remove()); return () => {}; }

/* ---------- the set ---------- */
let live = []; const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('rest', !e.isIntersecting)));
const MAKE = { day, beads, glass, book, ayah };
function build(host) { live = live.filter(w => w.el.isConnected); const r = ram(), set = S().lwToday;
  host.innerHTML = `<div class="between lw-hd"><b>${L('ودجات حيّة', 'Living widgets')}</b><span class="row" style="gap:6px"><button type="button" class="chip ${demo ? 'on' : ''}" data-lwr aria-pressed="${!!demo}">${L('معاينة رمضان', 'Ramadan preview')}</button><button type="button" class="chip ${set ? 'on' : ''}" data-lwt aria-pressed="${!!set}">${set ? '✓ ' : ''}${L('في صفحة اليوم', 'On Today')}</button></span></div>
   <div class="lw-g"><div class="lw day" data-w="day"></div><div class="lw beads" data-w="beads"></div>${r ? '<button type="button" class="lw glass" data-w="glass"></button>' : ''}<button type="button" class="lw book" data-w="book"></button><div class="lw ayah" data-w="ayah"></div></div>`;
  host.querySelector('.lw-g').classList.toggle('four', !!r); host.classList.toggle('still', still());
  host.querySelectorAll('[data-w]').forEach(el => { const tick = MAKE[el.dataset.w](el); if (el.isConnected) { io.observe(el); live.push({ el, tick, host }); } });
  $('[data-lwr]', host).onclick = () => { demo = demo ? 0 : 1; build(host); }; $('[data-lwt]', host).onclick = () => { S().lwToday = set ? 0 : 1; X.save(); X.toast(S().lwToday ? L('ستظهر أسفل صفحة اليوم', 'They now show lower on Today') : L('أُزيلت من صفحة اليوم', 'Removed from Today')); build(host); }; }
setInterval(() => { if (document.hidden) return; live = live.filter(w => w.el.isConnected); for (const w of live) if (!w.el.classList.contains('rest') && w.tick && w.tick() === 'new') { build(w.host); break; } }, 5000);
const seat = () => { const r = (X.cur || {}).r; if (r !== 'widgets' && !(r === 'today' && S().lwToday)) return; if (app.querySelector('[data-lw]')) return; const h = document.createElement('section'); h.dataset.lw = ''; h.className = 'lw-s noshx';
  if (r === 'widgets') { const t = app.querySelector('.wg-scr>.title'); if (!t) return; t.after(h); } else { const t = app.querySelector('.tmore'); if (!t) return; t.after(h); } build(h); };
let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; seat(); }); }).observe(app, { childList: true, subtree: true }); seat();
window.ATHAR_LIVING = { build, moment, times }; };
boot(); })();
