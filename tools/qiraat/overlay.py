#!/usr/bin/env python3
"""Turn a checked CSV of word differences into ATHAR's word files for the thirteen riwayat without a digital text.
Usage: python3 -I tools/qiraat/overlay.py <differences.csv> <out-dir: web/qiraat> [--source "name"] [--licence "terms"]

CSV columns (UTF-8, header row required):
  surah, ayah, word, rawi, form, note
  - surah, ayah: the ayah in Hafs numbering (as everywhere else in ATHAR)
  - word: the word's place in that ayah in the Hafs text, counting from 1
  - rawi: one of qunbul hisham ibndhakwan khalaf khallad abualharith durikisai ibnwardan ibnjammaz ruways rawh ishaq idris
  - form: how this rawi reads the word, fully vowelled; leave empty when the rawi does not read the word;
          write two words separated by a space when the rawi adds one (e.g. 9:100 "مِن تَحۡتِهَا")
  - note: optional, kept out of the app (for the reviewer)
Only words that differ from Hafs need a row. Writes x/NNN.json for every surah with rows and x/index.json.
Every row is checked against the Hafs word list in w/NNN.json; the run stops on the first bad row."""
import csv, json, os, sys
args = [a for a in sys.argv[1:]]
def opt(name):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return ''
SRC_NAME, LIC = opt('--source'), opt('--licence')
CSV, OUT = args[0], args[1]
RAWIS = 'qunbul hisham ibndhakwan khalaf khallad abualharith durikisai ibnwardan ibnjammaz ruways rawh ishaq idris'.split()
R7 = ['hafs', 'shubah', 'warsh', 'qalun', 'bazzi', 'duri', 'susi']
cache = {}
def hafs_offsets(s, a):
    if s not in cache: cache[s] = json.load(open(os.path.join(OUT, 'w', '%03d.json' % s)))
    C = cache[s]; k = R7.index('hafs'); skip = set((C.get('j') or {}).get('hafs', []))
    return [o for o in range(len(C['f'])) if C['f'][o][1][k] != '-' and o not in skip and C['h'][o] == a]
files = {}
with open(CSV, newline='', encoding='utf-8') as fh:
    for n, row in enumerate(csv.DictReader(fh), start=2):
        try:
            s, a, w, r = int(row['surah']), int(row['ayah']), int(row['word']), row['rawi'].strip()
        except Exception as e:
            sys.exit(f'line {n}: surah, ayah and word must be numbers ({e})')
        if not 1 <= s <= 114: sys.exit(f'line {n}: surah {s} is out of range')
        if r not in RAWIS: sys.exit(f'line {n}: unknown rawi "{r}" (the seven printed riwayat already have full texts)')
        offs = hafs_offsets(s, a)
        if not offs: sys.exit(f'line {n}: {s}:{a} has no words in Hafs')
        if not 1 <= w <= len(offs): sys.exit(f'line {n}: {s}:{a} has {len(offs)} words in Hafs, not {w}')
        o = offs[w - 1]
        f = files.setdefault(s, {'src': {'name': SRC_NAME, 'licence': LIC}, 'r': {}})
        prev = f['r'].setdefault(r, {}).get(str(o))
        if prev is not None and prev != row['form'].strip(): sys.exit(f'line {n}: {s}:{a} word {w} for {r} is given twice with different forms')
        f['r'][r][str(o)] = row['form'].strip()
os.makedirs(os.path.join(OUT, 'x'), exist_ok=True)
for s, f in files.items():
    json.dump(f, open(os.path.join(OUT, 'x', '%03d.json' % s), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({'surahs': sorted(files), 'note': 'Built by tools/qiraat/overlay.py; see docs/QIRAAT-TWENTY.md'}, open(os.path.join(OUT, 'x', 'index.json'), 'w'), ensure_ascii=False)
print(sum(len(v) for f in files.values() for v in f['r'].values()), 'words in', len(files), 'surahs')
