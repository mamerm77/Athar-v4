"""Map each surah to the farsh chapter that covers it in ash-Shatibiyyah, ad-Durrah and Tayyibat an-Nashr,
and list the usul chapters on hamzah. Output: web/qiraat/farsh-map.json
  {matn: {"farsh": [[startSurah, chapterIndex], ...] sorted, "hamz": [chapterIndex, ...]}}
Surah names come from web/quran-data.js (passed in as /tmp/snames.json)."""
import json, re, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
names = json.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/snames.json'))
def norm(s):
    s = re.sub(r'[\u064B-\u065F\u0670\u0640]', '', s)
    s = re.sub(r'[أإآٱ]', 'ا', s).replace('ة', 'ه').replace('ى', 'ي')
    return re.sub(r'[()\-–]', ' ', s)
alias = {'ام القران': 1, 'الامتحان': 60, 'الممتحنه': 60, 'التطفيف': 83, 'المطففين': 83, 'المومن': 40, 'غافر': 40,
         'الشريعه': 45, 'ص': 38, 'النبا': 78, 'الانسان': 76, 'الدهر': 76, 'المومنون': 23, 'المؤمن': 40, 'المؤمنون': 23, 'سبا': 34, 'ن': 68, 'نون': 68, 'ق': 50, 'القلم': 68, 'سبإ': 34, 'الشعراء': 26}
table = {norm(n).replace('ال', 'ال', 1).strip(): i + 1 for i, n in enumerate(names)}
table.update(alias)
def surahs_in(title):
    t = norm(title)
    found = []
    for m in re.finditer(r'سور[ه]?\s+([^\s]+(?:\s+[^\s]+)?)', t):
        cand = m.group(1).split()
        for k in (' '.join(cand), cand[0]):
            k = k.strip()
            if k in table: found.append(table[k]); break
            if 'ال' + k in table: found.append(table['ال' + k]); break
    return found
out = {}
for matn in ('shatibiyya', 'durra', 'tayyiba'):
    D = json.load(open(os.path.join(ROOT, 'web/qiraat/mutoon', matn + '.json')))
    farsh, hamz = [], []
    for i, (title, _start) in enumerate(D['ch']):
        t = norm(title)
        if 'همز' in t: hamz.append(i)
        if 'ام القران' in t and 'سوره' not in t: farsh.append([1, i]); continue
        if 'سور' not in t: continue
        s = surahs_in(title)
        if not s: print('UNMATCHED', matn, title); continue
        farsh.append([min(s), i])
    # keep the first chapter for each start surah, in order
    seen, clean = set(), []
    for st, i in sorted(farsh, key=lambda x: (x[0], x[1])):
        if st in seen: continue
        seen.add(st); clean.append([st, i])
    out[matn] = {'farsh': clean, 'hamz': hamz}
    print(matn, len(clean), 'farsh chapters; hamz', hamz)
json.dump(out, open(os.path.join(ROOT, 'web/qiraat/farsh-map.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
