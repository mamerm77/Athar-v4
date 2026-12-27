import json,numpy as np
from fontTools.ttLib import TTFont
G=json.load(open('/home/claude/athar-v4/web/packs/hafs-printed/geom.json'))
X=[];Y=[];C=[]
for p in range(3,605,7):
    f=TTFont(f'/tmp/qul/mushaf/v2/fonts/p{p}.woff2'); c=f.getBestCmap(); h=f['hmtx']; P=json.load(open(f'/tmp/qul/mushaf/v2/pages/{p}.json')); g=G[str(p)]; gl=f['glyf']
    L=[]
    for i,l in enumerate(P):
        T=sum(h[c[ord(x)]][0] for w in l[3] for x in w[0]); x=T/2
        for w in l[3]:
            for ch in w[0]:
                q=c[ord(ch)]; a=h[q][0]; w_=w; mid=(gl[q].xMin+gl[q].xMax)/2 if gl[q].numberOfContours else 0; L.append((w[1],i,x-a+mid,l[1],T)); x-=a
    last={}
    for r in L: s,a,k=r[0].split(':'); last[(int(s),int(a))]=r
    for k,m in zip(sorted(last),g['m']): r=last[k]; X.append(r[2]); Y.append(m[0]); C.append((r[3],r[4],p,k))
X=np.array(X);Y=np.array(Y); b,a=np.polyfit(X,Y,1); e=Y-(a+b*X); print(len(X),'b',b,'a',a,'page units',1/b,'max err',abs(e).max(),'std',e.std()); 
for i in np.argsort(-abs(e))[:8]: print(C[i],e[i])
