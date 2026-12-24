# ATHAR Canonical Feature Inventory & Branch Audit (Brief 142c)

> **Snapshot date**: 2026-12-24 (`+04:00`)
> **Supersedes**: `docs/FEATURE-INVENTORY-3.13.md` (retained on disk for history)
> **Protocol**: `docs/ORCHESTRATION-LOCK.md` · Lock state: `docs/orchestration-lock.json`

---

## 1. Canonical `main` Baseline

| Property | Value | Source / Evidence |
|---|---|---|
| **Repository** | `mamerm77/Athar-v4` | `git remote -v` |
| **Canonical `main` SHA** | `527d3077af90eddeb0dec05603bcbdec66df768f` (base of Brief 143) | Brief 142d (`Merge branch 'antigravity/142d-disable-autodeploy'`) |
| **App Version** | `3.39.16` | `APP_VER` / `window.ATHAR_VER` in `web/app.js` (Brief 152, `APP_BUILD='152+d90c9cd'`) |
| **SW Caches** | `athar-v4-shell-v130`, `athar-v4-runtime-v130` | `web/sw.js` (bumped in Brief 152) |
| **Live Production URL** | `https://athar-v4-main.vercel.app/` | Observed at Brief 142b: `LIVE_VER=3.39.2` / `LIVE_CACHE=v116` (auto-deploy only; NO manual promote/deploy performed) |
| **ur/id Residual (Brief 142c)** | `+290` symmetric `ui_chrome` drafts | `web/app.js` (**398→108 excluded**; `97 dorar_hadith_src` + `11 sacred_or_dua` stay excluded); `0` placeholder issues; `onlyUr=5`, `onlyId=0`; native review pending |
| **Qira'at Draft Flag** | `QIRAAT_DRAFTS_ENABLED = true` | `web/app.js` (owner-approved uncertified drafts; see `docs/gated-manifest.json`) |
| **Route Count (`app.js` + `qiraat.js`)** | **`174` unique** | `web/app.js` (152) + `web/qiraat.js` (23, 1 overlap: `quran`) — Brief 152 added `gkhatmah` & `family` |
| **Route Count (all `web/*.js`)** | **`184` unique** | Above 174 + `web/muslim-tools.js` (7) + `web/muslim-plus.js` (5, 2 overrides: `fasting`, `journal`) + `web/riyad-social.js` (2 overrides: `riyad`, `account`) |

---

## 2. Feature Groups on `main` (All `182` Unique `SCREENS.*` Routes)

| # | Feature Group | Count | Routes (`SCREENS.*`) | Primary Module(s) |
|---:|---|---:|---|---|
| 1 | **Today, Living Sky, Flow & Core Shell** | 11 | `today`, `more`, `notfound`, `envsim`, `flow`, `rhythm`, `pause`, `calm`, `walk`, `car`, `batt` | `web/app.js`, `web/skies-layer.js`, `web/env-sky.js` |
| 2 | **Qur'an Mushafs, Reader, Search & Study** | 32 | `quran`, `printed`, `spread`, `reader`, `majeed`, `tayiba`, `wbw`, `root`, `roots`, `topics`, `qullib`, `qtafsir`, `sinfo`, `qpage`, `qlex`, `qsearch`, `compare`, `search`, `find`, `readprefs`, `tajweed`, `itafsir`, `fawasil`, `wordbank`, `fonts`, `gallery`, `golden`, `goldenr`, `goldenOld`, `gqmap`, `gbook`, `gcat` | `web/app.js`, `web/quran-majeed.js`, `web/quran-tayiba.js`, `web/tajweed-data.js`, `web/qul/*` |
| 3 | **Audio, Reciters, Offline & Stream** | 12 | `audio`, `gaudio`, `greciter`, `gmedia`, `gplayer`, `gvideo`, `playlist`, `stream`, `downloads`, `packs`, `history`, `reels` | `web/app.js`, `web/sw.js` |
| 4 | **Hifz, Tasmee', SRS & Khatmah** | 13 | `review`, `mistakes`, `hifzstudio`, `khatmah`, `gkhatmah`, `khplans`, `plan`, `planner`, `recall`, `tinygoal`, `goals`, `levels`, `gift` | `web/app.js`, `web/hifz-studio.js` |
| 5 | **Prayer, Qibla, Mosques, Ramadan & Zakat** | 24 | `prayers`, `salah`, `salahdua`, `timetable`, `daytimes`, `qibla`, `place`, `mosques`, `masjid`, `tracker`, `qada`, `qadasalah`, `nafl`, `rakah`, `forbidden`, `sacred`, `fajrmap`, `bless`, `ramadan`, `fasting`, `fastcd`, `zakat`, `fitr`, `gsadaqa` | `web/app.js`, `web/adhan.esm.min.js`, `web/prayer-rules.json`, `web/muslim-tools.js`, `web/muslim-plus.js` |
| 6 | **Du'as, Adhkar, Tasbih, Library & Journal** | 28 | `dhikr`, `tasbih`, `gbeads`, `adhkar`, `dualist`, `heartdua`, `moods`, `rabbana`, `ruqyah`, `takbir`, `names`, `sunnahs`, `madhab`, `library`, `glib`, `journal`, `reflect`, `heart`, `letter`, `inspire`, `notes`, `seerah`, `hajj`, `halal`, `nightly`, `dayinsp`, `prayfor`, `hcal` | `web/app.js`, `web/hisn-data.js`, `web/misbaha-shapes.js`, `web/muslim-tools.js`, `web/muslim-plus.js`, `web/lib-worker.js` |
| 7 | **Kids, Family, Learning & Media** | 14 | `kids`, `gkids`, `family`, `qaida`, `stories`, `trace`, `learnq`, `quests`, `badges`, `gbadges`, `race`, `grove`, `watch`, `courses` | `web/app.js`, `web/kids-stories.js`, `web/muslim-tools.js`, `web/muslim-plus.js` |
| 8 | **Riyad R1, SANAD P1, Ask & Community Foundations** | 14 | `riyad`, `profile`, `dawah`, `studio`, `sanad`, `askq`, `tguide`, `coach`, `gtools`, `gdash`, `gapp`, `gw2q`, `boards`, `stats` | `web/app.js`, `web/riyad-social.js`, `web/riyad-core.js`, `web/riyad-demo.js`, `web/muslim-plus.js` |
| 9 | **Settings, Diagnostics, Widgets & Privacy** | 14 | `settings`, `account`, `privacy`, `reports`, `feedback`, `reminders`, `galerts`, `gstats`, `widgets`, `setupcheck`, `hconv`, `greet`, `legacy`, `athar` | `web/app.js`, `web/riyad-social.js`, `web/widget-contract.js` |
| 10 | **Ten Qira'at Uncertified Drafts** | 22 | `qiraat`, `qimam`, `qread`, `qcmp`, `qdiff`, `qdrill`, `qlisten`, `qmutoon`, `qmatn`, `qpath`, `qlib`, `qbinfo`, `qbook`, `qsrc`, `qconv`, `qsim`, `qbm`, `qfind`, `qtimed`, `qsci`, `qpages`, `qmushafs` | `web/qiraat.js`, `web/qiraat/**` |

*(Sum check: 11 + 32 + 12 + 13 + 24 + 28 + 14 + 14 + 14 + 22 = **184** unique routes across all `web/*.js` modules, zero duplicates, zero omissions.)*

> **Brief 152 Update — N2 Local Group Khatmah Board (`#gkhatmah`) & N3 Local Family/Elder Mode (`#family`) (`3.39.16` / `v130`)**: Added 2 local-only, no-account routes (`172 -> 174` `app.js`+`qiraat.js` / `182 -> 184` all `web/*.js`). `#gkhatmah`: private on-device board with create/intention/30-juz(or 60-hizb/120-quarter), claim/release, mark done/undo, fair division helper (names or N), rotation +1, gentle rescue (no shame), copyable update + WhatsApp prefilled link-out only, sanitized JSON export/import, auto-delete date + delete with undo; multi-device live sync explicitly labelled gated. `#family`: global Elder Mode (`html.elder-on`, 124% base, enlarged Arabic/buttons, simplified Today card), one-tap wird + Undo, voice-first SANAD link (honest SR support check), separate local proxy marking with explicit `marked by` anti-impersonation label, and printable progress view (`window.print()`). Symmetric `ur`/`id` draft keys added.

> **Brief 132 Update — SANAD P1 (`#sanad`)**: Expanded offline deterministic intents (no AI/LLM, no scholar/fatwa/ijaza/scoring/dream/medical/legal rulings, tap-only mic) with AR+EN triggers and honest UR/ID fallback: prayer times, live next prayer (`pstate()`), adhkar (`m`/`e` fix), tasbih/counter (Arabic `الإعدادات` collision-free), qibla, zakat calculator, khatmah plan & live/empty wird progress, downloads, settings, ayah reference (`18:10`, `surah 18 ayah 10`, `١٨:١٠`, named surah+ayah), surah by number/name, istighfar (`dhikr {t:'ist'}` fix), library/hadith (`library` fix). Expanded honest refusal guard to fatwa, ijaza, recitation scoring, dream interpretation, medical, and legal requests.
>
> **Brief 133 Update — `ur`/`id` XL UI-Chrome Drafts**: Added **+640** builder-draft `ur` and **+640** builder-draft `id` UI-chrome-only entries to `XL` in `web/app.js` (`XL.ur` / `XL.id`: `685 -> 1,325`, 0 asymmetry). Missing static `L(ar, en)` keys dropped: `web/app.js` `2,244 -> 1,615` (`-629` each + `11` dynamic `SANAD` `NAV` replies = `640`); 5 non-qira'at web modules `2,930 -> 2,301` (`-629`); all 6 web modules incl. `qiraat.js` `3,272 -> 2,643` (`-629`); `STR_V2` remains `332/332` (`0` missing). No sacred text, no Hisn/hadith/tafsir/fiqh citations, no qira'at labels changed, English fallback kept, existing draft/native-review-pending notices retained (**`ur`/`id` native-speaker review remains gated**).
>
> **Brief 134 Update — Sharia-Student Qira'at Study Checklist (`#qpath`)**: Added a local-only (`S.qr.study` in `localStorage['athar.v2']`) 20-riwayat study checklist on `#qpath` in `web/qiraat.js` without duplicating `#qiraat`/`#qmutoon`/`#qbm` or adding new routes (`171` app+qiraat / `181` all `web/*.js` unchanged). Per reader/riwayah: Read / Listened / Reviewed toggles (`aria-pressed`), `x/20` touched progress summary with Read/Listened/Reviewed counts, reset with in-app confirmation sheet (cancel preserves marks, confirm clears), honest non-certification wording (personal study tracking only — NOT ijaza/certification/qualification/grading), direct links into existing routes (`qread`/`qdiff` for the 7 digital riwayat, `qmushafs` for the other 13 printed PDFs, `qlisten` for the 15 riwayat with mp3quran audio, `qmutoon`, `qimam`, `qsrc`), draft + licence labels retained on `#qiraat` and `#qpath`, AR+EN dynamic UI (`ur`/`id` fallback to English). No scholar content invented, no sacred text changed, no `docs/gated-manifest.json` change.
>
> **Brief 135 Update — `ur`/`id` XL Chunk 2, Residual Nav/Qira'at Labels & `id` Pill Fix (`3.38.1` / `v110`)**: Added **+714** builder-draft `ur` and **+714** builder-draft `id` UI-chrome-only entries to `XL` in `web/app.js` (`XL.ur` / `XL.id`: `1,325 -> 2,039`, `0` asymmetry, `0` empty values, `0` placeholder mismatches) plus `tab_qibla`/`tab_cards` in late `STR`. Missing static `L(ar, en)` keys dropped: `web/app.js` `1,615 -> 1,071` (`-544`); `web/qiraat.js` `368 -> 222` (`-146`); 5 non-qira'at web modules `2,301 -> 1,757` (`-544`); all 6 web modules `2,660 -> 1,973` (`-687`); `STR_V2` remains `332/332` (`0` missing). Fixed residual English nav labels (`Quran`, `Memorise`, `Calendar`), all `#qiraat` hub headings, tiles, draft/licence notices, and dynamic Imam/Rawi names (`28`) in `ur`/`id`, plus `#qpath` study checklist chrome. Fixed `id` now-prayer pill (`Sekarang Zuhur`) truncation by removing inline `nowrap`/`ellipsis` on `.fs-period` (`web/app.js`) and adding responsive wrap/clamp rules in `web/v2.css` across narrow widths (`320px`/`360px`/`390px`) without breaking `ar`/`en`/`ur`. No sacred text changed, no `docs/gated-manifest.json` change (`53` items unchanged), **`ur`/`id` native-speaker review remains gated**.
>
> **Brief 136 Update — Ember Defect Fixes (`3.38.2` / `v111`)**: Reproduced and fixed confirmed defects across `#adhkar` evening, `#search`/`#qsearch` `2:255`, fresh deep-link welcome sheet, `#qpath`, `#sanad`, and `#khatmah` (`XL.ur` / `XL.id`: `+22` each, `0` asymmetry). No new routes (`171` app+qiraat / `181` all `web/*.js` unchanged), no Qur'an/Hisn/hadith/tafsir data changes, no `docs/gated-manifest.json` changes (`53` items unchanged), `QIRAAT_DRAFTS_ENABLED = true` (draft-labelled, not certified).
> - **CRITICAL 1 (`#adhkar` evening)**: Added `type="button"`/`aria-pressed` on `ME_TABS`, `noshx` on `adhkarTtsBar()` and chapter note card (removed spurious `Share Device TTS for Adhkar (Non-Qur’an)` button), guarded `[data-ry-share],.shx` from incrementing counter, preserved focus on toggle/TTS/fav, and added honest unavailable/error handling + retry cap + watchdog to `dlVoice()`/`dlRead()`/`dlBar()` with `reciteListener` `onErr`.
> - **CRITICAL 2 (`#search` / `#qsearch` `2:255`)**: Shared `parseAyahRef()` (supports ASCII + Arabic-Indic digits); `#reader` aligns target ayah directly below sticky `.mp-top` via `appEl.scrollTop` (no `scrollIntoView` center overshoot on tall ayat) and re-aligns during `CHUNK` prepend; `#search` supports Enter to jump on exact ayah refs; `#qsearch` handles `2:255` lookup + Enter navigation + honest out-of-scope/invalid-ref states + mode-toggle focus restore.
> - **MAJOR 3 (fresh deep links)**: Deferred welcome setup sheet when opening any deep hash (`#khatmah`, `#qpath`, `#sanad`, `#search`, `#adhkar`, etc.) without marking `S.seenWelcome`, so deep links are immediately interactive while plain first entry (`/`) still offers setup.
> - **MAJOR 4 (`#qpath`)**: Added `noshx` on study/imam/curriculum cards (removed 17 spurious `.shx` share buttons), WCAG label-in-name `aria-label` on toggles, and focus preservation on Read/Listened/Reviewed/Reset/curriculum toggles. Kept NOT-ijaza and draft wording intact.
> - **MAJOR 5 (`#sanad`)**: Added `noshx` on all 3 cards, replaced emoji-only mic with SVG + `Voice`/`Stop` label (always rendered, disabled+explained when `!SR`), tap-only listening with 10s safety timeout + honest `[data-sanad-status]` feedback for unavailable/permission/no-speech/timeout/empty-Send, and focus preservation across submit & chips. No fatwa/ijaza/scoring/AI.
> - **MINOR (`#khatmah`)**: Added `type="button"`/`aria-pressed` on duration chips and `noshx` on active khatmah summary card.
>
> **Brief 137 Update — Deep-test fixes & `#qdrill` (`3.38.3` / `v112`, authored by Claude `origin/claude/137-deep-test-fixes` @ `dd33875cad9a5bc12721ea1e008914478e71cdaf`, reviewed/verified/merged by Antigravity `antigravity/137-merge-claude-fixes`)**: From a full 181-route sweep (en/ar, 390x844, night theme) and live checks of 3.38.1. One new route, `#qdrill` (`172` app+qiraat / `182` all): a local-only qira'at practice drill in `web/qiraat.js` (`S.qr.drill`, draft-labelled via `DRAFT()`, excluded from `shxScan`) that asks how a given rawi reads a highlighted word that differs between the seven printed riwayat (Farsh, or Farsh and hamzah), using `w/NNN.json` and `diff-index.json`; score, streak, best and up to 60 missed words, with My misses review, Compare the ayah and Forms and mutoon links; tile on `#qiraat` hub. Fixes: `#fasting` and `#hconv` crashed in Arabic with default digits (invalid locale `ar-EG-u-nu-latn-u-ca-islamic-umalqura`; now `HLOC()`); a language change now reloads the app so lists built at start follow the new language (`langReload()` in Settings, quick setup and the Golden cover); sheets are near-solid on glass themes (`--sheetBg` 92% / 96%); every CSS/inline font size under 12px raised to 12px (plus SVG chart labels in blessed-times dial, prayer and stats charts); `#topics` shows Arabic names only in Arabic; plurals ("1 ayah", "1 page", Arabic دقائق/آيات/صفحات); `#sanad` opens "al-kahf 10" at ayah 10, keeps newest reply in view, no stray share icons (also on `#riyad`); bottom "Show menu" handle hides clipped label; duplicate Way2Quran tile removed from `#qiraat` hub (still inside `#qmushafs`); Ask ATHAR waits at most 4 s for `/api/ask` and shows its form without waiting for Qur'an text; text boxes inherit app font; Riyad audience chips say "soon" instead of internal "R2" (still disabled/local-only). No sacred data or `docs/gated-manifest.json` changes (`53` items unchanged).
>
> **Brief 138 Update — `ur`/`id` XL Chunk 3 (`3.38.4` / `v113`, draft, native review pending)**: Added **+773** symmetric builder-draft `ur` and **+773** symmetric builder-draft `id` UI-chrome-only entries to `XL` in `web/app.js` (`XL.ur` / `XL.id`: `2,059 -> 2,832`, `0` asymmetry, `0` empty values, `0` placeholder mismatches; `STR_V2` remains `334/334`, `0` missing). Missing static `L(ar, en)` keys dropped: `web/app.js` `1,071 -> 593` (`-478`; remaining 593 are `moods` 190, `dawah` 150, `widgets` 115, `profile` 100, `sunnahs` 37, empty string 1); `web/qiraat.js` `234 -> 2` (`-232`; only `", "` and `" + "` punctuation remain); `web/muslim-plus.js` `69 -> 5` (`-64`); `web/hifz-studio.js` `222 -> 215` (`-7`); `web/muslim-tools.js` `153 -> 146` (`-7`); `web/riyad-social.js` `270 -> 261` (`-9`); `web/riyad-demo.js` `15 -> 14` (`-1`); 6 non-qira'at modules `1,771 -> 1,224` (`-547`); all 7 web modules `1,999 -> 1,226` (`-773`). Verified headless fresh across all `182` routes (incl. `#qdrill`, `0` pageerrors, `0` empty), `ur` (RTL) and `id` (LTR) 15/15 spot screens with draft notices retained, `320px/360px/390px` overflow/pill-truncation check (`0` issues both `ur` and `id`), and `en`/`ar` 9/9 regression spots. No sacred text, no Hisn/hadith/sunnah/dawah data changes, no `docs/gated-manifest.json` changes (`53` items unchanged), no qira'at certification claims (`22/22` incl. `#qdrill` stay draft + licence-labelled), no SANAD behaviour change. **`ur`/`id` native-speaker review remains gated (NOT native-reviewed).**
>
> **Brief 139 Update — SANAD Deterministic Intents Expansion & Ember Controls (`3.39.0` / `v114`, offline, not-a-scholar)**: Expanded offline deterministic intents in `sanadParse()` (`web/app.js`) across EN+AR (with symmetric UR/ID triggers where trivial) with **zero AI/LLM, zero religious rulings, zero sacred-data changes, and zero new routes** (`172` app+qiraat / `182` all unchanged):
> - **New intents**: Reader (with optional surah), Qur'an hub, printed/Warsh Mushaf, bare Search, Bookmarks/Favourites (count from `S.ubm`), Notes/Highlights (count from `S.notes`), Hifz/Memorise (`hifzstudio`, count from `S.hz.mem`), Hifz Review (`review`, due count from `hzDue()`), Hifz Mistakes (`mistakes`), Ramadan/fasting/suhoor/iftar/taraweeh, Hijri date & calendar (`hcal` via `hijri()`), Hijri/Gregorian date converter (`hconv`), Du'as (`moods`, `dualist`, `rabbana`, `ruqyah`), Tafsir (`qtafsir`, general or explicit ayah/surah), Kids, Journal, Qaida Nooraniyah, Stories, Names of Allah, Seerah, Privacy, Themes/Appearance (`settings {sec:'look'}` with current `S.theme`), Reading display (`readprefs`), Language switch help (`settings {sec:'lang'}` with current `S.lang` + reload note), Help / what-can-you-do listing, and anchored Today (`today` without colliding with `today's hijri date` / `ورد اليوم`). Fixed Arabic `ظهر` boundary so `المظهر` routes to Appearance rather than Prayer Times.
> - **Strengthened refusals (run first)**: Split into `SANAD_REFUSE_ALWAYS_RE` (always-listening / wake word / background mic / `يا سند`), `SANAD_REFUSE_3DAI_RE` (3D avatar/scholar, AI scholar/mufti/imam, human face avatar), and `SANAD_REFUSE_SCHOLAR_RE` (fatwa, halal/haram, ijaza, recitation scoring/grading, dream interpretation, medical, legal), with polite not-a-scholar wording and qualified-scholar / in-app navigation suggestions.
> - **Ember controls (`S.sanadMode`: `'faceless' | 'voice-only' | 'off'`, persisted in `localStorage['athar.v2']`, validated in `fixState()`)**: Explicitly labelled `Faceless` / `Voice-only` / `Off` controls visible in both `#sanad` (`[data-sanad-controls]`) and top-level `#settings` Appearance tab (`[data-sanad-set-card]`, never collapsed in `<details>`, does not flip `S.preset='custom'`). `faceless` shows geometric lantern SVG (no face) + tap-only mic; `voice-only` hides `.sanad-av` + tap-only mic; `off` hides `.sanad-av`, disables mic (even if `SR` exists), input, Send, and chips, and shows off banner. Never covers Qur'an (`#reader`/`#printed`). Empty-send hint retained.
> - **Symmetric `XL.ur`/`XL.id` drafts**: `+49` `ur` / `+49` `id` UI-chrome-only entries (`2,728` unique merged keys each, `0` asymmetry, `0` empty values, `0` placeholder mismatches; native-speaker review pending).
> - **Verification**: Fresh headless Chromium (`390x844`, CDP) `179/179 PASS` (cold deep-link `#sanad` no welcome sheet, Ember control states + mocked tap-only `SR` + persistence + Settings sync + Qur'an non-overlap, EN/AR new & prior regression intents incl. `المظهر`/`الظهر`/`العصر`/`الإعدادات`, refusal set incl. always-listening & 3D/AI scholar, UI nav/refusal landing, UR/ID spots, full `182`-route sweep `0` pageerrors / `0` empty). `docs/gated-manifest.json` unchanged (`53` items, `ok: true`, `0` certified).
>
> **Brief 140 Update — Ember Remaining Items Audit & Fixes (`3.39.1` / `v115`, UI chrome only, zero sacred data changes)**: Re-verified all 12 items fresh headless on `main` (`18a796a` / `3.39.0` / `v114`) before editing; fixed the 7 remaining defects (plus cold `#qdrill` load via Item 8), kept `172` app+qiraat / `182` all routes unchanged (`191` rendered incl. 9 `ry*` social sub-routes), `docs/gated-manifest.json` unchanged (`53` items, `ok: true`, `0` certified):
> - **Fixed now (7 items)**: (1) Hisn morning/evening UI chrome (`web/app.js`): explicit `Morning (23)` / `Evening (21)` tab counts, clarified evening substitution note, clean footer (`bundled text, unchanged`), share/copy uses `meText()` with evening label (no raw bracket leak), `#gtools` uses `meAuto()`; `web/hisn-data.js` untouched, audible TTS untested. (2) `#khatmah` `khWird(K)` math bug fixed so marking wirds advances same-session (`Wird 1→2→3→4`, `0%→3%→7%→10%`, `pos 0→20→40→60`) and persists on reload; `#khatmah` guards `D`; `#khplans` ensures `meta()`. (3) `qpath` renamed `"Qiraʾat study path"` / `"منهج دراسة القراءات"`, added to `#more` (`Learn` + search), dedicated `FIND_ALIASES` entry ahead of `qlib` (`qpath`/`study path`/`seeking knowledge`/`طلب العلم`), linked from `studentHubCard()`, draft + NOT-ijaza retained. (5) `#library` hadith search adds Search/Clear buttons, honest operator hint (`"exact phrase"`, `AND`, `OR`, `|`, `-word`, `*`), `<2` char guidance, and helpful empty-state card + reset (`web/lib-worker.js` verified untouched). (8) Added `drill` to post-`import('./qiraat.js')` re-render regex (fixes cold `#qdrill` stuck on `"Loading…"`) and added `#0B2A22` fallback background in `web/index.html` + `web/v2.css` (prevents pale/transparent first paint). (9) Added `wxStatusText()` across `todayWx()` `title`/`aria-label`, `skySheet()`, and `liveSkyCard()` honestly labelling `Open-Meteo (~10 km)`, staleness (`>3h`), offline/no-cache, unavailable, off, and preview (no fake live claim). (10) `#riyad` layout fixed in `web/v2.css` + `.ryquick` horizontal strip: zero overflow, zero truncated `.rynew .chips`, zero crushed `.rypost header .grow` across `320/360/390` in `en`/`ar`/`ur`/`id`; local/gated honesty retained.
> - **Already fixed & re-verified (5 items)**: (4) SANAD `faceless`/`voice-only`/`off` + persistence + `#settings` sync. (6) `ur`/`id` bidi at `320/360/390` (`0` overflow/truncation/raw tokens; `+26` symmetric `XL.ur`/`XL.id` entries -> `2,754` each, `0` asymmetry, native review pending). (7) Printed folio (`MP_SURAH` 0/114 diffs vs `MUSHAF_META.vpage`, `001/042/604.webp` verified, go-to updates with 0 off-by-one). (11) `#search`/`#qsearch` `2:255` + `٢:٢٥٥` + reader top alignment. (12) Cold deep-link welcome suppression (`seenWelcome: false`) + `22/22` qira'at draft labels incl. cold `#qdrill`.
> - **Verification**: `node --check` 4/4 exit 0; `check-gated-manifest.mjs` `ok: true` (`53` items); headless Chromium CDP `191/191` routes (`0` pageerrors, `0` empty, `0` error boxes, `22/22` qira'at draft labels).
>
> **Brief 141 Update — `ur`/`id` Residual XL Chunk (`3.39.2` / `v116`, draft, native review pending)**: Added **+589** symmetric builder-draft `ur` and **+589** symmetric builder-draft `id` UI-chrome-only entries to `XL` in `web/app.js` (main `XL`: `2,754 -> 3,343` each; full runtime `XL` incl. 8 late blocks: `2,895 -> 3,484` each; `0` asymmetry, `0` empty values, `0` placeholder mismatches; `STR_V2`: `335` `en`/`ar`, `336` `ur`/`id`, `0` missing). Missing static `L(ar, en)` / `lbl(ar, en)` keys dropped: `web/hifz-studio.js` `215 -> 0` (`-215`); `web/muslim-tools.js` `147 -> 0` (`-147`); `web/muslim-plus.js` `5 -> 0` (`-5`); `web/app.js` `593 -> 365` (`-228`; `widgets` 115->0, `profile` 100->0, `QULC` 1->0, `sunnahs`/`MOODS` UI headers 10->0, plus 2 shared keys matching `dawah`); `web/riyad-social.js` `261 -> 257` (`-4` shared); `web/riyad-demo.js` `14 -> 14` (`0`); **6 non-qira'at modules unique union `1,225 -> 636` (`-589`)**; `web/qiraat.js` `2 -> 2` (`", "` and `" + "` punctuation only, `0` UI-chrome words); **all 7 modules unique union `1,227 -> 638` (`-589`)**. **NOT claimed complete** — exact post-141 remainder is **`636` non-qira'at** (`web/app.js` `365`: `148` `dawah` + `216` Dorar sunnah/hadith/mood citation items + `1` empty `""`; `web/riyad-social.js` `257`; `web/riyad-demo.js` `14`) / **`638` all 7**. Verified `node --check` 6/6 exit 0, `check-gated-manifest.mjs` `ok: true` (`53` items unchanged, `0` certified), headless Chromium CDP: cold `#qdrill` (`3.39.2`, draft-labelled), `191/191` routes (`0` pageerrors, `0` empty), `22/22` qira'at draft labels, `ur` (RTL) & `id` (LTR) across 17 spot screens × `320/360/390px` (`0` overflow, `0` truncation, draft notices retained), `en`/`ar` 10/10 regression spots (`0` pageerrors, `0` overflow). No sacred text, no Hisn/hadith/sunnah data changes, no live promote/redeploy (live stays `3.38.2` / `v111`). **`ur`/`id` native-speaker review remains gated.**
>
> **Sync Rule (after Brief 141 merge)**: **Claude and Antigravity must both sync from new `main` before any writing.**
>
> **Brief 143 Update — Qira'at practice filters (`3.39.5` / `v119`, Claude)**: `#qdrill` in `web/qiraat.js` gains a surah select (only surahs with differences) and a rawi select (`S.qr.drill.su` / `.rw`); with a rawi other than Hafs it asks only words where that rawi differs from Hafs. A "Your score by rawi" card (`S.qr.drill.by`) and a "Practise this surah's differences" button on `#qcmp`. No new routes (`172` app+qiraat / `182` all). Tested at 390x844 in English and Arabic; the 33 `q*` routes sweep clean.

---

## 3. Gated & Rights Registry Summary (`docs/gated-manifest.json`)

Validated via `node tools/check-gated-manifest.mjs` (`ok: true`, 0 errors):

| Metric | Count | Details |
|---|---:|---|
| **Total registered items** | **53** | Tracked in `docs/gated-manifest.json` |
| **Scholar-certified (`visible: true`)** | **0** | Pending formal scholar certification workflow |
| **Visible uncertified-draft-labelled** | **33** | Non-empty source + licence required; Ten Qira'at visible as drafts per owner approval (Arwa, 2026-12-24, `QIRAAT_DRAFTS_ENABLED = true`) + `khatmah-gift-dedication-copy` |
| **Hidden / gated (`visible: false`)** | **20** | Not enabled or unbundled in app |
| **CC BY-NC-SA 4.0 NON-COMMERCIAL** | **9** | `mutoon-durra`, `mutoon-jazariyya`, `mutoon-tayyiba`, `mutoon-tuhfa`, `qiraat-books-34`, `qiraat-sci-asbab-wahidi`, `qiraat-sci-gharib-ibnqutaybah`, `qiraat-sci-hujjat-index`, `qiraat-sci-shatibiyya-links` (**NO commercial use** without relicensing/replacement) |
| **Unstated / unverified external terms** | **18** | 15 `qiraat-riwayah-*` mp3quran.net entries, `qiraat-diff-13-overlay`, `mutoon-shatibiyya`, `tafsir-expansion-extra` |

### Key Gated / Off Capabilities (`visible: false` or local-only)
- **AI & Scholarly Gates**: AI tajweed scoring, AI fatwa chat, 13-riwayah CSV overlays (`qiraat-diff-13-overlay`), extra tafsir expansion (`tafsir-expansion-extra`).
- **Public Social & Backend Gates**: Public Riyad UGC, profiles/DM, public leaderboards, dawah external embeds, social auto-post, Firebase/backend accounts.
- **Native, Payments & Media Gates**: Native iOS/Android widgets/watch/CarPlay/app-blocking, charity giving payments, unbundled calligraphic/IndoPak fonts (`font-mushaf-kufi`, `font-vocalized-ruqah`, `font-thuluth`, `font-diwani`, `font-maghrebi`, `font-indopak-nastaliq`), isolated per-word audio.

See `docs/GATED-FOUNDATIONS.md` for full unblock criteria and owners.

---

## 4. Coordinator Branch Audit (vs `main` @ `4f2a8edc652e651ccf12d55e1fd48de6bdd0e7c9` -> Brief 141 merge)

**Total named remote branches on `origin`**: **`109`** (after pushing `antigravity/141-urid-residual`)

| Prefix / Group | Remote Count | Ancestor of `main`? |
|---|---:|---|
| `main` | 1 | Base (`4f2a8ed`) |
| `antigravity/*` | 88 | **88 / 88 YES** (after Brief 141 merge) |
| `claude/*` | 2 (`claude/3.32.0-qiraat-on` @ `fa30007f`, `claude/137-deep-test-fixes` @ `dd33875c`) | **2 / 2 YES** |
| `feat/*` | 10 | **9 / 10 YES** (1 classified exception below) |
| `feature/*` | 3 | **3 / 3 YES** |
| `fix/*` | 2 | **2 / 2 YES** |
| `merge/*` | 1 | **1 / 1 YES** |
| `preview/*` | 1 | **0 / 1** (classified exception below) |
| `qul-data` | 1 | **0 / 1** (classified orphan data branch below) |
| **Total Remote** | **109** | **106 ancestors, 3 classified non-ancestors** |
| **Local Branches** | All checked | **0 non-ancestors** (all local branches are ancestors of `main`) |

### 3 Remote Branches Ahead / Not Ancestors of `main` (ALL Classified)

| Branch | Head SHA | Ahead / Behind `main` | Merge-Base | Classification | Policy / Action |
|---|---|---|---|---|---|
| `origin/qul-data` | `262cfdf9427e907e82734d36507b75413fe5adc1` | 39 / N/A | None (orphan) | Intentional static data branch (QUL study data: lemmas, stems, mutashabihat, Mushaf v4 fonts) | **DO NOT MERGE · DO NOT DELETE** |
| `origin/preview/awaiting-certification` | `0858408474c9509ab757c9e6a3080ad98f1d9323` | +1 / -248 | `f1ca05c8` | Gated riwayat preview awaiting scholar certification (`docs/CERTIFICATION.md`, `web/riwayat/*`, `tools/build-riwayat.py`) | **DO NOT MERGE · DO NOT DELETE** |
| `origin/feat/3.7.0-074-091` | `3f7937438d1cb7d600839cfb66dfb4a727a01473` | +1 / -242 | `b3028dea` | Superseded Claude 3.7.0 preview — all functional items ported in Brief 313 (`ed26228`) and verified present in `main` (`3e76a6a`) | **DO NOT MERGE OLD PREVIEW · DO NOT DELETE** |

---

## 5. Line-Level Verification Evidence: `origin/feat/3.7.0-074-091` in `main` (`3e76a6a`)

Every functional change in commit `3f7937438d1cb7d600839cfb66dfb4a727a01473` (`web/app.js`, `web/lib-worker.js`) was verified directly on `main` (`3e76a6a`):

| Preview Item | Evidence on `main` (`3e76a6a`) | Status |
|---|---|---|
| **Brief 080** — Side-by-side translation compare (`S.trPair`) | `web/app.js:4186` (`[data-atc]` chip in `ayahSheet()`), `web/app.js:4831-4837` (`trCmpSheet()`, `[data-tcs]`, `[data-tct]`, global click listener) | **PRESENT** |
| **Brief 075** — Stepped reveal & peek count on `#review` | `web/app.js:3003-3012` (`S.hz.peek`, `[data-part]`, `[data-steps]`, `[data-w="1"]` Next word, `[data-w="3"]` Three words) | **PRESENT** |
| **Brief 085** — Hadith search operators (`"phrase"`, `-word`, `\|`, `OR`, `wor*`) + UI hint | `web/lib-worker.js:10-17` (`matcher(q)`, extended in Brief 094 to also support `AND`), `web/app.js:4871` (`#library` hint line) | **PRESENT** |
| **Brief 086** — Sun-over-Kaaba dates card on `#qibla` | `web/app.js:4840-4843` (`shadowTimes()`, `shadowCard()`, `[data-shadow]` inserted after `.qibla-card`) | **PRESENT** |
| **Brief 082** — Du'a repeat counter & Wake Lock on `#moods` | `web/app.js:7232-7233` (`[data-mrep]`, `[data-mzero]`, `[data-mn]`, `navigator.wakeLock`, `[data-awake]`; plus Brief 101 `[data-msay]`) | **PRESENT** |
| **Cold `#review` fix** (load `quran-data.js` before reading `D`) | `web/app.js:2996-2997` (`if(k&&!(D&&D.length))` + `ensureQuran().then(...)`) | **PRESENT** |
| **Cold `#timetable` / `#daytimes` fix** (re-render when `adhan.js` / rules load) | `web/app.js:716` (`import(ADH_URL)` includes `'timetable','daytimes'`), `web/app.js:727` (`timesChanged()` includes `'timetable','daytimes'`) | **PRESENT** |
| **3.7.0 `XL` `ur` / `id` strings** | `web/app.js:4827-4829` (both dictionaries present for 075/080/082/085/086) | **PRESENT** |
| *Stale `3.7.0` version string & `v59` cache* (`web/app.js`, `web/sw.js`) | Intentionally superseded by `3.36.1` / `v106` | **SUPERSEDED (INTENTIONAL)** |

---

## 6. One-Side Features Report

**NONE** outside the 3 classified remote branches in Section 4:
- Zero unmerged Claude-only features missing from `main` (`claude/3.32.0-qiraat-on` and `claude/137-deep-test-fixes` @ `dd33875c` are both ancestors of `main` after Brief 137 merge).
- Zero unmerged Antigravity-only features missing from `main` (all `88/88` `antigravity/*` remote branches and all local branches are ancestors of `main` after Brief 141 merge).
- Zero missing items from `origin/feat/3.7.0-074-091` (all 8 functional items verified line-by-line in Section 5).
- Classified branches held intentionally out of `main`: `origin/qul-data` (data), `origin/preview/awaiting-certification` (gated riwayat), `origin/feat/3.7.0-074-091` (superseded preview).
