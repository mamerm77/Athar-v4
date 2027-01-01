/* ATHAR sleep timer (3.99.42): one way of counting for every recitation player.
   It counts only the seconds really heard: a pause, loading or a move in the ayah does not use it up. The voice goes down little by little at the end.
   Some phones (iPhone and iPad) do not let a page change the volume; there the recitation stops at the end of the ayah instead, never in the middle of a word. */
(() => { 'use strict';
let canVol = null; const volume = () => { if (canVol == null) { try { const a = new Audio(); a.volume = .5; canVol = Math.abs(a.volume - .5) < .01; } catch (e) { canVol = false; } } return canVol; };
/* o: el() the audio element · stop() pause it · change() the screen needs drawing again · fade() seconds of going down */
function make(o) {
  let left = 0, kind = '', due = false, lt = 0, ln = 0, src = '', vol = 1, up = 0, shown = -1;
  const el = () => o.el(), set = v => { vol = v; const a = el(); if (a) try { a.volume = v; } catch (e) {} };
  const calm = () => { clearInterval(up); if (vol >= 1) return; up = setInterval(() => { const v = Math.min(1, vol + .1); set(v); if (v >= 1) clearInterval(up); }, 120); };
  const clear = () => { left = 0; kind = ''; due = false; shown = -1; };
  const finish = () => { clear(); clearInterval(up); o.stop(); set(1); };
  const T = {
    get left() { return left; }, get kind() { return kind; }, get on() { return left > 0 || !!kind || due; }, get due() { return due; }, volume,
    /* minutes of listening, or 'ayah' · 'surah' · 'juz' · 'list' */
    set(x) { clear(); if (typeof x === 'string' && !(+x > 0)) kind = x; else left = Math.max(0, Math.min(480, +x || 0)) * 60; const a = el(); if (a) { lt = a.currentTime || 0; src = a.src; ln = performance.now(); } calm(); o.change && o.change(); },
    more(m) { if (kind) return; due = false; left = Math.min(480 * 60, Math.max(0, left) + m * 60); calm(); o.change && o.change(); },
    off() { clear(); calm(); o.change && o.change(); },
    tick() { const a = el(); if (!a) return; const t = a.currentTime || 0, now = performance.now(), w = (now - ln) / 1000, r = a.playbackRate || 1, m = (a.src === src ? t - lt : t) / r; lt = t; ln = now; src = a.src; if (!(left > 0) || a.paused && !a.ended || !(m > 0) || m > w + 1) return;
      left -= m; const f = Math.max(0, +(o.fade ? o.fade() : 30) || 0);
      if (left <= 0) { left = 0; if (volume()) return finish(); due = true; return o.change && o.change(); }
      if (f && volume() && left < f) { clearInterval(up); set(Math.max(.02, Math.pow(left / f, 1.5))); }
      const mn = Math.ceil(left / 60); if (mn !== shown) { shown = mn; o.change && o.change(); } },
    /* asked when an ayah ends: what ended with it. True means the recitation rests here */
    ended(e) { T.tick(); if (due || kind === 'ayah' || (kind && e[kind])) { clear(); set(1); return true; } return false; } };
  return T; }
window.ATHAR_SLEEP = { make, volume };
})();
