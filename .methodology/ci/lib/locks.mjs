// Check 1: locked tests unchanged.
// Every file in the lock manifest must still have its approved hash. A locked
// file changes only through the unlock procedure, which a person approves and
// the orchestrator logs in events.json.

import { join, relative } from 'node:path';
import { existsSync } from 'node:fs';
import {
  newResult, readJson, hashFile, lockableTestFiles, gitShowJson, indexEvents,
  eventNumber, unlocksOfFile, toPosix,
} from './common.mjs';

export function checkLocks(ctx) {
  const r = newResult('locks');
  const lockPath = join(ctx.sdlcDir, 'test-lock.json');
  const lock = readJson(lockPath);
  if (!lock) {
    r.notes.push('No .sdlc/test-lock.json yet: nothing is locked. The orchestrator creates it in Prepare.');
    return r;
  }
  const events = ctx.events || [];
  const byId = indexEvents(events);
  const haveEvents = events.length > 0;

  const entries = [
    ...(lock.files || []).map((e) => ({ ...e, kind: 'test' })),
    ...(lock.enforcement_files || []).map((e) => ({ ...e, kind: 'enforcement' })),
  ];

  // 1. Every locked file is present and has its approved hash.
  for (const e of entries) {
    const abs = join(ctx.root, e.path);
    const what = e.kind === 'test' ? `Locked test ${e.path} (${(e.test_ids || []).join(', ')})` : `Locked enforcement file ${e.path}`;
    if (!existsSync(abs)) {
      r.errors.push(`${what} is missing. Deleting a locked file needs the unlock procedure: a person approves it, and the orchestrator removes it from the lock manifest first.`);
      continue;
    }
    const actual = hashFile(abs);
    if (actual !== e.hash) {
      r.errors.push(`${what} has changed since it was approved (locked by ${e.locked_by_card} at ${e.locked_at}). A locked file changes only through the unlock procedure, with a person's approval.`);
    }
  }

  // 2. Every lock entry is backed by a logged event, and no unlock has overtaken it.
  if (haveEvents) {
    for (const e of entries) {
      const ev = byId.get(e.locked_at);
      const ok = ev && (
        (ev.type === 'test-gate' && (ev.details?.locked_files || []).includes(e.path)) ||
        (e.kind === 'enforcement' && ev.type === 'acceptance' && (ev.details?.enforcement_files_locked || []).includes(e.path))
      );
      if (!ok) {
        r.errors.push(`Lock entry for ${e.path} cites ${e.locked_at}, but events.json has no ${e.kind === 'test' ? 'test gate' : 'Task 0 acceptance or test gate'} listing this file there.`);
      }
      const later = unlocksOfFile(events, e.path).filter((u) => eventNumber(u.id) > eventNumber(e.locked_at));
      if (later.length) {
        r.errors.push(`${e.path} was unlocked at ${later[later.length - 1].id} but its old lock entry (${e.locked_at}) is still in the manifest. The orchestrator removes the entry at the unlock and re-locks it at the next test gate.`);
      }
      if (e.relock_of) {
        const u = byId.get(e.relock_of);
        if (!u || u.type !== 'unlock' || !(u.details?.unlocks || []).some((x) => x.file === e.path)) {
          r.errors.push(`${e.path} says it re-locks after ${e.relock_of}, but that event is not an unlock of this file.`);
        } else if (eventNumber(e.relock_of) > eventNumber(e.locked_at)) {
          r.errors.push(`${e.path} is re-locked at ${e.locked_at}, which comes before its unlock ${e.relock_of}.`);
        }
      }
    }
  } else if (entries.length) {
    r.warnings.push('events.json not found, so lock entries could not be traced to their test gates.');
  }

  // 3. Test files in the locked folders that are not locked.
  const listed = new Set((lock.files || []).map((e) => e.path));
  const unlisted = lockableTestFiles(ctx.root).filter((p) => !listed.has(p));
  for (const p of unlisted) {
    const msg = `${p} is in a locked test folder but is not in the lock manifest. Tests are approved at the test gate and locked before code is written.`;
    if (ctx.strict) r.errors.push(msg);
    else r.warnings.push(msg);
  }

  // 4. Changes to the manifest since the base commit.
  if (ctx.base) {
    const rel = toPosix(relative(ctx.root, lockPath));
    const before = gitShowJson(ctx.root, ctx.base, rel);
    if (before) compareManifests(before, lock, events, r);
  }

  r.notes.push(`${(lock.files || []).length} locked test file(s) and ${(lock.enforcement_files || []).length} enforcement file(s) checked.`);
  return r;
}

function compareManifests(before, after, events, r) {
  const kinds = [['files', 'test'], ['enforcement_files', 'enforcement']];
  for (const [key, kind] of kinds) {
    const b = new Map((before[key] || []).map((e) => [e.path, e]));
    const a = new Map((after[key] || []).map((e) => [e.path, e]));
    for (const [path, old] of b) {
      const now = a.get(path);
      const unlocks = unlocksOfFile(events, path).filter((u) => eventNumber(u.id) > eventNumber(old.locked_at));
      if (!now) {
        if (!unlocks.length) {
          r.errors.push(`${path} was removed from the lock manifest with no logged unlock. Only a person's approved unlock (an unlock event in events.json) can remove a locked ${kind === 'test' ? 'test' : 'enforcement file'}.`);
        }
      } else if (now.hash !== old.hash) {
        if (!now.relock_of || !unlocks.some((u) => u.id === now.relock_of)) {
          r.errors.push(`The approved hash of ${path} was changed in the lock manifest without an unlock and re-approval. Hash changes are allowed only for a re-lock after a logged unlock.`);
        }
      }
    }
  }
}
