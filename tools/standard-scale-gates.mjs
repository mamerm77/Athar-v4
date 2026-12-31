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
console.log(fail?('STANDARD-SCALE GATES FAIL '+fail):'STANDARD-SCALE GATES ALL PASS');
process.exit(fail?1:0);
