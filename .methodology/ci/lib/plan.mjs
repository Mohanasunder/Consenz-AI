// Check 3: the orchestration plan (D2) and its machine copy agree.
// The orchestrator runs from .sdlc/orchestration.json. This check makes sure
// that copy still says what the person approved in D2.

import { join } from 'node:path';
import {
  newResult, readText, readJson, frontMatter, section, tables, col, isPlaceholder,
} from './common.mjs';

export const D2_PATH = 'docs/00-prepare/orchestration-plan.md';
export const D1_PATH = 'docs/00-prepare/engagement-setup.md';

const FOCUS = ['challenger', 'testability', 'coverage', 'security'];

export function phaseKey(label) {
  const l = (label || '').toLowerCase();
  if (/task design/.test(l)) return 'tasks';
  if (/prepare/.test(l)) return 'prepare';
  if (/baseline/.test(l)) return 'baseline';
  if (/discover/.test(l)) return 'discover';
  if (/requirements/.test(l)) return 'requirements';
  if (/design/.test(l)) return 'design';
  if (/build/.test(l)) return 'build';
  if (/validate/.test(l)) return 'validate';
  if (/release/.test(l)) return 'release';
  return null;
}

export function roleKey(label) {
  const l = (label || '').toLowerCase();
  if (/impact analy/.test(l)) return 'change-impact-analyzer';
  if (/orchestrator/.test(l)) return 'orchestrator';
  if (/task design/.test(l)) return 'task-design';
  if (/reviewer/.test(l)) return 'reviewer';
  if (/security specialist/.test(l) && !/^design/.test(l)) return 'security-specialist';
  if (/builder/.test(l)) return 'builder';
  if (/validation/.test(l)) return 'validation';
  if (/release/.test(l)) return 'release';
  if (/discovery/.test(l)) return 'discovery';
  if (/requirements/.test(l)) return 'requirements';
  if (/design/.test(l)) return 'design';
  return null;
}

function firstInt(cell) {
  const m = /\d+/.exec(cell || '');
  return m ? Number(m[0]) : null;
}

function token(cell) {
  return (cell || '').replace(/`/g, '').trim().split(/[\s(;,]/)[0].toLowerCase();
}

export function checkPlan(ctx) {
  const r = newResult('plan');
  const json = ctx.orchestration;
  const md = readText(join(ctx.root, D2_PATH));
  if (!json) {
    r.notes.push('No .sdlc/orchestration.json yet: the orchestrator creates it in Prepare.');
    return r;
  }
  if (!md) {
    r.errors.push(`.sdlc/orchestration.json exists but ${D2_PATH} (D2) is missing.`);
    return r;
  }
  const fm = frontMatter(md);
  const say = (msg) => r.errors.push(`D2 and orchestration.json disagree: ${msg}`);

  // Version.
  if (String(fm.version || '') !== String(json.d2_version || '')) {
    say(`D2 is version ${fm.version || '(none)'} but orchestration.json has d2_version ${json.d2_version}. Regenerate the JSON from the approved D2.`);
  }
  if (fm.status && fm.status !== 'approved') {
    r.warnings.push(`D2 status is "${fm.status}". The orchestrator runs only from an approved D2.`);
  }

  // §2 Agent roster.
  const roster = tables(section(md, '## 2.'))[0];
  const seen = new Map(); // phase -> Set(role)
  if (!roster) say('D2 §2 (agent roster) has no table.');
  else {
    for (const row of roster.rows) {
      const phase = phaseKey(col(row, 'phase'));
      const role = roleKey(col(row, 'agent'));
      const model = col(row, 'model');
      if (!role || isPlaceholder(model) || isPlaceholder(col(row, 'agent'))) continue;
      if (role === 'change-impact-analyzer') {
        if (token(model) !== String(json.change_impact_analyzer?.model || '').toLowerCase()) {
          say(`Change Impact Analyzer model is ${token(model)} in D2 but ${json.change_impact_analyzer?.model} in the JSON.`);
        }
        continue;
      }
      if (!phase) continue;
      const jp = json.phases?.[phase];
      if (!seen.has(phase)) seen.set(phase, new Set());
      seen.get(phase).add(role);
      const ja = (jp?.agents || []).find((a) => a.role === role);
      if (!ja) {
        say(`D2 lists the ${role} agent in ${phase}, but the JSON does not.`);
        continue;
      }
      if (token(model) !== String(ja.model).toLowerCase()) say(`${phase} ${role}: model ${token(model)} in D2, ${ja.model} in the JSON.`);
      const mode = col(row, 'mode');
      if (!isPlaceholder(mode) && ja.mode && !mode.toLowerCase().includes(ja.mode)) say(`${phase} ${role}: mode "${mode}" in D2, ${ja.mode} in the JSON.`);
      const per = col(row, 'per');
      if (!isPlaceholder(per) && ja.per && token(per) !== ja.per) say(`${phase} ${role}: per ${token(per)} in D2, ${ja.per} in the JSON.`);
    }
    for (const [phase, jp] of Object.entries(json.phases || {})) {
      for (const a of jp?.agents || []) {
        if (!seen.get(phase)?.has(a.role)) say(`the JSON runs the ${a.role} agent in ${phase}, but D2 §2 does not list it.`);
      }
    }
  }

  // §3 Review per phase.
  const review = tables(section(md, '## 3.'))[0];
  if (!review) say('D2 §3 (review per phase) has no table.');
  else {
    for (const row of review.rows) {
      const phase = phaseKey(col(row, 'phase'));
      const jp = phase && json.phases?.[phase];
      const focusCell = col(row, 'review focus') || '';
      if (!jp || isPlaceholder(focusCell)) continue;
      const isCardRow = /card review/i.test(col(row, 'phase'));
      const focus = FOCUS.filter((f) => new RegExp(`\\b${f}\\b`, 'i').test(focusCell.split(/;/)[0]));
      if (focus.length && !isCardRow) {
        const want = [...(jp.review_focus || [])].sort().join(', ');
        if (focus.sort().join(', ') !== want) say(`${phase} review focus is "${focus.join(', ')}" in D2, "${want}" in the JSON.`);
      }
      const rm = col(row, 'reviewer');
      if (!isPlaceholder(rm) && jp.reviewer_model && token(rm) !== String(jp.reviewer_model).toLowerCase()) {
        say(`${phase} reviewer model is ${token(rm)} in D2, ${jp.reviewer_model} in the JSON.`);
      }
      const rounds = firstInt(col(row, 'max review rounds'));
      if (rounds !== null && jp.max_review_rounds !== undefined && rounds !== jp.max_review_rounds) {
        say(`${phase} max review rounds is ${rounds} in D2, ${jp.max_review_rounds} in the JSON.`);
      }
    }
  }

  // §4 Limits.
  const limits = tables(section(md, '## 4.'))[0];
  if (limits) {
    for (const row of limits.rows) {
      const label = (col(row, 'limit') || '').toLowerCase();
      const value = col(row, 'value');
      let key = null;
      if (label.startsWith('session limit')) key = 'session_limit';
      else if (/lane/.test(label)) key = 'lane_limit';
      else if (/review-queue|review queue/.test(label)) key = 'review_queue_limit';
      if (!key || isPlaceholder(value)) continue;
      if (key === 'lane_limit' && /same as session limit/i.test(value)) {
        if (json.lane_limit !== undefined && json.lane_limit !== json.session_limit) say(`lane limit is "same as session limit" in D2, ${json.lane_limit} in the JSON.`);
        continue;
      }
      const n = firstInt(value);
      if (n !== null && json[key] !== n) say(`${key} is ${n} in D2, ${json[key]} in the JSON.`);
    }
  }

  // §5 Low-risk acceptance option.
  const s5 = section(md, '## 5.') || '';
  for (const t of tables(s5)) {
    for (const row of t.rows) {
      const label = (row._cells[0] || '').toLowerCase();
      if (!(label === 'option' || label.startsWith('low-risk acceptance'))) continue;
      const cell = row._cells[1] || '';
      if (isPlaceholder(cell)) continue;
      const mode = lowRiskMode(cell);
      const want = json.low_risk_acceptance?.mode || 'none';
      if (mode && mode !== want) say(`low-risk acceptance is "${mode}" in D2, "${want}" in the JSON.`);
    }
  }

  // Repositories: every repository in the JSON is in D1 §3.2.
  const d1 = readText(join(ctx.root, D1_PATH));
  const repos = json.repositories || [];
  if (d1) {
    const s32 = section(d1, '### 3.2') || '';
    for (const repo of repos) {
      if (!new RegExp(`\\b${repo.id}\\b`).test(s32)) say(`repository "${repo.id}" is in the JSON but not in D1 §3.2.`);
    }
  }

  r.notes.push(`D2 v${fm.version || '?'} compared with orchestration.json (d2_version ${json.d2_version}).`);
  return r;
}

export function lowRiskMode(cell) {
  const json = /"mode"\s*:\s*"(none|batch|reviewer_sampling)"/.exec(cell);
  if (json) return json[1];
  const l = cell.toLowerCase();
  const hits = [
    ['none', l.search(/\bnone\b/)],
    ['batch', l.search(/\bbatch\b/)],
    ['reviewer_sampling', l.search(/sampling|reviewer_sampling/)],
  ].filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]);
  return hits.length ? hits[0][0] : null;
}
