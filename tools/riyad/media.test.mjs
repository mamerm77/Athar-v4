/* reels, videos, cards, pages and sharing: the same in-memory store the other tests use */
import { core, LIM } from '../../web/api/_core.js'; import { mem } from './mem.mjs'; import test from 'node:test'; import assert from 'node:assert/strict';
let T, n, S, C; const U = {};
const go = (u, a, q = {}) => (T += 1000, C.run({ a, ...q }, U[u] || null)), no = (p, code) => assert.rejects(p, e => (assert.equal(e.code, code, e.stack), true));
async function setup() { T = 1.8e12; n = 0; S = mem(); C = core(S, { admins: ['boss@x.com'], now: () => T, rid: () => (n++).toString(36).padStart(6, '0'), words: ['badword'] }); for (const k of ['ali', 'omar', 'sara', 'boss']) { U[k] = { uid: k, email: k + '@x.com', verified: true }; await go(k, 'profile', { name: k + ' x', handle: k + '_1', terms: true, age: true }); } }
const trust = k => S.up('people/' + k, { ok: 9 });
const MP4 = size => { const b = Buffer.alloc(size); b.write('ftypisom', 4, 'latin1'); for (let i = 12; i < size; i++) b[i] = i % 251; return b; };
async function upload(u, buf) { let vid = '', r; for (let i = 0; i * LIM.vch < buf.length; i++) r = await go(u, 'vup', { vid, n: i, size: buf.length, d: buf.subarray(i * LIM.vch, (i + 1) * LIM.vch).toString('base64') }), vid = r.vid; assert.ok(r.done); return vid; }

test('videos upload in pieces and play back by range', async () => { await setup(); await trust('ali'); const buf = MP4(LIM.vch * 2 + 1234), vid = await upload('ali', buf);
  await no(go('ali', 'vup', { n: 0, size: 100, d: Buffer.from('not a video at all').toString('base64') }), 'vid_bad');
  await no(go('ali', 'vup', { n: 0, size: LIM.vid + 1, d: buf.subarray(0, 100).toString('base64') }), 'vid_big');
  await no(C.video(vid, null), 'not_found'); /* not posted yet */
  const p = (await go('ali', 'post', { type: 'video', vid, dur: 40, text: 'درس' })).post; assert.equal(p.type, 'video'); assert.equal(p.vid, vid);
  const a = await C.video(vid, null, 'bytes=0-1'); assert.equal(a.body.length, 2); assert.ok(a.part); assert.equal(a.size, buf.length);
  const b = await C.video(vid, null, `bytes=${LIM.vch - 5}-${LIM.vch + 4}`); assert.deepEqual(Buffer.from(b.body), buf.subarray(LIM.vch - 5, LIM.vch + 5));
  const c = await C.video(vid, null, 'bytes=-10'); assert.deepEqual(Buffer.from(c.body), buf.subarray(buf.length - 10));
  const d = await C.video(vid, null, 'bytes=0-'); assert.equal(d.b, LIM.vch * 2 - 1); /* capped at two pieces */
  await no(C.video(vid, null, `bytes=${buf.length}-`), 'range');
  await no(go('ali', 'post', { type: 'video', vid }), 'vid_bad'); /* one post per video */ });

test('reels: length limit, their own lane, waiting until approved', async () => { await setup(); const vid = await upload('ali', MP4(5000));
  await no(go('ali', 'post', { type: 'reel', vid, dur: 90 }), 'vid_long');
  const r = await go('ali', 'post', { type: 'reel', vid, dur: 30, ar: 0.5625 }); assert.ok(r.waiting); assert.equal((await go(null, 'feed', { f: 'reels' })).posts.length, 0); await no(C.video(vid, null), 'not_found'); assert.ok(await C.video(vid, U.ali));
  await go('boss', 'decide', { qid: 'post_' + r.post.id, ok: true }); const f = await go(null, 'feed', { f: 'reels' }); assert.equal(f.posts.length, 1); assert.equal(f.posts[0].type, 'reel'); assert.ok((await C.video(vid, null)).pub);
  for (let i = 0; i < 3; i++) await go(['omar', 'sara', 'boss'][i], 'report', { k: 'post', id: r.post.id, why: 'abuse' }); assert.equal((await go(null, 'feed', { f: 'reels' })).posts.length, 0); await no(C.video(vid, null), 'not_found'); });

test('cards keep their template and are checked for words', async () => { await setup(); await trust('ali');
  const p = (await go('ali', 'post', { type: 'card', card: { tpl: 'ayah', tone: 'gold', t: 'آية', tx: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', ref: 'الشرح ٦' } })).post; assert.equal(p.card.tpl, 'ayah'); assert.equal(p.card.tone, 'gold');
  const q = (await go('ali', 'post', { type: 'card', card: { tpl: 'evil', tone: 'x', tx: 'hi' } })).post; assert.equal(q.card.tpl, 'plain'); assert.equal(q.card.tone, 'emerald');
  await no(go('ali', 'post', { type: 'card', card: { tx: '' } }), 'empty'); await no(go('ali', 'post', { type: 'card', card: { tx: 'a badword here' } }), 'words'); await no(go('ali', 'post', { type: 'image' }), 'empty'); });

test('pages: approval, following, posting as the page, open pages', async () => { await setup(); for (const k of ['ali', 'omar', 'sara']) await trust(k);
  await no(go('ali', 'newpage', { name: 'ab' }), 'empty'); const w = await go('ali', 'newpage', { name: 'Daily ayah', about: 'One ayah a day' }); assert.ok(w.waiting); const pid = w.page.pid;
  assert.equal((await go(null, 'pages')).all.length, 0); await no(go('omar', 'page', { pid }), 'not_found'); await no(go('ali', 'post', { pg: pid, text: 'x' }), 'not_found');
  await go('boss', 'decide', { qid: 'page_' + pid, ok: true }); assert.equal((await go(null, 'pages')).all.length, 1);
  const p = (await go('ali', 'post', { pg: pid, text: 'from the page' })).post; assert.ok(p.asPg); assert.equal(p.page.name, 'Daily ayah');
  assert.equal((await go(null, 'feed', { pg: pid })).posts.length, 1); assert.equal((await go(null, 'feed')).posts.length, 1); assert.equal((await go(null, 'user', { uid: 'ali' })).posts.length, 0); /* page posts do not show on the person */
  await no(go('omar', 'post', { pg: pid, text: 'mine' }), 'not_yours'); await go('ali', 'editpage', { pid, name: 'Daily ayah', about: '', open: true }); const o = (await go('omar', 'post', { pg: pid, text: 'shared on the page' })).post; assert.ok(!o.asPg); assert.equal((await go(null, 'feed', { pg: pid })).posts.length, 2);
  assert.ok((await go('sara', 'fan', { pid })).fan); assert.equal((await go('sara', 'page', { pid })).page.nf, 2); assert.ok((await go('sara', 'feed', { f: 'following' })).posts.some(x => x.id === p.id)); await no(go('ali', 'fan', { pid }), 'owner_stays');
  assert.ok((await go('sara', 'pages')).fan.some(x => x.pid === pid)); await go('sara', 'report', { k: 'page', id: pid, why: 'spam' }); assert.ok((await go('boss', 'queue')).items.some(x => x.k === 'page'));
  await no(go('omar', 'delpage', { pid }), 'not_yours'); await go('ali', 'delpage', { pid }); assert.equal((await go(null, 'feed')).posts.length, 0); assert.deepEqual([...S.M.keys()].filter(k => k.includes(pid) && !k.startsWith('reports/')), []); });

test('pages need a trusted member', async () => { await setup(); await no(go('ali', 'newpage', { name: 'Mine' }), 'not_trusted'); });

test('sharing a post to my feed or a page', async () => { await setup(); for (const k of ['ali', 'omar', 'sara']) await trust(k); const vid = await upload('ali', MP4(3000)); const r = (await go('ali', 'post', { type: 'reel', vid, dur: 12 })).post;
  const s = (await go('omar', 'post', { rp: r.id, text: 'watch this' })).post; assert.equal(s.orig.id, r.id); assert.equal(s.orig.type, 'reel'); assert.equal((await go('ali', 'thread', { id: r.id })).post.ns, 1);
  const s2 = (await go('sara', 'post', { rp: s.id })).post; assert.equal(s2.rp, r.id); /* a share of a share points to the first post */ assert.ok((await go('ali', 'notes')).notes.some(x => x.k === 'share'));
  const g = (await go('ali', 'newgroup', { name: 'Hidden circle', priv: true })).group.gid; await go('boss', 'decide', { qid: 'group_' + g, ok: true }); const gp = (await go('ali', 'post', { gid: g, text: 'inside' })).post; await no(go('ali', 'post', { rp: gp.id }), 'members_only');
  await go('omar', 'remove', { id: s.id }); assert.equal((await go('ali', 'thread', { id: r.id })).post.ns, 1);
  await go('ali', 'remove', { id: r.id }); const left = (await go('sara', 'thread', { id: s2.id })).post; assert.equal(left.orig, null); /* the share stays, the original shows as gone */ });

test('erase removes videos, pages and page follows', async () => { await setup(); for (const k of ['ali', 'omar']) await trust(k); const vid = await upload('ali', MP4(2000)); await upload('ali', MP4(1500)); /* one never posted */ await go('ali', 'post', { type: 'video', vid, dur: 3 }); const pid = (await go('boss', 'newpage', { name: 'Boss page' })).page.pid; await go('ali', 'fan', { pid }); const own = (await go('ali', 'newpage', { name: 'Ali page' })).page.pid;
  T += 1e6; await go('ali', 'erase', { sure: true }); const left = [...S.M.keys()].filter(k => k.includes('ali') || k.startsWith('vids/') || k.includes(own)); assert.deepEqual(left, []); assert.equal((await go('boss', 'page', { pid })).page.nf, 1); });
