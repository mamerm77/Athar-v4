#!/usr/bin/env python3
"""Convert OpenITI mARkdown texts (CC BY-NC-SA 4.0 corpus) into ATHAR's book and matn files.
Usage: python3 -I tools/qiraat/books.py <dir with OpenITI files> <shatibiyya db dir> <out web/qiraat>"""
import json, os, re, sys, gzip, sqlite3, hashlib
SRC, SHAT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def meta(txt):
    m = {}
    for k, v in re.findall(r'#META# \d+\.(\w+)\s*:: (.*)', txt): m.setdefault(k, v.strip())
    return m
def body(txt):
    return txt.split('#META#Header#End#', 1)[1]
CLEAN = [(re.compile(r'PageV\d+P\d+'), ''), (re.compile(r'\bms\d+\b'), ''), (re.compile(r'[ \t]+'), ' ')]
def clean(s):
    for r, w in CLEAN: s = r.sub(w, s)
    return s.strip()
def parse_book(txt):
    H, P = [], []; curp = None
    for line in body(txt).splitlines():
        if line.startswith('~~'):
            if curp is not None: P[curp] += ' ' + line[2:]
            continue
        if line.startswith('### '):
            m = re.match(r'### (\|+|\$+)\s*(.*)', line)
            if m:
                t = clean(m.group(2))
                if t: H.append([len(m.group(1)), t, len(P)])
            curp = None; continue
        if line.startswith('# '):
            P.append(line[2:]); curp = len(P) - 1; continue
    P = [clean(p) for p in P]
    keep = [i for i, p in enumerate(P) if p and p not in ('...',)]
    remap = {}; out = []
    for i, p in enumerate(P):
        remap[i] = len(out)
        if p and p != '...': out.append(p)
    remap[len(P)] = len(out)
    H = [[l, t, remap.get(i, len(out))] for l, t, i in H]
    return H, out
FOOT = re.compile(r'\s*\(\d+\)\s*')
def parse_matn(txt):
    ch, V = [], []
    for line in body(txt).splitlines():
        if line.startswith('### '):
            m = re.match(r'### (\|+|\$+)\s*(.*)', line); t = clean(m.group(2)) if m else ''
            if not t or re.fullmatch(r'\d+\s*-?', t): continue
            t = re.sub(r'^\d+\s*-\s*', '', t); t = re.sub(r'\s+\d+$', '', t)
            if t: ch.append([t, len(V)])
            continue
        if line.startswith('# ') and ' ... ' in line:
            s = clean(FOOT.sub(' ', line[2:]))
            a, b = [x.strip() for x in s.split(' ... ', 1)]
            if a and b: V.append([a, b])
    # drop chapter markers that point past the end or repeat
    ch2 = []
    for t, i in ch:
        if ch2 and ch2[-1][1] == i: ch2[-1] = [t, i]
        else: ch2.append([t, i])
    return [c for c in ch2 if c[1] < len(V)], V
os.makedirs(os.path.join(OUT, 'books'), exist_ok=True); os.makedirs(os.path.join(OUT, 'mutoon'), exist_ok=True)
CAT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'catalog.json')))
report = []
for b in CAT['books']:
    if not b.get('uri'): continue
    fn = os.path.join(SRC, b['uri'])
    if not os.path.exists(fn): print('missing', b['uri']); continue
    raw = open(fn, encoding='utf-8').read(); m = meta(raw)
    sha = hashlib.sha256(raw.encode('utf-8')).hexdigest()
    if b.get('matn'):
        ch, V = parse_matn(raw)
        doc = dict(id=b['id'], t=b['ar'], te=b['en'], a=b['author_ar'], ae=b['author_en'], d=b['died'], ch=ch, v=V, src=b['uri'], sha256=sha)
        json.dump(doc, open(os.path.join(OUT, 'mutoon', b['id'] + '.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
        report.append((b['id'], 'matn', len(V), len(ch)))
    if b.get('book', True):
        H, P = parse_book(raw)
        doc = dict(id=b['id'], t=b['ar'], te=b['en'], a=b['author_ar'], ae=b['author_en'], d=b['died'], ed=m.get('EdEDITOR', ''), pub=m.get('EdPUBLISHER', ''),
                   h=H, p=P, src=b['uri'], sha256=sha)
        data = json.dumps(doc, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        with gzip.open(os.path.join(OUT, 'books', b['id'] + '.json.gz'), 'wb', 9) as fh: fh.write(data)
        report.append((b['id'], 'book', len(P), len(H)))
# ash-Shatibiyyah, vocalised, from me7me7/shatibiya (chapter table + numbered lines)
c = sqlite3.connect(os.path.join(SHAT, 'shatbi.db')); c.text_factory = bytes
d = lambda x: (x or b'').decode('cp1256').strip().replace('\\"', '"')
chn = {r[0]: d(r[1]) for r in c.execute('select id,name from chapters')}
seen = set(); V = []; ch = []; last = None
for i, a, b2, cc in c.execute('select id,r_txt,l_txt,chapter from shatbi order by id'):
    if i in seen: continue
    seen.add(i)
    if cc != last: ch.append([chn.get(cc, ''), len(V)]); last = cc
    V.append([d(a), d(b2)])
sb = [x for x in CAT['books'] if x['id'] == 'shatibiyya'][0]
json.dump(dict(id='shatibiyya', t=sb['ar'], te=sb['en'], a=sb['author_ar'], ae=sb['author_en'], d=sb['died'], ch=ch, v=V, src='me7me7/shatibiya shatbi.db'),
          open(os.path.join(OUT, 'mutoon', 'shatibiyya.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
report.append(('shatibiyya', 'matn', len(V), len(ch)))
for r in report: print(*r)
