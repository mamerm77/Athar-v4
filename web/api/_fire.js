/* Firestore behind the same small store interface */
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue, FieldPath } from 'firebase-admin/firestore';
export function app() { if (getApps().length) return getApps()[0]; const pid = process.env.FIREBASE_PROJECT_ID; return initializeApp(process.env.FIREBASE_AUTH_EMULATOR_HOST ? { projectId: pid } : { credential: cert({ projectId: pid, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: String(process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n') }) }); }
export const auth = () => getAuth(app());
let S;
export function fire() { if (S) return S; const db = getFirestore(app()), d = p => db.doc('riyad/v1/' + p), c = p => db.collection('riyad/v1/' + p);
  return S = { inc: n => FieldValue.increment(n), async get(p) { const s = await d(p).get(); return s.exists ? s.data() : null; }, set: (p, x) => d(p).set(x), up: (p, x) => d(p).update(x), del: p => d(p).delete(),
    async list(col, { by, desc, after, limit = 50, prefix } = {}) { let q = c(col); if (prefix !== undefined) q = q.orderBy(FieldPath.documentId()).startAt(prefix).endAt(prefix + '\uf8ff'); if (by) { q = q.orderBy(by, desc ? 'desc' : 'asc'); if (after !== undefined) q = q.startAfter(after); } return (await q.limit(limit).get()).docs.map(x => ({ ...x.data(), _id: x.id })); },
    tx: f => db.runTransaction(async t => { await f({ async get(p) { const s = await t.get(d(p)); return s.exists ? s.data() : null; }, set: (p, x) => t.set(d(p), x), up: (p, x) => t.update(d(p), x), del: p => t.delete(d(p)) }); }) }; }
