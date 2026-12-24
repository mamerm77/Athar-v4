/* Brief 168: Corner-bar glass rules, Quran decongestion, per-page tailored glass groups — ALL pages, hidden by default */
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
            ['hifzstudio', t('التسميع والحفظ', 'Tasmee’ · Hifz'), '🧠'],
            ['review', t('المراجعة', 'Review'), '↺'],
            ['mistakes', t('الأخطاء', 'Mistakes'), '⚑'],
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
    if (/^(prayers|salah|qibla|ramadan|zakat|timetable)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('مواقيت · قبلة · رمضان', 'Times · Qibla · Ramadan'),
        groups: [
          { id: 'core', lbl: t('الصلاة', 'PRAYER'), items: [
            ['prayers', t('المواقيت', 'Times'), '🕌'],
            ['qibla', t('القبلة', 'Qibla'), '🧭'],
            ['timetable', t('الجدول الشهري', 'Method · Timetable'), '📅'],
            ['reminders', t('التنبيهات', 'Notifications'), '🔔']
          ]},
          { id: 'more', lbl: t('عبادة ومرافق', 'PRACTICE'), items: [
            ['wudu', t('الوضوء', 'Wudu'), '💧'],
            ['masjids', t('المساجد', 'Masjid'), '📍'],
            ['ramadan', t('رمضان (N1)', 'Ramadan (N1)'), '☪'],
            ['settings', t('إعدادات الصلاة', 'Settings'), '⚙', { sec: 'read' }]
          ]}
        ],
        foot: t('المواقيت محلية. الموقع يُستخدم عند الطلب فقط.', 'Local calculation. Location used on request.')
      };
    }
    if (/^(athar|dhikr|tasbih|gbeads)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('تسبيح · ذكر · دعاء', 'Tasbih · Dhikr · Dua'),
        groups: [
          { id: 'counter', lbl: t('المسبحة', 'MISBAHA'), items: [
            ['athar', t('المسبحة', 'Type · Shape'), '📿'],
            ['tasbih', t('الهدف', 'Target'), '◎'],
            ['settings', t('الصوت والاهتزاز', 'Sound · Vibration'), '🔊', { sec: 'look' }],
            ['gbeads', t('تسبيح جماعي (مقيّد)', 'Group beads (gated)'), '👥']
          ]},
          { id: 'dhikr', lbl: t('الأذكار والسجل', 'DHIKR + HISTORY'), items: [
            ['dhikr', t('اختيار الذكر', 'Dhikr'), '🌙'],
            ['adhkar', t('الأذكار', 'Adhkar'), '📖', { c: 0 }],
            ['dua', t('الأدعية', 'Dua'), '🤲'],
            ['history', t('السجل والتراجع', 'History · Reset/Undo'), '↺']
          ]}
        ],
        foot: t('العدّ محلي بالكامل مع حفظ تلقائي.', 'Counting is local-first and auto-saved.')
      };
    }
    if (/^(riyad|profile|studio|dawah)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('مجتمع (المشاركة العامة مقيّدة)', 'Community (public gated)'),
        groups: [
          { id: 'feed', lbl: t('الرياض', 'FEED'), items: [
            ['riyad', t('الخلاصة', 'Feed'), '🌿'],
            ['studio', t('إنشاء بطاقة', 'Create'), '✎'],
            ['riyad', t('القنوات (مقيّد)', 'Channels (gated)'), '📺', { tab: 'channels' }],
            ['dawah', t('الدعوة (مقيّد)', 'Dawah (gated)'), '✦']
          ]},
          { id: 'social', lbl: t('الحلقات والمحفوظات', 'CIRCLES + SAVED'), items: [
            ['gkhatmah', t('حلقات (مقيّد)', 'Circles (gated)'), '👥'],
            ['studio', t('مشاركة', 'Share'), '↗'],
            ['profile', t('المحفوظات', 'Saved'), '🔖'],
            ['settings', t('إعدادات الرياض', 'Settings'), '⚙', {}]
          ]}
        ],
        foot: t('النشر العام والوسائط مقيّدة حتى تفعيل الخادم.', 'Public posting gated; no fake counts.')
      };
    }
    if (/^(more|hadith|library)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('المكتبة · التعلّم · الأدوات', 'Library · Learn · Tools'),
        groups: [
          { id: 'lib', lbl: t('المكتبة والتعلّم', 'LIBRARY + LEARN'), items: [
            ['library', t('المكتبة', 'Library'), '📚'],
            ['hadith', t('الحديث', 'Hadith'), '📜'],
            ['learn', t('التعلّم', 'Learn'), '🎓'],
            ['kids', t('الأطفال', 'Kids'), '☆'],
            ['family', t('الأسرة وكبار السن', 'Family'), '♥']
          ]},
          { id: 'tools', lbl: t('الأدوات والنظام', 'TOOLS + SYSTEM'), items: [
            ['widgets', t('الودجات', 'Widgets'), '▣'],
            ['ocr', t('المسح الضوئي (OCR)', 'OCR'), '⌁'],
            ['trace', t('التتبّع والخط', 'Trace'), '✎'],
            ['settings', t('اللغة', 'Language'), '🌐', { sec: 'lang' }],
            ['about', t('حول ومساعدة', 'About · Help'), 'ℹ']
          ]}
        ],
        foot: t('المحتوى الشرعي مسودة. لا توجد إعلانات أو اشتراكات.', 'Sacred content free. No ads/paywalls.')
      };
    }
    if (r === 'adhkar') {
      return {
        title: titleForRoute(r),
        sub: t('صباح · مساء · حصن المسلم', 'Morning · Evening · Hisn'),
        groups: [
          { id: 'sets', lbl: t('الأذكار', 'ADHKAR'), items: [
            ['adhkar', t('أذكار الصباح', 'Morning'), '☀', { c: 0 }],
            ['adhkar', t('أذكار المساء', 'Evening'), '🌙', { c: 1 }],
            ['adhkar', t('حصن المسلم', 'Hisn'), '📖', { c: 2 }],
            ['dua', t('الأدعية', 'Dua'), '🤲']
          ]},
          { id: 'tools', lbl: t('أدوات', 'TOOLS'), items: [
            ['athar', t('المسبحة', 'Counter'), '📿'],
            ['settings', t('إعدادات الأذكار', 'Settings'), '⚙', {}]
          ]}
        ],
        foot: t('الأذكار محلية بالكامل. القراءات مسودة.', 'Local-first adhkar.')
      };
    }
    if (/^(khatmah|gkhatmah|khplans)$/.test(r)) {
      return {
        title: titleForRoute(r),
        sub: t('تقدّم · متابعة · خطة', 'Progress · Continue · Plan'),
        groups: [
          { id: 'main', lbl: t('الختمة', 'KHATMAH'), items: [
            ['khatmah', t('التقدّم', 'Progress'), '✓'],
            ['reader', t('متابعة الورد', 'Continue'), '📖'],
            ['khplans', t('الخطة', 'Plan'), '📅']
          ]},
          { id: 'hist', lbl: t('السجل والمجموعة', 'HISTORY + GROUP'), items: [
            ['khatmah', t('تراجع', 'Undo'), '↺', { act: 'undo' }],
            ['history', t('السجل', 'History'), '🗂'],
            ['gkhatmah', t('ختمة جماعية (مقيّد)', 'Group (gated)'), '👥']
          ]}
        ],
        foot: t('حفظ محلي مع حماية من النقر المزدوج.', 'Local progress with double-tap guard.')
      };
    }
    if (r === 'sanad') {
      return {
        title: titleForRoute(r),
        sub: t('مساعد ملاحة محلي (لا فتوى)', 'Local navigation helper (no fatwa)'),
        groups: [
          { id: 'sanad', lbl: t('سند', 'SANAD'), items: [
            ['sanad', t('اسأل سند', 'Ask'), '✦'],
            ['sanad', t('النيات والأوامر', 'Intents'), '⌘', { tab: 'intents' }],
            ['search', t('بحث الآيات', 'Ayah lookup'), '🔎'],
            ['settings', t('الإعدادات', 'Settings'), '⚙', {}]
          ]}
        ],
        foot: t('لا فتوى، لا إجازة، لا تقييم، لا استماع دائم.', 'No fatwa, no ijaza, no scoring, no always-listening.')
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
