#!/usr/bin/env python3
"""Builds web/riwayat/ from the King Fahd Complex text files (github.com/thetruetruth/quran-data-kfgqpc).

Usage: build-riwayat.py <clone of that repository>

The text is copied exactly as published. Ayah numbering differs between riwayat, so each Hafs
ayah is matched to the other riwaya by aligning the letters of the two texts surah by surah.
An ayah that cannot be matched well is left unmatched rather than guessed."""
import difflib, json, os, shutil, sys, unicodedata

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'riwayat')
FILES = {'hafs': ('hafs/data/hafsData_v18.json', None),
         'warsh': ('warsh/data/warshData_v10.json', 'warsh/font/warsh.10.woff2'),
         'qalun': ('qaloon/data/QaloonData_v10.json', 'qaloon/font/qaloon.10.woff2'),
         'duri': ('doori/data/DooriData_v09.json', 'doori/font/doori.9.woff2'),
         'shubah': ('shouba/data/ShoubaData08.json', 'shouba/font/shouba.8.woff2')}
MIN_MATCH = 0.7


def load(path):
    rows = json.load(open(os.path.join(SRC, path), encoding='utf-8-sig'))
    surahs = [dict() for _ in range(114)]
    for r in rows:
        s = int(r.get('sura_no') or r.get('sora'))
        v = int(r['aya_no'])
        t = r['aya_text'].strip()
        # a few files split one ayah over two rows (page break): keep both parts in order
        surahs[s - 1][v] = (surahs[s - 1][v] + ' ' + t) if v in surahs[s - 1] else t
    out = []
    for i, d in enumerate(surahs):
        assert d and sorted(d) == list(range(1, len(d) + 1)), (path, i + 1, 'ayah numbers have gaps')
        out.append([d[v] for v in range(1, len(d) + 1)])
    return out


def skeleton(text):
    """Consonant letters only, so spelling marks do not disturb the alignment."""
    out = []
    for ch in unicodedata.normalize('NFKD', text):
        if not unicodedata.category(ch).startswith('L') or ch == '\u0640':
            continue
        ch = {'ٱ': '', 'ا': '', 'أ': '', 'إ': '', 'آ': '', 'ء': '', 'ئ': 'ي', 'ؤ': 'و',
              'ى': 'ي', 'ی': 'ي', 'ے': 'ي', 'ة': 'ه', 'ک': 'ك'}.get(ch, ch)
        if ch and '\u0620' <= ch <= '\u06d3':
            out.append(ch)
    return ''.join(out)


def stream(ayahs):
    chars, owner = [], []
    for n, t in enumerate(ayahs, 1):
        k = skeleton(t)
        chars.append(k)
        owner += [n] * len(k)
    return ''.join(chars), owner


def align(hafs, other):
    a, ao = stream(hafs)
    b, bo = stream(other)
    hit = [dict() for _ in hafs]
    for i, j, n in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(n):
            h = hit[ao[i + k] - 1]
            h[bo[j + k]] = h.get(bo[j + k], 0) + 1
    res = []
    for n, t in enumerate(hafs):
        size = len(skeleton(t))
        got = sum(hit[n].values())
        if not size or got / size < MIN_MATCH:
            res.append(0)
            continue
        # ignore a stray letter or two that spill into a neighbouring ayah
        keep = sorted(v for v, c in hit[n].items() if c >= min(3, size))
        res.append([keep[0], keep[-1]] if keep else 0)
    return res


os.makedirs(OUT, exist_ok=True)
data = {k: load(f) for k, (f, _) in FILES.items()}
report = {}
for key, (_, font) in FILES.items():
    if key == 'hafs':
        continue
    maps = [align(data['hafs'][s], data[key][s]) for s in range(114)]
    json.dump({'text': data[key], 'map': maps}, open(os.path.join(OUT, key + '.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    shutil.copy(os.path.join(SRC, font), os.path.join(OUT, key + '.woff2'))
    report[key] = {'ayahs': sum(map(len, data[key])), 'hafs_unmatched': [f'{s+1}:{v+1}' for s in range(114) for v, m in enumerate(maps[s]) if not m]}
for k, r in report.items():
    print(k, r['ayahs'], 'unmatched', len(r['hafs_unmatched']), r['hafs_unmatched'][:12])
