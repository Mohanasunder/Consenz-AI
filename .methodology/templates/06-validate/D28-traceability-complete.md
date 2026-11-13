---
id: D28
title: Completed traceability matrix
phase: 6
status: draft                # draft | in-review | approved | baseline  (no release key: the matrix spans releases; the release view is named in section 1)
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D13, D16, D19, D20, D23, D26]
mode: create                 # create | ingest | reconstruct | mixed
---

# D28 — Completed traceability matrix: <product name>, <release>

**Purpose:** Present the completed chain feature → requirement → task → test → code for the release, with no gaps across the committed set, so the human can confirm coverage at the Validate gate; the human confirms no gaps.

**Source of truth:** the matrix rows live in `docs/traceability.csv` (shared D20 / D28 file, versioned with the code; approval of the CSV is recorded in `state.json`). This document is the release view of that file: it summarizes, lists gaps and records confirmation. Where this document and the CSV disagree, the CSV wins and the disagreement is a gap.

**Provenance legend:** every row and finding ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `REQ-014 → TASK-007 → TC-014.1, TC-014.2 → src/orders/create.ts [inferred: docs/traceability.csv row 23]`.

## 1. Snapshot (required)

| Item | Value | Provenance |
|---|---|---|
| Release viewed | <MVP | R2 | hotfix TASK-H-nnn> | [stated: D5] |
| `docs/traceability.csv` version / commit | <sha> | [inferred: <git ref>] |
| Release candidate | <tag, same as D26> | [inferred: <git ref>] |
| Rows in release | <n> | [inferred: docs/traceability.csv] |
| Status counts | committed <n>, deferred <n>, wont <n>, deferred-built <n>, existing <n> | [inferred: docs/traceability.csv] |
| Gaps across the committed set | <0 required at gate> | [inferred: §4] |

## 2. Status legend (required)

| Status | Meaning | Counts as gap? |
|---|---|---|
| committed | In the release's committed set; must trace end to end | yes if any link missing |
| deferred | Story left out of the committed set at Task Design or by swap; built in a later release | no |
| wont | MoSCoW Won't; recorded so agents do not rebuild it | no |
| deferred-built | Card accepted, then its story deferred; code exists; must be behind a flag or included in UAT | no, if flag or UAT condition is met |
| existing | Existing product behavior backed by a characterization test; no card, no MoSCoW | no |

## 3. Completed matrix by feature (required)

One row per story (REQ-nnn) in the release, grouped by feature. Enabling cards appear under their Enabler feature with an NFR-nn or TS-nn item in the Requirement column. Reproduce or reference the CSV columns exactly.

| F-nn | Feature type | REQ-nnn | MoSCoW | Status | TASK-nnn (accepted on) | Tests (TC-nnn.n / JT-Fnn-Rn / CT-nn / NFR-nn / CH-nnn) | Code (files or modules) | Change summary (D23) | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| <F-nn> | <Business / System / Enabler> | <REQ-nnn> | <Must / Should / Could / Won't> | <committed / deferred / wont / deferred-built / existing> | <TASK-nnn (yyyy-mm-dd)> | <ids> | <paths> | <docs/05-build/summaries/TASK-nnn.md> | [inferred: docs/traceability.csv row n] |
| F-03 (example) | Business | REQ-014 | Must | committed | TASK-007 (2026-05-14) | TC-014.1, TC-014.2, JT-F03-MVP, CT-04 | src/orders/create.ts, src/orders/schema.ts | docs/05-build/summaries/TASK-007.md | [inferred: docs/traceability.csv row 23] |
| F-03 (example) | Business | REQ-016 | Should | deferred | — | — | — | — | [inferred: docs/traceability.csv row 25] |
| F-09 (example) | Enabler | NFR-03 / TS-02 | — | committed | TASK-000 (2026-04-30) | CT-01..CT-24 (generated), NFR-03 nightly | .github/workflows/ci.yml, tests/contract/ | docs/05-build/summaries/TASK-000.md | [inferred: docs/traceability.csv row 1] |

### 3.1 Journey tests per feature (required)

| F-nn | JT-Fnn-Rn | First card (wrote failing) | Last card (made pass) | Status on staging (D26) | Provenance |
|---|---|---|---|---|---|
| <F-nn> | <JT-Fnn-Rn> | <TASK-nnn> | <TASK-nnn> | <pass / fail> | [inferred: tests/journey/...] |

### 3.2 Contracts (required)

| CT-nn | Contract | Implemented on card | Serves stories | Status | Test status on staging (D26) | Provenance |
|---|---|---|---|---|---|---|
| <CT-nn> | <operation / event / schema> | <TASK-nnn or unassigned> | <REQ-nnn ...> | <committed / deferred / existing> | <pass / expected failure (D26 §4)> | [inferred: docs/traceability.csv] |

### 3.3 NFRs (required)

| NFR-nn | Owning card | Test | Result (D26 §6) | Provenance |
|---|---|---|---|---|
| <NFR-nn> | <TASK-nnn> | <tests/nfr/...> | <meets / not> | [inferred: D26] |

## 4. Gaps found and resolution (required)

Every missing link across the committed set, found during completion. The gate requires this list to be empty of open items for the committed set.

| # | F-nn / REQ-nnn / AC-nnn.n | Missing link (requirement → task, task → test, test → code, code → summary) | Found in | Resolution (proposed card / spec change D35 / status correction) | Resolved? | Provenance |
|---|---|---|---|---|---|---|
| 1 | <id> | <which link> | <D26 / csv audit / D23> | <proposed/TASK-nnn.md | D35 ref | csv row corrected> | <yes / no> | [inferred: <evidence>] |

## 5. Deferred-built code (required)

Each row with status deferred-built, and how the gate condition is met.

| REQ-nnn | Card accepted | Code location | Behind a flag? (flag name) | Included in UAT? (D29 script) | Condition met? | Provenance |
|---|---|---|---|---|---|---|
| <REQ-nnn> | <TASK-nnn> | <paths> | <yes: flag | no> | <yes: UAT-Fnn-n | no> | <yes / no> | [inferred: <file:line>] |

## 6. Existing behavior (required for existing products, otherwise "not applicable")

| REQ-nnn (inferred) | F-nn | Characterization tests | Confirmed intended by | Changed this release? | Provenance |
|---|---|---|---|---|---|
| <REQ-nnn> | <F-nn> | <CH-nnn, tests/characterization/...> | <name, D24 ref> | <no / yes: retired via unlock on TASK-nnn> | [inferred: <test name>] |

## 7. Coverage checks (required)

| Check | Result | Provenance |
|---|---|---|
| Every Business and System feature in D5 for this release maps to at least one story | <pass / fail> | [inferred: docs/traceability.csv] |
| Every committed story maps to at least one accepted card | <pass / fail> | [inferred: docs/traceability.csv] |
| Every AC-nnn.n of a committed story has a TC-nnn.n that passed in D26 | <pass / fail> | [inferred: D26 §2] |
| Every card links to a story or, for enabling cards, an NFR-nn or TS-nn item | <pass / fail> | [inferred: docs/04-tasks/cards/] |
| Every CT-nn the committed set needs has a passing test; deferred-only CT-nn listed in D26 §4 | <pass / fail> | [inferred: D26 §4] |
| Every Enabler feature in the release traces to an NFR-nn or TS-nn item | <pass / fail> | [inferred: docs/traceability.csv] |
| Every accepted card has a D23 change summary and a D24 review record | <pass / fail> | [inferred: docs/05-build/] |
| Hotfix cards (TASK-H-nnn) since the last release are included | <pass / fail / none> | [inferred: docs/traceability.csv] |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <human approver / Task design agent / product owner> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: F-nn (D3), release membership and MoSCoW (D5), REQ-nnn and AC-nnn.n (D6/D7), NFR-nn (D8), CT-nn (D13), TS-nn (D16), TASK-nnn / TASK-H-nnn (D19), D20 starting matrix.
- Links down to: TC-nnn.n, JT-Fnn-Rn, CT-nn tests and characterization tests (D21), code (D22), D23 summaries, D26 results, D29 scripts (deferred-built rows), D30 release notes per feature.

## Quality checklist (must-fix criteria)

Used by the Validation agent's self-check, the Reviewer agent's final check and the approver.

- [ ] No committed row lacks a card, a test or code; no traceability gaps across the committed set.
- [ ] Deferred, wont and existing rows are marked, not counted as gaps.
- [ ] Deferred-built code is behind a flag or covered by a UAT script.
- [ ] Every accepted card's rows carry its squash commit, and every story shows done.
- [ ] Every gap found is resolved or raised as a proposed card.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Validate. Produced by: Validation agent. Approved by: the human at the Validate gate, who confirms there are no gaps across the committed set.
Create mode: start from docs/traceability.csv as left by the Requirements, Task design and Builder agents (D20), the accepted cards, the D23 change summaries and D26 results. Complete every row: fill the test and code columns from the summaries and the suites, check each link exists, and run the section 7 checks. Record each missing link in section 4 with a resolution: a proposed card in docs/04-tasks/proposed/ for missing tests or code, a D35 spec change for a wrong requirement link, or a status correction in the CSV. Check that deferred-built rows are behind a flag or appear in a D29 script. Update the CSV; this document is the view. For a hotfix, add the TASK-H-nnn rows.
Ingest mode: sources are existing traceability spreadsheets or requirement-management exports. Map rows to the CSV columns and statuses with [inferred: <document>]; do not invent links. Put every committed story whose chain the sources do not complete in the Gap list.
Reconstruct mode: read suites, code and commit history to infer test → code and code → task links, citing file paths, test names and commit refs. Requirement → task links can be inferred only from card references in commits or summaries; where none exist, record the gap rather than guessing.
Must not: fix defects or write tests directly; mark a committed story as deferred or wont to close a gap (that is a swap or a D5 revision, decided by the human through D35); count deferred, wont, existing or compliant deferred-built rows as gaps; edit locked tests.
Gate check: "No traceability gaps across the committed set (deferred, wont and existing stories are marked, not gaps; deferred-built code is behind a flag or included in UAT)". Deliverable: "Completed traceability matrix: feature → requirement → task → test → code, no gaps across the committed set".
-->
