/* ════════════════════════════════════════════════════════════════════════
   ATHAR stress fixes — organized additive module (staged for cache v247)
   Base: live 3.62.2 / cache v246 / build 233 (main d7e3096), 2026-12-29.
   Owner direction: "Do not remove anything and try fix issues while it
   need to be well organized."

   REMOVABLE AS ONE FILE: delete stress-fixes.js + its index.html <script>
   line + its sw.js CORE_ASSETS line, bump cache, and every fix below is
   gone with no other file changed. Nothing here deletes, renames or
   re-counts any feature, route, mushaf (57), Quick Tool (28), Heritage
   book (8,792) or azkar entry. No Qur'an/Hisn/hadith data is touched.
   Sacred content is never paywalled by anything here.

   SANAD interpretation (flagged for Arwa): SANAD's look, blob, voice,
   brain and behaviour are NOT redesigned or removed. Section 3 only
   repairs defects: a typing path beside voice, an honest not-listening
   state, the blob clamped fully on-screen, and keyboard/SR reachability.

   Contents
     1  CSS: tap targets, blob clamp, skip link, QT clearance
     2  P1  21 cold-load Not-found routes → re-dispatch after late modules
     3  P1  SANAD text fallback + honest mic state + blob a11y
     4  P1  200% text scaling actually scales (root font-size honoured)
     5  P2  Maktoom/مكتوم in mushaf search + no blank-sky scroll overshoot
     6  P2  Tasbih tap-sound choice persistence guard
     7  P2  Library بخاري/البخاري + search debounce (300 chars ≠ 37 s)
     8  P2  Heritage English search synonyms (Bukhari → البخاري …)
     9  P2  Skip link; Quick Tools grid literal-last (My shortcuts above)
   ════════════════════════════════════════════════════════════════════════ */
(() => { 'use strict';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
  const L = X.L, go = X.go;
  const ar = () => document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl';
  const app = () => document.getElementById('app');
  const route = () => (window.ATHAR_MAP.hash() || '').replace(/^#\/?/, '').split(/[/?]/)[0];

  /* ── 1 · CSS ─────────────────────────────────────────────────────────
     Preview pills were 99×38 (all 57); Settings checkboxes 22px;
     calendar days 40px wide. Blob: calm.css peeks it 56% off-screen on
     inner pages (EN x=354, right edge 418 > 390; AR x=−28) — clamp it
     fully inside, look otherwise unchanged. QT section gets bottom
     clearance so the blob never sits on the Settings tile. */
  const css = document.createElement('style'); css.dataset.stressFix = 'v247';
  css.textContent = `
#app .shf-p{min-height:44px!important;height:44px!important}
#app input[type="checkbox"]{width:24px;height:24px;flex:none}
#app [class*="cal"] button,#app [data-cal-day]{min-width:44px;min-height:44px}
#snd-fab:not(.tuck){transform:none!important}
#snd-fab.rec:not(.tuck){transform:scale(1.12)!important}
#snd-fab:focus-visible{outline:3px solid var(--accent,#2dd4bf);outline-offset:2px}
#app section.tqx{padding-bottom:196px!important}
#app section.tqx .tqx-grid{margin-bottom:8px}
.sf-skip{position:fixed;top:-64px;inset-inline-start:12px;z-index:200;min-height:48px;
  display:inline-flex;align-items:center;padding:0 18px;border-radius:12px;
  background:var(--cardSolid,#0b2a22);color:var(--ink,#fff);border:1px solid var(--line,#2dd4bf);
  font-weight:700;text-decoration:none}
.sf-skip:focus{top:12px}
.sf-snd-text{display:flex;gap:8px;margin-top:10px}
.sf-snd-text input{flex:1;min-width:0;min-height:48px;border-radius:12px;padding:0 12px;
  border:1px solid var(--line,#888);background:transparent;color:inherit;font-size:16px}
.sf-snd-text button{min-height:48px;min-width:64px;border-radius:12px;padding:0 14px;
  border:1px solid var(--line,#888);background:transparent;color:inherit;font-weight:700}
.sf-maktoom{margin:12px 16px;padding:14px 16px}
.sf-maktoom button{min-height:48px;margin-top:10px}
html[data-sf-text] #nav{flex-wrap:wrap;height:auto;min-height:64px}
html[data-sf-text] #nav button{flex:1 1 56px;min-height:56px}
html[data-sf-text] .fs-strip,html[data-sf-text] .tstrip{flex-wrap:wrap;height:auto}
html[data-sf-text] #app .chips{flex-wrap:wrap;overflow-x:visible}`;
  document.head.appendChild(css);

  /* ── 2 · P1 cold-load routes ─────────────────────────────────────────
     These 21 screens register in late modules after the router's first
     parse, so a cold deep link / refresh lands on Not-found forever,
     while in-app navigation works. Re-dispatch once the screen exists
     and the Not-found page is showing. No route is removed or renamed;
     genuine Not-found (bad ayah/edition) is untouched — only these
     names re-dispatch, and only while Not-found is on screen. */
  const LATE21 = ['askq','courses','dayinsp','fastcd','hajj','halal','heritageRead',
    'learnq','nightly','openitiRead','quests','rych','rydm','ryg','rymod','ryn',
    'rypg','ryr','ryt','ryu','watch'];
  let redispatchedFor = '';
  const tryRedispatch = () => {
    const h = (window.ATHAR_MAP.hash() || '').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    const cand = parts[0];
    if (!cand || !LATE21.includes(cand) || !X.SCREENS[cand]) return;
    if (redispatchedFor === h) return;
    const t = app() ? app().textContent : '';
    if (!/This link was not found|هذا الرابط غير موجود/.test(t)) return;
    redispatchedFor = h;
    const p = parts[1] ? { id: decodeURIComponent(parts[1]) } : {};
    try { go(cand, p); } catch (e) { /* leave Not-found rather than break */ }
  };
  let pollN = 0;
  const poll = setInterval(() => { tryRedispatch(); if (++pollN > 60) clearInterval(poll); }, 250);
  window.addEventListener('hashchange', () => { redispatchedFor = ''; setTimeout(tryRedispatch, 700); setTimeout(tryRedispatch, 1800); });

  /* ── 3 · P1 SANAD repairs (no redesign) ──────────────────────────────
     (a) Blob reachable: explicit role/tabindex/label (it is a <button>;
         this makes the contract explicit and survives markup drift).
     (b) Honest listening: if the microphone permission is not granted
         (denied or never asked) or speech recognition is unavailable,
         the bubble must not claim "Listening". Say so and offer typing.
         Where the Permissions API cannot answer (e.g. iPhone Safari),
         the original wording is left alone — we do not guess.
     (c) Text fallback: a typing row inside the conversation bubble,
         wired to SANAD's own existing form (#snd-f/#snd-in) so the same
         brain answers. The panel already had a text field; the
         tap-to-talk bubble did not. */
  let micState = 'unknown'; // granted | denied | prompt | unsupported | unknown
  const refreshMicState = () => {
    if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) { micState = 'unsupported'; return; }
    try {
      if (navigator.permissions && navigator.permissions.query) {
        navigator.permissions.query({ name: 'microphone' })
          .then(s => { micState = s.state; s.onchange = () => { micState = s.state; }; })
          .catch(() => { micState = 'unknown'; });
      }
    } catch (e) { micState = 'unknown'; }
  };
  refreshMicState();
  let sndDraft = '';
  const sanadFix = () => {
    const fab = document.getElementById('snd-fab');
    if (fab) {
      if (!fab.getAttribute('role')) fab.setAttribute('role', 'button');
      if (fab.tabIndex < 0) fab.tabIndex = 0;
      if (!fab.getAttribute('aria-label'))
        fab.setAttribute('aria-label', ar() ? 'سند: افتح المساعد' : 'SANAD: open the assistant');
      fab.setAttribute('aria-haspopup', 'dialog');
    }
    const bub = document.getElementById('snd-bub');
    if (!bub || bub.hidden) return;
    const ls = bub.querySelector('.snd-ls');
    const claimsListening = ls && /Listening|أستمع/.test(ls.textContent);
    if (claimsListening && (micState === 'denied' || micState === 'prompt' || micState === 'unsupported')) {
      ls.textContent = micState === 'denied' || micState === 'unsupported'
        ? L('الميكروفون غير متاح، فأنا لا أستمع الآن. اكتب سؤالك هنا وسأجيبك.',
            'The microphone is off, so I am not listening. Type your question here and I will answer.')
        : L('لم يُسمح بالميكروفون بعد، فأنا لا أستمع الآن. اسمح به عند السؤال، أو اكتب سؤالك هنا.',
            'Microphone permission has not been given yet, so I am not listening. Allow it when asked, or type your question here.');
      ls.dataset.sfHonest = '1';
    }
    if (!bub.querySelector('.sf-snd-text')) {
      const row = document.createElement('div');
      row.className = 'sf-snd-text';
      row.innerHTML = `<input type="text" maxlength="400" dir="auto" autocomplete="off"
          aria-label="${L('اكتب لسند', 'Type to SANAD')}" placeholder="${L('اكتب لسند…', 'Type to SANAD…')}">
        <button type="button">${L('أرسل', 'Send')}</button>`;
      const inp = row.querySelector('input'), btn = row.querySelector('button');
      inp.value = sndDraft;
      inp.addEventListener('input', () => { sndDraft = inp.value; });
      const send = () => {
        const v = inp.value.trim(); if (!v) return;
        const form = document.getElementById('snd-f'), real = document.getElementById('snd-in');
        if (form && real) {
          real.value = v; sndDraft = ''; inp.value = '';
          if (form.requestSubmit) form.requestSubmit();
          else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      };
      btn.addEventListener('click', send);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
      bub.appendChild(row);
    }
  };

  /* ── 4 · P1 text scaling ─────────────────────────────────────────────
     The layout is px-based, so root font-size:200% (browser/OS setting,
     in-app Large-text 118%, Elder 124%) changed nothing. Honour the
     root size: scale every text-bearing element's font by the same
     factor (capped ×2, capped 56px so the tasbih ring/countdown do not
     explode), letting layout reflow and wrap. At 100% this is a no-op
     and the design is byte-for-byte the original. */
  let curFactor = 1;
  const factor = () => {
    const px = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const f = px / 16;
    return f < 1.12 ? 1 : Math.min(f, 2);
  };
  const scaleText = () => {
    const f = factor();
    if (f === 1 && curFactor === 1) return;
    curFactor = f;
    if (f === 1) delete document.documentElement.dataset.sfText;
    else document.documentElement.dataset.sfText = String(f);
    const roots = [app(), document.getElementById('nav'),
      document.getElementById('snd-panel'), document.getElementById('snd-bub')].filter(Boolean);
    roots.forEach(root => {
      root.querySelectorAll(f === 1 ? '[data-sf-fs]' : '*:not([data-sf-fs="' + f + '"])').forEach(el => {
        if (/^(SCRIPT|STYLE|CANVAS|SVG|PATH|IMG)$/.test(el.tagName)) return;
        if (f === 1) { el.style.fontSize = ''; delete el.dataset.sfFs; return; }
        const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) ||
          el.tagName === 'INPUT' || el.tagName === 'TEXTAREA';
        if (!hasText) { el.dataset.sfFs = String(f); return; }
        if (!el.dataset.sfOrig) el.dataset.sfOrig = String(parseFloat(getComputedStyle(el).fontSize) || 14);
        const orig = parseFloat(el.dataset.sfOrig);
        const cap = el.closest('#nav') ? 15 : el.closest('.fs-strip,.tstrip') ? 19 : 56;
        el.style.fontSize = Math.min(orig * f, cap) + 'px';
        if (orig < 22) el.style.lineHeight = '1.5';
        el.dataset.sfFs = String(f);
      });
    });
  };
  setInterval(scaleText, 1200); // catches browser zoom / Large-text toggle

  /* ── 5 · P2 Maktoom in mushaf search + scroll clamp ──────────────────
     The two Maktoom UAE-Drive mushafs live on the Qur'an page; mushaf
     search said "No mushaf by that name". Surface them additively with
     a way through to their rows (Preview ↗ Drive stays there). Also
     clamp the search scroll so the input stays in view instead of
     overshooting into blank sky. */
  const maktoomFix = () => {
    if (route() !== 'mushafs') return;
    const inp = app() && app().querySelector('input[data-q], #app input.field, input.field');
    const q = inp ? inp.value.trim() : '';
    const hit = /maktoom|مكتوم/i.test(q);
    let card = app().querySelector('.sf-maktoom');
    if (!hit) { if (card) card.remove(); return; }
    app().querySelectorAll('p,div').forEach(d => {
      if (/No mushaf by that name|لا يوجد مصحف بهذا الاسم/.test(d.textContent) && d.children.length === 0)
        d.style.display = 'none';
    });
    if (card) return;
    card = document.createElement('div');
    card.className = 'card sf-maktoom';
    card.innerHTML = `<b>${L('مصحف مكتوم — نسختان (UAE Drive)', 'Maktoom mushaf — 2 copies (UAE Drive)')}</b>
      <div class="note" style="margin-top:6px">Maktoom mushaf full small · 158.3 MB<br>MAKTOOM · 173.5 MB</div>
      <button type="button" class="btn sm">${L('افتح صفّيهما في صفحة القرآن (معاينة ↗ Drive)', 'Open their rows on the Qur’an page (Preview ↗ Drive)')}</button>`;
    card.querySelector('button').onclick = () => go('quran', {});
    const anchor = inp.closest('div') || inp;
    anchor.after(card);
  };
  document.addEventListener('input', e => {
    const inp = e.target.closest && e.target.closest('#app input');
    if (!inp || !['mushafs', 'quran', 'gw2q'].includes(route())) return;
    setTimeout(() => { // after p1-fixes scrolls: pull back if input left the viewport
      const a = app(); if (!a || !inp.isConnected) return;
      const r = inp.getBoundingClientRect();
      if (r.top < 8 || r.top > innerHeight - 120) a.scrollTop += (r.top - 84);
    }, 650);
  }, true);

  /* ── 6 · P2 tasbih tap-sound persistence guard ───────────────────────
     The selector is a listbox (tap opens Bead/Tick/Wood/Drop/Chime/Off);
     choosing already writes athar-tasbih-sound-v1. Guard it explicitly
     so the choice survives even if the bar re-renders mid-tap, and bring
     the opened list fully into view (it sits below the fold). */
  document.addEventListener('click', e => {
    const opt = e.target.closest && e.target.closest('[data-tcs]');
    if (opt) { if (window.__tasbihSound && window.__tasbihSound.adhkar) return; try { localStorage.setItem('athar-tasbih-sound-v1', JSON.stringify({ sound: opt.dataset.tcs })); } catch (err) {} return; }
    if (e.target.closest && e.target.closest('[data-tcopen]')) {
      setTimeout(() => {
        const list = document.querySelector('.tc-list');
        if (list) list.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 80);
    }
  }, true);

  /* ── 7+8 · P2 search synonyms + debounce ─────────────────────────────
     Library top search indexed English titles only: بخاري/البخاري →
     "No results" while Sahih al-Bukhari sits in the catalogue. Map the
     Arabic name to the indexed English token for the search itself;
     the user's typed text is restored untouched. Heritage is the mirror
     image: English names map to the Arabic catalogue terms.
     Debounce: Library search ran per keystroke (300 chars ≈ 37 s).
     Hold the event 260 ms after the last keystroke, then let exactly
     one search run with the full query. Nothing is capped or removed. */
  const LIB_SYN = [[/صحيح البخاري|البخاري|بخاري/g, 'Bukhari'], [/صحيح مسلم|مسلم/g, 'Muslim'],
    [/الترمذي|ترمذي/g, 'Tirmidhi'], [/النسائي|نسائي/g, "Nasa'i"], [/أبو داود|ابو داود/g, 'Abu Dawud'],
    [/ابن ماجه/g, 'Ibn Majah'], [/الموطأ|موطأ|مالك/g, 'Malik'], [/ابن كثير/g, 'Ibn Kathir'],
    [/النووي|نووي/g, 'Nawawi'], [/الغزالي|غزالي/g, 'Ghazali'], [/تفسير/g, 'tafsir'],
    [/حديث/g, 'hadith'], [/فقه/g, 'fiqh'], [/سيرة/g, 'seerah']];
  const HER_SYN = [[/\bbukhari\b/gi, 'بخاري'], [/\bmuslim\b/gi, 'مسلم'], [/\btirmidhi\b/gi, 'ترمذي'],
    [/\bghazali\b/gi, 'غزالي'], [/\bnawawi\b/gi, 'نووي'], [/\bibn kathir\b/gi, 'ابن كثير'],
    [/\btafsir\b/gi, 'تفسير'], [/\bhadith\b/gi, 'حديث'], [/\bfiqh\b/gi, 'فقه'],
    [/\b(seerah|sira)\b/gi, 'سيرة'], [/\bquran\b/gi, 'قرآن'], [/\briyad\b/gi, 'رياض'],
    [/\bsahih\b/gi, 'صحيح'], [/\bmalik\b/gi, 'مالك'], [/\bshafi'?i\b/gi, 'شافعي'],
    [/\badhkar\b/gi, 'أذكار'], [/\bdua\b/gi, 'دعاء']];
  const mapped = (v, table) => table.reduce((s, [re, to]) => s.replace(re, to), v);
  const swapSearch = (inp, table, fire) => {
    const userText = inp.value, q = mapped(userText, table);
    if (q !== userText) inp.value = q;
    fire();
    if (q !== userText) inp.value = userText; // handler read it synchronously
  };
  document.addEventListener('input', e => {
    const inp = e.target;
    if (!inp || !inp.matches) return;
    if (inp.matches('[data-oi-q],[data-hx-q]') && !e.__sfPass) {
      // Heritage handler reads value synchronously, then debounces itself.
      const userText = inp.value, q = mapped(userText, HER_SYN);
      if (q !== userText) { inp.value = q; setTimeout(() => { if (inp.value === q) inp.value = userText; }, 30); }
      return;
    }
    if (!inp.matches('[data-plus-q],[data-lib-q]') || e.__sfPass) return;
    e.stopPropagation(); // hold per-keystroke searches; one run after pause
    clearTimeout(inp.__sfT);
    inp.__sfT = setTimeout(() => {
      const fire = () => {
        const ev = new Event('input', { bubbles: true }); ev.__sfPass = 1;
        inp.dispatchEvent(ev);
      };
      fire(); /* library haystack now includes Arabic titles/authors — no script swap (would break row filtering) */
    }, 260);
  }, true);

  /* ── 9 · P2 skip link + Quick Tools literal-last ─────────────────────
     No skip link existed (374 tabbables on Today). Add one; it only
     appears on keyboard focus. Quick Tools: "My shortcuts" picker and
     "Every page" sat below the 28-grid inside the section — move both
     above the grid (nothing removed) so the grid is the literal last
     element of the literal last section. */
  if (!document.querySelector('.sf-skip')) {
    const a = document.createElement('a');
    a.className = 'sf-skip'; a.href = '#app';
    a.textContent = L('تخطَّ إلى المحتوى', 'Skip to content');
    a.addEventListener('click', ev => {
      ev.preventDefault();
      const m = app(); if (!m) return;
      m.tabIndex = -1; m.focus({ preventScroll: true }); m.scrollTop = 0;
    });
    document.body.prepend(a);
  }
  const qtFix = () => {
    if (route() !== 'today' && route() !== '') return;
    const sec = app() && app().querySelector('section.tqx');
    if (!sec) return;
    const grid = sec.querySelector('.tqx-grid');
    if (!grid) return;
    [...sec.children].forEach(child => {
      if (child !== grid && grid.compareDocumentPosition(child) & Node.DOCUMENT_POSITION_FOLLOWING)
        sec.insertBefore(child, grid); // shortcuts / every-page above the grid
    });
    if (app().lastElementChild !== sec) app().appendChild(sec);
  };

  /* ── shared DOM watcher (one observer, rAF-throttled) ─────────────── */
  let queued = false;
  const fixDom = () => {
    try { sanadFix(); } catch (e) {}
    try { maktoomFix(); } catch (e) {}
    try { qtFix(); } catch (e) {}
    try { if (factor() !== 1) scaleText(); } catch (e) {}
    try { tryRedispatch(); } catch (e) {}
  };
  new MutationObserver(() => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false; fixDom(); });
  }).observe(document.body, { childList: true, subtree: true });
  fixDom();
  window.__STRESS_FIXES_V247 = { late21: LATE21, removable: true };
};
boot();
})();
