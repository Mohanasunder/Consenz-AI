---
id: D17
title: Agent charter (CLAUDE.md)
phase: 3
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D8, D10, D11, D12, D13, D15, D16]
mode: create
---

# Agent charter — <project name>

**Purpose:** The short, imperative rulebook loaded into every build session, written for the agent from the approved design decisions, and approved by the human at the Design & Guardrail gate together with D10–D16; Task 0 completes Commands and review adds Learned rules (D25). This file is `CLAUDE.md` at the repository root; it says *what*, the architecture document says *why*. In the split layout, this file is the product charter at the product repository's root (all sections, product-wide), and each code repository has its own `CLAUDE.md` built from the Repository charter appendix below; both are D17.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. In Reconstruct mode every rule cites the code that shows the convention. Example: "Use `snake_case` for database columns." `[inferred: src/db/migrations/0001_init.sql:8]` (example)

Load with: your task card, its context pack, the feature handoff note if one exists, and the methodology definitions. In the split layout, also load the `CLAUDE.md` of your card's repository. Nothing else.

## Stack and structure (required)

Completed in Design & Guardrail.

- Languages and versions: `<...>` `[proposed]`
- Frameworks and major libraries (name and version): `<...>`
- Package manager and lockfile: `<...>`
- Folder layout you may work in:
  - `src/` — `<module layout, one line each>`
  - `tests/acceptance`, `tests/contract`, `tests/journey` (+ `helpers/`), `tests/nfr`, `tests/characterization`, `tests/unit`
  - `docs/` — specifications; read what your context pack names, nothing more
  - `infra/`, `.github/` — only when your card's Files in scope lists them
- Environments: development (CI deploys every accepted card), staging (release candidates and hotfixes), production (promotion after a go decision). You deploy to none of them; CI does.
- Decision references you must respect: `<ADR-nnn: one line each>`

## Conventions (required)

Completed in Design & Guardrail. Imperative, one rule per line.

- Naming: `<files, types, functions, DB columns, API fields, data-testid per D14>` `[proposed]`
- Error handling: `<pattern; error envelope per D13 shared schema; never swallow errors>`
- Logging: `<library, structured fields, levels; never log secrets or personal data (D15 C-nn)>`
- Validation: `<validate every input at the contract boundary against the D13 schema>`
- Data access and migrations: `<pattern; one migration per change inside the feature slice; naming>`
- API and events: `<conform to the D13 spec file; contract tests are the authority>`
- UI: `<component library, state pattern, accessibility rules per NFR-nn, data-testid names from D14>`
- Tests: `<file naming per D16>`; one acceptance test per criterion, named TC-nnn.n; characterization tests CH-nnn; contract, journey and NFR tests carry `// @sdlc waits-for: CT-nn` / `F-nn release: <release>` / `NFR-nn` in their first ten lines; nightly tests carry `// @sdlc nightly` (comment marker per language)
- Security rules from D15: `<one line each>`
- `<project-specific convention>` `[proposed]`

## Source control (required)

Completed in Design & Guardrail. GitHub flow; the task card is the ticket.

- Work on one branch per card, cut from `main` and named `card/TASK-nnn` (hotfix: `card/TASK-H-nnn`, cut from the production release tag). Start a card only when its dependencies are merged.
- Start every commit message with the card ID: `TASK-014: <what changed>`. Commits inside the branch are free-form and are not reviewed one by one.
- Open one pull request per card, using the repository's pull request template. Its description is your change summary (D23); link the card.
- Push your branch and open the pull request. Never merge, never push to `main`, never change branch protection, CODEOWNERS or workflows. The orchestrator squash-merges after a human approves.
- If your merge conflicts, rebase on `main` when the orchestrator asks; your tests re-run and the change goes back through the card review and human approval.
- Split layout only: work only in your card's repository (the card's Repository field); the branch and the pull request live there. If your card is the first of a feature, also open a linked pull request in the product repository holding only the journey test; it is approved at the same test gate and merged with your card.
- `<project-specific source control rule>` `[proposed]`

## Forbidden actions (required)

Completed in Design & Guardrail. Never do these.

- Do not edit, delete or rename a locked test (`tests/acceptance`, `tests/contract`, `tests/journey` steps and assertions, `tests/nfr`, `tests/characterization`). The only way a locked test changes is the unlock procedure: the IDs and reasons are listed on your card under Locked tests to revise or retire, a human has approved the unlock, and the orchestrator has removed them from the lock manifest. Then, and only then, edit the files named.
- Do not change a journey helper in a way that weakens a locked assertion.
- Do not write or edit contract tests on a feature card. Confirm that a pending contract test exists for every CT-nn under Contracts implemented; make it pass.
- Do not write a test after the build to cover it. Every level except unit tests exists before the code it verifies.
- Do not read or write secrets or production configuration. Deployment runs through the CI pipeline, triggered by a human after the go decision.
- Do not change a contract (D13) or the data model (D12) without an ADR that your context pack names.
- Do not add a dependency without approval recorded on your card or in D34.
- Do not touch files outside your card's Files in scope. Do not write to `.sdlc/`, `.methodology/`, `docs/05-build/reviews/`, or this file (Task 0 may complete Commands only).
- Do not widen scope. If the card cannot be completed within its scope, stop, write a blocker note in the change summary, and end.
- Do not code around a spec conflict. If a spec is wrong, stop; the living spec rule runs first.
- Do not take new requirements, stories or features mid-card. Log the request in the change summary; the human decides.
- Do not accept or merge your own change; a person approves the pull request and the orchestrator merges it.
- `<project-specific prohibition>` `[proposed]`

## Definition of done (required)

Completed in Design & Guardrail. A card is done when all of these hold.

- Within the task, build the thinnest end-to-end path first, then widen.
- All non-pending tests pass and only pending tests fail. A test is pending only if its waits-for ID (CT-nn, F-nn with release, or NFR-nn) resolves to an open card other than yours, or to no open card and is not marked existing in D13 or D20, or it is tagged nightly and owned by your card. Tests tagged nightly are excluded from your per-card run.
- Your card may not end with a pending entry it owns, except nightly NFR entries, which the orchestrator clears after the next green nightly run.
- Acceptance tests: one per criterion on your card, written before code, approved at the test gate, passing at step 5. Never pending.
- Contract tests: every CT-nn under Contracts implemented has its pending contract test passing.
- Journey test: if your Position in feature is first, you wrote `JT-Fnn-Rn` as a failing test (steps and assertions only; selectors and fixtures in `tests/journey/helpers/`); if last, it passes; if first and last, both. In the split layout, the journey test lives in the product repository, and a last card passes only when the integration pipeline, run with your branch in place of your repository's `main`, is green.
- NFR tests: every NFR-nn under NFR tests owned passes at step 5, or is tagged nightly and registered pending.
- Characterization tests (existing code): the behavior your card must keep is pinned before the change and still passes; tests you retire are listed under Locked tests to revise or retire and were approved at the test gate.
- Unit tests: written during implementation to the D16 coverage rule: `<restate the D16 unit coverage rule verbatim here>`. Never locked.
- Lint, type and security checks clean. Lock manifest verified.
- Change summary (D23) written at `docs/05-build/summaries/TASK-nnn.md`: what changed, why, requirements covered, known gaps, deviations from the card.
- Traceability rows for your card updated in `docs/traceability.csv`.
- If the session ends with the feature unfinished, the feature handoff note `docs/05-build/features/F-nn.md` is written: decisions and rejected alternatives, dead ends and edge cases, open threads, intended shape of the finished feature.

## Commands (required; completed in Task 0)

Filled by the Builder of Task 0 only. Later changes are proposed in D23 and applied by the orchestrator after human approval. In the split layout, each code repository's charter holds its own Commands, filled by that repository's Task 0 card; the product charter's Commands cover the integration pipeline and journey tests.

| Purpose | Command |
|---|---|
| Install | `<...>` |
| Build | `<...>` |
| Run locally | `<...>` |
| Unit tests | `<...>` |
| Acceptance tests | `<...>` |
| Contract tests | `<...>` |
| Journey tests | `<...>` |
| NFR tests (on demand) | `<...>` |
| Characterization tests | `<...>` |
| Full per-card suite (excludes nightly) | `<...>` |
| Nightly suite (on demand, card branch) | `<...>` |
| Lint | `<...>` |
| Type check | `<...>` |
| Security scan | `<...>` |
| Coverage report | `<...>` |
| Seed / reset test data | `<...>` |
| Deploy | Not run by agents. CI deploys accepted cards to development; humans trigger staging and production promotion. |

## Learned rules (required; D25, added from Phase 5 onward)

Rules added when review catches a recurring mistake. Written by the orchestrator from the Reviewer agent's proposals in D24 after human approval, recorded in D35. Start empty.

| LR-nnn | Rule (imperative) | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|
| LR-001 | `<...>` | `<yyyy-mm-dd>` | `<TASK-nnn>` | `<name>` |

## Repository charter (required in the split layout, one per code repository; otherwise "not applicable")

Copy this appendix into each code repository's `CLAUDE.md`. It holds only what differs per repository; everything else stays in the product charter, which the Builder also loads. Written by the Design agent, approved with this document.

```markdown
# Repository charter — <repository ID from D1 §3.2>

Part of D17. Also load the product charter (`CLAUDE.md` in the product repository).

## Stack and structure
- Languages, frameworks, package manager: <...>
- Folder layout: `src/` <...>; `tests/acceptance`, `tests/contract` (<provider / consumer> side), `tests/characterization`, `tests/nfr`, `tests/unit`
- Contract stub for the other side: <location, generated from D13>
- Lock manifest and pending registry: `.sdlc/test-lock.json`, `.sdlc/pending.json` (orchestrator only)

## Conventions
- <repository-specific rule> [proposed | inferred: <path>]

## Commands (completed by this repository's Task 0 card)
| Purpose | Command |
|---|---|
| Install / build / run / tests per level / lint / type check / security scan | <...> |

## Learned rules (D25, repository-specific)
| LR-nnn | Rule | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|
```

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<architect / human approver>` | `<Design & Guardrail gate>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Conventions: error handling>` | `<inconsistent across modules; no dominant pattern>` | `<human decision at Baseline gate>` (example) |

## Traceability (required)

- Up: ADRs `<ADR-nnn...>`, NFRs `<NFR-nn...>`, D15 controls `<C-nn...>`, D16 coverage rule and TS-nn items `<TS-nn...>`, D13 contracts, D14 data-testid rule
- Down: Task 0 card `<TASK-000>` (Commands), learned rules `<LR-nnn>` (D25), review records `<D24>`, spec change record `<D35>`

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every rule is one imperative line and traces to an approved decision in D10–D16 or is tagged `[proposed]`; nothing contradicts D10–D16.
- [ ] Source control states the branch name `card/TASK-nnn` from `main`, commit messages prefixed with the card ID, one pull request per card, and never merge.
- [ ] Forbidden actions cover locked tests and the unlock procedure, secrets and production configuration, contracts without an ADR, dependencies without approval, and files outside scope.
- [ ] Definition of done matches the methodology's charter table, with the D16 unit coverage rule restated verbatim.
- [ ] Commands is empty until Task 0 and Learned rules is empty until Phase 5 (or cites approved D25 entries).
- [ ] Reconstruct mode: every rule cites the file and line that shows the convention.
- [ ] Split layout: each code repository has a repository charter; no rule in it contradicts the product charter; Source control states that a card works only in its repository, with the journey-test linked pull request as the one exception.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D16. Commands completed by Task 0 on `<yyyy-mm-dd>`; Learned rules each approved individually.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent (sections Stack and structure, Conventions, Source control, Forbidden actions, Definition of done). Approved by: the human at the Design & Guardrail gate, together with D10–D16 in one approval. Commands: Builder of Task 0 only, in Phase 5. Learned rules: orchestrator from Reviewer agent proposals in D24 after human approval, Phase 5 onward, recorded in D35.
Create mode: Derive every line from approved decisions in D10/D11 (stack, structure), D13/D12 (contract and data rules), D14 (data-testid rule), D15 (security rules for the build), D16 (coverage rule, test naming, waits-for and nightly syntax), D8 (NFRs that constrain conventions). Keep it short and imperative, written to the agent in the second person or bare imperative. Do not explain why; D10 does that. Do not add rules without a design decision behind them; tag project-specific proposals [proposed]. Leave Commands as the empty table and Learned rules empty.
Ingest mode: Sources are coding standards, contribution guides, style guides, existing CLAUDE.md or AGENTS.md, CI docs. Map with [stated: <document>] citations into the five Phase 3 sections; put standards the sources disagree on, and unfilled sections, in the gap list.
Reconstruct mode: Read the code itself: linters and formatter config, folder layout, dominant naming and error patterns, logging library, test framework config, build scripts, CI workflow commands. Conventions are high reliability and observable; cite file:line for each rule. Commands may be inferred from package scripts, Makefiles and CI with citations and are confirmed by Adoption Task 0. In the split layout, reconstruct one repository charter per code repository and keep shared rules in the product charter; cite paths from the product repository root. Reconstructed charters carry status baseline; the human confirms or corrects the charter at the Baseline gate. A statement without a citation is rejected.
Must not: Write production code; finalize decisions without human choice; contradict D10–D16 (the gate approves them together so it cannot); fill Commands (Task 0 does) or Learned rules (the orchestrator does).
Gate check: "All of D10–D17 approved together, so the charter cannot contradict the architecture." Charter contents: "The charter is short, imperative and written for the agent. It is loaded into every build session." Definition of done, per the charter table: "All non-pending tests pass and only pending tests fail; unit tests at the coverage D16 requires; the card's pending contract tests pass; lint, type and security checks clean; the card's journey and NFR obligations met; change summary written; traceability updated. Within a task, build the thinnest end-to-end path first, then widen." Baseline gate: "the human confirms or corrects the inferred D3 feature inventory and the D17 charter."
-->
