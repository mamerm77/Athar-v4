/* ATHAR native layer. The installed app runs the same web code as the live site; this file only supplies the browser
   features the in-app WebView lacks (speech, voices, saving, sharing, printing, media controls, wake lock) and the adhan alarm.
   Loaded as a file, never inline: ATHAR's content policy blocks inline scripts. */
(function () {
  'use strict';
  const C = window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const Pl = C.Plugins || {}, N = Pl.AtharNative, AND = C.getPlatform() === 'android';
  window.ATHAR_NATIVE = { platform: C.getPlatform(), build: '__ATHAR_BUILD__' };
  document.documentElement.classList.add('native-app');
  const ar = () => (document.documentElement.lang || 'ar') === 'ar', def = (o, k, v) => { try { Object.defineProperty(o, k, { value: v, configurable: true, writable: true }); } catch (e) {} };
  const b64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => no(r.error); r.readAsDataURL(b); });
  if (!N) return;

  /* ── network: on the web ATHAR and its server share one address; in the app they do not, and some servers answer only their own page.
     When the WebView refuses such an answer, the same request is made by the phone itself. Content policy hosts still apply first. ── */
  const HTTP = Pl.CapacitorHttp, wf = window.fetch.bind(window), SITE = 'https://athar-v4-main.vercel.app/'; try { delete Pl.CapacitorHttp; } catch (e) {} if (Pl.CapacitorHttp) def(Pl, 'CapacitorHttp', undefined);
  const OKH = /^https:\/\/(athar-v4-main\.vercel\.app|audio\.opendua\.org|api\.open-meteo\.com|cdn\.jsdelivr\.net|raw\.githubusercontent\.com|everyayah\.com|cdn\.islamic\.network|overpass-api\.de|media\.way2quran\.com|files\.turath\.io|api\.islamic\.app|api\.opendua\.org|hadeethenc\.com|api\.quran\.com|([a-z0-9-]+\.)?mp3quran\.net)\//;
  if (HTTP) window.fetch = async (q, o) => { try { return await wf(q, o); } catch (e) { const u = String(q && q.url || q), m = String(o && o.method || q && q.method || 'GET').toUpperCase(), sg = o && o.signal || q && q.signal; if (!OKH.test(u) || (sg && sg.aborted) || navigator.onLine === false || (o && o.body && typeof o.body !== 'string') || (m !== 'GET' && m !== 'POST')) throw e;
    if (m === 'GET' && AND) { const rg = new Headers(o && o.headers || q && q.headers || {}).get('Range'); const r = await wf('/__net?u=' + encodeURIComponent(u), { signal: sg, cache: 'no-store', headers: rg ? { Range: rg } : {} }); if (r.status === 503) throw e; return r; }
    const h = {}; new Headers(o && o.headers || {}).forEach((v, k) => { h[k] = v; }); if (u.startsWith(SITE)) h.Origin = 'https://localhost';
    let body = o && o.body; if (body && /json/.test(h['content-type'] || '')) try { body = JSON.parse(body); } catch (x) {}
    const run = HTTP.request({ url: u, method: m, headers: h, data: body, responseType: 'arraybuffer', connectTimeout: 20000, readTimeout: 60000 }), r = await (sg ? Promise.race([run, new Promise((_, no) => sg.addEventListener('abort', () => no(new DOMException('Aborted', 'AbortError')), { once: true }))]) : run);
    let out; if (typeof r.data === 'string') { try { const s = atob(r.data.replace(/\s+/g, '')); out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); } catch (x) { out = r.data; } } else out = JSON.stringify(r.data);
    const rh = new Headers(); Object.entries(r.headers || {}).forEach(([k, v]) => { try { if (!/^(content-encoding|transfer-encoding|content-length)$/i.test(k)) rh.set(k, v); } catch (x) {} }); return new Response([204, 205, 304].includes(r.status) ? null : out, { status: r.status, headers: rh }); } };

  /* ── device voices: window.speechSynthesis ── */
  if (AND && !window.speechSynthesis && Pl.TextToSpeech) {
    class Utt extends EventTarget { constructor(t) { super(); Object.assign(this, { text: t == null ? '' : String(t), lang: '', voice: null, rate: 1, pitch: 1, volume: 1, onstart: null, onend: null, onerror: null, onboundary: null, onpause: null, onresume: null, onmark: null }); } }
    const fire = (u, type, x) => { const e = Object.assign(new Event(type), { utterance: u, charIndex: 0, elapsedTime: 0 }, x); try { typeof u['on' + type] === 'function' && u['on' + type](e); } catch (err) { console.error(err); } u.dispatchEvent(e); };
    class Synth extends EventTarget {
      constructor() { super(); this.q = []; this.cur = null; this.gen = 0; this.vs = []; this.paused = false; this.onvoiceschanged = null; }
      get speaking() { return !!this.cur; } get pending() { return this.q.length > 0; }
      getVoices() { return this.vs.slice(); }
      speak(u) { this.q.push(u); this.next(); }
      pause() {} resume() {}
      cancel() { const all = (this.cur ? [this.cur] : []).concat(this.q), had = !!this.cur; this.q = []; this.cur = null; this.gen++; if (had) Pl.TextToSpeech.stop().catch(() => {}); all.forEach(u => setTimeout(() => fire(u, 'error', { error: u === all[0] && had ? 'interrupted' : 'canceled' }), 0)); }
      next() { if (this.cur || !this.q.length) return; const u = this.cur = this.q.shift(), g = this.gen, i = u.voice ? this.vs.findIndex(v => v.voiceURI === u.voice.voiceURI) : -1, n = (x, d) => Math.max(.1, Math.min(4, +x || d));
        const lang = String(u.lang || (u.voice && u.voice.lang) || document.documentElement.lang || 'ar'); setTimeout(() => { if (g === this.gen) fire(u, 'start'); }, 0);
        const done = (t, x) => { if (g !== this.gen) return; this.cur = null; fire(u, t, x); this.next(); };
        Pl.TextToSpeech.speak(Object.assign({ text: u.text, lang: lang === 'ar' ? 'ar-SA' : lang, rate: n(u.rate, 1), pitch: n(u.pitch, 1), volume: Math.max(0, Math.min(1, u.volume == null ? 1 : +u.volume)), queueStrategy: 0 }, i >= 0 ? { voice: i } : {})).then(() => done('end'), e => done('error', { error: /not supported/i.test(String(e && e.message)) ? 'language-unavailable' : 'synthesis-failed' })); }
    }
    const S = new Synth(); def(window, 'speechSynthesis', S); def(window, 'SpeechSynthesisUtterance', Utt);
    try { Pl.TextToSpeech.addListener('onRangeStart', d => { if (S.cur) fire(S.cur, 'boundary', { charIndex: d.start, charLength: d.end - d.start, name: 'word' }); }); } catch (e) {}
    let tries = 0; const load = () => Pl.TextToSpeech.getSupportedVoices().then(r => { S.vs = r.voices || []; if (!S.vs.length) throw 0; const e = new Event('voiceschanged'); typeof S.onvoiceschanged === 'function' && S.onvoiceschanged(e); S.dispatchEvent(e); }).catch(() => { if (++tries < 12) setTimeout(load, 500 * tries); }); load();
  }

  /* ── listening: window.SpeechRecognition with the same events Chrome gives, so tasmee', SANAD and voice counting run the live site's own path ── */
  if (AND) {
    let act = null; try { delete Pl.SpeechRecognition; } catch (e) {} if (Pl.SpeechRecognition) def(Pl, 'SpeechRecognition', undefined);
    class SR extends EventTarget {
      constructor() { super(); Object.assign(this, { lang: '', continuous: false, interimResults: false, maxAlternatives: 1, _f: [], _on: false, _want: false }); ['start', 'end', 'result', 'error', 'nomatch', 'audiostart', 'audioend', 'soundstart', 'soundend', 'speechstart', 'speechend'].forEach(k => { this['on' + k] = null; }); }
      _e(type, x) { const e = Object.assign(new Event(type), x); try { typeof this['on' + type] === 'function' && this['on' + type](e); } catch (err) { console.error(err); } this.dispatchEvent(e); }
      _go() { return N.listen({ lang: this.lang || (ar() ? 'ar-SA' : 'en-US'), partial: !!this.interimResults, max: Math.max(1, this.maxAlternatives | 0) }); }
      start() { if (this._on) throw new DOMException('recognition has already started', 'InvalidStateError'); if (act && act !== this) act.abort(); act = this; this._on = this._want = true; this._f = []; this._quick = 0; this._go().catch(e => { const c = String(e && e.code || ''); this._e('error', { error: c === 'not_granted' ? 'not-allowed' : c === 'unavailable' ? 'service-not-allowed' : 'audio-capture', message: String(e && e.message || '') }); this._fin(); }); }
      stop() { if (!this._on) return; this._want = false; N.listenStop({ cancel: false }).catch(() => {}); clearTimeout(this._t); this._t = setTimeout(() => this._fin(), 2500); }
      abort() { if (!this._on) return; this._want = false; N.listenStop({ cancel: true }).catch(() => {}); this._fin(); }
      _fin() { clearTimeout(this._t); if (!this._on) return; this._on = this._want = false; if (act === this) act = null; this._e('end'); }
      _res(list, fin) { const mk = (l, f) => { const r = l.map(a => ({ transcript: a.t, confidence: a.c })); r.isFinal = f; r.item = i => r[i]; return r; }; if (fin) this._f.push(mk(list, true)); const all = this._f.slice(); if (!fin) all.push(mk(list, false)); all.item = i => all[i]; this._e('result', { results: all, resultIndex: all.length - 1 }); }
      _n(d) { if (!this._on) return;
        if (d.type === 'ready') { this._at = Date.now(); if (!this._st) { this._st = 1; this._e('start'); this._e('audiostart'); } }
        else if (d.type === 'speech') this._e('speechstart');
        else if (d.type === 'partial') { if (this.interimResults && d.list.length) this._res(d.list, false); }
        else if (d.type === 'final') { if (d.list.length) this._res(d.list, true); this._again(); }
        else if (d.type === 'error') { const soft = d.error === 'no-speech' || d.error === 'aborted'; if (soft && this._want && this.continuous) return this._again(); if (this._want || !soft) this._e('error', { error: d.error, message: '' }); this._fin(); } }
      _again() { if (!(this._want && this.continuous)) { this._st = 0; return this._fin(); } this._quick = Date.now() - (this._at || 0) < 400 ? this._quick + 1 : 0; if (this._quick > 6) { this._e('error', { error: 'audio-capture', message: '' }); return this._fin(); } setTimeout(() => { if (this._want) this._go().catch(() => this._fin()); }, 60); }
    }
    N.addListener('listen', d => { act && act._n(d); });
    window.SpeechRecognition = window.webkitSpeechRecognition = SR;
  }

  /* ── saving: every "download" in ATHAR lands in the phone's Downloads folder ── */
  const blobs = new Map(), mk = URL.createObjectURL.bind(URL), rv = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = o => { const u = mk(o); if (o instanceof Blob) blobs.set(u, o); return u; };
  URL.revokeObjectURL = u => { rv(u); setTimeout(() => blobs.delete(u), 15000); };
  const dataBlob = u => { const m = /^data:([^;,]*)([^,]*),([\s\S]*)$/.exec(u); if (!m) return null; const s = /base64/.test(m[2]) ? atob(m[3]) : decodeURIComponent(m[3]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: m[1] || 'application/octet-stream' }); };
  const save = async (b, name) => { const CH = 3 * 262144; name = String(name || 'athar').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-'); const { id } = await N.saveOpen({ name, mime: (b.type || 'application/octet-stream').split(';')[0] }); for (let i = 0; i < b.size; i += CH) await N.saveChunk({ id, data: await b64(b.slice(i, i + CH)) }); return N.saveClose({ id, done: ar() ? 'حُفظ في التنزيلات' : 'Saved to Downloads' }); };
  const grab = a => { if (!a.hasAttribute('download')) return false; const u = a.href, b = blobs.get(u) || (/^data:/.test(u) ? dataBlob(u) : null); if (!b) return false; save(b, a.download || 'athar').catch(e => console.error('save', e)); return true; };
  if (AND) {
    const ck = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { if (!grab(this)) ck.call(this); };
    document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[download]'); if (a && grab(a)) e.preventDefault(); }, true);
    window.ATHAR_NATIVE.save = save;
  }

  /* ── sharing text and files ── */
  if (AND && Pl.Share && Pl.Filesystem) {
    def(navigator, 'canShare', d => !!d && !!(d.text || d.url || d.title || (d.files && d.files.length)));
    def(navigator, 'share', async d => { const files = []; for (const f of d.files || []) { const w = await Pl.Filesystem.writeFile({ path: 'share/' + String(f.name || 'athar').replace(/[^\w.\-]+/g, '-'), data: await b64(f), directory: 'CACHE', recursive: true }); files.push(w.uri); }
      try { await Pl.Share.share(Object.assign({ title: d.title || 'أثر طيّب', dialogTitle: ar() ? 'مشاركة' : 'Share' }, d.text ? { text: d.text } : {}, d.url ? { url: d.url } : {}, files.length ? { files } : {})); } catch (e) { throw new DOMException(String(e && e.message || e), /cancel/i.test(String(e && e.message)) ? 'AbortError' : 'NotAllowedError'); } });
  }

  if (AND && navigator.geolocation) {
    const G = navigator.geolocation, ask = G.getCurrentPosition.bind(G);
    G.getCurrentPosition = (ok, no, o) => { let end = false; const fin = (f, x) => { if (!end) { end = true; f && f(x); } }, nat = e => N.place().then(r => fin(ok, { coords: { latitude: r.lat, longitude: r.lng, accuracy: r.acc, altitude: null, altitudeAccuracy: null, heading: null, speed: null }, timestamp: r.at }), x => fin(no, { code: x && x.code === 'not_granted' ? 1 : e && e.code || 2, message: String(x && x.message || ''), PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 })); ask(p => fin(ok, p), nat, Object.assign({}, o, { timeout: Math.min(o && o.timeout || 8000, 8000) })); };
  }

  if (AND) {
    /* ── printing ── */
    window.print = () => { N.print({ name: 'أثر طيّب' }).catch(() => {}); };
    document.addEventListener('load', e => { const f = e.target; if (!f || f.tagName !== 'IFRAME' || !f.srcdoc) return; try { f.contentWindow.print = () => { N.printHtml({ html: f.srcdoc, name: 'أثر طيّب' }).catch(() => {}); }; } catch (x) {} }, true);
    /* ── keep the screen on ── */
    if (!navigator.wakeLock) { let n = 0; def(navigator, 'wakeLock', { request: async () => { n++; await N.keepAwake({ on: true }); const s = new EventTarget(); s.type = 'screen'; s.released = false; s.onrelease = null; s.release = async () => { if (s.released) return; s.released = true; if (--n <= 0) { n = 0; await N.keepAwake({ on: false }); } const e = new Event('release'); typeof s.onrelease === 'function' && s.onrelease(e); s.dispatchEvent(e); }; return s; } }); }
    /* ── full screen ── */
    let full = null; const fs = el => N.immersive({ on: !!el }).then(() => { full = el; document.dispatchEvent(new Event('fullscreenchange')); });
    Element.prototype.requestFullscreen = function () { return fs(this); }; document.exitFullscreen = () => fs(null); try { Object.defineProperty(document, 'fullscreenElement', { get: () => full, configurable: true }); } catch (e) {}
    /* ── playback controls on the lock screen, and sound that continues with the screen off ── */
    if (!('mediaSession' in navigator)) {
      const H = {}, st = { playing: false, title: 'أثر طيّب', artist: '', position: 0, duration: 0, rate: 1 }; let t = 0, meta = null, ps = 'none';
      const push = () => { clearTimeout(t); t = setTimeout(() => N.media(Object.assign({ state: ps, next: !!H.nexttrack, prev: !!H.previoustrack }, st)).catch(() => {}), 80); };
      if (!window.MediaMetadata) window.MediaMetadata = class { constructor(o) { Object.assign(this, { title: '', artist: '', album: '', artwork: [] }, o); } };
      def(navigator, 'mediaSession', { get metadata() { return meta; }, set metadata(m) { meta = m; if (m) { st.title = m.title || 'أثر طيّب'; st.artist = m.artist || ''; } push(); }, get playbackState() { return ps; }, set playbackState(s) { if (s !== ps) { ps = s; push(); } }, setActionHandler(a, f) { if (f) H[a] = f; else delete H[a]; }, setPositionState(p) { if (!p) return; const jump = Math.abs((p.position || 0) - st.position) > 4 || p.duration !== st.duration; st.duration = p.duration || 0; st.position = p.position || 0; st.rate = p.playbackRate || 1; if (jump) push(); } });
      N.addListener('media', d => { const f = H[d.action]; if (f) f(Object.assign({ action: d.action }, d)); else if (d.action === 'pause') document.querySelectorAll('audio').forEach(a => a.pause()); });
      /* pages that play sound without announcing it still keep playing with the screen off */
      const live = new Set(), play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const m = this; if (!m._anat) { m._anat = 1; const off = () => { live.delete(m); setTimeout(() => { if (!live.size && ps === 'playing') { ps = 'paused'; push(); } }, 1500); }; m.addEventListener('playing', () => { if (m.muted || (isFinite(m.duration) && m.duration < 4)) return; live.add(m); if (ps !== 'playing') { ps = 'playing'; push(); } }); m.addEventListener('pause', off); m.addEventListener('ended', off); } return play.call(m); };
    }
    /* ── the adhan: a real alarm that plays the person's own recording when ATHAR is closed ── */
    const LN = Pl.LocalNotifications, idb = k => new Promise(ok => { try { const f = window.ATHAR_KV; f ? f(k).then(ok, () => ok(null)) : ok(null); } catch (e) { ok(null); } });
    const sync = async (k, slot) => { const b = await idb(k), sig = b ? b.size + ':' + (b.type || '') + ':' + (b.lastModified || '') : ''; if (sig === (localStorage.getItem('athar.native.' + slot) || '')) return !!b; if (!b) { await N.adhanFile({ slot, start: true, end: true, data: '' }); localStorage.removeItem('athar.native.' + slot); return false; } const CH = 3 * 262144; for (let i = 0; i < b.size; i += CH) await N.adhanFile({ slot, start: i === 0, end: i + CH >= b.size, data: await b64(b.slice(i, i + CH)) }); localStorage.setItem('athar.native.' + slot, sig); return true; };
    let mm = null; const masjid = () => { const s = window.__AX && window.__AX.S; if (s && !!s.masjid !== mm) { mm = !!s.masjid; N.adhanMute({ on: mm }).catch(() => {}); } }; setInterval(masjid, 4000); document.addEventListener('visibilitychange', masjid);
    if (LN) {
      const chan = Promise.all([LN.createChannel({ id: 'athar_alert', name: ar() ? 'تنبيهات الصلاة والتذكيرات' : 'Prayer alerts and reminders', importance: 4, visibility: 1, vibration: true }), LN.createChannel({ id: 'athar_silent', name: ar() ? 'تنبيهات صامتة' : 'Silent alerts', importance: 2, visibility: 1, vibration: false })]).catch(() => {});
      const real = LN.schedule.bind(LN);
      window.ATHAR_LN = { requestPermissions: () => LN.requestPermissions(), checkPermissions: () => LN.checkPermissions(), getPending: () => LN.getPending(), cancel: o => LN.cancel(o),
        clear: async () => { const p = await LN.getPending(); if (p.notifications.length) await LN.cancel({ notifications: p.notifications.map(n => ({ id: n.id })) }); await N.adhanSchedule({ items: [], keep: false }); },
        schedule: async ({ notifications }) => { await chan; const S = window.__AX && window.__AX.S || {}, test = notifications.length === 1 && notifications[0].id === 999, has = await sync('adhan', 'adhan').catch(() => false), fj = S.adhanFajr ? await sync('adhan-fajr', 'fajr').catch(() => false) : false;
          const loud = n => has && /^adhan/.test(n.sound || ''), A = notifications.filter(loud).map(n => ({ id: n.id, at: +new Date(n.schedule.at), title: n.title, body: n.body, slot: /fajr/.test(n.sound) && fj ? 'fajr' : 'adhan' })).map(o => Object.assign(o, { vol: Math.min(1, Math.max(.05, (S.adhanVol == null ? 80 : S.adhanVol) / 100 * ((o.slot === 'fajr' ? S.adhanFajrLv : S.adhanLv) || 1))) }));
          if (!test || A.length) await N.adhanSchedule({ items: A, keep: test, volume: Math.min(1, Math.max(.1, (S.adhanVol == null ? 80 : S.adhanVol) / 100)), stop: ar() ? 'إيقاف' : 'Stop', channel: ar() ? 'الأذان' : 'Adhan' });
          const rest = notifications.filter(n => !loud(n)).map(n => { const m = Object.assign({}, n), q = m.eff === 'silent'; delete m.sound; delete m.eff; m.channelId = q ? 'athar_silent' : 'athar_alert'; return m; });
          return rest.length ? real({ notifications: rest }) : { notifications: [] }; } };
    }
  }
})();
