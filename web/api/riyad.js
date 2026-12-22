import { randomBytes } from 'node:crypto';
import { generateRegistrationOptions, verifyRegistrationResponse, generateAuthenticationOptions, verifyAuthenticationResponse } from '@simplewebauthn/server';
import { core, Bad } from './_core.js';
import { fire, auth } from './_fire.js';
const E = process.env, on = () => !!(E.FIREBASE_PROJECT_ID && E.FIREBASE_WEB_API_KEY && ((E.FIREBASE_CLIENT_EMAIL && E.FIREBASE_PRIVATE_KEY) || E.FIREBASE_AUTH_EMULATOR_HOST));
const list = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
let C, ST; export function use(store) { ST = store; C = null; }
const store = () => ST || (ST = fire());
const app = () => C || (C = core(store(), { admins: list(E.RIYAD_ADMINS).map(x => x.includes('@') ? x.toLowerCase() : x), words: list(E.RIYAD_WORDS), rid: () => randomBytes(6).toString('hex') }));
async function who(req) { const m = /^Bearer (.+)$/.exec(req.headers.authorization || ''); if (!m) return null; let t; try { t = await auth().verifyIdToken(m[1]); } catch { throw new Bad('sign_in', 401); } if (t.firebase && t.firebase.sign_in_provider === 'anonymous') return null; return { uid: t.uid, email: t.email, verified: t.email_verified === true, name: t.name || '', at: t.auth_time }; }
/* passkeys: Firebase has none of its own, so the check happens here and Firebase gets a signed token */
const origins = () => list(E.RIYAD_ORIGINS || 'https://athar-v4-main.vercel.app');
const site = req => { const o = req.headers.origin; if (!origins().includes(o)) throw new Bad('passkey_site', 403); return { origin: o, rp: new URL(o).hostname }; };
const chal = async (id, uid) => { const st = store(), k = 'challenges/' + String(id).replace(/[^a-f0-9]/g, '').slice(0, 40).padEnd(2, '0'), c = await st.get(k); if (c) await st.del(k); if (!c || c.uid !== uid || Date.now() - c.at > 300000) throw new Bad('passkey_old'); return c.c; };
const PK = {
  async pk_new(q, u, req) { if (!u) throw new Bad('sign_in', 401); const { rp } = site(req), st = store(), have = await st.list(`people/${u.uid}/keys`, { limit: 20 }), o = await generateRegistrationOptions({ rpName: 'ATHAR', rpID: rp, userName: u.email || u.name || 'ATHAR', userID: Buffer.from(u.uid), attestationType: 'none', excludeCredentials: have.map(x => ({ id: x._id })), authenticatorSelection: { residentKey: 'required', userVerification: 'required' } }), id = randomBytes(16).toString('hex'); await st.set('challenges/' + id, { c: o.challenge, uid: u.uid, at: Date.now() }); return { id, o }; },
  async pk_add(q, u, req) { if (!u) throw new Bad('sign_in', 401); const { rp, origin } = site(req), v = await verifyRegistrationResponse({ response: q.r, expectedChallenge: await chal(q.id, u.uid), expectedOrigin: origin, expectedRPID: rp, requireUserVerification: true }).catch(() => null); if (!v || !v.verified) throw new Bad('passkey_bad'); const c = v.registrationInfo.credential, st = store(); if (await st.get('passkeys/' + c.id)) throw new Bad('passkey_bad'); await st.set('passkeys/' + c.id, { uid: u.uid, pk: Buffer.from(c.publicKey).toString('base64'), n: c.counter, tr: c.transports || [], rp, at: Date.now() }); await st.set(`people/${u.uid}/keys/${c.id}`, { at: Date.now() }); return { ok: 1 }; },
  async pk_ask(q, u, req) { const { rp } = site(req), o = await generateAuthenticationOptions({ rpID: rp, userVerification: 'required' }), id = randomBytes(16).toString('hex'); await store().set('challenges/' + id, { c: o.challenge, uid: '', at: Date.now() }); return { id, o }; },
  async pk_in(q, u, req) { const { rp, origin } = site(req), st = store(), kid = String(q.r && q.r.id || ''); if (!/^[A-Za-z0-9_-]{8,1400}$/.test(kid)) throw new Bad('passkey_bad'); const k = await st.get('passkeys/' + kid), c = await chal(q.id, ''); if (!k) throw new Bad('passkey_unknown', 404); const v = await verifyAuthenticationResponse({ response: q.r, expectedChallenge: c, expectedOrigin: origin, expectedRPID: rp, requireUserVerification: true, credential: { id: kid, publicKey: new Uint8Array(Buffer.from(k.pk, 'base64')), counter: k.n, transports: k.tr } }).catch(() => null); if (!v || !v.verified) throw new Bad('passkey_bad', 401); await st.up('passkeys/' + kid, { n: v.authenticationInfo.newCounter }); return { token: await auth().createCustomToken(k.uid) }; },
  async pk_list(q, u) { if (!u) throw new Bad('sign_in', 401); return { n: (await store().list(`people/${u.uid}/keys`, { limit: 20 })).length }; }
};
export default async function handler(req, res) {
  const send = (s, o, h = {}) => { res.statusCode = s; for (const [k, v] of Object.entries({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type,range', 'access-control-allow-methods': 'GET,POST,OPTIONS', ...h })) res.setHeader(k, v); res.end(Buffer.isBuffer(o) ? o : JSON.stringify(o)); };
  try {
    if (req.method === 'OPTIONS') return send(204, Buffer.alloc(0));
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET' && !url.searchParams.get('img') && !url.searchParams.get('vid')) return send(200, on() ? { on: true, methods: list(E.RIYAD_METHODS || 'google,email,passkey'), config: { apiKey: E.FIREBASE_WEB_API_KEY, authDomain: E.FIREBASE_AUTH_DOMAIN || E.FIREBASE_PROJECT_ID + '.firebaseapp.com', projectId: E.FIREBASE_PROJECT_ID, ...(E.FIREBASE_APP_ID ? { appId: E.FIREBASE_APP_ID } : {}), ...(E.FIREBASE_AUTH_EMULATOR_HOST ? { emulator: E.FIREBASE_AUTH_EMULATOR_HOST } : {}) } } : { on: false });
    if (!on()) return send(503, { error: 'off' });
    if (req.method === 'GET' && url.searchParams.get('vid')) { const v = await app().video(url.searchParams.get('vid'), await who(req), req.headers.range); return send(v.part ? 206 : 200, Buffer.from(v.body), { 'content-type': v.type, 'accept-ranges': 'bytes', 'content-length': String(v.body.length), ...(v.part ? { 'content-range': `bytes ${v.a}-${v.b}/${v.size}` } : {}), 'cache-control': v.pub ? 'public, max-age=86400' : 'private, no-store', 'content-security-policy': "default-src 'none'", 'access-control-expose-headers': 'content-range,accept-ranges,content-length' }); }
    if (req.method === 'GET') { const m = await app().image(url.searchParams.get('img'), await who(req)); return send(200, m.body, { 'content-type': m.type, 'cache-control': m.pub ? 'public, max-age=86400' : 'private, no-store', 'content-security-policy': "default-src 'none'" }); }
    if (req.method !== 'POST') return send(405, { error: 'bad_action' });
    let q = req.body; if (q === undefined) { let s = ''; for await (const c of req) { s += c; if (s.length > 900000) throw new Bad('too_long', 413); } try { q = JSON.parse(s); } catch { throw new Bad('bad_action'); } } else if (typeof q === 'string') { try { q = JSON.parse(q); } catch { throw new Bad('bad_action'); } }
    const u = await who(req);
    if (q && typeof q.a === 'string' && Object.hasOwn(PK, q.a)) return send(200, await PK[q.a](q, u, req));
    if (q && q.a === 'erase') { if (!u) throw new Bad('sign_in', 401); if (Date.now() / 1000 - u.at > 900) throw new Bad('sign_in_again', 401); const r = await app().run(q, u); await auth().deleteUser(u.uid).catch(() => {}); return send(200, r); }
    return send(200, await app().run(q, u));
  } catch (e) { if (e instanceof Bad) return send(e.status, { error: e.code }); console.error('riyad', e && e.message); return send(500, { error: 'server' }); }
}
