/* ATHAR 3.7.0: seven tools added after a feature-by-feature comparison with the large all-in-one Muslim apps.
   1. Umrah & Hajj guide, with tawaf and sa'i round counters and a packing list   (route: hajj)
   2. Halal food and mosques near you, from OpenStreetMap, only when you ask    (route: halal)
   3. Qur'an knowledge reviews in four levels, with a certificate             (route: learnq)
   4. Daily quests and stars: a private record, nothing to buy               (route: quests)
   5. Wind-down after Isha and waking for the night prayer                   (route: nightly)
   6. Countdown mode: iftar, suhoor or the next prayer, full screen           (route: fastcd)
   7. Today's stories: an ayah, a du'a and a Name of Allah each day           (route: dayinsp)
   Everything is kept on this device. The only thing sent anywhere is the nearby search, to OpenStreetMap, after you press Search.
   Quiz questions are built from the Qur'an text and surah data already in ATHAR (Tanzil), so every answer comes from that data.
   Du'as are opened from ATHAR's Hisn al-Muslim data. Guidance text is marked as a draft pending scholar review. */
export function mount(X) {
const { L, T, esc, ic, num, $, sheet, toast, hapt, go, render, S, save, SCREENS, title, LOC, shareCard, dayKey, ptimes, pstate, hm, ensureQuran, ensureHisn, scheduleAlerts, rtl, ramSt, ASMA, P280 } = X;
const cur = () => X.cur();
const ROUTES = ['hajj', 'halal', 'learnq', 'quests', 'nightly', 'fastcd', 'dayinsp'];
const DRAFT = () => `<p class="note" style="margin-top:10px">${ic('flag', 14)} ${L('مسودة بانتظار مراجعة عالم مؤهل.', 'Draft pending review by a qualified scholar.')}</p>`;
const HD = () => window.HISN_DATA || [];
const hisn = part => HD().findIndex(c => c && typeof c.ar === 'string' && c.ar.includes(part));
const hisnBtn = (part, ar, en) => `<button class="chip" data-hisn="${esc(part)}">${ic('heart', 14)} ${esc(L(ar, en))}</button>`;
const openHisn = part => { const go2 = () => { const i = hisn(part); if (i < 0) return toast(L('لم يُعثر على الذكر', 'That du‘a was not found')); go('adhkar', { c: i }); }; HD().length ? go2() : ensureHisn().then(go2).catch(() => toast(L('تعذّر تحميل الأذكار', 'The adhkar could not load'))); };
const lbl = (ar, en) => ({ toString: () => L(ar, en) });
const seg = (key, cur0, opts) => `<div class="seg" role="tablist" style="margin-bottom:12px">${opts.map(([v, t]) => `<button role="tab" data-${key}="${v}" class="${cur0 === v ? 'on' : ''}" aria-selected="${cur0 === v}">${esc(t)}</button>`).join('')}</div>`;
const fard = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const seedOf = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const tlist = (d = new Date()) => { try { return ptimes(d) || null; } catch (e) { return null; } };
const tOf = (list, k) => ((list || []).find(x => x[0] === k) || [])[1] || null;
const fmtLeft = ms => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return [h, m, x].map((v, i) => (i && v < 10 ? num(0) : '') + num(v)).join(':'); };
const hasLoc = () => !!(S.loc && S.loc.lat != null && S.loc.lng != null);
const noLocCard = () => `<div class="card"><b>${L('حدّد موقعك أولًا', 'Set your location first')}</b><p class="note" style="margin:6px 0 10px">${L('تُحسب المواقيت والأماكن القريبة من موقعك.', 'Times and nearby places are worked out from your location.')}</p><button class="btn" data-goto="place">${ic('compass', 16)} ${L('اختر موقعك', 'Choose your location')}</button></div>`;

/* ───────── 1. Umrah & Hajj guide ───────── */
const UMRAH = [
  [['الإحرام من الميقات', 'Ihram at the miqat'], ['اغتسل إن تيسّر، والبس ملابس الإحرام، وانوِ العمرة عند الميقات، وابدأ التلبية. تجنّب محظورات الإحرام حتى تتحلّل.', 'Make ghusl if you can, put on the ihram clothes, intend Umrah at the miqat and begin the talbiyah. Avoid what ihram forbids until you leave it.'], [['يلبي المحرم', 'التلبية', 'The talbiyah']], null],
  [['الطواف بالكعبة', 'Tawaf around the Ka‘bah'], ['سبعة أشواط تبدأ وتنتهي عند الحجر الأسود، والكعبة عن يسارك. كبّر عند الحجر الأسود، وادعُ بين الركن اليماني والحجر الأسود.', 'Seven rounds that start and end at the Black Stone, with the Ka‘bah on your left. Say the takbir at the Black Stone and make du‘a between the Yemeni Corner and the Black Stone.'], [['الركن الأسود', 'عند الحجر الأسود', 'At the Black Stone'], ['الركن اليماني', 'بين الركنين', 'Between the two corners']], 'tawaf'],
  [['ركعتان خلف المقام', 'Two rak‘ahs behind the Maqam'], ['صلِّ ركعتين خلف مقام إبراهيم إن تيسّر، أو في أي مكان من المسجد، ثم اشرب من ماء زمزم.', 'Pray two rak‘ahs behind Maqam Ibrahim if you can, or anywhere in the mosque, then drink Zamzam water.'], [], null],
  [['السعي بين الصفا والمروة', 'Sa‘i between Safa and Marwah'], ['سبعة أشواط تبدأ بالصفا وتنتهي بالمروة؛ الذهاب شوط والرجوع شوط.', 'Seven laps that start at Safa and end at Marwah. Going is one lap and coming back is another.'], [['الصفا والمروة', 'على الصفا والمروة', 'On Safa and Marwah']], 'sai'],
  [['الحلق أو التقصير', 'Shave or shorten the hair'], ['يحلق الرجل رأسه أو يقصّر، وتقصّر المرأة قدر أنملة. وبه تتم العمرة.', 'Men shave the head or shorten the hair; women cut about a fingertip’s length. With this the Umrah is complete.'], [], null]];
const HAJJ = [
  [['٨ ذو الحجة · يوم التروية', '8 Dhul-Hijjah · Day of Tarwiyah'], ['أحرم بالحج إن لم تكن محرمًا، واذهب إلى منى وصلِّ فيها الظهر والعصر والمغرب والعشاء والفجر، قصرًا بلا جمع.', 'Enter ihram for Hajj if you have not, go to Mina and pray Dhuhr, Asr, Maghrib, Isha and Fajr there, shortening the four-rak‘ah prayers without joining them.'], []],
  [['٩ ذو الحجة · يوم عرفة', '9 Dhul-Hijjah · Day of Arafah'], ['الوقوف بعرفة من بعد الزوال إلى غروب الشمس في الذكر والدعاء، وهو ركن الحج الأعظم.', 'Stand at Arafah from after midday until sunset in remembrance and du‘a. It is the greatest pillar of Hajj.'], [['يوم عرفة', 'دعاء عرفة', 'Arafah du‘a']]],
  [['ليلة مزدلفة', 'The night at Muzdalifah'], ['بعد الغروب انفر إلى مزدلفة، وصلِّ بها المغرب والعشاء جمعًا، وبت فيها، واذكر الله عند المشعر الحرام بعد الفجر.', 'After sunset move to Muzdalifah, pray Maghrib and Isha there together, spend the night, and remember Allah at al-Mash‘ar al-Haram after Fajr.'], [['المشعر الحرام', 'عند المشعر الحرام', 'At al-Mash‘ar al-Haram']]],
  [['١٠ ذو الحجة · يوم النحر', '10 Dhul-Hijjah · Day of Sacrifice'], ['ارمِ جمرة العقبة بسبع حصيات، ثم الهدي، ثم الحلق أو التقصير، ثم طواف الإفاضة والسعي.', 'Stone Jamrat al-‘Aqabah with seven pebbles, then the sacrifice, then shave or shorten, then Tawaf al-Ifadah and sa‘i.'], [['رمي الجمار', 'التكبير عند الرمي', 'Takbir when stoning']]],
  [['١١–١٣ ذو الحجة · أيام التشريق', '11–13 Dhul-Hijjah · Days of Tashriq'], ['المبيت بمنى، ورمي الجمرات الثلاث كل يوم بعد الزوال: الصغرى ثم الوسطى ثم العقبة، بسبع حصيات لكل جمرة. ويجوز التعجّل بعد اليوم الثاني عشر.', 'Stay in Mina and stone the three jamarat each day after midday: the small, the middle, then al-‘Aqabah, seven pebbles each. You may leave after the 12th.'], [['رمي الجمار', 'التكبير عند الرمي', 'Takbir when stoning']]],
  [['طواف الوداع', 'The farewell tawaf'], ['آخر ما تفعله قبل مغادرة مكة.', 'The last thing you do before leaving Makkah.'], []]];
const PACK = [['جواز السفر والتأشيرة أو التصريح', 'Passport and visa or permit'], ['ملابس الإحرام (للرجال) وملابس ساترة مريحة', 'Ihram clothes (men) and comfortable modest clothes'], ['صابون ومنظفات بلا عطر', 'Unscented soap and toiletries'], ['حذاء أو نعال مريحة للمشي', 'Comfortable walking sandals or shoes'], ['قارورة ماء قابلة لإعادة التعبئة', 'A refillable water bottle'], ['مظلة ونظارة شمس وواقي شمس بلا عطر', 'Umbrella, sunglasses and unscented sunscreen'], ['الأدوية ونسخ من الوصفات', 'Medicines and copies of prescriptions'], ['شاحن وبطارية متنقلة', 'Charger and power bank'], ['نقود وبطاقة', 'Cash and a card'], ['كيس صغير للحصى (في الحج)', 'A small bag for pebbles (Hajj)'], ['بطاقة بأرقام الطوارئ وعنوان السكن', 'A card with emergency numbers and your hotel address'], ['أسماء من وعدتهم بالدعاء', 'The names of those you promised to pray for'], ['تنزيل المصحف والأذكار في أثر طيّب للعمل دون إنترنت', 'The Qur’an and adhkar downloaded in Athar Tayyib for offline use']];
function stepCard([t, d, links, count], i) {
  return `<div class="card"><div class="eyebrow">${num(i + 1)}</div><b style="display:block;font-size:16px;margin:2px 0 6px">${esc(L(...t))}</b><p style="margin:0 0 8px;line-height:1.7">${esc(L(...d))}</p>${(links && links.length) || count ? `<div class="chips" style="flex-wrap:wrap">${(links || []).map(([p, a, e]) => hisnBtn(p, a, e)).join('')}${count ? `<button class="chip" data-count="${count}">${ic('repeat', 14)} ${L('عدّاد الأشواط', 'Count the rounds')}</button>` : ''}</div>` : ''}</div>`;
}
/* Trip planner: the user's own dates, costs and documents. Booking is done through official channels, not in ATHAR. */
const PLAN_B = [['fl', ['الطيران', 'Flights']], ['hm', ['الفندق في مكة', 'Hotel in Makkah']], ['hd', ['الفندق في المدينة', 'Hotel in Madinah']], ['tr', ['التنقّل', 'Transport']], ['vs', ['التأشيرة والتصاريح والرسوم', 'Visa, permits and fees']], ['fd', ['الطعام', 'Food']], ['ot', ['أخرى', 'Other']]];
const PLAN_D = [['passport', ['جواز سفر ساري المدة', 'A passport that is still valid']], ['visa', ['التأشيرة أو التصريح الذي تحتاجه', 'The visa or permit you need']], ['health', ['التطعيمات والشهادات الصحية المطلوبة حاليًا', 'Vaccinations and health certificates required now']], ['ins', ['تأمين السفر', 'Travel insurance']], ['flight', ['تذاكر الطيران', 'Flight tickets']], ['hotel', ['حجوزات الفنادق', 'Hotel bookings']], ['appt', ['مواعيد العمرة والروضة إن كانت مطلوبة', 'Umrah and Rawdah appointments, if required']], ['copies', ['نسخ من الوثائق على الهاتف وعلى الورق', 'Copies of documents on your phone and on paper']], ['contacts', ['أرقام الطوارئ وأرقام المجموعة', 'Emergency and group phone numbers']]];
const planTot = P => PLAN_B.reduce((a, [k]) => a + (+P.b[k] || 0), 0);
const planSum = P => { const t = planTot(P), n = Math.max(1, +P.n || 1), c = P.cur ? ' ' + P.cur : ''; return `${num(Math.round(t).toLocaleString('en'))}${c} · ${L('للفرد', 'per person')} ${num(Math.round(t / n).toLocaleString('en'))}${c}`; };
function planHTML() {
  const P = S.hjp = S.hjp || { n: 1, cur: '', b: {}, d: {}, go: '', back: '', note: '' }; P.b = P.b || {}; P.d = P.d || {};
  const day = s => { const d = new Date(s + 'T12:00'); return isNaN(d) ? null : d; }, g = day(P.go), bk = day(P.back), t0 = new Date(); t0.setHours(12, 0, 0, 0);
  const left = g ? Math.round((g - t0) / 864e5) : null, nights = g && bk ? Math.round((bk - g) / 864e5) : null, dn = PLAN_D.filter(([k]) => P.d[k]).length;
  const f = (k, lab, type = 'text', v = '', extra = '') => `<label class="note" style="display:block;margin-top:8px">${esc(lab)}<input class="field" data-pl="${k}" type="${type}" value="${esc(v)}" ${extra} style="margin-top:4px;width:100%"></label>`;
  return `<p class="note" style="margin:0 0 10px">${L('خطّط لرحلتك هنا، واحجز عبر الجهات الرسمية. يبقى كل شيء على جهازك.', 'Plan your trip here and book through official channels. Everything stays on your device.')}</p>
   <div class="card"><b>${L('المواعيد', 'Dates')}</b><div class="grid2">${f('go', L('السفر', 'Leaving'), 'date', P.go)}${f('back', L('العودة', 'Coming back'), 'date', P.back)}</div>
   ${left != null ? `<p class="note" style="margin-top:10px">${left > 0 ? L(`باقٍ ${num(left)} يومًا على السفر`, `${num(left)} days to go`) : left === 0 ? L('السفر اليوم. رحلة مباركة!', 'You leave today. Have a blessed journey!') : L('بدأت الرحلة', 'The trip has started')}${nights != null && nights > 0 ? ' · ' + L(`${num(nights)} ليلة`, `${num(nights)} nights`) : ''}</p>` : ''}</div>
   <div class="card"><div class="between"><b>${L('الميزانية', 'Budget')}</b><span class="pill" data-ptot>${esc(planSum(P))}</span></div>
   <div class="grid2">${f('n', L('عدد المسافرين', 'Travellers'), 'number', P.n || 1, 'min="1" max="99" inputmode="numeric"')}${f('cur', L('العملة', 'Currency'), 'text', P.cur, 'maxlength="6" placeholder="AED"')}</div>
   <div class="grid2">${PLAN_B.map(([k, n]) => f('b.' + k, L(...n), 'number', P.b[k] || '', 'min="0" inputmode="decimal"')).join('')}</div>
   <p class="note" style="margin-top:8px">${UH(L('اكتب تكلفة المجموعة كلها، ويُقسَم المجموع على عدد المسافرين.', 'Enter the cost for the whole group; the total is divided by the number of travellers.'))}</p></div>
   <div class="card"><div class="between"><b>${L('الوثائق والحجوزات', 'Documents and bookings')}</b><span class="pill" data-pdn>${num(dn)} / ${num(PLAN_D.length)}</span></div>${PLAN_D.map(([k, n]) => `<label class="li" style="cursor:pointer"><input type="checkbox" data-pd="${k}" ${P.d[k] ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"><span class="grow">${esc(L(...n))}</span></label>`).join('')}
   <p class="note" style="margin-top:8px">${L('تتغيّر شروط الدخول والتصاريح والتطعيمات من وقت لآخر، فتحقّق منها في منصة نسك الرسمية قبل الحجز.', 'Entry rules, permits and vaccination rules change from time to time, so check them on Nusuk, the official platform, before you book.')}</p>
   <p class="note">${L('تحذير: التصاريح من نسك فقط، فاحذر المواقع المقلدة. أثر طيّب لا يبيع تصاريح ولا يدّعي اعتمادًا رسميًا.', 'Warning: permits only through Nusuk; beware fake sites. Athar Tayyib sells no permits and claims no official endorsement.')}</p>
   <a class="btn s2" href="https://www.nusuk.sa" target="_blank" rel="noopener" style="width:100%;margin-top:6px">${ic('globe', 16)} ${L('افتح منصة نسك', 'Open Nusuk')}</a></div>
   <div class="card"><label class="note" for="hjpn">${L('ملاحظات', 'Notes')}</label><textarea id="hjpn" class="field" data-pl="note" rows="3" dir="auto" style="margin-top:6px;width:100%">${esc(P.note || '')}</textarea></div>`;
}
function counterHTML() {
  const C = S.hjc = S.hjc || { k: 'tawaf', n: 0 }, sai = C.k === 'sai', n = Math.min(7, C.n | 0), done = n >= 7;
  const lap = sai ? (n % 2 === 0 ? L('من الصفا إلى المروة', 'Safa to Marwah') : L('من المروة إلى الصفا', 'Marwah to Safa')) : L('ابدأ عند الحجر الأسود', 'Start at the Black Stone');
  const dots = [...Array(7)].map((_, i) => `<span aria-hidden="true" style="width:22px;height:22px;border-radius:50%;display:inline-block;border:2px solid var(--accent);${i < n ? 'background:var(--accent)' : ''}"></span>`).join('');
  return `${seg('ck', C.k, [['tawaf', L('الطواف', 'Tawaf')], ['sai', L('السعي', 'Sa‘i')]])}
  <div class="card" style="text-align:center;padding:20px 14px">
   <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px">${dots}</div>
   <div aria-live="polite" style="font-size:44px;font-weight:700;line-height:1">${num(n)} <span style="font-size:18px;font-weight:600">/ ${num(7)}</span></div>
   <p class="note" style="margin:8px 0 14px">${done ? (sai ? L('اكتمل السعي، وانتهيت عند المروة.', 'Sa‘i complete. You end at Marwah.') : L('اكتمل الطواف. صلِّ ركعتين خلف المقام إن تيسّر.', 'Tawaf complete. Pray two rak‘ahs behind the Maqam if you can.')) : `${sai ? L('الشوط', 'Lap') : L('الشوط', 'Round')} ${num(n + 1)}: ${esc(lap)}`}</p>
   <button class="btn" data-cplus style="width:100%;min-height:96px;font-size:20px" ${done ? 'disabled' : ''}>${ic('plus', 22)} ${sai ? L('أنهيت شوطًا', 'Lap done') : L('أنهيت شوطًا', 'Round done')}</button>
   <div class="grid2" style="margin-top:10px"><button class="btn s2" data-cundo ${n ? '' : 'disabled'}>${ic('undo', 16)} ${L('تراجع', 'Undo')}</button><button class="btn s2" data-creset>${ic('repeat', 16)} ${L('ابدأ من جديد', 'Start again')}</button></div>
  </div><p class="note">${L('يبقى العدّ محفوظًا إن أغلقت التطبيق. يهتز الهاتف مع كل شوط.', 'The count is kept if you close the app. The phone vibrates with each round.')}</p>`;
}
SCREENS.hajj = (el, p = {}) => {
  const t = el._hjt || p.t || 'umrah', Lc = S.hjl = S.hjl || {};
  if (!HD().length) ensureHisn().catch(() => {});
  let body = '';
  if (t === 'umrah') body = `<p class="note" style="margin:0 0 10px">${UH(L('خطوات العمرة بالترتيب. اضغط على الدعاء لفتحه من حصن المسلم.', 'The steps of Umrah in order. Tap a du‘a to open it from Hisn al-Muslim.'))}</p>${UMRAH.map(stepCard).join('')}${DRAFT()}`;
  else if (t === 'hajj') body = `<p class="note" style="margin:0 0 10px">${L('أيام الحج بإيجاز. تختلف بعض الخطوات بين التمتع والقِران والإفراد، فاتبع عالمًا أو مرشد حملتك.', 'The days of Hajj in brief. Some steps differ between tamattu‘, qiran and ifrad, so follow a scholar or your group’s guide.')}</p>${HAJJ.map(([a, b, c], i) => stepCard([a, b, c, null], i)).join('')}<div class="chips" style="margin-top:4px">${hisnBtn('يلبي المحرم', 'التلبية', 'The talbiyah')}${hisnBtn('دعاء السفر', 'دعاء السفر', 'Travel du‘a')}</div>${DRAFT()}`;
  else if (t === 'count') body = counterHTML();
  else if (t === 'plan') body = planHTML();
  else { const n = PACK.filter((_, i) => Lc[i]).length; body = `<div class="card"><div class="between"><b>${L('قائمة التجهيز', 'Packing list')}</b><span class="pill">${num(n)} / ${num(PACK.length)}</span></div><div class="prog" style="margin:10px 0 4px"><i style="width:${Math.round(n / PACK.length * 100)}%"></i></div>${PACK.map((x, i) => `<label class="li" style="cursor:pointer"><input type="checkbox" data-pk="${i}" ${Lc[i] ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"><span class="grow">${esc(L(...x))}</span></label>`).join('')}</div><button class="btn s2" data-pkreset style="width:100%">${L('امسح العلامات', 'Clear the ticks')}</button>`; }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('دليل العمرة والحج', 'Umrah & Hajj guide'), L('الخطوات والأدعية وعدّاد الأشواط', 'Steps, du‘as and a round counter'))}${seg('t', t, [['umrah', L('العمرة', 'Umrah')], ['hajj', L('الحج', 'Hajj')], ['count', L('العدّاد', 'Counter')], ['list', L('التجهيز', 'Packing')], ['plan', L('الخطة', 'Plan')]])}${body}</div>`;
  el.onclick = e => {
    const tb = e.target.closest('[data-t]'); if (tb) { el._hjt = tb.dataset.t; return SCREENS.hajj(el, p); }
    const h = e.target.closest('[data-hisn]'); if (h) return openHisn(h.dataset.hisn);
    const c = e.target.closest('[data-count]'); if (c) { const C = S.hjc = S.hjc || { k: 'tawaf', n: 0 }; if (C.k !== c.dataset.count) { C.k = c.dataset.count; C.n = 0; } save(); el._hjt = 'count'; return SCREENS.hajj(el, p); }
    const ck = e.target.closest('[data-ck]'); if (ck) { const C = S.hjc; if (C.k !== ck.dataset.ck) { C.k = ck.dataset.ck; C.n = 0; save(); } return SCREENS.hajj(el, p); }
    if (e.target.closest('[data-cplus]')) { const C = S.hjc; C.n = Math.min(7, (C.n | 0) + 1); save(); hapt(C.n === 7 ? [30, 60, 30] : 25); return SCREENS.hajj(el, p); }
    if (e.target.closest('[data-cundo]')) { const C = S.hjc; C.n = Math.max(0, (C.n | 0) - 1); save(); hapt(8); return SCREENS.hajj(el, p); }
    if (e.target.closest('[data-creset]')) { S.hjc.n = 0; save(); hapt(8); return SCREENS.hajj(el, p); }
    if (e.target.closest('[data-pkreset]')) { S.hjl = {}; save(); return SCREENS.hajj(el, p); }
  };
  el.onchange = e => { const k = e.target.dataset.pk; if (k != null) { S.hjl = S.hjl || {}; S.hjl[k] = e.target.checked; save(); SCREENS.hajj(el, p); } };
  el.oninput = e => { const k = e.target.dataset.pl; if (k == null) return; const P = S.hjp; let v = e.target.value; if (k.startsWith('b.')) P.b[k.slice(2)] = Math.max(0, +v || 0); else if (k === 'n') P.n = Math.max(1, Math.min(99, parseInt(v) || 1)); else P[k] = k === 'cur' ? v.trim().slice(0, 6) : k === 'note' ? v.slice(0, 2000) : v; save(); const tt = $('[data-ptot]', el); if (tt) tt.textContent = planSum(P); if (k === 'go' || k === 'back') { const y = window.scrollY; SCREENS.hajj(el, p); window.scrollTo(0, y); } };
  if (!el._pdOn) el._pdOn = 1, el.addEventListener('change', e => { const k = e.target.dataset.pd; if (k == null) return; S.hjp.d[k] = e.target.checked; save(); const c = $('[data-pdn]', el); if (c) c.textContent = `${num(PLAN_D.filter(([x]) => S.hjp.d[x]).length)} / ${num(PLAN_D.length)}`; });
};

/* ───────── 2. Halal food and mosques nearby (OpenStreetMap) ───────── */
const NEAR = new Map();
async function nearby(kind, km) {
  const la = S.loc.lat, lo = S.loc.lng, R = Math.round(km * 1000), key = `${kind}:${km}:${la.toFixed(3)},${lo.toFixed(3)}`, hit = NEAR.get(key);
  if (hit && Date.now() - hit.at < 3 * 3600e3) return hit.list;
  const a = `(around:${R + 900},${la.toFixed(2)},${lo.toFixed(2)})`;
  const q = kind === 'mosque'
    ? `[out:json][timeout:20];(nwr["amenity"="place_of_worship"]["religion"="muslim"]${a};);out center 80;`
    : `[out:json][timeout:20];(nwr["diet:halal"~"^(yes|only)$"]${a};nwr["cuisine"~"halal",i]${a};nwr["name"~"halal|حلال",i]["amenity"~"^(restaurant|fast_food|cafe|food_court)$"]${a};nwr["shop"="butcher"]["diet:halal"]${a};);out center 80;`;
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  if (!r.ok) throw new Error('http ' + r.status);
  const j = await r.json(), seen = new Set();
  const list = (j.elements || []).map(e => {
    const t = e.tags || {}, lat = e.lat ?? (e.center && e.center.lat), lon = e.lon ?? (e.center && e.center.lon);
    const name = (rtl() ? t['name:ar'] || t.name : t['name:en'] || t.name) || (kind === 'mosque' ? L('مسجد', 'Mosque') : L('مكان طعام', 'Food place'));
    const dl = (lat - la) * Math.PI / 180, dn = (lon - lo) * Math.PI / 180, h = Math.sin(dl / 2) ** 2 + Math.cos(la * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * Math.sin(dn / 2) ** 2;
    return { id: e.type + e.id, lat, lon, name, km: 2 * 6371 * Math.asin(Math.sqrt(h)), kind: t.shop === 'butcher' ? 'butcher' : (t.amenity || t.shop || ''), cuisine: t.cuisine || '', halal: t['diet:halal'] || '', hours: t.opening_hours || '', street: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' ') };
  }).filter(x => x.lat != null && x.km <= km && !seen.has(x.id) && seen.add(x.id)).sort((x, y) => x.km - y.km);
  NEAR.set(key, { at: Date.now(), list }); return list;
}
const kindName = k => ({ restaurant: L('مطعم', 'Restaurant'), fast_food: L('وجبات سريعة', 'Fast food'), cafe: L('مقهى', 'Café'), food_court: L('ساحة مطاعم', 'Food court'), butcher: L('ملحمة', 'Butcher'), place_of_worship: L('مسجد', 'Mosque'), supermarket: L('متجر', 'Shop') }[k] || '');
SCREENS.halal = (el, p = {}) => {
  const st = el._st = el._st || { kind: p.kind || 'halal', km: 3, list: null, busy: false, err: '' };
  const osm = x => `https://www.openstreetmap.org/?mlat=${x.lat.toFixed(6)}&mlon=${x.lon.toFixed(6)}#map=18/${x.lat.toFixed(6)}/${x.lon.toFixed(6)}`;
  const route = x => `https://www.openstreetmap.org/directions?route=${S.loc.lat.toFixed(6)}%2C${S.loc.lng.toFixed(6)}%3B${x.lat.toFixed(6)}%2C${x.lon.toFixed(6)}`;
  const row = x => `<div class="li" style="align-items:flex-start;border-bottom:1px solid var(--line)"><span style="color:var(--accent);padding-top:2px">${ic(st.kind === 'mosque' ? 'mosque' : 'gift', 20)}</span><span class="grow"><b>${esc(x.name)}</b><span class="note" style="display:block">${[num(x.km < 1 ? Math.round(x.km * 1000) : x.km.toFixed(1)) + ' ' + (x.km < 1 ? L('م', 'm') : L('كم', 'km')), kindName(x.kind), x.cuisine && st.kind !== 'mosque' ? esc(x.cuisine.replace(/;/g, ', ').replace(/_/g, ' ')) : '', x.halal === 'only' ? L('حلال بالكامل (حسب الوسم)', 'Fully halal (as tagged)') : ''].filter(Boolean).join(' · ')}</span>${x.street ? `<span class="note" style="display:block">${esc(x.street)}</span>` : ''}${x.hours ? `<span class="note" style="display:block">${ic('calendar', 12)} ${esc(x.hours)}</span>` : ''}<span class="chips" style="margin-top:6px;flex-wrap:wrap"><a class="chip" href="${osm(x)}" target="_blank" rel="noopener noreferrer">${ic('compass', 14)} ${L('على الخريطة', 'On the map')}</a><a class="chip" href="${route(x)}" target="_blank" rel="noopener noreferrer">${ic('next', 14)} ${L('الطريق', 'Directions')}</a></span></span></div>`;
  let body = '';
  if (!hasLoc()) body = noLocCard();
  else if (st.busy) body = `<div class="card note" aria-live="polite">${L('جارٍ البحث…', 'Searching…')}</div>`;
  else if (st.err) body = `<div class="card"><b>${esc(st.err)}</b><button class="btn s2" data-search style="width:100%;margin-top:10px">${L('أعد المحاولة', 'Try again')}</button></div>`;
  else if (!st.list) body = `<div class="card"><p style="margin:0 0 10px">${st.kind === 'mosque' ? L('ابحث عن المساجد القريبة منك.', 'Look for mosques near you.') : L('ابحث عن المطاعم والملاحم الموسومة بأنها حلال قربك.', 'Look for restaurants and butchers tagged halal near you.')}</p><button class="btn" data-search style="width:100%">${ic('search', 16)} ${L('ابحث قربي', 'Search near me')}</button><p class="note" style="margin-top:8px">${L('عند الضغط يُرسل موقعك التقريبي إلى OpenStreetMap لإجراء البحث، ولا يُحفظ في أي مكان آخر.', 'When you press it, your location is sent to OpenStreetMap to run the search. It is not kept anywhere else.')}</p></div>`;
  else body = st.list.length ? `<div class="card" style="padding:4px 14px"><div class="note" style="padding:8px 0">${L(`${num(st.list.length)} نتيجة ضمن ${num(st.km)} كم`, `${num(st.list.length)} found within ${num(st.km)} km`)}</div>${st.list.slice(0, 60).map(row).join('')}</div>` : `<div class="card"><b>${L('لم يُعثر على شيء ضمن هذه المسافة.', 'Nothing found within this distance.')}</b><p class="note" style="margin:6px 0 0">${L('جرّب مسافة أكبر. قد لا تكون كل الأماكن موسومة بعد.', 'Try a larger distance. Not every place is tagged yet.')}</p></div>`;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الحلال والمساجد القريبة', 'Halal food & mosques nearby'), hasLoc() ? X.cityName() : '')}
   ${seg('kind', st.kind, [['halal', L('طعام حلال', 'Halal food')], ['mosque', L('مساجد', 'Mosques')]])}
   <div class="chips" style="margin-bottom:12px">${[1, 3, 5, 10].map(k => `<button class="chip ${st.km === k ? 'on' : ''}" data-km="${k}" aria-pressed="${st.km === k}">${num(k)} ${L('كم', 'km')}</button>`).join('')}${st.kind === 'mosque' ? `<button class="chip" data-goto="nearm">${ic('mosque', 14)} ${L('متى أخرج؟', 'When to leave?')}</button><button class="chip" data-goto="gqmap">${ic('compass', 14)} ${L('الخريطة والقبلة', 'Map & Qibla')}</button>` : ''}</div>
   ${body}
   <p class="note" style="margin-top:12px">${st.kind === 'mosque' ? L('البيانات من متطوعي OpenStreetMap.', 'Data from OpenStreetMap volunteers.') : L('وسوم «حلال» يضيفها متطوعو OpenStreetMap. تأكّد من المطعم نفسه قبل الاعتماد عليها.', 'Halal tags are added by OpenStreetMap volunteers. Check with the place itself before you rely on them.')} ${L('يمكنك إضافة مكان أو تصحيحه على openstreetmap.org.', 'You can add or fix a place on openstreetmap.org.')}</p>
   <div class="card list" style="padding:2px 14px;margin-top:10px"><b style="display:block;padding:10px 0 2px">${L('أدلة أخرى', 'Other guides')}</b>${[['https://www.zabihah.com', L('Zabihah: مطاعم حلال', 'Zabihah: halal restaurants')], ['https://www.halaltrip.com', L('HalalTrip: سفر حلال', 'HalalTrip: halal travel')]].map(([u, n]) => `<a class="li" href="${u}" target="_blank" rel="noopener" style="min-height:48px;color:inherit;text-decoration:none"><span class="grow">${n}</span>${ic('globe', 16)}</a>`).join('')}</div></div>`;
  const run = async () => { if (navigator.onLine === false) { st.err = L('لا يوجد اتصال بالإنترنت.', 'You are offline.'); return SCREENS.halal(el, p); } st.busy = true; st.err = ''; SCREENS.halal(el, p); try { st.list = await nearby(st.kind, st.km); } catch (e) { st.err = L('تعذّر البحث الآن. حاول بعد قليل.', 'The search did not work just now. Try again shortly.'); } st.busy = false; if (el.isConnected && cur().r === 'halal') SCREENS.halal(el, p); };
  el.onclick = e => {
    const k = e.target.closest('[data-kind]'); if (k) { st.kind = k.dataset.kind; st.list = null; st.err = ''; return SCREENS.halal(el, p); }
    const d = e.target.closest('[data-km]'); if (d) { st.km = +d.dataset.km; if (st.list) return run(); return SCREENS.halal(el, p); }
    if (e.target.closest('[data-search]')) run();
  };
};

/* ───────── 3. Qur'an knowledge reviews (questions built from ATHAR's Qur'an data) ───────── */
const LEVELS = [
  ['general', ['عام', 'General'], ['أسماء السور وأرقامها وترتيبها', 'Surah names, numbers and order']],
  ['beginner', ['مبتدئ', 'Beginner'], ['جزء عمّ والفاتحة: عدد الآيات ومكان النزول والترتيب', 'Juz ‘Amma and al-Fatihah: ayah counts, where revealed, order']],
  ['intermediate', ['متوسط', 'Intermediate'], ['كل السور: عدد الآيات، ومكان النزول، وبماذا تبدأ', 'All surahs: ayah counts, where revealed, how they begin']],
  ['advanced', ['متقدم', 'Advanced'], ['أكمل الآية، وفي أي سورة هذه الآية', 'Complete the ayah, and which surah holds it']]];
const PASS = 80, QN = 10, QSEC = 25;
let AYC = null;
const D = () => window.QURAN_DATA;
const sName = s => { const d = D()[s - 1]; return rtl() ? d[0] : `${d[1]} · ${d[0]}`; };
const isMark = w => /^[\u06D6-\u06ED\u0610-\u061A\u064B-\u065F\u0670\s]*$/.test(w);
const words = t => String(t).split(/\s+/).filter(w => w && !isMark(w));
function ayahCounts() { if (AYC) return AYC; AYC = new Map(); D().forEach(s => s[4].forEach(a => AYC.set(a[0], (AYC.get(a[0]) || 0) + 1))); return AYC; }
function opts(right, pool, make) { const out = [right], tries = new Set([String(right)]); let g = 0; while (out.length < 4 && g++ < 400) { const x = make ? make() : pick(pool); if (!tries.has(String(x))) { tries.add(String(x)); out.push(x); } } return shuffle(out); }
function genQ(lv) {
  const all = [...Array(114)].map((_, i) => i + 1), amma = [1, ...all.filter(s => s >= 78)];
  const pool = lv === 'beginner' ? amma : all;
  const kinds = { general: ['name', 'number', 'after'], beginner: ['count', 'place', 'after'], intermediate: ['count', 'place', 'begins'], advanced: ['complete', 'which'] }[lv];
  const k = pick(kinds), s = pick(pool), d = D()[s - 1];
  if (k === 'name') return { q: L(`ما السورة رقم ${num(s)}؟`, `Which surah is number ${num(s)}?`), o: opts(s, all).map(x => [x, sName(x)]), a: s, src: s };
  if (k === 'number') return { q: L(`ما رقم سورة ${d[0]}؟`, `What is the number of Surah ${d[1]}?`), o: opts(s, null, () => Math.max(1, Math.min(114, s + pick([-3, -2, -1, 1, 2, 3, 5, -5, 10, -10])))).map(x => [x, num(x)]), a: s, src: s };
  if (k === 'after') { const s2 = s >= 114 ? 113 : s, nx = s2 + 1; return { q: L(`ما السورة التي تأتي بعد سورة ${D()[s2 - 1][0]}؟`, `Which surah comes after ${D()[s2 - 1][1]}?`), o: opts(nx, pool.filter(x => x !== s2)).map(x => [x, sName(x)]), a: nx, src: s2 }; }
  if (k === 'count') { const n = d[4].length; return { q: L(`كم عدد آيات سورة ${d[0]}؟`, `How many ayahs are in Surah ${d[1]}?`), o: opts(n, null, () => Math.max(3, n + pick([-4, -3, -2, -1, 1, 2, 3, 4, 7, -7]))).map(x => [x, num(x)]), a: n, src: s }; }
  if (k === 'place') return { q: L(`هل سورة ${d[0]} مكية أم مدنية؟`, `Is Surah ${d[1]} Makki or Madani?`), o: [['k', L('مكية', 'Makki')], ['d', L('مدنية', 'Madani')]], a: d[3], src: s, note: L('حسب تصنيف بيانات تنزيل؛ في عدد قليل من السور خلاف.', 'As Tanzil’s data lists it; a few surahs are disputed.') };
  if (k === 'begins') { const ok = all.filter(x => x > 1 && words(D()[x - 1][4][0][0]).length >= 3 && ayahCounts().get(D()[x - 1][4][0][0]) === 1), s3 = pick(ok); return { q: L('أي سورة تبدأ بهذه الآية؟', 'Which surah begins with this ayah?'), ayah: D()[s3 - 1][4][0][0], o: opts(s3, ok).map(x => [x, sName(x)]), a: s3, src: s3 }; }
  const C = ayahCounts();
  for (let g = 0; g < 200; g++) {
    const s4 = pick(all), v = 1 + Math.floor(Math.random() * D()[s4 - 1][4].length), t = D()[s4 - 1][4][v - 1][0], w = words(t);
    if (w.length < 6 || w.length > 30 || C.get(t) !== 1) continue;
    if (k === 'which') return { q: L('في أي سورة هذه الآية؟', 'Which surah holds this ayah?'), ayah: t, o: opts(s4, all).map(x => [x, sName(x)]), a: s4, src: s4, ref: [s4, v] };
    const last = w[w.length - 1], cut = t.slice(0, t.lastIndexOf(last)).trim();
    const others = opts(last, null, () => { const y = pick(all), z = D()[y - 1][4], ww = words(z[Math.floor(Math.random() * z.length)][0]); return ww[ww.length - 1]; });
    if (new Set(others).size < 4) continue;
    return { q: L('ما الكلمة التي تُكمل الآية؟', 'Which word completes the ayah?'), ayah: cut + ' …', o: others.map(x => [x, x]), a: last, src: s4, ref: [s4, v], ar: true };
  }
  return genQ('general');
}
function certificate(lv, score, name) {
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const g = c.getContext('2d');
  const ink = '#123b30', gold = '#b48a2c';
  g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 1600, 1130);
  g.strokeStyle = ink; g.lineWidth = 10; g.strokeRect(40, 40, 1520, 1050); g.strokeStyle = gold; g.lineWidth = 3; g.strokeRect(66, 66, 1468, 998);
  [[110, 110], [1490, 110], [110, 1020], [1490, 1020]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.strokeStyle = gold; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.strokeRect(-22, -22, 44, 44); } g.restore(); });
  g.textAlign = 'center'; g.fillStyle = ink;
  const ar = (t, y, f) => { g.save(); g.direction = 'rtl'; g.font = f; g.fillText(t, 800, y); g.restore(); };
  ar('شهادة إتمام', 230, '700 74px Amiri, serif');
  g.font = '600 44px "Cormorant Garamond", Georgia, serif'; g.fillText('Certificate of completion', 800, 300);
  g.fillStyle = gold; g.fillRect(620, 330, 360, 3); g.fillStyle = ink;
  const lvT = LEVELS.find(x => x[0] === lv)[1];
  ar(`مراجعة معرفة القرآن · المستوى ${lvT[0]}`, 420, '400 40px Amiri, serif');
  g.font = '400 34px "Cormorant Garamond", Georgia, serif'; g.fillText(`Qur’an knowledge review · ${lvT[1]} level`, 800, 470);
  g.save(); g.direction = /[\u0600-\u06FF]/.test(name) ? 'rtl' : 'ltr'; g.font = '700 78px Amiri, "Cormorant Garamond", serif'; g.fillText(name, 800, 610); g.restore();
  ar(`أتمّ المراجعة بنتيجة ${score}٪`, 700, '400 36px Amiri, serif');
  g.font = '400 32px "Cormorant Garamond", Georgia, serif'; g.fillText(`completed the review with a score of ${score}%`, 800, 748);
  const now = new Date(); let hij = ''; try { hij = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(now); } catch (e) {}
  if (hij) ar(hij, 835, '400 30px Amiri, serif');
  g.font = '400 28px "Cormorant Garamond", Georgia, serif'; g.fillText(now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 800, 878);
  g.fillStyle = gold; ar('أثر طيّب', 960, '700 52px Amiri, serif'); g.fillStyle = ink; g.font = '600 22px "Cormorant Garamond", Georgia, serif'; g.fillText('Athar Tayyib', 800, 995);
  g.font = '400 20px "Cormorant Garamond", Georgia, serif'; g.globalAlpha = .7; g.fillText('Questions built from the Qur’an text in Athar Tayyib (Tanzil). A record of personal study, not an ijazah.', 800, 1050); g.globalAlpha = 1;
  return c;
}
async function certSheet(lv, score) {
  const Q = S.qz = S.qz || { name: '', hist: [] };
  const w = sheet(L('الشهادة', 'Certificate'), `<label class="note" for="qzn">${L('الاسم على الشهادة', 'Name on the certificate')}</label><input id="qzn" class="field" data-qzn maxlength="40" value="${esc(Q.name || '')}" style="margin:6px 0 10px"><div data-cv style="border-radius:12px;overflow:hidden;border:1px solid var(--line);margin-bottom:10px"></div><div class="grid2"><button class="btn" data-cdl>${ic('download', 16)} ${L('تنزيل', 'Download')}</button><button class="btn s2" data-csh>${ic('share', 16)} ${T('share')}</button></div><p class="note" style="margin-top:8px">${L('سجلّ لدراستك الشخصية، وليست إجازة.', 'A record of your own study, not an ijazah.')}</p>`);
  try { await Promise.all(['700 74px Amiri', '600 44px "Cormorant Garamond"'].map(f => document.fonts.load(f))); } catch (e) {}
  const draw = () => { const n = ($('[data-qzn]', w).value || '').trim() || L('طالب العلم', 'A student of the Qur’an'); const c = certificate(lv, score, n); c.style.cssText = 'width:100%;height:auto;display:block'; const box = $('[data-cv]', w); box.innerHTML = ''; box.appendChild(c); return c; };
  draw();
  $('[data-qzn]', w).oninput = () => { Q.name = $('[data-qzn]', w).value.trim().slice(0, 40); save(); draw(); };
  const blob = () => new Promise(r => $('[data-cv] canvas', w).toBlob(r, 'image/png'));
  $('[data-cdl]', w).onclick = async () => { const b = await blob(); if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `athar-certificate-${lv}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast(L('حُفظت الشهادة', 'Certificate saved')); };
  $('[data-csh]', w).onclick = async () => { const b = await blob(); if (!b) return; const f = new File([b], 'athar-certificate.png', { type: 'image/png' }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], title: 'Athar Tayyib' }); } catch (e) { return; } $('[data-cdl]', w).click(); };
}
SCREENS.learnq = async (el, p = {}) => {
  const Q = S.qz = S.qz || { name: '', hist: [] };
  if (!D()) { el.innerHTML = `<div class="scr">${title(L('مراجعات معرفة القرآن', 'Qur’an knowledge reviews'))}<div class="card note">${T('loading')}</div></div>`; try { await ensureQuran(); } catch (e) {} if (cur().r !== 'learnq') return; if (!D()) { el.innerHTML = `<div class="scr">${title(L('مراجعات معرفة القرآن', 'Qur’an knowledge reviews'))}<div class="card">${L('تعذّر تحميل نص القرآن.', 'The Qur’an text could not load.')}</div></div>`; return; } }
  const R = el._run;
  clearInterval(el._tm);
  if (!R) {
    const best = lv => Math.max(-1, ...Q.hist.filter(h => h.lv === lv).map(h => h.score));
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مراجعات معرفة القرآن', 'Qur’an knowledge reviews'), L('عشرة أسئلة، ونتيجة فورية، وشهادة عند ٨٠٪', 'Ten questions, instant answers, a certificate at 80%'))}
     ${LEVELS.map(([k, n, d]) => { const b = best(k); return `<div class="card"><div class="between"><b style="font-size:16px">${esc(L(...n))}</b>${b >= 0 ? `<span class="pill">${L('أفضل نتيجة', 'Best')} ${num(b)}٪</span>` : ''}</div><p class="note" style="margin:6px 0 10px">${esc(L(...d))}</p><div class="grid2"><button class="btn" data-start="${k}">${ic('play', 16)} ${L('ابدأ', 'Start')}</button>${b >= PASS ? `<button class="btn s2" data-cert="${k}" data-sc="${b}">${ic('image', 16)} ${L('الشهادة', 'Certificate')}</button>` : `<span></span>`}</div></div>`; }).join('')}
     ${Q.hist.length ? `<div class="eyebrow" style="margin:16px 4px 8px">${L('آخر المراجعات', 'Recent reviews')}</div><div class="card" style="padding:4px 14px">${Q.hist.slice(0, 8).map(h => `<div class="li between"><span>${esc(L(...LEVELS.find(x => x[0] === h.lv)[1]))}<span class="note" style="display:block">${new Date(h.at).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' })}</span></span><b>${num(h.score)}٪</b></div>`).join('')}</div>` : ''}
     <p class="note" style="margin-top:12px">${L(`لكل سؤال ${QSEC} ثانية. الأسئلة مبنية من نص القرآن وبيانات السور في أثر طيّب (تنزيل)، فكل إجابة مأخوذة من تلك البيانات.`, `Each question has ${QSEC} seconds. Questions are built from the Qur’an text and surah data in Athar Tayyib (Tanzil), so every answer comes from that data.`)}</p></div>`;
    el.onclick = e => { const s = e.target.closest('[data-start]'); if (s) { el._run = { lv: s.dataset.start, i: 0, ok: 0, q: genQ(s.dataset.start), pick: null, t0: Date.now() }; return SCREENS.learnq(el, p); } const c = e.target.closest('[data-cert]'); if (c) certSheet(c.dataset.cert, +c.dataset.sc); };
    return;
  }
  if (R.i >= QN) {
    const score = Math.round(R.ok / QN * 100), pass = score >= PASS;
    if (!R.saved) { R.saved = 1; Q.hist.unshift({ lv: R.lv, score, at: Date.now() }); Q.hist = Q.hist.slice(0, 50); save(); hapt(pass ? [30, 60, 30] : 15); }
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('النتيجة', 'Your result'), esc(L(...LEVELS.find(x => x[0] === R.lv)[1])))}<div class="card" style="text-align:center;padding:22px"><div style="font-size:52px;font-weight:700">${num(score)}٪</div><p style="margin:6px 0 0">${L(`${num(R.ok)} من ${num(QN)} صحيحة`, `${num(R.ok)} of ${num(QN)} correct`)}</p><p class="note" style="margin:8px 0 0">${pass ? L('أحسنت! يمكنك الآن حفظ شهادتك.', 'Well done. You can save your certificate now.') : L(`تحتاج ${PASS}٪ للشهادة. جرّب مرة أخرى متى شئت.`, `You need ${PASS}% for the certificate. Try again whenever you like.`)}</p></div><div class="grid2">${pass ? `<button class="btn" data-cert>${ic('image', 16)} ${L('الشهادة', 'Certificate')}</button>` : `<button class="btn" data-again>${ic('repeat', 16)} ${L('مرة أخرى', 'Try again')}</button>`}<button class="btn s2" data-home>${L('المستويات', 'Levels')}</button></div></div>`;
    el.onclick = e => { if (e.target.closest('[data-cert]')) certSheet(R.lv, score); if (e.target.closest('[data-again]')) { el._run = { lv: R.lv, i: 0, ok: 0, q: genQ(R.lv), pick: null, t0: Date.now() }; SCREENS.learnq(el, p); } if (e.target.closest('[data-home]')) { el._run = null; SCREENS.learnq(el, p); } };
    return;
  }
  const q = R.q, answered = R.pick !== null, left = Math.max(0, QSEC - Math.floor((Date.now() - R.t0) / 1000));
  const cls = v => !answered ? 'btn s2' : (String(v) === String(q.a) ? 'btn' : (String(v) === String(R.pick) ? 'btn s2 qz-wrong' : 'btn s2'));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(esc(L(...LEVELS.find(x => x[0] === R.lv)[1])), L(`السؤال ${num(R.i + 1)} من ${num(QN)}`, `Question ${num(R.i + 1)} of ${num(QN)}`))}
   <div class="prog" role="progressbar" aria-label="${L('الوقت المتبقي', 'Time left')}" aria-valuemin="0" aria-valuemax="${QSEC}" aria-valuenow="${left}" style="margin-bottom:12px"><i data-tbar style="width:${answered ? 0 : left / QSEC * 100}%;transition:width 1s linear"></i></div>
   <div class="card"><b style="display:block;font-size:18px;line-height:1.6">${esc(q.q)}</b>${q.ayah ? `<p class="ayah" dir="rtl" lang="ar" style="font-family:'Amiri Quran',Amiri,serif;font-size:24px;line-height:2;margin:10px 0 0;text-align:center">${esc(q.ayah)}</p>` : ''}<span class="note" data-tleft aria-live="off" style="display:block;margin-top:8px">${answered ? '' : `${num(left)} ${L('ثانية', 's')}`}</span></div>
   <div style="display:grid;gap:8px">${q.o.map(([v, t]) => `<button class="${cls(v)}" data-ans="${esc(v)}" ${q.ar ? 'dir="rtl" lang="ar"' : ''} ${answered ? 'disabled' : ''} style="justify-content:flex-start;text-align:start;min-height:52px;${q.ar ? "font-family:'Amiri Quran',Amiri,serif;font-size:22px" : ''}">${answered && String(v) === String(q.a) ? ic('check', 18) + ' ' : ''}${esc(t)}</button>`).join('')}</div>
   ${answered ? `<div class="card" aria-live="polite" style="margin-top:10px"><b>${String(R.pick) === String(q.a) ? L('صحيح', 'Correct') : R.pick === '__t' ? L('انتهى الوقت', 'Time is up') : L('ليست الإجابة', 'Not quite')}</b>${q.note ? `<p class="note" style="margin:6px 0 0">${esc(q.note)}</p>` : ''}<div class="chips" style="margin-top:8px">${q.ref ? `<button class="chip" data-goto="reader" data-p='${JSON.stringify({ s: q.ref[0], v: q.ref[1] })}'>${ic('book', 14)} ${L('افتح الآية', 'Open the ayah')} ${num(q.ref[0])}:${num(q.ref[1])}</button>` : ''}</div><button class="btn" data-next style="width:100%;margin-top:10px">${R.i + 1 >= QN ? L('النتيجة', 'See the result') : L('التالي', 'Next')}</button></div>` : `<button class="btn s2 sm" data-quit style="margin-top:12px">${L('إنهاء المراجعة', 'End the review')}</button>`}</div>`;
  const answer = v => { if (R.pick !== null) return; R.pick = v; if (String(v) === String(q.a)) { R.ok++; hapt(20); } else hapt([10, 40, 10]); SCREENS.learnq(el, p); };
  el.onclick = e => { const a = e.target.closest('[data-ans]'); if (a) return answer(a.dataset.ans); if (e.target.closest('[data-next]')) { R.i++; R.pick = null; R.q = R.i < QN ? genQ(R.lv) : null; R.t0 = Date.now(); return SCREENS.learnq(el, p); } if (e.target.closest('[data-quit]')) { el._run = null; SCREENS.learnq(el, p); } };
  if (!answered) el._tm = setInterval(() => { if (!el.isConnected || cur().r !== 'learnq' || el._run !== R || R.pick !== null) return clearInterval(el._tm); const lf = Math.max(0, QSEC - Math.floor((Date.now() - R.t0) / 1000)); const b = $('[data-tbar]', el), tl = $('[data-tleft]', el); if (b) b.style.width = (lf / QSEC * 100) + '%'; if (tl) tl.textContent = `${num(lf)} ${L('ثانية', 's')}`; if (lf <= 0) { clearInterval(el._tm); answer('__t'); } }, 1000);
};

/* ───────── 4. Daily quests and stars: worked out from what you already record ───────── */
const QUESTS = [
  ['checkin', 'sparkle', ['سجّل حضورك اليوم', 'Check in today'], 1, null],
  ['prayers', 'mosque', ['علّم صلواتك الخمس', 'Mark your five prayers'], 5, 'tracker'],
  ['read', 'book', ['اقرأ صفحة من المصحف على الأقل', 'Read at least one page of the mushaf'], 2, 'printed'],
  ['adhkar', 'heart', ['قل عشرة أذكار', 'Say ten adhkar'], 2, 'adhkar'],
  ['ist', 'drop', ['استغفر مئة مرة', 'Say istighfar 100 times'], 2, 'athar'],
  ['learn', 'book', ['أتمّ مراجعة معرفية بنجاح', 'Pass a Qur’an knowledge review'], 3, 'learnq']];
function questState(k) {
  const Q = S.qst = S.qst || { ck: {}, log: {}, lastM: '' }, t = (S.trk || {})[k] || {}, pr = fard.filter(x => t[x]).length;
  const r = {
    checkin: [Q.ck[k] ? 1 : 0, 1],
    prayers: [pr, 5],
    read: [Math.min(1, ((S.pread || {})[k] || []).length), 1],
    adhkar: [Math.min(10, (S.adDay || {})[k] || 0), 10],
    ist: [Math.min(100, ((S.ist && S.ist.day) || {})[k] || 0), 100],
    learn: [((S.qz && S.qz.hist) || []).some(h => h.score >= PASS && dayKey(new Date(h.at)) === k) ? 1 : 0, 1]
  };
  let stars = 0; QUESTS.forEach(([id, , , st]) => { const [v, n] = r[id]; stars += id === 'prayers' ? v : (v >= n ? st : 0); });
  Q.log[k] = Math.max(Q.log[k] || 0, stars);
  return { r, stars: Q.log[k] };
}
/* Good-deed pledges: stars can be turned into a promise to yourself. Nothing is paid and stars have no value. */
const PLEDGE_COST = 100;
const PLEDGES = [['feed', 'heart', ['أطعم صائمًا أو محتاجًا', 'Feed a fasting person or someone in need']], ['sadaqa', 'gift', ['تصدّق بنفسك بما تيسّر', 'Give some sadaqa yourself']], ['kin', 'users', ['اتصل بقريب أو زُره', 'Call or visit a relative']], ['sick', 'heart', ['زُر مريضًا', 'Visit someone who is ill']], ['tree', 'sun', ['ازرع شجرة أو اسقِ نبتة', 'Plant a tree or water a plant']], ['teach', 'book', ['علّم أحدًا آية أو دعاء', 'Teach someone an ayah or a du‘a']], ['mosque', 'mosque', ['ساعد في مسجدك', 'Help out at your mosque']]];
function pledgeHTML(Q, total) {
  const spent = Q.sp | 0, have = Math.max(0, total - spent), open = (Q.pl || []).filter(x => !x.done), done = (Q.pl || []).filter(x => x.done).length;
  return `<div class="eyebrow" style="margin:16px 4px 8px">${L('حوّل نجومك إلى عمل صالح', 'Turn stars into a good deed')}</div><div class="card"><div class="between"><b>${L('نجوم متاحة', 'Stars available')}</b><span class="pill">${ic('sparkle', 12)} ${num(have)}</span></div>
   <p class="note" style="margin:6px 0 10px">${L(`اختر عملًا صالحًا مقابل ${num(PLEDGE_COST)} نجمة، ثم أنجزه بنفسك. لا يُدفع شيء ولا قيمة للنجوم؛ إنما هو وعد منك لنفسك.`, `Choose a good deed for ${num(PLEDGE_COST)} stars, then do it yourself. Nothing is paid and stars have no value; it is a promise you make to yourself.`)}</p>
   <div class="chips" style="flex-wrap:wrap">${PLEDGES.map(([k, i, n]) => `<button class="chip" data-pledge="${k}" ${have < PLEDGE_COST ? 'disabled aria-disabled="true" style="opacity:.5"' : ''}>${ic(i, 14)} ${esc(L(...n))}</button>`).join('')}</div>
   ${have < PLEDGE_COST ? `<p class="note" style="margin-top:8px">${L(`تحتاج ${num(PLEDGE_COST - have)} نجمة أخرى.`, `${num(PLEDGE_COST - have)} more stars to go.`)}</p>` : ''}</div>
   ${open.map(x => { const d = PLEDGES.find(y => y[0] === x.k) || PLEDGES[0]; return `<div class="card"><div class="between"><span style="display:flex;gap:10px;align-items:center"><span style="color:var(--accent)">${ic(d[1], 18)}</span><b>${esc(L(...d[2]))}</b></span><span class="note">${new Date(x.at).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' })}</span></div><div class="grid2" style="margin-top:10px"><button class="btn sm" data-pdone="${x.id}">${ic('check', 14)} ${L('أنجزته', 'I did it')}</button><button class="btn s2 sm" data-pdrop="${x.id}">${L('ألغِ وأعد النجوم', 'Cancel, return stars')}</button></div></div>`; }).join('')}
   ${done ? `<p class="note" style="margin:4px 4px 0">${L(`أنجزت ${num(done)} من وعودك. تقبّل الله.`, `You have kept ${num(done)} of your promises. May Allah accept them.`)}</p>` : ''}`;
}
const mKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
SCREENS.quests = el => {
  const Q = S.qst = S.qst || { ck: {}, log: {}, lastM: '' }, k = dayKey(), { r, stars } = questState(k);
  const now = new Date(), mk = mKey(now), monthStars = Object.entries(Q.log).filter(([d]) => d.startsWith(mk)).reduce((a, [, v]) => a + v, 0), total = Object.values(Q.log).reduce((a, v) => a + v, 0);
  let streak = 0; { const d = new Date(); if (!(Q.log[dayKey(d)] > 0)) d.setDate(d.getDate() - 1); while (Q.log[dayKey(d)] > 0 && streak < 3660) { streak++; d.setDate(d.getDate() - 1); } }
  const MS = [50, 200, 500, 1000, 2500, 5000], nextM = MS.find(x => x > total);
  const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return [dayKey(d), d]; });
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مهام اليوم والنجوم', 'Daily quests & stars'), L('سجلّ خاص على جهازك', 'A private record on your device'))}
   <div class="card" style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:6px"><div><div style="font-size:28px;font-weight:700">${num(stars)}</div><span class="note">${L('نجوم اليوم', 'Today')}</span></div><div><div style="font-size:28px;font-weight:700">${num(monthStars)}</div><span class="note">${L('هذا الشهر', 'This month')}</span></div><div><div style="font-size:28px;font-weight:700">${num(streak)}</div><span class="note">${L('أيام متتالية', 'Day streak')}</span></div></div>
   ${QUESTS.map(([id, i, n, st, to]) => { const [v, mx] = r[id], done = v >= mx; return `<div class="card"><div class="between"><span style="display:flex;gap:10px;align-items:center"><span style="color:var(--accent)">${ic(done ? 'check' : i, 20)}</span><b>${esc(L(...n))}</b></span><span class="pill">${ic('sparkle', 12)} ${num(id === 'prayers' ? `${v}/${st}` : st)}</span></div>${mx > 1 ? `<div class="prog" style="margin:10px 0 2px"><i style="width:${Math.round(v / mx * 100)}%"></i></div><span class="note" style="display:block">${num(v)} / ${num(mx)}</span>` : ''}${done ? '' : id === 'checkin' ? `<button class="btn" data-ck style="width:100%;margin-top:10px">${L('سجّل حضوري', 'Check in')}</button>` : `<button class="btn s2 sm" data-goto="${to}" style="margin-top:10px;display:inline-flex">${L('اذهب', 'Go')} ${ic('chev', 14)}</button>`}</div>`; }).join('')}
   <div class="card"><div class="between"><b>${L('مجموع النجوم', 'All stars')}</b><b>${num(total)}</b></div>${nextM ? `<div class="prog" style="margin:10px 0 2px"><i style="width:${Math.round(total / nextM * 100)}%"></i></div><span class="note">${L(`المحطة التالية عند ${num(nextM)}`, `Next milestone at ${num(nextM)}`)}</span>` : ''}</div>
   <div class="eyebrow" style="margin:16px 4px 8px">${L('آخر ١٤ يومًا', 'The last 14 days')}</div>
   <div class="card" style="display:flex;gap:4px;align-items:flex-end;height:110px;padding:12px" aria-label="${L('النجوم لكل يوم', 'Stars per day')}">${days.slice().reverse().map(([d, dt]) => { const v = Q.log[d] || 0; return `<div title="${esc(dt.toLocaleDateString(LOC(), { day: 'numeric', month: 'short' }))}: ${v}" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><span style="width:100%;border-radius:4px;background:var(--accent);opacity:${v ? 1 : .18};height:${Math.max(4, Math.min(100, v / 15 * 100))}%"></span><span class="note" style="font-size:13px">${num(dt.getDate())}</span></div>`; }).join('')}</div>
   ${pledgeHTML(Q, total)}
   <p class="note" style="margin-top:12px">${L('تُحسب النجوم مما تسجّله في أثر طيّب. لا شيء يُشترى أو يُستبدل بها، وهي مرآة لما سجّلته لا ميزان للأعمال؛ الله وحده يزن الأعمال.', 'Stars are worked out from what you record in Athar Tayyib. Nothing is bought or exchanged with them. They mirror what you recorded and are not a measure of deeds; only Allah weighs deeds.')}</p></div>`;
  save();
  el.onclick = e => {
    const pg = e.target.closest('[data-pledge]'); if (pg && !pg.disabled) { if (total - (Q.sp | 0) < PLEDGE_COST) return; Q.sp = (Q.sp | 0) + PLEDGE_COST; (Q.pl = Q.pl || []).unshift({ id: Date.now().toString(36), k: pg.dataset.pledge, at: Date.now() }); save(); hapt([20, 40, 20]); toast(L('أُضيف وعدك. وفّقك الله.', 'Your promise is added. May Allah make it easy.')); return SCREENS.quests(el); }
    const pd = e.target.closest('[data-pdone]'); if (pd) { const x = (Q.pl || []).find(y => y.id === pd.dataset.pdone); if (x) { x.done = Date.now(); save(); hapt([30, 60, 30]); toast(L('تقبّل الله منك', 'May Allah accept it from you')); if (x.k === 'sadaqa') setTimeout(() => sheet(L('سجل الصدقة', 'Sadaqa ledger'), `<p>${L('يمكنك تسجيل صدقتك في سجل الصدقة الخاص بك.', 'You can note your sadaqa in your private sadaqa ledger.')}</p><button class="btn w" data-goto="gsadaqa" data-x style="margin-top:10px">${L('افتح سجل الصدقة', 'Open the sadaqa ledger')}</button>`), 400); } return SCREENS.quests(el); }
    const dr = e.target.closest('[data-pdrop]'); if (dr) { const i = (Q.pl || []).findIndex(y => y.id === dr.dataset.pdrop); if (i >= 0) { Q.pl.splice(i, 1); Q.sp = Math.max(0, (Q.sp | 0) - PLEDGE_COST); save(); } return SCREENS.quests(el); }
    if (e.target.closest('[data-ck]')) { Q.ck[k] = 1; Object.keys(Q.ck).forEach(d => { if (Date.now() - new Date(d) > 400 * 864e5) delete Q.ck[d]; }); save(); hapt([20, 40, 20]); toast(L('سُجّل حضورك اليوم', 'Checked in for today')); SCREENS.quests(el); } };
  /* monthly summary: once, on the first visit in a new month */
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1), pk = mKey(prev), pd = Object.entries(Q.log).filter(([d]) => d.startsWith(pk));
  if (Q.lastM !== mk) { Q.lastM = mk; save(); if (pd.length) { const ps = pd.reduce((a, [, v]) => a + v, 0), best = pd.sort((a, b) => b[1] - a[1])[0], mn = prev.toLocaleDateString(LOC(), { month: 'long' }); const w = sheet(L(`ملخص ${mn}`, `Your ${mn}`), `<div class="card" style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center"><div><b style="font-size:24px">${num(ps)}</b><br><span class="note">${L('نجمة', 'stars')}</span></div><div><b style="font-size:24px">${num(pd.filter(([, v]) => v > 0).length)}</b><br><span class="note">${L('يومًا نشطًا', 'active days')}</span></div><div><b style="font-size:24px">${num(best[1])}</b><br><span class="note">${L('أفضل يوم', 'best day')}</span></div></div><button class="btn" data-keep style="width:100%">${L('واصل', 'Keep going')}</button>`); const kb = w.querySelector('[data-keep]'); if (kb) kb.onclick = () => { const x = w.querySelector('[data-x]'); x && x.click(); }; } }
};

/* ───────── 5. Wind-down after Isha, and waking for the night prayer ───────── */
function nightTimes() {
  const now = new Date(), a = tlist(now); if (!a) return null; const tm = new Date(now); tm.setDate(tm.getDate() + 1); const b = tlist(tm);
  const isha = tOf(a, 'isha'), mg = tOf(a, 'maghrib'), fj = tOf(b, 'fajr'); if (!mg || !fj) return null;
  const night = fj - mg; return { isha, maghrib: mg, fajr: fj, mid: new Date(+mg + night / 2), third: new Date(+fj - night / 3) };
}
const myRem = tag => (S.rems || []).find(r => r.mp === tag);
SCREENS.nightly = el => {
  const nt = hasLoc() ? nightTimes() : null, W = myRem('wind'), Qy = (S.rems || []).find(r => r.ref === 'third'), dk = dayKey(), R = (S.nwd = S.nwd || {})[dk] = (S.nwd[dk] || {});
  Object.keys(S.nwd).forEach(k => { if (k !== dk) delete S.nwd[k]; });
  const sleepI = hisn('أذكار النوم'), wakeI = hisn('الاستيقاظ');
  const steps = [['witr', L('صلِّ الوتر إن خشيت ألّا تستيقظ آخر الليل', 'Pray witr if you fear you will not wake at the end of the night')], ['wudu', L('توضّأ قبل النوم', 'Make wudu before you sleep')], ['mulk', L('اقرأ سورة الملك', 'Read Surah al-Mulk'), 'reader', { s: 67, v: 1 }], ['adhkar', L('أذكار النوم', 'The adhkar before sleep'), 'adhkar', sleepI >= 0 ? { c: sleepI } : null], ['niyyah', L('انوِ القيام لصلاة الفجر', 'Make the intention to wake for Fajr')], ['phone', L('ضع الهاتف جانبًا', 'Put the phone aside')]];
  const done = steps.filter(s => R[s[0]]).length;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الاستعداد للنوم والقيام', 'Wind-down & night wake'), hasLoc() ? X.cityName() : '')}
   ${nt ? `<div class="card" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">${[[L('العشاء', 'Isha'), nt.isha], [L('منتصف الليل', 'Middle of the night'), nt.mid], [L('بداية الثلث الأخير', 'Last third begins'), nt.third], [L('الفجر', 'Fajr'), nt.fajr]].map(([n, d]) => `<div><span class="note">${n}</span><div style="font-size:20px;font-weight:700">${hm(d)}</div></div>`).join('')}</div>` : hasLoc() ? `<div class="card note">${T('loading')}</div>` : noLocCard()}
   <div class="card"><b>${L('تذكيرات الليل', 'Night reminders')}</b>
    <label class="li" style="cursor:pointer"><span class="grow"><b>${L('تذكير بالاستعداد للنوم', 'A wind-down reminder')}</b><span class="note" style="display:block">${L('بعد العشاء بـ', 'After Isha by')} ${num(W ? W.min : 60)} ${L('دقيقة', 'min')}</span></span><input type="checkbox" data-wind ${W && W.on !== false ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"></label>
    ${W ? `<div class="chips" style="margin:0 0 8px">${[30, 60, 90, 120].map(m => `<button class="chip ${W.min === m ? 'on' : ''}" data-wmin="${m}">${num(m)} ${L('د', 'min')}</button>`).join('')}</div>` : ''}
    <label class="li" style="cursor:pointer"><span class="grow"><b>${L('تنبيه لقيام الليل', 'Wake for the night prayer')}</b><span class="note" style="display:block">${L('عند بداية الثلث الأخير', 'When the last third begins')}</span></span><input type="checkbox" data-qiyam ${Qy && Qy.on !== false ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"></label>
    <button class="set-row" data-goto="reminders" style="width:100%"><span style="color:var(--accent)">${ic('bell', 20)}</span><span class="grow"><b>${L('منبّه الفجر وكل التذكيرات', 'Fajr wake-up alarm and all reminders')}</b></span><span class="flip">${ic('chev', 18)}</span></button></div>
   <div class="card"><div class="between"><b>${L('قبل النوم', 'Before you sleep')}</b><span class="pill">${num(done)} / ${num(steps.length)}</span></div>
    ${steps.map(([k, t, r, pp]) => `<div class="li"><input type="checkbox" data-nw="${k}" ${R[k] ? 'checked' : ''} aria-label="${esc(t)}" style="width:22px;height:22px;flex:none;accent-color:var(--accent)"><span class="grow">${esc(t)}</span>${r && pp ? `<button class="chip" data-goto="${r}" data-p='${JSON.stringify(pp)}'>${L('افتح', 'Open')}</button>` : ''}</div>`).join('')}
    <button class="btn" data-dim style="width:100%;margin-top:10px">${ic('moon', 16)} ${L('شاشة الليل الهادئة', 'Calm night screen')}</button></div>
   ${wakeI >= 0 ? `<button class="btn s2" data-goto="adhkar" data-p='${JSON.stringify({ c: wakeI })}' style="width:100%">${ic('sun', 16)} ${L('أذكار الاستيقاظ', 'Adhkar on waking up')}</button>` : ''}
   ${DRAFT()}</div>`;
  if (!HD().length) ensureHisn().then(() => { if (cur().r === 'nightly' && el.isConnected) SCREENS.nightly(el); }).catch(() => {});
  const resched = () => { save(); try { scheduleAlerts(); } catch (e) {} SCREENS.nightly(el); };
  el.onchange = e => {
    const t = e.target;
    if ('wind' in t.dataset) { if (t.checked) { if (W) W.on = true; else (S.rems = S.rems || []).push({ id: Date.now().toString(36), t: L('وقت الاستعداد للنوم', 'Time to wind down for sleep'), ref: 'isha', dir: 'after', min: 60, days: 'all', on: true, mp: 'wind' }); } else S.rems = (S.rems || []).filter(r => r.mp !== 'wind'); return resched(); }
    if ('qiyam' in t.dataset) { if (t.checked) { if (Qy) Qy.on = true; else (S.rems = S.rems || []).push({ id: Date.now().toString(36), t: L('قيام الليل', 'Night prayer'), ref: 'third', dir: 'after', min: 0, days: 'all', on: true, mp: 'qiyam' }); } else S.rems = (S.rems || []).filter(r => r.ref !== 'third'); return resched(); }
    if (t.dataset.nw) { R[t.dataset.nw] = t.checked; save(); hapt(8); SCREENS.nightly(el); }
  };
  el.onclick = e => { const m = e.target.closest('[data-wmin]'); if (m && W) { W.min = +m.dataset.wmin; return resched(); } if (e.target.closest('[data-dim]')) calmNight(); };
};
function calmNight() {
  const o = document.createElement('div'); o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', L('شاشة الليل', 'Night screen'));
  o.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#000;color:#6b6f63;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-family:inherit;text-align:center;padding:24px';
  let lock = null; try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => { lock = l; }).catch(() => {}); } catch (e) {}
  const tick = () => { const nt = hasLoc() ? nightTimes() : null, now = new Date(); o.innerHTML = `<div style="font-size:64px;font-weight:300;letter-spacing:.04em">${hm(now)}</div>${nt ? `<div style="font-size:16px">${L('الفجر بعد', 'Fajr in')} ${fmtLeft(nt.fajr - now)}</div>` : ''}<div style="font-size:14px;opacity:.7;margin-top:30px">${UH(L('اضغط في أي مكان للخروج', 'Tap anywhere to leave'))}</div>`; };
  tick(); const iv = setInterval(tick, 1000); o.onclick = () => { clearInterval(iv); try { lock && lock.release(); } catch (e) {} o.remove(); };
  document.body.appendChild(o);
}

/* ───────── 6. Countdown mode: iftar, suhoor or the next prayer ───────── */
function cdTarget() {
  const now = new Date(), a = tlist(now); if (!a) return null; const tm = new Date(now); tm.setDate(tm.getDate() + 1); const b = tlist(tm);
  const fastOn = d => { try { return !!(ramSt(d).active || (S.fast || {})[dayKey(d)]); } catch (e) { return !!(S.fast || {})[dayKey(d)]; } };
  const fj = tOf(a, 'fajr'), mg = tOf(a, 'maghrib'), fjT = tOf(b, 'fajr'), fasting = fastOn(now);
  if (fasting && fj && mg && now >= fj && now < mg) return { k: 'iftar', at: mg, t: L('الإفطار بعد', 'Iftar in'), fasting };
  if (fasting && fj && now < fj) return { k: 'suhoor', at: fj, t: L('ينتهي السحور بعد', 'Suhoor ends in'), fasting };
  if (mg && now >= mg && fjT && fastOn(tm)) return { k: 'suhoor', at: fjT, t: L('ينتهي السحور بعد', 'Suhoor ends in'), fasting: true };
  const st = pstate(); if (st && st.next) return { k: st.next[0], at: st.next[1], t: L(`${X.T(st.next[0])} بعد`, `${X.T(st.next[0])} in`), fasting, tomorrowFast: fjT };
  return null;
}
SCREENS.fastcd = el => {
  clearInterval(el._iv);
  el.classList.add('chrome-off');
  const ifI = hisn('إفطار الصائم');
  if (!HD().length) ensureHisn().catch(() => {});
  const draw = () => {
    if (!el.isConnected || cur().r !== 'fastcd') { clearInterval(el._iv); try { el._lock && el._lock.release(); } catch (e) {} return; }
    const now = new Date(), c = hasLoc() ? cdTarget() : null, mg = tOf(tlist(now), 'maghrib'), late = !!(mg && now >= mg), fd = new Date(now); if (late) fd.setDate(fd.getDate() + 1); const dk = dayKey(fd), fast = !!(S.fast || {})[dk]; el._fdk = dk;
    let du = ''; if (c && c.k === 'iftar' && c.at - now < 15 * 60e3 && ifI >= 0) { const it = (HD()[ifI].i || [])[0]; if (it) du = `<p dir="rtl" lang="ar" style="font-family:Amiri,serif;font-size:22px;line-height:1.9;margin:16px 0 4px">${esc(it[0])}</p><button class="chip" data-goto="adhkar" data-p='${JSON.stringify({ c: ifI })}'>${L('دعاء الإفطار كاملًا', 'The du‘a for breaking the fast')}</button>`; }
    el.innerHTML = `<div class="scr" style="min-height:100dvh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px;padding:24px 18px 40px">
     <div class="between" style="position:absolute;top:calc(env(safe-area-inset-top) + 10px);inset-inline:14px"><button class="ib" data-back aria-label="${T('back')}"><span class="flip">${ic('back', 20)}</span></button><span class="note">${hasLoc() ? esc(X.cityName()) : ''}</span></div>
     ${c ? `<div class="eyebrow" style="font-size:16px">${esc(c.t)}</div><div aria-live="off" style="font-size:clamp(52px,17vw,96px);font-weight:700;letter-spacing:.02em;font-variant-numeric:tabular-nums;line-height:1.05">${fmtLeft(c.at - now)}</div><div class="note" style="font-size:16px">${L('عند', 'at')} ${hm(c.at)}</div>${du}` : hasLoc() ? `<div class="note">${T('loading')}</div>` : noLocCard()}
     <label class="chip" style="margin-top:22px;cursor:pointer"><input type="checkbox" data-fast ${fast ? 'checked' : ''} style="accent-color:var(--accent)"> ${late ? L('سأصوم غدًا', 'I will fast tomorrow') : L('أنا صائم اليوم', 'I am fasting today')}</label>
     <div class="chips" style="margin-top:10px;justify-content:center;flex-wrap:wrap"><button class="chip" data-goto="audio">${ic('headphones', 14)} ${L('استمع إلى القرآن', 'Listen to the Qur’an')}</button><button class="chip" data-goto="ramadan">${ic('moon', 14)} ${L('رمضان', 'Ramadan')}</button></div>
     <p class="note" style="margin-top:14px;max-width:360px">${L('تبقى الشاشة مضاءة في هذا الوضع إن سمح الجهاز. تعليم خانة الصيام يعلّم ذلك اليوم في متتبّع الصيام أيضًا.', 'The screen stays on in this mode where the device allows it. Ticking the fasting box also marks that day in the fasting tracker.')}</p></div>`;
  };
  draw(); el._iv = setInterval(() => { const n = el.querySelector('[aria-live="off"]'); if (!n) return draw(); const c = cdTarget(); if (!c || !el.isConnected || cur().r !== 'fastcd') return draw(); if (c.at - Date.now() < 15 * 60e3 && c.k === 'iftar' && !el.querySelector('[lang="ar"]')) return draw(); n.textContent = fmtLeft(c.at - new Date()); }, 1000);
  try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => { el._lock = l; }).catch(() => {}); } catch (e) {}
  el.onchange = e => { if ('fast' in e.target.dataset) { const dk = el._fdk || dayKey(); S.fast = S.fast || {}; if (e.target.checked) S.fast[dk] = true; else delete S.fast[dk]; save(); hapt(10); draw(); } };
};

/* ───────── 7. Today's stories: an ayah, a du'a and a Name of Allah, the same for everyone on a given day ───────── */
let AYPOOL = null;
const DUA_OK = /(الصباح والمساء|أذكار النوم|الهم والحزن|دعاء الكرب|قضاء الدين|استصعب|أذنب|ما لا يرضاه|أصيب بمصيبة|دعاء الغضب|كفارة|الخوف من الشرك|الاستغفار|فضل التسبيح|من رأى مبتلى|الوسوسة في الإيمان|من أتاه أمر يسره)/;
function storiesFor(dk) {
  const sd = seedOf('athar:' + dk), out = [];
  if (D()) { if (!AYPOOL) { AYPOOL = []; const C = ayahCounts(); D().forEach((s, i) => s[4].forEach((a, j) => { const n = a[0].length; if (n >= 45 && n <= 230 && C.get(a[0]) === 1 && !/^[\u0600-\u06FF]{1,6}$/.test(a[0])) AYPOOL.push([i + 1, j + 1]); })); } const [s, v] = AYPOOL[sd % AYPOOL.length]; const a = D()[s - 1][4][v - 1]; out.push({ k: 'ayah', id: `${s}:${v}`, h: L('آية اليوم', 'Ayah of the day'), ar: a[0], en: a[1], ref: `${D()[s - 1][rtl() ? 0 : 1]} ${num(s)}:${num(v)}`, go: ['reader', { s, v }] }); }
  const Hd = HD(); if (Hd.length) { const cats = Hd.map((c, i) => [c, i]).filter(([c]) => c && c.i && c.i.length && DUA_OK.test(c.ar)); const [c, ci] = cats[(sd >>> 3) % cats.length], it = c.i[(sd >>> 7) % c.i.length]; out.push({ k: 'dua', id: `${ci}:${(sd >>> 7) % c.i.length}`, h: L('دعاء اليوم', 'Du‘a of the day'), ar: String(it[0]).replace(/[()]/g, ''), en: '', ref: L(c.ar, c.en || c.ar), go: ['adhkar', { c: ci }] }); }
  if (ASMA && ASMA.length) { const n = ASMA[(sd >>> 11) % ASMA.length]; out.push({ k: 'name', id: n[0], h: L('اسم من أسماء الله الحسنى', 'A Name of Allah'), ar: n[0], en: `${n[1]}: ${n[2]}`, sub: L(n[3], n[2]), ref: n[6] ? `${L('القرآن', 'Qur’an')} ${num(n[6])}` : '', go: ['names', {}] }); }
  return out;
}
SCREENS.dayinsp = async (el, p = {}) => {
  clearTimeout(el._adv);
  const need = []; if (!D()) need.push(ensureQuran().catch(() => {})); if (!HD().length) need.push(ensureHisn().catch(() => {}));
  if (need.length) { el.innerHTML = `<div class="scr">${title(L('قصص اليوم', 'Today’s stories'))}<div class="card note">${T('loading')}</div></div>`; await Promise.all(need); if (cur().r !== 'dayinsp' || !el.isConnected) return; }
  const V = S.dsv = S.dsv || [], off = el._off || 0, d = new Date(); d.setDate(d.getDate() - off); const dk = dayKey(d), ST = el._saved ? V.slice() : storiesFor(dk), i = Math.min(el._i || 0, Math.max(0, ST.length - 1)), s = ST[i];
  const reduce = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || S.motion === 'off';
  const days = [...Array(7)].map((_, j) => { const x = new Date(); x.setDate(x.getDate() - j); return [j, j === 0 ? L('اليوم', 'Today') : x.toLocaleDateString(LOC(), { weekday: 'short' })]; });
  const isSaved = s && V.some(x => x.k === s.k && x.id === s.id);
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('قصص اليوم', 'Today’s stories'), el._saved ? L('المحفوظة', 'Saved') : d.toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' }))}
   <div class="chips" style="margin-bottom:10px;overflow-x:auto;flex-wrap:nowrap">${days.map(([j, n]) => `<button class="chip ${!el._saved && off === j ? 'on' : ''}" data-off="${j}">${esc(n)}</button>`).join('')}<button class="chip ${el._saved ? 'on' : ''}" data-sv>${ic('heart', 14)} ${L('المحفوظة', 'Saved')} ${V.length ? num(V.length) : ''}</button></div>
   ${s ? `<div style="display:flex;gap:4px;margin-bottom:8px" aria-hidden="true">${ST.map((_, j) => `<span style="flex:1;height:3px;border-radius:3px;background:var(--accent);opacity:${j <= i ? 1 : .25}"></span>`).join('')}</div>
   <div class="card" data-story role="group" aria-roledescription="${L('قصة', 'story')}" aria-label="${esc(s.h)} ${num(i + 1)} / ${num(ST.length)}" style="position:relative;min-height:360px;display:flex;flex-direction:column;justify-content:center;text-align:center;padding:26px 18px;cursor:pointer;user-select:none">
    <div class="eyebrow">${esc(s.h)}</div>
    <p dir="rtl" lang="ar" style="font-family:${s.k === 'ayah' ? "'Amiri Quran',Amiri" : 'Amiri'},serif;font-size:${s.k === 'name' ? 46 : (s.ar.length > 160 ? 21 : 25)}px;line-height:2;margin:14px 0 8px">${esc(s.ar)}</p>
    ${s.k === 'name' ? `<p style="margin:0 0 6px">${esc(s.sub || '')}</p>` : ''}${S.lang !== 'ar' && s.en ? `<p style="margin:0 0 8px;line-height:1.6">${esc(s.en)}</p>` : ''}<span class="note">${esc(s.ref)}</span>
    <span class="note" style="position:absolute;bottom:8px;inset-inline:0;font-size:13px;opacity:.7">${UH(L('اضغط على الجانبين للتنقّل', 'Tap either side to move'))}</span></div>
   <div class="grid2" style="grid-template-columns:repeat(3,1fr)"><button class="btn s2" data-save aria-pressed="${isSaved}">${ic('heart', 16)} ${isSaved ? L('محفوظة', 'Saved') : L('احفظ', 'Save')}</button><button class="btn s2" data-share>${ic('share', 16)} ${T('share')}</button><button class="btn s2" data-open>${ic('book', 16)} ${L('افتح', 'Open')}</button></div>`
     : `<div class="card note">${el._saved ? L('لم تحفظ شيئًا بعد.', 'Nothing saved yet.') : T('loading')}</div>`}
   <p class="note" style="margin-top:12px">${L('الآية من نص القرآن في أثر طيّب، والدعاء من حصن المسلم، والاسم من رحلة الأسماء الحسنى. القصص نفسها لكل الناس في اليوم نفسه.', 'The ayah is from Athar Tayyib’s Qur’an text, the du‘a from Hisn al-Muslim and the Name from the 99 Names journey. Everyone sees the same stories on the same day.')}</p></div>`;
  const move = dlt => { const n = i + dlt; if (n < 0 || n >= ST.length) return; el._i = n; SCREENS.dayinsp(el, p); };
  el.onclick = e => {
    const o = e.target.closest('[data-off]'); if (o) { el._off = +o.dataset.off; el._i = 0; el._saved = false; return SCREENS.dayinsp(el, p); }
    if (e.target.closest('[data-sv]')) { el._saved = !el._saved; el._i = 0; return SCREENS.dayinsp(el, p); }
    if (!s) return;
    if (e.target.closest('[data-save]')) { const j = V.findIndex(x => x.k === s.k && x.id === s.id); if (j >= 0) V.splice(j, 1); else V.unshift({ ...s }); S.dsv = V.slice(0, 200); save(); hapt(10); toast(j >= 0 ? L('أُزيلت من المحفوظة', 'Removed from saved') : L('حُفظت', 'Saved')); return SCREENS.dayinsp(el, p); }
    if (e.target.closest('[data-share]')) return shareCard({ ar: s.ar, en: [s.sub, s.en].filter(Boolean).join(' · '), ref: s.ref });
    if (e.target.closest('[data-open]')) return go(s.go[0], s.go[1]);
    const card = e.target.closest('[data-story]'); if (card) { const r = card.getBoundingClientRect(), x = e.clientX - r.left, fwd = rtl() ? x < r.width / 2 : x > r.width / 2; move(fwd ? 1 : -1); }
  };
  el.onkeydown = e => { if (e.key === 'ArrowRight') move(rtl() ? -1 : 1); if (e.key === 'ArrowLeft') move(rtl() ? 1 : -1); };
  if (s && !reduce && !el._saved && i < ST.length - 1) el._adv = setTimeout(() => { if (el.isConnected && cur().r === 'dayinsp' && (el._i || 0) === i) move(1); }, 9000);
};

/* ───────── entries in More (labels follow the language) ───────── */
if (Array.isArray(P280)) {
  [['hajj', 'compass', lbl('دليل العمرة والحج', 'Umrah & Hajj guide')], ['halal', 'mosque', lbl('الطعام الحلال والمساجد القريبة', 'Halal food & mosques nearby')], ['learnq', 'book', lbl('مراجعات معرفة القرآن', 'Qur’an knowledge reviews')], ['quests', 'sparkle', lbl('مهام اليوم والنجوم', 'Daily quests & stars')], ['nightly', 'moon', lbl('الاستعداد للنوم والقيام', 'Wind-down & night wake')], ['fastcd', 'sun', lbl('وضع العدّ التنازلي', 'Countdown mode')], ['dayinsp', 'image', lbl('قصص اليوم', 'Today’s stories')]]
    .forEach(x => { if (!P280.some(y => y[0] === x[0])) P280.push(x); });
}
return { routes: ROUTES, _test: { genQ, storiesFor, questState, nightTimes, cdTarget, nearby } };
}
