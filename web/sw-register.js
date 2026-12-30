if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      try {
        if (localStorage.getItem('athar.warmed.v230')) return;
        const c = navigator.connection;
        if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
        const warm = () => {
          const sw = navigator.serviceWorker.controller || reg.active;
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
