---
id: D21
title: Approved test suite for <TASK-nnn>
phase: 5
release: <MVP | R2 | ...>
status: draft                # draft until the test gate; approved once locked
version: 0.1
approved_by:
approved_on:
inputs: [D7, D8, D13, D16, D17, D19, D20]
mode: create                 # create | reconstruct (characterization tests on existing code)
---

Purpose: the record of which test files a card's test gate approved, per level, so the Builder, the Reviewer agent and CI agree on what is locked and what is pending before any code is written; approved by the human for high and medium review tier, by the Reviewer agent for low tier, and always by the human for journey, NFR and characterization tests (Build & Verify, test gate).

D21 is not a document: the deliverable is the test files under `tests/`. This file is the human-readable record of the gate. Approval is recorded by the orchestrator in `.sdlc/state.json` and `.sdlc/events.json`, the lock in `.sdlc/test-lock.json`, pending status in `.sdlc/pending.json`, and the same approvals in the card's D24. If this record and `.sdlc/` disagree, `.sdlc/` wins. D21 is exempt from provenance tags.

## Card (required)

| Field | Value |
|---|---|
| Card | `<TASK-nnn>`: <title> |
| Feature and release | `<F-nn>`, <MVP \| R2>, position in feature: <first \| middle \| last \| first and last> |
| Review tier | <High \| Medium \| Low> |
| Test gate pass | <1 of 1 \| 1 of 2 (unlock) \| 2 of 2 (re-approval)> |
| Gate event | `<events.json id, e.g. EV-00042>` |

## Approved tests per level (required)

One row per test file. IDs follow the Test lifecycle table: `TC-nnn.n` acceptance, `JT-Fnn-Rn` journey (`JT-Fnn-MVP`), `CT-nn` contract, `NFR-nn` NFR, `CH-nnn` characterization. Lock status is `locked` for every level except unit; pending status is `pending` only when the Test lifecycle pending rule applies (the waits-for ID resolves to an open card other than this one, or to no open card and is not `existing`, or the test is tagged nightly and owned by this card).

| Level | Test IDs | File | Derived from | Approver | Tier applied | Lock status | Pending status | Waits for |
|---|---|---|---|---|---|---|---|---|
| Acceptance | `<TC-014.1, TC-014.2>` | `tests/acceptance/<file>` | `<AC-014.1, AC-014.2>` | <human \| Reviewer agent> | <High \| Medium \| Low> | locked | never pending | n/a |
| Contract | `<CT-07>` | `tests/contract/<file>` | `<D13 CT-07>` | <Reviewer agent (generated) \| human (revised)> | n/a | locked | <pending \| not pending> | `<CT-07>` |
| Journey | `<JT-F03-MVP>` | `tests/journey/<file>` | `<F-03 committed stories, MVP>` | human | always human | locked (helpers unlocked) | <pending \| not pending> | `<F-03 MVP>` |
| NFR | `<NFR-04>` | `tests/nfr/<file>` | `<D8 NFR-04>` | human | always human | locked | <pending (nightly) \| not pending> | `<NFR-04>` |
| Characterization | `<CH-003>` | `tests/characterization/<file>` | <behavior kept, cited file and line> | human (confirms behavior is intended) | always human | locked | never pending | n/a |
| Unit | n/a | `tests/unit/` or beside the code | implementation choices | Reviewer agent checks coverage | n/a | not locked | n/a | n/a |
| Acceptance (example) | TC-014.1, TC-014.2 | tests/acceptance/orders/create-order.spec.ts | AC-014.1, AC-014.2 | J. Rivera (human) | Medium | locked | never pending | n/a |

## Contract tests confirmed, not written (required for feature cards)

For every `CT-nn` under the card's Contracts implemented, the Builder confirms a pending contract test exists and names it here; it does not write or edit it.

| CT-nn | File | Registered pending at | Confirmed present |
|---|---|---|---|
| `<CT-07>` | `tests/contract/<file>` | `<EV-nnnnn of Task 0 or enabling card gate>` | <yes \| missing: stop and report> |

## Locked tests to revise or retire (required; "none" on most cards)

Copied from the card. Unlock approval is always human, whatever the tier, and is logged in `events.json` and D24 before the Builder edits anything.

| Test ID | File | Action | Reason (from card) | Unlock event | Re-approval event |
|---|---|---|---|---|---|
| `<JT-F03-MVP>` | `tests/journey/<file>` | <revise \| retire> | <reason> | `<EV-nnnnn>` | `<EV-nnnnn>` |

## Waits-for annotation convention (required reference)

Pending status is never a flag in the test. Each contract, journey and NFR test carries one waits-for annotation naming the ID it waits for; the orchestrator and CI resolve the owner at check time from open cards. Characterization and acceptance tests carry none.

```text
// @sdlc waits-for: CT-07                 contract test, waits for the open card listing CT-07 under Contracts implemented
// @sdlc waits-for: F-03 release: MVP     journey test, waits for the feature's last open committed card in the release
// @sdlc waits-for: NFR-04                NFR test, waits for the open card naming NFR-04 under NFR tests owned
// @sdlc nightly                          excluded from the per-card suite; cleared after the next green nightly run
```

The comment marker follows the language (`//`, `#`, `--`). The annotation sits in the first ten lines of the file, one `waits-for` line per file, optional `nightly` line beneath it. A journey test's selectors and fixtures live in `tests/journey/helpers/`, which is not locked; a helper change may not weaken a locked assertion.

## Step 5 expectation (required)

| Must pass at step 5 | Must still fail (pending) |
|---|---|
| `<TC-014.1, TC-014.2, CT-07 if this card owns it, JT-F03-MVP if position is last, NFR-04 unless nightly, CH-003>` | `<JT-F03-MVP if position is first or middle, nightly NFR-nn>` |

## Open questions (required)

- <what could not be resolved at the test gate, and who answers: approver, Task design agent, Design agent for a contract question>

## Gap list (required; "none" unless Reconstruct mode)

- <characterization areas named in the card or the gap report that could not be pinned, with the reason>

## Traceability (required)

- Up: `<F-nn>`, `<REQ-nnn>`, `<AC-nnn.n>`, `<CT-nn>`, `<NFR-nn>`, `<TS-nn>`
- Down: `<TASK-nnn>`, test IDs above; traceability.csv rows updated: <yes \| no>

## Quality checklist (must-fix criteria)

Used by the Builder's self-check, the Reviewer agent's final check and the approver.

- [ ] Every acceptance criterion the card covers has exactly one acceptance test (TC-nnn.n) and the approver follows the Test lifecycle table.
- [ ] Journey, NFR and characterization tests are approved by a person, always.
- [ ] Every contract the card implements has a pending contract test confirmed present, not written by this card (feature cards).
- [ ] Every test that waits for something carries a waits-for annotation; nightly tests carry the nightly tag.
- [ ] Every locked test to revise or retire has a reason and a person's unlock approval before it is edited.
- [ ] The record agrees with `.sdlc/test-lock.json` and `.sdlc/pending.json`.

<!-- AGENT GUIDANCE
Phase: Build & Verify. Produced by: Builder agent (the test files); this record is filled by the Builder at step 2 and completed by the orchestrator at the test gate. Approved by: human for high and medium review tier, Reviewer agent for low tier, human always for journey, NFR and characterization tests; unlock approval is always human.
Create mode: start from the card's Acceptance criteria, Tests to write first, Contracts implemented, NFR tests owned, Position in feature and Locked tests to revise or retire. Write one acceptance test per criterion; the feature's journey test for this release if position is first (steps and assertions only, selectors and fixtures in helpers); NFR tests the card owns; on Task 0, Adoption Task 0 and contract-test enabling cards generate contract tests from approved D13 contracts, on every other card confirm they exist and do not touch them. Put the waits-for annotation in every contract, journey and NFR test. Fill the per-level table before the gate; leave approver, lock and pending columns for the orchestrator to confirm.
Ingest mode: not applicable (the Builder has no Ingest mode).
Reconstruct mode: characterization tests only. Read the existing code the card must keep (per Adoption Task 0 or the card's Characterization tests field), pin current behavior, cite file and line for each pinned behavior in the Derived from column. Behavior the human has called a defect is not pinned. Legacy tests are classified with the human as characterization (locked), unit (unlocked) or quarantined (gap list).
Must not: edit approved tests; write a test after the build to cover it; set a pending flag in a test; write or edit contract tests on a feature card; touch files outside the card's Files in scope; write .sdlc/ (orchestrator only); weaken a locked journey assertion through a helper change.
Gate check: "Before code. Every level except unit tests exists before the code it verifies." At the gate the orchestrator "(a) writes the lock manifest (.sdlc/test-lock.json, file hashes) for the approved files, (b) creates or appends the review record (D24), (c) appends the gate to .sdlc/events.json ... and (d) registers in .sdlc/pending.json each approved test that is pending." "A card carrying unlocks therefore has two passes through the test gate." Acceptance tests are "Never pending: must pass at step 5 of its own card."
-->
