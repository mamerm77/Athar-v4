/* ATHAR tasbih-center (3.56 local): unified counter layout + click sounds.
   Arwa 2026-12-27: in tasbih / istighfar / adhkar / dhikr the selector list sits
   directly above the counter and the counter itself is centred on screen — no
   scrolling to reach it. Changing the misbaha shape and every tap/transition
   plays a sound; the sound is the user's choice (bead / tick / wood / drop /
   chime / off), synthesized on-device (no audio files, works offline).
   Removable layer: delete this file + its index/sw lines to revert. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const L = X.L;
const KEY = 'athar-tasbih-sound-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const st = Object.assign({ sound: 'bead' }, load());
/* the adhkar pages have a choice of their own, and it is silence until a person picks a sound (3.99.49) */
const KEYA = 'athar-adhkar-sound-v1'; let adhSnd = 'off'; try { adhSnd = localStorage.getItem(KEYA) || 'off'; } catch (e) {}
const inAdh = () => { const c = X.cur || {}; return ['adhkar', 'azkarset', 'azkarcol'].includes(c.r) || (c.r === 'dhikr' && c.p && c.p.t === 'adh'); };
const snd = () => inAdh() ? adhSnd : st.sound;
const setSnd = k => { try { if (inAdh()) { adhSnd = k; localStorage.setItem(KEYA, k); } else { st.sound = k; localStorage.setItem(KEY, JSON.stringify(st)); } } catch (e) {} };
const SOUNDS = [
  ['soft', 'لمسة خفيفة', 'Soft touch'], ['bead', 'خرزة', 'Bead'], ['tick', 'تيك', 'Tick'], ['wood', 'خشب', 'Wood'],
  ['drop', 'قطرة', 'Drop'], ['chime', 'جرس', 'Chime'], ['off', 'صامت', 'Off']];
const quiet = () => !!(X.S && X.S.masjid);
/* every Quick Tool (TKALL order) — Today bottom shows all of them, not 11 */
const ALL_TOOLS = [
  ['quran','icon-quran','القرآن','Quran'],['majeed','icon-q-continue','القرآن المجيد','Quran Majeed'],
  ['tayiba','icon-continue-quran','قرآن طيبة','Quran Tayiba'],['mtafsir','r-tafsir','التفسير','Tafsir'],
  ['mhadith','icon-hadith-3d','الحديث','Hadith'],['qiraat','r-qiraat','القراءات','Qira’at'],
  ['qibla','icon-qibla','القبلة','Qibla'],['tracker','icon-prayers-3d','صلواتي','Tracker'],
  ['adhkar','icon-adhkar','الأذكار','Adhkar'],['tasbih','icon-misbaha','التسبيح','Tasbih'],
  ['moods','icon-dua','الدعاء','Du‘a'],['gplayer','icon-listen-3d','استماع','Listen'],
  ['recall','icon-hifz','الحفظ','Memorise'],['khatmah','icon-khatmah-3d','الختمة','Khatmah'],
  ['mosques','icon-masjid','المساجد','Mosques'],['hcal','icon-calendar','التقويم','Calendar'],
  ['salah','r-prayers','الصلاة','Prayer'],['timetable','icon-prayer-times','المواقيت','Timetable'],
  ['daytimes','icon-next-prayer','أوقات اليوم','Day times'],['nafl','icon-night-theme','النوافل','Night & nafl'],
  ['sunnahs','icon-hadith','السنن','Sunnahs'],['galerts','icon-hadith-3d','حديث اليوم','Daily hadith'],
  ['ruqyah','icon-hisn','الرقية','Ruqyah'],['ramadan','icon-ramadan','رمضان','Ramadan'],
  ['zakat','icon-zakat','الزكاة','Zakat'],['stats','icon-target','إحصاءاتي','Statistics'],
  ['reminders','icon-notifications','التذكيرات','Reminders'],['settings','icon-settings','الإعدادات','Settings']];

/* ── synthesized click sounds (WebAudio, no files) ── */
let AC = null, noiseBuf = null, played = 0;
const ctx = () => { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    AC = new C(); const len = AC.sampleRate * 0.12; noiseBuf = AC.createBuffer(1, len, AC.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len); }
  if (AC.state === 'suspended') AC.resume(); return AC; };
function tone(type, f0, f1, dur, gain, when) { const ac = ctx(); if (!ac) return;
  const t = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02); }
function noise(dur, freq, q, gain, when) { const ac = ctx(); if (!ac) return;
  const t = ac.currentTime + (when || 0), src = ac.createBufferSource(); src.buffer = noiseBuf;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  const g = ac.createGain(); g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(ac.destination); src.start(t); src.stop(t + dur + 0.02); }
function play(kind, when) { if (snd() === 'off' || quiet()) return; played++;
  const v = 1 + (Math.random() - 0.5) * 0.08; /* beads never sound identical twice */
  if (kind === 'soft') noise(0.03, 1400 * v, 1.2, 0.07, when);
  else if (kind === 'bead') { noise(0.05, 2600 * v, 6, 0.5, when); tone('sine', 1150 * v, 620 * v, 0.07, 0.22, when); }
  else if (kind === 'tick') { noise(0.03, 4200 * v, 9, 0.42, when); tone('square', 2100 * v, 1500 * v, 0.03, 0.07, when); }
  else if (kind === 'wood') { tone('sine', 340 * v, 170 * v, 0.09, 0.55, when); noise(0.04, 900 * v, 4, 0.25, when); }
  else if (kind === 'drop') { tone('sine', 880 * v, 240 * v, 0.16, 0.4, when); }
  else if (kind === 'chime') { tone('sine', 1568 * v, 1568 * v, 0.5, 0.18, when); tone('sine', 2349 * v, 2349 * v, 0.34, 0.08, when); } }
const click = () => play(snd());
const transition = () => { /* shape / selector change: a short bead-roll */
  if (snd() === 'off' || quiet()) return;
  [0, 0.055, 0.11, 0.165].forEach((w, i) => play(snd(), w)); };
window.__tasbihSound = { play: click, transition, get played() { return played; }, get adhkar() { return inAdh(); }, get sound() { return snd(); } };

/* ── layout CSS: selector above, counter centred, no scroll to reach it ── */
const css = document.createElement('style'); css.id = 'tc-css'; css.textContent = `
/* compact hub head so the counter owns the middle of the screen */
#app .scr.dh{padding-top:calc(env(safe-area-inset-top) + 6px)}
#app .scr.dh>.title{display:none}
#app .scr.dh>.note{display:none}
.tc-zone .swhint{display:none}
.tc-zone .fs-mosq{height:52px;width:auto;margin:0 auto;display:block}
.tc-zone .card .ar{font-size:28px!important;line-height:1.6!important}
#app .scr.dh .dh-switch{margin:2px 0 8px;padding:4px;border-radius:18px}
#app .scr.dh .dh-switch button{min-height:48px;padding:3px 2px}
#app .scr.dh .dh-switch button b{display:none}
/* selector rows: one horizontal strip directly above the counter */
.tc-sel{display:flex;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px;
  justify-content:flex-start;padding:2px 2px 6px;margin:0!important}
.tc-sel::-webkit-scrollbar{display:none}
.tc-sel .chip{flex:none;min-height:40px}
/* sound choice bar */
.tc-sound{display:flex;flex-direction:column;align-items:center;gap:10px;margin:12px 0;scroll-margin-bottom:110px}
.tc-sound button{flex:none;min-height:44px;padding:0 16px;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,transparent);border:1px solid var(--line);font-size:14px;color:var(--ink)}
.tc-sound .tc-pick{display:inline-flex;align-items:center;gap:8px}
.tc-sound .tc-chev{width:7px;height:7px;border-inline-end:1.5px solid;border-block-end:1.5px solid;transform:translateY(-2px) rotate(45deg);opacity:.7}
[dir=rtl] .tc-sound .tc-chev{transform:translateY(-2px) rotate(-45deg)}
.tc-foot{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px 10px;margin:12px 0}
.tc-foot>.tc-sound{margin:0}
.tc-list[hidden]{display:none}
.tc-list{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;scroll-margin-bottom:120px}
.tc-sound button.on{background:var(--accent);color:var(--accentInk,#fff);border-color:transparent;font-weight:700}
/* the counter zone: fills the space between selector and dock, centred */
.tc-zone{display:flex;flex-direction:column;justify-content:center;align-items:stretch;
  min-height:calc(100dvh - 310px)}
.tc-zone .card{margin:0}
.tc-zone .ring{width:min(60vw,232px);height:min(60vw,232px);margin:6px auto}
.tc-zone .msb-stage{margin:0 -4px}
.tc-zone .msb-phrase{margin:0}
.tc-zone .msb-phrase .ar{line-height:1.55}
.tc-below{margin-top:10px}
@media (max-height:700px){.tc-zone{min-height:calc(100dvh - 300px)}
  .tc-zone .ring{width:min(56vw,210px);height:min(56vw,210px)}}
@media (prefers-reduced-motion:reduce){.tc-zone .ring{transition:none}}
/* Quick Tools at Today bottom: all tools, smooth scroll (no hang) */
.tqx{content-visibility:auto;contain-intrinsic-size:auto 840px;contain:layout style}
.tqx-grid img{filter:none!important}
.tqx-grid button{contain:layout style paint}
#app .scr.today5>.card:not(.tqx){content-visibility:auto;contain-intrinsic-size:auto 240px}
/* All mushafs: real cover on every card + a visible labelled preview icon */
.shf-p{bottom:auto!important;top:12px;inset-inline-end:12px;width:auto!important;height:38px!important;
  padding:0 12px;border-radius:999px;background:rgba(8,20,18,.72)!important;color:#fff!important;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-size:13px;font-weight:700;
  display:flex!important;gap:5px;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.35);z-index:2}
.cv.tc-fallback{display:grid;place-items:center;background:linear-gradient(160deg,#14532d,#0b2e2a);
  color:#f3e3bb;text-align:center;padding:10px;font:700 16px/1.6 Amiri,serif}
.shf-l .cv{position:relative}
.tc-zoom{position:absolute;top:8px;inset-inline-end:8px;width:44px;height:44px;border-radius:50%;
  border:0;background:rgba(8,20,18,.72);color:#fff;display:grid;place-items:center;cursor:pointer;z-index:2}
/* every mushaf edition: its own 3D book image (real cover, unique depth/colour) */
.shf-i .cv{transform:perspective(520px) rotateY(-13deg) rotateX(3deg);transform-origin:50% 60%;
  box-shadow:14px 18px 24px -10px rgba(0,0,0,.55),inset 6px 0 10px -4px rgba(0,0,0,.45);
  transition:transform .35s cubic-bezier(.2,1.2,.3,1);border-inline-start:5px solid hsl(var(--tc-h,150) 55% 32%)}
[dir=rtl] .shf-i .cv{transform:perspective(520px) rotateY(13deg) rotateX(3deg);
  box-shadow:-14px 18px 24px -10px rgba(0,0,0,.55),inset -6px 0 10px -4px rgba(0,0,0,.45)}
.shf-i:active .cv,.shf-i:focus-within .cv{transform:perspective(520px) rotateY(0) rotateX(0) scale(1.03)}
.shf-i .cv::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(105deg,rgba(255,255,255,.34),transparent 42%),
             linear-gradient(to top,hsla(var(--tc-h,150),60%,28%,.28),transparent 45%)}
@media (prefers-reduced-motion:reduce){.shf-i .cv{transition:none;transform:none}}`;
document.head.appendChild(css);

/* one button that names the chosen tap sound; touching it opens the list, choosing closes it again */
const soundBar = () => { const d = document.createElement('div'); d.className = 'tc-sound'; let open = false;
  const draw = focus => { const cur = SOUNDS.find(x => x[0] === snd()) || SOUNDS[0];
    d.innerHTML = `<button type="button" class="tc-pick" data-tcopen aria-haspopup="listbox" aria-expanded="${open}">${X.ic("speaker", 18)} <span>${L('صوت الضغطة', 'Tap sound')}: <b>${L(cur[1], cur[2])}</b></span><i class="tc-chev" aria-hidden="true"></i></button>` +
      (open ? `<div class="tc-list" role="listbox" aria-label="${L('صوت الضغطة', 'Tap sound')}">${SOUNDS.map(([k, ar, en]) => `<button type="button" role="option" aria-selected="${snd() === k}" class="${snd() === k ? 'on' : ''}" data-tcs="${k}">${L(ar, en)}</button>`).join('')}</div>` : '');
    if (open) { const l = d.querySelector('.tc-list'); l.scrollIntoView && l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (focus) { const x = d.querySelector(open ? '[data-tcs].on' : '[data-tcopen]'); x && x.focus({ preventScroll: true }); } };
  draw();
  d.onkeydown = e => { if (e.key === 'Escape' && open) { e.stopPropagation(); open = false; draw(1); } };
  d.onclick = e => { if (e.target.closest('[data-tcopen]')) { open = !open; return draw(1); }
    const b = e.target.closest('[data-tcs]'); if (!b) return;
    setSnd(b.dataset.tcs); open = false; draw(1);
    if (snd() !== 'off') { const was = quiet(); if (!was) click(); } };
  /* its place is at the foot of the page, after the buttons that play the dhikr */
  const settle = () => { if (!d.isConnected) return; shapes(d); const scr = d.closest('#app > .scr') || d.closest('.scr'), b = scr && scr.querySelector('[data-dlbar]'), x = d.closest('.tc-foot') || d;
    if (b) { if (b.nextElementSibling !== x) b.after(x); } else if (scr && scr.lastElementChild !== x) scr.appendChild(x); };
  queueMicrotask(settle); setTimeout(settle, 60); setTimeout(settle, 500);
  return d; };
/* the counter's shape (string, round, golden) is the same kind of button, beside the tap sound; its own row, with its own handlers, becomes the list */
function shapes(d) { const scr = d.closest('#app > .scr') || d.closest('.scr') || document.getElementById('app'), one = scr && [...scr.querySelectorAll('[data-mskin]')].find(b => !b.closest('.tc-shape')); if (!one) return; const row = one.parentElement, on = row.querySelector('.on') || one;
  const w = document.createElement('div'); w.className = 'tc-sound tc-shape'; const pick = document.createElement('button'); pick.type = 'button'; pick.className = 'tc-pick'; pick.dataset.tcshape = ''; pick.setAttribute('aria-expanded', 'false');
  pick.innerHTML = `<span>${L('شكل العدّاد', 'Counter')}: <b></b></span><i class="tc-chev" aria-hidden="true"></i>`; pick.querySelector('b').textContent = on.textContent.trim();
  row.className = 'tc-list'; row.removeAttribute('style'); row.hidden = true; w.append(pick, row);
  const set = v => { row.hidden = !v; pick.setAttribute('aria-expanded', String(v)); if (v) { row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); (row.querySelector('.on') || row.firstElementChild).focus({ preventScroll: true }); } };
  pick.onclick = () => set(row.hidden); row.addEventListener('click', () => set(false)); w.onkeydown = e => { if (e.key === 'Escape' && !row.hidden) { e.stopPropagation(); set(false); pick.focus(); } };
  let foot = d.parentElement; if (!foot.classList.contains('tc-foot')) { foot = document.createElement('div'); foot.className = 'tc-foot'; d.before(foot); foot.append(d); } foot.prepend(w); }

/* wrap [phrase + counter] into a centred zone, selectors stay above it */
function zone(parent, nodes) { if (!parent || parent.querySelector(':scope>.tc-zone')) return null;
  const z = document.createElement('div'); z.className = 'tc-zone';
  parent.insertBefore(z, nodes[0]); nodes.forEach(n => n && z.appendChild(n)); return z; }
function enhance(root) {
  /* dhikr hub tabs: istighfar / dhikr / misbaha */
  root.querySelectorAll('.scr.dh .dh-sub').forEach(sub => {
    if (sub.dataset.tc) return;
    const ring = sub.querySelector('[data-ring]'), stage = sub.querySelector('[data-stage]');
    if (!ring && !stage) return; sub.dataset.tc = '1';
    /* selectors: every chips row above the counter becomes one strip */
    sub.querySelectorAll('.chips').forEach(c => { if (!c.closest('.card')) c.classList.add('tc-sel'); });
    if (stage) { const msb = sub.querySelector('.msb');
      const phrase = msb && msb.querySelector('.msb-phrase');
      /* wird suggestion card moves below the counter */
      const wird = msb && msb.querySelector('button.card[data-goto="tasbih"]');
      const z = zone(msb, [phrase, stage]);
      if (z) { z.before(soundBar());
        const controls = msb.querySelector('.row'); if (controls) z.after(controls);
        if (wird) { wird.classList.add('tc-below'); msb.appendChild(wird); } }
    } else if (ring) { const card = ring.closest('.card');
      if (card && card.parentElement === sub) { const z = zone(sub, [card]);
        if (z) { z.before(soundBar());
          card.querySelectorAll('[data-shtxt],[data-ry-share]').forEach(b => z.after(b)); } }
      else if (card) { card.classList.add('tc-zone'); card.before(soundBar()); } }
  });
  /* standalone screens reached directly: tasbih / istighfar / golden beads */
  root.querySelectorAll('.scr').forEach(scr => {
    if (scr.dataset.tc || scr.classList.contains('dh')) return;
    const ring = scr.querySelector('[data-ring]'), gtap = scr.querySelector('[data-gtap]');
    if (ring) { scr.dataset.tc = '1';
      scr.querySelectorAll('.chips').forEach(c => { if (!c.closest('.card')) c.classList.add('tc-sel'); });
      const card = ring.closest('.card');
      if (card && card.parentElement === scr) { const z = zone(scr, [card]); if (z) z.before(soundBar()); } }
    else if (gtap) { scr.dataset.tc = '1';
      scr.querySelectorAll('.chips,.gchips').forEach(c => c.classList.add('tc-sel'));
      const z = zone(gtap.parentElement, [gtap]); if (z) z.before(soundBar()); }
  });
  /* adhkar chapter + azkar set player: sound bar above the entries, first
     entry starts in view under the selector instead of below the fold */
  root.querySelectorAll('.scr').forEach(scr => {
    if (scr.dataset.tcs2) return;
    const entry = scr.querySelector('[data-entry],[data-i]');
    if (!entry) return; scr.dataset.tcs2 = '1';
    const bar = soundBar(); const anchor = scr.querySelector('.seg,[data-adhkar-tts-card]') || scr.querySelector('.title');
    if (anchor) anchor.after(bar); else scr.prepend(bar);
  });
  /* golden beads standalone (.gapp, not .scr) */
  root.querySelectorAll('.gapp').forEach(g => {
    const gtap = g.querySelector('[data-gtap]');
    if (!gtap || g.dataset.tc) return; g.dataset.tc = '1';
    g.querySelectorAll('.chips,.gchips').forEach(c => c.classList.add('tc-sel'));
    const z = zone(gtap.parentElement, [gtap]); if (z) z.before(soundBar()); });
  /* Today bottom Quick Tools: ALL tools, never only the 11 chosen shortcuts */
  root.querySelectorAll('[data-today-quick]').forEach(sec => {
    const grid = sec.querySelector('.tqx-grid'); if (!grid) return;
    const have = new Set([...grid.querySelectorAll('[data-goto]')].map(b => b.dataset.goto));
    ALL_TOOLS.forEach(([r, icon, ar, en]) => { if (have.has(r)) return;
      const b = document.createElement('button'); b.dataset.goto = r;
      b.setAttribute('aria-label', L(ar, en));
      b.innerHTML = `<img src="icons3d/${icon}.webp" alt="" width="66" height="66" loading="lazy" decoding="async"><span>${L(ar, en)}</span>`;
      grid.appendChild(b); });
    grid.querySelectorAll('img').forEach(im => { im.loading = 'lazy'; im.decoding = 'async'; });
    const h = sec.querySelector('[data-tqx-h]');
    const n = grid.querySelectorAll('[data-goto]').length;
    if (h && !h.dataset.tcN) { h.dataset.tcN = '1';
      h.textContent = L('أدوات سريعة', 'Quick tools') + ' · ' + L('الكل', 'All') + ' ' + n; }
  });
  /* all mushafs: real covers + preview icons on every card */
  root.querySelectorAll('.shf-i').forEach(card => {
    const btn = card.querySelector('[data-m-look]');
    if (btn && !btn.dataset.tc) { btn.dataset.tc = '1';
      btn.insertAdjacentHTML('beforeend', `<span>${L('معاينة', 'Preview')}</span>`); }
    const cv = card.querySelector('.cv'), img = cv && cv.querySelector('img');
    const mid = card.dataset.mid || '';
    let hash = 0; for (const ch of mid) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
    card.style.setProperty('--tc-h', hash); card.dataset.tcEdition = mid;
    if (img && !img.dataset.tc) { img.dataset.tc = '1'; img.loading = 'lazy'; img.decoding = 'async';
      const bad = () => { if (!cv.isConnected) return; cv.classList.add('tc-fallback');
        const name = (card.querySelector('.shf-o>b') || {}).textContent || '';
        /* unique generated 3D cover art for this edition (own hue + pattern) */
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 425'>`
          + `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>`
          + `<stop offset='0' stop-color='hsl(${hash},58%,34%)'/><stop offset='1' stop-color='hsl(${(hash + 40) % 360},62%,16%)'/></linearGradient></defs>`
          + `<rect width='300' height='425' fill='url(#g)'/>`
          + `<rect x='22' y='22' width='256' height='381' fill='none' stroke='#e8cf8f' stroke-width='3'/>`
          + `<rect x='34' y='34' width='232' height='357' fill='none' stroke='#e8cf8f' stroke-width='1.2'/>`
          + `<circle cx='150' cy='150' r='${44 + (hash % 26)}' fill='none' stroke='#f3e3bb' stroke-width='2.5'/>`
          + `<path d='M150 ${96 + (hash % 20)} l14 34 36 2 -28 22 9 35 -31 -20 -31 20 9 -35 -28 -22 36 -2z' fill='#f3e3bb' opacity='.92'/>`
          + `<text x='150' y='300' text-anchor='middle' font-family='Amiri,serif' font-size='27' font-weight='700' fill='#fbf3dc'>${name.replace(/[<>&]/g, '')}</text></svg>`;
        cv.innerHTML = `<img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}" alt="">`; };
      img.addEventListener('error', bad); if (img.complete && !img.naturalWidth) bad(); }
    /* printed copies without a cover file: fetch the real first page now,
       even on a metered line — Arwa asked for real covers on all mushafs */
    const slot = card.querySelector('[data-cvp]');
    if (slot && !slot.dataset.tcReal && window.ATHAR_COVERS && window.GOLDEN) {
      slot.dataset.tcReal = '1';
      const x = ((window.GOLDEN.w2q || {}).WAY2QURAN_MUSHAFS || []).find(z => z.id === slot.dataset.cvp);
      if (x) window.ATHAR_COVERS.pages(x, ['c']).then(([u]) => {
        if (slot.isConnected) slot.innerHTML = `<img src="${u}" alt="">`; }).catch(() => {}); }
  });
  /* preview sheet pictures get an explicit zoom icon */
  root.querySelectorAll('.shf-l .cv').forEach(cv => {
    if (cv.dataset.tcZ) return; cv.dataset.tcZ = '1';
    const z = document.createElement('button'); z.type = 'button'; z.className = 'tc-zoom';
    z.setAttribute('aria-label', L('تكبير الصورة', 'Enlarge picture'));
    z.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>';
    z.onclick = e => { e.stopPropagation();
      if (window.ATHAR_COVERS) window.ATHAR_COVERS.grow(cv.querySelector('img')); };
    cv.appendChild(z); });
  /* salawat counter */
  root.querySelectorAll('[data-sal-count]').forEach(b => {
    const scr = b.closest('.scr'); if (!scr || scr.dataset.tc) return; scr.dataset.tc = '1';
    const z = zone(b.parentElement, [b]); if (z) z.before(soundBar()); });
}
let queued = false;
const run = () => { queued = false; try { enhance(document.body);
  document.querySelectorAll('h1,h2,b,span,button').forEach(e => {
    if (e.children.length === 0 && e.textContent.includes('القرآن الطيبة'))
      e.textContent = e.textContent.replaceAll('القرآن الطيبة', 'قرآن طيبة'); });
} catch (e) {} };
new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(run); } })
  .observe(document.body, { childList: true, subtree: true });
run();

/* ── sounds on every count tap and every transition ── */
const COUNT_SEL = '[data-ring],[data-stage],[data-gtap],[data-sal-count],[data-count],[data-aw-count]';
const TRANS_SEL = '[data-mskin],[data-ph],[data-ch],[data-pk],[data-gi],[data-dt],[data-tod],[data-sz]';
document.addEventListener('click', e => {
  if (!e.target.closest) return;
  /* Quick Tools button: instant jump to Today bottom (smooth-scrolling the
     whole Today page is what hung); all tools are already there */
  if (e.target.closest('[data-tkall]')) { const tq = document.querySelector('[data-today-quick]');
    if (tq) { e.preventDefault(); e.stopPropagation();
      const ap = document.getElementById('app');
      ap.scrollTop = tq.getBoundingClientRect().top + ap.scrollTop - 8;
      const h = tq.querySelector('[data-tqx-h]'); if (h) h.focus({ preventScroll: true }); return; } }
  if (e.target.closest('[data-tcs]')) return; /* sound bar previews itself */
  if (e.target.closest(COUNT_SEL)) { click(); return; }
  if (e.target.closest('[data-i]')) { click(); return; } /* adhkar entry count */
  if (e.target.closest(TRANS_SEL)) transition();
}, true);
document.addEventListener('keydown', e => {
  if ((e.key === ' ' || e.key === 'Enter') && e.target.closest && e.target.closest('[data-ring]')) click();
}, true);
};
boot();
})();
