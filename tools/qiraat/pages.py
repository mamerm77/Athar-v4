#!/usr/bin/env python3
"""Build the printed page and line layout of the seven KFGQPC riwayat for ATHAR's page view.
Usage: python3 -I tools/qiraat/pages.py <path-to-quran-text-clone> <out-dir: web/qiraat>
Writes pages/<riwayah>.json: {"pg": first line of each page, "ld": line starts as gaps in the shared word numbering,
"n0": first word number of each surah}. The words themselves come from w/NNN.json, so nothing is copied twice.
Pages are read from the release's explicit page breaks; lines are reconstructed by quran-ws/quran-text and
validated against the KFGQPC data files (see the release's layers.derived.line)."""
import json, os, sys
SRC, OUT = sys.argv[1], sys.argv[2]
D = os.path.join(SRC, 'data')
R = ['hafs', 'shubah', 'warsh', 'qalun', 'bazzi', 'duri', 'susi']
WI = json.load(open(os.path.join(D, 'word-index.json')))['words']
n0 = []
for w in WI:
    if len(n0) < w['surah']: n0.append(w['number'])
os.makedirs(os.path.join(OUT, 'pages'), exist_ok=True)
for r in R:
    m = json.load(open(os.path.join(D, 'mushaf', r + '.json')))
    words = m['words']; miss = set(m['numbering']['missing'])
    joined = {j['position']: j['numbers'] for j in m['numbering']['written_joined']}
    pos2num = []; n = 1
    for p in range(len(words)):
        while n in miss: n += 1
        pos2num.append(n)
        n = joined[p][1] + 1 if p in joined else n + 1
    ls = m['line_starts']; ps = m['page_starts']
    li = {p: i for i, p in enumerate(ls)}
    pg = [li[p] for p in ps]  # every page starts on a line start
    nums = [pos2num[p] for p in ls]
    ld = [nums[0]] + [b - a for a, b in zip(nums, nums[1:])]
    assert all(x > 0 for x in ld), r
    out = dict(r=r, pages=len(ps), lines=len(ls), pg=pg, ld=ld, n0=n0, end=pos2num[-1] + 1)
    with open(os.path.join(OUT, 'pages', r + '.json'), 'w') as fh:
        json.dump(out, fh, separators=(',', ':'))
    print(r, len(ps), 'pages', len(ls), 'lines', os.path.getsize(os.path.join(OUT, 'pages', r + '.json')), 'bytes')
