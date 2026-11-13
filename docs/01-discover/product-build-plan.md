---
id: D5
title: Product build plan (MVP and release roadmap)
phase: 1
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D3, D4]
mode: create                 # create | ingest | reconstruct | mixed
---

# D5 — Product build plan: <product name>

**Purpose:** The single source for release scope: which features, at what depth and MoSCoW priority, make up the MVP and each release after it, with the success criteria that decide what happens next; the human makes the MVP cut and approves it at the Discover & Frame gate (provisional) and again, confirmed, alongside the PRD at the Requirements Specification gate.

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `MVP goal: prove technicians will close jobs on the phone without paper [stated]`.

## 1. Plan status per release (required)

A release's plan is **provisional** at the Discover & Frame gate or a Discovery delta and **confirmed** at that release's Requirements Specification gate, once stories are sized. Only one release is in build at a time; call them releases (MVP, R2, R3), never phases.

| Release | Plan status (provisional / confirmed) | Set at (gate) | Confirmed on | D35 entry for the confirmation | Current state (planned / in build / released / evaluated) |
|---|---|---|---|---|---|
| MVP | provisional | Discover & Frame gate | | | planned |
| R2 | provisional | Discover & Frame gate | | | planned |

## 2. MVP goal (required)

- <one sentence: what the MVP must prove or deliver, and for whom> [stated]
- Hypothesis it tests: <the riskiest assumption from D4 it will validate> (A-nn) [proposed]

## 3. MVP feature set with minimum depth (required)

Every feature in the MVP, with the minimum depth that counts as shipped. "Depth" states what the thin version does and does not do; Requirements Specification writes stories only to this depth. Business, System and Enabler features all appear.

| F-ID | Feature | Type | Minimum depth for MVP (what is in, what is out) | MoSCoW (Must / Should / Could) | Existing? | Provenance |
|---|---|---|---|---|---|---|
| F-01 | <feature> | Business | In: <...>. Out: <...> | Must | no | [stated] |
| F-02 | <feature> | System | In: <...>. Out: <...> | Should | no | [proposed] |
| F-03 | <feature> | Enabler | <scaffold / CI / auth infrastructure / observability it provides> | Must | no | [proposed] |
| F-04 (example) | Job notes capture | Business | In: free-text notes, one photo per job. Out: voice notes, offline sync | Must | no | [stated: workshop-2026-03-05.md] |

## 4. Release membership and MoSCoW per feature (required)

The complete feature list from D3 with each feature's release and priority within that release. A story's MoSCoW (set in D6) cannot exceed its feature's priority here. Won't features are recorded, not dropped, so agents do not rebuild them.

| F-ID | Feature | Type | Release (MVP / R2 / R3 / backlog) | MoSCoW in that release (Must / Should / Could / Won't) | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-01 | <feature> | Business | MVP | Must | <reason> | [stated] |
| F-05 | <feature> | Business | R2 | Should | <reason> | [proposed] |
| F-09 | <feature> | Business | backlog | Won't | <reason> | [stated] |

## 5. Initial users (required)

Who uses the MVP first, how many, and how they are reached.

| User group | Count | How onboarded | Why them first | Provenance |
|---|---|---|---|---|
| <group> | <n> | <pilot site / invitation> | <reason> | [stated] |

## 6. Non-negotiable NFRs (required)

Quality attributes the MVP must meet from day one, regardless of depth. Requirements Specification turns them into NFR-nn with measurable targets.

| Topic (performance / security / compliance / availability / accessibility / data) | Non-negotiable statement | Becomes NFR-nn (filled in Requirements Specification) | Provenance |
|---|---|---|---|
| <topic> | <statement> | <NFR-nn> | [stated] |

## 7. Dependencies (required)

External systems, teams, decisions, data or credentials a release cannot ship without.

| ID | Dependency | Needed by (release, phase) | Owner | Status (open / secured / at risk) | Related risk (R-nn) | Provenance |
|---|---|---|---|---|---|---|
| DEP-01 | <dependency> | MVP, Task Design | <name> | open | <R-nn> | [stated] |

## 8. Explicit deferrals (required)

What was considered for the MVP and deliberately left out, so nobody rebuilds the argument. Deferred features and stories are not gaps.

| F-ID or item | Deferred to (release / backlog) | Reason | Decided by | Date | Provenance |
|---|---|---|---|---|---|
| <F-nn or description> | <R2 / backlog> | <reason> | <name> | <yyyy-mm-dd> | [stated] |

## 9. Release roadmap (required)

Releases after the MVP, each with its goal and feature set at sketch level. Architecture, ADRs and the threat model are done for this whole roadmap at the MVP's Design & Guardrail.

| Release | Goal | Features (F-IDs) | Target window | Preconditions (success criteria of the earlier release, dependencies) | Provenance |
|---|---|---|---|---|---|
| MVP | <goal> | <F-01, F-02, F-03> | <window> | — | [stated] |
| R2 | <goal> | <F-05, F-06> | <window> | MVP decision = proceed; <DEP-nn> | [proposed] |
| R3 | <goal> | <F-07> | <window> | <...> | [proposed] |

## 10. Success criteria per release and the decision they trigger (required)

Evaluated in Release & Learn against production data; the result is recorded in D33 and in section 12 here.

| Release | Success criterion (measurable) | Measured how, by when | If met | If not met | Decision triggered (proceed / pivot / stop) | Provenance |
|---|---|---|---|---|---|---|
| MVP | <criterion> | <instrument, date> | <next step> | <next step> | proceed / pivot / stop | [stated] |
| MVP (example) | 70 percent of pilot technicians close jobs on the phone within 4 weeks | analytics event `job.closed` by channel, 4 weeks after go-live | Start R2 | Pivot: re-examine F-04 depth and the device assumption A-02 | proceed / pivot | [proposed] |

## 11. Backlog (required; may be empty)

Features that arrived after the plan was approved and were not swapped in. Intake is the Discovery agent's; a swap into the current release is the human approver's decision, never an agent's, and requires a comparable Should or Could deferral.

| F-ID (assigned on intake) | Feature | Type | Source (stakeholder / feedback D33 / agent proposal) | Intake date | Target release | Swap decision (none / swapped in on <date> / declined) | Deferred item that left the committed set (if swapped) | D35 entry | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| <F-nn> | <feature> | <type> | <source> | <yyyy-mm-dd> | <R3 / unscheduled> | none | — | | [stated] |

## 12. Release evaluation record (required after each release; "none yet" before)

Filled in Release & Learn, with the full entry in D33. Should and Could stories left from the release are re-prioritized against feedback, never carried forward automatically.

| Release | Evaluated on | Success criteria met (list) | Not met (list) | Decision (proceed / pivot / stop) | Decided by | D33 entry | Discovery delta applied (D35 entry) |
|---|---|---|---|---|---|---|---|
| MVP | <yyyy-mm-dd> | <criteria> | <criteria> | <decision> | <name> | <ref> | <ref> |

## 13. Revision history (optional)

Confirmation revisions from Requirements Specification (features that grew move partly later, cheap Should features pulled in), Design & Guardrail feasibility revisions, and Discovery deltas; each recorded in D35.

| Date | Trigger (D5 confirmation / design feasibility / Discovery delta / swap) | Proposed by | Change | Approved by | D35 entry |
|---|---|---|---|---|---|
| <yyyy-mm-dd> | <trigger> | <agent> | <change> | <name> | <ref> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <sponsor / architect / stakeholder> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <source> |

## Traceability

- Links up to: D3 (F-nn, outcomes, constraints), D4 (R-nn, A-nn).
- Links down to: D6 stories (REQ-nnn, whose MoSCoW cannot exceed the feature's here), D8 (NFR-nn from section 6), D18 milestones per release, D20/D28 traceability statuses (committed, deferred, wont, deferred-built, existing), JT-Fnn-Rn journey tests per feature per release, D33 release evaluation.

## Quality checklist (must-fix criteria)

Used by the Discovery agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every release has a status (provisional or confirmed) and the MVP has a one-sentence goal.
- [ ] Every feature in D3 has a release, a MoSCoW priority and, for the MVP, a minimum depth.
- [ ] The MVP cut is minimal and every MVP feature has a reason to be in it.
- [ ] Non-negotiable NFRs, dependencies and explicit deferrals are listed, or say "none".
- [ ] Every release has success criteria and the decision each triggers (proceed, pivot or stop).
- [ ] Every revision after the first is recorded in D35 with its approval.

## Approval

| Version | Status | Release(s) covered | Approved by | Approved on | Notes (provisional at Discover & Frame; confirmed at Requirements Specification) |
|---|---|---|---|---|---|
| 0.1 | draft | MVP, R2 | | | provisional |

<!-- AGENT GUIDANCE
Phase: Discover & Frame. Produced by: Discovery agent. Approved by: the human, who makes the MVP cut, at the Discover & Frame gate (provisional); the confirmed D5 for a release is approved alongside the PRD at that release's Requirements Specification gate; revisited after each release through a Discovery delta.
Create mode: start from D3 and D4. Propose a minimal MVP cut with reasoning, tagged [proposed]: the fewest Business features at the thinnest depth that test the riskiest assumption, plus the System and Enabler features they need. Give every feature on the D3 list a release and a MoSCoW value. Record deferrals with reasons. Write success criteria that name an instrument and a date and the decision each outcome triggers. The human decides scope, the cut and the deferrals.
Ingest mode: typical sources are roadmaps, release plans, business cases and pitch decks. Map release scope statements into sections 3, 4 and 9 with [stated: <document>]; depth and success criteria are usually missing in such sources, so list them in the Gap list rather than inventing them. Do not widen scope.
Reconstruct mode (existing product, Discover & Frame delta): the first release in this plan is the first increment under the method; flag already-built features as existing (from the D3 inventory, [inferred: <route | file>]). The as-is tells you what exists, not what the next increment should be; the increment scope is Create mode, tagged [proposed] until the human confirms.
Applying proposals: the confirmed D5 revision (from the Requirements agent in docs/01-discover/proposed/), enabler refinements (Design agent), triaged feedback (Release agent) and backlog intake are applied here by the Discovery agent, recorded in D35 and approved by the human. Deferring a Must story is not a swap; it is a D5 revision through D35.
Must not: invent requirements or solutions; set a story's priority (that is D6); swap an item into the current release on its own (human approver only, with a comparable Should or Could deferral); carry leftover Should and Could stories forward automatically; call a release a phase.
Gate check (Discover & Frame): "The human approves the product brief and the provisional product build plan, knowing the plan is provisional until stories are sized. The MVP feature set in the build plan becomes the scope boundary for the first pass through Requirements Specification." Gate check (Requirements Specification): "the confirmed D5 for this release is approved alongside the PRD" and "every Business and System feature assigned to this release in D5 maps to at least one story". Gate check (Release & Learn): the release is evaluated against section 10 and the decision recorded in D33 and section 12.
-->
