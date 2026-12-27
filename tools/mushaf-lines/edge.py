import numpy as np,json,sys
from std import pages
R=800
def solid(im):
    a=np.asarray(im.convert('RGB').resize((R,round(R*im.height/im.width)))).astype(np.int16); H=a.shape[0]
    c=a[int(H*.2):int(H*.8),int(R*.3):int(R*.7)].reshape(-1,3); paper=np.percentile(c,75,axis=0)
    return (np.abs(a-paper).sum(2)>30),H
def run(k):
    g=pages(k); X={}; Y={}
    for n in range(3,605):
        d,H=solid(g(n)); cf=d[int(H*.25):int(H*.75)].mean(0); 
        l=next((i for i in range(R//2,-1,-1) if cf[i]>.8),0); r=next((i for i in range(R//2,R) if cf[i]>.8),R)
        rf=d[:,int(R*.35):int(R*.65)].mean(1) if k!='tajweed' else d[:,l+30:r-30].mean(1)
        X[n]=(l/R,r/R); Y[n]=(rf,H)
    out={}
    for par in (1,0):
        N=[n for n in X if n%2==par]; mx=np.median([X[n] for n in N],0)
        tops=[];bots=[]
        for n in N:
            rf,H=Y[n]; S=rf>.8
            t=[i for i in range(1,H//4) if S[i-1] and not S[i]]; b=[i for i in range(H*3//4,H) if S[i] and not S[i-1]]
            tops.append([x/H for x in t]); bots.append([x/H for x in b])
        T=np.median([min(t) for t in tops if t]); B=np.median([max(b) if k!='x' else b[0] for b in bots if b])
        # first solid row after text
        B=np.median([b[0] for b in bots if b])
        for n,t,b in zip(N,tops,bots):
            tt=min(t,key=lambda v:abs(v-T),default=T); bb=min(b,key=lambda v:abs(v-B),default=B)
            tt=tt if abs(tt-T)<.02 else T; bb=bb if abs(bb-B)<.02 else B
            x=X[n]; x=[x[i] if abs(x[i]-mx[i])<.03 else mx[i] for i in(0,1)]
            out[n]=[round(float(v),4) for v in(x[0],tt,x[1],bb)]
        A=np.array([out[n] for n in N]); print(k,par,'med',np.median(A,0).round(4),'min',A.min(0),'max',A.max(0))
    json.dump(out,open(f'/home/claude/bx/e-{k}.json','w'))
for k in sys.argv[1:]: run(k)
