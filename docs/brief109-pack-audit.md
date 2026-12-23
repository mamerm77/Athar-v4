# Brief 109 — Pack-vs-3.21.0 Audit (`ee32a43`, cache `v86`)

- **Base `main`**: `ee32a4371212a486dc2c6fda455095826c085a4d` (`3.21.0` / `athar-v4-shell-v86`)
- **Unique `SCREENS.*` routes**: `138` (`QIRAAT_DRAFTS_ENABLED=false`)
- **Placeholder grep**: `0`
- **Code changes**: None (verify-only; version stays `3.21.0`, SW cache stays `v86`)

## Summary Counts per Pack Document

| # | Pack Document | ALREADY | IMPLEMENT-NOW | GATED | P1–P2 | Evidence (screen / function / brief) |
| :- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Unified Master Index | 1 | 0 | 0 | 0 | `138` unique `SCREENS.*` routes, `P280` registry, `tinygoal` + `wordbank` (092) |
| 2 | Gap vs Top 50 | 1 | 0 | 1 | 1 | Core gaps closed in 048–108; AI recitation scoring gated (089); backend sync gated (Arwa Firebase key) |
| 3 | Top 50 Ranked | 1 | 0 | 0 | 1 | Core P0 worship/reading/audio/dua/tracker intact; deeper analytics P1–P2 |
| 4 | Competitor Innovation | 1 | 0 | 0 | 0 | `tinygoal` (076b), `wordbank` (077b), forgiving search `qfAyahs` (078), `AND` search (094) |
| 5 | Riyad Reels / Social | 1 | 0 | 1 | 0 | R1 curated + local Amin + end-of-feed (103), composer 4 types + moderation states (105), R1 spec gaps + §20 (106), khatmah/journal inline entries (108). Live backend/accounts/comments/public UGC = R2 GATED |
| 6 | Athar Trace iPad | 1 | 0 | 0 | 1 | `SCREENS.spread` dual-page RTL (069), `SCREENS.journal` (081, 108); native iPad pencil/canvas polish P2 |
| 7 | Five Skies | 1 | 0 | 0 | 0 | `SKY_K` + Brief 093 Asr palette, `SCREENS.today` hero/table/editable `S.tkeys` (098), Friday Dhuhr Sunnah=10 |
| 8 | Mushaf Reader | 1 | 0 | 0 | 0 | `posPageFor`/`posAyahFor`/`posSet`, `.mp-dock6`, `.mp-scrub`, `095` Peek/veil/Show-all, `107` both-axis swipe + `PageUp`/`PageDown` + `#mp-zpct` |
| 9 | Purple Quran | 1 | 0 | 0 | 0 | Tajweed layer (`tjHTML`/`tjCSS`), word-by-word (`#wbw`), similar ayahs (`web/qul/similar.json`) |
| 10 | Muslim Pro | 1 | 0 | 1 | 0 | Prayer engine/methods/`S.padj`, Hijri `±2` (096), Zakat `85g`/`595g` (097), `muslim-tools.js`; native adhan reliability/signing = GATED (072) |
| 11 | Quran Majeed | 1 | 0 | 0 | 0 | Unified `MP` engine, persistent `#athar-mp`, `mpWordLoop`, `gapMs` hifz loop, `mpSession`, `estMB`, `isPreservedCache` (100) |
| 12 | Golden / Mesbaha | 1 | 0 | 0 | 0 | `SCREENS.gbeads`, `SCREENS.tasbih`, `misbaha()`, 3-way `msSkinBar()` with count carry + preserved totals + source lines + wird suggestion (102) |

## Active Gates (Unchanged)
- **Qira'at drafts hidden** (`QIRAAT_DRAFTS_ENABLED=false`; files retained): `064` `#qdiff`, `066` meanings/asbab, `068` `#qmutoon`/`#qmatn`, `070` Qalun, `071` Duri.
- **CC BY-NC-SA 4.0 non-commercial** OpenITI datasets flagged in `web/qiraat/NOTICE.md`.
- **Backend / Accounts / R2 Riyad** (`comments B+C`, `anonDua`, `circles/followers/public`, `deep links`, moderation queue, CSAM/child-safety): Arwa-only Firebase key required.
- **Mobile / Signing / Store** (`072`) & **AI Recitation Scoring** (`089`): owner/licence/privacy gates.
- **Deploy**: Vercel rate-limited; no manual deploy performed.
- **Untested caveats**: physical touch gestures (`not-device-verified`), audible audio (`UNHEARD`), lock-screen MediaSession, screen reader, native installer.
