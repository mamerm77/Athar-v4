/* Brief 167 v2 + Addendum 167b: Mohammed top-3-dots (⋮) glass bar — ALL pages, hidden by default */
(function () {
  const isAr = () => (document.documentElement.lang === 'ar' || (window.__athar2 && window.__athar2.S && window.__athar2.S.lang === 'ar'));
  const t = (ar, en) => isAr() ? ar : en;

  function routeName() {
    const h = (location.hash || '').replace(/^#/, '').split('?')[0].split('/')[0].trim();
    return h || 'today';
  }
  function isLabeled() {
    try { return localStorage.getItem('athar.sb.labeled') === '1'; } catch (_) { return false; }
  }
  function setLabeled(on) {
    try { localStorage.setItem('athar.sb.labeled', on ? '1' : '0'); } catch (_) {}
  }

  let panelOpen = false;
  let lastTrigger = null;

  const scrim = document.createElement('div');
  scrim.className = 'sb-scrim';
  scrim.setAttribute('data-sb-scrim', '');
  scrim.setAttribute('aria-hidden', 'true');

  const panel = document.createElement('aside');
  panel.id = 'athar-sb-pilot';
  panel.className = 'sb-panel';
  panel.setAttribute('data-sb-pilot', '');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-hidden', 'true');
  panel.inert = true;

  const trig = document.createElement('button');
  trig.type = 'button';
  trig.className = 'sb-trigger';
  trig.setAttribute('data-sb-trigger', '');
  trig.setAttribute('aria-haspopup', 'dialog');
  trig.setAttribute('aria-controls', 'athar-sb-pilot');
  trig.setAttribute('aria-expanded', 'false');
  trig.textContent = '⋮';

  document.body.appendChild(scrim);
  document.body.appendChild(panel);
  document.body.appendChild(trig);

  function goSafe(r, p) {
    closePanel(false);
    if (window.__athar2 && typeof window.__athar2.go === 'function') window.__athar2.go(r, p || {});
    else location.hash = '#' + r;
  }

  function titleForRoute(r) {
    if (r === 'today') return t('اليوم', 'Today');
    if (r === 'quran') return t('القرآن الكريم', 'Qur’an');
    if (/^(reader|printed|spread|majeed|tayiba)$/.test(r)) return t('المصحف', 'Mushaf');
    if (/^(prayers|salah|qibla|ramadan|zakat|timetable)$/.test(r)) return t('الصلاة', 'Prayers');
    if (r === 'athar') return t('أثر', 'Athar');
    if (r === 'adhkar') return t('الأذكار', 'Adhkar');
    if (/^(dhikr|tasbih|gbeads)$/.test(r)) return t('المسبحة', 'Misbaha');
    if (/^(khatmah|gkhatmah|khplans)$/.test(r)) return t('الختمة', 'Khatmah');
    if (r === 'sanad') return t('سند', 'SANAD');
    if (/^(riyad|profile|studio|dawah)$/.test(r)) return t('رياض المسلم', 'Riyad al-Muslim');
    if (r === 'more') return t('المزيد', 'More');
    if (/^(hadith|library)$/.test(r)) return t('الحديث والمكتبة', 'Hadith & Library');
    if (r === 'qiraat') return t('القراءات (مسودة)', 'Qira’at (Draft)');
    if (r === 'settings') return t('الإعدادات', 'Settings');
    return r;
  }

  function groupsFor(r) {
    if (r === 'today') {
      return {
        title: titleForRoute(r),
        sub: t('مختصرات اليوم', 'Today actions'),
        groups: [
          { id: 'now', lbl: t('الآن', 'Do now'), items: [
            ['prayers', t('الصلاة', 'Prayer'), '🕌'],
            ['reader', t('الورد والقرآن', 'Wird & Qur’an'), '📖'],
            ['adhkar', t('الأذكار', 'Adhkar'), '🌙', { c: 0 }],
            ['more', t('المزيد', 'More'), '⋯']
          ]},
          { id: 'deeper', lbl: t('أعمق', 'Go deeper'), items: [
            ['khatmah', t('الختمة', 'Khatmah'), '✓'],
            ['gkhatmah', t('ختمة جماعية', 'Group Khatmah'), '👥'],
            ['ramadan', t('رمضان (N1)', 'Ramadan (N1)'), '☪'],
            ['family', t('كبار السن', 'Elder mode'), '♥'],
            ['sanad', t('سند', 'SANAD'), '✦']
          ]},
          { id: 'settings', lbl: t('إعدادات الصفحة', 'This page'), items: [
            ['settings', t('المدينة والصلاة', 'City & prayer'), '⚙', { sec: 'read' }],
            ['reminders', t('تذكير الورد', 'Wird reminder'), '🔔'],
            ['settings', t('كل الإعدادات', 'All settings'), '→', {}]
          ]}
        ],
        foot: t('المحتوى الشرعي مسودة. الطقس: Open-Meteo.', 'Religious content draft. Weather: Open-Meteo.')
      };
    }
    if (r === 'quran') {
      return {
        title: titleForRoute(r),
        sub: t('قراءة · دراسة · صوت', 'Read · Study · Audio'),
        groups: [
          { id: 'read', lbl: t('القراءة', 'READ'), items: [
            ['reader', t('متابعة القراءة', 'Continue reading'), '📖'],
            ['quran', t('فهرس السور', 'Surah index'), '📑', { tab: 'surah' }],
            ['quran', t('الأجزاء والأحزاب', 'Juz / Hizb'), '🗂', { tab: 'juz' }],
            ['search', t('بحث القرآن', 'Search Qur’an'), '🔎']
          ]},
          { id: 'study', lbl: t('الدراسة', 'STUDY'), items: [
            ['fawasil', t('العلامات والفواصل', 'Bookmarks · Fawasil'), '🔖'],
            ['khatmah', t('الختمة', 'Khatmah'), '✓'],
            ['hifzcomp', t('الحفظ', 'Hifz'), '🧠'],
            ['qtafsir', t('التفسير والترجمة', 'Tafsir · Translation'), '📜']
          ]},
          { id: 'audio', lbl: t('الصوت والمزيد', 'AUDIO + MORE'), items: [
            ['audio', t('القرّاء والصوت', 'Reciters · Audio'), '🎧'],
            ['qiraat', t('القراءات (مسودة)', 'Qira’at (Draft)'), '📚'],
            ['downloads', t('التنزيلات', 'Downloads'), '⬇'],
            ['readprefs', t('إعدادات القرآن', 'Qur’an settings'), '⚙']
          ]}
        ],
        foot: t('نص القرآن: تنزيل (CC BY 3.0). القراءات مسودة.', 'Qur’an: Tanzil (CC BY 3.0). Qira’at draft.')
      };
    }
    if (/^(reader|printed|spread|majeed|tayiba)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('صفحة · آية · استماع', 'Page · Ayah · Listen'),
        groups: [
          { id: 'page', lbl: t('الصفحة', 'PAGE'), items: [
            ['search', t('انتقال لصفحة/آية', 'Go to page / ayah'), '🔎'],
            ['spread', t('مفرد · مزدوج', 'Single · Spread'), '🕮'],
            ['readprefs', t('تكبير · ملاءمة', 'Zoom · Fit page'), '⤢'],
            ['settings', t('ليلي · المظهر', 'Night · Theme'), '☾', { sec: 'look' }]
          ]},
          { id: 'ayah', lbl: t('الآية', 'AYAH'), items: [
            ['fawasil', t('فاصل الآية', 'Bookmark ribbon'), '🔖'],
            ['notes', t('تظليل وملاحظة', 'Highlight'), '✎'],
            ['qtafsir', t('تفسير الآية', 'Tafsir of ayah'), '📜'],
            ['wbw', t('ترجمة وكلمة بكلمة', 'Translation · Word tap'), 'Aa']
          ]},
          { id: 'listen', lbl: t('استماع ومشاركة', 'LISTEN + SHARE'), items: [
            ['audio', t('تشغيل وتكرار', 'Play · Repeat ayah'), '▶'],
            ['audio', t('القارئ', 'Reciter'), '🎧'],
            ['studio', t('مشاركة ونسخ', 'Share · Copy ayah'), '▣'],
            ['qiraat', t('القراءات (مسودة)', 'Qira’at (Draft)'), '📚']
          ]}
        ],
        foot: t('اضغط مطوّلًا على العنوان لإظهار الأسماء. القراءات مسودة.', 'Hold header for labels. Qira’at draft.')
      };
    }
    return {
      title: titleForRoute(r),
      sub: t('تنقّل سريع', 'Quick navigation'),
      groups: [
        { id: 'now', lbl: t('الآن', 'Do now'), items: [
          ['today', t('اليوم', 'Today'), '🏠'],
          ['quran', t('القرآن', 'Qur’an'), '📖'],
          ['prayers', t('الصلاة', 'Prayers'), '🕌'],
          ['adhkar', t('الأذكار', 'Adhkar'), '🌙', { c: 0 }],
          ['more', t('المزيد', 'More'), '⋯']
        ]},
        { id: 'deeper', lbl: t('أعمق', 'Go deeper'), items: [
          ['khatmah', t('الختمة', 'Khatmah'), '✓'],
          ['hadith', t('الحديث', 'Hadith'), '📚'],
          ['riyad', t('رياض المسلم', 'Riyad'), '🌿'],
          ['sanad', t('سند', 'SANAD'), '✦']
        ]},
        { id: 'settings', lbl: t('الإعدادات', 'Settings'), items: [
          ['settings', t('الإعدادات', 'Settings'), '⚙', {}]
        ]}
      ],
      foot: t('محلي بالكامل. القراءات مسودة.', 'Local-first. Qira’at draft awaiting review.')
    };
  }

  function renderPanel() {
    const r = routeName();
    const cfg = groupsFor(r);
    const labeled = isLabeled();
    trig.setAttribute('aria-label', t('فتح القائمة', 'Open menu'));
    trig.setAttribute('aria-expanded', String(panelOpen));
    panel.setAttribute('aria-label', cfg.title);
    panel.setAttribute('aria-hidden', String(!panelOpen));
    panel.inert = !panelOpen;
    panel.classList.toggle('open', panelOpen);
    panel.classList.toggle('sb-icon-min', !labeled);
    scrim.classList.toggle('open', panelOpen);

    const mkBtn = ([rt, lbl, icn, p]) =>
      `<button type="button" class="sb-item" data-sb-go="${rt}" data-sb-p='${p ? JSON.stringify(p) : ''}' title="${lbl}" aria-label="${lbl}"><span class="sb-item-lbl">${lbl}</span><span aria-hidden="true">${icn}</span></button>`;

    panel.innerHTML = `
      <div class="sb-head" data-sb-head title="${t('اضغط مطوّلًا لتبديل الأسماء', 'Hold header for labels')}">
        <div style="min-width:0"><b>${cfg.title}</b><span class="sb-sub">${cfg.sub}</span></div>
        <button type="button" class="sb-x" data-sb-close aria-label="${t('إغلاق القائمة', 'Close menu')}">×</button>
      </div>
      <div class="sb-hint">${t('اضغط مطوّلًا على العنوان لإظهار/إخفاء الأسماء', 'Hold header for labels')}</div>
      <div class="sb-body">
        ${cfg.groups.map(g => `<div data-sb-group="${g.id}"><div class="sb-group-lbl">${g.lbl} (<span class="sb-num">${g.items.length}</span>)</div><div class="sb-list">${g.items.map(mkBtn).join('')}</div></div>`).join('')}
      </div>
      <div class="sb-foot">${cfg.foot}</div>
    `;

    // Long-press header toggles icon-minimal vs labelled mode
    const hd = panel.querySelector('[data-sb-head]');
    if (hd) {
      let lp = null;
      hd.onpointerdown = e => {
        if (e.target.closest('[data-sb-close]')) return;
        lp = setTimeout(() => { setLabeled(!isLabeled()); renderPanel(); }, 450);
      };
      const clr = () => { if (lp) { clearTimeout(lp); lp = null; } };
      hd.onpointerup = clr;
      hd.onpointercancel = clr;
      hd.onpointerleave = clr;
    }

    panel.querySelectorAll('[data-sb-go]').forEach(b => {
      let lp = null, suppressClick = false;
      b.onpointerdown = () => {
        suppressClick = false;
        lp = setTimeout(() => {
          suppressClick = true;
          const lbl = b.getAttribute('aria-label') || b.getAttribute('title') || '';
          const tip = document.getElementById('toast');
          if (tip && lbl) { tip.textContent = lbl; tip.classList.add('on'); setTimeout(() => tip.classList.remove('on'), 1800); }
        }, 420);
      };
      const clr = () => { if (lp) { clearTimeout(lp); lp = null; } };
      b.onpointerup = clr;
      b.onpointercancel = clr;
      b.onpointerleave = clr;
      b.onclick = e => {
        if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
        let pp = {};
        try { pp = b.dataset.sbP ? JSON.parse(b.dataset.sbP) : {}; } catch (_) {}
        goSafe(b.dataset.sbGo, pp);
      };
    });
    const cl = panel.querySelector('[data-sb-close]');
    if (cl) cl.onclick = () => closePanel(true);
  }

  function openPanel() {
    lastTrigger = trig;
    panelOpen = true;
    renderPanel();
    const first = panel.querySelector('button');
    if (first) first.focus({ preventScroll: true });
  }

  function closePanel(restoreFocus = true) {
    if (!panelOpen) return;
    panelOpen = false;
    renderPanel();
    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  trig.onclick = e => {
    e.stopPropagation();
    if (panelOpen) closePanel(true);
    else openPanel();
  };

  const swallowOutside = e => {
    if (!panelOpen) return;
    e.preventDefault();
    e.stopPropagation();
    closePanel(true);
  };
  scrim.addEventListener('pointerdown', swallowOutside);
  scrim.addEventListener('click', swallowOutside);

  window.addEventListener('keydown', e => {
    if (!panelOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); closePanel(true); return; }
    if (e.key === 'Tab') {
      const f = [...panel.querySelectorAll('button:not([disabled]), a[href]')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', () => {
    if (panelOpen) closePanel(false);
    renderPanel();
  });

  window.__atharSidebar = { sync: renderPanel, open: openPanel, close: closePanel, isOpen: () => panelOpen };
  setTimeout(renderPanel, 200);
})();
