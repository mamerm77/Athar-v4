/* ATHAR mobile capability shim (Capacitor): native voices, native speech recognition, native haptics, and on-demand remote fallback for excluded large packs */
(function () {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  if (C.getPlatform && C.getPlatform() === 'android') return; /* Android: athar-native.js supplies all of this, and checks every downloaded page's fingerprint */

  const Pl = C.Plugins || {};
  document.documentElement.classList.add('native-app');

  try {
    if (Pl.StatusBar) {
      Pl.StatusBar.setStyle({ style: 'DARK' });
      if (Pl.StatusBar.setOverlaysWebView) {
        Pl.StatusBar.setOverlaysWebView({ overlay: true });
      }
    }
  } catch (e) {}

  if (Pl.Haptics) {
    navigator.vibrate = function (p) {
      try {
        if (Array.isArray(p)) Pl.Haptics.notification({ type: 'SUCCESS' });
        else Pl.Haptics.impact({ style: 'LIGHT' });
      } catch (e) {}
      return true;
    };
  }

  const lang = () => (document.documentElement.lang === 'ar' ? 'ar-SA' : 'en-US');

  window.claude = {
    use(name) {
      if (name === 'tts' && Pl.TextToSpeech) {
        const L = [];
        const emit = (s) => L.forEach((f) => { try { f({ state: s }); } catch (e) {} });
        return Promise.resolve({
          speak(text, o = {}) {
            const lg = String(o.language || 'en').toLowerCase();
            const l = lg.startsWith('ar') ? 'ar-SA' : lg.startsWith('id') ? 'id-ID' : 'en-US';
            emit('speaking');
            return Pl.TextToSpeech.speak({
              text: String(text),
              lang: l,
              rate: Math.max(0.5, Math.min(2, o.rate || 1)),
              pitch: Math.max(0.5, Math.min(2, o.pitch || 1)),
              volume: 1,
              category: 'playback',
              queueStrategy: 0,
            }).catch(() => {}).finally(() => emit('idle'));
          },
          stop() {
            emit('idle');
            return Pl.TextToSpeech.stop().catch(() => {});
          },
          onState(f) {
            L.push(f);
            return () => {};
          },
        });
      }

      if (name === 'dictation' && Pl.SpeechRecognition) {
        const SR = Pl.SpeechRecognition;
        const F = [], P = [], X = [];
        let want = false, last = '', t = 0, on = false;
        const state = (s) => {
          if ((s === 'listening') !== on) {
            on = s === 'listening';
            X.forEach((f) => f({ state: s }));
          }
        };
        const flush = () => {
          clearTimeout(t);
          if (last) {
            const x = last;
            last = '';
            F.forEach((f) => f({ text: x }));
          }
        };
        const go = () =>
          SR.start({ language: lang(), partialResults: true, popup: false, maxResults: 1 }).then(() =>
            state('listening')
          );
        SR.addListener('partialResults', (d) => {
          const x = (d.matches && d.matches[0]) || '';
          if (!x) return;
          last = x;
          P.forEach((f) => f({ text: x }));
          clearTimeout(t);
          t = setTimeout(() => {
            flush();
            if (want) SR.stop().catch(() => {});
          }, 1200);
        });
        SR.addListener('listeningState', (d) => {
          if (d.status === 'stopped') {
            flush();
            if (want) setTimeout(() => go().catch(() => { want = false; state('idle'); }), 250);
            else state('idle');
          }
        });
        return Promise.resolve({
          async start() {
            const av = await SR.available();
            if (!av.available) throw Object.assign(new Error('unavailable'), { code: 'unavailable' });
            let p = await SR.checkPermissions();
            if (p.speechRecognition !== 'granted') p = await SR.requestPermissions();
            if (p.speechRecognition !== 'granted') throw Object.assign(new Error('not_granted'), { code: 'not_granted' });
            want = true;
            await go();
          },
          stop() {
            want = false;
            return SR.stop().catch(() => {}).finally(() => { flush(); state('idle'); });
          },
          onFinal(f) { F.push(f); },
          onPartial(f) { P.push(f); },
          onState(f) { X.push(f); },
        });
      }

      return Promise.resolve(null);
    },
  };

  /* On-demand remote fallback for large asset directories excluded from APK */
  const REMOTE_ORIGIN = 'https://athar-v4-main.vercel.app';
  const EXCLUDED_PREFIXES = ['mushaf/', 'mushaf-warsh/', 'mushaf-x/', 'packs/', 'lib/tf/'];

  function toRemoteIfExcluded(raw) {
    if (!raw || typeof raw !== 'string') return null;
    if (/^(https?:|data:|blob:|capacitor:|file:)/i.test(raw)) return null;
    const clean = raw.replace(/^\.\//, '').replace(/^\/+/, '');
    for (let i = 0; i < EXCLUDED_PREFIXES.length; i++) {
      if (clean.startsWith(EXCLUDED_PREFIXES[i])) {
        return REMOTE_ORIGIN + '/' + clean;
      }
    }
    return null;
  }

  let offlineNoticeShown = false;
  function showOfflineNotice() {
    if (offlineNoticeShown) return;
    offlineNoticeShown = true;
    const msg =
      document.documentElement.lang === 'ar'
        ? 'هذا المحتوى يحتاج اتصالًا بالإنترنت أو تحميلًا مسبقًا.'
        : 'This pack needs an internet connection or download.';
    if (typeof window.toast === 'function') {
      try { window.toast(msg); return; } catch (e) {}
    }
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.textContent = msg;
    el.style.cssText =
      'position:fixed;left:16px;right:16px;bottom:80px;z-index:99999;padding:10px 14px;border-radius:10px;background:#1c2526;color:#fff;font-size:14px;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.35);';
    (document.body || document.documentElement).appendChild(el);
    setTimeout(() => { try { el.remove(); } catch (e) {} offlineNoticeShown = false; }, 4000);
  }

  if (typeof window.fetch === 'function') {
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      let url = typeof input === 'string' ? input : input && input.url ? input.url : '';
      let rel = url;
      if (url && location && location.origin && url.startsWith(location.origin + '/')) {
        rel = url.slice(location.origin.length + 1);
      }
      const remote = toRemoteIfExcluded(rel);
      if (remote) {
        const nextInput =
          typeof input === 'string' ? remote : new Request(remote, input);
        return origFetch(nextInput, init).catch((err) => {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            showOfflineNotice();
          }
          throw err;
        });
      }
      return origFetch(input, init);
    };
  }

  function rewriteElement(el) {
    if (!el || el.nodeType !== 1) return;
    const tag = el.tagName;
    if (tag === 'IMG' || tag === 'AUDIO' || tag === 'VIDEO' || tag === 'SOURCE') {
      const src = el.getAttribute('src');
      const remote = toRemoteIfExcluded(src);
      if (remote && src !== remote) {
        el.setAttribute('src', remote);
      }
    }
  }

  function startObserver() {
    const root = document.documentElement || document.body;
    if (!root || typeof MutationObserver !== 'function') return;
    const list = root.querySelectorAll('img[src],audio[src],video[src],source[src]');
    for (let i = 0; i < list.length; i++) rewriteElement(list[i]);
    const obs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'attributes') {
          rewriteElement(m.target);
        } else if (m.addedNodes) {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType !== 1) continue;
            rewriteElement(n);
            if (n.querySelectorAll) {
              const sub = n.querySelectorAll('img[src],audio[src],video[src],source[src]');
              for (let k = 0; k < sub.length; k++) rewriteElement(sub[k]);
            }
          }
        }
      }
    });
    obs.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();
