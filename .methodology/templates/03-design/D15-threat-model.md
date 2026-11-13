---
id: D15
title: Security and threat model
phase: 3
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D10, D11, D12, D13]
mode: create
---

# D15 — Security and threat model

**Purpose:** Identifies the assets, threats and the security controls that address them for the whole planned roadmap, maps each control to an NFR-nn and to the cards that implement it, and is approved by the human at the Design & Guardrail gate together with D10–D17; Validate reviews scan results against it.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "Session tokens are JWTs signed with HS256 and expire after 60 minutes." `[inferred: src/auth/token.ts:19]` (example)

## Scope (required)

- Roadmap horizon covered: `<all releases in D5>` (threat model is done for the whole roadmap at the MVP release; later releases add deltas only where threats or controls change)
- Release this version was written for: `<MVP | R2 | ...>`
- Compliance and regulatory constraints (from D3 / D8): `<GDPR, SOC 2, industry rules, or none>`
- Methodology used for enumeration: `<STRIDE | attack trees | other>`
- Trust boundaries and diagram reference: `<path or Mermaid block>`

## Assets (required)

| Asset ID | Asset | Classification | Where it lives (D12 entity / D10 component) | Owner | Provenance |
|---|---|---|---|---|---|
| `<A-01>` | `<customer personal data>` | `<personal>` | `<Customer entity; order-service DB>` | `<data owner>` | `[stated]` (example) |
| `<A-02>` | `<CI deployment credentials>` | `<secret>` | `<CI secret store, provisioned by a human>` | `<platform owner>` | `[stated]` (example) |

## Actors and trust boundaries (required)

| Actor | Trust level | Boundary crossed | Entry points (CT-nn / route) | Provenance |
|---|---|---|---|---|
| `<anonymous internet user>` | `<untrusted>` | `<internet → gateway>` | `<CT-01, /login>` | `[proposed]` (example) |
| `<Builder agent session>` | `<constrained: no secrets, no production configuration>` | `<repository → CI>` | `<card branch>` | `[stated]` |

## Threats (required)

| Threat ID | Asset | Category (STRIDE or other) | Threat description | Entry point (CT-nn / component) | Likelihood | Impact | Risk | Controls (C-nn) | Residual risk | D4 entry | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `<T-01>` | `<A-01>` | `<Information disclosure>` | `<unauthenticated read of another customer's order>` | `<CT-03>` | `<medium>` | `<high>` | `<high>` | `<C-01, C-03>` | `<low>` | `<R-07>` | `[proposed]` (example) |

## Controls (required)

Each control maps to at least one NFR-nn (D8) and, once Task Design runs, to the card(s) that implement and test it. Controls that are platform work trace to an Enabler feature and a TS-nn item.

| Control ID | Control | Type | Threats addressed | NFR-nn | Where implemented (D10 component / CT-nn / D12) | Tested by (test level, NFR test or scan) | Cards (TASK-nnn) | Review tier implied | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| `<C-01>` | `<authorization check on every order read>` | `<preventive>` | `<T-01>` | `<NFR-04>` | `<order-service, CT-03>` | `<TC-012.3; NFR test tests/nfr/NFR-04>` | `<TASK-005>` | `<high>` | `[proposed]` (example) |
| `<C-02>` | `<dependency and secret scanning in CI>` | `<detective>` | `<T-05>` | `<NFR-09>` | `<CI pipeline (Task 0)>` | `<Task 0 enabling checklist; D27 scans>` | `<TASK-000>` | `<n/a>` | `[proposed]` (example) |

## Security requirements for the build (required)

Rules that go into the agent charter (D17, Forbidden actions and Conventions) and the review checklist; list them here with the control they serve.

| Rule | Control | Charter section | Provenance |
|---|---|---|---|
| `<Never read or write secrets or production configuration in a Builder session>` | `<C-04>` | `<Forbidden actions>` | `[stated]` (example) |
| `<All input validated at the contract boundary per the D13 schema>` | `<C-05>` | `<Conventions>` | `[proposed]` |

## Secrets, credentials and environment access (required)

| Secret or credential | Environment(s) | Stored in | Provisioned by | Rotated | Accessible to agents | Provenance |
|---|---|---|---|---|---|---|
| `<CI deploy token>` | `<development, staging, production>` | `<CI secret store>` | `<human (Task 0)>` | `<90 days>` | `<no>` | `[stated]` (example) |

## Scanning and verification plan (required)

| Check | Tool | Runs when | Blocking | Results recorded in | Control(s) | Provenance |
|---|---|---|---|---|---|---|
| `<SAST>` | `<...>` | `<every card (step 5), Validate>` | `<yes>` | `<D24 per card; D27 at Validate>` | `<C-02>` | `[proposed]` (example) |
| `<dependency audit>` | `<...>` | `<every card, nightly>` | `<yes>` | `<D27>` | `<C-02>` | `[proposed]` |

## Incident and response hooks (optional)

- Logging and alerting controls that feed D32: `<...>`
- Emergency path reminder: production security incidents follow the emergency path (D34 override, story and TASK-H-nnn card).

## As-is security posture (required for existing products, otherwise "not applicable")

| Element | As-is description | Evidence | Adequate / change required | Control / ADR | Provenance |
|---|---|---|---|---|---|
| `<authentication>` | `<session cookie, no CSRF token>` | `[inferred: src/auth/session.py:40]` | `<change required>` | `<C-07, ADR-009>` | `[inferred: src/auth/session.py:40]` (example) |

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<security lead / compliance owner / architect>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Data classification for A-03>` | `<not stated in any document>` | `<data owner>` (example) |

## Traceability (required)

- Up: features `<F-nn...>` (including Enabler features for platform controls), stories `<REQ-nnn...>`, criteria `<AC-nnn.n...>`, NFRs `<NFR-nn...>`, ADRs `<ADR-nnn...>`, D4 risks `<R-nn...>`
- Down: cards `<TASK-nnn...>`, NFR tests `tests/nfr/<NFR-nn>`, acceptance tests `<TC-nnn.n...>`, contract tests `<CT-nn...>`, test strategy items `<TS-nn...>`, D17 rules, D27 scan results

## Quality checklist (must-fix criteria)

Used by the Design agent (or security specialist)'s self-check, the Reviewer agent's final check and the approver.

- [ ] Every asset and trust boundary is named.
- [ ] Every threat has a T-nn ID and at least one control (C-nn), or an accepted residual risk with a person's name.
- [ ] Every control states where it is implemented and how it is tested (test level, NFR test or scan).
- [ ] Controls that bind the build are restated as charter rules (D17).
- [ ] Residual risk is stated and has an owner.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D14 and D16–D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10–D17 in one approval; the Validation agent reviews D27 results against it in Validate.
Create mode: Start from D3 constraints and compliance, D5 roadmap, D6–D7 stories, D8 security/compliance NFRs, D10 components and integrations, D12 entities (data classification), D13 entry points. Enumerate assets, actors, boundaries and threats for the whole roadmap, define controls, and map every control to an NFR-nn; if a control has no NFR, propose one to the Requirements agent through docs/02-requirements/proposed/ rather than leaving it unmapped. Leave card IDs for Task Design to fill; note which controls imply high review tier (authentication, authorization, payments, security controls). Feed the Security requirements for the build table into D17. Tag everything [proposed] until confirmed.
Ingest mode: Sources are security reviews, penetration test reports, compliance assessments, existing threat models, policies. Map with [stated: <document>] citations; findings without a mapped control go to Open questions and the gap list; conflicts between documents are recorded, not resolved silently.
Reconstruct mode: Read authentication and authorization code, middleware, input validation, secret handling, CI and infrastructure config, dependency manifests, logging. What is implemented can be inferred with file:line citations; intended threat coverage and classification usually cannot and go to the gap list. Fill the As-is posture section; where documents and code disagree, the code wins for the as-is and the conflict is logged. A statement without a citation is rejected.
Must not: Write production code; finalize decisions without human choice; edit D8 directly (propose NFRs instead); widen scope in Ingest or Reconstruct mode.
Gate check: "All of D10–D17 approved together, so the charter cannot contradict the architecture; every Enabler feature in the release traces to an NFR-nn or TS-nn item." Activity: "Model threats and define security controls." Charter Forbidden actions must include "reading or writing secrets and production configuration (applies to Builder sessions)". Validate: "Run full security and quality scans; review against the threat model (D15)."
-->
