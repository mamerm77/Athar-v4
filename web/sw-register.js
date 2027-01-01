(function () {
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      if (!reg) return;
      atharUpdates(reg);
      try {
        if (localStorage.getItem('athar.warmed.v230')) return;
        const c = navigator.connection;
        if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
        const warm = () => {
          const sw = navigator.serviceWorker.controller || (reg && reg.active);
          if (!sw) return;
          localStorage.setItem('athar.warmed.v230', '1');
          sw.postMessage({ type: 'athar-warm' });
        };
        if (typeof requestIdleCallback === 'function') requestIdleCallback(warm, { timeout: 12000 });
        else setTimeout(warm, 8000);
      } catch (_) {}
    }).catch(() => {});
  });
}

/* A new version shows itself: looked for on opening and on every return to the app, and applied at once when nothing is in use
   (just opened and untouched, or just returned to). Sound, video, or text being written always holds it until the next return. */
function atharUpdates(reg) {
  const sw = navigator.serviceWorker;
  let seen = Date.now(), touched = false, ready = false, gone = 0, last = Date.now(), done = false;
  const busy = () => {
    if ([...document.querySelectorAll('audio,video')].concat([...playing]).some(m => !m.paused && !m.ended)) return true;
    if (document.querySelector('iframe[src*="youtube"],iframe[src*="vimeo"],iframe[src*="soundcloud"],iframe[src*="archive.org"]')) return true;
    return [...document.querySelectorAll('textarea,input:not([type]),input[type=text],input[type=search]')].some(e => e.value !== e.defaultValue && e.offsetParent);
  };
  const apply = () => { if (ready && !done && !document.hidden && !touched && Date.now() - seen < 20000 && !busy()) { done = true; location.reload(); } };
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(e => addEventListener(e, () => { touched = true; }, { capture: true, passive: true }));
  sw.addEventListener('controllerchange', () => { if (had) { ready = true; apply(); } });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { gone = Date.now(); return; }
    if (gone && Date.now() - gone > 5000) { seen = Date.now(); touched = false; }
    apply();
    if (Date.now() - last > 60000) { last = Date.now(); reg.update().catch(() => {}); }
  });
}
const had = !!(navigator.serviceWorker && navigator.serviceWorker.controller), playing = new Set();
(function () {
  const p = window.HTMLMediaElement && HTMLMediaElement.prototype, play = p && p.play;
  if (!play) return;
  p.play = function () { playing.add(this); this.addEventListener('pause', () => playing.delete(this), { once: true }); this.addEventListener('ended', () => playing.delete(this), { once: true }); return play.apply(this, arguments); };
})();

})();
