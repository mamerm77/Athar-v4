/* ATHAR Today State Map (مخطط الحال) — fixed spatial presentation reusing existing Today state & routes.
   No Qur'an/Hisn/hadith data change; no SANAD change; no streak/coins/%/shame on Today. */
(() => {
  'use strict';

  const boot = () => {
    const X = window.__AX;
    if (!X || !X.SCREENS || !X.SCREENS.today || !document.getElementById('app')) {
      return setTimeout(boot, 120);
    }

    const { L, esc, T } = X;
    const S = () => X.S;
    const FARD = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

    /* Western numerals for times (0-9) even in Arabic */
    const westTime = d => {
      if (!d) return '--:--';
      const dt = d instanceof Date ? d : new Date(d);
      if (isNaN(dt.getTime())) return '--:--';
      return String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
    };

    const westCd = target => {
      if (!target) return '--:--:--';
      const ms = Math.max(0, +new Date(target) - Date.now());
      const tot = Math.floor(ms / 1000);
      const h = Math.floor(tot / 3600);
      const m = Math.floor((tot % 3600) / 60);
      const s = tot % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const pName = p => (p === 'dhuhr' && new Date().getDay() === 5 ? L('الجمعة', 'Jumuʿah') : T(p));

    const stateLabel = st => ({
      done: L('تمّ', 'Done'),
      now: L('الآن', 'Now'),
      next: L('التالي', 'Next'),
      later: L('لاحقًا', 'Later'),
      partial: L('بدأ', 'Begun'),
      past: L('فات وقته', 'Unmarked'),
      rest: L('راحة', 'Rest')
    }[st] || '');

    const stateGlyph = st => ({
      done: '✓',
      now: '✦',
      next: '○',
      later: '',
      partial: '◐',
      past: '·',
      rest: ''
    }[st] || '');

    /* Compute duty states from existing app state (S.trk, pstate, S.adDay, S.tasDay, S.kh, S.pos, etc.) */
    const buildModel = () => {
      const now = new Date();
      const h = now.getHours();
      const isFri = now.getDay() === 5;
      const st = X.pstate ? X.pstate() : null;
      const tm = st && st.L ? Object.fromEntries(st.L) : {};
      const dk = X.dayKey ? X.dayKey() : '';
      const trk = (S().trk && S().trk[dk]) || {};
      const curKey = st && st.cur ? st.cur[0] : '';
      const nextKey = st && st.next && !st.nextDay ? st.next[0] : (st && st.next ? st.next[0] : '');
      const isNight = curKey === 'isha' || h >= 20 || h < 4;

      const prayerState = p => {
        if (trk[p]) return 'done';
        if (curKey === p) return 'now';
        if (nextKey === p && !(st && st.nextDay)) return 'next';
        const pt = tm[p] ? +new Date(tm[p]) : 0;
        if (pt && pt < Date.now()) return 'past';
        return 'later';
      };

      const adDone = (S().adDay && S().adDay[dk]) || 0;
      const tasDone = (S().tasDay && S().tasDay[dk]) || 0;
      const hasKhatmah = !!(S().kh && S().kh.on);
      const hasPos = !!(S().pos && S().pos.s);
      const naflObj = (S().nafl && S().nafl[dk]) || {};
      const rwtObj = (S().rwt && S().rwt[dk]) || {};
      const sunnahCount = Object.values(naflObj).filter(Boolean).length + Object.values(rwtObj).filter(Boolean).length;

      const isMorning = tm.fajr && tm.dhuhr && now >= new Date(tm.fajr) && now < new Date(tm.dhuhr);
      const isEvening = tm.asr && tm.maghrib && now >= new Date(tm.asr) && now < new Date(+new Date(tm.maghrib) + 36e5);
      const isSleep = h >= 21 || h < 3;

      const prayers = FARD.map(p => ({
        id: p,
        kind: 'prayer',
        label: pName(p),
        time: westTime(tm[p]),
        state: prayerState(p),
        icon: { fajr: 'fajrmap', dhuhr: 'daytimes', asr: 'prayers', maghrib: 'mosques', isha: 'nafl' }[p]
      }));

      const satellites = [
        { id: 'morning-adhkar', pos: 'morn', label: L('أذكار الصباح', 'Morning adhkar'), icon: 'lantern', state: isMorning ? (adDone ? 'partial' : 'now') : (h < 12 ? 'next' : 'later'), route: 'adhkar', params: { c: 0, tod: 'm' } },
        { id: 'evening-adhkar', pos: 'eve', label: L('أذكار المساء', 'Evening adhkar'), icon: 'adhkar', state: isEvening ? (adDone ? 'partial' : 'now') : (h < 18 ? 'later' : 'later'), route: 'adhkar', params: { c: 0, tod: 'e' } },
        { id: 'post-prayer-adhkar', label: L('بعد الصلاة', 'After prayer'), icon: 'rugbeads', state: adDone ? 'partial' : 'later', route: 'adhkar', params: { c: 26 } },
        { id: 'sleep-adhkar', label: L('أذكار النوم', 'Sleep adhkar'), icon: 'pillow', state: isSleep ? 'now' : 'later', route: 'adhkar', params: { c: 1 } },
        { id: 'wird', label: L('الورد', 'Wird'), icon: 'printed', state: hasPos ? 'partial' : 'later', route: 'printed', params: {} },
        { id: 'khatmah', label: L('الختمة', 'Khatmah'), icon: 'khatmah', state: hasKhatmah ? 'partial' : 'later', route: 'khatmah', params: {} },
        { id: 'hifz', label: L('الحفظ', 'Hifz'), icon: 'hifzstudio', state: 'later', route: 'hifzstudio', params: {} },
        { id: 'ayah', label: L('آية اليوم', 'Ayah'), icon: 'inspire', state: 'later', route: 'reader', params: { s: 1, v: 1 } },
        { id: 'tasbih', label: L('التسبيح', 'Tasbih'), icon: 'tasbih', state: tasDone ? 'partial' : 'later', route: 'tasbih', params: {} },
        { id: 'sunnah', label: L('السنن', 'Sunnah'), icon: 'sunnahs', state: sunnahCount ? 'partial' : 'later', route: 'nafl', params: {} },
        { id: 'qada', label: L('القضاء', 'Qada'), icon: 'qadasalah', state: 'later', route: 'qadasalah', params: {} },
        { id: 'kahf', label: L('الكهف', 'Al-Kahf'), icon: 'qpage', state: isFri ? 'now' : 'later', emph: isFri, route: 'reader', params: { s: 18, v: 1 } },
        { id: 'mulk', label: L('الملك', 'Al-Mulk'), icon: 'majeed', state: isNight ? 'now' : 'later', emph: isNight, route: 'reader', params: { s: 67, v: 1 } }
      ];

      /* Determine Centre: "now / rest" */
      let nowDuty = null;
      const activePrayer = prayers.find(p => p.state === 'now');
      if (activePrayer) {
        nowDuty = { id: activePrayer.id, label: activePrayer.label, action: () => markPrayer(activePrayer.id) };
      } else if (isFri) {
        nowDuty = { id: 'kahf', label: L('سورة الكهف', 'Surah Al-Kahf'), action: () => X.go('reader', { s: 18, v: 1 }) };
      } else if (isNight) {
        nowDuty = { id: 'mulk', label: L('سورة الملك', 'Surah Al-Mulk'), action: () => X.go('reader', { s: 67, v: 1 }) };
      } else if (isMorning) {
        nowDuty = { id: 'morning-adhkar', label: L('أذكار الصباح', 'Morning adhkar'), action: () => X.go('adhkar', { c: 0, tod: 'm' }) };
      } else if (isEvening) {
        nowDuty = { id: 'evening-adhkar', label: L('أذكار المساء', 'Evening adhkar'), action: () => X.go('adhkar', { c: 0, tod: 'e' }) };
      } else {
        nowDuty = { id: 'rest', label: L('راحة', 'Rest'), action: () => X.go('tracker', {}) };
      }

      const nextPrayerId = st && st.next ? st.next[0] : '';
      const nextPrayerName = nextPrayerId ? pName(nextPrayerId) + (st && st.nextDay ? L(' غدًا', ' tomorrow') : '') : '';
      const nextTime = st && st.next ? st.next[1] : null;

      return { now, prayers, satellites, nowDuty, nextPrayerId, nextPrayerName, nextTime };
    };

    const markPrayer = p => {
      if (window.ATHAR_QUIET && typeof window.ATHAR_QUIET.mark === 'function') {
        window.ATHAR_QUIET.mark(p);
      } else if (X.fardMark) {
        X.fardMark(X.dayKey(), p);
      }
      if (X.cur && X.cur.r === 'daymap') {
        const sc = document.querySelector('#app [data-tsm-in]');
        if (sc && sc.firstChild) mount(sc, true);
      }
    };

    /* every button is the artwork itself: a scene, a 3D object, the name written on it (the .qh-tile look of the whole app) */
    const SCENE = { fajr: 'mount-dawn', 'morning-adhkar': 'garden-dawn', dhuhr: 'city-blue', asr: 'hall-amber', maghrib: 'sea-coral', isha: 'city-night', 'evening-adhkar': 'niche-plum' };
    const scene = (id, icon) => { if (SCENE[id]) return SCENE[id]; const k = window.ATHAR_PT ? window.ATHAR_PT.look(icon) : ['garden', 'dawn']; return k[0] + '-' + k[1]; };
    const pic = d => `<img class="qh-scene" src="art/scene/${scene(d.id, d.icon)}.webp" alt="" decoding="async"><img class="qh-obj" src="art/obj/${d.icon}.webp" alt="" decoding="async">`;
    const mark = st => (stateGlyph(st) ? `<span class="tsm-mark" aria-hidden="true">${stateGlyph(st)}</span>` : '');

    const renderPrayerBtn = (p, posCls) => {
      const aria = `${p.label} · ${p.time} · ${stateLabel(p.state)}`;
      return `<button type="button" class="qh-tile tsm-node tsm-prayer ${posCls}" data-duty="${p.id}" data-duty-state="${p.state}" aria-pressed="${p.state === 'done'}" aria-label="${esc(aria)}">
        ${pic(p)}${mark(p.state)}
        <span class="qh-name">${esc(p.label)}<small dir="ltr">${esc(p.time)}</small></span>
      </button>`;
    };

    const renderSatBtn = (d, extraCls) => {
      const aria = `${d.label} · ${stateLabel(d.state)}`;
      return `<button type="button" class="qh-tile tsm-node tsm-sat ${extraCls || ''} ${d.emph ? 'tsm-sat-emph' : ''}" data-duty="${d.id}" data-duty-state="${d.state}" data-goto="${d.route}" data-p='${esc(JSON.stringify(d.params || {}))}' aria-label="${esc(aria)}">
        ${pic(d)}${mark(d.state)}
        <span class="qh-name">${esc(d.label)}</span>
      </button>`;
    };

    const renderList = m => {
      const rows = [
        ...m.prayers.map(p => `<button type="button" class="tsm-lrow" style="--sc:url(art/scene/${scene(p.id, p.icon)}.webp)" data-duty="${p.id}" data-duty-state="${p.state}" aria-pressed="${p.state === 'done'}" aria-label="${esc(p.label + ' · ' + p.time + ' · ' + stateLabel(p.state))}">
          <span class="tsm-lrow-l"><img class="tsm-ico" src="art/obj/${p.icon}.webp" alt="" width="34" height="34" decoding="async"><b>${esc(p.label)}</b></span>
          <span class="tsm-lrow-r"><span dir="ltr">${esc(p.time)}</span><span>${esc(stateLabel(p.state))}</span><span aria-hidden="true">${stateGlyph(p.state)}</span></span>
        </button>`),
        ...m.satellites.map(d => `<button type="button" class="tsm-lrow" style="--sc:url(art/scene/${scene(d.id, d.icon)}.webp)" data-duty="${d.id}" data-duty-state="${d.state}" data-goto="${d.route}" data-p='${esc(JSON.stringify(d.params || {}))}' aria-label="${esc(d.label + ' · ' + stateLabel(d.state))}">
          <span class="tsm-lrow-l"><img class="tsm-ico" src="art/obj/${d.icon}.webp" alt="" width="34" height="34" decoding="async"><b>${esc(d.label)}</b></span>
          <span class="tsm-lrow-r"><span>${esc(stateLabel(d.state))}</span><span aria-hidden="true">${stateGlyph(d.state)}</span></span>
        </button>`)
      ];
      return `<div class="tsm-list" data-today-list aria-label="${esc(L('قائمة واجبات اليوم', 'Today’s duties list'))}">${rows.join('')}</div>`;
    };

    let cdTimer = null;

    /* The living scene is the main page (owner, 2027-01-02). The map has its own page; an artwork door right under the scene opens it. */
    const place = screen => {
      if (!screen || screen.querySelector(':scope > [data-tsm-door]')) return;
      const m = buildModel(), d = [...m.prayers, ...m.satellites].find(x => x.id === m.nowDuty.id) || { id: 'rest', icon: 'calm' };
      const door = document.createElement('button');
      door.type = 'button'; door.className = 'qh-tile tsm-door'; door.setAttribute('data-tsm-door', ''); door.dataset.goto = 'daymap';
      const sub = L('الآن: ', 'Now: ') + m.nowDuty.label;
      door.setAttribute('aria-label', L('مخطط الحال', 'Today map') + ' · ' + sub);
      door.innerHTML = `${pic(d)}<span class="qh-name">${esc(L('مخطط الحال', 'Today map'))}<small>${esc(sub)}</small></span>`;
      const hero = screen.querySelector(':scope > .hero');
      if (hero) hero.after(door); else screen.prepend(door);
    };
    X.SCREENS.daymap = el => {
      el.innerHTML = `<div class="scr tsm-page">${X.title(L('مخطط الحال', 'Today map'))}<div data-tsm-in></div></div>`;
      mount(el.querySelector('[data-tsm-in]'), true);
    };

    const mount = (sc, force) => {
      if (!sc) return;
      const existing = sc.querySelector(':scope > [data-tsm-root]');
      if (existing && !force) return;
      if (existing) existing.remove();

      const m = buildModel();
      const mode = S().todayViewMode === 'list' ? 'list' : 'map';
      const dayStr = m.now.toLocaleDateString(S().lang === 'ar' ? 'ar-SA' : 'en-US', { weekday: 'long', day: 'numeric', month: 'short' });
      const hijriEl = document.querySelector('#app [data-hijri]');
      const hijriStr = X.hstr ? X.hstr(m.now) : hijriEl ? hijriEl.textContent : '';

      const byId = id => m.prayers.find(p => p.id === id) || m.satellites.find(s => s.id === id);
      const morn = byId('morning-adhkar');
      const eve = byId('evening-adhkar');
      const shelfSats = m.satellites.filter(s => s.id !== 'morning-adhkar' && s.id !== 'evening-adhkar');

      const centreHTML = `<button type="button" class="tsm-centre tsm-pos-centre" data-today-centre data-now-duty="${esc(m.nowDuty.id)}" data-next-prayer="${esc(m.nextPrayerId)}" aria-label="${esc(m.nowDuty.label + (m.nextPrayerName ? ' · ' + L('القادمة: ', 'Next: ') + m.nextPrayerName : ''))}">
        ${pic(byId(m.nowDuty.id) || { id: 'rest', icon: 'calm' })}
        <span class="tsm-c-in"><span class="tsm-c-ey">${m.nowDuty.id === 'rest' ? L('الحال الآن', 'Now') : L('الآن', 'Now')}</span>
        <span class="tsm-c-title">${esc(m.nowDuty.label)}</span>
        <span class="tsm-c-cd" data-tsm-cd dir="ltr">${esc(westCd(m.nextTime))}</span>
        <span class="tsm-c-sub">${m.nextPrayerName ? esc(L('التالي: ', 'Next: ') + m.nextPrayerName + ' · ' + westTime(m.nextTime)) : ''}</span></span>
      </button>`;

      const mapHTML = `<div class="tsm-plan" data-today-map="state-map" aria-label="${esc(L('مخطط الحال', 'Today State Map'))}">
        <div class="tsm-ring">
          ${renderPrayerBtn(byId('fajr'), 'tsm-pos-fajr')}
          ${renderSatBtn(morn, 'tsm-pos-morn')}
          ${renderPrayerBtn(byId('dhuhr'), 'tsm-pos-dhuhr')}
          ${centreHTML}
          ${renderPrayerBtn(byId('asr'), 'tsm-pos-asr')}
          ${renderPrayerBtn(byId('isha'), 'tsm-pos-isha')}
          ${renderSatBtn(eve, 'tsm-pos-eve')}
          ${renderPrayerBtn(byId('maghrib'), 'tsm-pos-maghrib')}
        </div>
        <div class="tsm-sats">${shelfSats.map(d => renderSatBtn(d)).join('')}</div>
      </div>`;

      const root = document.createElement('section');
      root.className = 'tsm-wrap';
      root.setAttribute('data-tsm-root', '1');
      root.innerHTML = `<header class="tsm-head">
          <div class="tsm-date">
            <span class="tsm-day">${esc(dayStr)}</span>
            ${hijriStr ? `<span class="tsm-hijri">${esc(hijriStr)}</span>` : ''}
          </div>
          <div class="tsm-hacts">
            <button type="button" class="tsm-hbtn" data-duty="near-masjid" data-duty-state="later" data-goto="nearm" aria-label="${esc(L('المساجد القريبة', 'Mosques near me'))}">
              <img src="icons3d/icon-masjid.webp" alt="" width="24" height="24" decoding="async">
              <span>${L('المساجد', 'Masjid')}</span>
            </button>
            <button type="button" class="tsm-hbtn" data-today-mode-toggle aria-pressed="${mode === 'list'}" aria-label="${esc(mode === 'list' ? L('عرض المخطط', 'Switch to map view') : L('عرض القائمة', 'Switch to list view'))}">
              ${mode === 'list' ? '<img src="art/obj/explore.webp" alt="" width="24" height="24" decoding="async">' : '<span aria-hidden="true">☰</span>'}
              <span>${mode === 'list' ? L('المخطط', 'Map') : L('القائمة', 'List')}</span>
            </button>
            <button type="button" class="tsm-hbtn" data-lgbtn aria-haspopup="dialog" aria-label="${esc(L('تغيير اللغة', 'Change language'))}"><img src="icons3d/icon-language.webp" alt="" width="26" height="26" decoding="async"></button>
            <button type="button" class="tsm-hbtn" data-goto="settings" aria-label="${esc(T('settings'))}"><img src="art/obj/settings.webp" alt="" width="26" height="26" decoding="async"></button>
          </div>
        </header>
        ${mode === 'list' ? renderList(m) : mapHTML}`;

      sc.insertBefore(root, sc.firstChild);

      /* Listeners on the part we drew (never on #app) */
      root.addEventListener('click', e => {
        const tog = e.target.closest('[data-today-mode-toggle]');
        if (tog) {
          S().todayViewMode = S().todayViewMode === 'list' ? 'map' : 'list';
          X.save();
          mount(sc, true);
          return;
        }
        const ctr = e.target.closest('[data-today-centre]');
        if (ctr) {
          m.nowDuty.action();
          return;
        }
        const pr = e.target.closest('[data-duty]');
        if (pr && FARD.includes(pr.dataset.duty)) {
          e.stopPropagation();
          markPrayer(pr.dataset.duty);
        }
      });

      if (cdTimer) clearInterval(cdTimer);
      cdTimer = setInterval(() => {
        const elCd = root.querySelector('[data-tsm-cd]');
        if (!elCd || !elCd.isConnected) {
          clearInterval(cdTimer);
          cdTimer = null;
          return;
        }
        elCd.textContent = westCd(m.nextTime);
      }, 1000);
    };

    const wrapToday = () => {
      const orig = X.SCREENS.today;
      X.SCREENS.today = (el, p) => {
        const r = orig(el, p);
        try {
          const sc = el.querySelector('.scr');
          place(sc);
        } catch (e) {
          console.warn('today-state-map', e);
        }
        return r;
      };
      if (X.cur && X.cur.r === 'today') {
        const sc = document.querySelector('#app > .scr');
        place(sc);
      }
    };

    /* Wait until quiet.js has wrapped SCREENS.today so we sit cleanly on top */
    const waitQuiet = n => (window.ATHAR_QUIET || n > 30 ? wrapToday() : setTimeout(() => waitQuiet(n + 1), 80));
    waitQuiet(0);
  };

  boot();
})();
