// Check 5: only the orchestrator writes .sdlc/, and the events log is append-only.

import { join, relative } from 'node:path';
import { newResult, git, gitShowJson, toPosix } from './common.mjs';

export function checkIdentity(ctx) {
  const r = newResult('identity');
  const allowed = (ctx.orchestratorIdentity || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const paths = [...new Set([ctx.sdlcDir, ctx.productSdlcDir].map((d) => toPosix(relative(ctx.root, d)) || '.sdlc'))];

  if (!ctx.base) {
    r.notes.push('No base commit given: the .sdlc/ author check runs on pull requests.');
  } else if (!allowed.length) {
    r.warnings.push('SDLC_ORCHESTRATOR_IDENTITY is not set, so the authors of .sdlc/ changes were not checked. Set it as a repository variable (the orchestrator\'s commit name or email).');
  } else {
    const log = git(ctx.root, ['log', '--format=%H%x09%an%x09%ae', `${ctx.base}..HEAD`, '--', ...paths], { allowFail: true }) || '';
    for (const line of log.split('\n').filter(Boolean)) {
      const [sha, name, email] = line.split('\t');
      if (!allowed.includes(name.toLowerCase()) && !allowed.includes(email.toLowerCase())) {
        r.errors.push(`Commit ${sha.slice(0, 7)} by ${name} <${email}> changes .sdlc/. Only the orchestrator's identity may write .sdlc/.`);
      }
    }
  }

  // The events log only grows.
  if (ctx.base) {
    const rel = toPosix(relative(ctx.root, join(ctx.productSdlcDir, 'events.json')));
    const before = gitShowJson(ctx.root, ctx.base, rel);
    const after = ctx.events || [];
    if (Array.isArray(before)) {
      const n = before.length;
      if (after.length < n) r.errors.push(`events.json lost ${n - after.length} event(s). The log is append-only: never edit or remove an entry.`);
      for (let i = 0; i < Math.min(n, after.length); i++) {
        if (JSON.stringify(before[i]) !== JSON.stringify(after[i])) {
          r.errors.push(`Event ${before[i].id} in events.json was edited. The log is append-only; a correction is a new event that supersedes it.`);
        }
      }
    }
  }
  for (const ev of ctx.events || []) {
    if (ev.type === 'unlock' && ev.actor?.kind !== 'human') {
      r.errors.push(`Unlock ${ev.id} is recorded as approved by "${ev.actor?.name}" (${ev.actor?.kind}). Only a person can approve an unlock, whatever the card's review tier.`);
    }
  }
  const seen = new Set();
  let last = 0;
  for (const ev of ctx.events || []) {
    if (seen.has(ev.id)) r.errors.push(`Event ID ${ev.id} appears twice in events.json.`);
    seen.add(ev.id);
    const num = Number((ev.id || '').slice(3));
    if (num <= last) r.errors.push(`Event ${ev.id} is out of order in events.json; IDs are sequential.`);
    last = num;
  }
  return r;
}
