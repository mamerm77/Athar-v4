/* The name and the picture of one public YouTube video or playlist, from YouTube's own oEmbed service.
   The phone asks ATHAR, not YouTube, so nothing about the person reaches YouTube until they press Play. Nothing is stored except the shared cache.
     GET /api/yt?k=yt:<video id>        -> { ok, t, by }
     GET /api/yt?k=pl:<playlist id>     -> the same for a series
     add &img=1                         -> the picture itself */
const RX = /^(yt:[\w-]{11}|pl:[\w-]{12,64})$/, HOST = /^https:\/\/i\.ytimg\.com\//, YEAR = 'public, max-age=2592000, s-maxage=2592000, stale-while-revalidate=2592000';
const ask = async (u, ms = 7000) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { return await fetch(u, { signal: c.signal }); } finally { clearTimeout(t); } };
const page = k => k[0] === 'y' ? 'https://www.youtube.com/watch?v=' + k.slice(3) : 'https://www.youtube.com/playlist?list=' + k.slice(3);
const about = async k => { const r = await ask('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(page(k))); return r.ok ? { ok: true, ...(await r.json()) } : { ok: false, status: r.status }; };
export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).end(); }
  const q = req.query || {}, k = String(q.k || '');
  /* preview only: check a proposed list in one go */
  if (q.ks && process.env.VERCEL_ENV !== 'production') { const L = String(q.ks).split(',').filter(x => RX.test(x)).slice(0, 60); res.setHeader('Cache-Control', 'no-store'); return res.status(200).json(await Promise.all(L.map(async x => { try { const a = await about(x); return [x, a.ok ? 1 : a.status, a.title || '', a.author_name || '', a.ok && x[0] === 'p' ? String(a.thumbnail_url || '') : '']; } catch (e) { return [x, -1]; } }))); }
  if (!RX.test(k)) return res.status(400).json({ ok: false });
  try {
    if (!q.img) { const a = await about(k), gone = [400, 401, 403, 404].includes(a.status); res.setHeader('Cache-Control', a.ok || gone ? YEAR : 'no-store'); return res.status(200).json(a.ok ? { ok: true, t: String(a.title || '').slice(0, 200), by: String(a.author_name || '').slice(0, 100) } : { ok: false, gone }); }
    /* the sharp 1280-wide picture first, then the smaller one every video has */
    let id = k[0] === 'y' ? k.slice(3) : ''; if (!id) { const a = await about(k), m = a.ok && HOST.test(String(a.thumbnail_url || '')) && /\/vi\/([\w-]{11})\//.exec(a.thumbnail_url); id = m ? m[1] : ''; }
    if (!id) { res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600'); return res.status(404).end(); }
    let r = await ask(`https://i.ytimg.com/vi/${id}/hq720.jpg`); if (!r.ok) r = await ask(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
    const ty = r.headers.get('content-type') || ''; if (!r.ok || !/^image\/(jpeg|webp|png)/.test(ty)) { res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600'); return res.status(404).end(); }
    const b = Buffer.from(await r.arrayBuffer()); if (b.length > 600000) return res.status(502).end();
    res.setHeader('Content-Type', ty); res.setHeader('Cache-Control', YEAR); return res.status(200).send(b);
  } catch (e) { res.setHeader('Cache-Control', 'no-store'); return res.status(502).json({ ok: false }); }
}
