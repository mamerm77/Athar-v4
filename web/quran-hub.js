/* ATHAR Qur'an page: full organisation into 20 doors (Arwa, 2027-01-02,
   اعتماد التنظيم الكامل). The Qur'an page shows ONLY the 20 doors, each a
   full-bleed ATHAR artwork tile with its name written on the artwork. No
   surah, text or search directly under Qur'an. Each door opens an interior
   listing ONLY its own related functions (existing screens, moved not
   removed, at most 2 taps from Qur'an). «المصحف القياسي النصي» and
   «النص والترجمة» still open the original Qur'an interior (surahs/juz/
   bookmarks tabs, search, hero, modes unchanged); old addresses keep
   working: #quran/<tab> opens that interior, #quran/<tab>/standard|text
   name the entry, and #quran/door/<key> opens a door interior.
   Golden and Tayiba are separate doors, never merged. Mushaf library keeps
   57 editions, 4 per row on phones, first-pages preview, downloaded state
   (the existing mushafs screens). Artwork is ATHAR's own (art/scene +
   art/obj). SANAD untouched; Qur'an text never animated; all free. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.SCREENS.quran || !X.L) return setTimeout(boot, 200);
if (X.SCREENS.quran._qh) return;
const { L, esc } = X;
const orig = X.SCREENS.quran;
let lastIn = 'standard';
/* key, Arabic name, English name, ATHAR 3D object, ATHAR scene,
   Arabic description, English description,
   entries: [destination, Arabic, English, object]
   destination: go:<route> | in:<standard|text>:<tab> | act:editions | act:goto */
const DOORS = [
  ['standard', 'المصحف القياسي النصي', 'Standard Text Mushaf', 'printed', 'niche-night',
    'قراءة ودراسة النص: السور والأجزاء', 'Read and study the text: surahs and juz',
    [['in:standard:surah', 'السور', 'Surahs', 'quran'], ['in:standard:juz', 'الأجزاء', 'Juz', 'index'],
     ['go:reader', 'متابعة القراءة', 'Continue reading', 'reader'], ['act:goto', 'انتقال: سورة / آية / صفحة / جزء', 'Go to: surah / ayah / page / juz', 'qsearch']]],
  ['majeed', 'القرآن المجيد', 'Quran Majeed', 'majeed', 'sea-blue',
    'قراءة متصلة وتظليل الآية أثناء التلاوة', 'Continuous reading with ayah highlighting',
    [['go:majeed', 'فتح القرآن المجيد', 'Open Quran Majeed', 'majeed'], ['go:majeedIndex', 'فهرس المجيد والانتقال', 'Majeed index & go to', 'index']]],
  ['golden', 'القرآن الذهبي', 'Golden Quran', 'golden', 'hall-amber',
    'إصدار ذهبي مستقل بصفحاته', 'Its own golden edition, with its pages',
    [['go:golden', 'فتح القرآن الذهبي', 'Open the Golden Quran', 'golden'], ['go:goldenr', 'قارئ الذهبي', 'Golden reader', 'reader']]],
  ['tayiba', 'مصحف طيبة', 'Tayiba Mushaf', 'tayiba', 'garden-green',
    'إصدار طيبة مستقل بصفحاته، لا يُدمج مع الذهبي', 'Its own Tayiba edition, never merged with Golden',
    [['go:tayiba', 'فتح مصحف طيبة', 'Open Tayiba Mushaf', 'tayiba']]],
  ['printed', 'المصحف المطبوع', 'Printed Mushaf', 'printed', 'paper-green',
    'المدينة الجديد أولاً ثم الأخضر، صفحة صفحة', 'New Madinah first, then Green, page by page',
    [['go:printed', 'فتح الصفحة', 'Open the page', 'printed'], ['go:spread', 'مفرد · مزدوج', 'Single · Spread', 'qpage'],
     ['go:readprefs', 'إعدادات القراءة', 'Reading settings', 'readprefs']]],
  ['qiraat', 'القراءات', 'Qira’at', 'qiraat', 'night-violet',
    'القراءات ورواياتها ومصاحفها', 'The qira’at, their riwayat and mushafs',
    [['go:qiraat', 'القراءات والروايات', 'Qira’at & riwayat', 'qiraat'], ['go:qmushafs', 'مصاحف القراءات', 'Qira’at mushafs', 'qmushafs'],
     ['go:qlisten', 'استماع للقراءات', 'Listen to qira’at', 'qlisten'], ['go:qfind', 'بحث في القراءات', 'Search qira’at', 'qfind'],
     ['go:qimam', 'الأئمة القرّاء', 'Imams of qira’at', 'qiraat'], ['go:qpath', 'مسار الروايات', 'Riwayat study path', 'qpath'],
     ['go:qdrill', 'تدريب القراءات', 'Qira’at drill', 'qdrill']]],
  ['tafsir', 'التفسير', 'Tafsir', 'mtafsir', 'lattice-violet',
    'تفسير الآية ومعانيها', 'The meaning of the ayah, explained',
    [['go:mtafsir', 'التفسير', 'Tafsir', 'mtafsir'], ['go:itafsir', 'التفسير التفاعلي', 'Interactive tafsir', 'itafsir'],
     ['go:topics', 'موضوعات القرآن', 'Qur’an topics', 'topics']]],
  ['irab', 'الإعراب', 'I‘rab', 'irab', 'paper-blue',
    'إعراب كل آية كلمة كلمة', 'Every ayah parsed, word by word',
    [['go:irab', 'الإعراب', 'I‘rab', 'irab'], ['go:roots', 'جذور الكلمات', 'Word roots', 'roots'],
     ['go:wordbank', 'بنك الكلمات والمعجم', 'Word bank & lexicon', 'wordbank']]],
  ['downloaded', 'المصاحف المنزّلة', 'Downloaded Mushafs', 'downloads', 'paper-teal',
    'ما على جهازك فقط، يفتح دون إنترنت', 'What is on your device only, opens offline',
    [['go:mushafs', 'المنزّلة على الجهاز وحجمها', 'Downloaded on device & sizes', 'mushafs'],
     ['go:downloads', 'التنزيلات والتخزين', 'Downloads & storage', 'downloads'], ['go:packs', 'حزم المحتوى', 'Content packs', 'packs']]],
  ['mushaf-library', 'مكتبة المصاحف', 'Mushaf Library', 'mushafs', 'hall-blue',
    '57 مصحفاً — 4 في السطر، معاينة أول صفحتين', '57 mushafs — 4 per row, preview the first pages',
    [['act:editions', 'كل الإصدارات (57)', 'All editions (57)', 'mushafs'], ['go:qullib', 'مكتبة المصاحف', 'Mushaf library', 'qullib'],
     ['go:mushafs', 'كل المصاحف: منزّل / غير منزّل', 'All mushafs: downloaded or not', 'mushafs']]],
  ['listening', 'الاستماع', 'Listening', 'audio', 'sea-violet',
    'استماع وتتبع الآية', 'Listen and follow the ayah',
    [['go:gmedia', 'الاستماع', 'Listening', 'gmedia'], ['go:audio', 'القرّاء', 'Reciters', 'audio'],
     ['go:playlist', 'قوائم التشغيل والتكرار', 'Playlists & repetition', 'playlist'], ['go:gaudio', 'صوتيات القرّاء', 'Reciter audio', 'gaudio'],
     ['go:stream', 'البث', 'Streaming', 'stream']]],
  ['hifz', 'الحفظ والتكرار', 'Hifz & Repetition', 'hifzstudio', 'mount-violet',
    'تكرار ومراجعة واختبار', 'Repeat, review and test',
    [['go:hifzstudio', 'استوديو الحفظ', 'Hifz studio', 'hifzstudio'], ['go:recite', 'التسميع', 'Recite', 'recite'],
     ['go:review', 'المراجعة', 'Review', 'review'], ['go:recall', 'الاسترجاع', 'Active recall', 'recall'],
     ['go:mistakes', 'الأخطاء الشائعة', 'Common mistakes', 'mistakes'], ['go:srs', 'التكرار المتباعد', 'Spaced repetition', 'srs'],
     ['go:coach', 'مدرّب الحفظ', 'Hifz coach', 'coach']]],
  ['khatmah', 'الختمة والورد', 'Khatmah & Wird', 'khatmah', 'niche-plum',
    'وردك اليومي حتى الختم، بابه وحده', 'Your daily wird to the khatm, its own door',
    [['go:khatmah', 'الختمة والورد', 'Khatmah & wird', 'khatmah'], ['go:khplans', 'خطط الختمة', 'Khatmah plans', 'khplans'],
     ['go:plan', 'خطة القراءة', 'Reading plan', 'plan'], ['go:gkhatmah', 'ختمة جماعية', 'Group khatmah', 'gkhatmah']]],
  ['kids', 'مصحف الأطفال', 'Kids Mushaf', 'kids', 'garden-blue',
    'تعلم هادئ آمن ببوابة ولي الأمر', 'Calm, safe learning behind the parental gate',
    [['go:gkids', 'ركن الأطفال', 'Kids corner', 'gkids'], ['go:qaida', 'القاعدة النورانية', 'Noorani Qaida', 'qaida'],
     ['go:kids', 'الأطفال', 'Kids', 'kids'], ['go:kidw', 'عالم الأطفال', 'Kids world', 'kidw']]],
  ['text', 'النص والترجمة', 'Text & Translation', 'wbw', 'paper-amber',
    'النص مع ترجمته لغة لغة', 'The text with its translation, language by language',
    [['in:text:surah', 'النص والترجمة', 'Text & translation', 'reader'], ['go:wbw', 'الترجمة والكلمات', 'Translation & words', 'wbw'],
     ['go:compare', 'مقارنة الترجمات', 'Compare translations', 'compare']]],
  ['search', 'البحث والانتقال', 'Search & Go To', 'qsearch', 'niche-blue',
    'سورة، آية، كلمة، جزء، صفحة', 'Surah, ayah, word, juz, page',
    [['go:qsearch', 'بحث آية وكلمة', 'Search ayah & word', 'qsearch'], ['go:find', 'بحث', 'Find', 'search'],
     ['go:search', 'بحث شامل', 'Search everything', 'search'], ['go:voiceSearch', 'بحث بالصوت', 'Voice search', 'voiceSearch'],
     ['act:goto', 'انتقال: سورة / آية / صفحة / جزء', 'Go to: surah / ayah / page / juz', 'index']]],
  ['bookmarks', 'العلامات', 'Bookmarks', 'fawasil', 'paper-violet',
    'علاماتك وملاحظاتك ومتابعة القراءة', 'Your bookmarks, notes and place',
    [['in:standard:bookmarks', 'العلامات المرجعية', 'Bookmarks', 'fawasil'], ['go:fawasil', 'الفواصل والعلامات', 'Bookmarks & fawasil', 'fawasil'],
     ['go:qbm', 'علامات المصحف', 'Mushaf bookmarks', 'qbm'], ['go:notes', 'الملاحظات', 'Notes', 'notes']]],
  ['download', 'تنزيل المصاحف', 'Download Mushafs', 'downloads', 'hall-teal',
    'تنزيل للعمل دون إنترنت', 'Download to work offline',
    [['go:gw2q', 'تنزيل المصاحف', 'Download mushafs', 'gw2q'], ['go:mushafs', 'اختيار المصحف وحجم الحزمة', 'Choose a mushaf & pack size', 'mushafs'],
     ['go:downloads', 'تقدم التنزيل وإدارة المساحة', 'Download progress & space', 'downloads'], ['go:packs', 'حزم المحتوى', 'Content packs', 'packs']]],
  ['ayah', 'آية اليوم', 'Ayah of the Day', 'inspire', 'niche-amber',
    'آية وتدبر كل يوم', 'An ayah and reflection every day',
    [['go:inspire', 'آية اليوم ومعناها', 'Ayah of the day & its meaning', 'inspire'], ['go:today', 'بطاقة اليوم', 'Today’s card', 'today'],
     ['go:studio', 'مشاركة كبطاقة', 'Share as a card', 'studio']]],
  ['quran-library', 'مكتبة القرآن', 'Qur’an Library', 'glib', 'hall-plum',
    'ما حول القرآن: كتب التفسير وعلوم القرآن', 'Around the Qur’an: tafsir books and Qur’anic sciences',
    [['go:glib', 'مكتبة القرآن', 'Qur’an library', 'glib'], ['go:library', 'المكتبة', 'Library', 'library'],
     ['go:heritage', 'المكتبة التراثية', 'Heritage library', 'hadith'], ['go:openiti', 'كتب التراث الرقمية', 'Digital heritage books', 'library']]]];
const byKey = Object.fromEntries(DOORS.map(d => [d[0], d]));
const tile = (key, ar, en, obj, scene, dest) => { const name = L(ar, en);
  return `<button type="button" class="qh-tile" data-qh="${key}" data-qh-dest="${dest}" aria-label="${esc(name)}"><img class="qh-scene" src="art/scene/${scene}.webp" alt="" decoding="async"><img class="qh-obj" src="art/obj/${obj}.webp" alt="" decoding="async"><span class="qh-name">${esc(name)}</span></button>`; };
const act = dest => {
  const [kind, v, w] = dest.split(':');
  if (kind === 'hub') return X.go('quran', {});
  if (kind === 'door') return X.go('quran', { tab: 'door', in: v });
  if (kind === 'in') { lastIn = v; return X.go('quran', { tab: w || 'surah', in: v }); }
  if (kind === 'act' && v === 'editions') { if (window.ATHAR_NAV && window.ATHAR_NAV.mushafs) return window.ATHAR_NAV.mushafs(); return X.go('mushafs'); }
  if (kind === 'act' && v === 'goto') { lastIn = 'standard'; X.go('quran', { tab: 'surah', in: 'standard' });
    return setTimeout(() => { const nb = document.querySelector('[data-nv-open]'); if (nb) nb.click(); else if (window.ATHAR_NAV && window.ATHAR_NAV.open) window.ATHAR_NAV.open(); }, 450); }
  return X.go(v); };
const wire = el => el.addEventListener('click', e => { const b = e.target.closest('[data-qh-dest]'); if (b) act(b.dataset.qhDest); });
const hub = el => {
  el.innerHTML = `<div class="scr" data-quran-hub="1">${X.title(L('القرآن', 'Qur’an'), L('عشرون باباً فقط — كل باب فيه ما يخصه وحده، المس أي باب للدخول', 'Twenty doors only — each holds only what belongs to it; tap any door to enter'), '', false)}<div class="qh-grid" role="group" aria-label="${esc(L('أبواب القرآن العشرون', 'The twenty doors of the Qur’an'))}">${DOORS.map(d => tile(d[0], d[1], d[2], d[3], d[4], 'door:' + d[0])).join('')}</div></div>`;
  wire(el.querySelector('.qh-grid')); };
const door = (el, key) => { const d = byKey[key]; if (!d) return hub(el);
  el.innerHTML = `<div class="scr" data-quran-door="${key}">${X.title(L(d[1], d[2]), L(d[5], d[6]), '', false)}<div class="qh-in"><div class="chips qh-chips"><button type="button" class="chip qh-chip" data-qh-dest="hub:quran">${esc(L('‹ أبواب القرآن', '‹ Qur’an doors'))}</button></div></div><div class="qh-grid" role="group" aria-label="${esc(L(d[1], d[2]))}">${d[7].map(([dest, ar, en, obj]) => tile(dest, ar, en, obj, d[4], dest)).join('')}</div></div>`;
  wire(el.querySelector('.scr')); };
/* inside the original interior, the bar names only that entry's own functions */
const bar = inside => {
  const chip = (dest, ar, en) => `<button type="button" class="chip qh-chip" data-qh-dest="${dest}">${esc(L(ar, en))}</button>`;
  const own = inside === 'text'
    ? chip('go:wbw', 'الترجمة والكلمات', 'Translation & words') + chip('go:compare', 'مقارنة الترجمات', 'Compare translations')
    : chip('in:standard:surah', 'السور', 'Surahs') + chip('in:standard:juz', 'الأجزاء', 'Juz') + chip('act:goto', 'انتقال: سورة / آية / صفحة / جزء', 'Go to: surah / ayah / page / juz');
  return `<div class="qh-in" data-qh-inside="${inside}">
    <div class="qh-in-head"><b>${esc(inside === 'standard' ? L('المصحف القياسي النصي', 'Standard Text Mushaf') : L('النص والترجمة', 'Text & Translation'))}</b></div>
    <div class="chips qh-chips" role="group" aria-label="${esc(L('داخل الباب', 'Inside this door'))}">
    ${chip('hub:quran', '‹ أبواب القرآن', '‹ Qur’an doors')}${own}
    </div></div>`; };
const inside = (el, p, which) => { lastIn = which; orig(el, p);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-qh-inside]')) return;
  const t = scr.querySelector('.title'); if (t) t.insertAdjacentHTML('afterend', bar(which)); else scr.insertAdjacentHTML('afterbegin', bar(which));
  wire(scr.querySelector('[data-qh-inside]')); };
const screen = (el, p = {}) => {
  if (p.tab === 'door' && byKey[p.in]) return door(el, p.in);
  const which = p.in === 'text' || p.in === 'standard' ? p.in : (p.tab ? lastIn : '');
  if (which) return inside(el, p, which);
  return hub(el); };
screen._qh = 1;
X.SCREENS.quran = screen;
window.ATHAR_QHUB = { tiles: DOORS.map(d => d[0]), doors: DOORS.map(d => d[0]) };
if ((X.cur || {}).r === 'quran') X.render(); };
boot(); })();
