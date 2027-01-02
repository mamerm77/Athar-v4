"""The King Fahd Complex colour tajweed mushaf (QCF4 Color page fonts, 1441H), page by page, as coloured outlines.
   in : <src>/fonts/pN.woff2 + <src>/pages/N.json (branch qul-data, mushaf/v4)   out: web/packs/hafs-tajweed/NNN.bin (gzip SVG) + geom.json
   Nothing is typed: every word is the Complex's own glyph in its own colours. python3 gen-tajweed.py <src> <web> [from] [to] [workers]"""
import json,gzip,os,sys
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
from multiprocessing import Pool
import uharfbuzz as hb
SRC,WEB=sys.argv[1],sys.argv[2]; A=int(sys.argv[3]) if len(sys.argv)>3 else 1; Z=int(sys.argv[4]) if len(sys.argv)>4 else 604; NW=int(sys.argv[5]) if len(sys.argv)>5 else 8
U,HH,Q=43000,67900,8; PITCH=HH/15.3; TOP=PITCH*.65; OUT=WEB+'/packs/hafs-tajweed/'; os.makedirs(OUT,exist_ok=True)
class P(BasePen):
    def __init__(s): super().__init__(None); s.o=[]; s.c=(0,0)
    r=lambda s,p:(round(p[0]/Q),round(p[1]/Q))
    def n(s,*v): return ' '.join(map(str,v)).replace(' -','-')
    def _moveTo(s,p): p=s.r(p); s.o.append('M'+s.n(*p)); s.c=s.st=p
    def _lineTo(s,p):
        p=s.r(p); d=(p[0]-s.c[0],p[1]-s.c[1])
        if d!=(0,0): s.o.append('l'+s.n(*d)); s.c=p
    def _qCurveToOne(s,a,p):
        a,p=s.r(a),s.r(p); u,v,x,y=a[0]-s.c[0],a[1]-s.c[1],p[0]-s.c[0],p[1]-s.c[1]
        if (x,y)==(0,0)==(u,v): return
        if abs(u*y-v*x)<=.3*max(1,(x*x+y*y)**.5): s.o.append('l'+s.n(x,y))
        else: s.o.append('q'+s.n(u,v,x,y))
        s.c=p
    def _curveToOne(s,a,b,p):
        a,b,p=s.r(a),s.r(b),s.r(p); c=s.c; s.o.append('c'+s.n(a[0]-c[0],a[1]-c[1],b[0]-c[0],b[1]-c[1],p[0]-c[0],p[1]-c[1])); s.c=p
    def _closePath(s): s.o.append('z'); s.c=s.st
    def _endPath(s): pass
def page(p): return json.load(open(f'{SRC}/pages/{p}.json'))
class F:
    def __init__(s,p):
        s.f=TTFont(f'{SRC}/fonts/p{p}.woff2'); s.c=s.f.getBestCmap(); s.h=s.f['hmtx']; s.gs=s.f.getGlyphSet(); s.L=s.f['COLR'].ColorLayers; s.pal=['#%02x%02x%02x'%(c.red,c.green,c.blue) for c in s.f['CPAL'].palettes[0]]; s.gl=s.f['glyf']
    adv=lambda s,t:sum(s.h[s.c[ord(x)]][0] for x in t)
hf=WEB+'/qiraat/fonts/UthmanicHafs-v-3.0.ttf'; HF=TTFont(hf); HS=HF.getGlyphSet(); HO=HF.getGlyphOrder(); hfont=hb.Font(hb.Face(hb.Blob.from_file_path(hf))); hu=HF['head'].unitsPerEm
NAMES=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/surah-names.json'))
ENDS={}
for q in range(1,605):
    for l in page(q):
        for t,loc in l[3]: a=loc.split(':'); ENDS[(int(a[0]),int(a[1]))]=q
def build(p):
    f=F(p); PG=page(p); G={}; b0=F(1) ; W1=page(1); bas=[w[0] for l in W1 for w in l[3] if w[1] in('1:1:1','1:1:2','1:1:3','1:1:4')]
    def put(F_,ch,x,y,k,tag):
        q=F_.c[ord(ch)]; x-=F_.h[q][0]*k; seen=[]
        for ly in (F_.L.get(q) or [type('o',(),{'name':q,'colorID':0xFFFF})]):
            col='#000000' if ly.colorID==0xFFFF else F_.pal[ly.colorID]
            if col not in seen: seen.append(col)
            key=(tag,seen.index(col),col); pen=G.setdefault(key,P()); pen.glyphSet=F_.gs; F_.gs[ly.name].draw(TransformPen(pen,(k,0,0,-k,x,y)))
        return x
    n={}
    for l in PG:
        for t,loc in l[3]: s,a,k=loc.split(':'); n[(s,a)]=max(n.get((s,a),0),int(k))
    N=len(PG); off=(15-N)/2*PITCH if N<15 else 0; bands=''; M=[]; LN=[]; head=P(); head.glyphSet=HS; W=[]
    for i,l in enumerate(PG):
        cy=TOP+off+i*PITCH; base=cy+PITCH*.17
        if l[0]=='surah_name':
            hh=PITCH*.8; y0=cy-hh/2; x0=U*.02; w=U*.96
            bands+=f'<rect x="{x0:.0f}" y="{y0:.0f}" width="{w:.0f}" height="{hh:.0f}" rx="{hh*.18:.0f}" fill="#eaf3ea" stroke="#b08a45" stroke-width="130"/><rect x="{x0+380:.0f}" y="{y0+380:.0f}" width="{w-760:.0f}" height="{hh-760:.0f}" rx="{hh*.12:.0f}" fill="none" stroke="#b08a45" stroke-width="55"/>'
            b=hb.Buffer(); b.add_str('سُورَةُ '+NAMES[l[2]-1]); b.guess_segment_properties(); hb.shape(hfont,b); k=2600/hu; x=U/2-sum(g.x_advance for g in b.glyph_positions)*k/2
            for g,o in zip(b.glyph_infos,b.glyph_positions): HS[HO[g.codepoint]].draw(TransformPen(head,(k,0,0,-k,x+o.x_offset*k,cy+PITCH*.13-o.y_offset*k))); x+=o.x_advance*k
            LN.append([cy/HH,.02,.98,'h',PITCH/HH]); continue
        if l[0]=='basmallah':
            T=sum(b0.adv(w) for w in bas); x=U/2+T/2; LN.append([cy/HH,(U/2-T/2)/U,(U/2+T/2)/U,'b',PITCH/HH]); x00=x
            for w in bas:
                for ch in w: x=put(b0,ch,x,base,1,0)
            if PG[i-1][2] in (95,97):   # the print writes a shadda on the ba of these two
                q=b0.c[ord(bas[0][0])]; gg=b0.gl[q]; hc=HF.getBestCmap()[0x651]; hg=HF['glyf'][hc]; k=1.05*2500/hu; pen=G.setdefault((0,0,'#000000'),P()); pen.glyphSet=HS
                HS[hc].draw(TransformPen(pen,(k,0,0,-k,x00-b0.h[q][0]+gg.xMax-330-(hg.xMin+hg.xMax)/2*k,base-1500+hg.yMin*k)))
            continue
        T=sum(f.adv(w[0]) for w in l[3]); k=min(1,(U*.985)/T); W.append(T); x=U/2+T*k/2; LN.append([cy/HH,(U/2-T*k/2)/U,(U/2+T*k/2)/U,'t',PITCH/HH])
        for t,loc in l[3]:
            s,a,wn=loc.split(':'); last=int(wn)==n[(s,a)] and ENDS[(int(s),int(a))]==p
            for j,ch in enumerate(t):
                mk=last and j==len(t)-1; x1=x; x=put(f,ch,x,base,k,1 if mk else 0)
                if mk: M.append([(x+x1)/2/U,cy/HH,int(s),int(a)])
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{U//36}" height="{HH//36}" viewBox="0 0 {U} {HH}">{bands}<g transform="scale({Q})">'+(f'<path fill="#231f20" d="{"".join(head.o)}"/>' if head.o else '')+''.join(f'<path fill="{c}" d="{"".join(pen.o)}"/>' for (t,r,c),pen in sorted(G.items()))+'</g></svg>'
    z=gzip.compress(svg.encode(),9,mtime=0); open(f'{OUT}{p:03d}.bin','wb').write(z); R=lambda v:[round(x,4) if isinstance(x,float) else x for x in v]
    return p,len(z),{'m':[R(m) for m in M],'l':[R(l) for l in LN]},max(W)
if __name__=='__main__':
    with Pool(NW) as pool: r=pool.map(build,range(A,Z+1),chunksize=4)
    print('pages',len(r),'MB',round(sum(x[1] for x in r)/1e6,1),'widest line',max(x[3] for x in r),'of',U)
    if A==1 and Z==604: json.dump({str(p):g for p,_,g,_ in r},open(OUT+'geom.json','w'),separators=(',',':'))
