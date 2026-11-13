// Check 4: the running record (state.json) matches the approved build plan (D18).
// At the Task Design gate the orchestrator copies each card's lane and
// dependencies from D18 into state.json. Only an approved D18 change may
// change them afterwards.

import { join, relative } from 'node:path';
import {
  newResult, readText, frontMatter, section, tables, col, gitShowJson, toPosix,
} from './common.mjs';

export const D18_PATH = 'docs/04-tasks/implementation-plan.md';

const stripParens = (s) => (s || '').replace(/\([^)]*\)/g, ' ');
const ids = (s, re) => [...new Set((s || '').match(re) || [])];
const TASKS = /TASK-(?:H-)?\d{3,}/g;
const LANES = /\bL\d+\b/g;

export function parseD18(md) {
  const fm = frontMatter(md);
  const cards = new Map();
  const t4 = tables(section(md, '## 4.'))[0];
  for (const row of t4?.rows || []) {
    const card = (col(row, 'card') || '').match(/TASK-(?:H-)?\d{3,}/)?.[0];
    if (!card) continue;
    const laneCell = (col(row, /^lane/) || '').trim();
    const lane = /^[—–-]|^$/.test(laneCell) ? null : (laneCell.match(/\bL\d+\b/) || [null])[0];
    const deps = ids(col(row, /^depend/), TASKS).filter((d) => d !== card);
    cards.set(card, { card, lane, dependencies: deps.sort() });
  }
  const lanes = new Map();
  const s7a = section(md, '### 7a') || '';
  const t7 = tables(s7a)[0];
  for (const row of t7?.rows || []) {
    const lane = (col(row, 'lane') || '').match(/\bL\d+\b/)?.[0];
    if (!lane) continue;
    const cardsCell = stripParens(col(row, 'cards'));
    const startsCell = stripParens(col(row, 'starts after'));
    lanes.set(lane, {
      lane,
      cards: ids(cardsCell, TASKS),
      starts_after: [...ids(startsCell, LANES), ...ids(startsCell, TASKS)].sort(),
      serial: /serial/i.test(col(row, 'lane') || ''),
    });
  }
  return { fm, cards, lanes };
}

export function checkState(ctx) {
  const r = newResult('state');
  const state = ctx.state;
  const md = readText(join(ctx.root, D18_PATH));
  if (!state) {
    r.notes.push('No .sdlc/state.json yet.');
    return r;
  }
  // Accepted cards stay accepted (checked whatever the phase).
  if (ctx.base) {
    const rel = toPosix(relative(ctx.root, join(ctx.productSdlcDir, 'state.json')));
    const before = gitShowJson(ctx.root, ctx.base, rel);
    if (before) {
      const now = new Map((state.cards || []).map((c) => [c.card, c]));
      for (const c of before.cards || []) {
        if (c.status !== 'accepted') continue;
        const n = now.get(c.card);
        if (!n) r.errors.push(`${c.card} was accepted but has been removed from state.json. Accepted cards are never removed or reopened; rework goes on a new card.`);
        else if (n.status !== 'accepted' && n.status !== 'deferred-built') r.errors.push(`${c.card} was accepted but is now "${n.status}". Accepted cards are never reopened; rework goes on a new card.`);
      }
    }
  }
  if (!md) {
    r.notes.push(`No ${D18_PATH} yet: the build plan is checked after Task Design.`);
    return r;
  }
  const d18 = parseD18(md);
  if (d18.fm.status !== 'approved') {
    r.notes.push(`D18 is "${d18.fm.status || 'draft'}": state.json is checked against it once it is approved.`);
    return r;
  }
  const release = d18.fm.release;
  const stateCards = new Map((state.cards || []).map((c) => [c.card, c]));

  // Each planned card is in state.json with the same lane and dependencies.
  for (const [id, planned] of d18.cards) {
    const s = stateCards.get(id);
    if (!planned.lane) {
      if (s && ['open', 'paused'].includes(s.status)) r.errors.push(`${id} has no lane in the approved D18 (withdrawn or deferred) but is open in state.json.`);
      continue;
    }
    if (!s) {
      r.errors.push(`${id} is in the approved D18 (lane ${planned.lane}) but not in state.json.`);
      continue;
    }
    if (s.lane !== planned.lane) r.errors.push(`${id} is in lane ${s.lane} in state.json but ${planned.lane} in the approved D18. Moving a card between lanes needs an approved D18 change.`);
    const sd = [...(s.dependencies || [])].sort().join(', ');
    const pd = planned.dependencies.join(', ');
    if (sd !== pd) r.errors.push(`${id} dependencies are [${sd}] in state.json but [${pd}] in the approved D18.`);
  }
  // No card runs that the plan does not have.
  for (const [id, s] of stateCards) {
    if (id.startsWith('TASK-H-')) continue; // hotfix cards are outside the release plan
    if (release && s.release && s.release !== release) continue;
    if (!d18.cards.has(id)) r.errors.push(`${id} is in state.json but not in the approved D18. Cards are added only through an approved Task Design change.`);
  }
  // Lanes: same cards in the same order, same start conditions.
  const stateLanes = new Map((state.lanes || []).map((l) => [l.lane, l]));
  for (const [id, planned] of d18.lanes) {
    const s = stateLanes.get(id);
    if (!s) {
      r.errors.push(`Lane ${id} is in the approved D18 but not in state.json.`);
      continue;
    }
    if ((s.cards || []).join(' → ') !== planned.cards.join(' → ')) {
      r.errors.push(`Lane ${id} runs ${(s.cards || []).join(' → ') || '(nothing)'} in state.json but ${planned.cards.join(' → ')} in the approved D18.`);
    }
    const sa = [...(s.starts_after || [])].flatMap((x) => [...ids(x, LANES), ...ids(x, TASKS)]).sort().join(', ');
    if (sa !== planned.starts_after.join(', ')) {
      r.errors.push(`Lane ${id} starts after [${sa}] in state.json but [${planned.starts_after.join(', ')}] in the approved D18.`);
    }
  }
  for (const id of stateLanes.keys()) {
    if (!d18.lanes.has(id)) r.errors.push(`Lane ${id} is in state.json but not in the approved D18.`);
  }
  r.notes.push(`state.json compared with D18 v${d18.fm.version || '?'} (${d18.cards.size} cards, ${d18.lanes.size} lanes).`);
  return r;
}
