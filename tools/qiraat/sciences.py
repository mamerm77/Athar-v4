#!/usr/bin/env python3
"""Index OpenITI books by ayah for ATHAR's qira'at sciences (all CC BY-NC-SA 4.0 texts):
  asbab  : al-Wahidi, Asbab Nuzul al-Qur'an (Shamela0011314)
  gharib : Ibn Qutaybah, Gharib al-Qur'an (Shamela0003259)
  tawjih : Ibn Zanjalah, Hujjat al-Qira'at (already in web/qiraat/books/hujjaz.json.gz) -> heading index
  shat   : ash-Shatibiyyah line -> Ibraz al-Ma'ani heading and Siraj al-Qari' paragraph
Usage: python3 -I tools/qiraat/sciences.py <openiti dir> <quran json from quran-data.js> <web/qiraat>"""
import json, re, sys, gzip, os
SRC, QD, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
Q = json.load(open(QD))
HAR = re.compile(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]')
def fold(t):
    t = HAR.sub('', t).replace('ٱ', 'ا').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي').replace('ء', '').replace('ـ', '')
    t = re.sub(r'[^\u0621-\u064A ]', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()
QF = [[fold(a) for a in s['v']] for s in Q]
ALIAS = {'الحمد': 1, 'فاتحة الكتاب': 1, 'ام القران': 1, 'المؤمن': 40, 'غافر': 40, 'حم السجده': 41, 'السجده': 32, 'فصلت': 41, 'الملايكه': 35, 'فاطر': 35, 'بني اسراييل': 17, 'الاسراء': 17, 'سبحان': 17,
         'الامتحان': 60, 'الممتحنه': 60, 'المطففين': 83, 'التطفيف': 83, 'الشريعه': 45, 'الجاثيه': 45, 'ن': 68, 'القلم': 68, 'ق': 50, 'ص': 38, 'الدهر': 76, 'الانسان': 76, 'هل اتي': 76, 'براءه': 9, 'التوبه': 9,
         'اقرا': 96, 'العلق': 96, 'تبت': 111, 'المسد': 111, 'الاخلاص': 112, 'لم يكن': 98, 'البينه': 98, 'الطلاق': 65, 'التحريم': 66, 'الملك': 67, 'تبارك': 67, 'عم': 78, 'النبا': 78, 'الكوثر': 108, 'الماعون': 107, 'ارايت': 107, 'المجادله': 58, 'المجادلة': 58, 'سبا': 34, 'يس': 36, 'طه': 20}
NAMES = {fold(s['n']): i + 1 for i, s in enumerate(Q)}
def surah_no(h):
    h = fold(re.sub(r'^\d+\s*-\s*', '', h)); h = re.sub(r'^سوره\s+', '', h); h = re.sub(r'^\d+\s*', '', h).strip()
    h = re.sub(r'\s*(مكيه|مدنيه).*$', '', h).strip()
    if h in NAMES: return NAMES[h]
    if h in ALIAS: return ALIAS[h]
    if ('ال' + h) in NAMES: return NAMES['ال' + h]
    for k, v in ALIAS.items():
        if h.startswith(k + ' ') or h == k: return v
    return None
def meta_body(txt): return txt.split('#META#Header#End#', 1)[1]
CL = [(re.compile(r'PageV\d+P\d+'), ''), (re.compile(r'\bms\d+\b'), ''), (re.compile(r'\s*\(\d+\)\s*'), ' '), (re.compile(r'[ \t]+'), ' ')]
def clean(t):
    for r, w in CL: t = r.sub(w, t)
    return t.strip()
def paras(lines):
    P = []
    for l in lines:
        if l.startswith('~~') and P: P[-1] += ' ' + l[2:]
        elif l.startswith('# '): P.append(l[2:])
    return [clean(p) for p in P if clean(p) and clean(p) not in ('* * *', '...')]
def ensure(D, s, a): return D.setdefault(str(s), {}).setdefault(str(a), [])
AR = str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')
def find(path):
    for f in os.listdir(SRC):
        if path in f: return os.path.join(SRC, f)

# ── asbab: al-Wahidi. Each entry opens with a paragraph quoting the ayah and giving its number in braces ──
def asbab():
    txt = meta_body(open(find('WahidiNaysaburi.AsbabNuzul.Shamela0011314'), encoding='utf-8').read())
    D = {}; s = None; cur = None; buf = []; raw = []
    for line in txt.splitlines():
        if line.startswith('### |'): raw.append(('H', line[5:].strip()))
        elif line.startswith('~~') and raw and raw[-1][0] == 'P': raw[-1] = ('P', raw[-1][1] + ' ' + line[2:])
        elif line.startswith('# '): raw.append(('P', line[2:]))
    HEAD = re.compile(r'^(?:\(\d+\)\s*-\s*)?و?(?:قوله|وقوله|قال تعالى)')
    NUM = re.compile(r'\{\s*([\d][\d،,\s\-]*)\}')
    def flush():
        if s and cur and buf:
            ps = [re.sub(r'^\s*-\s*', '', re.sub(r'\{\s*[\d٠-٩][\d٠-٩،,\s\-]*\}\s*\.?', '', clean(x))).strip() for x in buf]; ps = [x for x in ps if x]
            if ps:
                for n in cur[:1]: ensure(D, s, n).extend(ps if len(cur) == 1 else ps + [f'(في الآيات {cur[0]}–{cur[-1]})'])
    for kind, t in raw:
        if kind == 'H':
            flush(); buf = []; cur = None; s = surah_no(t); continue
        tt = re.sub(r'\bms\d+\b', '', t.translate(AR)); nm = NUM.findall(tt)
        if s and nm and (HEAD.match(tt) or len(tt) < 140):
            flush(); g = nm[-1]; nums = [int(x) for x in re.findall(r'\d+', g)]
            if '-' in g and len(nums) == 2: nums = list(range(nums[0], nums[1] + 1))
            cur = [n for n in nums if 1 <= n <= len(Q[s - 1]['v'])] or None; buf = [t]; continue
        if cur: buf.append(t)
    flush(); return D

# ── gharib: Ibn Qutaybah, sections "### || N-" inside each surah ──
def gharib():
    txt = meta_body(open(find('IbnQutaybaDinawari.GharibQuran.Shamela0003259'), encoding='utf-8').read())
    D = {}; s = None; a = None; buf = []; started = False
    def flush():
        if s and a and buf:
            ps = paras(buf)
            if ps and a <= len(Q[s - 1]['v']): ensure(D, s, a).extend(ps)
    for line in txt.splitlines():
        if line.startswith('### |') and not line.startswith('### ||'):
            flush(); buf = []; a = None; n = surah_no(line[5:].strip())
            if n: s = n; started = True
            elif started: s = None
            continue
        m = re.match(r'### \|\|\s*([\d٠-٩]+)', line)
        if m and s: flush(); buf = []; a = int(m.group(1).translate(AR)); continue
        if line.startswith('### '): flush(); buf = []; a = None; continue
        if a: buf.append(line)
    flush(); return D

# ── tawjih: Hujjat al-Qira'at headings → ayah by matching the quoted words in the surah ──
def tawjih():
    B = json.load(gzip.open(os.path.join(OUT, 'books', 'hujjaz.json.gz')))
    D = {}; s = None; miss = 0
    for i, (lv, t, p) in enumerate(B['h']):
        n = surah_no(t) if ('سوره' in fold(t) or re.match(r'^\d+\s*-', t)) else None
        if n: s = n; continue
        if not s: continue
        qs = re.findall(r'\{([^}]+)\}', t) or [t]
        for q in qs:
            f = fold(q)
            if len(f) < 3: continue
            hit = next((a + 1 for a, v in enumerate(QF[s - 1]) if f in v), None)
            if hit is None:
                w = f.split(); hit = next((a + 1 for a, v in enumerate(QF[s - 1]) if len(w) > 1 and ' '.join(w[:2]) in v), None)
            if hit: 
                L2 = ensure(D, s, hit)
                if i not in L2: L2.append(i)
            else: miss += 1
    return D, miss

# ── ash-Shatibiyyah line → Ibraz heading ("N-") and Siraj paragraph (the line quoted) ──
def shat():
    M = json.load(open(os.path.join(OUT, 'mutoon', 'shatibiyya.json')))
    IB = json.load(gzip.open(os.path.join(OUT, 'books', 'ibraz.json.gz')))
    SJ = json.load(gzip.open(os.path.join(OUT, 'books', 'siraj.json.gz')))
    ib = {}
    for i, (lv, t, p) in enumerate(IB['h']):
        m = re.match(r'^([\d٠-٩]+)\s*-\s*$', t.strip())
        if m: ib.setdefault(int(m.group(1).translate(AR)), i)
    sj = {}
    for j, p in enumerate(SJ['p']):
        if ' ... ' in p and len(p) < 160: sj.setdefault(fold(p.split(' ... ')[0])[:40], j)
    out = []
    for n, v in enumerate(M['v']):
        k = fold(v[0])[:40]
        out.append([ib.get(n + 1, -1), sj.get(k, -1)])
    return out, sum(1 for x in out if x[0] >= 0), sum(1 for x in out if x[1] >= 0), len(out)

os.makedirs(os.path.join(OUT, 'sci'), exist_ok=True)
A, G = asbab(), gharib(); T, tmiss = tawjih(); SH, nib, nsj, nv = shat()
for s in range(1, 115):
    k = str(s); rec = {}
    for name, D in (('w', A), ('g', G), ('t', T)):
        for a, v in D.get(k, {}).items(): rec.setdefault(a, {})[name] = v
    json.dump(rec, open(os.path.join(OUT, 'sci', f'{s:03d}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(SH, open(os.path.join(OUT, 'sci', 'shatibiyya-links.json'), 'w'), separators=(',', ':'))
cnt = lambda D: sum(len(x) for x in D.values())
print('asbab ayahs', cnt(A), 'surahs', len(A), '| gharib ayahs', cnt(G), 'surahs', len(G), '| tawjih ayahs', cnt(T), 'unmatched headings', tmiss, '| shat lines', nv, 'ibraz', nib, 'siraj', nsj)
