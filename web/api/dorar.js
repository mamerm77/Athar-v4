/* Free: the hadith search that الدرر السنية offers to site owners (dorar.net/article/389). No key, no AI, no cost.
   Its results include weak and fabricated reports, so only those whose published verdict is authentic or good are passed on, always with that verdict and its source. Nothing is stored. */
const HITS = new Map(), MEM = new Map();
const limited = ip => { const now = Date.now(), h = (HITS.get(ip) || []).filter(t => now - t < 60e3); if (h.length >= 15) return true; h.push(now); HITS.set(ip, h); if (HITS.size > 5000) HITS.clear(); return false; };
const clean = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const bare = s => s.replace(/[\u064b-\u065f\u0670\u0640]/g, '');
export const good = v => { const b = bare(v).replace(/^[\s\[\(:"']+/, ''); return /^(إسناده\s+)?(صحيح|حسن)(\s|$|[\]\.،,)])/.test(b) && !/(ضعيف|موضوع|منكر|باطل|معلول|غير صحيح|ليس بصحيح|لا يصح|شاذ|مرسل|منقطع|غريب|لكن|إلا|دون|سوى)/.test(b); };
export const parse = html => { const out = []; const re = /<div class="hadith"[^>]*>([\s\S]*?)<\/div>\s*<div class="hadith-info"[^>]*>([\s\S]*?)<\/div>/g; let m; while ((m = re.exec(html))) { const info = clean(m[2]), f = (a, z) => { const i = info.indexOf(a); if (i < 0) return ''; let e = info.length; z.forEach(k => { const j = info.indexOf(k, i + a.length); if (j > 0 && j < e) e = j; }); return info.slice(i + a.length, e).replace(/^[\s:]+/, '').trim(); }; const K = ['الراوي', 'المحدث', 'المصدر', 'الصفحة أو الرقم', 'خلاصة حكم المحدث', 'التخريج'], g = k => f(k, K.filter(x => x !== k).concat(k === 'المحدث' ? [] : [])); let verdict = ''; const vi = info.lastIndexOf('خلاصة حكم المحدث'); if (vi >= 0) verdict = info.slice(vi + 'خلاصة حكم المحدث'.length).split('التخريج')[0].replace(/^[\s:]+/, '').trim(); const x = { text: clean(m[1]).replace(/^\d+\s*-\s*/, ''), narrator: g('الراوي'), scholar: f('المحدث', ['المصدر']), source: f('المصدر', ['الصفحة أو الرقم']), page: f('الصفحة أو الرقم', ['خلاصة حكم المحدث']), verdict }; if (x.text && x.source && good(verdict)) out.push(x); } return out.slice(0, 5); };
export default async function handler(req, res) {
  const send = (s, o) => { res.statusCode = s; res.setHeader('content-type', 'application/json; charset=utf-8'); res.setHeader('cache-control', 'no-store'); res.setHeader('x-content-type-options', 'nosniff'); res.end(JSON.stringify(o)); };
  try {
    if (req.method !== 'GET') return send(405, { error: 'bad_action' });
    const q = String(new URL(req.url, 'https://x').searchParams.get('q') || '').replace(/[\u0000-\u001f<>]/g, ' ').trim(); if (q.length < 3 || q.length > 80 || !/[\u0600-\u06ff]/.test(q)) return send(400, { error: 'bad_text' });
    if (limited(String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x')) return send(429, { error: 'busy' });
    const c = MEM.get(q); if (c && Date.now() - c.at < 864e5) return send(200, { items: c.items });
    const r = await fetch('https://dorar.net/dorar_api.json?skey=' + encodeURIComponent(q), { signal: AbortSignal.timeout(9000), headers: { accept: 'application/json', 'user-agent': 'ATHAR app (hadith search)' } }); if (!r.ok) { console.error('dorar', r.status); return send(502, { error: 'server' }); }
    const j = JSON.parse(await r.text()), items = parse(String((j.ahadith && j.ahadith.result) || '')); if (MEM.size > 300) MEM.clear(); MEM.set(q, { at: Date.now(), items }); return send(200, { items });
  } catch (e) { console.error('dorar', e && e.name); return send(502, { error: 'server' }); }
}
