/* Explore and Stories. Two places that gather what ATHAR already has: every kind of thing to read, hear, watch and learn.
   All pictures here are drawn for ATHAR in code; no people and no sacred figure is ever drawn.
   Story texts are ATHAR's own (kids-stories.js, kids-world.js, seerah-routes.js), each with its source, and are drafts awaiting scholar review.
   "Listen" uses the device's voice for the story words only. Verses are shown from quran-data.js and are never spoken by that voice. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.P280 || !window.ATHAR_KW) return setTimeout(boot, 200);
const { L, esc, num, ic } = X, S = () => X.S, $ = (q, r) => r.querySelector(q), rtl = () => document.documentElement.dir === 'rtl';
const K = () => { const s = S(); const k = s.xs = s.xs || {}; if (!k.done) k.done = {}; return k; };

/* ---------- drawn covers ---------- */
let uid = 0;
const PAL = { dawn: ['#34506e', '#e0a878', '#f6d9a8', '#5d6b5a', '#2f4238'], night: ['#0b1730', '#24406b', '#5d7ba6', '#18294a', '#0a1428'], dusk: ['#3a2a55', '#b06a6a', '#f0b078', '#5a3d58', '#2c1f3a'], day: ['#5ba4c9', '#bfe0e4', '#f2ecd2', '#7da06a', '#476f4b'], sand: ['#7a4a2c', '#d9995c', '#f5d29a', '#b5743f', '#6d4124'], rain: ['#2c4250', '#65838d', '#a9bdb8', '#4c6b57', '#274036'] };
const stars = n => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 73) % 300}" cy="${(i * 41) % 120}" r="${.6 + (i % 3) * .5}" fill="#fff" opacity="${.35 + (i % 4) * .15}"/>`).join('');
const hills = (p, y) => `<path d="M0 ${y}C50 ${y - 34} 96 ${y - 6} 150 ${y - 22}S250 ${y - 44} 300 ${y - 12}V300H0z" fill="${p[3]}" opacity=".85"/><path d="M0 ${y + 40}C70 ${y + 12} 130 ${y + 52} 200 ${y + 28}S270 ${y + 22} 300 ${y + 34}V300H0z" fill="${p[4]}"/>`;
const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-linecap="round" fill="none"><path d="M0 0C4-24 3-46-3-66" stroke-width="5"/><path d="M-3-66C-20-78-36-74-44-60M-3-66C-14-86-30-92-42-86M-3-66C0-86 8-94 18-96M-3-66C14-82 32-80 42-68M-3-66C14-70 26-62 32-48M-3-66C-16-66-26-58-30-46" stroke-width="4"/></g>`;
const THING = {
  rain: p => `${Array.from({ length: 34 }, (_, i) => `<path d="M${(i * i * 17 + i * 53) % 310} ${(i * i * 23 + i * 37) % 196}l-6 20" stroke="#dcebee" stroke-width="1.6" opacity=".5"/>`).join('')}<path d="M0 236q38-12 76 0t76 0 76 0 76 0v64H0z" fill="#6d93a0"/><path d="M0 256q38-10 76 0t76 0 76 0 76 0v44H0z" fill="#3f6472"/>`,
  sea: p => `<circle cx="214" cy="66" r="20" fill="#f4eed8"/><path d="M0 168h300v132H0z" fill="#17375f"/>${[182, 204, 230, 262].map((y, i) => `<path d="M${-20 + i * 9} ${y}q26-9 52 0t52 0 52 0 52 0 52 0 52 0 52 0" fill="none" stroke="#7fa6cf" stroke-width="2" opacity="${.55 - i * .08}"/>`).join('')}<path d="M196 170h36l-10 60h-16z" fill="#f4eed8" opacity=".16"/>`,
  tree: p => `<path d="M146 236c6-44 2-70-6-96M150 190c12-20 26-28 42-34M146 178c-12-16-24-22-40-26" stroke="#4c3423" stroke-width="10" fill="none" stroke-linecap="round"/>${[[140, 108, 48], [96, 130, 34], [190, 126, 38], [160, 82, 34], [116, 90, 30]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#547a45', '#466b3c', '#628a4e', '#6f9857', '#4e7441'][i]}"/>`).join('')}<path d="M70 240q80-14 160 0" stroke="#e9dfb0" stroke-width="3" opacity=".5" fill="none"/>`,
  cave: p => `<path d="M0 0h300v300H0zM150 74c-58 0-88 56-82 118 4 40 40 56 84 54 46-2 80-20 82-62 2-60-30-110-84-110z" fill-rule="evenodd" fill="#231d22"/><path d="M68 192c4 40 40 56 84 54 46-2 80-20 82-62-40 26-120 34-166 8z" fill="${p[3]}"/>`,
  road: p => `${palm(52, 226, .95, '#2b1d18')}${palm(258, 214, .7, '#3a2620')}<path d="M128 300C140 260 176 244 160 218c-8-14-2-22 8-28l6 2c-6 8-10 16-2 28 18 30-6 46 4 80z" fill="#f2d6a4" opacity=".75"/>`,
  mount: p => `<path d="M20 240L104 92l34 52 30-40 112 136z" fill="#5b3a34"/><path d="M104 92l34 52-20-8-10 22-14-16-14 8z" fill="#8d5d48"/><path d="M168 104l30 42-16-4-8 14-10-20z" fill="#7d5144"/><path d="M0 238h300v62H0z" fill="${p[4]}"/>`,
  masjid: p => `<g fill="#f3e6c8"><path d="M88 236v-56h124v56zM150 118c26 14 36 34 36 62h-72c0-28 10-48 36-62z"/><path d="M58 236V120l9-16 9 16v116zM224 236V120l9-16 9 16v116z"/></g><path d="M138 236v-24q0-16 12-22 12 6 12 22v24z" fill="#8a6a3c"/>${palm(28, 240, .6, '#38492f')}${palm(276, 240, .6, '#38492f')}`,
  quba: p => `${palm(60, 236, 1.1, '#31492f')}${palm(110, 230, .8, '#3b573a')}${palm(232, 236, 1.2, '#2b432b')}<path d="M138 236v-34h74v34z" fill="#e6cfa2"/><path d="M168 236v-18h14v18z" fill="#8a6a3c"/>`,
  tents: p => [[40, 226, 1], [118, 214, .8], [196, 226, 1.1], [150, 246, 1.2], [70, 252, 1.3]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0l28-34 28 34z" fill="#fbf4e4"/><path d="M28-34L56 0H38z" fill="#dccdae"/></g>`).join(''),
  kaaba: p => `<path d="M104 236V146h92v90z" fill="#17150f"/><path d="M104 166h92v9h-92z" fill="#d9ae4e"/><path d="M60 240q90-16 180 0" stroke="#f6e8c6" stroke-width="5" fill="none" opacity=".7"/>`,
  trench: p => `<path d="M0 232q70-16 150 4t150-8v72H0z" fill="#a5713f"/><path d="M30 262q110-24 240 0-20 22-120 22T30 262z" fill="#4a2c1a"/>${palm(262, 230, .8, '#33261c')}`,
  ant: p => `${[[96, 226], [140, 220], [184, 226]].map(([x, y]) => `<g fill="#30201a"><circle cx="${x}" cy="${y}" r="8"/><circle cx="${x + 13}" cy="${y - 2}" r="6"/><circle cx="${x + 24}" cy="${y - 5}" r="6.5"/></g><path d="M${x - 2} ${y + 7}l-5 10M${x + 6} ${y + 6}l0 11M${x + 14} ${y + 4}l5 11M${x + 28} ${y - 11}l6-8" stroke="#30201a" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`,
  bird: p => `<path d="M60 96q24-26 44 0 20-26 44 0-24-8-44 14-20-22-44-14z" fill="#4a2f22"/><path d="M182 132q16-18 30 0 14-18 30 0-16-6-30 10-14-16-30-10z" fill="#4a2f22" opacity=".8"/>${palm(238, 236, .9, '#3b2a1c')}`,
  bee: p => `${[[70, 214], [120, 228], [220, 218], [258, 232]].map(([x, y], i) => `<path d="M${x} ${y}v34" stroke="#3f6a3a" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 11}" rx="6" ry="10" fill="${['#f7b7c4', '#ffe08a', '#c9b6f2', '#f7b7c4'][i]}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="6" fill="#d58a2c"/>`).join('')}<g transform="translate(168 128)"><ellipse rx="20" ry="13" fill="#f0b53a"/><path d="M-6-12v24M5-12v24" stroke="#3a2412" stroke-width="6"/><ellipse cx="-3" cy="-17" rx="9" ry="14" fill="#fff" opacity=".8" transform="rotate(-24)"/><ellipse cx="9" cy="-17" rx="9" ry="14" fill="#fff" opacity=".7" transform="rotate(20)"/></g>`,
  beads: p => `${Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1.06 + i * .063 * 2); return `<circle cx="${(150 + Math.cos(a) * 88).toFixed(1)}" cy="${(158 + Math.sin(a) * 82).toFixed(1)}" r="12" fill="${i % 5 ? '#c98a4b' : '#f1d59a'}"/>`; }).join('')}`,
  lamp: p => `<path d="M150 0v64" stroke="#e9c987" stroke-width="3"/><path d="M128 64h44l10 22h-64zM118 86h64l-10 86h-44z" fill="#c9923f"/><path d="M128 94h44l-7 70h-30z" fill="#ffe9ae"/><path d="M132 172h36l-8 16h-20z" fill="#a8742c"/><circle cx="150" cy="128" r="74" fill="#ffe9ae" opacity=".14"/>` };
const cover = (pal, thing, wide) => { const p = PAL[pal], i = 'xg' + (++uid), sky = pal === 'night' ? stars(34) : pal === 'dusk' ? stars(12) + '<circle cx="222" cy="70" r="24" fill="#ffd9a0" opacity=".9"/>' : pal === 'rain' ? '' : '<circle cx="226" cy="74" r="22" fill="#fff3cf" opacity=".85"/>';
  return `<svg class="xp-art" viewBox="0 ${wide ? 60 : 0} 300 ${wide ? 200 : 300}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset=".85" stop-color="${p[2]}"/></linearGradient></defs><rect width="300" height="300" fill="url(#${i})"/>${thing === 'cave' ? sky + hills(p, 214) : thing === 'sea' ? stars(34) : sky + hills(p, 206)}${THING[thing] ? THING[thing](p) : ''}</svg>`; };

/* ---------- the stories ---------- */
let ALL = null, forL = '';
const data = async () => { await Promise.all([window.ATHAR_KIDS ? 0 : X.loadScript('kids-stories.js'), window.ATHAR_ROUTES ? 0 : X.loadScript('seerah-routes.js')]); if (ALL && forL === S().lang) return ALL; forL = S().lang;
  const kid = (id, pal, th) => { const k = (window.ATHAR_KIDS || []).find(x => x.id === id); return k && { id: 'k-' + id, t: X.LX(k.t), src: X.LX(k.src), pal, th, p: (k.p[S().lang] || k.p.en).map(X.hon), q: k.ref && k.ref.k === 'quran' ? [k.ref.s, k.ref.v] : 0 }; };
  const RT = { h1: ['dawn', 'road'], h2: ['night', 'cave'], h3: ['sand', 'road'], h4: ['sand', 'mount'], h5: ['day', 'quba'], h6: ['dawn', 'masjid'], m1: ['day', 'masjid'], m2: ['dusk', 'road'], m3: ['day', 'quba'], m4: ['dawn', 'masjid'], m5: ['sand', 'trench'], m6: ['dusk', 'mount'], j1: ['night', 'kaaba'], j2: ['sand', 'mount'], j3: ['day', 'tents'], j4: ['dawn', 'mount'], j5: ['night', 'tents'], j6: ['sand', 'tents'], j7: ['dusk', 'kaaba'] };
  const route = id => { const r = (window.ATHAR_ROUTES || []).find(x => x.id === id); return r ? r.stops.map(s => ({ id: 'r-' + s.id, t: X.LX(s.t), src: S().lang === 'ar' && window.ATHAR_AR ? window.ATHAR_AR.tr(s.src) : s.src, pal: (RT[s.id] || ['sand'])[0], th: (RT[s.id] || [0, 'road'])[1], p: [X.hon(X.LX(s.p))] })) : []; };
  const KP = { ant: ['day', 'ant'], hoopoe: ['sand', 'bird'], bee: ['day', 'bee'], elephant: ['dawn', 'kaaba'], whale: ['night', 'sea'], cave: ['night', 'cave'] };
  const kw = window.ATHAR_KW.ST.map(s => ({ id: 'w-' + s.id, t: L(...s.t), src: L(`القرآن ${s.ref[0]}: ${s.ref[1]}–${s.ref[2]}`, `Qur’an ${s.ref[0]}:${s.ref[1]}–${s.ref[2]}`), pal: (KP[s.id] || ['day'])[0], th: (KP[s.id] || [0, 'tree'])[1], p: s.p.map(q => L(q[1], q[2])), q: [s.ref[0], s.ref[1]] }));
  ALL = [
    { id: 'prophets', t: L('قصص الأنبياء', 'Stories of the prophets'), s: L('من القرآن، ومعها مواضع الآيات', 'From the Qur’an, with the verses named'), pal: 'rain', th: 'rain', items: [kid('adam', 'day', 'tree'), kid('nuh', 'rain', 'rain'), kid('yunus', 'night', 'sea')] },
    { id: 'hijrah', t: L('الهجرة من مكة إلى المدينة', 'The Hijrah: Makkah to Madinah'), s: L('ست محطات على الطريق', 'Six stops along the road'), pal: 'sand', th: 'road', items: route('hijrah') },
    { id: 'quran', t: L('قصص من القرآن', 'Stories from the Qur’an'), s: L('النملة والهدهد والنحل وأصحاب الكهف', 'The ant, the hoopoe, the bee and the cave'), pal: 'night', th: 'cave', items: kw },
    { id: 'madinah', t: L('معالم المدينة', 'Places of Madinah'), s: L('أماكن من حياة النبي ﷺ', 'Places from the life of the Prophet ﷺ'), pal: 'dawn', th: 'masjid', items: route('madinah') },
    { id: 'sunnah', t: L('من السنّة', 'From the Sunnah'), s: L('قصص قصيرة من الحديث الصحيح', 'Short stories from the hadith books'), pal: 'dusk', th: 'lamp', items: [kid('mercy', 'dusk', 'mount'), kid('hundred', 'dawn', 'beads'), kid('ibnumar', 'dusk', 'lamp')] },
    { id: 'hajj', t: L('محطات الحج', 'The stations of Hajj'), s: L('بالترتيب الذي يمر به الحاج', 'In the order pilgrims reach them'), pal: 'day', th: 'tents', items: route('hajj') }];
  ALL.forEach(c => { c.items = c.items.filter(Boolean); c.items.forEach(i => { i.min = Math.max(1, Math.round(i.p.join(' ').split(/\s+/).length / 130)); }); }); return ALL; };
const mins = n => L(`${num(n)} د`, `${n} min`), count = n => L(X.S.lang === 'ar' && n > 2 && n < 11 ? `${num(n)} قصص` : `${num(n)} قصة`, `${n} stories`);
const draft = () => `<p class="note">${L('النصوص من إعداد أثر طيّب من القرآن والحديث، وهي مسودة بانتظار مراجعة عالم مؤهل.', 'Texts written by Athar Tayyib from the Qur’an and hadith; drafts awaiting review by a qualified scholar.')}</p>`;
const go = (c, i) => ({ c, ...(i === undefined ? {} : { i }) });
/* collections and stories wear the same posters as the lessons */
const VP = { prophets: 'ark', hijrah: 'road', quran: 'hoopoe', madinah: 'medina', sunnah: 'lantern', hajj: 'tents' }, post = (c, big) => window.ATHAR_COVERS.poster({ p: VP[c.id] || 'path', t: c.t, s: `${c.s} · ${count(c.items.length)}`, at: `data-goto="tales" data-p='${JSON.stringify(go(c.id))}'` }, big);
const cell = (c, big) => `<button type="button" class="xp-c${big ? ' big' : ''}" data-goto="tales" data-p='${JSON.stringify(go(c.id))}'><span class="xp-p">${cover(c.pal, c.th, big)}</span><b>${esc(c.t)}</b><small>${esc(big ? c.s : count(c.items.length))}</small></button>`;
const line = (c, n, it, kind) => `<button type="button" class="xp-l" data-goto="tales" data-p='${JSON.stringify(go(c.id, n))}'><span class="xp-p">${cover(it.pal, it.th)}</span><span class="tx"><b>${esc(it.t)}</b><small>${kind === 'read' ? esc(it.src) : `${L('نحو ', 'about ')}${mins(it.min)} · ${esc(c.t)}`}</small></span>${K().done[it.id] ? ic('check', 18) : ic(kind === 'read' ? 'book' : 'play', 18)}</button>`;

/* ---------- the reading voice ---------- */
const V = { on: 0, id: '', at: 0 }; const hush = () => { V.on = 0; try { speechSynthesis.cancel(); } catch (e) {} };
const speak = (it, paint) => { if (!window.speechSynthesis) return X.toast(L('هذا الجهاز لا يدعم القراءة بالصوت', 'This device has no reading voice')); const me = V.on = Date.now(), lg = { ar: 'ar-SA', en: 'en-US', ur: 'ur-PK', id: 'id-ID' }[S().lang] || 'en-US';
  const next = () => { if (V.on !== me) return; if (V.at >= it.p.length) { V.on = 0; V.at = 0; K().done[it.id] = 1; delete K().at; X.save(); paint(); return; } const u = new SpeechSynthesisUtterance(it.p[V.at]); u.lang = lg; const v = speechSynthesis.getVoices().find(x => x.lang.slice(0, 2) === lg.slice(0, 2)); if (v) u.voice = v; u.rate = K().rate || .9;
    u.onend = () => { if (V.on === me) { V.at++; next(); } }; u.onerror = e => { if (V.on === me && !/interrupted|canceled/.test(e.error || '')) { V.on = 0; paint(); X.toast(L('لا يوجد صوت مناسب على هذا الجهاز', 'No suitable voice on this device')); } }; speechSynthesis.cancel(); speechSynthesis.speak(u); paint(); }; next(); };

/* ---------- pages ---------- */
let tab = 'all';
X.SCREENS.tales = async (el, p = {}) => { hush(); if (!ALL || forL !== S().lang) { el.innerHTML = `<div class="scr">${X.title(L('القصص', 'Stories'))}<p class="note">${X.T('loading')}</p></div>`; try { await data(); } catch (e) { el.innerHTML = `<div class="scr">${X.title(L('القصص', 'Stories'))}<p class="note">${X.T('err')}</p></div>`; return; } if ((X.cur || {}).r !== 'tales') return; }
  el.onclick = null; const c = ALL.find(x => x.id === p.c), it = c && c.items[+p.i];
  if (it) return story(el, c, +p.i);
  if (c) { const tot = c.items.reduce((a, i) => a + i.min, 0); el.innerHTML = `<div class="scr xp" style="padding-bottom:110px">${X.title(esc(c.t), esc(c.s))}<div class="xp-h1">${VP[c.id] ? `<img class="xp-art" src="art/vid/${VP[c.id]}.webp" alt="">` : cover(c.pal, c.th)}</div><p class="xp-n">${count(c.items.length)} · ${L('نحو ', 'about ')}${mins(tot)}</p><button type="button" class="btn w" data-goto="tales" data-p='${JSON.stringify(go(c.id, Math.max(0, c.items.findIndex(i => !K().done[i.id]))))}'>${ic('play', 18)} ${c.items.some(i => K().done[i.id]) ? L('تابع', 'Continue') : L('ابدأ', 'Start')}</button>
     <ol class="xp-o">${c.items.map((i, n) => `<li><button type="button" data-goto="tales" data-p='${JSON.stringify(go(c.id, n))}'><i>${num(n + 1)}</i><span class="tx"><b>${esc(i.t)}</b><small>${mins(i.min)} · ${esc(i.src)}</small></span>${K().done[i.id] ? ic('check', 18) : `<span class="flip">${ic('chev', 16)}</span>`}</button></li>`).join('')}</ol>${draft()}</div>`; return; }
  const f = ALL[0], at = K().at, ac = at && ALL.find(x => x.id === at[0]), ai = ac && ac.items[at[1]];
  const body = () => tab === 'all' ? `${ai ? `<h2>${L('تابع من حيث توقفت', 'Continue')}</h2>${line(ac, at[1], ai, 'listen')}` : ''}${post(f, 1)}<h2>${L('المجموعات', 'Collections')}</h2><div class="yg">${ALL.slice(1).map(x => post(x)).join('')}</div><h2>${L('سلاسل مرئية وصوتية', 'Video and audio series')}</h2><div class="yg">${window.ATHAR_COVERS.poster({ p: 'quranstand', t: L('الدروس المرئية والصوتية', 'Video and audio lessons'), s: L('الحديث والسيرة والخطب من قنوات أصحابها', 'Hadith, seerah and khutbahs from their own channels'), at: 'data-goto="watch"' })}${window.ATHAR_COVERS.poster({ p: 'hoopoe', t: L('عالم الأطفال', 'Kids’ world'), s: L('قصص مصورة وألعاب', 'Picture stories and games'), at: 'data-goto="kidw"' })}</div>` : ALL.map(x => `<h2>${esc(x.t)}</h2>${x.items.map((i, n) => line(x, n, i, tab)).join('')}`).join('');
  const draw = () => { el.innerHTML = `<div class="scr xp" style="padding-bottom:110px">${X.title(L('القصص', 'Stories'), L('استمع أو اقرأ، ولكل قصة مصدرها', 'Listen or read; every story names its source'))}<div class="xp-tb" role="tablist">${[['all', L('الكل', 'All')], ['listen', L('استمع', 'Listen')], ['read', L('اقرأ', 'Read')]].map(([a, b]) => `<button type="button" role="tab" class="chip ${tab === a ? 'on' : ''}" aria-selected="${tab === a}" data-xt="${a}">${b}</button>`).join('')}</div>${body()}${draft()}</div>`; };
  draw(); el.onclick = e => { const b = e.target.closest('[data-xt]'); if (b) { tab = b.dataset.xt; X.hapt(6); draw(); } }; };

const story = (el, c, n) => { const it = c.items[n]; if (V.id !== it.id) { V.id = it.id; V.at = 0; } K().at = [c.id, n]; X.save();
  const prev = n > 0, nxt = n < c.items.length - 1;
  el.innerHTML = `<div class="scr xp" style="padding-bottom:250px">${X.title(esc(it.t), esc(c.t))}<div class="xp-h2">${cover(it.pal, it.th, 1)}</div><p class="xp-n">${esc(it.src)}</p><div class="xp-tx">${it.p.map((t, i) => `<p dir="auto" data-para="${i}">${esc(t)}</p>`).join('')}</div><div data-ay></div>${it.q ? `<button type="button" class="btn s2 w" data-goto="reader" data-p='{"s":${it.q[0]},"v":${it.q[1]}}'>${ic('book', 17)} ${L('اقرأ الآيات واستمع إليها', 'Read and hear the verses')}</button>` : ''}${draft()}
   <div class="xp-pl" role="group" aria-label="${L('مشغّل القصة', 'Story player')}"><div class="top"><span data-pos></span><button type="button" class="chip" data-xr></button></div><div class="row"><button type="button" class="ib" data-xs="-1" ${prev ? '' : 'disabled'} aria-label="${L('القصة السابقة', 'Previous story')}"><span class="flip">${ic('back', 20)}</span></button><button type="button" class="pp" data-xp></button><button type="button" class="ib" data-xs="1" ${nxt ? '' : 'disabled'} aria-label="${L('القصة التالية', 'Next story')}"><span class="flip">${ic('chev', 20)}</span></button></div><small>${L('صوت جهازك يقرأ القصة فقط، ولا يقرأ القرآن', 'Your device’s voice reads the story only, never the Qur’an')}</small></div></div>`;
  const paint = () => { const b = $('[data-xp]', el); if (!b) return hush(); b.innerHTML = ic(V.on ? 'pause' : 'play', 26); b.setAttribute('aria-label', V.on ? L('إيقاف مؤقت', 'Pause') : L('استمع', 'Listen')); $('[data-pos]', el).textContent = L(`الفقرة ${num(Math.min(V.at + 1, it.p.length))} من ${num(it.p.length)}`, `Part ${Math.min(V.at + 1, it.p.length)} of ${it.p.length}`); $('[data-xr]', el).textContent = L('السرعة ', 'Speed ') + num(K().rate || .9);
    el.querySelectorAll('[data-para]').forEach((x, i) => { const on = V.on && i === V.at; if (on && !x.classList.contains('on')) x.scrollIntoView({ block: 'center', behavior: S().motion === 'off' ? 'auto' : 'smooth' }); x.classList.toggle('on', !!on); }); };
  paint(); if (it.q) X.ensureQuran().then(D => { const b = $('[data-ay]', el), A = (D || X.D || window.QURAN_DATA)[it.q[0] - 1][4][it.q[1] - 1]; if (b && A) b.innerHTML = `<div class="card"><p class="ayah" dir="rtl" lang="ar" style="font-size:25px">${esc(A[0])} <span class="mark">${num(it.q[1])}</span></p></div>`; }).catch(() => {});
  el.onclick = e => { const g = q => e.target.closest(q); let b; if (g('[data-xp]')) { X.hapt(8); if (V.on) { hush(); paint(); } else speak(it, paint); } else if ((b = g('[data-xs]'))) { hush(); K().done[it.id] = 1; X.go('tales', go(c.id, n + +b.dataset.xs)); } else if (g('[data-xr]')) { const r = [.75, .9, 1.05, 1.25], k = K(); k.rate = r[(r.indexOf(k.rate || .9) + 1) % r.length]; X.save(); if (V.on) speak(it, paint); else paint(); } else if ((b = g('[data-para]'))) { V.at = +b.dataset.para; if (V.on) speak(it, paint); else paint(); } }; };
addEventListener('hashchange', () => { if (V.on && (X.cur || {}).r !== 'tales') hush(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && V.on) { hush(); } });

/* ---------- Explore ---------- */
const NM = { stories: L('قصص الأطفال', 'Children’s stories'), watch: L('الدروس', 'Lessons'), khutbah: L('الخطب', 'Khutbahs'), tales: L('القصص', 'Stories'), kidw: L('عالم الأطفال', 'Kids’ world'), gvideo: L('مقاطعي', 'My clips'), gaudio: L('القرّاء', 'Reciters'), kids: L('وضع الأطفال', 'Kids mode'), gkids: L('القرآن للأطفال', 'Qur’an for kids'), paths: L('مسارات منظمة', 'Learning paths'), family: L('وضع العائلة', 'Family mode'), newmuslim: L('المسلم الجديد', 'New to Islam'), creation: L('آيات الله في الكون', 'Signs in creation'), heart: L('آيات لحالك', 'Ayahs for how you feel'), moods: L('أدعية لحالك', 'Du‘as for how you feel'), quran: L('القرآن', 'Qur’an'), mhadith: L('الحديث', 'Hadith'), names: L('أسماء الله الحسنى', '99 Names'), library: L('المكتبة', 'Library'), audio: L('الصوتيات', 'Audio'), adhkar: L('الأذكار', 'Adhkar'), learn: L('تعلّم', 'Learn'), courses: L('الدورات', 'Courses'), seerah: L('السيرة', 'Seerah'), qaida: L('القاعدة', 'Qaida'), askq: L('اسأل القرآن', 'Ask the Qur’an'), dawah: L('الدعوة', 'Dawah'), tracker: L('صلواتي', 'My prayers'), tasbih: L('التسبيح', 'Tasbih'), qibla: L('القبلة', 'Qibla'), ramadan: L('رمضان', 'Ramadan'), hcal: L('التقويم', 'Calendar'), greet: L('بطاقات التهنئة', 'Greeting cards'), nearm: L('المساجد القريبة', 'Mosques near you'), reminders: L('التذكيرات', 'Reminders'), zakat: L('الزكاة', 'Zakat'), halal: L('طعام حلال', 'Halal food'), studio: L('استوديو البطاقات', 'Card studio'), widgets: L('الودجت', 'Widgets') };
/* khutbahs have their own page name; it opens the lessons at their khutbah shelf */
X.SCREENS.khutbah = el => { el.innerHTML = `<div class="scr">${X.title(L('الخطب', 'Khutbahs'))}<p class="note" role="status">${X.T('loading')}</p></div>`; let n = 0; const f = () => { if ((X.cur || {}).r !== 'khutbah') return; if (X.SCREENS.watch) return X.go('watch', { c: 'khutbah' }, false); if (n++ === 2) document.dispatchEvent(new Event('athar:rest')); if (n < 60) setTimeout(f, 200); }; setTimeout(f, 0); };
/* a wide picture in the app's own style: a painted sky with the page's object standing in it */
const wide = (r, a, b) => `<img class="xp-art" src="art/scene/${a}-${b}.webp" alt="" loading="lazy"><img class="xp-ob" src="art/obj/${r}.webp" alt="" loading="lazy">`;
/* Explore presentation slice (Arwa approved 2027-01-01): four clear shelves,
   large calm full-bleed tiles with the name ON the artwork, top search pill.
   99 Names sits in Prayer & Remembrance, Calendar in Year & Giving.
   Every destination the old Explore reached is still a tile here; the story
   audio library/player stays gated (scholar/depiction/audio rights). */
const XP_SHELVES = [
  [L('القراءة والاستماع', 'Read & Listen'), [
    ['quran', 'القرآن', 'Qur’an'], ['audio', 'الصوتيات', 'Audio'], ['recite', 'التسميع', 'Recite'],
    ['mhadith', 'الحديث', 'Hadith'], ['library', 'المكتبة', 'Library'], ['tales', 'القصص', 'Stories'],
    ['watch', 'الدروس', 'Lessons'], ['khutbah', 'الخطب', 'Khutbahs'], ['seerah', 'السيرة', 'Seerah'],
    ['stories', 'قصص الأطفال', 'Children’s stories'], ['creation', 'آيات الله في الكون', 'Signs in creation'],
    ['askq', 'اسأل القرآن', 'Ask the Qur’an'], ['qaida', 'القاعدة', 'Qaida'],
    ['kidw', 'عالم الأطفال', 'Kids’ world'], ['kids', 'وضع الأطفال', 'Kids mode'],
    ['gkids', 'القرآن للأطفال', 'Qur’an for kids']]],
  [L('الصلاة والذكر', 'Prayer & Remembrance'), [
    ['prayers', 'مواقيت الصلاة', 'Prayer times'], ['tracker', 'صلواتي', 'My prayers'],
    ['names', 'أسماء الله الحسنى', '99 Names'], ['tasbih', 'التسبيح', 'Tasbih'],
    ['adhkar', 'الأذكار', 'Adhkar'], ['qibla', 'القبلة', 'Qibla'],
    ['mosques', 'مساجد العالم', 'Mosques of the world']]],
  [L('السنة والعطاء', 'Year & Giving'), [
    ['ramadan', 'رمضان', 'Ramadan'], ['hcal', 'التقويم', 'Calendar'], ['zakat', 'الزكاة', 'Zakat'],
    ['fitr', 'زكاة الفطر', 'Zakat al-Fitr'], ['hajj', 'الحج', 'Hajj'], ['fasting', 'الصيام', 'Fasting']]],
  [L('كل يوم', 'Every Day'), [
    ['reminders', 'التذكيرات', 'Reminders'], ['nearm', 'المساجد القريبة', 'Mosques near you'],
    ['greet', 'بطاقات التهنئة', 'Greeting cards'], ['studio', 'استوديو البطاقات', 'Card studio'],
    ['halal', 'طعام حلال', 'Halal food'], ['learn', 'تعلّم', 'Learn'], ['courses', 'الدورات', 'Courses'],
    ['paths', 'مسارات منظمة', 'Learning paths'], ['family', 'وضع العائلة', 'Family mode'],
    ['newmuslim', 'المسلم الجديد', 'New to Islam'], ['dawah', 'الدعوة', 'Dawah'],
    ['gvideo', 'مقاطعي', 'My clips'], ['widgets', 'الودجت', 'Widgets']]]];
X.SCREENS.explore = el => { hush();
  const ar = S().lang === 'ar';
  /* the app's own painting: a sky with the whole object standing in it */
  const pic = r => { const [x, y] = window.ATHAR_PT ? ATHAR_PT.look(r) : ['garden', 'dawn']; return `<span class="ai-t xp2-a" aria-hidden="true"><img class="ai-s" src="art/scene/${x}-${y}.webp" alt="" loading="lazy" decoding="async"><img class="ai-o" src="art/obj/${r}.webp" alt="" loading="lazy" decoding="async"></span>`; };
  const tile = ([r, a, e]) => `<button type="button" class="xp2-t" data-goto="${r}" data-xp-q="${esc((r + ' ' + a + ' ' + e + ' ' + L(a, e)).toLowerCase())}" aria-label="${esc(L(a, e))}">${pic(r)}<b>${esc(L(a, e))}</b></button>`;
  el.innerHTML = `<div class="scr xp xp2" style="padding-bottom:150px">${X.title(L('استكشف', 'Explore'), L('قصص ودروس وكل ما تحتاجه كل يوم', 'Stories, lessons and everything for every day'))}<label class="xp2-s">${ic('search', 20)}<input type="search" data-xp-search autocomplete="off" enterkeyhint="search" placeholder="${esc(L('ما الذي تبحث عنه؟', 'What are you looking for?'))}" aria-label="${esc(L('ابحث في استكشف', 'Search Explore'))}"></label><p class="xp2-n" data-xp-count role="status" aria-live="polite"></p>${XP_SHELVES.map(([t, rs]) => `<section class="xp2-sh" data-xp-shelf><h2>${esc(t)}</h2><div class="xp2-g">${rs.map(tile).join('')}</div></section>`).join('')}<p class="xp2-n" data-xp-none hidden>${L('لا نتائج هنا. جرّب كلمة أخرى أو افتح كل الصفحات والأدوات.', 'Nothing here matches. Try another word, or open every page and tool.')}</p><button type="button" class="btn s2 w" data-goto="more" style="margin-top:20px">${L('كل الصفحات والأدوات', 'Every page and tool')}</button></div>`;
  const inp = $('[data-xp-search]', el), none = $('[data-xp-none]', el), count = $('[data-xp-count]', el);
  const nz = s => String(s || '').toLowerCase().replace(/[ً-ٰٟـ’‘']/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
  inp.addEventListener('input', () => { const q = nz(inp.value); let shown = 0;
    el.querySelectorAll('[data-xp-shelf]').forEach(sh => { let vis = 0;
      sh.querySelectorAll('.xp2-t').forEach(b => { const hit = !q || nz(b.dataset.xpQ).includes(q); b.hidden = !hit; if (hit) vis++; });
      sh.hidden = !vis; shown += vis; });
    none.hidden = shown > 0; count.textContent = q ? (ar ? shown + ' نتيجة' : shown + (shown === 1 ? ' result' : ' results')) : ''; });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape') { inp.value = ''; inp.dispatchEvent(new Event('input')); }
    if (e.key === 'Enter') { const first = el.querySelector('.xp2-t:not([hidden])'); if (first) first.click(); } }); };
X.P280.unshift(['explore', 'sparkle', L('قصص ودروس', 'Stories and lessons')], ['tales', 'headphones', L('القصص', 'Stories')]);
/* More opens with its own Explore section (map.js, tools-hub.js) instead of one wide button here (data-xp-in) */
window.ATHAR_XP = { data, cover, hush }; const h = (window.ATHAR_MAP.hash().match(/^#(explore|tales)$/) || [])[1]; if (h && (X.cur || {}).r === 'notfound') X.go(h, {}, false); };
boot(); })();
