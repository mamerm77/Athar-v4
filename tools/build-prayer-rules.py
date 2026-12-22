#!/usr/bin/env python3
"""Writes web/prayer-rules.json. Edit the tables here (or the JSON itself) and deploy:
every installed app picks the new file up by itself. Zone-to-country comes from the IANA tz database."""
import json, datetime, pathlib
def M(f, i=None, **x): d={'fajr':f}; d.update({'isha':i} if i is not None else {}); d.update(x); return d
METHODS={ # angles as listed by api.aladhan.com/v1/methods
 'Morocco':M(19,17,adjust={'sunrise':-3,'dhuhr':5,'maghrib':5}),'Algeria':M(18,17),'Tunisia':M(18,18),'Jordan':M(18,18,adjust={'maghrib':5}),
 'Malaysia':M(20,18),'Indonesia':M(20,18),'France':M(12,12),'Russia':M(16,15)}
C={}
def add(codes, method, **x):
    for c in codes.split(): C[c]=dict(method=method, **x)
add('AE','Dubai',adjust={'asr':-2,'maghrib':1},checked='2026-12-22')
add('SA','UmmAlQura',ramadanIsha=120); add('BH','UmmAlQura')
add('KW','Kuwait'); add('QA','Qatar'); add('EG SD SS','Egyptian'); add('TR','Turkey'); add('IR','Tehran')
add('PK IN BD AF NP','Karachi'); add('SG BN MY ID','Singapore')
add('US CA','NorthAmerica'); add('GB','MoonsightingCommittee')
# Algeria and Tunisia have their own methods above; they stay on 'default' until checked with each authority.
# Jordan and Morocco were switched on 22 Dec 2026 after matching published times (Iftaa Department, Mohammed VI Foundation).
add('JO','Jordan',override=True,checked='2026-12-22'); add('MA EH','Morocco',override=True,checked='2026-12-22')
# For places above a latitude, the one-seventh-of-the-night rule: default={'method':'MuslimWorldLeague','highLatAbove':48}
# Every other country uses 'default' (Muslim World League).
# A country entry is used away from the app's built-in cities. Add override=True to apply it to them too.
zones={}
for line in open('/usr/share/zoneinfo/zone.tab'):
    if line.startswith('#'): continue
    p=line.split('\t'); zones[p[2].strip()]=p[0]
for z,c in {'Australia/Currie':'AU','Pacific/Enderbury':'KI','Europe/Kiev':'UA','Europe/Zaporozhye':'UA','Europe/Uzhgorod':'UA','Asia/Choibalsan':'MN','America/Godthab':'GL','America/Pangnirtung':'CA','America/Yellowknife':'CA'}.items(): zones.setdefault(z,c)
out=dict(version=1, updated=datetime.date.today().isoformat(), default={'method':'MuslimWorldLeague'}, methods=METHODS, countries=C, zones=zones)
pathlib.Path(__file__).resolve().parent.parent.joinpath('web/prayer-rules.json').write_text(json.dumps(out,separators=(',',':'),sort_keys=True))
print(len(zones),'zones,',len(C),'countries')
