---
id: progress
title: Progress log — <phase name>
phase: <0–7, or "baseline">
release: <MVP | R2 | ...>    # omit for Prepare, Baseline and Discover & Frame, which run once
status: draft                # stays draft; maintained throughout the phase, not approved as a document
version: 0.1
approved_by:
approved_on:
inputs: [<the phase's input deliverables>]
mode: create
---

# Progress log — <phase name> (<release>)

**Purpose:** The map of the phase's work in progress: what has been produced so far, by ID, the decisions and their reasons, open questions, and which IDs depend on which, so an agent can find the right place to change without redoing the phase; change notes (CN-nnn) raised before the gate are recorded here. Maintained by the phase's producing agents; not approved as a document.

**Path:** `docs/0N-*/PROGRESS.md`; for the Baseline stage `docs/baseline/PROGRESS.md`. Append and update as work proceeds; never delete a row, mark it superseded.

**Provenance legend:** decisions and items carry `[stated]`, `[proposed]`, `[inferred: <evidence>]` or `[confirmed]`.
Example: `REQ-021 drafted; depends on F-04, D9 term "dispatch" [proposed]`.

## 1. Produced items (required)

Every ID the phase has produced or changed so far. In Build & Verify, list cards with their lane and status instead (section 1b).

| ID | Kind | Document and section | Status (drafting / drafted / in review / fixed / superseded) | Last change | By (agent) |
|---|---|---|---|---|---|
| <REQ-021> | story | `docs/02-requirements/prd.md` §3 | <drafted> | <yyyy-mm-dd> | <Requirements> |
| <AC-021.2> | criterion | `docs/02-requirements/prd.md` §3 | <drafted> | <yyyy-mm-dd> | <Requirements> |

### 1b. Cards and lanes (Build & Verify only, otherwise "n/a")

| Card | Lane | Status (ready / in progress / tests approved / in card review / awaiting approval / accepted / merged / paused) | Paused by (IA-nnn / CN-nnn) | Pull request | Notes |
|---|---|---|---|---|---|
| <TASK-014> | <L2> | <in card review> | <—> | <#n> | <> |

## 2. Decisions and reasons (required)

| # | Decision | Reason | Alternatives rejected | IDs affected | Provenance |
|---|---|---|---|---|---|
| 1 | <split REQ-021 into REQ-021 and REQ-022> | <different MoSCoW> | <one story with six criteria> | <REQ-021, REQ-022> | [proposed] |

## 3. Open questions (required)

| # | Question | Blocks (IDs) | Who should answer | Raised on | Status |
|---|---|---|---|---|---|
| 1 | <question> | <AC-021.2> | <product owner> | <yyyy-mm-dd> | <open / answered: one line> |

## 4. Dependencies between IDs (required)

Which IDs rely on which, inside the phase and on approved inputs. The Change Impact Analyzer follows these to list what a change note touches.

| ID | Depends on | Kind of dependency |
|---|---|---|
| <AC-021.2> | <REQ-021, D9 "dispatch", NFR-03> | <criterion of; uses term; target from> |
| <TASK-015> | <TASK-014> | <card dependency (D18)> |

## 5. Change notes (required; "none" if none)

A change raised during the phase, before its gate. People and agents can raise one; a person confirms a change an agent raises. If the in-phase impact analysis finds an approved upstream deliverable affected, the change process for approved work takes over (impact report IA-nnn, D35) and the note records the hand-off.

### CN-<nnn>: <short title>

| Item | Value |
|---|---|
| What should change and why | <one or two sentences> |
| Source | <person / agent (role)>, <yyyy-mm-dd> |
| Confirmed by (person; required if an agent raised it) | <name, yyyy-mm-dd / n/a: raised by a person> |
| Impact list (from the Change Impact Analyzer) | <IDs touched directly: ...; through dependencies: ...> |
| Approved upstream deliverable affected? | <no / yes: handed to IA-nnn> |
| Spreads? | <no: one item, nothing depends on it → straight to the edit / yes: impact list approved by <name>, <yyyy-mm-dd>> |
| Edit record | <fresh session <id> by <agent>; changed IDs: ...; everything else read-only> |
| Review result | <Reviewer agent: edit stayed within the listed IDs <yes / no>; rest of the phase still agrees <yes / no: RV-nnn>> |
| Status | <raised / confirmed / analyzed / approved / edited / checked / handed to IA-nnn / withdrawn> |

Nothing approved changed, so a change note has no D35 entry. The phase then continues to its normal review and gate.

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <item> | <gap> | <person or source> |

## Traceability

- Links up to: the phase's input deliverables; the IDs in section 1.
- Links down to: the phase's deliverables; `REVIEW.md` (review results on change notes); `docs/changes/IA-nnn.md` for change notes that reached approved work; `state.json` (cards and lanes paused by a CN-nnn).

## Quality checklist (must-fix criteria)

Used by the producing agents' self-check, the Reviewer agent's check of change notes, and the person approving the gate.

- [ ] Every ID the phase has produced appears in section 1 with its document, section and status.
- [ ] Every decision has a reason; every open question names who should answer.
- [ ] Section 4 lists the dependencies an impact analysis would need to follow.
- [ ] Every change note has a source, a person's confirmation if an agent raised it, an impact list, an approval if it spreads, an edit record limited to the listed IDs, and a Reviewer agent result.
- [ ] A change note that reached an approved deliverable is handed to an impact report (IA-nnn), not edited in place.
- [ ] Build & Verify: every card shows its lane and status, and every paused card names the IA-nnn or CN-nnn that paused it.

<!-- AGENT GUIDANCE
Phase: every phase, Prepare and Baseline included. Produced by: the phase's producing agents, throughout the phase (in Build & Verify, the orchestrator keeps section 1b current from state.json and Builders add decisions and notes). Not approved as a document; read by the Reviewer agent and the person at the gate.
Create mode: add each ID as you produce it, each decision with its reason, and each dependency as you create it. For a change note: write it here; if an agent raised it, wait for a person to confirm; the Change Impact Analyzer adds the impact list; if it spreads, a person approves the list; the producing agent then edits in a fresh session with only the note, the impact list, this log and the affected items and what they depend on, changing only the listed IDs; the Reviewer agent checks the before and after.
Ingest mode: not applicable; the log records this project's own work.
Reconstruct mode: Baseline only: log each reconstructed item with its citation status.
Must not: edit IDs outside a change note's impact list; record an agent-raised change note as confirmed without a person; treat a change to approved work as a change note (it goes to an impact report and D35); delete rows.
Gate check: "Every phase keeps PROGRESS.md, maintained by its producing agents as they work ... The change is recorded in the progress log; nothing approved changed, so there is no D35 entry. The phase then continues to its normal review and gate."
-->
