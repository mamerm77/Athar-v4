import json,re,gzip,os,statistics,sys
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb
G=json.load(open('/home/claude/athar-v4/web/packs/hafs-printed/geom.json'))
Q='/tmp/qul/mushaf/v2/'; OUT='/home/claude/athar-v4/web/packs/hafs-lines/'; os.makedirs(OUT,exist_ok=True)
SX,SY=[float(v) for v in os.environ.get('SH','330,1500').split(',')]; KQ=float(os.environ.get('KQ','8')); U=54194; HH=round(U*1682/1190); B=1/U; AX=.4993
import ctypes,numpy as np
FL=ctypes.CDLL('/home/claude/bx/fit.so'); ME=float(os.environ.get('ME','8')); _o=np.zeros(400000); 
class Fit(BasePen):
    '''outline -> close polyline -> smooth cubics within ME units'''
    def __init__(s,out): super().__init__(None); s.out=out
    def _moveTo(s,p): s.p=[p]
    def _lineTo(s,p): 
        if p!=s.p[-1]: s.p.append(p)
    def _qCurveToOne(s,a,p):
        q=s.p[-1]; s._lineTo(((q[0]+2*a[0]+p[0])/4,(q[1]+2*a[1]+p[1])/4)); s._lineTo(p)
    def _curveToOne(s,a,b,p):
        q=s.p[-1]
        for t in(.25,.5,.75,1): u=1-t; s._lineTo(tuple(u*u*u*q[i]+3*u*u*t*a[i]+3*u*t*t*b[i]+t*t*t*p[i] for i in(0,1)))
    def _closePath(s):
        p=s.p
        if len(p)>1 and p[0]==p[-1]: p.pop()
        n=len(p)
        if n<3: return
        A=np.array(p,float); seg=np.hypot(*(np.roll(A,-1,0)-A).T); cum=np.concatenate([[0],np.cumsum(seg)]); T=cum[-1]; w=min(22.,T/12)
        at=lambda d:np.stack([np.interp(d%T,cum,np.append(A[:,i],A[0,i])) for i in(0,1)],1)
        u=A-at(cum[:-1]-w); v=at(cum[:-1]+w)-A; an=np.abs(np.arctan2(u[:,0]*v[:,1]-u[:,1]*v[:,0],(u*v).sum(1)))
        c=np.zeros(n,np.int8); d=cum[:-1]
        for i in np.where(an>.75)[0]:
            near=np.abs((d-d[i]+T/2)%T-T/2)<w
            if an[i]>=an[near].max()-1e-9: c[i]=1
        m=FL.go(A.ctypes.data_as(ctypes.c_void_p),c.ctypes.data_as(ctypes.c_void_p),n,ctypes.c_double(ME),_o.ctypes.data_as(ctypes.c_void_p))
        r=_o[:m]; s.out.moveTo((r[0],r[1]))
        for i in range(2,m,6): s.out.curveTo((r[i],r[i+1]),(r[i+2],r[i+3]),(r[i+4],r[i+5]))
        s.out.closePath()
    _endPath=lambda s:None
class P(BasePen):
    """integer relative path"""
    def __init__(s,K=None): super().__init__(None); s.K=K or KQ; s.o=[]; s.c=(0,0); s.last=''
    def e(s,cmd,*n):
        t=' '.join(map(str,n)).replace(' -','-'); s.o.append((cmd if cmd!=s.last else ('' if t[0]=='-' else ' '))+t); s.last=cmd
    def _moveTo(s,p): p=(round(p[0]/s.K),round(p[1]/s.K)); s.e('m',p[0]-s.c[0],p[1]-s.c[1]); s.c=s.st=p; s.last='m!'
    def _lineTo(s,p):
        p=(round(p[0]/s.K),round(p[1]/s.K)); dx,dy=p[0]-s.c[0],p[1]-s.c[1]
        if dx==0==dy: return
        if dy==0: s.e('h',dx)
        elif dx==0: s.e('v',dy)
        else: s.e('l',dx,dy)
        s.c=p
    def _qCurveToOne(s,a,p):
        a=(round(a[0]/s.K),round(a[1]/s.K)); p=(round(p[0]/s.K),round(p[1]/s.K)); 
        if p==s.c and a==s.c: return
        u,v,x,y=a[0]-s.c[0],a[1]-s.c[1],p[0]-s.c[0],p[1]-s.c[1]
        if abs(u*y-v*x)<=.35*max(1,(x*x+y*y)**.5): return s._line(p)
        s.e('q',u,v,x,y); s.c=p
    def _line(s,p):
        dx,dy=p[0]-s.c[0],p[1]-s.c[1]
        if dx==0==dy: return
        if dy==0: s.e('h',dx)
        elif dx==0: s.e('v',dy)
        else: s.e('l',dx,dy)
        s.c=p
    def _curveToOne(s,a,b,p):
        a,b,p=[(round(x/s.K),round(y/s.K)) for x,y in(a,b,p)]; c=s.c
        dx,dy=p[0]-c[0],p[1]-c[1]; L=max(1,(dx*dx+dy*dy)**.5)
        if all(abs((q[0]-c[0])*dy-(q[1]-c[1])*dx)<=.35*L for q in(a,b)): return s._line(p)
        s.e('c',a[0]-c[0],a[1]-c[1],b[0]-c[0],b[1]-c[1],p[0]-c[0],p[1]-c[1]); s.c=p
    def _closePath(s): s.o.append('z'); s.last=''; s.c=s.st
    def _endPath(s): pass
    def d(s): return ''.join(s.o)
def page_font(p): f=TTFont(f'{Q}fonts/p{p}.woff2'); return f,f.getBestCmap(),f['hmtx'],f['glyf'],f.getGlyphSet()
hf='/home/claude/athar-v4/web/qiraat/fonts/UthmanicHafs-v-3.0.ttf'
HF=TTFont(hf); HS=HF.getGlyphSet(); HO=HF.getGlyphOrder(); hfont=hb.Font(hb.Face(hb.Blob.from_file_path(hf))); hu=HF['head'].unitsPerEm
s=open('/home/claude/athar-v4/web/'+('quran-data.js' if os.path.exists('/home/claude/athar-v4/web/quran-data.js') else 'quran.js'),encoding='utf-8').read()
NAMES=json.load(open('names.json'))
def shaped(pen,text,cx,y,size,maxw):
    pen.glyphSet=HS; b=hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(hfont,b); k=size/hu; W=sum(p.x_advance for p in b.glyph_positions)*k
    if W>maxw: k*=maxw/W; W=maxw
    x=cx-W/2
    for i,q in zip(b.glyph_infos,b.glyph_positions): HS[HO[i.codepoint]].draw(TransformPen(pen,(k,0,0,-k,x+q.x_offset*k,y-q.y_offset*k))); x+=q.x_advance*k
F1=page_font(1); W1=json.load(open(Q+'pages/1.json'))
bas=[g for l in W1 for g,loc in l[3] if loc in('1:1:1','1:1:2','1:1:3','1:1:4')]
# baseline offset from the print's own ayah marks
def draw(F,chars,x0,y,pen,k=1):
    f,c,h,gl,gs=F; x=x0; pen.glyphSet=gs
    for ch in chars:
        q=c[ord(ch)]; a=h[q][0]*k; x-=a; z=Fit(TransformPen(pen,(k,0,0,-k,x,y))); z.glyphSet=gs; gs[q].draw(z)
    return x
def build(p,by):
    F=page_font(p); f,c,h,gl,gs=F; PG=json.load(open(f'{Q}pages/{p}.json')); g=G[str(p)]
    words=P(); marks=P(); head=P(); bands=''
    n={}
    for l in PG:
        for t,loc in l[3]: s,a,k=loc.split(':'); n[(s,a)]=max(n.get((s,a),0),int(k))
    ym=[]
    cur=None
    for i,l in enumerate(PG):
        cy=g['l'][i][0]*HH; base=cy+by
        if l[0]=='surah_name':
            y0=cy-HH*.0215; hh=HH*.043; x0=.1245*U; w=.752*U
            bands+=f'<rect x="{x0:.0f}" y="{y0:.0f}" width="{w:.0f}" height="{hh:.0f}" rx="{hh*.18:.0f}" fill="#f3e9cf" stroke="#c9a85a" stroke-width="150"/><rect x="{x0+420:.0f}" y="{y0+420:.0f}" width="{w-840:.0f}" height="{hh-840:.0f}" rx="{hh*.12:.0f}" fill="none" stroke="#c9a85a" stroke-width="60"/>'
            shaped(head,'سُورَةُ '+NAMES[l[2]-1],AX*U,cy+HH*.0075,2700,w*.8); continue
        if l[0]=='basmallah':
            T=sum(F1[2][F1[1][ord(x)]][0] for w in bas for x in w); draw(F1,''.join(bas),AX*U+T/2,base,words)
            if PG[i-1][2] in (95,97): # the print writes a shadda on the ba of these two
                q=F1[1][ord(bas[0][0])]; gg=F1[3][q]; hc=HF.getBestCmap()[0x651]; hg=HF['glyf'][hc]; k=1.05*2500/hu; words.glyphSet=HS
                HS[hc].draw(TransformPen(words,(k,0,0,-k,AX*U+T/2-F1[2][q][0]+gg.xMax-SX-(hg.xMin+hg.xMax)/2*k,base-SY+hg.yMin*k)))
            continue
        T=sum(h[c[ord(x)]][0] for w in l[3] for x in w[0]); x=AX*U+T/2
        for t,loc in l[3]:
            s,a,k=loc.split(':'); last=int(k)==n[(s,a)] and mark_known(p,s,a)
            for j,ch in enumerate(t):
                q=c[ord(ch)]; isM=last and j==len(t)-1
                if isM: ym.append((gl[q].yMin+gl[q].yMax)/2-0); ys.append((i,(gl[q].yMin+gl[q].yMax)/2,p))
                x=draw(F,ch,x,base,marks if isM else words)
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1190" height="1682" viewBox="0 0 {U} {HH}">{bands}<g transform="scale({KQ:g})"><path fill="#231f20" d="{head.d()}{""}"/><path fill="#1c1916" d="{words.d()}"/><path fill="#8a6414" d="{marks.d()}"/></g></svg>'.replace('<path fill="#231f20" d=""/>','')
SV=json.load(open('counts.json'))
def mark_known(p,s,a): # the ayah ends on this page: next ayah begins later in the page or next page starts it
    return ENDS[(int(s),int(a))]==p
ENDS={}
for p in range(1,605):
    for l in json.load(open(f'{Q}pages/{p}.json')):
        for t,loc in l[3]: s_,a_,k_=loc.split(':'); ENDS[(int(s_),int(a_))]=p
ys=[]
if __name__=='__main__':
    if sys.argv[1]=='probe':
        o=[]
        for p in range(3,605,23):
            ys.clear(); build(p,0); m=G[str(p)]['m']
            for (i,yc,_),q in zip(ys,m): o.append((q[1]-G[str(p)]['l'][i][0])*HH+yc)
        o.sort(); print(len(o),o[0],statistics.median(o),o[-1])
    else:
        by=float(sys.argv[2]); tot=0
        for p in range(int(sys.argv[3]),int(sys.argv[4])+1):
            z=gzip.compress(build(p,by).encode(),9,mtime=0); tot+=len(z); open(f'{OUT}{p:03d}.bin','wb').write(z)
        print(tot/1e6,'MB')
