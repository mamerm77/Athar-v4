/* ATHAR growth plan (خطة النمو): a welcome quiz that composes ATHAR's own features.
   answers -> eight areas (a garden, no scores) -> a four-week plan -> Today's steps + a reminder -> weekly check -> re-check.
   Private: everything stays in S.wq on this device (so it goes into the backup). No scores, ranks, streaks or percentages.
   No new religious text: every step opens a screen ATHAR already has. Preview 2 Jan 2027, not pushed. */
(() => {
  'use strict';

  const boot = () => {
    const X = window.__AX;
    if (!X || !X.SCREENS || !X.SCREENS.today || !document.getElementById('app')) return setTimeout(boot, 140);
    const { L, esc } = X;
    const S = () => X.S;
    const RM = () => { if (document.documentElement.classList.contains('nomotion')) return true; try { const f = X.prefersReducedMotion; return typeof f === 'function' ? !!f() : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
    const RTL = () => ['ar', 'ur'].includes(S().lang);
    const dk = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const dayN = k => { const [y, m, d] = String(k).split('-').map(Number); return Math.round(new Date(y, m - 1, d, 12) / 864e5); };
    const daysSince = k => (k ? dayN(dk()) - dayN(k) : 0);
    const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dk(new Date(y, m - 1, d + n, 12)); };
    const save = () => { try { X.save(); } catch (e) {} };
    /* ATHAR's own lifelike gold-and-green 3D icons (icons3d/*-3d, art/env/i-*) and its dusk mosque paintings (art/w*). */
    const I3 = k => ({ e: 'art/env/i-', i: 'icons3d/icon-' })[k[0]] + k.slice(2) + '.webp';
    const ICON = {
      /* areas */ prayer: 'e:prayer', quran: 'i:quran-3d', meaning: 'i:tafsir-3d', hifz: 'i:listen-3d', adhkar: 'i:tasbih-3d', dua: 'i:dua-hisn-3d', character: 'e:ruqyah', learning: 'i:library-3d',
      /* steps */ tracker: 'i:prayers-3d', prayrem: 'e:reminders', qada: 'i:recent-clock-3d', postp: 'e:adhkar', nafl: 'e:qiyam', qaida: 'i:trace-writing-3d', read: 'i:mushaf-3d', khatmah: 'i:khatmah-3d',
      wbw: 'i:translation-3d', topics: 'i:search-3d', review: 'e:memorise', morning: 'i:adhkar-morning', evening: 'i:adhkar-evening', sleep: 'e:daytimes', tasbih: 'i:tasbih-3d', rabbana: 'i:hisn', moods: 'i:dua-hisn-3d',
      dualist: 'i:favourite-star-3d', heart: 'e:ruqyah', reflect: 'i:dhikr-history', journal: 'i:widgets-3d', names: 'i:circles', seerah: 'i:seerah-3d', library: 'i:library-3d', pause: 'i:recent-clock-3d',
      kahf: 'i:continue-quran', ramadanp: 'i:ramadan-3d', fasting: 'e:ramadan', sunnahs: 'e:sunnah', walk: 'i:pin-3d', family: 'i:family-elder-3d', stories: 'i:kids-3d', calmnow: 'i:night-theme', fatmean: 'i:ayah-tafsir', fatwbw: 'i:translation-3d', amma: 'i:q-hifz', mulkn: 'i:q-continue',
      /* the loop */ quiz: 'e:hadith', plan: 'i:calendar-hijri-3d', today: 'e:times', check: 'i:dhikr-history', grow: 'i:hifz-3d', lamp: 'i:guide-sanad-3d'
    };
    const objURL = k => I3(ICON[k] || ICON.lamp);
    const obj = (k, sz = 40, cls = '') => `<img class="wq-obj ${cls}" src="${objURL(k)}" alt="" width="${sz}" height="${sz}" loading="lazy" decoding="async">`;
    const SKY = { dawn: 'w02', green: 'w16', amber: 'w39', night: 'w04' };
    const sky = () => { const h = new Date().getHours(); return SKY[h >= 4 && h < 7 ? 'dawn' : h >= 7 && h < 16 ? 'green' : h >= 16 && h < 19 ? 'amber' : 'night']; };
    const scene = n => `art/${n}.webp`;
    /* a painting that drifts slowly, light motes that rise, and the 3D icons that float in front of it */
    const motes = n => Array.from({ length: n }, (_, i) => `<i style="--x:${(i * 37 + 11) % 100}%;--s:${3 + (i * 7) % 5}px;--t:${7 + (i * 13) % 7}s;--dl:-${(i * 1.7).toFixed(1)}s"></i>`).join('');
    const art = (sc, keys, cls = '') => `<div class="wq-art ${cls}" data-wq-art aria-hidden="true"><div class="wq-bg" style="background-image:url('${scene(sc)}')"></div><div class="wq-veil"></div><div class="wq-motes">${motes(14)}</div>${keys.map((k, i) => `<div class="wq-float f${i}"><span class="wq-halo2"></span><img src="${objURL(k)}" alt="" decoding="async"><span class="wq-shadow"></span></div>`).join('')}</div>`;
    /* a gentle tilt that follows the finger or the phone; the painting and the icons move in opposite directions */
    const bindArt = root => { if (RM()) return; root.querySelectorAll('[data-wq-art]').forEach(a => { if (a._wq) return; a._wq = 1;
      const set = (x, y) => { a.style.setProperty('--px', x.toFixed(3)); a.style.setProperty('--py', y.toFixed(3)); };
      a.addEventListener('pointermove', e => { const r = a.getBoundingClientRect(); set((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
      a.addEventListener('pointerleave', () => set(0, 0)); }); };
    const go = (r, p = {}) => X.go(r, p);

    /* ───────── 1 · the eight areas and the question for each ───────── */
    const AREAS = [
      { id: 'prayer', o3: 'prayer', sc: 'w01', r: 'tracker', n: ['الصلاة', 'Prayer'], q: ['كيف حال صلواتك الخمس هذه الأيام؟', 'How are your five prayers these days?'],
        o: [['أعود إليها من جديد', 'I’m coming back to them'], ['أصلي بعضها', 'I pray some of them'], ['أغلبها، وأحيانًا أتأخر', 'Most of them, sometimes late'], ['الخمس، وغالبًا في وقتها', 'All five, mostly on time']] },
      { id: 'quran', o3: 'quran', sc: 'w02', r: 'quran', n: ['القرآن', 'Qur’an'], q: ['كم مرة تقرأ القرآن؟', 'How often do you read the Qur’an?'],
        o: [['ما زلت أتعلّم قراءته', 'I’m still learning to read it'], ['في رمضان أو يوم الجمعة غالبًا', 'Mostly in Ramadan or on Fridays'], ['عدة مرات في الأسبوع', 'A few times a week'], ['كل يوم', 'Every day']] },
      { id: 'meaning', o3: 'meaning', sc: 'w05', r: 'qtafsir', n: ['المعاني', 'Meaning'], q: ['حين تقرأ أو تصلي، كم تفهم من المعنى؟', 'When you read or pray, how much of the meaning do you follow?'],
        o: [['قليلًا حتى الآن', 'Very little so far'], ['معاني بعض السور القصيرة', 'Some short surahs'], ['كثيرًا مما أقرأ', 'Much of what I read'], ['أغلبه', 'Most of it']] },
      { id: 'hifz', o3: 'hifz', sc: 'w03', r: 'hifzstudio', n: ['الحفظ', 'Hifz'], q: ['ماذا تحفظ من القرآن؟', 'How much of the Qur’an do you know by heart?'],
        o: [['الفاتحة وبعض السور القصيرة', 'Al-Fatihah and a few short surahs'], ['جزء عمّ أو بعضه', 'Juz’ ‘Amma or part of it'], ['أكثر من جزء، ويحتاج مراجعة', 'More than one juz’, it needs review'], ['أحفظ وأراجع بانتظام', 'I memorise and review regularly']] },
      { id: 'adhkar', o3: 'adhkar', sc: 'w16', r: 'adhkar', n: ['الأذكار', 'Adhkar'], q: ['أذكار الصباح والمساء في يومك؟', 'Morning and evening adhkar in your day?'],
        o: [['ليست في يومي بعد', 'Not part of my day yet'], ['من حين لآخر', 'Now and then'], ['أغلب الأيام', 'Most days'], ['صباحًا ومساءً كل يوم', 'Morning and evening, every day']] },
      { id: 'dua', o3: 'dua', sc: 'w04', r: 'dualist', n: ['الدعاء', 'Du‘a'], q: ['كم مرة تدعو بكلماتك؟', 'How often do you make du‘a in your own words?'],
        o: [['نادرًا', 'Rarely'], ['حين أحتاج شيئًا', 'When I need something'], ['كثيرًا، بعد الصلوات', 'Often, after prayers'], ['كل يوم، ومع أدعية القرآن', 'Every day, with du‘as from the Qur’an']] },
      { id: 'character', o3: 'character', sc: 'w14', r: 'heart', n: ['الأخلاق', 'Character'], q: ['كم مرة تقف مع نفسك لتراجع يومك وأخلاقك؟', 'How often do you pause to look back on your day and your character?'],
        o: [['نادرًا', 'Rarely'], ['أحيانًا', 'Sometimes'], ['أغلب الأسابيع', 'Most weeks'], ['بانتظام', 'Regularly']] },
      { id: 'learning', o3: 'learning', sc: 'w08', r: 'seerah', n: ['العلم', 'Learning'], q: ['كيف تتعلّم عن دينك؟', 'How do you keep learning about your faith?'],
        o: [['أودّ أن أبدأ', 'I’d like to start'], ['من حين لآخر، مقطع أو منشور', 'Now and then, a clip or a post'], ['درس أو كتاب أحيانًا', 'A lesson or a book sometimes'], ['درس أو كتاب بانتظام', 'A regular lesson or book']] }
    ];
    const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
    const MINS = [[5, '٥ دقائق', '5 minutes'], [10, '١٠ دقائق', '10 minutes'], [20, '١٥ إلى ٢٠ دقيقة', '15 to 20 minutes'], [30, '٣٠ دقيقة أو أكثر', '30 minutes or more']];
    const WHEN = [
      ['fajr', 'بعد الفجر', 'After Fajr', { ref: 'fajr', min: 15 }, 'garden-dawn'],
      ['morning', 'في الضحى', 'Mid-morning', { ref: 'sunrise', min: 45 }, 'garden-green'],
      ['midday', 'بعد الظهر', 'After Dhuhr', { ref: 'dhuhr', min: 20 }, 'oasis-green'],
      ['maghrib', 'بعد المغرب', 'After Maghrib', { ref: 'maghrib', min: 15 }, 'mount-amber'],
      ['night', 'قبل النوم', 'Before sleep', { ref: 'isha', min: 60 }, 'night-night']
    ];
    const skySwatch = id => { const d = { fajr: ['#1d2660', '#e7a27c', 62, '#fff3d6'], morning: ['#3f7fd0', '#cfe6f6', 28, '#ffe9a8'], midday: ['#2f6fc4', '#a9d3f2', 12, '#fff6c8'], maghrib: ['#3b2f6e', '#f2a15a', 70, '#ffd08a'], night: ['#0c1233', '#27306b', 22, '#f6e7b5'] }[id] || ['#222', '#444', 50, '#fff'];
      return `<svg class="wq-sky" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="sk-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d[0]}"/><stop offset="1" stop-color="${d[1]}"/></linearGradient></defs><rect width="40" height="40" rx="12" fill="url(#sk-${id})"/>${id === 'night' ? `<circle cx="27" cy="${d[2] / 100 * 40}" r="5" fill="${d[3]}"/><circle cx="29.5" cy="${d[2] / 100 * 40 - 1.5}" r="4.4" fill="${d[0]}"/><circle cx="10" cy="9" r=".8" fill="#fff"/><circle cx="16" cy="15" r=".6" fill="#fff"/>` : `<circle cx="20" cy="${d[2] / 100 * 40}" r="5.5" fill="${d[3]}" class="wq-sun"/>`}<path d="M0 34 Q 10 30 20 33 T 40 32 V40 H0z" fill="rgba(8,12,30,.45)"/></svg>`; };
    const WK = [['البداية', 'Begin'], ['الثبات', 'Steady'], ['التعمّق', 'Deepen'], ['الاستمرار', 'Keep going']];
    /* a gentle word for each stage. Nothing here is a score: it only says where to grow next. */
    const STAGE = [['بذرة', 'Seed'], ['نبتة', 'Sprout'], ['غرسة', 'Young plant'], ['شجرة', 'Tree']];
    const STATE = lv => lv == null ? L('لم تُجب', 'Not answered') : lv <= 1 ? L('مجال للنمو الآن', 'Where to grow next') : lv === 2 ? L('في نموّ', 'Growing') : L('ثابت، حافظ عليه', 'Steady, keep it watered');

    /* ───────── 2 · ATHAR's own features, each one a step that opens an existing screen ───────── */
    const MULK = { 5: [[1, 5], [6, 10], [11, 15], [16, 19], [20, 23], [24, 27], [28, 30]], 10: [[1, 10], [11, 20], [21, 30]], 20: [[1, 30]], 30: [[1, 30]] };
    const AMT = { 5: ['٥ آيات', '5 ayat'], 10: ['صفحة', '1 page'], 20: ['صفحتان', '2 pages'], 30: ['٤ صفحات', '4 pages'] };
    const pos = () => { const p = S().pos; return p && p.s >= 1 && p.v >= 1 ? { s: p.s, v: p.v } : null; };
    const mulkPart = W => { const parts = MULK[W.min] || MULK[10]; const i = Math.max(0, daysSince(W.ws)) % parts.length; return parts[i]; };
    const readsMulk = W => W.week === 1 && (W.lv.quran == null || W.lv.quran < 3);
    const readAt = W => readsMulk(W) ? { s: 67, v: mulkPart(W)[0] } : (pos() || { s: 1, v: 1 });
    const FEATS = {
      tracker: { r: 'tracker', a: 'prayer', m: 1, f: 'daily', t: ['سجّل صلواتك الخمس', 'Mark your five prayers'] },
      prayrem: { r: 'salah', p: { t: 'alerts' }, a: 'prayer', m: 2, f: 'once', t: ['فعّل تنبيهات الصلاة', 'Turn on prayer reminders'] },
      qada: { r: 'qadasalah', a: 'prayer', m: 3, f: 'once', t: ['رتّب صلوات القضاء على مهلك', 'Set up prayers to make up, at your pace'] },
      postp: { o: 'rugbeads', r: 'adhkar', p: { c: 26 }, a: 'prayer', m: 3, f: 'daily', t: ['أذكار ما بعد الصلاة', 'Adhkar after prayer'] },
      nafl: { r: 'nafl', a: 'prayer', m: 3, f: 'daily', t: ['سنّة راتبة واحدة', 'One sunnah prayer'] },
      qaida: { r: 'qaida', a: 'quran', m: 7, f: 'daily', t: ['درس من القاعدة النورانية', 'A Noorani Qaida lesson'] },
      read: { r: 'reader', a: 'quran', m: W => Math.max(5, Math.min(W.min, 15)), f: 'daily', pf: W => ({ ...readAt(W), v: readAt(W).v }),
        t: W => { if (readsMulk(W)) { const [a, b] = mulkPart(W); return [`سورة الملك: الآيات ${a} إلى ${b}`, `Al-Mulk: ayat ${a} to ${b}`]; } const x = AMT[W.min] || AMT[10]; return [`وِردك اليوم: ${x[0]}`, `Today’s portion: ${x[1]}`]; } },
      khatmah: { r: 'khatmah', a: 'quran', m: 2, f: 'once', t: ['خطة ختمة على مهلك', 'A khatmah plan at your pace'] },
      meaning: { r: 'qtafsir', a: 'meaning', m: 3, f: 'daily', pf: W => readAt(W), t: W => { if (readsMulk(W)) { const [a, b] = mulkPart(W); return [`معنى سورة الملك ${a} إلى ${b} (الميسّر)`, `The meaning of Al-Mulk ${a} to ${b} (Al-Mukhtasar)`]; } return ['معنى آياتك التالية (الميسّر)', 'The meaning of your next ayat (Al-Mukhtasar)']; } },
      wbw: { r: 'wbw', a: 'meaning', m: 3, f: 'daily', pf: W => readAt(W), t: ['آية واحدة كلمةً كلمة', 'One ayah, word by word'] },
      topics: { r: 'topics', a: 'meaning', m: 5, f: 'weekly', t: ['موضوع من موضوعات القرآن', 'One Qur’an topic'] },
      hifz: { o: 'recite', r: 'hifzstudio', a: 'hifz', m: 5, f: 'daily', t: ['احفظ آية في استوديو الحفظ', 'Memorise one ayah in the hifz studio'] },
      review: { r: 'review', a: 'hifz', m: 3, f: 'daily', t: ['راجع ما تحفظ', 'Review what you know'] },
      morning: { o: 'daytimes', r: 'adhkar', p: { c: 0, tod: 'm' }, a: 'adhkar', m: 5, f: 'daily', t: ['أذكار الصباح', 'Morning adhkar'] },
      evening: { r: 'adhkar', p: { c: 0, tod: 'e' }, a: 'adhkar', m: 5, f: 'daily', t: ['أذكار المساء', 'Evening adhkar'] },
      sleep: { o: 'pillow', r: 'adhkar', p: { c: 1 }, a: 'adhkar', m: 3, f: 'daily', t: ['أذكار النوم', 'Sleep adhkar'] },
      tasbih: { r: 'tasbih', a: 'adhkar', m: 2, f: 'daily', t: ['تسبيح على المسبحة', 'Tasbih on the misbaha'] },
      rabbana: { r: 'rabbana', a: 'dua', m: 2, f: 'daily', t: ['دعاء من أدعية القرآن', 'A du‘a from the Qur’an'] },
      moods: { o: 'heartdua', r: 'moods', a: 'dua', m: 2, f: 'daily', t: ['دعاء يناسب حالك', 'A du‘a for how you feel'] },
      dualist: { o: 'prayfor', r: 'dualist', a: 'dua', m: 2, f: 'weekly', t: ['قائمة دعائي', 'My du‘a list'] },
      heart: { r: 'heart', a: 'character', m: 3, f: 'weekly', t: ['وقفة القلب الأسبوعية', 'Weekly heart check-in'] },
      reflect: { r: 'reflect', a: 'character', m: 3, f: 'daily', t: ['تأمّل قصير في يومك', 'A short look back at your day'] },
      journal: { r: 'journal', a: 'character', m: 3, f: 'weekly', t: ['سطر في دفترك', 'A line in your journal'] },
      names: { r: 'names', a: 'learning', m: 3, f: 'daily', t: ['اسم من أسماء الله الحسنى', 'One of the 99 Names'] },
      seerah: { r: 'seerah', a: 'learning', m: 5, f: 'weekly', t: ['محطة من محطات السيرة', 'One stop on the seerah route'] },
      library: { r: 'library', a: 'learning', m: 5, f: 'weekly', t: ['باب من مكتبة الحديث', 'A chapter from the hadith library'] }
    };
    Object.assign(FEATS, {
      kahf: { o: 'read', r: 'reader', p: { s: 18, v: 1 }, a: 'quran', m: 15, f: 'weekly', t: ['سورة الكهف يوم الجمعة', 'Surah Al-Kahf on Friday'] },
      fatmean: { o: 'meaning', r: 'qtafsir', p: { s: 1, v: 1 }, a: 'meaning', m: 4, f: 'daily', t: ['معنى الفاتحة آية آية', 'Al-Fatihah, one ayah’s meaning at a time'] },
      fatwbw: { o: 'wbw', r: 'wbw', p: { s: 1, v: 1 }, a: 'meaning', m: 3, f: 'daily', t: ['الفاتحة كلمةً كلمة', 'Al-Fatihah, word by word'] },
      amma: { o: 'hifz', r: 'hifzstudio', a: 'hifz', m: 7, f: 'daily', t: ['سورة قصيرة من جزء عمّ', 'A short surah from Juz’ ‘Amma'] },
      mulkn: { o: 'read', r: 'reader', p: { s: 67, v: 1 }, a: 'quran', m: 6, f: 'daily', t: ['سورة الملك قبل النوم', 'Surah Al-Mulk before sleep'] },
      ramadanp: { r: 'ramadan', a: 'quran', m: 3, f: 'weekly', t: ['صفحة رمضان في أثر', 'ATHAR’s Ramadan page'] },
      fasting: { r: 'fasting', a: 'character', m: 1, f: 'weekly', t: ['متتبّع الصيام', 'The fasting tracker'] },
      sunnahs: { r: 'sunnahs', a: 'character', m: 3, f: 'weekly', t: ['سنّة من سنن اليوم', 'One sunnah of the day'] },
      walk: { r: 'walk', a: 'adhkar', m: 5, f: 'daily', t: ['ذكر وأنت تمشي', 'Dhikr while you walk'] },
      family: { r: 'family', a: 'learning', m: 5, f: 'weekly', t: ['وقت العائلة', 'Family time'] },
      stories: { r: 'stories', a: 'learning', m: 5, f: 'weekly', t: ['قصة من قصص أثر', 'A story from ATHAR'] },
      calmnow: { r: 'calm', a: 'character', m: 3, f: 'daily', t: ['دقائق سكينة', 'A few calm minutes'] }
    });
    /* ready plans: each one is only a four-week arrangement of ATHAR's existing screens */
    const PLANS = [
      { id: 'fajr', c: 'prayer', sc: 'w13', ic: ['morning', 'prayer'], a: ['prayer', 'adhkar'], n: ['نور الفجر', 'Light of Fajr'], d: ['يوم يبدأ بالفجر وأذكار الصباح وآيات قليلة.', 'A day that begins with Fajr, the morning adhkar and a few ayat.'], w: [['tracker', 'morning'], ['tracker', 'morning', 'postp'], ['tracker', 'morning', 'postp', 'read'], ['tracker', 'morning', 'postp', 'read', 'tasbih']] },
      { id: 'back', c: 'prayer', sc: 'w10', ic: ['tracker', 'prayrem'], a: ['prayer'], n: ['العودة إلى الصلاة', 'Back to prayer'], d: ['خطوة صغيرة كل أسبوع حتى تثبت الصلوات الخمس.', 'One small step a week until the five prayers feel steady.'], w: [['prayrem', 'tracker'], ['tracker', 'postp'], ['tracker', 'postp', 'qada'], ['tracker', 'postp', 'nafl']] },
      { id: 'quran30', c: 'quran', sc: 'w17', ic: ['read', 'khatmah'], a: ['quran', 'meaning'], n: ['ثلاثون يومًا مع القرآن', '30 days with the Qur’an'], d: ['ورد يومي بقدر وقتك، ثم معناه، ثم خطة ختمة.', 'A daily portion that fits your time, then its meaning, then a khatmah plan.'], w: [['read'], ['read', 'meaning'], ['read', 'meaning', 'khatmah'], ['read', 'meaning', 'topics']] },
      { id: 'understand', c: 'quran', sc: 'w19', ic: ['meaning', 'wbw'], a: ['meaning', 'prayer'], n: ['افهم صلاتك', 'Understand your prayer'], d: ['الفاتحة كلمةً كلمة ثم معناها، لتحضر في صلاتك.', 'Al-Fatihah word by word and then its meaning, so your prayer feels present.'], w: [['fatwbw'], ['fatwbw', 'fatmean'], ['fatmean', 'postp'], ['fatmean', 'postp', 'names']] },
      { id: 'amma', c: 'quran', sc: 'w23', ic: ['hifz', 'review'], a: ['hifz', 'quran'], n: ['حفظ جزء عمّ', 'Juz’ ‘Amma by heart'], d: ['سورة قصيرة في استوديو الحفظ، ومراجعة لطيفة.', 'A short surah in the hifz studio, with gentle review.'], w: [['amma'], ['amma', 'review'], ['amma', 'review', 'wbw'], ['amma', 'review', 'wbw']] },
      { id: 'calm', c: 'heart', sc: 'w31', ic: ['evening', 'moods'], a: ['adhkar', 'dua', 'character'], n: ['قلب مطمئن', 'A calm heart'], d: ['أذكار المساء والنوم ودعاء يناسب حالك ووقفة أسبوعية.', 'Evening and sleep adhkar, a du‘a for how you feel and a weekly heart check-in.'], w: [['evening'], ['evening', 'sleep'], ['evening', 'sleep', 'moods'], ['evening', 'sleep', 'moods', 'heart']] },
      { id: 'night', c: 'heart', sc: 'w29', ic: ['sleep', 'read'], a: ['quran', 'adhkar'], n: ['ليلة هادئة', 'A quiet night'], d: ['سورة الملك وأذكار النوم قبل أن تنام.', 'Surah Al-Mulk and the sleep adhkar before you sleep.'], w: [['sleep'], ['sleep', 'mulkn'], ['sleep', 'mulkn', 'tasbih'], ['sleep', 'mulkn', 'tasbih', 'reflect']] },
      { id: 'dua', c: 'heart', sc: 'w25', ic: ['rabbana', 'dualist'], a: ['dua'], n: ['عادة الدعاء', 'A du‘a habit'], d: ['أدعية من القرآن، ودعاء لحالك، وقائمة دعائك.', 'Du‘as from the Qur’an, one for how you feel, and your own du‘a list.'], w: [['rabbana'], ['rabbana', 'moods'], ['rabbana', 'moods', 'dualist'], ['rabbana', 'moods', 'dualist']] },
      { id: 'friday', c: 'season', sc: 'w33', ic: ['kahf', 'postp'], a: ['quran', 'dua'], n: ['نور الجمعة', 'Friday light'], d: ['الكهف كل جمعة، وأذكار بعد الصلاة، وقائمة دعائك.', 'Al-Kahf each Friday, adhkar after prayer and your du‘a list.'], w: [['kahf'], ['kahf', 'postp'], ['kahf', 'postp', 'dualist'], ['kahf', 'postp', 'dualist']] },
      { id: 'learn', c: 'learn', sc: 'w21', ic: ['learning', 'seerah'], a: ['learning', 'character'], n: ['تعرّف على دينك', 'Know your faith'], d: ['اسم من الأسماء الحسنى، ومحطة من السيرة، وباب من الحديث.', 'One of the 99 Names, a stop on the seerah route and a hadith chapter.'], w: [['names'], ['names', 'seerah'], ['names', 'seerah', 'library'], ['names', 'seerah', 'library', 'journal']] },
      { id: 'ramadan', c: 'season', sc: 'w34', ic: ['ramadanp', 'read'], a: ['quran', 'dua', 'prayer'], n: ['استعداد لرمضان', 'Ready for Ramadan'], d: ['صفحة رمضان في أثر، وورد يومي، وأدعية من القرآن، ومتتبّع الصيام.', 'ATHAR’s Ramadan page, a daily portion, du‘as from the Qur’an and the fasting tracker.'], w: [['ramadanp', 'read'], ['ramadanp', 'read', 'rabbana'], ['read', 'rabbana', 'fasting'], ['read', 'rabbana', 'fasting', 'qada']] },
      { id: 'sunnah', c: 'prayer', sc: 'w26', ic: ['nafl', 'sunnahs'], a: ['prayer', 'character'], n: ['سنن اليوم', 'Sunnahs of the day'], d: ['سنّة راتبة، وسنّة من سنن اليوم، وأذكار بعد الصلاة.', 'A sunnah prayer, one sunnah of the day and the adhkar after prayer.'], w: [['nafl'], ['nafl', 'sunnahs'], ['nafl', 'sunnahs', 'postp'], ['nafl', 'sunnahs', 'postp', 'tasbih']] },
      { id: 'walk', c: 'heart', sc: 'w30', ic: ['walk', 'tasbih'], a: ['adhkar'], n: ['ذكر في الطريق', 'Dhikr on the move'], d: ['ذكر وأنت تمشي، ثم التسبيح وأذكار الصباح والمساء.', 'Dhikr while you walk, then tasbih and the morning and evening adhkar.'], w: [['walk'], ['walk', 'tasbih'], ['walk', 'tasbih', 'morning'], ['walk', 'tasbih', 'morning', 'evening']] },
      { id: 'home', c: 'learn', sc: 'w32', ic: ['family', 'stories'], a: ['learning', 'character'], n: ['إيمان في البيت', 'Faith at home'], d: ['وقت العائلة، وقصة من قصص أثر، واسم من الأسماء الحسنى.', 'Family time, a story from ATHAR and one of the 99 Names.'], w: [['family'], ['family', 'stories'], ['family', 'stories', 'names'], ['family', 'stories', 'names', 'rabbana']] },
      { id: 'steady', c: 'heart', sc: 'w06', ic: ['calmnow', 'moods'], a: ['character', 'dua'], n: ['سكينة في الأوقات الصعبة', 'Calm in hard moments'], d: ['دقائق سكينة، ودعاء يناسب حالك، ووقفة القلب.', 'A few calm minutes, a du‘a for how you feel and the heart check-in.'], w: [['calmnow'], ['calmnow', 'moods'], ['calmnow', 'moods', 'heart'], ['calmnow', 'moods', 'heart', 'evening']] },
      { id: 'names', c: 'learn', sc: 'w24', ic: ['names', 'rabbana'], a: ['learning', 'dua'], n: ['رحلة الأسماء الحسنى', 'Journey through the 99 Names'], d: ['اسم كل يوم، ثم دعاء من القرآن، ثم تأمّل وسطر في دفترك.', 'One Name a day, then a du‘a from the Qur’an, then a look back and a line in your journal.'], w: [['names'], ['names', 'rabbana'], ['names', 'rabbana', 'reflect'], ['names', 'rabbana', 'reflect', 'journal']] }
    ];
    const CATS = [['all', 'الكل', 'All'], ['prayer', 'الصلاة', 'Prayer'], ['quran', 'القرآن', 'Qur’an'], ['heart', 'القلب والذكر', 'Heart and dhikr'], ['learn', 'العلم والبيت', 'Learning and home'], ['season', 'المواسم', 'Seasons']];
    const PLAN = Object.fromEntries(PLANS.map(x => [x.id, x]));
    /* for each area and stage: what helps next, first step first */
    const GROW = {
      prayer: [['tracker', 'prayrem', 'qada'], ['tracker', 'prayrem', 'postp'], ['postp', 'nafl'], ['nafl']],
      quran: [['qaida', 'read'], ['read', 'khatmah'], ['read', 'khatmah'], ['khatmah']],
      meaning: [['meaning', 'wbw'], ['meaning', 'wbw'], ['meaning', 'topics'], ['topics']],
      hifz: [['hifz', 'review'], ['hifz', 'review'], ['review', 'hifz'], ['review']],
      adhkar: [['@first', 'sleep'], ['morning', 'evening'], ['evening', 'postp'], ['tasbih']],
      dua: [['rabbana', 'moods'], ['rabbana', 'dualist'], ['moods', 'dualist'], ['dualist']],
      character: [['heart', 'reflect'], ['heart', 'reflect'], ['reflect', 'journal'], ['journal']],
      learning: [['names', 'seerah'], ['names', 'seerah'], ['seerah', 'library'], ['library']]
    };
    const tx = (f, W) => { const t = typeof f.t === 'function' ? f.t(W) : f.t; return L(t[0], t[1]); };
    const mins = (f, W) => typeof f.m === 'function' ? f.m(W) : f.m;
    const grow = (a, lv, W) => (GROW[a] ? GROW[a][Math.max(0, Math.min(3, lv == null ? 1 : lv))] : []).map(id => id === '@first' ? (['fajr', 'morning'].includes(W && W.when) ? 'morning' : 'evening') : id).filter(id => !(W && (W.skip || []).includes(id)));

    /* ───────── 3 · the composer: one function made of the others ───────── */
    const evaluate = lv => AREAS.map((a, i) => ({ id: a.id, i, lv: lv[a.id] })).sort((x, y) => (x.lv == null ? 9 : x.lv) - (y.lv == null ? 9 : y.lv) || x.i - y.i);
    /* prayer comes first whenever it needs care; then the areas with the most room to grow, in the order of AREAS */
    /* what you hope for counts as one stage more room to grow, so it moves forward among areas that need care */
    const pickFocus = (lv, hopes = []) => { const e = evaluate(lv).filter(x => x.lv != null); if (!e.length) return (hopes.length ? [...hopes, 'prayer', 'quran'] : ['prayer', 'quran', 'adhkar']).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
      let low = e.filter(x => x.lv <= 2).sort((x, y) => (x.lv - (hopes.includes(x.id) ? 1 : 0)) - (y.lv - (hopes.includes(y.id) ? 1 : 0)) || x.i - y.i); if (lv.prayer != null && lv.prayer <= 1) low = [e.find(x => x.id === 'prayer'), ...low.filter(x => x.id !== 'prayer')];
      return (low.length ? low.slice(0, 3) : e.slice(0, 2)).map(x => x.id); };
    const weeks = W => {
      const f = (W.focus || []).map(a => grow(a, W.lv[a], W));
      const w1 = [f[0] && f[0][0], W.min >= 10 && f[1] && f[1][0]];
      const w2 = [...w1, f[1] && f[1][0], f[0] && f[0][1]];
      const w3 = [...w2, f[2] && f[2][0]];
      const w4 = [...w3, f[1] && f[1][1], f[2] && f[2][1]];
      return [w1, w2, w3, w4].map(ws => { const out = []; let used = 0; ws.filter(Boolean).forEach(id => { if (out.includes(id) || !FEATS[id]) return; const F = FEATS[id], m = F.f === 'daily' ? mins(F, W) : 0; if (out.length && used + m > Math.round(W.min * 1.5) + 3) return; used += m; out.push(id); }); return out; });
    };
    const weekIdx = W => Math.max(1, Math.min(4, W.week || 1));
    const isDone = (W, id, k = dk()) => { const F = FEATS[id]; if (!F) return false;
      if (id === 'tracker') { const t = ((S().trk || {})[k]) || {}; if (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].every(p => t[p])) return true; }
      if (F.f === 'once') return !!(W.once || {})[id];
      if (F.f === 'weekly') { for (let i = 0; i < 7; i++) { const d = addDays(W.ws || k, i); if (((W.done || {})[d] || {})[id]) return true; } return false; }
      return !!(((W.done || {})[k] || {})[id]); };
    const planWeek = (W, id) => Math.max(1, Math.min(4, Math.floor(daysSince((W.pstart || {})[id] || dk()) / 7) + 1));
    const harvested = (W, id) => !!(W && (W.plans || []).includes(id) && daysSince((W.pstart || {})[id] || dk()) >= 28);
    const planSteps = W => (W.plans || []).filter(id => PLAN[id] && !harvested(W, id)).flatMap(id => (PLAN[id].w[planWeek(W, id) - 1] || []).map(s => [s, id]));
    const stepPlan = (W, sid) => { const x = planSteps(W).find(([s]) => s === sid); return x && !(weeks(W)[weekIdx(W) - 1] || []).includes(sid) ? x[1] : ''; };
    /* plans that water the plants you chose to grow first */
    const recommend = W => PLANS.map((x, i) => ({ id: x.id, i, sc: x.a.reduce((t, a) => { const f = (W.focus || []).indexOf(a); return t + (f >= 0 ? 6 - f * 2 : 0) + ((W.hopes || []).includes(a) ? 2 : 0) + (W.lv[a] != null && W.lv[a] <= 1 ? 1 : 0); }, 0) })).sort((a, b) => b.sc - a.sc || a.i - b.i).map(x => x.id);
    const togglePlan = (W, id) => { const P = W.plans = W.plans || []; const i = P.indexOf(id); if (i >= 0) P.splice(i, 1); else { if (P.length >= 2) P.shift(); P.push(id); (W.pstart = W.pstart || {})[id] = dk(); } save(); };
    const todaySteps = W => { const all = [...new Set([...(weeks(W)[weekIdx(W) - 1] || []), ...planSteps(W).map(x => x[0])])].filter(id => !(FEATS[id].p && FEATS[id].p.s === 18 && new Date().getDay() !== 5)); return all.filter(id => { const F = FEATS[id]; return !(F.f === 'once' && (W.once || {})[id] && !(((W.done || {})[dk()] || {})[id])); }); };
    const dailyMin = ids => ids.reduce((a, id) => a + (FEATS[id].f === 'daily' ? mins(FEATS[id], W0()) : 0), 0);
    const W0 = () => S().wq;
    const compose = (ans, prev) => {
      const W = { v: 1, lv: { ...ans.lv }, hopes: [...(ans.hopes || [])], min: ans.min || 10, when: ans.when || 'fajr', focus: pickFocus(ans.lv, ans.hopes || []), skip: [], plans: [...((prev && prev.plans) || [])], pstart: { ...((prev && prev.pstart) || {}) }, week: 1, ws: dk(), start: dk(), done: {}, once: (prev && prev.once) || {}, checks: [], rem: ans.rem != null ? !!ans.rem : prev ? !!prev.rem : true, cycle: prev ? (prev.cycle || 1) + 1 : 1,
        hist: [...((prev && prev.hist) || []), { at: dk(), lv: { ...ans.lv } }] };
      return W;
    };
    const setReminder = W => { const R = S().rems = (S().rems || []).filter(r => r.id !== 'wqplan'); if (W && W.rem) { const w = (WHEN.find(x => x[0] === W.when) || WHEN[0])[3]; R.push({ id: 'wqplan', t: L('خطوات خطتك اليوم', 'Your plan’s steps for today'), ref: w.ref, dir: 'after', min: w.min, days: 'all', on: true }); } save(); try { X.scheduleAlerts && X.scheduleAlerts(); } catch (e) {} };
    const weekDue = W => W && daysSince(W.ws) >= 7;
    const answerCheck = (W, feel) => {
      const band = [5, 10, 20, 30], bi = Math.max(0, band.indexOf(W.min));
      W.checks = [...(W.checks || []), { at: dk(), week: W.week, feel }];
      if (feel === 'less') W.min = band[Math.max(0, bi - 1)];
      if (feel === 'right' || feel === 'more') W.week = (W.week || 1) + 1;
      if (feel === 'more') W.min = band[Math.min(band.length - 1, bi + 1)];
      W.ws = dk(); save(); };
    window.ATHAR_WPLAN = { AREAS, FEATS, GROW, PLANS, evaluate, pickFocus, weeks, todaySteps, compose, isDone, answerCheck, recommend, togglePlan };

    /* ───────── 4 · pictures: a plant per area, the four-week path, the minutes ring ───────── */
    const LANT = '<path d="M9.2 2.6a2.8 2.8 0 1 1 5.6 0"/><path d="M8 5.4h8l1.1 2.2H6.9zM7.6 7.6h8.8l.9 10.2H6.7zM6.2 17.8h11.6l-.7 2.4H6.9z"/><path class="wq-fl" d="M12 10.2c1.5 1.7 2.2 2.9 2.2 4.1a2.2 2.2 0 1 1-4.4 0c0-1.2.7-2.4 2.2-4.1z"/>';
    const lantern = (on, sz = 22, cls = '') => `<svg class="wq-lant ${on ? 'on' : ''} ${cls}" viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true">${LANT}</svg>`;
    const plantSVG = lv => {
      if (lv == null) return '<circle cx="0" cy="-18" r="13" class="wq-unk"/><text x="0" y="-13" text-anchor="middle" class="wq-unkq">?</text>';
      const leaf = (x, y, r, s = 1) => `<path class="wq-leaf" d="M${x} ${y} q ${9 * s} ${-9} ${18 * s} ${-3} q ${-9 * s} ${9} ${-18 * s} ${3}z" transform="rotate(${r} ${x} ${y})"/>`;
      if (lv === 0) return '<ellipse cx="0" cy="-3" rx="9" ry="5.5" class="wq-seed"/><path class="wq-stem" d="M0 -7 q 1 -5 4 -7"/>';
      if (lv === 1) return `<path class="wq-stem" d="M0 0 V-22"/>${leaf(0, -16, -20, 1)}${leaf(0, -20, 20, -1)}`;
      if (lv === 2) return `<path class="wq-stem" d="M0 0 V-40"/>${leaf(0, -14, -10, 1)}${leaf(0, -22, 10, -1)}${leaf(0, -30, -25, 1)}${leaf(0, -36, 25, -1)}<circle cx="0" cy="-42" r="3.2" class="wq-bud"/>`;
      return '<path class="wq-trunk" d="M-3 0 Q -2 -20 -1 -30 L1 -30 Q 2 -20 3 0z"/><circle cx="0" cy="-44" r="18" class="wq-canopy"/><circle cx="-12" cy="-36" r="11" class="wq-canopy"/><circle cx="12" cy="-36" r="11" class="wq-canopy"/><circle cx="-6" cy="-46" r="2.6" class="wq-fruit"/><circle cx="8" cy="-40" r="2.6" class="wq-fruit"/><circle cx="0" cy="-32" r="2.6" class="wq-fruit"/>';
    };
    const garden = (W, sel) => {
      const cols = 4, cw = 86, ch = 122, rtl = RTL();
      const cells = AREAS.map((a, i) => { const c = i % cols, r = Math.floor(i / cols), x = (rtl ? cols - 1 - c : c) * cw + cw / 2, y = r * ch + 84, lv = W.lv[a.id], fi = (W.focus || []).indexOf(a.id);
        return `<g class="wq-plant ${sel === a.id ? 'sel' : ''} ${fi >= 0 ? 'focus' : ''}" data-wq-area="${a.id}" role="button" tabindex="0" aria-label="${esc(L(a.n[0], a.n[1]) + ': ' + STATE(lv))}" transform="translate(${x} ${y})" style="--d:${i * 90}ms">
          <rect x="${-cw / 2 + 3}" y="-78" width="${cw - 6}" height="${ch - 8}" rx="16" class="wq-cell"/>
          ${fi >= 0 ? '<circle cx="0" cy="-30" r="31" class="wq-halo"/>' : ''}
          <image href="${objURL(a.o3)}" x="${rtl ? 8 : -cw / 2 + 7}" y="-74" width="28" height="28" class="wq-aobj"/>
          <ellipse cx="0" cy="1" rx="26" ry="5" class="wq-ground"/>
          <g class="wq-grow"><g class="wq-sway" style="--sw:${(i % 3) * .7 + 3.4}s">${plantSVG(lv)}</g></g>
          ${fi >= 0 ? `<g transform="translate(${rtl ? -30 : 30} -68)"><circle r="9" class="wq-badge"/><text y="3.6" text-anchor="middle" class="wq-badget">${fi + 1}</text></g>` : ''}
          <text y="20" text-anchor="middle" class="wq-an">${esc(L(a.n[0], a.n[1]))}</text>
          <text y="33" text-anchor="middle" class="wq-as">${esc(lv == null ? STATE(lv) : L(STAGE[lv][0], STAGE[lv][1]))}</text></g>`; }).join('');
      return `<svg class="wq-garden" viewBox="0 0 ${cols * cw} ${2 * ch + 4}" role="group" aria-label="${esc(L('حديقتك: ثمانية مجالات', 'Your garden: eight areas'))}">${cells}</svg>`;
    };
    /* the same eight answers as a flower: each petal is an area and grows with its stage. Words only, no numbers. */
    const flower = W => { const rtl = RTL(), n = AREAS.length;
      const petals = AREAS.map((a, i) => { const lv = W.lv[a.id], r = lv == null ? 30 : 38 + lv * 17, ang = (rtl ? -1 : 1) * i * 360 / n, fi = (W.focus || []).indexOf(a.id), lx = Math.sin(ang * Math.PI / 180) * 122, ly = -Math.cos(ang * Math.PI / 180) * 122;
        return `<g class="wq-pet ${fi >= 0 ? 'focus' : ''}" data-wq-area="${a.id}" role="button" tabindex="0" aria-label="${esc(L(a.n[0], a.n[1]) + ': ' + STATE(lv))}" style="--d:${120 + i * 90}ms">
          <line x1="0" y1="${-r - 4}" x2="0" y2="-104" transform="rotate(${ang})" class="wq-pline"/><path d="M0 0 C ${-r * .3} ${-r * .28}, ${-r * .26} ${-r * .88}, 0 ${-r} C ${r * .26} ${-r * .88}, ${r * .3} ${-r * .28}, 0 0z" transform="rotate(${ang})" class="wq-petal ${lv == null ? 'unk' : 'l' + lv}"/>
          <image href="${objURL(a.o3)}" x="${(lx - 15).toFixed(1)}" y="${(ly - 15).toFixed(1)}" width="30" height="30"/></g>`; }).join('');
      return `<svg class="wq-flower" viewBox="-150 -150 300 300" role="group" aria-label="${esc(L('حديقتك زهرةً', 'Your garden as a flower'))}"><defs><radialGradient id="wqPg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(95)"><stop offset="0" stop-color="#F6D98A"/><stop offset=".55" stop-color="#5CC28F"/><stop offset="1" stop-color="#2E8F68"/></radialGradient></defs>
        <circle r="122" class="wq-fring"/><circle r="104" class="wq-fring d"/>${petals}<g class="wq-fcore"><circle r="18" class="wq-fc"/><path d="M0 -12 L3.5 -3.5 12 0 3.5 3.5 0 12 -3.5 3.5 -12 0 -3.5 -3.5z" class="wq-fstar"/></g></svg>`; };
    const path = W => {
      const rtl = RTL(), P = [[40, 160], [130, 118], [220, 94], [305, 38]].map(([x, y]) => [rtl ? 345 - x : x, y]), cwk = weekIdx(W), ws = weeks(W);
      const d = `M${P[0]} C${rtl ? 345 - 80 : 80} 160,${rtl ? 345 - 92 : 92} 122,${P[1]} C${rtl ? 345 - 170 : 170} 113,${rtl ? 345 - 180 : 180} 98,${P[2]} C${rtl ? 345 - 266 : 266} 88,${rtl ? 345 - 272 : 272} 52,${P[3]}`;
      const st = P.map(([x, y], i) => { const on = i + 1 <= cwk, now = i + 1 === cwk, add = ws[i].filter(id => !(i && ws[i - 1].includes(id))).length;
        return `<g class="wq-st ${on ? 'on' : ''} ${now ? 'now' : ''}" data-wq-week="${i + 1}" role="button" tabindex="0" transform="translate(${x} ${y})" style="--d:${300 + i * 260}ms" aria-label="${esc(L('الأسبوع', 'Week') + ' ' + (i + 1) + ': ' + L(WK[i][0], WK[i][1]))}">
          ${now ? '<circle r="21" class="wq-glow"/>' : ''}<circle r="21" class="wq-stc"/><g class="wq-stplant ${on ? 'on' : ''}" transform="translate(0 13) scale(.52)"><g class="wq-grow">${plantSVG(i)}</g></g>
          <text y="32" text-anchor="middle" class="wq-an">${esc(L('الأسبوع', 'Week') + ' ' + (i + 1))}</text><text y="45" text-anchor="middle" class="wq-as">${esc(L(WK[i][0], WK[i][1]))}${add ? ' · +' + add : ''}</text></g>`; }).join('');
      return `<svg class="wq-path" viewBox="-24 -6 393 222" role="group" aria-label="${esc(L('طريقك في أربعة أسابيع', 'Your four-week path'))}"><path d="${d}" class="wq-road"/><path d="${d}" class="wq-roadlit" pathLength="100" style="--to:${100 - Math.round((cwk - 1) / 3 * 100)}"/>${st}</svg>`;
    };
    const ring = (W, ids) => {
      const R = 46, C = 2 * Math.PI * R, tot = Math.max(1, dailyMin(ids)), by = {}; ids.forEach(id => { const F = FEATS[id]; if (F.f === 'daily') by[F.a] = (by[F.a] || 0) + mins(F, W); });
      let off = 0; const cols = ['var(--accent)', 'var(--wq-leafc)', 'var(--wq-sky)', 'var(--ink2)'];
      const seg = Object.entries(by).map(([a, m], i) => { const len = m / tot * C, s = `<circle r="${R}" class="wq-seg" style="stroke:${cols[i % 4]};--len:${len.toFixed(1)};--off:${(-off).toFixed(1)};--c:${C.toFixed(1)};--d:${200 + i * 180}ms"/>`; off += len; return s; }).join('');
      const legend = Object.entries(by).map(([a, m], i) => `<span class="wq-lg"><i style="background:${cols[i % 4]}"></i>${esc(L(AREA[a].n[0], AREA[a].n[1]))} · ${m} ${L('دقيقة', 'min')}</span>`).join('');
      const when = WHEN.find(x => x[0] === W.when) || WHEN[0];
      return `<div class="wq-ringbox"><svg class="wq-ring" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="${R}" class="wq-ringbg"/><g transform="rotate(-90)">${seg}</g><text y="-2" text-anchor="middle" class="wq-ringn">${tot}</text><text y="14" text-anchor="middle" class="wq-as">${esc(L('دقيقة يوميًا', 'min a day'))}</text></svg>
        <div class="grow"><b>${esc(L(when[1], when[2]))}</b><p class="note">${esc(L('وقتك الهادئ لخطوات اليوم', 'Your quiet time for today’s steps'))}</p><div class="wq-lgs">${legend}</div></div></div>`;
    };
    const flow = W => {
      /* the loop after the questions, drawn as a wheel: each stop is one of ATHAR's 3D objects */
      const it = [['quiz', 'الأسئلة', 'Questions'], ['lamp', 'حديقتك', 'Your garden'], ['plan', 'خطتك', 'Your plan'], ['today', 'اليوم', 'Today'], ['check', 'وقفة الأسبوع', 'Weekly check'], ['grow', 'بعد ٤ أسابيع', 'After 4 weeks']];
      const R = 104, rtl = RTL(), pts = it.map((_, i) => { const a = (-90 + (rtl ? -1 : 1) * i * 60) * Math.PI / 180; return [R * Math.cos(a), R * Math.sin(a)]; });
      const ring = `M0 ${-R} A${R} ${R} 0 1 ${rtl ? 0 : 1} 0 ${R} A${R} ${R} 0 1 ${rtl ? 0 : 1} 0 ${-R}`;
      const cur = W ? (weekDue(W) ? 4 : 3) : 0;
      const nodes = pts.map(([x, y], i) => `<g class="wq-cyn ${i === cur ? 'now' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--d:${200 + i * 140}ms"><circle r="27" class="wq-cyc"/><image href="${objURL(it[i][0])}" x="-23" y="-23" width="46" height="46"/><text y="${y < -40 ? -34 : 44}" text-anchor="middle" class="wq-an">${esc(L(it[i][1], it[i][2]))}</text></g>`).join('');
      return `<svg class="wq-cycle" viewBox="-190 -152 380 310" role="img" aria-label="${esc(L('ما بعد الأسئلة: ', 'After the questions: ') + it.map(x => L(x[1], x[2])).join(' ← '))}">
        <path id="wqRing" d="${ring}" class="wq-cyring"/><path d="${ring}" class="wq-cyringlit" pathLength="100"/>
        ${RM() ? '' : `<circle r="5" class="wq-cydot"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#wqRing"/></animateMotion></circle>`}
        <text y="-6" text-anchor="middle" class="wq-cyt">${esc(L('كل أسبوع', 'Every week'))}</text><text y="12" text-anchor="middle" class="wq-as">${esc(L('تنمو الخطة معك', 'the plan grows with you'))}</text>${nodes}</svg>`; };

    /* ───────── 5 · the quiz: one question a screen, thin gold bar, skip anything ─────────
       intro, 4 areas, a kind word, 4 areas, what you hope for (pick several), minutes, quiet time, reminder (yes or not now),
       then the plan is put together in front of you from your answers, and you choose your first step. */
    let Q = null;
    const HOPES = [['adhkar', 'سكينة وطمأنينة في القلب', 'Calm and peace of heart'], ['prayer', 'صلاة أثبت', 'Steadier prayer'], ['quran', 'قربًا من القرآن', 'Closeness to the Qur’an'], ['meaning', 'فهم ما أقرأ', 'Understanding what I read'],
      ['hifz', 'حفظ المزيد', 'Memorising more'], ['dua', 'دعاء من القلب', 'Du‘a from the heart'], ['character', 'خُلقًا أحسن', 'Better character'], ['learning', 'علمًا بديني', 'Knowing my faith better']];
    const seq = () => ['intro', ...AREAS.slice(0, 4).map(a => 'a:' + a.id), 'enc', ...AREAS.slice(4).map(a => 'a:' + a.id), 'hopes', 'min', 'when', 'rem', 'build', 'first'];
    const opt = (attr, val, on, t, sub, lead = '', multi = false) => `<button type="button" class="wq-opt ${multi ? 'multi' : ''} ${on ? 'on' : ''}" ${attr}="${val}" aria-pressed="${!!on}">${lead}<span class="grow"><b>${esc(t)}</b>${sub ? `<span class="note">${esc(sub)}</span>` : ''}</span><span class="wq-tick" aria-hidden="true">${multi ? '<svg viewBox="0 0 20 20"><rect x="1.5" y="1.5" width="17" height="17" rx="5"/><path d="M5.5 10.5l3 3 6-7"/></svg>' : '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5"/><circle cx="10" cy="10" r="4.5" class="dot"/></svg>'}</span></button>`;
    const THUMB = up => `<svg viewBox="0 0 48 48" class="wq-thumb ${up ? 'up' : 'no'}" aria-hidden="true"><path d="M14 22h-6v18h6zM14 22l8-14c3 0 5 2 4.4 5L25 20h11a4 4 0 0 1 4 4.6l-2.3 12A4 4 0 0 1 33.8 40H14"/></svg>`;
    const BELL = '<svg viewBox="0 0 48 48" class="wq-thumb bell" aria-hidden="true"><path d="M24 6a12 12 0 0 0-12 12v8l-4 6h32l-4-6v-8A12 12 0 0 0 24 6zM19 36a5 5 0 0 0 10 0"/></svg>';
    const cta = (attr, label, disabled = false, extra = '') => `<div class="wq-cta">${extra}<button class="btn w" ${attr} ${disabled ? 'disabled aria-disabled="true"' : ''}>${esc(label)}</button></div>`;
    const buildList = W => { const ws = weeks(W)[0] || [], when = WHEN.find(x => x[0] === W.when) || WHEN[0];
      const rows = [
        ['lamp', L('حديقتك: ثمانية مجالات', 'Your garden: eight areas'), AREAS.filter(a => W.lv[a.id] != null).length + L(' أجبت عنها', ' answered')],
        [W.focus[0] || 'quran', L('مجالات تركيزك', 'Your focus areas'), W.focus.map(a => L(AREA[a].n[0], AREA[a].n[1])).join(L('، ', ', '))],
        ...ws.map(id => [id, tx(FEATS[id], W), FEATS[id].f === 'daily' ? mins(FEATS[id], W) + ' ' + L('دقيقة يوميًا', 'min a day') : FEATS[id].f === 'weekly' ? L('مرة في الأسبوع', 'Once a week') : L('مرة واحدة', 'Once')]),
        ...(W.rem ? [['prayrem', L('تذكير لطيف', 'A gentle reminder'), L(when[1], when[2])]] : [])];
      return `<ul class="wq-build">${rows.map((r, i) => `<li style="--d:${300 + i * 420}ms">${obj(r[0], 44)}<span class="grow"><b>${esc(r[1])}</b><span class="note">${esc(r[2])}</span></span><svg class="wq-chk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9" pathLength="1"/></svg></li>`).join('')}</ul>`; };
    X.SCREENS.wquiz = (el, p = {}) => {
      if (!Q || Q.re !== !!p.re) { const prev = S().wq; Q = { i: 0, re: !!p.re, dir: 1, ans: { lv: prev && p.re ? { ...prev.lv } : {}, hopes: prev && p.re ? [...(prev.hopes || [])] : [], min: prev ? prev.min : 10, when: prev ? prev.when : 'fajr', rem: prev ? !!prev.rem : true } }; }
      const steps = seq(), k = steps[Q.i], n = steps.length - 1;
      const bar = `<div class="wq-bar" role="progressbar" aria-label="${L('تقدّمك في الأسئلة', 'Your place in the questions')}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Q.i}"><i style="width:${Math.round(Q.i / n * 100)}%"></i></div>`;
      let body = '', foot = '';
      if (k === 'intro') {
        body = `${art('w39', ['lamp', 'quran', 'tasbih'], 'wq-art-hero')}<h1 class="wq-h">${esc(Q.re ? L('لنرَ كيف نمت حديقتك', 'Let’s see how your garden has grown') : L('خطة نموّك', 'Your growth plan'))}</h1>
          <p class="wq-p">${esc(Q.re ? L('الأسئلة نفسها، لترى الفرق بين البداية والآن.', 'The same questions, so you can see the change since you began.') : L('أسئلة قصيرة عن يومك، ثم خطة لطيفة تُبنى من أدوات أثر نفسها. دقيقتان تقريبًا.', 'A few short questions about your day, then a gentle plan built from ATHAR’s own tools. About two minutes.'))}</p>
          <ul class="wq-pts"><li>${lantern(true, 18)}${esc(L('لا درجات ولا مقارنة بأحد', 'No scores, no comparing with anyone'))}</li><li>${lantern(true, 18)}${esc(L('تبقى إجاباتك على هذا الجهاز فقط', 'Your answers stay on this device only'))}</li><li>${lantern(true, 18)}${esc(L('بلا حساب ولا بريد إلكتروني', 'No account and no email'))}</li></ul>`;
        foot = cta('data-wq-next', L('ابدأ', 'Begin'));
      } else if (k === 'enc') {
        body = `<div class="wq-enc"><div class="wq-orb" data-wq-art aria-hidden="true"><div class="wq-bg" style="background-image:url('${scene('w40')}')"></div><div class="wq-veil"></div><div class="wq-motes">${motes(10)}</div></div>
          <h1 class="wq-h gold">${esc(L('لا تحتاج أن تكون كاملًا لتبدأ', 'You don’t need to be perfect to begin'))}</h1>
          <p class="wq-p">${esc(L('إجاباتك تساعد أثر على اختيار خطواتك الأولى الصغيرة، ولا يراها أحد سواك. يوم يفوت لا يكسر شيئًا.', 'Your answers only help ATHAR choose your first small steps, and nobody sees them but you. A missed day breaks nothing.'))}</p></div>`;
        foot = cta('data-wq-next', L('أكمل', 'Continue'));
      } else if (k.startsWith('a:')) {
        const a = AREA[k.slice(2)], v = Q.ans.lv[a.id];
        body = `${art(a.sc, [a.o3], 'wq-art-q')}<div class="wq-qhead"><span class="eyebrow">${esc(L(a.n[0], a.n[1]))}</span><span class="note">${esc(L('المجال ', 'Area ') + (AREAS.indexOf(a) + 1) + L(' من ٨', ' of 8'))}</span></div><h1 class="wq-h">${esc(L(a.q[0], a.q[1]))}</h1>
          <div class="wq-opts">${a.o.map((o, i) => opt('data-wq-lv', i, v === i, L(o[0], o[1]), '', `<svg class="wq-mini" viewBox="-20 -52 40 56" aria-hidden="true"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(i)}</svg>`)).join('')}</div>`;
        foot = `<div class="wq-cta ghost"><button type="button" class="wq-link" data-wq-skip>${esc(L('تخطَّ هذا السؤال', 'Skip this one'))}</button></div>`;
      } else if (k === 'hopes') {
        const H = Q.ans.hopes;
        body = `<div class="wq-qhead"><span class="eyebrow">${esc(L('ما تتمناه', 'What you hope for'))}</span><span class="note">${esc(L('اختر كل ما يناسبك', 'Pick all that fit'))}</span></div><h1 class="wq-h">${esc(L('ماذا تتمنى أن تمنحك هذه الخطة؟', 'What do you hope this plan brings you?'))}</h1>
          <div class="wq-opts">${HOPES.map(([id, a, e]) => opt('data-wq-hope', id, H.includes(id), L(a, e), '', obj(id, 40), true)).join('')}</div>`;
        foot = cta('data-wq-next', H.length ? L('متابعة', 'Continue') : L('اختر واحدًا على الأقل', 'Pick at least one'), !H.length, `<button type="button" class="wq-link" data-wq-next>${esc(L('تخطَّ', 'Skip'))}</button>`);
      } else if (k === 'min') {
        body = `${art('w22', ['qada'], 'wq-art-q')}<div class="wq-qhead"><span class="eyebrow">${esc(L('وقتك', 'Your time'))}</span></div><h1 class="wq-h">${esc(L('كم دقيقة يمكنك أن تعطي كل يوم؟', 'How many minutes can you give each day?'))}</h1>
          <div class="wq-opts">${MINS.map(([m, a, e]) => opt('data-wq-min', m, Q.ans.min === m, L(a, e), m === 5 ? L('بداية صغيرة تكفي', 'A small start is enough') : '', `<svg class="wq-mini" viewBox="-20 -20 40 40" aria-hidden="true"><circle r="15" class="wq-ringbg"/><circle r="15" class="wq-clock" transform="rotate(-90)" style="stroke-dasharray:${(m / 30 * 94.2).toFixed(1)} 94.2"/></svg>`)).join('')}</div>`;
      } else if (k === 'when') {
        body = `${art('w28', ['prayrem'], 'wq-art-q')}<div class="wq-qhead"><span class="eyebrow">${esc(L('وقتك الهادئ', 'Your quiet time'))}</span></div><h1 class="wq-h">${esc(L('متى يكون يومك أهدأ؟', 'When is your day quietest?'))}</h1>
          <div class="wq-opts">${WHEN.map(([id, a, e]) => opt('data-wq-when', id, Q.ans.when === id, L(a, e), '', skySwatch(id))).join('')}</div>`;
      } else if (k === 'rem') {
        const w = WHEN.find(x => x[0] === Q.ans.when) || WHEN[0];
        body = `<div class="wq-enc"><div class="wq-bellbox">${BELL}</div><h1 class="wq-h">${esc(L('هل تريد تذكيرًا لطيفًا ' + w[1] + '؟', 'Would you like a gentle reminder ' + w[2].replace(/^./, c => c.toLowerCase()) + '?'))}</h1>
          <p class="wq-p">${esc(L('تنبيه واحد في اليوم، يتحرّك مع مواقيت مدينتك. يمكنك إيقافه متى شئت.', 'One alert a day that moves with your city’s prayer times. You can turn it off any time.'))}</p></div>
          <div class="wq-yn"><button type="button" class="wq-ync ${Q.ans.rem ? 'on' : ''}" data-wq-rem="1">${THUMB(true)}<b>${esc(L('نعم', 'Yes'))}</b></button><button type="button" class="wq-ync ${Q.ans.rem === false ? 'on' : ''}" data-wq-rem="0">${THUMB(false)}<b>${esc(L('ليس الآن', 'Not now'))}</b></button></div>`;
      } else if (k === 'build') {
        Q.W = Q.W || compose(Q.ans, S().wq);
        body = `<h1 class="wq-h">${esc(L('نبني خطتك من إجاباتك', 'Putting your plan together from your answers'))}</h1><p class="wq-p">${esc(L('هذا ما اخترناه لك، خطوة خطوة:', 'Here is what was chosen for you, step by step:'))}</p>${buildList(Q.W)}`;
        foot = cta('data-wq-next', L('اختر خطوتك الأولى', 'Choose your first step'));
      } else if (k === 'first') {
        Q.W = Q.W || compose(Q.ans, S().wq);
        const W = Q.W, id = (weeks(W)[0] || [])[0], F = id && FEATS[id], A = F && AREA[F.a], alt = W.focus.length && grow(W.focus[0], W.lv[W.focus[0]], W).filter(x => x !== id).length;
        body = F ? `<div class="wq-qhead"><span class="eyebrow">${esc(L('خطوتك الأولى', 'Your first step'))}</span><span class="note">${esc(L(A.n[0], A.n[1]))}</span></div><h1 class="wq-h">${esc(L('هل تبدأ بهذه؟', 'Start with this one?'))}</h1>
          <div class="wq-first card">${art(A.sc, [id], 'wq-art-q')}<b class="wq-dh">${esc(tx(F, W))}</b><p class="note">${esc(F.f === 'daily' ? mins(F, W) + ' ' + L('دقيقة يوميًا', 'min a day') : F.f === 'weekly' ? L('مرة في الأسبوع', 'Once a week') : L('مرة واحدة', 'Once'))} · ${esc(L('تفتح شاشة أثر الموجودة', 'Opens ATHAR’s own screen'))}</p></div>
          <div class="wq-yn"><button type="button" class="wq-ync on" data-wq-keep>${THUMB(true)}<b>${esc(L('نعم، أبدأ بها', 'Yes, start here'))}</b></button><button type="button" class="wq-ync" data-wq-swap ${alt ? '' : 'disabled'}>${THUMB(false)}<b>${esc(alt ? L('أرني غيرها', 'Show another') : L('لا بديل آخر', 'No other option'))}</b></button></div>` : '';
      }
      el.innerHTML = `<div class="scr wq-root wq-quiz"><div class="wq-top"><button type="button" class="ib" data-wq-back aria-label="${esc(L('رجوع', 'Back'))}"><span class="flip">‹</span></button>${bar}<button type="button" class="wq-link" data-wq-x>${esc(L('إغلاق', 'Close'))}</button></div>
        <div class="wq-q ${Q.dir < 0 ? 'back' : ''}" data-step="${k}">${body}</div>${foot}</div>`;
      const root = el.querySelector('.wq-root'); bindArt(root);
      const next = d => { Q.dir = d; if (d < 0 && steps[Q.i] === 'build') Q.W = null; Q.i = Math.max(0, Math.min(steps.length - 1, Q.i + d)); X.SCREENS.wquiz(el, p); el.scrollTop = 0; try { document.getElementById('app').scrollTop = 0; } catch (e) {} };
      const auto = () => setTimeout(() => next(1), RM() ? 0 : 320);
      if (k === 'build' && !RM()) { const b = root.querySelector('.wq-cta .btn'); if (b) { b.classList.add('wait'); setTimeout(() => b.classList.remove('wait'), 300 + root.querySelectorAll('.wq-build li').length * 420); } }
      root.addEventListener('click', e => {
        const t = e.target.closest('[data-wq-next],[data-wq-back],[data-wq-x],[data-wq-skip],[data-wq-lv],[data-wq-min],[data-wq-when],[data-wq-hope],[data-wq-rem],[data-wq-keep],[data-wq-swap]'); if (!t || t.disabled) return;
        try { X.hapt && X.hapt(8); } catch (_) {}
        if (t.hasAttribute('data-wq-x')) { Q = null; return S().wq ? go('wplan') : X.back ? X.back() : go('today'); }
        if (t.hasAttribute('data-wq-back')) { if (Q.i === 0) { Q = null; return X.back ? X.back() : go('today'); } return next(-1); }
        if (t.hasAttribute('data-wq-next')) return next(1);
        if (t.hasAttribute('data-wq-skip')) { delete Q.ans.lv[k.slice(2)]; return next(1); }
        if (t.dataset.wqLv != null) { Q.ans.lv[k.slice(2)] = +t.dataset.wqLv; t.classList.add('on'); return auto(); }
        if (t.dataset.wqHope) { const H = Q.ans.hopes, i = H.indexOf(t.dataset.wqHope); if (i >= 0) H.splice(i, 1); else H.push(t.dataset.wqHope); return X.SCREENS.wquiz(el, p); }
        if (t.dataset.wqMin) { Q.ans.min = +t.dataset.wqMin; t.classList.add('on'); return auto(); }
        if (t.dataset.wqWhen) { Q.ans.when = t.dataset.wqWhen; t.classList.add('on'); return auto(); }
        if (t.dataset.wqRem != null) { Q.ans.rem = t.dataset.wqRem === '1'; Q.W = null; root.querySelectorAll('[data-wq-rem]').forEach(b => b.classList.toggle('on', b === t)); return auto(); }
        if (t.hasAttribute('data-wq-swap')) { const W = Q.W, id = (weeks(W)[0] || [])[0]; if (id) W.skip = [...(W.skip || []), id]; return X.SCREENS.wquiz(el, p); }
        if (t.hasAttribute('data-wq-keep')) { S().wq = Q.W || compose(Q.ans, S().wq); setReminder(S().wq); const re = Q.re; Q = null; return go('wplan', re ? { re: 1 } : {}); }
      });
    };

    /* ───────── 6 · the plan: garden, what to grow next, the week path, the minutes ring ───────── */
    const featRow = (id, W, inPlan) => { const F = FEATS[id]; return `<div class="wq-feat">${obj(id, 48)}<span class="grow"><b>${esc(tx(F, W))}</b><span class="note">${esc(F.f === 'daily' ? mins(F, W) + ' ' + L('دقائق يوميًا', 'min a day') : F.f === 'weekly' ? L('مرة في الأسبوع', 'Once a week') : L('مرة واحدة', 'Once'))}${inPlan ? ' · ' + esc(inPlan) : ''}</span></span><button type="button" class="btn s2 wq-open" data-wq-open="${id}">${esc(L('افتح', 'Open'))}</button></div>`; };
    const spokes = (W, a) => { const A = AREA[a], ids = grow(a, W.lv[a], W).slice(0, 3), n = ids.length, rtl = RTL(), sx = rtl ? -1 : 1;
      const pos = ids.map((_, i) => [sx * 110, n === 1 ? 0 : (i - (n - 1) / 2) * 60]);
      return `<svg class="wq-spoke" viewBox="-170 -96 340 192" role="group" aria-label="${esc(L(A.n[0], A.n[1]) + ': ' + ids.map(id => tx(FEATS[id], W)).join(L('، ', ', ')))}">
        ${pos.map(([x, y], i) => `<path d="M${-sx * 52} 0 C 0 0, 0 ${y}, ${x - sx * 26} ${y}" class="wq-spl" pathLength="100" style="--d:${120 + i * 160}ms"/>`).join('')}
        <g transform="translate(${-sx * 92} 0)"><circle r="40" class="wq-hub"/><image href="${objURL(A.o3)}" x="-34" y="-36" width="68" height="68"/><text y="58" text-anchor="middle" class="wq-an">${esc(L(A.n[0], A.n[1]))}</text></g>
        ${pos.map(([x, y], i) => `<g class="wq-spn" transform="translate(${x} ${y})" style="--d:${300 + i * 160}ms" data-wq-open="${ids[i]}" role="button" tabindex="0" aria-label="${esc(tx(FEATS[ids[i]], W))}"><circle r="25" class="wq-cyc"/><image href="${objURL(ids[i])}" x="-22" y="-22" width="44" height="44"/></g>`).join('')}</svg>`; };
    const detail = (W, a) => { const A = AREA[a]; if (!A) return ''; const lv = W.lv[a], ws = weeks(W), wkOf = id => { const i = ws.findIndex(x => x.includes(id)); return i >= 0 ? L('في خطتك، الأسبوع ', 'In your plan, week ') + (i + 1) : ''; };
      const h = W.hist || [], was = h.length > 1 ? h[h.length - 2].lv[a] : undefined, fi = (W.focus || []).indexOf(a);
      const chg = was !== undefined && was != null && lv != null ? `<div class="wq-then"><svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(was)}</svg><span class="wq-arrow flip">→</span><svg viewBox="-20 -52 40 56" class="wq-mini now"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/><g class="wq-grow">${plantSVG(lv)}</g></svg><span class="note">${esc(L('قبل ', 'Then: ') + L(STAGE[was][0], STAGE[was][1]) + L(' · الآن ', ' · Now: ') + L(STAGE[lv][0], STAGE[lv][1]))}</span></div>` : '';
      return `<div class="wq-detail card" data-wq-detail="${a}"><div class="between"><div class="grow"><b class="wq-dh">${esc(L(A.n[0], A.n[1]))}</b><div class="note">${esc(STATE(lv))}${lv != null ? ' · ' + esc(L('قلتَ: ', 'You said: ') + L(A.o[lv][0], A.o[lv][1])) : ''}</div></div>${fi >= 0 ? `<span class="wq-pill">${esc(L('تركيز ', 'Focus ') + (fi + 1))}</span>` : ''}</div>${chg}
        <div class="eyebrow" style="margin:12px 0 0">${esc(lv === 3 ? L('لتحافظ عليه', 'To keep it steady') : L('ما يساعدك الآن', 'What helps next'))}</div>${spokes(W, a)}
        ${grow(a, lv, W).map(id => featRow(id, W, wkOf(id))).join('')}
        ${fi < 0 ? `<button type="button" class="btn s2 w" data-wq-focus="${a}" style="margin-top:10px">${esc(L('اجعله من مجالات تركيزي', 'Make this one of my focus areas'))}</button>` : ''}
        ${lv == null ? `<button type="button" class="wq-link" data-wq-redo style="margin-top:8px">${esc(L('أجب عن هذا السؤال', 'Answer this question'))}</button>` : ''}</div>`; };
    const history = W => { const h = (W.hist || []).slice(-4); if (h.length < 2) return '';
      return `<section class="card wq-hist"><b>${esc(L('نموّك عبر الجولات', 'Your growth across rounds'))}</b><p class="note">${esc(L('كل عمود جولة أسئلة، وكل نبتة مرحلة. لا أرقام.', 'Each column is one round of questions and each plant a stage. No numbers.'))}</p>
        <div class="wq-hgrid" style="--n:${h.length}"><span></span>${h.map((x, i) => `<span class="wq-hh">${esc(i === h.length - 1 ? L('الآن', 'Now') : L('الجولة ', 'Round ') + (i + 1))}</span>`).join('')}
        ${AREAS.map(a => `<span class="wq-hn">${obj(a.o3, 26)}${esc(L(a.n[0], a.n[1]))}</span>${h.map((x, i) => { const lv = x.lv[a.id], pv = i ? h[i - 1].lv[a.id] : null, up = i && lv != null && pv != null && lv > pv; return `<span class="wq-hc ${up ? 'up' : ''}">${lv == null ? '·' : `<svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/><g class="wq-grow" style="--d:${i * 160}ms">${plantSVG(lv)}</g></svg>`}</span>`; }).join('')}`).join('')}</div></section>`; };
    const planMin = (x, W) => x.w[3].reduce((t, id) => t + (FEATS[id].f === 'daily' ? mins(FEATS[id], W) : 0), 0);
    const planCard = (id, W, i = 0, rec = false) => { const x = PLAN[id], on = (W.plans || []).includes(id);
      return `<button type="button" class="wq-pc ${on ? 'on' : ''}" data-wq-plan="${id}" style="--d:${i * 90}ms" aria-label="${esc(L(x.n[0], x.n[1]))}">
        <span class="wq-pcbg" style="background-image:url('${scene(x.sc)}')"></span><span class="wq-pcveil"></span>
        <span class="wq-pcic">${x.ic.map((k, j) => `<img src="${objURL(k)}" alt="" class="j${j}" decoding="async">`).join('')}</span>
        ${rec ? `<span class="wq-pill wq-rec">${esc(L('مقترحة لك', 'Suggested for you'))}</span>` : ''}${on ? `<span class="wq-pill wq-act">${esc(harvested(W, id) ? L('اكتملت · وقت الحصاد', 'Complete · harvest time') : L('في خطتك · الأسبوع ', 'In your plan · week ') + planWeek(W, id))}</span>` : ''}
        <span class="wq-pct"><b>${esc(L(x.n[0], x.n[1]))}</b><span>${esc(L('حتى ', 'Up to ') + planMin(x, W) + L(' دقيقة يوميًا', ' min a day'))}</span>
        <span class="wq-pcar">${x.a.map(a => `<svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(W.lv[a] == null ? 1 : W.lv[a])}</svg>`).join('')}</span></span></button>`; };
    const planRail = W => { const r = recommend(W).slice(0, 4);
      return `<section class="wq-plans"><div class="between"><b>${esc(L('خطط جاهزة لك', 'Ready plans for you'))}</b><button type="button" class="wq-link" data-wq-go2="wplans">${esc(L('كل الخطط (' + PLANS.length + ')', 'All plans (' + PLANS.length + ')'))}</button></div>
        <p class="note">${esc(L('أضف خطة أو خطتين إلى خطتك، وتظهر خطواتها في «اليوم».', 'Add one or two to your plan and their steps join Today.'))}</p><div class="wq-rail">${r.map((id, i) => planCard(id, W, i, i < 2)).join('')}</div></section>`; };
    const weekStrip = W => { const days = Array.from({ length: 7 }, (_, i) => addDays(dk(), i - 6));
      return `<div class="wq-strip" aria-label="${esc(L('فوانيس هذا الأسبوع', 'This week’s lanterns'))}">${days.map((d, i) => { const lit = Object.keys((W.done || {})[d] || {}).length > 0, dd = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8), 12);
        return `<span class="${lit ? 'lit' : ''} ${i === 6 ? 'now' : ''}" style="--d:${i * 70}ms">${lantern(lit, 22)}<small>${esc(dd.toLocaleDateString(S().lang === 'ar' ? 'ar' : 'en', { weekday: 'narrow' }))}</small></span>`; }).join('')}</div>`; };
    const checkCard = W => `<div class="card wq-check"><b>${esc(L('كيف كان أسبوعك؟', 'How did this week feel?'))}</b><p class="note">${esc(L('تتغيّر الخطة بحسب جوابك. لا جواب خاطئ.', 'The plan changes with your answer. There is no wrong answer.'))}</p>
      <div class="wq-checks">${[['less', 'كان كثيرًا', 'Too much'], ['right', 'مناسبًا', 'About right'], ['more', 'أستطيع أكثر', 'I can do more']].map(([k, a, e]) => `<button type="button" class="chip" data-wq-feel="${k}">${esc(L(a, e))}</button>`).join('')}<button type="button" class="chip" data-wq-pause>${esc(L('أسبوع صعب، أوقف مؤقتًا', 'A hard week, pause'))}</button></div></div>`;
    X.SCREENS.wplan = (el, p = {}) => {
      const W = S().wq;
      if (!W) { el.innerHTML = `<div class="scr wq-root">${X.title(L('خطة نموّك', 'Your growth plan'))}<div class="card wq-invite">${art(sky(), ['lamp', 'quran', 'tasbih'], 'wq-art-hero')}${flow(null)}<p class="wq-p">${esc(L('أجب عن ثمانية أسئلة قصيرة، وتُبنى خطتك من أدوات أثر.', 'Answer eight short questions and your plan is built from ATHAR’s tools.'))}</p><button class="btn w" data-wq-start>${esc(L('ابدأ الأسئلة', 'Start the questions'))}</button></div></div>`;
        el.querySelector('[data-wq-start]').onclick = () => go('wquiz'); return; }
      const sel = el._wqSel || (W.focus || [])[0], ws = weeks(W), cwk = weekIdx(W), wsel = el._wqWk || cwk, ids = ws[wsel - 1] || [];
      const sub = L('الأسبوع ', 'Week ') + cwk + L(' من ٤ · ', ' of 4 · ') + L(WK[cwk - 1][0], WK[cwk - 1][1]) + (W.cycle > 1 ? ' · ' + L('الدورة ', 'Round ') + W.cycle : '');
      const focusLine = (W.focus || []).map((a, i) => `<span class="wq-pill">${i + 1} · ${esc(L(AREA[a].n[0], AREA[a].n[1]))}</span>`).join('');
      el.innerHTML = `<div class="scr wq-root wq-plan ${p.re ? 'wq-re' : ''}">${X.title(L('خطة نموّك', 'Your growth plan'), esc(sub))}${art(sky(), [(W.focus || [])[1] || 'lamp', (W.focus || [])[0] || 'quran', (W.focus || [])[2] || 'tasbih'], 'wq-art-banner')}
        ${p.re ? `<div class="card wq-note">${lantern(true, 22)}<span>${esc(L('هذه حديقتك الآن. المس أي مجال لترى ما تغيّر منذ البداية.', 'This is your garden now. Tap any area to see what has changed since you began.'))}</span></div>` : ''}
        ${weekDue(W) ? checkCard(W) : ''}
        <section class="card wq-gcard"><div class="between"><b>${esc(L('حديقتك', 'Your garden'))}</b><div class="wq-seg2" role="group"><button type="button" class="${el._wqView === 'flower' ? '' : 'on'}" data-wq-view="garden" aria-pressed="${el._wqView !== 'flower'}">${esc(L('حديقة', 'Garden'))}</button><button type="button" class="${el._wqView === 'flower' ? 'on' : ''}" data-wq-view="flower" aria-pressed="${el._wqView === 'flower'}">${esc(L('زهرة', 'Flower'))}</button></div></div><p class="note">${esc(L('المس مجالًا لترى ما يساعده', 'Tap an area to see what helps it'))}</p>${el._wqView === 'flower' ? flower(W) : garden(W, sel)}
          <div class="wq-legend"><span><svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(0)}</svg>${esc(L('للنمو الآن', 'Grow next'))}</span><span><svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(2)}</svg>${esc(L('في نموّ', 'Growing'))}</span><span><svg viewBox="-20 -52 40 56" class="wq-mini"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/>${plantSVG(3)}</svg>${esc(L('ثابت', 'Steady'))}</span></div>
          <div class="wq-focus">${esc(L('تركيزك الآن: ', 'Your focus now: '))}${focusLine}</div></section>
        <div data-wq-slot>${detail(W, sel)}</div>
        ${planRail(W)}
        <section class="card"><b>${esc(L('يومك في الخطة', 'Your day in the plan'))}</b>${ring(W, todaySteps(W))}${weekStrip(W)}</section>
        <section class="card"><div class="between"><b>${esc(L('طريقك في أربعة أسابيع', 'Your four-week path'))}</b><span class="note">${esc(L('المس أسبوعًا', 'Tap a week'))}</span></div>${path(W)}
          <div class="eyebrow" style="margin:6px 0">${esc(L('الأسبوع ', 'Week ') + wsel + ' · ' + L(WK[wsel - 1][0], WK[wsel - 1][1]))}</div>${ids.map(id => featRow(id, W, '')).join('') || `<p class="note">${esc(L('لا خطوات بعد', 'No steps yet'))}</p>`}</section>
        <section class="card"><b>${esc(L('الوقت والتذكير', 'Time and reminder'))}</b>
          <div class="chips wq-chips">${MINS.map(([m, a, e]) => `<button type="button" class="chip ${W.min === m ? 'on' : ''}" data-wq-setmin="${m}" aria-pressed="${W.min === m}">${esc(L(a, e))}</button>`).join('')}</div>
          <div class="chips wq-chips">${WHEN.map(([id, a, e]) => `<button type="button" class="chip ${W.when === id ? 'on' : ''}" data-wq-setwhen="${id}" aria-pressed="${W.when === id}">${esc(L(a, e))}</button>`).join('')}</div>
          <label class="set-row wq-rem"><span class="grow"><b>${esc(L('ذكّرني بلطف', 'Remind me gently'))}</b><span class="note">${esc(L('تنبيه واحد في وقتك الهادئ. على الويب قد لا يصل والهاتف مقفل.', 'One alert at your quiet time. On the web it may not arrive while the phone is locked.'))}</span></span><input type="checkbox" data-wq-rem ${W.rem ? 'checked' : ''}></label></section>
        ${history(W)}<section class="card"><b>${esc(L('ماذا بعد الأسئلة؟', 'What comes after the questions?'))}</b>${flow(W)}<p class="note">${esc(L('وقفتك الأسبوعية القادمة: ', 'Your next weekly check: ') + addDays(W.ws, 7))}</p></section>
        <button class="btn w" data-wq-today>${esc(L('ابدأ خطوات اليوم', 'Start today’s steps'))}</button>
        <div class="wq-foot"><button type="button" class="wq-link" data-wq-recheck>${esc(L('أعد تقييم مجالاتي', 'Check my areas again'))}</button><button type="button" class="wq-link" data-wq-clear>${esc(L('احذف خطتي', 'Clear my plan'))}</button></div>
        <p class="note wq-priv">${esc(L('خطتك وإجاباتك على هذا الجهاز فقط، وتدخل في نسختك الاحتياطية. لا يراها أحد ولا تُرسل إلى أي مكان.', 'Your plan and answers stay on this device and go into your backup. Nobody sees them and nothing is sent anywhere.'))}</p></div>`;
      const root = el.querySelector('.wq-root'), redraw = () => X.SCREENS.wplan(el, {}); bindArt(root);
      const rn = root.querySelector('.wq-ringn'); if (rn && !RM()) { const to = +rn.textContent || 0, t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 900); rn.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1 && rn.isConnected) requestAnimationFrame(step); }; rn.textContent = '0'; requestAnimationFrame(step); }
      const pickArea = a => { el._wqSel = a; const g = root.querySelector(`[data-wq-area="${a}"] .wq-grow`); if (g && !RM()) { g.classList.remove('pop'); void g.getBoundingClientRect(); g.classList.add('pop'); } const slot = root.querySelector('[data-wq-slot]'); slot.innerHTML = detail(W, a); root.querySelectorAll('[data-wq-area]').forEach(g => g.classList.toggle('sel', g.dataset.wqArea === a)); slot.querySelector('.wq-detail').classList.add('in'); if (!RM()) slot.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
      root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-wq-area],[data-wq-week],g[data-wq-open]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
      root.addEventListener('click', e => {
        const ar = e.target.closest('[data-wq-area]'); if (ar) return pickArea(ar.dataset.wqArea);
        const wk = e.target.closest('[data-wq-week]'); if (wk) { el._wqWk = +wk.dataset.wqWeek; return redraw(); }
        const vw = e.target.closest('[data-wq-view]'); if (vw) { el._wqView = vw.dataset.wqView; return redraw(); } const pl = e.target.closest('[data-wq-plan]'); if (pl) return go('wpd', { id: pl.dataset.wqPlan }); const g2 = e.target.closest('[data-wq-go2]'); if (g2) return go(g2.dataset.wqGo2);
        const t = e.target.closest('[data-wq-open],[data-wq-focus],[data-wq-redo],[data-wq-feel],[data-wq-pause],[data-wq-setmin],[data-wq-setwhen],[data-wq-today],[data-wq-recheck],[data-wq-clear]'); if (!t) return;
        if (t.dataset.wqOpen) { const F = FEATS[t.dataset.wqOpen]; return go(F.r, F.pf ? F.pf(W) : (F.p || {})); }
        if (t.dataset.wqFocus) { const f = (W.focus || []).slice(0, 2); f.push(t.dataset.wqFocus); W.focus = f; save(); el._wqSel = t.dataset.wqFocus; return redraw(); }
        if (t.hasAttribute('data-wq-redo')) return go('wquiz', { re: 1 });
        if (t.dataset.wqFeel) { answerCheck(W, t.dataset.wqFeel); if (W.week > 4) { W.week = 4; return go('wquiz', { re: 1 }); } return redraw(); }
        if (t.hasAttribute('data-wq-pause')) { W.ws = dk(); save(); return go('pause'); }
        if (t.dataset.wqSetmin) { W.min = +t.dataset.wqSetmin; save(); return redraw(); }
        if (t.dataset.wqSetwhen) { W.when = t.dataset.wqSetwhen; setReminder(W); return redraw(); }
        if (t.hasAttribute('data-wq-today')) return go('today');
        if (t.hasAttribute('data-wq-recheck')) return go('wquiz', { re: 1 });
        if (t.hasAttribute('data-wq-clear')) { const w = X.sheet(L('حذف خطتك؟', 'Clear your plan?'), `<p class="note" style="margin-bottom:12px">${esc(L('تُحذف الإجابات والخطة والتذكير من هذا الجهاز. لا يتأثر شيء آخر في أثر.', 'Your answers, plan and reminder are removed from this device. Nothing else in ATHAR changes.'))}</p><button class="btn w" data-wq-yes>${esc(L('احذف خطتي', 'Clear my plan'))}</button>`);
          w.querySelector('[data-wq-yes]').onclick = () => { delete S().wq; setReminder(null); w.close(); go('wplan'); }; }
      });
      const rem = root.querySelector('[data-wq-rem]'); rem.onchange = () => { W.rem = rem.checked; setReminder(W); };
    };

    /* ───────── 6b · the plan library and one plan's page ───────── */
    X.SCREENS.wplans = el => { const W = S().wq || { lv: {}, focus: [], hopes: [], plans: [], min: 10 }, r = recommend(W);
      el.innerHTML = `<div class="scr wq-root">${X.title(L('الخطط الجاهزة', 'Ready plans'), esc(L('كل خطة ترتيب لأدوات أثر على أربعة أسابيع', 'Each plan arranges ATHAR’s own tools over four weeks')))}
        <div class="chips wq-chips wq-cats" role="group" aria-label="${esc(L('المواضيع', 'Topics'))}">${CATS.map(([c, a, e]) => `<button type="button" class="chip ${(el._wqCat || 'all') === c ? 'on' : ''}" data-wq-cat="${c}" aria-pressed="${(el._wqCat || 'all') === c}">${esc(L(a, e))}</button>`).join('')}</div>
        <div class="wq-pgrid">${r.filter(id => (el._wqCat || 'all') === 'all' || PLAN[id].c === el._wqCat).map((id, i) => planCard(id, W, i, !!S().wq && i < 2 && (el._wqCat || 'all') === 'all')).join('')}</div>
        <p class="note wq-priv">${esc(L('الخطط لا تضيف نصوصًا دينية جديدة؛ كل خطوة تفتح شاشة موجودة في أثر.', 'Plans add no new religious text; every step opens a screen ATHAR already has.'))}</p></div>`;
      el.querySelector('.wq-root').addEventListener('click', e => { const c = e.target.closest('[data-wq-cat]'); if (c) { el._wqCat = c.dataset.wqCat; return X.SCREENS.wplans(el); } const b = e.target.closest('[data-wq-plan]'); if (b) go('wpd', { id: b.dataset.wqPlan }); }); };
    X.SCREENS.wpd = (el, p = {}) => { const x = PLAN[p.id] || PLANS[0], W = S().wq, on = !!(W && (W.plans || []).includes(x.id)), Wv = W || { lv: {}, min: 10, when: 'fajr', week: 1, ws: dk() };
      const tl = x.w.map((ids, i) => { const add = ids.filter(id => !(i && x.w[i - 1].includes(id))), m = ids.reduce((t, id) => t + (FEATS[id].f === 'daily' ? mins(FEATS[id], Wv) : 0), 0), now = on && planWeek(W, x.id) === i + 1;
        return `<li class="${now ? 'now' : ''}" style="--d:${200 + i * 220}ms"><span class="wq-tln">${lantern(on && planWeek(W, x.id) >= i + 1, 24)}</span><div class="grow"><b>${esc(L('الأسبوع ', 'Week ') + (i + 1) + ' · ' + L(WK[i][0], WK[i][1]))}</b>
          <div class="wq-tlbar"><i style="--w:${Math.min(100, Math.round(m / 30 * 100))}%"></i><span>${m} ${esc(L('دقيقة', 'min'))}</span></div>
          <div class="wq-tlic">${ids.map(id => `<span class="${add.includes(id) ? 'new' : ''}" title="${esc(tx(FEATS[id], Wv))}">${obj(id, 34)}</span>`).join('')}</div>
          ${add.length ? `<p class="note">${esc(L('يُضاف: ', 'Adds: ') + add.map(id => tx(FEATS[id], Wv)).join(L('، ', ', ')))}</p>` : ''}</div></li>`; }).join('');
      el.innerHTML = `<div class="scr wq-root">${X.title(L(x.n[0], x.n[1]), esc(L('أربعة أسابيع', 'Four weeks')))}${art(x.sc, x.ic, 'wq-art-banner two')}
        <p class="wq-p">${esc(L(x.d[0], x.d[1]))}</p>
        ${harvested(W, x.id) ? `<section class="card wq-harvest"><svg viewBox="-60 -70 120 80" class="wq-hsvg" aria-hidden="true"><ellipse cx="0" cy="4" rx="46" ry="6" class="wq-ground"/><g class="wq-grow"><g class="wq-sway">${plantSVG(3)}</g></g>${[[-22, -48], [18, -56], [4, -38], [-10, -60], [24, -40]].map(([fx, fy], i) => `<circle cx="${fx}" cy="${fy}" r="3.2" class="wq-fall" style="--d:${600 + i * 260}ms"/>`).join('')}</svg>
          <b>${esc(L('اكتملت الأسابيع الأربعة', 'All four weeks are complete'))}</b><p class="note">${esc(L('خطواتها لم تعد تظهر في «اليوم». يمكنك أن تبدأها من جديد أو تختار خطة أخرى.', 'Its steps no longer show on Today. You can start it again or choose another plan.'))}</p>
          <div class="wq-yn"><button type="button" class="btn" data-wq-again>${esc(L('ابدأها من جديد', 'Start it again'))}</button><button type="button" class="btn s2" data-wq-go2="wplans">${esc(L('اختر خطة أخرى', 'Choose another plan'))}</button></div></section>` : ''}
        <section class="card"><b>${esc(L('يسقي هذه النباتات', 'It waters these plants'))}</b><div class="wq-waters">${x.a.map((a, i) => `<span style="--d:${i * 200}ms"><svg viewBox="-24 -60 48 66" class="wq-wplant"><path class="wq-drop" d="M0 -58 q 5 7 0 10 q -5 -3 0 -10z"/><ellipse cx="0" cy="1" rx="16" ry="3.5" class="wq-ground"/><g class="wq-grow"><g class="wq-sway">${plantSVG(Wv.lv[a] == null ? 1 : Wv.lv[a])}</g></g></svg><b>${esc(L(AREA[a].n[0], AREA[a].n[1]))}</b></span>`).join('')}</div></section>
        <section class="card"><b>${esc(L('الأسابيع الأربعة', 'The four weeks'))}</b><ol class="wq-tl">${tl}</ol></section>
        ${W ? `<button class="btn w ${on ? 's2' : ''}" data-wq-toggle>${esc(on ? L('أزل من خطتي', 'Remove from my plan') : L('أضف إلى خطتي', 'Add to my plan'))}</button><p class="note" style="text-align:center;margin-top:8px">${esc((W.plans || []).length >= 2 && !on ? L('معك خطتان؛ إضافة هذه تزيل أقدمهما.', 'You have two plans; adding this one removes the older.') : L('تظهر خطواتها في «اليوم» مع خطتك.', 'Its steps join your plan on Today.'))}</p>` : `<button class="btn w" data-wq-start2>${esc(L('ابدأ بالأسئلة أولًا', 'Start with the questions first'))}</button>`}
        <p class="note wq-priv">${esc(L('كل خطوة تفتح شاشة موجودة في أثر، ولا نصوص دينية جديدة.', 'Every step opens a screen ATHAR already has; no new religious text.'))}</p></div>`;
      const root = el.querySelector('.wq-root'); bindArt(root);
      root.addEventListener('click', e => { if (e.target.closest('[data-wq-toggle]')) { togglePlan(W, x.id); return X.SCREENS.wpd(el, p); } if (e.target.closest('[data-wq-again]')) { (W.pstart = W.pstart || {})[x.id] = dk(); save(); return X.SCREENS.wpd(el, p); } const g2 = e.target.closest('[data-wq-go2]'); if (g2) return go(g2.dataset.wqGo2); if (e.target.closest('[data-wq-start2]')) return go('wquiz'); }); };

    /* ───────── 7 · Today: the plan's steps for this day, lanterns that light, the weekly check ───────── */
    const todayCard = () => {
      const W = S().wq;
      if (!W) return `<section class="card wq-today wq-invitec" data-wq-card>${art(sky(), ['quran', 'lamp'], 'wq-art-card')}<div class="wq-seeds" aria-hidden="true">${AREAS.map((a, i) => `<svg viewBox="-20 -52 40 56" class="wq-mini" style="--d:${i * 70}ms"><ellipse cx="0" cy="1" rx="14" ry="3" class="wq-ground"/><g class="wq-grow">${plantSVG(0)}</g></svg>`).join('')}</div><div class="between"><div class="grow"><b>${esc(L('ابنِ خطة نموّك', 'Build your growth plan'))}</b><div class="note">${esc(L('ثمانية أسئلة قصيرة، وخطة من أدوات أثر', 'Eight short questions, a plan from ATHAR’s tools'))}</div></div><button type="button" class="btn" data-wq-go="wquiz">${esc(L('ابدأ', 'Begin'))}</button></div></section>`;
      const ids = todaySteps(W), done = ids.filter(id => isDone(W, id)), all = ids.length && done.length === ids.length, cwk = weekIdx(W);
      return `<section class="card wq-today" data-wq-card><div class="between"><div class="grow"><b>${esc(L('خطتك اليوم', 'Your plan today'))}</b><div class="note">${esc(L('الأسبوع ', 'Week ') + cwk + ' · ' + L(WK[cwk - 1][0], WK[cwk - 1][1]))}</div></div>
        <div class="wq-wdots" aria-hidden="true">${[1, 2, 3, 4].map(i => `<span class="${i < cwk ? 'on' : i === cwk ? 'now' : ''}"></span>`).join('')}</div><button type="button" class="wq-link" data-wq-go="wplan">${esc(L('خطتي', 'My plan'))}</button></div>
        ${weekDue(W) ? checkCard(W) : ''}
        <ul class="wq-steps">${ids.map((id, i) => { const F = FEATS[id], d = isDone(W, id); return `<li class="${d ? 'done' : ''}" style="--d:${i * 90}ms"><button type="button" class="wq-lbtn" data-wq-tick="${id}" aria-pressed="${d}" aria-label="${esc((d ? L('تمّ: ', 'Done: ') : L('علّمها تمّت: ', 'Mark done: ')) + tx(F, W))}">${lantern(d, 26)}</button>
          <button type="button" class="wq-srow" data-wq-open="${id}">${obj(id, 44)}<span class="grow"><b>${esc(tx(F, W))}</b><span class="note">${esc((stepPlan(W, id) ? L(PLAN[stepPlan(W, id)].n[0], PLAN[stepPlan(W, id)].n[1]) : L(AREA[F.a].n[0], AREA[F.a].n[1])) + (F.f === 'daily' ? ' · ' + mins(F, W) + ' ' + L('دقيقة', 'min') : F.f === 'weekly' ? ' · ' + L('هذا الأسبوع', 'this week') : ' · ' + L('مرة واحدة', 'once')))}</span></span></button></li>`; }).join('')}</ul>
        <p class="note wq-end ${all ? 'on' : ''}">${esc(all ? L('تمّت خطوات اليوم. أضاءت فوانيسك.', 'Today’s steps are done. Your lanterns are lit.') : L('المس الفانوس حين تُتمّ الخطوة.', 'Tap the lantern when you finish a step.'))}</p></section>`;
    };
    const bindCard = (card, sc) => {
      card.addEventListener('click', e => {
        const t = e.target.closest('[data-wq-go],[data-wq-tick],[data-wq-open],[data-wq-feel],[data-wq-pause]'); if (!t) return; e.stopPropagation();
        const W = S().wq;
        if (t.dataset.wqGo) return go(t.dataset.wqGo);
        if (t.dataset.wqOpen) { const F = FEATS[t.dataset.wqOpen]; return go(F.r, F.pf ? F.pf(W) : (F.p || {})); }
        if (t.dataset.wqTick) { const id = t.dataset.wqTick, k = dk(), D = W.done = W.done || {}; D[k] = D[k] || {}; if (D[k][id]) { delete D[k][id]; if (FEATS[id].f === 'once') delete (W.once || {})[id]; } else { D[k][id] = 1; if (FEATS[id].f === 'once') (W.once = W.once || {})[id] = k; }
          Object.keys(D).forEach(d => { if (daysSince(d) > 60) delete D[d]; }); save(); try { X.hapt && X.hapt(12); } catch (_) {} const lit = !!D[k][id]; mountCard(sc); if (lit && !RM()) { const b = sc.querySelector(`[data-wq-tick="${id}"]`); if (b) { b.classList.add('burst'); b.insertAdjacentHTML('beforeend', '<span class="wq-spark" aria-hidden="true">' + '<i></i>'.repeat(8) + '</span>'); } } return; }
        if (t.dataset.wqFeel) { answerCheck(W, t.dataset.wqFeel); if (W.week > 4) { W.week = 4; return go('wquiz', { re: 1 }); } return mountCard(sc); }
        if (t.hasAttribute('data-wq-pause')) { W.ws = dk(); save(); return go('pause'); }
      });
    };
    const mountCard = sc => {
      const old = sc.querySelector('[data-wq-card]'), wrap = document.createElement('div'); wrap.innerHTML = todayCard(); const card = wrap.firstElementChild;
      if (old) old.replaceWith(card); else { const map = sc.querySelector(':scope > [data-qt-arc]') || sc.querySelector(':scope > .hero'); if (map) map.after(card); else { const t = sc.querySelector('.title'); t ? t.after(card) : sc.prepend(card); } }
      bindCard(card, sc); bindArt(card);
    };
    const wrapToday = () => {
      const orig = X.SCREENS.today;
      X.SCREENS.today = (el, p) => { const r = orig(el, p); try { const sc = el.querySelector('.scr'); if (sc) mountCard(sc); } catch (e) { console.warn('welcome-plan', e); } return r; };
      if (X.cur && X.cur.r === 'today') { const sc = document.querySelector('#app > .scr'); if (sc) mountCard(sc); }
    };
    /* sit on top of the Today State Map, which waits for quiet.js */
    const waitMap = n => (((window.ATHAR_QUIET && document.querySelector('[data-tsm-door]')) || n > 40) ? wrapToday() : setTimeout(() => waitMap(n + 1), 90));
    waitMap(0);

    /* in More, under My progress */
    try { const P = X.P280; if (P && !P.some(x => x[0] === 'wplan')) P.unshift(['wplan', 'sun', L('خطة نموّك: أسئلة الترحيب وخطتك اليومية', 'Your growth plan: welcome questions and a daily plan')]); } catch (e) {}
  };

  boot();
})();
