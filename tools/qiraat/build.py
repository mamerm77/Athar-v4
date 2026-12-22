#!/usr/bin/env python3
"""Build ATHAR's ten-qira'at data from quran-ws/quran-text (CC BY 4.0 data; KFGQPC text and fonts under KFGQPC terms).
Usage: python3 -I tools/qiraat/build.py <path-to-quran-text-clone> <out-dir: web/qiraat>
Writes w/001.json … w/114.json (seven riwayat word by word, ayah starts, waqf signs, word differences),
diff-index.json (where the differences are) and copies the seven KFGQPC fonts unmodified."""
import json, os, sys, shutil, hashlib, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from diffkey import toks, compare
SRC, OUT = sys.argv[1], sys.argv[2]
D = os.path.join(SRC, 'data')
R = ['hafs', 'shubah', 'warsh', 'qalun', 'bazzi', 'duri', 'susi']
WI = json.load(open(os.path.join(D, 'word-index.json')))['words']
TOTAL = len(WI)
num2w = {w['number']: w for w in WI}
# per riwayah: number -> (form with marks), ayah number, joined-skip
per = {}
for r in R:
    m = json.load(open(os.path.join(D, 'mushaf', r + '.json')))
    words = m['words']; miss = set(m['numbering']['missing'])
    joined = {j['position']: j['numbers'] for j in m['numbering']['written_joined']}
    pos2num = []; n = 1
    for p in range(len(words)):
        while n in miss: n += 1
        pos2num.append(n)
        if p in joined:
            a, b = joined[p]; assert a == n, (r, p, a, n); n = b + 1
        else:
            n += 1
    sign = {i: s for i, s in enumerate(t['sign'] for t in m['mark_types'])}
    side = {i: t['side'] for i, t in enumerate(m['mark_types'])}
    after = collections.defaultdict(str); before = collections.defaultdict(str)
    for p, t in m['marks']:
        (after if side[t] == 'after' else before)[p] += sign[t]
    starts = set(m['ayah_starts'])
    ay_of_pos = []; ay = 0; cur_s = -1
    sst = m['surah_starts']; si = -1
    for p in range(len(words)):
        while si + 1 < len(sst) and sst[si + 1] <= p: si += 1; ay = 0
        if p in starts: ay += 1
        ay_of_pos.append((si + 1, ay))
    per[r] = dict(words=words, pos2num=pos2num, after=after, before=before, ay=ay_of_pos, joined=joined,
                  count=m['counting'], font=m['font'])
os.makedirs(os.path.join(OUT, 'w'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'fonts'), exist_ok=True)
index = {}; nd = collections.Counter()
for s in range(1, 115):
    nums = [w['number'] for w in WI if w['surah'] == s]
    lo, hi = nums[0], nums[-1]
    forms = []  # per number: [unique forms], idx string over R
    rmap = {r: {} for r in R}
    for r in R:
        P = per[r]
        for p, n in enumerate(P['pos2num']):
            if lo <= n <= hi:
                rmap[r][n] = p
    F = []; A = {r: [] for r in R}; MK = {}; J = {r: [] for r in R}; DIF = {}
    for n in range(lo, hi + 1):
        uniq = []; ix = ''
        for r in R:
            p = rmap[r].get(n)
            if p is None:
                ix += '-'; continue
            P = per[r]; txt = P['before'].get(p, '') + P['words'][p]
            if txt not in uniq: uniq.append(txt)
            ix += str(uniq.index(txt))
        F.append([uniq, ix])
        w = num2w[n]; fm = {r: w['forms'].get(r) for r in R}
        if fm['hafs'] is not None:
            th = toks(fm['hafs']); code = ''
            for r in R:
                if r == 'hafs': code += '.'; continue
                if fm[r] is None: code += 'f'; continue
                k = compare(th, toks(fm[r])); code += {'farsh': 'f', 'hamz': 'h'}.get(k, '.')
        else:
            code = ''.join('.' if fm[r] is None else 'f' for r in R)
        if code.strip('.'):
            DIF[n - lo] = code
            hk = (w['hafs'] or {}).get('ayah')
            if hk: index.setdefault(s, {}).setdefault(hk, 0); index[s][hk] += 1
            nd['f' if 'f' in code else 'h'] += 1
    for r in R:
        P = per[r]; prev = None; mk = []
        for n in range(lo, hi + 1):
            p = rmap[r].get(n)
            if p is None: continue
            ss, a = P['ay'][p]; assert ss == s, (r, s, n, ss)
            if a != prev:
                A[r].append([n - lo, a]); prev = a
            if P['after'].get(p): mk.append([n - lo, P['after'][p]])
            if p in P['joined']:
                a0, b0 = P['joined'][p]; J[r].extend(range(a0 + 1 - lo, b0 + 1 - lo))
        MK[r] = mk
    H = [(num2w[n]['hafs'] or {}).get('ayah', 0) for n in range(lo, hi + 1)]
    out = dict(s=s, n0=lo, f=F, a=A, m=MK, j={r: v for r, v in J.items() if v}, d=DIF, h=H)
    with open(os.path.join(OUT, 'w', '%03d.json' % s), 'w') as fh:
        json.dump(out, fh, ensure_ascii=False, separators=(',', ':'))
cat = {r: dict(count=per[r]['count']['system'], count_ar=per[r]['count'].get('system_name_ar'), count_en=per[r]['count'].get('system_name_en'),
               font=per[r]['font']['file'], family='Q' + r) for r in R}
with open(os.path.join(OUT, 'diff-index.json'), 'w') as fh:
    json.dump(dict(R=R, riwayat=cat, words=dict(nd), ayahs={str(s): v for s, v in index.items()},
                   source='quran-ws/quran-text (KFGQPC 2026 releases); differences computed by tools/qiraat/diffkey.py'),
              fh, ensure_ascii=False, separators=(',', ':'))
for r in R:
    f = per[r]['font']['file']; shutil.copy(os.path.join(D, 'fonts', f), os.path.join(OUT, 'fonts', f))
print('words with differences', dict(nd), 'ayahs', sum(len(v) for v in index.values()))
