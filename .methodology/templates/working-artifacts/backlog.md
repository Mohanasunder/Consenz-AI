---
id: backlog
title: Story backlog
phase: 2
status: draft                # a working artifact: not approved as a document; each swap decision is approved individually
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6]
mode: create                 # create | ingest | reconstruct | mixed
---

# Story backlog: <product name>

**Purpose:** The intake point for new or changed stories that arrive mid-release and are not swapped in, held for the next release's Requirements Specification pass; owned by the Requirements agent, with every swap into the current release decided by the human approver at a gate or an explicit interrupt.

**Path:** `docs/02-requirements/backlog.md`. Features go to the backlog section of D5, not here; a story that maps to no feature is scope creep and goes to a Discovery delta first.

**Provenance legend:** every entry ends with `[stated]`, `[proposed]`, `[inferred: <citation>]` or `[confirmed]`; stakeholder requests are `[stated: <ticket | meeting | D33 entry>]`.
Example: `BL-003 | Allow a technician to reopen a closed job ... [stated: D33 FB-012]`.

## 1. Intake rules in force (required)

- Default: every new or changed story waits for the next release. [confirmed]
- Entering the current release requires all three: the human approver decides at a gate or an explicit interrupt; a Should or Could story of comparable size leaves the committed set and is marked deferred; the item gets a story, acceptance criteria and a task card before any build. [confirmed]
- Deferring a Must story is not a swap; it is a D5 revision through D35. [confirmed]
- Emergency path (production incident, legal or security requirement): bypasses the swap rule, is recorded in D34 as an override, and still gets a story and a card. [confirmed]

## 2. Backlog entries (required; may be empty)

| BL-ID | Kind (new story / changed story) | Feature (F-nn; must exist in D3) | Summary (one line) | Source (stakeholder / D33 feedback / defect triage / agent proposal) | Date received | Arrived during (phase) | Provisional MoSCoW (cannot exceed the feature's in D5) | Size estimate (S / M / L) | Target release | Swap decision (none / swapped in / declined / emergency) | Decided by, on | Deferred story in exchange (REQ-nnn) | Proposal file (for changed stories) | D35 entry (when applied) | Status (open / scheduled / applied / withdrawn) | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BL-001 | new story | <F-nn> | <summary> | <source> | <yyyy-mm-dd> | <phase name> | <Should> | <M> | <R2> | none | | | | | open | [stated: <source>] |
| BL-002 (example) | changed story | F-04 | Photo limit per job raised from 1 to 5 | D33 FB-007 | 2026-05-12 | Build & Verify | Should | S | R2 | none | | | `docs/02-requirements/proposed/REQ-021-photo-limit.md` | | scheduled | [stated: D33 FB-007] |

## 3. Swap log (required; may be empty)

One row per swap or emergency entry into the current release, with the obligations it created.

| Date | BL-ID | Release entered | Story created (REQ-nnn) | Criteria (AC-nnn.n) | Card (TASK-nnn, via single-card Task Design approval) | Deferred in exchange (REQ-nnn, marked deferred in D20) | Contract ownership reassigned? (CT-nn) | Journey test revised or retired? (JT-Fnn-Rn, unlock on which card) | Accepted card now deferred-built? | Decided by | D34 / D35 entry |
|---|---|---|---|---|---|---|---|---|---|---|---|
| <yyyy-mm-dd> | <BL-nnn> | <MVP> | <REQ-nnn> | <AC-nnn.n> | <TASK-nnn> | <REQ-nnn> | <yes: CT-nn → TASK-nnn / no> | <yes / no> | <yes / no> | <name> | <refs> |

## 4. Next-release re-prioritization (required at each Release & Learn; "not yet" before)

Should and Could stories left from the finished release are re-prioritized against feedback here, never carried forward automatically.

| REQ-nnn (left over from release) | Feature | Original MoSCoW | Feedback bearing on it (D33) | Re-prioritized as (Must / Should / Could / Won't) | Target release | Decided by, on |
|---|---|---|---|---|---|---|
| <REQ-nnn> | <F-nn> | <Should> | <D33 ref> | <value> | <R2 / backlog> | <name, yyyy-mm-dd> |

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | <question> | <human approver / stakeholder> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Entry | What is missing (feature link, source, size, priority) |
|---|---|
| <BL-nnn> | <gap> |

## Traceability

- Links up to: D3 (F-nn), D5 (release and MoSCoW ceiling per feature; feature backlog section), D33 (feedback entries), D34 (emergency overrides).
- Links down to: D6/D7 (REQ-nnn, AC-nnn.n when scheduled or swapped), `docs/02-requirements/proposed/` (changed-story proposals), D19 (TASK-nnn), D20 statuses (committed, deferred, deferred-built), D35 (spec change entries).

## Quality checklist (must-fix criteria)

Used by the Requirements agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every item has a BL-nnn ID, a kind, a source and an intake date.
- [ ] Every item swapped into the current release has a person's decision and a comparable deferral recorded in the swap log.
- [ ] No item enters the current release without stories, criteria and a task card.
- [ ] Features are in D5's backlog section; stories are here.
- [ ] Re-prioritization is done at each Release & Learn.

<!-- AGENT GUIDANCE
Phase: cross-phase intake, owned in Requirements Specification. Produced by: Requirements agent (owner). Approved by: not approved as a document; each swap, emergency entry and re-prioritization is a human approver decision recorded in D34/D35 and in the swap log.
Create mode: on intake of a new or changed story not swapped in, add a row with its feature link, source and provisional MoSCoW (not above the feature's priority in D5). If the item maps to no feature, do not add it; route it to a Discovery delta (D3 via D35). For a changed story, write the proposal file in docs/02-requirements/proposed/ and link it. At the next release's Requirements Specification pass, draft scheduled entries into D6/D7 and re-check the Must ratio. At Release & Learn, fill section 4.
Ingest mode: existing ticket backlogs, support tickets and sprint plans map to section 2 with [stated: <ticket>]; items without a feature link go to the Gap list, not to a new feature.
Reconstruct mode: not applicable.
Must not: make design choices; swap an item into the current release (the human approver decides; agents log the request and never act on it); let a story's MoSCoW exceed its feature's; add a feature (sponsor-level decision via Discovery delta); carry leftover Should and Could stories forward automatically; write untestable criteria when the entry becomes a story.
Gate check: "Intake rule: every new item goes to the backlog unless the human approver swaps it in: features to the backlog section of D5, stories to docs/02-requirements/backlog.md, owned by the Requirements agent." "Swap rule (all three required to enter the current release): the human approver decides, at a gate or an explicit interrupt; a Should or Could story of comparable size leaves the committed set and is marked deferred; the item gets stories, acceptance criteria and a task card before any build. It enters at Requirements Specification, never directly into Build & Verify."
-->
