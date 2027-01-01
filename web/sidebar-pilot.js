/* Brief 172: Arwa-uploaded 3D icons wired (icons3d/, emoji fallback). Brief 169: Canonical 1-20 Order + Scrolling Glass Rail + Full-Screen Quick Tools Dashboard (43-icon inventory) */
(function () {
  const isAr = () => (document.documentElement.lang === 'ar' || (window.__athar2 && window.__athar2.S && window.__athar2.S.lang === 'ar'));
  const t = (ar, en) => isAr() ? ar : en;
  const icoHtml = (icon, icn) => icon
    ? `<img class="ico3d" src="icons3d/${icon}" alt="" loading="lazy" decoding="async" data-fb="${icn || ''}">`
    : (icn || '');

  function routeName() {
    const h = (window.ATHAR_MAP.hash() || '').replace(/^#/, '').split('?')[0].split('/')[0].trim();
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
    { order: 2,  id: 'tafsir',   route: 'mtafsir',    ar: 'التفسير',          en: 'Tafsir',            icn: '', icon: 'r-tafsir.webp',                cat: 'quran',     syn: 'tafsir meaning explanation تفسير معنى شرح الميسر' },
    { order: 3,  id: 'hadith',   route: 'mhadith',    ar: 'الحديث',           en: 'Hadith',            icn: '', icon: 'icon-hadith-3d.webp',          cat: 'learn',     syn: 'hadith sunnah bukhari حديث سنة بخاري مسلم' },
    { order: 4,  id: 'qiraat',   route: 'qiraat',     ar: 'القراءات',         en: 'Qira’at',           icn: '', icon: 'r-qiraat.webp',                cat: 'quran',     syn: 'qiraat riwaya warsh قراءات رواية ورش' },
    { order: 5,  id: 'prayers',  route: 'prayers',    ar: 'الصلاة',           en: 'Prayers',           icn: '🕌', icon: 'r-prayers.webp',          cat: 'prayer',    syn: 'prayer salah adhan iqama iqamah times صلاة أذان إقامة مواقيت in-flight flight airplane' },
    { order: 6,  id: 'adhkar',   route: 'adhkar',     ar: 'الأذكار',          en: 'Adhkar',            icn: '🌙', icon: 'icon-adhkar-3d.webp',           cat: 'daily',     syn: 'adhkar azkar morning evening أذكار صباح مساء', p: { c: 0 } },
    { order: 7,  id: 'qibla',    route: 'qibla',      ar: 'القبلة',           en: 'Qibla',             icn: '🧭', icon: 'icon-qibla-3d.webp',            cat: 'prayer',    syn: 'qibla compass kaaba قبلة بوصلة كعبة' },
    { order: 8,  id: 'tasbih',   route: 'athar',      ar: 'التسبيح',          en: 'Tasbih',            icn: '📿', icon: 'icon-tasbih-3d.webp',           cat: 'daily',     syn: 'tasbih misbaha counter beads تسبيح مسبحة عداد' },
    { order: 9,  id: 'dua',      route: 'moods',      ar: 'الدعاء والحصن',    en: 'Dua / Hisn',        icn: '🤲', icon: 'r-moods.webp',         cat: 'daily',     syn: 'dua hisn fortress supplication دعاء حصن المسلم' },
    { order: 10, id: 'khatmah',  route: 'khatmah',    ar: 'الختمة والورد',    en: 'Khatmah / Wird',    icn: '✓',  icon: 'icon-khatmah-3d.webp',          cat: 'quran',     syn: 'khatmah wird plan ختمة ورد خطة' },
    { order: 11, id: 'hifz',     route: 'hifzstudio', ar: 'الحفظ والتسميع',   en: 'Hifz',              icn: '🧠', icon: 'icon-hifz-3d.webp',             cat: 'quran',     syn: 'hifz memorize tasmee حفظ تسميع مراجعة' },
    { order: 12, id: 'listen',   route: 'audio',      ar: 'الاستماع',         en: 'Listen',            icn: '🎧', icon: 'icon-listen-3d.webp',           cat: 'quran',     syn: 'listen audio reciter mp3 استماع صوت قارئ' },
    { order: 13,id: 'mushaf',   route: 'reader',     ar: 'المصحف',           en: 'Mushaf',            icn: '🕮', icon: 'icon-mushaf-3d.webp',           cat: 'quran',     syn: 'mushaf reader page مصحف قراءة صفحة' },
    { order: 14,id: 'calendar', route: 'timetable',  ar: 'التقويم الهجري',   en: 'Calendar / Hijri',  icn: '📅', icon: 'icon-calendar-hijri-3d.webp',   cat: 'prayer',    syn: 'calendar hijri timetable تقويم هجري جدول' },
    { order: 15,id: 'mosques',  route: 'nearm',      p: {}, ar: 'المساجد القريبة',          en: 'Mosques near me',           icn: '📍', icon: 'icon-masjid.webp',          cat: 'prayer',    syn: 'mosque masjid halal barcode nearby مساجد مسجد قريب حلال باركود' },
    { order: 16,id: 'ramadan',  route: 'ramadan',    ar: 'رمضان',            en: 'Ramadan',           icn: '☪',  icon: 'icon-ramadan-3d.webp',          cat: 'prayer',    syn: 'ramadan fasting suhoor iftar رمضان صيام' },
    { order: 17,id: 'zakat',    route: 'zakat',      ar: 'الزكاة والعطاء',   en: 'Zakat / Giving',    icn: '💠', icon: 'icon-zakat-3d.webp',            cat: 'prayer',    syn: 'zakat giving charity sadaqah aaoifi nisab زكاة صدقة عطاء نصاب' },
    { order: 18,id: 'library',  route: 'library',    ar: 'المكتبة',          en: 'Library',           icn: '📚', icon: 'r-library.webp',          cat: 'learn',     syn: 'library books مكتبة كتب' },
    { order: 19,id: 'riyad',    route: 'riyad',      ar: 'رياض المسلم',      en: 'Riyad',             icn: '🌿', icon: 'icon-riyad-3d.webp',            cat: 'community', syn: 'riyad community social رياض المسلم مجتمع', badge: 'gated' },
    { order: 20,id: 'sanad',    route: 'sanad',      ar: 'سند والدليل',      en: 'SANAD / Guide',     icn: '✦',  icon: 'icon-guide-sanad-3d.webp',      cat: 'learn',     syn: 'sanad guide assistant help سند دليل مساعد' },
    { order: 21,id: 'widgets',  route: 'widgets',    ar: 'الودجات والتنزيلات', en: 'Widgets / Downloads', icn: '▣', icon: 'icon-downloads-storage-3d.webp', cat: 'tools',     syn: 'widgets downloads offline ودجات تنزيلات أوفلاين' },
    { order: 22,id: 'settings', route: 'settings',   ar: 'الإعدادات',        en: 'Settings',          icn: '⚙',  icon: 'icon-settings-3d.webp',         cat: 'tools',     syn: 'settings language theme إعدادات لغة مظهر' }
  ];

  // Additional tools completing the 36-tool + 1-entry + 6-UI = 43 distinct data-icon inventory
  const EXTRA_TOOLS = [
    // Quran & Hifz extras (4 -> total 10 with quran,mushaf,khatmah,hifz,listen,tafsir,translation,qiraat,fawasil,ocr-align)
    { id: 'majeed',      route: 'majeed',  ar: 'القرآن المجيد',     en: 'Quran Majeed',      icn: '📖', icon: 'icon-q-continue.webp',            cat: 'quran',     sec: 'quran',     syn: 'majeed mushaf مجيد مصحف' },
    { id: 'tayiba',      route: 'tayiba',  ar: 'قرآن طيبة',        en: 'Quran Tayiba',      icn: '📖', icon: 'r-tayiba.webp',       cat: 'quran',     sec: 'quran',     syn: 'tayiba mushaf طيبة مصحف' },
    { id: 'translation', route: 'wbw',       ar: 'الترجمة والكلمات',   en: 'Translation',      icn: '🌐', icon: 'r-wbw.webp',       cat: 'quran',     sec: 'quran',     syn: 'translation word by word ترجمة كلمة' },
    { id: 'fawasil',     route: 'fawasil',   ar: 'الفواصل والعلامات', en: 'Fawasil',          icn: '🔖', icon: 'r-fawasil.webp',           cat: 'quran',     sec: 'quran',     syn: 'fawasil bookmark ribbon فواصل علامة' },
    { id: 'ocr-align',   route: 'qalign',    ar: 'المسح الضوئي OCR',  en: 'OCR Align',        icn: '⌁',  icon: 'r-qalign.webp',         cat: 'tools',     sec: 'quran',     syn: 'ocr scan align مسح ضوئي' },
    // Prayer & Daily extra (1 -> giving)
    { id: 'giving',      route: 'zakat',     ar: 'العطاء والصدقة',    en: 'Giving',           icn: '💚', icon: 'r-gsadaqa.webp',            cat: 'prayer',    sec: 'prayer',    syn: 'giving charity sadaqah عطاء صدقة', p: { tab: 'giving' } },
    // Learn extras (5 -> seerah,tajweed,arabic,kids,trace-writing)
    { id: 'seerah',        route: 'library', ar: 'السيرة النبوية',    en: 'Seerah',           icn: '🌙', icon: 'r-seerah.webp',            cat: 'learn',     sec: 'learn',     syn: 'seerah biography سيرة نبوية', p: { tab: 'seerah' } },
    { id: 'tajweed',       route: 'tajweed', ar: 'التجويد',           en: 'Tajweed',          icn: '🎶', icon: 'r-tajweed.webp',           cat: 'learn',     sec: 'learn',     syn: 'tajweed rules تجويد أحكام' },
    { id: 'arabic',        route: 'qaida',   ar: 'العربية',           en: 'Arabic',           icn: 'ع',  icon: 'r-qaida.webp',            cat: 'learn',     sec: 'learn',     syn: 'arabic language عربية', p: { tab: 'arabic' } },
    { id: 'kids',          route: 'kids',    ar: 'الأطفال',           en: 'Kids',             icn: '☆',  icon: 'r-kids.webp',              cat: 'learn',     sec: 'learn',     syn: 'kids children qaida أطفال قاعدة' },
    { id: 'trace-writing', route: 'trace',   ar: 'التتبّع والخط',     en: 'Trace Writing',    icn: '✎',  icon: 'r-atrace.webp',     cat: 'learn',     sec: 'learn',     syn: 'trace writing calligraphy تتبع خط' },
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
    { id: 'quran-standard', route: 'quran', p: { tab: 'surah', in: 'standard' }, ar: 'المصحف القياسي', en: 'Standard Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'standard mushaf reading home المصحف القياسي قراءة السور الأجزاء العلامات', treeOnly: true },
    { id: 'quran-text', route: 'quran', p: { tab: 'surah', in: 'text' }, ar: 'النص والترجمة', en: 'Text & Translation', icn: '•', cat: 'quran', sec: 'quran', syn: 'text translation search study النص والترجمة بحث دراسة تفسير إعراب', treeOnly: true },
    { id: 'qdoor-standard', route: 'quran', p: { tab: 'door', in: 'standard' }, ar: 'المصحف القياسي النصي', en: 'Standard Text Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor standard standard text mushaf المصحف القياسي النصي', treeOnly: true },
    { id: 'qdoor-majeed', route: 'quran', p: { tab: 'door', in: 'majeed' }, ar: 'القرآن المجيد', en: 'Quran Majeed', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor majeed quran majeed القرآن المجيد', treeOnly: true },
    { id: 'qdoor-golden', route: 'quran', p: { tab: 'door', in: 'golden' }, ar: 'القرآن الذهبي', en: 'Golden Quran', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor golden golden quran القرآن الذهبي', treeOnly: true },
    { id: 'qdoor-tayiba', route: 'quran', p: { tab: 'door', in: 'tayiba' }, ar: 'مصحف طيبة', en: 'Tayiba Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor tayiba tayiba mushaf مصحف طيبة', treeOnly: true },
    { id: 'qdoor-printed', route: 'quran', p: { tab: 'door', in: 'printed' }, ar: 'المصحف المطبوع', en: 'Printed Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor printed printed mushaf المصحف المطبوع', treeOnly: true },
    { id: 'qdoor-qiraat', route: 'quran', p: { tab: 'door', in: 'qiraat' }, ar: 'القراءات', en: 'Qira’at', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor qiraat qira’at القراءات', treeOnly: true },
    { id: 'qdoor-tafsir', route: 'quran', p: { tab: 'door', in: 'tafsir' }, ar: 'التفسير', en: 'Tafsir', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor tafsir tafsir التفسير', treeOnly: true },
    { id: 'qdoor-irab', route: 'quran', p: { tab: 'door', in: 'irab' }, ar: 'الإعراب', en: 'I‘rab', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor irab i‘rab الإعراب', treeOnly: true },
    { id: 'qdoor-downloaded', route: 'quran', p: { tab: 'door', in: 'downloaded' }, ar: 'المصاحف المنزّلة', en: 'Downloaded Mushafs', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor downloaded downloaded mushafs المصاحف المنزّلة', treeOnly: true },
    { id: 'qdoor-mushaf-library', route: 'quran', p: { tab: 'door', in: 'mushaf-library' }, ar: 'مكتبة المصاحف', en: 'Mushaf Library', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor mushaf-library mushaf library مكتبة المصاحف', treeOnly: true },
    { id: 'qdoor-listening', route: 'quran', p: { tab: 'door', in: 'listening' }, ar: 'الاستماع', en: 'Listening', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor listening listening الاستماع', treeOnly: true },
    { id: 'qdoor-hifz', route: 'quran', p: { tab: 'door', in: 'hifz' }, ar: 'الحفظ والتكرار', en: 'Hifz & Repetition', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor hifz hifz & repetition الحفظ والتكرار', treeOnly: true },
    { id: 'qdoor-khatmah', route: 'quran', p: { tab: 'door', in: 'khatmah' }, ar: 'الختمة والورد', en: 'Khatmah & Wird', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor khatmah khatmah & wird الختمة والورد', treeOnly: true },
    { id: 'qdoor-kids', route: 'quran', p: { tab: 'door', in: 'kids' }, ar: 'مصحف الأطفال', en: 'Kids Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor kids kids mushaf مصحف الأطفال', treeOnly: true },
    { id: 'qdoor-text', route: 'quran', p: { tab: 'door', in: 'text' }, ar: 'النص والترجمة', en: 'Text & Translation', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor text text & translation النص والترجمة', treeOnly: true },
    { id: 'qdoor-search', route: 'quran', p: { tab: 'door', in: 'search' }, ar: 'البحث والانتقال', en: 'Search & Go To', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor search search & go to البحث والانتقال', treeOnly: true },
    { id: 'qdoor-bookmarks', route: 'quran', p: { tab: 'door', in: 'bookmarks' }, ar: 'العلامات', en: 'Bookmarks', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor bookmarks bookmarks العلامات', treeOnly: true },
    { id: 'qdoor-download', route: 'quran', p: { tab: 'door', in: 'download' }, ar: 'تنزيل المصاحف', en: 'Download Mushafs', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor download download mushafs تنزيل المصاحف', treeOnly: true },
    { id: 'qdoor-ayah', route: 'quran', p: { tab: 'door', in: 'ayah' }, ar: 'آية اليوم', en: 'Ayah of the Day', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor ayah ayah of the day آية اليوم', treeOnly: true },
    { id: 'qdoor-quran-library', route: 'quran', p: { tab: 'door', in: 'quran-library' }, ar: 'مكتبة القرآن', en: 'Qur’an Library', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdoor quran-library qur’an library مكتبة القرآن', treeOnly: true },
    { id: 'askq', route: 'askq', ar: 'اسأل القرآن', en: 'Ask the Qur’an', icn: '•', cat: 'quran', sec: 'quran', syn: 'askq ask the qur’an اسأل القرآن', treeOnly: true },
    { id: 'compare', route: 'compare', ar: 'مقارنة الترجمات', en: 'Compare Translations', icn: '•', cat: 'quran', sec: 'quran', syn: 'compare compare translations مقارنة الترجمات', treeOnly: true },
    { id: 'fawasil', route: 'fawasil', ar: 'الفواصل والعلامات', en: 'Bookmarks & Fawasil', icn: '•', cat: 'quran', sec: 'quran', syn: 'fawasil bookmarks & fawasil الفواصل والعلامات', treeOnly: true },
    { id: 'find', route: 'find', ar: 'بحث', en: 'Find', icn: '•', cat: 'quran', sec: 'quran', syn: 'find find بحث', treeOnly: true },
    { id: 'hifzcomp', route: 'hifzcomp', ar: 'مقارنة الحفظ', en: 'Hifz Compare', icn: '•', cat: 'quran', sec: 'quran', syn: 'hifzcomp hifz compare مقارنة الحفظ', treeOnly: true },
    { id: 'itafsir', route: 'itafsir', ar: 'التفسير التفاعلي', en: 'Interactive Tafsir', icn: '•', cat: 'quran', sec: 'quran', syn: 'itafsir interactive tafsir التفسير التفاعلي', treeOnly: true },
    { id: 'learnq', route: 'learnq', ar: 'تعلّم القرآن', en: 'Learn Qur’an', icn: '•', cat: 'quran', sec: 'quran', syn: 'learnq learn qur’an تعلّم القرآن', treeOnly: true },
    { id: 'majeed', route: 'majeed', ar: 'مصحف مجيد', en: 'Majeed Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'majeed majeed mushaf مصحف مجيد', treeOnly: true },
    { id: 'mistakes', route: 'mistakes', ar: 'الأخطاء الشائعة', en: 'Common Mistakes', icn: '•', cat: 'quran', sec: 'quran', syn: 'mistakes common mistakes الأخطاء الشائعة', treeOnly: true },
    { id: 'notes', route: 'notes', ar: 'الملاحظات', en: 'Notes', icn: '•', cat: 'quran', sec: 'quran', syn: 'notes notes الملاحظات', treeOnly: true },
    { id: 'plan', route: 'plan', ar: 'خطة القراءة', en: 'Reading Plan', icn: '•', cat: 'quran', sec: 'quran', syn: 'plan reading plan خطة القراءة', treeOnly: true },
    { id: 'playlist', route: 'playlist', ar: 'قائمة التشغيل', en: 'Audio Playlist', icn: '•', cat: 'quran', sec: 'quran', syn: 'playlist audio playlist قائمة التشغيل', treeOnly: true },
    { id: 'printed', route: 'printed', ar: 'المصحف المطبوع', en: 'Printed Mushaf', icn: '•', cat: 'quran', sec: 'quran', syn: 'printed printed mushaf المصحف المطبوع', treeOnly: true },
    { id: 'qbm', route: 'qbm', ar: 'علامات المصحف', en: 'Mushaf Bookmarks', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbm mushaf bookmarks علامات المصحف', treeOnly: true },
    { id: 'qbook', route: 'qbook', ar: 'الكتاب القرآني', en: 'Qur’an Book', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbook qur’an book الكتاب القرآني', treeOnly: true },
    { id: 'qcmp', route: 'qcmp', ar: 'مقارنة القراءات', en: 'Compare Readings', icn: '•', cat: 'quran', sec: 'quran', syn: 'qcmp compare readings مقارنة القراءات', treeOnly: true },
    { id: 'qconv', route: 'qconv', ar: 'محوّل القراءات', en: 'Reading Converter', icn: '•', cat: 'quran', sec: 'quran', syn: 'qconv reading converter محوّل القراءات', treeOnly: true },
    { id: 'qdiff', route: 'qdiff', ar: 'الفروق بين القراءات', en: 'Reading Differences', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdiff reading differences الفروق بين القراءات', treeOnly: true },
    { id: 'qdrill', route: 'qdrill', ar: 'تدريب القراءات', en: 'Qira’at Drill', icn: '•', cat: 'quran', sec: 'quran', syn: 'qdrill qira’at drill تدريب القراءات', treeOnly: true },
    { id: 'qfind', route: 'qfind', ar: 'بحث في القراءات', en: 'Search Qira’at', icn: '•', cat: 'quran', sec: 'quran', syn: 'qfind search qira’at بحث في القراءات', treeOnly: true },
    { id: 'qimam', route: 'qimam', ar: 'الأئمة القرّاء', en: 'Imams of Qira’at', icn: '•', cat: 'quran', sec: 'quran', syn: 'qimam imams of qira’at الأئمة القرّاء', treeOnly: true },
    { id: 'qlex', route: 'qlex', ar: 'معجم الكلمات', en: 'Qur’an Lexicon', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlex qur’an lexicon معجم الكلمات', treeOnly: true },
    { id: 'qlib', route: 'qlib', ar: 'مكتبة القراءات', en: 'Qira’at Library', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlib qira’at library مكتبة القراءات', treeOnly: true },
    { id: 'qlisten', route: 'qlisten', ar: 'استماع للقراءات', en: 'Listen to Qira’at', icn: '•', cat: 'quran', sec: 'quran', syn: 'qlisten listen to qira’at استماع للقراءات', treeOnly: true },
    { id: 'qmatn', route: 'qmatn', ar: 'متون القراءات', en: 'Qira’at Texts', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmatn qira’at texts متون القراءات', treeOnly: true },
    { id: 'qmushafs', route: 'qmushafs', ar: 'مصاحف القراءات', en: 'Qira’at Mushafs', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmushafs qira’at mushafs مصاحف القراءات', treeOnly: true },
    { id: 'qmutoon', route: 'qmutoon', ar: 'المتون العلمية', en: 'Classical Texts', icn: '•', cat: 'quran', sec: 'quran', syn: 'qmutoon classical texts المتون العلمية', treeOnly: true },
    { id: 'qpage', route: 'qpage', ar: 'صفحة قرآنية', en: 'Qur’an Page', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpage qur’an page صفحة قرآنية', treeOnly: true },
    { id: 'qpages', route: 'qpages', ar: 'صفحات المصحف', en: 'Mushaf Pages', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpages mushaf pages صفحات المصحف', treeOnly: true },
    { id: 'qpath', route: 'qpath', ar: 'مسار الروايات', en: 'Riwayat Study Path', icn: '•', cat: 'quran', sec: 'quran', syn: 'qpath riwayat study path مسار الروايات', treeOnly: true },
    { id: 'qread', route: 'qread', ar: 'قراءة القرآن', en: 'Read Qur’an', icn: '•', cat: 'quran', sec: 'quran', syn: 'qread read qur’an قراءة القرآن', treeOnly: true },
    { id: 'qsci', route: 'qsci', ar: 'علوم القراءات', en: 'Sciences of Qira’at', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsci sciences of qira’at علوم القراءات', treeOnly: true },
    { id: 'qsearch', route: 'qsearch', ar: 'بحث القرآن', en: 'Search Qur’an', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsearch search qur’an بحث القرآن', treeOnly: true },
    { id: 'qsim', route: 'qsim', ar: 'محاكي القراءات', en: 'Qira’at Simulator', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsim qira’at simulator محاكي القراءات', treeOnly: true },
    { id: 'qsrc', route: 'qsrc', ar: 'مصادر القراءات', en: 'Qira’at Sources', icn: '•', cat: 'quran', sec: 'quran', syn: 'qsrc qira’at sources مصادر القراءات', treeOnly: true },
    { id: 'qtimed', route: 'qtimed', ar: 'قراءة مؤقّتة', en: 'Timed Reading', icn: '•', cat: 'quran', sec: 'quran', syn: 'qtimed timed reading قراءة مؤقّتة', treeOnly: true },
    { id: 'qullib', route: 'qullib', ar: 'مكتبة المصاحف', en: 'Mushaf Library', icn: '•', cat: 'quran', sec: 'quran', syn: 'qullib mushaf library مكتبة المصاحف', treeOnly: true },
    { id: 'recall', route: 'recall', ar: 'الاسترجاع والحفظ', en: 'Active Recall', icn: '•', cat: 'quran', sec: 'quran', syn: 'recall active recall الاسترجاع والحفظ', treeOnly: true },
    { id: 'root', route: 'root', ar: 'جذر الكلمة', en: 'Word Root', icn: '•', cat: 'quran', sec: 'quran', syn: 'root word root جذر الكلمة', treeOnly: true },
    { id: 'roots', route: 'roots', ar: 'جذور الكلمات', en: 'Word Roots', icn: '•', cat: 'quran', sec: 'quran', syn: 'roots word roots جذور الكلمات', treeOnly: true },
    { id: 'sinfo', route: 'sinfo', ar: 'معلومات السورة', en: 'Surah Info', icn: '•', cat: 'quran', sec: 'quran', syn: 'sinfo surah info معلومات السورة', treeOnly: true },
    { id: 'tayiba', route: 'tayiba', ar: 'طيبة النشر', en: 'Tayyibat al-Nashr', icn: '•', cat: 'quran', sec: 'quran', syn: 'tayiba tayyibat al-nashr طيبة النشر', treeOnly: true },
    { id: 'tguide', route: 'tguide', ar: 'دليل التجويد', en: 'Tajweed Guide', icn: '•', cat: 'quran', sec: 'quran', syn: 'tguide tajweed guide دليل التجويد', treeOnly: true },
    { id: 'topics', route: 'topics', ar: 'الموضوعات', en: 'Topics', icn: '•', cat: 'quran', sec: 'quran', syn: 'topics topics الموضوعات', treeOnly: true },
    { id: 'wordbank', route: 'wordbank', ar: 'بنك الكلمات', en: 'Word Bank', icn: '•', cat: 'quran', sec: 'quran', syn: 'wordbank word bank بنك الكلمات', treeOnly: true },
    { id: 'qbinfo', route: 'qbinfo', ar: 'معلومات المصحف', en: 'Mushaf Info', icn: '•', cat: 'quran', sec: 'quran', syn: 'qbinfo mushaf info معلومات المصحف', treeOnly: true },
    { id: 'daytimes', route: 'daytimes', ar: 'أوقات اليوم', en: 'Day Times', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'daytimes day times أوقات اليوم', treeOnly: true },
    { id: 'fajrmap', route: 'fajrmap', ar: 'خريطة الفجر', en: 'Fajr Map', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fajrmap fajr map خريطة الفجر', treeOnly: true },
    { id: 'fastcd', route: 'fastcd', ar: 'عدّاد الصيام', en: 'Fasting Countdown', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fastcd fasting countdown عدّاد الصيام', treeOnly: true },
    { id: 'fasting', route: 'fasting', ar: 'الصيام', en: 'Fasting', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fasting fasting الصيام', treeOnly: true },
    { id: 'fitr', route: 'fitr', ar: 'زكاة الفطر', en: 'Zakat al-Fitr', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'fitr zakat al-fitr زكاة الفطر', treeOnly: true },
    { id: 'forbidden', route: 'forbidden', ar: 'الأوقات المنهي عنها', en: 'Forbidden Times', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'forbidden forbidden times الأوقات المنهي عنها', treeOnly: true },
    { id: 'hajj', route: 'hajj', ar: 'الحج والعمرة', en: 'Hajj & Umrah', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hajj hajj & umrah الحج والعمرة', treeOnly: true },
    { id: 'hcal', route: 'hcal', ar: 'التقويم الهجري', en: 'Hijri Calendar', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hcal hijri calendar التقويم الهجري', treeOnly: true },
    { id: 'hconv', route: 'hconv', ar: 'محوّل التاريخ', en: 'Date Converter', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'hconv date converter محوّل التاريخ', treeOnly: true },
    { id: 'madhab', route: 'madhab', ar: 'المذهب الفقهي', en: 'Madhab', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'madhab madhab المذهب الفقهي', treeOnly: true },
    { id: 'masjid', route: 'masjid', ar: 'المسجد', en: 'Masjid', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'masjid masjid المسجد', treeOnly: true },
    { id: 'nafl', route: 'nafl', ar: 'النوافل', en: 'Voluntary Prayers', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'nafl voluntary prayers النوافل', treeOnly: true },
    { id: 'nightly', route: 'nightly', ar: 'قيام الليل', en: 'Night Prayer', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'nightly night prayer قيام الليل', treeOnly: true },
    { id: 'qada', route: 'qada', ar: 'القضاء', en: 'Makeup Days', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'qada makeup days menstrual period hayd حيض دورة عذر قضاء', treeOnly: true },
    { id: 'qadasalah', route: 'qadasalah', ar: 'قضاء الصلاة', en: 'Makeup Prayers', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'qadasalah makeup prayers قضاء الصلاة', treeOnly: true },
    { id: 'rakah', route: 'rakah', ar: 'دليل الركعات', en: 'Rakah Guide', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'rakah rakah guide دليل الركعات', treeOnly: true },
    { id: 'reminders', route: 'reminders', ar: 'التذكيرات', en: 'Reminders', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'reminders reminders التذكيرات', treeOnly: true },
    { id: 'sacred', route: 'sacred', ar: 'الأيام المباركة', en: 'Sacred Days', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'sacred sacred days الأيام المباركة', treeOnly: true },
    { id: 'salah', route: 'salah', ar: 'الصلاة', en: 'Salah', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'salah salah الصلاة', treeOnly: true },
    { id: 'salahdua', route: 'salahdua', ar: 'أدعية الصلاة', en: 'Prayer Duas', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'salahdua prayer duas أدعية الصلاة', treeOnly: true },
    { id: 'takbir', route: 'takbir', ar: 'التكبير', en: 'Takbir', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'takbir takbir التكبير', treeOnly: true },
    { id: 'tracker', route: 'tracker', ar: 'متابع الصلاة', en: 'Prayer Tracker', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'tracker prayer tracker متابع الصلاة', treeOnly: true },
    { id: 'bless', route: 'bless', ar: 'البركات', en: 'Blessings', icn: '•', cat: 'daily', sec: 'daily', syn: 'bless blessings البركات', treeOnly: true },
    { id: 'calm', route: 'calm', ar: 'السكينة', en: 'Calm', icn: '•', cat: 'daily', sec: 'daily', syn: 'calm calm السكينة', treeOnly: true },
    { id: 'car', route: 'car', ar: 'وضع السيارة', en: 'Car Mode', icn: '•', cat: 'daily', sec: 'daily', syn: 'car car mode وضع السيارة', treeOnly: true },
    { id: 'dayinsp', route: 'dayinsp', ar: 'إلهام اليوم', en: 'Daily Inspiration', icn: '•', cat: 'daily', sec: 'daily', syn: 'dayinsp daily inspiration إلهام اليوم', treeOnly: true },
    { id: 'dhikr', route: 'dhikr', ar: 'الذكر', en: 'Dhikr', icn: '•', cat: 'daily', sec: 'daily', syn: 'dhikr dhikr الذكر', treeOnly: true },
    { id: 'dualist', route: 'dualist', ar: 'قائمة الأدعية', en: 'Dua List', icn: '•', cat: 'daily', sec: 'daily', syn: 'dualist dua list قائمة الأدعية', treeOnly: true },
    { id: 'envsim', route: 'envsim', ar: 'بيئة السكينة', en: 'Ambience', icn: '•', cat: 'daily', sec: 'daily', syn: 'envsim ambience بيئة السكينة', treeOnly: true },
    { id: 'heart', route: 'heart', ar: 'أعمال القلب', en: 'Heart', icn: '•', cat: 'daily', sec: 'daily', syn: 'heart heart أعمال القلب', treeOnly: true },
    { id: 'heartdua', route: 'heartdua', ar: 'أدعية القلب', en: 'Heart Duas', icn: '•', cat: 'daily', sec: 'daily', syn: 'heartdua heart duas أدعية القلب', treeOnly: true },
    { id: 'inspire', route: 'inspire', ar: 'إلهام', en: 'Inspiration', icn: '•', cat: 'daily', sec: 'daily', syn: 'inspire inspiration إلهام', treeOnly: true },
    { id: 'journal', route: 'journal', ar: 'المذكّرات', en: 'Journal', icn: '•', cat: 'daily', sec: 'daily', syn: 'journal journal المذكّرات', treeOnly: true },
    { id: 'pause', route: 'pause', ar: 'وقفة', en: 'Pause', icn: '•', cat: 'daily', sec: 'daily', syn: 'pause pause وقفة', treeOnly: true },
    { id: 'rabbana', route: 'rabbana', ar: 'أدعية ربنا', en: 'Rabbana Duas', icn: '•', cat: 'daily', sec: 'daily', syn: 'rabbana rabbana duas أدعية ربنا', treeOnly: true },
    { id: 'reflect', route: 'reflect', ar: 'التفكّر', en: 'Reflection', icn: '•', cat: 'daily', sec: 'daily', syn: 'reflect reflection التفكّر', treeOnly: true },
    { id: 'rhythm', route: 'rhythm', ar: 'الإيقاع اليومي', en: 'Daily Rhythm', icn: '•', cat: 'daily', sec: 'daily', syn: 'rhythm daily rhythm الإيقاع اليومي', treeOnly: true },
    { id: 'ruqyah', route: 'ruqyah', ar: 'الرقية الشرعية', en: 'Ruqyah', icn: '•', cat: 'daily', sec: 'daily', syn: 'ruqyah ruqyah الرقية الشرعية', treeOnly: true },
    { id: 'sunnahs', route: 'sunnahs', ar: 'السنن اليومية', en: 'Daily Sunnahs', icn: '•', cat: 'daily', sec: 'daily', syn: 'sunnahs daily sunnahs السنن اليومية', treeOnly: true },
    { id: 'walk', route: 'walk', ar: 'المشي بالذكر', en: 'Walking Dhikr', icn: '•', cat: 'daily', sec: 'daily', syn: 'walk walking dhikr المشي بالذكر', treeOnly: true },
    { id: 'courses', route: 'courses', ar: 'الدورات', en: 'Courses', icn: '•', cat: 'learn', sec: 'learn', syn: 'courses courses الدورات', treeOnly: true },
    { id: 'names', route: 'names', ar: 'أسماء الله الحسنى', en: '99 Names', icn: '•', cat: 'learn', sec: 'learn', syn: 'names 99 names أسماء الله الحسنى', treeOnly: true },
    { id: 'stories', route: 'stories', ar: 'القصص', en: 'Stories', icn: '•', cat: 'learn', sec: 'learn', syn: 'stories stories القصص', treeOnly: true },
    { id: 'watch', route: 'lessons', ar: 'الدروس المرئية والصوتية', en: 'Video & Audio Lessons', icn: '•', cat: 'learn', sec: 'learn', syn: 'watch lessons video audio hadith seerah khutbah youtube المشاهدة دروس فيديو خطب سيرة حديث محاضرات', treeOnly: true },
    { id: 'atrace', route: 'atrace', ar: 'أثر التقدّم', en: 'Progress Trace', icn: '•', cat: 'community', sec: 'community', syn: 'atrace progress trace أثر التقدّم', treeOnly: true },
    { id: 'badges', route: 'badges', ar: 'الأوسمة', en: 'Badges', icn: '•', cat: 'community', sec: 'community', syn: 'badges badges الأوسمة', treeOnly: true },
    { id: 'boards', route: 'boards', ar: 'لوحات الصدارة', en: 'Leaderboards', icn: '•', cat: 'community', sec: 'community', syn: 'boards leaderboards لوحات الصدارة', treeOnly: true },
    { id: 'coach', route: 'coach', ar: 'المدرّب اليومي', en: 'Daily Coach', icn: '•', cat: 'community', sec: 'community', syn: 'coach daily coach المدرّب اليومي', treeOnly: true },
    { id: 'flow', route: 'flow', ar: 'الانسياب اليومي', en: 'Daily Flow', icn: '•', cat: 'community', sec: 'community', syn: 'flow daily flow الانسياب اليومي', treeOnly: true },
    { id: 'gift', route: 'gift', ar: 'الإهداء', en: 'Gift', icn: '•', cat: 'community', sec: 'community', syn: 'gift gift الإهداء', treeOnly: true },
    { id: 'goals', route: 'goals', ar: 'الأهداف', en: 'Goals', icn: '•', cat: 'community', sec: 'community', syn: 'goals goals الأهداف', treeOnly: true },
    { id: 'greet', route: 'greet', ar: 'بطاقات التهنئة', en: 'Greeting Cards', icn: '•', cat: 'community', sec: 'community', syn: 'greet greeting cards بطاقات التهنئة', treeOnly: true },
    { id: 'grove', route: 'grove', ar: 'الروضة', en: 'Grove', icn: '•', cat: 'community', sec: 'community', syn: 'grove grove الروضة', treeOnly: true },
    { id: 'khplans', route: 'khplans', ar: 'خطط الختمة', en: 'Khatmah Plans', icn: '•', cat: 'community', sec: 'community', syn: 'khplans khatmah plans خطط الختمة', treeOnly: true },
    { id: 'legacy', route: 'legacy', ar: 'الوصية والأثر', en: 'Legacy', icn: '•', cat: 'community', sec: 'community', syn: 'legacy legacy الوصية والأثر', treeOnly: true },
    { id: 'letter', route: 'letter', ar: 'رسالة لنفسي', en: 'Letter', icn: '•', cat: 'community', sec: 'community', syn: 'letter letter رسالة لنفسي', treeOnly: true },
    { id: 'levels', route: 'levels', ar: 'المستويات', en: 'Levels', icn: '•', cat: 'community', sec: 'community', syn: 'levels levels المستويات', treeOnly: true },
    { id: 'prayfor', route: 'prayfor', ar: 'الدعاء للآخرين', en: 'Pray For', icn: '•', cat: 'community', sec: 'community', syn: 'prayfor pray for الدعاء للآخرين', treeOnly: true },
    { id: 'quests', route: 'quests', ar: 'المهام اليومية', en: 'Daily Quests', icn: '•', cat: 'community', sec: 'community', syn: 'quests daily quests المهام اليومية', treeOnly: true },
    { id: 'race', route: 'race', ar: 'التسابق في الخير', en: 'Good Deeds Race', icn: '•', cat: 'community', sec: 'community', syn: 'race good deeds race التسابق في الخير', treeOnly: true },
    { id: 'reels', route: 'reels', ar: 'المقاطع القصيرة', en: 'Reels', icn: '•', cat: 'community', sec: 'community', syn: 'reels reels المقاطع القصيرة', treeOnly: true },
    { id: 'review', route: 'review', ar: 'المراجعة', en: 'Review', icn: '•', cat: 'community', sec: 'community', syn: 'review review المراجعة', treeOnly: true },
    { id: 'stats', route: 'stats', ar: 'الإحصاءات', en: 'Statistics', icn: '•', cat: 'community', sec: 'community', syn: 'stats statistics الإحصاءات', treeOnly: true },
    { id: 'stream', route: 'stream', ar: 'البث', en: 'Stream', icn: '•', cat: 'community', sec: 'community', syn: 'stream stream البث', treeOnly: true },
    { id: 'tinygoal', route: 'tinygoal', ar: 'هدف صغير', en: 'Tiny Goal', icn: '•', cat: 'community', sec: 'community', syn: 'tinygoal tiny goal هدف صغير', treeOnly: true },
    { id: 'account', route: 'account', ar: 'الحساب', en: 'Account', icn: '•', cat: 'tools', sec: 'tools', syn: 'account account الحساب', treeOnly: true },
    { id: 'batt', route: 'batt', ar: 'البطارية والأداء', en: 'Battery Saver', icn: '•', cat: 'tools', sec: 'tools', syn: 'batt battery saver البطارية والأداء', treeOnly: true },
    { id: 'feedback', route: 'feedback', ar: 'الملاحظات والاقتراحات', en: 'Feedback', icn: '•', cat: 'tools', sec: 'tools', syn: 'feedback feedback الملاحظات والاقتراحات', treeOnly: true },
    { id: 'fonts', route: 'fonts', ar: 'الخطوط', en: 'Fonts', icn: '•', cat: 'tools', sec: 'tools', syn: 'fonts fonts الخطوط', treeOnly: true },
    { id: 'gallery', route: 'gallery', ar: 'المعرض', en: 'Gallery', icn: '•', cat: 'tools', sec: 'tools', syn: 'gallery gallery المعرض', treeOnly: true },
    { id: 'history', route: 'history', ar: 'السجل', en: 'History', icn: '•', cat: 'tools', sec: 'tools', syn: 'history history السجل', treeOnly: true },
    { id: 'notfound', route: 'notfound', ar: 'صفحة غير موجودة', en: 'Not Found', icn: '•', cat: 'tools', sec: 'tools', syn: 'notfound not found صفحة غير موجودة', treeOnly: true },
    { id: 'packs', route: 'packs', ar: 'الحزم والتنزيلات', en: 'Offline Packs', icn: '•', cat: 'tools', sec: 'tools', syn: 'packs offline packs الحزم والتنزيلات', treeOnly: true },
    { id: 'place', route: 'place', ar: 'الموقع والمدينة', en: 'Location', icn: '•', cat: 'tools', sec: 'tools', syn: 'place location الموقع والمدينة', treeOnly: true },
    { id: 'planner', route: 'planner', ar: 'المخطّط', en: 'Planner', icn: '•', cat: 'tools', sec: 'tools', syn: 'planner planner المخطّط', treeOnly: true },
    { id: 'privacy', route: 'privacy', ar: 'الخصوصية', en: 'Privacy', icn: '•', cat: 'tools', sec: 'tools', syn: 'privacy privacy الخصوصية', treeOnly: true },
    { id: 'profile', route: 'profile', ar: 'الملف الشخصي', en: 'Profile', icn: '•', cat: 'tools', sec: 'tools', syn: 'profile profile الملف الشخصي', treeOnly: true },
    { id: 'reports', route: 'reports', ar: 'التقارير', en: 'Reports', icn: '•', cat: 'tools', sec: 'tools', syn: 'reports reports التقارير', treeOnly: true },
    { id: 'setupcheck', route: 'setupcheck', ar: 'فحص الإعداد', en: 'Setup Check', icn: '•', cat: 'tools', sec: 'tools', syn: 'setupcheck setup check فحص الإعداد', treeOnly: true },
    { id: 'galerts', route: 'galerts', ar: 'حديث اليوم والتنبيهات', en: 'Daily hadith and alerts', icn: '•', cat: 'tools', sec: 'tools', syn: 'galerts golden alerts تنبيهات المصحف الذهبي', treeOnly: true },
    { id: 'gapp', route: 'gapp', ar: 'أدوات المسلم', en: 'Muslim tools', icn: '•', cat: 'tools', sec: 'tools', syn: 'gapp golden app المصحف الذهبي', treeOnly: true },
    { id: 'gaudio', route: 'gaudio', ar: 'القرّاء', en: 'Reciters', icn: '•', cat: 'quran', sec: 'quran', syn: 'gaudio golden audio صوتيات المصحف الذهبي', treeOnly: true },
    { id: 'gbadges', route: 'gbadges', ar: 'أوسمة القراءة', en: 'Reading badges', icn: '•', cat: 'community', sec: 'community', syn: 'gbadges golden badges أوسمة المصحف الذهبي', treeOnly: true },
    { id: 'gbeads', route: 'gbeads', ar: 'مسبحة ٣٣ حبة', en: '33-bead ring', icn: '•', cat: 'tools', sec: 'tools', syn: 'gbeads golden beads مسبحة المصحف الذهبي', treeOnly: true },
    { id: 'gbook', route: 'gbook', ar: 'كتاب من المكتبة', en: 'Library book', icn: '•', cat: 'quran', sec: 'quran', syn: 'gbook golden book كتب المصحف الذهبي', treeOnly: true },
    { id: 'gcat', route: 'gcat', ar: 'تصنيفات المكتبة', en: 'Library categories', icn: '•', cat: 'quran', sec: 'quran', syn: 'gcat golden categories فئات المصحف الذهبي', treeOnly: true },
    { id: 'gdash', route: 'gdash', ar: 'لوحة القراءة', en: 'Reading dashboard', icn: '•', cat: 'community', sec: 'community', syn: 'gdash golden dashboard لوحة المصحف الذهبي', treeOnly: true },
    { id: 'gkids', route: 'gkids', ar: 'ركن الأطفال', en: 'Kids corner', icn: '•', cat: 'tools', sec: 'tools', syn: 'gkids golden kids أطفال المصحف الذهبي', treeOnly: true },
    { id: 'glib', route: 'glib', ar: 'نسخ المصحف وكتب العلوم', en: 'Mushaf copies and books', icn: '•', cat: 'quran', sec: 'quran', syn: 'glib golden library مكتبة المصحف الذهبي', treeOnly: true },
    { id: 'gmedia', route: 'gmedia', ar: 'الاستماع', en: 'Listening', icn: '•', cat: 'quran', sec: 'quran', syn: 'gmedia golden media وسائط المصحف الذهبي', treeOnly: true },
    { id: 'golden', route: 'golden', ar: 'المصحف الذهبي', en: 'Golden Mushaf', icn: '•', cat: 'quran', sec: 'golden', syn: 'golden golden mushaf المصحف الذهبي', treeOnly: true },
    { id: 'goldenOld', route: 'goldenOld', ar: 'المصحف الذهبي (السابق)', en: 'Golden (Legacy)', icn: '•', cat: 'quran', sec: 'golden', syn: 'goldenOld golden (legacy) المصحف الذهبي (السابق)', treeOnly: true },
    { id: 'goldenr', route: 'goldenr', ar: 'قارئ المصحف الذهبي', en: 'Golden Reader', icn: '•', cat: 'quran', sec: 'golden', syn: 'goldenr golden reader قارئ المصحف الذهبي', treeOnly: true },
    { id: 'gplayer', route: 'gplayer', ar: 'المشغّل', en: 'Player', icn: '•', cat: 'quran', sec: 'quran', syn: 'gplayer golden player مشغّل المصحف الذهبي', treeOnly: true },
    { id: 'gqmap', route: 'gqmap', ar: 'خريطة القبلة والمساجد', en: 'Qibla and mosque map', icn: '•', cat: 'tools', sec: 'tools', syn: 'gqmap golden map خريطة المصحف الذهبي', treeOnly: true },
    { id: 'greciter', route: 'greciter', ar: 'صفحة القارئ', en: 'Reciter page', icn: '•', cat: 'quran', sec: 'quran', syn: 'greciter golden reciter قرّاء المصحف الذهبي', treeOnly: true },
    { id: 'gsadaqa', route: 'gsadaqa', ar: 'سجل الصدقة', en: 'Sadaqa ledger', icn: '•', cat: 'tools', sec: 'tools', syn: 'gsadaqa golden charity صدقة المصحف الذهبي', treeOnly: true },
    { id: 'gstats', route: 'gstats', ar: 'إحصاءات القراءة والذكر', en: 'Reading and dhikr statistics', icn: '•', cat: 'community', sec: 'community', syn: 'gstats golden stats إحصاءات المصحف الذهبي', treeOnly: true },
    { id: 'gtools', route: 'gtools', ar: 'كل الأدوات', en: 'All tools', icn: '•', cat: 'tools', sec: 'tools', syn: 'gtools golden tools أدوات المصحف الذهبي', treeOnly: true },
    { id: 'gvideo', route: 'gvideo', ar: 'المرئيات', en: 'Videos', icn: '•', cat: 'quran', sec: 'quran', syn: 'gvideo golden video مرئيات المصحف الذهبي', treeOnly: true },
    { id: 'gw2q', route: 'gw2q', ar: 'طريق إلى القرآن', en: 'Way to Qur’an', icn: '•', cat: 'quran', sec: 'golden', syn: 'gw2q way to qur’an طريق إلى القرآن', treeOnly: true },
    /* Phase D (3.99.7): routes shipped since Brief 184b, now in the Living Tree.
       Internal/param/alias screens stay out by design: heritageRead, openitiRead,
       spread, gw2qOld, majeedIndex, search, watch, today, more, ry* Riyad sub-screens. */
    { id: 'awradplus', route: 'awradplus', ar: 'أورادي الشخصية', en: 'My personal awrad', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'awradplus my personal awrad أورادي الشخصية', treeOnly: true },
    { id: 'azkarcol', route: 'azkarcol', ar: 'جوامع الدعاء', en: 'Comprehensive du‘as', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'azkarcol comprehensive du‘as جوامع الدعاء', treeOnly: true },
    { id: 'azkarplus', route: 'azkarplus', ar: 'الأذكار والدعاء', en: 'Adhkar & du‘a', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'azkarplus adhkar & du‘a الأذكار والدعاء', treeOnly: true },
    { id: 'azkarset', route: 'azkarset', ar: 'أذكار الصباح والمساء', en: 'Morning and evening adhkar', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'azkarset morning and evening adhkar أذكار الصباح والمساء', treeOnly: true },
    { id: 'creation', route: 'creation', ar: 'آيات الله في الكون', en: 'Signs in creation', icn: '•', cat: 'learn', sec: 'learn', syn: 'creation signs in creation آيات الله في الكون', treeOnly: true },
    { id: 'excusedMode', route: 'excusedMode', ar: 'العذر وقضاء الصيام', en: 'Excused Pause & Qada Fasts', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'excusedMode excused pause & qada fasts العذر وقضاء الصيام', treeOnly: true },
    { id: 'explore', route: 'explore', ar: 'قصص ودروس', en: 'Stories and lessons', icn: '•', cat: 'learn', sec: 'learn', syn: 'explore استكشف قصص دروس خطب stories lessons', treeOnly: true },
    { id: 'habit', route: 'habit', ar: 'عادة اليوم', en: 'Daily habit', icn: '•', cat: 'daily', sec: 'daily', syn: 'habit daily habit عادة اليوم', treeOnly: true },
    { id: 'hadith', route: 'hadith', ar: 'الحديث', en: 'Hadith', icn: '•', cat: 'learn', sec: 'learn', syn: 'hadith hadith الحديث', treeOnly: true },
    { id: 'halal', route: 'halal', ar: 'الحلال والمساجد القريبة', en: 'Halal food & mosques nearby', icn: '•', cat: 'daily', sec: 'daily', syn: 'halal halal food & mosques nearby الحلال والمساجد القريبة', treeOnly: true },
    { id: 'heritage', route: 'heritage', ar: 'مكتبة التراث', en: 'Heritage Library', icn: '•', cat: 'learn', sec: 'learn', syn: 'heritage heritage library مكتبة التراث', treeOnly: true },
    { id: 'irab', route: 'irab', ar: 'إعراب الآيات', en: 'Ayah I‘rab', icn: '•', cat: 'quran', sec: 'quran', syn: 'irab ayah i‘rab إعراب الآيات', treeOnly: true },
    { id: 'kidw', route: 'kidw', ar: 'عالم الأطفال', en: 'Kids’ world', icn: '•', cat: 'learn', sec: 'learn', syn: 'kidw kids’ world عالم الأطفال', treeOnly: true },
    { id: 'langpacks', route: 'langpacks', ar: 'حزم اللغات', en: 'Language packs', icn: '•', cat: 'tools', sec: 'tools', syn: 'langpacks language packs حزم اللغات', treeOnly: true },
    { id: 'learn', route: 'learn', ar: 'تعلّم', en: 'Learn', icn: '•', cat: 'learn', sec: 'learn', syn: 'learn learn تعلّم', treeOnly: true },
    { id: 'mosques', route: 'mosques', ar: 'المساجد', en: 'Mosques', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'mosques mosques المساجد', treeOnly: true },
    { id: 'mushafs', route: 'mushafs', ar: 'كل المصاحف', en: 'All mushafs', icn: '•', cat: 'quran', sec: 'quran', syn: 'mushafs all mushafs كل المصاحف', treeOnly: true },
    { id: 'newmuslim', route: 'newmuslim', ar: 'المسلم الجديد', en: 'New to Islam', icn: '•', cat: 'learn', sec: 'learn', syn: 'newmuslim new to islam المسلم الجديد', treeOnly: true },
    { id: 'openiti', route: 'openiti', ar: 'مكتبة التراث المفتوحة', en: 'Open Heritage Library', icn: '•', cat: 'learn', sec: 'learn', syn: 'openiti open heritage library مكتبة التراث المفتوحة', treeOnly: true },
    { id: 'paths', route: 'paths', ar: 'مسارات منظمة', en: 'Structured paths', icn: '•', cat: 'learn', sec: 'learn', syn: 'paths structured paths مسارات منظمة', treeOnly: true },
    { id: 'pstyle', route: 'pstyle', ar: 'شكل الصور', en: 'Picture style', icn: '•', cat: 'tools', sec: 'look', syn: 'pstyle picture style شكل الصور', treeOnly: true },
    { id: 'qtafsir', route: 'qtafsir', ar: 'التفسير الميسر', en: 'Tafsir al-Muyassar', icn: '•', cat: 'quran', sec: 'quran', syn: 'qtafsir tafsir al-muyassar التفسير الميسر', treeOnly: true },
    { id: 'ramadanplus', route: 'ramadanplus', ar: 'رمضان والزكاة والتقويم', en: 'Ramadan, zakat & calendar', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'ramadanplus ramadan, zakat & calendar رمضان والزكاة والتقويم', treeOnly: true },
    { id: 'readprefs', route: 'readprefs', ar: 'عرض القراءة', en: 'Reading display', icn: '•', cat: 'quran', sec: 'quran', syn: 'readprefs reading display عرض القراءة', treeOnly: true },
    { id: 'recite', route: 'recite', ar: 'سمّع عليّ', en: 'Recite to SANAD', icn: '•', cat: 'quran', sec: 'quran', syn: 'recite recite to sanad سمّع عليّ', treeOnly: true },
    { id: 'reciteb', route: 'reciteb', ar: 'دفتر الأخطاء', en: 'Mistake notebook', icn: '•', cat: 'quran', sec: 'quran', syn: 'reciteb mistake notebook دفتر الأخطاء', treeOnly: true },
    { id: 'salawat', route: 'salawat', ar: 'الصلاة على النبي ﷺ', en: 'Salawat counter', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'salawat salawat counter الصلاة على النبي ﷺ', treeOnly: true },
    { id: 'seerah', route: 'seerah', ar: 'مسارات السيرة', en: 'Seerah routes', icn: '•', cat: 'learn', sec: 'learn', syn: 'seerah seerah routes مسارات السيرة', treeOnly: true },
    { id: 'srs', route: 'srs', ar: 'كلمات القرآن', en: 'Qur’anic words', icn: '•', cat: 'quran', sec: 'quran', syn: 'srs qur’anic words كلمات القرآن', treeOnly: true },
    { id: 'studio', route: 'studio', ar: 'استوديو البطاقات والفيديو', en: 'Cards & Video Studio', icn: '•', cat: 'tools', sec: 'tools', syn: 'studio cards & video studio استوديو البطاقات والفيديو', treeOnly: true },
    { id: 'tales', route: 'tales', ar: 'القصص', en: 'Stories', icn: '•', cat: 'learn', sec: 'learn', syn: 'tales stories القصص', treeOnly: true },
    { id: 'tasbih', route: 'tasbih', ar: 'التسبيح', en: 'Tasbih', icn: '•', cat: 'prayer', sec: 'prayer', syn: 'tasbih tasbih التسبيح', treeOnly: true },
    { id: 'voiceSearch', route: 'voiceSearch', ar: 'ابحث بصوتك في القرآن', en: 'Voice Ayah Search', icn: '•', cat: 'quran', sec: 'quran', syn: 'voiceSearch voice ayah search ابحث بصوتك في القرآن', treeOnly: true },
  ];
  const ALL_TOOLS = CANONICAL_20.concat(EXTRA_TOOLS, LIVING_TREE_EXTRAS);
  window.ATHAR_ROUTE_LBL = r => { const x = ALL_TOOLS.find(i => i.route === r); return x ? (isAr() ? x.ar : x.en) : ''; };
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
    if (r === 'qiraat') return t('القراءات', 'Qira’at');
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
            ['search', t('بحث القرآن', 'Search Qur’an'), '🔎', null, 'icon-quran-search.webp'],
            ['majeed', t('القرآن المجيد', 'Quran Majeed'), '📖', null, 'icon-mushaf-3d.webp'],
            ['tayiba', t('قرآن طيبة', 'Quran Tayiba'), '📖', null, 'icon-continue-quran.webp']
          ]},
          { id: 'study', lbl: t('الدراسة', 'STUDY'), items: [
            ['fawasil', t('العلامات والفواصل', 'Bookmarks · Fawasil'), '🔖', null, 'icon-fawasil.webp'],
            ['khatmah', t('الختمة', 'Khatmah'), '✓', null, 'icon-khatmah.webp'],
            ['hifzstudio', t('التسميع والحفظ', 'Tasmee’ · Hifz'), '🧠', null, 'icon-q-hifz.webp'],
            ['qtafsir', t('التفسير والترجمة', 'Tafsir · Translation'), '📜', null, 'icon-tafsir.webp']
          ]},
          { id: 'audio', lbl: t('الصوت والمزيد', 'AUDIO + MORE'), items: [
            ['audio', t('القرّاء والصوت', 'Reciters · Audio'), '🎧', null, 'icon-reciters.webp'],
            ['qiraat', t('القراءات', 'Qira’at'), '📚', null, 'icon-qiraat.webp'],
            ['downloads', t('التنزيلات', 'Downloads'), '⬇', null, 'icon-downloads.webp'],
            ['readprefs', t('إعدادات القرآن', 'Qur’an settings'), '⚙', null, 'icon-quran-settings.webp']
          ]}
        ],
        foot: t('نص القرآن: تنزيل (CC BY 3.0). ', 'Qur’an: Tanzil (CC BY 3.0). ')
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
            ['settings', t('ليلي · المظهر', 'Night · Theme'), '☾', { sec: 'look' }, 'icon-night-theme.webp'],
            ['majeed', t('القرآن المجيد', 'Quran Majeed'), '📖', null, 'icon-mushaf-3d.webp'],
            ['tayiba', t('قرآن طيبة', 'Quran Tayiba'), '📖', null, 'icon-continue-quran.webp']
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
            ['qiraat', t('القراءات', 'Qira’at'), '📚', null, 'icon-qiraat.webp']
          ]}
        ],
        foot: UH(t('اضغط مطوّلًا على العنوان لإظهار الأسماء. ', 'Hold header for labels. '))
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
  let treeCache = null, treeLang = '', treeCount = -1;
  const TREE_KEY = 'athar.sb.tree';
  function treeOpen() { try { return JSON.parse(localStorage.getItem(TREE_KEY) || '{}') || {}; } catch (_) { return {}; } }
  function setTreeOpen(id, on) { const o = treeOpen(); o[id] = on ? 1 : 0; try { localStorage.setItem(TREE_KEY, JSON.stringify(o)); } catch (_) {} }
  function getTree() {
    const lang = (window.__athar2 && window.__athar2.S && window.__athar2.S.lang) || 'en';
    const cnt = (window.__athar2 && window.__athar2.SCREENS) ? Object.keys(window.__athar2.SCREENS).length : -1;
    if (treeCache && treeLang === lang && treeCount === cnt) return treeCache;
    try { treeCache = (window.__athar2 && window.__athar2.toolTree) ? window.__athar2.toolTree() : []; } catch (_) { treeCache = []; }
    treeLang = lang; treeCount = cnt; return treeCache;
  }
  const escT = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function treeHtml(q, r) {
    const canon = new Set(CANONICAL_20.map(x => x.route)); const open = treeOpen();
    const SEC_LBL = { quran: ['القرآن', 'Qur’an'], prayer: ['الصلاة', 'Prayers'], daily: ['الأذكار واليوم', 'Daily & Adhkar'], learn: ['التعلّم', 'Learn'], community: ['المجتمع', 'Community'], tools: ['الأدوات', 'Tools'], golden: ['المصحف الذهبي', 'Golden Mushaf'] };
    const base = getTree().map(g => ({ ...g, items: g.items.slice() }));
    const seen = new Set(canon); base.forEach(g => g.items.forEach(x => seen.add(x.r)));
    const byId = new Map(base.map(g => [g.id, g]));
    const itemByR = new Map(); base.forEach(g => g.items.forEach(x => { if (!itemByR.has(x.r)) itemByR.set(x.r, x); }));
    LIVING_TREE_EXTRAS.forEach(e => { const key = e.route + JSON.stringify(e.p || {}); if (seen.has(key)) { const ex = itemByR.get(e.route); if (ex) ex.syn = [ex.syn, e.syn, e.ar, e.en].filter(Boolean).join(' '); return; } seen.add(key); const bid = e.sec || e.cat || 'tools'; let g = byId.get(bid); if (!g) { const sl = SEC_LBL[bid] || [bid, bid]; g = { id: bid, label: t(sl[0], sl[1]), items: [] }; base.push(g); byId.set(bid, g); } const it = { r: e.route, p: e.p || {}, label: isAr() ? e.ar : e.en, syn: [e.syn, e.ar, e.en].filter(Boolean).join(' ') }; g.items.push(it); itemByR.set(e.route, it); });
    const groups = base.map(g => ({ ...g, items: g.items.filter(x => (!canon.has(x.r) || (x.p && x.p.in)) && (!q || (x.label + ' ' + x.r + ' ' + (x.syn || '')).toLowerCase().includes(q))) })).filter(g => g.items.length);
    if (!groups.length) return '';
    return `<div class="sb-tree" data-sb-tree><div class="sb-group-lbl">${t('كل الصفحات', 'Every page')}</div>${groups.map(g => {
      const isOpen = q ? true : (open[g.id] === 1 || g.items.some(x => x.r === r));
      return `<details class="sb-branch" data-sb-branch="${g.id}" ${isOpen ? 'open' : ''}><summary><span class="sb-branch-lbl">${escT(g.label)}</span><span class="sb-num">${g.items.length}</span></summary><div class="sb-leaves">${g.items.map(x => `<button type="button" class="sb-leaf${x.r === r ? ' active' : ''}" data-sb-go="${escT(x.r)}" data-sb-p='${escT(JSON.stringify(x.p || {}))}' aria-label="${escT(x.label)}"${x.r === r ? ' aria-current="page"' : ''}>${escT(x.label)}</button>`).join('')}</div></details>`;
    }).join('')}</div>`;
  }


  /* 3.39.64: page-related tools for easy reach. Every main page family gets its
     own organised set of 24 icon tools at the top of the sidebar body, above
     the canonical Main tools 1-20 and the Every-page tree, all in the one
     continuous sb-body scroll (no paging, no nested scroller). Majeed and
     Tayiba sit with the mushafs on Today/Qur'an/Mushaf/Learn/Tools pages. */
  const PT_ICON = { today:'icon-today.webp', quran:'icon-quran-3d.webp', majeed:'icon-mushaf-3d.webp', tayiba:'icon-continue-quran.webp', printed:'icon-mushaf-3d.webp', reader:'icon-q-continue.webp', spread:'icon-spread.webp', readprefs:'icon-quran-settings.webp', search:'icon-search-3d.webp', prayers:'icon-prayers-3d.webp', salah:'icon-prayers.webp', qibla:'icon-qibla-3d.webp', timetable:'icon-prayer-times.webp', tracker:'icon-target.webp', daytimes:'icon-next-prayer.webp', nafl:'icon-night-theme.webp', sunnahs:'icon-hadith.webp', reminders:'icon-notifications.webp', hcal:'icon-calendar-hijri-3d.webp', mosques:'icon-mosques-3d.webp', halal:'icon-masjid.webp', ramadan:'icon-ramadan-3d.webp', zakat:'icon-zakat-3d.webp', forbidden:'icon-recent-clock-3d.webp', hajj:'icon-masjid.webp', fasting:'icon-ramadan.webp', qada:'icon-calendar.webp', adhkar:'icon-adhkar-3d.webp', moods:'icon-dua-hisn-3d.webp', athar:'icon-tasbih-3d.webp', dhikr:'icon-dhikr.webp', gbeads:'icon-misbaha.webp', rabbana:'icon-dua.webp', dualist:'icon-dua-list.webp', heartdua:'icon-dua.webp', ruqyah:'icon-hisn.webp', names:'icon-favourite-star-3d.webp', calm:'icon-night-theme.webp', walk:'icon-athar.webp', car:'icon-listen-3d.webp', bless:'icon-giving-3d.webp', journal:'icon-trace.webp', reflect:'icon-highlight.webp', khatmah:'icon-khatmah-3d.webp', khplans:'icon-wird.webp', gkhatmah:'icon-group-khatmah-3d.webp', hifzstudio:'icon-hifz-3d.webp', recall:'icon-q-hifz.webp', audio:'icon-reciters.webp', playlist:'icon-listen-3d.webp', fawasil:'icon-fawasil-3d.webp', notes:'icon-highlight.webp', topics:'icon-surah-index.webp', askq:'icon-quran-search.webp', compare:'icon-translation.webp', roots:'icon-arabic-3d.webp', tajweed:'icon-tajweed-3d.webp', downloads:'icon-downloads.webp', qalign:'icon-ocr-align-3d.webp', qtafsir:'icon-tafsir-3d.webp', wbw:'icon-word-tap.webp', qiraat:'icon-qiraat-3d.webp', qpath:'icon-reader-qiraat.webp', library:'icon-library-3d.webp', hadith:'icon-hadith-3d.webp', sanad:'icon-guide-sanad-3d.webp', qaida:'icon-arabic-3d.webp', kids:'icon-kids-3d.webp', trace:'icon-trace-writing-3d.webp', stories:'icon-seerah-3d.webp', courses:'icon-learn.webp', watch:'icon-channels.webp', riyad:'icon-riyad-3d.webp', profile:'icon-circles.webp', studio:'icon-create-card.webp', dawah:'icon-dawah-3d.webp', boards:'icon-target.webp', reels:'icon-share-post.webp', stream:'icon-channels-3d.webp', family:'icon-family-elder-3d.webp', greet:'icon-create-card.webp', gift:'icon-giving-3d.webp', prayfor:'icon-dua.webp', race:'icon-target.webp', badges:'icon-favourite-star-3d.webp', levels:'icon-target.webp', stats:'icon-target.webp', widgets:'icon-widgets-3d.webp', settings:'icon-settings-3d.webp', more:'icon-more.webp', packs:'icon-downloads-storage-3d.webp', gallery:'icon-riyad-feed.webp', fonts:'icon-language.webp', place:'icon-qibla-compass.webp', planner:'icon-calendar.webp', privacy:'icon-help.webp', feedback:'icon-share-post.webp', reports:'icon-dhikr-history.webp', history:'icon-recent-clock-3d.webp', account:'icon-circles.webp' };
  const PT_LABEL = { today:['اليوم','Today'], more:['المزيد','More'], search:['البحث','Search'], reader:['متابعة القراءة','Continue reading'], printed:['المصحف المطبوع','Printed Mushaf'], spread:['مفرد · مزدوج','Single · Spread'], readprefs:['إعدادات القرآن','Qur’an settings'], mosques:['المساجد','Mosques'], audio:['الاستماع','Listen'], hifzstudio:['الحفظ والتسميع','Hifz'], athar:['التسبيح','Tasbih'], dhikr:['الذكر','Dhikr'], moods:['الدعاء والحصن','Dua / Hisn'], gbeads:['المسبحة','Misbaha'], bless:['البركات','Blessings'], journal:['المذكّرات','Journal'], reflect:['التفكّر','Reflection'], watch:['المشاهدة','Watch'], majeed:['القرآن المجيد','Quran Majeed'], tayiba:['قرآن طيبة','Quran Tayiba'] };
  const PAGE_TOOLS = {
    today:   ['quran','majeed','tayiba','prayers','adhkar','qibla','athar','moods','khatmah','hifzstudio','audio','reader','timetable','mosques','ramadan','zakat','library','hadith','riyad','sanad','widgets','settings','search','more'],
    quran:   ['reader','quran','majeed','tayiba','printed','search','khatmah','hifzstudio','recall','qtafsir','wbw','audio','playlist','qiraat','qpath','fawasil','notes','topics','askq','compare','roots','tajweed','downloads','qalign'],
    mushaf:  ['reader','printed','majeed','tayiba','quran','search','spread','fawasil','notes','qtafsir','wbw','audio','studio','qiraat','khatmah','hifzstudio','recall','topics','askq','downloads','settings','readprefs','tajweed','roots'],
    prayer:  ['prayers','salah','qibla','timetable','tracker','daytimes','nafl','sunnahs','reminders','hcal','mosques','ramadan','zakat','forbidden','hajj','fasting','qada','adhkar','moods','settings','search','widgets','sanad','more'],
    tasbih:  ['athar','dhikr','gbeads','adhkar','moods','rabbana','dualist','heartdua','ruqyah','names','sunnahs','calm','walk','car','quran','prayers','qibla','khatmah','stats','reminders','settings','search','riyad','library','more'],
    daily:   ['adhkar','moods','athar','dhikr','rabbana','dualist','heartdua','ruqyah','names','sunnahs','calm','walk','car','bless','journal','reflect','quran','prayers','khatmah','stats','reminders','settings','search','more'],
    khatmah: ['khatmah','khplans','gkhatmah','quran','reader','majeed','tayiba','printed','hifzstudio','recall','audio','playlist','fawasil','notes','topics','stats','reminders','ramadan','adhkar','moods','settings','search','riyad','more'],
    learn:   ['library','hadith','sanad','qiraat','qpath','tajweed','qaida','kids','trace','names','stories','courses','watch','qtafsir','wbw','roots','topics','askq','compare','quran','majeed','tayiba','search','settings'],
    riyad:   ['riyad','profile','studio','dawah','boards','reels','stream','family','gkhatmah','greet','gift','prayfor','race','badges','levels','stats','widgets','quran','adhkar','moods','khatmah','search','settings','more'],
    tools:   ['more','search','settings','widgets','downloads','packs','gallery','fonts','place','planner','privacy','feedback','reports','history','account','quran','majeed','tayiba','prayers','adhkar','athar','library','riyad','sanad']
  };
  function pageFamily(r) {
    if (r === 'quran') return 'quran';
    if (/^(reader|printed|spread|majeed|tayiba|goldenr|golden)$/.test(r)) return 'mushaf';
    if (/^(prayers|salah|qibla|timetable|tracker|ramadan|zakat|hcal|daytimes|nafl|reminders|mosques|halal|masjid|forbidden|hajj|fasting|qada|qadasalah|sunnahs)$/.test(r)) return 'prayer';
    if (/^(athar|dhikr|tasbih|gbeads)$/.test(r)) return 'tasbih';
    if (/^(adhkar|moods|ruqyah|rabbana|dualist|heartdua|calm|walk|car|bless|journal|reflect)$/.test(r)) return 'daily';
    if (/^(khatmah|gkhatmah|khplans)$/.test(r)) return 'khatmah';
    if (/^(library|hadith|tajweed|qaida|kids|trace|stories|courses|sanad|qiraat|qpath|names|watch)$/.test(r)) return 'learn';
    if (/^(riyad|profile|studio|dawah|boards|reels|stream|family|greet|gift|prayfor|race|badges|levels|stats)$/.test(r)) return 'riyad';
    if (r === 'today' || r === 'home' || !r) return 'today';
    return 'tools';
  }
  function pageToolsHtml(r, q) {
    const fam = pageFamily(r);
    const items = (PAGE_TOOLS[fam] || PAGE_TOOLS.tools).map(rt => {
      const m = ALL_TOOLS.find(x => x.route === rt);
      const lbl = PT_LABEL[rt] ? t(PT_LABEL[rt][0], PT_LABEL[rt][1]) : (m ? (isAr() ? m.ar : m.en) : (window.ATHAR_RLBL && window.ATHAR_RLBL(rt)) || rt);
      return { rt, lbl, icon: PT_ICON[rt] || (m && m.icon) || 'icon-quick-tools-3d.webp' };
    }).filter(x => !q || (x.lbl + ' ' + x.rt).toLowerCase().includes(q));
    if (!items.length) return '';
    return `<div data-sb-page-tools="${fam}"><div class="sb-group-lbl">${t('أدوات الصفحة', 'Page tools')} (<span class="sb-num">${items.length}</span>)</div><div class="sb-list">${items.map(x =>
      `<button type="button" class="sb-item${x.rt === r ? ' active' : ''}" data-sb-go="${x.rt}" data-sb-page="1" data-icon="${x.icon}" title="${x.lbl}" aria-label="${x.lbl}"><span class="sb-item-ico" aria-hidden="true">${icoHtml(x.icon, '✦')}</span><span class="sb-item-lbl">${x.lbl}</span></button>`).join('')}</div></div><div class="sb-sep" aria-hidden="true"></div>`;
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
        <div style="min-width:0"><div class="sb-crumb" aria-label="${t('مسار الصفحة', 'Breadcrumb')}">${(() => { const home = t('الرئيسية', 'Home'); const br = cfg.title; const r = routeName(); const m = ALL_TOOLS.find(x => x.route === r || x.id === r); const lf = m ? (isAr() ? m.ar : m.en) : br; const norm = s => String(s || '').toLowerCase().replace(/[\u2019'`]/g, '').trim(); return norm(br) === norm(lf) ? `${home} / ${br}` : `${home} / ${br} / ${lf}`; })()}</div><b>${cfg.title}</b><span class="sb-sub">${cfg.sub}</span></div>
        <button type="button" class="sb-x" data-sb-close aria-label="${t('إغلاق القائمة', 'Close menu')}">×</button>
      </div>
      <div class="sb-hint">${UH(t('اضغط مطوّلًا على العنوان لإظهار/إخفاء الأسماء', 'Hold header for labels'))}</div>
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
        ${pageToolsHtml(r, q)}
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
          <div class="qt-sec-head"><h3 class="qt-sec-title">${t('القوائم الرئيسية', 'Main menus')}</h3></div>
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

        <div class="qt-foot">${UH(t('اضغط مطوّلًا على أي أداة لتثبيتها في المفضّلة.  المشاركة العامة مقيّدة. لا إعلانات أو اشتراكات.', 'Long-press any tool to pin/unpin Favourite.  Public sharing gated. No ads or paywalls.'))}</div>
      </div>
    `;

    const cl = qtOverlay.querySelector('[data-qt-close]');
    if (cl) cl.onclick = () => closeQT(true);

    const mn = qtOverlay.querySelector('[data-qt-menu]');
    if (mn) mn.onclick = () => { closeQT(false); openPanel(); };

    const si = qtOverlay.querySelector('[data-qt-search]');
    if (si) si.oninput = () => {
      const pos = si.selectionStart;
      qtQuery = si.value;
      renderQT();
      const ns = qtOverlay.querySelector('[data-qt-search]');
      if (ns) { ns.focus(); try { ns.setSelectionRange(pos, pos); } catch (_) {} }
    };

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
    const focusFirst = () => { const first = panel.querySelector('input[type="search"], [data-sb-search], .sb-item, button:not(.sb-close)'); if (panelOpen && first && !panel.contains(document.activeElement)) first.focus({ preventScroll: true }); };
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
