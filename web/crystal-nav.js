/* Crystal navigator: glass tab bar (S.nav = 'crystal' | 'pearl') and the quick-tools dial behind the ⋮ button.
   Drawn for ATHAR; no third-party code. The bar's markup comes from renderNav() in app.js. */
(function () {
  const A = () => window.__athar2 || {}, S = () => A().S || {}, B = document.body;
  const on = () => S().nav === 'crystal' || S().nav === 'pearl';
  const READ = /^(reader|printed|spread|majeed|tayiba|goldenr)$/;
  const LX = {
    dial: ['قرص الأدوات السريعة', 'Quick tools dial', 'فوری ٹولز کا ڈائل', 'Dial alat cepat'],
    menu: ['القائمة الكاملة', 'Full menu', 'مکمل مینو', 'Menu lengkap'],
    close: ['إغلاق', 'Close', 'بند کریں', 'Tutup'], open: ['افتح', 'Open', 'کھولیں', 'Buka'],
    prev: ['الأداة السابقة', 'Previous tool', 'پچھلا ٹول', 'Alat sebelumnya'], next: ['الأداة التالية', 'Next tool', 'اگلا ٹول', 'Alat berikutnya']
  };
  const ix = () => Math.max(0, ['ar', 'en', 'ur', 'id'].indexOf(S().lang || 'ar')), t = k => LX[k][ix()];
  const rtl = () => document.documentElement.dir === 'rtl';
  /* route, [ar,en,ur,id], icon path */
  const TOOLS = [
    ['printed', ['المصحف', 'Mushaf', 'مصحف', 'Mushaf'], 'M12 6.500C10 5 7 4.600 4 5v13c3-.4 6 0 8 1.500M12 6.500C14 5 17 4.600 20 5v13c-3-.4-6 0-8 1.500M12 6.500v13'],
    ['qibla', ['القبلة', 'Qibla', 'قبلہ', 'Kiblat'], 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.500 8.500l-2 5-5 2 2-5z'],
    ['tasbih', ['المسبحة', 'Tasbih', 'تسبیح', 'Tasbih'], 'M10.85 3.30a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M14.55 4.50a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M16.84 7.65a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M16.84 11.55a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M14.55 14.70a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M10.85 15.90a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M7.15 14.70a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M4.86 11.55a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M4.86 7.65a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M7.15 4.50a1.15 1.15 0 1 0 2.3 0 1.15 1.15 0 1 0-2.3 0M12 17.200v2M10.200 21.500l1.800-2.300 1.800 2.300'],
    ['adhkar', ['الأذكار', 'Adhkar', 'اذکار', 'Zikir'], 'M19.500 14A8 8 0 1 1 10 4.500a6.500 6.500 0 0 0 9.500 9.500z'],
    ['gaudio', ['الاستماع', 'Listen', 'سماعت', 'Dengarkan'], 'M4 15v-2a8 8 0 0 1 16 0v2M4 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0zM16 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0z'],
    ['tracker', ['سجل الصلاة', 'Prayer log', 'نماز ریکارڈ', 'Catatan salat'], 'M5 5h14v15H5zM5 9.500h14M9 3v4M15 3v4M9 14.500l2 2 4-4'],
    ['hifzstudio', ['الحفظ', 'Hifz', 'حفظ', 'Hafalan'], 'M7 4h10v16l-5-4-5 4zM10 9h4'],
    ['search', ['البحث', 'Search', 'تلاش', 'Cari'], 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 20 20']
  ];
  const N = TOOLS.length, STEP = 360 / N, svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  /* no blur where it would stutter or where the person asked for less: weak device, reduced transparency, high contrast, calm mode */
  const lite = () => (navigator.deviceMemory && navigator.deviceMemory <= 3) || matchMedia('(prefers-reduced-transparency: reduce)').matches || B.classList.contains('hc') || !!S().sakinah;
  const still = () => B.classList.contains('nomotion') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── bar: move the light under the chosen key ── */
  function light() {
    const bar = document.querySelector('#nav .cnav'); if (!bar) return;
    B.classList.toggle('cn-lite', !!lite());
    bar.classList.remove('fit'); if ([...bar.querySelectorAll('span')].some(s => s.scrollWidth > s.parentNode.clientWidth - 2)) bar.classList.add('fit');
    const k = bar.querySelector('[aria-selected=true]');
    bar.style.setProperty('--x', k ? k.offsetLeft + k.offsetWidth / 2 + 'px' : '-200px');
  }
  window.__crystalNav = { light, open: () => open(), close: () => close(), isOpen: () => !!ov };

  /* ── dial ── */
  let ov = null, rot = 0, goal = 0, raf = 0, k = 0, back = null, grab = null, moved = false;
  const dir = () => rtl() ? -1 : 1, $ = q => ov.querySelector(q);
  const at = r => ((Math.round(-dir() * r / STEP) % N) + N) % N;
  function lay() {
    $('.cd-t').style.transform = `rotate(${rot}deg)`;
    ov.querySelectorAll('.cd-it').forEach((e, i) => { const a = (i * STEP * dir() + rot) * Math.PI / 180, c = Math.cos(a); e.style.transform = `translate(${108 * Math.sin(a)}px,${-108 * c}px)`; e.style.opacity = c > .93 ? 0 : 1; });
  }
  function face() {
    const x = TOOLS[k], n = x[1][ix()], d = !!S().arDigits, f = v => d ? String(v).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : v;
    $('.cd-lens').innerHTML = svg(x[2]); $('.cd-lens').setAttribute('aria-label', `${t('open')} ${n}`);
    $('.cd-core').innerHTML = `<b>${n}</b><small dir="ltr">${f(k + 1)} / ${f(N)}</small>`;
    $('.cd-say').textContent = n;
  }
  function run() { cancelAnimationFrame(raf); const s = still(); const f = () => { if (!ov) return; rot += (goal - rot) * (s ? 1 : .16); if (Math.abs(goal - rot) < .1) { rot = goal; lay(); return; } lay(); raf = requestAnimationFrame(f); }; f(); }
  function pick(i) { const w = -i * STEP * dir(); goal = w + 360 * Math.round((rot - w) / 360); k = i; face(); run(); }
  const turn = n => pick((k + n + N) % N);
  function use() { const r = TOOLS[k][0]; close(false); if (A().go) A().go(r, {}); else location.hash = '#' + r; }
  function open() {
    if (ov) return; back = document.activeElement; rot = goal = -k * STEP * dir();
    ov = document.createElement('div'); ov.id = 'cdial'; ov.dir = rtl() ? 'rtl' : 'ltr'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t('dial'));
    const ticks = Array.from({ length: 72 }, (_, i) => { const a = i * 5 * Math.PI / 180, l = i % 9 ? 4 : 9, s = Math.sin(a), c = Math.cos(a); return `<path stroke-opacity="${i % 9 ? .45 : .95}" d="M${154 + 134 * s} ${154 - 134 * c}L${154 + (134 - l) * s} ${154 - (134 - l) * c}"/>`; }).join('');
    ov.innerHTML = `<div class="cd-box"><div class="cd-dial"><div class="cd-disc"></div><svg class="cd-t" viewBox="0 0 308 308" aria-hidden="true">${ticks}</svg>${TOOLS.map((x, i) => `<button type="button" class="cd-it" tabindex="-1" data-i="${i}" aria-label="${x[1][ix()]}">${svg(x[2])}</button>`).join('')}<button type="button" class="cd-core" tabindex="-1" aria-hidden="true"></button><button type="button" class="cd-st a" data-n="${-dir()}" aria-label="${t(rtl() ? 'next' : 'prev')}">‹</button><button type="button" class="cd-st b" data-n="${dir()}" aria-label="${t(rtl() ? 'prev' : 'next')}">›</button><button type="button" class="cd-lens"></button></div>
      <div class="cd-row"><button type="button" class="cd-full">${t('menu')}</button><button type="button" class="cd-x">${t('close')}</button></div><div class="cd-say" role="status"></div></div>`;
    B.classList.toggle('cn-lite', !!lite()); B.appendChild(ov); face(); lay(); void ov.offsetWidth; ov.classList.add('on'); $('.cd-lens').focus({ preventScroll: true });
    const dl = $('.cd-dial'), ang = e => { const r = dl.getBoundingClientRect(); return Math.atan2(e.clientX - r.x - r.width / 2, -(e.clientY - r.y - r.height / 2)) * 180 / Math.PI; };
    dl.onpointerdown = e => { grab = ang(e); moved = false; cancelAnimationFrame(raf); };
    ov.onpointermove = e => { if (grab === null) return; const a = ang(e), d = ((a - grab + 540) % 360) - 180; if (!moved && Math.abs(d) < 4) return; if (!moved) { moved = true; try { ov.setPointerCapture(e.pointerId); } catch (_) {} } rot += d; grab = a; const j = at(rot); if (j !== k) { k = j; face(); try { navigator.vibrate && S().haptics !== false && navigator.vibrate(4); } catch (_) {} } lay(); };
    ov.onpointerup = ov.onpointercancel = () => { if (grab === null) return; grab = null; if (moved) { pick(at(rot)); setTimeout(() => { moved = false; }, 0); } else run(); };
    ov.onclick = e => {
      if (moved) return; const q = s => e.target.closest(s);
      if (q('.cd-st')) return turn(+q('.cd-st').dataset.n); if (q('.cd-it')) return pick(+q('.cd-it').dataset.i);
      if (q('.cd-lens,.cd-core')) return use(); if (q('.cd-full')) { close(false); const b = document.querySelector('[data-sb-trigger]'); if (b) { pass = true; b.click(); } return; }
      if (q('.cd-x') || !q('.cd-dial,.cd-row')) close();
    };
  }
  function close(focus = true) { if (!ov) return; const o = ov; ov = null; grab = null; cancelAnimationFrame(raf); o.classList.remove('on'); o.inert = true; setTimeout(() => o.remove(), still() ? 0 : 260); if (focus && back && back.isConnected) back.focus({ preventScroll: true }); }

  let pass = false;
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-sb-trigger]'); if (!b) return;
    if (pass) { pass = false; return; }
    const r = A().cur ? A().cur().r : ''; if (!on() || READ.test(r)) return;
    e.preventDefault(); e.stopImmediatePropagation(); open();
  }, true);
  document.addEventListener('keydown', e => {
    if (!ov) return; const f = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.key === 'Escape') { f(); close(); } else if (e.key === 'ArrowRight') { f(); turn(dir()); } else if (e.key === 'ArrowLeft') { f(); turn(-dir()); }
    else if (e.key === 'Tab') { const l = [...ov.querySelectorAll('button:not([tabindex="-1"])')], i = l.indexOf(document.activeElement); f(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus(); }
  }, true);
  addEventListener('hashchange', () => close(false)); addEventListener('resize', light);
  light();
})();
