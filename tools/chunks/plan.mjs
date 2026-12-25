import fs from 'fs';
const S=JSON.parse(fs.readFileSync('/tmp/dep.json')), src=fs.readFileSync('/home/claude/athar-v4/web/app.js','utf8');
const declBy={}; S.forEach(s=>s.decl.forEach(d=>declBy[d]=s.i));
const users={}; S.forEach(s=>s.refs.forEach(r=>{ const d=declBy[r]; if(d!==undefined&&d!==s.i){ (users[d]=users[d]||new Set()).add(s.i);} }));
const mention={}; S.forEach(s=>s.sref.forEach(r=>(mention[r]=mention[r]||new Set()).add(s.i)));
// also string mentions like SCREENS['x'] or SCREENS[r]
const CORE=new Set(process.argv[2].split(','));
const defs={}; S.filter(s=>s.scr).forEach(s=>(defs[s.scr]=defs[s.scr]||[]).push(s.i));
const res=[];
for(const [name,ids] of Object.entries(defs)){ if(CORE.has(name)) continue;
  const m=[...(mention[name]||[])]; const extra=m.filter(i=>!ids.includes(i));
  res.push({name,defs:ids.length,extra:extra.map(i=>S[i].line)}); }
res.filter(r=>r.defs>1||r.extra.length).forEach(r=>console.log('SKIP?',r.name,r.defs,r.extra.slice(0,6)));
console.log('clean',res.filter(r=>r.defs===1&&!r.extra.length).length,'of',res.length);
fs.writeFileSync('/tmp/clean.json',JSON.stringify(res.filter(r=>r.defs===1&&!r.extra.length).map(r=>r.name)));
