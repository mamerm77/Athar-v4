# How ATHAR is organised (3.99.33)

ATHAR is plain HTML, CSS and JavaScript with no build step. These rules fit that; they do not ask for React, TypeScript or Tailwind.

## 1 · Information architecture
`web/map.js` names one section, one tab and one parent for every page. More, the page menu and the lit tab all read it. `docs/architecture/SITEMAP.md` is generated from it.
- Global: six tabs. Local: tabs inside Athar, Prayers and Settings. Utility: search, ⋮, SANAD.
- Ten pages that had fallen into "Settings and help" (stories, lessons, new Muslim, mosques near me …) moved to where people look for them.
- Four pages exist under two names. Both names work; new links use the first.

## 2 · Journeys
| Journey | Path | Way out |
|---|---|---|
| After a prayer | Today card → mark prayed → adhkar after the prayer → misbaha | Back to Today |
| Morning adhkar | Athar → Adhkar → Morning → each dhikr → done | Back to the Adhkar tab |
| Counting | Athar → Misbaha → full screen → ✕ | Same page, same count |
| Reading | Today → continue reading → mushaf → tafsir of the ayah | Back to the same page |
| Prayer times | Prayers → voluntary prayers → how to pray it | Back to Prayers |
| Finding a tool | More → search or section → page | Back to More |
| A shared link | `#adhkar/26` → chapter | Back goes to its section, not out of the app |
| A new phone | Account → open backup → counts, awrad, habit return | Account |

`tools/flow-check.py` walks the counting, adhkar, prayer, Quran-tab, More, shared-link and new-phone journeys in a browser. The after-prayer and reading journeys are not automated yet.

## 3 · Addresses
`#page/value/value`. The values allowed for each page are in `URLP`; anything that does not match its pattern is dropped. Mushaf and reader addresses keep their own older rules in `app.js`. Rare pages load on first use from the `chunk-*.js` files (`docs/CHUNKS.md`).

## 4 · Who owns which data
| Kind | Lives in | Rule |
|---|---|---|
| The person's record | `S`, saved as `athar.v2` | Change `S`, then `save()` |
| A feature's own record | its key in `STORES`, kind `yours` | Goes into the backup |
| Conveniences | kind `device` | May be lost |
| Which page and tab | the address, `X.cur` | Never copied into `S` as truth |
| Open sheet, typing, animation | the page itself | Ends with the page |

Repaired here: the backup used to hold only `athar.v2`. Awrad, salawat counts, habit, custom sessions and profile stayed behind. They now travel with it, and older backups still open.

## 5 · Module boundaries
| Layer | Files | May use |
|---|---|---|
| Map | `map.js` | nothing |
| Core | `app.js` | map |
| Shell | `shell.js`, `quiet.js`, `art-icons.js`, `hints.js`, `page-menu.js`, `tools-hub.js` | map, `window.__AX` |
| Features | `azkar-plus.js`, `tasbih-*.js`, `nawafil.js`, `irab.js`, `heritage.js`, `riyad-social.js`, `chunk-*.js` … | `window.__AX`, own store |
| Data | `*-data.js`, `tafsir-*.js`, `openiti-*` | nothing |

A feature reaches another through `go()` or a named `window.ATHAR_*` object, never by reading its store. `app.js` is 1.5 MB; it shrinks by moving pages into chunks, one release at a time.

## Before every release
`node tools/no-loss-gate.mjs`, `node tools/architecture-gates.mjs`, `node tools/phase-a-gates.mjs`, `node tools/standard-scale-gates.mjs`, `python3 tools/flow-check.py`.
