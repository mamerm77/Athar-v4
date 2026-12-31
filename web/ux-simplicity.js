/* ATHAR UX Simplicity Layer:
   1) Time-aware daily worship strip on Today (Morning/Evening Adhkar, Friday Al-Kahf, Nightly Al-Mulk/Sleep + 1-tap Continue Qur'an)
   2) One-time dismissible micro-hint on minimal Tasbih/Adhkar ("Tap anywhere to count · ☰ for Adhkar & settings")
   Zero changes to SANAD, sacred Qur'an text, or counts. Uses Standard Scale tokens and >=44px touch targets. */
(() => { 'use strict';
const KEY_HINT = 'athar-ux-tasbih-hint-v1';
const KEY_DISM = 'athar-ux-today-nudge-day';

const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !X.L) return setTimeout(boot, 250);
  const { L, esc } = X, S = () => X.S;

  const css = document.createElement('style');
  css.id = 'ux-simplicity-css';
  css.textContent = `
.uxs-card{display:flex;align-items:center;gap:10px;padding:12px 14px;margin:10px 0 12px;border-radius:18px;background:var(--cardSolid,var(--card));border:1px solid var(--line);box-shadow:0 4px 14px rgba(4,8,24,.12)}
.uxs-body{flex:1;min-width:0;display:grid;gap:2px}
.uxs-ey{font-size:var(--fs-meta,0.6875rem);color:var(--accent);font-weight:600;line-height:1.3}
.uxs-ti{font-size:var(--fs-title,0.9375rem);color:var(--ink);font-weight:600;line-height:1.35}
.uxs-sub{font-size:var(--fs-body,0.875rem);color:var(--ink2);line-height:1.4}
.uxs-acts{display:flex;align-items:center;gap:6px;flex:none}
.uxs-btn{min-height:44px;padding:0 14px;border-radius:99px;border:0;background:var(--accent);color:var(--accentInk,#111);font:600 var(--fs-body,0.875rem)/1 inherit;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.uxs-btn.s2{background:color-mix(in srgb,var(--ink) 10%,transparent);color:var(--ink)}
.uxs-x{min-width:44px;min-height:44px;border-radius:50%;border:0;background:transparent;color:var(--ink2);font-size:18px;cursor:pointer;touch-action:manipulation;display:grid;place-items:center}
.uxs-btn:focus-visible,.uxs-x:focus-visible,.uxs-hint button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.uxs-hint{position:fixed;left:50%;transform:translateX(-50%);bottom:max(76px,calc(env(safe-area-inset-bottom) + 64px));z-index:80;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 14px;border-radius:99px;background:rgba(12,18,32,.88);color:#fff;font-size:var(--fs-label,0.75rem);line-height:1.35;box-shadow:0 6px 20px rgba(0,0,0,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);max-width:calc(100vw - 24px)}
.uxs-hint button{all:unset;cursor:pointer;min-width:36px;min-height:36px;display:grid;place-items:center;border-radius:50%;color:#fff;font-weight:700;touch-action:manipulation}
`;
  if (!document.getElementById('ux-simplicity-css')) document.head.appendChild(css);

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function momentCardData() {
    const now = new Date(), h = now.getHours(), isFri = now.getDay() === 5;
    if (isFri && h >= 5 && h < 18) {
      return {
        ey: L('سنة الجمعة', 'Friday Sunnah'),
        ti: L('سورة الكهف والصلاة على النبي ﷺ', 'Surah Al-Kahf & Salawat'),
        sub: L('نورٌ ما بين الجمعتين · افتحها بضغطة واحدة', 'Light between two Fridays · 1 tap to read'),
        route: 'reader',
        param: '{"s":18,"v":1}',
        cta: L('اقرأ الكهف', 'Read Kahf')
      };
    }
    if (h >= 4 && h < 12) {
      return {
        ey: L('ورد الصباح', 'Morning Rhythm'),
        ti: L('أذكار الصباح', 'Morning Adhkar'),
        sub: L('ابدأ يومك بحصن المسلم والتسبيح الهادئ', 'Start your morning with calm remembrance'),
        route: 'adhkar',
        param: '',
        cta: L('افتح الأذكار', 'Open Adhkar')
      };
    }
    if (h >= 15 && h < 20) {
      return {
        ey: L('ورد المساء', 'Evening Rhythm'),
        ti: L('أذكار المساء', 'Evening Adhkar'),
        sub: L('سكينة المساء بضغطة واحدة', 'Calm evening remembrance in one tap'),
        route: 'adhkar',
        param: '',
        cta: L('افتح الأذكار', 'Open Adhkar')
      };
    }
    if (h >= 20 || h < 4) {
      return {
        ey: L('قبل النوم', 'Before Sleep'),
        ti: L('سورة الملك وأذكار النوم', 'Surah Al-Mulk & Sleep Adhkar'),
        sub: L('اختم يومك بسورة الملك والوتر', 'Close your day with Al-Mulk and Witr'),
        route: 'reader',
        param: '{"s":67,"v":1}',
        cta: L('اقرأ الملك', 'Read Mulk')
      };
    }
    return {
      ey: L('وردك اليومي', 'Daily Qur’an'),
      ti: L('أكمل قراءة القرآن', 'Continue Reading Qur’an'),
      sub: L('عد مباشرةً إلى آخر موضع توقفت عنده', 'Jump straight back to where you left off'),
      route: 'quran',
      param: '',
      cta: L('أكمل', 'Continue')
    };
  }

  function injectTodayMoment(el) {
    try {
      if (localStorage.getItem(KEY_DISM) === todayKey()) return;
    } catch (e) {}
    const scr = el && el.querySelector('.scr');
    if (!scr || scr.querySelector('[data-uxs-moment]')) return;
    const m = momentCardData();
    const html = `<section class="uxs-card" data-uxs-moment aria-label="${esc(m.ey)}">
      <div class="uxs-body">
        <span class="uxs-ey">${esc(m.ey)}</span>
        <span class="uxs-ti">${esc(m.ti)}</span>
        <span class="uxs-sub">${esc(m.sub)}</span>
      </div>
      <div class="uxs-acts">
        <button type="button" class="uxs-btn" data-goto="${esc(m.route)}"${m.param ? ` data-p='${m.param}'` : ''}>${esc(m.cta)}</button>
        <button type="button" class="uxs-x" data-uxs-dismiss aria-label="${esc(L('إخفاء اليوم', 'Dismiss for today'))}">×</button>
      </div>
    </section>`;
    const anchor = scr.querySelector('.tmore') || scr.querySelector('[data-quick-cards]') || scr.querySelector('.hero');
    if (anchor && anchor.classList.contains('hero')) anchor.insertAdjacentHTML('afterend', html);
    else if (anchor) anchor.insertAdjacentHTML('beforebegin', html);
    else scr.insertAdjacentHTML('afterbegin', html);
  }

  const origToday = X.SCREENS.today;
  if (typeof origToday === 'function') {
    X.SCREENS.today = (el, p) => {
      const res = origToday(el, p);
      try { injectTodayMoment(el); } catch (e) {}
      return res;
    };
  }

  const TASBIH_ROUTES = new Set(['dhikr', 'tasbih', 'athar', 'adhkar', 'gbeads', 'salawat', 'azkarset']);
  function checkTasbihHint() {
    const old = document.querySelector('[data-uxs-hint]');
    const r = (X.cur || {}).r || (location.hash || '').replace(/^#/, '').split('/')[0];
    if (!TASBIH_ROUTES.has(r)) { if (old) old.remove(); return; }
    try { if (localStorage.getItem(KEY_HINT) === '1') return; } catch (e) {}
    if (old) return;
    const div = document.createElement('div');
    div.className = 'uxs-hint';
    div.setAttribute('data-uxs-hint', '1');
    div.setAttribute('role', 'status');
    div.innerHTML = `<span>${esc(L('المس أي مكان للتسبيح · ☰ للأذكار والإعدادات', 'Tap anywhere to count · ☰ for Adhkar & settings'))}</span><button type="button" data-uxs-hint-close aria-label="${esc(L('حسناً', 'Got it'))}">✕</button>`;
    document.body.appendChild(div);
  }

  document.addEventListener('click', e => {
    if (!e.target || !e.target.closest) return;
    const d = e.target.closest('[data-uxs-dismiss]');
    if (d) {
      const c = d.closest('[data-uxs-moment]');
      if (c) c.remove();
      try { localStorage.setItem(KEY_DISM, todayKey()); } catch (err) {}
      return;
    }
    const hc = e.target.closest('[data-uxs-hint-close]');
    if (hc) {
      const h = hc.closest('[data-uxs-hint]');
      if (h) h.remove();
      try { localStorage.setItem(KEY_HINT, '1'); } catch (err) {}
    }
  });

  window.addEventListener('hashchange', () => setTimeout(checkTasbihHint, 120));
  setTimeout(checkTasbihHint, 350);
};
boot();
})();
