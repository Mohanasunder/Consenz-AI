---
id: D34
title: Decision log
phase: cross-phase
status: draft                # draft | in-review | approved | baseline  (the log is living; each entry carries its own owner and date)
version: 0.1
approved_by:
approved_on:
inputs: []                   # entries reference the deliverable, gate or card they concern
mode: create                 # create | ingest | reconstruct | mixed
---

# D34 — Decision log: <product name>

**Purpose:** Record decisions too small for an ADR, with date, owner and reason, plus every soft-gate override, go/no-go call and emergency declaration, so later agents and humans can see why things are the way they are; written by any agent through the orchestrator, with overrides and decisions recorded by the human.

**Location:** `docs/decision-log.md`, one file for the product across releases; append-only, newest entry last. Architecturally significant choices go to an ADR (D11), not here; a spec change goes to D35, not here.

**Provenance legend:** every entry ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `DEC-004: Use ISO week numbers in reports [stated: product owner, 2026-05-02]`.

## 1. Entry types (required)

| Type | When to log | Who records |
|---|---|---|
| decision | A choice too small for an ADR: naming, a default value, a library-level option within an approved dependency, a process choice within the methodology | The agent that made or needs the choice, via the orchestrator |
| gate-override | The orchestrator warned that a phase is running out of order or an input is not approved or baseline, and the human confirmed anyway (soft gates) | Orchestrator, on the human's confirmation |
| go-no-go | The release or hotfix go/no-go decision (also in D31 §3 and `state.json`) | Orchestrator, on the human's decision |
| emergency | The human declares the emergency path: a production incident or a legal or security requirement bypasses the swap rule | Orchestrator, on the human's declaration |
| waiver | A human accepts an NFR shortfall, a scan finding, a residual risk or an open must-fix Reviewer agent finding (RV-nnn) without a fix (also mirrored in D4 / D27 §6 / REVIEW.md or D24) | Orchestrator, on the human's acceptance |
| plan-change | The delivery lead approves a revision of the agent orchestration plan (D2); takes effect at the next phase boundary | Orchestrator, on the delivery lead's approval |
| release-decision | The proceed / pivot / stop decision from D33 §5 | Orchestrator, on the human's decision |

## 2. Entries (required)

IDs `DEC-nnn`, sequential across the product. One row per entry; longer reasoning goes in section 3 under the same ID.

| ID | Date | Type | Phase / release | Decision | Reason | Owner (decided by) | Recorded by (agent) | Concerns (deliverable / gate / card / test IDs) | Supersedes | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|
| DEC-001 | <yyyy-mm-dd> | <decision / gate-override / go-no-go / emergency / waiver / plan-change / release-decision> | <Phase name / MVP> | <one sentence> | <one sentence> | <name, role> | <orchestrator / agent> | <D-nn §, TASK-nnn, NFR-nn, TC-nnn.n, F-nn> | <DEC-nnn or —> | [stated] |
| DEC-002 (example) | 2026-05-02 | decision | Build & Verify / MVP | Reports use ISO week numbers | Customer finance calendar is ISO-based; no story specifies otherwise | A. Product owner | Builder, via orchestrator | TASK-012, REQ-022 | — | [stated: review comment on TASK-012] |
| DEC-003 (example) | 2026-05-09 | gate-override | Task Design / MVP | Start Task Design with D14 still in-review | Wireframes affect only F-06, which is sequenced last; gate soft in tooling v1 | A. Product owner | Orchestrator | D14, Task Design gate | — | [confirmed] |
| DEC-004 (example) | 2026-06-20 | emergency | Release & Learn / MVP | Emergency declared for INC-002 (auth token leak) | Security incident; swap rule bypassed; story REQ-045 and TASK-H-001 still written | A. Product owner | Orchestrator | INC-002, REQ-045, TASK-H-001, D33 | — | [confirmed] |

## 3. Entry details (optional)

Repeat per entry that needs more than one line.

### DEC-<nnn>: <title>

- Context: <two or three sentences> [stated]
- Options considered: <a / b / c> [proposed]
- Decision and reason: <as in the table> [confirmed]
- Consequences and follow-ups: <cards, D35 entries, charter rule proposals, D4 risks> [proposed]
- Why not an ADR: <one sentence> [stated]

## 4. Gate overrides summary (required, or "none")

| Gate | Date | Missing or out-of-order input | Confirmed by | DEC-nnn | Resolved on (input later approved) |
|---|---|---|---|---|---|
| <phase gate / test gate TASK-nnn> | <yyyy-mm-dd> | <D-nn status / order> | <name> | <DEC-nnn> | <yyyy-mm-dd or open> |

## 5. Emergency declarations summary (required, or "none")

| Date | Trigger (incident / legal / security) | Declared by | DEC-nnn | Story and hotfix card written | Hotfix tag promoted | D33 incident |
|---|---|---|---|---|---|---|
| <yyyy-mm-dd> | <trigger> | <name> | <DEC-nnn> | <REQ-nnn, TASK-H-nnn> | <tag, yyyy-mm-dd> | <INC-nnn> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <human approver / architect> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: the deliverable section, gate, card (TASK-nnn / TASK-H-nnn), test (TC-nnn.n, JT-Fnn-Rn, CT-nn, NFR-nn), feature (F-nn) or incident (INC-nnn) each entry concerns; ADR-nnn where a decision was later promoted to an ADR.
- Links down to: `state.json` (gate approvals, go/no-go), `.sdlc/events.json` (gates and unlocks the override touched), D35 entries a decision triggers, D25 charter rules, D4 risks, D27 §6 and D26 §6 waivers.

## Quality checklist (must-fix criteria)

Used by the orchestrator's self-check, the Reviewer agent's final check and the approver.

- [ ] Every entry has a DEC-nnn ID, date, owner (a person), decision and reason.
- [ ] Every gate override, waiver of a must-fix finding and D2 revision is recorded.
- [ ] Every phase restart, release move or Must deferral decided from an impact report is recorded with the IA-nnn.
- [ ] Decisions that change an approved spec are in D35, not here.
- [ ] No earlier entry was edited; corrections are new entries.

## Approval

The log as a whole is not approved at a gate; each entry carries its owner and date. Overrides, go/no-go, emergency, waiver and release-decision entries are recorded only on a human's confirmation and tagged `[confirmed]`.

<!-- AGENT GUIDANCE
Phase: all phases (cross-phase). Produced by: any agent, via the orchestrator; the orchestrator writes it. Approved by: no gate approval; the human records overrides and decisions, and each entry names its owner.
Create mode: append an entry whenever a choice is made that no approved spec settles and that is too small for an ADR; whenever the orchestrator's soft gate warns and the human confirms; at every go/no-go; on every emergency declaration; on every waiver; and for the D33 release decision. State the decision and reason in one sentence each; link the IDs concerned. If a decision changes an approved spec, it is not a decision log entry: route it to D35 through the living spec rule. If it is architecturally significant or changes a contract, it needs an ADR.
Ingest mode: sources are existing decision registers, meeting minutes and ticket comments. Map each decision to a row with [stated: <document>] and the date and owner the source gives; entries without an owner or date go in with the gap noted in the Gap list.
Reconstruct mode: decisions can be inferred from commit messages, code comments and configuration defaults with a citation ([inferred: <file:line | commit>]); owner and reason usually cannot, so tag them proposed and list them in the Gap list for confirmation. Rationale recovered this way is low reliability, as the Baseline table says for ADRs.
Must not: record a spec change here instead of D35; record an architecture or contract change here instead of an ADR; let an agent decide a gate override, a swap, an emergency or a go/no-go (agents log the request; the human decides); edit or delete earlier entries (append a superseding entry).
Gate check: Gate handling: "gates are soft: the orchestrator warns and asks for confirmation when a phase runs out of order or inputs are missing, but does not block. Record any override in D34." Emergency path: "The human declares the emergency, it is recorded in D34 as an override, and it still gets a story and a card." Orchestrator: "Route spec conflicts to the living spec rule and log overrides in D34." Deliverables checklist: "D34 Decision log: decisions too small for an ADR, with date, owner and reason."
-->
