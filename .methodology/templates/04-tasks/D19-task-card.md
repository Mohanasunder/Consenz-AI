---
id: D19
title: TASK-<nnn> <title>
phase: 4
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D6, D7, D8, D13, D16, D17, D18]
mode: create
---

**Purpose:** Give one agent session everything it needs, and nothing more, to deliver one vertical slice of one feature test-first; the human checks size and sequence and approves the card at the Task Design gate (or a single-card Task Design approval), then approves its tests before code and accepts its change in Build & Verify.

Provenance legend: `[stated]` · `[stated: <source>]` (cite file/section) · `[proposed]` · `[inferred: <evidence>]` (citation required) · `[confirmed]`.
Example: `Files in scope: src/orders/status.ts [inferred: existing module serving route /orders/:id, src/routes.ts:88]`.

File: `docs/04-tasks/cards/TASK-<nnn>.md`. Card type: <feature task / enabling task (Task 0, Adoption Task 0, contract-test enabling, other enabler) / journey-revision card / defect card / rework card / hotfix card TASK-H-nnn>.

## 1. Card (required)

Reproduces the Task card anatomy. Every field is present on every card; write "none" or "n/a" rather than leaving a row out, so Ingest can report unfilled fields. Fields marked (optional) may be "n/a" on cards of the other kind.

| Field | Content |
|---|---|
| ID and title | TASK-<nnn>: <imperative title, one line> |
| Feature and release | <F-nn> (<Business / System / Enabler>), <MVP / R2>, story MoSCoW <Must / Should / Could> |
| Contracts implemented | <CT-nn, CT-nn, or "none">: their pending contract tests must pass when the card ends |
| Spec versions | D3 <v>, D5 <v>, D6/D7 <v>, D8 <v>, D10 <v>, D11 <ADR-nnn ...>, D12 <v>, D13 <v>, D14 <v>, D15 <v>, D16 <v>, D17 <v> |
| Enabling-task checklist (optional: enabling tasks only) | <observable checks that count as done, in place of acceptance criteria, or "n/a"> — detail in §3 |
| Characterization tests (optional: existing code only) | <behavior the card must keep, pinned before the change, or "n/a"> — detail in §4; retirements go under Locked tests to revise or retire |
| NFR tests owned | <NFR-nn (test IDs; per-card or nightly), or "none">: must pass at step 5, except nightly tests, which stay pending until the next green nightly run |
| Locked tests to revise or retire | <test IDs and reason, or "none"> — detail in §5; empty on most cards |
| Goal | <one sentence on the behavior delivered> |
| Requirements covered | One story and its criteria: <REQ-nnn: AC-nnn.1, AC-nnn.2>; when the story spans several cards, the subset of its criteria this card covers (<REQ-nnn: AC-nnn.3, AC-nnn.4>; other cards: <TASK-nnn>). Never two stories. Enabling, defect and hotfix cards: <NFR-nn / TS-nn / defect reference> instead |
| Acceptance criteria | <copied or referenced from D7> — detail in §2 |
| Tests to write first | <named test cases derived from the criteria> — detail in §6 |
| Files in scope | <files or modules the agent may create or change, typically under ten> — detail in §7 |
| Context pack | <links to the spec sections, contracts and ADRs this task needs, plus change summaries and touched files of earlier accepted cards in the same feature; nothing more> — detail in §8 |
| Dependencies | <TASK-nnn, ... that must be accepted first, or "none"> |
| Review tier | <High / Medium / Low> — sets review depth |
| Uncertainty | <High / Normal> — high cards are built early; reason: <one line> |
| Position in feature | <first / middle / last / first and last> — computed over the feature's committed cards for this release |
| Journey test | <JT-Fnn-<release>>: <first: write it as a failing test (steps and assertions locked; selectors and fixtures in unlocked helpers) / middle: leave pending / last: must make it pass / first and last: both / n/a (Enabler)>. Split layout: the journey test lives in the product repository; a first card writes it in a linked pull request there (journey test only, approved at the same test gate, merged with the card); a last card passes step 5 only with a green integration run on its branch |
| Out of scope | <what this task must not touch> — detail in §9 |
| Lane | <Ln> from the D18 build schedule (L0 for Task 0); copied with Dependencies into `.sdlc/state.json` at the Task Design gate |
| Repository | <repository ID from D1 §3.2>: the one repository this card changes; in the one-repository layout, that repository. A story whose slice spans repositories is covered by one card per repository, provider first, each criterion on the card in whose repository it can be tested |
| Branch and pull request | `card/TASK-<nnn>` from `main` in the card's repository (hotfix: from the release tag); one pull request per card, in that repository; squash-merged by the orchestrator only. Split layout: plus the journey-test linked pull request in the product repository on a first card |

## 2. Acceptance criteria (required for feature tasks)

Copied from D7 so the Builder does not open the PRD. One to four criteria; more means the story is covered by several cards, each taking a subset of its criteria (D6 and D7 do not change). Every criterion of the story is on exactly one card.

| AC ID | Given | When | Then | Test to write (TC) | Provenance |
|---|---|---|---|---|---|
| AC-<nnn>.<n> | <context> | <action> | <observable result> | TC-<nnn>.<n> | [stated: D7 REQ-<nnn>] |

## 3. Enabling-task checklist (required for enabling tasks, otherwise "n/a")

| # | Observable check | How verified | Links to |
|---|---|---|---|
| 1 | <e.g. CI green on the skeleton> | <pipeline run URL / command> | <TS-nn / NFR-nn> |
| 2 | <e.g. security scan configured and reporting> | <...> | <...> |

## 4. Characterization tests (required for cards on existing code, otherwise "n/a")

| Test ID / file | Behavior kept (one line) | Evidence of current behavior | Pinned by (this card / Adoption Task 0 / TASK-nnn) | Human confirmed intended? |
|---|---|---|---|---|
| <CH-nnn, tests/characterization/...> | <one line> | [inferred: <file:line / route>] | <card> | <yes / pending> |

## 5. Locked tests to revise or retire (required; "none" if empty)

Unlock procedure: human approves at the test gate regardless of tier; orchestrator removes IDs from the lock manifest and pending registry; Builder edits; test gate re-approves; orchestrator re-locks. A card carrying unlocks has two passes through the test gate. The listed files are added to Files in scope.

| Test ID | File | Revise / retire | Reason | Trigger (wrong test / wrong criterion (living spec rule first) / revised contract / journey changed by this release / characterization retired / journey asserting deferred behavior) | Approved by, date |
|---|---|---|---|---|---|
| <TC-nnn.n / JT-Fnn-Rn / CT-nn / CH-nnn> | <path> | <revise / retire> | <one line> | <trigger> | <blank until test gate> |

## 6. Tests to write first (required)

Everything except unit tests exists before the code. On every card other than Task 0, Adoption Task 0 and contract-test enabling cards, the Builder confirms pending contract tests exist for every CT-nn under Contracts implemented and does not write or edit them.

| Test | Level | Derived from | File | Locked after approval | Pending until | Approver |
|---|---|---|---|---|---|---|
| TC-<nnn>.<n> <name> | Acceptance | AC-<nnn>.<n> | tests/acceptance/<...> | yes | never (passes at this card's step 5) | <human (high/medium) / Reviewer agent (low)> |
| JT-F<nn>-<release> <name> | Journey | committed stories of F-<nn> this release | tests/journey/<...> (helpers unlocked) | yes | feature's last committed card | human |
| <nfr test> | NFR | NFR-<nn> | tests/nfr/<...> | yes | this card's step 5 / next green nightly run | human |
| CH-<nnn> <name> | Characterization | current behavior | tests/characterization/<...> | yes | never | human |
| CT-<nn> (confirm exists; enabling cards generate) | Contract | D13 <operation> | tests/contract/<...> | yes | this card (if listed under Contracts implemented) | Reviewer agent |

Unit tests: written during implementation to the D16 coverage rule in the charter; never locked.

## 7. Files in scope (required)

| Path | Create / change | Why | Provenance |
|---|---|---|---|
| <src/...> | <create / change> | <one line> | <tag> |
| <tests/...> | <create> | <test files from §6> | [stated] |
| <migration> | <create> | <tables touched: ...> (cards touching the same tables run in sequence) | <tag> |

Lane: <Ln>, per the D18 build schedule. Files in scope must be disjoint from cards in lanes that run in parallel; a card touching shared contracts, the same tables through migrations, or the charter sits in a serial lane, which runs alone.

Split layout: every path is in the card's repository (paths are relative to that repository's root). The one exception is a first card's journey test, listed here with the product repository named (`product: tests/journey/JT-Fnn-Rn.*`).

## 8. Context pack (required)

Only what this card needs. The Builder loads: charter (D17; in the split layout, the product charter plus the charter of the card's repository), this card, this pack, the feature handoff note `docs/05-build/features/F-<nn>.md` if it exists, and the methodology definitions. Nothing else.

| Item | Location (file and section) | Why needed |
|---|---|---|
| Story and criteria | docs/02-requirements/prd.md § REQ-<nnn> | criteria |
| NFR targets | docs/02-requirements/nfr.md NFR-<nn> | <reason or omit> |
| Contracts | docs/03-design/contracts/<CT-nn file> | <operation / schema> |
| Data model section | docs/03-design/data-model.md § <entity> | <reason> |
| ADRs | docs/03-design/adr/ADR-<nnn>-<slug>.md | <decision that constrains this card> |
| UX flow and data-testid names | docs/03-design/ux/<file> | <screen / flow> |
| Test strategy items | docs/03-design/test-strategy.md TS-<nn> | <level / data rule> |
| Glossary terms | docs/02-requirements/glossary.md: <terms> | naming |
| Earlier accepted cards in this feature | docs/05-build/summaries/TASK-<nnn>.md; touched files: <list> | continuity |
| Feature handoff note | docs/05-build/features/F-<nn>.md | <exists / none yet> |

## 9. Out of scope (required)

- <behavior, file, contract or feature this card must not touch>
- <deferred story REQ-nnn of the same feature: do not build>
- <design decision: if undecided, stop; it goes back to Design & Guardrail>

## 10. Sizing check (required)

| Rule | Holds? |
|---|---|
| One to four acceptance criteria (enabling tasks: a short checklist) | <yes / no → split> |
| Files in scope listed by name, typically under ten | <yes / no → split> |
| Tests run in minutes, not hours (nightly tests excluded) | <yes / no → split or tag nightly> |
| Covers one story only (or a subset of one story's criteria) | <yes / no → split> |
| Changes one repository only (journey-test linked pull request excepted) | <yes / no → split by repository, provider first> |
| No design decision left open | <yes / no → back to Design & Guardrail first> |
| Fits one agent session | <yes / no> |

## 11. Variants (reference; delete rows that do not apply)

| Variant | What changes on this card |
|---|---|
| Task 0 (TASK-000, MVP only) | Enabling task; no story: Requirements covered names TS-nn and NFR-nn. Checklist: repository scaffold, CI pipeline, test harness, lint, type checks, security scanning, contract tests generated from all D13 contracts (registered pending by the orchestrator; deferred-only contracts stay unassigned), the CI checks from `.methodology/ci/` (its workflows copied into `.github/workflows/` with the test step filled in from the charter, writing JUnit XML; see `.methodology/ci/README.md`): locked tests unchanged, pending registry, `state.json` cards, dependencies and lanes against the approved D18, `orchestration.json` against D2, `.sdlc/` written only by the orchestrator, and only pending tests may fail; nightly job, branch protection on `main` (no direct pushes, CI must pass, one human approval, squash merge), CODEOWNERS requiring a human owner group for `tests/`, `.sdlc/`, `.methodology/`, `.github/workflows/` and `CLAUDE.md`, pull request template from the methodology assets, empty application deployed by CI to the shared development environment, charter Commands section completed (the only CLAUDE.md write a Builder makes). Human provisions CI credentials. Enforcement files are added to the lock manifest on acceptance. |
| Task 0 or Adoption Task 0 in the split layout | One card per repository, the product repository included (its card builds the integration pipeline and the journey test harness), all in serial lane L0, numbered consecutively from TASK-000. Each card's checklist covers its own repository: CI, the lock and pending checks against that repository's `.sdlc/test-lock.json` and `.sdlc/pending.json`, CODEOWNERS, pull request template, contract tests for its side, and the Commands of its repository charter. The orchestrator re-checks each repository's required checks after acceptance. |
| Adoption Task 0 (existing products, first increment) | As Task 0, scoped to what is missing, plus: contract tests for existing unchanged contracts once the human confirms the D13 contracts (not pending; must pass at step 5); pending tests for new or changed CT-nn in the first increment; characterization tests for behavior the committed set keeps in the areas it touches; classification of each legacy test with the human as characterization (locked), unit (unlocked) or quarantined (listed in the gap report). |
| Contract-test enabling card (later releases, or a contract change mid-release) | Single-card Task Design approval if mid-release. Contracts implemented names the new or changed CT-nn; the card generates their tests (Reviewer agent approval) or revises existing ones through the unlock procedure (§5, human approval); the orchestrator registers them pending against this card, which clears them on acceptance. Requires the ADR for a changed contract. Takes Task 0's place at the start of each later release; card IDs continue. |
| Journey-revision card | Single card created when no open committed card of the feature remains and its journey test must be revised or retired (deferral, swap, stories added to a feature whose current-release journey test is locked). Carries the unlock in §5; Journey test field names the JT to revise and the new JT-Fnn-Rn if one is written. |
| Defect card | Defect against an existing criterion: adds a locked regression test (TC-nnn.na); the original test is never edited. Single-card Task Design approval, then Build & Verify. A failing nightly NFR run also produces one. |
| Rework card | Accepted card whose story changed (D35 spec change): Spec versions names the new version; Locked tests to revise or retire lists the tests written against the old version. |
| Hotfix card (TASK-H-nnn) | Emergency declared by the human and recorded in D34. Branches from the production release tag with that tag's .sdlc/ state; runs the normal loop without the development-environment deploy; targeted Validate on staging (affected suites plus smoke test) with precedence over any release candidate; go decision; promotion; merged back to main under the three-way merge. Still needs a story and criteria. |

## 12. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <question> | <AC-nnn.n / file> | <human approver / architect> | <yyyy-mm-dd> | open |

## 13. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <§ or field> | <gap> | <ticket / branch / file> | <who> |

## 14. Traceability (required)

- Up: F-<nn>, REQ-<nnn> (AC-<nnn>.<n> ...), CT-<nn>, NFR-<nn>, TS-<nn>, ADR-<nnn>.
- Down: TC-<nnn>.<n>, JT-F<nn>-<release>, NFR-<nn> tests, CH-<nnn>, D23 `docs/05-build/summaries/TASK-<nnn>.md`, D24 `docs/05-build/reviews/TASK-<nnn>.md`, pull request <link> and squash commit <sha>, rows in `docs/traceability.csv`.

## 15. Quality checklist (must-fix criteria)

Used by the Task design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The card covers one story and its criteria, or a stated subset of one story's criteria with the sibling cards named; enabling, defect and hotfix cards link to NFR-nn, TS-nn or the defect instead.
- [ ] Every field in §1 is filled or says "none" / "n/a"; Lane and Dependencies match the D18 build schedule.
- [ ] Criteria are copied from D7 with IDs, and §6 has one acceptance test per criterion; Files in scope are named, typically under ten, and include test files, migrations and any unlocked files.
- [ ] The sizing check holds on every row; no design decision is left open.
- [ ] Position in feature and the journey test obligation agree with the feature's committed cards for the release.
- [ ] Contracts implemented and NFR tests owned name only items no other open card owns.
- [ ] The context pack holds pointers to sections only, nothing the card does not need.
- [ ] Repository names one repository from D1 §3.2 and every file in scope is in it (a first card's journey test in the product repository excepted); in the split layout, a story spanning repositories has one card per repository, provider first, each criterion on exactly one of them.

<!-- AGENT GUIDANCE
Phase: Task Design (Phase 4). Produced by: Task design agent. Approved by: the human at the Task Design gate (size, sequence, review tier, uncertainty); mid-release cards (swap, defect, rework, contract-test enabling, journey-revision, hotfix) through a single-card Task Design approval. In Build & Verify the card's tests are approved at the test gate (human for High and Medium; Reviewer agent for Low; human always for journey, NFR, characterization tests and any unlock) and its pull request approved by a person (for low-tier cards, the D2 low-risk acceptance option may apply) and squash-merged by the orchestrator.
Create mode: start from the committed set and order in D18; one story, one card by default; a story too big for one session is covered by several cards, each with a subset of its criteria, and the split is approved at the gate; never combine two stories on one card. Copy the criteria from D7 into §2 rather than referencing them, so the Builder never opens the PRD. Derive §6 from the criteria, the card's position in feature, its Contracts implemented and NFR tests owned. Record the spec versions the card was written against. Name files in scope precisely; include test files, migrations and the helper files of any unlock. Set review tier from the Review tiers table and uncertainty from whether the card tests an unproven assumption; they are different things. Build the context pack as pointers to sections, not pasted text, and add change summaries and touched files of earlier accepted cards in the feature. Compute position in feature over the feature's committed cards for the release and recompute on any swap or deferral. Set Lane and Dependencies to match the D18 build schedule. Set Repository from D1 §3.2; in the split layout, a story whose slice spans repositories gets one card per repository, provider first (the card listing the CT-nn under Contracts implemented), consumer depending on it; each criterion goes on the card in whose repository it can be tested; these are parts of one vertical slice, not layer tasks. Tag your slicing and sequencing choices [proposed]; content copied from approved specs is [stated: <doc §>].
Ingest mode: sources are existing backlogs, sprint plans, work breakdowns, tickets. Map a source item to a card only if it is a vertical slice of one feature with a story; re-slice layer-shaped items and tag [proposed]. Keep the source ticket ID in a note. Gap list: items with no story, no criteria, no files identifiable, or no testable outcome.
Reconstruct mode: from open branches, TODOs and partially built features: record what already exists for this slice in §8 and §7 [inferred: <branch | file:line>] so the Builder extends rather than rebuilds; for existing code, fill §4 with the behavior to keep, each line citing evidence. The card's goal and criteria are never inferred; they come from approved D6/D7.
Must not: create tasks spanning more than one session; put two stories on one card; let a card change more than one repository (the journey-test linked pull request excepted); create feature tasks with no requirement link; create layer tasks (a data layer, an API layer) that deliver no feature slice; leave a design decision open on the card; copy more into the context pack than the card needs; write contract tests on a feature card (enabling cards only); edit approved tests (unlock procedure only); write outside docs/04-tasks/ except docs/traceability.csv.
Gate check: "Every story in the committed set maps to at least one task card; every card links to a story or, for enabling tasks, to an NFR-nn or TS-nn item; every CT-nn that has or will have a pending entry and that the committed set needs is listed under Contracts implemented on exactly one open card, and every NFR-nn the committed set must meet is named under NFR tests owned on exactly one card; every acceptance criterion of a committed story is on exactly one card; every card fits one agent session; the build schedule's lanes are independent; the human approves the committed set, the sizing, any story spread across several cards, the sequence and the lanes." Task sizing: "One to four acceptance criteria (enabling tasks: a short checklist instead); Files in scope you can list by name, typically under ten; Its tests run in minutes, not hours; No design decision left open." Per-task exit (Build & Verify): "Approved tests pass, all automated checks are clean, and the human accepts the change."
-->
