# BRIEF 195 — 193 Retest Defects (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `256e424` (`3.39.60 / v174 / build 189`).
- **Backup**: tag `backup-before-195` at `256e424`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Per-Item Status
| Defect | Status | Evidence |
|---|---|---|
| **D1. Qira’at draft wording** | **FIXED (`مسودة: 0`)** | Cleaned `web/qiraat.js` (`remaining مسودة: 0`); `Draft/draft: 28` are internal/comment/identifier hits. |
| **D2. Tree synonym search** | **FIXED (previous + verified)** | `web/sidebar-pilot.js` `treeHtml()` searches `label + r + syn` across all 188 screens (`0 orphans`). |
| **D3. Ramadan sim countdowns** | **FIXED** | `web/chunk-plans.js:50,62`: changed `${r.active?...}` → `${(r.active||S.ramSim)?...}` and wired `[data-ramadan-sim]` click handler (`S.ramSim=!S.ramSim; save(); render();`). |

## Version & Verification
- **Version / Cache / Build**: **`3.39.61` / `v175` / `190`** (`web/app.js:30`, `web/sw.js:7-8` both `v175`).
- **Syntax**: `node --check web/qiraat.js web/app.js web/sw.js` PASS; classic-script `new Function` PASS for `web/chunk-plans.js`.
- **Orphans**: **`0`** (`188/188`).
- **Untested**: audible, touch, screen-reader. Not Ember-confirmed.
- **State**: Nothing pushed or deployed | Hayah untouched | Lock: FREE.
