// Test fixture: a throwaway git repository with .sdlc/ files, test files and
// an events log, so each scenario can act out the orchestrator's and the
// Builder's moves and then run the checks.

import { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { hashFile } from '../lib/common.mjs';
import { buildContext, run } from '../sdlc-check.mjs';

export const ORCH = { name: 'sdlc-orchestrator[bot]', email: 'orchestrator@example.com' };
export const BUILDER = { name: 'builder-agent', email: 'builder@example.com' };
const NOW = '2026-11-04T10:00:00Z';

export class Repo {
  constructor() {
    this.dir = mkdtempSync(join(tmpdir(), 'sdlc-ci-'));
    this.git('init', '-q', '-b', 'main');
    this.git('config', 'commit.gpgsign', 'false');
    this.git('config', 'core.autocrlf', 'false');
    this.events = [];
    this.lock = { schema_version: '1.0', hash_algorithm: 'sha256', files: [], enforcement_files: [], updated_at: NOW, updated_by: ORCH.name };
    this.pending = { schema_version: '1.0', entries: {}, updated_at: NOW, updated_by: ORCH.name };
    this.state = null;
  }

  cleanup() {
    rmSync(this.dir, { recursive: true, force: true });
  }

  git(...args) {
    return execFileSync('git', args, { cwd: this.dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  }

  write(rel, text) {
    const p = join(this.dir, rel);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, text);
    return this;
  }

  read(rel) {
    return readFileSync(join(this.dir, rel), 'utf8');
  }

  remove(rel) {
    rmSync(join(this.dir, rel), { force: true });
    return this;
  }

  json(rel, obj) {
    return this.write(rel, JSON.stringify(obj, null, 2) + '\n');
  }

  hash(rel) {
    return hashFile(join(this.dir, rel));
  }

  /** Write the in-memory .sdlc/ files to disk. */
  saveSdlc() {
    this.json('.sdlc/test-lock.json', this.lock);
    this.json('.sdlc/pending.json', this.pending);
    this.json('.sdlc/events.json', this.events);
    if (this.state) this.json('.sdlc/state.json', this.state);
    return this;
  }

  commit(msg, who = ORCH) {
    this.git('add', '-A');
    execFileSync('git', ['-c', `user.name=${who.name}`, '-c', `user.email=${who.email}`, 'commit', '-q', '--allow-empty', '-m', msg], { cwd: this.dir });
    return this.git('rev-parse', 'HEAD');
  }

  // ----- events -----

  ev(type, card, details, extra = {}) {
    const id = `EV-${String(this.events.length + 1).padStart(5, '0')}`;
    const actor = extra.actor || (type === 'nightly-run' || type === 'integration-run' ? { kind: 'ci', name: 'github-actions' } : type === 'merge' ? { kind: 'orchestrator', name: ORCH.name } : { kind: 'human', name: 'J. Rivera' });
    const { actor: _a, ...rest } = extra;
    this.events.push({ id, type, timestamp: NOW, actor, card, release: 'MVP', ...rest, details });
    return id;
  }

  testGate(card, files, pendingIds = [], pass = 1, approvals = []) {
    return this.ev('test-gate', card, { pass, approvals, locked_files: files, pending_registered: pendingIds });
  }

  unlock(card, unlocks) {
    return this.ev('unlock', card, { unlocks: unlocks.map((u) => ({ action: 'revise', reason: 'test wrong', ...u })) });
  }

  accept(card, cleared = [], extra = {}) {
    return this.ev('acceptance', card, { review_tier: 'medium', pending_cleared: cleared, route: 'person', ...extra });
  }

  nightly(result, cleared = []) {
    return this.ev('nightly-run', null, { result, environment: 'development', pending_cleared: cleared });
  }

  // ----- lock and pending -----

  lockFile(rel, ids, level, lockedAt, card, extra = {}) {
    this.lock.files = this.lock.files.filter((e) => e.path !== rel);
    this.lock.files.push({ path: rel, hash: this.hash(rel), level, test_ids: ids, locked_at: lockedAt, locked_by_card: card, approver: 'J. Rivera', approver_kind: 'human', ...extra });
    return this;
  }

  unlockFile(rel) {
    this.lock.files = this.lock.files.filter((e) => e.path !== rel);
    return this;
  }

  addPending(id, file, level, waitsFor, registeredAt, extra = {}) {
    this.pending.entries[id] = { level, file, waits_for: waitsFor, registered_at: registeredAt, nightly: false, ...extra };
    return this;
  }

  clearPending(id) {
    delete this.pending.entries[id];
    return this;
  }

  // ----- results -----

  junit(cases, rel = 'test-results/junit.xml') {
    const body = Object.entries(cases)
      .map(([name, outcome]) => outcome === 'fail'
        ? `  <testcase classname="suite" name="${name}"><failure message="failed"/></testcase>`
        : outcome === 'skip' ? `  <testcase classname="suite" name="${name}"><skipped/></testcase>` : `  <testcase classname="suite" name="${name}"/>`)
      .join('\n');
    return this.write(rel, `<?xml version="1.0"?>\n<testsuites><testsuite name="all">\n${body}\n</testsuite></testsuites>\n`);
  }

  // ----- running checks -----

  check(command, opts = {}) {
    const ctx = buildContext({ root: this.dir, orchestratorIdentity: ORCH.name, ...opts });
    return run(command, ctx);
  }
}

export function card(id, extra = {}) {
  return { card: id, release: 'MVP', status: 'open', kind: 'feature', lane: 'L1', dependencies: [], ...extra };
}

export function newState(cards, lanes = []) {
  return {
    schema_version: '1.0',
    project: 'fixture',
    current: { phase: 'build-and-verify', phase_number: 5, release: 'MVP', next_action: 'run lanes' },
    orchestration: { d2_version: '1.0', applied_at_phase: 'prepare', applied_on: '2026-11-01' },
    gates: [],
    cards,
    lanes,
    updated_at: NOW,
    updated_by: ORCH.name,
  };
}

export function errorsOf(results) {
  return results.flatMap((r) => r.errors);
}

export function notesOf(results) {
  return results.flatMap((r) => r.notes).join('\n');
}

export function assertPass(results, label = '') {
  const errs = errorsOf(results);
  assert.deepEqual(errs, [], `${label} expected no errors, got:\n- ${errs.join('\n- ')}`);
}

export function assertFail(results, pattern, label = '') {
  const errs = errorsOf(results);
  assert.ok(errs.some((e) => pattern.test(e)), `${label} expected an error matching ${pattern}, got:\n- ${errs.join('\n- ') || '(no errors)'}`);
}
