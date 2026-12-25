/* ATHAR library worker: fetch, cache, decode and search library chunks off the main thread. */
const MEM={};
async function chunk(p){ if(MEM[p]) return MEM[p];
  let r=null, c=null; try{ if(self.caches){ c=await caches.open('athar-lib-v1'); r=await c.match(p); } }catch(e){}
  if(!r){ r=await fetch(p); if(!r.ok) throw new Error('HTTP '+r.status); try{ c&&await c.put(p,r.clone()); }catch(e){} }
  const j=await r.json(); const bin=Uint8Array.from(atob(j.b),x=>x.charCodeAt(0));
  const txt=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return MEM[p]=JSON.parse(txt); }
const strip=s=>String(s).replace(/[ً-ٰٟۖ-ۭـ‏‎]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
/* Brief 085/094: "phrase", -word (not), a | b (or), a AND b (and), wor* (wildcard). A plain query still matches as one phrase. */
function matcher(q){ q=String(q).replace(/\s+(أو|او)\s+/g,' OR ').replace(/(^|\s)(ليس|بدون|NOT)\s+(\S+)/gi,'$1-$3'); if(!/["*|]|(^|\s)-\S|\s(OR|AND)\s/i.test(q)){ const a=strip(q); return t=>t.includes(a); }
  const esc=x=>x.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'[^\\s]*');
  const alts=q.split(/\s\|\s|\sOR\s|\|/i).map(part=>(part.match(/-?"[^"]*"|\S+/g)||[]).filter(x=>!/^AND$/i.test(x)).map(x=>{ const no=x[0]==='-'; const w=strip((no?x.slice(1):x).replace(/"/g,'')).trim(); return w?{no,re:new RegExp(esc(w))}:null; }).filter(Boolean)).filter(a=>a.some(x=>!x.no));
  return t=>alts.some(a=>a.every(x=>x.re.test(t)!==x.no)); }
onmessage=async e=>{ const {id,op,p,col,n,q}=e.data;
  try{ if(op==='chunk') postMessage({id,ok:await chunk(p)});
    else if(op==='search'){ const cs=await Promise.all([...Array(n)].map((_,i)=>chunk(`lib/hd/${col}/${i}.json`))); const hit=matcher(q), out=[];
      cs.forEach(c=>Object.keys(c).forEach(k=>c[k].forEach(r=>{ if(hit(strip(r[1]))||hit(strip(r[2]))||String(r[0])===q) out.push([k,r]); }))); postMessage({id,ok:out}); } }
  catch(err){ postMessage({id,err:String(err)}); } };
