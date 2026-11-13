---
id: D3
title: Product brief
phase: 1
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: []                   # source material only: interviews, notes, existing systems, market or process context
mode: create                 # create | ingest | reconstruct | mixed
---

# D3 — Product brief: <product name>

**Purpose:** Anchor every later decision in an approved statement of intent (problem, users, outcomes, feature list, non-goals, constraints); approved by the human sponsor at the Discover & Frame gate.

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Field technicians lose ~40 minutes per shift re-keying job notes [stated: interview-2026-03-02.md]`.

## 1. Problem statement (required)

- <one or two sentences on the problem or opportunity> [stated]
- <who is affected and how often> [stated: <source>]
- <cost of doing nothing> [proposed]

## 2. Target users and main journeys (required)

| User / role | Who they are | Main journey (one line) | Frequency | Provenance |
|---|---|---|---|---|
| <role> | <one sentence> | <trigger → steps → outcome> | <daily / weekly / ad hoc> | [stated] |
| Field technician (example) | Completes 6–10 jobs per shift on a mobile device | Receives job → records notes and parts → closes job | daily | [stated: interview-2026-03-02.md] |

## 3. Outcomes (required)

What would count as success for the sponsor and the users. Each outcome is later checked for coverage by the Requirements agent.

| ID | Outcome | For whom | Provenance |
|---|---|---|---|
| O-01 | <outcome in one sentence> | <role> | [stated] |
| O-02 | <outcome> | <role> | [proposed] |

## 4. Success metrics (required)

Measurable, with a baseline and a target. Vague metrics are challenged here, not later.

| Metric | Baseline | Target | Measured how | Outcome served | Provenance |
|---|---|---|---|---|---|
| <metric> | <value or "unknown"> | <value by <yyyy-mm-dd>> | <instrument / report> | O-01 | [stated] |
| Time to close a job (example) | 14 min | 8 min within 90 days of MVP | analytics event `job.closed` | O-01 | [proposed] |

## 5. Feature list (required)

Each capability gets an F-ID, a type and the value it delivers. **Release membership and MoSCoW priority are not set here; they live in the product build plan (D5), the single source for release scope.** Types: Business (sponsor-visible value, typically five to fifteen), System (functional but supporting), Enabler (platform work). The sponsor approves Business features on value; the architect or engagement lead confirms System and Enabler features. On an existing product, flag already-built features of any type as `existing`.

| F-ID | Feature | Type (Business / System / Enabler) | Value delivered | Existing? (yes / no) | Provenance |
|---|---|---|---|---|---|
| F-01 | <feature name> | Business | <value in one sentence> | no | [stated] |
| F-02 | <feature name> | System | <value> | no | [proposed] |
| F-03 | <feature name> | Enabler | <NFR or test-strategy need it serves, once known> | no | [proposed] |
| F-04 (example) | Job notes capture | Business | Technicians record notes once, on site, no re-keying | yes | [inferred: src/routes/jobs.ts:88] |

### 5.1 Enabler refinements from Design & Guardrail (optional)

Enabler features refined once the architecture is known, applied by the Discovery agent from `docs/01-discover/proposed/` and recorded in D35.

| F-ID | Refinement | Proposed by | D35 entry | Provenance |
|---|---|---|---|---|
| <F-nn> | <what changed> | Design agent | <D35 ref> | [proposed] |

## 6. Non-goals (required)

What this product will not do. An agent builds what nobody asked for unless this list says otherwise.

- <non-goal> [stated]
- <non-goal> [proposed]

## 7. Constraints (required)

| Kind | Constraint | Provenance |
|---|---|---|
| Budget | <amount or envelope> | [stated] |
| Timeline | <date or window> | [stated] |
| Technology | <mandated or forbidden stack, platforms, integrations> | [stated] |
| Compliance | <regulation, data residency, accessibility standard> | [stated] |
| Other | <organizational, contractual> | [stated] |

## 8. Initial risks and assumptions (required)

Summary only; the full register is D4.

- Top risks: <R-01, R-02 ...> (see D4)
- Key assumptions: <A-01, A-02 ...> (see D4)

## 9. Source material (optional)

| Source | Type | Date | Used for |
|---|---|---|---|
| <file or meeting> | <interview / BRD / deck / codebase> | <yyyy-mm-dd> | <sections> |

## 10. Discovery delta history (optional)

Filled when the brief is updated after a release or for a mid-release new feature. Each entry is recorded in D35.

| Date | Trigger (release feedback / new feature / spec error) | Change | D35 entry | Approved by |
|---|---|---|---|---|
| <yyyy-mm-dd> | <trigger> | <what changed> | <D35 ref> | <name> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <sponsor / stakeholder / architect> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: none (D3 is the root of intent).
- Links down to: D5 (release membership and MoSCoW per F-nn), D6 stories (REQ-nnn per F-nn), D20/D28 traceability rows, JT-Fnn-Rn journey tests per Business feature.
- Source-of-truth notes: release scope is in D5, not here; outcomes O-nn are checked for story coverage at the Requirements Specification gate.

## Quality checklist (must-fix criteria)

Used by the Discovery agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The problem statement names who has the problem and what it costs them, without proposing a solution.
- [ ] Every outcome has at least one success metric with a baseline, a target and a way to measure it.
- [ ] Every feature has an F-nn ID, a type (Business / System / Enabler) and the value it delivers; release membership and MoSCoW are left to D5.
- [ ] At least one non-goal is stated, and constraints cover budget, timeline, technology and compliance or say "none".
- [ ] Initial risks and assumptions are recorded in D4 and referenced here.
- [ ] Every statement carries a provenance tag; nothing `[proposed]` or `[inferred]` is presented as confirmed.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Discover & Frame. Produced by: Discovery agent. Approved by: the human sponsor at the Discover & Frame gate (Business features approved on value by the sponsor; System and Enabler features confirmed by the architect or engagement lead).
Create mode: start from interviews, notes and sponsor input. Draft the brief from the source material; challenge vague outcomes and unmeasurable metrics; propose missing non-goals, risks and assumptions, tagged [proposed]. Build the feature list with F-IDs, type and value only; do not set release or MoSCoW here (that is D5). Tag what the human said [stated], what you suggested [proposed].
Ingest mode: typical sources are business cases, BRDs, roadmaps, pitch decks and existing product docs. Map each source statement into the matching section with [stated: <document>]; use [inferred: <document>] where you had to interpret. Do not widen scope. Put every required section or item the sources do not cover in the Gap list; where two sources conflict, record both and list the conflict in the Gap list rather than choosing.
Reconstruct mode (Baseline, existing products): read UI routes, navigation, API surface, feature flags and analytics events to build the feature inventory for the whole product. Capabilities are visible; business intent is inferred, so reliability is medium. Every feature is [inferred: <file:line | route>]; a statement without a citation is rejected. Flag every already-built feature as existing. Where documents and code disagree, the code wins for the as-is and the conflict goes to the Gap list and the Baseline gap report. Do not write stories or tests. At the Baseline gate the human confirms or corrects the inventory; the header status becomes baseline.
Must not: invent requirements or solutions. Do not add features in Ingest or Reconstruct mode (that is Create mode and must be tagged proposed). Do not put release membership or MoSCoW in this document. Do not run open-ended research; the phase ends with committed scope, not findings.
Gate check: "The human approves the product brief and the provisional product build plan, knowing the plan is provisional until stories are sized. The MVP feature set in the build plan becomes the scope boundary for the first pass through Requirements Specification." Also: every feature has an F-ID, a type and a value; non-goals and constraints are stated; every statement carries a provenance tag.
-->
