---
id: D16
title: Test strategy
phase: 3
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D5, D6, D7, D8, D10, D11, D12, D13, D14, D15]
mode: create
---

# D16 — Test strategy

**Purpose:** Fixes the test levels, coverage expectations per level, test data approach and the test strategy items (TS-nn) that enabling cards link to, so tests derived from the acceptance criteria are approved before any code is written; approved by the human at the Design & Guardrail gate together with D10–D17.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "Unit coverage is measured by `<tool>` and reported in CI." `[inferred: .github/workflows/ci.yml:44]` (example)

## Scope and tooling (required)

- Release covered: `<MVP | R2 | ...>` (later releases: delta only)
- Test frameworks and runners per level: `<unit: ..., acceptance: ..., contract: ..., journey: ..., nfr: ...>` `[proposed]`
- Test folder layout follows the Repository structure: `tests/acceptance`, `tests/contract`, `tests/journey` (+ `helpers/`), `tests/nfr`, `tests/characterization`, `tests/unit` (or beside the code).
- Waits-for annotation in test files (fixed by the methodology; never a pending flag): `// @sdlc waits-for: CT-07`, `// @sdlc waits-for: F-03 release: MVP`, `// @sdlc waits-for: NFR-04`; comment marker per language (`//`, `#`, `--`): `<marker used in this project>`
- Nightly tag: `// @sdlc nightly`

## Test lifecycle (required)

Reproduced from the methodology's Test lifecycle table; fill the project-specific columns. The per-task loop, the review checklist and the write permissions refer to this table and never restate it.

| Level | Derived from | Written by, when | Approved by | Locked | Pending until | Lives in | Project tooling and naming |
|---|---|---|---|---|---|---|---|
| Acceptance (TC-nnn.n) | One acceptance criterion each | Builder, at the start of its card, before code | Human for high and medium review tier; Reviewer agent for low | Yes | Never pending: must pass at step 5 of its own card | tests/acceptance | `<framework; file per story: TC-014.spec.*>` |
| Contract (CT-nn) | One D13 operation, event or schema | Builder of Task 0 for the MVP (all D13 contracts; those serving only deferred stories stay pending with owner unassigned); Builder of a contract-test enabling card for new or changed contracts later; Builder of Adoption Task 0 for existing unchanged contracts (not pending, must pass at its step 5) and for new or changed CT-nn in the first increment (pending). Generated from approved contracts, never written by feature cards | Reviewer agent for generated tests; human for any revision through the unlock procedure | Yes | The card listing the CT-nn under Contracts implemented | tests/contract | `<generator; file per contract: CT-nn.spec.*>` |
| Journey (JT-Fnn-Rn; JT-Fnn-MVP for the MVP) | The committed stories of one Business feature, or a System feature with a user journey, per release; Enabler features have none | Builder of the feature's first card in the release; steps and assertions only, selectors and fixtures in unlocked helpers | Human, always | Yes (helpers unlocked) | The feature's last committed card in the release | tests/journey | `<framework; JT-Fnn-Rn.spec.*; helpers in tests/journey/helpers/>` |
| NFR (per NFR-nn) | A D8 target | Builder of the card that owns the NFR (Task 0 or the first card touching the target), named on the card | Human, always, for the tests; human judges the results | Yes | The owning card: cleared at its step 5, or after the next green nightly run for tests tagged nightly, recorded in D24 | tests/nfr | `<tools per NFR kind: load, a11y, security; NFR-nn.*>` |
| Characterization (existing products) | Current behavior the card must keep | Builder of Adoption Task 0 for areas the committed set touches; later cards for areas not yet covered. Baseline lists areas in the gap report and writes no tests | Human confirms the behavior is intended | Yes | Never pending | tests/characterization | `<framework; CH-nnn, by area>` |
| Unit | The agent's implementation choices | Builder, during implementation, to the D16 coverage rule restated in the charter | Reviewer agent checks coverage | No | n/a | tests/unit or beside the code | `<framework; coverage tool>` |
| UAT (D29) | Committed features at the release's depth | Task design agent drafts; Validation agent finalizes; business users run | Human sign-off | n/a | n/a | docs/04-tasks/uat-draft.md, then docs/06-validate/ | `<format>` |

## Where each level lives and runs (required in the split layout, otherwise "one repository: every level lives under `tests/` and runs in its CI")

In the split layout, each repository that holds locked tests has its own `.sdlc/test-lock.json` and `.sdlc/pending.json`, written only by the orchestrator and checked by that repository's own CI. Test lifecycle rules 2–5 apply per repository.

| Level | Lives in (repository and folder) | Runs in | Notes |
|---|---|---|---|
| Acceptance | The card's repository, `tests/acceptance` | That repository's CI, against the other side's contract stub generated from D13 | Every criterion sits on exactly one card, in the repository where it can be tested |
| Contract | Provider side in the provider's repository, consumer side in each consumer's repository, `tests/contract` | Each repository's CI | Both sides generated from the same approved D13 spec |
| Journey | Product repository, `tests/journey` | Integration pipeline (product repository), with every code repository checked out at recorded commits | Written on a feature's first card through a linked pull request in the product repository; the last card needs a green integration run on its branch |
| NFR | `<the repository that owns the target, or the product repository for end-to-end targets>` | `<that repository's CI / integration pipeline / nightly>` | |
| Characterization | The repository whose behavior is pinned, `tests/characterization` | That repository's CI | |
| Unit | The card's repository | That repository's CI | |

Integration pipeline: `<tool>`; runs after every merge to a code repository's `main`, nightly, and on demand for a card branch; each run is appended to the product repository's `.sdlc/events.json` (`integration-run`), and a green run's commits go to `state.json` (`last_green_integration`) and form the release candidate. `[proposed]`

## Coverage expectations per level (required)

| Level | Coverage rule | How measured | Enforced where | Provenance |
|---|---|---|---|---|
| Acceptance | One test per acceptance criterion of the committed set; 100 percent of AC-nnn.n have a TC-nnn.n | Traceability matrix (D20/D28) | Task Design gate, Validate gate | `[stated]` |
| Contract | Every CT-nn in D13 has a contract test; existing unchanged contracts pass at Adoption Task 0 | tests/contract vs D13 index | Task 0 / Adoption Task 0 acceptance; CI | `[stated]` |
| Journey | One per Business feature (and System feature with a journey) per release, asserting the release's depth | D20 position in feature | Feature's first and last card | `[stated]` |
| NFR | Every NFR-nn the committed set must meet has a test owned by exactly one card | D20 NFR tests owned | Task Design gate | `[stated]` |
| Characterization | Every area of existing code a committed card touches and must keep | Gap report areas vs tests/characterization | Adoption Task 0 and each card on existing code | `[stated]` |
| Unit | `<e.g. ≥ 80 percent line and branch coverage on changed files; no card lowers overall coverage>` — this rule is restated verbatim in the charter (D17, Definition of done) | `<coverage tool, threshold in CI>` | Step 5 checks; Reviewer agent | `[proposed]` (example) |

What unit coverage means in this project (restated in the charter): `<the exact rule: scope (changed files or whole repo), metric (line, branch), threshold, exclusions>` `[proposed]`

## Test strategy items (TS-nn) (required)

Items that enabling cards (Task 0, Adoption Task 0, contract-test enabling cards, later enabling tasks) link to instead of a story. Every Enabler feature in the release must trace to an NFR-nn or a TS-nn.

| TS-nn | Item | What done looks like (observable check) | Enabler feature (F-nn) | Implemented by card | Provenance |
|---|---|---|---|---|---|
| `<TS-01>` | `<CI pipeline runs every level on each card branch and on merge>` | `<CI green on the empty application; lock manifest and pending registry checks active>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-02>` | `<contract tests generated from D13>` | `<tests/contract has one file per CT-nn; pending entries registered>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-03>` | `<nightly job>` | `<nightly workflow runs tagged tests and appends to events.json>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-04>` | `<lock manifest and pending registry CI checks>` | `<CI rejects edits to locked files and unauthorized .sdlc/ changes>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-05>` | `<security scanning (SAST, dependency audit)>` | `<scan configured and blocking>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-06>` | `<test data and fixture tooling>` | `<seed and fixture commands documented in charter Commands>` | `<F-12>` | `<TASK-000>` | `[proposed]` (example) |
| `<TS-07>` (split layout only) | `<integration pipeline in the product repository>` | `<checks out every code repository at recorded commits, runs the journey tests, logs integration-run events; green on the empty application>` | `<F-nn>` | `<the product repository's Task 0 card>` | `[proposed]` (example) |

## Test data approach (required)

- Synthetic data generation and fixtures per level (acceptance, contract, journey): `<tool, location, ownership>` `[proposed]`
- Journey fixtures live in unlocked `tests/journey/helpers/`; a helper change may not weaken a locked assertion.
- Development environment data: `<seeded / reset on deploy>`
- Staging data: `<production-like, anonymized per D15 controls C-nn>`
- Personal and sensitive data rule (D15): `<never in fixtures; masked in staging>`
- External system test doubles and sandboxes (D13 external contracts): `<mocks, contract stubs, sandbox accounts>`

## Nightly job (required)

Task 0 sets up the nightly job.

| Item | Value |
|---|---|
| Schedule | `<cron, time zone>` |
| What runs | Tests tagged nightly (excluded from the per-card suite): `<NFR load / soak tests, long-running suites>`; also runnable on demand on a card branch and in Validate |
| Where it runs | `<development environment \| dedicated runner>` |
| Result recording | Orchestrator appends each run to `.sdlc/events.json`; a green run lets the orchestrator clear the owning card's nightly pending entries at the next session and record the result in that card's D24; a red run produces a defect card |
| Alerting | `<channel>` |
| Owner | `<role>` |

## Per-level details (optional)

- Acceptance tests: Given/When/Then mapping convention, fixture scope, isolation rules: `<...>`
- Contract tests: generator, what each asserts (schema validity, status codes, error envelope, example round-trip), consumer-side vs provider-side: `<...>`
- Journey tests: browser or client runner, data-testid usage from D14, retry and flake policy: `<...>`
- NFR tests: per NFR kind (performance, load, accessibility, security), environment and pass thresholds from D8: `<...>`
- Characterization tests: golden-master or snapshot approach, legacy test classification outcome (characterization / unit / quarantined): `<...>`

## Automated checks at step 5 and merge (required)

| Check | Tool | Blocking | Provenance |
|---|---|---|---|
| Full test suite: all non-pending tests pass, only pending tests may fail (nightly-tagged excluded) | `<runner>` | yes | `[stated]` |
| Lint | `<tool>` | yes | `[proposed]` |
| Type check | `<tool>` | yes | `[proposed]` |
| Security scan | `<tool>` | yes | `[proposed]` |
| Lock manifest and pending registry verification (`.sdlc/`; in the split layout, each repository checks its own) | CI check from Task 0 | yes | `[stated]` |
| Split layout only: green integration run with the card's branch in place of its repository's `main`, for a card that clears a journey test | Integration pipeline | yes | `[stated]` |
| Unit coverage rule | `<tool>` | yes | `[proposed]` |

## Existing test estate (required for existing products, otherwise "not applicable")

| Suite or folder | Count | Evidence | Proposed classification (characterization / unit / quarantined) | Human decision | Provenance |
|---|---|---|---|---|---|
| `<tests/legacy/>` | `<n>` | `[inferred: <path>]` | `<...>` | `<pending Adoption Task 0>` | `[inferred: <path>]` (example) |

Existing CI and coverage: `<...>` `[inferred: <ci file:line>]`

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<architect / QA lead / platform owner>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Unit coverage threshold>` | `<no coverage configured in CI>` | `<team decision at gate>` (example) |

## Traceability (required)

- Up: NFRs `<NFR-nn...>`, criteria `<AC-nnn.n...>`, contracts `<CT-nn...>`, features `<F-nn...>` (Enabler features linked to TS-nn), D15 controls `<C-nn...>`
- Down: test strategy items `<TS-nn...>`, enabling cards `<TASK-000, TASK-nnn...>`, tests `<TC-nnn.n, CT-nn, JT-Fnn-Rn, NFR-nn>`, charter sections (D17 Definition of done, Commands), D26 results

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every test level in the Test lifecycle table has a tool, a location and an owner.
- [ ] Every NFR-nn has a test level and, where needed, a nightly suite.
- [ ] The unit coverage rule is stated precisely enough for D17 to restate it verbatim.
- [ ] Every TS-nn item a card can link to has an ID and an observable outcome.
- [ ] Test data excludes production and personal data, matching D1's access exclusions.
- [ ] The lock and pending policy matches the methodology's Test lifecycle rules.
- [ ] Split layout: every level names the repository it lives in and where it runs; the integration pipeline has a TS-nn item.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D15 and D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10–D17 in one approval.
Create mode: Start from D8 targets, D7 criteria, D13 contracts, D14 flows, D15 controls and D10/D11 stack decisions. Reproduce the Test lifecycle table unchanged and add only the project-specific tooling column; never alter the methodology columns. Set the unit coverage rule precisely, because D17 restates it and the Reviewer agent enforces it. Define TS-nn items for every piece of platform test work so Task 0 and later enabling cards have something to link to, and so every Enabler feature traces to an NFR-nn or TS-nn. Tag everything [proposed] until confirmed.
Ingest mode: Sources are existing test plans, QA strategies, CI documentation, coverage policies. Map with [stated: <document>] citations onto the levels above; a source level that does not match one of the seven levels is mapped to the nearest and noted in the gap list; unfilled required sections go to the gap list.
Reconstruct mode: Read test suites, test configuration, CI workflows, coverage reports, nightly schedules. Existing coverage and tooling are high reliability with file:line citations. Fill the Existing test estate section with a proposed classification for each legacy suite; the human decides at Adoption Task 0. Write no tests in Baseline; list areas to characterize in the gap report. A statement without a citation is rejected.
Must not: Write production code or tests; finalize decisions without human choice; restate the Test lifecycle rules in other documents (they reference this table); widen scope in Ingest or Reconstruct mode.
Gate check: "All of D10–D17 approved together, so the charter cannot contradict the architecture; every Enabler feature in the release traces to an NFR-nn or TS-nn item." Activity: "Define the test strategy: test levels (see Test lifecycle), coverage expectations per level, test data. A contract is one operation, event or schema with an ID (CT-nn); every contract gets a contract test. Test strategy items that cards link to carry IDs (TS-nn)." Test lifecycle: "Before code. Every level except unit tests exists before the code it verifies." "Task 0 sets up the nightly job."
-->
