# ATHAR Sync Handoff

## 3.99.73 (Claude, 2027-01-02)
- Today > Listen today: two cards per row, the rest below (no sideways strip). It also shows on a first start, before the Qur'an data has loaded (`data-ayah-wait`).

## 3.99.72 (Claude, 2027-01-02): the King Fahd coloured tajweed mushaf is part of the app
- New copy `tj` in `PRINTED_MUSHAFS`: 604 pages in `web/packs/hafs-tajweed/` (about 52 MB, built into Android, opened page by page on the web), drawn from the Complex's own colour fonts (QPC V4, 1441H) by `tools/mushaf-lines/gen-tajweed.py`. **Generated files: never edit them by hand.** The fonts are for free use only, so the app must stay free.
- Every page holds the same ayahs as New Madinah, so `tj` shares its place and bookmarks (`riw:'N'`). Its own line and mark places are in `geom.json`; use `geomOf(kind)` / `geomLoad(kind)`, not `__mpGeom`, in any code that handles both.
- One step more in every page mushaf: double tap goes words, frame, 100%, close view, then the same page in `tj`, and the next double tap is back on the reader's own page (`S.tjFrom`, `p.step`). Owner ruling: the coloured page is a visit. It is never saved as the last mushaf, never reopened in place of the reader's own, and the old round before it is unchanged. Also a 3D button under the top bar and a row in the View sheet. `web/tajweed-step.js` gives Majeed, Tayiba and the riwayat mushaf the same button.
- Owner ruling: in every Quran reader the header, footer and every floating control lie OVER the page and leave together after 3 seconds, leaving the page full screen. One controller: `qbTarget`/`qbSet` in `app.js`, `body.qclean` while they are away. A new floating control on a Quran page must follow `qclean`.
- Fixed: a tap on the page-font mushaf (`qpage`) also pressed the prayer log (both used `data-qp`).
- Reciters: gold medallions for the initials; a person can add his own picture for a reciter (kept on the device, `athar-covers-reciters` cache). Shipped photos need a free licence with credit (`RECPH`).
- Recitation bar (`#athar-mp`): one row (`.amp-one`) with every control, the lowest thing on the screen; docks and the navigation sit above it.
- Auto-scroll: changing the mushaf keeps the joined strip and the exact place (`VS.frac`); pages join with no empty space.
- Guidance (docks, first tour, small tips): see-through, gone after 3 seconds, shown once after installing and never again by itself (`changedIn` no longer brings a guide back). Settings > page guidance still opens each one in full.
- The older `tajweed` copy is a scan of another publisher's print. It is kept and now named "scanned print".

## 3.99.71 (Claude, 2027-01-02): the living scene is the main page again
- 3.99.66 hid `.hero.living`, `[data-qt-arc]` and `.tmore` on Today. Owner ruling: they come back, unchanged.
- The Today map is its own page, `daymap` (parent: Today), in the 3D artwork tile look; an artwork door right under the scene opens it. All 19 duties, states, routes and the list view are kept.
- **Speed changes of 3.99.70 are taken out** (owner: speed comes after all additions). The notes on `data-has` and `boot.js` in the next section do not apply until `claude/later-speed` is joined.
- 3D look for newer parts: map list rows, mushaf badges (pictures instead of emoji; the size stays on the card's last line), the centre of the 99 Names misbaha. Compared 238 pages with 3.99.65 and 3.99.68: no artwork or scene missing.
- The growth plan card now sits after the arc, not above the scene. New flow check: Today must open on the scene.

## 3.99.70 (Claude, 2027-01-02): faster start, screen readers, Today map artwork
- Speed: `body:has(...)` and `html:has(...)` made every DOM change (the clock too) recompute the whole page. They are now `body:where([data-has~=name] *)`; the names are set by the small marker at the end of `web/boot.js`. **Do not write a new `body:has()` or `html:has()`**: add a name to that list. `phase-b.js` reads all sizes first and writes after; `env-sky.js` measures at most every 400 ms; `contrastFix` reads the colours once. Lab phone (4x slower CPU): main thread blocked 8.7 s before, about 3.4 s after, **with the scene hidden**. With the living scene showing, the lab gain is within noise: painting the scene dominates.
- Screen readers: radio and tab chips carry one state only; planner steppers no longer get a garbled label; progress bars, prayer lanterns and the statistics strip are named; the map card is no longer a button inside a button; the guide card has its own colours.
- `today-state-map.js`: emoji replaced with `art/obj` pictures. Ids, duties, states and routes unchanged.

## 3.99.69 (Claude, 2027-01-02): growth plan quiz's Close link moved clear of the floating menu button (welcome-plan.css only).

## 3.99.68 (Claude, 2027-01-02)
- Muslim tools (`gapp`) and the golden tools page (`gtools`): every tool is an artwork tile (`gArt` in `chunk-golden.js`, `.qh-tile`), 3 per row on phones, name on the picture. All destinations kept; the `gtools` qibla row became a tile; Rabbana duas and Ramadan added to `gapp`.
- Names of Allah (`names`): new first tab, a round 99-bead misbaha with the name in the middle; each tap moves one bead. Place kept in `S.nmBeads`. "Name of the day" and the full list are unchanged.
- `--sky-ink` (set on body): use it for text that sits on the sky inside `.gq` pages.
- Joined Antigravity 3.99.64 and 3.99.66. From 3.99.65 the version is kept but its removal is undone: owner ruling 2027-01-02, all 11 story episodes are back, and 17 new story cards were added (4 chosen-episode sets, 1 single, 12 playlists). Do not remove stories again.

## Claude branch claude/welcome-growth-plan: growth plan (خطة نموّك), 3.99.67/v370, merged (#17) and live

- New `web/welcome-plan.js` + `web/welcome-plan.css` (listed in `index.html` and `CORE_ASSETS` in `sw.js`). Pages `wplan` (map.js section prog, More > My progress > Today's goal) and `wquiz` (DETAIL of wplan). Today gets one card after the State Map (`[data-wq-card]`), drawn on the State Map's `.scr`, listeners on the card only.
- Flow: 8 one-screen questions (prayer, Qur'an, meaning, hifz, adhkar, du'a, character, learning; each skippable) + daily minutes + quiet time -> garden of 8 plants (seed/sprout/young plant/tree, words only, no scores) -> up to 3 focus areas (prayer first when it needs care) -> four-week path that adds one or two steps a week -> Today steps with lanterns -> weekly check (too much / about right / more / pause) -> re-check after week 4 shows then -> now.
- Every step opens an existing screen (tracker, salah alerts, qadasalah, adhkar c:26/c:0 m/e/c:1, nafl, qaida, reader, khatmah, qtafsir, wbw, topics, hifzstudio, review, tasbih, rabbana, moods, dualist, heart, reflect, journal, names, seerah, library, pause). No new religious text, no Qur'an text touched, SANAD unchanged.
- Data: `S.wq` inside the main saved object (goes into the backup; no new localStorage key). Reminder: one `S.rems` entry id `wqplan`, prayer-relative, then `scheduleAlerts()`.
- Gates: join-check, no-loss, architecture, phase-a, standard-scale all pass. Version not bumped (join-check --fix at join time).
- Art (2nd commit): ATHAR's own art only. Scene paintings (`art/scene/garden-*`, `niche-dawn`, `paper-amber`, ...) with floating 3D objects (`art/obj/*`) on the quiz screens, plan banner and Today invite; each area and step uses its 3D object; week path stations sprout -> palm -> grove -> fruit. Diagrams: the weekly loop wheel (6 stops, animated dot), a hub-and-spoke per area (tap a spoke to open the tool), and "growth across rounds" (plants per round, no numbers). All motion stops under reduced motion or Settings motion off.
- Polish (3rd commit): icons switched to the lifelike gold-and-green set (`icons3d/*-3d`, `art/env/i-*`), scenes to the dusk mosque paintings (`art/w*`) with slow drift, rising light motes, light rays, a tilt that follows the finger, floating icons with halo and shadow, plants that sway, a light burst when a lantern is ticked. Quiz reworked: pick-several "what you hope for" (moves those areas forward in the focus), yes / not-now reminder cards, a build screen that lists the plan's real first week as it is put together (no invented analysis), and a "start with this?" card that can swap the first step (`S.wq.skip`). No testimonials, countdowns, paywall or email.
- Plans (4th commit): 10 ready plans (Light of Fajr, Back to prayer, 30 days with the Qur'an, Understand your prayer, Juz' 'Amma by heart, A calm heart, A quiet night, A du'a habit, Friday light, Know your faith), each a four-week arrangement of existing screens with its own painting. New pages `wplans` (library) and `wpd` (one plan: plants it waters, four-week timeline with minutes bars), both DETAIL in map.js. Up to two plans join the main plan on Today (`S.wq.plans`, `S.wq.pstart`); suggestions follow the focus areas and hopes. Plan screen gains a rail of suggested plans and this week's lanterns (lit days only, no counts of missed days). Al-Kahf shows on Fridays only.
- More (5th commit): 6 more plans (Ready for Ramadan, Sunnahs of the day, Dhikr on the move, Faith at home, Calm in hard moments, Journey through the 99 Names), 16 in all, with topic chips in the library (Prayer, Qur'an, Heart and dhikr, Learning and home, Seasons). A plan whose four weeks have passed shows a harvest card (start again or choose another) and its steps leave Today. The garden gains a Flower view: one petal per area that grows with its stage, tap a petal for what helps it. New steps open existing screens: ramadan, fasting, sunnahs, walk, family, stories, calm.
- First run: `quickSetup` finish() in `app.js` now opens `wquiz` when there is no plan yet (Skip and "Yes, I prayed" keep their paths; Today shows the plan invite card). `join-check` asks for the next version number because app.js changed: take it with `--fix` at join time.
- Not done: not seen in a real browser here (scripted DOM run in both languages only); real-device check; first-run hook from quickSetup's last step; Living Tree leaf; Urdu/Indonesian strings.

## 3.99.66 / v369 / 289: Today State Map مخطط الحال (Arwa approved join + deploy)

- Replaced Today top presentation with fixed spatial **State Map** (`web/today-state-map.js` + `web/today-state-map.css`, linked in `web/index.html` and precached in `web/sw.js` `CORE_ASSETS`). Reuses existing Today data/state/logging/routes (`S.trk` / `ATHAR_QUIET.mark`, `pstate`, `S.adDay`, `S.tasDay`, `S.kh`, `S.pos`, `S.nafl`/`S.rwt`).
- Fixed spatial plan (`data-today-map="state-map"`): 5 fard prayer nodes (`fajr`, `dhuhr`, `asr`, `maghrib`, `isha`; double border, >=64px, Western numerals) around perimeter + `data-today-centre` (`data-now-duty`, `data-next-prayer`, live countdown; Friday surfaces Al-Kahf `reader` s:18, night surfaces Al-Mulk `reader` s:67, else Rest) + fixed satellites (`morning-adhkar`, `evening-adhkar`, `post-prayer-adhkar`, `sleep-adhkar`, `wird`, `khatmah`, `hifz`, `ayah`, `tasbih`, `sunnah`, `qada`, `kahf`, `mulk`) + header `near-masjid`, date/Hijri, language, settings, and persisted Map/List toggle (`data-today-mode-toggle` / `data-today-list`, `S.todayViewMode`). No streak/coins/%/shame on Today.
- Below plan preserved: existing Today sections (calendar, weather/iqamah, ayah card, first-days, share/support) + all 28 Quick Tools fully expanded at bottom. Counts intact: 57 mushafs / 8,792 Heritage / 265 videos / 107 scholars / 30 speakers / 28 Quick Tools. No `sanad-*` file; SANAD unchanged; no Qur'an/Hisn/hadith data change; no simulated-time feature added (none existed).
- Joined to `main` and deployed to live (Arwa approved). Ember held (not told). Not done: real-device (iPhone/Android) visual/touch proof owed.

## 3.99.65 / v368 / 288: Kids zero prophet figures ruling (Arwa approved join + deploy)

- Applied Arwa's zero-figures ruling to Starter 26 kids whitelist in `web/yt-list.js`: removed/held 11 prophet-story episodes — 3 Luqmay with drawn incomplete-face/back-view figure evidence (`PyWPFZlNa-E`, `RCWWTUyi4eQ`, `pbpCyBL4N3E`) + 8 unverifiable prophet-story episodes held out of live whitelist until full spot-watch proves zero figures (Zaky `1-nA03s8a44`, `U7af2isLy0E`; entire بيوت منورة / Hala Samir card `70XfM1Pdqig`, `jvAIAiGpdb8`, `QD7slvWQTDU`, `6mpS97H5mGw`, `FsmNm3s4DT4`, `gGFafs3lo1w`).
- Kept pending (`review_status: "pending"`, thumbnail-clean only, NOT claimed verified): Luqmay `q1iEYaO7PtE` (Prophet Isa and Maryam), Zaky `LGCm2IPlIsU` (Nuh), `c2I-MdrBkUY` (Yunus), `6EXrjclUOEQ` (25 Prophets Song); Omar & Hana and Dada and Me unchanged (non-prophet).
- Counts: videos/cards `266 -> 265` (deleted بيوت منورة card only; updated in `tools/phase-a-gates.mjs` and `tools/standard-scale-gates.mjs`); Starter 26 kids whitelist `5 cards / 27 eps -> 4 cards / 16 eps` (1+3+6+6). Other counts intact: 57 mushafs / 8,792 Heritage / 107 scholars / 30 speakers / 28 Quick Tools. No `sanad-*` file; SANAD unchanged; no Qur'an/Hisn/hadith data change.
- Joined to `main` and deployed to live (Arwa approved). Ember held (not told). Not done: full-episode spot-watch on the 4 remaining thumbnail-clean prophet episodes and real-device proof owed.

## 3.99.64 / v367 / 287: Mushaf badges three states, Label A (Arwa approved)

- Mushaf tile badge now says what a tap does, EN+AR, on the all-mushafs grid (#mushafs/#gw2q) and the downloaded shelf: 📖 مفتوح/Open when downloaded or built-in ready (fresh: reader, majeed), 🌐 أونلاين/Online for the 7 editions that open and read online without downloading (new, tajweed, q-all, shubah, tayiba, golden, warsh2; New Madinah Online until downloaded, then Open), ⬇ تنزيل/Download + size for Green Hafs, Warsh and the 46 printed PDFs that cannot be read until downloaded. Icon-only under 360px, full text in aria-label; Download state keeps desaturation, Online is lighter so it does not look disabled.
- Preview sheet, order New Madinah → Green → Warsh, search/chips/RTL, 4-per-row and all counts unchanged. Files: `web/quran-nav.js`, `web/order.css`, this handoff (+ join-check version files). No `sanad-*` file; SANAD exactly unchanged; no Qur'an/Hisn/hadith data change.
- Joined to `main` and deployed to live (Arwa approved join + deploy). Not done: real-device badge feel (iPhone/Android) owed, headless verification only.

## 3.99.63 / v366 / 286: Muse's language and video-name branch joined, final review of 3.99.60 to 3.99.62

- Joined `muse/ur-id-guidance-video-names` (guidance in Urdu and Indonesian, dictionary fixes, longer video titles). Its title rule was overridden in phase-b.css, fixed there.
- Qur'an page with its twenty doors: names and tips in Urdu and Indonesian (drafts). The qira'at tile says "seven riwayat" again.
- New `node tools/loss-compare.mjs <older ref>`: lists files, screens, helpers, controls, words and saved keys an older version had and this one lacks. Run against 3.99.48, 3.99.53 to 3.99.62 and the tools' branches: no file, screen, helper or saved key is gone; the eye button became a tap on the mushaf.
- All branches of this round are in main. Waiting for a native reader: Urdu and Indonesian.
## 3.99.62 / v365 / 285: Qur'an organised into 20 doors (Arwa approved, اعتماد التنظيم الكامل)

- Qur'an page now shows ONLY 20 doors (full-bleed ATHAR artwork, name on the artwork, columns 3/4/6/8, EN+AR RTL): Standard Text Mushaf, Quran Majeed, Golden Quran, Tayiba Mushaf (separate, never merged), Printed Mushaf (New Madinah > Green), Qira'at, Tafsir, I'rab, Downloaded Mushafs, Mushaf Library (57, 4 per row on phones, first-pages preview, downloaded state), Listening, Hifz & Repetition, Khatmah & Wird (separate from hifz), Kids Mushaf/Noorani (parental gate), Text & Translation, Search & Go To, Bookmarks, Download Mushafs, Ayah of the Day, Qur'an Library. No surah/text/search directly under Qur'an.
- Each door interior lists ONLY its related existing functions; nothing removed, everything within 2 taps. Standard/Text still open the original interior unchanged; #quran/<tab> and #quran/<tab>/standard|text keep working, #quran/door/<key> opens a door. Living Tree gains the 20 door leaves. Guidance quran steps updated.
- Files: `web/quran-hub.js`, `web/map.js`, `web/sidebar-pilot.js`, `web/guidance.js`, this handoff (+ join-check version files). No `sanad-*` file; SANAD exactly unchanged; 28 Quick Tools unchanged; counts intact.
- Not done: real-device proof owed (headless Playwright only).

## 3.99.61 / v364 / 284: Mushaf preview fix, 4 per row (Arwa approved)

- Mushaf tiles now show the real first-page/cover image filling the whole button (`object-fit: cover`), with a simple dark background, no big background card, and no eye icon anywhere.
- Badge shows 📖 Open/مفتوح when downloaded/ready and 🔒 Closed/مغلق when not (not-downloaded desaturated at `saturate(.55)`), with name + existing status/size on a small bottom gradient strip.
- Grid is 4 per row on phones (320/390), 6 on iPad, 8 on desktop, shared across the All-mushafs grid and the downloaded shelf on the Qur'an page. Tapping the tile (`data-m-open` / `data-qm`, recorded as replacements for `data-m-look` / `data-qm-look` in the no-loss ledger) opens the existing first-pages preview sheet unchanged; order New Madinah → Green Hafs → Warsh and all counts preserved.
- Files: `web/covers.js`, `web/order.css`, `web/phase-e.css`, `web/quiet.css`, `web/quran-nav.js`, `web/stress-fixes.js`, `web/tasbih-center.js`, `docs/architecture/ledger-2026-12-31.json`, `web/app.js`, `web/sw.js`, `mobile/android/app/build.gradle`, this handoff. No `sanad-*` file; SANAD exactly unchanged.
- Not done: real-device (Android/iPhone) proof is owed (headless Playwright only so far).

## 3.99.60 / v363 / 283: Qur'an page hub, both entries (Arwa approved)

- Qur'an page is now a general hub of 12 collections only (full-bleed ATHAR artwork tiles, name on the artwork, columns 3/4/6/8): Standard Mushaf, Mushaf Editions, Text & Translation, Library, Listening, Download Mushafs, Khatmah, Repetition & Hifz, Noorani Qaida, Kids, Tafsir & I'rab, Qira'at. No surah list or text directly under Qur'an.
- Both entries kept: Standard Mushaf (reading home) and Text & Translation (search/study home) open the same interior — the original Qur'an screen unchanged plus an interior bar (surahs/juz/bookmarks, Go to, word search, qira'at, translation, tafsir, i'rab, editions, downloads, listening, repetition, hifz). Nothing removed; old #quran/<tab> addresses open the interior, #quran/<tab>/standard|text name the entry (map.js URLP). Living Tree gains both entry leaves. Guidance quran steps updated.
- Files: `web/quran-hub.js` + `web/quran-hub.css` (new), `web/index.html`, `web/sw.js`, `web/map.js`, `web/sidebar-pilot.js`, `web/guidance.js`, this handoff. No sanad-* file; SANAD exactly unchanged; counts intact.
- Not done: Arwa's generated tile images not yet supplied (existing ATHAR art/obj + art/scene used; prompts in athar-testing quran-page-artworks); real-device proof owed.
## Muse branch: Urdu/Indonesian guidance, lang-xl fixes, video card long names

- Reviewed `web/lang-xl.js` Urdu and Indonesian drafts and fixed 8 clear errors (wrong words `Reader` in `ur` and `Due now` in `id`, archaic `Built-in` in `ur`, Urdu gender grammar in TTS note, leftover English `Downloads`/`Files` in `ur` and `Timer` in `id`, and duplicate object-literal keys `Search settings`/`Search tools` in `ur` and `id`). Draft/native-review-owed status kept.
- Added Urdu (`ur`, RTL) and Indonesian (`id`, LTR) translations for all 25 page guidance entries and UI chrome in `web/guidance.js`, and wired `txt()` and `dock.dir` so `ur`/`id` are selected directly when active. Native `ur`/`id` review is still owed.
- Updated cinematic video card titles and person names in `web/lessons.css` (`.yc b`, `.yh b`, `.ls-r.v b` up to 3-line clamp; `.yc small`, `.yh small`, `.ls-r.v small` up to 2-line clamp with `bottom: 34px` title clearance and higher `34%` gradient start) so the longest real EN/AR titles and person names fit inside the reserved height without overlap or dots, keeping card height identical (`aspect-ratio: 1` / `1.06`) and cinematic card preserved.
- Fixed Windows `fileURLToPath` path handling in `tools/architecture-gates.mjs` (gate repair only, no logic change) so all 5 gates run and pass on Windows.
- Files: `web/lang-xl.js`, `web/guidance.js`, `web/lessons.css`, `tools/architecture-gates.mjs`, `web/app.js`, `web/sw.js`, `mobile/android/app/build.gradle`, `ATHAR-SYNC-HANDOFF.md`.
- Not done: native-speaker review of Urdu and Indonesian strings (`web/lang-xl.js`, `web/guidance.js`) is still owed; real-device visual/overflow proof (iPhone/Android) and headless Playwright screenshot proof (Playwright not installed in this environment) are still owed.

## 3.99.59 / v362 / 282: P2 bundle 1 (rebased on 3.99.58)

- Ships adaptive `--gold-text` contrast + 40-theme contrast sweep in `phase-a-gates.mjs`, after-Isha "Fajr tomorrow" labelling, printed mushaf loading skeleton/preload-swap/retry + guidance yield, bounded 4s-per-base `qget`/`qBin` timeout + retry on `qlex`/`qpage`, and clearer tool-count + zakat entry-date labels.
- Files: `tools/phase-a-gates.mjs`, `web/app.js`, `web/chunk-misc.js`, `web/chunk-qtools.js`, `web/guidance.css`, `web/guidance.js`, `web/quiet.js`, `web/sw.js`, `web/tokens.css`, `web/tools-hub.js`, `web/v2.css`, `mobile/android/app/build.gradle`, `ATHAR-SYNC-HANDOFF.md`.
- Not done: real-device (iPhone) proof is still owed (headless Playwright only so far).

## 3.99.58 / v361 / 281: Antigravity's 3.99.57 checked

- Its 17 new lesson and children's items had no stored picture and could be black without a connection or in the Android app: they now use the app's own pictures.
- `node tools/join-check.mjs --fix` sets the version everywhere (3.99.57 had left Android behind).
- Waiting for the owner: watch the children's stories about prophets (Luqmay, Zaky, Buyut Munawwara) and confirm that no prophet is drawn in them. Not checked here.

## 3.99.56 / v359 / 279: Antigravity's 3.99.55 (audit, guidance) joined with Claude's audit

On main, not published from here. Start the next change from this version.
- From Antigravity: start-up keeps the page you touched while loading, lighter start (Arabic names, map and counter extras load when needed), page guidance (guidance.js) with replay in Settings.
- Fixed in it: Urdu got the guidance in Arabic (now English until translated); a new person met a guide on every page (now one a visit); a language chosen in the welcome had no Arabic names or Urdu and Indonesian words until a restart (langData).
- Waiting: Urdu and Indonesian text for the guidance.

## Claude's part of 3.99.56: audit of every page, and one set of rules for all tools

**Read `AGENTS.md` first: it says how Claude, Antigravity and Muse join their work.**
- All 233 pages opened at 360, 390 and 1280 px in Arabic, English and Urdu: no page error and no blank page.
- Fixed: buttons squeezed to one letter a line in Prayer settings (360 px, English); file rows of the library with words squeezed beside the buttons.
- `tools/join-check.mjs` and its GitHub check: versions agree, no conflict marks, no missing or unlisted files, no double exports, and faults fixed before have not come back.
- Left as it is: long names on video cards end in dots on one line (the full name is read by screen readers).

## 3.99.54 / v357 / 277: Claude's work joined with Antigravity's 3.99.50 to 3.99.53, and an audit of it

On main, not published from here. Start the next change from this version.
- Misbaha swipe goes through the owner's whole list and then the 12 additions (it reached only the 12); inside a set it moves between the set's steps again.
- One tap is counted once: in the misbaha's day (ONE.credit) or the adhkar's day (adDay), not both. The day changes at midnight with the app open. The count is in the backup (map.js STORES).
- Qada: each prayer has its own mark (trkHow = qada), so marking twice no longer adds twice, and a prayer then logged as prayed leaves the list. apQadaKey is no longer used.
- Adhan window redraws only on change (focus was lost every 20 s), is silent in masjid mode, uses the adhan volume, stops an adhan already playing, knows yesterday's isha after midnight, and sits above the reader's bar.
- Texts: the healing du'a has the wording of Bukhari 5743; the three Qur'an du'as use the app's own Tanzil text; a count of 100 says it is for keeping count only. All 12 still await a scholar.
- The additions are one row until opened, can be searched and have 3D icons. The second ring is hidden where the counter has one.
- Explore tiles use the app's painted pictures (objects were cropped). Names in Urdu and Indonesian are drafts.
- After-prayer adhkar: a count made in the chapter is no longer set back to zero by the added card (the chapter's record is the truth, __adhkarAdd.mirror/onChange); its tap handler is on the page, not on #app, where it piled up; a button starts them again for the next prayer and keeps all counts.
- 24 new 3D objects in art/obj (rug, door, suitcase, raincloud and others), used in adhkar-icons.js.

## 3.99.50 / v353 / 273: playlists finished, small listening items, video pictures
- Branch `claude/321-pictures-playlists`. Includes Antigravity's 3.99.50 (Explore shelves, `debf85c8`). The playlists part was started as 3.99.47 on `claude/317-playlists-full`; no 3.99.47 was released.
- 110 pictures made for lessons and series (`web/art/vid/v001…v111.webp`, 800x800, 6 MB, loaded only when seen), mapped in `ATHAR_VART`. v018 is missing, v034 is to be made again (five pillars). In v094 (seerah) the small human figures were removed.
- **The app's name is now أثر طيّب (Athar Tayyib in English).** Unchanged on purpose: app id `app.athar.mobile`, storage keys, the `app:'ATHAR'` marker in legacy packs, `ATHAR v61` (the old app), the أثر tasbih tab, desktop `productName` (its data folder follows it).
- `web/adhkar-icons.js`: a 3D object for each of the 134 chapters and for every dhikr (by what it says). Stand-ins wait for new objects: the owner has a Gemini prompt (z01 to z24).
- Android: a commit with [release] on a `claude/*-android` branch puts the checked app on a public Release (owner's yes, 2027-01-01); fixed link `releases/latest/download/Athar-Tayyib.apk`.
- 42 masjid pictures from the owner (`art/w01…w42.webp`, 900x1200, 4 MB, in `ART`, so they are in the masjid picker with the others: 89 in all, with distances; free; loaded when used, not warmed offline). On Today and other pages they use `.scene.pho`: the live sky above, the photograph below. w39 to w42 have general names until the owner says which masjid each one is. Cordoba was left out (crosses; a cathedral today).
- New app icon from the owner's artwork (gold ring of light), face straightened to fill the square, for web, Android and iOS. `icons/brand-{dawn,day,dusk,night}.webp` = the same emblem by prayer time (`brandNow()`), on the welcome step, the About card and the lock screen. The start-up splash has the same emblem on its old background.
- Playlist items can be duas: `{s:0,h:'chapter:item',each}` of Hisn al-Muslim, only those with one plain human recording in `hisn-audio.js`. In the engine: `MP.dua` (set by `mpItem`, cleared by `mpLoadAyah`). While it is set `MP.s`/`MP.v` are the last ayah and must not be shown or saved.
- Covers: `list.c`, one of `COVERS` in `playlists.js`. Automatic lists `a-recent`, `a-saved` are made on the spot and never stored. New preset `p9` (Ruqyah verses, the same as the Ruqyah page).
- Downloads on the playlist page: size, what is left, remove. `S.duaDl` = sizes of saved duas (cache `athar-hisn-audio`).
- `audioVerify()`: once a visit, saved surahs the device has cleared are no longer called saved. `keepStore()` asks for lasting storage at the first download.
- Also: surahs to play or add in search; recitation link in the player's Share (a link only, no file is copied); hold "Random reciter" for the choices; favourite reciters in the person's own order; "In your playlists" on a reciter's page.
- Urdu and Indonesian strings are drafts.

## 3.99.46 / v349 / 269: listening, step 6 (insights), and no nature sound under recitation
- Branch `claude/316-insights`, on top of `claude/315-reciters`. Merged to `main` and released 2027-01-01.
- New file `web/listen-log.js` (`window.ATHAR_HEARD`), page `#heard` (child of `#gmedia`). **Off until the person turns it on.**
- Its own IndexedDB store `athar-heard` (`days`, `kv`). Never in `S`, `ATHAR_MAP.STORES` or the backup, and never sent. Keep it that way.
- A player is counted when its audio element has `_heard()` returning `{s,v,n,rec,ctx}`: the main engine, the stream, Majeed, Tayiba, and the qira'at player (time and surah only). Practice clips (Hifz Studio, word by word) are not counted.
- Only heard seconds count. An ayah counts after four fifths of it; a surah when all its ayahs were heard within 7 days.
- `app.js`: `ambQuiet()` silences nature sounds as soon as any voice plays (`__audioClaim`) and brings them back about 4 seconds after it ends.
- Urdu and Indonesian strings are drafts.

## 3.99.45 / v348 / 268: listening, step 5 (reciter pages)
- Branch `claude/315-reciters`. Merged to `main` with 3.99.46, released 2027-01-01.
- New file `web/reciters.js` (`window.ATHAR_RECS`): `#gaudio` is the list of all 46 recitations (search, filters, favourites), `#greciter` the page of one (continue, shuffle, 114 surahs, downloads). `chunk-golden.js` only delegates. Both routes left the `FULL` set, so the app's own bar shows.
- Playing a reciter here no longer changes the app's reciter; "Use in the whole app" does.
- New saved key `S.recAt[reciter] = {s,v,ct,at}`, written in `mpSaveAt`, cleared with the listening history.
- Downloads use `audioDownload` through one queue that goes on when the page is left.
- Style and riwaya are shown only where the recitation's own name says so. Urdu and Indonesian strings are drafts.

## 3.99.44 / v347 / 267: listening, steps 3 and 4 (Listening home, full-screen player)
- Branch `claude/314-listening`, on top of steps 1 and 2. Merged to `main` (`b61138e8`) and live since 2027-01-01.
- New file `web/listening.js` (`window.ATHAR_HOME`). `#gmedia` is now the Listening home: continue, four sessions (Sleep, Study, Work, Reflection; each starts a playlist the user can change, `S.lcards`), reciters, random reciter, history, playlists. Every old link of the page is kept under "More listening".
- `#gplayer` is the full-screen player on the same engine (`MP`). With nothing playing it opens the home. Hold next/previous = surah. Swipe up on the small player opens it; swipe down closes it only when paused.
- The session purpose (`MP.ctx`) is only what the user picked; never guessed, never sent. Favourites are an ordinary playlist with id `fav`.
- Classes are `lhm-*` and `gpx-*`; `ls-*` belongs to lessons.css. The Qur'an text is read only and not animated. SANAD is untouched; the seek bar leaves room for it.
- Urdu and Indonesian strings are drafts and need a native check.

## 3.99.43 / v346 / 266: listening, step 2 (one playlist system)

- `playlists.js` (`ATHAR_LISTS`) owns every list, in `S.lists`. Item: `{s, a?, b?, each?, range?, gap?, rec?}`. Every item, typed or from a file, goes through `clean()`.
- `S.gpl` and `S.pls` are copied in once and never written again. Do not delete them, do not read them elsewhere. `S.recQ` is the queue, not a list; it may hold numbers or items.
- The engine plays them: `mpList(items, i, {id, loop, mix, v})`, `mpItem(x)`, `mpNextItem()`. A list stops at its own end; a pinned reciter is for his item only.
- Page: `#glist/{id}` (`p0`…`p8` are the ready lists, read-only). Any button with `data-pl-play`, `data-pl-now`, `data-pl-new` works anywhere.

## 3.99.42 / v345 / 265: listening, step 1 (sleep timer, random reciter)

- `sleep-timer.js` (`ATHAR_SLEEP.make`) is the only sleep timer: the main engine (`SLP` in app.js), Majeed and the stream page use it. Do not use `setTimeout` for sleep: it counts while paused.
- It counts heard seconds only. Ends: minutes, `ayah`, `surah`, `juz`, `list`. Where the volume cannot be changed (iPhone), it rests at the end of an ayah.
- `listen-tools.js`: both windows. Open them with `data-lt-sleep` / `data-lt-random` on any button.
- Random reciter keeps the ayah and the riwaya, and never changes `S.reciter` until the person asks for it.
- Order agreed for the listening work: 1 this, 2 one playlist system, 3 listening home, 4 full-screen player, 5 reciter pages, 6 insights (off until turned on).

## 3.99.41 / v344 / 264: one misbaha

- Istighfar, misbaha and dhikr are one counter named **المسبحة**. `ONE` in `app.js` is the only code that counts for it. Do not add another counter, and do not write to `S.tas`, `S.ist`, `S.msb`, `S.tasDay` for a count anywhere else: call `ONE.add()`, `ONE.undo()`, `ONE.pick(x)`.
- Istighfar goes to `S.ist` only, other dhikr to `S.tasDay` only, both to `S.dtally` and `S.msb`. Old totals are kept and never recounted.
- `#athar`, `#tasbih`, `#dhikr/ist`, `#dhikr/msb`, `#dhikr/tas`, `#dhikr/more` all open it. Full screen is the default; the full page is a tile inside the three dots.
- The three dots hold four parts: dhikr list, counting, look, More (`DH_MORE`).
- The adhkar tab, its list and chapters are unchanged by the user's order. Leave them so.
- Every shape has a free middle for the number: `MSB.SEAT` in `misbaha-shapes.js`. A new shape needs a seat and must draw nothing inside it.

## 3.99.40 / v343 — fast start and one book reader (branch `claude/310-fast-start`)
- Start: index.html paints a frame first; styles and sync scripts load after it, all at once. boot.js keeps a start log, retries once, then offers Try again / Repair. New stylesheets also need a `<link rel="preload">` line in the head.
- Addresses: `#/{ar|en|ur|id}/{section}/{page}`; `/ar/today` and the like go through open.html. Read an address with `ATHAR_MAP.hash()`, never `location.hash`.
- Books: every library opens in `web/book-reader.js` (`ATHAR_BOOK.open`). Do not build another reader; give it pages or chapters. It never changes a book's words.

## 3.99.39 / v342 — one calm system (branch `claude/309-unslop`)
- `web/unslop.css` loads last. Gold-brown = the action, ink = what is chosen, lantern = prayed. Six text sizes a page, weights 400-600, small Arabic never under 13px. Put new button, chip and size rules there or reuse its classes.
- Fixed from 3.99.37: blocks added above a page's first `.seg` or first `input` made other files attach to the wrong place (Qira'at tab, Go to, Picture style). Select by a data attribute, not by "the first one".

## 3.99.38 / v341 — nothing from 31 December is missing (branch `claude/308-restore-31dec`)
- All 53 commits of 31 December (Claude, Muse, Antigravity, ATHAR) were compared line by line and page by page with 3.99.33.
- Back: Family & Elder Mode among the first tiles of More; the Friday Al-Kahf reminder; this hour's reading beside "Have you prayed?"; the method line, Share & Support and Athar on Today.
- Merged with Antigravity's 3.99.34 to 3.99.37 (lanterns, next prayer, Friday eve, first days, onboarding, adhkar after prayer); its Today card again offers the evening adhkar from Asr.
- Fixed: More and its search kept a list made before late files had started, so up to 20 tools could be left out (Hajj, Halal, Heritage, Explore, Kids' world and others).
- `node tools/no-loss-gate.mjs` must pass before every merge. It fails if a page, tile, control, saved key or misbaha tile of 31 December goes. Remove a line from `docs/architecture/ledger-2026-12-31.json` only when the owner asks.

## Canonical Repository
- **Repo**: `mamerm77/Athar-v4` (`https://github.com/mamerm77/Athar-v4.git`)
- **Canonical `main`**: always the tip of `origin/main`; read the version from `APP_VER` and `APP_CACHE` in `web/app.js`, never from this file.
- **Last checked** (2027-01-01): `ff322dd1`, `3.99.28` / `v331`.
- **Live**: `3.99.33` / `v336` on `main`. New pages and new stored keys must be added to `web/map.js`; `tools/architecture-gates.mjs` fails otherwise. Take the next number after it.
- **Local workspace**: `c:\projects\Athar-v4-canonical`

## Claude Brief 137 — MERGED into `main` (2026-12-24, `3.38.3` / `v112`)
- **Merged**: `origin/claude/137-deep-test-fixes` (`dd33875cad9a5bc12721ea1e008914478e71cdaf`, base `93b2104` / `3.38.2` / `v111`) reviewed, verified headless, and merged into `main` by Antigravity via `antigravity/137-merge-claude-fixes` (version `3.38.3` / `v112`).
- **Files changed**: `web/app.js`, `web/v2.css`, `web/qiraat.js`, `web/muslim-plus.js`, `web/sw.js`, small font-size edits in `web/hifz-studio.js`, `web/muslim-tools.js`, `web/quran-majeed.js`, `web/quran-tayiba.js`, `web/share-scheduler.js`, `web/riyad-media.css`, plus version files and `docs/`.
- **Added**: qira'at practice drill (new `#qdrill` route in `web/qiraat.js`, tile on `#qiraat`, draft-labelled). Routes now `172` app+qiraat / `182` all.
- **Sync & renumbering**: **Both Claude and Antigravity MUST sync from the new `main` before any writing.** Next `ur`/`id` XL chunk 3 is **Brief 138** (`3.38.4` / `v113`). Next SANAD brief is **Brief 139**.

## Lock
- **Status**: `FREE` (released after Brief 121 merge to `main` — `3.31.0` / cache `v97` / routes `148`)
- **Last holder**: Antigravity (builder; owner: Arwa; manager/QA: Muse)
- **Branch**: `antigravity/121-fonts-student` (merged to `main`)
- **Brief**: `brief121` (`#fonts` verified repo fonts picker + pronunciation audit + Simple/Student UX toggle — PASS/MERGED)
- **Base commit**: `2b5a1a0`
- **Since**: `2026-12-23T23:13:57+04:00`

## Last Merged PR
- **PR #12** (`c8a7c04`) — Brief 049 word-by-word highlight runtime verification (PRs #1–#12 merged into `main`).

## Next Brief
- **Brief 050** — Complete (verify-only; no code churn, no cache bump). Ready for Arwa merge decision.

## Brief 050 Verification Summary (2026-12-23)
- **Result**: PASS (verify-only — unified `MP` engine already meets requirements; `web/app.js`, `web/v2.css`, `web/sw.js` untouched; cache stays `v68`, version stays `3.13.0`).
- **Syntax**: `node --check web/app.js` OK; `node --check web/sw.js` OK.
- **Routes**: 137 `SCREENS.*` assignments intact; `QIRAAT_DRAFTS_ENABLED=false`; `#qiraat` does not open draft hub.
- **Runtime (fresh profile, `http://127.0.0.1:8765/`)**:
  - Playback started at Surah 36:3 (`Ya-Sin · 36:3`, reciter `Mishary Alafasy`); `currentTime` advanced (`0:00 -> 0:01`, auto-advanced `36:3 -> 36:4 -> 36:5`).
  - Toured all 6 tabs (`#today`, `#quran`, `#salah`, `#dhikr`, `#riyad`, `#more`): `#athar-mp` stayed visible/playing on every tab; Pause held exact ayah/second and Resume continued from same ayah/second; `Previous ayah` / `Next ayah` and reciter display worked on all 6 tabs.
  - `#reader` (`36:11`) and `#printed` (page 440): dock `.mp-db[data-play]` stayed in sync with `#athar-mp`; active ayah card in `#reader` unobstructed above player (`y=133.6..404.6` vs `#athar-mp` `y=420.8..638.4`).
  - `#printed` Play and `#wbw` spot-check loaded and worked without JS errors.
  - **Console errors / pageerrors**: 0.
- **Caveats**:
  - Audible audio was **unheard** (automated browser environment).
  - `#riyad` logged two `GET /api/riyad` HTTP 404s on static local server (no backend API).
  - In `#printed`, bottom two lines of page 440 (`36:12`) sit behind `#athar-mp` while controls are shown until auto-hide.
  - `#wbw` showed a minor duplicate control row (pre-existing, out of scope).
  - Backup saved outside repo at `c:\projects\brief050-backup\`.

## Open Branches
Remote (`origin/*`):
- `origin/main` (`922782a` — 3.12.0)
- `origin/feat/3.5.0-tafsir-search`
- `origin/feat/3.5.1-briefs`
- `origin/feat/3.7.0-074-091` (`3f79374` — 1 ahead / 35 behind `origin/main`, cherry-picked on this branch; cache `v59` rejected)
- `origin/feat/muslim-pro-parity`
- `origin/feat/qiraat-audio`
- `origin/feat/qiraat-jami`
- `origin/feat/qiraat-pages`
- `origin/feat/qiraat-quickwins`
- `origin/feat/qiraat-sciences`
- `origin/feat/qiraat-twenty`
- `origin/feature/riyad-community`
- `origin/feature/riyad-reels-pages`
- `origin/feature/tasmee-hifz-studio`
- `origin/fix/3.2.1`
- `origin/fix/3.6.0-compare`
- `origin/merge/all-prs-3.8.0`
- `origin/preview/awaiting-certification`
- `origin/qul-data`

Local (this repo):
- `main` (`922782a` — untouched)
- `antigravity/313-merge-37` (Brief 313 working branch)

## Local Repo Verification (2026-12-23)
- `c:\projects\Ather\Athar-v4`: clean, on `main` at `b3028dea2485359195636e0b927730c9e6cbf3e6` (`3.6.0`, cache `v58`), zero stashes, zero untracked files. Direct ancestor of canonical `922782a`.
- `c:\projects\Ather` root: **NOT a git repository** (no `.git` folder/file). No unsaved root git repo exists to branch-save (`local-save/pre-sync-2026-12-23` not needed).
- Source D (Five Skies `2.95.0` / Briefs `001–048`): all verified directly inside `c:\projects\Athar-v4-canonical` git lineage (`41ca92e` Briefs 001–025, `30488f0`..`bf4c8a9` Briefs 026–047, `e2623f5` Final regression fix offline audio cold load / Brief 048, `cf81c54`..`217c7c3` New Madinah built-in & calibrated ayah highlight, `f64d8a5`/`481e8b1` v2.98/v2.99 unified player engine, `5ea6e12`/`6b78c54` v3.0.0/v3.1.0 living sky & open-sky Today).
- `c:\projects\ATHAR v2`: release archives only (no `.git`, versions 1.5.0–2.94.1).
- `c:\projects\ATHAR-backup\athar-web`: older v144 repository (not base).
- `Downloads\ATHAR-3.6.0\Athar-v4`: `b3028de` clone (inventory reference only, never base).
- **Hayah & other projects**: untouched.

## Known Faults
1. Cold `#review` with due ayahs failed when `quran-data.js` (`D`) had not yet loaded — fixing in Step 4 (`if (k && !(D && D.length))` + `ensureQuran()`).
2. Cold `#timetable` / `#daytimes` did not re-render when `adhan.esm.min.js` / `tz-lookup.js` / `prayer-rules.json` finished loading — fixing in Step 4 (add `'timetable','daytimes'` to both `import(ADH_URL)` and `timesChanged()`).
3. `web/qiraat.js` shadowed v2.97 `SCREENS.qsearch` (Advanced Qur'an Search) — resolved by gating off `import('./qiraat.js')` in Step 5.
4. Stale `2.95.0` version strings in `web/app.js:20` (`APP_VER`), `README.md:1`, `desktop/package.json`, and `mobile/package.json` — bumping to `3.13.0` in Step 6.
5. `web/app.js:5655` feedback GitHub issue URL points to legacy `mamerm77/Athar-v2` (pre-existing, out of scope for Brief 313 — noted only).
6. Desktop installer `desktop/installer/athar.nsi` still carries `2.95.0` (not requested in Brief 313 version-bump list; noted as follow-up).
7. **Pre-existing (`922782a`)**: `SCREENS.playlist` (`web/app.js:4391`) attaches `el.onchange` on the shared `#app` container without checking that `[data-s]`..`[data-gap]` still exist; observed once during browser QA (`TypeError: Cannot read properties of null (reading 'value')`) when changing a `#quran` search input after visiting `#playlist`. Out of scope for Brief 313; flagged for follow-up.
8. Browser QA sandbox (`page.evaluate` disabled) could not invoke `caches.keys()` or read `document.documentElement.scrollWidth` directly; `web/sw.js` was verified serving HTTP 200 with `athar-v4-shell-v67` / `athar-v4-runtime-v67`, and `html/body/main` bounding-box width was 320px across all 5 tested routes at 320×640.

## Gates
### 1. Qira'at Drafts — HIDDEN, NOT DELETED (Until Scholar Certification)
All code and data files remain intact on disk (`web/qiraat.js`, `web/qiraat/**`, `tools/qiraat/**`, `docs/QIRAAT-TWENTY.md`). Access is gated off via `const QIRAAT_DRAFTS_ENABLED = false;` in `web/app.js`.

Hidden/gated draft entry points, hooks, aliases, and routes (21 `SCREENS.*` routes in `web/qiraat.js` + 3 UI/search hooks):
- **Module import gate**: `import('./qiraat.js')` in `web/app.js`
- **Qur'an hub injection**: `[data-qhub]` card ("The Ten Qiraʾat") on `SCREENS.quran`
- **Ayah sheet chip**: `[data-aqr]` ("Qiraʾat") in `ayahSheet()` (note: `[data-ahw]` Brief 063 Hafs & Warsh audio compare stays **enabled**)
- **`FIND_ALIASES` search entries (5)**: `qiraat`, `qsim`, `qconv`, `qmutoon`, `qlib`
- **Hidden routes (21)**:
  1. `#qiraat` — Ten Qira'at hub
  2. `#qimam` — Ten Imams & twenty rawis biographies
  3. `#qread` — Read in a riwayah (seven printed riwayat word by word)
  4. `#qcmp` — Compare an ayah across riwayat
  5. `#qdiff` — Differences index by surah/ayah
  6. `#qlisten` — Listen by riwayah (mp3quran.net live lists)
  7. `#qmutoon` — Mutoon list (Shatibiyyah, Durrah, Tayyibah, Jazariyyah, Tuhfah)
  8. `#qmatn` — Matn reader & memorise mode
  9. `#qpath` — Seeking knowledge study path
  10. `#qlib` — Classical qira'at library browser
  11. `#qbinfo` — Library book metadata/info
  12. `#qbook` — Classical book reader (`books/*.json.gz`)
  13. `#qsrc` — Qira'at sources and licences screen
  14. `#qconv` — Ayah-count converter across riwayat
  15. `#qsim` — Qira'at mutashabihat browser
  16. `#qbm` — Bookmarks and notes per riwayah
  17. `#qsearch` *(qira'at override ONLY)* — gated off; restores v2.97 Advanced Qur'an Search (`web/app.js:6689`)
  18. `#qtimed` — Timed recitations (mp3quran.net `ayat_timing`)
  19. `#qsci` — Sciences of an ayah (asbab, gharib, hujjat al-qira'at)
  20. `#qpages` — Rebuilt KFGQPC mushaf pages by riwayah
  21. `#qmushafs` — Mushafs of the twenty riwayat (7 rebuilt + 13 islamweb PDF links)

**Certified / pre-existing features unaffected**: New Madinah Mushaf (default, not paywalled), Green Hafs Mushaf, Warsh Mushaf, Shu'bah & Tajweed mushafs, Brief 063 Hafs & Warsh audio compare (`[data-ahw]`), v2.97 Advanced Qur'an Search (`#qsearch`), QUL similar ayahs (`web/qul/similar.json`), Way2Quran (`#gw2q`).

### 2. CC BY-NC-SA 4.0 Non-Commercial Gate (**NO COMMERCIAL USE**)
The following OpenITI-derived datasets are licensed **CC BY-NC-SA 4.0** (non-commercial, share-alike) and **must NOT be used commercially** without replacement or relicensing:
- `web/qiraat/sci/*` (115 files) — automatic matching (also uncertified draft):
  - al-Wahidi, *Asbab Nuzul al-Qur'an* (reasons for revelation)
  - Ibn Qutaybah, *Gharib al-Qur'an* (word meanings)
  - Ibn Zanjalah, *Hujjat al-Qira'at* section index
  - `web/qiraat/sci/shatibiyya-links.json` (Shatibiyyah → Ibraz al-Ma'ani / Siraj al-Qari' links)
- `web/qiraat/books/*.json.gz` (34 classical books from OpenITI)
- `web/qiraat/mutoon/*` **except** `shatibiyya.json`:
  - `durra.json`, `jazariyya.json`, `tayyiba.json`, `tuhfa.json`
- Note: `web/qiraat/mutoon/shatibiyya.json` is from `me7me7/shatibiya` (poem public domain; transcription licence unstated).
- Also noted: `web/qiraat/NOTICE.md` updated with this non-commercial warning in Step 5.

### 3. Release & Deploy Gate
- **No push, no PR, no merge to `main`, no deploy, no publish, no release** without Arwa's explicit sign-off and Muse QA PASS.
- No sacred Qur'an text or data modifications allowed.
- No secrets/Firebase keys read, printed, or committed.
- Sacred content must never be paywalled.

## Log
| Time (+04:00) | Actor | Action |
|---|---|---|
| 2026-12-23T12:35 | Antigravity | Verified canonical `922782a` (`3.12.0`, `v66`), `Ather\Athar-v4` (`b3028de`, clean, ancestor), `Ather` root (not a git repo), `3f79374` (1 ahead / 35 behind). Backed up target files to scratch. Created local branch `antigravity/313-merge-37` and claimed lock. |
| 2026-12-23T12:38 | Antigravity | Wrote initial `docs/FEATURE-INVENTORY-3.13.md` covering Sources A, B, C, D and separate Hidden Qira'at Drafts list before cherry-pick/port (`88c3f5e`). |
| 2026-12-23T12:41 | Antigravity | Cherry-picked Claude 3.7 `3f79374` (`ed26228`): briefs 075/080/082/085/086 + cold `#review`/`#timetable`/`#daytimes` fixes; rejected `v59`. |
| 2026-12-23T12:43 | Antigravity | Gated off all uncertified qira'at drafts (`QIRAAT_DRAFTS_ENABLED = false`) with zero deletions; flagged CC BY-NC-SA 4.0 non-commercial notice in `web/qiraat/NOTICE.md` (`ac280e9`). |
| 2026-12-23T12:44 | Antigravity | Bumped version to `3.13.0` (`web/app.js`, `desktop/package.json`, `mobile/package.json`, `README.md`) and SW cache `v66` → `v67` (`9e591f1`). |
| 2026-12-23T12:51 | Antigravity | Verified syntax (11/11), `tools/riyad/media.test.mjs` (7/7), `check-fonts.py` (only system fallback `Times New Roman`), `matcher(q)` (9/9), and live browser QA across Suites 1–4 (`today`, `quran`, `salah`, `qsearch`, `about 3.13.0`, cold `#review`/`#timetable`/`#daytimes`, 080/082/085/086, 20/20 qira'at route fallbacks, `#find`/`#quran` search isolation, `ar`/`en`/`ur`/`id`, 320px). Updated inventory & handoff (ready for Muse QA review; local branch only, NO push/merge/deploy). |
| 2026-12-23T13:13 | Antigravity | Arwa approved push + PR after Muse independent verification. Released lock (`FREE` after PR; next Claude/Antigravity sync from `main`). Pushed `antigravity/313-merge-37` to `origin` (no force). |
| 2026-12-23T13:34 | Antigravity | Merged PR #10 (`0a6ebb0`, `3.13.0`, `v67`). Created branch `antigravity/048-cold-entry` from `origin/main` and claimed lock for Brief 048 (cold-entry guarantee verify/port). |
| 2026-12-23T13:43 | Antigravity | Brief 048 fixes verified (0 console errors): cleared `app.onchange` in `render()`, guarded `SCREENS.playlist` `el.onchange` & `SCREENS.quran` `draw()`, added `#stories/<id>` deep-link parsing/formatting for cold kids story detail, bumped SW cache `v67` → `v68`. Released lock (`FREE` after PR). |
| 2026-12-23T13:46 | Antigravity | Merged PR #11 (`2c5efb4`, `3.13.0`, `v68`). Created branch `antigravity/049-word-highlight-verify` from `origin/main` and claimed lock for Brief 049 (word-by-word highlight runtime verify). |
| 2026-12-23T13:52 | Antigravity | Brief 049 verify-only PASS (0 code defects, 0 console errors): both CSP copies (`web/index.html:6`, `web/vercel.json:12`) already allow `https://audio-cdn.tarteel.ai` in `media-src`; wbw highlight moves `.card.wbw.wnow` across words, re-tap pauses/stops, mutual exclusion with mini-player verified both ways; 11 cold core routes, qira'at hidden check, and `320×640` `en`/`ar`/`ur`/`id` checks all PASS. Released lock (`FREE` after PR). |

- **Brief 051** (verify-only PASS): Verified mpSeek, ±10s seek, aria-valuetext slider a11y, prev/next surah, queue reorder/clear, S.nextSurah. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 052** (verify-only PASS): Verified MPSLUG (5 timed reciters), mpWordLoop CSS Highlights API, honest ayah-only fallback label. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 053** (verify-only PASS): Verified slpSet fade-out/cancel/+5m extend/end-of-surah, mpSpeed persistence (S.aRate). No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 054** (verify-only PASS): Verified mpRecSheet search, Hafs/Warsh grouping, S.gfav/S.recRecent, mpRiwaya mismatch warning. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 055** (verify-only PASS): Verified mpRange, loopPreview exact sequence/play count, gapMs with repeat prompt. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 056** (verify-only PASS): Verified mpSaveAt, mpLog (S.lhist), mpRestore, SCREENS.history integration. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.

- **Brief 057** (verify-only PASS): Verified sw.js isPreservedCache preserves athar-audio-*/athar-qul-*/athar-mushaf-*, estMB() size estimates, SCREENS.audio offline manager. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 058** (verify-only PASS): Verified window.__audioClaim mutual exclusion across HTMLMediaElement.prototype.play and story player, mpFail honest error+Retry. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 059** (verify-only PASS): Verified mpSession metadata/artwork/action handlers (play/pause/stop/nexttrack/previoustrack/seekbackward/seekforward/seekto), setPositionState, playbackState. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 060** (verify-only PASS): Verified ur/id player string dictionaries in XL, aria-live=polite throttled 10s in mpSay, mpBuild reuses DOM preserving focus, 44px touch targets. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 061** (verify-only PASS): Verified SCREENS.stories speechSynthesis read-aloud with honest device-voice label and gapMs loop. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 062** (verify-only PASS): Verified mpSpeak/mpHush before/after modes, per-language voice availability check, honest no-voice toast. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 063** (verify-only PASS): Verified [data-ahw] click handler and compare screen (web/app.js:3671, 5793, 5810) active regardless of QIRAAT_DRAFTS_ENABLED=false. No code churn, cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 064**: GATED: QIRAAT_DRAFTS_ENABLED=false; #qdiff hidden (no entry/search/deep-link), web/qiraat.js retained on disk pending scholar/source certification. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 065**: Verified web/qul/similar.json present and used in ayPane('sim') (web/app.js:3394, 6166) with shared-word highlighting; #qsim stays hidden. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 066**: GATED: hidden via QIRAAT_DRAFTS_ENABLED=false; CC BY-NC-SA 4.0 OpenITI datasets flagged in web/qiraat/NOTICE.md pending rights/scholar gate. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 067**: Verify-only: bookmark/note storage and UI intact in web/app.js; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 068**: GATED: #qmutoon/#qmatn hidden via QIRAAT_DRAFTS_ENABLED=false; files retained on disk with CC BY-NC-SA 4.0 rights noted. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 069**: Verified SCREENS.spread (web/app.js:3027) present and intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 070**: GATED: hidden only; no fake Qalun pack added; pending verified source/certification. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 071**: Shu'bah pre-existing mushaf unaffected; Duri hidden/gated pending verified source. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 072**: GATED: mobile/package.json present; NO signing, store publish, or native release performed; pending owner Capacitor/signing/background-audio gates. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 073**: Verified khHeard()/khPos() (web/app.js:3357-3358) track listening khatmah from >=80% real ayah playback with gentle completion toast. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 074**: Verified ayahSheet() (web/app.js:3632) and ayPane() (web/app.js:3391) with tafsir, translation, similar, wbw, and [data-ahw] Hafs/Warsh. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 075**: Verified SCREENS.review (web/app.js:2486) and SCREENS.hifzstudio (web/app.js:7009) intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 076**: DEFERRED/GATE: REMAINING feature PR needed for standalone adaptive tiny-goal state; no code churn in verify batch. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 077**: DEFERRED/GATE: REMAINING feature PR needed; existing morph-data licence gate recorded. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 078**: Verified qfNorm() (web/app.js:3400) and qfAyahs() (web/app.js:3409) diacritic/hamza-insensitive forgiving search. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 079**: Verify-only: bookmark/note storage and backup intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 080**: Verified SCREENS.compare (web/app.js:5809) intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 081**: Verified SCREENS.journal (web/app.js:612, 6728) intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 082**: Verified SCREENS.dhikr (web/app.js:1965, 6901) intact; no code churn. Cache stays `v68`, version `3.13.0`. Lock: `FREE`.
- **Brief 076b** (IMPL): Added tiny adaptive goal (S.tinyGoal, tinyGoalAdapt/Mark/Card, SCREENS.tinygoal, Today card hook, ar/en/ur/id strings). Cache bumped v68->v69, version 3.13.0. Lock: `FREE`.
- **Brief 077b** (IMPL): Added SCREENS.wordbank, wbInit/wbToggle, S.wordBank persistence, surah coverage %, ar/en/ur/id strings using existing qul('wbw/<s>.json') only (no new dataset; morph/wbw licence gate noted). Cache bumped v69->v70, version 3.13.0. Lock: `FREE`.
- **Brief 083**: Verified local-only storage, export/delete controls, humane tracking without streak-shame; no code churn. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 084**: Verify-only: khatmah planner and prayer method/imsakiyah intact in web/app.js. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 085**: Verify-only: hadith search and source/grading display intact in web/app.js. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 086**: Verify-only: qibla bearing/distance and calibration/location UI intact. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 087**: Verify-only: kids routes and original assets intact. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 088**: Verify-only: mic-based hifz studio (web/hifz-studio.js) intact. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 089**: GATED: no AI scoring claimed; existing speech listener labelled honestly; model/licence/privacy/minors gates recorded. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 090**: Verify-only: tajweed colour layer (tjHTML/tjCSS/TAJWEED_DATA) intact. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 091**: Verify-only: nightly wind-down in muslim-tools.js, MP sleep timer, and gentle tiny goal (076b) intact. Cache stays `v70`, version `3.13.0`. Lock: `FREE`.
- **Brief 092** (FINAL): Bumped 3.13.0->3.14.0 (web/app.js, README.md, desktop/package.json, mobile/package.json), SW cache v70->v71, registered tinygoal + wordbank in P280. SCREENS=139, QIRAAT_DRAFTS_ENABLED=false, node --check OK. Roadmap 048-092 complete. Gated: 064, 066, 068, 070, 071-Duri, 072, 089 + CC BY-NC-SA 4.0 + Firebase key (Arwa-only) + audible/screen-reader/installer/lock-screen untested caveats. Lock: `FREE`.
- **Brief 093** (PENDING MUSE VERIFY): Preserved Arwa Asr sky colors (web/app.js SKY_K blend + web/sw.js v71->v72) on branch antigravity/093-asr-colors from b17aff9. Version stays 3.14.0. Lock: HELD. Do NOT merge yet.

- **Brief 093** (MERGED): Local --no-ff merge 55cce99 to main (GitHub web signed out). Compare: https://github.com/mamerm77/Athar-v4/compare/b17aff9...55cce99. Lock released to 094.
- **Brief 094** (PENDING MUSE VERIFY): Replaced 4x 'verify before release' licence strings in web/golden-data.js (0 placeholder hits remaining), added visible localized 'Show menu' text to .navpeek button (web/app.js:1945), bumped SW cache v72->v73. Remaining items (2,3,5,6,7,8) noted for focused follow-up/QA. Lock: HELD.
- **Brief 094** (MERGED): Local --no-ff merge b9781e4 to main. Lock released to 095.
- **Brief 095** (PENDING MUSE VERIFY): Added Peek toggle ([data-hpeek]), raised Auto-unreviewed veil to Medium+ (bl=[0,4,8,14], tint=[0,0.12,0.22,0.58]), Show-all->Hide-again state sync ([data-hhide]). Cache v73->v74, version 3.14.0. Lock: HELD.
- **Brief 095** (MERGED): Local --no-ff merge 78baa61 to main. Lock released to 096.
- **Brief 096** (PENDING MUSE VERIFY): Aligned Hijri calendar footnote to +-2 days (web/app.js:4366, INCONSISTENT_HIJRI_HITS=0); verified S.padj per-prayer offsets (web/app.js:323,3973), METHODS list (web/app.js:304), browser-alerts-while-open copy (web/app.js:160). Cache v74->v75, version 3.14.0. Lock: HELD.
- **Brief 096** (MERGED): Local --no-ff merge d936d54 to main. Lock released to 097.
- **Brief 097** (PENDING MUSE VERIFY): Bumped 3.14.0->3.15.0 (web/app.js, README.md, desktop/package.json, mobile/package.json), SW cache v75->v76. Verified Zakat 2.5% maths (5/5 pass: gold 85g / silver 595g / debts), SCREENS=139, PLACEHOLDER_HITS=0, QIRAAT_DRAFTS_ENABLED=false. Phase 1 log (GitHub web signed out; local --no-ff merge fallback used): 093=55cce99, 094=b9781e4, 095=78baa61, 096=d936d54, 097=pending. Lock: FREE.
- **Brief 098** (PENDING MUSE VERIFY): Rechecked Today hero/table/editable Features row/mosque+weather/sky palettes (all ALREADY present; Friday Dhuhr Sunnah=10 harness 6/6 pass). Cache v76->v77, version 3.15.0. Lock: HELD.
- **Brief 098** (PASS / MERGED): Local --no-ff merge 681c93cc02a160c639c2c49f381fbded358bdc83 to main (editable Today shortcuts row S.tkeys, cache v77). Compare: https://github.com/mamerm77/Athar-v4/compare/2b0a4ca...681c93cc02a160c639c2c49f381fbded358bdc83. Lock: FREE.
- **Brief 099** (PENDING MUSE VERIFY): Rechecked Reader core (position/dock6/index/exact search/scrubber/095 Peek+veil+Show-all — all ALREADY present). Operator harness 9/9 pass. Cache v77->v78, version 3.15.0. Lock: HELD.
- **Brief 099** (PASS / MERGED): Local --no-ff merge 399ed7af37251bdb6777725bab2474be787a6e27 to main (reader core verify, cache v78). Compare: https://github.com/mamerm77/Athar-v4/compare/985c4fb...399ed7af37251bdb6777725bab2474be787a6e27. Lock: FREE.
- **Brief 100** (PENDING MUSE VERIFY): Rechecked audio follow-along, silence-gap hifz loop (gapMs), persistent mini-player, MediaSession, resume, reciter URLs (7/7 harness pass). Bumped 3.15.0->3.16.0, SW cache v78->v79. SCREENS=139, PLACEHOLDER_HITS=0, OLD_315_HITS=0, QIRAAT_DRAFTS_ENABLED=false. Audible/lock-screen caveats noted. Lock: HELD.
- **Brief 100** (PASS / MERGED — Phase 2 final): Local --no-ff merge e8d227196ba6923d849408b0a89a5d9fcd6c0aa8 to main (audio follow-along + hifz loop, 3.16.0 / v79). Compare: https://github.com/mamerm77/Athar-v4/compare/5433212...e8d227196ba6923d849408b0a89a5d9fcd6c0aa8. Phase 2 (098-100) complete. Lock: FREE.
- **Brief 101** (PENDING MUSE VERIFY): Verified Duas/Adhkar/Heartdua/Moods taxonomy, repeat counter ([data-mrep]/[data-mzero]), wakeLock keep-screen-on, source attribution, honest array counts, search. Cache v79->v80, version 3.16.0. Lock: HELD.
- **Brief 101** (PASS / MERGED): Local --no-ff merge e699f87667fd5842c34fb227627e79d6ba29b88e to main (per-item source on adhkar + Listen TTS on adhkar/moods, cache v80). Compare: https://github.com/mamerm77/Athar-v4/compare/731c4dc...e699f87667fd5842c34fb227627e79d6ba29b88e. Lock: FREE.
- **Brief 102** (PENDING MUSE VERIFY): Added 3-skin switcher (Beads/Circular/Golden) to misbaha() preserving S.msb/S.tas/S.gb without data loss, added honest source line to SCREENS.gbeads, verified ROUT 33-33-34 + CUR.src intact. Cache v80->v81, version 3.16.0. Lock: HELD.
- **Brief 102** (PASS / MERGED): Local --no-ff merge a8e9f920c975cdb2f833886cb1aa2cd9c57b9a67 to main (msSkinBar 3 skins + count carry + source lines + wird suggestion, cache v81). Compare: https://github.com/mamerm77/Athar-v4/compare/422e436...a8e9f920c975cdb2f833886cb1aa2cd9c57b9a67. Lock: FREE.
- **Brief 103** (PENDING MUSE VERIFY): Added local-only Amin toggle ([data-ryam], S.riyad.am), fallback source chip on every ryPost, calm end-of-feed card ([data-ry-end]). Bumped 3.16.0->3.17.0 (OLD_316_HITS=0), SW cache v81->v82. SCREENS=139, PLACEHOLDER_HITS=0, QIRAAT_DRAFTS_ENABLED=false. Lock: HELD.
- **Brief 103** (PASS / MERGED — Phase 3 final): Local --no-ff merge ca8971773db17b59e5b0c6e32f698ab8b4afe4e8 to main (Riyad Amin/source/end-of-feed, typed khatmah/recall verified, 3.17.0 / v82). Compare: https://github.com/mamerm77/Athar-v4/compare/c7a25a0...ca8971773db17b59e5b0c6e32f698ab8b4afe4e8. Phase 1–3 (093-103) COMPLETE. Lock: FREE.
- **Brief 105** (PENDING MUSE VERIFY): Added safe client-side Riyad composer (text/card 3 templates + source-required/picture EXIF-stripped <=5MB + allowlisted video URL) + local moderation states (published-local/pending-review/hidden/reported) + consent checkbox + blocked-words check + privacy banner. Bumped 3.17.0->3.18.0, SW cache v82->v83. UNIQUE_ROUTES=138, PLACEHOLDER_HITS=0, OLD_317_HITS=0, QIRAAT_DRAFTS_ENABLED=false. Lock: HELD.
- **Brief 105** (PASS / MERGED): Local --no-ff merge 615ee1bf196461714fa56c16095fc2f80dd7a48c to main (Riyad client-side composer, 4 types, draft/edit, report reason sheet, card PNG download, video preview, blocked-words pending-review, 3.18.0 / v83). Compare: https://github.com/mamerm77/Athar-v4/compare/9b179b1...615ee1bf196461714fa56c16095fc2f80dd7a48c. Lock: FREE.
- **Brief 106** (UNCOMMITTED / PENDING MUSE VERIFY): Added shareToRiyad() + lockedSrc entry buttons (ayah in ayahSheet, tasbih milestone w/ cap note), plain audience consequence lines, 180s local video duration guard, locked verified source chip vs unverified user source vs reflection, alt-text guard, video caption/no-speech guard, rights checkbox, preview-as-audience, 2000-char limit. §20 decisions encoded (RY_SPEC20): comments R2-disabled, deepLinkOrigin https://athar.app (config only), anonDua R2-trusted-only, circles/followers before Public, videoMaxSec=180, milestoneMaxAudience=followers. Version 3.19.0 / cache v84. Lock: HELD.
- **Brief 106 entry points final**: ayah (ayahSheet, locked quran), dua/adhkar (SCREENS.adhkar, 44px, locked Hisn), hadith (SCREENS.galerts, 44px, locked src), tasbih milestone (SCREENS.tasbih, 44px, milestone cap note), journal confirm handler (data-ry-confirm=1). Deviations: khatmah & journal inline entry buttons deferred (no existing share button surface on those screens).
- **Brief 106** (PASS / MERGED): Local --no-ff merge f7612331357e6cfa1a439168fddc25c612c37384 to main (3.19.0 / v84). Compare: https://github.com/mamerm77/Athar-v4/compare/22800a0...f7612331357e6cfa1a439168fddc25c612c37384. Lock: FREE.
- **Brief 107** (UNCOMMITTED / PENDING MUSE VERIFY): Both-axis dominant swipe RIGHT/UP=next LEFT/DOWN=prev (ignoring S.pageSwipeDir gate, 50px threshold), PageDown/PageUp keyboard nav (inputs ignored). Deviations: double-tap cycles zoom modes 0.90/1/1.32 (settled), pinch-in at 1x opens browse index (settled), no finger-follow bend/curl (reduced-motion respected), not-device-verified. Version 3.20.0 / cache v85. Lock: HELD.
- **Brief 107** (PASS / MERGED): Local --no-ff merge 4617e97a19e5dafe7f51bfc8fd9648f52e589b48 to main (both-axis swipe, PageUp/PageDown, #mp-zpct auto-hide zoom%, 3.20.0 / v85). Compare: https://github.com/mamerm77/Athar-v4/compare/e20925b...4617e97a19e5dafe7f51bfc8fd9648f52e589b48. Lock: FREE.
- **Brief 108** (MERGING): Added inline Share-to-Riyad (44px) on SCREENS.journal (data-ry-confirm=1, private reflection confirm, ref='' Reflection chip) and SCREENS.khatmah (data-ry-ms=1, milestone cap note). Version 3.21.0 / cache v86. UNIQUE_ROUTES=138, PLACEHOLDER_HITS=0, OLD_320_HITS=0.
- **Brief 108** (PASS / MERGED): Local --no-ff merge 1abd7d1d71400c826f2a961cf600ee514a65687e to main (3.21.0 / v86). Compare: https://github.com/mamerm77/Athar-v4/compare/338c137...1abd7d1d71400c826f2a961cf600ee514a65687e. Lock: FREE.
- **Brief 109** (VERIFY-ONLY / AUDIT): Added docs/brief109-pack-audit.md (12 pack docs vs 3.21.0/v86: 12 ALREADY, 0 IMPLEMENT-NOW, 3 GATED, 3 P1-P2). No code churn, version stays 3.21.0, SW cache stays v86. Lock: FREE.
- **Brief 110** (FINAL HARDENING / VERIFY-ONLY): All static checks PASS on 3.21.0/v86 (node --check app/sw/golden-data/lib-worker OK, UNIQUE_ROUTES=138, PLACEHOLDER_HITS=0, OLD_320_HITS=0, NEW_321_HITS=7, QIRAAT_DRAFTS_ENABLED=false, SW v86 shell+runtime). Zero defects fixed (no code churn, no bump). Untested caveats: audible UNHEARD, screen-reader/installer/lock-screen/physical-touch not tested, ur/id native review pending, Vercel deploy rate-limited. Lock: FREE.
- **Brief 110 FRESH-ORIGIN RUNTIME (http://127.0.0.1:8897/)**: **10/10 PASS, 0 JS console/page errors** (expected static-server GET /api/riyad 404 ignored). #settings=Version 3.21.0; #today en/ar/ur/id dir+no-undefined PASS; #reader/36/3/tr PASS; #salah PASS; #adhkar source+Listen PASS; #dhikr 3-way switcher+count PASS; #khatmah Share-to-Riyad->private draft+milestone cap note PASS; #journal cancel(no-op)+accept(private draft Reflection chip) PASS; #riyad banner+R2 disabled+Preview+Amin+end-of-feed PASS. Zero defects fixed. Lock: FREE.
- **Brief 111** (3.21.1 / cache v87): Fixed 6 deep-test defects — (1) Riyad composer synchronous `localStorage` autosave (`athar.ry.draft`) on input, restored on load, cleared on save-draft/publish; (2) `ptimes()` floors returned instants to exact minute so same instant shows same minute everywhere; (3) removed duplicate `toast()` tap hint in `#printed` reader (single `[data-immhint]` element); (4) Riyad audience pill allows wrap/min-height with no lock-icon clipping at 390px LTR/RTL; (5) Today weather pill no longer exposes `Open-Meteo` text (attribution retained in Settings and `data-wx-src`); (6) desktop `@media (min-width: 1024px)` constrains `.sheet > section` to `max-width: 680px` centered like `#app`. Static checks PASS (`node --check` app/sw OK, `UNIQUE_ROUTES=138`, `PLACEHOLDER_HITS=0`, `OLD_3210_HITS=0`, `NEW_3211_HITS=4`, `QIRAAT_DRAFTS_ENABLED=false`, `SW_V87=true/true`). Lock: FREE.
- **Brief 111b** (follow-up, stays 3.21.1 / v87): (2) `pstate()` now advances `st.L` to tomorrow's `ptimes(tm)` when rolling past Isha to tomorrow's Fajr, so `Begins at` and the Today prayer strip/table always show the exact same Fajr minute; (4) Riyad audience radiogroup gives the active "Private — only you on this device" pill full width (`flex: 1 1 100%`) with inline lock icon, placing the 3 disabled R2 chips in a clean row below. Lock: FREE.
- **Brief 112 PENDING MUSE VERIFY** (`antigravity/112-deep-defects`, 3.22.0 / cache v88, NOT merged to `main`): (1) `#reader/2/255` target ayah highlight ring + `aria-current="true"`, Juz + Mushaf page in header, `#read/s/v` alias added; (2) unknown hashes render `SCREENS.notfound` instead of Today; (3) `galerts` titled Hadith without unread badge and duplicate `.gtabs` removed (notification settings kept reachable); (4) Qibla no-location banner (`Example: Dubai — set your city` + Set city button); (5) printed reader zoom modes 1–2 show 44px `Show controls / Exit zoom` chip; (6) `#find` phrase aliases (`ayat al kursi`→2:255, `al-fatiha`→1:1, `ya-sin`→36:1); (7) fresh `DEF.trk` verified `{}` (none checked); (8) `toast()` tap-to-dismiss enabled on all toasts and timeout capped ≤4s. Static checks PASS (`node --check` app/sw OK, `UNIQUE_ROUTES=138`, `PLACEHOLDER_HITS=0`, `OLD_3211_HITS=0`, `NEW_3220_HITS=4`, `QIRAAT_DRAFTS_DISABLED=true`, `SW_V88=true/true`). Lock: `HELD`.
- **Brief 112b** (follow-up on same branch `antigravity/112-deep-defects`, stays 3.22.0 / v88, NOT merged): (1) `parseHash()` + `popstate` route unknown hashes directly to `SCREENS.notfound` instead of Today; (2) `#reader` header `[data-rd-pos]` updates Juz/page once `MUSHAF_META` loads so `2:255` updates from surah start to `Juz 3 · p.42`; (3) verified fresh Today `DEF.trk` is `{}` (row label is `✓`, buttons show `○`); (4) `#search` multi-word queries with no direct hits show `Search ayahs for “…”` link to `#find`. Lock: `HELD`.
- **Brief 112 PASS / MERGED** (`3.22.0` / cache `v88`, Muse QA PASS on `7b5de43`): Merged `antigravity/112-deep-defects` to `main` (`--no-ff`) and pushed to `origin/main`. Verified: unknown hash → `notfound`, reader `Juz 3 · p.42` + highlight, `galerts` Hadith / single nav, Qibla Dubai banner, `#find`/`#search` ayah link, fresh ticks all unmarked (`✓` is row label). Lock: `FREE`.
- **Brief 113 PENDING MUSE VERIFY** (`antigravity/113-worldwide-gap`, `3.23.0` / cache `v89`, NOT merged to `main`): Added `docs/GATED-FOUNDATIONS.md` (10 gated items table, none enabled); added PWA shortcuts (Today/Qur’an/Prayers/Tasbih) in `web/manifest.webmanifest`; added explicit privacy trust card (`No ads. No tracking. No data sale. No account needed.` + honest network list) on `#privacy`; added Zakat giving self-check card (no payments/vetting); added `#prayfor` `Save as private Riyad draft` + moderation note; added browser-only/non-tajweed honesty note on `reciteSheet`; relabelled Today prayer table tick-row `✓` → `Prayed` / `مصلّاة` in both table variants. Static checks PASS. Lock: `HELD`.
- **Brief 113b** (same branch `antigravity/113-worldwide-gap`, stays `3.23.0` / `v89`, NOT merged): Implemented all 3 remaining buildable items — (1) printed hifz veil finger-reveal radial-gradient mask on `hzl` following pointer drag + `Drag your finger to reveal` hint; (2) `SCREENS.trace` Kids Arabic letter-tracing `<canvas>` (28 letters, Clear/Next/chips, `Practice only — no score`, 44px targets, `FIND_ALIASES` entry); (3) `S.fadeMastered` toggle in `wordbank` fading glosses of banked words in `wbw`. Unique routes now `139`. Lock: `HELD`.
- **Brief 113 PASS / MERGED** (`3.23.0` / cache `v89`, Muse QA PASS on `e677ad0`): Merged `antigravity/113-worldwide-gap` to `main` (`--no-ff`) and pushed to `origin/main`. Unique routes: `139`. Verified: privacy no-ads/no-tracking statement, PWA shortcuts, Zakat giving self-check, `prayfor` private draft, `trace` canvas draws, `wordbank` fade toggle, `Prayed` row label, `docs/GATED-FOUNDATIONS.md`, finger-reveal mask + hint, hifz honesty label. Lock: `FREE`.
- **Brief 114 PENDING MUSE VERIFY** (`antigravity/114-reels-streaming-leaderboards`, `3.24.0` / cache `v90`, NOT merged to `main`): Added `#reels` (finite curated calm deck, scroll-snap, end card, source chips, private Riyad drafts, keyboard up/down, no autoplay/likes), `#stream` (existing reciters 1–114 surah queue, play/pause/prev/next, loop default off, sleep timer 15/30/60/off, honest buffering/error), `#boards` (private opt-in default OFF, local pseudonym, this-week vs last-week self-ranking excluding excused/pause days, hide/delete controls). Updated `docs/GATED-FOUNDATIONS.md` (calm local versions live; public versions remain gated). Static checks PASS (`UNIQUE_ROUTES=142`). Lock: `HELD`.
- **Brief 114b** (same branch `antigravity/114-reels-streaming-leaderboards`, stays `3.24.0` / `v90`, NOT merged): Fixed `#stream` `ayahURL(s,v,rec)` signature, removed hardcoded mp3quran fallback, implemented continuous ayah-by-ayah queue (`Surah s · Ayah v/total`), fixed `rtl()?r[2]:r[1]` reciter names, added Retry button + guarded `navigator.mediaSession`; added `#reels` `Save (Private)` draft button + `Pause`/`Resume` control; added `#boards` Personal bests row + optional `S.kh` Khatmah %. Lock: `HELD`.
- **Brief 114c** (same branch `antigravity/114-reels-streaming-leaderboards`, stays `3.24.0` / `v90`, NOT merged): Added entry points — `reels`, `stream`, `boards` tiles in `SCREENS.more` `GOLD` list; `Recitation Stream` button (`data-goto="stream"`) in `SCREENS.gaudio`; `Private Boards` button (`data-goto="boards"`) in `SCREENS.gstats`. Lock: `HELD`.
- **Brief 114 PASS / MERGED** (`3.24.0` / cache `v90`, routes `142`, Muse QA PASS on `d6a72f2`): Merged `antigravity/114-reels-streaming-leaderboards` to `main` (`--no-ff`) and pushed to `origin/main`. Verified: reels finite+end+source+pause/save, stream ayah queue+46 reciters+sleep, boards default-off/opt-in/bests/hide/delete, More+gaudio+gstats entries, 0 pageerrors, qira'at hidden. Lock: `FREE`## Open Claude branch (2026-12-24 17:05 +04:00, read before starting a brief)
- **Claude Brief 143** on `claude/143-qdrill-filters`, base `origin/main` 527d307 (3.39.4 / v118), version 3.39.5 / v119. Brief 137 (PR #13) is already merged.
- **Files it changes**: `web/qiraat.js` (qira'at practice filters, score by rawi, Practise from Compare), `web/app.js` and `web/sw.js` (version and cache only), `desktop/package.json`, `mobile/package.json`, `docs/FEATURE-INVENTORY.md`, `docs/orchestration-lock.json`, this file.
- **For Antigravity**: please review and merge with your usual sync (Moh asked for it to be sent to you). If you're mid-brief on `web/qiraat.js`, merge this first or tell Moh. No Vercel deploy: Moh approves deploys himself.

.
## 3.99.48 (v351, build 271): one reader for every mushaf of pages, book tiles, Explore
- `covers.js`: `ATHAR_COVERS.tile()` is the one book tile (`.bk` in `.bkg`, four per row under 600 px); `data-bkx` opens the old details card under the row. `poster()` gives the lessons' cards (`.yh`/`.yc`) to stories, collections and games.
- `printed` takes more copies: `gold`, `goldw`, `tajweed`, `shubah`, `warsh2`, `pdf:<id>` (`xMeta`, `xPrint`, `gqCopyFor`, `openGoldCopy`). Their page, page bookmarks and notes stay in `S.gq.copies`. `goldenr` redirects there; only the two text copies (`h1985`, `h2017`) still use the old reader (`old:1`). A PDF moves the shared reading place only after "This page is al-Fatihah" sets `pdfm.off`.
- `mushaf-plus.js`: scrolling strip (also used by auto-scroll, so pages follow with no gap), translation or tafsir under pages, large text, notes, khatmah, page repeat, Golden look.
- Golden's tab bar is gone; its tools are ordinary pages (`gHead` = `title`). Sidebar entries moved to the app's own groups.
- `map.js` section `exp`; `khutbah` page; `r-explore`, `khutbah`/`explore` objects are original drawings. Ledger: stories and watch moved from learn to exp at the owner's request.
- Speed: `pageVerses` indexed once; surah rows built once; the surah behind the Majeed index rests while it is open.
- 3.99.47 (playlists) was a separate branch; it is released as 3.99.51.
- More: eight sections (`BIG` in `tools-hub.js`), each opened by `go('more',{s})`; "Stories and lessons" opens the `explore` page. Every page sits in exactly one place; unknown new pages join the last heading of their map.js section. `gaps` now opens More; its links moved to Hajj and Halal, its "not claimed yet" note to Setup check.
- `today-listen.js`: "Listen today" on Today, chosen by date only.
- 111 videos still have no picture; scene list and code-to-video map were given to the owner (v001 to v111).

## 3.99.49 (v352, build 272): adhkar reviewed, virtue lines, Tasabih, still page
- `web/hisn-extra.js` is made by `node tools/build-hisn-extra.mjs` (never by hand). It adds 7 dhikr to chapters 0 and 26, always at the end of the list, so `chapter:item` numbers of counts and recordings never change; `it[2]` = {src, tod, after}. 2:285-286 is for the evening only, copied from quran-data.js.
- `F` = virtue, source, grading note, English, by `chapter:item`; shown by `adFadl()` in 11px under the dhikr. A disputed hadith says so. Numbers of the six books were checked against their text. Draft, awaiting a scholar.
- Tasabih: chapter `k:'tasabih'`, always after the khatmah du'a (index 133). Third tab beside morning and evening. No hadith joins the twenty; each line says whether the hundred is from its hadith.
- Counting on the adhkar page repaints only the touched card (`adPaint`), no render; when a dhikr is complete the next unsaid one comes to the top, and nothing moves if none is after it. Full screen still renders.
- Tap sound: adhkar has its own choice `athar-adhkar-sound-v1`, silent by default; new `soft` sound; the misbaha keeps its own choice.
- quiet.js after-prayer flow keeps to Hisn's own eight items.
