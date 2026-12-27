import numpy as np,json,base64,io,glob,sys
from PIL import Image
W='/home/claude/athar-v4/web/'
def pages(k):
    if k=='green':  return lambda n:Image.open(f'/tmp/bx/g{n}.jpg')
    if k in('hafs','warsh'): return lambda n:Image.open(W+f'packs/{k}-printed/{n:03d}.webp')
    c={}
    def g(n):
        i=(n-1)//20; f=W+(f'mushaf-warsh/w{i:02d}.json' if k=='w' else f'mushaf-x/{k}/c{i:02d}.json')
        if f not in c: c.clear(); c[f]=json.load(open(f))
        return Image.open(io.BytesIO(base64.b64decode(c[f][(n-1)%20])))
    return g
if __name__=='__main__':
    out={}
    for k in ('green','hafs','warsh','w','shubah','tajweed','warsh2'):
        g=pages(k)
        for par in (1,0):
            A=[]
            for n in range(20+par if par else 20,600,10):
                im=g(n).convert('L'); A.append(np.asarray(im.resize((400,round(400*im.height/im.width)))).astype(np.float32))
            A=np.stack(A); s=A.std(0); m=np.median(A,0); H=s.shape[0]
            Image.fromarray(np.uint8(np.clip(m,0,255))).save(f'/home/claude/bx/m-{k}{par}.png')
            cs=np.median(s[int(H*.2):int(H*.85)],0); rs=np.median(s[:,120:280],1)
            cx=[i for i in range(400) if cs[i]>25]; 
            print(k,par,H,'x',cx[0],cx[-1],'y',[ (i) for i in range(1,H) if (rs[i]>25)!=(rs[i-1]>25)][:3],[ (i) for i in range(1,H) if (rs[i]>25)!=(rs[i-1]>25)][-3:])
