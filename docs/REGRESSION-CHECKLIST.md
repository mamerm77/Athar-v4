# ATHAR Release Regression Checklist (Brief 149 / F18)

Run this checklist in a fresh headless Chromium profile (`localStorage.clear()`) before any production release.

## 1. Original 12 Defects
1. **Hisn Evening Adhkar**: Open `adhkar {c:0, tod:'e'}` → Evening tab active, `أمسينا` wording shown directly or bracketed note shown above card (never edit sacred data).
2. **Cold Entry / Welcome**: Fresh profile loads without console/page errors; Today scrolls smoothly.
3. **Audio Single Engine**: Playing a new recitation pauses any previous stream; MediaSession metadata updates.
4. **Khatmah Mark Done + Undo**: Marking Wird 1 done advances to Wird 2 (`pos: 20/21`), Undo restores Wird 1 (`pos: 0`) and restores daily log.
5. **Sharia `qpath` Discoverable in More Search**: Searching `sharia`, `qpath`, or `منهج` in More returns `Qiraʾat Study Path (Draft)`.
6. **SANAD Controls & Guardrails**: `Faceless` / `Voice-only` / `Off` + `Small` / `Medium` size toggle present; tap-only voice; refuses fatwa/ijaza/scoring/dream/always-listening/3D/AI-scholar/personal-data; never covers Qur'an text.
7. **Hadith Search Operators + Empty Reset**: `"phrase"`, `AND`, `OR`/`|`, `-exclude`, `*` documented and functional; empty state shows Reset/Clear button.
8. **`ur` / `id` Symmetry & Bidi**: `ur` sets `dir="rtl"`, `id` sets `dir="ltr"`; Urdu Hijri date renders cleanly with `0` horizontal overflow at `320/360/390`.
9. **Qira'at Draft Labelling & Gated Manifest**: `node tools/check-gated-manifest.mjs` passes (`ok: true`, `visibleCert: 0`); `qiraat` & `qdrill` display `Draft` / `مسودة`.
10. **First Paint & Loading Overlay**: Transition fade ≤ `0.25s`; Hadith search loading renders inline (never overlays existing content).
11. **Weather City Unset**: Shows honest `"City not set (example)"` + `"Set your city"` + Open-Meteo attribution; no fake precision.
12. **Riyad Narrow Viewports**: `0` horizontal overflow at `320/360/390`; chips/header controls reachable.

## 2. Arabic P0 / P1 Criticals & Majors (F11–F18)
- **RTL & Direction**: `lang="ar"` sets `dir="rtl"` across all 172 routes (`0` empty routes, `0` pageerrors, `0` overflow at `320/360/390`).
- **Arabic Search & SANAD**: Arabic-Indic (`١٨:١٠`) + western (`18:10`), `ة`/`ه`, `ي`/`ى`, cold-start surah lookup (`الكهف` → Surah 18).
- **F11**: Weather source text visible on Today EN+AR (city/example + Open-Meteo).
- **F13**: Toast clears on route change (`go()`).
- **F14**: Language switch preserves Settings → Language tab; `arDigits` toggle updates numerals consistently.
- **F15**: Printed Mushaf zoom controls labelled EN+AR; keyboard zoom works.
- **F16**: Hisn presentation-form titles normalised in UI rendering (`NFKC`, sacred data untouched).
- **F17**: New Madinah Mushaf labelled `Default · Featured (Free)` / `الافتراضي · مميز ومجاني` (never paywalled).
- **F18**: Settings → About shows exact `APP_VER` + `APP_BUILD` matching `main` (no stale shadowed version).

## 3. Khatmah W03 / W04 / W08 / W23 / W24
- **W03**: Boundary-aware portions (`Off / Juz / Hizb / Ruku / Surah`) snap upcoming portion end only; card names Juz + start → end + pages.
- **W04**: Friday-heavier holds exact finish date; 5-prayer session split logs locally.
- **W08 / W24**: Skip today (no debt) in Mercy sheet + private local-only intention (`niyyah`).
- **W23**: Honest denominators (`daysPresent / daysElapsed`, `juzDone / 30`, `active / 84`, weekly `pages / planned`, sittings empty state).
