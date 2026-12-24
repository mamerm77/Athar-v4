# ATHAR Orchestration Lock Protocol (Binding)

> **Status**: Binding protocol as of **Brief 131** (2026-12-24).
> **Applies to**: **Claude**, **Antigravity**, **Mohammed/Ember**, and **Muse QA**.
> **Owner**: **Arwa** (final authority on merges, releases, gates, and conflict resolution).
> **Enforcement**: Local guard script `node tools/orchestration-check.mjs` + machine-readable lock `docs/orchestration-lock.json`.

This protocol exists so **Claude** and **Antigravity** stay continuously aligned, **merge all without loss**, prevent conflicts and silent overwrites, enforce **one writer at a time**, prohibit **direct `main` edits**, and surface any **one-side feature** immediately.

---

## 1. Canonical Scope & Roles

| Item | Canonical Value |
|---|---|
| **Repository** | `mamerm77/Athar-v4` (`https://github.com/mamerm77/Athar-v4.git`) |
| **Local Workspace** | `c:\projects\Athar-v4-canonical` |
| **Production Live URL** | `https://athar-v4-main.vercel.app/` |
| **Lock File (Source of Truth)** | `docs/orchestration-lock.json` |
| **Feature Inventory** | `docs/FEATURE-INVENTORY.md` |
| **Guard Script** | `tools/orchestration-check.mjs` (zero external dependencies) |
| **Project Isolation** | **ONLY** `c:\projects\Athar-v4-canonical`. **Hayah** and all other repositories must remain untouched. |

### Role Matrix

| Actor | Role | Write Allowed? | Responsibilities |
|---|---|---|---|
| **Arwa** | Owner | Sign-off only | Final approval for merges, releases, scholar/licensing gates, stale-lock overrides, and conflict decisions. |
| **Claude** | Writer / Architect | Yes (when holding lock) | Architecture, feature briefs, PR/branch work on `claude/<NNN>-<slug>`, sync-before/after, inventory diffs. |
| **Antigravity** | Writer / Integrator | Yes (when holding lock) | Implementation, verification, integration on `antigravity/<NNN>-<slug>`, sync-before/after, inventory diffs. |
| **Mohammed/Ember** | Coordinator / Operator | Yes (when holding lock) | Brief dispatch, branch audits, lock arbitration, cross-agent handoff coordination on `ember/<NNN>-<slug>`. |
| **Muse QA** | Independent QA Verifier | Read-only (or `qa/<NNN>-<slug>` if filing QA docs) | Independent verification against `main`/branch, runtime checks, regression sign-off. |

---

## 2. Lock File & Acquire / Release Fields

`docs/orchestration-lock.json` is the **single machine-readable lock source of truth** (superseding informal lock text in `ATHAR-SYNC-HANDOFF.md`).

### Schema Fields

| Field | Type | Values / Description |
|---|---|---|
| `schemaVersion` | integer | Protocol schema version (currently `1`). |
| `canonicalRepo` | string | `"mamerm77/Athar-v4"` |
| `canonicalPath` | string | `"c:\\projects\\Athar-v4-canonical"` |
| `liveUrl` | string | `"https://athar-v4-main.vercel.app/"` |
| `status` | string | `"FREE"` or `"HELD"`. Any other value fails `orchestration-check.mjs`. |
| `owner` | string | `"Arwa"` |
| `holder` | string \| null | When `HELD`: `"claude"`, `"antigravity"`, `"mohammed-ember"`, or `"muse-qa"`. When `FREE`: `null`. |
| `role` | string \| null | When `HELD`: `"writer"`, `"coordinator"`, or `"qa"`. When `FREE`: `null`. |
| `brief` | string \| null | Active brief ID (e.g., `"132"`). When `FREE`: `null`. |
| `branch` | string \| null | Active brief branch name. When `FREE`: `null`. |
| `baseCommit` | string | Full 40-char SHA of `origin/main` the branch/lock started from. |
| `acquiredAt` | string \| null | ISO-8601 timestamp with timezone offset (`+04:00`) when lock was acquired. |
| `releasedAt` | string \| null | ISO-8601 timestamp with timezone offset (`+04:00`) when lock was last released. |
| `expiresAt` | string \| null | Optional ISO-8601 soft-expiry timestamp for stale-lock alerting (never auto-stolen). |
| `notes` | string | Short human-readable context / next-writer instructions. |
| `lastCompleted` | object | Record of the most recently completed brief: `brief`, `title`, `holder`, `branch`, `baseCommit`, `appVersion`, `swCache`, `completedAt`, `docsToolingOnly`. |

### Acquire Transition (`FREE` -> `HELD`)
1. Confirm `status === "FREE"` after `git fetch origin`.
2. Create brief branch from `origin/main`.
3. Update `docs/orchestration-lock.json` on the brief branch:
   - `status: "HELD"`, `holder`, `role`, `brief`, `branch`, `baseCommit`, `acquiredAt`, `expiresAt` (optional), `releasedAt: null`, `notes`.
4. Commit and run `node tools/orchestration-check.mjs --actor <self>`.

### Release Transition (`HELD` -> `FREE`)
1. Confirm you are the current `holder`.
2. Update `docs/orchestration-lock.json` on the brief branch **before merging to `main`**:
   - `status: "FREE"`, `holder: null`, `role: null`, `brief: null`, `branch: null`, `acquiredAt: null`, `expiresAt: null`, `releasedAt: "<now>"`, `baseCommit: "<origin/main SHA>"`, update `lastCompleted` with brief summary, and set clear `notes`.
3. Commit on the brief branch, push the branch, merge to `main` via `--no-ff`, push `main`, and verify `status === "FREE"` on `main`.

### Stale Lock Rule
- **NEVER** break, clear, or overwrite a `HELD` lock owned by another actor — even if `expiresAt` has passed.
- **STOP and escalate** to **Arwa** or **Mohammed/Ember** with the lock JSON, current branch, and `lastCompleted` details. Only explicit owner/coordinator sign-off permits releasing a stale lock.

---

## 3. One-Writer Rule, Branch Naming & NO Direct `main` Edits

1. **One Writer Only**: At most one actor may hold the lock (`status: "HELD"`) and write to `c:\projects\Athar-v4-canonical` at any time. If the lock is held by another actor, **STOP immediately** and report.
2. **NO Direct `main` Edits**: Never edit files, commit, or amend directly on `main`. Every brief executes on its own branch created from `origin/main` and enters `main` exclusively via `--no-ff` merge commit after verification.
3. **Branch-Per-Brief Naming**:
   - Antigravity: `antigravity/<NNN>-<slug>` (example: `antigravity/131-orchestration-lock`)
   - Claude: `claude/<NNN>-<slug>` (example: `claude/132-next-feature`)
   - Mohammed/Ember: `ember/<NNN>-<slug>`
   - Muse QA: `qa/<NNN>-<slug>`
   - Gated/experimental previews: `preview/<slug>` (never auto-merged)
   - Static data branches: e.g. `qul-data` (intentional, never auto-merged)
4. **Local Guard Check**: Before making edits and before pushing/merging, run:
   ```powershell
   node tools/orchestration-check.mjs --actor <self>
   ```
   For read-only inspection on `main`, pass `--allow-main-readonly`.

---

## 4. Sync-Before Procedure (Gate 0)

Execute before touching any file:

1. **Fetch**: `git fetch origin`
2. **Clean Tree**: Verify `git status --porcelain` is empty. If dirty, **STOP** and report.
3. **Exact Base**: Verify local `main` equals `origin/main` (`0` ahead, `0` behind). Record full 40-char SHA.
4. **Live Baseline**: Check `https://athar-v4-main.vercel.app/app.js` (`APP_VER`) and `/sw.js` (`athar-v4-shell-v*`, `athar-v4-runtime-v*`). If unexpected, **STOP** and report.
5. **Lock Check**: Read `docs/orchestration-lock.json`; confirm `status === "FREE"` (or held by self). If held by another actor, **STOP** and report.
6. **External Backup**: Save a snapshot outside the repo under `c:\projects\brief<NNN>-backup\` (key docs + `git-snapshot.txt` containing `main`, `origin/main`, and `git ls-remote --heads origin`).
7. **Inventory Snapshot**: Read `docs/FEATURE-INVENTORY.md` and audit `git ls-remote --heads origin` for any non-ancestor branches beyond the classified exceptions (`qul-data`, `preview/awaiting-certification`, `feat/3.7.0-074-091`).
8. **Branch & Acquire**: `git checkout -b <actor>/<NNN>-<slug> origin/main`, acquire lock if writing, and verify with `node tools/orchestration-check.mjs --actor <self>`.

---

## 5. Sync-After Procedure (Final Gate)

Execute before declaring a brief complete:

1. **Verify Changes**: Run all required syntax, unit, manifest (`node tools/check-gated-manifest.mjs`), and runtime/QA checks.
2. **Update Inventory**: Update `docs/FEATURE-INVENTORY.md` whenever routes, version, cache, gated items, or branch classifications change.
3. **Release Lock**: Set `docs/orchestration-lock.json` back to `status: "FREE"` and populate `lastCompleted` on the brief branch.
4. **Diff Scope Check**: Confirm `git diff --name-only main...HEAD` contains only files inside the brief's authorized scope.
5. **Push Branch**: `git push -u origin <branch>` (**NO** `--force` / `--force-with-lease`).
6. **Inventory Diff Both Sides & One-Side Report**:
   - Diff **branch vs `origin/main`** (features/routes/docs added, modified, or removed).
   - Confirm **all remote branches vs `main`** show no new unclassified non-ancestor branches.
   - Explicitly report any **one-side feature** (present in Claude only, Antigravity only, or an unmerged branch).
7. **Re-fetch Base Check**: Run `git fetch origin` and confirm `origin/main` has not moved since `baseCommit`. If it moved, **STOP** and report.
8. **Merge Commit**:
   ```powershell
   git checkout main
   git merge --no-ff <branch> -m "Merge branch '<branch>' (Brief <NNN>: <summary>)"
   ```
9. **Push `main`**: `git push origin main` (**NO** force-push).
10. **Verify Remote & Live**:
    - `git ls-remote --heads origin main <branch>` matches local SHAs.
    - `node tools/orchestration-check.mjs --allow-main-readonly` passes on `main` (`+0 / -0`, `clean`, `FREE`).
    - Re-check `https://athar-v4-main.vercel.app/` for expected `APP_VER` and SW cache version.
    - Confirm `docs/orchestration-lock.json` on `main` is `"FREE"`.
11. **Emit Handoff Report** using the template in Section 7.

---

## 6. Merge-Without-Loss & Safety Red Lines

- **NO Force-Push**: Never run `git push --force`, `--force-with-lease`, or `+refspec`.
- **NO Branch Deletion**: Never delete unmerged branches, preview branches, data branches, or historical brief branches without explicit written owner approval.
- **Conflict = STOP + ABORT + REPORT**: On any merge conflict or unexpected divergence, run `git merge --abort`, leave `main` clean, preserve the branch, and report both sides' diffs to **Arwa** / **Mohammed/Ember**. Never silently overwrite or drop code/features from either side.
- **Gated Branches Never Auto-Merge**:
  - `origin/qul-data` (intentional static data branch, orphan history)
  - `origin/preview/awaiting-certification` (riwayat preview awaiting scholar certification)
  - `origin/feat/3.7.0-074-091` (superseded 3.7.0 preview; functional items verified in `main`)
  - Any future `preview/*` or uncertified draft branch
- **Hard Red Lines**:
  - Never modify sacred Qur'an text or verified data files.
  - Never read, expose, commit, or provision Firebase keys or secrets.
  - Never flip scholar certification statuses without explicit scholar + owner sign-off.
  - Never perform native app signing, store publishing, or enable public UGC/payments/AI fatwa.
  - Never touch **Hayah** or any project outside `c:\projects\Athar-v4-canonical`.

---

## 7. Claude <-> Antigravity Handoff Format

Every cross-agent handoff (in chat, PR description, or brief report) must use this standardized block:

```markdown
### ATHAR Handoff — Brief <NNN>
- **From**: <claude | antigravity | mohammed-ember | muse-qa>
- **To**: <claude | antigravity | mohammed-ember | muse-qa>
- **Owner / QA**: Arwa / Muse QA
- **Branch**: `<branch>` (pushed: yes/no)
- **Base Commit**: `<40-char origin/main SHA>`
- **Branch Commit**: `<40-char branch head SHA>`
- **Merge Commit on `main`**: `<40-char merge SHA | PENDING>`
- **Version / SW Cache / Routes**: `<APP_VER>` / `<vNNN>` / `<171 app+qiraat | 181 all web/*.js>`
- **Lock State**: `FREE` (or `HELD by <holder>`)
- **Files Changed**: `<exact list>`
- **Verification Evidence**: `<commands + PASS/FAIL summary>`
- **Feature Inventory Diff (Both Sides)**:
  - Branch -> `main`: `<added/modified/removed or docs/tooling only>`
  - `main` -> Branch: `<none | items>`
- **One-Side Features Table**:
  | Branch / Side | Feature / Item | Status in `main` | Action |
  |---|---|---|---|
  | ... | ... | ... | ... |
- **Caveats / Next Action**: `<concise summary>`
```
