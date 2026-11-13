---
id: D29
title: UAT script and sign-off (draft)
phase: 4                     # the draft, at docs/04-tasks/uat-draft.md; the same template becomes the final D29 in phase 6 (docs/06-validate/)
release: <MVP | R2 | ...>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D14, D18, D20]
mode: create                 # create | ingest | reconstruct | mixed
---

# D29 (draft) — UAT script and sign-off: <product name>, <release>

**Purpose:** Give business users a script per committed feature, at the release's depth and derived from the acceptance criteria, to confirm the system fits real use; drafted by the Task design agent, finalized by the Validation agent, run by business users, and signed off by the human at the Validate gate.

**Lifecycle:** this is the draft, written at Task Design in `docs/04-tasks/uat-draft.md` (status `draft`; sections 6 and 7 empty; rows marked *required at final* stay empty). The Validation agent copies it to `docs/06-validate/`, sets `phase: 6` and `inputs: [D3, D5, D6, D7, D14, D20, D28]`, and finalizes it against the accepted cards and the completed matrix (D28). The structure is identical to the final D29 so that the copy is a move, not a rewrite.

**Provenance legend:** every script step, expected result or finding ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Expected: order appears in the list with status "Open" [stated: AC-014.2]`.

## 1. Scope (required)

| Item | Value | Provenance |
|---|---|---|
| Release and depth | <release>; depth per feature per D5 | [stated: D5] |
| Committed features covered | <F-nn, ...> (every committed Business and System feature with a user journey) | [inferred: docs/traceability.csv] |
| Deferred-built code included | n/a in the draft; at final: <REQ-nnn ..., or none> (from D28 §5) | [inferred: D28] |
| Excluded | Enabler features; deferred, wont and existing stories not touched this release | [stated] |
| Environment | <staging name, URL, same candidate as D26> | [inferred: <git ref>] |
| Test data and accounts | <data set, roles, how provisioned> | [stated: D16] |
| Draft finalized from | n/a in the draft; at final: docs/04-tasks/uat-draft.md v<n> | [inferred: <git ref>] |

## 2. Participants (required)

| Name | Role / persona (D3) | Features assigned | Session date | Provenance |
|---|---|---|---|---|
| <name> | <user role from D3 §2> | <F-nn, ...> | <yyyy-mm-dd> | [stated] |

## 3. Scripts per committed feature (required)

One script per committed feature. Each script follows the feature's main journey (D3 §2, D14 flow) and its steps are derived from the committed stories' acceptance criteria (D7). Script IDs: `UAT-Fnn-n`. Every committed story of the feature appears in at least one step; expected results cite the AC-nnn.n they come from.

### 3.1 UAT-F<nn>: <feature name> (required, repeat per feature)

| Item | Value | Provenance |
|---|---|---|
| Feature, type | <F-nn>, <Business / System> | [stated: D3] |
| Stories covered | <REQ-nnn (Must), REQ-nnn (Should) ...> | [inferred: docs/traceability.csv] |
| Persona and preconditions | <role>; <data, state, permissions> | [stated: D7 Given clauses] |
| Journey test counterpart | <JT-Fnn-Rn> | [inferred: tests/journey/...] |

| Step | Action (business language) | Expected result | Derived from | Result (pass / fail / blocked) | Notes / defect | Provenance |
|---|---|---|---|---|---|---|
| 1 | <what the user does> | <what the user sees> | <AC-nnn.n> | | | [stated: AC-nnn.n] |
| 2 | <action> | <result> | <AC-nnn.n> | | | [stated: AC-nnn.n] |
| 3 (example) | Submit the order with an empty parts list | Message "Add at least one part" is shown; order is not saved | AC-014.3 | pass | | [stated: AC-014.3] |

Edge cases and error paths from D7 included: <AC-nnn.n, ...>. [inferred: D7]

### 3.2 UAT-F<nn>: <feature name> (required, repeat per feature)

<same structure>

## 4. Cross-feature scenarios (optional)

End-to-end scenarios spanning more than one feature, where the release's main journeys cross feature boundaries.

| ID | Scenario | Features | Steps reference | Result | Provenance |
|---|---|---|---|---|---|
| UAT-X-1 | <scenario> | <F-nn, F-nn> | <UAT-Fnn-n steps a–b, then UAT-Fnn-n steps c–d> | | [proposed] |

## 5. Coverage check (required)

| Check | Result | Provenance |
|---|---|---|
| Every committed Business and System feature with a user journey has a script | <pass / fail> | [inferred: docs/traceability.csv] |
| Every committed story appears in at least one step | <pass / fail: REQ-nnn missing> | [inferred: §3] |
| Every deferred-built story from D28 §5 not behind a flag appears in a script | <pass / fail / n/a> | [inferred: D28 §5] |
| Scripts match the accepted cards (no step asserts deferred behavior) | <pass / fail> | [inferred: D23 summaries] |

## 6. Run record (required at final, empty in draft)

| Session | Date | Participants | Scripts run | Passed | Failed | Blocked | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | <yyyy-mm-dd> | <names> | <UAT-Fnn-n ...> | <n> | <n> | <n> | [stated] |

### 6.1 Findings (required at final)

Each finding is triaged: a defect against an existing criterion becomes a proposed card (locked regression test, original test never edited); a request for behavior no criterion covers is a gap or new story for the backlog, never built in Validate.

| # | Script / step | Finding | Triage (defect / gap in spec / new story / usability note) | Route (proposed card / D35 / backlog) | Blocking? (human) | Provenance |
|---|---|---|---|---|---|---|
| 1 | <UAT-Fnn-n / step> | <what happened> | <triage> | <proposed/TASK-nnn.md | D35 ref | docs/02-requirements/backlog.md> | <yes / no> | [stated: <participant>] |

## 7. Sign-off (required at final)

| Item | Value | Provenance |
|---|---|---|
| Features signed off | <F-nn, ...> | [confirmed] |
| Features signed off with conditions | <F-nn: condition (card to accept, note)> | [confirmed] |
| Features not signed off | <F-nn: reason> | [confirmed] |
| Open must-fix findings | <none | list> | [confirmed] |
| Signed off by | <name, role> | [confirmed] |
| Signed off on | <yyyy-mm-dd> | [confirmed] |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <business owner / product owner / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: F-nn and main journeys (D3), release depth (D5), REQ-nnn and AC-nnn.n (D6/D7), D14 flows, committed set and deferred-built rows (D20/D28), JT-Fnn-Rn.
- Links down to: proposed defect cards in `docs/04-tasks/proposed/`, backlog entries, D35 spec changes, D31 go/no-go, D33 feedback log.

## Quality checklist (must-fix criteria)

Used by the Task design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every Must story in the committed set is covered by at least one UAT-Fnn-n script.
- [ ] Every script step has an expected result taken from the acceptance criteria.
- [ ] Every script names the feature and stories it covers, at this release's depth.
- [ ] Scripts are written for business users, with no internal IDs in the steps.
- [ ] Deferred stories are not scripted, except deferred-built code that is not behind a flag.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | UAT draft, Task Design |

<!-- AGENT GUIDANCE
Phase: Task Design (draft) and Validate (final). Produced by: Task design agent (draft, docs/04-tasks/uat-draft.md); Validation agent (final, docs/06-validate/). Approved by: human sign-off at the Validate gate; business users run the scripts.
Create mode (draft, Task design agent): start from the committed set selected at the Task Design gate, D7 criteria, D3 main journeys and D14 flows. Write one script per committed Business feature and per System feature with a user journey, at the release's depth, with every committed story in at least one step and each expected result citing its AC-nnn.n. Include D7 edge cases and error paths. Leave sections 6 and 7 empty. Recompute the scripts at any single-card Task Design approval that swaps or defers a story.
Create mode (final, Validation agent): load the draft, the accepted cards and D23 summaries, and D28. Remove steps that assert deferred behavior, add deferred-built code that is not behind a flag, fix step wording against the system as built on staging, and run the section 5 coverage check. Record sessions and findings in section 6; triage findings and write proposed cards to docs/04-tasks/proposed/; leave Blocking and sign-off to the human.
Ingest mode: sources are existing UAT scripts, test plans or business sign-off sheets. Map steps to the features and criteria they exercise with [inferred: <document>]; steps that exercise no committed criterion go in the Gap list as either scope creep or a missing criterion for the Requirements agent.
Reconstruct mode: not applicable for the draft; at final, existing journey tests and UI flows may be read to check step wording, with citations, but scripts are derived from D7, not from the code.
Must not: Task design agent: write scripts for stories outside the committed set or for Enabler features. Validation agent: fix defects directly; change acceptance criteria (a wrong criterion is a D35 spec change through the Requirements agent); treat a UAT request for new behavior as a defect.
Gate check: "Run user acceptance testing with real users or stakeholders"; exit gate: "UAT signed off" and "no open blocking defects". Test lifecycle row: "UAT (D29): committed features at the release's depth; Task design agent drafts; Validation agent finalizes; business users run; human sign-off".
-->
