/* Brief 172: Arwa-uploaded 3D icons wired (icons3d/, emoji fallback). Brief 169: Canonical 1-20 Order + Scrolling Glass Rail + Full-Screen Quick Tools Dashboard (43-icon inventory) */
(function () {
  const isAr = () => (document.documentElement.lang === 'ar' || (window.__athar2 && window.__athar2.S && window.__athar2.S.lang === 'ar'));
  const t = (ar, en) => isAr() ? ar : en;
  const icoHtml = (icon, icn) => icon
    ? `<img class="ico3d" src="icons3d/${icon}" alt="" loading="lazy" decoding="async" data-fb="${icn || ''}">`
    : (icn || '');

  function routeName() {
    const h = (location.hash || '').replace(/^#/, '').split('?')[0].split('/')[0].trim();
    return h || 'today';
  }
  const SB_MODE_KEY = 'athar.sb.labeled.v2';
  function isLabeled() {
    try {
      const v = localStorage.getItem(SB_MODE_KEY);
      if (v === '0') return false;
      if (v === '1') return true;
      return true; // Brief 170: default name-next labelled mode (42vw, cap 380px), supersedes icon-default
    } catch (_) { return true; }
  }
  function setLabeled(on) {
    try {
      localStorage.setItem(SB_MODE_KEY, on ? '1' : '0');
      localStorage.setItem('athar.sb.labeled', on ? '1' : '0');
    } catch (_) {}
  }

  // ===== SINGLE SOURCE OF TRUTH: CANONICAL ORDER 1-20 =====
  const CANONICAL_20 = [
    { order: 1,  id: 'quran',    route: 'quran',      ar: 'القرآن',           en: 'Quran',             icn: '📖', icon: 'icon-quran-3d.webp',            cat: 'quran',     syn: 'quran koran المصحف القرآن السور' },
    { order: 2,  id: 'prayers',  route: 'prayers',    ar: 'الصلاة',           en: 'Prayers',           icn: '🕌', icon: 'icon-prayers-3d.webp',          cat: 'prayer',    syn: 'prayer salah adhan times صلاة أذان مواقيت' },
    { order: 3,  id: 'adhkar',   route: 'adhkar',     ar: 'الأذكار',          en: 'Adhkar',            icn: '🌙', icon: 'icon-adhkar-3d.webp',           cat: 'daily',     syn: 'adhkar azkar morning evening أذكار صباح مساء', p: { c: 0 } },
    { order: 4,  id: 'qibla',    route: 'qibla',      ar: 'القبلة',           en: 'Qibla',             icn: '🧭', icon: 'icon-qibla-3d.webp',            cat: 'prayer',    syn: 'qibla compass kaaba قبلة بوصلة كعبة' },
    { order: 5,  id: 'tasbih',   route: 'athar',      ar: 'التسبيح',          en: 'Tasbih',            icn: '📿', icon: 'icon-tasbih-3d.webp',           cat: 'daily',     syn: 'tasbih misbaha counter beads تسبيح مسبحة عداد' },
    { order: 6,  id: 'dua',      route: 'moods',      ar: 'الدعاء والحصن',    en: 'Dua / Hisn',        icn: '🤲', icon: 'icon-dua-hisn-3d.webp',         cat: 'daily',     syn: 'dua hisn fortress supplication دعاء حصن المسلم' },
    { order: 7,  id: 'khatmah',  route: 'khatmah',    ar: 'الختمة والورد',    en: 'Khatmah / Wird',    icn: '✓',  icon: 'icon-khatmah-3d.webp',          cat: 'quran',     syn: 'khatmah wird plan ختمة ورد خطة' },
    { order: 8,  id: 'hifz',     route: 'hifzstudio', ar: 'الحفظ والتسميع',   en: 'Hifz',              icn: '🧠', icon: 'icon-hifz-3d.webp',             cat: 'quran',     syn: 'hifz memorize tasmee حفظ تسميع مراجعة' },
    { order: 9,  id: 'listen',   route: 'audio',      ar: 'الاستماع',         en: 'Listen',            icn: '🎧', icon: 'icon-listen-3d.webp',           cat: 'quran',     syn: 'listen audio reciter mp3 استماع صوت قارئ' },
    { order: 10, id: 'mushaf',   route: 'reader',     ar: 'المصحف',           en: 'Mushaf',            icn: '🕮', icon: 'icon-mushaf-3d.webp',           cat: 'quran',     syn: 'mushaf reader page مصحف قراءة صفحة' },
    { order: 11, id: 'calendar', route: 'timetable',  ar: 'التقويم الهجري',   en: 'Calendar / Hijri',  icn: '📅', icon: 'icon-calendar-hijri-3d.webp',   cat: 'prayer',    syn: 'calendar hijri timetable تقويم هجري جدول' },
    { order: 12, id: 'mosques',  route: 'halal',      p: { kind: 'mosque' }, ar: 'المساجد',          en: 'Mosques',           icn: '📍', icon: 'icon-mosques-3d.webp',          cat: 'prayer',    syn: 'mosque masjid nearby مساجد مسجد قريب' },
    { order: 13, id: 'ramadan',  route: 'ramadan',    ar: 'رمضان',            en: 'Ramadan',           icn: '☪',  icon: 'icon-ramadan-3d.webp',          cat: 'prayer',    syn: 'ramadan fasting suhoor iftar رمضان صيام' },
    { order: 14, id: 'zakat',    route: 'zakat',      ar: 'الزكاة والعطاء',   en: 'Zakat / Giving',    icn: '💠', icon: 'icon-zakat-3d.webp',            cat: 'prayer',    syn: 'zakat giving charity sadaqah زكاة صدقة عطاء' },
    { order: 15, id: 'library',  route: 'library',    ar: 'المكتبة',          en: 'Library',           icn: '📚', icon: 'icon-library-3d.webp',          cat: 'learn',     syn: 'library books مكتبة كتب' },
    { order: 16, id: 'hadith',   route: 'hadith',     ar: 'الحديث',           en: 'Hadith',            icn: '📜', icon: 'icon-hadith-3d.webp',           cat: 'learn',     syn: 'hadith sunnah bukhari حديث سنة بخاري' },
    { order: 17, id: 'riyad',    route: 'riyad',      ar: 'رياض المسلم',      en: 'Riyad',             icn: '🌿', icon: 'icon-riyad-3d.webp',            cat: 'community', syn: 'riyad community social رياض المسلم مجتمع', badge: 'gated' },
    { order: 18, id: 'sanad',    route: 'sanad',      ar: 'سند والدليل',      en: 'SANAD / Guide',     icn: '✦',  icon: 'icon-guide-sanad-3d.webp',      cat: 'learn',     syn: 'sanad guide assistant help سند دليل مساعد' },
    { order: 19, id: 'widgets',  route: 'widgets',    ar: 'الودجات والتنزيلات', en: 'Widgets / Downloads', icn: '▣', icon: 'icon-downloads-storage-3d.webp', cat: 'tools',     syn: 'widgets downloads offline ودجات تنزيلات أوفلاين' },
    { order: 20, id: 'settings', route: 'settings',   ar: 'الإعدادات',        en: 'Settings',          icn: '⚙',  icon: 'icon-settings-3d.webp',         cat: 'tools',     syn: 'settings language theme إعدادات لغة مظهر' }
  ];

  // Additional tools completing the 36-tool + 1-entry + 6-UI = 43 distinct data-icon inventory
  const EXTRA_TOOLS = [
    // Quran & Hifz extras (4 -> total 10 with quran,mushaf,khatmah,hifz,listen,tafsir,translation,qiraat,fawasil,ocr-align)
    { id: 'tafsir',      route: 'qtafsir',   ar: 'التفسير',           en: 'Tafsir',           icn: '📜', icon: 'icon-tafsir-3d.webp',            cat: 'quran',     sec: 'quran',     syn: 'tafsir meaning تفسير معنى' },
    { id: 'translation', route: 'wbw',       ar: 'الترجمة والكلمات',   en: 'Translation',      icn: '🌐', icon: 'icon-translation-3d.webp',       cat: 'quran',     sec: 'quran',     syn: 'translation word by word ترجمة كلمة' },
    { id: 'qiraat',      route: 'qiraat',    ar: 'القراءات (مسودة)',  en: 'Qira’at (Draft)',  icn: '📚', icon: 'icon-qiraat-3d.webp',            cat: 'quran',     sec: 'quran',     syn: 'qiraat riwaya warsh قراءات رواية ورش', badge: 'draft' },
    { id: 'fawasil',     route: 'fawasil',   ar: 'الفواصل والعلامات', en: 'Fawasil',          icn: '🔖', icon: 'icon-fawasil-3d.webp',           cat: 'quran',     sec: 'quran',     syn: 'fawasil bookmark ribbon فواصل علامة' },
    { id: 'ocr-align',   route: 'qalign',    ar: 'المسح الضوئي OCR',  en: 'OCR Align',        icn: '⌁',  icon: 'icon-ocr-align-3d.webp',         cat: 'tools',     sec: 'quran',     syn: 'ocr scan align مسح ضوئي' },
    // Prayer & Daily extra (1 -> giving)
    { id: 'giving',      route: 'zakat',     ar: 'العطاء والصدقة',    en: 'Giving',           icn: '💚', icon: 'icon-giving-3d.webp',            cat: 'prayer',    sec: 'prayer',    syn: 'giving charity sadaqah عطاء صدقة', p: { tab: 'giving' } },
    // Learn extras (5 -> seerah,tajweed,arabic,kids,trace-writing)
    { id: 'seerah',        route: 'library', ar: 'السيرة النبوية',    en: 'Seerah',           icn: '🌙', icon: 'icon-seerah-3d.webp',            cat: 'learn',     sec: 'learn',     syn: 'seerah biography سيرة نبوية', p: { tab: 'seerah' } },
    { id: 'tajweed',       route: 'tajweed', ar: 'التجويد',           en: 'Tajweed',          icn: '🎶', icon: 'icon-tajweed-3d.webp',           cat: 'learn',     sec: 'learn',     syn: 'tajweed rules تجويد أحكام' },
    { id: 'arabic',        route: 'qaida',   ar: 'العربية',           en: 'Arabic',           icn: 'ع',  icon: 'icon-arabic-3d.webp',            cat: 'learn',     sec: 'learn',     syn: 'arabic language عربية', p: { tab: 'arabic' } },
    { id: 'kids',          route: 'kids',    ar: 'الأطفال',           en: 'Kids',             icn: '☆',  icon: 'icon-kids-3d.webp',              cat: 'learn',     sec: 'learn',     syn: 'kids children qaida أطفال قاعدة' },
    { id: 'trace-writing', route: 'trace',   ar: 'التتبّع والخط',     en: 'Trace Writing',    icn: '✎',  icon: 'icon-trace-writing-3d.webp',     cat: 'learn',     sec: 'learn',     syn: 'trace writing calligraphy تتبع خط' },
    // Life & Community extras (5 -> dawah,channels,family-elder,group-khatmah,downloads-storage)
    { id: 'dawah',             route: 'dawah',     ar: 'الدعوة والتعريف',      en: 'Dawah',      icn: '✦',  icon: 'icon-dawah-3d.webp',             cat: 'community', sec: 'community', syn: 'dawah share دعوة', badge: 'gated' },
    { id: 'channels',          route: 'riyad',     ar: 'القنوات (قريبًا)',     en: 'Channels (soon)',   icn: '📺', icon: 'icon-channels-3d.webp',          cat: 'community', sec: 'community', syn: 'channels video قنوات', badge: 'gated', p: { tab: 'channels' } },
    { id: 'family-elder',      route: 'family',    ar: 'الأسرة وكبار السن',   en: 'Family / Elder',     icn: '♥',  icon: 'icon-family-elder-3d.webp',      cat: 'community', sec: 'community', syn: 'family elder large أسرة كبار السن' },
    { id: 'group-khatmah',     route: 'gkhatmah',  ar: 'ختمة جماعية', en: 'Group Khatmah',      icn: '👥', icon: 'icon-group-khatmah-3d.webp',     cat: 'community', sec: 'community', syn: 'group khatmah circles ختمة جماعية', badge: 'gated' },
    { id: 'downloads-storage', route: 'downloads', ar: 'التنزيلات والتخزين',  en: 'Downloads',          icn: '⬇',  icon: 'icon-downloads-storage-3d.webp', cat: 'tools',     sec: 'tools',     syn: 'downloads storage offline تنزيلات تخزين' }
  ];

  const UI_ICONS = [
    { id: 'ui-search',    icon: 'icon-search-3d.webp',         ar: 'بحث',     en: 'Search',    icn: '🔎' },
    { id: 'ui-favourite', icon: 'icon-favourite-star-3d.webp', ar: 'مفضّلة',  en: 'Favourite', icn: '★' },
    { id: 'ui-recent',    icon: 'icon-recent-clock-3d.webp',   ar: 'الأخيرة', en: 'Recent',    icn: '↺' },
    { id: 'ui-pin',       icon: 'icon-pin-3d.webp',            ar: 'تثبيت',   en: 'Pin',       icn: '📌' },
    { id: 'ui-3dot',      icon: 'icon-3dot-menu-3d.webp',      ar: 'قائمة',   en: 'Menu',      icn: '⋮' },
    { id: 'ui-back',      icon: 'icon-back-3d.webp',           ar: 'رجوع',    en: 'Back',      icn: '←' }
  ];

  // Brief 184b: Living Tree complete route registry (145 orphan routes mapped, orphan=0)
  const LIVING_TREE_EXTRAS = [
    { id: 'askq', route: 'askq', ar: 'Askq', en: 'Askq', icn: '•', cat: 'quran', sec: 'quran', syn: 'askq askq', treeOnly: true },
    { id: 'compare', route: 'compare', ar: 'Compare', en: 'Compare', icn: '•', cat: 'quran', sec: 'quran', syn: 'compare compare', treeOnly: true },
    { id: 'fawasil', route: 'fawasil', ar: 'Fawasil', en: 'Fawasil', icn: '•', cat: 'quran', sec: 'quran', syn: 'fawasil fawasil', treeOnly: true },
    { id: 'find', route: 'find', ar: 'Find', en: 'Find', icn: '•', cat: 'quran', sec: 'quran', syn: 'find find', treeOnly: true },
    { id: 'hifzcomp', route: 'hifzcomp', ar: 'Hifzcomp', en: 'Hifzcomp', icn: '•', cat: 'quran', sec: 'quran', syn: 'hifzcomp hifzcomp', treeOnly: true },
    { id: 'itafsir', route: 'itafsir', ar: 'Itafsir', en: 'Itafsir', icn: '•', cat: 'quran', sec: 'quran', syn: 'itafsir itafsir', treeOnly: true },
    { id: 'learnq', route: 'learnq', ar: 'Learnq', en: 'Learnq', icn: '•', cat: 'quran', sec: 'quran', syn: 'learnq learnq', treeOnly: true },
    { id: 'majeed', route: 'majeed', ar: 'Majeed', en: 'Majeed', icn: '•', cat: 'quran', sec: 'quran', syn: 'majeed majeed', treeOnly: true },
    { id: 'mistakes', route: 'mistakes', ar: 'Mistakes', en: 'Mistakes', icn: '•', cat: 'quran', sec: 'quran', syn: 'mistakes mistakes', treeOnly: true },
    { id: 'notes', route: 'notes', ar: 'Notes', en: 'Notes', icn: '•', cat: 'quran', sec: 'quran', syn: 'notes notes', treeOnly: true },
    { id: 'plan', route: 'plan', ar: 'Plan', en: 'Plan', icn: '•', cat: 'quran', sec: 'quran', syn: 'plan plan', treeOnly: true },
    { id: 'playlist', route: 'playlist', ar: 'Playlist', en: 'Playlist', icn: '•', cat: 'quran', sec: 'quran', syn: 'playlist playlist', treeOnly: true },
    { id: 'printed', route: 'printed', ar: 'Printed', en: 'Printed', icn: '•', cat: 'quran', sec: 'quran', syn: 'printed printed', treeOnly: true },
    { id: 'qbm', route: 'qbm', ar: 'Qbm', en: 'Qbm', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbm qbm', treeOnly: true },
    { id: 'qbook', route: 'qbook', ar: 'Qbook', en: 'Qbook', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbook qbook', treeOnly: true },
    { id: 'qcmp', route: 'qcmp', ar: 'Qcmp', en: 'Qcmp', icn: '•', cat: 'quran', sec: 'quran', syn: 'qcmp qcmp', treeOnly: true },
    { id: 'qconv', route: 'qconv', ar: 'Qconv', en: 'Qconv', icn: '•', cat: 'quran', sec: 'quran', syn: 'qconv qconv', treeOnly: true },
    { id: 'qdiff', route: 'qdiff', ar: 'Qdiff', en: 'Qdiff', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdiff qdiff', treeOnly: true },
    { id: 'qdrill', route: 'qdrill', ar: 'Qdrill', en: 'Qdrill', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdrill qdrill', treeOnly: true },
    { id: 'qfind', route: 'qfind', ar: 'Qfind', en: 'Qfind', icn: '•', cat: 'quran', sec: 'quran', syn: 'qfind qfind', treeOnly: true },
    { id: 'qimam', route: 'qimam', ar: 'Qimam', en: 'Qimam', icn: '•', cat: 'quran', sec: 'quran', syn: 'qimam qimam', treeOnly: true },
    { id: 'qlex', route: 'qlex', ar: 'Qlex', en: 'Qlex', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlex qlex', treeOnly: true },
    { id: 'qlib', route: 'qlib', ar: 'Qlib', en: 'Qlib', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlib qlib', treeOnly: true },
    { id: 'qlisten', route: 'qlisten', ar: 'Qlisten', en: 'Qlisten', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlisten qlisten', treeOnly: true },
    { id: 'qmatn', route: 'qmatn', ar: 'Qmatn', en: 'Qmatn', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmatn qmatn', treeOnly: true },
    { id: 'qmushafs', route: 'qmushafs', ar: 'Qmushafs', en: 'Qmushafs', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmushafs qmushafs', treeOnly: true },
    { id: 'qmutoon', route: 'qmutoon', ar: 'Qmutoon', en: 'Qmutoon', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmutoon qmutoon', treeOnly: true },
    { id: 'qpage', route: 'qpage', ar: 'Qpage', en: 'Qpage', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpage qpage', treeOnly: true },
    { id: 'qpages', route: 'qpages', ar: 'Qpages', en: 'Qpages', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpages qpages', treeOnly: true },
    { id: 'qpath', route: 'qpath', ar: 'Qpath', en: 'Qpath', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpath qpath', treeOnly: true },
    { id: 'qread', route: 'qread', ar: 'Qread', en: 'Qread', icn: '•', cat: 'quran', sec: 'quran', syn: 'qread qread', treeOnly: true },
    { id: 'qsci', route: 'qsci', ar: 'Qsci', en: 'Qsci', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsci qsci', treeOnly: true },
    { id: 'qsearch', route: 'qsearch', ar: 'Qsearch', en: 'Qsearch', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsearch qsearch', treeOnly: true },
    { id: 'qsim', route: 'qsim', ar: 'Qsim', en: 'Qsim', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsim qsim', treeOnly: true },
    { id: 'qsrc', route: 'qsrc', ar: 'Qsrc', en: 'Qsrc', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsrc qsrc', treeOnly: true },
    { id: 'qtimed', route: 'qtimed', ar: 'Qtimed', en: 'Qtimed', icn: '•', cat: 'quran', sec: 'quran', syn: 'qtimed qtimed', treeOnly: true },
    { id: 'qullib', route: 'qullib', ar: 'Qullib', en: 'Qullib', icn: '•', cat: 'quran', sec: 'quran', syn: 'qullib qullib', treeOnly: true },
    { id: 'recall', route: 'recall', ar: 'Recall', en: 'Recall', icn: '•', cat: 'quran', sec: 'quran', syn: 'recall recall', treeOnly: true },
    { id: 'root', route: 'root', ar: 'Root', en: 'Root', icn: '•', cat: 'quran', sec: 'quran', syn: 'root root', treeOnly: true },
    { id: 'roots', route: 'roots', ar: 'Roots', en: 'Roots', icn: '•', cat: 'quran', sec: 'quran', syn: 'roots roots', treeOnly: true },
    { id: 'sinfo', route: 'sinfo', ar: 'Sinfo', en: 'Sinfo', icn: '•', cat: 'quran', sec: 'quran', syn: 'sinfo sinfo', treeOnly: true },
    { id: 'tayiba', route: 'tayiba', ar: 'Tayiba', en: 'Tayiba', icn: '•', cat: 'quran', sec: 'quran', syn: 'tayiba tayiba', treeOnly: true },
    { id: 'tguide', route: 'tguide', ar: 'Tguide', en: 'Tguide', icn: '•', cat: 'quran', sec: 'quran', syn: 'tguide tguide', treeOnly: true },
    { id: 'topics', route: 'topics', ar: 'Topics', en: 'Topics', icn: '•', cat: 'quran', sec: 'quran', syn: 'topics topics', treeOnly: true },
    { id: 'wordbank', route: 'wordbank', ar: 'Wordbank', en: 'Wordbank', icn: '•', cat: 'quran', sec: 'quran', syn: 'wordbank wordbank', treeOnly: true },
    { id: 'qbinfo', route: 'qbinfo', ar: 'Qbinfo', en: 'Qbinfo', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbinfo qbinfo', treeOnly: true },
    { id: 'daytimes', route: 'daytimes', ar: 'Daytimes', en: 'Daytimes', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'daytimes daytimes', treeOnly: true },
    { id: 'fajrmap', route: 'fajrmap', ar: 'Fajrmap', en: 'Fajrmap', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fajrmap fajrmap', treeOnly: true },
    { id: 'fastcd', route: 'fastcd', ar: 'Fastcd', en: 'Fastcd', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fastcd fastcd', treeOnly: true },
    { id: 'fasting', route: 'fasting', ar: 'Fasting', en: 'Fasting', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fasting fasting', treeOnly: true },
    { id: 'fitr', route: 'fitr', ar: 'Fitr', en: 'Fitr', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fitr fitr', treeOnly: true },
    { id: 'forbidden', route: 'forbidden', ar: 'Forbidden', en: 'Forbidden', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'forbidden forbidden', treeOnly: true },
    { id: 'hajj', route: 'hajj', ar: 'Hajj', en: 'Hajj', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hajj hajj', treeOnly: true },
    { id: 'hcal', route: 'hcal', ar: 'Hcal', en: 'Hcal', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hcal hcal', treeOnly: true },
    { id: 'hconv', route: 'hconv', ar: 'Hconv', en: 'Hconv', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hconv hconv', treeOnly: true },
    { id: 'madhab', route: 'madhab', ar: 'Madhab', en: 'Madhab', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'madhab madhab', treeOnly: true },
    { id: 'masjid', route: 'masjid', ar: 'Masjid', en: 'Masjid', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'masjid masjid', treeOnly: true },
    { id: 'nafl', route: 'nafl', ar: 'Nafl', en: 'Nafl', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'nafl nafl', treeOnly: true },
    { id: 'nightly', route: 'nightly', ar: 'Nightly', en: 'Nightly', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'nightly nightly', treeOnly: true },
    { id: 'qada', route: 'qada', ar: 'Qada', en: 'Qada', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'qada qada', treeOnly: true },
    { id: 'qadasalah', route: 'qadasalah', ar: 'Qadasalah', en: 'Qadasalah', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'qadasalah qadasalah', treeOnly: true },
    { id: 'rakah', route: 'rakah', ar: 'Rakah', en: 'Rakah', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'rakah rakah', treeOnly: true },
    { id: 'reminders', route: 'reminders', ar: 'Reminders', en: 'Reminders', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'reminders reminders', treeOnly: true },
    { id: 'sacred', route: 'sacred', ar: 'Sacred', en: 'Sacred', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'sacred sacred', treeOnly: true },
    { id: 'salah', route: 'salah', ar: 'Salah', en: 'Salah', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'salah salah', treeOnly: true },
    { id: 'salahdua', route: 'salahdua', ar: 'Salahdua', en: 'Salahdua', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'salahdua salahdua', treeOnly: true },
    { id: 'takbir', route: 'takbir', ar: 'Takbir', en: 'Takbir', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'takbir takbir', treeOnly: true },
    { id: 'tracker', route: 'tracker', ar: 'Tracker', en: 'Tracker', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'tracker tracker', treeOnly: true },
    { id: 'bless', route: 'bless', ar: 'Bless', en: 'Bless', icn: '•', cat: 'daily', sec: 'daily', syn: 'bless bless', treeOnly: true },
    { id: 'calm', route: 'calm', ar: 'Calm', en: 'Calm', icn: '•', cat: 'daily', sec: 'daily', syn: 'calm calm', treeOnly: true },
    { id: 'car', route: 'car', ar: 'Car', en: 'Car', icn: '•', cat: 'daily', sec: 'daily', syn: 'car car', treeOnly: true },
    { id: 'dayinsp', route: 'dayinsp', ar: 'Dayinsp', en: 'Dayinsp', icn: '•', cat: 'daily', sec: 'daily', syn: 'dayinsp dayinsp', treeOnly: true },
    { id: 'dhikr', route: 'dhikr', ar: 'Dhikr', en: 'Dhikr', icn: '•', cat: 'daily', sec: 'daily', syn: 'dhikr dhikr', treeOnly: true },
    { id: 'dualist', route: 'dualist', ar: 'Dualist', en: 'Dualist', icn: '•', cat: 'daily', sec: 'daily', syn: 'dualist dualist', treeOnly: true },
    { id: 'envsim', route: 'envsim', ar: 'Envsim', en: 'Envsim', icn: '•', cat: 'daily', sec: 'daily', syn: 'envsim envsim', treeOnly: true },
    { id: 'heart', route: 'heart', ar: 'Heart', en: 'Heart', icn: '•', cat: 'daily', sec: 'daily', syn: 'heart heart', treeOnly: true },
    { id: 'heartdua', route: 'heartdua', ar: 'Heartdua', en: 'Heartdua', icn: '•', cat: 'daily', sec: 'daily', syn: 'heartdua heartdua', treeOnly: true },
    { id: 'inspire', route: 'inspire', ar: 'Inspire', en: 'Inspire', icn: '•', cat: 'daily', sec: 'daily', syn: 'inspire inspire', treeOnly: true },
    { id: 'journal', route: 'journal', ar: 'Journal', en: 'Journal', icn: '•', cat: 'daily', sec: 'daily', syn: 'journal journal', treeOnly: true },
    { id: 'pause', route: 'pause', ar: 'Pause', en: 'Pause', icn: '•', cat: 'daily', sec: 'daily', syn: 'pause pause', treeOnly: true },
    { id: 'rabbana', route: 'rabbana', ar: 'Rabbana', en: 'Rabbana', icn: '•', cat: 'daily', sec: 'daily', syn: 'rabbana rabbana', treeOnly: true },
    { id: 'reflect', route: 'reflect', ar: 'Reflect', en: 'Reflect', icn: '•', cat: 'daily', sec: 'daily', syn: 'reflect reflect', treeOnly: true },
    { id: 'rhythm', route: 'rhythm', ar: 'Rhythm', en: 'Rhythm', icn: '•', cat: 'daily', sec: 'daily', syn: 'rhythm rhythm', treeOnly: true },
    { id: 'ruqyah', route: 'ruqyah', ar: 'Ruqyah', en: 'Ruqyah', icn: '•', cat: 'daily', sec: 'daily', syn: 'ruqyah ruqyah', treeOnly: true },
    { id: 'sunnahs', route: 'sunnahs', ar: 'Sunnahs', en: 'Sunnahs', icn: '•', cat: 'daily', sec: 'daily', syn: 'sunnahs sunnahs', treeOnly: true },
    { id: 'walk', route: 'walk', ar: 'Walk', en: 'Walk', icn: '•', cat: 'daily', sec: 'daily', syn: 'walk walk', treeOnly: true },
    { id: 'courses', route: 'courses', ar: 'Courses', en: 'Courses', icn: '•', cat: 'learn', sec: 'learn', syn: 'courses courses', treeOnly: true },
    { id: 'names', route: 'names', ar: 'Names', en: 'Names', icn: '•', cat: 'learn', sec: 'learn', syn: 'names names', treeOnly: true },
    { id: 'stories', route: 'stories', ar: 'Stories', en: 'Stories', icn: '•', cat: 'learn', sec: 'learn', syn: 'stories stories', treeOnly: true },
    { id: 'watch', route: 'watch', ar: 'Watch', en: 'Watch', icn: '•', cat: 'learn', sec: 'learn', syn: 'watch watch', treeOnly: true },
    { id: 'atrace', route: 'atrace', ar: 'Atrace', en: 'Atrace', icn: '•', cat: 'community', sec: 'community', syn: 'atrace atrace', treeOnly: true },
    { id: 'badges', route: 'badges', ar: 'Badges', en: 'Badges', icn: '•', cat: 'community', sec: 'community', syn: 'badges badges', treeOnly: true },
    { id: 'boards', route: 'boards', ar: 'Boards', en: 'Boards', icn: '•', cat: 'community', sec: 'community', syn: 'boards boards', treeOnly: true },
    { id: 'coach', route: 'coach', ar: 'Coach', en: 'Coach', icn: '•', cat: 'community', sec: 'community', syn: 'coach coach', treeOnly: true },
    { id: 'flow', route: 'flow', ar: 'Flow', en: 'Flow', icn: '•', cat: 'community', sec: 'community', syn: 'flow flow', treeOnly: true },
    { id: 'gift', route: 'gift', ar: 'Gift', en: 'Gift', icn: '•', cat: 'community', sec: 'community', syn: 'gift gift', treeOnly: true },
    { id: 'goals', route: 'goals', ar: 'Goals', en: 'Goals', icn: '•', cat: 'community', sec: 'community', syn: 'goals goals', treeOnly: true },
    { id: 'greet', route: 'greet', ar: 'Greet', en: 'Greet', icn: '•', cat: 'community', sec: 'community', syn: 'greet greet', treeOnly: true },
    { id: 'grove', route: 'grove', ar: 'Grove', en: 'Grove', icn: '•', cat: 'community', sec: 'community', syn: 'grove grove', treeOnly: true },
    { id: 'khplans', route: 'khplans', ar: 'Khplans', en: 'Khplans', icn: '•', cat: 'community', sec: 'community', syn: 'khplans khplans', treeOnly: true },
    { id: 'legacy', route: 'legacy', ar: 'Legacy', en: 'Legacy', icn: '•', cat: 'community', sec: 'community', syn: 'legacy legacy', treeOnly: true },
    { id: 'letter', route: 'letter', ar: 'Letter', en: 'Letter', icn: '•', cat: 'community', sec: 'community', syn: 'letter letter', treeOnly: true },
    { id: 'levels', route: 'levels', ar: 'Levels', en: 'Levels', icn: '•', cat: 'community', sec: 'community', syn: 'levels levels', treeOnly: true },
    { id: 'prayfor', route: 'prayfor', ar: 'Prayfor', en: 'Prayfor', icn: '•', cat: 'community', sec: 'community', syn: 'prayfor prayfor', treeOnly: true },
    { id: 'quests', route: 'quests', ar: 'Quests', en: 'Quests', icn: '•', cat: 'community', sec: 'community', syn: 'quests quests', treeOnly: true },
    { id: 'race', route: 'race', ar: 'Race', en: 'Race', icn: '•', cat: 'community', sec: 'community', syn: 'race race', treeOnly: true },
    { id: 'reels', route: 'reels', ar: 'Reels', en: 'Reels', icn: '•', cat: 'community', sec: 'community', syn: 'reels reels', treeOnly: true },
    { id: 'review', route: 'review', ar: 'Review', en: 'Review', icn: '•', cat: 'community', sec: 'community', syn: 'review review', treeOnly: true },
    { id: 'stats', route: 'stats', ar: 'Stats', en: 'Stats', icn: '•', cat: 'community', sec: 'community', syn: 'stats stats', treeOnly: true },
    { id: 'stream', route: 'stream', ar: 'Stream', en: 'Stream', icn: '•', cat: 'community', sec: 'community', syn: 'stream stream', treeOnly: true },
    { id: 'tinygoal', route: 'tinygoal', ar: 'Tinygoal', en: 'Tinygoal', icn: '•', cat: 'community', sec: 'community', syn: 'tinygoal tinygoal', treeOnly: true },
    { id: 'account', route: 'account', ar: 'Account', en: 'Account', icn: '•', cat: 'tools', sec: 'tools', syn: 'account account', treeOnly: true },
    { id: 'batt', route: 'batt', ar: 'Batt', en: 'Batt', icn: '•', cat: 'tools', sec: 'tools', syn: 'batt batt', treeOnly: true },
    { id: 'feedback', route: 'feedback', ar: 'Feedback', en: 'Feedback', icn: '•', cat: 'tools', sec: 'tools', syn: 'feedback feedback', treeOnly: true },
    { id: 'fonts', route: 'fonts', ar: 'Fonts', en: 'Fonts', icn: '•', cat: 'tools', sec: 'tools', syn: 'fonts fonts', treeOnly: true },
    { id: 'gallery', route: 'gallery', ar: 'Gallery', en: 'Gallery', icn: '•', cat: 'tools', sec: 'tools', syn: 'gallery gallery', treeOnly: true },
    { id: 'history', route: 'history', ar: 'History', en: 'History', icn: '•', cat: 'tools', sec: 'tools', syn: 'history history', treeOnly: true },
    { id: 'notfound', route: 'notfound', ar: 'Notfound', en: 'Notfound', icn: '•', cat: 'tools', sec: 'tools', syn: 'notfound notfound', treeOnly: true },
    { id: 'packs', route: 'packs', ar: 'Packs', en: 'Packs', icn: '•', cat: 'tools', sec: 'tools', syn: 'packs packs', treeOnly: true },
    { id: 'place', route: 'place', ar: 'Place', en: 'Place', icn: '•', cat: 'tools', sec: 'tools', syn: 'place place', treeOnly: true },
    { id: 'planner', route: 'planner', ar: 'Planner', en: 'Planner', icn: '•', cat: 'tools', sec: 'tools', syn: 'planner planner', treeOnly: true },
    { id: 'privacy', route: 'privacy', ar: 'Privacy', en: 'Privacy', icn: '•', cat: 'tools', sec: 'tools', syn: 'privacy privacy', treeOnly: true },
    { id: 'profile', route: 'profile', ar: 'Profile', en: 'Profile', icn: '•', cat: 'tools', sec: 'tools', syn: 'profile profile', treeOnly: true },
    { id: 'reports', route: 'reports', ar: 'Reports', en: 'Reports', icn: '•', cat: 'tools', sec: 'tools', syn: 'reports reports', treeOnly: true },
    { id: 'setupcheck', route: 'setupcheck', ar: 'Setupcheck', en: 'Setupcheck', icn: '•', cat: 'tools', sec: 'tools', syn: 'setupcheck setupcheck', treeOnly: true },
    { id: 'galerts', route: 'galerts', ar: 'Galerts', en: 'Galerts', icn: '•', cat: 'quran', sec: 'golden', syn: 'galerts galerts', treeOnly: true },
    { id: 'gapp', route: 'gapp', ar: 'Gapp', en: 'Gapp', icn: '•', cat: 'quran', sec: 'golden', syn: 'gapp gapp', treeOnly: true },
    { id: 'gaudio', route: 'gaudio', ar: 'Gaudio', en: 'Gaudio', icn: '•', cat: 'quran', sec: 'golden', syn: 'gaudio gaudio', treeOnly: true },
    { id: 'gbadges', route: 'gbadges', ar: 'Gbadges', en: 'Gbadges', icn: '•', cat: 'quran', sec: 'golden', syn: 'gbadges gbadges', treeOnly: true },
    { id: 'gbeads', route: 'gbeads', ar: 'Gbeads', en: 'Gbeads', icn: '•', cat: 'quran', sec: 'golden', syn: 'gbeads gbeads', treeOnly: true },
    { id: 'gbook', route: 'gbook', ar: 'Gbook', en: 'Gbook', icn: '•', cat: 'quran', sec: 'golden', syn: 'gbook gbook', treeOnly: true },
    { id: 'gcat', route: 'gcat', ar: 'Gcat', en: 'Gcat', icn: '•', cat: 'quran', sec: 'golden', syn: 'gcat gcat', treeOnly: true },
    { id: 'gdash', route: 'gdash', ar: 'Gdash', en: 'Gdash', icn: '•', cat: 'quran', sec: 'golden', syn: 'gdash gdash', treeOnly: true },
    { id: 'gkids', route: 'gkids', ar: 'Gkids', en: 'Gkids', icn: '•', cat: 'quran', sec: 'golden', syn: 'gkids gkids', treeOnly: true },
    { id: 'glib', route: 'glib', ar: 'Glib', en: 'Glib', icn: '•', cat: 'quran', sec: 'golden', syn: 'glib glib', treeOnly: true },
    { id: 'gmedia', route: 'gmedia', ar: 'Gmedia', en: 'Gmedia', icn: '•', cat: 'quran', sec: 'golden', syn: 'gmedia gmedia', treeOnly: true },
    { id: 'golden', route: 'golden', ar: 'Golden', en: 'Golden', icn: '•', cat: 'quran', sec: 'golden', syn: 'golden golden', treeOnly: true },
    { id: 'goldenOld', route: 'goldenOld', ar: 'Golden Old', en: 'Golden Old', icn: '•', cat: 'quran', sec: 'golden', syn: 'goldenOld golden old', treeOnly: true },
    { id: 'goldenr', route: 'goldenr', ar: 'Goldenr', en: 'Goldenr', icn: '•', cat: 'quran', sec: 'golden', syn: 'goldenr goldenr', treeOnly: true },
    { id: 'gplayer', route: 'gplayer', ar: 'Gplayer', en: 'Gplayer', icn: '•', cat: 'quran', sec: 'golden', syn: 'gplayer gplayer', treeOnly: true },
    { id: 'gqmap', route: 'gqmap', ar: 'Gqmap', en: 'Gqmap', icn: '•', cat: 'quran', sec: 'golden', syn: 'gqmap gqmap', treeOnly: true },
    { id: 'greciter', route: 'greciter', ar: 'Greciter', en: 'Greciter', icn: '•', cat: 'quran', sec: 'golden', syn: 'greciter greciter', treeOnly: true },
    { id: 'gsadaqa', route: 'gsadaqa', ar: 'Gsadaqa', en: 'Gsadaqa', icn: '•', cat: 'quran', sec: 'golden', syn: 'gsadaqa gsadaqa', treeOnly: true },
    { id: 'gstats', route: 'gstats', ar: 'Gstats', en: 'Gstats', icn: '•', cat: 'quran', sec: 'golden', syn: 'gstats gstats', treeOnly: true },
    { id: 'gtools', route: 'gtools', ar: 'Gtools', en: 'Gtools', icn: '•', cat: 'quran', sec: 'golden', syn: 'gtools gtools', treeOnly: true },
    { id: 'gvideo', route: 'gvideo', ar: 'Gvideo', en: 'Gvideo', icn: '•', cat: 'quran', sec: 'golden', syn: 'gvideo gvideo', treeOnly: true },
    { id: 'gw2q', route: 'gw2q', ar: 'Gw2q', en: 'Gw2q', icn: '•', cat: 'quran', sec: 'golden', syn: 'gw2q gw2q', treeOnly: true }
  ];
  const ALL_TOOLS = CANONICAL_20.concat(EXTRA_TOOLS, LIVING_TREE_EXTRAS);
  window.__atharLivingTreeCounts = { canonical: CANONICAL_20.length, extras: EXTRA_TOOLS.length, treeExtras: LIVING_TREE_EXTRAS.length, total: CANONICAL_20.length + EXTRA_TOOLS.length + LIVING_TREE_EXTRAS.length };
  window.__atharCanonical20 = CANONICAL_20;

  // Favourites & Recent persistence
  const FAV_KEY = 'athar.qt.favs';
  const REC_KEY = 'athar.qt.recent';
  const DEFAULT_FAVS = ['quran', 'adhkar', 'tasbih', 'qibla', 'mushaf', 'khatmah'];
  function getFavs() {
    try {
      const v = JSON.parse(localStorage.getItem(FAV_KEY) || 'null');
      return Array.isArray(v) && v.length ? v : DEFAULT_FAVS.slice();
    } catch (_) { return DEFAULT_FAVS.slice(); }
  }
  function toggleFav(id) {
    const f = getFavs();
    const idx = f.indexOf(id);
    if (idx >= 0) f.splice(idx, 1); else f.unshift(id);
    try { localStorage.setItem(FAV_KEY, JSON.stringify(f.slice(0, 12))); } catch (_) {}
  }
  function getRecent() {
    try {
      const v = JSON.parse(localStorage.getItem(REC_KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (_) { return []; }
  }
  function pushRecent(id) {
    const r = getRecent().filter(x => x !== id);
    r.unshift(id);
    try { localStorage.setItem(REC_KEY, JSON.stringify(r.slice(0, 8))); } catch (_) {}
  }

  let panelOpen = false;
  let qtOpen = false;
  let qtCat = 'all';
  let qtQuery = '';
  let railQuery = '';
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
  trig.setAttribute('data-icon', 'icon-3dot-menu-3d.webp');
  trig.setAttribute('aria-haspopup', 'dialog');
  trig.setAttribute('aria-controls', 'athar-sb-pilot');
  trig.setAttribute('aria-expanded', 'false');
  trig.textContent = '⋮';

  const qtOverlay = document.createElement('section');
  qtOverlay.id = 'athar-qt-dashboard';
  qtOverlay.className = 'qt-overlay';
  qtOverlay.setAttribute('data-qt-dashboard', '');
  qtOverlay.setAttribute('role', 'dialog');
  qtOverlay.setAttribute('aria-modal', 'true');
  qtOverlay.setAttribute('aria-hidden', 'true');
  qtOverlay.inert = true;

  document.body.appendChild(scrim);
  document.body.appendChild(panel);
  document.body.appendChild(trig);
  document.body.appendChild(qtOverlay);

  function goSafe(r, p, toolId) {
    if (toolId) pushRecent(toolId);
    closePanel(false);
    closeQT(false);
    if (window.__athar2 && typeof window.__athar2.go === 'function') window.__athar2.go(r, p || {});
    else location.hash = '#' + r;
  }

  function showToast(msg) {
    const tip = document.getElementById('toast');
    if (tip && msg) {
      tip.textContent = msg;
      tip.classList.add('on');
      setTimeout(() => tip.classList.remove('on'), 1800);
    }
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
    // never show a raw route name: use the page's own heading, or a plain word
    const h = document.querySelector('#app .title h1, #app h1');
    const ht = h && h.textContent ? h.textContent.trim() : '';
    return ht && ht.length <= 40 ? ht : t('القائمة', 'Menu');
  }

  // Preserved per-page tailored groups from Brief 168
  function groupsFor(r) {
    if (r === 'quran') {
      return {
        title: titleForRoute(r),
        sub: t('قراءة · دراسة · صوت', 'Read · Study · Audio'),
        groups: [
          { id: 'read', lbl: t('القراءة', 'READ'), items: [
            ['reader', t('متابعة القراءة', 'Continue reading'), '📖', null, 'icon-q-continue.webp'],
            ['quran', t('فهرس السور', 'Surah index'), '📑', { tab: 'surah' }, 'icon-surah-index.webp'],
            ['quran', t('الأجزاء والأحزاب', 'Juz / Hizb'), '🗂', { tab: 'juz' }, 'icon-juz.webp'],
            ['search', t('بحث القرآن', 'Search Qur’an'), '🔎', null, 'icon-quran-search.webp']
          ]},
          { id: 'study', lbl: t('الدراسة', 'STUDY'), items: [
            ['fawasil', t('العلامات والفواصل', 'Bookmarks · Fawasil'), '🔖', null, 'icon-fawasil.webp'],
            ['khatmah', t('الختمة', 'Khatmah'), '✓', null, 'icon-khatmah.webp'],
            ['hifzstudio', t('التسميع والحفظ', 'Tasmee’ · Hifz'), '🧠', null, 'icon-q-hifz.webp'],
            ['qtafsir', t('التفسير والترجمة', 'Tafsir · Translation'), '📜', null, 'icon-tafsir.webp']
          ]},
          { id: 'audio', lbl: t('الصوت والمزيد', 'AUDIO + MORE'), items: [
            ['audio', t('القرّاء والصوت', 'Reciters · Audio'), '🎧', null, 'icon-reciters.webp'],
            ['qiraat', t('القراءات (مسودة)', 'Qira’at (Draft)'), '📚', null, 'icon-qiraat.webp'],
            ['downloads', t('التنزيلات', 'Downloads'), '⬇', null, 'icon-downloads.webp'],
            ['readprefs', t('إعدادات القرآن', 'Qur’an settings'), '⚙', null, 'icon-quran-settings.webp']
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
            ['search', t('انتقال لصفحة/آية', 'Go to page / ayah'), '🔎', null, 'icon-goto-page.webp'],
            ['spread', t('مفرد · مزدوج', 'Single · Spread'), '🕮', null, 'icon-spread.webp'],
            ['readprefs', t('تكبير · ملاءمة', 'Zoom · Fit page'), '⤢', null, 'icon-zoom.webp'],
            ['settings', t('ليلي · المظهر', 'Night · Theme'), '☾', { sec: 'look' }, 'icon-night-theme.webp']
          ]},
          { id: 'ayah', lbl: t('الآية', 'AYAH'), items: [
            ['fawasil', t('فاصل الآية', 'Bookmark ribbon'), '🔖', null, 'icon-ribbon.webp'],
            ['notes', t('تظليل وملاحظة', 'Highlight'), '✎', null, 'icon-highlight.webp'],
            ['qtafsir', t('تفسير الآية', 'Tafsir of ayah'), '📜', null, 'icon-ayah-tafsir.webp'],
            ['wbw', t('ترجمة وكلمة بكلمة', 'Translation · Word tap'), 'Aa', null, 'icon-word-tap.webp']
          ]},
          { id: 'listen', lbl: t('استماع ومشاركة', 'LISTEN + SHARE'), items: [
            ['audio', t('تشغيل وتكرار', 'Play · Repeat ayah'), '▶', null, 'icon-repeat-ayah.webp'],
            ['audio', t('القارئ', 'Reciter'), '🎧', null, 'icon-reciter.webp'],
            ['studio', t('مشاركة ونسخ', 'Share · Copy ayah'), '▣', null, 'icon-share-ayah.webp'],
            ['qiraat', t('القراءات (مسودة)', 'Qira’at (Draft)'), '📚', null, 'icon-qiraat.webp']
          ]}
        ],
        foot: t('اضغط مطوّلًا على العنوان لإظهار الأسماء. القراءات مسودة.', 'Hold header for labels. Qira’at draft.')
      };
    }
    return {
      title: titleForRoute(r),
      sub: t('كل الأدوات', 'All tools'),
      groups: [],
      foot: ''
    };
  }

  /* 3.39.45 Living Tree: every other screen as a leaf on a branch (the same groups as More > Show all tools),
     so no screen is left without a way in. Branches open and close, remember their state, and open by themselves
     when a search finds something in them. */
  let treeCache = null, treeLang = '';
  const TREE_KEY = 'athar.sb.tree';
  function treeOpen() { try { return JSON.parse(localStorage.getItem(TREE_KEY) || '{}') || {}; } catch (_) { return {}; } }
  function setTreeOpen(id, on) { const o = treeOpen(); o[id] = on ? 1 : 0; try { localStorage.setItem(TREE_KEY, JSON.stringify(o)); } catch (_) {} }
  function getTree() {
    const lang = (window.__athar2 && window.__athar2.S && window.__athar2.S.lang) || 'en';
    if (treeCache && treeLang === lang) return treeCache;
    try { treeCache = (window.__athar2 && window.__athar2.toolTree) ? window.__athar2.toolTree() : []; } catch (_) { treeCache = []; }
    treeLang = lang; return treeCache;
  }
  const escT = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function treeHtml(q, r) {
    const canon = new Set(CANONICAL_20.map(x => x.route)); const open = treeOpen();
    const groups = getTree().map(g => ({ ...g, items: g.items.filter(x => !canon.has(x.r) && (!q || (x.label + ' ' + x.r).toLowerCase().includes(q))) })).filter(g => g.items.length);
    if (!groups.length) return '';
    return `<div class="sb-tree" data-sb-tree><div class="sb-group-lbl">${t('كل الصفحات', 'Every page')}</div>${groups.map(g => {
      const isOpen = q ? true : (open[g.id] === 1 || g.items.some(x => x.r === r));
      return `<details class="sb-branch" data-sb-branch="${g.id}" ${isOpen ? 'open' : ''}><summary><span class="sb-branch-lbl">${escT(g.label)}</span><span class="sb-num">${g.items.length}</span></summary><div class="sb-leaves">${g.items.map(x => `<button type="button" class="sb-leaf${x.r === r ? ' active' : ''}" data-sb-go="${escT(x.r)}" data-sb-p='${escT(JSON.stringify(x.p || {}))}' aria-label="${escT(x.label)}"${x.r === r ? ' aria-current="page"' : ''}>${escT(x.label)}</button>`).join('')}</div></details>`;
    }).join('')}</div>`;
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
    document.documentElement.classList.toggle('sb-lock', panelOpen);
    panel.classList.toggle('sb-icon-min', !labeled);
    scrim.classList.toggle('open', panelOpen);

    const q = railQuery.trim().toLowerCase();
    const filtered20 = q
      ? CANONICAL_20.filter(it => (it.ar + ' ' + it.en + ' ' + it.syn).toLowerCase().includes(q))
      : CANONICAL_20;

    const mkTailored = ([rt, lbl, icn, p, icon]) =>
      `<button type="button" class="sb-item" data-sb-go="${rt}" data-sb-p='${p ? JSON.stringify(p) : ''}' title="${lbl}" aria-label="${lbl}" data-icon="${icon || ''}"><span class="sb-item-ico" aria-hidden="true">${icoHtml(icon, icn)}</span><span class="sb-item-lbl">${lbl}</span></button>`;

    const mkCanon = (it) => {
      const lbl = isAr() ? it.ar : it.en;
      const isAct = (it.route === r || (it.id === 'mushaf' && /^(reader|printed|spread)$/.test(r)));
      return `<button type="button" class="sb-item${isAct ? ' active' : ''}" data-sb-go="${it.route}" data-sb-id="${it.id}" data-sb-p='${it.p ? JSON.stringify(it.p) : ''}' data-order="${it.order}" data-icon="${it.icon}" title="${lbl}" aria-label="${lbl}"><span class="sb-item-ico" aria-hidden="true">${icoHtml(it.icon, it.icn)}</span><span class="sb-item-lbl">${lbl}</span></button>`;
    };

    const tailoredHtml = cfg.groups.map(g =>
      `<div data-sb-group="${g.id}"><div class="sb-group-lbl">${g.lbl} (<span class="sb-num">${g.items.length}</span>)</div><div class="sb-list">${g.items.map(mkTailored).join('')}</div></div><div class="sb-sep" aria-hidden="true"></div>`
    ).join('');

    panel.innerHTML = `
      <div class="sb-head" data-sb-head title="${t('اضغط مطوّلًا لتبديل الأسماء', 'Hold header for labels')}">
        <div style="min-width:0"><b>${cfg.title}</b><span class="sb-sub">${cfg.sub}</span></div>
        <button type="button" class="sb-x" data-sb-close aria-label="${t('إغلاق القائمة', 'Close menu')}">×</button>
      </div>
      <div class="sb-hint">${t('اضغط مطوّلًا على العنوان لإظهار/إخفاء الأسماء', 'Hold header for labels')}</div>
      <button type="button" class="sb-qt-btn" data-sb-open-qt data-icon="icon-quick-tools-3d.webp" aria-label="${t('أدوات سريعة', 'Quick Tools')}">
        <span class="sb-qt-ico" aria-hidden="true">${icoHtml('icon-quick-tools-3d.webp', '✦')}</span>
        <span class="sb-qt-lbl">${t('أدوات سريعة', 'Quick Tools')}</span>
      </button>
      <div class="sb-search-wrap">
        <input type="search" class="sb-search" data-sb-search value="${railQuery.replace(/"/g, '&quot;')}" placeholder="${t('ابحث في الأدوات...', 'Search tools...')}" aria-label="${t('ابحث في الأدوات', 'Search tools')}">
      </div>
      <button type="button" class="sb-scroll-hint" data-sb-scroll="up" aria-label="${t('تمرير لأعلى', 'Scroll up')}">▲</button>
      <div class="sb-body" data-sb-body>
        ${tailoredHtml}
        <div data-sb-canonical="1">
          <div class="sb-group-lbl">${t('الأدوات الرئيسية', 'Main tools')}</div>
          <div class="sb-list">${filtered20.map(mkCanon).join('')}</div>
        </div>
        ${treeHtml(q, r)}
      </div>
      <button type="button" class="sb-scroll-hint" data-sb-scroll="down" aria-label="${t('تمرير لأسفل', 'Scroll down')}">▼</button>
      ${cfg.foot ? `<div class="sb-foot">${cfg.foot}</div>` : ""}
    `;

    const qtBtn = panel.querySelector('[data-sb-open-qt]');
    if (qtBtn) qtBtn.onclick = () => { closePanel(false); openQT(); };

    const sInp = panel.querySelector('[data-sb-search]');
    if (sInp) sInp.oninput = () => { railQuery = sInp.value; renderPanel(); };

    const bodyEl = panel.querySelector('[data-sb-body]');
    const upBtn = panel.querySelector('[data-sb-scroll="up"]');
    const dnBtn = panel.querySelector('[data-sb-scroll="down"]');
    if (upBtn && bodyEl) upBtn.onclick = () => bodyEl.scrollBy({ top: -180, behavior: 'smooth' });
    if (dnBtn && bodyEl) dnBtn.onclick = () => bodyEl.scrollBy({ top: 180, behavior: 'smooth' });

    // Auto-scroll active item into view
    if (bodyEl) {
      const act = bodyEl.querySelector('.sb-item.active');
      if (act && typeof act.scrollIntoView === 'function') {
        try { act.scrollIntoView({ block: 'nearest' }); } catch (_) {}
      }
    }

    // Long-press header toggles icon-minimal (80px) vs labelled mode (42vw cap 380px)
    // Brief 170b: works anywhere on header including × area; suppresses close click after long-press
    const hd = panel.querySelector('[data-sb-head]');
    let suppressClose = false;
    if (hd) {
      let lp = null;
      hd.onpointerdown = () => {
        suppressClose = false;
        lp = setTimeout(() => {
          suppressClose = true;
          panel.dataset.sbLpAt = String(Date.now());
          setLabeled(!isLabeled());
          renderPanel();
        }, 450);
      };
      const clr = () => { if (lp) { clearTimeout(lp); lp = null; } };
      hd.onpointerup = clr; hd.onpointercancel = clr; hd.onpointerleave = clr;
    }

    panel.querySelectorAll('[data-sb-branch]').forEach(d => d.addEventListener('toggle', () => { if (!railQuery.trim()) setTreeOpen(d.dataset.sbBranch, d.open); }));
    panel.querySelectorAll('[data-sb-go]').forEach(b => {
      let lp = null, suppressClick = false;
      b.onpointerdown = () => {
        suppressClick = false;
        lp = setTimeout(() => {
          suppressClick = true;
          showToast(b.getAttribute('aria-label') || b.getAttribute('title') || '');
        }, 420);
      };
      const clr = () => { if (lp) { clearTimeout(lp); lp = null; } };
      b.onpointerup = clr; b.onpointercancel = clr; b.onpointerleave = clr;
      b.onclick = e => {
        if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
        let pp = {};
        try { pp = b.dataset.sbP ? JSON.parse(b.dataset.sbP) : {}; } catch (_) {}
        goSafe(b.dataset.sbGo, pp, b.dataset.sbId || '');
      };
    });

    const cl = panel.querySelector('[data-sb-close]');
    if (cl) cl.onclick = e => {
      const lpAt = Number(panel.dataset.sbLpAt || 0);
      if (suppressClose || (lpAt && Date.now() - lpAt < 600)) {
        e.preventDefault(); e.stopPropagation();
        suppressClose = false;
        return;
      }
      closePanel(true);
    };
  }

  // ===== FULL-SCREEN QUICK TOOLS DASHBOARD =====
  function readLocalStats() {
    const s = (window.__athar2 && window.__athar2.S) || {};
    const nextPrayer = s.nextPrayerName || t('—', '—');
    const wird = (s.khatmah && typeof s.khatmah.page === 'number') ? `${s.khatmah.page}/604` : '—';
    const adhkarDone = (typeof s.adhkarDone === 'number') ? String(s.adhkarDone) : '0';
    return { nextPrayer, wird, adhkarDone };
  }

  function renderQT() {
    qtOverlay.classList.toggle('open', qtOpen);
    qtOverlay.setAttribute('aria-hidden', String(!qtOpen));
    qtOverlay.inert = !qtOpen;
    if (!qtOpen) return;

    const favs = getFavs();
    const rec = getRecent();
    const q = qtQuery.trim().toLowerCase();
    const stats = readLocalStats();

    const matchTool = (it) => {
      if (qtCat !== 'all' && it.cat !== qtCat) return false;
      if (!q) return true;
      return (it.ar + ' ' + it.en + ' ' + (it.syn || '')).toLowerCase().includes(q);
    };

    const mkTile = (it, opts) => {
      const lbl = isAr() ? it.ar : it.en;
      const isFav = favs.includes(it.id);
      const badgeHtml = it.badge === 'draft'
        ? `<span class="qt-badge">${t('مسودة', 'Draft')}</span>`
        : it.badge === 'gated'
          ? `<span class="qt-badge gated">${t('مقيّد', 'Gated')}</span>`
          : '';
      const pinHtml = (opts && opts.showPin && isFav) ? `<span class="qt-pin-dot" aria-hidden="true">★</span>` : '';
      const ordAttr = (opts && opts.includeOrder && it.order) ? ` data-order="${it.order}"` : '';
      return `<button type="button" class="qt-tile" data-qt-go="${it.route}" data-qt-id="${it.id}" data-qt-p='${it.p ? JSON.stringify(it.p) : ''}' data-icon="${it.icon}"${ordAttr} aria-label="${lbl}">
        ${pinHtml}${badgeHtml}
        <span class="qt-ico" aria-hidden="true">${icoHtml(it.icon, it.icn)}</span>
        <span class="qt-lbl">${lbl}</span>
      </button>`;
    };

    const cats = [
      ['all', t('الكل', 'All')],
      ['quran', t('القرآن', 'Quran')],
      ['prayer', t('الصلاة', 'Prayer')],
      ['daily', t('يومي', 'Daily')],
      ['learn', t('تعلّم', 'Learn')],
      ['community', t('مجتمع', 'Community')],
      ['tools', t('أدوات', 'Tools')]
    ];

    const canonFiltered = CANONICAL_20.filter(matchTool);
    const favTools = favs.map(id => ALL_TOOLS.find(x => x.id === id)).filter(Boolean).filter(matchTool);
    const recTools = rec.map(id => ALL_TOOLS.find(x => x.id === id)).filter(Boolean).filter(matchTool);

    const extraBySec = (sec) => EXTRA_TOOLS.filter(x => x.sec === sec && matchTool(x));

    qtOverlay.innerHTML = `
      <header class="qt-head">
        <button type="button" class="qt-icon-btn" data-qt-menu data-icon="icon-3dot-menu-3d.webp" aria-label="${t('القائمة', 'Menu')}">⋮</button>
        <h2 class="qt-title">${t('أدوات سريعة', 'Quick Tools')}</h2>
        <button type="button" class="qt-icon-btn" data-qt-close data-icon="icon-back-3d.webp" aria-label="${t('رجوع', 'Back')}">${isAr() ? '→' : '←'}</button>
      </header>
      <div class="qt-search-row">
        <input type="search" class="qt-search" data-qt-search data-icon="icon-search-3d.webp" value="${qtQuery.replace(/"/g, '&quot;')}" placeholder="${t('ابحث: قرآن، قبلة، تسبيح، خطة...', 'Search: Quran, Qibla, Tasbih...')}" aria-label="${t('ابحث في الأدوات', 'Search tools')}">
      </div>
      <div class="qt-chips" role="tablist">
        ${cats.map(([cid, clbl]) => `<button type="button" class="qt-chip${qtCat === cid ? ' active' : ''}" data-qt-cat="${cid}" role="tab" aria-selected="${qtCat === cid}">${clbl}</button>`).join('')}
      </div>
      <div class="qt-scroll">
        <div class="qt-stats">
          <div class="qt-stat"><span class="qt-stat-k">${t('الصلاة القادمة', 'Next prayer')}</span><span class="qt-stat-v">${stats.nextPrayer}</span></div>
          <div class="qt-stat"><span class="qt-stat-k">${t('الورد والختمة', 'Wird / Khatmah')}</span><span class="qt-stat-v">${stats.wird}</span></div>
          <div class="qt-stat"><span class="qt-stat-k">${t('أذكار اليوم', 'Adhkar done')}</span><span class="qt-stat-v">${stats.adhkarDone}</span></div>
        </div>

        <section data-qt-sec="canonical">
          <div class="qt-sec-head"><h3 class="qt-sec-title">${t('الأدوات الرئيسية (١–٢٠)', 'Canonical Tools (1–20)')}</h3></div>
          <div class="qt-grid" data-qt-canonical="1">
            ${canonFiltered.map(it => mkTile(it, { showPin: true, includeOrder: true })).join('')}
          </div>
        </section>

        ${favTools.length ? `<section data-qt-sec="favs">
          <div class="qt-sec-head"><h3 class="qt-sec-title"><span class="ico3d-sm" data-icon="icon-favourite-star-3d.webp">${icoHtml('icon-favourite-star-3d.webp', '★')}</span> ${t('المفضّلة', 'Favourites')}</h3></div>
          <div class="qt-grid">${favTools.map(it => mkTile(it, { showPin: false })).join('')}</div>
        </section>` : ''}

        ${recTools.length ? `<section data-qt-sec="recent">
          <div class="qt-sec-head"><h3 class="qt-sec-title"><span class="ico3d-sm" data-icon="icon-recent-clock-3d.webp">${icoHtml('icon-recent-clock-3d.webp', '↺')}</span> ${t('الأخيرة', 'Recent')}</h3></div>
          <div class="qt-grid">${recTools.map(it => mkTile(it, { showPin: false })).join('')}</div>
        </section>` : ''}

        ${['quran', 'prayer', 'learn', 'community', 'tools'].map(sec => {
          const list = extraBySec(sec);
          if (!list.length) return '';
          const names = {
            quran: t('القرآن والحفظ', 'Quran & Hifz'),
            prayer: t('الصلاة واليوم', 'Prayer & Daily'),
            learn: t('التعلّم', 'Learn'),
            community: t('رياض المسلم والمجتمع', 'Life & Community'),
            tools: t('أدوات وتنزيلات', 'Tools & Storage')
          };
          return `<section data-qt-sec="${sec}">
            <div class="qt-sec-head"><h3 class="qt-sec-title">${names[sec]}</h3></div>
            <div class="qt-grid">${list.map(it => mkTile(it, { showPin: true })).join('')}</div>
          </section>`;
        }).join('')}

        <div class="qt-ui-strip" aria-hidden="true">
          ${UI_ICONS.map(u => `<span class="qt-ui-pill" data-icon="${u.icon}"><span class="ico3d-sm">${icoHtml(u.icon, u.icn)}</span> ${isAr() ? u.ar : u.en}</span>`).join('')}
          <span class="qt-ui-pill" data-icon="icon-quick-tools-3d.webp"><span class="ico3d-sm">${icoHtml('icon-quick-tools-3d.webp', '✦')}</span> ${t('أدوات سريعة', 'Quick Tools')}</span>
        </div>

        <div class="qt-foot">${t('اضغط مطوّلًا على أي أداة لتثبيتها في المفضّلة. القراءات مسودة. المشاركة العامة مقيّدة. لا إعلانات أو اشتراكات.', 'Long-press any tool to pin/unpin Favourite. Qira’at draft. Public sharing gated. No ads or paywalls.')}</div>
      </div>
    `;

    const cl = qtOverlay.querySelector('[data-qt-close]');
    if (cl) cl.onclick = () => closeQT(true);

    const mn = qtOverlay.querySelector('[data-qt-menu]');
    if (mn) mn.onclick = () => { closeQT(false); openPanel(); };

    const si = qtOverlay.querySelector('[data-qt-search]');
    if (si) si.oninput = () => { qtQuery = si.value; renderQT(); };

    qtOverlay.querySelectorAll('[data-qt-cat]').forEach(c => {
      c.onclick = () => { qtCat = c.dataset.qtCat; renderQT(); };
    });

    qtOverlay.querySelectorAll('[data-qt-go]').forEach(b => {
      let lp = null, suppressClick = false;
      b.onpointerdown = () => {
        suppressClick = false;
        lp = setTimeout(() => {
          suppressClick = true;
          toggleFav(b.dataset.qtId);
          showToast(t('تم تحديث المفضّلة', 'Updated favourites'));
          renderQT();
        }, 460);
      };
      const clr = () => { if (lp) { clearTimeout(lp); lp = null; } };
      b.onpointerup = clr; b.onpointercancel = clr; b.onpointerleave = clr;
      b.onclick = e => {
        if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
        let pp = {};
        try { pp = b.dataset.qtP ? JSON.parse(b.dataset.qtP) : {}; } catch (_) {}
        goSafe(b.dataset.qtGo, pp, b.dataset.qtId);
      };
    });
  }

  function openPanel() {
    lastTrigger = trig;
    panelOpen = true;
    renderPanel();
    // the panel is visibility:hidden until its slide-in ends, so focus it once it can take focus
    const focusFirst = () => { const first = panel.querySelector('.sb-item, button'); if (panelOpen && first && !panel.contains(document.activeElement)) first.focus({ preventScroll: true }); };
    focusFirst(); setTimeout(focusFirst, 60); setTimeout(focusFirst, 260);
  }
  function closePanel(restoreFocus = true) {
    if (!panelOpen) return;
    panelOpen = false;
    renderPanel();
    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }
  function openQT() {
    qtOpen = true;
    renderQT();
    const s = qtOverlay.querySelector('[data-qt-search]');
    if (s) s.focus({ preventScroll: true });
  }
  function closeQT(restoreFocus = true) {
    if (!qtOpen) return;
    qtOpen = false;
    renderQT();
    if (restoreFocus && trig && typeof trig.focus === 'function') trig.focus({ preventScroll: true });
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
    if (e.key === 'Escape') {
      if (qtOpen) { e.preventDefault(); closeQT(true); return; }
      if (panelOpen) { e.preventDefault(); closePanel(true); return; }
    }
    if (panelOpen && e.key === 'Tab') {
      const f = [...panel.querySelectorAll('button:not([disabled]), a[href], input')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!panel.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', () => {
    if (panelOpen) closePanel(false);
    if (qtOpen) closeQT(false);
    renderPanel();
  });

  // Brief 174 fix: dock the menu button inside the current page header (next to its own buttons),
  // so it never covers search/settings; hide it on the Mushaf reader, which has its own toolbar.
  const READER_RE = /^(reader|printed)$/; /* these two open the page menu from their toolbar's More */
  function headerHost() {
    const app = document.getElementById('app');
    if (!app) return null;
    const cands = [app.querySelector('.fs-hero-acts'), app.querySelector('.title')];
    for (const h of cands) if (h && h.offsetParent !== null) return h;
    return null;
  }
  function dockTrigger() {
    const onReader = READER_RE.test(routeName());
    const host = onReader ? null : headerHost();
    if (host) {
      if (trig.parentNode !== host) host.appendChild(trig);
      trig.classList.add('sb-inline');
    } else if (trig.parentNode !== document.body) {
      document.body.appendChild(trig);
      trig.classList.remove('sb-inline');
    } else {
      trig.classList.remove('sb-inline');
    }
    trig.hidden = onReader && !panelOpen;
  }
  let dockRaf = 0;
  const dockSoon = () => { if (dockRaf) return; dockRaf = requestAnimationFrame(() => { dockRaf = 0; dockTrigger(); }); };
  try {
    const appEl = document.getElementById('app');
    if (appEl) new MutationObserver(dockSoon).observe(appEl, { childList: true, subtree: true });
  } catch (_) {}
  window.addEventListener('hashchange', dockSoon);
  setTimeout(dockTrigger, 250);

  window.__atharSidebar = { sync: renderPanel, open: openPanel, close: closePanel, isOpen: () => panelOpen };
  window.__atharQuickTools = { open: openQT, close: closeQT, isOpen: () => qtOpen, tools: ALL_TOOLS, canonical20: CANONICAL_20 };
  setTimeout(renderPanel, 200);
})();
