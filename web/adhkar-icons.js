/* 3.99.50: a painted 3D object for every chapter of Hisn al-Muslim and for every dhikr in it. Pictures only: the text is never touched.
   Chapters follow the order of hisn-data.js. "object scene-sky"; objects are art/obj/*.webp, scenes art/scene/*.webp. */
(() => { 'use strict';
const C = `lantern garden-dawn|nightly night-night|daytimes city-dawn|wudu plain-teal|wudu garden-teal|wudu rain-blue|wudu sea-teal|paths mount-dawn|family garden-green|nearm city-dawn
masjid hall-green|mosques city-amber|salahdua city-blue|packs hall-amber|gift hall-green|gift hall-coral|packs hall-night|tracker niche-green|tracker niche-amber|nafl niche-blue
tracker niche-violet|nafl niche-teal|printed niche-dawn|prayers niche-green|salawat garden-dawn|dualist niche-plum|tasbih niche-amber|tguide mount-violet|sacred night-blue|legacy night-night
inspire night-violet|nafl night-night|gbeads night-blue|moods rain-blue|hifzcomp garden-dawn|qsrc mount-night|madhab hall-blue|setupcheck mount-plum|setupcheck mount-blue|roots garden-green
gsadaqa hall-green|goals niche-night|hifzcomp mount-dawn|heartdua rain-violet|ruqyah mount-night|calm sea-dawn|gift garden-dawn|kids garden-blue|prayfor garden-teal|salawat hall-dawn
legacy hall-night|legacy niche-blue|calm rain-night|legacy night-plum|prayers city-night|habit garden-dawn|letter hall-violet|sunnahs garden-night|sunnahs garden-plum|grove garden-blue
gkids mount-blue|moods rain-night|flow rain-teal|moods rain-green|creation rain-green|envsim garden-blue|sacred night-plum|ramadan city-plum|halal hall-amber|reciteb hall-green
halal garden-green|excusedMode hall-dawn|ramadan hall-night|fasting hall-blue|calm garden-violet|creation garden-amber|feedback plain-teal|feedback plain-blue|prayfor garden-coral|family garden-coral
prayfor night-plum|flow sea-blue|bless garden-blue|halqa hall-green|halqa hall-amber|feedback garden-green|gift plain-green|majeed mount-dawn|heart garden-coral|zakat plain-amber
gsadaqa plain-green|roots mount-green|feedback plain-amber|calm sea-blue|car mount-blue|gqmap mount-dawn|nearm oasis-amber|zakat city-amber|car mount-coral|greet garden-amber
letter mount-teal|gbeads mount-violet|fajrmap mount-dawn|hajj oasis-night|family city-dawn|inspire garden-amber|salawat garden-green|greet garden-blue|feedback plain-plum|galerts garden-dawn
lantern night-night|heartdua garden-violet|badges hall-green|badges hall-blue|hajj oasis-dawn|nearm hall-amber|mosques city-dawn|qpath mount-amber|seerah mount-amber|lantern mount-night
srs mount-coral|inspire night-amber|bless garden-dawn|ruqyah garden-teal|recall garden-amber|reports mount-plum|halal oasis-amber|setupcheck night-night|heartdua rain-teal|tasbih garden-green
gbeads hall-green|sunnahs garden-dawn`.split(/[|\n]/).map(x => x.trim().split(' '));
const bare = s => String(s || '').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '').replace(/[أإآٱ]/g, 'ا');
/* by what the dhikr says: the first that fits */
const SAY = [[/الله لا اله الا هو الحي|امن الرسول/, 'majeed niche-amber'], [/قل هو الله احد|قل اعوذ/, 'quran niche-blue'], [/اصبحنا|اصبح بي/, 'daytimes city-dawn'], [/امسينا|امسى بي/, 'sacred night-blue'], [/عافني|العافيه|العافية/, 'ruqyah garden-teal'], [/اللهم انت ربي لا اله الا انت|استغفر|اغفر لي|ابوء/, 'heartdua rain-violet'],
  [/صل وسلم|صل على محمد/, 'salawat garden-green'], [/اعوذ|قني|بسم الله الذي لا يضر/, 'setupcheck mount-blue'], [/علما نافعا/, 'learn hall-blue'], [/رزقا/, 'zakat garden-amber'], [/رضيت بالله/, 'heart garden-coral'], [/حسبي الله|توكلت/, 'qsrc mount-dawn'], [/لا حول ولا قوة/, 'packs mount-amber'], [/فطرة الاسلام|الاسلام/, 'mosques city-dawn'],
  [/سبحان/, 'tasbih garden-green'], [/الحمد لله/, 'bless garden-dawn'], [/لا اله الا الله|لا اله الا انت/, 'names niche-green'], [/الله اكبر/, 'salahdua city-amber']].map(([r, o]) => [r, o.split(' ')]);
const key = (c, i) => { const k = c && c.k; if (k === 'tasabih') return ['gbeads', 'garden-green']; if (/ختم/.test(bare(c && c.ar))) return ['khatmah', 'hall-green']; return C[i] || ['lantern', 'garden-dawn']; };
const html = ([o, s], z, cl) => `<span class="ai-t az-i ${cl}" style="--az:${z}rem" aria-hidden="true"><img class="ai-s" src="art/scene/${s}.webp" alt="" loading="lazy" decoding="async"><img class="ai-o" src="art/obj/${o}.webp" alt="" loading="lazy" decoding="async"></span>`;
/* (chapter, its index) for a chapter; with the text too, for one dhikr: short chapters keep their own picture, long ones go by what is said */
window.ATHAR_ADIC = (c, i, tx) => { if (tx == null) return html(key(c, i), 3, 'az-c'); const n = (c && c.i || []).length, b = n > 3 ? bare(tx) : '', f = b && SAY.find(([r]) => r.test(b)); return html(f ? f[1] : key(c, i), 3.25, 'az-d'); };
window.ATHAR_ADIC.list = C; window.ATHAR_ADIC.say = SAY; })();
