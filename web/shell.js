/* ATHAR shell: what every page shares, whatever file draws it. Page name in the browser tab, the address of the open tab,
   chosen chips that say they are chosen, cards that open from the keyboard, and the SANAD ball stepping back while the page scrolls. */
(() => { 'use strict';
const boot = () => { const X = window.__AX, M = window.ATHAR_MAP, app = document.getElementById('app'); if (!X || !X.SCREENS || !M || !window.ATHAR_HUB || !app) return setTimeout(boot, 160);
  const brand = () => X.S.lang === 'ar' ? 'أثر' : 'ATHAR';
  const title = () => { const r = X.cur.r, h = [...app.querySelectorAll('.title h1,h1')].find(x => x.textContent.trim() && !/^(ATHAR|أثر)( \||$)/.test(x.textContent.trim())), n = window.ATHAR_HUB.all().get(r); const t = (h && h.textContent.trim()) || (n && n[1]) || ''; const v = t && t !== brand() ? t.slice(0, 60) + ' · ' + brand() : brand(); if (document.title !== v) document.title = v; };
  /* a tab changed inside its page: the address follows, without a new step in the history */
  const addr = () => { const { r, p } = X.cur; if (!M.URLP[r]) return; const want = '#' + encodeURIComponent(r) + M.path(r, p); if (location.hash !== want) try { history.replaceState(history.state, '', want); } catch (e) {} };
  const SET = '.chip,.seg button,.dh-switch button,.ut-toggle button';
  const say = () => { app.querySelectorAll(SET).forEach(b => { if (b.tagName !== 'BUTTON') return; const on = b.classList.contains('on'); if (b.getAttribute('role') === 'tab') { if (b.getAttribute('aria-selected') !== String(on)) b.setAttribute('aria-selected', on); return; } if (b.hasAttribute('aria-expanded') || b.hasAttribute('aria-current')) return;
      const own = b.hasAttribute('aria-pressed') && !b._shp; if (own) return; const peer = on || b._shp || [...b.parentElement.children].some(x => x.matches && x.matches('.on')); if (peer) { b._shp = 1; if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', on); } });
    app.querySelectorAll('div[data-goto]:not([role]),section[data-goto]:not([role]),article[data-goto]:not([role])').forEach(d => { if (d.querySelector('button,a,input,select')) return; d.setAttribute('role', 'button'); d.tabIndex = 0; }); };
  document.addEventListener('keydown', e => { const d = e.target; if ((e.key === 'Enter' || e.key === ' ') && d.matches && d.matches('#app [data-goto][role=button]:not(button)')) { e.preventDefault(); d.click(); } });
  let q = 0; const run = () => { q = 0; title(); addr(); say(); }, go = () => { if (!q) q = setTimeout(run, 60); };
  new MutationObserver(go).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); go();
  /* the ball only fades while a finger moves the page, and is back at once when it stops. Nothing else about SANAD changes */
  let st = 0; addEventListener('scroll', () => { document.body.classList.add('scrolling'); clearTimeout(st); st = setTimeout(() => document.body.classList.remove('scrolling'), 450); }, { capture: true, passive: true });
};
boot(); })();
