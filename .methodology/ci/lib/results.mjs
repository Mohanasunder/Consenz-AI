// Test results against the lock manifest and the pending registry.
// The project's test step writes JUnit XML (every test runner can) and is
// allowed to "fail", because pending tests are expected to fail. This check is
// the real gate: only pending tests may fail, and at a card's step 5 the tests
// that card owns must pass.

import { join } from 'node:path';
import { existsSync, statSync } from 'node:fs';
import {
  newResult, readJson, readText, walkFiles, TEST_ID, resolveOwner, readAnnotations,
} from './common.mjs';

/** Parse JUnit XML into per-test-ID results. Unit tests (no ID) are kept by name. */
export function parseJunit(xmlTexts) {
  const byId = new Map();
  const unnamedFailures = [];
  let count = 0;
  for (const xml of xmlTexts) {
    const re = /<testcase\b([^>]*?)(\/>|>([\s\S]*?)<\/testcase>)/g;
    let m;
    while ((m = re.exec(xml))) {
      count++;
      const attrs = m[1];
      const body = m[3] || '';
      const name = attr(attrs, 'name');
      const cls = attr(attrs, 'classname');
      const failed = /<(failure|error)\b/.test(body);
      const skipped = /<skipped\b/.test(body);
      const ids = new Set([...(`${cls} ${name}`.match(TEST_ID) || [])]);
      if (!ids.size) {
        if (failed) unnamedFailures.push(`${cls ? cls + ' › ' : ''}${name}`);
        continue;
      }
      for (const id of ids) {
        const cur = byId.get(id) || { passed: 0, failed: 0, skipped: 0 };
        if (failed) cur.failed++;
        else if (skipped) cur.skipped++;
        else cur.passed++;
        byId.set(id, cur);
      }
    }
  }
  return { byId, unnamedFailures, count };
}

function attr(attrs, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(attrs);
  return m ? decode(m[1]) : '';
}

function decode(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

export function readJunitPaths(paths) {
  const texts = [];
  for (const p of paths) {
    if (!existsSync(p)) continue;
    const files = statSync(p).isDirectory() ? walkFiles(p).filter((f) => f.endsWith('.xml')) : [p];
    for (const f of files) texts.push(readText(f));
  }
  return texts;
}

/** Nightly-tagged test IDs, read from the annotations in the locked files. */
export function nightlyIds(ctx, lock) {
  const ids = new Set();
  for (const e of lock.files || []) {
    const text = readText(join(ctx.root, e.path));
    if (text && readAnnotations(text).nightly) for (const id of e.test_ids || []) ids.add(id);
  }
  return ids;
}

export function checkResults(ctx) {
  const r = newResult('results');
  const texts = readJunitPaths(ctx.junit || []);
  if (!texts.length) {
    r.errors.push(`No JUnit results found at ${(ctx.junit || []).join(', ') || '(no --junit given)'}. Configure the test step to write JUnit XML there.`);
    return r;
  }
  const { byId, unnamedFailures, count } = parseJunit(texts);
  const lock = readJson(join(ctx.sdlcDir, 'test-lock.json')) || { files: [] };
  const pending = readJson(join(ctx.sdlcDir, 'pending.json')) || { entries: {} };
  const entries = pending.entries || {};
  const nightly = nightlyIds(ctx, lock);
  const card = ctx.card || null;
  const cardInfo = card ? (ctx.state?.cards || []).find((c) => c.card === card) : null;
  if (card && ctx.state && !cardInfo) r.errors.push(`${card} is not in state.json.`);

  for (const f of unnamedFailures) r.errors.push(`Test failed: ${f}. Only pending tests may fail.`);

  for (const [id, res] of byId) {
    if (!res.failed) continue;
    const e = entries[id];
    if (!e) {
      r.errors.push(`${id} failed and is not pending. Fix the code, not the test; a wrong locked test needs the unlock procedure.`);
      continue;
    }
    const owner = ctx.state ? resolveOwner(e, ctx.state).card : null;
    if (card && owner === card && !e.nightly) {
      r.errors.push(`${id} failed. It is pending, but ${card} owns it, so it must pass at this card's step 5 before the card can be accepted.`);
    } else {
      r.notes.push(`${id} failed as expected: pending, ${owner ? 'owned by ' + owner : 'unassigned'}.`);
    }
  }

  // Locked tests that did not run.
  const required = [];
  for (const e of lock.files || []) for (const id of e.test_ids || []) required.push(id);
  for (const id of required) {
    if (byId.has(id)) continue;
    if (nightly.has(id)) continue; // nightly tests run in the nightly job, not the per-card suite
    if (entries[id] && !(card && ctx.state && resolveOwner(entries[id], ctx.state).card === card)) continue;
    const msg = `Locked test ${id} did not appear in the test results. Each test's name must include its ID (for example "TC-014.1 ...").`;
    if (ctx.strict || card) r.errors.push(msg);
    else r.warnings.push(msg);
  }

  // Split layout: a feature's last card needs a green integration run on its branch.
  if (card && cardInfo && !ctx.inIntegration && needsIntegration(ctx, cardInfo)) {
    const runs = (ctx.events || []).filter((ev) => ev.type === 'integration-run' && ev.card === card && ev.details?.trigger === 'card');
    const last = runs[runs.length - 1];
    const head = ctx.head || null;
    const repo = cardInfo.repository;
    if (!last || last.details.result !== 'green') {
      r.errors.push(`${card} is the last card of ${cardInfo.feature} in the split layout, so step 5 needs a green integration run with its branch (events.json has ${last ? 'only a red one' : 'none'}).`);
    } else if (head && repo && last.details.commits?.[repo] && !head.startsWith(last.details.commits[repo]) && !last.details.commits[repo].startsWith(head)) {
      r.errors.push(`${card}: the last green integration run (${last.id}) tested ${repo} at ${last.details.commits[repo]}, not the current head ${head}. Run it again on this commit.`);
    } else {
      r.notes.push(`${card}: green integration run ${last.id} found.`);
    }
  }

  r.notes.push(`${count} test case(s) read; ${byId.size} test ID(s) found.`);
  return r;
}

function needsIntegration(ctx, cardInfo) {
  const repos = ctx.orchestration?.repositories || [];
  const split = repos.some((x) => x.role === 'code');
  return split && ['last', 'first-and-last'].includes(cardInfo.position_in_feature);
}

/** Nightly report: which nightly-tagged tests passed or failed, for the orchestrator to log. */
export function nightlyReport(ctx) {
  const r = newResult('nightly');
  const texts = readJunitPaths(ctx.junit || []);
  const lock = readJson(join(ctx.sdlcDir, 'test-lock.json')) || { files: [] };
  const nightly = nightlyIds(ctx, lock);
  const { byId } = parseJunit(texts);
  const passed = [];
  const failed = [];
  const missing = [];
  for (const id of [...nightly].sort()) {
    const res = byId.get(id);
    if (!res) missing.push(id);
    else if (res.failed) failed.push(id);
    else passed.push(id);
  }
  const result = failed.length || missing.length ? 'red' : 'green';
  r.report = { result, passed, failed, missing };
  if (result === 'red') r.errors.push(`Nightly run red: failed ${failed.join(', ') || 'none'}; did not run ${missing.join(', ') || 'none'}.`);
  r.notes.push(`Nightly run ${result}: ${passed.length} passed.`);
  return r;
}
