import * as acorn from 'acorn'; import * as walk from 'acorn-walk'; import fs from 'fs';
const WEB='/home/claude/athar-v4/web/';
const src=fs.readFileSync('/tmp/app.pre-chunk.js','utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module'});
const S=JSON.parse(fs.readFileSync('/tmp/dep.json'));
if(S.length!==ast.body.length) throw new Error('dep.json stale');
const EXT=new Set([...JSON.parse(fs.readFileSync('/tmp/extdefs.json')),'ryt','ryu','ryg','ryn','rych','rydm','rymod','rypg','ryr']);
const clean=new Set(JSON.parse(fs.readFileSync('/tmp/clean.json')).filter(n=>!EXT.has(n)));
const CORE=new Set('today,quran,reader,printed,prayers,adhkar,more,dhikr,tasbih,khatmah,qibla,athar,settings,tracker,salah,notfound,home,riyad,glib,place,onboard,welcome'.split(','));
const G={
 create:'studio,widgets,fonts,greet,gvideo,spread,dawah'.split(','),
 people:'profile,family,stream,boards,review,sanad,account,feedback,reports,privacy,legacy,gift,prayfor,letter'.split(','),
 plans:'gkhatmah,khplans,flow,atrace,qalign,hifzcomp,recall,tguide,ramadan,mosques,planner,goals,tinygoal,qada,qadasalah,fasting,nafl,rakah'.split(','),
 golden:'gtools,goldenOld,gdash,gcat,gbook,gw2q,gmedia,gplayer,galerts,gstats,gbadges,gkids,gsadaqa,golden,goldenr,gapp,gqmap,gaudio,greciter'.split(','),
 qtools:'majeed,tayiba,qullib,qtafsir,sinfo,qpage,qlex,fawasil,itafsir,qsearch,hifzstudio,wordbank,compare,roots,tajweed,root,topics,qaida,playlist,audio,find,notes,trace,mistakes'.split(','),
};
const used=new Set(Object.values(G).flat());
G.misc=[...clean].filter(n=>!used.has(n)&&!CORE.has(n));
for(const g in G) G[g]=G[g].filter(n=>clean.has(n)&&!CORE.has(n));
const defs={}; S.filter(s=>s.scr).forEach(s=>defs[s.scr]=s.i);
const declBy={}; S.forEach(s=>s.decl.forEach(d=>declBy[d]=s.i));
const users={}; S.forEach(s=>s.refs.forEach(r=>{ const d=declBy[r]; if(d!==undefined&&d!==s.i){ (users[d]=users[d]||new Set()).add(s.i);} }));
const owner={}; const plan={};
for(const [g,names] of Object.entries(G)){ const C=new Set(names.map(n=>defs[n])); let ch=true;
  while(ch){ ch=false; for(const t of S){ if(C.has(t.i)||owner[t.i]||!t.decl.length) continue; const u=users[t.i]; if(u&&u.size&&[...u].every(x=>C.has(x))){ C.add(t.i); ch=true; } } }
  for(const i of C){ if(owner[i]) throw new Error('dup '+i); owner[i]=g; } plan[g]=[...C].sort((a,b)=>a-b); }
// top-level binding kinds in app.js
const kind={};
for(const n of ast.body){ if(n.type==='VariableDeclaration') S[ast.body.indexOf(n)].decl.forEach(d=>kind[d]=n.kind);
  if(n.type==='FunctionDeclaration') kind[n.id.name]='function'; if(n.type==='ClassDeclaration') kind[n.id.name]='class';
  if(n.type==='ImportDeclaration') n.specifiers.forEach(sp=>kind[sp.local.name]='import'); }
// AX names: referenced by any chunk stmt, declared at top level outside chunks
const ax=new Set();
for(const g in plan) for(const i of plan[g]) for(const r of S[i].refs){ if(kind[r]&&(declBy[r]===undefined||!owner[declBy[r]])) ax.add(r); }
// guard: nothing outside chunks references a chunk-declared name
for(const s of S){ if(owner[s.i]) continue; for(const r of s.refs){ const d=declBy[r]; if(d!==undefined&&owner[d]) throw new Error(`outside ${s.line} uses ${r} from ${owner[d]}`); } }
// build new app.js
const FILE=g=>`chunk-${g}.js`;
let out='', pos=0;
ast.body.forEach((n,i)=>{ if(!owner[i]) return; out+=src.slice(pos,n.start); const s=S[i];
  out+= s.scr?`SCREENS[${JSON.stringify(s.scr)}]=lazyScreen(${JSON.stringify(FILE(owner[i]))},${JSON.stringify(s.scr)});`:''; pos=n.end; });
out+=src.slice(pos);
const axs=[...ax].sort().map(k=>{ const g=`()=>${k}`; const st=(kind[k]==='let'||kind[k]==='var'||kind[k]==='function')?`,v=>{${k}=v;}`:''; return `d(${JSON.stringify(k)},${g}${st});`; }).join('');
out+=`
/* 3.39.45: rarely used screens live in chunk-*.js and load the first time they open. Their code reads the app's shared names through this table. */
window.__AX=(()=>{ const o=Object.create(null), d=(k,g,s)=>Object.defineProperty(o,k,{get:g,set:s}); ${axs} return o; })();
`;
// lazy helpers near top: insert after the XL line
const helper=`
/* 3.39.45: screens that load on first open (see chunk-*.js) */
const _CHUNKS={};
function loadChunk(f){ return _CHUNKS[f]||(_CHUNKS[f]=new Promise((res,rej)=>{ const sc=document.createElement('script'); sc.src=f; sc.onload=()=>res(); sc.onerror=()=>{ delete _CHUNKS[f]; sc.remove(); rej(new Error('chunk '+f)); }; document.head.appendChild(sc); })); }
function lazyScreen(f,name){ const stub=(el,p)=>{ el.innerHTML='<div class="scr"><p class="note" style="text-align:center;margin-top:30vh" role="status">'+L('جارٍ التحميل…','Loading…')+'</p></div>';
  loadChunk(f).then(()=>{ if(SCREENS[name]!==stub&&cur.r===name&&el.isConnected) render(); }).catch(()=>{ if(!el.isConnected) return; el.innerHTML='<div class="scr"><p class="note" style="text-align:center;margin-top:30vh">'+L('تعذّر فتح هذه الصفحة. تحقّق من الاتصال وحاول مرة أخرى.','This page couldn’t open. Check your connection and try again.')+'</p><p style="text-align:center"><button class="btn" data-chunk-retry>'+L('حاول مرة أخرى','Try again')+'</button></p></div>'; const b=el.querySelector('[data-chunk-retry]'); if(b) b.onclick=()=>render(); }); };
  stub.__lazy=f; return stub; }
`;
const anchor='const XL=window.__XL_PACK||{ur:{},id:{}};';
if(!out.includes(anchor)) throw new Error('anchor'); out=out.replace(anchor,anchor+helper);
fs.writeFileSync(WEB+'app.js',out);
for(const g in plan){ const body=plan[g].map(i=>src.slice(ast.body[i].start,ast.body[i].end)).join('\n');
  const head=`/* ATHAR ${g} screens (${G[g].join(', ')}). Split out of app.js in 3.39.45 so they load only when first opened.
   The code is unchanged; it reads the app's shared names (S, L, render, ...) through window.__AX. */\n`;
  fs.writeFileSync(WEB+FILE(g), head+'with(window.__AX){(function(){"use strict";\n'+body+'\n})();}\n');
  console.log(g,G[g].length,'screens',plan[g].length,'stmts',Buffer.byteLength(body),'bytes'); }
console.log('ax names',ax.size,'app.js',Buffer.byteLength(out));
fs.writeFileSync('/tmp/chunks.json',JSON.stringify(Object.keys(plan).map(FILE)));
