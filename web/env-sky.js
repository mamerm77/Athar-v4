/* ATHAR living environment engine (v3.0)
   One palette for the whole app, worked out from the sun's real height, plus one canvas that draws the scene:
   sky, stars, sun or moon with its phase, clouds, birds, hills, city, the chosen mosque relit for the hour,
   lit windows, people at the courtyard, reflections, rain, snow, fog and dust. No sacred figures. */
(function(){
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,t)=>[0,1,2].map(i=>lp(a[i],b[i],t)), css=(c,a)=>a==null?`rgb(${c.map(v=>Math.round(v)).join(',')})`:`rgba(${c.map(v=>Math.round(v)).join(',')},${(+a).toFixed(3)})`;
const hex=c=>'#'+c.map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
const lum=c=>{ const f=c.map(v=>{ v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); }); return .2126*f[0]+.7152*f[1]+.0722*f[2]; };
const con=(a,b)=>{ const x=lum(a),y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
/* colour names: sky top, sky middle, horizon, hills, city, ground, deep ground, card, light on the mosque; then window light and stars */
const K=['top','mid','hor','far','city','gnd','gnd2','card','tint'];
const row=(e,c,lit,star)=>{ const o={e,lit,star}; c.split(' ').forEach((h,i)=>o[K[i]]=hx('#'+h)); return o; };
const NIGHT=row(-19,'0e1537 1d2b5f 35487f 293a6f 1f2c5b 121a3d 0a102a 243168 46568c',1,1);
const DAY=[row(18,'539fc9 a6d1d6 ecead2 aecac4 8db0ac 35606a 1f424d cbe3dd fff4e0',0,0),row(48,'56a8d6 a6d8e0 def1ee 9dcbd1 81b3bc 2a5c67 1a424c bfe3e7 ffffff',0,0)];
const PM=[NIGHT,row(-11,'1b1e4d 3d3b7b 74609a 3f3d75 2d2d5f 1b1b45 101130 39386f 6b689f',1,.7),row(-5,'3b2a66 80437a e27b63 8c4769 5b3059 322049 1e1334 5f3a70 bd8798',1,.22),
  row(-.5,'523f80 b96579 f99d61 c66d66 8c4b63 48294f 2a1939 7d4a72 ffbd96',.85,.04),row(6,'6387b6 c9b3ac fcc985 d2a386 b28373 5b4a55 372e42 ead0b2 ffdfb4',.25,0),...DAY];
const AM=[NIGHT,row(-11,'22306a 505c97 9382ab 4e4f86 393a6d 22244f 131636 3f4680 7679ab',.9,.55),row(-5,'5a79ae aaa1bf efb99c b89aaa 8e7b97 5a4a72 392f54 c6b8d8 ccb8ca',.6,.18),
  row(-.5,'719dc9 cfc7ca fdd2a4 d1ad9e ad9092 685569 423750 e6d7d8 f5d6c0',.25,0),row(6,'69a8cf c1d8db fbe4c0 c2c6ba 9eaea8 48636b 2d4751 dde7e0 fff0da',0,0),...DAY];
const base=(T,e)=>{ let i=0; while(i<T.length-2&&e>T[i+1].e) i++; const a=T[i],b=T[i+1],t=cl((e-a.e)/(b.e-a.e)), o={lit:lp(a.lit,b.lit,t),star:lp(a.star,b.star,t)}; K.forEach(k=>o[k]=mix(a[k],b[k],t)); return o; };
const WXT={cloud:[.5,.1,[150,160,172]],part:[.14,.02,[170,182,194]],rain:[.62,.24,[112,124,142]],drizzle:[.5,.16,[132,143,158]],storm:[.72,.36,[88,98,120]],fog:[.62,-.03,[192,192,188]],snow:[.55,-.06,[205,213,224]],dust:[.6,.02,[206,172,124]]};
/* ink = the text colour that reads best on this sky; every surface is then nudged until text on it is readable */
function fit(c,ink,min){ const to=lum(ink)>.4?[6,9,24]:[255,255,255]; let r=c,t=0; while(con(r,ink)<min&&t<1){ t+=.04; r=mix(c,to,t); } return r; }
function fitInk(c,onA,min,to){ let r=c,t=0; while(Math.min(...onA.map(o=>con(r,o)))<min&&t<1){ t+=.05; r=mix(c,to,t); } return r; }
function palette(e,am,wx,cover,soft){ const p=base(am?AM:PM,e), w=WXT[wx], day=cl((e+8)/16);
  if(w){ const s=(wx==='cloud'||wx==='part')?Math.max(w[0]*.6,w[0]*(cover||0)):w[0], L=.16+.84*day; ['top','mid','hor','far','city','gnd','gnd2','card'].forEach((k,i)=>{ const g=w[2].map(v=>v*L*({far:.92,city:.8,gnd:.45,gnd2:.3,top:.86,hor:1.08}[k]||1)), q=k==='gnd'||k==='gnd2'?s*.5:s; p[k]=mix(p[k],g,q).map(v=>cl(v*(1-w[1]*(k==='card'?.5:1)),0,255)); });
    p.tint=mix(p.tint,w[2].map(v=>v*1.1*L),s*.55).map(v=>cl(v*(1-w[1]*.7),0,255)); p.lit=Math.max(p.lit,({rain:.55,storm:.8,fog:.35,drizzle:.3,dust:.25})[wx]||0); p.star*=1-Math.min(.95,s*1.4); }
  if(soft){ K.forEach(k=>{ const g=p[k][0]*.3+p[k][1]*.55+p[k][2]*.15; p[k]=mix(p[k],[g,g,g],.28); }); }
  const area=mix(p.top,p.mid,.35), W=[250,248,242], D=[20,28,38]; const dark=con(W,area)>=con(D,area); const ink=dark?W:D; p.dark=dark; p.ink=ink;
  p.textSky=dark?fit(area,ink,4.6):area; p.shade=dark&&con(ink,p.mid)<4.5?cl((4.5-con(ink,p.mid))/4.5):0;
  p.card=fit(p.card,ink,7.2); p.solid=fit(mix(p.card,dark?p.top:[255,255,255],dark?.25:.28),ink,8);
  p.pg=[p.top,p.mid,mix(p.mid,p.hor,.55)].map(c=>fit(c,ink,5.2));
  const on=[p.card,p.solid,...p.pg]; p.ink2=fitInk(mix(ink,p.card,.34),on,4.6,ink); p.accent=fitInk(dark?[242,202,112]:[130,78,4],[p.card,p.solid],4.6,ink);
  p.nav=mix(p.gnd,p.gnd2,.35); p.nav=fit(p.nav,W,7); p.btn=dark?mix(p.top,W,.17):mix(p.card,[255,255,255],.45); p.btn=fit(p.btn,ink,4.6); return p; }
const key=p=>[...K,'ink','btn','nav'].map(k=>hex(p[k])).join('')+p.lit.toFixed(2)+p.star.toFixed(2)+p.shade.toFixed(2);

/* ── mosque layers ── */
const o_side=o=>o.side&&o.side();
const CL=[1,2,3,4].map(n=>{ const i=new Image(); i.onload=()=>{ i.ok=true; }; i.src='art/env/cloud'+n+'.webp'; return i; });
const MAP={dusk01:'m01',dusk02:'m02',dusk03:'m03',dusk04:'m06',dusk05:'m05',dusk06:'m23',dusk07:'m24',dusk08:'m07'};
const TREES={m05:'c',m07:'c',m16:'c',m18:'c',m28:'c',m17:'c',m22:'r',m26:'r',m31:'p',m33:'n'}; /* cypress, round, palm, none */
const layer=id=>{ const k=MAP[id]||id; return /^m\d\d$/.test(k||'')?k:null; };
const IMG={}; function load(k,cb){ let o=IMG[k]; if(o){ if(o.ok) return o; if(cb) o.cb.push(cb); return null; } o=IMG[k]={cb:cb?[cb]:[],n:0}; const done=()=>{ if(++o.n===2){ o.ok=true; o.cb.splice(0).forEach(f=>f()); } };
  o.a=new Image(); o.l=new Image(); o.a.onload=o.l.onload=done; o.a.onerror=o.l.onerror=()=>{ delete IMG[k]; }; o.a.src='art/env/'+k+'.webp'; o.l.src='art/env/'+k+'-l.webp'; return null; }
const rnd=s=>{ let x=s||1; return ()=>{ x=(x*16807)%2147483647; return x/2147483647; }; };
const cvs=(w,h)=>{ const c=document.createElement('canvas'); c.width=Math.max(1,w|0); c.height=Math.max(1,h|0); return c; };
function tinted(img,w,h,tint){ const c=cvs(w,h), x=c.getContext('2d'); x.drawImage(img,0,0,w,h); x.globalCompositeOperation='multiply'; x.fillStyle=css(tint); x.fillRect(0,0,w,h); x.globalCompositeOperation='destination-in'; x.drawImage(img,0,0,w,h); return c; }
function palm(c,x,y,h,sw,col){ c.strokeStyle=c.fillStyle=col; c.lineCap='round'; const tx=x+sw*h*.1, ty=y-h; c.lineWidth=h*.055; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-h*.03,y-h*.5,tx,ty); c.stroke();
  for(let i=0;i<11;i++){ const a=-2.95+i*.28+(i>5?.02:0), l=h*(.40+.07*Math.sin(i*2.1)), b=sw*.22*(.6+.4*Math.sin(i*1.7)), ex=tx+Math.cos(a+b)*l, ey=ty+Math.sin(a+b)*l*.62+l*.34, mx=tx+Math.cos(a+b)*l*.55, my=ty+Math.sin(a+b)*l*.75-l*.06; c.beginPath(); c.moveTo(tx,ty); c.quadraticCurveTo(mx,my-h*.035,ex,ey); c.quadraticCurveTo(mx,my+h*.045,tx,ty+h*.012); c.fill(); } }
function cypress(c,x,y,h,sw,col){ c.fillStyle=col; c.beginPath(); c.moveTo(x-h*.09,y); c.quadraticCurveTo(x-h*.13,y-h*.5,x+sw*h*.03,y-h); c.quadraticCurveTo(x+h*.13,y-h*.5,x+h*.09,y); c.fill(); }
function round(c,x,y,h,sw,col){ c.fillStyle=col; c.fillRect(x-h*.025,y-h*.45,h*.05,h*.45); const s=sw*h*.02; [[0,-.72,.24],[-.17,-.56,.19],[.17,-.55,.19],[0,-.48,.2]].forEach(q=>{ c.beginPath(); c.arc(x+q[0]*h+s,y+q[1]*h,q[2]*h,0,6.283); c.fill(); }); }

function Scene(cv,o){ const s=this; s.cv=cv; s.o=o; s.c=cv.getContext('2d'); s.p=null; s.from=null; s.t0=0; s.kDone=''; const r=rnd(7);
  s.stars=[...Array(120)].map(()=>[r(),r()*.62,r()<.12?1.5:.5+r()*.6,r()*6.28,.7+r()*1.3]); s.cl=[...Array(9)].map((_,i)=>[r(),.05+r()*.34,.6+r()*.9,.5+r()*.8,i]);
  s.fl=[...Array(6)].map((_,i)=>({x:r(),y:.3+r()*.16,v:.011+r()*.006,n:3+(r()*3|0),ph:r()*6})); s.dr=[...Array(150)].map(()=>[r(),r(),.7+r()*.6]); s.pp=[...Array(18)].map((_,i)=>[r(),r()<.5?-1:1,.7+r()*.6,i%5,r()*6.28]); /* a livelier scene: more flocks and more people */ for(let i=0;i<9;i++) s.fl.push({x:r(),y:.38+r()*.24,v:.008+r()*.009,n:4+(r()*5|0),ph:r()*6,k:.62+r()*.5}); for(let i=0;i<34;i++) s.pp.push([r(),r()<.5?-1:1,.65+r()*.7,i%5,r()*6.28]); }
Scene.prototype={
 size(){ const b=this.cv.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1), W=b.width||this.cv.clientWidth, H=b.height||this.cv.clientHeight; if(!W||!H) return false; if(this.W!==W||this.H!==H||this.d!==d){ this.W=W; this.H=H; this.d=d; this.cv.width=W*d; this.cv.height=H*d; this.kDone=''; } return true; },
 baseY(){ const b=this.o.base&&this.o.base(); return cl(b||this.H*.74,this.H*.3,this.H); },
 set(p){ if(!this.p){ this.p=p; this.goal=p; return; } if(key(p)===key(this.goal)) return; this.from=this.p; this.goal=p; this.t0=performance.now(); if(this.o.instant||this.fast) { this.p=p; this.from=null; } },
 step(now){ if(!this.from) return; const t=cl((now-this.t0)/1300), e=t*t*(3-2*t), a=this.from,b=this.goal,o={...b,lit:lp(a.lit,b.lit,e),star:lp(a.star,b.star,e),shade:lp(a.shade,b.shade,e)}; [...K,'ink','nav','btn'].forEach(k=>o[k]=mix(a[k],b[k],e)); this.p=o; if(t>=1){ this.p=b; this.from=null; } },
 build(){ const {W,H,d,p}=this, by=this.baseY(), art=this.o.art(), im=art&&load(art,()=>{ this.kDone=''; this.draw&&this.draw(); }), k=key(p)+'|'+by+'|'+art+'|'+!!im+'|'+this.o.wet(); if(k===this.kDone) return; this.kDone=k; this.by=by;
  const mk=n=>{ if(!this[n]||this[n].width!==this.cv.width||this[n].height!==this.cv.height) this[n]=cvs(this.cv.width,this.cv.height); const c=this[n].getContext('2d'); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,this[n].width,this[n].height); c.setTransform(d,0,0,d,0,0); return c; };
  /* back: sky */
  let c=mk('bk'), g=c.createLinearGradient(0,0,0,by); g.addColorStop(0,css(p.top)); g.addColorStop(.5,css(p.mid)); g.addColorStop(.9,css(p.hor)); g.addColorStop(1,css(p.hor)); c.fillStyle=g; c.fillRect(0,0,W,H);
  /* front: land and mosque */
  c=mk('fr'); const r=rnd(this.o.seed||31), u=Math.min(W,620)/390, hill=(amp,off,col,ph)=>{ const gg=c.createLinearGradient(0,by-amp-off,0,by); gg.addColorStop(0,css(col)); gg.addColorStop(1,css(mix(col,p.hor,.42))); c.fillStyle=gg; c.beginPath(); c.moveTo(0,by+2); for(let x=0;x<=W+8;x+=8){ const f=x/u; c.lineTo(x,by-off-amp*(.55+.3*Math.sin(f*.013+ph)+.15*Math.sin(f*.031+ph*2.3)+.06*Math.sin(f*.071+ph))); } c.lineTo(W+8,by+2); c.fill(); };
  hill(96*u,46*u,mix(p.far,p.hor,.35),.6); hill(62*u,30*u,p.far,2.7);
  if(this.o.city!==false){ c.fillStyle=css(mix(p.city,p.hor,.2)); const lights=[]; for(let x=-6;x<W;){ const w=(10+r()*17)*u, edge=Math.abs(x/W-.5)*2, h=(20+r()*34+edge*edge*42*r())*u; c.fillRect(x,by-h,w+.5,h+2); if(r()<.16) c.fillRect(x+w*.45,by-h-9*u,1.4*u,9*u); for(let yy=by-h+5*u;yy<by-6*u;yy+=5.5*u) for(let xx=x+2.5*u;xx<x+w-2*u;xx+=4.2*u) if(r()<.23) lights.push([xx,yy]); x+=w; } if(p.lit>.05){ c.fillStyle=`rgba(255,208,128,${(.62*p.lit).toFixed(2)})`; lights.forEach(q=>c.fillRect(q[0],q[1],1.3*u,1.7*u)); } }
  /* ground */
  g=c.createLinearGradient(0,by,0,H); g.addColorStop(0,css(mix(p.gnd,p.hor,.10))); g.addColorStop(.12,css(p.gnd)); g.addColorStop(1,css(p.gnd2)); c.fillStyle=g; c.fillRect(0,by,W,H-by+1);
  this.m=null;
  if(im){ const A=im.a.naturalHeight/im.a.naturalWidth, room=this.o.room?this.o.room():by*.62; let mw=Math.min(W*1.05,600), mh=mw*A; if(mh>room){ mh=room; mw=mh/A; } const mx=(W-mw)/2, my=by-mh+1; this.m={mx,my,mw,mh};
   const pw=mw*d|0, ph=mh*d|0, T=this.o.light()?p.tint:[235,235,235], body=tinted(im.a,pw,ph,T); const bx=body.getContext('2d');
   /* light at the foot of the walls, evening and night */
   if(p.lit>.05&&this.o.glow()){ bx.globalCompositeOperation='source-atop'; const gg=bx.createLinearGradient(0,ph,0,ph*.42); gg.addColorStop(0,`rgba(255,184,96,${(.34*p.lit).toFixed(2)})`); gg.addColorStop(1,'rgba(255,184,96,0)'); bx.fillStyle=gg; bx.fillRect(0,0,pw,ph); }
   /* air between us and the building */
   bx.globalCompositeOperation='source-atop'; bx.fillStyle=css(p.hor,this.o.haze()); bx.fillRect(0,0,pw,ph);
   let L=null; if(p.lit>.03&&this.o.glow()){ L=cvs(pw,ph); const lx=L.getContext('2d'); lx.drawImage(im.l,0,0,pw,ph); lx.globalCompositeOperation='source-in'; const gg=lx.createLinearGradient(0,ph*.45,0,ph); gg.addColorStop(0,'#ffcf86'); gg.addColorStop(1,'#ffb450'); lx.fillStyle=gg; lx.fillRect(0,0,pw,ph); }
   c.drawImage(body,mx,my,mw,mh);
   if(L){ c.globalAlpha=cl(p.lit*1.05); c.drawImage(L,mx,my,mw,mh); const q=cvs(pw/10,ph/10); q.getContext('2d').drawImage(L,0,0,q.width,q.height); c.globalCompositeOperation='lighter'; c.globalAlpha=.42*p.lit; c.imageSmoothingQuality='high'; c.drawImage(q,mx-3,my-3,mw+6,mh+6); c.globalAlpha=1; c.globalCompositeOperation='source-over'; }
   /* a paved forecourt in front of the doors */
  this.fc=null; if(!this.o.plain&&!this.o.mini){ const fh=12.5*u, a0=mix(p.gnd,p.hor,p.dark?.62:.34), pg=c.createLinearGradient(0,by,0,by+fh); pg.addColorStop(0,css(a0)); pg.addColorStop(1,css(mix(a0,p.gnd,.4))); this.fc=()=>{ c.fillStyle=pg; c.fillRect(0,by,W,fh); c.fillStyle=css(mix(a0,p.gnd2,.6)); c.fillRect(0,by+fh,W,1.6*u); c.strokeStyle=css(mix(a0,p.gnd2,.4),.35); c.lineWidth=.7; c.beginPath(); for(let i=-9;i<=9;i++){ c.moveTo(W/2+i*20*u,by); c.lineTo(W/2+i*25*u,by+fh); } c.stroke(); }; }
  /* reflection on the courtyard */
   const wet=this.o.wet(), rh=Math.min(mh*.5,H-by,120), rr=cvs(mw*d,rh*d), rx=rr.getContext('2d'); rx.setTransform(d,0,0,d,0,0); for(let y=0;y<rh;y+=2){ const o=Math.sin(y*.55)*(.6+y*.03); rx.drawImage(body,0,Math.max(0,ph-(y*1.25+2)*d),pw,2*d,o,y,mw,2.4); if(L) { rx.globalAlpha=p.lit; rx.drawImage(L,0,Math.max(0,ph-(y*1.25+2)*d),pw,2*d,o,y,mw,2.4); rx.globalAlpha=1; } }
   rx.globalCompositeOperation='destination-in'; const gg=rx.createLinearGradient(0,0,0,rh); gg.addColorStop(0,`rgba(0,0,0,${wet?.62:.3})`); gg.addColorStop(1,'rgba(0,0,0,0)'); rx.fillStyle=gg; rx.fillRect(0,0,mw,rh); c.drawImage(rr,mx,by+(this.o.plain||this.o.mini?1:13*u),mw,rh); }
  if(this.fc) this.fc(); else { c.fillStyle=css(mix(p.gnd2,p.gnd,.4)); c.fillRect(0,by-1.2,W,2.2); }
  this.tree=css(mix(mix(p.gnd2,p.gnd,.55),p.hor,.10)); },
 bodies(){ /* the sun and moon sit low behind the mosque near the horizon and clear of the text when high */
  const q=this.o.sky(), W=this.W, by=this.by, rtl=document.documentElement.dir==='rtl'; const at=(az,alt)=>{ const u=(Math.sin((az-(q.south?0:180))*Math.PI/180)+1)/2, hi=cl(alt/26), y=lp(by-26,by*.27,Math.pow(cl((alt+1)/58),.55)); let x=lp(lp(.12,.88,u),o_side(this.o)?lp(.66,.74,u):lp(.72,.9,u),hi); if(rtl&&hi>0) x=lp(x,1-x,hi); if(this.o.mini) x=lp(.2,.8,u); return [x*W,y]; }; return {s:at(q.s.az,q.s.alt),m:at(q.m.az,q.m.alt),q}; },
 paint(now){ if(!this.size()) return; this.step(now); this.build(); const {c,W,H,d,p,by}=this, o=this.o, t=o.still()?0:now/1000, u=Math.min(W,620)/390, wx=o.wx(), cov=o.cover(), wind=o.wind(); c.setTransform(1,0,0,1,0,0); c.drawImage(this.bk,0,0); c.setTransform(d,0,0,d,0,0);
  if(p.star>.03&&o.on('stars')){ for(const s of this.stars){ c.globalAlpha=p.star*(.62+.38*Math.sin(t*s[4]+s[3])); c.fillStyle='#fdfaf0'; c.beginPath(); c.arc(s[0]*W,s[1]*by,s[2]*(u>1.2?1.2:1),0,6.283); c.fill(); } c.globalAlpha=1; }
  const B=this.bodies(), veil=1-.86*(wx==='fog'||wx==='dust'?.55:['rain','storm','snow','drizzle'].includes(wx)?.95:cov*.8);
  if(!o.plain&&B.q.s.alt>-7&&o.on('sun')){ const [x,y]=B.s, low=cl(1-B.q.s.alt/14), R=(15+4*low)*u, hc=mix([255,246,220],[255,168,96],low), up=cl((B.q.s.alt+1.2)/1.6), rad=(110+110*low)*u*(1+.03*Math.sin(t*.7)); const g=c.createRadialGradient(x,y,R*.4,x,y,rad); g.addColorStop(0,css(hc,.55*veil)); g.addColorStop(.35,css(hc,.2*veil)); g.addColorStop(1,css(hc,0)); c.fillStyle=g; c.fillRect(x-rad,y-rad,rad*2,rad*2); if(up>0){ c.globalAlpha=up*Math.max(wx==='fog'||wx==='dust'?.6:.12,veil); c.fillStyle=css(mix([255,252,240],[255,214,150],low)); c.beginPath(); c.arc(x,y,R,0,6.283); c.fill(); c.globalAlpha=1; } }
  if(!o.plain&&B.q.m.alt>-1&&B.q.m.frac>.02&&p.star>.08&&o.on('stars')) this.moon(c,B.m[0],B.m[1],17*u,B.q.m.frac,B.q.rot,cl((p.star-.08)*3.2)*Math.max(.15,veil),p);
  /* clouds */
  if(!o.plain&&o.on('clouds')){ const calm=!wx||wx==='clear', n=calm?3:wx==='part'?5:9, dk=['rain','storm','drizzle'].includes(wx); for(let i=0;i<n;i++){ const k=this.cl[i], far=i%3===2, w=(calm?(far?120:215):wx==='part'?(far?150:255):(far?190:310))*(.8+.3*(k[2]-.6))*u, sp=(1.2+wind*.22)*(far?.55:1), x=(((i*.618+.30)%1*(W+w)+t*sp)%(W+w))-w*.5, y=by*(calm?[.50,.40,.60][i%3]:wx==='part'?[.47,.37,.60,.20,.54][i%5]:.05+k[1]*1.2); this.cumulus(c,x,y,w,i,p,(calm?.86:dk?.9:.95)*(far?.7:1),dk); } }
  /* birds */
  if(!o.plain&&o.on('birds')&&o.alt()>-6&&!['rain','storm','snow','fog','drizzle','dust'].includes(wx)){ c.strokeStyle=css(mix(p.ink,p.mid,.25),.72); c.lineWidth=1.25; c.lineCap='round'; const dir=o.am()?-1:1; const busy=o.alt()<13; for(const f of this.fl.slice(0,busy?15:9)){ const span=W+140, fx=dir>0?((f.x*span+t*f.v*W)%span)-70:W+70-((f.x*span+t*f.v*W)%span); for(let i=0;i<f.n;i++){ const x=fx-dir*(i*13+(i%2)*5)*u, y=by*f.y+(i%2?1:-1)*i*3.4*u+Math.sin(t*.6+f.ph+i)*3, fl=Math.sin(t*6.2+f.ph+i*1.1), s=Math.max(2.2,5.2-i*.3)*u*(f.k||1); c.beginPath(); c.moveTo(x-s,y-fl*2.2*u); c.quadraticCurveTo(x-s*.45,y-1.9*u-fl*.6,x,y); c.quadraticCurveTo(x+s*.45,y-1.9*u-fl*.6,x+s,y-fl*2.2*u); c.stroke(); } } }
  c.setTransform(1,0,0,1,0,0); c.drawImage(this.fr,0,0); c.setTransform(d,0,0,d,0,0);
  /* trees sway with the wind */
  const tr=TREES[o.art()]||'p', swa=(.12+wind*.022); if(o.trees()&&tr!=='n'){ const f=tr==='c'?cypress:tr==='r'?round:palm; const far=css(mix(p.gnd2,p.hor,.42)); [[-.01,44],[.075,40],[.155,34],[.205,27],[.25,22],[1.005,46],[.93,42],[.845,34],[.795,27],[.75,22]].forEach((q,i)=>f(c,q[0]*W,by+1,q[1]*u,(Math.sin(t*(.7+i*.09)+i*1.3)*.7+.3)*swa,far)); [[.03,66],[.105,50],[.0,54],[.17,38],[.965,70],[.9,48],[1.0,56],[.83,38]].forEach((q,i)=>f(c,q[0]*W,by+2,q[1]*u,(Math.sin(t*(.8+i*.13)+i*1.9)*.7+.3)*swa,this.tree)); }
  if(o.on('walkers')&&o.people) this.crowd(c,t,o.people(),u);
  /* night light on the water line */
  if(o.wet()||p.lit>.4){ c.globalAlpha=.10+.12*p.lit; c.fillStyle=p.lit>.4?'#ffc777':css(p.hor); for(let i=0;i<5;i++){ const w=(26+18*Math.sin(t*.5+i*2))*u; c.fillRect(W*(.24+i*.13)-w/2,by+5+i%3*4,w,1); } c.globalAlpha=1; }
  this.weather(c,t,wx,wind,cov);
  if(p.shade>0){ const g=c.createLinearGradient(0,0,0,by*.7); g.addColorStop(0,css(p.top,.55*p.shade)); g.addColorStop(.6,css(p.top,.5*p.shade)); g.addColorStop(1,css(p.top,0)); c.fillStyle=g; c.fillRect(0,0,W,by*.7); } },
 /* cloud photographs drawn by our own cloud maths, tinted by the hour: bright tops, shaded bases, warm rims at sunset */
 cumulus(c,x,y,w,i,p,a,dark){ const im=CL[i%4]; if(!im.ok) return; const k=key(p)+dark, S0=this.cs||(this.cs={}); let q=S0[i%4]; if(!q||q.k!==k){ const n=cvs(520,230), z=n.getContext('2d'), day=cl((lum(p.mid)-.02)*3.2), hi=dark?mix(p.mid,[150,158,172],.45):mix(mix(p.mid,[255,255,255],.30+.66*day),p.hor,.12), lo=dark?mix(p.mid,[52,58,74],.62):mix(mix(p.mid,p.top,.35),p.hor,.30+.25*day); z.drawImage(im,0,0); z.globalCompositeOperation='source-atop'; const g=z.createLinearGradient(0,20,0,190); g.addColorStop(0,css(lo,.10)); g.addColorStop(.55,css(lo,.30)); g.addColorStop(1,css(lo,.62)); z.fillStyle=g; z.fillRect(0,0,520,230); z.globalCompositeOperation='multiply'; z.fillStyle=css(hi); z.fillRect(0,0,520,230); z.globalCompositeOperation='destination-in'; z.drawImage(im,0,0); q=S0[i%4]={k,n}; } c.globalAlpha=cl(a); c.drawImage(q.n,x-w/2,y-w*.22,w,w*.442); c.globalAlpha=1; },
 moon(c,x,y,r,f,rot,a,p){ const g=c.createRadialGradient(x,y,r*.6,x,y,r*5); g.addColorStop(0,`rgba(222,230,255,${(.34*a*(.35+.65*f)).toFixed(3)})`); g.addColorStop(1,'rgba(200,214,255,0)'); c.fillStyle=g; c.fillRect(x-r*5,y-r*5,r*10,r*10); c.save(); c.globalAlpha=a; c.translate(x,y); c.rotate(rot*Math.PI/180); if(p.star>.45){ c.fillStyle=css(mix(p.top,[190,200,230],.14)); c.beginPath(); c.arc(0,0,r,0,6.283); c.fill(); } const k=1-2*f; c.beginPath(); c.arc(0,0,r,-Math.PI/2,Math.PI/2); c.ellipse(0,0,Math.max(.01,Math.abs(k)*r),r,0,Math.PI/2,-Math.PI/2,k>0); c.fillStyle='#f4f0e2'; c.fill(); c.clip(); c.fillStyle='rgba(120,128,150,.22)'; [[-.25,-.25,.24],[.28,.12,.2],[-.05,.38,.17],[.38,-.35,.11]].forEach(q=>{ c.beginPath(); c.arc(q[0]*r,q[1]*r,q[2]*r,0,6.283); c.fill(); }); c.restore(); },
 crowd(c,t,P,u){ if(!P||!P.n) return; const {W,by,p}=this, door=W/2, col=css(mix(p.gnd2,[10,14,22],.35)); if(P.st==='praying'){ const ph=(t*.075)%1; const rows=P.n>11?2:1, m=Math.ceil(P.n/rows); for(let q=0;q<rows;q++) for(let i=0;i<m;i++) this.pray(c,W*(.15+.7*(i+.5+q*.5)/(m+.5)),by+1+q*6*u,(13+q*1.4)*u,ph,col); return; } const n=Math.min(this.pp.length,P.n); for(let i=0;i<n;i++){ const q=this.pp[i], sp=.013*q[2]; let x,a=1,pr=(q[0]+t*sp)%1, side=i%2?1:-1, bob=0;
    const enter=P.st==='arriving'||(P.st==='gathering'&&i%5<3); if(enter){ const e=(q[0]+t*.019*q[2])%1, dx=door+(q[4]-3.14)*2.6*u, k=cl(e/.84), z=cl((e-.84)/.16), px=lp(side<0?-14:W+14,dx,k); this.person(c,px,by+2+(1-z)*(i%5)*1.7*u-z*8*u,(q[3]===4?9:12.4+(i%5)*.5)*u*(1-.34*z),q[3],Math.sin(t*5.5*q[2]+q[4]),col,cl(k*9)*(1-cl((z-.45)/.55))); continue; }
    if(P.st==='gathering'||P.st==='praying'){ x=door+side*(.05+q[0]*.36)*W+Math.sin(t*.25+q[4])*3; if(P.st==='praying') a=.9; } else if(P.st==='arriving'){ x=side<0?lp(-12,door,pr):lp(W+12,door,pr); a=cl((1-pr)*9); bob=1; } else if(P.st==='leaving'){ x=side<0?lp(door,-12,pr):lp(door,W+12,pr); a=cl(pr*9); bob=1; } else { x=side<0?lp(-12,W+12,pr):lp(W+12,-12,pr); bob=1; }
    this.person(c,x,by+2+(i%5)*1.7*u,(q[3]===4?9:12.2+(i%5)*.55)*u,q[3],bob?Math.sin(t*5.5*q[2]+q[4]):0,col,a); } },
 /* the congregation moves together: standing, bowing, standing, prostrating, sitting, prostrating */
 pray(c,x,y,h,ph,col){ c.fillStyle=c.strokeStyle=col; c.lineCap='round'; const k=ph<.42?0:ph<.54?1:ph<.60?0:ph<.74?2:ph<.82?3:ph<.94?2:0, dot=(a,b)=>{ c.beginPath(); c.arc(x+a*h,y-b*h,h*.115,0,6.283); c.fill(); }, bar=(w,...q)=>{ c.lineWidth=h*w; c.beginPath(); c.moveTo(x+q[0]*h,y-q[1]*h); for(let i=2;i<q.length;i+=2) c.lineTo(x+q[i]*h,y-q[i+1]*h); c.stroke(); };
  if(k===0){ dot(0,.88); bar(.27,0,.62,0,.14); } else if(k===1){ dot(.44,.56); bar(.2,0,.12,0,.5); bar(.22,0,.52,.3,.54); } else if(k===2){ dot(.40,.12); bar(.17,-.34,.09,-.02,.09); bar(.22,-.04,.12,-.14,.40); bar(.25,-.12,.42,.22,.24); bar(.1,.24,.2,.27,.05); } else { dot(.02,.6); bar(.26,-.02,.4,-.04,.2); bar(.18,-.16,.09,.2,.09); } },
 person(c,x,y,h,kind,st,col,a){ c.globalAlpha=a; c.fillStyle=col; const w=h*.17; y+=Math.abs(st)*-.5; c.beginPath(); c.arc(x,y-h*.88,h*.115,0,6.283); c.fill(); if(kind===1||kind===3){ c.beginPath(); c.moveTo(x-w*.62,y-h*.80); c.quadraticCurveTo(x,y-h*1.02,x+w*.62,y-h*.80); c.lineTo(x+w*1.25,y); c.lineTo(x-w*1.25,y); c.fill(); } else { c.beginPath(); c.roundRect(x-w*.78,y-h*.76,w*1.56,h*.68,w*.5); c.fill(); c.fillRect(x-w*.55+st*w*.3,y-h*.12,w*.42,h*.12); c.fillRect(x+w*.13-st*w*.3,y-h*.12,w*.42,h*.12); if(kind===2) c.fillRect(x-h*.1,y-h*1.02,h*.2,h*.07); } c.globalAlpha=1; },
 weather(c,t,wx,wind,cov){ const {W,H,by,p}=this; if(wind>=18&&t){ c.strokeStyle=`rgba(255,255,255,${cl((wind-12)/90,.08,.3).toFixed(2)})`; c.lineWidth=1.1; c.lineCap='round'; for(let i=0;i<6;i++){ const L=36+wind*1.1, x=((t*(40+wind*2.4+i*11)+i*127)%(W+L*2))-L, y=by*(.5+i*.075); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+L*.5,y-4,x+L,y+1); c.stroke(); } } if(!wx) return; const n=this.dr.length;
  if(wx==='rain'||wx==='storm'||wx==='drizzle'){ const k=wx==='drizzle'?.45:wx==='storm'?1:.75, sl=.08+wind*.012, L=(wx==='drizzle'?9:17); c.strokeStyle=p.dark?'rgba(214,226,246,.42)':'rgba(255,255,255,.66)'; c.lineWidth=1.05; c.lineCap='round'; c.beginPath(); for(let i=0;i<n*k;i++){ const q=this.dr[i], y=((q[1]+t*.95*q[2])%1.08)*H*1.02-12, x=((((q[0]-y/H*sl*1.4)%1)+1)%1)*(W+30)-10; c.moveTo(x,y); c.lineTo(x-sl*L,y+L*q[2]); } c.stroke();
    c.strokeStyle='rgba(230,238,250,.35)'; c.lineWidth=.9; for(let i=0;i<14;i++){ const f=(t*1.3+i*.37)%1, x=((i*.618+Math.floor(t*1.3+i*.37)*.27)%1)*W; c.globalAlpha=(1-f)*.7; c.beginPath(); c.ellipse(x,by+6+(i%6)*5,1+f*7,.4+f*1.8,0,0,6.283); c.stroke(); } c.globalAlpha=1; }
  if(wx==='snow'){ c.fillStyle='rgba(255,255,255,.9)'; for(let i=0;i<n*.7;i++){ const q=this.dr[i], y=((q[1]+t*.06*q[2])%1)*H, x=(((q[0]+Math.sin(t*.5+i)*.02+t*wind*.0012)%1)+1)%1*W; c.beginPath(); c.arc(x,y,.8+q[2]*1.1,0,6.283); c.fill(); } }
  if(wx==='fog'||wx==='dust'){ const col=wx==='fog'?mix(p.hor,[236,236,232],.5*cl(lum(p.hor)*3)):mix(p.hor,[226,190,138],.5*cl(lum(p.hor)*3)); for(let i=0;i<4;i++){ const y=by*(.56+i*.14), h=by*.26, off=Math.sin(t*.07*(1+i*.3)+i*1.7)*W*.18; const g=c.createLinearGradient(0,y-h/2,0,y+h/2); g.addColorStop(0,css(col,0)); g.addColorStop(.5,css(col,.36)); g.addColorStop(1,css(col,0)); c.fillStyle=g; c.fillRect(off-W*.4,y-h/2,W*1.8,h); }
    if(wx==='dust'){ c.fillStyle=css([250,222,176],.5); for(let i=0;i<60;i++){ const q=this.dr[i]; c.fillRect((((q[0]+t*(.05+wind*.004)*q[2])%1)+1)%1*W,q[1]*by,1.4,1); } } } }
};
window.ENVSKY={palette,Scene,layer,load,css,hex,mix,lum,con,key};
})();
