/* ATHAR Adhan Pop A (approved 2027-01-01): floating adhan widget, four states, additive only.
   Reuses existing records only: S.trk / S.trkHow / S.exc / S.rwt / S.nafl.witr / S.qada,
   existing prayer times (ptimes), existing iqamah offset (iqamahOffFor, labelled estimate),
   existing mosque map (nearm), existing post-prayer adhkar (ATHAR_QUIET.adhkarFlow / Hisn ch.26),
   and the user's own adhan recording already kept on this device (kv 'adhan'). No audio is
   added or copied; with no recording chosen, play stays disabled and says so. Never auto-marks:
   every log/undo/rest/qada change is a user tap. No %, streak, points or shame. SANAD untouched. */
(() => { 'use strict';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !X.ptimes || !X.sheet) return setTimeout(boot, 150);
  const { L, T, esc, ic, num, hm } = X, S = () => X.S, F = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const AR = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  const EN = { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' };
  const name = p => p === 'dhuhr' && new Date().getDay() === 5 ? L('الجمعة', 'Jumuʿah') : T(p);
  const both = p => `${EN[p]} · ${AR[p]}`;
  const dayOf = d => X.dayKey(d);
  const logged = (k, p) => !!((S().trk || {})[k] || {})[p];
  const howOf = (k, p) => ((S().trkHow || {})[k] || {})[p] || '';
  const excused = k => !!((S().exc || {})[k]);
  const lantern = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 2.6a2.8 2.8 0 1 1 5.6 0"/><path d="M8 5.4h8l1.1 2.2H6.9zM7.6 7.6h8.8l.9 10.2H6.7zM6.2 17.8h11.6l-.7 2.4H6.9z"/><path class="ap-fl" d="M12 10.2c1.5 1.7 2.2 2.9 2.2 4.1a2.2 2.2 0 1 1-4.4 0c0-1.2.7-2.4 2.2-4.1z"/></svg>`;

  /* ---- state machine: pure, from existing times + existing iqamah offset ---- */
  function stateAt(at) {
    const now = at ? new Date(at) : new Date(), t = +now;
    const days = [new Date(t - 864e5), now, new Date(t + 864e5)];
    let cand = [];
    for (const d of days) {
      const L2 = X.ptimes(d); if (!L2) continue;
      for (const [k, v] of L2) if (F.includes(k)) cand.push({ p: k, at: +v, day: dayOf(new Date(+v)) });
    }
    cand = cand.sort((a, b) => a.at - b.at);
    if (!cand.length) return null;
    const prev = [...cand].reverse().find(c => c.at <= t);
    const next = cand.find(c => c.at > t);
    const mk = (c, phase, extra) => Object.assign({ phase, p: c.p, day: c.day, at: c.at, key: c.day + ':' + c.p,
      off: X.iqamahOffFor ? X.iqamahOffFor(c.p) : 0, userOff: !!(S().iqamahOff && Number.isFinite(+S().iqamahOff[c.p])),
      iqAt: c.at + (X.iqamahOffFor ? X.iqamahOffFor(c.p) : 0) * 6e4,
      nextAt: next ? next.at : null, nextP: next ? next.p : null }, extra || {});
    if (prev && !logged(prev.day, prev.p) && !excused(prev.day)) {
      const el = t - prev.at, off = X.iqamahOffFor ? X.iqamahOffFor(prev.p) : 0;
      const going = S().apGoing === prev.day + ':' + prev.p;
      if (el < 5 * 6e4 && !going) return mk(prev, 'adhan', { mins: Math.max(0, Math.ceil((prev.at + off * 6e4 - t) / 6e4)) });
      if (off > 0 && t < prev.at + off * 6e4) return mk(prev, 'iqamah', { mins: Math.max(0, Math.ceil((prev.at + off * 6e4 - t) / 6e4)) });
      if (el < 60 * 6e4) return mk(prev, 'after', { mins: next ? Math.max(0, Math.ceil((next.at - t) / 6e4)) : 0 });
    }
    if (next && next.at - t <= 10 * 6e4 && !logged(next.day, next.p) && !excused(next.day))
      return mk(next, 'before', { mins: Math.max(1, Math.ceil((next.at - t) / 6e4)) });
    return null;
  }
  const suppressed = (st, now) => {
    if (!st) return true;
    if (S().apDismiss === st.key) return true;
    const sn = S().apSnooze;
    if (sn && sn.key === st.key && +sn.until > now) return true;
    return false;
  };

  /* ---- widget DOM ---- */
  let root = null, cur = null, confirmUntil = 0, confirmP = '', simAt = null, animKey = '';
  let au = null, auUrl = '', auReady = false, auCheckedFor = '';
  const ensureRoot = () => {
    if (root && root.isConnected) return root;
    root = document.createElement('div'); root.id = 'adhan-pop'; root.setAttribute('data-ap', '');
    document.body.appendChild(root); return root;
  };
  /* draw only what changed: a repaint every few seconds would take the keyboard's place away and make a screen reader say it again */
  let last = null;
  const put = (el, h) => { if (last === h && el.firstChild) return; const f = el.contains(document.activeElement) && document.activeElement.dataset.ap; el.innerHTML = h; last = h; if (f) { const b = el.querySelector(`[data-ap="${f}"]`); if (b) b.focus({ preventScroll: true }); } };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  async function loadAudio(p) {
    if (auCheckedFor === p) return;
    auCheckedFor = p; auReady = false;
    try {
      const b = (p === 'fajr' && S().adhanFajr && await X.kv('adhan-fajr').catch(() => null)) || await X.kv('adhan').catch(() => null);
      if (!b) { paint(); return; }
      if (auUrl) URL.revokeObjectURL(auUrl);
      auUrl = URL.createObjectURL(b); au = new Audio(auUrl); au.preload = 'metadata';
      au.addEventListener('timeupdate', paintProg); au.addEventListener('loadedmetadata', paintProg);
      au.addEventListener('ended', paint); auReady = true;
    } catch (e) { auReady = false; }
    paint();
  }
  function paintProg() {
    if (!root || !au) return;
    const bar = root.querySelector('[data-ap-prog] i'), tm = root.querySelector('[data-ap-times]');
    const d = au.duration || 0, c = au.currentTime || 0;
    if (bar) bar.style.width = (d ? Math.min(100, c / d * 100) : 0) + '%';
    if (tm) tm.innerHTML = `<span dir="ltr">${fmt(c)}</span><span dir="ltr">${d ? fmt(d) : ''}</span>`;
  }
  const stopAudio = () => { try { au && au.pause(); } catch (e) {} };

  function paint() {
    const now = simAt ? +simAt : Date.now();
    if (confirmP && now < confirmUntil) return paintConfirm();
    confirmP = '';
    const st = stateAt(now); cur = st;
    const el = ensureRoot();
    if (!st || suppressed(st, now)) { put(el, ''); el.hidden = true; return; }
    el.hidden = false;
    const p = st.p, mins = num(st.mins);
    if (st.phase === 'before') {
      put(el, `<div class="ap-chip" role="status">
        <button type="button" class="ap-chip-main" data-ap="map">${ic('mosque', 18)}<span>${esc(L(`${name(p)} بعد ${mins} د`, `${name(p)} in ${mins} min`))} · ${esc(hm(new Date(st.at)))}</span></button>
        <button type="button" class="ap-x" data-ap="dismiss" aria-label="${esc(L('إخفاء', 'Dismiss'))}">${ic('close', 16)}</button></div>`);
      return;
    }
    const head = st.phase === 'adhan'
      ? `<h2>${esc(both(p))}</h2><p>${esc(L('دخل وقت الأذان', 'Adhan now'))} · ${esc(hm(new Date(st.at)))}</p>`
      : st.phase === 'iqamah'
        ? `<h2>${esc(L(`الإقامة بعد ${mins} د`, `Iqamah in ${mins} min`))}${st.userOff ? '' : ` <small>${esc(L('(تقدير)', '(estimate)'))}</small>`}</h2><p>${esc(both(p))} · ${esc(hm(new Date(st.iqAt)))}</p>`
        : `<h2>${esc(both(p))}</h2><p>${esc(st.nextP ? L(`الصلاة التالية ${name(st.nextP)} بعد ${mins} د`, `Next: ${name(st.nextP)} in ${mins} min`) : L('وقت الصلاة', 'Prayer time'))}</p>`;
    const playing = au && !au.paused;
    const playBtn = st.phase === 'adhan' && !S().masjid
      ? `<button type="button" class="ap-play" data-ap="play" ${auReady ? '' : 'disabled'} aria-label="${esc(auReady ? (playing ? L('إيقاف الأذان', 'Pause adhan') : L('تشغيل الأذان', 'Play adhan')) : L('لا تسجيل أذان مختار بعد', 'No adhan recording chosen yet'))}">${ic(playing ? 'pause' : 'play', 24)}</button>` : '';
    const prog = st.phase === 'adhan' && !S().masjid
      ? (auReady
        ? `<div class="ap-bar" data-ap-prog aria-hidden="true"><i></i></div><div class="ap-times" data-ap-times><span dir="ltr">0:00</span><span></span></div>`
        : `<p class="ap-note">${esc(L('اختر تسجيل الأذان الخاص بك من الإعدادات لتشغيله هنا.', 'Choose your own adhan recording in Settings to play it here.'))} <button type="button" class="ap-link" data-ap="settings">${esc(L('الإعدادات', 'Settings'))}</button></p>`)
      : '';
    const acts = st.phase === 'adhan'
      ? `<button type="button" data-ap="going">${esc(L('أنا ذاهب', "I'm going"))}</button>
         <button type="button" class="main" data-ap="prayed">${esc(L('صليت', 'I prayed'))}</button>
         <button type="button" data-ap="later">${esc(L('لاحقًا', 'Later'))}</button>`
      : st.phase === 'iqamah'
        ? `<button type="button" class="main" data-ap="map">${ic('compass', 16)} ${esc(L('الاتجاهات', 'Directions'))}</button>
           <button type="button" data-ap="prayed">${esc(L('صليت', 'I prayed'))}</button>
           <button type="button" data-ap="later">${esc(L('لاحقًا', 'Later'))}</button>`
        : `<button type="button" class="main" data-ap="prayed">${esc(L('صليت', 'I prayed'))}</button>
           <button type="button" data-ap="later">${esc(L('لاحقًا', 'Later'))}</button>`;
    const ak = st.key + ':' + st.phase, anim = animKey !== ak; animKey = ak;
    const box = h => { put(el, h); if (anim) el.firstElementChild.classList.add('ap-anim'); };
    box(`<section class="ap-pop" data-ap-phase="${st.phase}" role="status" aria-live="polite" aria-label="${esc(both(p))}">
      <div class="ap-row"><img class="ap-art" src="art/m02.webp" alt="" loading="lazy">
        <div class="ap-grow">${head}</div>${playBtn}
        <button type="button" class="ap-x" data-ap="dismiss" aria-label="${esc(L('إخفاء', 'Dismiss'))}">${ic('close', 16)}</button></div>
      ${prog}<div class="ap-acts">${acts}</div></section>`);
    if (st.phase === 'adhan') { loadAudio(p); paintProg(); }
  }
  function paintConfirm() {
    const el = ensureRoot(), p = confirmP; el.hidden = false;
    put(el, `<section class="ap-pop ap-anim" data-ap-phase="done" role="status" aria-live="polite">
      <div class="ap-row"><span class="ap-lant on">${lantern}</span>
        <div class="ap-grow"><h2>${esc(L(`سُجّلت ${name(p)}`, `${name(p)} logged`))}</h2>
        <p>${esc(L('تقبّل الله منك', 'May Allah accept it from you'))}</p></div>
        <button type="button" class="ap-x" data-ap="done" aria-label="${esc(L('إغلاق', 'Close'))}">${ic('close', 16)}</button></div>
      <div class="ap-acts"><button type="button" class="main" data-ap="adhkar">${esc(L('أذكار بعد الصلاة', 'Post-prayer adhkar'))}</button>
      <button type="button" data-ap="done">${esc(L('تم', 'Done'))}</button></div></section>`);
  }
  const confirm = p => { confirmP = p; confirmUntil = (simAt ? +simAt : Date.now()) + 12000; paint(); decorateArc(); };

  /* ---- logging: existing records, user taps only, tap-again undo ---- */
  const HOWS = () => [
    ['jam', L('جماعة', 'In congregation')], ['on', L('في وقتها', 'On time')],
    ['tardy', L('متأخرة', 'Late')], ['qada', L('قضاء لاحقًا', 'Qada later')]];
  const qadaLeft = p => { const q = S().qada || {}; return Math.max(0, (+(q.owe || {})[p] || 0) - (+(q.done || {})[p] || 0)); };
  const qadaTotal = () => F.reduce((n, p) => n + qadaLeft(p), 0);
  /* each prayer carries its own mark (trkHow), so marking another never adds it twice */
  const owe = (p, d) => { const s = S(), q = s.qada = s.qada || {}; q.owe = q.owe || {}; q.done = q.done || {}; q.owe[p] = d > 0 ? (+q.owe[p] || 0) + d : Math.max(+q.done[p] || 0, (+q.owe[p] || 0) + d); };
  function setHow(day, p, how) {
    const s = S();
    if (how === 'qada') {
      /* quiet queue only: not marked prayed; tap again takes it back out */
      const was = howOf(day, p) === 'qada';
      s.qada = s.qada || { owe: {}, done: {} }; s.qada.owe = s.qada.owe || {}; s.qada.done = s.qada.done || {};
      if (was) { owe(p, -1); setHowVal(day, p, ''); }
      else { if (logged(day, p)) unmark(day, p); owe(p, 1); setHowVal(day, p, 'qada'); }
      X.save(); return was ? 'undo' : 'qada';
    }
    if (logged(day, p) && howOf(day, p) === how) { unmark(day, p); setHowVal(day, p, ''); X.save(); return 'undo'; }
    const q = howOf(day, p) === 'qada';
    if (!logged(day, p)) { if (!X.fardMark(day, p)) return 'blocked'; }
    if (q) owe(p, -1); /* it was waiting to be made up, and now it is prayed */
    setHowVal(day, p, how); X.save(); return 'logged';
  }
  function setHowVal(day, p, v) { const s = S(); s.trkHow = s.trkHow || {}; const o = s.trkHow[day] = s.trkHow[day] || {}; if (v) o[p] = v; else delete o[p]; }
  function unmark(day, p) { if (logged(day, p)) X.fardMark(day, p); }

  function weekHTML() {
    const rows = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); const k = dayOf(d), ex = excused(k);
      const cells = F.map(p => {
        const h = howOf(k, p), on = logged(k, p);
        const cls = ex ? 'rest' : on ? 'on h-' + (h || 'x') : h === 'qada' ? 'qada' : '';
        return `<span class="ap-wl ${cls}" role="img" title="${esc(name(p))}" aria-label="${esc(name(p) + (ex ? ' · ' + L('راحة', 'rest') : on ? ' · ' + L('صُلّيت', 'prayed') : ''))}">${lantern}</span>`;
      }).join('');
      rows.push(`<div class="ap-wrow"><span class="ap-wday">${esc(d.toLocaleDateString(X.LOC ? X.LOC() : undefined, { weekday: 'short' }))}</span><span class="ap-wcells">${cells}</span>${ex ? `<span class="ap-wrest">${esc(L('راحة', 'Rest'))}</span>` : ''}</div>`);
    }
    const qt = qadaTotal();
    return `<div class="ap-week" data-ap-week><b>${esc(L('أسبوعك', 'Your week'))}</b>${rows.join('')}
      ${qt ? `<button type="button" class="ap-rowbtn" data-ap-sheet="qada"><span>${esc(L('قضاء بهدوء', 'Qada, quietly'))}</span><b>${num(qt)}</b></button>` : ''}</div>`;
  }

  function logSheet(p, day) {
    day = day || dayOf(new Date());
    const draw = () => {
      const h = howOf(day, p), on = logged(day, p), ex = excused(day);
      const sunnah = (X.RWT ? X.RWT(p, new Date(day + 'T12:00:00')) : []).map(([w, n]) => {
        const id = p + w, lit = !!((S().rwt || {})[day] || {})[id];
        return `<button type="button" class="ap-rowbtn ${lit ? 'sel' : ''}" data-ap-sheet="sunnah" data-id="${id}" aria-pressed="${lit}"><span>${esc(X.rwT ? X.rwT(p, w, n, new Date(day + 'T12:00:00')) : L('سنة', 'Sunnah'))}</span><b>${lit ? '✓' : '+'}</b></button>`;
      }).join('');
      const witrOn = !!((S().nafl || {})[day] || {}).witr;
      const witr = p === 'isha'
        ? `<button type="button" class="ap-rowbtn ${witrOn ? 'sel' : ''}" data-ap-sheet="witr" aria-pressed="${witrOn}"><span>${esc(L('الوتر', 'Witr'))}</span><b>${witrOn ? '✓' : '+'}</b></button>` : '';
      return `<div class="ap-sheet" data-ap-sheet-root>
        <p class="ap-note" style="text-align:center">${esc(L('كيف أديتها؟ لمسة واحدة — ولمسها ثانية يلغيها.', 'How did you pray it? One tap — tap again to undo.'))}</p>
        <div class="ap-opts">${HOWS().map(([v, label]) => {
          const sel = v === 'qada' ? h === 'qada' : (on && h === v);
          return `<button type="button" class="${sel ? 'sel' : ''}" data-ap-sheet="how" data-how="${v}" aria-pressed="${sel}"><span class="ap-lant ${sel ? 'on h-' + v : ''}">${lantern}</span>${esc(label)}</button>`;
        }).join('')}</div>
        ${sunnah}${witr}
        <button type="button" class="ap-rowbtn ${ex ? 'sel' : ''}" data-ap-sheet="rest" aria-pressed="${ex}"><span>${esc(L('يوم راحة / عذر', 'Rest / excuse day'))}</span><b>${ex ? '✓' : '+'}</b></button>
        ${weekHTML()}
        <button type="button" class="ap-cta" data-ap-sheet="close">${esc(L('تم', 'Done'))}</button></div>`;
    };
    document.body.classList.add('ap-sheet-open');
    const w = X.sheet(both(p), draw(), () => document.body.classList.remove('ap-sheet-open'));
    let acted = '';
    w.addEventListener('click', e => {
      const b = e.target.closest('[data-ap-sheet]'); if (!b) return;
      const a = b.dataset.apSheet, s = S();
      if (a === 'close') { w.close(); if (acted === 'logged') confirm(p); else paint(); decorateArc(); return; }
      if (a === 'qada') { w.close(); X.go('qadasalah'); return; }
      if (a === 'how') { const r = setHow(day, p, b.dataset.how); if (r !== 'blocked') acted = r === 'logged' ? 'logged' : ''; }
      else if (a === 'sunnah') { const id = b.dataset.id; X.rwSet(day, id, !(((s.rwt || {})[day] || {})[id])); }
      else if (a === 'witr') { s.nafl = s.nafl || {}; const o = s.nafl[day] = s.nafl[day] || {}; o.witr = o.witr ? 0 : 1; X.save(); }
      else if (a === 'rest') { s.exc = s.exc || {}; if (s.exc[day]) delete s.exc[day]; else s.exc[day] = 1; X.save(); }
      const body = w.querySelector('[data-b]'); if (body) body.innerHTML = draw();
      decorateArc();
    });
    return w;
  }

  /* ---- Today lantern arc: brightness reflects how it was prayed (existing arc, decorated) ---- */
  function decorateArc() {
    const k = dayOf(new Date());
    document.querySelectorAll('#app [data-qp]').forEach(b => {
      const p = b.dataset.qp, h = howOf(k, p);
      if (logged(k, p)) b.setAttribute('data-ap-how', h || 'x'); else b.removeAttribute('data-ap-how');
    });
  }

  /* ---- week lantern rows on the existing My-prayers page (additive card) ---- */
  if (X.SCREENS.tracker && !X.SCREENS.tracker._apWrapped) {
    const orig = X.SCREENS.tracker;
    const wrapped = (el, p) => { orig(el, p);
      if (!el.querySelector('[data-ap-week-card]')) {
        const card = document.createElement('div'); card.className = 'card ap-weekcard';
        card.setAttribute('data-ap-week-card', ''); card.innerHTML = weekHTML();
        card.addEventListener('click', e => { if (e.target.closest('[data-ap-sheet="qada"]')) X.go('qadasalah'); });
        el.appendChild(card);
      } };
    wrapped._apWrapped = true; X.SCREENS.tracker = wrapped;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#adhan-pop [data-ap]'); if (!b) return;
    const a = b.dataset.ap, st = cur, s = S();
    if (a === 'dismiss' && st) { s.apDismiss = st.key; X.save(); stopAudio(); paint(); }
    else if (a === 'later' && st) { s.apSnooze = { key: st.key, until: Date.now() + 10 * 6e4 }; X.save(); stopAudio(); paint(); }
    else if (a === 'going' && st) { s.apGoing = st.key; X.save(); paint(); }
    else if (a === 'map') { stopAudio(); X.go('nearm'); }
    else if (a === 'settings') { X.go('salah', { t: 'alerts' }); }
    else if (a === 'prayed' && st) { stopAudio(); logSheet(st.p, st.day); }
    else if (a === 'play') { if (!au) return; if (au.paused) { const o = X.ADHAN_AU; if (o && o !== au) o.pause(); au.volume = Math.min(1, Math.max(.05, (S().adhanVol ?? 80) / 100)); au.play().catch(() => {}); } else au.pause(); setTimeout(paint, 60); }
    else if (a === 'adhkar') { const p = confirmP; confirmP = ''; paint();
      if (window.ATHAR_QUIET && ATHAR_QUIET.adhkarFlow) ATHAR_QUIET.adhkarFlow(p); else X.go('adhkar', { c: 26 }); }
    else if (a === 'done') { confirmP = ''; paint(); }
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) paint(); });
  setInterval(() => { if (!simAt) { paint(); decorateArc(); } }, 20000);
  paint(); decorateArc();

  window.ATHAR_ADHAN_POP = { stateAt, paint, logSheet, weekHTML, setHow, qadaTotal,
    simulate: at => { simAt = at ? new Date(at) : null; paint(); return stateAt(simAt || new Date()); },
    current: () => cur };
};
boot();
})();
