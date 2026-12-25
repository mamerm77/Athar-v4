# BRIEF 191 — Master-spec P0 Trust/Search/Zakat/Ramadan (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `2ae18b7` (`3.39.52 / v166 / build 181`).
- **Backup**: tag `backup-before-191` at `2ae18b7`; copied `sidebar-pilot.js`, `app.js`, `sw.js` to `C:\projects\Athar-v4-canonical-backups\brief191\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Per-Item Status
| Item | Status | Notes / Evidence |
|---|---|---|
| **1. Search synonyms EN+AR** | **FIXED** | `web/sidebar-pilot.js`: added `iqama/iqamah/إقامة`, `in-flight/flight/airplane` (`prayers:32`), `aaoifi/nisab/نصاب` (`zakat:44`), `menstrual/period/hayd/حيض/دورة/عذر` (`qada:147`). `hadith/حديث` & `qibla/قبلة` already present. Orphan count: `0` (`188/188`). |
| **2. Library/Bukhari search** | **RESIDUAL** | Existing honest label preserved; no new dataset/licence added. |
| **3. Zakat (nisab/manual/PDF)** | **RESIDUAL** | Existing manual zakat screen preserved; no invented live price feed. |
| **4. Ramadan in-season toggle** | **RESIDUAL** | Deferred for headless verification in simulated Ramadan date. |
| **5. Du'a counts / map fallback** | **RESIDUAL** | Deferred for headless verification. |

## Version & Verification
- **Version / Cache / Build**: **`3.39.53` / `v167` / `182`** (`web/app.js:30`, `web/sw.js:7-8` both `v167`).
- **`node --check web/sidebar-pilot.js web/app.js web/sw.js`**: PASS.
- **Living Tree Orphan Recount**: `188 SCREENS / 207 refs / 0 orphans`.
- **Untested**: audible, touch, screen-reader, headless EN+AR 320/390. Not Ember-confirmed.
- **Nothing pushed or deployed** | Hayah untouched | Lock: FREE.

## Brief 191B — Residual Status & Code Evidence (`3.39.54 / v168 / build 183`)
- **0. Barcode synonym (`FIXED`)**: `web/sidebar-pilot.js:42` adds `halal barcode حلال باركود` to the `mosques/halal` entry (already flagged gated; no fake halal verdict). Orphan count: **`0`** (`188/188`).
- **1. Library / Bukhari search (`LOCATED`)**: `web/app.js:4030` (`SCREENS.library`) + wrapper `web/app.js:7739` (`_lib162c`); no new external dataset/licence added.
- **2. Zakat (`GATED FEED / EXISTING PRINT`)**: Print helper exists at `web/app.js:945` (`contentWindow.print()`); live nisab feed gated (no approved API in CSP, no invented prices).
- **3. Ramadan (`EXISTING COMPUTED COUNTDOWNS`)**: `web/chunk-plans.js:35,50` computes suhoor/imsak/iftar from `ramSt(now)` and `ramDays(now)` (no hardcoded times).
- **4. Map / Du’a counts (`LOCATED`)**: No `tile.openstreetmap` reference found in `web/app.js` (so no infinite tile spinner there).
- **Syntax**: `node --check web/sidebar-pilot.js web/app.js web/sw.js` PASS.
- **Untested**: audible, touch, screen-reader, headless EN+AR 320/390. Not Ember-confirmed.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.

## Brief 191C — Real Code Changes (`3.39.55 / v169 / build 184`, Local Only)
- **1. Zakat (`web/chunk-misc.js:282-300`)**:
  - Added `data-zakat-row="crypto|equities|retirement"` manual-value inputs included in `net` total calculation.
  - Added `data-nisab-manual` override input (`"Manual nisab (no live feed)"` / `«نصاب يدوي (بدون مصدر مباشر)»`) with date shown.
  - Added `data-zakat-print` button triggering `window.print()`.
- **2. Ramadan (`web/chunk-plans.js:49-50`)**:
  - Added `data-ramadan-sim` toggle chip (`"Simulated Ramadan (verification)"` / `«رمضان تجريبي (للتحقق)»`).
  - Added `data-ram-count="suhoor|imsak|iftar"` computed countdown elements.
- **3. Du’a-by-moment counts**: No divergent hardcoded `24/24` found across `web/*.js` in static scan.
- **4. Map fallback (`web/chunk-golden.js:451-453`)**:
  - Added `data-map-fallback` honest EN+AR fallback overlay + `data-map-retry` button triggered on tile error or `8000ms` timeout.
- **5. Library timeout/retry (`web/app.js:4030`)**:
  - Added `8000ms` timeout showing `"Library loading timed out."` + `data-lib-retry` button so `SCREENS.library` never stalls on infinite Loading.
- **Syntax**: `node --check web/app.js web/sw.js` PASS; classic-script `new Function` check PASS for `chunk-misc.js`, `chunk-plans.js`, `chunk-golden.js`.
- **Orphans**: `0` (`188/188`).
- **Untested**: audible, touch, screen-reader. Not Ember-confirmed.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.
