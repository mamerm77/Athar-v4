/* node tools/loss-compare.mjs <older ref> [...]: what an older version had that this folder no longer has.
   Compares files, screens, exported helpers, data-* controls, visible words and saved keys. Words that were only reworded also show here, so read the list. */
import { execSync } from 'child_process'; import fs from 'fs'; import path from 'path';
const sh = c => execSync(c, { maxBuffer: 1 << 30 }).toString();
const scan = (names, read) => { const o = { files: new Set(names), screens: new Set(), exports: new Set(), controls: new Set(), words: new Set(), saved: new Set() };
  for (const f of names.filter(f => /^web\/[^/]+\.(js|html)$/.test(f))) { const s = read(f);
    for (const m of s.matchAll(/SCREENS\.(\w+)\s*=/g)) o.screens.add(m[1]); for (const m of s.matchAll(/\bd\("([^"]+)",/g)) o.exports.add(m[1]);
    for (const m of s.matchAll(/\bdata-[a-z][a-z0-9-]*/g)) o.controls.add(m[0]); for (const m of s.matchAll(/\bL\('((?:[^'\\]|\\.)+)'/g)) o.words.add(m[1]);
    for (const m of s.matchAll(/(?:local|session)Storage\.(?:get|set)Item\('([^']+)'/g)) o.saved.add(m[1]); }
  return o; };
const now = scan(sh('git ls-files web mobile tools docs').trim().split('\n').filter(f => fs.existsSync(f)), f => fs.readFileSync(f, 'utf8'));
for (const r of process.argv.slice(2)) { const old = scan(sh(`git ls-tree -r --name-only ${r} web mobile tools docs`).trim().split('\n'), f => sh(`git show "${r}:${f}"`));
  console.log('== ' + r + ' ' + Object.keys(old).map(k => `${k} ${old[k].size}->${now[k].size}`).join(', '));
  for (const k in old) { const gone = [...old[k]].filter(x => !now[k].has(x)); if (gone.length) console.log(`  gone ${k} (${gone.length}): ` + gone.slice(0, 40).join(' | ')); } }
