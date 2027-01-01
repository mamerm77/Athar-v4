/* 3.99.41: istighfar, misbaha and dhikr are one counter named المسبحة. It opens full screen; everything else, its settings and its More, is behind the three dots.
   The adhkar keep their own list and pages exactly as they were, with the full-screen button they had.
   3.99.31: the original dhikr pages are what opens again, whole, as they were before 3.89.0: tabs, dhikr chips, search,
   chapters, meanings, sounds, voice, share. This layer is now the full-screen misbaha, opened from a button on the
   counting pages and closed with its ✕. It never covers a page unasked.
   ATHAR tasbih-simple (3.99.24 restore): Arwa 2026-12-31 approved preview.
   ALL tasbih / adhkar / dhikr pages are simple: dhikr + big centred counter
   only, one sidebar (☰) button at top, tap anywhere counts. Every existing
   feature is retained inside the sidebar as full-bleed artwork tiles
   (artwork fills the whole button, name ON the artwork over a bottom scrim,
   varied colours per tile) proxying the original controls, plus a
   "full view" tile that restores the original page exactly, so nothing is
   lost. User-chosen click sounds (tasbih-center) are retained.
   Removable layer: delete this file + its index/sw lines to revert.
   SANAD and sacred Qur'an text are untouched. */
(() => { 'use strict';
const boot = () => { const X = window.__AX;
  if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const L = X.L, esc = X.esc, S = () => X.S;
const ARD = '٠١٢٣٤٥٦٧٨٩';
const num = n => String(n); /* counter numerals ALWAYS English 0-9, EN and AR */
const eng = t => String(t).replace(/[٠-٩]/g, d => ARD.indexOf(d)); /* sidebar numbers too */
const KEY = 'athar-tasbih-simple-v1';
const pref = Object.assign({ vibe: true, font: 1, night: false, target: {} },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const savePref = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch (e) {} };
const ROUTES = new Set(['dhikr', 'tasbih', 'athar', 'adhkar', 'gbeads', 'salawat']);
let focus = false; /* full screen is open on a page that opens as a list */
let plain = false; /* the misbaha's full page was asked for, until the person leaves it */
let view = 'dhikr', query = '', sideOn = ''; /* the part of the three-dots menu that is open */
const one = () => { const r = route(); return r === 'tasbih' || r === 'athar' || (r === 'dhikr' && tab() !== 'adh'); };
const full = () => one() ? !plain : focus;
/* pages with one counter; lists, chapters' menus and the More page always stay as they are */
const counts = () => { const r = route(), t = tab(); return ROUTES.has(r) && !(r === 'dhikr' && t === 'adh') && !(r === 'adhkar' && !(X.cur.p && X.cur.p.c != null)); };
let wakeLock = null;
let tsPanel = '', tsForm = null, tsQuery = '', tsSideRoute = '', tsCat = [];
const DTK = 'athar.dhikrtouch.v1';
const dtCfg = () => { try { const c = JSON.parse(localStorage.getItem(DTK)) || {};
  return { sound: !!c.sound, haptic: c.haptic !== false, activeId: c.activeId || '',
    sessions: Array.isArray(c.sessions) ? c.sessions : [] }; }
  catch (e) { return { sound: false, haptic: true, activeId: '', sessions: [] }; } };
const dtSave = c => { try { localStorage.setItem(DTK, JSON.stringify(c)); } catch (e) {} };

const css = document.createElement('style'); css.id = 'ts-css'; css.textContent = `
body.ts-menu-open .uxs-hint{display:none!important}
body.ts-simple-on #nav,body.ts-simple-on .navpeek,body.ts-simple-on .sb-trigger{display:none!important}
#app>.scr.ts-scr,#app>.gapp.ts-scr{padding:0!important;max-width:none!important;width:100%;height:100dvh}
.ts-scr>*:not(.tsimple){display:none!important}
.tsimple{position:relative;height:100dvh;width:100%;margin:auto;overflow:hidden;cursor:pointer;
 user-select:none;-webkit-user-select:none;touch-action:manipulation;color:var(--ink);
 background:radial-gradient(120% 70% at 50% 38%,color-mix(in srgb,var(--accent) 26%,var(--bg)) 0%,var(--bg) 72%)}
.tsimple:is(.gapp *,.gq *){color:#fff;--ink:#fff;--bg:#0d1636;--accent:#e8c268;background-color:#0d1636}
.tsimple.ts-night{color:#fff;background:radial-gradient(120% 70% at 50% 38%,#17336b 0%,#0d2148 45%,#060f24 100%)}
.ts-stars{position:absolute;inset:0;opacity:.45;pointer-events:none;
 background-image:radial-gradient(1px 1px at 12% 14%,#fff,transparent),radial-gradient(1px 1px at 82% 10%,#fff,transparent),radial-gradient(1.5px 1.5px at 64% 22%,#ffe9a8,transparent),radial-gradient(1px 1px at 28% 80%,#fff,transparent),radial-gradient(1px 1px at 90% 74%,#fff,transparent)}
.ts-head{position:absolute;top:0;left:0;right:0;z-index:6;display:flex;align-items:center;justify-content:space-between;
 padding:calc(14px + env(safe-area-inset-top)) 16px 8px}
.ts-title{font-size:14px;font-weight:600;margin:0}
.tsimple.ts-longpage .ts-dhikr{max-height:30dvh}
.ts-menu{width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,var(--ink) 22%,transparent);
 background:color-mix(in srgb,var(--ink) 8%,transparent);backdrop-filter:blur(10px);color:inherit;
 font-size:19px;display:grid;place-items:center;cursor:pointer}
.ts-two{display:flex;gap:2px;padding:3px;border-radius:99px;background:color-mix(in srgb,var(--ink) 9%,transparent)}
.ts-two button{min-height:38px;padding:0 18px;border:0;border-radius:99px;background:none;color:inherit;font:inherit;font-size:14px;opacity:.78;cursor:pointer}
.ts-two .on{background:color-mix(in srgb,var(--ink) 16%,transparent);opacity:1}
.ts-views{display:flex;gap:4px;position:sticky;top:-2px;z-index:2;margin:10px -4px 6px;padding:4px;border-radius:16px;background:#12275a}
.ts-views button{flex:1;min-height:44px;border:0;border-radius:12px;background:none;color:#fff;font:inherit;font-size:13px;opacity:.8;cursor:pointer}
.ts-views .on{background:#ffffff24;opacity:1;font-weight:600}
.ts-dl{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.ts-dl button{display:block;width:100%;text-align:start;border:1px solid #ffffff1f;border-radius:14px;background:#ffffff0d;color:#fff;padding:10px 14px;min-height:52px;cursor:pointer;font-family:inherit}
.ts-dl b{display:block;font-family:'Amiri','Scheherazade New',serif;font-weight:400;font-size:19px;line-height:1.9}
.ts-dl small{display:block;font-size:12px;opacity:.75;line-height:1.6}
.ts-dl .sel{border-color:#e8c268;background:#e8c26822}
.ts-main{position:absolute;inset:0;display:grid;grid-template-rows:1fr auto 1fr;justify-items:center;
 text-align:center;z-index:2;padding:64px 20px 76px}
.ts-text{grid-row:1;align-self:end;max-height:100%;width:100%;overflow-y:auto;scrollbar-width:none;
 display:flex;flex-direction:column;align-items:center}
.ts-text::-webkit-scrollbar{display:none}
.ts-dhikr{font-size:calc(34px * var(--tsf,1));line-height:1.55;font-weight:600;max-height:34dvh;overflow-y:auto;
 scrollbar-width:none;padding:0 4px}
.ts-dhikr::-webkit-scrollbar{display:none}
.ts-dhikr.ts-long{font-size:calc(21px * var(--tsf,1));line-height:2;text-align:center}
.ts-translit{font-size:13px;opacity:.85;margin-top:2px}
.ts-meaning{font-size:11px;opacity:.62;margin-top:2px;max-width:92%}
.ts-ringwrap{grid-row:2;position:relative;width:min(88vw,350px,50dvh);height:min(88vw,350px,50dvh);flex:none;container-type:inline-size}
.ts-ring{position:absolute;inset:0;width:100%;height:100%}
.ts-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ts-count{font-size:96px;font-size:31cqw;font-weight:250;line-height:1;direction:ltr;
 font-variant-numeric:tabular-nums}
.ts-of{font-size:15px;opacity:.75;margin-top:6px}
.ts-dots{grid-row:3;align-self:start;display:flex;gap:6px;margin-top:14px;min-height:6px}
.ts-dots i{width:6px;height:6px;border-radius:99px;background:color-mix(in srgb,var(--ink) 28%,transparent)}
.tsimple.ts-night .ts-dots i{background:#ffffff45}
.ts-dots i.on{background:#e8c268}
.ts-today{position:absolute;bottom:calc(44px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;
 font-size:12px;opacity:.75;z-index:3;pointer-events:none}
.ts-hint{position:absolute;bottom:calc(18px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;
 font-size:11px;opacity:.5;z-index:3;pointer-events:none}
.ts-canvas{position:absolute;inset:0;width:100%;height:100%;display:none}
.tsimple.ts-shaped .ts-canvas{display:block}
.tsimple.ts-shaped .ts-ring{display:none}
.ts-center.ts-seat{inset:auto;transform:translate(-50%,-50%);border-radius:50%;text-shadow:none}
.ts-center.ts-seat .ts-count{font-size:var(--sf);font-weight:400;line-height:1}
.ts-center.ts-seat .ts-of{font-size:var(--so);margin-top:.15em;opacity:.9;white-space:nowrap}
.ts-center.ts-tally .ts-count{opacity:0;height:0;overflow:hidden}
.ts-center.ts-tally .ts-of{margin-top:7.2em;font-size:13px}
.ts-strand-cv,.ts-cap{display:none}
/* the luminous strand: ATHAR's own live sky shows through, the lower half falls into quiet dark */
.tsimple.ts-strand{background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 34%,transparent) 0,color-mix(in srgb,var(--bg) 40%,#070b18c0) 46%,#060a16f2 78%,#050812 100%)}
.tsimple.ts-strand.ts-day{background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 62%,transparent) 0,color-mix(in srgb,var(--bg) 86%,transparent) 52%,var(--bg) 100%)}
.ts-strand .ts-ring,.ts-strand .ts-canvas{display:none!important}
.ts-strand .ts-ringwrap{width:100vw;height:min(108vw,430px,54dvh)}
.ts-strand .ts-strand-cv{display:block;position:absolute;inset:-15% 0 0;width:100%;height:115%;pointer-events:none}
.ts-strand .ts-main{grid-template-rows:minmax(0,1fr) auto minmax(3.5rem,auto);padding-inline:0}
.ts-strand .ts-text{padding-inline:20px;align-self:center}
.ts-strand .ts-center{inset:auto 0 auto;top:65.5%;transform:translateY(-50%)}
.ts-strand .ts-cap{display:block;font-size:min(.75rem,var(--so,.75rem));opacity:.7;line-height:1.4}
.ts-strand .ts-count{font-family:var(--display);font-size:var(--sf,4rem);font-weight:400;line-height:1.1}
.ts-strand .ts-of{font-size:var(--so,.875rem);margin-top:0}
.ts-strand .ts-dhikr:not(.ts-long){font-family:'Amiri','Scheherazade New',serif;font-weight:400;font-size:calc(clamp(2rem,5.6dvh,2.75rem) * var(--tsf,1));line-height:1.6;padding:.42em .3em .18em;margin-top:-.2em;overflow:visible;max-height:none}
.ts-strand .ts-text{max-height:none}
.ts-strand .ts-dhikr.ts-long{padding-top:.3em}
.tsimple.ts-longpage .ts-text{align-self:start;overflow-y:auto;height:100%;-webkit-mask:linear-gradient(#000 88%,transparent);mask:linear-gradient(#000 88%,transparent);padding-bottom:1.4em}
.tsimple.ts-longpage .ts-text::before,.tsimple.ts-longpage .ts-text::after{content:'';margin:auto}
.gapp .tsimple.ts-strand{background:linear-gradient(180deg,#17224d,#0b1230 48%,#050812)}
.tsimple.ts-longpage .ts-dhikr{max-height:none!important;overflow:visible}
.ts-strand.ts-longpage .ts-ringwrap{height:min(84vw,330px,42dvh)}
body.ts-simple-on:not(.fullr) #app>.ts-scr{max-width:none!important}
@media (min-width:1100px){.tsimple.ts-strand{position:fixed;inset:0;width:auto;z-index:1}}
@media (max-height:640px){.ts-strand .ts-main{padding-top:4.25rem}.ts-strand .ts-ringwrap{height:48dvh}.ts-strand .ts-translit{line-height:1.3;margin-top:0}}
/* a phone on its side: the words on one half, the beads and their number on the other */
@media (max-height:480px) and (orientation:landscape){.tsimple .ts-main{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important;align-items:center;padding:3.75rem 1rem 3rem!important}
.tsimple .ts-text{grid-area:1/1;align-self:center!important;height:auto!important;max-height:100%!important}.tsimple .ts-ringwrap{grid-area:1/2;justify-self:center;width:min(44vw,70dvh);height:min(44vw,70dvh)}.tsimple.ts-strand .ts-ringwrap{width:48vw;height:74dvh}
.tsimple .ts-dots{grid-area:1/1;align-self:end}.tsimple .ts-today,.tsimple .ts-hint{inset-inline-end:50%;bottom:.375rem}.tsimple .ts-today{bottom:1.5rem}}
.ts-strand .ts-dhikr.ts-long{font-family:'Amiri','Scheherazade New',serif;font-weight:400}
.ts-panel{background:#ffffff14;border:1px solid #ffffff2a;border-radius:14px;padding:10px 12px;margin:8px 0;font-size:12px;line-height:1.7;white-space:pre-line}
.ts-panel .ts-bars{display:flex;gap:5px;align-items:flex-end;height:52px;margin:6px 0}
.ts-panel .ts-bars i{flex:1;background:#e8c268;border-radius:5px;min-height:4px}
.ts-form input,.ts-form select{width:100%;min-height:44px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff14;color:#fff;padding:0 12px;font-family:inherit;font-size:13px;margin:4px 0}
.ts-form select option{color:#111}
.ts-ripple{position:absolute;width:90px;height:90px;border:2px solid #ffd97a88;border-radius:50%;
 transform:translate(-50%,-50%) scale(.3);animation:tsr .55s ease-out forwards;pointer-events:none;z-index:4}
@keyframes tsr{to{transform:translate(-50%,-50%) scale(1.6);opacity:0}}
.ts-scrim{position:absolute;inset:0;background:#02081acc;opacity:0;pointer-events:none;transition:.25s;z-index:8}
.ts-scrim.open{opacity:1;pointer-events:auto}
.ts-side{position:absolute;top:0;bottom:0;inset-inline-start:0;width:min(88vw,350px);z-index:9;color:#fff;
 background:linear-gradient(180deg,#0d2148f5,#081633f8);backdrop-filter:blur(18px);
 transform:translateX(105%);transition:transform .3s cubic-bezier(.32,.72,.24,1);
 overflow-y:auto;padding:calc(16px + env(safe-area-inset-top)) 14px 28px;
 border-inline-end:1px solid #ffffff1f;cursor:default}
[dir=ltr] .ts-side{transform:translateX(-105%)}
.ts-side.open{transform:none}
.ts-side h2{font-size:15px;margin:4px 2px 2px}
.ts-side .ts-sub{font-size:11px;opacity:.65;margin:0 2px 6px;line-height:1.6}
.ts-sec{font-size:11px;opacity:.62;margin:18px 2px 8px;font-weight:700}
.ts-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.ts-tile{position:relative;border:0;border-radius:16px;aspect-ratio:.92;padding:0;color:#fff;cursor:pointer;
 overflow:hidden;font-family:inherit;text-align:center;min-height:64px;
 box-shadow:inset 0 1px 0 #ffffff40,0 6px 14px #0006}
.ts-pic{position:absolute;inset:0;display:block;overflow:hidden}
.ts-pic img,.ts-pic canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none;margin:0;border-radius:0}
.ts-tile .ts-pic .o{inset:-3% 8% 22%;width:84%;height:81%;object-fit:contain}
.ts-pic canvas{inset:4% 14% 24%;width:72%;height:72%;object-fit:contain}
.ts-tile .ts-lb{position:absolute;left:0;right:0;bottom:0;padding:22px 5px 7px;font-size:12px;font-weight:600;
 line-height:1.35;background:linear-gradient(180deg,transparent,#040a1cd9 58%);text-shadow:0 1px 2px #000a}
.ts-door{display:flex;align-items:center;gap:14px;width:100%;max-width:440px;margin:12px auto;padding:8px;min-height:68px;border-radius:22px;text-align:start;cursor:pointer;font-family:inherit;
 color:var(--ink);background:color-mix(in srgb,var(--ink) 7%,transparent);border:1px solid color-mix(in srgb,var(--accent) 38%,transparent)}
.ts-door .ts-pic{position:relative;flex:none;width:52px;height:52px;border-radius:14px}
.ts-door b{display:block;font-size:16px;font-weight:600}.ts-door i{display:block;font-style:normal;font-size:13px;opacity:.78;margin-top:3px}
.ts-door:active{transform:scale(.985)}.ts-door:focus-visible,.ts-tile:focus-visible{outline:3px solid #e8c268;outline-offset:2px}
.ts-tile.sel{outline:2.5px solid #e8c268;outline-offset:-2.5px}
.ts-tile:active{transform:scale(.97)}
.ts-row{display:flex;gap:8px;flex-wrap:wrap}
.ts-chip{border:1px solid #ffffff30;background:#ffffff12;color:#fff;border-radius:99px;padding:9px 15px;
 font-size:12px;cursor:pointer;font-family:inherit;min-height:44px}
.ts-chip.sel{background:#e8c268;color:#231a05;border-color:#e8c268;font-weight:700}
.ts-note{font-size:11px;opacity:.68;line-height:1.7;margin:10px 2px 0;white-space:pre-line}
.ts-search{width:100%;min-height:44px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff14;
 color:#fff;padding:0 12px;font-family:inherit;font-size:13px}
.ts-search::placeholder{color:#ffffff88}
@media (prefers-reduced-motion:reduce){.ts-side,.ts-scrim{transition:none}.ts-ripple{display:none}}`;
document.head.appendChild(css);

const route = () => (X.cur && X.cur.r) || '';
const tab = () => (X.cur && X.cur.p && X.cur.p.t) || S().dhTab || 'ist';
const todayKey = () => X.dayKey();
const adhCat = (re, fb) => { const H = X.H || [];
  const i = H.findIndex(c => re.test((c.ar || '') + ' ' + (c.en || '')));
  return i >= 0 ? i : fb; };

/* ── model: current dhikr / count / target / today, from live state ── */
function model(scr) {
  const r = route(), t = tab(), s = S(), k = todayKey();
  const m = { kind: r, ar: '', en: '', src: '', n: 0, goal: 0, today: 0, dots: 0, step: 0,
    title: L('المسبحة', 'Tasbih') };
  if (one()) { m.kind = 'tas'; const c = X.ONE.now(), d = X.ONE.today();
    Object.assign(m, { ar: c.ar, en: s.lang === 'ar' ? '' : c.en, mean: c.mean, src: c.src, n: c.n, goal: c.daily ? c.goal : pref.target.tas || c.goal, daily: c.daily, routine: c.R, id: c.id,
      dots: c.R.steps.length, step: c.step, today: d.one, all: d.all, life: d.life, note: s.niyNow ? X.TV('niy_for').replace('{i}', X.TV('niy_' + s.niyNow)) : '' });
  } else if (r === 'adhkar' && X.cur.p && X.cur.p.c != null) {
    m.kind = 'adh-entry'; m.title = L('الأذكار', 'Adhkar');
    const entries = [...scr.querySelectorAll('[data-i]')];
    m.entries = entries;
    let idx = +(sessionStorage.getItem('ts-adh-idx-' + X.cur.p.c) || -1);
    const open = e => { const b = e.querySelector('.adcnt b');
      return b && b.textContent.trim() !== '✓'; };
    if (idx < 0 || idx >= entries.length) idx = Math.max(0, entries.findIndex(open));
    m.idx = idx; const e = entries[idx];
    if (e) { const tx = e.querySelector('p.ar');
      m.ar = tx ? tx.textContent.trim() : '';
      const req = e.querySelector('.adreq b');
      m.goal = req ? parseInt(String(req.textContent).replace(/[٠-٩]/g,
        d => ARD.indexOf(d))) || 1 : 1;
      const leftB = e.querySelector('.adcnt b');
      const left = leftB && leftB.textContent.trim() === '✓' ? 0
        : parseInt(String(leftB ? leftB.textContent : '0').replace(/[٠-٩]/g,
            d => ARD.indexOf(d))) || 0;
      m.n = Math.max(0, m.goal - left); m.entry = e;
      const mn = e.querySelector('.menote'); m.note = mn ? mn.textContent.trim() : '';
      const src = e.querySelector('[data-adsrc]');
      const fd = e.querySelector('[data-adfadl]');
      m.src = (fd ? fd.textContent.trim() + '\n' : '') + (src ? src.textContent.trim() : ''); }
    m.today = (s.adDay || {})[k] || 0; m.dots = entries.length; m.step = idx;
  } else if (r === 'adhkar' || (r === 'dhikr' && t === 'adh')) {
    m.kind = 'adh-list'; m.title = L('الأذكار', 'Adhkar');
    m.ar = L('الأذكار', 'Adhkar'); m.en = L('حصن المسلم', 'Hisn al-Muslim');
    m.n = (s.adDay || {})[k] || 0; m.today = m.n; m.goal = 0;
  } else if (r === 'dhikr' && t === 'more') {
    m.kind = 'more'; m.title = L('الذكر', 'Dhikr');
    m.ar = L('الذكر', 'Dhikr'); m.en = L('كل الخصائص في القائمة الجانبية', 'All features in the sidebar');
  } else { /* gbeads / salawat / azkarset: read the counter from the page */
    m.kind = r;
    const arEl = r === 'gbeads' ? scr.querySelector('.gph') : scr.querySelector('.card p');
    m.ar = arEl ? arEl.textContent.trim() : m.title;
    if (r === 'salawat') m.title = L('الصلاة على النبي ﷺ', 'Salawat');
    const nEl = scr.querySelector('[data-gbn],[data-sal-today],[data-n],[data-left]');
    m.n = nEl ? parseInt(String(nEl.textContent).replace(/[٠-٩]/g,
      d => ARD.indexOf(d)).replace(/[^\d]/g, '')) || 0 : 0;
    m.today = m.n;
    const gbOf = scr.querySelector('[data-gbn]') &&
      scr.querySelector('[data-gbn]').parentElement.textContent.match(/(\d+)\D*$/);
    const salT = scr.querySelector('[data-sal-target].on');
    m.goal = gbOf ? +gbOf[1] : salT ? +salT.dataset.salTarget : 0;
  }
  return m;
}

function beadsSVG(m) {
  const N = 33, prog = m.goal ? Math.min(1, m.n / m.goal) : (m.n % 33) / 33;
  const lit = Math.round(prog * N); let h = '';
  for (let i = 0; i < N; i++) { const a = -Math.PI / 2 + i / N * 2 * Math.PI;
    const x = 150 + 128 * Math.cos(a), y = 150 + 128 * Math.sin(a), on = i < lit;
    h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="${on ? 'url(#tsbg)' : 'url(#tsbd)'}" stroke="${on ? '#8a6414' : '#ffffff33'}" stroke-width="1"/>`; }
  return h;
}

/* 3.99.30: the luminous strand is what a person sees until they choose another shape; a shape already chosen stays */
const shapeOf = () => S().msbShape || (window.MSB && window.MSB.strand ? 'strand' : 'string');
const strandMat = () => S().msbMat || 'emerald';
const calmMotion = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches || S().motion === 'off'; } catch (e) { return false; } };
/* how many beads have been carried: it only ever moves by what was counted, so a new round or a new dhikr carries on along the thread */
const ST = { pos: 0, to: 0, n: null, key: '', from: 0, t0: 0, raf: 0, p: 0 };
const settle = t => { const c = 1.15; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
function strandMove(root, m) {
  const key = m.kind + '|' + (m.idx == null ? '' : m.idx) + '|' + m.ar;
  if (ST.n == null) { ST.pos = ST.to = m.n; }
  else if (key === ST.key) { const d = m.n - ST.n; ST.to += d > 0 ? Math.min(d, 3) : d === 0 ? 0 : m.n === 0 ? (ST.done ? 1 : 0) : Math.max(d, -3); }
  else if (ST.done) ST.to += 1; /* the last tap of the dhikr before */
  ST.done = 0; ST.n = m.n; ST.key = key;
  if (ST.to < 0) { ST.to += 55; ST.pos += 55; }
  if (calmMotion()) { ST.pos = ST.to; ST.p = m.goal ? m.n / m.goal : (m.n % 33) / 33; return strandDraw(root); }
  if (ST.to !== ST.pos || !ST.raf) { ST.from = ST.pos; ST.t0 = performance.now(); if (!ST.raf) ST.raf = requestAnimationFrame(strandTick); }
}
function strandTick(now) {
  const root = document.querySelector('.tsimple.ts-strand'); if (!root) { ST.raf = 0; ST.pos = ST.to; return; }
  const t = Math.min(1, Math.max(0, (now - ST.t0) / 340)), m = root._m || { n: 0 };
  ST.pos = ST.from + (ST.to - ST.from) * settle(t); const g = m.goal ? m.n / m.goal : (m.n % 33) / 33; ST.p += (g - ST.p) * (t >= 1 ? 1 : .22);
  strandDraw(root); ST.raf = t < 1 ? requestAnimationFrame(strandTick) : 0; if (t >= 1) ST.pos = ST.to;
}
function strandDraw(root) {
  const cv = root.querySelector('.ts-strand-cv'); if (!cv) return; const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!w) return;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const x = cv.getContext('2d'), u = h / 460, r = 25 * u, T0 = 60 * u; /* 60 of headroom for the light */ x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.translate(0, T0);
  const over = ST.pos > Math.max(ST.from, ST.to) ? Math.max(ST.from, ST.to) : ST.pos; /* a small press against the bead before, never past it */
  window.MSB.strand(x, { cx: w / 2, top: 66 * u, R: 232 * u, r: r * (1 + (ST.pos - over) * .25), gap: 92 * u, pos: over, mat: strandMat(), k: d , dark: !root.classList.contains('ts-day') });
  /* the strand leaves the screen softly on both sides */
  { const e = Math.min(w / 2, 250 * u), mk = x.createLinearGradient(w / 2 - e, 0, w / 2 + e, 0); [[0, 0], [.17, 1], [.83, 1], [1, 0]].forEach(q => mk.addColorStop(q[0], `rgba(0,0,0,${q[1]})`)); x.globalCompositeOperation = 'destination-in'; x.fillStyle = mk; x.fillRect(0, -T0, w, h + T0); x.globalCompositeOperation = 'source-over'; }
  const cy = 262 * u, R = 96 * u, g = x.createRadialGradient(w / 2, cy, R * .2, w / 2, cy, R * 1.5), L0 = root.classList.contains('ts-day'); g.addColorStop(0, L0 ? 'rgba(255,255,255,.35)' : 'rgba(6,10,24,.55)'); g.addColorStop(.66, L0 ? 'rgba(255,255,255,.22)' : 'rgba(6,10,24,.38)'); g.addColorStop(1, L0 ? 'rgba(255,255,255,0)' : 'rgba(6,10,24,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h - T0);
  { const ce = root.querySelector('.ts-center'), dg = Math.max(2, String((root._m || {}).n || 0).length); ce.style.setProperty('--sf', Math.min(R * .74, 1.5 * R / (dg * .52)).toFixed(1) + 'px'); ce.style.setProperty('--so', Math.max(10, Math.min(14, R * .17)).toFixed(1) + 'px'); } /* the number always fits inside its ring */
  x.lineWidth = 3 * u; x.strokeStyle = L0 ? 'rgba(20,24,40,.16)' : 'rgba(255,255,255,.15)'; x.beginPath(); x.arc(w / 2, cy, R, 0, Math.PI * 2); x.stroke();
  if (ST.p > .002) { const cs = getComputedStyle(root); x.strokeStyle = cs.getPropertyValue('--accent').trim() || '#e8c268'; x.lineCap = 'round'; x.shadowColor = 'rgba(255,205,120,.55)'; x.shadowBlur = 10 * d; x.beginPath(); x.arc(w / 2, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, ST.p)); x.stroke(); x.shadowBlur = 0; }
}
function paintShape(root, m) {
  const sh = shapeOf(), str = sh === 'strand' && window.MSB && !['adh-list', 'more'].includes(m.kind), on = !str && sh !== 'string' && sh !== 'strand' && window.MSB;
  root.classList.toggle('ts-strand', !!str);
  if (str) { root.classList.remove('ts-shaped'); { const ce = root.querySelector('.ts-center'); ce.classList.remove('ts-seat', 'ts-tally'); ce.style.cssText = ''; }
    const c = (getComputedStyle(root).color.match(/[\d.]+/g) || [255, 255, 255]).map(Number); root.classList.toggle('ts-day', (c[0] * 2 + c[1] * 5 + c[2]) / 8 < 128);
    strandMove(root, m); return; }
  root.classList.toggle('ts-shaped', !!on);
  const cv = root.querySelector('.ts-canvas'); if (!cv) return;
  const ce = root.querySelector('.ts-center'), seat = on && window.MSB.SEAT[sh]; ce.classList.toggle('ts-seat', !!seat); ce.classList.toggle('ts-tally', sh === 'tally' && !!seat); ce.style.cssText = '';
  if (!on) return;
  const w = cv.clientWidth || 350;
  if (seat) { /* the number and its goal sit inside the free middle of the shape, sized to fit it however many digits there are */
    const u = w / 360, r = seat[2] * u, dg = Math.max(2, String(m.n).length); ce.style.left = seat[0] * u + 'px'; ce.style.top = (seat[1] + 10) * u + 'px'; ce.style.width = ce.style.height = 2 * r + 'px';
    ce.style.setProperty('--sf', Math.min(r * .98, 1.5 * r / (dg * .56), 104).toFixed(1) + 'px'); ce.style.setProperty('--so', Math.max(11, Math.min(15, r * .22)).toFixed(1) + 'px'); if (seat[3]) ce.style.color = seat[3]; }
  const d = Math.min(2.5, devicePixelRatio || 1);
  if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(w * d); }
  const cs = getComputedStyle(root);
  try { window.MSB.paint(cv.getContext('2d'), cv.width, cv.height,
    { shape: sh, mat: S().msbMat || 'olive', n: m.n, N: m.goal || 33,
      total: m.n, ink: cs.color, accent: '#d9ab4c', e: 1 }); } catch (e) {}
}
function sync(root, scr) {
  const m = model(scr); root._m = m;
  const q = s => root.querySelector(s);
  q('.ts-dhikr').textContent = m.ar;
  q('.ts-dhikr').classList.toggle('ts-long', m.ar.length > 60);
  root.classList.toggle('ts-longpage', m.ar.length > 60);
  q('.ts-translit').textContent = m.en || '';
  q('.ts-meaning').textContent = [m.note, m.mean && S().lang !== 'ar' ? m.mean : '', m.src]
    .filter(Boolean).join(' · ');
  q('.ts-count').textContent = num(m.n);
  q('.ts-of').textContent = m.goal ? L('من ', 'of ') + num(m.goal) : L('عدّ حر', 'Free count');
  q('.ts-today').textContent = m.daily ? L('كل أذكار اليوم: ', 'All dhikr today: ') + num(Math.max(m.all, m.n)) : L('اليوم: ', 'Today: ') + num(m.today) + (m.kind === 'tas' && m.all > m.today ? ' · ' + L('كل الأذكار: ', 'all dhikr: ') + num(m.all) : '');
  root.classList.toggle('ts-wide', m.goal > 999);
  q('.ts-hint').textContent = m.kind === 'tas' ? L('المس أي مكان للعد · اضغط مطوّلًا للتراجع', 'Tap anywhere to count · hold to take one back') : L('اضغط في أي مكان للتسبيح', 'Tap anywhere to count');
  { const t = q('.ts-title'), k = one() ? 'one' : m.title; if (t.dataset.k !== k) { t.dataset.k = k; if (one()) t.innerHTML = `<div class="ts-two" role="tablist"><button type="button" role="tab" aria-selected="true" class="on">${L('المسبحة', 'Misbaha')}</button><button type="button" role="tab" aria-selected="false" data-ts-adh>${L('الأذكار', 'Adhkar')}</button></div>`; else t.textContent = m.title; } }
  if (m.kind === 'tas') { const sh = scr.querySelector('[data-ry-share]'); if (sh) { sh.dataset.ryRef = `Mesbaha ${num(m.n)}/${num(m.goal)}`; sh.dataset.ryTx = `${m.ar} (${num(m.n)}/${num(m.goal)})`; } }
  q('.ts-beads').innerHTML = beadsSVG(m);
  paintShape(root, m);
  q('.ts-dots').innerHTML = m.dots > 1 && m.dots <= 40
    ? Array.from({ length: m.dots }, (_, i) => `<i class="${i === m.step ? 'on' : ''}"></i>`).join('') : '';
  root.querySelector('.ts-main').setAttribute('aria-label',
    m.ar + ' — ' + m.n + (m.goal ? ' / ' + m.goal : '') + ' · ' + L('اضغط للعد', 'Tap to count'));
  return m;
}

/* ── counting ── */
function tap(root, scr, ev) {
  const m = root._m || model(scr), s = S(), k = todayKey();
  if (pref.vibe && navigator.vibrate) navigator.vibrate(12);
  if (ev && ev.clientX != null) { const r = document.createElement('div');
    r.className = 'ts-ripple'; const b = root.getBoundingClientRect();
    r.style.left = (ev.clientX - b.left) + 'px'; r.style.top = (ev.clientY - b.top) + 'px';
    root.appendChild(r); setTimeout(() => r.remove(), 600); }
  if (m.kind === 'tas') { /* direct count so a chosen target keeps the sequence */
    if (window.__tasbihSound) window.__tasbihSound.play();
    const hit = X.ONE.add(pref.target.tas);
    if (hit) { ST.done = 1; if (pref.vibe && navigator.vibrate) navigator.vibrate([40, 60, 40]); X.render(); return; }
    if (pref.dtId) { const cfg = dtCfg();
      const ss = cfg.sessions.find(z => z.id === pref.dtId);
      if (ss && s.tas.solo && s.tas.solo.id === ss.id) { ss.count = s.tas.n; dtSave(cfg);
        if (cfg.sound && window.__tasbihSound) window.__tasbihSound.play(); } }
    sync(root, scr); return;
  }
  if (m.kind === 'adh-list') { X.go('adhkar', { c: 0, tod: X.meAuto ? X.meAuto() : 'm' }); return; }
  if (m.kind === 'more') { openSide(root, true); return; }
  const target = m.kind === 'adh-entry' ? m.entry
    : scr.querySelector('[data-ring],[data-stage],[data-gtap],[data-sal-count],[data-count]');
  if (target && target.hasAttribute('data-stage')) {
    /* misbaha counts on pointerdown/up, a plain click never counted */
    target.dispatchEvent(new PointerEvent('pointerdown', { clientX: 0, bubbles: true }));
    target.dispatchEvent(new PointerEvent('pointerup', { clientX: 0, bubbles: true }));
  } else if (target) target.click();
  setTimeout(() => { if (root.isConnected) sync(root, scr); }, 60);
  setTimeout(() => { if (root.isConnected) sync(root, scr); }, 350);
}

/* ── sidebar: full-bleed artwork tiles ── */
let pi = 0;
/* ATHAR's own pictures: one of its scenes with one of its 3D objects, the same as every tile in the app */
const pic = (o, key) => { const PT = window.ATHAR_PT, [a, b] = PT ? PT.look(key || o) : ['night', 'night'];
  return `<span class="ts-pic" aria-hidden="true"><img src="art/scene/${a}-${b}.webp" alt="" loading="lazy" decoding="async"><img class="o" src="art/obj/${o}.webp" alt="" loading="lazy" decoding="async"></span>`; };
/* a shape or a material shows itself: a live drawing of the beads on a scene */
const tileHTML = (glyph, label) => { const v = /^(shape|mat|snd):/.test(glyph), key = 'ts' + glyph + (pi++);
  const [a, b] = window.ATHAR_PT ? window.ATHAR_PT.look(key) : ['night', 'night'];
  return (v && !glyph.startsWith('snd:') ? `<span class="ts-pic" aria-hidden="true"><img src="art/scene/${a}-${b}.webp" alt="" loading="lazy" decoding="async"><canvas data-draw="${esc(glyph)}"></canvas></span>` : pic(glyph.replace('snd:', ''), key)) +
    `<span class="ts-lb">${esc(label)}</span>`; };
const drawTiles = side => { const l = [...side.querySelectorAll('canvas[data-draw]')]; const my = side._d = (side._d || 0) + 1;
  const step = () => { const c = l.shift(); if (!c || !c.isConnected || side._d !== my) return; const [k, v] = c.dataset.draw.split(':'), x = c.getContext('2d', { willReadFrequently: true });
    try { if (k === 'mat') { c.width = c.height = 120; window.MSB.ball(x, 120, v); } else { c.width = c.height = 200; window.MSB.paint(x, 200, 200, { shape: v, mat: S().msbMat || (v === 'strand' ? 'emerald' : 'olive'), n: v === 'slide' ? 16 : 21, N: 33, total: 1021, ink: '#fff', accent: '#e8c268', e: 1 }); } } catch (e) {}
    requestAnimationFrame(step); }; requestAnimationFrame(step); };
const GLYPH = [[/صباح|morning/i,'lantern'],[/مساء|evening/i,'adhkar'],[/نوم|sleep/i,'nightly'],[/استيقاظ|wake|waking/i,'daytimes'],
 [/عيد|takbir/i,'takbir'],[/سيارة|car mode/i,'car'],[/مشي|walk/i,'walk'],[/سكينة|calm|sakinah/i,'calm'],[/أوسمة|badge/i,'badges'],[/سباق|race|quest/i,'race'],
 [/أهد|هدية|gift/i,'gift'],[/أسماء الله|names of/i,'names'],[/قلب|heart/i,'heart'],[/ربنا|rabbana/i,'rabbana'],[/رقية|ruqyah/i,'ruqyah'],[/بستان|garden|grove/i,'grove'],
 [/لغيرك|for others|pray for/i,'prayfor'],[/قائمة دعا|dua list/i,'dualist'],[/رياض|riyad/i,'riyad'],[/خطة|plan/i,'planner'],[/الصلاة على|صلِّ|صَلِّ|salawat|blessings/i,'salawat'],
 [/شارك|مشاركة|share/i,'letter'],[/نسخ|copy/i,'notes'],[/مفضل|fav/i,'fawasil'],[/سجل|إحصا|history|statist|log/i,'stats'],[/هدف|goal|target/i,'goals'],
 [/تراجع|undo/i,'review'],[/تصفير|reset|zero|البداية/i,'srs'],[/مخصص|جديد|custom|new|تعديل|edit/i,'journal'],[/حذف|delete/i,'gaps'],[/إعداد|settings/i,'settings'],
 [/بصوتي|voice/i,'voiceSearch'],[/استمع|listen|صوت|sound|speaker/i,'audio'],[/أدوات|tools/i,'gtools'],[/إيقاع|rhythm/i,'rhythm'],[/صلاة|prayer|سلام/i,'prayers'],
 [/استغفر|أستغفر|أَسْتَغْفِر|غْفِر|istighfar|forgiv/i,'flow'],[/إله|إِلَ|tahlil|ilaha/i,'askq'],[/حمد|حَمْد|praise|hamd/i,'sunnahs'],[/أكبر|أَكْبَر|akbar/i,'mosques'],[/سبحان|سُبْحَان|tasbih|subhan/i,'tasbih'],
 [/حول|حَوْل|hawla/i,'mount'],[/أذكار|adhkar|athkar/i,'adhkar'],[/المزيد|more/i,'hub'],[/كل|all/i,'topics'],[/مسبحة|misbaha|beads/i,'gbeads']];
const SPARE = ['bless', 'tinygoal', 'reflect', 'inspire', 'heartdua', 'names', 'sacred', 'salahdua', 'dualist'];
const glyphFor = label => { for (const [re, g] of GLYPH) if (re.test(label)) return g === 'mount' ? 'bless' : g; let h = 7; for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0; return SPARE[h % SPARE.length]; };

function openSide(root, open) {
  document.body.classList.toggle('ts-menu-open', open);
  root.querySelector('.ts-side').classList.toggle('open', open);
  root.querySelector('.ts-scrim').classList.toggle('open', open);
  root.querySelector('.ts-menu').setAttribute('aria-expanded', String(open));
  sideOn = open ? route() : '';
  if (open) { const f = root.querySelector('.ts-side .ts-tile,.ts-side .ts-chip');
    if (f) f.focus({ preventScroll: true }); }
}

function buildSide(root, scr) {
  pi = 0; const m = root._m || model(scr), s = S();
  const side = root.querySelector('.ts-side');
  const sections = []; const sec = (title, v = 'more') => { const x = { title, v, tiles: [], chips: [], rows: [], notes: [] };
    sections.push(x); return x; };
  const T = (secObj, glyph, label, fn, opts = {}) =>
    secObj.tiles.push({ glyph, label, fn, sel: !!opts.sel, keep: !!opts.keep });

  /* the whole list of dhikr: istighfar first, then the sets, then every other group, each in full with its source */
  function dhikrList() { const Ls = X.msbList(), N = X.normQ, q = query.trim(), Q = N(q), ql = q.toLowerCase(), ok = x => !q || (Q && N(x.ar).includes(Q)) || String(x.en).toLowerCase().includes(ql) || (X.PHRASES.find(y => N(y.ar) === N(x.ar) && (N(y.title_ar || '').includes(Q) && Q || String(y.title_en || '').toLowerCase().includes(ql))));
    const x0 = sec(L('كل الأذكار', 'All dhikr') + ' · ' + num(Ls.length), 'dhikr'); x0.search = true;
    if (!q) { const RS = X.allRout().filter(r => r !== s.tas.solo), nb = X.ROUT.length, x = sec(L('الأوراد', 'Sets'), 'dhikr');
      RS.forEach((r, i) => x.chips.push({ label: X.AL(r.n), sel: s.tas.chain === i, fn: () => { X.ONE.routine(i); X.render(); } }));
      x.chips.push({ label: '＋ ' + X.T('tb_new'), fn: () => X.routineSheet(-1) });
      x.notes.push(L('ورد اليوم', 'Wird of today') + ': 33 · 33 · 34 — ' + L('اقتراح يومي من أثر طيّب، ليس فريضة', 'Athar Tayyib daily suggestion, not a religious prescription'));
      if (s.tas.chain >= nb && s.tas.chain < RS.length) { x.chips.push({ label: X.T('tb_edit'), fn: () => X.routineSheet(s.tas.chain - nb) });
        x.chips.push({ label: X.T('au_del'), fn: () => { const b = scr.querySelector('[data-delr]'); if (b) b.click(); } }); } }
    const named = z => { const p = z.ist && X.PHRASES.find(y => N(y.ar) === N(z.ar)); return p ? (s.lang === 'ar' ? p.title_ar : p.title_en) || '' : ''; };
    const gs = [...new Set(Ls.map(z => z.g))]; gs.sort((a, b) => (Ls.find(z => z.g === b).ist ? 1 : 0) - (Ls.find(z => z.g === a).ist ? 1 : 0));
    gs.forEach(g => { const it = Ls.filter(z => z.g === g && ok(z)); if (!it.length) return; const x = sec(g + ' · ' + num(it.length), 'dhikr');
      it.forEach(z => x.rows.push({ ar: z.ar, sub: [named(z), s.lang === 'ar' ? '' : z.en, z.src].filter(Boolean).join(' · '), sel: N(z.ar) === N(m.ar) && m.routine === s.tas.solo, fn: () => { X.ONE.pick(z); X.render(); } })); });
    if (sections.every(z => !z.rows.length)) x0.notes.push(L('لا نتائج', 'No results')); }
  /* tabs / dhikr choice (original controls, proxied) */
  const origBtns = [...scr.querySelectorAll('button')].filter(b => !b.closest('.tsimple'));
  const used = new Set(), O = m.kind === 'tas';
  const proxy = (secObj, b, glyph) => { used.add(b);
    const label = eng([...b.childNodes].map(z => z.textContent).join(' ').replace(/\s+/g, ' ').trim().slice(0, 44)) ||
      b.getAttribute('aria-label') || '•';
    T(secObj, glyph || glyphFor(label), label, () => b.click(),
      { sel: b.classList.contains('on'), keep: true }); };
  const tabs = origBtns.filter(b => b.dataset.dt);
  if (O) { tabs.forEach(b => used.add(b)); dhikrList(); }
  else if (tabs.length) { const x = sec(L('الذكر', 'Dhikr')); tabs.forEach(b => proxy(x, b)); }
  const choice = origBtns.filter(b => ['ch','ph','pk','allx','new','ed','delr']
    .some(k => k in b.dataset));
  if (O) choice.forEach(b => used.add(b));
  else if (choice.length) { const x = sec(L('اختيار الذكر', 'Choose dhikr'));
    choice.forEach(b => { if ('pk' in b.dataset) { used.add(b);
        const label = (b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 44);
        T(x, glyphFor(label), label, () => { const carried = model(scr).n; b.click();
          setTimeout(() => { if (s.msb) { s.msb.n = carried; X.save(); X.render(); } }, 60); },
          { sel: b.classList.contains('on') }); }
      else proxy(x, b); }); }

  /* adhkar categories — always */
  { const x = sec(L('الأذكار', 'Adhkar'), 'dhikr');
    const cats = [
      ['lantern', L('أذكار الصباح', 'Morning'), { c: 0, tod: 'm' }],
      ['adhkar', L('أذكار المساء', 'Evening'), { c: 0, tod: 'e' }],
      ['prayers', L('بعد الصلاة', 'After prayer'), { c: adhCat(/بعد السلام|after.*salam/i, 26) }],
      ['nightly', L('أذكار النوم', 'Before sleep'), { c: adhCat(/النوم|sleep/i, 1) }],
      ['daytimes', L('الاستيقاظ', 'Waking up'), { c: adhCat(/الاستيقاظ|waking/i, 2) }],
      ['topics', L('كل الأذكار', 'All adhkar'), null]];
    cats.forEach(([g, label, p]) => T(x, g, label,
      () => p ? X.go('adhkar', p) : X.go('dhikr', { t: 'adh' }))); }

  /* adhkar chapter: entry list */
  if (m.kind === 'adh-entry' && m.entries) {
    const x = sec(L('أذكار هذا الباب', 'In this chapter'));
    m.entries.forEach((e, i) => { const tx = e.querySelector('p.ar');
      const label = eng(tx ? tx.textContent.trim().slice(0, 30) : '') + '…';
      T(x, glyphFor(label), label, () => { try { sessionStorage.setItem(
        'ts-adh-idx-' + X.cur.p.c, String(i)); } catch (err) {}
        sync(root, scr); openSide(root, false); }, { sel: i === m.idx }); });
  }
  /* adhkar list: search + all categories (original list, proxied) */
  if (m.kind === 'adh-list') {
    const x0 = sec(L('بحث', 'Search')); x0.search = true;
    const H = X.H || [], favs = (s.hfav || []).filter(i => H[i]);
    if (favs.length) { const x = sec('★ ' + L('المفضلة', 'Favourites'));
      favs.forEach(i => T(x, 'fawasil', (S().lang === 'ar' ? H[i].ar : H[i].en),
        () => X.go('adhkar', { c: i }))); }
    const x = sec(L('كل الأبواب', 'All chapters') + ' · ' + H.length);
    const q = tsQuery.trim().toLowerCase();
    H.forEach((c, i) => { if (q && !((c.ar || '') + ' ' + (c.en || '')).toLowerCase().includes(q)) return;
      T(x, glyphFor((c.ar || '') + ' ' + (c.en || '')), (i + 1) + ' · ' + (S().lang === 'ar' ? c.ar : c.en),
        () => X.go('adhkar', i === 0 ? { c: 0, tod: X.meAuto ? X.meAuto() : 'm' } : { c: i })); });
    origBtns.filter(b => b.dataset.goto === 'adhkar').forEach(b => used.add(b));
  }

  /* targets */
  if (O) {
    const x = sec(m.daily ? L('هدف الاستغفار اليومي', 'Daily istighfar goal') : L('الهدف', 'Target'), 'count'); x.customTarget = true;
    const put = v => { if (m.daily) { s.ist.goal = v || 100; X.save(); } else { if (v) pref.target.tas = v; else delete pref.target.tas; savePref(); } X.render(); };
    x.put = put; (m.daily ? [33, 100, 300, 500, 1000] : [33, 34, 99, 100, 300, 500, 1000]).forEach(v => x.chips.push({ label: num(v), sel: m.goal === v && (m.daily || !!pref.target.tas), fn: () => put(v) }));
    x.chips.push({ label: L('الافتراضي', 'Default'), sel: !m.daily && !pref.target.tas, fn: () => put(0) });
    if (m.daily) x.notes.push(L('الاستغفار يُعدّ ليومك كله، كما كان في صفحته.', 'Istighfar counts for your whole day, as its page did.'));
  }

  /* shape: every existing misbaha shape + bead material, on the ONE counter.
     Default 'string' keeps the current centred bead ring unchanged. */
  { const x = sec(L('شكل المسبحة', 'Misbaha shape'), 'look');
    const setShape = (sh, mat) => { s.msbShape = sh; if (mat) s.msbMat = mat; X.save();
      if (window.__tasbihSound && window.__tasbihSound.transition) window.__tasbihSound.transition();
      sync(root, scr); buildSide(root, scr); };
    [['shape:string', L('خيط', 'Beads'), 'string', null], ['shape:ring', L('دائري', 'Circular'), 'ring', null],
     ['mat:gold', L('ذهبي', 'Golden'), 'ring', 'gold']].forEach(([g, lb, sh, mat]) =>
      T(x, g, lb, () => setShape(sh, mat),
        { sel: shapeOf() === sh && (!mat || s.msbMat === mat), keep: true }));
    if (window.MSB) window.MSB.SHAPES.forEach(z =>
      T(x, 'shape:' + z[0], L(z[1][0], z[1][1]), () => setShape(z[0]),
        { sel: shapeOf() === z[0], keep: true }));
    origBtns.filter(b => 'mskin' in b.dataset || 'mshpick' in b.dataset ||
      'tcshape' in b.dataset).forEach(b => used.add(b)); }
  if (window.MSB) { const x = sec(L('خامة الحبات', 'Bead material'), 'look');
    Object.entries(window.MSB.MATS).forEach(([k, mt]) =>
      T(x, 'mat:' + k, L(mt.l[0], mt.l[1]), () => { s.msbMat = k;
        if (!['strand', 'real', 'slide', 'ring', 'spiral'].includes(shapeOf())) s.msbShape = 'real';
        X.save(); sync(root, scr); buildSide(root, scr); },
        { sel: (s.msbMat || (shapeOf() === 'strand' ? 'emerald' : 'olive')) === k, keep: true })); }
  /* tap sound: every user-chosen click sound, previewed on choice */
  { const x = sec(L('صوت الضغطة', 'Tap sound'), 'look');
    const cur = window.__tasbihSound ? window.__tasbihSound.sound : 'bead';
    const SND = { soft: 'grove', bead: 'gbeads', tick: 'timetable', wood: 'grove', drop: 'flow', chime: 'galerts', off: 'pause' };
    [['soft','لمسة خفيفة','Soft touch'],['bead','خرزة','Bead'],['tick','تيك','Tick'],['wood','خشب','Wood'],
     ['drop','قطرة','Drop'],['chime','جرس','Chime'],['off','صامت','Off']]
    .forEach(([k, ar, en]) => T(x, 'snd:' + SND[k], L(ar, en), () => {
        const open = scr.querySelector('[data-tcopen]'); if (open) open.click();
        const b = scr.querySelector('[data-tcs="' + k + '"]'); if (b) b.click();
        else { try { localStorage.setItem('athar-tasbih-sound-v1',
          JSON.stringify({ sound: k })); } catch (e) {} }
        setTimeout(() => { if (root.isConnected) buildSide(root, scr); }, 250); },
      { sel: cur === k, keep: true }));
    origBtns.filter(b => 'tcopen' in b.dataset || 'tcs' in b.dataset)
      .forEach(b => used.add(b)); }
  /* voice counting + listen & repeat (original dlbar, proxied visibly) */
  { const dlv = origBtns.find(b => 'dlv' in b.dataset);
    const dlr = origBtns.find(b => 'dlr' in b.dataset);
    if (dlv || dlr) { const x = sec(L('الصوت', 'Voice'), 'count');
      [dlv, dlr].forEach(b => { if (!b) return; used.add(b);
        T(x, 'dlv' in b.dataset ? 'voiceSearch' : 'recite', (b.textContent || '').replace(/\s+/g, ' ').trim(),
          () => { b.click(); setTimeout(() => { if (root.isConnected)
            buildSide(root, scr); }, 700); },
          { sel: b.classList.contains('on'), keep: true }); });
      const h = scr.querySelector('[data-dlh]');
      if (h && h.textContent.trim()) x.notes.push(h.textContent.trim()); } }
  /* adhkar TTS on/off (real toggle) */
  { const tts = origBtns.find(b => 'adhkarTts' in b.dataset);
    if (tts) { used.add(tts);
      const x = sections[sections.length - 1];
      T(x, 'gaudio', (tts.textContent || '').replace(/\s+/g, ' ').trim(),
        () => tts.click(), { sel: tts.classList.contains('on') }); } }

  /* sound / vibration / display */
  { const x = sec(L('الصوت والاهتزاز والعرض', 'Sound, vibration & display'), 'look');
    origBtns.filter(b => 'dtSound' in b.dataset || 'dtHaptic' in b.dataset)
      .forEach(b => used.add(b));
    T(x, 'reminders', L('الاهتزاز', 'Vibration'), () => { pref.vibe = !pref.vibe; savePref();
      if (pref.vibe && navigator.vibrate) navigator.vibrate(20); buildSide(root, scr); },
      { sel: pref.vibe, keep: true });
    T(x, 'fonts', L('حجم الخط', 'Font size'), () => {
      pref.font = pref.font >= 1.3 ? 0.9 : +(pref.font + 0.2).toFixed(1); savePref();
      root.style.setProperty('--tsf', pref.font); }, { keep: true });
    T(x, 'nightly', L('الوضع الليلي', 'Night mode'), () => { pref.night = !pref.night; savePref();
      root.classList.toggle('ts-night', pref.night); buildSide(root, scr); },
      { sel: pref.night, keep: true });
    T(x, 'privacy', L('إبقاء الشاشة', 'Keep screen on'), async () => {
      try { if (wakeLock) { await wakeLock.release(); wakeLock = null; }
        else if (navigator.wakeLock) wakeLock = await navigator.wakeLock.request('screen');
        else X.toast(L('غير متاح على هذا الجهاز', 'Not available on this device'));
      } catch (e) { X.toast(L('غير متاح على هذا الجهاز', 'Not available on this device')); }
      buildSide(root, scr); }, { sel: !!wakeLock, keep: true });
  }

  /* actions */
  { const x = sec(L('إجراءات', 'Actions'), 'count');
    if (O) { T(x, 'review', L('تراجع', 'Undo'), () => { if (X.ONE.undo()) X.render(); }, { keep: true });
      T(x, 'srs', L('تصفير', 'Reset'), () => { X.ONE.reset(); X.render(); });
      origBtns.filter(b => 'rs' in b.dataset).forEach(b => used.add(b)); }
    if (m.kind === 'adh-entry') T(x, 'review', L('تراجع', 'Undo'), () => {
      const k = todayKey(), c = X.cur.p.c, tod = X.cur.p.tod;
      const done = { ...(((s.adDone || {})[k] || {})[c + (tod ? ':' + tod : '')] || {}) };
      const doneIdx = Object.keys(done).map(Number).filter(j => done[j] > 0);
      const i = doneIdx.length ? Math.max(...doneIdx) : +(m.entry && m.entry.dataset.i);
      if ((done[i] || 0) > 0) { done[i]--; s.adDay[k] = Math.max(0, (s.adDay[k] || 0) - 1);
        s.adTotal = Math.max(0, (s.adTotal || 0) - 1); X.tallyAdd(m.ar, -1);
        (s.adDone[k] = s.adDone[k] || {})[c + (tod ? ':' + tod : '')] = done;
        X.save(); X.cur.p = { c, done, tod }; X.render(); } });
    const act = origBtns.filter(b => !used.has(b) && ['undo','rs','zero','greset','salReset','reset',
      'shtxt','ryShare','fav','sayz','shz','cpz','tod'].some(k => k in b.dataset) &&
      (!b.closest('[data-i]') || (m.entry && b.closest('[data-i]') === m.entry)));
    act.forEach(b => proxy(x, b));
    if (m.kind === 'adh-entry') {
      T(x, 'history', L('الذكر السابق', 'Previous'), () => { const i = Math.max(0, m.idx - 1);
        try { sessionStorage.setItem('ts-adh-idx-' + X.cur.p.c, String(i)); } catch (e) {}
        sync(root, scr); }, { keep: true });
      T(x, 'paths', L('الذكر التالي', 'Next'), () => {
        const i = Math.min((m.entries || []).length - 1, m.idx + 1);
        try { sessionStorage.setItem('ts-adh-idx-' + X.cur.p.c, String(i)); } catch (e) {}
        sync(root, scr); }, { keep: true });
    }
    T(x, 'badges', L('السجل والأوسمة', 'History & badges'), () => {
      tsPanel = tsPanel === 'hist' ? '' : 'hist'; buildSide(root, scr); },
      { sel: tsPanel === 'hist', keep: true });
    T(x, 'journal', L('جلسة مخصّصة', 'Custom session'), () => {
      tsPanel = tsPanel === 'dt' ? '' : 'dt'; buildSide(root, scr); },
      { sel: tsPanel === 'dt', keep: true });
    T(x, 'goals', L('هدف يومي', 'Daily goal'), () => {
      const el = side.querySelector('[data-ts-targets]');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      else X.go('dhikr', { t: 'ist' }); }, { keep: true });
    if (O) T(x, 'heart', L('النية', 'Intention'), () => { const was = s.niyAsk; s.niyAsk = true; X.withNiyyah(() => { s.niyAsk = was; X.save(); X.render(); }); s.niyAsk = was; });
    origBtns.filter(b => 'dtNew' in b.dataset).forEach(b => used.add(b));
    T(x, 'today', L('اليوم', 'Today'), () => X.go('today', {}));
    T(x, 'history', L('رجوع', 'Back'), () => { if (X.back) X.back(); else X.go('today', {}); });
    T(x, 'settings', L('الإعدادات', 'Settings'), () => X.go('settings', {}));
    T(x, 'gallery', L('الصفحة الكاملة', 'Full page'), () => leave(), { keep: true });
  }

  /* everything else original (more grid, wird, gift/calm/walk, dtouch, dlbar…) */
  const rest = origBtns.filter(b => !used.has(b) &&
    !['sz','g','salTarget','ring','stage','gtap','salCount','count','back',
      'sbTrigger'].some(k => k in b.dataset) && b.dataset.goto !== 'adhkar' &&
    (b.textContent || '').trim().length > 0);
  if (rest.length || O) { const x = sec(L('المزيد', 'More'));
    /* everything that stood under More, then whatever else the full page offers */
    const have = new Set(); if (O) X.DH_MORE().forEach(([r, , l]) => { have.add(r); T(x, ({ calm: 'calm', walk: 'walk', levels: 'path', gbadges: 'badges', gstats: 'stats' })[r] && r !== 'levels' ? ({ gbadges: 'badges', gstats: 'stats' })[r] || r : glyphFor(l), l, () => X.go(r, {})); });
    rest.forEach(b => { if (!have.has(b.dataset.goto)) proxy(x, b); }); }
  const goalBtns = origBtns.filter(b => 'sz' in b.dataset || 'g' in b.dataset ||
    'salTarget' in b.dataset);
  if (goalBtns.length && !O) {
    const x = sec(L('الهدف', 'Target'));
    goalBtns.forEach(b => { used.add(b); x.chips.push({
      label: (b.textContent || '').replace(/\s+/g, ' ').trim(),
      sel: b.classList.contains('on'), fn: () => b.click() }); }); }

  /* history panel: 7 days, lifetime, rounds, finished routines, record, badges */
  let panelHTML = '';
  if (tsPanel === 'hist') {
    const k = todayKey();
    const days = [...Array(7)].map((_, i) => { const d = new Date();
      d.setDate(d.getDate() - 6 + i); const q = X.dayKey(d); return ((s.tasDay || {})[q] || 0) + ((s.ist || {}).day[q] || 0); });
    const mx = Math.max(1, ...days);
    const rec = Object.entries(s.dtally || {})
      .sort((a, b) => (b[1].day[k] || 0) - (a[1].day[k] || 0)).slice(0, 12)
      .map(([kk, e]) => esc(e.ar.slice(0, 42)) + ' — ' + L('اليوم', 'today') + ' ' +
        num(e.day[k] || 0) + ' · ' + L('الإجمالي', 'total') + ' ' + num(e.total)).join('\n');
    const bt = X.bdTotals ? X.bdTotals() : {};
    panelHTML = `<div class="ts-panel"><b>${L('السجل والأوسمة', 'History & badges')}</b>\n` +
      L('اليوم', 'Today') + ': ' + num(m.all != null ? m.all : m.today) + ' · ' +
      L('الاستغفار مدى الحياة', 'Lifetime istighfar') + ': ' + num(s.ist.total || 0) + '\n' +
      L('المسبحة: الدورة', 'Misbaha round') + ' ' +
      num(Math.floor(Math.max(0, ((s.msb || {}).n || 0) - 1) / ((s.msb || {}).size || 33)) +
        (((s.msb || {}).n) ? 1 : 0)) + ' · ' + L('الإجمالي', 'total') + ' ' +
      num((s.msb || {}).total || 0) + '\n' +
      L('الذهبية: الدورات', 'Golden rounds') + ' ' + num((s.gb || {}).rounds || 0) +
      ' · ' + L('الإجمالي', 'total') + ' ' + num((s.gb || {}).total || 0) + '\n' +
      L('الأوسمة — كل الأذكار', 'Badges — all dhikr') + ': ' + num(bt.all || 0) +
      ' · ' + L('التسبيح', 'Tasbih') + ' ' + num(bt.tas || 0) + ' · ' +
      L('الصلاة على النبي ﷺ', 'Salawat') + ' ' + num(bt.sal || 0) +
      `<div class="ts-bars">${days.map(n =>
        `<i style="height:${Math.max(8, n / mx * 100)}%" title="${n}"></i>`).join('')}</div>` +
      L('آخر ٧ أيام (تسبيح)', 'Last 7 days (tasbih)') + ': ' + days.join(' · ') + '\n' +
      ((s.tas.hist || []).slice(0, 5).map(h => esc(h.n) + ' · ' + num(h.total) + ' · ' +
        new Date(h.at).toLocaleString()).join('\n') ||
        L('لا ورد مكتمل بعد', 'No finished routine yet')) + '\n—\n' +
      (rec || L('سيظهر هنا عدد كل ذكر تقوله', 'Each dhikr you count appears here')) +
      `</div>`;
  }
  if (tsPanel === 'dt') {
    const cfg = dtCfg();
    const cat = [...(X.DHIKR || []).map(d => [d[0], d[1]]),
      ...(X.PHRASES || []).map(ph => [ph.ar, ph.title_en || ph.translit || ''])];
    panelHTML = `<div class="ts-panel ts-form"><b>${L('لمسة الذكر · جلسات مخصّصة',
      'Dhikr Touch · Custom Sessions')}</b>\n` +
      cfg.sessions.map(ss => `<button type="button" class="ts-chip ${cfg.activeId === ss.id ? 'sel' : ''}"
        data-ts-dtsel="${esc(ss.id)}">${esc(ss.name)} · ${num(ss.count)}/${num(ss.target)}</button>
        <button type="button" class="ts-chip" data-ts-dtdel="${esc(ss.id)}">✕</button>`).join(' ') +
      `<input data-ts-dtname maxlength="48" placeholder="${L('اسم الجلسة', 'Session name')}"
         value="${esc(tsForm ? tsForm.name : '')}">
       <select data-ts-dtcat>${cat.map((c, i) =>
         `<option value="${i}">${esc(c[0].slice(0, 54))}</option>`).join('')}</select>
       <input data-ts-dtown maxlength="300" dir="auto"
         placeholder="${L('أو نصك الخاص…', 'Or your own text…')}">
       <input data-ts-dttarget type="number" min="1" max="9999" value="33"
         aria-label="${L('العدد المستهدف', 'Target count')}">
       <button type="button" class="ts-chip" data-ts-dtsave>${L('حفظ وتطبيق على العدّاد',
         'Save & apply to counter')}</button>
       <button type="button" class="ts-chip" data-ts-dtsound>${L('الصوت', 'Sound')}: ${
         cfg.sound ? L('مفعّل', 'On') : L('متوقف', 'Off')}</button>
       <button type="button" class="ts-chip" data-ts-dthaptic>${L('الاهتزاز', 'Haptic')}: ${
         cfg.haptic ? L('مفعّل', 'On') : L('متوقف', 'Off')}</button></div>`;
    tsCat = cat;
  }

  /* history / tally text from the original page */
  const logText = [...scr.querySelectorAll('.card')]
    .filter(c => !c.closest('.tsimple') && c.querySelector('[data-n],[data-ring]') == null)
    .map(c => (c.innerText || '').replace(/\n{2,}/g, '\n').trim())
    .filter(t => t.length > 8).slice(0, 4).join('\n—\n');

  const VIEWS = [['dhikr', L('الأذكار', 'Dhikr')], ['count', L('العدّ', 'Counting')], ['look', L('الشكل', 'Look')], ['more', L('المزيد', 'More')]];
  if (tsPanel && O) view = 'count';
  const at = side.scrollTop, row = (t, si, ti) => `<button type="button" class="${t.sel ? 'sel' : ''}" data-ts-s="${si}" data-ts-r="${ti}"><b dir="rtl" lang="ar">${esc(t.ar)}</b><small>${esc(t.sub)}</small></button>`;
  side.innerHTML = O ? `<h2>${L('المسبحة', 'Misbaha')}</h2><div class="ts-views" role="tablist">${VIEWS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${view === k}" class="${view === k ? 'on' : ''}" data-ts-view="${k}">${l}</button>`).join('')}</div>` : `<h2>${L('كل الخصائص', 'All features')}</h2>
    <p class="ts-sub">${L('الصفحة نظيفة: الذكر والعدّاد في المنتصف، والضغط في أي مكان يعدّ. كل الخصائص هنا.',
      'The page stays clean: dhikr and counter centred, tap anywhere to count. Every feature is here.')}</p>` +
    ''; side.innerHTML += sections.map((x, si) => O && x.v !== view ? '' : `<div class="ts-sec" ${x.chips.length ? 'data-ts-targets' : ''}>${esc(x.title)}</div>` +
      (x.search ? `<input class="ts-search" type="search" data-ts-search value="${esc(O ? query : tsQuery)}" placeholder="${L('ابحث في الأذكار', 'Search adhkar')}">` : '') +
      (x.rows.length ? `<div class="ts-dl">${x.rows.map((t, ti) => row(t, si, ti)).join('')}</div>` : '') +
      (x.tiles.length ? `<div class="ts-grid">${x.tiles.map((t, ti) =>
        `<button type="button" class="ts-tile ${t.sel ? 'sel' : ''}" data-ts-s="${si}" data-ts-t="${ti}">${tileHTML(t.glyph, t.label)}</button>`).join('')}</div>` : '') +
      (x.chips.length ? `<div class="ts-row">${x.chips.map((c, ci) =>
        `<button type="button" class="ts-chip ${c.sel ? 'sel' : ''}" data-ts-s="${si}" data-ts-c="${ci}">${esc(c.label)}</button>`).join('')}</div>` : '') +
      (x.customTarget ? `<div class="ts-row" style="margin-top:8px">
        <input class="ts-search" style="width:110px" type="number" min="1" max="9999"
          data-ts-ctarget placeholder="${L('هدف مخصص', 'Custom')}" aria-label="${L('هدف مخصص', 'Custom target')}">
        <button type="button" class="ts-chip" data-ts-ctapply>${L('تطبيق', 'Apply')}</button></div>` : '') +
      (x.notes && x.notes.length ? `<p class="ts-note">${esc(x.notes.join(' '))}</p>` : '')
    ).join('') + (!O || view === 'count' ? panelHTML : '') +
    (logText ? `<p class="ts-note ts-log" hidden>${esc(logText)}</p>` : '') +
    (O ? '' : `<p class="ts-note">${L('اليوم: ', 'Today: ')}${num(m.today)} · ${L('كل خصائص المسبحة والأذكار والذكر الحالية محفوظة هنا، والعرض الكامل يعيد الصفحة الأصلية كما هي.',
      "All current tasbih, adhkar and dhikr features are kept here; Full view restores the original page exactly.")}</p>`);
  side.scrollTop = at;
  drawTiles(side);
  side.onclick = e => { const v = e.target.closest('[data-ts-view]'); if (v) { view = v.dataset.tsView; if (view !== 'count') tsPanel = ''; buildSide(root, scr); side.scrollTop = 0; return; }
    const b = e.target.closest('[data-ts-t],[data-ts-c],[data-ts-r]');
    if (!b) return; const x = sections[+b.dataset.tsS];
    const item = b.dataset.tsT != null ? x.tiles[+b.dataset.tsT] : b.dataset.tsR != null ? x.rows[+b.dataset.tsR] : x.chips[+b.dataset.tsC];
    if (!item) return; if (!item.keep) openSide(root, false);
    item.fn(); };
  const search = side.querySelector('[data-ts-search]');
  if (search) search.oninput = () => { if (O) query = search.value; else tsQuery = search.value;
    clearTimeout(search._t); search._t = setTimeout(() => { if (!root.isConnected) return;
      buildSide(root, scr); const ns = side.querySelector('[data-ts-search]');
      if (ns) { ns.focus(); ns.setSelectionRange(ns.value.length, ns.value.length); } }, 160); };
  const ctApply = side.querySelector('[data-ts-ctapply]');
  if (ctApply) ctApply.onclick = () => {
    const v = Math.min(9999, parseInt(side.querySelector('[data-ts-ctarget]').value) || 0); if (v < 1) return;
    const x = sections.find(z => z.put); if (x) x.put(v); };
  side.querySelectorAll('[data-ts-dtsel],[data-ts-dtdel],[data-ts-dtsave],' +
    '[data-ts-dtsound],[data-ts-dthaptic]').forEach(b => b.onclick = () => {
    const cfg = dtCfg();
    if (b.dataset.tsDtsound != null) { cfg.sound = !cfg.sound; dtSave(cfg); buildSide(root, scr); return; }
    if (b.dataset.tsDthaptic != null) { cfg.haptic = !cfg.haptic; dtSave(cfg); buildSide(root, scr); return; }
    if (b.dataset.tsDtdel) { cfg.sessions = cfg.sessions.filter(z => z.id !== b.dataset.tsDtdel);
      if (cfg.activeId === b.dataset.tsDtdel) cfg.activeId = '';
      dtSave(cfg); buildSide(root, scr); return; }
    let sess = cfg.sessions.find(z => z.id === b.dataset.tsDtsel);
    if (b.dataset.tsDtsave != null) {
      const catEl = side.querySelector('[data-ts-dtcat]');
      const cat = tsCat;
      const own = side.querySelector('[data-ts-dtown]').value.trim();
      const picked = cat[+catEl.value] || ['', ''];
      sess = { id: 'dt' + Date.now(), name: side.querySelector('[data-ts-dtname]').value.trim() ||
          (own || picked[0]).slice(0, 32), ar: own || picked[0], en: own ? '' : picked[1],
        src: '', target: Math.max(1, Math.min(9999,
          parseInt(side.querySelector('[data-ts-dttarget]').value) || 33)), count: 0 };
      if (!sess.ar) return; cfg.sessions.push(sess); }
    if (!sess) return;
    cfg.activeId = sess.id; dtSave(cfg); pref.dtId = sess.id; savePref();
    X.ONE.keep(); s.tas.solo = { n: sess.name, id: sess.id, steps: [[sess.ar, sess.en || '', sess.target]] };
    s.tas.chain = X.allRout().length - 1; s.tas.step = 0; s.tas.n = sess.count || 0;
    delete pref.target.tas; savePref(); X.save(); X.go('tasbih', {}); });
}

function transform(scr) {
  if (!scr || scr.dataset.ts) return;
  scr.dataset.ts = '1'; scr.classList.add('ts-scr');
  const root = document.createElement('div');
  root.className = 'tsimple' + (pref.night ? ' ts-night' : '');
  root.style.setProperty('--tsf', pref.font);
  root.innerHTML = `<div class="ts-stars" aria-hidden="true"></div>
    <header class="ts-head"><button type="button" class="ts-menu" aria-label="${L('كل الأذكار والإعدادات', 'All dhikr and settings')}" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button><div class="ts-title"></div><button type="button" class="ts-menu ts-x" aria-label="${L('إغلاق ملء الشاشة', 'Close full screen')}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <main class="ts-main" role="button" tabindex="0">
      <div class="ts-text"><div class="ts-dhikr" dir="rtl" lang="ar"></div>
      <div class="ts-translit"></div><div class="ts-meaning"></div></div>
      <div class="ts-ringwrap"><canvas class="ts-canvas" aria-hidden="true"></canvas><canvas class="ts-strand-cv" aria-hidden="true"></canvas><svg class="ts-ring" viewBox="0 0 300 300" aria-hidden="true">
        <defs><radialGradient id="tsbg"><stop offset="0" stop-color="#fff3c4"/><stop offset=".65" stop-color="#e8c268"/><stop offset="1" stop-color="#b8862a"/></radialGradient>
        <radialGradient id="tsbd"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset="1" stop-color="#8fb0e8" stop-opacity=".35"/></radialGradient></defs>
        <circle cx="150" cy="150" r="128" fill="none" stroke="#ffffff1c" stroke-width="1.5"/>
        <g class="ts-beads"></g>
        <path d="M150 282 l-7 14 h14 Z" fill="#e8c268"/><circle cx="150" cy="282" r="5" fill="url(#tsbg)"/></svg>
        <div class="ts-center"><div class="ts-cap" aria-hidden="true">${L('العدد', 'Count')}</div><div class="ts-count" aria-live="polite">0</div><div class="ts-of"></div></div>
      </div><div class="ts-dots" aria-hidden="true"></div>
    </main>
    <div class="ts-today"></div><div class="ts-hint">${L('اضغط في أي مكان للتسبيح', 'Tap anywhere to count')}</div>
    <div class="ts-scrim"></div>
    <aside class="ts-side" role="dialog" aria-label="${L('كل الخصائص', 'All features')}"></aside>`;
  scr.appendChild(root);
  sync(root, scr); buildSide(root, scr);
  /* tasbih-center adds its sound bar after render; rebuild sidebar to proxy it */
  setTimeout(() => { if (root.isConnected) buildSide(root, scr); }, 400);
  setTimeout(() => { if (root.isConnected) { buildSide(root, scr); sync(root, scr); } }, 1200);
  let downAt = null;
  /* press and hold: take back the last count (tasbih routines) */
  let held = 0, hold = 0;
  const undo = () => { const m = root._m || model(scr), s = S(), k = todayKey(); if (m.kind !== 'tas') return; const at = s.tas.step; if (!X.ONE.undo()) return; held = 1; if (s.tas.step !== at) X.render(); if (pref.vibe && navigator.vibrate) navigator.vibrate([8, 40, 8]); sync(root, scr); X.toast(L('تراجعت عن آخر عدّة', 'Last count taken back')); };
  const drop = () => { clearTimeout(hold); hold = 0; };
  root.addEventListener('contextmenu', e => { if (!e.target.closest('.ts-side')) e.preventDefault(); });
  root.addEventListener('pointercancel', drop);
  root.addEventListener('pointermove', e => { if (hold && downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 12) drop(); });
  root.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; held = 0; drop(); if (!e.target.closest('.ts-head,.ts-side,.ts-scrim')) hold = setTimeout(undo, 620); });
  root.addEventListener('pointerup', e => { drop(); if (held) { held = 0; return; }
    if (e.target.closest('.ts-head,.ts-side,.ts-scrim')) return;
    if (root.querySelector('.ts-side').classList.contains('open')) return;
    if (downAt && Math.abs(e.clientX - downAt[0]) > 60 &&
        Math.abs(e.clientY - downAt[1]) < 60) { /* swipe: next / previous dhikr */
      const dir = e.clientX < downAt[0] ? 1 : -1, m = root._m || model(scr), s = S();
      if (m.kind === 'tas') { X.ONE.swipe(dir); X.render(); }
      else if (m.kind === 'adh-entry') { const i = Math.max(0,
          Math.min(m.entries.length - 1, m.idx + dir));
        try { sessionStorage.setItem('ts-adh-idx-' + X.cur.p.c, String(i)); } catch (err) {}
        sync(root, scr); }
      else { const btns = [...scr.querySelectorAll('[data-pk],[data-ph],[data-gi]')];
        const cur = btns.findIndex(b => b.classList.contains('on'));
        if (btns.length && cur >= 0)
          btns[(cur + dir + btns.length) % btns.length].click(); }
      return; }
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 14) return;
    tap(root, scr, e); });
  root.querySelector('.ts-main').addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(root, scr, null); } });
  root.querySelector('.ts-x').addEventListener('click', e => { e.stopPropagation(); if (one()) { shut(); const h = X.hist || [], up = h[h.length - 1]; if (up && up.r !== 'dhikr') X.back(); else X.go('today', {}); } else leave(); });
  root.querySelector('.ts-head').addEventListener('click', e => { if (e.target.closest('[data-ts-adh]')) { e.stopPropagation(); shut(); X.go('dhikr', { t: 'adh' }); } });
  root.querySelector('.ts-menu').addEventListener('click', e => {
    e.stopPropagation(); buildSide(root, scr); openSide(root, true); });
  root.querySelector('.ts-scrim').addEventListener('click', () => openSide(root, false));
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') openSide(root, false); });
  if (X.cur.p && X.cur.p.menu) { view = X.cur.p.menu; delete X.cur.p.menu; buildSide(root, scr); openSide(root, true); }
  else if (sideOn && sideOn === route()) openSide(root, true);
}

const shut = () => { sideOn = ''; };
function leave() { if (one()) plain = true; focus = false; ST.n = null; sideOn = ''; document.body.classList.remove('ts-simple-on'); X.render(); }
/* the way in: a picture button beside the counter's own controls */
function door(scr) {
  if (scr.querySelector('.ts-door')) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'ts-door';
  b.innerHTML = `${pic('tasbih', 'tasbih')}<span><b>${L('المسبحة بملء الشاشة', 'Full-screen misbaha')}</b><i>${L('حبات مضيئة، والمس أي مكان للعد', 'Luminous beads, tap anywhere to count')}</i></span>`;
  b.onclick = e => { e.stopPropagation(); focus = true; plain = false; ST.n = null; X.render(); };
  /* the page keeps its own order: the button comes after the counter and its controls, or after the last dhikr */
  const all = [...scr.querySelectorAll('[data-i]')], ch = route() === 'adhkar' ? all[all.length - 1] : null;
  const at = scr.querySelector('[data-gtap],[data-sal-reset]') || scr.querySelector('.tc-foot,.dlbar,.mshr');
  if (ch) ch.after(b); else if (at) (at.matches('[data-gtap],[data-sal-reset]') ? at.after(b) : at.before(b)); else scr.append(b);
}
let queued = false;
const run = () => { queued = false;
  if (focus && !counts()) focus = false; if (!one()) plain = false; if (sideOn !== route()) sideOn = '';
  if (!document.querySelector('#app .ts-side.open')) document.body.classList.remove('ts-menu-open');
  const on = full(); document.body.classList.toggle('ts-simple-on', on && counts());
  if (!counts()) return;
  const scr = document.querySelector('#app>.scr,#app>.gapp'); if (!scr) return;
  if (on) { if (!scr.dataset.ts) transform(scr); } else door(scr);
};
/* the merged pages turn full screen before the first picture is drawn, so the page underneath is never seen */
new MutationObserver(() => { if (one() && !plain) { const p = document.querySelector('#app>.scr'); if (p && !p.dataset.ts && p.classList.contains('dh')) return run(); } if (!queued) { queued = true; requestAnimationFrame(run); } })
  .observe(document.getElementById('app'), { childList: true, subtree: true });
run();
window.ATHAR_GLYPH = glyphFor;
window.__tasbihSimple = { version: '3.99.41', open: () => { focus = true; plain = false; X.render(); }, close: leave,
  /* one count from the voice or from SANAD; false when the full screen is not open */
  count: () => { const r = document.querySelector('#app .tsimple'), sc = r && r.closest('.ts-scr'); if (!r || !one()) return false; tap(r, sc, null); return true; } };
};
boot();
})();
