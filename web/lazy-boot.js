(function () {
  var loaded = {};
  function load(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (res, rej) {
      var ex = document.querySelector('script[src="' + src + '"]');
      if (ex && ex.dataset.ok === '1') return res();
      if (ex && ex.dataset.loading === '1') {
        ex.addEventListener('load', res, { once: true });
        ex.addEventListener('error', rej, { once: true });
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.dataset.loading = '1';
      s.onload = function () { s.dataset.loading = ''; s.dataset.ok = '1'; res(); };
      s.onerror = function (e) { delete loaded[src]; s.remove(); rej(e); };
      document.head.appendChild(s);
    });
    return loaded[src];
  }

  var ROUTE_SCRIPTS = [
    [/^#\/?(stories|kids)/i, ['kids-world.js']],
    [/^#\/?(lessons|courses)/i, ['lessons.js']],
    [/^#\/?(openiti|library|books)/i, ['openiti-plus.js']],
    [/^#\/?(video|videos|gvideo|yt|riyad|explore|discover|scholars)/i, ['yt-list.js']],
    [/^#\/?(heritage|turath)/i, ['heritage.js']],
    [/^#\/?(majeed|mushaf|printed)/i, ['majeed-index.js']],
    [/^#\/?sanad/i, ['sanad-mind.js', 'sanad-agent.js']]
  ];

  function checkHash() {
    var h = (location.hash || '').trim();
    if (!h) return;
    for (var i = 0; i < ROUTE_SCRIPTS.length; i++) {
      if (ROUTE_SCRIPTS[i][0].test(h)) {
        var list = ROUTE_SCRIPTS[i][1];
        list.reduce(function (p, src) { return p.then(function () { return load(src); }); }, Promise.resolve()).catch(function () {});
      }
    }
  }

  window.addEventListener('hashchange', checkHash);
  checkHash();

  function removeStubFab() {
    var s = document.getElementById('snd-fab');
    if (s && s.dataset.lazyStub === '1') s.remove();
  }

  function mountStubFab() {
    if (window.ATHAR_SANAD || document.getElementById('snd-fab') || !document.body) return;
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'snd-fab';
    fab.dataset.lazyStub = '1';
    fab.setAttribute('aria-label', document.documentElement.dir === 'rtl' ? 'اسأل سند' : 'Ask SANAD');
    fab.style.cssText = 'display:grid;place-items:center;background:var(--cardSolid,#0f352b);border:1px solid var(--line,rgba(255,255,255,.18));color:var(--accent,#d4af37);border-radius:50%;width:52px;height:52px;box-shadow:0 8px 24px rgba(0,0,0,.32)';
    fab.innerHTML = '<span class="snd-host" id="snd-h1" style="display:none"></span><span class="snd-glyph" aria-hidden="true" style="display:grid;place-items:center;width:100%;height:100%;color:inherit"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg></span>';
    document.body.appendChild(fab);
  }

  if (document.body) mountStubFab();
  else document.addEventListener('DOMContentLoaded', mountStubFab, { once: true });

  window.__atharLoadSanad = function () {
    if (window.ATHAR_SANAD) return Promise.resolve();
    return load('sanad-mind.js').then(function () {
      removeStubFab();
      return load('sanad-agent.js');
    });
  };

  function idleLoadSanad() {
    if (window.ATHAR_SANAD) return;
    var run = function () { if (!window.ATHAR_SANAD) window.__atharLoadSanad().catch(function () {}); };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 2500);
  }
  if (document.readyState === 'complete') idleLoadSanad();
  else window.addEventListener('load', idleLoadSanad, { once: true });

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-sanad],[data-goto="sanad"],#snd-fab,.snd-fab');
    if (!t || window.ATHAR_SANAD) return;
    e.preventDefault();
    e.stopPropagation();
    window.__atharLoadSanad().then(function () {
      if (window.ATHAR_SANAD && window.ATHAR_SANAD.open) window.ATHAR_SANAD.open();
    }).catch(function () {});
  }, true);
})();
