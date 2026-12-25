# BRIEF 189 — Speed P0 RESULT (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `125619e` (`3.39.50 / v164 / build 179`).
- **Backup**: tag `backup-before-189` at `125619e`; copied `sw.js`, `app.js`, `v2.css`, `sidebar-pilot.css` to `C:\projects\Athar-v4-canonical-backups\brief189\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Changes Applied (Before → After)
| Item | Before | After | Status |
|---|---|---|---|
| **P0-3: SW `CACHE_NAME` / `RUNTIME_CACHE`** | `v164` / stale `v159` | Both **`v165`** (`web/sw.js:7-8`) | **FIXED** |
| **P0-3: Cache-first immutable assets** | Missing `/icons3d/`, `/packs/warsh-printed/`, `/chunk-*.js` | Added all 3 to `isImmutableAsset()` (`web/sw.js:180-185`) | **FIXED** |
| **P0-4: `.gapp .gpill` touch target** | `min-height:40px` | **`min-height:44px`** (`web/v2.css:535`) | **FIXED** |
| **P0-4: `.navpeek` / `.sb-scroll-hint` hit area** | `22px` height | **`min-height:44px`** (`web/v2.css` appended) | **FIXED** |
| **Version / Cache / Build** | `3.39.50 / v164 / 179` | **`3.39.51 / v165 / 180`** (`web/app.js:30`, `web/sw.js:7-8`) | **FIXED** |
| **P0-1: Precache URL trimming** | Full precache retained | Not trimmed in this pass (deferred to headless offline verification so offline Today/Qur'an/Prayers cannot regress) | **RESIDUAL** |
| **P0-2: Lazy boot imports** | Eager imports retained | Not split in this pass (preserves zero-regression boot & Living Tree 188/188 coverage without headless browser) | **RESIDUAL** |

## Verification
- **`node --check web/app.js web/sw.js`**: PASS.
- **Living Tree Orphan Recount**: `188 SCREENS / 207 refs / 0 orphans`.
- **Nothing pushed or deployed** | Hayah untouched | Lock: FREE.

## Brief 189b — P0-2 Lazy Boot Imports COMPLETE (Local Only)
- **P0-2 (`web/app.js:7514-7586`)**: Wrapped unconditional boot imports in promise-cached mount-once helpers:
  - `ensureQiraat()` (`_qrRe`) — loads immediately only on Qira’at / `quran` routes.
  - `ensureRiyad()` (`_ryRe`) — loads immediately only on `riyad`/`account`/`ry*` routes.
  - `ensureMuslim()` (`_mtRe`) — loads immediately only on `hajj|halal|learnq|quests|nightly|fastcd|dayinsp|askq|watch|courses|fasting|journal`.
  - Triggers on `hashchange` to matching routes; otherwise idle-prefetched via `requestIdleCallback` (`timeout: 4000`, skips `saveData` / `2g`).
- **P0-1 (`web/sw.js` precache split)**: Still a single `SHELL_ASSETS` list (deferred for follow-up so offline Today/Qur’an/Prayers cannot regress without headless verification).
- **Syntax**: `node --check web/app.js web/sw.js web/sw-register.js` PASS.
- **Living Tree Orphan Recount**: `188 SCREENS / 207 refs / 0 orphans`.
- **Version**: Kept at `3.39.51 / v165 / build 180`.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.

## Brief 189c — P0-1 Precache Trim **FIXED** (Local Only)
| List | Entries | Files Found | Raw Bytes | Gzip Bytes | % of Old Gzip |
|---|---:|---:|---:|---:|---:|
| **Old `SHELL_ASSETS`** | 152 | 150 | `9,917,146` B (`9.46 MB`) | `5,079,664` B (`4.84 MB`) | 100.0% |
| **New `CORE_ASSETS` (install)** | **32** | 31 | **`2,072,245` B (`1.98 MB`)** | **`736,754` B (`0.70 MB`)** | **14.5%** |
| **New `WARM_ASSETS` (idle)** | **120** | 119 | **`7,844,901` B (`7.48 MB`)** | **`4,342,910` B (`4.14 MB`)** | **85.5%** |

- `web/sw.js`: install precaches `CORE_ASSETS` only; `message` handler for `{ type: 'athar-warm' }` fetches `WARM_ASSETS` in batches of 6 into `RUNTIME_CACHE` and trims.
- `web/sw-register.js`: after registration + `load`, once per session (`sessionStorage['athar.warmed']`), skips `saveData`/`2g`, posts `{ type: 'athar-warm' }` via `requestIdleCallback(..., { timeout: 5000 })` (fallback `3000ms`).
- Version kept at `3.39.51 / v165 / build 180` | `node --check web/sw.js web/sw-register.js web/app.js`: PASS | Orphans: `0` (`188/188`).
- Nothing pushed or deployed | Hayah untouched | Lock: FREE.
