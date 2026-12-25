import * as acorn from 'acorn'; import * as walk from 'acorn-walk'; import fs from 'fs';
const src=fs.readFileSync('/home/claude/athar-v4/web/app.js','utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module'});
const S=ast.body.map((n,i)=>{ const decl=new Set(); 
  if(n.type==='VariableDeclaration') for(const d of n.declarations){ const add=p=>{ if(!p) return; if(p.type==='Identifier') decl.add(p.name); else if(p.type==='ObjectPattern') p.properties.forEach(q=>add(q.value||q.argument)); else if(p.type==='ArrayPattern') p.elements.forEach(add); else if(p.type==='AssignmentPattern') add(p.left); else if(p.type==='RestElement') add(p.argument); }; add(d.id); }
  if((n.type==='FunctionDeclaration'||n.type==='ClassDeclaration')&&n.id) decl.add(n.id.name);
  const refs=new Set();
  walk.fullAncestor(n,(node,st,anc)=>{ if(node.type!=='Identifier') return; const p=anc[anc.length-2];
    if(p&&p.type==='MemberExpression'&&p.property===node&&!p.computed) return;
    if(p&&(p.type==='Property'||p.type==='MethodDefinition'||p.type==='PropertyDefinition')&&p.key===node&&!p.computed&&!(p.shorthand)) return;
    refs.add(node.name); });
  let scr=null; if(n.type==='ExpressionStatement'&&n.expression.type==='AssignmentExpression'){ const l=n.expression.left; if(l.type==='MemberExpression'&&l.object.name==='SCREENS') scr=l.property.name||l.property.value; }
  // screen names referenced as SCREENS.x member
  const sref=new Set(); walk.full(n,node=>{ if(node.type==='MemberExpression'&&node.object.type==='Identifier'&&node.object.name==='SCREENS'&&!node.computed) sref.add(node.property.name); });
  return {i,start:n.start,end:n.end,size:n.end-n.start,decl:[...decl],refs:[...refs],scr,sref:[...sref],line:src.slice(0,n.start).split('\n').length};});
fs.writeFileSync('/tmp/dep.json',JSON.stringify(S));
const declBy={}; S.forEach(s=>s.decl.forEach(d=>declBy[d]=s.i));
const users={}; S.forEach(s=>s.refs.forEach(r=>{ if(declBy[r]!==undefined&&declBy[r]!==s.i){ (users[declBy[r]]=users[declBy[r]]||new Set()).add(s.i);} }));
// for each screen: closure of helper statements used only by it (iteratively)
const out=[];
for(const s of S.filter(x=>x.scr)){ const C=new Set([s.i]); let ch=true;
  while(ch){ ch=false; for(const t of S){ if(C.has(t.i)||!t.decl.length) continue; const u=users[t.i]; if(u&&u.size&&[...u].every(x=>C.has(x))){ // all users inside C, and someone in C uses it
        C.add(t.i); ch=true; } } }
  const size=[...C].reduce((a,i)=>a+S[i].size,0); out.push({scr:s.scr,n:C.size,size,line:s.line}); }
out.sort((a,b)=>b.size-a.size); out.slice(0,60).forEach(o=>console.log(o.size,o.n,o.scr,o.line));
// external SCREENS.x references (calls) outside def statement
const ext={}; S.forEach(s=>s.sref.forEach(r=>{ if(s.scr!==r) (ext[r]=ext[r]||[]).push(s.line); }));
fs.writeFileSync('/tmp/ext.json',JSON.stringify(ext));
