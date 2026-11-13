---
id: D26
title: Test results and coverage report
phase: 6
release: <MVP | R2 | ...>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D7, D8, D13, D16, D20, D21, D24]
mode: create                 # create | ingest | reconstruct | mixed
---

# D26 — Test results and coverage report: <product name>, <release>

**Purpose:** Record the results of every D16 test level run against the release candidate on staging, including coverage and NFR results against D8 targets, so the human can judge release fitness; reviewed by the human at the Validate gate.

**Provenance legend:** every result, finding or fact ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Journey suite: 9 passed, 0 failed, 0 pending [inferred: ci/run-4821/journey.xml]`.

## 1. Release candidate and staging environment (required)

| Item | Value | Provenance |
|---|---|---|
| Release candidate | <tag or commit sha> | [inferred: <git ref>] |
| Branch | <main | hotfix TASK-H-nnn> | [inferred: <git ref>] |
| Staging environment | <name, URL, region> | [stated: <infra/...>] |
| Production-like in | <data volume, integrations, configuration> | [stated: <D10 deployment view>] |
| Differs from production in | <list, or "nothing known"> | [proposed] |
| Deployed on / by | <yyyy-mm-dd>, <CI job or person> | [inferred: <events.json entry>] |
| `.sdlc/` state at run | <test-lock.json hash, pending.json entry count> | [inferred: .sdlc/] |
| Validate type | <full | targeted hotfix (affected suites plus smoke test)> | [stated] |
| Split layout only: release candidate commits | The commits of the green integration run that is the release candidate, one per repository: <repository ID: sha, ...>; integration run <run reference> | [inferred: .sdlc/state.json last_green_integration; events.json integration-run] |

## 2. Results per test level (required)

One row per level from the D16 Test lifecycle table. Nightly-tagged tests are included here even though they are excluded from the per-card suite. In the split layout, give one row per level per repository (Lives in: `<repository ID>: tests/<level>`), with results from that repository's CI on staging, and report journey tests from the integration pipeline in the product repository.

| Level | Lives in | Total | Passed | Failed | Expected failure (pending, deferred-only) | Skipped | Run reference | Provenance |
|---|---|---|---|---|---|---|---|---|
| Acceptance (TC-nnn.n) | tests/acceptance | <n> | <n> | <n> | 0 | <n> | <ci run> | [inferred: <report>] |
| Contract (CT-nn) | tests/contract | <n> | <n> | <n> | <n, listed in section 4> | <n> | <ci run> | [inferred: <report>] |
| Journey (JT-Fnn-Rn) | tests/journey | <n> | <n> | <n> | 0 | <n> | <ci run> | [inferred: <report>] |
| NFR (per NFR-nn), incl. nightly | tests/nfr | <n> | <n> | <n> | 0 | <n> | <ci run> | [inferred: <report>] |
| Characterization (CH-nnn, existing products) | tests/characterization | <n> | <n> | <n> | 0 | <n> | <ci run> | [inferred: <report>] |
| Unit | tests/unit or beside the code | <n> | <n> | <n> | n/a | <n> | <ci run> | [inferred: <report>] |
| Contract (CT-nn) (example) | tests/contract | 24 | 21 | 3 | 3 | 0 | ci/run-4821 | [inferred: ci/run-4821/contract.xml] |

Committed-set check: no pending tests remain for the committed set: <yes | no, see section 4>. [inferred: .sdlc/pending.json]

## 3. Failures and defects (required)

Every failure that is not an expected pending entry. The Validation agent does not fix defects; each becomes a proposed card in `docs/04-tasks/proposed/`, and the human decides which block release.

| Test ID | Level | Criterion / contract / NFR | Failure (one line) | Proposed card | Blocking? (human) | Provenance |
|---|---|---|---|---|---|---|
| <TC-nnn.n> | Acceptance | <AC-nnn.n> | <symptom> | <proposed/TASK-nnn.md> | <yes / no> | [inferred: <log>] |

## 4. Pending contract tests for deferred stories (required)

Contract tests whose CT-nn serves only deferred stories still fail on staging. They are reported under the status `expected failure`, never as defects.

| CT-nn | Contract | Serves stories (deferred) | Waits for | Release planned | Status | Provenance |
|---|---|---|---|---|---|---|
| <CT-nn> | <operation / event / schema> | <REQ-nnn, ...> | <CT-nn, unassigned> | <R2 | ...> | expected failure | [inferred: .sdlc/pending.json] |

### 4.1 Unassigned pending entries (required)

Pending entries no open card claims. Entries the committed set needs must be zero here (they are assigned at Task Design); deferred-only entries are reported, not resolved.

| Test ID | Waits for | Needed by committed set? | Action | Provenance |
|---|---|---|---|---|
| <test id> | <CT-nn | F-nn Rn | NFR-nn> | <no, expected | yes, gap> | <none, listed | assign at next Task Design approval> | [inferred: .sdlc/pending.json] |

## 5. Coverage (required)

Against the coverage expectations per level set in D16 (TS-nn).

| Level | D16 expectation (TS-nn) | Measured | Meets? | Uncovered items | Provenance |
|---|---|---|---|---|---|
| Acceptance | one test per AC in the committed set (<TS-nn>) | <n of n criteria> | <yes / no> | <AC-nnn.n ...> | [inferred: docs/traceability.csv] |
| Contract | every D13 CT-nn has a test (<TS-nn>) | <n of n> | <yes / no> | <CT-nn ...> | [inferred: tests/contract] |
| Journey | one per Business feature per release, System features with a journey (<TS-nn>) | <n of n> | <yes / no> | <F-nn ...> | [inferred: tests/journey] |
| Unit | <line / branch % from D16> (<TS-nn>) | <%> | <yes / no> | <modules> | [inferred: <coverage report>] |
| Characterization | areas the committed set touches (<TS-nn>) | <n of n areas> | <yes / no> | <areas> | [inferred: tests/characterization] |

## 6. NFR results against D8 targets (required)

One row per NFR-nn the committed set must meet. The human judges the results.

| NFR-nn | Category | D8 target | Measured on staging | Method / tool | Owning card | Meets? | Human judgement | Provenance |
|---|---|---|---|---|---|---|---|---|
| <NFR-nn> | <performance / security / compliance / availability / accessibility> | <target> | <value> | <load tool, audit, scan> | <TASK-nnn> | <yes / no / partial> | <accept / defect card / waiver in D34> | [inferred: <report>] |
| NFR-03 (example) | Performance | p95 order create < 400 ms at 50 rps | 362 ms at 50 rps | k6, 10 min | TASK-004 | yes | accept | [inferred: tests/nfr/reports/2026-06-02-k6.json] |

## 7. Characterization results (required for existing products, otherwise "not applicable")

| Area | Tests | Passed | Retired this release (via unlock) | Behavior confirmed intended by | Provenance |
|---|---|---|---|---|---|
| <area> | <n> | <n> | <test ids, D24 ref> | <name> | [inferred: <report>] |

## 8. Test lock and pending registry verification (required)

| Check | Result | Provenance |
|---|---|---|
| Lock manifest matches locked files (`.sdlc/test-lock.json`) | <pass / fail> | [inferred: <ci check>] |
| Pending registry consistent with `events.json` (additions, removals, hash changes all logged) | <pass / fail> | [inferred: <ci check>] |
| Nightly runs since last card acceptance | <n green, n red; red runs have defect cards> | [inferred: .sdlc/events.json] |
| Split layout only: each repository's lock manifest and pending registry checked by its own CI | <repository ID: pass / fail, ...> | [inferred: <ci check per repository>] |
| Split layout only: integration runs since last card acceptance | <n green, n red; latest green run's commits match section 1> | [inferred: .sdlc/events.json integration-run] |

## 9. Test data and known limitations (optional)

- <test data set used, anonymization, volume> [stated: <D16 section>]
- <what staging could not exercise> [proposed]

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <human approver / architect / product owner> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: AC-nnn.n (D7) via TC-nnn.n; CT-nn (D13); JT-Fnn-Rn per F-nn (D3/D5); NFR-nn (D8); TS-nn (D16); TASK-nnn owning cards (D19); D20 rows.
- Links down to: D27 (scan results), D28 (completed matrix), D29 (UAT run), proposed defect cards in `docs/04-tasks/proposed/`, D31 go/no-go.

## Quality checklist (must-fix criteria)

Used by the Validation agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Results are reported for every test level, from the release candidate on staging.
- [ ] Every failure is either a defect with a card or an expected failure (pending contract tests for deferred stories).
- [ ] Every NFR-nn has a measured result against its D8 target.
- [ ] Coverage is reported against the D16 rule.
- [ ] The lock manifest and pending registry hold only expected entries.
- [ ] Existing products: characterization results are reported.
- [ ] Split layout: results come from every repository's CI and from the integration pipeline, and the release candidate names one commit per repository from a green integration run.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Validate. Produced by: Validation agent. Approved by: the human at the Validate gate (reviews results; judges NFR results; decides which defects block release).
Create mode: start from D16 (levels, coverage expectations, test data), D8 (NFR targets), D13 (CT-nn list), D20 and .sdlc/pending.json. Deploy the release candidate to staging, then run every D16 level there: acceptance, contract, journey, NFR (including nightly-tagged tests) and characterization. Record totals per level with a run reference; list every non-expected failure as a proposed card in docs/04-tasks/proposed/; list pending contract tests for deferred stories and every unassigned pending entry separately so they are not read as defects. Measure each NFR-nn against its D8 target and leave the judgement column to the human. For a hotfix release, run the targeted Validate (affected suites plus a smoke test) from the hotfix branch and say so in section 1.
Ingest mode: sources are existing test plans, CI reports, coverage reports and scan or load-test outputs. Map each result into the matching level row with [inferred: <report>]; do not re-derive numbers. Put any level, NFR-nn or coverage expectation the sources do not report in the Gap list.
Reconstruct mode: read the existing suites, CI configuration and the last green run; infer which level each suite corresponds to and its coverage, citing file paths and run IDs. Pass/fail can be inferred from run artifacts; "meets the D8 target" cannot be inferred without a target, so list missing targets in the Gap list.
Must not: fix defects directly (they go back as task cards through a single-card Task Design approval); edit or re-run tests to change a result; treat pending contract tests for deferred stories as gaps; count deferred, wont or existing stories as uncovered.
Gate check: "Deploy the release candidate to a production-like staging environment, then run every D16 test level there: acceptance, contract, journey, NFR and characterization, with no pending tests remaining for the committed set; pending contract tests for deferred stories still fail and are listed in D26." Exit gate: "no open blocking defects".
-->
