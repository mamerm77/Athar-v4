# Athar Tayyib (أثر طيّب): rules for every AI tool that works here

Claude, Antigravity and Muse all change this repository. The owner is Mohamed. Read this, then the top section of `ATHAR-SYNC-HANDOFF.md`, before any change.

## Joining work
1. Start from the newest `main`: `git fetch origin && git switch -c <tool>/<topic> origin/main`. Names: `claude/...`, `antigravity/...`, `muse/...`.
2. Before you push to `main`, fetch again. If `main` moved, merge it into your branch, keep both sides, and test again. Never force-push `main` and never copy an older whole file over a newer one.
3. Take the version number last, right before the push: `git fetch && node tools/join-check.mjs --fix` sets it, one higher than `main`, in `web/app.js`, `web/sw.js` and the Android `build.gradle`. Do not type it by hand.
4. Run `node tools/join-check.mjs`, then the four gates: `no-loss-gate`, `architecture-gates`, `phase-a-gates`, `standard-scale-gates` (all `node tools/<name>.mjs`).
5. Add a short section at the top of `ATHAR-SYNC-HANDOFF.md`: what changed, which files, what is not done.
6. Publishing on the live site needs the owner's clear yes for that version. Publish only the newest `main`.

## Who leads what
This avoids two tools changing one file at the same time. Anyone may fix a fault anywhere, in a small commit that says so.
- Claude: joining and releases, Android, mushafs, audio and playlists, `app.js`, `sw.js`, `map.js`.
- Antigravity: prayer and adhan window, adhkar and misbaha screens, Explore.
- Muse: design tokens, type sizes, contrast, languages.

## Never
- Edit, retype or animate Qur'an text. Use the app's own data (`quran-data.js` and the riwayat files).
- Change SANAD, remove a feature, page, button, dhikr or saved count, or let a count go down by itself.
- Add religious text without its source. It stays marked as waiting for a scholar.
- Draw a prophet or companion, or copy pictures, sounds or text without the right to use them.
- Add paid features, tracking, or anything that sends the person's data away.

## Code habits
- New behaviour goes in its own file, listed in `web/index.html` and in `CORE_ASSETS` in `web/sw.js`.
- A key you save in localStorage is listed in `STORES` in `web/map.js`, or backups lose it.
- Put listeners on the part you drew, never on `#app`: it stays when the page changes, so they pile up.
- Count one tap in one place only: `ONE.credit` for the misbaha, `adDay` for the adhkar.
- Every visible string goes through `L(ar, en)`. Check at 360 px wide in Arabic and English, with closed panels opened too.

## Owner ruling: children's stories (2027-01-02)
Do not remove or hide any story video or episode. The owner asked for the 11 episodes cut in 3.99.65 to come back, and for many more stories. If one looks doubtful, tell the owner and leave it in.

## Owner ruling: the Today page (2027-01-02)
The living 3D scene (`.hero.living`) is the main page. Never hide, replace or push down the scene, the prayer bar, the arc or the quick row. A new Today idea gets its own page or a card below the scene, in the artwork tile look (`.qh-tile`), and is shown to the owner on a test link before it is published. `tools/flow-check.py` checks this.

## Owner ruling: 3D first, speed last (2027-01-02)
Every new page, card or badge uses the app's own 3D artwork look (`.qh-tile`, `art/scene`, `art/obj`): no emoji and no flat buttons. Nothing is removed, hidden or rewritten for speed until the owner says that all additions are finished. The tested speed changes wait on the branch `claude/later-speed`; do not merge them before that.

- **Quran pages are full screen** (owner ruling 2027-01-02): header, footer and every floating control lie over the page and leave together after 3 seconds (`body.qclean`). Guidance is see-through, leaves after 3 seconds and is shown once after installing.
