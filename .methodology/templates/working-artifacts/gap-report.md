---
id: gap-report
title: Baseline gap report
phase: baseline
status: draft                # draft | in-review | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D1, D2, D3, D10, D12, D13, D16, D17]   # D1 estate survey and D2 Baseline plan, plus the reconstructed documents whose gap lists this report unites; D11 and D8 when reconstructed
mode: reconstruct
---

# Baseline gap report: <product name>

**Purpose:** The Baseline stage's summary (`docs/baseline/SUMMARY.md`): the union of the gap lists of the reconstructed documents plus what the code cannot tell us, so the human knows what to confirm, interview for and characterize before the first increment; accepted by the human at the Baseline gate (existing products only), presented together with the Reviewer agent's report `docs/baseline/REVIEW.md` and its citation sample.

**Provenance legend:** every finding ends with `[inferred: <file:line | test name | route | document>]`; Baseline produces nothing `[stated]` except what the human adds at the gate, which becomes `[confirmed]`. A finding without a citation is rejected.
Example: `Discount rules are read from table ZPRICING_RULES, contents unknown [inferred: src/pricing/rules.py:14]`.
Split layout: citations use paths from the product repository root, so they start with the code repository's folder: `[inferred: backend/src/pricing/rules.py:14]`.

## 0. Baseline plan followed (required)

From the Baseline plan in D2 §6, approved at the Prepare gate.

| Item | Planned (D2) | Actual |
|---|---|---|
| Scope (whole product / areas the first increment touches) | <scope> | <scope covered> |
| Agents and modes (Reconstruct; Ingest for existing documents) | <agents, split by repository or module> | <as run> |
| Reconstruction order | charter, architecture, data model, contracts, feature inventory, test strategy | <as run> |
| Interviews | <people, topics> | <held / pending> |
| Time box | <end date> | <finished on> |

## 1. Reconstructed documents and their status (required)

Baseline outputs, each with header status `baseline`: the D3 feature inventory (the feature list section of the brief, for the whole product), D10, D12, D13, D16 as-is, D17 conventions and commands, and, only where evidence exists, D8 and D11. Stories and criteria (D6, D7) and characterization tests are not Baseline outputs.

| ID | Document | Path | Reliability (per methodology) | Statements | Of which cited | Gap list items | Header status |
|---|---|---|---|---|---|---|---|
| D17 | Agent charter (conventions, commands) | `CLAUDE.md` | High | <n> | <n> | <n> | baseline |
| D10 | Architecture | `docs/03-design/architecture.md` | High for what exists; deployment view needs infrastructure access | <n> | <n> | <n> | baseline |
| D12 | Data model | `docs/03-design/data-model.md` | High | <n> | <n> | <n> | baseline |
| D13 | Contracts (CT-nn) | `docs/03-design/contracts/` | High | <n> | <n> | <n> | baseline |
| D16 | Test strategy as-is: existing suites, coverage, CI | `docs/03-design/test-strategy.md` | High | <n> | <n> | <n> | baseline |
| D3 | Feature inventory (feature list section only) | `docs/01-discover/product-brief.md` | Medium | <n> | <n> | <n> | baseline |
| D11 | ADRs (optional, where evidence exists) | `docs/03-design/adr/` | Low | <n> | <n> | <n> | baseline |
| D8 | NFRs (optional, where evidence exists) | `docs/02-requirements/nfr.md` | Low | <n> | <n> | <n> | baseline |

## 2. Union of gap lists (required)

Every item from the Gap list of each reconstructed document, in one place.

| # | Source document | Section or item missing | Why the sources could not supply it | Who can answer | Priority (blocks first increment? yes / no) |
|---|---|---|---|---|---|
| 1 | <D-nn> | <section> | <reason> | <role or person> | <yes / no> |

## 3. Areas to characterize (required)

Behavior the first increment's committed set will touch and must keep. Baseline lists them and writes no tests; Adoption Task 0 pins them with characterization tests, and later cards cover areas not yet covered.

| # | Area (module, route, job) | Current behavior in one line | Evidence | Existing test coverage (none / partial / full) | Likely touched by (F-nn) | Suggested owner card (Adoption Task 0 / later card) |
|---|---|---|---|---|---|---|
| 1 | <area> | <behavior> | [inferred: <file:line>] | none | <F-nn> | Adoption Task 0 |

## 4. Legacy tests to classify (required)

Each existing test is classified with the human in Adoption Task 0 as characterization (locked), unit (unlocked) or quarantined (listed here). Baseline proposes the classification; the human decides.

| Test file or suite | Count | What it exercises | Proposed class (characterization / unit / quarantined) | Reason | Status in CI today (passing / failing / skipped) |
|---|---|---|---|---|---|
| <path> | <n> | <behavior> | <class> | <reason> | <status> |

## 5. Business rules outside the code (required)

Rules the code reads but does not define (configuration tables, SAP customizing, feature-flag services, spreadsheets, people's heads). The agent reconstructs the mechanism, not the rule; the rule needs a human interview.

| # | Rule or decision | Where it lives | Mechanism in code | Evidence | Who to interview | Features affected (F-nn) |
|---|---|---|---|---|---|---|
| 1 | <rule> | <table / system / person> | <how the code consumes it> | [inferred: <file:line>] | <name or role> | <F-nn> |

## 6. Undocumented integrations (required)

Inbound and outbound integrations found in code or configuration with no document describing them.

| # | Integration (system, direction) | Found in | Protocol / contract (CT-nn if reconstructed) | Credentials or environment needed | Owner known? | Evidence |
|---|---|---|---|---|---|---|
| 1 | <system, in/out> | <file> | <REST / event / file / RFC; CT-nn> | <secret name, env> | <yes / no> | [inferred: <file:line>] |

## 7. Contracts without a known consumer (required)

Operations, events or schemas exposed by the system for which no caller could be found. They stay in D13 marked `existing` and are confirmed or retired by the human.

| CT-nn | Contract (operation / event / schema) | Exposed at | Searched for consumers in | Evidence | Proposed action (keep existing / confirm consumer / retire) |
|---|---|---|---|---|---|
| <CT-nn> | <name> | <route or topic> | <repos, logs, gateway config> | [inferred: <file:line>] | <action> |

## 7a. Contract mismatches between repositories (required in the split layout, otherwise "not applicable")

D13 is rebuilt from both sides: what the provider repository exposes and what each consumer repository calls. Every mismatch is listed here and in D13's as-is section; the human decides which side is right.

| CT-nn | Provider repository: what it exposes | Consumer repository: what it calls | Mismatch | Evidence (both sides) | Needs human decision? |
|---|---|---|---|---|---|
| <CT-nn> | <backend: route, fields> | <frontend: call, fields> | <consumer reads a field the provider never sends> | [inferred: backend/<file:line>; frontend/<file:line>] | <yes / no> |

## 8. Decisions without rationale (required)

Architectural choices visible in the code whose reason could not be recovered. Each is a proposed ADR with the rationale tagged proposed, never confirmed.

| # | Decision observed | Evidence | Rationale found? (none / partial: <source>) | Proposed ADR-nnn | Who might know |
|---|---|---|---|---|---|
| 1 | <decision> | [inferred: <file:line | commit sha>] | none | ADR-<nnn> (proposed) | <name or role> |

## 9. Features without tests (required)

From the D3 inventory: features with no automated test of any level.

| F-ID | Feature | Evidence of the feature | Tests found | Risk if changed blind (H/M/L) |
|---|---|---|---|---|
| <F-nn> | <feature> | [inferred: <route>] | none | <H/M/L> |

## 10. Missing CI, test harness and enforcement (required)

What Adoption Task 0 must add: CI, test harness, lint and type checks, security scanning, the CI checks for the lock manifest and pending registry, the nightly job. In the split layout, fill the table once per repository (Adoption Task 0 is one card per repository), and add a row for the integration pipeline in the product repository.

| Capability | Present today? (yes / partial / no) | Evidence | To be added in Adoption Task 0 |
|---|---|---|---|
| CI pipeline | <yes / partial / no> | [inferred: <path>] | <yes / no> |
| Test harness per level (acceptance, contract, journey, NFR, characterization, unit) | | | |
| Lint and type checks | | | |
| Security scanning | | | |
| Lock manifest and pending registry checks (`.sdlc/`) | no | — | yes |
| Nightly job | | | |
| Integration pipeline (split layout only, product repository) | no | — | yes |

## 11. Conflicts between documents and code (required; "none" if none)

Where an existing document and the code disagree, the code wins for the as-is and the conflict is logged here.

| # | Topic | Document says | Code does | Evidence (both) | Kept in reconstructed document | Needs human decision? |
|---|---|---|---|---|---|---|
| 1 | <topic> | <claim> [stated: <document>] | <behavior> [inferred: <file:line>] | <citations> | code | <yes / no> |

## Open questions (required)

| # | Question | Who should answer | Blocks (Baseline gate / Adoption Task 0 / later) |
|---|---|---|---|
| 1 | <question> | <name or role> | <what it blocks> |

## Gap list (required)

Required sections of this report the Baseline could not fill (for example, no infrastructure access for the deployment view).

| Section | What is missing | Why |
|---|---|---|
| <section> | <gap> | <reason> |

## Traceability

- Links up to: the reconstructed documents (D3, D10, D12, D13, D16, D17; D11, D8 where produced) and the existing documents they were checked against.
- Links down to: the Discover & Frame delta (D3 existing flags, D5 first increment), Adoption Task 0 (characterization areas, legacy test classification, contract tests for existing unchanged CT-nn), D13 `existing` marks, proposed ADR-nnn, interview list for business rules.

## Quality checklist (must-fix criteria)

Used by the Discovery, Requirements and Design agents' self-check, the Reviewer agent's final check and the approver.

- [ ] It is the union of the gap lists of every Baseline document.
- [ ] It lists features without tests, contracts without a known consumer, decisions without rationale, undocumented integrations and missing CI or test harness.
- [ ] It lists the areas to characterize, legacy tests to classify, and business rules outside the code with the people to interview.
- [ ] Every conflict between documents and code is recorded, with the code taken as the as-is.
- [ ] Every statement cites its evidence.
- [ ] Split layout: citations start with the repository folder, every repository is covered in §10, and every contract mismatch between repositories is in §7a.

## Baseline gate record

| Item confirmed or corrected by the human | Decision | By | On |
|---|---|---|---|
| D3 feature inventory | <confirmed / corrected: ...> | <name> | <yyyy-mm-dd> |
| D17 charter | <confirmed / corrected: ...> | <name> | <yyyy-mm-dd> |
| This gap report | <accepted / accepted with changes: ...> | <name> | <yyyy-mm-dd> |
| Reviewer agent citation sample (`docs/baseline/REVIEW.md`) | <within tolerance, no open must-fix findings / waivers: DEC-nnn> | <name> | <yyyy-mm-dd> |

<!-- AGENT GUIDANCE
Phase: Baseline stage (existing products only; its own stage with its own gate, run once between Prepare and Discover & Frame, planned in D2 §6). Produced by: the Discovery, Requirements and Design agents in Reconstruct mode (Discovery: D3 inventory, features without tests; Design: D10, D12, D13, D16, D17, D11, integrations, contracts, decisions; Requirements: D8 where attempted, business rules outside the code). Accepted by: the human at the Baseline gate, who confirms or corrects the inferred D3 feature inventory and the D17 charter and accepts this report. The Reviewer agent samples citations against the code before the gate and writes docs/baseline/REVIEW.md, which accompanies this report.
Create mode: not applicable; this report is only ever produced from evidence.
Ingest mode: existing documents (architecture docs, API docs, data dictionaries, old BRDs) are read alongside the code; where they conflict with the code, record both in section 11, prefer the code for the as-is, and never choose silently.
Reconstruct mode: read the codebase, schemas, API definitions, infrastructure and CI configuration, test suites, commit history and existing documents. Reconstruct in the order the Baseline plan sets: charter, architecture, data model, contracts, feature inventory (whole product), test strategy; then D8 and D11 only where evidence exists. Interview the people the plan names for business rules outside the code. In the split layout, run one instance per repository as D2 §6.2 sets, cite paths from the product repository root, rebuild each contract from both sides and list mismatches in §7a; the agent D2 names merges each deliverable. Every statement is [inferred] with a file-and-line, test-name, route or document citation; a statement without a citation is rejected. Reconstruct the mechanism of a business rule, never the rule itself. Write no tests and no stories: stories for touched features are reconstructed in that release's first Requirements Specification pass (tagged inferred, traceability status existing). List areas to characterize; Adoption Task 0 writes the characterization tests.
Must not: invent requirements, solutions or rationale (rationale for ADRs is proposed, never confirmed); change any code or propose changes; write tests; write stories or acceptance criteria; mark anything confirmed; resolve a document-versus-code conflict by choosing; widen scope.
Gate check: "The human confirms or corrects the inferred D3 feature inventory and the D17 charter and accepts the gap report; the Reviewer agent's citation sample is within tolerance and has no open must-fix findings (or each is waived in D34)." Header status and provenance move separately: status baseline lets downstream agents use a document as approved input; line-level inferred tags stay until a human confirms each statement. The gap report contains, at minimum: "features without tests, contracts without a known consumer, decisions without rationale, undocumented integrations, missing CI or test harness", plus "the areas to characterize, legacy tests to classify, and business rules that live outside the code".
-->
