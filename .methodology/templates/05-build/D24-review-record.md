---
id: D24
title: Review record for <TASK-nnn>
phase: 5
release: <MVP | R2 | ...>
status: draft                # draft at the test gate; in-review at the card review; approved on acceptance
version: 0.1
approved_by:
approved_on:
inputs: [D17, D19, D20, D21, D22, D23]
mode: create
---

Purpose: the per-card record of every approval and review decision, from the test gate through the Reviewer agent's card review (review pass, Builder fixes, final check) to the person's approval or rejection of the pull request, with nightly results appended later; created and appended by the orchestrator, card review by the Reviewer agent, completed by a person at the Build & Verify review gate.

Lives at `docs/05-build/reviews/<TASK-nnn>.md`. Append-only: the orchestrator creates it at the first test gate and appends each later section in order; nothing above is rewritten. Each `.sdlc/events.json` entry this record mirrors is referenced by its event ID. D24 is exempt from provenance tags.

## Card (required)

| Field | Value |
|---|---|
| Card | `<TASK-nnn>`: <title> |
| Feature and release | `<F-nn>`, <MVP \| R2>, position in feature <first \| middle \| last \| first and last> |
| Review tier / uncertainty | <High \| Medium \| Low> / <High \| Normal> |
| Branch and pull request | `card/<TASK-nnn>` from `main`; pull request `#<n>` (D22) |
| D21 record / D22 / D23 | <links> |

## 1. Test gate approvals (required; appended by the orchestrator at each pass)

Approval rule per level from the Test lifecycle table: acceptance tests by the human for high and medium tier and by the Reviewer agent for low; contract tests by the Reviewer agent when generated, by the human when revised; journey, NFR and characterization tests by the human, always.

| Pass | Level | Test IDs | Files | Approver | Approved on | Event | Locked | Registered pending (waits for) |
|---|---|---|---|---|---|---|---|---|
| 1 of 1 | Acceptance | `<TC-014.1, TC-014.2>` | `tests/acceptance/<file>` | <name (human) \| Reviewer agent> | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes | no |
| 1 of 1 | Contract (confirmed present) | `<CT-07>` | `tests/contract/<file>` | n/a (approved at `<EV-nnnnn>`) | | | yes | yes (`CT-07`) |
| 1 of 1 | Journey | `<JT-F03-MVP>` | `tests/journey/<file>` | <name (human)> | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes (helpers unlocked) | <yes (`F-03 MVP`) \| no> |
| 1 of 1 | NFR | `<NFR-04>` | `tests/nfr/<file>` | <name (human)> | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes | <yes, nightly \| no> |
| 1 of 1 | Characterization | `<CH-003>` | `tests/characterization/<file>` | <name (human), behavior confirmed intended> | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes | no |

Lock manifest written: `<EV-nnnnn>`. Pending entries registered: `<test IDs>`.

## 2. Unlocks approved (required; "none" on most cards)

Always a human, whatever the review tier. Logged here and in `events.json` before the Builder edits.

| Test ID | Revise or retire | Reason (from the card) | Approved by | Approved on | Unlock event | Removed from lock and pending | Re-approval event | Re-locked / re-registered pending |
|---|---|---|---|---|---|---|---|---|
| `<JT-F03-MVP>` | retire | <reason> | <name (human)> | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes | `<EV-nnnnn>` | <re-locked as JT-F03-R2, pending F-03 R2 \| retired> |

## 3. Enforcement files locked (required on Task 0 and Adoption Task 0 only; otherwise omit)

| File | Role | Locked at acceptance event |
|---|---|---|
| `.github/workflows/sdlc-checks.yml` | ci-lock-check: runs every method check and the test-results check | `<EV-nnnnn>` |
| `.github/workflows/sdlc-nightly.yml` | nightly-job | `<EV-nnnnn>` |
| `.methodology/ci/sdlc-check.mjs`, `.methodology/ci/lib/*.mjs` | ci-check-script: the scripts the workflows run | `<EV-nnnnn>` |
| `<.github/workflows/sdlc-integration.yml>` | integration-pipeline (split layout, product repository only) | `<EV-nnnnn>` |
| `<.methodology/ci/hooks/pre-commit>` | pre-commit-hook (optional) | `<EV-nnnnn>` |

## 4. Card review (required; written by the Reviewer agent at step 7, posted on the pull request)

The card review follows the build-review loop: the review pass (fresh session), the Builder's fixes, then the final check (new session). The Reviewer agent reads the card, D21–D23, the diff and the step 5 check results; it reports and never edits. At most two final-check rounds; anything still failing goes to the person as an open finding.

| Item | Value |
|---|---|
| Pull request | `#<n>`, head `<sha>` reviewed |
| Reviewer agent model | <model, from `.sdlc/orchestration.json`> |
| Review pass scope | <full \| must-fix only (low tier, if D2 sets it)> |

### 4.1 Review pass (required)

The review checklist is the must-fix criterion set for every card. Every item answered; "n/a" only where the card has no such obligation.

| # | Review checklist item | Result | Evidence |
|---|---|---|---|
| 1 | Change stays within the card's files in scope | <pass \| fail \| n/a> | <diff file list vs card> |
| 2 | Every acceptance criterion on the card has a passing test | <pass \| fail> | `<TC-IDs and run>` |
| 3 | Locked tests unchanged except through the unlock procedure; lock manifest verified | <pass \| fail> | `<CI run ID>` |
| 4 | Contracts (D13) and data model (D12) respected, or an ADR exists | <pass \| fail \| n/a> | `<CT-nn, ADR-nnn>` |
| 5 | No new dependencies without approval | <pass \| fail> | <manifest diff> |
| 6 | Change summary is accurate and lists known gaps | <pass \| fail> | <D23 vs diff> |
| 7 | Pending contract tests for every contract the card implements now pass; journey test written if position is first, passing if position is last; retired characterization tests listed and approved | <pass \| fail \| n/a> | `<CT-nn, JT-Fnn-Rn, CH-nnn, EV-nnnnn>` |
| 8 | NFR tests this card owns pass, or are nightly and registered pending | <pass \| fail \| n/a> | `<NFR-nn>` |
| 9 | Traceability matrix updated | <pass \| fail> | `docs/traceability.csv` rows |

Journey helper changes do not weaken a locked assertion: <confirmed \| no helper change \| fail: detail>.

**Must fix** (a failed checklist item, or a breach of the card or the charter):

| RV-nnn | Location (file:line, card field) | Finding | Evidence | Suggested fix | Status |
|---|---|---|---|---|---|
| RV-001 (example) | `src/orders/create.ts:41` | Returns 403 for another tenant's order; CT-07 requires 404 | CT-07 response table; TC-014.3 | Return 404 | <fixed \| open \| waived DEC-nnn> |

**Could improve** (judgment: simplicity, clarity, maintainability, better options, risks):

| RV-nnn | Location | Suggestion | Evidence | Suggested change | Status |
|---|---|---|---|---|---|
| RV-002 (example) | `src/orders/create.ts:12-30` | Validation duplicated from the shared schema | D13 shared schema `Order` | Call the shared validator | <applied \| declined-with-reason \| open> |

### 4.2 Builder fixes (required; written by the Builder, appended by the orchestrator)

The Builder fixes every must-fix finding, applies the suggestions that stay within the card's scope and change no approved spec, and records each declined suggestion with a reason. A suggestion that would change scope or a spec goes to the person as a proposal.

| RV-nnn | Action (fixed \| applied \| declined-with-reason \| proposed to the person) | Reason (required when declined or proposed) | Commit |
|---|---|---|---|
| RV-001 | fixed | — | `<sha>` |
| RV-002 | <applied \| declined-with-reason> | <e.g. shared validator lacks the tenant rule; changing it is outside Files in scope> | `<sha \| —>` |

### 4.3 Final check (required; new session, no new suggestions)

| Round (max 2) | Date | Head reviewed | Result | Must-fix items still failing |
|---|---|---|---|---|
| 1 | `<yyyy-mm-dd>` | `<sha>` | <pass \| fail> | <RV-nnn, ... \| none> |
| 2 | `<yyyy-mm-dd \| not run>` | `<sha>` | <pass \| fail \| not run> | <RV-nnn, ... \| none> |

Card review result: <pass: ready for the person's approval \| fail after two rounds: open findings RV-nnn go to the person>. Declined suggestions shown to the person: <RV-nnn, ... \| none>. Reviewer agent, `<yyyy-mm-dd>`.

## 5. Proposed charter rules (required; "none")

Proposed by the Reviewer agent here; applied as D25 by the orchestrator after human approval and recorded in D35.

| Proposed rule (imperative, one line) | Recurring mistake observed | Cards where it occurred | Human decision |
|---|---|---|---|
| <Always return 404, never 403, for a resource the caller cannot see> | <leaked existence of other tenants' orders> | `<TASK-012, TASK-019>` | <approved as D25 \| rejected \| deferred> |

## 6. Acceptance outcome (required; appended by the orchestrator after the decision)

| Field | Value |
|---|---|
| Approved or rejected by (person) | <name> |
| Acceptance route | <person \| batch acceptance (low tier) \| Reviewer-agent acceptance with sampling (low tier): sampled <yes \| no> > |
| Review depth applied | <High: line-level logic, security review, run locally \| Medium: against criteria and contracts, spot-check logic and edge cases \| Low: change summary, test results, skim diff> |
| Outcome | <accepted \| rejected> |
| Date | `<yyyy-mm-dd>` |
| Event | `<EV-nnnnn>` (acceptance) |
| Pull request merged | squash merge by the orchestrator, commit `<sha>`, event `<EV-nnnnn>` |
| Pending entries cleared on acceptance | `<test IDs that passed in the step 5 run>` |
| Pending entries left (nightly only) | `<NFR-nn>` |
| Deployed to development | <yes, CI run `<id>` \| n/a: hotfix branch> |

### Feedback (required if rejected; optional if accepted)

- <Specific, actionable feedback returned to step 4; each item names the card field or criterion it concerns.>

### Approval rounds (required if more than one)

| Round | Date | Outcome | Summary of feedback |
|---|---|---|---|
| 1 | `<yyyy-mm-dd>` | rejected | <one line> |
| 2 | `<yyyy-mm-dd>` | accepted | |

## 7. Nightly results (required for cards owning nightly NFR tests; appended later by the orchestrator)

| Nightly run event | Date | Result | NFR tests | Pending entry cleared | Defect card created |
|---|---|---|---|---|---|
| `<EV-nnnnn>` | `<yyyy-mm-dd>` | <green \| red> | `<NFR-04>` | <yes \| no> | <n/a \| TASK-nnn> |

## Open questions (required)

- <what the review could not settle, and who answers>

## Gap list (required; "none")

- none

## Traceability (required)

- Up: `<F-nn>`, `<REQ-nnn>`, `<AC-nnn.n>`, `<CT-nn>`, `<NFR-nn>`, `<TS-nn>`, `<ADR-nnn>`
- Down: `<TASK-nnn>`, `<TC-nnn.n>`, `<JT-Fnn-Rn>`, D25 rules proposed above

## Quality checklist (must-fix criteria)

Used by the orchestrator and the Reviewer agent as a self-check, by the Reviewer agent's final check on the record itself, and by the person approving.

- [ ] Every test-gate pass, unlock and enforcement lock has an approver and an event ID, and approvers follow the Test lifecycle table (a person always for journey, NFR, characterization tests and unlocks).
- [ ] All nine checklist items in 4.1 are answered with evidence.
- [ ] Every RV-nnn has a list (must fix or could improve), a location, evidence and a suggested fix.
- [ ] Every must-fix finding is fixed, waived with a D34 entry, or shown as open to the person; every declined suggestion has a reason.
- [ ] The final check ran in a new session, at most two rounds, and its result is recorded.
- [ ] The acceptance outcome names the person (or the D2 low-risk route), the merge commit and the pending entries cleared.
- [ ] Nothing above an appended section was rewritten; corrections are new rows.

<!-- AGENT GUIDANCE
Phase: Build & Verify. Produced by: orchestrator (creates at the test gate; appends gates, unlocks, enforcement lock, outcomes, pending clearance and nightly results) and Reviewer agent (sections 4.1 and 4.3 card review and section 5 proposed rules only); the Builder supplies section 4.2, appended by the orchestrator. Approved by: the human, who completes the record by accepting or rejecting at the review gate; test-gate approvals per the Test lifecycle table.
Create mode: orchestrator creates sections 1–3 from the approvals it just recorded in events.json, test-lock.json and pending.json, mirroring event IDs. Reviewer agent, in a fresh session, fills section 4.1: every checklist item with evidence, confirms journey helper changes do not weaken locked assertions, and lists must-fix and could-improve findings (RV-nnn) with location, evidence and suggested fix; it posts the same on the pull request. Builder records its fixes and declined suggestions in 4.2. Reviewer agent, in a new session, runs the final check (4.3): pass or fail against the checklist only, no new suggestions, at most two rounds. It proposes charter rules in section 5 when it sees a mistake recur across cards. Orchestrator appends section 6 after the human decision and section 7 after each nightly run that concerns this card.
Ingest mode: Reviewer agent may ingest existing review checklists and coding standards as additional evidence sources; the nine checklist items above are never replaced or dropped.
Reconstruct mode: Reviewer agent reads existing patterns the change should match and notes mismatches under item 4 or as a proposed rule; not applicable to the orchestrator sections.
Must not: Reviewer agent must not approve or accept changes (a person approves; under D2's Reviewer-agent acceptance with sampling, a passing final check on a low-tier card is recorded as the acceptance route, never as the agent's approval), must not edit code or tests, must not run more than two final-check rounds, must not write outside sections 4.1, 4.3 and 5 of this file and the pull request review. Builder must not write this file. Nothing may be rewritten once appended; corrections are appended as a new row with a reference to the row they supersede.
Gate check: "On approval the orchestrator writes the lock manifest, registers pending entries, creates or appends D24 and logs the gate in events.json." Unlocks: "the human approves at the test gate, always a human whatever the review tier, logged in events.json and D24." "The enforcement files ... are added to the lock manifest on acceptance of Task 0 or Adoption Task 0, recorded in D24." Nightly: "the orchestrator clears at the next session after a green nightly run, appending the result to the owning card's D24; a failing nightly run produces a defect card." Card review: "The Reviewer agent runs the review pass on the change (must fix, could improve) ... the Builder fixes and applies the in-scope suggestions; the Reviewer agent's final check confirms the final version, at most two rounds. The result goes into D24 and onto the pull request." "Rejection returns to step 4 with written feedback. A recurring mistake becomes a new charter rule."
-->
