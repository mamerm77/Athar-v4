#!/usr/bin/env node
// Validates docs/gated-manifest.json against Brief 124 rules.
// Hard fails (exit 1) if any visible item lacks certified status OR
// (uncertified-draft-labelled + non-empty source + non-empty licence).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const MANIFEST_PATH = path.join(ROOT, 'docs', 'gated-manifest.json');
const REQ_FIELDS = ['id', 'type', 'source', 'licence', 'scholar_status', 'evidence_ref', 'visible'];

export function validateManifest(manifest, root = ROOT) {
  const errors = [];
  if (!manifest || !Array.isArray(manifest.items) || manifest.items.length === 0) {
    return { errors: ['Manifest must contain a non-empty items array'], summary: null };
  }
  const seen = new Set();
  const ncList = [];
  const unknownList = [];
  let visibleCert = 0, visibleDraft = 0, hidden = 0;

  for (const [idx, it] of manifest.items.entries()) {
    const tag = it && it.id ? it.id : `items[${idx}]`;
    for (const f of REQ_FIELDS) {
      if (!(f in it)) errors.push(`${tag}: missing required field "${f}"`);
    }
    if (typeof it.id !== 'string' || !it.id.trim()) errors.push(`${tag}: invalid id`);
    else if (seen.has(it.id)) errors.push(`${tag}: duplicate id`);
    else seen.add(it.id);

    if (typeof it.visible !== 'boolean') errors.push(`${tag}: "visible" must be boolean`);
    if (typeof it.evidence_ref === 'string' && it.evidence_ref.trim()) {
      const evPath = path.join(root, it.evidence_ref);
      if (!fs.existsSync(evPath)) errors.push(`${tag}: evidence_ref not found on disk: ${it.evidence_ref}`);
    }

    if (it.visible === true) {
      const isCert = it.scholar_status === 'certified';
      const isDraftOk = it.scholar_status === 'uncertified-draft-labelled'
        && typeof it.source === 'string' && it.source.trim().length > 0
        && typeof it.licence === 'string' && it.licence.trim().length > 0;
      if (!isCert && !isDraftOk) {
        errors.push(`${tag}: VISIBLE item violates gate (must be 'certified' OR 'uncertified-draft-labelled' with non-empty source + licence)`);
      } else if (isCert) visibleCert++;
      else visibleDraft++;
    } else {
      hidden++;
    }

    if (it.non_commercial || /CC BY-NC-SA/i.test(String(it.licence || ''))) ncList.push(it.id);
    if (it.unknown_terms || /no terms|states no licence|unverified|unassigned/i.test(String(it.licence || ''))) unknownList.push(it.id);
  }

  // Cross-check QIRAAT_DRAFTS_ENABLED and NOTICE.md warning
  const appPath = path.join(root, 'web', 'app.js');
  const noticePath = path.join(root, 'web', 'qiraat', 'NOTICE.md');
  if (fs.existsSync(appPath)) {
    const app = fs.readFileSync(appPath, 'utf8');
    const flag = app.match(/QIRAAT_DRAFTS_ENABLED\s*=\s*(true|false)/)?.[1];
    const anyQiraatVisible = manifest.items.some(x => x.visible && /^qiraat-|^mutoon-/.test(x.id));
    if (anyQiraatVisible && flag !== 'true') {
      errors.push(`Manifest has visible qira'at/mutoon items but QIRAAT_DRAFTS_ENABLED=${flag}`);
    }
  }
  if (fs.existsSync(noticePath)) {
    const notice = fs.readFileSync(noticePath, 'utf8');
    if (!/CC BY-NC-SA 4\.0/i.test(notice)) {
      errors.push('web/qiraat/NOTICE.md is missing the CC BY-NC-SA 4.0 warning');
    }
  }

  return {
    errors,
    summary: { total: manifest.items.length, visibleCert, visibleDraft, hidden, ncList, unknownList }
  };
}

if (process.argv.includes('--self-test')) {
  const bad = {
    items: [{
      id: 'bad-visible-item',
      type: 'riwayah',
      source: '',
      licence: '',
      scholar_status: 'gated',
      evidence_ref: 'web/qiraat/NOTICE.md',
      visible: true
    }]
  };
  const res = validateManifest(bad);
  if (res.errors.length === 0) {
    console.error('SELF-TEST FAILED: invalid visible item was NOT caught!');
    process.exit(1);
  }
  console.log('SELF-TEST PASS: caught invalid visible item ->', res.errors[0]);
  process.exit(0);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const { errors, summary } = validateManifest(manifest);
console.log(JSON.stringify({ ok: errors.length === 0, summary, errors }, null, 2));
if (errors.length > 0) process.exit(1);
