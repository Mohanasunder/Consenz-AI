// The ten acceptance scenarios from the methodology ("Acceptance scenarios for
// the orchestrator and CI"), as automated tests of the CI checks. Each test
// acts out the orchestrator's and the Builder's moves in a throwaway git
// repository, then checks that CI lets the right moves through and stops the
// wrong ones. Parts of a scenario that only the orchestrator or a person can
// do (writing an impact report, choosing a restart point) are outside CI and
// are covered by the orchestrator's own instructions.
//
// Run: node --test .methodology/ci/test/*.test.mjs

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo, card, newState, assertPass, assertFail, notesOf, errorsOf, BUILDER } from './fixture.mjs';

const ct = (id) => `// @sdlc waits-for: ${id}\ntest('${id} contract', () => {});\n`;

// ---------------------------------------------------------------------------
test('Scenario 1: Task 0 contract tests; some contracts serve only deferred stories', () => {
  const r = new Repo();
  try {
    r.write('tests/contract/ct-01.spec.ts', ct('CT-01'));
    r.write('tests/contract/ct-12.spec.ts', ct('CT-12'));
    r.state = newState([
      card('TASK-000', { kind: 'enabling', lane: 'L0' }),
      card('TASK-001', { contracts_implemented: ['CT-01'], dependencies: ['TASK-000'] }),
    ]);
    const gate = r.testGate('TASK-000', ['tests/contract/ct-01.spec.ts', 'tests/contract/ct-12.spec.ts'], ['CT-01', 'CT-12']);
    r.lockFile('tests/contract/ct-01.spec.ts', ['CT-01'], 'contract', gate, 'TASK-000', { approver_kind: 'reviewer-agent', approver: 'reviewer-agent' });
    r.lockFile('tests/contract/ct-12.spec.ts', ['CT-12'], 'contract', gate, 'TASK-000', { approver_kind: 'reviewer-agent', approver: 'reviewer-agent' });
    r.addPending('CT-01', 'tests/contract/ct-01.spec.ts', 'contract', { kind: 'contract', id: 'CT-01' }, gate, { reason: 'other-open-card' });
    r.addPending('CT-12', 'tests/contract/ct-12.spec.ts', 'contract', { kind: 'contract', id: 'CT-12' }, gate, { reason: 'no-open-card' });
    const base = r.saveSdlc().commit('Task 0 test gate');

    const all = r.check('locks,pending', { base });
    assertPass(all, 'after the Task 0 test gate:');
    assert.match(notesOf(all), /CT-01: owned by TASK-001/);
    assert.match(notesOf(all), /CT-12: unassigned/);

    // Both contract tests fail at Task 0's step 5 without blocking it.
    r.junit({ 'CT-01 contract': 'fail', 'CT-12 contract': 'fail' });
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-000' }), 'Task 0 step 5:');

    // TASK-001 owns CT-01: it must pass there; CT-12 may still fail.
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-001' }), /CT-01 failed.*TASK-001 owns it/);
    r.junit({ 'CT-01 contract': 'pass', 'CT-12 contract': 'fail' });
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-001' }), 'TASK-001 step 5:');

    // TASK-001 accepted: CT-01 cleared.
    r.accept('TASK-001', ['CT-01']);
    r.state.cards[1].status = 'accepted';
    r.clearPending('CT-01').saveSdlc();
    const afterAccept = r.commit('TASK-001 accepted');
    assertPass(r.check('all', { base }), 'CT-01 cleared on acceptance:');

    // Removing CT-12 with no reason is caught.
    r.clearPending('CT-12').saveSdlc();
    r.commit('drop CT-12');
    assertFail(r.check('pending', { base: afterAccept }), /CT-12 was removed without a logged reason/);
    r.git('reset', '-q', '--hard', afterAccept);
    r.pending = JSON.parse(r.read('.sdlc/pending.json'));

    // R2: a card lists CT-12, so CT-12 now belongs to it and must pass there.
    r.state.cards.push(card('TASK-030', { release: 'R2', contracts_implemented: ['CT-12'] }));
    r.saveSdlc().commit('R2 Task Design');
    assert.match(notesOf(r.check('pending')), /CT-12: owned by TASK-030/);
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-030' }), /CT-12 failed.*TASK-030 owns it/);
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 2: journey test pending across middle cards and parallel branches', () => {
  const r = new Repo();
  try {
    const jt = 'tests/journey/f03-order-desk.journey.ts';
    r.write(jt, '// @sdlc waits-for: F-03 release: MVP\ntest("JT-F03-MVP order desk", () => {});\n');
    r.state = newState([
      card('TASK-010', { feature: 'F-03', position_in_feature: 'first' }),
      card('TASK-011', { feature: 'F-03', position_in_feature: 'middle', dependencies: ['TASK-010'] }),
      card('TASK-012', { feature: 'F-03', position_in_feature: 'middle', lane: 'L2', dependencies: ['TASK-010'] }),
      card('TASK-013', { feature: 'F-03', position_in_feature: 'last', dependencies: ['TASK-011', 'TASK-012'] }),
    ]);
    const gate = r.testGate('TASK-010', [jt], ['JT-F03-MVP']);
    r.lockFile(jt, ['JT-F03-MVP'], 'journey', gate, 'TASK-010');
    r.addPending('JT-F03-MVP', jt, 'journey', { kind: 'feature', id: 'F-03', release: 'MVP' }, gate);
    r.saveSdlc().commit('TASK-010 test gate');
    assert.match(notesOf(r.check('pending')), /JT-F03-MVP: owned by TASK-013/);

    // Middle cards pass step 5 with the journey test failing.
    r.junit({ 'JT-F03-MVP order desk': 'fail' });
    for (const c of ['TASK-010', 'TASK-011', 'TASK-012']) {
      assertPass(r.check('results', { junit: ['test-results'], card: c }), `${c} step 5:`);
    }
    // The last card cannot pass with it failing.
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-013' }), /JT-F03-MVP failed.*TASK-013 owns it/);
    r.junit({ 'JT-F03-MVP order desk': 'pass' });
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-013' }), 'TASK-013 step 5:');

    // TASK-012 was branched while the entry was still there.
    r.git('checkout', '-q', '-b', 'card/TASK-012');
    r.git('checkout', '-q', 'main');
    const before = r.git('rev-parse', 'HEAD');

    // The last card is accepted on main and clears the entry.
    r.accept('TASK-013', ['JT-F03-MVP']);
    r.state.cards[3].status = 'accepted';
    r.clearPending('JT-F03-MVP').saveSdlc().commit('TASK-013 accepted');
    assertPass(r.check('pending', { base: before }), 'cleared on acceptance:');

    // A merge of the parallel branch that brings the entry back is caught.
    r.addPending('JT-F03-MVP', jt, 'journey', { kind: 'feature', id: 'F-03', release: 'MVP' }, gate);
    r.saveSdlc().commit('merge card/TASK-012 (wrong: two-way merge)');
    assertFail(r.check('pending'), /JT-F03-MVP was cleared at EV-\d+ but is back/);
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 3: a locked acceptance test is wrong on a low-tier card', () => {
  const r = new Repo();
  try {
    const f = 'tests/acceptance/order-total.spec.ts';
    r.write(f, 'test("TC-016.3 rounds the sum", () => {});\n');
    r.state = newState([card('TASK-012', { review_tier: 'low' })]);
    const gate = r.testGate('TASK-012', [f], [], 1, [{ level: 'acceptance', test_ids: ['TC-016.3'], approver_kind: 'reviewer-agent', approver: 'reviewer-agent' }]);
    r.lockFile(f, ['TC-016.3'], 'acceptance', gate, 'TASK-012', { approver_kind: 'reviewer-agent', approver: 'reviewer-agent' });
    const base = r.saveSdlc().commit('test gate');

    // The Builder edits the locked test directly: caught.
    r.write(f, 'test("TC-016.3 rounds each line", () => {});\n');
    r.commit('fix test', BUILDER);
    assertFail(r.check('locks', { base }), /Locked test tests\/acceptance\/order-total.spec.ts .* has changed/);
    r.git('reset', '-q', '--hard', base);

    // An "unlock" approved by the Reviewer agent is not an unlock.
    r.unlock('TASK-012', [{ test_id: 'TC-016.3', file: f }]);
    r.events[r.events.length - 1].actor = { kind: 'reviewer-agent', name: 'reviewer-agent' };
    r.unlockFile(f).saveSdlc().commit('unlock (wrong approver)');
    const wrong = r.check('identity,locks', { base });
    assertFail(wrong, /Only a person can approve an unlock/);
    assertFail(wrong, /removed from the lock manifest with no logged unlock/);
    r.git('reset', '-q', '--hard', base);
    r.events.pop();

    // The proper route: a person approves the unlock, the orchestrator removes the entry.
    const unlock = r.unlock('TASK-012', [{ test_id: 'TC-016.3', file: f }]);
    r.unlockFile(f).saveSdlc().commit('unlock TC-016.3');
    r.write(f, 'test("TC-016.3 rounds each line", () => {});\n');
    r.commit('revise TC-016.3', BUILDER);
    const mid = r.check('locks', { base });
    assertPass(mid, 'during the unlock:');
    assert.ok(mid[0].warnings.some((w) => /not in the lock manifest/.test(w)), 'unlocked file is reported until it is re-locked');

    // Re-approval at the test gate re-locks it.
    const gate2 = r.testGate('TASK-012', [f], [], 2);
    r.lockFile(f, ['TC-016.3'], 'acceptance', gate2, 'TASK-012', { relock_of: unlock });
    r.saveSdlc().commit('re-lock');
    assertPass(r.check('all', { base, strict: true }), 'after re-lock:');
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 4: a contract changes after its original card was accepted', () => {
  const r = new Repo();
  try {
    const f = 'tests/contract/ct-07.spec.ts';
    r.write(f, ct('CT-07'));
    r.state = newState([
      card('TASK-000', { kind: 'enabling', lane: 'L0', status: 'accepted' }),
      card('TASK-010', { contracts_implemented: ['CT-07'], status: 'accepted' }),
    ]);
    const g1 = r.testGate('TASK-000', [f], ['CT-07']);
    r.lockFile(f, ['CT-07'], 'contract', g1, 'TASK-000');
    r.accept('TASK-010', ['CT-07']);
    const base = r.saveSdlc().commit('CT-07 delivered');

    // ADR + contract-test enabling card TASK-024.
    r.state.cards.push(card('TASK-024', { kind: 'contract-test-enabling', lane: 'L9', contracts_implemented: ['CT-07'] }));
    const unlock = r.unlock('TASK-024', [{ test_id: 'CT-07', file: f }]);
    r.unlockFile(f).saveSdlc().commit('unlock CT-07');
    r.write(f, ct('CT-07') + '// v2: new field\n');
    r.commit('regenerate CT-07', BUILDER);
    const g2 = r.testGate('TASK-024', [f], ['CT-07'], 2);
    r.lockFile(f, ['CT-07'], 'contract', g2, 'TASK-024', { relock_of: unlock });
    r.addPending('CT-07', f, 'contract', { kind: 'contract', id: 'CT-07' }, g2, { reregistered_from: unlock });
    r.saveSdlc().commit('re-lock and re-register CT-07');

    const res = r.check('all', { base });
    assertPass(res, 'revised contract test:');
    assert.match(notesOf(res), /CT-07: owned by TASK-024/);
    r.junit({ 'CT-07 contract': 'fail' });
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-024' }), /CT-07 failed.*TASK-024 owns it/);
    assert.equal(r.state.cards.find((c) => c.card === 'TASK-010').status, 'accepted');
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 5: a card owns an NFR test tagged nightly', () => {
  const r = new Repo();
  try {
    const f = 'tests/nfr/nfr-04-latency.spec.ts';
    r.write(f, '// @sdlc waits-for: NFR-04\n// @sdlc nightly\ntest("NFR-04 latency", () => {});\n');
    r.write('tests/acceptance/total.spec.ts', 'test("TC-016.1 total", () => {});\n');
    r.state = newState([card('TASK-012', { nfr_tests_owned: ['NFR-04'] })]);
    const gate = r.testGate('TASK-012', [f, 'tests/acceptance/total.spec.ts'], ['NFR-04']);
    r.lockFile(f, ['NFR-04'], 'nfr', gate, 'TASK-012');
    r.lockFile('tests/acceptance/total.spec.ts', ['TC-016.1'], 'acceptance', gate, 'TASK-012');
    r.addPending('NFR-04', f, 'nfr', { kind: 'nfr', id: 'NFR-04' }, gate, { nightly: true, reason: 'nightly-own-card' });
    r.saveSdlc().commit('test gate');
    assertPass(r.check('pending'), 'nightly entry registered:');

    // Step 5 runs without nightly tests; the card passes with NFR-04 pending.
    r.junit({ 'TC-016.1 total': 'pass' });
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-012' }), 'step 5 without nightly tests:');

    // The nightly flag must match the tag in the test.
    r.pending.entries['NFR-04'].nightly = false;
    r.saveSdlc();
    assertFail(r.check('pending'), /nightly=false, but .* is tagged "@sdlc nightly"/);
    r.pending.entries['NFR-04'].nightly = true;

    // Accepted with NFR-04 left pending.
    r.accept('TASK-012', [], { pending_left_nightly: ['NFR-04'] });
    r.state.cards[0].status = 'accepted';
    const accepted = r.saveSdlc().commit('accepted');
    assertPass(r.check('pending'), 'entry stays after acceptance:');

    // Nightly report.
    r.junit({ 'NFR-04 latency': 'fail' }, 'nightly-results/junit.xml');
    const red = r.check('nightly', { junit: ['nightly-results'] });
    assert.equal(red[0].report.result, 'red');
    r.junit({ 'NFR-04 latency': 'pass' }, 'nightly-results/junit.xml');
    const green = r.check('nightly', { junit: ['nightly-results'] });
    assert.equal(green[0].report.result, 'green');
    assert.deepEqual(green[0].report.passed, ['NFR-04']);

    // A red nightly run does not allow clearing the entry.
    r.nightly('red');
    r.clearPending('NFR-04').saveSdlc().commit('clear after red run (wrong)');
    assertFail(r.check('pending', { base: accepted }), /NFR-04 was removed without a logged reason/);
    r.git('reset', '-q', '--hard', accepted);
    r.events.pop();

    // A green run does.
    r.nightly('green', ['NFR-04']);
    r.clearPending('NFR-04').saveSdlc().commit('clear after green run');
    assertPass(r.check('pending', { base: accepted }), 'cleared after green nightly run:');
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 6: hotfix on a production release while main carries unreleased work', () => {
  const r = new Repo();
  try {
    const jt = 'tests/journey/f05.journey.ts';
    r.write(jt, '// @sdlc waits-for: F-05 release: R2\ntest("JT-F05-R2 flow", () => {});\n');
    r.state = newState([card('TASK-040', { release: 'R2', feature: 'F-05', position_in_feature: 'last' })]);
    const gate = r.testGate('TASK-040', [jt], ['JT-F05-R2']);
    r.lockFile(jt, ['JT-F05-R2'], 'journey', gate, 'TASK-040');
    r.addPending('JT-F05-R2', jt, 'journey', { kind: 'feature', id: 'F-05', release: 'R2' }, gate);
    const tagCommit = r.saveSdlc().commit('release MVP tagged (R2 work in progress)');
    r.git('tag', 'v1.0.0');

    // Main moves on: the R2 card is accepted and clears the entry.
    r.accept('TASK-040', ['JT-F05-R2']);
    r.state.cards[0].status = 'accepted';
    r.clearPending('JT-F05-R2').saveSdlc().commit('TASK-040 accepted');
    const mainEvents = r.events.slice();

    // Hotfix branch from the release tag, with the tag's .sdlc/ state.
    r.git('checkout', '-q', '-b', 'hotfix/TASK-H-001', 'v1.0.0');
    r.write('src/fix.ts', 'export const fixed = true;\n');
    r.commit('hotfix', BUILDER);
    r.events = JSON.parse(r.read('.sdlc/events.json'));
    r.pending = JSON.parse(r.read('.sdlc/pending.json'));
    assertPass(r.check('locks,pending', { base: tagCommit }), 'hotfix branch from the tag:');

    // Merge back to main. Wrong: bring back the entry cleared on main.
    r.git('checkout', '-q', 'main');
    const mainHead = r.git('rev-parse', 'HEAD');
    r.events = mainEvents;
    r.state.cards.push(card('TASK-H-001', { kind: 'hotfix', lane: 'L0' }));
    r.addPending('JT-F05-R2', jt, 'journey', { kind: 'feature', id: 'F-05', release: 'R2' }, gate);
    r.saveSdlc().commit('merge hotfix back (wrong)');
    assertFail(r.check('pending', { base: mainHead }), /JT-F05-R2 was cleared at EV-\d+ but is back/);

    // Right: three-way merge keeps the removal.
    r.git('reset', '-q', '--hard', mainHead);
    r.clearPending('JT-F05-R2').saveSdlc().commit('merge hotfix back (three-way)');
    assertPass(r.check('locks,pending', { base: mainHead }), 'three-way merge back:');
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 7: R2 adds stories to a feature whose MVP journey test is locked and cleared', () => {
  const r = new Repo();
  try {
    const mvp = 'tests/journey/f03-mvp.journey.ts';
    const r2 = 'tests/journey/f03-r2.journey.ts';
    r.write(mvp, '// @sdlc waits-for: F-03 release: MVP\ntest("JT-F03-MVP desk", () => {});\n');
    r.state = newState([card('TASK-013', { feature: 'F-03', position_in_feature: 'last', status: 'accepted' })]);
    const g1 = r.testGate('TASK-010', [mvp], ['JT-F03-MVP']);
    r.lockFile(mvp, ['JT-F03-MVP'], 'journey', g1, 'TASK-010');
    r.accept('TASK-013', ['JT-F03-MVP']);
    const base = r.saveSdlc().commit('MVP done: JT-F03-MVP locked and cleared');

    r.state.cards.push(
      card('TASK-040', { release: 'R2', feature: 'F-03', position_in_feature: 'first' }),
      card('TASK-041', { release: 'R2', feature: 'F-03', position_in_feature: 'middle' }),
      card('TASK-042', { release: 'R2', feature: 'F-03', position_in_feature: 'last' }),
    );
    // The first R2 card carries the unlock of JT-F03-MVP and writes JT-F03-R2.
    const unlock = r.unlock('TASK-040', [{ test_id: 'JT-F03-MVP', file: mvp, action: 'retire', reason: 'R2 journey replaces it' }]);
    r.unlockFile(mvp).saveSdlc().commit('unlock JT-F03-MVP');
    r.remove(mvp);
    r.write(r2, '// @sdlc waits-for: F-03 release: R2\ntest("JT-F03-R2 desk with approvals", () => {});\n');
    r.commit('JT-F03-R2', BUILDER);
    const g2 = r.testGate('TASK-040', [r2], ['JT-F03-R2']);
    r.lockFile(r2, ['JT-F03-R2'], 'journey', g2, 'TASK-040');
    r.addPending('JT-F03-R2', r2, 'journey', { kind: 'feature', id: 'F-03', release: 'R2' }, g2);
    r.saveSdlc().commit('lock JT-F03-R2');
    assert.ok(unlock);

    const res = r.check('all', { base, strict: true });
    assertPass(res, 'R2 journey test:');
    assert.match(notesOf(res), /JT-F03-R2: owned by TASK-042/);
    r.junit({ 'JT-F03-R2 desk with approvals': 'fail' });
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-041' }), 'middle R2 card:');
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-042' }), /JT-F03-R2 failed.*TASK-042 owns it/);
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 8: existing product, Adoption Task 0, then a card that changes some behaviour', () => {
  const r = new Repo();
  try {
    r.write('tests/characterization/ch-001.spec.ts', 'test("CH-001 invoice numbering", () => {});\n');
    r.write('tests/characterization/ch-002.spec.ts', 'test("CH-002 old discount rule", () => {});\n');
    r.write('tests/contract/ct-03.spec.ts', 'test("CT-03 get invoice", () => {});\n');
    r.state = newState([
      card('TASK-000', { kind: 'enabling', lane: 'L0' }),
      card('TASK-050', { dependencies: ['TASK-000'] }),
    ]);
    const files = ['tests/characterization/ch-001.spec.ts', 'tests/characterization/ch-002.spec.ts', 'tests/contract/ct-03.spec.ts'];
    const gate = r.testGate('TASK-000', files, []);
    r.lockFile(files[0], ['CH-001'], 'characterization', gate, 'TASK-000');
    r.lockFile(files[1], ['CH-002'], 'characterization', gate, 'TASK-000');
    r.lockFile(files[2], ['CT-03'], 'contract', gate, 'TASK-000');
    const base = r.saveSdlc().commit('Adoption Task 0 test gate');
    assertPass(r.check('locks,pending', { strict: true }), 'Adoption Task 0:');

    // An unchanged contract's test is not pending: it must pass at Adoption Task 0's step 5.
    r.junit({ 'CH-001 invoice numbering': 'pass', 'CH-002 old discount rule': 'pass', 'CT-03 get invoice': 'fail' });
    assertFail(r.check('results', { junit: ['test-results'], card: 'TASK-000' }), /CT-03 failed and is not pending/);

    // Characterization tests are never pending.
    r.addPending('CH-001', files[0], 'journey', { kind: 'feature', id: 'F-01', release: 'MVP' }, gate);
    r.saveSdlc();
    assertFail(r.check('pending'), /CH-001 is in the pending registry, but acceptance and characterization tests are never pending/);
    r.clearPending('CH-001').saveSdlc();

    // Deleting a characterization test without an unlock is caught.
    r.remove(files[1]);
    assertFail(r.check('locks'), /Locked test tests\/characterization\/ch-002.spec.ts .* is missing/);

    // TASK-050 retires CH-002 through an unlock, keeps CH-001.
    r.unlock('TASK-050', [{ test_id: 'CH-002', file: files[1], action: 'retire', reason: 'discount rule changes (REQ-031)' }]);
    r.unlockFile(files[1]).saveSdlc().commit('retire CH-002');
    r.junit({ 'CH-001 invoice numbering': 'pass', 'CT-03 get invoice': 'pass', 'TC-031.1 new discount': 'pass' });
    assertPass(r.check('all', { base, strict: true }), 'CH-002 retired:');
    assertPass(r.check('results', { junit: ['test-results'], card: 'TASK-050' }), 'TASK-050 step 5:');
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 9: a failed approach changes a contract used by accepted cards and an open card', () => {
  const r = new Repo();
  try {
    const f = 'tests/contract/ct-07.spec.ts';
    r.write(f, 'test("CT-07 create order", () => {});\n');
    r.state = newState([
      card('TASK-010', { lane: 'L1', status: 'accepted' }),
      card('TASK-011', { lane: 'L1', status: 'accepted', dependencies: ['TASK-010'] }),
      card('TASK-012', { lane: 'L1', dependencies: ['TASK-011'] }),
      card('TASK-020', { lane: 'L2' }),
    ], [
      { lane: 'L1', status: 'running', cards: ['TASK-010', 'TASK-011', 'TASK-012'], starts_after: [] },
      { lane: 'L2', status: 'running', cards: ['TASK-020'], starts_after: [] },
    ]);
    const gate = r.testGate('TASK-000', [f], []);
    r.lockFile(f, ['CT-07'], 'contract', gate, 'TASK-000');
    r.write('docs/04-tasks/implementation-plan.md', d18('1.0', [
      ['TASK-010', '—', 'L1'], ['TASK-011', 'TASK-010', 'L1'], ['TASK-012', 'TASK-011', 'L1'], ['TASK-020', '—', 'L2'],
    ], [['L1', 'TASK-010 → TASK-011 → TASK-012', '—'], ['L2', 'TASK-020', '—']]));
    const base = r.saveSdlc().commit('build running');
    assertPass(r.check('state,locks', { base }), 'before the change:');

    // Lane L1 is paused; L2 continues. Nobody may edit the locked contract test meanwhile.
    r.state.lanes[0].status = 'paused';
    r.write(f, 'test("CT-07 create order v2", () => {});\n');
    r.saveSdlc().commit('quick fix (wrong)', BUILDER);
    assertFail(r.check('locks,identity', { base }), /has changed since it was approved/);
    assertFail(r.check('identity', { base }), /builder-agent .* changes \.sdlc\//);
    r.git('reset', '-q', '--hard', base);
    r.state = JSON.parse(r.read('.sdlc/state.json'));

    // Reopening an accepted card is caught.
    r.state.cards[0].status = 'open';
    r.saveSdlc().commit('reopen TASK-010 (wrong)');
    assertFail(r.check('state', { base }), /TASK-010 was accepted but is now "open"/);
    r.git('reset', '-q', '--hard', base);
    r.state = JSON.parse(r.read('.sdlc/state.json'));

    // After the re-gates: rework cards for the accepted cards, an enabling card, D18 v1.1.
    r.write('docs/04-tasks/implementation-plan.md', d18('1.1', [
      ['TASK-010', '—', 'L1'], ['TASK-011', 'TASK-010', 'L1'], ['TASK-012', 'TASK-011, TASK-061', 'L1'], ['TASK-020', '—', 'L2'],
      ['TASK-060', 'TASK-011', 'L3'], ['TASK-061', 'TASK-060', 'L3'],
    ], [['L1', 'TASK-010 → TASK-011 → TASK-012', 'L3'], ['L2', 'TASK-020', '—'], ['L3 (serial)', 'TASK-060 → TASK-061', '—']]));
    r.state.cards[2].dependencies = ['TASK-011', 'TASK-061'];
    r.state.cards.push(card('TASK-060', { kind: 'rework', lane: 'L3', dependencies: ['TASK-011'] }), card('TASK-061', { kind: 'contract-test-enabling', lane: 'L3', dependencies: ['TASK-060'], contracts_implemented: ['CT-07'] }));
    r.state.lanes[0].starts_after = ['L3'];
    r.state.lanes.push({ lane: 'L3', status: 'running', serial: true, cards: ['TASK-060', 'TASK-061'], starts_after: [] });
    r.saveSdlc().commit('Task Design re-gate applied');
    assertPass(r.check('state', { base }), 'after the re-gates:');

    // The running copy may not drift from the plan.
    r.state.cards[3].lane = 'L1';
    r.saveSdlc();
    assertFail(r.check('state'), /TASK-020 is in lane L1 in state.json but L2 in the approved D18/);
  } finally {
    r.cleanup();
  }
});

// ---------------------------------------------------------------------------
test('Scenario 10: split layout, one story across a backend and a frontend repository', () => {
  const product = new Repo();
  const backend = new Repo();
  try {
    // Product repository: method files, journey test, state and events.
    const jt = 'tests/journey/f05.journey.ts';
    product.write(jt, '// @sdlc waits-for: F-05 release: MVP\ntest("JT-F05-MVP export", () => {});\n');
    product.json('.sdlc/orchestration.json', {
      repositories: [
        { id: 'product', role: 'product', url: 'https://example.com/product', folder: '.', default_branch: 'main' },
        { id: 'backend', role: 'code', url: 'https://example.com/backend', folder: 'backend', default_branch: 'main' },
        { id: 'frontend', role: 'code', url: 'https://example.com/frontend', folder: 'frontend', default_branch: 'main' },
      ],
    });
    product.state = newState([
      card('TASK-070', { repository: 'backend', feature: 'F-05', position_in_feature: 'first', contracts_implemented: ['CT-20'] }),
      card('TASK-071', { repository: 'frontend', feature: 'F-05', position_in_feature: 'last', dependencies: ['TASK-070'] }),
    ]);
    const gJt = product.testGate('TASK-070', [jt], ['JT-F05-MVP'], 1, []);
    product.events[product.events.length - 1].repository = 'product';
    product.lockFile(jt, ['JT-F05-MVP'], 'journey', gJt, 'TASK-070');
    product.addPending('JT-F05-MVP', jt, 'journey', { kind: 'feature', id: 'F-05', release: 'MVP' }, gJt);

    // Backend repository: its own lock and pending files, its own tests.
    backend.write('tests/contract/ct-20.spec.ts', '// @sdlc waits-for: CT-20\ntest("CT-20 export endpoint", () => {});\n');
    const gCt = product.testGate('TASK-000', ['tests/contract/ct-20.spec.ts'], ['CT-20']);
    product.events[product.events.length - 1].repository = 'backend';
    backend.lockFile('tests/contract/ct-20.spec.ts', ['CT-20'], 'contract', gCt, 'TASK-000');
    backend.addPending('CT-20', 'tests/contract/ct-20.spec.ts', 'contract', { kind: 'contract', id: 'CT-20' }, gCt);
    product.saveSdlc().commit('product state');
    backend.json('.sdlc/test-lock.json', backend.lock).json('.sdlc/pending.json', backend.pending).commit('backend locks');

    // Each code repository checks only its own lock and pending files.
    const productSdlc = `${product.dir}/.sdlc`;
    const be = backend.check('locks,pending', { productSdlc, strict: true });
    assertPass(be, 'backend repository:');
    assert.doesNotMatch(notesOf(be), /JT-F05-MVP/);
    assert.match(notesOf(be), /CT-20: owned by TASK-070/);

    // The provider card (backend, first) passes step 5 with the journey test pending.
    product.junit({ 'JT-F05-MVP export': 'fail' });
    assertPass(product.check('results', { junit: ['test-results'], card: 'TASK-070' }), 'provider card, journey test pending:');

    // The last card (frontend) needs a green integration run on its branch.
    product.junit({ 'JT-F05-MVP export': 'pass' });
    assertFail(product.check('results', { junit: ['test-results'], card: 'TASK-071', head: 'abc1234' }), /needs a green integration run/);
    product.ev('integration-run', 'TASK-071', { run: '1', trigger: 'card', commits: { product: '1111111', backend: '2222222', frontend: 'abc1234' }, result: 'red' });
    product.saveSdlc();
    assertFail(product.check('results', { junit: ['test-results'], card: 'TASK-071', head: 'abc1234' }), /only a red one/);
    product.ev('integration-run', 'TASK-071', { run: '2', trigger: 'card', commits: { product: '1111111', backend: '2222222', frontend: 'abc0000' }, result: 'green' });
    product.saveSdlc();
    assertFail(product.check('results', { junit: ['test-results'], card: 'TASK-071', head: 'abc1234' }), /not the current head/);
    product.ev('integration-run', 'TASK-071', { run: '3', trigger: 'card', commits: { product: '1111111', backend: '2222222', frontend: 'abc1234' }, result: 'green' });
    product.saveSdlc();
    assertPass(product.check('results', { junit: ['test-results'], card: 'TASK-071', head: 'abc1234' }), 'last card with green integration run:');

    // On acceptance the journey test is cleared in the product repository.
    const before = product.commit('integration runs logged');
    product.accept('TASK-071', ['JT-F05-MVP'], { repository: 'frontend' });
    product.state.cards[1].status = 'accepted';
    product.clearPending('JT-F05-MVP').saveSdlc().commit('TASK-071 accepted');
    assertPass(product.check('pending', { base: before }), 'journey test cleared:');

    // A code repository's pending entry must point to one of its own locked files.
    backend.addPending('JT-F05-MVP', 'tests/journey/f05.journey.ts', 'journey', { kind: 'feature', id: 'F-05', release: 'MVP' }, gJt);
    backend.json('.sdlc/pending.json', backend.pending);
    assertFail(backend.check('pending', { productSdlc }), /not in the lock manifest/);
  } finally {
    product.cleanup();
    backend.cleanup();
  }
});

/** A minimal approved D18 with the card table (§4) and the lanes table (§7a). */
function d18(version, cards, lanes) {
  return `---
id: D18
title: Implementation plan
phase: 4
release: MVP
status: approved
version: ${version}
---

## 4. Card sequence and dependencies (required)

| Card | Title | Feature | Story / link | Review tier | Uncertainty | Position in feature | Dependencies | Lane |
|---|---|---|---|---|---|---|---|---|
${cards.map(([c, deps, lane]) => `| ${c} | t | F-01 | REQ-001 | medium | normal | middle | ${deps} | ${lane} |`).join('\n')}

## 7. Build schedule (required)

### 7a. Lanes (required)

| Lane | Cards, in order | Features | Starts after | Notes |
|---|---|---|---|---|
${lanes.map(([l, c, s]) => `| ${l} | ${c} | F-01 | ${s} | |`).join('\n')}

### 7b. Independence check (required)
`;
}

export { errorsOf };
