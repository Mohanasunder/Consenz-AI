---
id: D8
title: Non-functional requirements
phase: 2
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5]
mode: create
---

**Purpose:** State the measurable non-functional targets (performance, security, compliance, availability, accessibility) the release must meet, each with an ID (NFR-nn) so an NFR test and an owning task card can be named; the human approves the targets at the Requirements Specification gate.

Provenance legend: `[stated]` · `[stated: <source>]` (cite file/section) · `[proposed]` · `[inferred: <evidence>]` (citation required) · `[confirmed]`.
Example: `NFR-03 p95 order-page response under 500 ms at 200 concurrent users [stated: D5 §non-negotiable NFRs]`.

## 1. Non-negotiable NFRs carried from D5 (required)

| NFR ID | D5 statement (one line) | Provenance |
|---|---|---|
| <NFR-nn> | <as written in D5> | [stated: D5 §<section>] |

Write "none" if D5 names no non-negotiable NFRs.

## 2. NFR register (required)

One row per requirement. Targets must be numbers or verifiable conditions, never adjectives. NFR IDs are continuous across releases; a later release may tighten a target with a new version, recorded in D35.

| NFR ID | Category | Requirement (one line) | Measurable target | Measurement method / conditions | Test level and method | Nightly? | Owning release | Applies to (F-nn / whole system) | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| NFR-01 (example) | Performance | Order page responds quickly under expected load | p95 ≤ 500 ms, p99 ≤ 1 200 ms | Load test, 200 concurrent users, staging, dataset size X | NFR test (tests/nfr), k6 scenario; also checked in Validate | yes | MVP | F-01 | [stated: D5 §4] |
| NFR-02 (example) | Security | All API endpoints require authentication | 100 % of routes in D13 reject unauthenticated calls with 401 | Automated route scan against D13 contract list | NFR test (tests/nfr), per card; security scan in Validate | no | MVP | whole system | [proposed] |
| <NFR-nn> | <Performance / Security / Compliance / Availability / Accessibility / Other: name it> | <one line> | <number + unit, or verifiable condition> | <tool, environment, data, conditions> | <NFR test / scan / manual audit; method> | <yes / no> | <MVP / R2 / ...> | <F-nn, ... / whole system> | <tag> |

Categories named by the methodology: performance, security, compliance, availability, accessibility. Add others only when needed and name them.

## 3. Category notes (optional)

Short context per category where a one-line row is not enough (regulatory references, accessibility standard and level, availability window definitions, data residency).

- **Performance:** <notes or "none">
- **Security:** <notes or "none">
- **Compliance:** <regulation / standard, clauses, evidence required, or "none">
- **Availability:** <SLO definitions, maintenance windows, or "none">
- **Accessibility:** <standard and conformance level, assistive technologies in scope, or "none">

## 4. Test ownership and verification plan (required)

Filled progressively: the test level and method here; the owning card is assigned in Task Design (exactly one open card per NFR-nn under NFR tests owned); results are recorded in D26 and, for nightly tests, in the owning card's D24.

| NFR ID | Test ID(s) in tests/nfr | Owning card (set in Task Design) | Enabler feature or TS-nn that provides the harness | Checked in Validate by |
|---|---|---|---|---|
| <NFR-nn> | <nfr-nn-*.spec> | <TASK-nnn or "unassigned"> | <F-nn (Enabler) / TS-nn / none> | <load test / scan / audit / UAT> |

## 5. Constraints that are not requirements (optional)

Budget, technology, hosting or timeline constraints from D3 that shape NFRs but are not themselves testable targets.

- <constraint> [stated: D3 §constraints]

## 6. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <question> | <NFR-nn> | <stakeholder / architect / compliance owner> | <yyyy-mm-dd> | open |

## 7. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <§ or NFR-nn> | <e.g. target value not visible in code> | <file / config / document> | <who> |

## 8. Traceability (required)

- Up: D5 non-negotiable NFRs <list>, D3 constraints and success metrics <list>, features <F-nn, ...>.
- Down: Enabler features in the release trace to NFR-nn or TS-nn (Design & Guardrail gate); each NFR-nn → owning TASK-nnn (Task Design) → test in tests/nfr → result in D26; rows in `docs/traceability.csv`.

## 9. Quality checklist (must-fix criteria)

Used by the Requirements agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every NFR has an NFR-nn ID, a category and a measurable target (a number and unit, or a checkable condition).
- [ ] Every NFR states how it is measured, at which test level, and whether its test is nightly.
- [ ] Every NFR the release must meet will be owned by exactly one card in Task Design (the owner column is ready to fill).
- [ ] Constraints that are not requirements are kept out of the NFR table.
- [ ] Every statement carries a provenance tag; inferred targets cite the configuration they come from.

<!-- AGENT GUIDANCE
Phase: Requirements Specification (Phase 2). Produced by: Requirements agent. Approved by: the human (approves targets) at the Requirements Specification gate.
Create mode: start from D5's non-negotiable NFRs and D3's constraints and success metrics. Write one NFR-nn per target with a number, a measurement method and the conditions under which it is measured. Challenge any target that is vague ("fast", "secure") and propose a measurable one tagged [proposed]. Name the owning release and whether the test will be nightly (long-running load or soak tests) so Task Design can register it pending correctly. Leave the owning card unassigned; Task Design fills it.
Ingest mode: sources are BRDs, SLAs, security policies, compliance checklists, existing test plans. Map each target to a row with [stated: <file §>]. Where a source gives a qualitative requirement only, record it and put the missing target in the gap list; do not invent the number silently (a suggested number is [proposed]). Record conflicting targets from two sources as two rows with the conflict in §7.
Reconstruct mode: from timeouts, auth middleware, logging and scaling configuration, rate limits, CI scan configuration. Reliability is low: targets are rarely visible in code. Tag every row [inferred: <file:line>], state what the configuration implies (e.g. "30 s request timeout") rather than an intended target, and list the intended target as a gap for the human.
Must not: make design choices (no tool, architecture or stack decisions beyond naming a measurement method); write untestable criteria; omit the test level and method; write outside docs/02-requirements/ except docs/traceability.csv.
Gate check: "Every acceptance criterion is testable and has an ID ... and the human approves" applies to NFR targets as testable, identified requirements; downstream, "every Enabler feature in the release traces to an NFR-nn or TS-nn item" (Design & Guardrail gate) and "every NFR-nn the committed set must meet is named under NFR tests owned on exactly one card" (Task Design gate) depend on the IDs and owning release set here.
-->
