if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      try {
        if (sessionStorage.getItem('athar.warmed')) return;
        const c = navigator.connection;
        if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
        const warm = () => {
          const sw = navigator.serviceWorker.controller || reg.active;
          if (!sw) return;
          sessionStorage.setItem('athar.warmed', '1');
          sw.postMessage({ type: 'athar-warm' });
        };
        if (typeof requestIdleCallback === 'function') requestIdleCallback(warm, { timeout: 5000 });
        else setTimeout(warm, 3000);
      } catch (_) {}
    }).catch(() => {});
  });
}
