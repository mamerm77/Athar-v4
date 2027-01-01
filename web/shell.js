/* ATHAR shell: what every page shares, whatever file draws it. Page name in the browser tab, the address of the open tab,
   chosen chips that say they are chosen, cards that open from the keyboard, and the SANAD ball stepping back while the page scrolls. */
(() => { 'use strict';
const boot = () => { const X = window.__AX, M = window.ATHAR_MAP, app = document.getElementById('app'); if (!X || !X.SCREENS || !M || !window.ATHAR_HUB || !app) return setTimeout(boot, 160);
  const brand = () => X.S.lang === 'ar' ? 'أثر طيّب' : 'Athar Tayyib';
  const title = () => { const r = X.cur.r, h = [...app.querySelectorAll('.title h1,h1')].find(x => x.textContent.trim() && !/^(ATHAR|أثر|أثر طيّب|Athar Tayyib)( \||$)/.test(x.textContent.trim())), n = window.ATHAR_HUB.all().get(r); const t = (h && h.textContent.trim()) || (n && n[1]) || ''; const v = t && t !== brand() ? t.slice(0, 60) + ' · ' + brand() : brand(); if (document.title !== v) document.title = v; };
  /* a tab changed inside its page: the address follows, without a new step in the history */
  const addr = () => { const { r, p } = X.cur; if (r === 'notfound' || (M.DETAIL[r] && !M.URLP[r] && !/^(salah|dhikr|more)$/.test(r))) return; const short = M.URLP[r] ? '#' + encodeURIComponent(r) + M.path(r, p) : M.hash().split('/')[0] === '#' + r ? M.hash() : ''; if (!short) return; const want = M.pub(short, X.S.lang); if (location.hash !== want) try { history.replaceState(history.state, '', want); } catch (e) {} };
  const SET = '.chip,.seg button,.dh-switch button,.ut-toggle button';
  const say = () => { app.querySelectorAll(SET).forEach(b => { if (b.tagName !== 'BUTTON') return; const on = b.classList.contains('on'); if (b.getAttribute('role') === 'tab') { if (b.getAttribute('aria-selected') !== String(on)) b.setAttribute('aria-selected', on); return; } if (b.hasAttribute('aria-expanded') || b.hasAttribute('aria-current')) return;
      const own = b.hasAttribute('aria-pressed') && !b._shp; if (own) return; const peer = on || b._shp || [...b.parentElement.children].some(x => x.matches && x.matches('.on')); if (peer) { b._shp = 1; if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', on); } });
    app.querySelectorAll('div[data-goto]:not([role]),section[data-goto]:not([role]),article[data-goto]:not([role])').forEach(d => { if (d.querySelector('button,a,input,select')) return; d.setAttribute('role', 'button'); d.tabIndex = 0; }); };
  document.addEventListener('keydown', e => { const d = e.target; if ((e.key === 'Enter' || e.key === ' ') && d.matches && d.matches('#app [data-goto][role=button]:not(button)')) { e.preventDefault(); d.click(); } });
  /* Arabic inside another language keeps its own direction, joins its letters and is read by the right voice */
  const arab = () => { app.querySelectorAll('.ar:not([lang])').forEach(e => { e.lang = 'ar'; if (!e.dir) e.dir = 'rtl'; }); };
  /* the next start paints in today's colours */
  let bc = ''; const keep = () => { const c = getComputedStyle(document.documentElement), f = n => c.getPropertyValue(n).trim(), o = { top: f('--e-top') || f('--bgTop') || '', mid: f('--e-mid') || f('--bg') || '', ink: f('--ink') || '' }; if (![o.top, o.mid, o.ink].every(v => /^#[0-9a-f]{6}$/i.test(v))) return; const j = JSON.stringify(o); if (j !== bc) try { localStorage.setItem('athar.boot', bc = j); } catch (e) {} };
  /* a page that only says "Loading…" for fifteen seconds offers a way on */
  let wt = 0, wr = ''; const wait = () => { const n = app.querySelector('.scr>p.note[role=status]:only-child'), r = X.cur.r; if (!n) { clearTimeout(wt); wt = 0; return; } if (wt && wr === r) return; clearTimeout(wt); wr = r; wt = setTimeout(() => { wt = 0; if (!n.isConnected || X.cur.r !== r) return; console.warn('Athar Tayyib: page still loading after 15 s', r); const d = document.createElement('div'); d.className = 'card'; d.setAttribute('role', 'alert'); d.innerHTML = `<p style="margin:0 0 12px">${X.L('لم تفتح هذه الصفحة بعد. تحقّق من الاتصال وحاول مرة أخرى.', 'This page has not opened yet. Check the connection and try again.')}</p><button type="button" class="btn">${X.L('حاول مرة أخرى', 'Try again')}</button>`; d.querySelector('button').onclick = () => X.render(); n.after(d); }, 15000); };
  let q = 0; const run = () => { q = 0; title(); addr(); say(); arab(); keep(); wait(); }, go = () => { if (!q) q = setTimeout(run, 60); };
  new MutationObserver(go).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); go();
  /* the ball only fades while a finger moves the page, and is back at once when it stops. Nothing else about SANAD changes */
  let st = 0; addEventListener('scroll', () => { document.body.classList.add('scrolling'); clearTimeout(st); st = setTimeout(() => document.body.classList.remove('scrolling'), 450); }, { capture: true, passive: true });
};
boot(); })();
