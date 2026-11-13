// Smaller tests for the plan check, the test-results reader and the hash rule.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo, assertPass, assertFail } from './fixture.mjs';
import { parseJunit } from '../lib/results.mjs';
import { hashContent } from '../lib/common.mjs';
import { lowRiskMode } from '../lib/plan.mjs';

const D2 = (v, { builder = 'sonnet', focus = 'testability, coverage', session = '4', lowRisk = 'none' } = {}) => `---
id: D2
title: Agent orchestration plan
phase: 0
status: approved
version: ${v}
---

## 1. Machine copy and change rule (required)

## 2. Agent roster per phase (required)

| Phase | Agent | Model | Mode | Per | Split by (if parallel) | Provenance |
|---|---|---|---|---|---|---|
| 0 Prepare | Orchestrator | opus | create | phase | — | [proposed] |
| Baseline (existing only) | Discovery / Requirements / Design | <model> | reconstruct | phase | — | [proposed] |
| 2 Requirements Specification | Requirements | opus | create | phase | — | [proposed] |
| 5 Build & Verify | Builder | ${builder} | create | lane | — | [proposed] |
| 5 Build & Verify | Reviewer agent (card review) | opus | create | card | — | [proposed] |
| All phases | Change Impact Analyzer | opus | create | change (only when a change comes up) | — | [proposed] |

## 3. Review per phase (required)

| Phase | Review focus | Producer model | Reviewer agent model | Max review rounds (≤ 2) | Review pass scope (full / must-fix only) | Notes | Provenance |
|---|---|---|---|---|---|---|---|
| 0 Prepare | coverage | opus | opus | 2 | full | | [proposed] |
| 2 Requirements Specification | ${focus} | opus | opus | 2 | full | | [proposed] |
| 5 Build & Verify (card review) | the card, its tests and the review checklist | sonnet | opus | 2 | full | Every card | [proposed] |
| 5 Build & Verify (phase review) | coverage | opus | opus | 2 | full | | [proposed] |

## 4. Parallelism and session limits (required)

| Limit | Value | JSON key | Provenance |
|---|---|---|---|
| Session limit (concurrent agent sessions, all agents) | ${session} | \`session_limit\` | [stated] |
| Lane limit (concurrent Builder sessions) | 3 | \`lane_limit\` | [proposed] |
| Review-queue limit (pull requests waiting for human approval before no new card starts) | 3 | \`review_queue_limit\` | [proposed] |

## 5. Lane policy and acceptance (required)

### 5.1 Low-risk acceptance option (required)

| Item | Value | JSON key | Provenance |
|---|---|---|---|
| Option | ${lowRisk} | \`low_risk_acceptance.mode\` | [proposed] |

## 6. Baseline plan
`;

const JSON_PLAN = {
  methodology_version: '1.4',
  d2_version: '1.0',
  repositories: [{ id: 'shop', role: 'single', url: 'https://example.com/shop', folder: '.', default_branch: 'main' }],
  session_limit: 4,
  lane_limit: 3,
  review_queue_limit: 3,
  low_risk_acceptance: { mode: 'none' },
  change_impact_analyzer: { model: 'opus' },
  budget: { monthly_usd: 1000, alert_at_pct: 80 },
  phases: {
    prepare: { agents: [{ role: 'orchestrator', model: 'opus', mode: 'create', per: 'phase' }], review_focus: ['coverage'], reviewer_model: 'opus', max_review_rounds: 2 },
    requirements: { agents: [{ role: 'requirements', model: 'opus', mode: 'create', per: 'phase' }], review_focus: ['testability', 'coverage'], reviewer_model: 'opus', max_review_rounds: 2 },
    build: {
      agents: [{ role: 'builder', model: 'sonnet', mode: 'create', per: 'lane' }, { role: 'reviewer', model: 'opus', mode: 'create', per: 'card' }],
      review_focus: ['coverage'], reviewer_model: 'opus', max_review_rounds: 2,
    },
  },
  escalation: { to: 'ROLE-02', on: ['retry-exhausted'] },
};

const D1 = '---\nid: D1\n---\n\n### 3.2 Repositories\n\n| ID | Role |\n|---|---|\n| shop | single |\n';

function planRepo(d2, json = JSON_PLAN) {
  const r = new Repo();
  r.write('docs/00-prepare/orchestration-plan.md', d2);
  r.write('docs/00-prepare/engagement-setup.md', D1);
  r.json('.sdlc/orchestration.json', json);
  return r;
}

test('plan: an approved D2 and its JSON copy agree', () => {
  const r = planRepo(D2('1.0'));
  try {
    assertPass(r.check('plan'));
  } finally {
    r.cleanup();
  }
});

test('plan: every kind of disagreement is caught', () => {
  const cases = [
    [D2('1.1'), /D2 is version 1.1 but orchestration.json has d2_version 1.0/],
    [D2('1.0', { builder: 'haiku' }), /build builder: model haiku in D2, sonnet in the JSON/],
    [D2('1.0', { focus: 'testability' }), /requirements review focus is "testability" in D2, "coverage, testability" in the JSON/],
    [D2('1.0', { session: '6' }), /session_limit is 6 in D2, 4 in the JSON/],
    [D2('1.0', { lowRisk: 'Reviewer-agent acceptance with sampling' }), /low-risk acceptance is "reviewer_sampling" in D2, "none" in the JSON/],
  ];
  for (const [d2, pattern] of cases) {
    const r = planRepo(d2);
    try {
      assertFail(r.check('plan'), pattern);
    } finally {
      r.cleanup();
    }
  }
  // An agent the JSON runs but D2 does not list.
  const extra = structuredClone(JSON_PLAN);
  extra.phases.requirements.agents.push({ role: 'design', model: 'opus', mode: 'create', per: 'phase' });
  const r = planRepo(D2('1.0'), extra);
  try {
    assertFail(r.check('plan'), /the JSON runs the design agent in requirements, but D2 §2 does not list it/);
  } finally {
    r.cleanup();
  }
  // A repository missing from D1.
  const repo = structuredClone(JSON_PLAN);
  repo.repositories[0].id = 'other';
  const r2 = planRepo(D2('1.0'), repo);
  try {
    assertFail(r2.check('plan'), /repository "other" is in the JSON but not in D1 §3.2/);
  } finally {
    r2.cleanup();
  }
});

test('plan: low-risk option wording', () => {
  assert.equal(lowRiskMode('None for the MVP; batch acceptance may be considered later'), 'none');
  assert.equal(lowRiskMode('Batch acceptance'), 'batch');
  assert.equal(lowRiskMode('`{ "mode": "reviewer_sampling" }`'), 'reviewer_sampling');
});

test('results: JUnit from different runners', () => {
  const jest = '<testsuite><testcase classname="orders" name="TC-014.1 creates an order" time="0.1"/><testcase classname="orders" name="TC-014.2 rejects empty" time="0.1"><failure>boom</failure></testcase></testsuite>';
  const pytest = '<testsuite><testcase classname="tests.contract.test_orders" name="test_CT-07_create_order"><error message="x"/></testcase><testcase classname="tests.unit" name="test_helper"><failure/></testcase></testsuite>';
  const { byId, unnamedFailures } = parseJunit([jest, pytest]);
  assert.deepEqual(byId.get('TC-014.1'), { passed: 1, failed: 0, skipped: 0 });
  assert.equal(byId.get('TC-014.2').failed, 1);
  assert.equal(byId.get('CT-07').failed, 1);
  assert.deepEqual(unnamedFailures, ['tests.unit › test_helper']);
});

test('results: a failing unit test fails the build', () => {
  const r = new Repo();
  try {
    r.write('test-results/junit.xml', '<testsuite><testcase classname="unit" name="adds numbers"><failure/></testcase></testsuite>');
    assertFail(r.check('results', { junit: ['test-results'] }), /Test failed: unit › adds numbers/);
  } finally {
    r.cleanup();
  }
});

test('hash: the same on Windows and Linux line endings', () => {
  assert.equal(hashContent('a\r\nb\r\n'), hashContent('a\nb\n'));
  assert.notEqual(hashContent('a\nb\n'), hashContent('a\nc\n'));
});
