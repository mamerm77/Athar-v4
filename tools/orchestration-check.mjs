#!/usr/bin/env node
// ATHAR Brief 131 — Zero-dependency orchestration lock & branch guard.
// Checks:
//   1. Branch is NOT 'main' (or detached HEAD), unless --allow-main-readonly
//   2. Working tree is clean (unless no changes)
//   3. docs/orchestration-lock.json is valid and NOT HELD by another actor
//   4. Current HEAD is NOT behind origin/main
//
// Dry-run simulation flags (for safe testing without switching branches or editing state):
//   --allow-main-readonly
//   --actor <name>
//   --simulate-branch <name>
//   --simulate-dirty
//   --simulate-lock-holder <name>
//   --json

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..');
const LOCK_PATH = path.join(REPO_ROOT, 'docs', 'orchestration-lock.json');

function parseArgs(argv) {
  const opts = {
    allowMainReadonly: false,
    actor: process.env.ATHAR_ACTOR || null,
    simulateBranch: null,
    simulateDirty: false,
    simulateLockHolder: null,
    json: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--allow-main-readonly') opts.allowMainReadonly = true;
    else if (arg === '--simulate-dirty') opts.simulateDirty = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--actor' && i + 1 < argv.length) opts.actor = argv[++i];
    else if (arg === '--simulate-branch' && i + 1 < argv.length) opts.simulateBranch = argv[++i];
    else if (arg === '--simulate-lock-holder' && i + 1 < argv.length) opts.simulateLockHolder = argv[++i];
    else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node tools/orchestration-check.mjs [--allow-main-readonly] [--actor <name>] [--simulate-branch <name>] [--simulate-dirty] [--simulate-lock-holder <name>] [--json]');
      process.exit(0);
    } else {
      throw new Error(`Unknown or incomplete flag: ${arg}`);
    }
  }
  return opts;
}

function git(args) {
  return execFileSync('git', args, {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function inferActor(branch) {
  if (!branch) return 'unknown';
  if (branch.startsWith('antigravity/')) return 'antigravity';
  if (branch.startsWith('claude/')) return 'claude';
  if (branch.startsWith('ember/')) return 'mohammed-ember';
  if (branch.startsWith('qa/')) return 'muse-qa';
  return 'unknown';
}

function shortSha(sha) {
  return sha ? sha.slice(0, 7) : 'none';
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const failures = [];

  // 1. Gather git state
  const realBranch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  const effectiveBranch = opts.simulateBranch || realBranch;
  const branchSimulated = Boolean(opts.simulateBranch);
  const actor = (opts.actor || inferActor(effectiveBranch)).toLowerCase();

  let originMainSha = '';
  let mergeBaseSha = '';
  let ahead = 0;
  let behind = 0;
  try {
    originMainSha = git(['rev-parse', 'origin/main']);
    mergeBaseSha = git(['merge-base', 'origin/main', 'HEAD']);
    const counts = git(['rev-list', '--left-right', '--count', 'origin/main...HEAD']).split(/\s+/);
    behind = Number(counts[0] || 0);
    ahead = Number(counts[1] || 0);
  } catch (err) {
    failures.push(`Unable to compare HEAD against origin/main: ${err.message}`);
  }

  const porcelainLines = git(['status', '--porcelain'])
    .split(/\r?\n/)
    .filter(Boolean);
  const isDirty = opts.simulateDirty || porcelainLines.length > 0;
  const dirtyLabel = opts.simulateDirty
    ? `dirty (simulated${porcelainLines.length ? `, ${porcelainLines.length} real` : ''})`
    : porcelainLines.length > 0
      ? `dirty (${porcelainLines.length} entries)`
      : 'clean';

  // 2. Read & validate lock file
  let lock = null;
  let lockSummary = 'missing';
  if (!fs.existsSync(LOCK_PATH)) {
    failures.push(`Missing lock file: ${path.relative(REPO_ROOT, LOCK_PATH)}`);
  } else {
    try {
      lock = JSON.parse(fs.readFileSync(LOCK_PATH, 'utf8'));
      for (const req of ['status', 'owner', 'baseCommit']) {
        if (!(req in lock) || !lock[req]) {
          failures.push(`Lock file missing required field "${req}"`);
        }
      }
    } catch (err) {
      failures.push(`Invalid JSON in lock file: ${err.message}`);
    }
  }

  let effectiveStatus = lock?.status || 'UNKNOWN';
  let effectiveHolder = lock?.holder ? String(lock.holder) : null;
  let lockSimulated = false;
  if (opts.simulateLockHolder) {
    effectiveStatus = 'HELD';
    effectiveHolder = opts.simulateLockHolder;
    lockSimulated = true;
  }

  if (lock) {
    if (effectiveStatus === 'FREE') {
      const lastBrief = lock.lastCompleted?.brief ? ` (last brief: ${lock.lastCompleted.brief})` : '';
      lockSummary = `FREE${lastBrief}`;
    } else if (effectiveStatus === 'HELD') {
      const simTag = lockSimulated ? ' [simulated]' : '';
      const brTag = lock.branch && !lockSimulated ? ` on ${lock.branch}` : '';
      const briefTag = lock.brief && !lockSimulated ? ` (brief ${lock.brief})` : '';
      lockSummary = `HELD by ${effectiveHolder || 'unknown'}${brTag}${briefTag}${simTag}`;
    } else {
      lockSummary = `INVALID (${effectiveStatus})`;
      failures.push(`Invalid lock status "${effectiveStatus}" (expected "FREE" or "HELD")`);
    }
  }

  // 3. Enforce rules
  if (effectiveBranch === 'main' && !opts.allowMainReadonly) {
    failures.push('Direct work on branch "main" is forbidden (use a brief branch, or pass --allow-main-readonly for read-only checks).');
  } else if (effectiveBranch === 'HEAD' && !opts.allowMainReadonly) {
    failures.push('Detached HEAD is forbidden for writer runs (create/checkout a brief branch).');
  }

  if (isDirty) {
    failures.push(`Working tree is ${dirtyLabel}; commit or stash before continuing.`);
  }

  if (effectiveStatus === 'HELD') {
    const holderNorm = (effectiveHolder || '').toLowerCase();
    if (!holderNorm || holderNorm !== actor) {
      failures.push(`Lock is HELD by "${effectiveHolder || 'unknown'}", but actor is "${actor}". STOP and coordinate.`);
    } else if (!lockSimulated && lock?.branch && lock.branch !== effectiveBranch) {
      failures.push(`Lock branch mismatch: lock is held on "${lock.branch}", current branch is "${effectiveBranch}".`);
    }
  }

  if (behind > 0) {
    failures.push(`Branch is behind origin/main by ${behind} commit(s); run Sync-Before (git fetch origin) and reconcile without loss.`);
  }

  const ok = failures.length === 0;
  const result = {
    ok,
    branch: effectiveBranch,
    branchSimulated,
    actor,
    base: mergeBaseSha || originMainSha || null,
    originMain: originMainSha || null,
    ahead,
    behind,
    workingTree: dirtyLabel,
    lock: lockSummary,
    failures,
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`branch       : ${effectiveBranch}${branchSimulated ? ' (simulated)' : ''}`);
    console.log(`actor        : ${actor}`);
    console.log(`base         : ${shortSha(mergeBaseSha)} (${mergeBaseSha || 'none'}) | origin/main: ${shortSha(originMainSha)}`);
    console.log(`ahead/behind : +${ahead} / -${behind} vs origin/main`);
    console.log(`workingTree  : ${dirtyLabel}`);
    console.log(`lock         : ${lockSummary}`);
    console.log(`result       : ${ok ? 'PASS' : 'FAIL'}`);
    for (const f of failures) {
      console.log(`  - ${f}`);
    }
  }

  process.exit(ok ? 0 : 1);
}

try {
  main();
} catch (err) {
  console.error(`orchestration-check error: ${err.message}`);
  process.exit(1);
}
