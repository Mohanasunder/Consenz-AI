---
id: D33
title: Feedback and incident log
phase: 7
release: <MVP | R2 | ...>     # one log per release; hotfix items are logged against the release they patch
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D30, D31, D32]
mode: create                 # create | ingest | reconstruct | mixed
---

# D33 — Feedback and incident log: <product name>, <release>

**Purpose:** Log every piece of production feedback and every incident, triage each to defect, gap or new feature with its route into the specs, and evaluate the release against its D5 success criteria to record the proceed, pivot or stop decision; the human decides which feedback enters the next cycle.

**Provenance legend:** every item, triage and evaluation ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Users cannot find the export button [stated: helpdesk #4412]; triage: gap in D14 flow [proposed]`.

## 1. Release under observation (required)

| Item | Value | Provenance |
|---|---|---|
| Release and production tag | <release>, <tag> | [inferred: D31 §1] |
| In production since | <yyyy-mm-dd> | [inferred: .sdlc/events.json] |
| Observation window for evaluation (D5) | <from–to> | [stated: D5] |
| Intake channels (D32 §6) | <list> | [stated: D32] |
| Hotfixes applied | <TASK-H-nnn, tag, date, or none> | [inferred: .sdlc/events.json] |

## 2. Triage legend (required)

| Triage | Meaning | Route | Enters at |
|---|---|---|---|
| defect | Behavior contradicts an existing acceptance criterion (AC-nnn.n) | Release agent writes a proposed card to `docs/04-tasks/proposed/` adding a locked regression test (TC-nnn.na); original test never edited; single-card Task Design approval | Task Design, then Build & Verify |
| gap | A requirement, criterion, NFR or design element is missing or wrong for an existing feature | Proposal to the owning phase's `proposed/` folder; spec change recorded in D35 | Requirements Specification (D6–D9) or Design & Guardrail (D10–D17) |
| new feature | Capability no F-nn covers | Proposal to `docs/01-discover/proposed/`; Discovery delta (D3, D5) recorded in D35; feature goes to the D5 backlog unless the human swaps it in | Discover & Frame delta, then Requirements Specification |
| new story | Story for an existing feature | `docs/02-requirements/backlog.md` unless swapped in | Requirements Specification |
| incident | Production event affecting service; may also be triaged to one of the above as its cause | D32 procedure; emergency path and TASK-H-nnn hotfix if declared, recorded in D34 | Hotfix loop or next release |
| no action | Duplicate, out of scope (D3 non-goal), or works as specified | Record reason | — |

## 3. Feedback items (required)

One row per item. IDs `FB-nnn`. Routing is proposed by the Release agent; the human decides what enters the next cycle (section 6).

| ID | Date | Source (channel, reporter role) | Feature / story (F-nn / REQ-nnn) | Summary | Triage | Related criterion / spec | Route (proposed card / proposal path / backlog / D35 ref) | Priority proposed | Human decision (§6) | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|
| FB-001 | <yyyy-mm-dd> | <helpdesk #, user role> | <F-nn / REQ-nnn or none> | <one line> | <defect / gap / new feature / new story / no action> | <AC-nnn.n / D14 flow / NFR-nn / none> | <proposed/TASK-nnn.md | docs/02-requirements/proposed/... | backlog.md | docs/01-discover/proposed/...> | <Must / Should / Could> | <enter next cycle / backlog / reject> | [stated: <source>] |
| FB-002 (example) | 2026-06-18 | helpdesk #4412, dispatcher | F-05 / REQ-031 | Export button not found on the jobs list | gap | D14 jobs-list flow | docs/03-design/proposed/D14-jobs-list-export.md | Should | | [stated: helpdesk #4412] |

## 4. Incidents (required, or "none")

| ID | Opened | Closed | Severity (D32 §4) | Summary | Detected by (alert / user) | Procedure used (D32 P-nn) | Mitigation (incl. rollback per D31 §7) | Root cause | Cause triage (defect / gap / operational) | Route | Emergency declared? (D34 ref) | Hotfix card | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| INC-001 | <yyyy-mm-dd hh:mm> | <yyyy-mm-dd hh:mm> | <Sev-n> | <one line> | <alert name / user> | <P-nn> | <action> | <cause> | <triage> | <proposed card / proposal / D35 ref> | <yes: D34 ref / no> | <TASK-H-nnn or none> | [inferred: <log, events.json>] |

## 5. Release evaluation against D5 success criteria (required)

One row per success criterion D5 sets for this release. The decision the criteria trigger is written in D5; the outcome is recorded here and fed back to D5 through the Discovery delta.

| D5 success criterion | Metric (D3 §4) | Target | Measured | Measured how / where (D32 §2) | Met? | Provenance |
|---|---|---|---|---|---|---|
| <criterion as written in D5> | <metric> | <target by date> | <value on yyyy-mm-dd> | <dashboard / analytics event> | <yes / no / partial> | [inferred: <dashboard, export>] |

| Item | Value | Provenance |
|---|---|---|
| Decision the criteria trigger (D5) | <as written in D5: proceed to R2 / pivot on X / stop> | [stated: D5] |
| Recommendation | <proceed / pivot / stop, with one or two sentences of reasoning> | [proposed] |
| Decision | <proceed / pivot / stop> | [confirmed] |
| Decided by / on | <name>, <yyyy-mm-dd> | [confirmed] |
| Recorded in | D34 <ref>; D5 updated via Discovery delta, D35 <ref> | [stated] |

## 6. What enters the next cycle (required)

Decided by the human. Should and Could stories left from this release are re-prioritized against the feedback here, never carried forward automatically.

| Item (FB-nnn / INC-nnn / leftover REQ-nnn) | Triage | Human decision | Enters at (Requirements Specification / Design & Guardrail / Task Design / Discovery delta) | Proposal or card written | D35 / backlog ref | Provenance |
|---|---|---|---|---|---|---|
| <id> | <triage> | <enter / backlog / reject> | <phase> | <path> | <ref> | [confirmed] |
| REQ-016 (example, leftover Should) | — | re-prioritized to Could, backlog | — | docs/02-requirements/backlog.md | — | [confirmed] |

## 7. Trends (optional)

| Measure | Value over the window | Note |
|---|---|---|
| Feedback items by triage | defect <n>, gap <n>, new feature <n>, new story <n>, no action <n> | |
| Incidents by severity | Sev-1 <n>, Sev-2 <n>, Sev-3 <n> | |
| Defects by feature | <F-nn: n ...> | |
| Spec gaps by owning deliverable | <D6/D7: n, D14: n, D8: n ...> | feeds the pilot measure "rework caused by spec gaps" |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <product owner / sponsor / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: F-nn, success metrics (D3), success criteria and triggered decision (D5), REQ-nnn and AC-nnn.n (D6/D7), NFR-nn (D8), D14 flows, D30 known issues, D31 rollbacks, D32 alerts and procedures.
- Links down to: proposed cards in `docs/04-tasks/proposed/` (TASK-nnn, TASK-H-nnn), proposals in `docs/0N-*/proposed/`, `docs/02-requirements/backlog.md`, D5 backlog section, D35 spec change entries, D34 emergency and decision entries, D4 risks.

## Quality checklist (must-fix criteria)

Used by the Release agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every feedback item and incident has an FB-nnn or INC-nnn ID, a source and a triage decision.
- [ ] Every item that enters the next cycle goes to the backlog, a proposed card or a Discovery delta, never straight to a Builder.
- [ ] The release is evaluated against each D5 success criterion with the decision it triggers (proceed, pivot or stop).
- [ ] Every incident that changes approved work has an impact report (IA-nnn).
- [ ] Every entry carries a provenance tag.

## Approval

Append-only record: the log is not approved as a document and the header `approved_by` stays empty. Each triage decision, release decision and "enters next cycle" row is approved by the human in that row (sections 3, 5 and 6) and tagged `[confirmed]`.

<!-- AGENT GUIDANCE
Phase: Release & Learn. Produced by: Release agent. Approved by: the human, who decides which feedback enters the next cycle and records the proceed / pivot / stop decision.
Create mode: start from the D32 intake channels, alert history, D30 known issues and the D5 success criteria. Log every item with its source; triage each to defect, gap, new feature, new story, incident or no action using the legend; write the proposal or proposed card for its route (cards to docs/04-tasks/proposed/, spec proposals to the owning phase's proposed/ folder, features to docs/01-discover/proposed/, stories to the backlog); measure each D5 criterion and draft a recommendation tagged [proposed]. Leave the human decision columns and section 5 decision rows to the human. After the decision, hand the Discovery delta to the Discovery agent through D35.
Ingest mode: sources are existing incident records, helpdesk exports, NPS or survey results and analytics reports. Map each record to a row with [stated: <source>] or [inferred: <source>]; items that map to no F-nn go in as candidates for new feature triage; put D5 criteria the sources cannot measure in the Gap list.
Reconstruct mode: read alert history, logs and analytics for incidents and metric values, citing queries and exports. What happened can be inferred; user intent behind feedback and the decision cannot.
Must not: patch code directly or propose doing so for a spec-level problem; add a feature or swap a story into the current release (intake rule: everything goes to the backlog unless the human swaps it in); carry leftover Should and Could stories forward automatically; edit an original test for a defect (a new locked regression test is added instead); deploy a hotfix without a recorded go decision.
Gate check: "After release, the human approves which feedback enters the next cycle." Activity: "Evaluate the release against its success criteria in the build plan (D5) and record the decision they trigger: proceed, pivot or stop. Then turn accepted feedback into spec changes; they enter the next cycle at Requirements Specification, Design & Guardrail or Task Design, per the change-control table. Should and Could stories left from this release are re-prioritized against the feedback, never carried forward automatically." Hotfix: "D30, D31, D33 and D28 are updated for the hotfix."
-->
