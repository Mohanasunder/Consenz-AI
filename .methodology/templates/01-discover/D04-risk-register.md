---
id: D4
title: Risk and assumptions register
phase: 1
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D3]
mode: create                 # create | ingest | reconstruct | mixed
---

# D4 — Risk and assumptions register: <product name>

**Purpose:** Record the risks and assumptions that could change scope, design or sequencing, so they are tested early and tracked through every later phase; approved by the human at the Discover & Frame gate and maintained throughout.

**Provenance legend:** every row ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `R-01 | Legacy pricing API has no SLA ... [inferred: infra/gateway.yaml:42]`.

## 1. Risks (required)

Likelihood and impact: High / Medium / Low. Status: open, mitigating, accepted, closed. A risk that an unproven assumption will fail should be reflected as a high uncertainty marker on the card that tests it (Task Design).

| ID | Risk | Category (scope / technical / integration / compliance / people / schedule) | Likelihood | Impact | Mitigation or response | Owner | Related IDs (F-nn, NFR-nn, ADR-nnn, TASK-nnn) | Status | Raised in phase | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|
| R-01 | <risk in one sentence> | <category> | <H/M/L> | <H/M/L> | <action> | <name> | <F-nn> | open | 0 | [stated] |
| R-02 (example) | AI-extracted job notes may be below usable accuracy | technical | Medium | High | Build F-04 first with a measured accuracy test; cut the feature if below 85 percent | <architect> | F-04, NFR-03 | open | 0 | [proposed] |

## 2. Assumptions (required)

Each assumption names how and when it will be validated. An assumption that fails validation becomes a risk or a spec change (D35).

| ID | Assumption | Validation method | Validate by (phase or date) | Impact if false | Related IDs | Status (unvalidated / validated / failed) | Provenance |
|---|---|---|---|---|---|---|---|
| A-01 | <assumption> | <interview / spike / data check / release metric> | <phase or yyyy-mm-dd> | <consequence> | <F-nn> | unvalidated | [stated] |
| A-02 (example) | Technicians have a company phone with camera | HR asset report | Discover & Frame | F-04 needs a web fallback | F-04 | unvalidated | [proposed] |

## 3. Maintenance log (required)

Appended in every later phase: new risks and assumptions, changes of status, closures. New risks from other agents arrive as proposals in `docs/01-discover/proposed/` and are applied by the Discovery agent.

| Date | Phase | Change (added / updated / closed) | ID | Reason | By |
|---|---|---|---|---|---|
| <yyyy-mm-dd> | <phase name> | <change> | <R-nn / A-nn> | <reason> | <agent or person> |

## 4. Accepted risks (optional)

Risks the human has chosen to carry without mitigation, with the decision reference in D34.

| ID | Accepted by | Date | D34 entry |
|---|---|---|---|
| <R-nn> | <name> | <yyyy-mm-dd> | <ref> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <sponsor / architect / stakeholder> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <source> |

## Traceability

- Links up to: D3 (F-nn, outcomes, constraints).
- Links down to: D5 (dependencies and deferrals driven by risk), D8 (NFR-nn), D11 (ADR-nnn), D15 threat model, D19 (TASK-nnn uncertainty markers), D33 incidents, D34 decisions.

## Quality checklist (must-fix criteria)

Used by the Discovery agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every risk has an R-nn ID, likelihood, impact, an owner (a person) and a mitigation.
- [ ] Every assumption has an A-nn ID and states how and when it will be validated.
- [ ] Every high-likelihood or high-impact risk links to the feature, card or NFR it threatens.
- [ ] Status history is appended, never overwritten.
- [ ] Risks raised in later phases (design failures, impact reports, incidents) are present with their source.
- [ ] Every entry carries a provenance tag.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Discover & Frame. Produced by: Discovery agent. Approved by: the human at the Discover & Frame gate; maintained through every later phase (updates applied by the Discovery agent through D35 with human approval, from proposals any agent writes to docs/01-discover/proposed/).
Create mode: start from D3 and the source material. Record the risks and assumptions the human states; propose missing ones, tagged [proposed], especially around unproven integrations, AI output quality and performance targets, which later drive high uncertainty markers on cards. Give every assumption a validation method and a deadline.
Ingest mode: typical sources are business cases, BRDs, project charters, RAID logs and steering-committee decks. Map each item into section 1 or 2 with [stated: <document>]; list items the sources lack (owner, mitigation, validation method) in the Gap list. Do not widen scope.
Reconstruct mode (Baseline): risks and assumptions are inferred from the codebase and infrastructure (missing tests, single points of failure, unpinned dependencies, undocumented integrations), each [inferred: <file:line | config>]. A statement without a citation is rejected. Business rules that live outside the code go to the Baseline gap report, not here.
Must not: invent requirements or solutions; a mitigation is a response, not a design decision (design decisions belong in D11). Do not close a risk without a recorded reason and date.
Gate check: "The human approves the product brief and the provisional product build plan"; D4 is approved with them. Every row carries a provenance tag; every assumption has a validation method; the top risks are reflected in D3 section 8 and, where they concern an unproven assumption, in D5 dependencies.
-->
