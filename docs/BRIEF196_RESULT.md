# BRIEF 196 — Menstrual Synonym Tree Search (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `e32c47f` (`3.39.61 / v175 / build 190`).
- **Backup**: tag `backup-before-196` at `e32c47f`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Root Cause & Fix
- **Root cause**: In `web/sidebar-pilot.js` `treeHtml()`, when `seen.has(e.route)` was true (e.g. `qada` already existed in base tree), the loop returned early and skipped `e.syn` / `e.ar` / `e.en`, so `menstrual` / `حيض` / `دورة` never matched.
- **Fix (general)**: Added `itemByR` map in `treeHtml()`. When `seen.has(e.route)` is true, merges `[ex.syn, e.syn, e.ar, e.en]` onto the existing tree leaf instead of skipping.

## Version & Verification
- **Version / Cache / Build**: **`3.39.62` / `v176` / `191`** (`web/app.js:30`, `web/sw.js:7-8` both `v176`).
- **`node --check web/sidebar-pilot.js web/app.js web/sw.js`**: PASS.
- **Orphans**: **`0`** (`188/188`).
- **Untested**: audible, touch, screen-reader. Not Ember-confirmed.
- **State**: Nothing pushed or deployed | Hayah untouched | Lock: FREE.
