/* ATHAR guidance overlay (3.99.55): how-to instructions show once, as a
   docked overlay, then never again for the same user — except when that
   page itself changed. Re-show iff GUIDE[page].changedIn > seen[page].ver;
   a version bump alone never re-shows. Builders: when you change a page's
   interaction, bump its changedIn in the same commit and update its steps.
   Fail-silent: any error here leaves the app exactly as it was.
   SANAD untouched (its entry is external chrome only); no sacred text is
   quoted, covered permanently, or animated. */
(function () {
  'use strict';
  try {
    var VER = '3.99.55';
    var S_ = function (ar, en) { return { ar: ar, en: en }; };
    var GUIDE = {
      today: { routes: ['today'], changedIn: VER, title: S_('اليوم', 'Today'), steps: [
        S_('فوانيس الصلوات: المس الفانوس بعد الصلاة ليضيء، ثم تابع إلى الأذكار.', 'Prayer lanterns: touch a lantern after you pray to light it, then go on to the adhkar.'),
        S_('بطاقة «لهذه الساعة» تتغير مع وقت اليوم، وآية اليوم تفتح في المصحف.', 'The “for this hour” card changes with the time of day, and the ayah of the day opens in the Mushaf.'),
        S_('كل الأدوات السريعة مفتوحة أسفل الصفحة، ومن «المزيد» تصل إلى كل شيء والبحث يجده بالعربية أو الإنجليزية.', 'All Quick Tools are expanded at the bottom of Today; More reaches everything and search finds any tool in Arabic or English.')] },
      prayers: { routes: ['salah', 'prayers', 'tracker'], changedIn: VER, title: S_('الصلاة', 'Prayers'), steps: [
        S_('المس الفانوس لتسجيل الصلاة، واختر كيف صلّيتها: جماعة، في وقتها، متأخرة، أو قضاء.', 'Touch a lantern to log the prayer, then choose how you prayed it: in congregation, on time, late, or made up.'),
        S_('المس مرة أخرى للتراجع. لا سلاسل ولا نسب ولا لوم هنا.', 'Touch again to undo. No streaks, percentages, or blame here.'),
        S_('إن اختلف وقت عن مسجدك، عدّل الطريقة والدقائق من إعدادات المواقيت.', 'If a time differs from your mosque, adjust the method and minutes in prayer settings.')] },
      quran: { routes: ['quran'], changedIn: '3.99.62', title: S_('القرآن', 'Qur’an'), steps: [
        S_('صفحة القرآن عشرون باباً فقط، والاسم على الصورة. المس أي باب للدخول إلى ما يخصه وحده — لا سور ولا نص ولا بحث هنا مباشرة.', 'The Qur’an page is twenty doors only, each name on its artwork. Tap any door to enter only what belongs to it — no surahs, text or search here directly.'),
        S_('كل باب لوظائفه فقط: المجيد والذهبي وطيبة والمطبوع كلٌّ وحده، والتفسير والإعراب والقراءات والبحث والعلامات والتنزيل كلٌّ في بابه — ولم يُحذف شيء، كل شيء على بعد لمستين.', 'Each door holds only its own functions: Majeed, Golden, Tayiba and Printed each alone; tafsir, i‘rab, qira’at, search, bookmarks and downloads each in its door — nothing removed, everything within two taps.'),
        S_('المصحف الجديد (المدينة) أولاً ودائماً متاح، ثم الأخضر، ثم ورش — والتبديل يحفظ مكانك.', 'The New Madinah Mushaf is first and always available, then Green, then Warsh — switching keeps your place.')] },
      mushaf: { routes: ['printed', 'reader', 'qread', 'spread', 'majeed', 'tayiba', 'golden', 'qpages'], changedIn: VER, title: S_('المصحف', 'Mushaf'), steps: [
        S_('اسحب أو المس طرف الصفحة لقلبها، ومكانك محفوظ عند تبديل النسخة.', 'Swipe or touch the page edge to turn the page; your place is kept when you switch editions.'),
        S_('المس آية للتفسير والإعراب والصوت، واضغط مطولاً لوضع علامة.', 'Touch an ayah for tafsir, i‘rab and audio; press and hold to bookmark.'),
        S_('التمرير التلقائي يبدأ من أدوات الصفحة، وسرعته لك، ولمس الصفحة يوقفه.', 'Auto-scroll starts from the page tools, its speed is yours, and touching the page pauses it.')] },
      'mushaf-library': { routes: ['mushafs', 'qmushafs'], changedIn: VER, title: S_('مكتبة المصاحف', 'Mushaf library'), steps: [
        S_('كل مصحف بغلافه الحقيقي واسمه على الصورة. التنزيل بطلبك فقط.', 'Every mushaf has its real cover with its name on the artwork. Downloads happen only when you ask.'),
        S_('التبديل بين النسخ يحفظ مكان قراءتك.', 'Switching editions keeps your reading place.')] },
      listen: { routes: ['audio', 'qlisten', 'playlist', 'gplayer', 'gaudio', 'stream'], changedIn: VER, title: S_('الاستماع', 'Listening'), steps: [
        S_('اختر القارئ، والمتابعة كلمةً كلمة تظهر حيث توقيت القارئ متاح.', 'Choose a reciter; word-by-word following appears where that reciter is timed.'),
        S_('مؤقّت النوم يخفّض الصوت تدريجياً ثم يوقف.', 'The sleep timer fades the sound down, then stops.')] },
      adhkar: { routes: ['adhkar'], changedIn: VER, whatsNew: true, title: S_('الأذكار', 'Adhkar'), steps: [
        S_('المس البطاقة للعدّ التنازلي، والرقم الكبير هو المتبقي.', 'Touch the card to count down; the big number is what remains.'),
        S_('اسحب يميناً للسابق ويساراً للتالي — السحب لا يعدّ أبداً، والمس لا يغيّر الذكر.', 'Swipe right for previous and left for next — swiping never counts, and touching never changes the dhikr.'),
        S_('جديد: زر «المسبحة بملء الشاشة» صار هادئاً أسفل البطاقة بدل لافتة تتكرر.', 'New: the full-screen misbaha is now a quiet button under the card instead of a repeating banner.')] },
      tasbih: { routes: ['tasbih', 'athar', 'gbeads'], changedIn: VER, title: S_('المسبحة', 'Tasbih'), steps: [
        S_('المس أي مكان للعدّ، والعدّاد الكبير في الوسط.', 'Touch anywhere to count; the big counter stays centred.'),
        S_('اسحب لتغيير الذكر — السحب لا يعدّ أبداً.', 'Swipe to change the dhikr — swiping never counts.'),
        S_('كل شيء آخر في الشريط الجانبي العلوي: الشكل والصوت والأرقام اختيارك.', 'Everything else lives in the top sidebar: shape, sound and numerals are your choice.')] },
      'post-prayer': { routes: [], changedIn: VER, title: S_('أذكار بعد الصلاة', 'After-prayer adhkar'), steps: [
        S_('ذكر واحد في الوسط: المس للعدّ، والحلقة حول الرقم تُظهر المتبقي.', 'One dhikr centred: touch to count, and the ring around the number shows what remains.'),
        S_('اسحب للتنقل بين الأذكار، وتخطَّ أو تراجع في أي وقت — الجزئي محفوظ.', 'Swipe between adhkar, skip or undo any time — partial counts are kept.'),
        S_('«عدّ في المسبحة» ينقل الذكر إلى المسبحة بنفس العدد، ويتزامنان.', '“Count in the misbaha” moves the dhikr into the tasbih with the same count, kept in sync.')] },
      masjid: { routes: ['nearm', 'mosques', 'masjid', 'halal'], changedIn: VER, title: S_('المساجد القريبة', 'Near masjids'), steps: [
        S_('المساجد القريبة على خريطة كاملة، والبحث والاتجاهات من نفس الصفحة.', 'Near masjids on a full-screen map, with search and directions on the same page.'),
        S_('موقعك يُستخدم فقط عندما تفتح هذه الصفحة.', 'Your location is used only when you open this page.')] },
      qibla: { routes: ['qibla'], changedIn: VER, title: S_('القبلة', 'Qibla'), steps: [
        S_('البوصلة تشير إلى القبلة مع الدرجة والمسافة إلى مكة.', 'The compass points to the qibla, with the bearing and distance to Makkah.'),
        S_('إن تحركت الإبرة كثيراً، حرّك الهاتف على شكل ثمانية للمعايرة.', 'If the needle wanders, move the phone in a figure eight to calibrate.')] },
      explore: { routes: ['explore', 'discover'], changedIn: VER, title: S_('استكشف', 'Explore'), steps: [
        S_('ابحث بالعربية أو الإنجليزية، والأرفف تجمع كل قسم في مكانه.', 'Search in Arabic or English; the shelves gather each section in its place.'),
        S_('كل بلاطة تفتح صفحتها كاملة.', 'Every tile opens its full page.')] },
      more: { routes: ['more', 'gtools'], changedIn: VER, title: S_('المزيد', 'More'), steps: [
        S_('كل صفحات أثر طيّب مصنفة هنا، والبحث في الأعلى يجد أي أداة.', 'Every Athar Tayyib page is grouped here, and search at the top finds any tool.')] },
      heritage: { routes: ['heritage', 'openiti'], changedIn: VER, title: S_('المكتبة التراثية', 'Heritage Library'), steps: [
        S_('كل الكتب متاحة، والتنزيل بطلبك فقط — حتى ٦٠ تنزيلاً في اليوم.', 'All books are available and download only when you ask — up to 60 downloads a day.'),
        S_('درجات الحقوق مكتوبة بصدق على كل مصدر.', 'Rights tiers are stated honestly on every source.')] },
      videos: { routes: ['watch', 'gvideo', 'lessons', 'courses'], changedIn: VER, title: S_('الدروس والفيديو', 'Lessons & video'), steps: [
        S_('السلاسل أولاً، وبطاقة كل درس بصورته واسم صاحبه.', 'Series come first; each lesson card shows its picture and its teacher’s name.')] },
      scholars: { routes: ['greciter', 'gmedia'], changedIn: VER, title: S_('العلماء والقراء', 'Scholars & reciters'), steps: [
        S_('تصفح العلماء والمتحدثين، واستمع من صفحة كل واحد.', 'Browse scholars and speakers, and listen from each one’s page.')] },
      hifz: { routes: ['hifzstudio', 'srs', 'recall', 'mistakes'], changedIn: VER, title: S_('الحفظ', 'Hifz'), steps: [
        S_('اختر مقدارك، وكرر، ثم اخفِ النص واسترجعه آيةً آية.', 'Choose your portion, repeat it, then hide the text and recall it ayah by ayah.'),
        S_('المستحق والضعيف يظهران في الأعلى لتراجعهما أولاً.', 'Due and weak portions surface first for review.')] },
      recite: { routes: ['recite', 'reciteb'], changedIn: VER, title: S_('سمّع', 'Recite'), steps: [
        S_('يطلب الميكروفون عند بدء التسميع فقط.', 'The microphone is asked for only when you start reciting.'),
        S_('هذه مساعدة متابعة للدراسة، لا تصحيح كامل ولا إجازة — مكتوب ذلك بصدق في الصفحة.', 'This is a follow-along study aid, not full correction or an ijaza — stated honestly on the page.')] },
      sanad: { routes: ['sanad'], changedIn: VER, title: S_('سند', 'SANAD'), steps: [
        S_('المس سند مرة واحدة وتكلم؛ يبقى يستمع للمتابعة، والمسه للإيقاف.', 'Touch SANAD once and speak; it keeps listening for follow-ups, and touch again to stop.'),
        S_('اسأل بالصوت عن أي صفحة، وأسلوبه — مختصر أو هادئ أو مفصّل — اختيارك.', 'Ask by voice about any page; its manner — brief, calm or detailed — is yours to choose.')] },
      fonts: { routes: ['fonts'], changedIn: VER, title: S_('الخطوط', 'Fonts'), steps: [
        S_('كل خط بمثاله وأيقونته في صفحة واحدة.', 'Every typeface with its example and icon, on one page.'),
        S_('حجم خط القرآن له ضبطه الخاص، وصفحات المصحف المطبوعة لا تتغير.', 'Qur’an text size has its own control, and printed mushaf pages never rescale.')] },
      'settings-help': { routes: ['settings'], changedIn: VER, title: S_('الإعدادات والمساعدة', 'Settings & Help'), steps: [
        S_('في أسفل الإعدادات: «المساعدة» تعيد أي إرشاد متى شئت، أو تصفّر كل الإرشادات.', 'At the bottom of Settings, Help replays any guide whenever you wish, or resets all guidance.'),
        S_('الإرشاد يُحفظ على هذا الجهاز فقط.', 'Guidance is remembered on this device only.')] },
      zakat: { routes: ['zakat', 'fitr'], changedIn: VER, title: S_('الزكاة', 'Zakat'), steps: [
        S_('أدخل مالك خطوةً خطوة، والنصاب بسعر الذهب الذي تدخله.', 'Enter what you own step by step; nisab uses the gold price you enter.'),
        S_('النتيجة مسودة للحساب — أكّدها مع عالم تثق به.', 'The result is a calculation draft — confirm it with a scholar you trust.')] },
      names: { routes: ['names'], changedIn: VER, title: S_('أسماء الله الحسنى', '99 Names'), steps: [
        S_('كل اسم بمعناه وموضعه من القرآن ودعاء وعمل به.', 'Each name with its meaning, its place in the Qur’an, a du‘a and an action.')] },
      calendar: { routes: ['hcal', 'timetable', 'hconv'], changedIn: VER, title: S_('التقويم', 'Calendar'), steps: [
        S_('التاريخان الهجري والميلادي معاً في كل خلية، وجدول الشهر قابل للمشاركة.', 'Hijri and Gregorian dates together in every cell; the month timetable can be shared.')] },
      ramadan: { routes: ['ramadan', 'fasting', 'ramadanplus'], changedIn: VER, title: S_('رمضان والصيام', 'Ramadan & fasting'), steps: [
        S_('السحور والإفطار والعدّ التنازلي، وضبط ± يومين لأم القرى مكتوب بصدق.', 'Suhoor, iftar and the countdown, with the Umm al-Qura ±2-day setting stated honestly.')] },
      kids: { routes: ['kids', 'kidw', 'gkids', 'qaida', 'stories'], changedIn: VER, title: S_('الأطفال', 'Kids'), steps: [
        S_('قصص وقاعدة وأنشطة للأطفال، كل بلاطة تفتح صفحتها.', 'Stories, Qaida and activities for children; every tile opens its page.')] },
      library: { routes: ['library', 'qlib', 'glib', 'mhadith', 'hadith'], changedIn: VER, title: S_('المكتبة', 'Library'), steps: [
        S_('رفوف التفسير والحديث والكتب، والبحث يجد أي عنوان.', 'Shelves of tafsir, hadith and books; search finds any title.')] },
      khatmah: { routes: ['khatmah', 'khplans', 'gkhatmah'], changedIn: VER, title: S_('الختمة', 'Khatmah'), steps: [
        S_('اختر خطتك، وورد اليوم يظهر بمقداره، وتقدمك محفوظ.', 'Choose a plan; today’s portion shows its amount and your progress is kept.')] }
    };
    var ROUTE2PAGE = {};
    Object.keys(GUIDE).forEach(function (id) { GUIDE[id].routes.forEach(function (r) { ROUTE2PAGE[r] = id; }); });

    function ax() { return window.__AX || null; }
    function state() { var X = ax(); return X && X.S; }
    function save() { var X = ax(); if (X && X.save) X.save(); }
    function lang() { var S = state(); return (S && S.lang) || document.documentElement.lang || 'en'; }
    function ar() { return lang() === 'ar'; /* Urdu is right to left too, and must not be given Arabic */ }
    function txt(o) { var X = ax(); return X && X.L ? X.L(o.ar, o.en) : ar() ? o.ar : o.en; }
    function cmpVer(a, b) {
      var pa = String(a || '0').split('.').map(Number), pb = String(b || '0').split('.').map(Number);
      for (var i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0); }
      return 0;
    }
    function pageOf(route, params) {
      if (route === 'adhkar' && params && +params.c === 26) return 'post-prayer';
      if (route === 'dhikr' && params && params.t === 'adh') return 'adhkar';
      if (route === 'dhikr') return 'tasbih';
      return ROUTE2PAGE[route] || null;
    }
    function guideState() {
      var S = state(); if (!S) return null;
      if (!S.guide || S.guide.v !== 1 || typeof S.guide.seen !== 'object' || !S.guide.seen) {
        S.guide = { v: 1, seen: {}, snooze: {}, attempts: {} };
        migrate(S);
        save();
      }
      return S.guide;
    }
    function has(obj) { return !!obj && typeof obj === 'object' && Object.keys(obj).length > 0; }
    function migrate(S) {
      var g = S.guide, now = Date.now();
      var seed = function (id, ver, how) { if (GUIDE[id] && !g.seen[id]) g.seen[id] = { ver: ver, at: now, how: how || 'migrated' }; };
      if (S.coachSeen) seed('today', GUIDE.today.changedIn);
      if (S.accCheck && S.accCheck.later) g.snooze.accuracy = S.accCheck.later;
      if (S.accCheck && S.accCheck.done) seed('prayers', GUIDE.prayers.changedIn);
      /* real use signals only — defaults (page 1, tas.n 0, empty logs) prove nothing */
      var usedTrk = has(S.trk);
      var usedRead = (S.page > 1) || (S.pageW > 1) || !!S.last || (S.bm && S.bm.length > 0) ||
        (S.pos && ((S.pos.s > 1) || (S.pos.v > 1)));
      var usedAdhkar = (S.adTotal > 0) || (S.adDay && Object.values(S.adDay).some(function (v) { return +v > 0; }));
      var usedTasbih = !!((S.tas && (S.tas.n > 0 || S.tas.chain > 0 || has(S.tas.log))) ||
        (S.tasDay && Object.values(S.tasDay).some(function (v) { return +v > 0; })) ||
        (S.ist && S.ist.total > 0));
      var existing = !!(S.onboarded && (usedTrk || usedAdhkar || usedTasbih || usedRead));
      g.migrated = existing ? 1 : 0;
      if (!existing) return;
      /* seed from use signals so existing users are not re-taught everything;
         adhkar is seeded one version back so its changed banner re-teaches once */
      if (usedTrk) { seed('today', VER); seed('prayers', VER); }
      if (usedRead) { seed('quran', VER); seed('mushaf', VER); seed('mushaf-library', VER); }
      if (usedAdhkar) { seed('adhkar', '3.99.54'); seed('post-prayer', VER); }
      if (usedTasbih) seed('tasbih', VER);
      if (S.resume && S.resume.s >= 1) seed('listen', VER);
      seed('settings-help', VER);
    }
    function shouldShow(id) {
      var g = guideState(); if (!g || !GUIDE[id]) return false;
      var seen = g.seen[id];
      return !seen || cmpVer(GUIDE[id].changedIn, seen.ver) > 0;
    }
    function markSeen(id, how) {
      var g = guideState(); if (!g || !GUIDE[id]) return;
      g.seen[id] = { ver: GUIDE[id].changedIn, at: Date.now(), how: how || 'got-it' };
      if (id === 'today') { var S = state(); if (S) S.coachSeen = 1; }
      save(); quietChrome();
    }
    function sessionAutoUsed() { try { return sessionStorage.getItem('athar.guide.auto') === '1'; } catch (e) { return false; } }
    function sessionAutoMark() { try { sessionStorage.setItem('athar.guide.auto', '1'); } catch (e) {} }

    /* ---- yields: never compete with prayer moments ---- */
    function visible(el) { return !!el && el.isConnected && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
    function busy() {
      try {
        if (document.querySelector('.coach-dock')) return true;
        if (document.querySelector('#layer .sheet')) return true; /* prayer log / post-prayer offer / onboarding */
        var ap = document.getElementById('adhan-pop');
        if (ap && visible(ap) && ap.textContent.trim()) return true; /* adhan pop owns its window (incl. T-10) */
        if ([...document.querySelectorAll('audio,video')].some(function (m) { return !m.paused && !m.ended; })) return true;
        var snd = document.querySelector('#snd-main,#snd-panel,[data-sanad-open]');
        if (visible(snd)) return true; /* SANAD open/listening */
        if (document.querySelector('[data-as-btn][aria-pressed="true"]')) return true; /* mushaf autoscroll */
        if (document.body.classList.contains('fullr') && !document.querySelector('#app .scr')) return true;
        var pl = document.querySelector('[data-pg-loading]');
        if (pl && !pl.hidden && visible(pl)) return true; /* P2: never cover a mushaf page still loading */
        var pimg = document.querySelector('#app [data-pg] img[data-img]');
        if (pimg && !pimg.naturalWidth) return true; /* printed page not decoded yet */
      } catch (e) {}
      return false;
    }
    function nearPrayer() {
      /* T-10 on Today/Prayers: the adhan chip owns that space; defer guidance */
      try {
        var X = ax(); if (!X || !X.ptimes || !X.S || !X.S.loc) return false;
        var t = X.ptimes(new Date(), X.S.loc.lat, X.S.loc.lng);
        if (!t) return false;
        var now = Date.now();
        return Object.values(t).some(function (v) {
          var ms = v instanceof Date ? v.getTime() : (typeof v === 'number' ? v : NaN);
          return isFinite(ms) && ms - now > 0 && ms - now < 10 * 60 * 1000;
        });
      } catch (e) { return false; }
    }

    /* ---- docked overlay ---- */
    var dock = null, curId = null, curStep = 0, forced = false, lastFocus = null;
    function close(how) {
      if (!dock) return;
      var id = curId;
      dock.remove(); dock = null; curId = null;
      if (id && how) markSeen(id, how);
      if (lastFocus && lastFocus.isConnected) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
      lastFocus = null;
    }
    function draw() {
      if (!dock || !curId) return;
      var g = GUIDE[curId], steps = g.steps.slice(0, 3), s = steps[curStep];
      var isAr = ar();
      var whatsNew = g.whatsNew && curStep === steps.length - 1;
      dock.innerHTML =
        '<div class="guide-eyebrow">' + (whatsNew ? (isAr ? 'ما الجديد' : 'What’s new') : (isAr ? 'إرشاد — يظهر مرة واحدة' : 'Guidance — shown once')) +
        ' · ' + (curStep + 1) + ' / ' + steps.length + '</div>' +
        '<h2>' + txt(g.title) + '</h2>' +
        '<p aria-live="polite">' + txt(s) + '</p>' +
        '<div class="guide-dots" aria-hidden="true">' + steps.map(function (_, j) {
          return '<i class="' + (j === curStep ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="guide-row">' +
        '<button type="button" class="btn s2" data-guide-skip>' + (isAr ? 'تخطَّ' : 'Skip') + '</button>' +
        (curStep < steps.length - 1
          ? '<button type="button" class="btn" data-guide-next>' + (isAr ? 'التالي' : 'Next') + '</button>'
          : '<button type="button" class="btn" data-guide-done>' + (isAr ? 'فهمت' : 'Got it') + '</button>') +
        '</div>';
      var nx = dock.querySelector('[data-guide-next],[data-guide-done]');
      if (nx) { try { nx.focus({ preventScroll: true }); } catch (e) {} }
    }
    function show(id, force) {
      try {
        if (!GUIDE[id] || dock) return false;
        if (!force && !shouldShow(id)) return false;
        lastFocus = document.activeElement;
        curId = id; curStep = 0; forced = !!force;
        dock = document.createElement('section');
        dock.className = 'guide-dock';
        dock.dataset.guideDock = id;
        try { dock.dataset.guideRoute = (ax() && ax().cur && ax().cur.r) || ''; } catch (e) {}
        dock.setAttribute('role', 'dialog');
        dock.setAttribute('aria-modal', 'false');
        dock.setAttribute('aria-label', txt(GUIDE[id].title) + ' — ' + (ar() ? 'إرشاد، يظهر مرة واحدة' : 'guidance, shown once'));
        dock.dir = ar() ? 'rtl' : 'ltr';
        document.body.appendChild(dock);
        dock.addEventListener('click', function (e) {
          if (e.target.closest('[data-guide-skip]')) close('skip');
          else if (e.target.closest('[data-guide-done]')) close('got-it');
          else if (e.target.closest('[data-guide-next]')) { curStep++; draw(); }
        });
        draw();
        try { var arc = document.querySelector('#app [data-qt-arc]'); if ((id === 'today' || id === 'prayers') && arc) arc.scrollIntoView({ block: 'center' }); } catch (e) {} /* P2: do not cover lanterns taught */
        return true;
      } catch (e) { dock = null; curId = null; return false; }
    }
    document.addEventListener('keydown', function (e) {
      if (dock && e.key === 'Escape') close('skip');
    });

    /* ---- trigger: first entry / changed page, one at a time, deferred not dismissed ---- */
    var timer = null, lastRouteKey = '';
    function maybeShow() {
      try {
        var X = ax(); if (!X || !X.cur || dock) return;
        var route = X.cur.r, params = X.cur.p || {};
        var id = pageOf(route, params);
        if (!id || !shouldShow(id)) return;
        var g = guideState();
        if (sessionAutoUsed()) return; /* one guide a visit for everyone, so a new person is not met by one on every page; the rest wait in Settings */
        if (busy()) { if ((maybeShow._r = (maybeShow._r || 0) + 1) <= 25) timer = setTimeout(maybeShow, 1200); return; } /* P2: re-queue until page decoded / sheet closes */
        maybeShow._r = 0;
        if ((id === 'today' || id === 'prayers') && nearPrayer()) return;
        if (id === 'today' && state() && !state().coachSeen && !has(state().trk)) return; /* coach tour teaches Today first */
        if (show(id, false)) sessionAutoMark();
      } catch (e) {}
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(maybeShow, 800);
    }
    function onRoute() {
      try {
        var X = ax(); if (!X || !X.cur) return;
        var key = X.cur.r + '|' + JSON.stringify(X.cur.p || {});
        if (dock && pageOf(X.cur.r, X.cur.p || {}) !== curId) {
          /* leaving mid-guide: interrupted, not dismissed; cap auto-restarts at 3 */
          var g = guideState(), id = curId;
          if (g && id && !forced) {
            g.attempts[id] = (g.attempts[id] || 0) + 1;
            if (g.attempts[id] >= 3) { markSeen(id, 'auto-cap'); }
            save();
          }
          close(null);
        }
        if (key !== lastRouteKey) { lastRouteKey = key; schedule(); }
        quietChrome();
      } catch (e) {}
    }

    /* ---- violation fixes: permanent Quick-tour chip + repeating adhkar banner ---- */
    function quietChrome() {
      try {
        document.querySelectorAll('[data-coach-open]').forEach(function (b) { b.style.display = 'none'; });
        var g = guideState();
        var adhkarSeen = g && g.seen.adhkar && cmpVer(GUIDE.adhkar.changedIn, g.seen.adhkar.ver) <= 0;
        document.querySelectorAll('.ts-door').forEach(function (b) {
          b.classList.toggle('guide-quiet-door', !!adhkarSeen);
        });
      } catch (e) {}
    }

    /* ---- Settings → Help: replay any guide + reset all ---- */
    function helpCard() {
      try {
        var X = ax(); if (!X || !X.cur || X.cur.r !== 'settings') return;
        var scr = document.querySelector('#app .scr');
        if (!scr || scr.querySelector('[data-guide-help]')) return;
        var anchor = scr.querySelector('[data-coach-settings]');
        var card = document.createElement('section');
        card.className = 'card'; card.dataset.guideHelp = '1';
        var isAr = ar(), g = guideState();
        var rows = Object.keys(GUIDE).map(function (id) {
          var seen = g && g.seen[id];
          var badge = !seen ? (isAr ? 'جديد' : 'New')
            : cmpVer(GUIDE[id].changedIn, seen.ver) > 0 ? (isAr ? 'تغيّر في ' : 'Changed in ') + GUIDE[id].changedIn
            : (isAr ? 'شوهد' : 'Seen');
          return '<button type="button" class="btn s2 guide-help-btn" data-guide-replay="' + id + '">' +
            txt(GUIDE[id].title) + ' <span class="note">· ' + badge + '</span></button>';
        }).join('');
        card.innerHTML = '<div class="eyebrow">' + (isAr ? 'إرشادات الصفحات' : 'Page guidance') + '</div>' +
          '<p class="note" style="line-height:1.6;margin:.5rem 0">' +
          (isAr ? 'كل إرشاد يظهر مرة واحدة، ويعود فقط إذا تغيّرت صفحته. يُحفظ على هذا الجهاز فقط.'
                : 'Each guide shows once and returns only if its page changed. Remembered on this device only.') + '</p>' +
          '<div class="guide-help-grid">' + rows + '</div>' +
          '<button type="button" class="btn s2" data-guide-reset style="min-height:2.75rem;margin-top:.75rem">' +
          (isAr ? 'تصفير كل الإرشادات' : 'Reset all guidance') + '</button>';
        if (anchor) anchor.after(card); else scr.appendChild(card);
        card.addEventListener('click', function (e) {
          var r = e.target.closest('[data-guide-replay]');
          if (r) { replay(r.dataset.guideReplay); return; }
          if (e.target.closest('[data-guide-reset]')) {
            var S = state(); if (!S) return;
            S.guide = { v: 1, seen: {}, snooze: {}, attempts: {}, migrated: 0 };
            save(); quietChrome();
            card.remove(); helpCard();
          }
        });
      } catch (e) {}
    }
    function replay(id) {
      try {
        var X = ax(); if (!X || !GUIDE[id]) return;
        var route = GUIDE[id].routes[0];
        if (id === 'post-prayer') { X.go('adhkar', { c: 26 }); }
        else if (id === 'adhkar') { X.go('dhikr', { t: 'adh' }); }
        else if (id === 'tasbih') { X.go('dhikr', { t: 'tas' }); }
        else if (route) { X.go(route, {}); }
        setTimeout(function () { close(null); show(id, true); }, 900);
      } catch (e) {}
    }

    function boot() {
      var X = ax();
      if (!X || !X.S || !X.cur) { setTimeout(boot, 300); return; }
      guideState();
      quietChrome(); helpCard(); schedule();
      window.addEventListener('hashchange', function () { setTimeout(onRoute, 60); });
      new MutationObserver(function () { onRoute(); helpCard(); quietChrome(); })
        .observe(document.getElementById('app'), { childList: true });
      setInterval(function () { onRoute(); }, 1500);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();

    window.__atharGuide = {
      version: VER, registry: GUIDE, shouldShow: shouldShow, show: show,
      replay: replay, markSeen: markSeen, pageOf: pageOf,
      reset: function () { var S = state(); if (S) { S.guide = { v: 1, seen: {}, snooze: {}, attempts: {}, migrated: 0 }; save(); } },
      seen: function () { var g = guideState(); return g ? g.seen : {}; }
    };
  } catch (e) { /* fail-silent */ }
})();
