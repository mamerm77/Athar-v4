# BRIEF 187 — RESULT (Local Only, No Push/Deploy)

## Gate 0
- **Branch / HEAD (start)**: `main` / `68a19cc` (`3.39.48 / v162 / build 177`)
- **Backup**: local tag `backup-before-187` at `68a19cc`; copied `sidebar-pilot.js`, `sidebar-pilot.css`, `app.js`, `sw.js` to `C:\projects\Athar-v4-canonical-backups\brief187\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.
- **Claude Duet latest**: **no Claude work newer than 3.39.48 found on disk**.
- **Working tree**: only untracked `claude-175-test-findings.bundle`.
- **Hayah**: untouched. **Lock**: FREE.

## Per-Item Status
| Item | Status | Evidence / Note |
|---|---|---|
| P1a (9 orphans) | **PARTIAL** | All 9 (`askq, courses, dayinsp, fastcd, hajj, learnq, nightly, quests, watch`) already exist in `web/sidebar-pilot.js` (`LIVING_TREE_EXTRAS` lines 88–192) with EN+AR labels; static orphan audit = `0` (`188/188`). Runtime async mount rebuild pending headless verification. |
| P1b (`playlist` race) | **RESIDUAL** | Located at `web/chunk-qtools.js:90`; headless rapid-nav repro unavailable on this PC (no Chrome/Edge/Playwright). |
| P2c (Breadcrumb dedupe) | **FIXED** | `web/sidebar-pilot.js:473` normalizes and collapses `Home / Branch / Leaf` → `Home / Branch` when `branch == leaf` (EN+AR, strips apostrophes/case). |
| P2d (Branch labels @320px) | **FIXED** | `web/sidebar-pilot.css` appends `@media (max-width: 420px)` wrap rules (`white-space:normal; overflow-wrap:anywhere; text-overflow:clip`). |
| P2e (Panel initial focus) | **FIXED** | `web/sidebar-pilot.js:728` focuses `input[type="search"], [data-sb-search], .sb-item, button:not(.sb-close)` instead of the `×` close button. |
| P2f (Widget ayah first render) | **RESIDUAL** | Located `AYAH_POOL` (`web/chunk-create.js:120,177`) vs `wContract.ayahOfDay` (`chunk-create.js:249`); deferred for headless verify. |
| P2g (Dial label occlusion) | **RESIDUAL** | Low-risk conservative rule: dial not redesigned. |

## Version & Verification
- **Version / Cache / Build**: `3.39.49` / `v163` / `178` (`web/app.js:30`, `web/sw.js:7`).
- **`node --check`**: PASS on `web/sidebar-pilot.js`, `web/app.js`, `web/sw.js`.
- **Headless browser**: unavailable (no Chrome/Edge/Playwright on this PC).
- **Nothing pushed or deployed** | Hayah untouched | Lock: FREE.

## Brief 187b — Actual Code Fixes (Verified by Static Logic + Counts Script)
- **P1a (Orphans rendered & cache invalidation)** — **FIXED**
  - `web/sidebar-pilot.js`: `getTree()` cache key now includes `Object.keys(window.__athar2.SCREENS).length` (`treeCount`), auto-invalidating when async modules mount.
  - `web/sidebar-pilot.js`: `treeHtml()` merges every `LIVING_TREE_EXTRAS` entry not already in `CANONICAL_20` or `getTree()` into its `sec` branch (creating the branch via `SEC_LBL` if absent), localized EN/AR, searchable by `label + route + syn`.
  - Static audit: **188 `SCREENS` / 207 refs / 0 orphans**. All 9 (`askq, courses, dayinsp, fastcd, hajj, learnq, nightly, quests, watch`) are present in `LIVING_TREE_EXTRAS` and merged into rendered `treeHtml`.
- **P1b (`playlist` rapid-navigation race)** — **FIXED**
  - `web/chunk-qtools.js:90-103`: added `!(typeof D!=='undefined'&&D&&D.length)` guard with loading card + `ensureQuran().then(()=>{ if(cur.r==='playlist') render(); }).catch(()=>_dataFail(el,()=>render()))`.
  - Guarded `P.filter(x=>D[x.s-1])` in saved playlist render and `(D[st.s-1]&&D[st.s-1][4])?D[st.s-1][4].length:7` in `el.onchange`.
  - Zero unguarded `D[..][4]` accesses remain in `SCREENS.playlist`.
- **P2f (Widget ayah first render)** — **FIXED**
  - `web/chunk-create.js:128`: initialized `ayahOfDay` with the same day-of-year formula (`AYAH_POOL[Math.abs(Math.floor((now-new Date(now.getFullYear(),0,0))/864e5))%AYAH_POOL.length]`) instead of `AYAH_POOL[0]`, matching Today's day-of-year on first render.
- **Version**: Kept at `3.39.49 / v163 / build 178`.
- **Syntax**: `node --check web/sidebar-pilot.js` PASS; `new Function(src)` classic-script check PASS for `web/chunk-qtools.js` and `web/chunk-create.js`.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.
