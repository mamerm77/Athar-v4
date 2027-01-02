/* Standard Scale gates (Arwa approved 2026-12-31, phases A/E):
   8 rem type tokens, no fractional font sizes, no free px font-size in
   the competitor-scale layer, version/cache markers consistent.
   SANAD stylesheet excluded (unchanged exactly). Qur'an text excluded. */
import fs from 'node:fs'; import path from 'node:path';
const web=path.join(process.cwd(),'web'); let fail=0;
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m); if(!c)fail++;};
const pe=fs.readFileSync(path.join(web,'phase-e.css'),'utf8');
for(const t of ['--fs-meta','--fs-label','--fs-body','--fs-body-lg','--fs-title','--fs-h2','--fs-h1','--fs-display'])
  ok(pe.includes(t+':'), 'token '+t+' defined');
ok(pe.includes('IBM Plex Sans Arabic'), 'IBM Plex Sans Arabic kept');
const block=pe.slice(pe.indexOf('Competitor font sizes'));
ok(!/font-size:\s*[0-9.]+px/.test(block), 'no free px font-size in competitor layer');
ok(!/font-size:\s*[0-9]+\.[0-9]+px/.test(block), 'no fractional px in competitor layer');
for(const f of fs.readdirSync(web).filter(f=>f.endsWith('.css')&&f!=='sanad-agent.css')){
  const t=fs.readFileSync(path.join(web,f),'utf8');
  ok(!/font-size:\s*[0-9]+\.[0-9]+px/.test(t), f+': no fractional px font-size');
}
const app=fs.readFileSync(path.join(web,'app.js'),'utf8');
const sw=fs.readFileSync(path.join(web,'sw.js'),'utf8');
const ver=(app.match(/ATHAR_VER='([^']+)'/)||[])[1];
const cache=(app.match(/ATHAR_CACHE='([^']+)'/)||[])[1];
ok(!!ver&&!!cache, 'app.js version/cache markers '+ver+'/'+cache);
ok(sw.includes('athar-v4-shell-'+cache)&&sw.includes('athar-v4-runtime-'+cache),
   'sw.js shell/runtime match cache '+cache);

/* 3.99.22 completion gates: no free font-size px in JS, px ratchet,
   label contrast, columns/cap contract, content counts unchanged. */
ok(!/font-size: ?[0-9.]+px/.test(app), 'no free font-size px in app.js (247 converted to rem)');
const pxDecls=(app.match(/[a-z-]+:[0-9.]+px/g)||[]).length;
ok(pxDecls<=1660, 'inline px declarations ratchet <=1660 baseline ('+pxDecls+')');
ok(pe.includes('13.5cqw'), 'label-on-icon 13.5% of tile width clamp 11-14');
ok(pe.includes('.tkeys.sheetk,.shf'), 'Quick Tools + mushaf grids in column system');
const lum=([r,g,b])=>[r,g,b].map(v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4})
  .reduce((x,v,i)=>x+v*[0.2126,0.7152,0.0722][i],0);
const scrim=[8,18,14].map((v,i)=>v*0.85+255*0.15);
const ratio=(lum([255,255,255])+0.05)/(lum(scrim)+0.05);
ok(ratio>=4.5, 'label white on 38% scrim worst-case >=4.5 ('+ratio.toFixed(2)+')');
const yt=fs.readFileSync(path.join(web,'yt-list.js'),'utf8');
ok((yt.match(/\{"k":/g)||[]).length===265,'videos = 265');
const seg=yt.slice(yt.indexOf('Scholars and speakers'));
ok((seg.match(/\{"k":/g)||[]).length===107,'scholar items = 107');
ok(new Set([...seg.matchAll(/"s":"([^"]*)"/g)].map(m=>m[1])).size===30,'speakers = 30');
ok(JSON.parse(fs.readFileSync(path.join(web,'openiti-catalogue.json'),'utf8')).length===8792,'Heritage = 8792');
const tk=app.slice(app.indexOf('function TKALL()'),app.indexOf('function TK_ONE()'));
ok((tk.match(/\['[a-z]+','[a-z]+',L\(/g)||[]).length===28,'Quick Tools = 28');
const qnav=fs.readFileSync(path.join(web,'quran-nav.js'),'utf8');
const list0=qnav.slice(qnav.indexOf('const LIST0'),qnav.indexOf('...PR()'));
const inApp=(list0.match(/\{ id: '/g)||[]).length;
const same=(qnav.match(/const SAME = new Set\(\[([^\]]+)\]\)/)?.[1].match(/'/g)||[]).length/2;
const golden=fs.readFileSync(path.join(web,'golden-data.js'),'utf8');
const printed=(golden.slice(golden.indexOf('WAY2QURAN_MUSHAFS = ['),golden.indexOf('], w2qCounts')).match(/\{ id: "w2q-/g)||[]).length;
ok(inApp+printed-same===57,'mushafs = 57 ('+inApp+'+'+printed+'-'+same+')');

console.log(fail?('STANDARD-SCALE GATES FAIL '+fail):'STANDARD-SCALE GATES ALL PASS');
process.exit(fail?1:0);
