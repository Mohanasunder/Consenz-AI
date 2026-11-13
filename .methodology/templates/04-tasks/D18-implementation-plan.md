---
id: D18
title: Implementation plan
phase: 4
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D2, D5, D6, D7, D8, D10, D12, D13, D16, D17, D35]
mode: create
---

**Purpose:** Record the release's committed set, the sequence and dependencies of its task cards, the milestones (each a group of feature slices) and the build schedule that groups the cards into lanes, so the human can check size, order, coverage and lane independence at the Task Design gate and approve the committed set, the sizing, any story spread across several cards, the sequence and the lanes.

Provenance legend: `[stated]` · `[stated: <source>]` (cite file/section) · `[proposed]` · `[inferred: <evidence>]` (citation required) · `[confirmed]`.
Example: `F-03 built before F-02 within Must because its payment-gateway integration is unproven [proposed]`.

This is not a schedule or Gantt chart; the task cards (D19) are the primary output.

## 1. Release context (required)

| Item | Value |
|---|---|
| Release | <MVP> |
| Spec versions planned against | D5 <v>, D6/D7 <v>, D8 <v>, D10 <v>, D13 <v>, D16 <v>, D17 <v> |
| First card | <TASK-000 Task 0 / Adoption Task 0 / TASK-nnn contract-test enabling card (later releases)> |
| Card ID range this release | <TASK-nnn to TASK-nnn> (IDs continue from the previous release) |
| Product type | <new product / existing product (incremental, strangler, full baseline)> |

## 2. Committed set record (required)

Selected at this gate: all Must stories, the Should and Could stories chosen here, and the release's Enabler features with their enabling cards. Everything else in the release is marked `deferred` in `docs/traceability.csv`; deferred stories are not gaps.

### 2a. Stories

| REQ ID | Feature | Feature type | MoSCoW | Decision | Cards | Reason (Should/Could/deferred only) | Provenance |
|---|---|---|---|---|---|---|---|
| REQ-001 (example) | F-01 | Business | Must | committed | TASK-001, TASK-002 | Must: always committed | [stated] |
| REQ-007 (example) | F-02 | Business | Could | deferred | — | Comparable size reserved for swap capacity | [proposed] |
| <REQ-nnn> | <F-nn> | <type> | <Must / Should / Could> | <committed / deferred> | <TASK-nnn, ...> | <reason> | <tag> |

### 2b. Enabler features and enabling cards

| Feature | Links to (NFR-nn / TS-nn) | Enabling card(s) | Enabling-task checklist summary | Provenance |
|---|---|---|---|---|
| <F-nn (Enabler)> | <NFR-nn, TS-nn> | <TASK-nnn> | <one line> | <tag> |

### 2b-1. Stories spanning several cards (required; "none" if empty)

One story, one card by default. A story too big for one agent session is covered by several cards, each taking a subset of its acceptance criteria; D6 and D7 do not change, and the split is approved here. Every criterion is on exactly one card. Two stories are never combined into one card. The story shows `in progress` in D20 until its last card is merged. In the split layout, a story whose slice spans repositories is listed here too: one card per repository, provider first, each criterion on the card in whose repository it can be tested (Why one card is not enough: "spans repositories <ids>").

| REQ ID | Criteria | Cards and the criteria each covers | Why one card is not enough | Provenance |
|---|---|---|---|---|
| REQ-014 (example) | AC-014.1 to AC-014.6 | TASK-021: AC-014.1, AC-014.2, AC-014.3; TASK-022: AC-014.4, AC-014.5, AC-014.6 | Six criteria and two screens exceed one session | [proposed] |
| <REQ-nnn> | <AC-nnn.n ...> | <TASK-nnn: AC-...; TASK-nnn: AC-...> | <reason> | <tag> |

### 2c. Summary

| Measure | Value |
|---|---|
| Committed stories (Must / Should / Could) | <n / n / n> |
| Deferred stories | <n> |
| Won't stories (recorded in D6, not built) | <n> |
| Existing stories (existing products; no card) | <n> |
| Total cards (feature + enabling) | <n> |
| Stories spanning several cards | <n> |

### 2d. Swap and deferral log (required; "none" if empty)

Changes to the committed set after the gate, each through a single-card Task Design approval.

| Date | Change | Story in | Story out (comparable size) | Approved by | Positions recomputed for | CT / NFR ownership moved | Journey test action | D35 / D34 ref |
|---|---|---|---|---|---|---|---|---|
| <yyyy-mm-dd> | <swap / deferral / mid-release story> | <REQ-nnn> | <REQ-nnn or n/a> | <human> | <F-nn> | <CT-nn → TASK-nnn> | <none / unlock on TASK-nnn / journey-revision card TASK-nnn> | <ref> |

## 3. Build order (required)

Order by feature first: Task 0 (or its per-release equivalent), then features by priority (Must before Should before Could) and within a priority the most uncertain first; within a feature, cards in dependency order, Must stories first, so one session can carry the feature from first card to last. Low-uncertainty, high-value work comes after.

| Order | Feature | Type | Feature MoSCoW | Uncertainty (highest card) | Why this position (one line) | Cards in order | Journey test | Provenance |
|---|---|---|---|---|---|---|---|---|
| 0 | — | Enabler | — | — | Walking skeleton, contract tests, CI checks | TASK-000 | — | [stated: methodology §Task 0] |
| 1 (example) | F-03 Payments | Business | Must | high | Unproven gateway integration; tests the riskiest assumption first | TASK-004 → TASK-005 → TASK-006 | JT-F03-MVP | [proposed] |
| <n> | <F-nn> | <type> | <MoSCoW> | <high / normal> | <reason> | <TASK-nnn → ...> | <JT-Fnn-<release> / none (Enabler)> | <tag> |

Shared foundations (data model, service, UI shell) are built inside the first feature slice that needs them; there are no layer tasks.

## 4. Card sequence and dependencies (required)

| Card | Title | Feature | Story / link | Review tier | Uncertainty | Position in feature | Dependencies | Lane |
|---|---|---|---|---|---|---|---|---|
| TASK-000 | Task 0: walking skeleton (example) | — | TS-01, NFR-02 | high | normal | — | — | L0 |
| <TASK-nnn> | <title> | <F-nn> | <REQ-nnn / NFR-nn / TS-nn> | <high / medium / low> | <high / normal> | <first / middle / last / first and last> | <TASK-nnn, ...> | <Ln> |

Dependencies and Lane match the card's own fields (D19); at the Task Design gate the orchestrator copies both into `.sdlc/state.json`. A card is ready when every card in its Dependencies is accepted.

## 5. Milestones (required)

Each milestone is a group of feature slices within the release; progress reads as "F-01 and F-02 done", never as a layer percentage.

| Milestone | Features complete (journey test passing) | Cards | Done when | Decision or demo it enables |
|---|---|---|---|---|
| M0 | Walking skeleton deployed by CI to the development environment | TASK-000 | Empty application deployed; all automated checks run; contract tests registered pending; nightly job set up; charter Commands section complete | Build may start |
| M1 (example) | F-03, F-01 | TASK-004 to TASK-009 | JT-F03-MVP and JT-F01-MVP pass; cards accepted | Payment path demo to sponsor |
| <Mn> | <F-nn, ...> | <TASK-nnn to TASK-nnn> | <journey tests passing, cards accepted> | <one line> |

## 6. Contract and NFR ownership (required)

Every CT-nn the committed set needs that has or will have a pending entry sits under Contracts implemented on exactly one open card; every NFR-nn the committed set must meet is named under NFR tests owned on exactly one card.

| ID | Kind | Owning card | Serves | Pending status | Note |
|---|---|---|---|---|---|
| <CT-nn> | contract | <TASK-nnn> | <REQ-nnn, ...> | <pending until owner accepted / existing, not pending / unassigned: deferred-only> | <generated on TASK-000 / contract-test enabling card TASK-nnn> |
| <NFR-nn> | NFR | <TASK-nnn> | <F-nn / whole system> | <cleared at step 5 / nightly: pending until green nightly run> | <test IDs> |

Unassigned entries (contracts serving only deferred stories): <list CT-nn, or "none">.

## 7. Build schedule (required)

Groups the release's cards into lanes. A lane is a sequence of cards one Builder session runs in order, normally one feature or a few related features. The orchestrator runs lanes in parallel up to the session limit, one Builder session per lane; within a lane, cards run in order and one session carries a feature's consecutive cards. A lane with no ready card waits; moving a card to another lane is a change to this plan approved by the human. CI checks that the cards, dependencies and lanes in `.sdlc/state.json` match this approved plan and fails the build on a mismatch.

Split layout: a lane may hold a feature's cards from several repositories, run by one Builder session that works in each card's repository in turn; cards in different repositories have disjoint files by definition, but the contract and charter tests below still apply. Each card's repository is on the card (D19), not in these tables, whose columns the CI check reads.

| Item | Value |
|---|---|
| Session limit (from D2 §4 / `orchestration.json`) | <n> |
| Lane limit (concurrent Builder sessions, from D2 §4) | <n> |
| Review-queue limit (from D2 §4) | <n>: no new card starts while more pull requests wait for human approval |
| Lanes in this schedule | <n, of which serial: n> |
| Most lanes running at once | <n, never above the lane limit> |

### 7a. Lanes (required)

| Lane | Cards, in order | Features | Starts after | Notes |
|---|---|---|---|---|
| L0 (serial) | TASK-000 | Enabler | — | Walking skeleton (Task 0, Adoption Task 0, or the contract-test enabling card in later releases) |
| L1 (example) | TASK-001 → TASK-004 | F-01 | L0 | Riskiest feature first |
| L2 (example) | TASK-005 → TASK-007 | F-02 | L0 | Separate tables from L1 |
| <Ln> | <TASK-nnn → TASK-nnn> | <F-nn, ...> | <Ln / TASK-nnn accepted> | <one line> |
| <Ln (serial)> | <TASK-nnn> | <F-nn> | <Ln> | <reason it fails the independence tests: shared contract / same tables / charter change> |

### 7b. Independence check (required)

Lanes may run in parallel only when all three tests hold. Cards that fail any test go into a serial lane, which runs alone. Task 0 is always serial lane L0; in the split layout, L0 holds one Task 0 card per repository, numbered consecutively from TASK-000.

| Lane pair | 1. Files in scope disjoint | 2. No dependency on a card in the other lane (except cards accepted before the lane starts) | 3. No shared contracts, tables through migrations, or charter | Parallel? |
|---|---|---|---|---|
| L1 / L2 (example) | yes | yes | yes (L1: orders tables; L2: catalog tables) | yes |
| <La / Lb> | <yes / no: files> | <yes / no: TASK-nnn> | <yes / no: CT-nn / table / charter> | <yes / no → serial lane> |

## 8. Existing-code obligations (optional; existing products only)

| Area touched | Characterization tests pinned by | Characterization tests retired (unlock on card) | Legacy tests classified (characterization / unit / quarantined) |
|---|---|---|---|
| <module / route> | <Adoption Task 0 / TASK-nnn> | <TASK-nnn: test IDs> | <counts or ref to gap report> |

## 9. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <question> | <TASK-nnn / F-nn> | <human approver / architect> | <yyyy-mm-dd> | open |

## 10. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <§ or ID> | <gap> | <backlog / branch / document> | <who> |

## 11. Traceability (required)

- Up: D2 session limit and lane policy <v>, D5 release scope <v>, stories <REQ-nnn ...>, NFR-nn and TS-nn items for enabling cards, D13 contracts <CT-nn ...>.
- Down: cards <TASK-nnn ...> (D19) with their lanes and dependencies (copied to `.sdlc/state.json`), journey tests <JT-Fnn-<release> ...>, rows in `docs/traceability.csv` (D20) with status committed / deferred.

## 12. Quality checklist (must-fix criteria)

Used by the Task design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every committed story maps to at least one card, and every acceptance criterion of a committed story is on exactly one card.
- [ ] No card covers two stories; every story spanning several cards (split layout: including stories spanning repositories, one card per repository, provider first) is listed in §2b-1 with the criteria each card takes.
- [ ] Every deferred and Won't story is marked in D20; deferred stories are not counted as gaps.
- [ ] Every CT-nn with a pending entry the committed set needs, and every NFR-nn it must meet, has exactly one owning card (§6).
- [ ] Every lane pair passes the three independence tests, or the cards sit in a serial lane; Task 0 is alone in L0 (split layout: only the Task 0 cards, one per repository).
- [ ] §4 dependencies and lanes match each card's own fields, so the CI check of `state.json` against this plan can pass.
- [ ] Build order follows the rule: Task 0, then features by priority and uncertainty, Must stories first within a feature.
- [ ] The most lanes running at once does not exceed the D2 lane limit.

<!-- AGENT GUIDANCE
Phase: Task Design (Phase 4). Produced by: Task design agent. Approved by: the human at the Task Design gate ("approves the committed set, the sizing, any story spread across several cards, the sequence and the lanes"); later changes to the committed set through a single-card Task Design approval.
Create mode: start from the approved D6/D7 stories for this release (with MoSCoW), D8 NFRs with owning release, D13 contracts, D16 test strategy (TS-nn), D17 charter, D10 and D35 for anything that changed since the design gate. Propose the committed set (§2), order features per Build order (§3), list every card with dependencies and position in feature (§4), one story per card by default, listing in §2b-1 any story covered by several cards and the criteria each takes, group cards into feature milestones (§5), assign every needed CT-nn and NFR-nn to exactly one open card (§6), and group the cards into lanes (§7) under the lane policy and session limit in D2: apply the three independence tests to every lane pair, put cards that fail them in a serial lane, and keep Task 0 alone in L0. Mark Should/Could choices and ordering rationale [proposed]; Must inclusion is [stated]. Update docs/traceability.csv with committed / deferred for every story. On a swap or deferral, append §2d, recompute positions, reassign CT/NFR ownership, and arrange the journey-test unlock on the feature's new last committed card or a journey-revision card.
Ingest mode: sources are existing backlogs, sprint plans, work breakdowns. Map items to stories and cards, tag [stated: <tool/ticket>]; items that are layer-shaped must be re-sliced into feature slices (tag the re-slice [proposed]). Put sprint dates and velocity assumptions aside (not a schedule). Gap list: stories with no source item, source items with no story, ownership of CT/NFR not derivable.
Reconstruct mode: from open branches, TODOs and partially built features: record what is already built or in flight per feature [inferred: <branch | file:line>], so cards do not rebuild it; the committed set itself is a human decision, never inferred. Gap list: partially built work with no story.
Must not: create tasks spanning more than one session; combine two stories on one card; create feature tasks with no requirement link; create layer tasks (a data layer, an API layer) that deliver no feature slice; add stories or features (intake goes to backlog; swaps are human decisions); decide a swap; move a card between lanes after approval without a human-approved change; schedule more lanes at once than the lane limit; write outside docs/04-tasks/ except docs/traceability.csv.
Gate check: "Every story in the committed set maps to at least one task card; every card links to a story or, for enabling tasks, to an NFR-nn or TS-nn item; every CT-nn that has or will have a pending entry and that the committed set needs is listed under Contracts implemented on exactly one open card, and every NFR-nn the committed set must meet is named under NFR tests owned on exactly one card; every acceptance criterion of a committed story is on exactly one card; every card fits one agent session; the build schedule's lanes are independent; the human approves the committed set, the sizing, any story spread across several cards, the sequence and the lanes. Deferred stories are marked in D20 and do not count as gaps."
-->
