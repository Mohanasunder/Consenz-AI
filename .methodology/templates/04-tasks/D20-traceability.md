---
id: [D20, D28]
title: Traceability matrix
phase: cross-phase
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D13, D16, D18, D19]
mode: create
---

**Purpose:** Link every feature to its requirements, task cards, tests and code so coverage can be checked at every gate; started in Task Design (D20, human checks coverage) and completed in Validate (D28, human confirms no gaps across the committed set).

This file documents `docs/traceability.csv`, which is the matrix itself and is shared across phases and releases. The CSV is not a document: its approval is recorded in `.sdlc/state.json`, not in a header. This Markdown file is the companion that explains the columns, the status values and the fill rules, and holds the open questions and gap list.

Provenance legend (used in the CSV `provenance` column): `stated` · `stated: <source>` · `proposed` · `inferred: <evidence>` (citation required) · `confirmed`.
Example row: `F-01,Business,MVP,REQ-001,Must,AC-001.1,TASK-002,TC-001.1,acceptance,tests/acceptance/orders/status.spec.ts,src/orders/status.ts,committed,stated,`

## 1. File and ownership (required)

| Item | Value |
|---|---|
| Path | `docs/traceability.csv` |
| Encoding and delimiter | UTF-8, comma, header line first, one row per finest-grained link |
| Written by | Requirements agent (feature → story → criterion rows), Task design agent (task, journey, contract and NFR links; status committed / deferred / wont), Builder (test file and code per accepted card), Validation agent (completion, deferred-built, gap resolution) |
| Read by | Orchestrator and CI (pending resolution uses `existing`), Reviewer agent (per-card rows in the card review), Change Impact Analyzer (following links for impact reports), Release agent |
| Release(s) covered | <MVP, R2, ...> (one file for the product; rows carry the release) |

## 2. Columns (required)

The chain is feature → requirement → task → test → code. One row per (criterion, task, test) link; rows for enabling cards, contracts, journey tests and NFR tests use the ID columns that apply and leave the others empty.

| Column | Meaning | Values / format | Filled by |
|---|---|---|---|
| `feature` | Feature the row serves | `F-nn` | Requirements |
| `feature_type` | Feature type | `Business` / `System` / `Enabler` | Requirements |
| `release` | Release the story or card belongs to | `MVP`, `R2`, ... | Requirements / Task design |
| `requirement` | Story, or the NFR / test-strategy item an enabling card links to | `REQ-nnn`, `NFR-nn`, `TS-nn`, empty for contract-only rows | Requirements / Task design |
| `priority` | Story MoSCoW within the release | `Must` / `Should` / `Could` / `Won't`; empty for `existing` stories and non-story rows | Requirements |
| `criterion` | Acceptance criterion | `AC-nnn.n`; empty for journey, contract, NFR and enabling rows | Requirements |
| `task` | Card that delivers the link | `TASK-nnn`, `TASK-H-nnn`; empty until Task Design, and permanently for `wont` and `existing` | Task design |
| `test` | Test ID | `TC-nnn.n`, `TC-nnn.na` (regression), `JT-Fnn-Rn`, `CT-nn`, `NFR-nn`, `CH-nnn` (characterization) | Task design (ID), Builder (confirms) |
| `test_level` | Test lifecycle level | `acceptance` / `contract` / `journey` / `nfr` / `characterization` | Task design |
| `test_file` | Path of the locked test | `tests/<level>/...` | Builder |
| `code` | Code that satisfies the link | file path(s) separated by `;`, or PR link | Builder |
| `status` | Traceability status | see §3 | Task design / Validation |
| `provenance` | Provenance of the link | tag per legend | whoever writes the row |
| `note` | Free text | spec version, D35 ref, IA-nnn, defect ID, reason for deferral | any writer |
| `story_status` | Build progress of the row's story | `not started` / `in progress` / `done`; `in progress` from the first card's branch until the story's last card is merged; empty for non-story rows | Builder (in progress), orchestrator at merge (done) |
| `commit` | Squash commit on `main` for the card | commit SHA, one per accepted card; empty until merge | Orchestrator, at merge |

`story_status` and `commit` follow `note`. Optional extra columns may be appended after `commit` (for example `d21`, `d22` paths); never insert columns before them, so CI and agents can read by position.

A story spread across several cards is done only when its last card is merged; until then every row of the story shows `in progress`, so a later phase or an impact report never reads it as complete.

## 3. Status values (required)

| Status | Meaning | Counts as a gap at the Validate gate? | Set by, when |
|---|---|---|---|
| `committed` | In the release's committed set; must reach task, test and code | Yes, until test and code are filled and the test passes | Task design, at the Task Design gate or a single-card approval |
| `deferred` | In the release's feature list but left out of the committed set (Should/Could not chosen, or deferred by a swap); carries no card | No | Task design |
| `wont` | Won't story for the release, recorded so agents do not build it | No | Requirements (D6 §Won't), confirmed by Task design |
| `deferred-built` | Card was accepted, then its story was deferred by a swap or deferral; code exists and must be behind a flag or included in UAT | No, if behind a flag or in UAT (D29) | Task design on the swap; Validation confirms the flag or UAT coverage |
| `existing` | Existing products: behavior reconstructed from code, backed by a characterization test; no card, no MoSCoW; excluded from the committed set, the Must ratio and the one-test-per-criterion rule until changed. CI reads this value when resolving pending entries | No | Requirements (Reconstruct mode) |

## 4. Header line and example rows (required)

```csv
feature,feature_type,release,requirement,priority,criterion,task,test,test_level,test_file,code,status,provenance,note,story_status,commit
F-01,Business,MVP,REQ-001,Must,AC-001.1,TASK-002,TC-001.1,acceptance,tests/acceptance/orders/status.spec.ts,src/orders/status.ts;src/orders/routes.ts,committed,stated,D6 v1.0,in progress,9f3c2ab
F-01,Business,MVP,REQ-001,Must,AC-001.3,TASK-002,TC-001.3,acceptance,tests/acceptance/orders/status-forbidden.spec.ts,src/orders/status.ts,committed,proposed,error path added by agent,in progress,9f3c2ab
F-01,Business,MVP,,,,TASK-001,JT-F01-MVP,journey,tests/journey/f01-order-status.spec.ts,,committed,stated,first card TASK-001; last card TASK-003,,4b1e7d0
F-01,Business,MVP,REQ-001,Must,,TASK-002,CT-04,contract,tests/contract/ct-04-get-order.spec.ts,src/orders/routes.ts,committed,stated,generated on TASK-000; pending cleared when TASK-002 accepted; REQ-001 continues on TASK-003,in progress,9f3c2ab
F-02,Business,MVP,REQ-007,Could,AC-007.1,,,,,,deferred,stated,not chosen at Task Design gate 2026-03-02,not started,
F-02,Business,MVP,REQ-008,Won't,,,,,,,wont,stated,D6 §4: out of MVP by sponsor decision,not started,
F-03,Business,MVP,REQ-012,Should,AC-012.1,TASK-009,TC-012.1,acceptance,tests/acceptance/payments/refund.spec.ts,src/payments/refund.ts,deferred-built,confirmed,deferred 2026-04-10 by swap for REQ-015; behind flag refunds_enabled,done,c07a915
F-00,Enabler,MVP,TS-01,,,TASK-000,CT-01,contract,tests/contract/ct-01-create-order.spec.ts,,committed,stated,Task 0 walking skeleton,,1a2b3c4
F-00,Enabler,MVP,NFR-02,,,TASK-000,NFR-02,nfr,tests/nfr/nfr-02-auth.spec.ts,.github/workflows/ci.yml,committed,stated,owned by TASK-000,,1a2b3c4
F-05,System,MVP,REQ-021,,AC-021.1,,CH-021,characterization,tests/characterization/audit-log.spec.ts,src/audit/log.ts,existing,inferred: src/audit/log.ts:12,Adoption Task 0 pinned,,
```

## 5. Coverage checks (required; filled at each gate)

| Gate | Check | Result |
|---|---|---|
| Requirements Specification | Every Business and System feature in the release has at least one `REQ` row; every AC has an ID | <pass / list> |
| Task Design | Every `committed` row has a `task`; every card appears in at least one row with a `REQ`, `NFR` or `TS` link; every needed `CT-nn` with a pending entry appears on exactly one open card; every needed `NFR-nn` on exactly one card | <pass / list> |
| Build & Verify (per card) | Rows for the card have `test_file` and `code` filled; journey row updated at first and last card; `commit` holds the squash commit after merge; `story_status` is `in progress` until the story's last card merges, then `done` | <pass / list> |
| Validate | No `committed` row without task, test and code; `deferred-built` rows behind a flag or in D29; pending contract tests for deferred-only contracts listed in D26, not here as gaps | <pass / list> |

## 6. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <question> | <row / ID> | <human approver / Validation agent> | <yyyy-mm-dd> | open |

## 7. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <row / ID> | <e.g. existing test with no criterion> | <test file / ticket> | <who> |

## 8. Traceability (required)

- Up: D3 features, D5 release scope, D6/D7 stories and criteria, D8 NFRs, D13 contracts, D16 TS items, D18/D19 cards.
- Down: tests under `tests/`, code under `src/`, D23 summaries, D24 reviews, D26 results, D29 UAT scripts, D30 release notes (hotfixes update D28).

## 9. Quality checklist (must-fix criteria)

Used by the writing agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The header line matches §4 exactly, column order unchanged.
- [ ] Every row has a status from §3; deferred, wont and existing rows are not counted as gaps.
- [ ] Every committed story has at least one card, and every criterion of a committed story appears on exactly one card.
- [ ] Every card appears in at least one row linked to a REQ-nnn, NFR-nn or TS-nn.
- [ ] A story covered by several cards shows `in progress` until its last card is merged, then `done`.
- [ ] Every accepted card's rows carry its squash commit in `commit`.
- [ ] Every `inferred` row cites its evidence.

<!-- AGENT GUIDANCE
Phase: Task Design (Phase 4) for D20; completed in Validate (Phase 6) as D28; rows added in Requirements Specification and Build & Verify. Produced by: Requirements agent (story rows), Task design agent (starts D20), Builder (per-card rows), Validation agent (completes D28). Approved by: the human checks coverage at the Task Design gate and confirms no gaps at the Validate gate; the approval is recorded in .sdlc/state.json because the CSV is not a document.
Create mode: Requirements writes one row per acceptance criterion with feature, type, release, story, priority, provenance. Task design adds task, test ID, test level and status (committed / deferred / wont) for every story in the release, plus journey, contract, NFR and enabling rows; recomputes on swaps and marks deferred-built. Builder fills test_file and code on its card's rows at step 6 (Summarize) and sets story_status to in progress; at merge the orchestrator writes the squash commit to commit and sets story_status to done when the story's last card merges. Validation fills remaining links, confirms deferred-built handling, and resolves every gap or raises a proposed card.
Ingest mode: sources are existing requirement matrices, test plans, ticket links. Map to the columns above, keep source IDs in note, tag stated: <source>. Gap list: requirements with no criterion, tests with no requirement, links the sources assert but no file supports.
Reconstruct mode: existing products: rows for reconstructed stories carry status existing, provenance inferred: <file:line | test name | route>, test_level characterization once Adoption Task 0 pins them; no task and no priority. Code without any story is listed in the gap list, not given an invented story.
Must not: treat deferred, wont or existing rows as gaps; invent stories to cover code; edit a row's status outside the owning agent's phase; let any agent other than Requirements, Task design, Builder and Validation write the CSV, except the orchestrator's commit and story_status updates at merge; change column order before note.
Gate check: Task Design: "Every story in the committed set maps to at least one task card; every card links to a story or, for enabling tasks, to an NFR-nn or TS-nn item ... Deferred stories are marked in D20 and do not count as gaps." Validate: "No traceability gaps across the committed set (deferred, wont and existing stories are marked, not gaps; deferred-built code is behind a flag or included in UAT)." D28: "feature → requirement → task → test → code, no gaps across the committed set."
-->
