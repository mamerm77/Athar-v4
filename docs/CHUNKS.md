# Screens that load on first open (3.39.45)

To make the first start lighter, 120 rarely used screens moved out of `web/app.js` into six files that load the first time one of their screens opens:

| File | Screens |
|---|---|
| `chunk-create.js` | studio, widgets, fonts, greet, gvideo, spread, dawah |
| `chunk-people.js` | profile, family, stream, boards, review, sanad, feedback, reports, privacy, legacy, gift, prayfor, letter |
| `chunk-plans.js` | gkhatmah, khplans, flow, atrace, qalign, hifzcomp, recall, tguide, ramadan, mosques, planner, goals, tinygoal, qada, qadasalah, nafl, rakah |
| `chunk-golden.js` | the Golden Mushaf screens (g…) |
| `chunk-qtools.js` | majeed, tayiba, qullib, qtafsir, sinfo, qpage, qlex, fawasil, itafsir, qsearch, hifzstudio, wordbank, compare, roots, tajweed, root, topics, qaida, playlist, audio, find, notes, trace, mistakes |
| `chunk-misc.js` | everything else listed in its header |

The code inside each chunk is unchanged. Only the files moved.

## How it works

- In `app.js`, each moved screen is a stub: `SCREENS["studio"]=lazyScreen("chunk-create.js","studio")`. The stub shows "Loading…", loads the file once, then redraws the screen.
- Chunk code reads the app's shared names (`S`, `L`, `render`, `go` …) through `window.__AX`, a table of getters (and setters for `let` and functions) built at the end of `app.js`. Each chunk is wrapped as `with(window.__AX){(function(){"use strict"; … })();}`.
- `sw.js` precaches all six files, so they open offline.

## Rules when editing

1. A chunk can use any name from `app.js` **that is in the `window.__AX` table** at the end of `app.js`. If you use a new `app.js` name inside a chunk, add a `d("name",()=>name)` line to that table (with a setter if it is a `let` or a function that gets reassigned).
2. `app.js` must not use a function or constant that lives only in a chunk. Move it back to `app.js` (and add it to `__AX`) if both need it.
3. A screen that another file wraps (`const old=SCREENS.x; SCREENS.x=…` in muslim-plus.js, riyad-social.js, qiraat.js, muslim-tools.js) must stay in `app.js`.
4. To redo the split from scratch, `tools/chunks/` holds the scripts used (acorn based): `dep.mjs` maps names, `plan.mjs` finds screens that are safe to move, `split.mjs` writes the files. They read and write fixed paths; adjust before reuse.
