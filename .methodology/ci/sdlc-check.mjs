#!/usr/bin/env node
// SDLC CI checks. Run from the repository root:
//
//   node .methodology/ci/sdlc-check.mjs [check] [options]
//
// Checks:
//   all        (default) identity, locks, pending, plan, state
//   locks      locked tests and enforcement files unchanged
//   pending    pending registry holds only expected entries
//   plan       D2 and .sdlc/orchestration.json agree
//   state      .sdlc/state.json matches the approved D18
//   identity   only the orchestrator writes .sdlc/; events.json is append-only
//   results    test results: only pending tests may fail (needs --junit)
//   nightly    nightly report for the orchestrator to log (needs --junit)
//   hash       print the lock hash of each file given (used by the orchestrator)
//   Several checks can be given as a comma list, e.g. locks,pending,plan,state
//
// Options:
//   --base <ref>          compare .sdlc/ changes with this commit (pull request base)
//   --junit <path>        JUnit XML file or folder (repeatable)
//   --card <TASK-nnn>     results: the card at step 5; its own pending tests must pass
//   --head <sha>          results: the commit being checked (split layout integration run)
//   --root <dir>          repository root (default: current folder)
//   --sdlc <dir>          folder with test-lock.json and pending.json (default: <root>/.sdlc)
//   --product-sdlc <dir>  folder with state.json, events.json, orchestration.json
//                         (default: same as --sdlc; in a split-layout code repository,
//                         the product repository's .sdlc)
//   --orchestrator-identity <names>  commit names/emails allowed to write .sdlc/
//                         (default: env SDLC_ORCHESTRATOR_IDENTITY)
//   --in-integration      results: running inside the integration pipeline itself
//   --strict              treat warnings as errors
//   --out <file>          nightly: write the report as JSON
//
// Exit code 0 when no check found an error, 1 otherwise, 2 on a usage error.

import { resolve, join } from 'node:path';
import { appendFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readJson, resolveBase, hashFile } from './lib/common.mjs';
import { checkLocks } from './lib/locks.mjs';
import { checkPending } from './lib/pending.mjs';
import { checkPlan } from './lib/plan.mjs';
import { checkState } from './lib/state.mjs';
import { checkIdentity } from './lib/identity.mjs';
import { checkResults, nightlyReport } from './lib/results.mjs';

const CHECKS = { identity: checkIdentity, locks: checkLocks, pending: checkPending, plan: checkPlan, state: checkState };

export function parseArgs(argv) {
  const opts = { junit: [], files: [] };
  let command = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`${a} needs a value`);
      return argv[++i];
    };
    switch (a) {
      case '--base': opts.base = next(); break;
      case '--junit': opts.junit.push(next()); break;
      case '--card': opts.card = next(); break;
      case '--head': opts.head = next(); break;
      case '--root': opts.root = next(); break;
      case '--sdlc': opts.sdlc = next(); break;
      case '--product-sdlc': opts.productSdlc = next(); break;
      case '--orchestrator-identity': opts.orchestratorIdentity = next(); break;
      case '--strict': opts.strict = true; break;
      case '--in-integration': opts.inIntegration = true; break;
      case '--out': opts.out = next(); break;
      case '-h': case '--help': opts.help = true; break;
      default:
        if (a.startsWith('--')) throw new Error(`Unknown option ${a}`);
        if (!command) command = a;
        else opts.files.push(a);
    }
  }
  return { command: command || 'all', opts };
}

export function buildContext(opts) {
  const root = resolve(opts.root || process.cwd());
  const sdlcDir = resolve(root, opts.sdlc || '.sdlc');
  const productSdlcDir = resolve(root, opts.productSdlc || opts.sdlc || '.sdlc');
  const events = readJson(join(productSdlcDir, 'events.json')) || [];
  return {
    root,
    sdlcDir,
    productSdlcDir,
    base: resolveBase(root, opts.base),
    strict: !!opts.strict,
    junit: (opts.junit || []).map((p) => resolve(root, p)),
    card: opts.card,
    head: opts.head,
    inIntegration: !!opts.inIntegration,
    orchestratorIdentity: opts.orchestratorIdentity ?? process.env.SDLC_ORCHESTRATOR_IDENTITY ?? '',
    events: Array.isArray(events) ? events : [],
    state: readJson(join(productSdlcDir, 'state.json')),
    orchestration: readJson(join(productSdlcDir, 'orchestration.json')),
  };
}

export function run(command, ctx) {
  if (command === 'all') return Object.values(CHECKS).map((fn) => fn(ctx));
  if (command.includes(',')) return command.split(',').flatMap((c) => run(c.trim(), ctx));
  if (CHECKS[command]) return [CHECKS[command](ctx)];
  if (command === 'results') return [checkResults(ctx)];
  if (command === 'nightly') return [nightlyReport(ctx)];
  throw new Error(`Unknown check "${command}"`);
}

function print(results, strict) {
  const gha = !!process.env.GITHUB_ACTIONS;
  let failed = false;
  const summary = [];
  for (const r of results) {
    const errors = strict ? [...r.errors, ...r.warnings] : r.errors;
    const warnings = strict ? [] : r.warnings;
    const status = errors.length ? 'FAIL' : 'PASS';
    if (errors.length) failed = true;
    console.log(`\n[${status}] ${r.check}`);
    for (const e of errors) console.log(gha ? `::error title=sdlc ${r.check}::${e}` : `  ✗ ${e}`);
    for (const w of warnings) console.log(gha ? `::warning title=sdlc ${r.check}::${w}` : `  ! ${w}`);
    for (const n of r.notes) console.log(`  · ${n}`);
    summary.push(`| ${r.check} | ${status === 'PASS' ? '✅ pass' : '❌ fail'} | ${errors.length} | ${warnings.length} |`);
  }
  if (gha && process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n### SDLC checks\n\n| Check | Result | Errors | Warnings |\n|---|---|---|---|\n${summary.join('\n')}\n`);
  }
  return failed;
}

async function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  const { command, opts } = parsed;
  if (opts.help) {
    console.log('Usage: node .methodology/ci/sdlc-check.mjs [all|locks|pending|plan|state|identity|results|nightly|hash] [options]\nSee the comment at the top of this file and .methodology/ci/README.md.');
    return;
  }
  if (command === 'hash') {
    for (const f of opts.files) console.log(`${hashFile(resolve(f))}  ${f}`);
    return;
  }
  let results;
  try {
    const ctx = buildContext(opts);
    results = run(command, ctx);
  } catch (e) {
    console.error(`sdlc-check: ${e.message}`);
    process.exit(2);
  }
  const failed = print(results, opts.strict);
  const report = results.find((r) => r.report)?.report;
  if (report && opts.out) writeFileSync(resolve(opts.out), JSON.stringify(report, null, 2) + '\n');
  if (report) console.log(JSON.stringify(report));
  process.exit(failed ? 1 : 0);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main();
