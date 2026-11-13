---
id: D35
title: Spec change record
phase: cross-phase
status: draft                # draft | in-review | approved | baseline  (the record is living; each entry carries its own approval)
version: 0.1
approved_by:
approved_on:
inputs: []                   # entries reference the approved specs D3–D20 they change
mode: create                 # create | ingest | reconstruct | mixed
---

# D35 — Spec change record: <product name>

**Purpose:** Record every change to an approved specification (D3–D20) with its trigger, its impact report (IA-nnn), the documents and versions affected, the cards and tests affected, the scoped re-gate and the human approval, so the specifications stay the source of truth and accepted cards built against an older version can be found; each entry is approved by the human.

**Location:** `docs/spec-changes.md`, one file for the product across releases; append-only, newest entry last. Every entry links the impact report the Change Impact Analyzer wrote before any edit (`docs/changes/IA-nnn.md`). Changes made during a phase, before its gate, change nothing approved: they are change notes (CN-nnn) in that phase's `PROGRESS.md`, not D35 entries. Decisions that change no approved spec go to D34; architecturally significant changes also get an ADR and are still recorded here.

**Provenance legend:** every entry ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `SC-007: AC-014.3 error message corrected; TC-014.3 revised via unlock on TASK-009 [confirmed: A. Product owner, 2026-05-12]`.

## 1. Entry types and routes (required)

| Type | Trigger | Owning agent that applies the change | Typical documents | Approval |
|---|---|---|---|---|
| living-spec | A phase or card reveals an approved spec is wrong or incomplete; only the affected work stops, other lanes continue | Discovery (D3–D5), Requirements (D6–D9), Design (D10–D17), Task design (D18–D20) | any D3–D20 | Human |
| D5-confirmation | Stories written, sized and prioritized at Requirements Specification; Requirements agent proposes revisions to D5 in `docs/01-discover/proposed/` | Discovery agent applies before the gate | D5 (and D3 release membership references) | Human, alongside the PRD at the Requirements Specification gate |
| design-feasibility | Design & Guardrail finds the architecture changes feasibility of the release plan | Discovery agent | D5 | Human |
| enabler-refinement | Enabler features refined once the architecture is known | Discovery agent, from Design's proposal | D3 §5.1, D5 | Human |
| discovery-delta | New feature mid-release, or the post-release update of D3, D4, D5 for the next release | Discovery agent | D3, D4, D5 | Human |
| swap-or-deferral | Human swaps a story in and defers a comparable Should/Could story; or defers a Must story (a D5 revision, not a swap) | Requirements (D6 release of story), Task design (D18–D20 recompute positions, contract ownership, journey unlock) | D5, D6, D18–D20 | Human |
| contract-change | Architecture or contract change | Design (ADR, D12/D13, D17 if needed), Task design (contract-test enabling card) | D11–D13, D17, D19, D20 | Human |
| changed-story | Stakeholder change of intent to an existing story, held in `docs/02-requirements/proposed/` until scheduled or swapped in | Requirements, then Task design | D6, D7, D19, D20 | Human |
| charter-rule | Learned rule (D25) applied to the charter from the Reviewer agent's proposal in D24 | Orchestrator | D17 | Human |
| commands-change | Change to the charter Commands section after Task 0, proposed in D23 | Orchestrator | D17 | Human |
| card-revision | Single-card Task Design approval: new, defect, rework, hotfix or journey-revision card; unlock list added to an existing card | Task design agent | D19, D20 | Human (test gate for unlocks, always human) |

## 2. Entries (required)

IDs `SC-nnn`, sequential across the product. One row per change; the detail block in section 3 carries the full before/after and impact for every entry.

| ID | Date | Type | Release | Trigger (one sentence, with source) | Impact report | Documents and versions affected (from → to) | Proposal path | Applied by (agent) | Scoped re-gate (phase checks / Reviewer agent / approver) | Approved by / on | Status (proposed / approved / applied / re-gated / rejected) | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SC-001 | <yyyy-mm-dd> | <type from §1> | <MVP / R2> | <trigger> [stated: <TASK-nnn D23 / D33 FB-nnn / gate>] | <IA-nnn> | <D7 1.2 → 1.3; D19 TASK-009 1.0 → 1.1> | <docs/0N-*/proposed/...> | <agent> | <pass / pass / name> | <name>, <yyyy-mm-dd> | <status> | [confirmed] |
| SC-002 (example) | 2026-04-22 | D5-confirmation | MVP | Stories sized; F-07 grew to 11 stories, 4 moved to R2; cheap Should F-09 pulled in [stated: Requirements agent proposal] | IA-002 | D5 1.0 → 1.1; D6 1.0 (approved together) | docs/01-discover/proposed/D5-confirmation-MVP.md | Discovery | with the Requirements Specification gate | A. Product owner, 2026-04-22 | applied | [confirmed] |
| SC-003 (example) | 2026-05-12 | living-spec | MVP | AC-014.3 error text contradicts D14 flow, found at TASK-009 step 4 [stated: docs/05-build/summaries/TASK-009.md] | IA-004 | D7 1.2 → 1.3 (AC-014.3); D19 TASK-009 1.0 → 1.1 | docs/02-requirements/proposed/AC-014-3-message.md | Requirements | pass / pass (RV-none open) / A. Product owner | A. Product owner, 2026-05-12 | re-gated | [confirmed] |

## 3. Entry details (required, one block per entry)

### SC-<nnn>: <short title>

| Item | Value | Provenance |
|---|---|---|
| Type and trigger | <type>; <what revealed the problem or change of intent, and where> | [stated: <source>] |
| Impact report | `docs/changes/IA-<nnn>.md`: classification <implementation / card / story / design / scope>, restart point <phase>, option chosen <letter> | [stated] |
| Work stopped | <TASK-nnn at step n; lanes paused (Ln) and lanes that continued, per the impact report; or none> | [stated] |
| Documents affected | <D-nn §section, version from → to; ...> | [stated] |
| Before | <the approved text or value> | [stated: <D-nn v x.y>] |
| After | <the new text or value> | [proposed] → [confirmed] |
| Features / stories / criteria affected | <F-nn, REQ-nnn, AC-nnn.n; MoSCoW or release changes> | [stated] |
| Cards affected | <TASK-nnn: accepted against spec version x.y → rework card TASK-nnn; open cards updated in place; new cards> | [inferred: docs/04-tasks/cards/ spec versions] |
| Tests affected | <TC-nnn.n / JT-Fnn-Rn / CT-nn / NFR-nn / characterization: revised or retired via unlock on TASK-nnn (D24 ref, events.json), or new tests> | [inferred: .sdlc/test-lock.json] |
| Contract ownership / pending entries reassigned | <CT-nn now on TASK-nnn; or none> | [inferred: .sdlc/pending.json] |
| Traceability rows changed | <statuses: committed / deferred / wont / deferred-built / existing> | [inferred: docs/traceability.csv] |
| ADR or D34 reference | <ADR-nnn / DEC-nnn or none> | [stated] |
| Proposal | <path in `docs/0N-*/proposed/`, proposing agent> | [stated] |
| Applied by | <owning agent>, <yyyy-mm-dd> | [stated] |
| Approved by / on | <name>, <yyyy-mm-dd> | [confirmed] |

**Scoped re-gate** (one row per phase on the path, from the restart point forward; each phase reruns its exit checks and its review over the whole phase output, not only the changed section):

| Phase | Delta made | Phase exit checks | Reviewer agent result (`REVIEW.md`, spec-change mode) | Items flagged and reworked | Approver | Approved on |
|---|---|---|---|---|---|---|
| <Requirements Specification> | <AC-014.3 text> | <pass / items> | <final check pass, round n; RV-nnn open: none> | <none / IDs> | <name> | <yyyy-mm-dd> |
| <Task Design> | <TASK-009 rework card> | <pass> | <pass> | <none> | <name> | <yyyy-mm-dd> |

## 4. Discovery delta entries (required, or "none")

Every D3 / D4 / D5 update by the Discovery agent, whether a mid-release new feature or the post-release delta. Discover & Frame does not re-run in full.

| SC-nnn | Date | Trigger (release feedback D33 / new feature request / spec error) | D3 change (features added, typed; existing flagged) | D4 change | D5 change (release membership, MoSCoW, depth, backlog, success criteria) | Intake outcome (backlog / swapped in, with deferral) | Approved by / on | Provenance |
|---|---|---|---|---|---|---|---|---|
| <SC-nnn> | <yyyy-mm-dd> | <trigger> | <F-nn added as Business / System / Enabler> | <R-nn / A-nn> | <change> | <backlog | swapped in, REQ-nnn deferred> | <name>, <yyyy-mm-dd> | [confirmed] |

## 5. D5 confirmation entries (required, one per release)

Recorded at each release's Requirements Specification gate (and again if Design & Guardrail proposes a feasibility revision).

| SC-nnn | Release | Proposed by | Features moved partly to a later release | Features pulled in | MVP / release success criteria checked against Must stories | Must ratio across business-feature stories (defended if > ~60 %) | Approved alongside PRD on | Provenance |
|---|---|---|---|---|---|---|---|---|
| <SC-nnn> | <MVP> | Requirements agent | <F-nn: REQ-nnn ... → R2> | <F-nn> | <holds / revised: how> | <nn %> | <yyyy-mm-dd> | [confirmed] |

## 6. Rework impact register (required, or "none")

Accepted cards whose spec version is older than the current one for a document they reference, and what was done about it.

| Accepted card | Spec version on card | Current version | SC-nnn | Impact (none / rework card TASK-nnn / test unlock) | Resolved on | Provenance |
|---|---|---|---|---|---|---|
| <TASK-nnn> | <D7 1.2> | <D7 1.3> | <SC-nnn> | <impact> | <yyyy-mm-dd or open> | [inferred: docs/04-tasks/cards/TASK-nnn.md] |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <human approver / owning agent> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: the impact report IA-nnn for each entry; the approved D3–D20 sections and versions each entry changes; F-nn, REQ-nnn, AC-nnn.n, NFR-nn, CT-nn, TS-nn; the trigger (TASK-nnn D23 blocker note, D24 review, D26/D29 finding, D33 FB-nnn / INC-nnn, gate proposal); ADR-nnn and DEC-nnn.
- Links down to: the scoped re-gate of each phase on the path (`REVIEW.md` in spec-change mode, phase approvals); new or revised cards (TASK-nnn, TASK-H-nnn, rework and journey-revision cards), tests revised or retired through the unlock procedure (D24 entries, `.sdlc/events.json`, `.sdlc/test-lock.json`), `.sdlc/pending.json` reassignments, `docs/traceability.csv` status changes, D25 charter rules.

## Quality checklist (must-fix criteria)

Used by the orchestrator's self-check, the Reviewer agent's final check and the approver.

- [ ] Every entry links an impact report (IA-nnn) written before any edit.
- [ ] Every entry has a trigger with its source, the documents with version from → to, and the before and after text.
- [ ] Cards built against the old version and tests affected are listed, with the rework card or unlock that handles each.
- [ ] Every phase on the path has a scoped re-gate row: phase checks, Reviewer agent result, approver and date.
- [ ] Every entry is approved by a person before it is applied; no agent approved its own change.
- [ ] No earlier entry was edited; corrections are new entries.

## Approval

The record as a whole is not approved at a gate; every entry is approved individually by the human and tagged `[confirmed]`, with approver and date in the entry. Approval of the changed document itself is recorded in that document's header (approver, date, version).

<!-- AGENT GUIDANCE
Phase: all phases (cross-phase). Produced by: any agent, via the orchestrator; the orchestrator writes the record, the owning agent applies the change. Approved by: the human, per entry.
Create mode: open an entry the moment any agent or human finds an approved spec (D3–D20) wrong or incomplete, or a change of intent, D5 confirmation, enabler refinement, Discovery delta, swap or deferral, contract change, charter rule or single-card approval arrives. Link the impact report (docs/changes/IA-nnn.md) the Change Impact Analyzer wrote first, and the option the human chose. Record the trigger with its source, the documents with version from → to, the before/after text, the cards built against the old version and the tests affected (with the unlock on which card). The proposing agent writes its proposal to the owning phase's proposed/ folder; the orchestrator routes it to the owning agent (Discovery D3–D5, Requirements D6–D9, Design D10–D17, Task design D18–D20); the entry moves proposed → approved → applied as the human approves and the owner applies it. After the owning agent applies the delta, record the scoped re-gate for each phase on the path: the phase's exit checks, the Reviewer agent's review of the whole phase output (REVIEW.md, spec-change mode) and the approver. Bump the changed document's version and header approval. Keep sections 4 and 5 current so the Discovery and Requirements agents can read the delta history.
Ingest mode: sources are change logs, requirement-change requests, ticket histories and document revision tables. Map each change to an entry with [stated: <document>]; where the affected versions, cards or tests are not stated, record the gap in the Gap list rather than inferring them.
Reconstruct mode: document version history and commit history can show that a spec changed and when ([inferred: <commit>]); the trigger and approval usually cannot and go in the Gap list. Cards affected can be inferred from the spec versions on card headers.
Must not: edit an approved spec before the impact report exists; let an agent apply a spec change without human approval; rerun a phase's production work for a change (deltas only); or code around a spec conflict (living spec rule: stop, update the spec first, approve, then update cards and tests, then resume); let the Requirements or Task design agent add a feature (a feature is a sponsor-level decision through a Discovery delta); let an agent swap a story into the current release (human swap with a comparable deferral; deferring a Must is a D5 revision); edit a locked test outside the unlock procedure; edit or delete earlier entries (append a correcting entry).
Gate check: Living spec rule: "The Change Impact Analyzer writes an impact report ... The human approves the recommended path ... the spec is changed as a delta, never by rerunning the phase, and the change is recorded in D35 with a link to the impact report. Scoped re-gate: the owning phase reruns its exit checks and its review over the whole phase output, and the human approves. Each later phase on the path does the same for its own delta." Requirements Specification: "the human approves the confirmed D5 alongside the PRD; the change is recorded in D35." Release & Learn: "Run a Discovery delta: the Discovery agent updates D3, D4 and D5 for the next release, recorded in D35 and approved by the human." Versioning: "A task card references spec versions, so a later spec change shows which accepted tasks may need rework." Deliverables checklist: "D35 Spec change record: every change to an approved spec (D3–D20), with the trigger and approval."
-->
