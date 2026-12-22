import unicodedata, difflib
R=['hafs','shubah','warsh','qalun','bazzi','duri','susi']
HZ=set('ءؤئأإآ\u0654\u0655\u0883\u06d3\u0881\u0882')
V={'\u064e':'a','\u064f':'u','\u0650':'i'}
def isalif(ch): return ch in 'اأإآٱ\u0670' or 0x870<=ord(ch)<=0x882
def toks(s):
  s=unicodedata.normalize('NFC',s); t=[]; pend_h=False; prev_dag=False
  for ch in s:
    if ch in HZ:
      if t: t[-1][2]=True
      pend_h=True
    if ch=='\u0670': prev_dag=True
    if ch in '\u0653\u06ec' and prev_dag and t and t[-1][0]=='ا':  # dagger+madd/dot = tashil sign
      t[-1][2]=True
    if isalif(ch): ch='ا'
    elif ch in '\u06d2\u0649\u06d3\u0885\u0886': ch='ي'
    elif ch=='ؤ' or ch=='\u0884': ch='و'
    elif ch=='ئ': ch='ي'
    elif ch in 'ء\u0883\u0887': continue
    cat=unicodedata.category(ch)
    if cat=='Lo':
      if ch!='\u0670': prev_dag=False
      if t and t[-1][0]==ch:
        t[-1][1]=None; continue
      t.append([ch,None,pend_h]); pend_h=False
    elif ch in V and t and t[-1][0]!='ا':
      t[-1][1]=V[ch]
  if t: t[-1][1]=None
  return t
def compare(a,b):
  """returns None if same, 'hamz' if only hamza/tashil/ibdal-type, else 'farsh'"""
  la=[x[0] for x in a]; lb=[x[0] for x in b]
  kind=None
  sm=difflib.SequenceMatcher(None,la,lb,autojunk=False)
  for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':
      for x,y in zip(a[i1:i2],b[j1:j2]):
        if x[1] and y[1] and x[1]!=y[1]:
          if x[2] or y[2]: kind=kind or 'hamz'
          else: return 'farsh'
    else:
      seg=a[max(0,i1-1):i2+1]+b[max(0,j1-1):j2+1]
      inv=a[i1:i2]+b[j1:j2]
      if all(x[0] in 'اوي' for x in inv) and any(x[2] for x in seg): kind=kind or 'hamz'
      else: return 'farsh'
  return kind
def word_diff(forms):
  h=forms.get('hafs'); out={}
  if h is None: return {r:'farsh' for r in R[1:] if forms.get(r) is not None}
  th=toks(h)
  for r in R[1:]:
    f=forms.get(r)
    if f is None: out[r]='farsh'; continue
    k=compare(th,toks(f))
    if k: out[r]=k
  return out
