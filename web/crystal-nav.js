/* Crystal navigator: glass tab bar (S.nav = 'crystal' | 'pearl') and the quick-tools dial behind the ⋮ button.
   Drawn for ATHAR; no third-party code. The bar's markup comes from renderNav() in app.js. */
(function () {
  const A = () => window.__athar2 || {}, S = () => A().S || {}, B = document.body;
  const on = () => S().dial !== false; /* the round dial opens from ⋮ with every navigation bar */
  const READ = /^(reader|printed|spread|majeed|tayiba|goldenr)$/;
  const LX = {
    dial: ['قرص الأدوات السريعة', 'Quick tools dial', 'فوری ٹولز کا ڈائل', 'Dial alat cepat'],
    menu: ['القائمة الكاملة', 'Full menu', 'مکمل مینو', 'Menu lengkap'],
    close: ['إغلاق', 'Close', 'بند کریں', 'Tutup'], open: ['افتح', 'Open', 'کھولیں', 'Buka'],
    prev: ['الأداة السابقة', 'Previous tool', 'پچھلا ٹول', 'Alat sebelumnya'], next: ['الأداة التالية', 'Next tool', 'اگلا ٹول', 'Alat berikutnya']
  };
  const ix = () => Math.max(0, ['ar', 'en', 'ur', 'id'].indexOf(S().lang || 'ar')), t = k => LX[k][ix()];
  const rtl = () => document.documentElement.dir === 'rtl';
  /* route, [ar,en,ur,id], 3D icon file */
  const TOOLS = [
    ['printed', ['المصحف', 'Mushaf', 'مصحف', 'Mushaf'], 'icon-mushaf-3d.webp'],
    ['qibla', ['القبلة', 'Qibla', 'قبلہ', 'Kiblat'], 'icon-qibla.webp'],
    ['tasbih', ['المسبحة', 'Tasbih', 'تسبیح', 'Tasbih'], 'icon-misbaha.webp'],
    ['adhkar', ['الأذكار', 'Adhkar', 'اذکار', 'Zikir'], 'icon-adhkar.webp'],
    ['gaudio', ['الاستماع', 'Listen', 'سماعت', 'Dengarkan'], 'icon-reciters.webp'],
    ['tracker', ['سجل الصلاة', 'Prayer log', 'نماز ریکارڈ', 'Catatan salat'], 'icon-prayers-3d.webp'],
    ['hifzstudio', ['الحفظ', 'Hifz', 'حفظ', 'Hafalan'], 'icon-hifz.webp'],
    ['search', ['البحث', 'Search', 'تلاش', 'Cari'], 'icon-search-3d.webp']
  ];
  const N = TOOLS.length, STEP = 360 / N, pic = f => `<img src="icons3d/${f}" alt="" draggable="false">`;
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
  let ov = null, rot = 0, goal = 0, raf = 0, k = (() => { try { const v = +localStorage.getItem('athar.dial.k'); return v >= 0 && v < TOOLS.length ? v : 0; } catch (_) { return 0; } })(), back = null, grab = null, moved = false;
  const dir = () => rtl() ? -1 : 1, $ = q => ov.querySelector(q);
  const at = r => ((Math.round(-dir() * r / STEP) % N) + N) % N;
  function lay() {
    $('.cd-t').style.transform = `rotate(${rot}deg)`;
    ov.querySelectorAll('.cd-it').forEach((e, i) => { const a = (i * STEP * dir() + rot) * Math.PI / 180, c = Math.cos(a); e.style.transform = `translate(${108 * Math.sin(a)}px,${-108 * c}px)`; e.style.opacity = c > .93 ? 0 : 1; });
  }
  function face() {
    const x = TOOLS[k], n = x[1][ix()], d = !!S().arDigits, f = v => d ? String(v).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : v;
    $('.cd-lens').innerHTML = pic(x[2]); $('.cd-lens').setAttribute('aria-label', `${t('open')} ${n}`);
    $('.cd-core').innerHTML = `<b>${n}</b><small dir="ltr">${f(k + 1)} / ${f(N)}</small>`;
    $('.cd-say').textContent = n;
  }
  function run() { cancelAnimationFrame(raf); const s = still(); const f = () => { if (!ov) return; rot += (goal - rot) * (s ? 1 : .16); if (Math.abs(goal - rot) < .1) { rot = goal; lay(); return; } lay(); raf = requestAnimationFrame(f); }; f(); }
  function pick(i) { const w = -i * STEP * dir(); goal = w + 360 * Math.round((rot - w) / 360); if (i !== k && !still() && navigator.vibrate) { try { navigator.vibrate(6); } catch (_) {} } k = i; try { localStorage.setItem('athar.dial.k', String(k)); } catch (_) {} face(); run(); }
  const turn = n => pick((k + n + N) % N);
  function use() { const r = TOOLS[k][0]; close(false); if (A().go) A().go(r, {}); else location.hash = '#' + r; }
  function open() {
    if (ov) return; back = document.activeElement; rot = goal = -k * STEP * dir();
    ov = document.createElement('div'); ov.id = 'cdial'; ov.dir = rtl() ? 'rtl' : 'ltr'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', t('dial'));
    const ticks = Array.from({ length: 72 }, (_, i) => { const a = i * 5 * Math.PI / 180, l = i % 9 ? 4 : 9, s = Math.sin(a), c = Math.cos(a); return `<path stroke-opacity="${i % 9 ? .45 : .95}" d="M${154 + 134 * s} ${154 - 134 * c}L${154 + (134 - l) * s} ${154 - (134 - l) * c}"/>`; }).join('');
    ov.innerHTML = `<div class="cd-box"><div class="cd-dial"><div class="cd-disc"></div><svg class="cd-t" viewBox="0 0 308 308" aria-hidden="true">${ticks}</svg>${TOOLS.map((x, i) => `<button type="button" class="cd-it" tabindex="-1" data-i="${i}" aria-label="${x[1][ix()]}">${pic(x[2])}<span class="cd-lb" aria-hidden="true">${x[1][ix()]}</span></button>`).join('')}<button type="button" class="cd-core" tabindex="-1" aria-hidden="true"></button><button type="button" class="cd-st a" data-n="${-dir()}" aria-label="${t(rtl() ? 'next' : 'prev')}">‹</button><button type="button" class="cd-st b" data-n="${dir()}" aria-label="${t(rtl() ? 'prev' : 'next')}">›</button><button type="button" class="cd-lens"></button></div>
      <div class="cd-row"><button type="button" class="cd-full">${t('menu')}</button><button type="button" class="cd-x">${t('close')}</button></div><div class="cd-say" role="status"></div></div>`;
    B.classList.toggle('cn-lite', !!lite()); B.appendChild(ov); face(); lay(); void ov.offsetWidth; ov.classList.add('on'); $('.cd-lens').focus({ preventScroll: true });
    const dl = $('.cd-dial'), ang = e => { const r = dl.getBoundingClientRect(); return Math.atan2(e.clientX - r.x - r.width / 2, -(e.clientY - r.y - r.height / 2)) * 180 / Math.PI; };
    dl.onpointerdown = e => { grab = ang(e); moved = false; cancelAnimationFrame(raf); };
    ov.onpointermove = e => { if (grab === null) return; const a = ang(e), d = ((a - grab + 540) % 360) - 180; if (!moved && Math.abs(d) < 4) return; if (!moved) { moved = true; try { ov.setPointerCapture(e.pointerId); } catch (_) {} } rot += d; grab = a; const j = at(rot); if (j !== k) { k = j; face(); try { navigator.vibrate && S().haptics !== false && navigator.vibrate(4); } catch (_) {} } lay(); };
    ov.onpointerup = ov.onpointercancel = () => { if (grab === null) return; grab = null; if (moved) { pick(at(rot)); setTimeout(() => { moved = false; }, 0); } else run(); };
    ov.onclick = e => {
      if (moved) return; const q = s => e.target.closest(s);
      if (q('.cd-st')) return turn(+q('.cd-st').dataset.n); if (q('.cd-it')) return pick(+q('.cd-it').dataset.i);
      if (q('.cd-lens,.cd-core')) return use(); if (q('.cd-full')) { close(false); const m = window.__atharSidebar; if (m) m.open(); return; }
      if (q('.cd-x') || !q('.cd-dial,.cd-row')) close();
    };
  }
  function close(focus = true) { if (!ov) return; const o = ov; ov = null; grab = null; cancelAnimationFrame(raf); o.classList.remove('on'); o.inert = true; setTimeout(() => o.remove(), still() ? 0 : 260); if (focus) { const b = back && back.isConnected ? back : document.querySelector('[data-sb-trigger]'); if (b) b.focus({ preventScroll: true }); } }

  /* long-press ⋮ (half a second) opens the full menu directly, for people who know where they are going */
  let lpT = 0, lpDone = false;
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-sb-trigger]'); if (!b || !on()) return; lpDone = false; clearTimeout(lpT);
    lpT = setTimeout(() => { lpDone = true; if (ov) close(false); const m = window.__atharSidebar; if (m) m.open(); if (navigator.vibrate) { try { navigator.vibrate(12); } catch (_) {} } }, 500); }, true);
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => document.addEventListener(ev, () => clearTimeout(lpT), true));
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-sb-trigger]'); if (!b) return;
    if (lpDone) { lpDone = false; e.preventDefault(); e.stopImmediatePropagation(); return; }
    const r = A().cur ? A().cur().r : ''; if (!on() || READ.test(r)) return;
    e.preventDefault(); e.stopImmediatePropagation(); open();
  }, true);
  document.addEventListener('keydown', e => {
    const sb = window.__atharSidebar; /* on mushaf pages the page itself catches Escape first */
    if (!ov && e.key === 'Escape' && sb && sb.isOpen() && !document.querySelector('.qt-overlay.open')) { e.preventDefault(); e.stopImmediatePropagation(); sb.close(true); return; }
    if (!ov) return; const f = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.key === 'Escape') { f(); close(); } else if (e.key === 'ArrowRight') { f(); turn(dir()); } else if (e.key === 'ArrowLeft') { f(); turn(-dir()); }
    else if (e.key === 'Tab') { const l = [...ov.querySelectorAll('button:not([tabindex="-1"])')], i = l.indexOf(document.activeElement); f(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus(); }
  }, true);
  addEventListener('hashchange', () => close(false)); addEventListener('resize', light);
  light();
})();
