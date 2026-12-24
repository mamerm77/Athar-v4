/* Brief 166: ATHAR Sidebar Phase 1 Pilot — Today & Quran/Reader/Printed ONLY */
(function () {
  const PILOT_TODAY = new Set(['today']);
  const PILOT_QURAN = new Set(['quran', 'reader', 'printed']);
  const isAr = () => (document.documentElement.lang === 'ar' || (window.__athar2 && window.__athar2.S && window.__athar2.S.lang === 'ar'));
  const t = (ar, en) => isAr() ? ar : en;

  function routeName() {
    const h = (location.hash || '').replace(/^#/, '').split('?')[0].split('/')[0].trim();
    return h || 'today';
  }
  function pilotKey(r) {
    if (PILOT_TODAY.has(r)) return 'today';
    if (PILOT_QURAN.has(r)) return 'quran';
    return null;
  }
  function isDesktop() { return window.innerWidth >= 1024; }
  function getRail(pk) {
    try { return localStorage.getItem('athar.sb.' + pk) === 'rail'; } catch (_) { return false; }
  }
  function setRail(pk, on) {
    try { localStorage.setItem('athar.sb.' + pk, on ? 'rail' : 'open'); } catch (_) {}
  }

  let panelOpen = false;
  let snapIdx = 1; // 0: peek, 1: half, 2: full
  const SNAPS = ['peek', 'half', 'full'];
  let lastTrigger = null;

  const scrim = document.createElement('div');
  scrim.className = 'sb-scrim';
  scrim.setAttribute('aria-hidden', 'true');

  const panel = document.createElement('aside');
  panel.id = 'athar-sb-pilot';
  panel.className = 'sb-panel';
  panel.setAttribute('data-sb-pilot', '');

  const trig = document.createElement('button');
  trig.type = 'button';
  trig.className = 'sb-trigger';
  trig.setAttribute('data-sb-trigger', '');
  trig.setAttribute('aria-controls', 'athar-sb-pilot');
  trig.setAttribute('aria-expanded', 'false');

  document.body.appendChild(scrim);
  document.body.appendChild(panel);
  document.body.appendChild(trig);

  function goSafe(r, p) {
    if (window.__athar2 && typeof window.__athar2.go === 'function') window.__athar2.go(r, p || {});
    else location.hash = '#' + r;
    if (!isDesktop()) closePanel();
  }

  function itemsFor(pk) {
    if (pk === 'today') {
      return {
        title: t('اليوم', 'Today'),
        sub: t('مختصرات اليوم وإعداداته', 'Daily actions & page settings'),
        now: [
          ['prayers', t('الصلاة', 'Prayer'), '🕌'],
          ['reader', t('الورد والقرآن', 'Wird & Qur’an'), '📖'],
          ['adhkar', t('الأذكار', 'Adhkar'), '🌙', { c: 0 }],
          ['more', t('المزيد', 'More'), '⋯']
        ],
        deeper: [
          ['khplans', t('خطط الختمة', 'Khatmah plans'), '📅'],
          ['gkhatmah', t('ختمة جماعية محلية', 'Local group khatmah'), '👥'],
          ['ramadan', t('رمضان (N1)', 'Ramadan (N1)'), '☪'],
          ['widgets', t('الأدوات المصغّرة (ويب)', 'Widgets preview'), '▦'],
          ['family', t('العائلة وكبار السن', 'Family & elder mode'), '♥']
        ],
        settings: [
          ['settings', t('المدينة وطريقة الصلاة', 'City & prayer method'), '⚙', { sec: 'read' }],
          ['reminders', t('تذكير الورد', 'Wird reminder'), '🔔'],
          ['settings', t('كل الإعدادات', 'All settings'), '→', {}]
        ],
        foot: t('المحتوى الشرعي مسودة بانتظار المراجعة. الطقس عند التفعيل: Open-Meteo.', 'Religious content draft awaiting scholar review. Weather when enabled: Open-Meteo.')
      };
    }
    return {
      title: t('القرآن والقارئ', 'Qur’an & Reader'),
      sub: t('أدوات القراءة والحفظ والتجويد', 'Reading, Hifz & study tools'),
      now: [
        ['fawasil', t('الفواصل والعلامات', 'Fawasil & bookmarks'), '🔖'],
        ['audio', t('استماع وتكرار', 'Listen & repeat'), '🎧'],
        ['qtafsir', t('التفسير', 'Tafsir'), '📜'],
        ['search', t('بحث (يشمل ٢:٢٥٥)', 'Search (incl. 2:255)'), '🔎'],
        ['studio', t('بطاقة مشاركة', 'Share ayah card'), '▣']
      ],
      deeper: [
        ['qiraat', t('القراءات العشر (مسودة)', 'Ten Qira’at (Draft)'), '📚'],
        ['hifzcomp', t('رفيق الحفظ (محلي)', 'Hifz companion'), '🧠'],
        ['atrace', t('أثر الخط (مسودة)', 'Athar Trace (Draft)'), '✎'],
        ['qalign', t('مطابقة نص OCR محلي', 'OCR text alignment'), '⧉'],
        ['downloads', t('التنزيلات دون اتصال', 'Offline downloads'), '⬇']
      ],
      settings: [
        ['readprefs', t('عرض القراءة والخط', 'Reading display & font'), 'Aa'],
        ['settings', t('المظهر واللغة', 'Theme & language'), '⚙', { sec: 'look' }],
        ['settings', t('كل الإعدادات', 'All settings'), '→', {}]
      ],
      foot: t('نص القرآن: تنزيل (CC BY 3.0). القراءات مسودة بانتظار مراجعة عالم مختص.', 'Qur’an text: Tanzil (CC BY 3.0). Qira’at shown as draft awaiting scholar review.')
    };
  }

  function renderPanel(pk) {
    const cfg = itemsFor(pk);
    const desk = isDesktop();
    const rail = desk && getRail(pk);
    panel.setAttribute('role', desk ? 'complementary' : 'dialog');
    panel.setAttribute('aria-label', cfg.title);
    panel.classList.toggle('rail', rail);
    panel.classList.toggle('open', desk ? true : panelOpen);
    panel.classList.remove('snap-peek', 'snap-half', 'snap-full');
    if (!desk && panelOpen) panel.classList.add('snap-' + SNAPS[snapIdx]);

    document.body.classList.add('sb-pilot-active');
    document.body.classList.toggle('sb-open', desk && !rail);
    document.body.classList.toggle('sb-rail', desk && rail);
    scrim.classList.toggle('open', !desk && panelOpen);
    trig.setAttribute('aria-expanded', String(!desk && panelOpen));
    trig.innerHTML = `<span aria-hidden="true">☰</span> <span>${t('إعدادات الصفحة', 'This page')}</span>`;

    const mkBtn = ([r, lbl, icn, p]) =>
      `<button type="button" class="sb-item" data-sb-go="${r}" data-sb-p='${p ? JSON.stringify(p) : ''}' aria-label="${lbl}"><span class="sb-hide-rail">${lbl}</span><span aria-hidden="true">${icn}</span></button>`;

    panel.innerHTML = `
      <button type="button" class="sb-handle" data-sb-snap aria-label="${t('تغيير ارتفاع اللوحة', 'Cycle sheet height')}"></button>
      <div class="sb-head">
        <div class="sb-hide-rail"><b>${cfg.title}</b><span class="sb-sub">${cfg.sub}</span></div>
        <button type="button" class="sb-x" data-sb-close aria-label="${desk ? t('طي أو فتح اللوحة', 'Collapse or expand sidebar') : t('إغلاق اللوحة', 'Close panel')}">${desk ? (rail ? '⇄' : '×') : '×'}</button>
      </div>
      <div class="sb-body">
        <div data-sb-group="now">
          <div class="sb-group-lbl sb-hide-rail">${t('الآن', 'Do now')} (<span class="sb-num">${cfg.now.length}</span>)</div>
          <div class="sb-list">${cfg.now.map(mkBtn).join('')}</div>
        </div>
        <div data-sb-group="deeper">
          <div class="sb-group-lbl sb-hide-rail">${t('أعمق', 'Go deeper')}</div>
          <div class="sb-list">${cfg.deeper.map(mkBtn).join('')}</div>
        </div>
        <div data-sb-group="settings">
          <div class="sb-group-lbl sb-hide-rail">${t('إعدادات هذه الصفحة', 'This page settings')}</div>
          ${pk === 'quran' ? `<div class="sb-hide-rail" style="display:flex;gap:8px;margin-bottom:8px"><button type="button" class="sb-item" data-sb-fs="-1" aria-label="${t('تصغير الخط', 'Decrease font size')}" style="justify-content:center">A−</button><button type="button" class="sb-item" data-sb-fs="1" aria-label="${t('تكبير الخط', 'Increase font size')}" style="justify-content:center">A+</button><button type="button" class="sb-item" data-sb-elder aria-label="${t('وضع كبار السن', 'Elder mode')}" style="justify-content:center">${t('كبير', 'Elder')}</button></div>` : ''}
          <div class="sb-list">${cfg.settings.map(mkBtn).join('')}</div>
        </div>
      </div>
      <div class="sb-foot sb-hide-rail">${cfg.foot}</div>
    `;

    panel.querySelectorAll('[data-sb-go]').forEach(b => {
      b.onclick = () => {
        let pp = {};
        try { pp = b.dataset.sbP ? JSON.parse(b.dataset.sbP) : {}; } catch (_) {}
        goSafe(b.dataset.sbGo, pp);
      };
    });
    const cl = panel.querySelector('[data-sb-close]');
    if (cl) cl.onclick = () => {
      if (desk) { setRail(pk, !getRail(pk)); sync(); }
      else closePanel();
    };
    const hd = panel.querySelector('[data-sb-snap]');
    if (hd) {
      let startY = null;
      hd.onclick = () => { snapIdx = (snapIdx + 1) % SNAPS.length; sync(); };
      hd.onpointerdown = e => { startY = e.clientY; hd.setPointerCapture?.(e.pointerId); };
      hd.onpointerup = e => {
        if (startY == null) return;
        const dy = e.clientY - startY;
        startY = null;
        if (Math.abs(dy) < 28) return;
        if (dy < 0 && snapIdx < 2) { snapIdx++; sync(); }
        else if (dy > 0 && snapIdx > 0) { snapIdx--; sync(); }
      };
    }
    panel.querySelectorAll('[data-sb-fs]').forEach(b => {
      b.onclick = () => {
        const d = +b.dataset.sbFs;
        const cur = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        const next = Math.max(13, Math.min(22, cur + d));
        document.documentElement.style.fontSize = next + 'px';
      };
    });
    const elB = panel.querySelector('[data-sb-elder]');
    if (elB) elB.onclick = () => {
      document.documentElement.classList.toggle('elder-on');
      if (window.__athar2 && window.__athar2.S) {
        window.__athar2.S.elderMode = document.documentElement.classList.contains('elder-on');
        window.__athar2.save && window.__athar2.save();
      }
    };
  }

  function closePanel() {
    panelOpen = false;
    sync();
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  function sync() {
    const r = routeName();
    const pk = pilotKey(r);
    if (!pk) {
      panel.style.display = 'none';
      trig.style.display = 'none';
      scrim.classList.remove('open');
      document.body.classList.remove('sb-pilot-active', 'sb-open', 'sb-rail');
      return;
    }
    panel.style.display = 'flex';
    trig.style.display = 'inline-flex';
    renderPanel(pk);
  }

  trig.onclick = () => {
    lastTrigger = trig;
    panelOpen = !panelOpen;
    if (panelOpen) snapIdx = 1;
    sync();
  };
  scrim.onclick = closePanel;
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && panelOpen && !isDesktop()) { closePanel(); return; }
    if (e.key === 'Tab' && panelOpen && !isDesktop()) {
      const f = [...panel.querySelectorAll('button:not([disabled]), a[href], input, select')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', sync);
  window.addEventListener('hashchange', () => {
    const m = location.hash.match(/\bpanel=(open|settings|deeper|now)\b/i);
    if (m) {
      panelOpen = true;
      sync();
      const target = m[1].toLowerCase();
      if (target !== 'open') {
        const g = panel.querySelector('[data-sb-group="' + target + '"]');
        if (g) { g.scrollIntoView({ block: 'start' }); const fb = g.querySelector('button'); fb && fb.focus(); }
      }
      return;
    }
    if (!isDesktop()) panelOpen = false;
    sync();
  });

  window.__atharSidebar = { sync, open: () => { panelOpen = true; sync(); }, close: closePanel };
  setTimeout(sync, 250);
  setInterval(() => {
    const r = routeName(), pk = pilotKey(r);
    const active = document.body.classList.contains('sb-pilot-active');
    if (!!pk !== active) sync();
  }, 500);
})();
