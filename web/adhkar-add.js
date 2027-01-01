/* ATHAR adhkar additions + centre card + tasbih swipe/decrement (Arwa approved
   2027-01-01 «اعتماد بناء الأذكار» + synced decrement + counter ring).
   Additive layer only: no Qur'an/Hisn/hadith existing data edited, SANAD untouched.
   12 sourced additions as a separate dataset under their own categories inside
   Adhkar; deduped by normalized Arabic against Hisn (4 also occur in Hisn
   chapters, flagged on the card, not double-counted as new). Scholar review
   still owed for every entry (review_status pending) — never claimed certified.
   Tasbih: the whole 12 list is hidden inside the tasbih; swipe right =
   previous, left = next, the list itself never appears. One shared synced
   count per dhikr per day between tasbih and adhkar card, displayed as
   remaining (decrement) for these prescribed-repeat items; free tasbih
   count-up behaviour is unchanged. A quiet ring encircles the counter
   numeral only (absolute overlay, no layout change, never intercepts taps). */
(() => { 'use strict';
const A = [
 {id:'qadr-pardon',catAr:'ليلة القدر ورمضان',catEn:'Laylat al-Qadr & Ramadan',text:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',en:'O Allah, You are Pardoning and love pardon, so pardon me',source:'الترمذي 3513 · ابن ماجه 3850',sourceEn:'Tirmidhi 3513 · Ibn Majah 3850',grading:'حسن صحيح',gradingEn:'hasan sahih',repeat:100,review_status:'pending scholar'},
 {id:'after-prayer-help',catAr:'بعد الصلاة',catEn:'After prayer',text:'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',en:'O Allah, help me to remember You, thank You and worship You excellently',source:'أبو داود 1522 · النسائي 1303',sourceEn:'Abu Dawud 1522 · Nasa’i 1303',grading:'صحيح',gradingEn:'sahih',repeat:1,review_status:'pending scholar',alsoHisn:'حصن المسلم: الأذكار بعد السلام من الصلاة',alsoHisnEn:'Hisn al-Muslim: adhkar after the salam'},
 {id:'steadfast-heart',catAr:'الثبات على الدين',catEn:'Steadfastness upon religion',text:'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',en:'O Turner of hearts, keep my heart firm upon Your religion',source:'الترمذي 2140 و3522',sourceEn:'Tirmidhi 2140 & 3522',grading:'صحيح عند الألباني',gradingEn:'sahih (al-Albani)',repeat:100,review_status:'pending scholar'},
 {id:'rabbana-atina',catAr:'جوامع الدعاء',catEn:'Comprehensive supplications',text:'رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ',en:'Our Lord, give us good in this world and good in the Hereafter, and shield us from the punishment of the Fire',source:'البقرة 201 · البخاري 6389',sourceEn:'Qur’an 2:201 · Bukhari 6389',grading:'متفق عليه',gradingEn:'agreed upon',repeat:100,review_status:'pending scholar',alsoHisn:'حصن المسلم: الدعاء بين الركن اليماني والحجر الأسود',alsoHisnEn:'Hisn al-Muslim: du‘a between the Yemeni corner and the Black Stone'},
 {id:'refuge-useless',catAr:'جوامع الدعاء',catEn:'Comprehensive supplications',text:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا',en:'O Allah, I seek refuge in You from knowledge that does not benefit, a heart that does not humble itself, a soul that is not satisfied, and a supplication that is not answered',source:'مسلم 2722',sourceEn:'Muslim 2722',grading:'صحيح',gradingEn:'sahih',repeat:1,review_status:'pending scholar'},
 {id:'turn-hearts',catAr:'الثبات على الدين',catEn:'Steadfastness upon religion',text:'اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ',en:'O Allah, Turner of hearts, turn our hearts to Your obedience',source:'مسلم 2654',sourceEn:'Muslim 2654',grading:'صحيح',gradingEn:'sahih',repeat:100,review_status:'pending scholar'},
 {id:'healing',catAr:'الشفاء',catEn:'Healing',text:'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',en:'O Allah, Lord of mankind, remove the harm; heal him, for You are the Healer; there is no healing except Your healing, a healing that leaves no illness',source:'البخاري 5743 · ونحوه في مسلم 2191',sourceEn:'Bukhari 5743 · similar in Muslim 2191',grading:'متفق عليه',gradingEn:'agreed upon',repeat:1,review_status:'pending scholar'},
 {id:'friday-salawat',catAr:'يوم الجمعة',catEn:'Friday',text:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',en:'O Allah, send blessings and peace upon our Prophet Muhammad',source:'أبو داود 1047 · الإكثار من الصلاة عليه يوم الجمعة',sourceEn:'Abu Dawud 1047 · much salawat on Friday',grading:'صحيح',gradingEn:'sahih',repeat:100,review_status:'pending scholar',alsoHisn:'حصن المسلم: أذكار الصباح والمساء (عشر مرات)',alsoHisnEn:'Hisn al-Muslim: morning & evening adhkar (ten times)'},
 {id:'parents',catAr:'الدعاء للوالدين',catEn:'Supplication for parents',text:'رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًا',en:'My Lord, have mercy on them as they raised me when small',source:'الإسراء 24',sourceEn:'Qur’an 17:24',grading:'دعاء قرآني',gradingEn:'Qur’anic supplication',repeat:100,review_status:'pending scholar'},
 {id:'for-muslims',catAr:'الدعاء للمسلمين',catEn:'Supplication for Muslims',text:'رَبَّنَا ٱغْفِرْ لَنَا وَلِإِخْوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلْإِيمَٰنِ',en:'Our Lord, forgive us and our brothers who preceded us in faith',source:'الحشر 10',sourceEn:'Qur’an 59:10',grading:'دعاء قرآني',gradingEn:'Qur’anic supplication',repeat:100,review_status:'pending scholar'},
 {id:'ease',catAr:'تيسير الأمور',catEn:'Easing matters',text:'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',en:'O Allah, there is no ease except what You make easy, and You make hardship, if You wish, easy',source:'ابن حبان 974',sourceEn:'Ibn Hibban 974',grading:'صحيح',gradingEn:'sahih',repeat:1,review_status:'pending scholar',alsoHisn:'حصن المسلم: دعاء من استصعب عليه أمر',alsoHisnEn:'Hisn al-Muslim: du‘a for one who finds a matter difficult'},
 {id:'all-good',catAr:'جوامع الدعاء',catEn:'Comprehensive supplications',text:'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ',en:'O Allah, I ask You for all good, immediate and delayed, what I know of it and what I do not know',source:'ابن ماجه 3846',sourceEn:'Ibn Majah 3846',grading:'صحيح',gradingEn:'sahih',repeat:1,review_status:'pending scholar'}
];
window.ATHAR_ADHKAR_ADD = A;
const KEY = 'athar-adhkar-add-v1';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !X.ONE || !document.getElementById('app')) return setTimeout(boot, 150);
  if (window.__adhkarAdd) return;
  const L = X.L, esc = X.esc, S = () => X.S;
  const day = () => X.dayKey ? X.dayKey() : new Date().toISOString().slice(0, 10);
  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; return o.day === day() && o.done ? o : { day: day(), done: {} }; } catch (e) { return { day: day(), done: {} }; } };
  let st = load();
  const fresh = () => { if (st.day !== day()) st = load(); return st; };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const doneOf = id => Math.max(0, Math.min((A.find(a => a.id === id) || {}).repeat || 0, fresh().done[id] || 0));
  const remainOf = a => a.repeat - doneOf(a.id);
  const byText = ar => A.find(a => a.text === ar) || null;
  const current = () => { const s = S(), solo = s.tas && s.tas.solo;
    if (solo && /^adhadd:/.test(String(solo.id || ''))) return A.find(a => a.id === String(solo.id).slice(7)) || null;
    try { return byText(X.ONE.now().ar); } catch (e) { return null; } };
  const creditStats = (a, d) => { const s = S(), k = day();
    s.adDay = s.adDay || {}; s.adDay[k] = Math.max(0, (s.adDay[k] || 0) + d);
    s.adTotal = Math.max(0, (s.adTotal || 0) + d); };
  /* one tap is written in one place only: the misbaha's day when counted there, the adhkar's day when counted on the card */
  const credit = (a, d, tas) => { try { if (tas) X.ONE.credit(a.text, X.ONE.isIst(a.text), d); else { X.tallyAdd(a.text, d); creditStats(a, d); } } catch (e) {} };
  const changed = a => { const h = window.__adhkarAdd && window.__adhkarAdd.onChange; if (h) h(a); };
  /* the same dhikr counted in its chapter: show it here too, with nothing counted again */
  const mirror = (id, n) => { if (doneOf(id) !== n) { st.done[id] = n; persist(); if (current() && current().id === id) S().tas.n = n; } };
  function addShared(a, tas) { if (!a) return false; if (doneOf(a.id) >= a.repeat) { X.toast && X.toast(L('اكتمل', 'Complete')); return false; }
    st.done[a.id] = doneOf(a.id) + 1; persist();
    credit(a, 1, tas); const end = doneOf(a.id) >= a.repeat; X.hapt && X.hapt(end ? [20, 40, 20] : 8); if (end && X.toast) X.toast(L('اكتمل', 'Complete'));
    if (current() && current().id === a.id) { S().tas.n = doneOf(a.id); }
    X.save(); changed(a); paint(); return true; }
  function undoShared(a, tas) { if (!a || doneOf(a.id) <= 0) return false;
    st.done[a.id] = doneOf(a.id) - 1; persist();
    credit(a, -1, tas);
    if (current() && current().id === a.id) { S().tas.n = doneOf(a.id); }
    X.save(); changed(a); paint(); return true; }
  function resetShared(a) { if (!a) return false;
    st.done[a.id] = 0; persist();
    if (current() && current().id === a.id) { S().tas.n = 0; }
    X.save(); changed(a); paint(); return true; }
  function pick(a) { if (!a) return;
    X.ONE.pick({ ar: a.text, en: a.en, n: a.repeat, id: 'adhadd:' + a.id });
    S().tas.n = doneOf(a.id); X.save(); }
  function move(dir) { const c = current(); let i = c ? A.indexOf(c) : (dir > 0 ? -1 : 0);
    i = (i + dir + A.length) % A.length; pick(A[i]); return A[i]; }
  /* a swipe goes through the person's own list and then these twelve, so neither hides the other */
  const same = (a, b) => X.normQ(a) === X.normQ(b);
  function swipe(dir) { const c = _now(); if (!current() && c.R.steps.length > 1) return _swipe(dir);
    const own = X.msbOrdered(), all = [...own.map(m => ({ ar: m.ar, m })), ...A.filter(a => !own.some(m => same(m.ar, a.text))).map(a => ({ ar: a.text, a }))];
    const i = all.findIndex(x => same(x.ar, c.ar)), n = all[((i < 0 ? (dir > 0 ? -1 : 0) : i) + dir + all.length) % all.length];
    if (n.a || byText(n.ar)) pick(n.a || byText(n.ar)); else X.ONE.pick(n.m); }

  /* ---- ONE wraps: swipe cycles the hidden 12; add/undo/reset synced decrement ---- */
  const ONE = X.ONE, _now = ONE.now.bind(ONE), _add = ONE.add.bind(ONE),
        _undo = ONE.undo.bind(ONE), _swipe = ONE.swipe.bind(ONE), _reset = ONE.reset.bind(ONE);
  ONE.now = function () { const c = _now(); const a = (S().tas && S().tas.solo && /^adhadd:/.test(String(S().tas.solo.id || '')))
      ? A.find(x => x.id === String(S().tas.solo.id).slice(7)) : byText(c.ar);
    if (!a) return c;
    const i = A.indexOf(a);
    return Object.assign({}, c, { ar: a.text, en: a.en, mean: a.en, goal: a.repeat,
      n: remainOf(a), id: 'adhadd:' + a.id,
      src: L(a.catAr, a.catEn) + ' · ' + (i + 1) + '/' + A.length + ' · ' +
           L(a.source + ' · ' + a.grading, a.sourceEn + ' · ' + a.gradingEn) }); };
  ONE.swipe = function (dir) { swipe(dir > 0 ? 1 : -1); };
  ONE.add = function (target) { const a = current(); if (!a) return _add(target);
    addShared(a, true); return ''; };
  ONE.undo = function () { const a = current(); if (!a) return _undo(); return undoShared(a, true); };
  ONE.reset = function () { const a = current(); if (!a) return _reset(); resetShared(a); };

  /* ---- centred card for one addition (category top, dhikr exact centre,
          source/grading bottom, remaining + prev/next at the very bottom) ---- */
  function cardHTML(a) { const i = A.indexOf(a), rem = remainOf(a), dn = doneOf(a.id);
    return `<div class="aa-wrap"><button type="button" class="aa-back" data-aa-back>${L('→ الأذكار', '← Adhkar')}</button>
    <div class="aa-card" data-aa-card data-aa-id="${a.id}" role="button" tabindex="0"
      aria-label="${esc(a.text)} — ${L('المتبقي', 'remaining')} ${rem} / ${a.repeat}">
      <div class="aa-cat">${esc(L(a.catAr, a.catEn))}</div>
      <div class="aa-pos">${i + 1} / ${A.length}</div>
      <div class="aa-center">${pic(a, 4, 'az-d')}<div class="aa-dhikr" dir="rtl" lang="ar">${esc(a.text)}</div>
      ${S().lang === 'ar' ? '' : `<div class="aa-en">${esc(a.en)}</div>`}</div>
      <div class="aa-src">${esc(L(a.source + ' · ' + a.grading, a.sourceEn + ' · ' + a.gradingEn))}${a.alsoHisn ? `<br><span class="aa-also">${esc(L('موجود أيضًا في ' + a.alsoHisn, 'Also in ' + a.alsoHisnEn))}</span>` : ''}${a.repeat > 1 ? `<br><span class="aa-also">${esc(L('العدد هنا للمتابعة فقط، ولم يرد في الحديث', 'The number is only for keeping count; it is not from the source'))}</span>` : ''}<br><span class="aa-pend">${L('بانتظار مراجعة شرعية', 'Scholar review pending')}</span></div>
      <div class="aa-nav">
        <button type="button" data-aa-prev aria-label="${L('السابق', 'Previous')}">${L('→ السابق', '← Previous')}</button>
        <div class="aa-count" data-aa-count aria-live="polite">${rem === 0 ? '✓ ' : ''}${rem} / ${a.repeat}<small>${L('المتبقي · تم ' + dn, 'remaining · done ' + dn)}</small></div>
        <button type="button" data-aa-next aria-label="${L('التالي', 'Next')}">${L('التالي ←', 'Next →')}</button>
      </div>
    </div>
    <div class="aa-tools">
      <button type="button" data-aa-undo>${L('تراجع', 'Undo')}</button>
      <button type="button" data-aa-reset>${L('تصفير', 'Reset')}</button>
      <button type="button" data-aa-tasbih>${L('عدّ في المسبحة', 'Count in tasbih')}</button>
    </div>
    <p class="aa-hint">${L('اضغط البطاقة للعدّ · اسحب يمينًا للسابق ويسارًا للتالي', 'Tap the card to count · swipe right for previous, left for next')}</p></div>`; }
  const PIC = { 'ليلة القدر ورمضان': 'ramadan niche-night', 'بعد الصلاة': 'rugbeads niche-amber', 'الثبات على الدين': 'heart garden-dawn', 'جوامع الدعاء': 'dualist niche-plum', 'الشفاء': 'medicine garden-teal', 'يوم الجمعة': 'salawat garden-green', 'الدعاء للوالدين': 'family garden-coral', 'الدعاء للمسلمين': 'mosques city-dawn', 'تيسير الأمور': 'knot mount-dawn' };
  function pic(a, z, cl) { return window.ATHAR_ADIC && ATHAR_ADIC.pic ? ATHAR_ADIC.pic(PIC[a.catAr] || 'lantern garden-dawn', z, cl || '') : ''; }
  function showCard(el, a) { el.innerHTML = cardHTML(a); wireCard(el, a); }
  function wireCard(el, a) {
    const card = el.querySelector('[data-aa-card]'); if (!card) return;
    const go = d => { const i = (A.indexOf(a) + d + A.length) % A.length; showCard(el, A[i]); };
    el.querySelector('[data-aa-back]').onclick = () => X.render();
    el.querySelector('[data-aa-prev]').onclick = e => { e.stopPropagation(); go(-1); };
    el.querySelector('[data-aa-next]').onclick = e => { e.stopPropagation(); go(1); };
    el.querySelector('[data-aa-undo]').onclick = () => { undoShared(a); showCard(el, a); };
    el.querySelector('[data-aa-reset]').onclick = () => { resetShared(a); showCard(el, a); };
    el.querySelector('[data-aa-tasbih]').onclick = () => { pick(a); X.go('dhikr', { t: 'tas' }); };
    card.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); addShared(a); showCard(el, a); }
      if (e.key === 'ArrowRight') go(-1); if (e.key === 'ArrowLeft') go(1); });
    let x0 = null, y0 = 0, suppress = false;
    card.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
    card.addEventListener('pointerup', e => { if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (e.target.closest('button')) return;
      if (Math.abs(dx) > 48 && Math.abs(dy) < 70) { suppress = true; go(dx > 0 ? -1 : 1); return; }
      if (Math.hypot(dx, dy) > 14) return;
      addShared(a); showCard(el, a); });
    card.addEventListener('click', e => { if (suppress) { suppress = false; e.stopPropagation(); e.preventDefault(); } }, true);
  }

  /* ---- Adhkar screen: own categories section + centred Hisn cards + swipe ---- */
  const cats = () => { const m = new Map();
    A.forEach(a => { const k = a.catAr; if (!m.has(k)) m.set(k, []); m.get(k).push(a); });
    return [...m.values()]; };
  function sectionHTML() { const newN = A.filter(a => !a.alsoHisn).length;
    return `<details class="aa-section" data-aa-section>
    <summary class="aa-head"><b>${L('أذكار إضافية موثّقة', 'Sourced additional adhkar')}</b>
    <span>${A.length} · ${L(newN + ' جديدة، و' + (A.length - newN) + ' موجودة أيضًا في أبواب حصن المسلم المذكورة على بطاقتها', newN + ' new, ' + (A.length - newN) + ' also in the Hisn chapters named on their card')} · ${L('بانتظار مراجعة شرعية', 'scholar review pending')}</span></summary>
    <div class="aa-cats">${cats().map(list => { const a0 = list[0];
      const dn = list.filter(a => remainOf(a) === 0).length;
      return `<button type="button" class="aa-catbtn" data-aa-cat="${esc(a0.catAr)}" data-aa-done="${dn}" data-aa-total="${list.length}">
        ${pic(a0, 2.5)}<span class="aa-cn">${esc(L(a0.catAr, a0.catEn))}</span><small>${dn === list.length ? '✓ ' : ''}${list.length}${dn && dn < list.length ? ' · ✓ ' + dn : ''}</small></button>`; }).join('')}</div></details>`; }
  const _adhkar = X.SCREENS.adhkar;
  X.SCREENS.adhkar = function (el, p) { _adhkar(el, p);
    if (p && p.c != null) { /* existing Hisn chapter: centre each dhikr in its card, swipe prev/next card */
      el.querySelectorAll('[data-i].card').forEach(card => { card.classList.add('aa-hisn-card');
        let x0 = null, y0 = 0;
        card.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
        card.addEventListener('pointerup', e => { if (x0 == null) return;
          const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
          if (Math.abs(dx) <= 48 || Math.abs(dy) >= 70 || e.target.closest('button')) return;
          const cards = [...el.querySelectorAll('[data-i].card')];
          const nx = cards[cards.indexOf(card) + (dx > 0 ? -1 : 1)];
          card.dataset.aaSwiped = '1';
          if (nx) { nx.scrollIntoView({ block: 'center', behavior: 'smooth' }); nx.setAttribute('tabindex', '-1'); nx.focus({ preventScroll: true }); } });
        card.addEventListener('click', e => { if (card.dataset.aaSwiped) { delete card.dataset.aaSwiped; e.stopPropagation(); e.preventDefault(); } }, true);
      });
      return; }
    const scr = el.querySelector('.scr') || el;
    if (scr.querySelector('[data-aa-section]')) return;
    const anchor = scr.querySelector('.grid2'), srch = scr.querySelector('[data-q]');
    const tmp = document.createElement('div'); tmp.innerHTML = sectionHTML();
    const sec = tmp.firstElementChild;
    if (srch) srch.addEventListener('input', () => { const q = X.normQ(srch.value); sec.hidden = !!q && !A.some(a => X.normQ([a.text, a.catAr, a.en, a.catEn].join(' ')).includes(q)); if (q && !sec.hidden) sec.open = true; });
    if (anchor && anchor.nextSibling) scr.insertBefore(sec, anchor.nextSibling); else scr.appendChild(sec);
    sec.addEventListener('click', e => { const b = e.target.closest('[data-aa-cat]'); if (!b) return;
      const a = A.find(x => x.catAr === b.dataset.aaCat); if (a) { showCard(el, a); const ap = document.getElementById('app'); if (ap) ap.scrollTop = 0; } });
  };

  /* ---- tasbih paint: remaining + done, category/position/source, ring overlay ---- */
  const ringSVG = `<svg class="aa-ring" data-aa-ring viewBox="0 0 100 100" aria-hidden="true"><circle class="aa-ring-track" cx="50" cy="50" r="46"/><circle class="aa-ring-arc" cx="50" cy="50" r="46"/></svg>`;
  function paintRing(countEl, frac) { if (!countEl || !countEl.isConnected) return;
    const parent = countEl.parentElement; if (!parent) return;
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    let ring = parent.querySelector(':scope > [data-aa-ring]');
    if (!ring) { parent.insertAdjacentHTML('beforeend', ringSVG); ring = parent.querySelector(':scope > [data-aa-ring]'); }
    const cr = countEl.getBoundingClientRect(), pr = parent.getBoundingClientRect();
    if (!cr.width || !pr.width) return;
    const d = Math.min(Math.max(cr.width, cr.height) * 1.32 + 14, Math.max(64, pr.height * 0.96));
    const left = cr.left - pr.left + cr.width / 2 - d / 2, top = cr.top - pr.top + cr.height / 2 - d / 2;
    const key = [Math.round(d), Math.round(left), Math.round(top), frac.toFixed(3)].join('|');
    if (ring.dataset.aaKey === key) return; ring.dataset.aaKey = key;
    ring.style.width = d + 'px'; ring.style.height = d + 'px';
    ring.style.left = left + 'px'; ring.style.top = top + 'px';
    const C = 2 * Math.PI * 46, arc = ring.querySelector('.aa-ring-arc');
    arc.style.strokeDasharray = C; arc.style.strokeDashoffset = C * (1 - Math.max(0, Math.min(1, frac))); }
  let queued = false;
  function paint() { if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false;
      const a = current();
      const tsCount = document.querySelector('#app .ts-count');
      if (tsCount) { let frac;
        if (a) { const rem = remainOf(a);
          if (tsCount.textContent !== String(rem)) tsCount.textContent = String(rem);
          const of = document.querySelector('#app .ts-of');
          const ofTxt = L('المتبقي من ' + a.repeat + ' · تم ' + doneOf(a.id), 'remaining of ' + a.repeat + ' · done ' + doneOf(a.id));
          if (of && of.textContent !== ofTxt) of.textContent = ofTxt;
          const mean = document.querySelector('#app .ts-meaning');
          const i = A.indexOf(a);
          const meanTxt = [S().lang === 'ar' ? '' : a.en, L(a.catAr, a.catEn) + ' · ' + (i + 1) + '/' + A.length + ' · ' + L(a.source + ' · ' + a.grading, a.sourceEn + ' · ' + a.gradingEn)].filter(Boolean).join(' · ');
          if (mean && mean.textContent !== meanTxt) mean.textContent = meanTxt;
          frac = a.repeat ? rem / a.repeat : 0;
        } else { const c = _now(); frac = c.goal ? Math.min(1, c.n / c.goal) : (c.n % 33) / 33; }
        paintRing(tsCount, frac); }
      const plainN = document.querySelector('#app [data-ring] [data-n]');
      if (plainN && !tsCount) { let frac;
        if (a) { const rem = remainOf(a);
          if (plainN.textContent !== String(rem)) plainN.textContent = String(rem);
          const sib = plainN.nextElementSibling;
          const sibTxt = '/ ' + a.repeat + ' · ' + L('تم ' + doneOf(a.id), 'done ' + doneOf(a.id));
          if (sib && sib.textContent !== sibTxt) sib.textContent = sibTxt;
          frac = a.repeat ? rem / a.repeat : 0;
        } else { const c = _now(); frac = c.goal ? Math.min(1, c.n / c.goal) : (c.n % 33) / 33; }
        paintRing(plainN, frac); }
    }); }
  new MutationObserver(paint).observe(document.getElementById('app'), { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', paint);
  paint();
  window.__adhkarAdd = { A, doneOf, remainOf, addShared, undoShared, resetShared, pick, move, current,
    showCard, mirror, onChange: null, version: '3.99.54' };
};
boot();
})();
