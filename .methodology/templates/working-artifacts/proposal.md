---
id: proposal
title: Proposal — <target deliverable ID>: <short title>
phase: <1–4, the phase folder this proposal is filed under>
release: <MVP | R2 | ...>
status: draft                # draft | applied | declined | withdrawn (the proposal's own status; the target deliverable has its own)
version: 0.1
approved_by:
approved_on:
inputs: [<the deliverable(s) the proposing agent read to form the proposal>]
mode: create                 # create | ingest | reconstruct | mixed
---

# Proposal — <target deliverable ID> § <section>: <short title>

**Purpose:** A change to a deliverable the proposing agent may not write, filed in that phase's `proposed/` folder for the owning agent to apply and the human to approve, with the application recorded in D35; one proposal file per target deliverable.

**Path:** `docs/0N-*/proposed/<target-id>-<slug>.md`, in the folder of the target's phase (`01-discover/proposed/` for D3–D5, `02-requirements/proposed/` for D6–D9, `03-design/proposed/` for D10–D17, `04-tasks/proposed/` for D18–D20 and proposed cards).

**Provenance legend:** each proposed statement ends with `[proposed]` (the default for a proposal), `[stated: <source>]` when a stakeholder or feedback entry asked for it, or `[inferred: <citation>]` when derived from code, tests or results.
Example: `Move F-06 from MVP to R2: its 9 stories sized to 3 weeks against a 2-week budget [inferred: D6 v0.3, REQ-030..REQ-038]`.

## 1. Target (required)

| Field | Value |
|---|---|
| Target deliverable | <D-nn name> |
| Target file | `docs/0N-*/<file>` |
| Target version proposed against | <x.y> |
| Section(s) affected | <section heading or ID: F-nn, REQ-nnn, AC-nnn.n, NFR-nn, CT-nn, ADR-nnn, TASK-nnn> |
| Owning agent (who applies it) | <Discovery for D3–D5 / Requirements for D6–D9 / Design for D10–D17 / Task design for D18–D20> |

## 2. Proposing agent and trigger (required)

| Field | Value |
|---|---|
| Proposing agent | <Requirements / Design / Task design / Builder / Reviewer agent / Validation / Release / orchestrator> |
| Proposal kind | <D5 confirmation revision / enabler-feature refinement / spec change (living spec rule) / changed story / new risk / triaged feedback / proposed task card / charter Commands change> |
| Trigger | <what revealed the need: sized stories, architecture decision, blocked card TASK-nnn, defect, D33 entry FB-nnn> |
| Raised during (phase, step) | <phase name; per-task loop step if Build & Verify> |
| Date | <yyyy-mm-dd> |
| Blocks work? | <yes: TASK-nnn stopped under the living spec rule / no> |

## 3. Proposed change (required)

State the change so the owning agent can apply it without interpretation: current text or value, proposed text or value, per item.

| # | Item (ID) | Current (quote or value) | Proposed (quote or value) | Provenance |
|---|---|---|---|---|
| 1 | <F-nn / REQ-nnn / AC-nnn.n / NFR-nn / CT-nn / section> | <current> | <proposed> | [proposed] |
| 2 (example) | F-06 release (D5 § 4) | MVP, Should | R2, Should | [inferred: D6 v0.3, REQ-030..REQ-038 sizing] |

For a proposed task card, attach the card in full below in D19 anatomy instead of this table.

### 3.1 Proposed task card (only for `docs/04-tasks/proposed/`) (optional)

<Card in D19 anatomy: ID (to be assigned), Feature and release, Contracts implemented, Spec versions, Enabling-task checklist, Characterization tests, NFR tests owned, Locked tests to revise or retire, Goal, Requirements covered, Acceptance criteria, Tests to write first, Files in scope, Context pack, Dependencies, Review tier, Uncertainty, Position in feature, Journey test, Out of scope, Lane (proposed; the Task design agent sets it against D18). The Task design agent finalizes it.>

## 4. Reason (required)

- <why the change is needed, in one to three sentences> [proposed]
- Evidence: <citations: story sizes, test results, defect, feedback entry, ADR> [inferred: <citation>]
- Alternatives considered and rejected: <one line each> [proposed]

## 5. Impact (required)

| Area | Impact | IDs affected |
|---|---|---|
| Scope and release plan (D5) | <none / release move / MoSCoW change / Must ratio change> | <F-nn> |
| Stories and criteria (D6/D7) | <none / new / changed / re-released> | <REQ-nnn, AC-nnn.n> |
| Design (D10–D17) | <none / ADR needed / contract change CT-nn / charter rule> | <ADR-nnn, CT-nn> |
| Accepted cards written against the old spec version (rework cards needed?) | <none / list> | <TASK-nnn> |
| Locked tests (unlock procedure needed?) | <none / list with reason> | <TC-nnn.n, CT-nn, JT-Fnn-Rn, NFR-nn> |
| Traceability status changes | <committed / deferred / wont / deferred-built / existing> | <REQ-nnn> |

## 6. Provenance of the proposal (required)

| Field | Value |
|---|---|
| Sources read | <documents, versions, files, test runs, D33 entries> |
| Stated by a human? | <yes: <name, date, source> / no> |
| Derived from code or results? | <yes: <citations> / no> |
| Agent judgement | <what part is the agent's own suggestion> |

## 7. Status and disposition (required)

| Field | Value |
|---|---|
| Status | <draft / applied / declined / withdrawn> |
| Reviewed by (owning agent) | <agent>, <yyyy-mm-dd> |
| Human decision | <approved / approved with changes: <what> / declined: <reason>>, <name>, <yyyy-mm-dd> |
| Applied in | <target deliverable> v<x.y> |
| D35 entry | <ref> |
| D34 entry (if an override or emergency) | <ref> |
| Follow-on work created | <TASK-nnn rework cards, unlock on TASK-nnn, D20 rows updated> |

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | <question> | <human approver / owning agent / stakeholder> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Item | What the proposal could not establish |
|---|---|
| <item> | <gap> |

## Traceability

- Links up to: the target deliverable and section (D-nn § ..., F-nn, REQ-nnn, AC-nnn.n, NFR-nn, CT-nn, TS-nn, ADR-nnn), the trigger (TASK-nnn, D33 FB-nnn, D4 R-nn).
- Links down to: D35 entry (on application), D34 entry (if override), rework or new cards (TASK-nnn), unlock entries (D24, events.json), D20 status changes.

## Quality checklist (must-fix criteria)

Used by the proposing agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The target deliverable, section and version are named.
- [ ] The proposed change is written as a before and after.
- [ ] The reason and the trigger (with its source) are stated.
- [ ] The impact lists the IDs affected; a change to approved work links its impact report (IA-nnn).
- [ ] Status and disposition record who applied it and the D35 entry.

<!-- AGENT GUIDANCE
Phase: any (filed under the target's phase folder). Produced by: any agent proposing a change it may not write: Requirements (confirmed D5 revision to docs/01-discover/proposed/), Design (enabler-feature refinements to docs/01-discover/proposed/; D5 feasibility revision through D35), Builder (charter Commands changes proposed in D23; spec errors found under the living spec rule, routed by the orchestrator), Reviewer agent (charter rules are proposed in D24, not here), Validation and Release (proposed task cards to docs/04-tasks/proposed/; Release also D3–D5 proposals and triaged feedback), any agent (new risks for D4, changed stories to docs/02-requirements/proposed/). Approved by: the human, after the owning agent applies it (Discovery for D3–D5, Requirements for D6–D9, Design for D10–D17, Task design for D18–D20); recorded in D35.
Create mode: write one file per target deliverable. Quote the current text and give the exact proposed text so the owning agent applies, not interprets. State the trigger, the evidence and the impact on accepted cards and locked tests. If the proposal is a spec error that blocks a committed card, say so: the living spec rule stops the affected work until the spec is fixed and the human approves. A changed story scheduled for a later release stays here as a proposal until that release starts.
Ingest mode: when the proposal transcribes a stakeholder request, feedback entry or ticket, cite it with [stated: <source>] and list what the source does not say (size, priority, acceptance) in the Gap list.
Reconstruct mode: when derived from code, test results or scan results (Validation, Release), every claim is [inferred: <file:line | test | run id>].
Must not: write to the target deliverable (only the owning agent does); add a feature (sponsor-level, via Discovery delta); swap an item into the current release (human approver only); edit approved tests (an unlock is requested on a card, not performed here); treat a proposal as applied before the human approves and D35 records it; resolve a spec conflict by coding around it.
Gate check: "spec changes to D6–D20 are routed by the orchestrator to the owning agent ... and any other agent writes its proposal to that phase's proposed/ folder"; "the Discovery agent updates D3, D4 and D5 at any time, through D35 with human approval, applying proposals that any agent writes to docs/01-discover/proposed/"; "The Requirements agent writes the proposal to docs/01-discover/proposed/; the orchestrator invokes the Discovery agent to apply it before the gate; the human approves the confirmed D5 alongside the PRD; the change is recorded in D35."
-->
