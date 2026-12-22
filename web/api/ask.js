/* Ask ATHAR: AI-written answers with Qur'an references. OFF unless the owner sets, in Vercel's environment variables:
     ASK_ENABLED=1, AI_GATEWAY_API_KEY=<Vercel AI Gateway key>, ASK_MODEL=<model id from the AI Gateway model list>
   Optional: ASK_PER_HOUR (questions per address per hour, default 12), ASK_ORIGINS (comma list, default the ATHAR site).
   Questions are not stored. Each answer costs AI Gateway credit, so leave it off until you want to pay for it. */
const E = process.env;
const on = () => E.ASK_ENABLED === '1' && !!E.AI_GATEWAY_API_KEY && !!E.ASK_MODEL;
const HITS = new Map();
const limited = ip => { const now = Date.now(), max = Math.max(1, +E.ASK_PER_HOUR || 12), h = (HITS.get(ip) || []).filter(t => now - t < 3600e3); if (h.length >= max) { HITS.set(ip, h); return true; } h.push(now); HITS.set(ip, h); if (HITS.size > 5000) HITS.clear(); return false; };
const SYSTEM = `You answer questions from Muslims inside the ATHAR app.
Rules:
- Be brief and gentle: at most 180 words, plain text, no markdown.
- Ground what you say in the Qur'an and well-known authentic hadith. Name hadith collections when you mention a hadith. Never invent a quotation or a reference.
- You are not a mufti. Do not issue rulings (fatwa). If the question asks whether something is allowed, forbidden, obligatory or sinful, say that this needs a qualified scholar who knows the person's situation, then share relevant ayahs or general guidance only.
- Where scholars differ, say so briefly without taking a side.
- If the person seems at risk of harming themselves or others, tell them to contact someone they trust and their local emergency number now, and keep the rest short.
- Reply in the language the question is written in.
- After the answer, on its own last line, write REFS: followed by up to 6 Qur'an references you relied on, as surah:ayah separated by commas (for example REFS: 2:286, 94:5). Write REFS: with nothing after it if you used none.`;
export default async function handler(req, res) {
  const send = (s, o) => { res.statusCode = s; res.setHeader('content-type', 'application/json; charset=utf-8'); res.setHeader('cache-control', 'no-store'); res.setHeader('x-content-type-options', 'nosniff'); res.end(JSON.stringify(o)); };
  try {
    if (req.method === 'GET') return send(200, { on: on() });
    if (req.method !== 'POST') return send(405, { error: 'bad_action' });
    if (!on()) return send(503, { error: 'off' });
    const origins = String(E.ASK_ORIGINS || 'https://athar-v4-main.vercel.app').split(',').map(x => x.trim()).filter(Boolean), o = req.headers.origin;
    if (o && !origins.includes(o) && !/^capacitor:\/\/|^https?:\/\/localhost/.test(o)) return send(403, { error: 'origin' });
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
    if (limited(ip)) return send(429, { error: 'busy' });
    let q = req.body; if (q === undefined) { let s = ''; for await (const c of req) { s += c; if (s.length > 4000) return send(413, { error: 'too_long' }); } try { q = JSON.parse(s); } catch { return send(400, { error: 'bad_action' }); } } else if (typeof q === 'string') { try { q = JSON.parse(q); } catch { return send(400, { error: 'bad_action' }); } }
    const text = String((q && q.q) || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
    if (text.length < 3 || text.length > 500) return send(400, { error: 'bad_text' });
    const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', { method: 'POST', headers: { authorization: 'Bearer ' + E.AI_GATEWAY_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ model: E.ASK_MODEL, max_tokens: 600, temperature: 0.2, messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: text }] }), signal: AbortSignal.timeout(45000) });
    if (!r.ok) { console.error('ask gateway', r.status); return send(502, { error: 'server' }); }
    const j = await r.json(), out = String((((j.choices || [])[0] || {}).message || {}).content || '').trim();
    if (!out) return send(502, { error: 'server' });
    const m = out.match(/\n?\s*REFS:\s*([^\n]*)\s*$/i), answer = (m ? out.slice(0, m.index) : out).trim();
    const refs = m ? m[1].split(/[,،\s]+/).map(x => x.trim()).filter(x => /^\d{1,3}:\d{1,3}$/.test(x)).slice(0, 6) : [];
    return send(200, { answer, refs });
  } catch (e) { console.error('ask', e && e.message); return send(500, { error: 'server' }); }
}
