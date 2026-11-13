// Check 2: the pending registry holds only expected entries.
// A pending test is a locked test allowed to fail until the ID it waits for is
// delivered. Entries are added only at a logged test gate and removed only on
// acceptance of the owning card, an unlock, or a green nightly run.

import { join, relative } from 'node:path';
import {
  newResult, readJson, readText, gitShowJson, indexEvents, eventNumber,
  clearingEvents, readAnnotations, resolveOwner, toPosix,
} from './common.mjs';

export function checkPending(ctx) {
  const r = newResult('pending');
  const pendingPath = join(ctx.sdlcDir, 'pending.json');
  const pending = readJson(pendingPath);
  if (!pending) {
    r.notes.push('No .sdlc/pending.json yet: no tests are pending.');
    return r;
  }
  const lock = readJson(join(ctx.sdlcDir, 'test-lock.json')) || { files: [] };
  const events = ctx.events || [];
  const byId = indexEvents(events);
  const state = ctx.state;
  const lockByPath = new Map((lock.files || []).map((e) => [e.path, e]));
  const owners = [];

  for (const [id, e] of Object.entries(pending.entries || {})) {
    if (/^(TC|CH)-/.test(id)) {
      r.errors.push(`${id} is in the pending registry, but acceptance and characterization tests are never pending: they must pass at their own card's step 5.`);
      continue;
    }
    // The test is locked, at the same level, and the file holds this ID.
    const le = lockByPath.get(e.file);
    if (!le) {
      r.errors.push(`Pending entry ${id} points to ${e.file}, which is not in the lock manifest. Only approved, locked tests can be pending.`);
      continue;
    }
    if (!(le.test_ids || []).includes(id)) r.errors.push(`Pending entry ${id}: the lock entry for ${e.file} does not list ${id}.`);
    if (le.level !== e.level) r.errors.push(`Pending entry ${id} says level ${e.level}, but the lock manifest says ${le.level}.`);

    // The waits-for annotation in the test agrees with the entry.
    const text = readText(join(ctx.root, e.file));
    if (text !== null) {
      const ann = readAnnotations(text);
      const w = e.waits_for || {};
      const match = ann.waitsFor.some((a) => a.id === w.id && (a.release || null) === (w.release || null));
      if (!match) {
        r.errors.push(`Pending entry ${id} waits for ${w.id}${w.release ? ' release ' + w.release : ''}, but ${e.file} has no matching "@sdlc waits-for" annotation. Pending status comes from the annotation in the test.`);
      }
      if (ann.nightly !== !!e.nightly) {
        r.errors.push(`Pending entry ${id} has nightly=${!!e.nightly}, but ${e.file} ${ann.nightly ? 'is' : 'is not'} tagged "@sdlc nightly".`);
      }
    }

    // Added at a logged test gate, and not cleared since (no resurrection).
    if (events.length) {
      const reg = byId.get(e.registered_at);
      if (!reg || reg.type !== 'test-gate' || !(reg.details?.pending_registered || []).includes(id)) {
        r.errors.push(`Pending entry ${id} cites ${e.registered_at}, but events.json has no test gate registering ${id} there.`);
      }
      const cleared = clearingEvents(events, id).filter((ev) => eventNumber(ev.id) > eventNumber(e.registered_at));
      if (cleared.length) {
        r.errors.push(`Pending entry ${id} was cleared at ${cleared[cleared.length - 1].id} but is back in the registry. A merge must not bring back an entry cleared on the other side.`);
      }
    }

    // Owner, resolved now from cards not yet accepted.
    if (state) {
      const { card, claimants } = resolveOwner(e, state);
      if (claimants.length > 1) {
        r.errors.push(`Pending entry ${id} is claimed by more than one open card (${claimants.join(', ')}). Each CT-nn, NFR-nn and journey test has exactly one owning card.`);
      }
      owners.push(`${id}: ${card ? 'owned by ' + card : 'unassigned (no open card claims it)'}${e.nightly ? ', nightly' : ''}`);
    }
  }

  // Changes to the registry since the base commit.
  if (ctx.base) {
    const rel = toPosix(relative(ctx.root, pendingPath));
    const before = gitShowJson(ctx.root, ctx.base, rel);
    if (before) {
      for (const [id, old] of Object.entries(before.entries || {})) {
        const now = (pending.entries || {})[id];
        if (!now) {
          const ok = clearingEvents(events, id).some((ev) => eventNumber(ev.id) > eventNumber(old.registered_at));
          if (!ok) {
            r.errors.push(`Pending entry ${id} was removed without a logged reason. An entry is removed only when its owning card is accepted, a person approves an unlock, or a green nightly run clears it.`);
          }
        } else if (JSON.stringify(strip(now)) !== JSON.stringify(strip(old))) {
          const reReg = now.reregistered_from && byId.get(now.reregistered_from)?.type === 'unlock';
          if (!reReg) r.errors.push(`Pending entry ${id} was changed without an unlock and re-registration.`);
        }
      }
    }
  }

  if (owners.length) r.notes.push('Pending entries: ' + owners.join('; '));
  else r.notes.push('No tests are pending.');
  return r;
}

function strip(e) {
  const { last_seen_failing_run, ...rest } = e;
  return rest;
}
