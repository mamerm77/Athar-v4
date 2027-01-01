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
    [/^#\/?(lessons|watch)(?:[/?]|$)/i, ['yt-list.js', 'lessons.js']],
    [/^#\/?courses(?:[/?]|$)/i, ['lessons.js']],
    [/^#\/?(heritage|heritageRead|turath)(?:[/?]|$)/i, ['openiti-plus.js', 'heritage.js']],
    [/^#\/?(openiti|openitiRead|library|books)(?:[/?]|$)/i, ['openiti-plus.js']],
    [/^#\/?(video|videos|gvideo|yt|riyad|explore|discover|scholars)/i, ['yt-list.js']],
    [/^#\/?(majeed|mushaf|printed)/i, ['majeed-index.js']],
    [/^#\/?sanad/i, ['sanad-mind.js', 'sanad-agent.js']],
    [/^#\/?(nearm|mosques|masjid|halal)(?:[/?]|$)/i, ['near-mosques.js']]
  ];

  var REDISPATCH = {
    nearm: ['near-mosques.js'], mosques: ['near-mosques.js'],
    heritage: ['openiti-plus.js', 'heritage.js'],
    heritageRead: ['openiti-plus.js', 'heritage.js'],
    openiti: ['openiti-plus.js'],
    openitiRead: ['openiti-plus.js'],
    watch: ['yt-list.js', 'lessons.js'],
    lessons: ['yt-list.js', 'lessons.js']
  };

  function routeNameOf(hash) {
    var m = (hash || '').trim().match(/^#\/?([A-Za-z0-9_]+)/);
    return m ? m[1] : '';
  }

  function hashParamsOf(hash) {
    var i = (hash || '').indexOf('?');
    if (i < 0) return {};
    var out = {};
    try {
      new URLSearchParams(hash.slice(i + 1)).forEach(function (v, k) { out[k] = v; });
    } catch (e) {}
    return out;
  }

  function redispatchWhenReady(route, params, wasReady, fromHash) {
    if (!REDISPATCH[route]) return;
    var needLS = route === 'watch' || route === 'lessons';
    var tries = 0;
    function tick() {
      if (fromHash && routeNameOf(window.ATHAR_MAP.hash()) !== route) return;
      var ax = window.__AX;
      var ready = ax && ax.SCREENS && typeof ax.SCREENS[route] === 'function' && (!needLS || !!window.ATHAR_LS);
      if (ready) {
        if (ax.cur && ax.cur.r !== route) {
          ax.go(route, params || {}, false);
        } else if (!wasReady && needLS) {
          ax.render();
        }
        return;
      }
      if (++tries < 60) setTimeout(tick, 150);
    }
    tick();
  }

  function checkHash() {
    var h = (window.ATHAR_MAP.hash() || '').trim();
    if (!h) return;
    var route = routeNameOf(h);
    var needLS = route === 'watch' || route === 'lessons';
    var ax0 = window.__AX;
    var wasReady = !!(ax0 && ax0.SCREENS && typeof ax0.SCREENS[route] === 'function' && (!needLS || !!window.ATHAR_LS));
    for (var i = 0; i < ROUTE_SCRIPTS.length; i++) {
      if (ROUTE_SCRIPTS[i][0].test(h)) {
        var list = ROUTE_SCRIPTS[i][1];
        list.reduce(function (p, src) { return p.then(function () { return load(src); }); }, Promise.resolve())
          .then(function () { redispatchWhenReady(route, hashParamsOf(h), wasReady, true); })
          .catch(function () {});
      }
    }
  }

  window.addEventListener('hashchange', checkHash);
  checkHash();

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest && e.target.closest('[data-goto]');
    if (!btn) return;
    var route = btn.getAttribute('data-goto');
    var list = REDISPATCH[route];
    if (!list) return;
    var params = {};
    var raw = btn.getAttribute('data-p');
    if (raw) { try { params = JSON.parse(raw); } catch (_) {} }
    var needLS = route === 'watch' || route === 'lessons';
    var ax0 = window.__AX;
    var wasReady = !!(ax0 && ax0.SCREENS && typeof ax0.SCREENS[route] === 'function' && (!needLS || !!window.ATHAR_LS));
    if (wasReady) return;
    list.reduce(function (p, src) { return p.then(function () { return load(src); }); }, Promise.resolve())
      .then(function () { redispatchWhenReady(route, params, wasReady, false); })
      .catch(function () {});
  }, true);

  /* Explore, Stories, New to Islam, Signs in creation, Kids' world and the heritage books wait for these files:
     fetch them quietly once the first screen is up, so every page exists without slowing the start. */
  var REST = ['yt-list.js', 'lessons.js', 'kids-world.js', 'majeed-index.js', 'openiti-plus.js', 'heritage.js'];
  var AFTER = /^(explore|tales|kidw|newmuslim|creation)$/;
  function loadRest() {
    return REST.reduce(function (p, src) { return p.then(function () { return load(src); }).catch(function () {}); }, Promise.resolve());
  }
  document.addEventListener('athar:rest', loadRest);
  /* P1 payload: counter/countdown enhancement + near-masjid map load after
     the first screen (idle), or at once on their routes above. On save-data
     or 2g they wait until actually opened. Precached for offline either way. */
  function loadIdleExtras() {
    var c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
    var run = function () {
      load('vendor/ui-libs.bundle.js').then(function () { return load('ui-libs.js'); }).catch(function () {});
      load('near-mosques.js').catch(function () {});
    };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 6000 });
    else setTimeout(run, 3500);
  }
  if (document.readyState === 'complete') loadIdleExtras();
  else window.addEventListener('load', loadIdleExtras, { once: true });
  function openLate(route, params) {
    var n = 0;
    (function tick() {
      var ax = window.__AX;
      if (ax && ax.SCREENS && ax.SCREENS[route]) {
        if (ax.cur && ax.cur.r === 'notfound') ax.go(route, params || {}, false);
        return;
      }
      if (++n < 80) setTimeout(tick, 100);
    })();
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-goto]');
    var r = b && b.getAttribute('data-goto');
    if (!r || !AFTER.test(r) || (window.__AX && window.__AX.SCREENS[r])) return;
    var p = {}; try { p = JSON.parse(b.getAttribute('data-p') || '{}'); } catch (_) {}
    loadRest(); openLate(r, p);
  }, true);
  var first = routeNameOf(window.ATHAR_MAP.hash());
  if (AFTER.test(first)) { loadRest(); openLate(first, hashParamsOf(window.ATHAR_MAP.hash())); }
  else if (document.readyState === 'complete') setTimeout(loadRest, 900);
  else window.addEventListener('load', function () { setTimeout(loadRest, 900); });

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
