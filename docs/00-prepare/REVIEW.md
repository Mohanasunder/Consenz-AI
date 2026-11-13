---
id: review
title: Review report — <phase name>
phase: <0–7, or "baseline">
release: <MVP | R2 | ...>    # omit for Prepare, Baseline and Discover & Frame, which run once
status: draft                # draft | final (presented with the gate)
version: 0.1
approved_by:                 # not approved as a document; the gate record in state.json references it
approved_on:
inputs: [<the phase's deliverables reviewed>]
mode: create
---

# Review report — <phase name> (<release>)

**Purpose:** The Reviewer agent's phase review: the review pass (must fix, could improve), the producing agent's fixes and the final check, so the person approving the gate sees the result, any open findings and the declined suggestions; the orchestrator presents the gate only after a passing final check, or with open must-fix findings the person waives in D34.

**Path:** `docs/0N-*/REVIEW.md`; for the Baseline stage `docs/baseline/REVIEW.md` (including the citation sample). It accompanies the phase summary (`SUMMARY.md`) at the gate. Card reviews do not go here: they go in the card's review record (D24) and on its pull request.

**Evidence rule:** every finding cites its evidence: the document, section and ID, or for Baseline citation checks the cited file and line. A finding without evidence is not reported.
Example: `RV-003 must fix — D6 REQ-021 AC-021.2 "responds quickly" is not testable as written [D6 §3, REQ-021]`.

## 1. Review run (required)

| Item | Value |
|---|---|
| Phase | <Prepare / Baseline / Discover & Frame / ... / Release & Learn> |
| Release | <MVP / R2 / n/a> |
| Mode | <phase review / spec-change review (SC-nnn, IA-nnn)> |
| Review focus | <challenger / testability / coverage / security>, as set for this phase in `.sdlc/orchestration.json` |
| Producing agent model / Reviewer agent model | <model> / <model> |
| Review pass scope | <full / must-fix only (low-risk work, if D2 sets it)> |
| D2 version in effect | <x.y> |
| Review pass session | <session ID; fresh, not the producer's>, <yyyy-mm-dd> |
| Final check sessions | round 1: <session ID, date>; round 2: <session ID, date / not run> |

## 2. Inputs reviewed (required)

| ID | Document | Path | Version | Header status | Checked against |
|---|---|---|---|---|---|
| <D-nn> | <name> | `<path>` | <x.y> | <draft / in-review / baseline> | <upstream documents, the template's quality checklist, methodology section> |

## 3. Must-fix criteria applied (required)

The agreed criteria: each reviewed deliverable's quality checklist, the phase's checks from the methodology's phase review table, and the review focus.

| # | Criterion | Source (template checklist / phase check / focus) | Review pass | Findings |
|---|---|---|---|---|
| 1 | <e.g. every story maps to a D3 feature in the release> | <phase check> | <pass / findings> | <RV-nnn, ...> |
| 2 | <e.g. every criterion is testable as written> | <D6/D7 quality checklist> | <pass / findings> | <RV-nnn, ...> |

## 4. Review pass (required; "none" in a list if empty)

### 4.1 Must fix

The work fails an agreed criterion. Status: fixed, open, waived (with the D34 entry).

| RV-nnn | Location (document, section, ID) | Finding | Evidence | Suggested fix | Status |
|---|---|---|---|---|---|
| RV-001 | <D-nn §, ID> | <one or two sentences> | <citation> | <what the producing agent should change> | <fixed / open / waived DEC-nnn> |
| RV-002 (example) | D18 §6, CT-07 | CT-07 is under Contracts implemented on TASK-012 and TASK-014 | D18 §6 rows CT-07 | Keep CT-07 on TASK-012 only | fixed |

### 4.2 Could improve

Suggestions on judgment: simplicity, clarity, maintainability, better options, risks. Status: applied, declined-with-reason, proposed to the person (would change scope or an approved spec), open.

| RV-nnn | Location | Suggestion | Evidence | Suggested change | Status |
|---|---|---|---|---|---|
| RV-003 (example) | D10 §4 | Two components share one queue with no stated owner | D10 component table | Name the owning component | <applied / declined-with-reason / proposed / open> |

## 5. Fix record (required; written by the producing agent, before the final check)

The producing agent fixes every must-fix finding, applies the suggestions that stay within scope and change no approved spec, and records each declined suggestion with a reason. A suggestion that would change scope or a spec goes to the person as a proposal.

| RV-nnn | Action (fixed / applied / declined-with-reason / proposed) | What changed (document, section, new version) or reason | Date |
|---|---|---|---|
| RV-001 | fixed | <D6 §3 REQ-021 AC-021.2 now "responds within 2 s at p95"> | <yyyy-mm-dd> |
| RV-003 | declined-with-reason | <queue ownership is decided in ADR-004, linked from D10 §4> | <yyyy-mm-dd> |

## 6. Final check (required; new session each round, at most two rounds)

Confirms the final version meets the agreed criteria in section 3: pass or fail, with no new suggestions. On a fail the producing agent fixes and the check runs again once; whatever still fails after round 2 goes to the person as an open finding.

| Round | Date | Session | Versions checked | Result (pass / fail) | Must-fix items still failing |
|---|---|---|---|---|---|
| 1 | <yyyy-mm-dd> | <session ID> | <D-nn x.y, ...> | <pass / fail> | <RV-nnn, ... / none> |
| 2 | <yyyy-mm-dd / not run> | <session ID> | <D-nn x.y, ...> | <pass / fail / not run> | <RV-nnn, ... / none> |

## 7. Baseline citation sample (required for Baseline, otherwise "n/a")

The Reviewer agent samples inferred statements and checks each against the cited code. Rate and tolerance come from D2 §6.5 (default 10 percent, at least 20 statements; passing when no more than 5 percent are wrong unless D2 sets another tolerance).

| Item | Value |
|---|---|
| Inferred statements in the Baseline outputs | <n> |
| Sample rate set in D2 | <percent> |
| Sample size | <n (the larger of rate × total and the minimum)> |
| Statements without a citation found | <n; each is a must-fix finding> |
| Failed citations | <n> (<percent>) |
| Tolerance set in D2 | <percent> |
| Result | <within tolerance / outside tolerance> |

| # | Document | Statement (short) | Citation | Check result (pass / fail) | What the code shows | Finding |
|---|---|---|---|---|---|---|
| 1 | <D10> | <statement> | <file:line> | <pass / fail> | <one line> | <RV-nnn or —> |

Template gaps not listed in the gap report (`docs/baseline/SUMMARY.md`): <list, or "none">.

## 8. Spec-change review (required in spec-change mode, otherwise "n/a")

Every change to an approved deliverable gets a review of the whole phase output before its scoped re-gate, not only the changed section. Items that pass are untouched; only flagged items are reworked.

| Item | Value |
|---|---|
| Spec change entry | <SC-nnn> |
| Impact report | `docs/changes/IA-<nnn>.md` |
| Delta reviewed | <D-nn §, ID: before → after> |
| Whole phase output still agrees with the delta | <yes / no: RV-nnn> |
| Items flagged beyond the impact report's list | <IDs, or none> (reported to the orchestrator for the Change Impact Analyzer) |
| Result for the scoped re-gate | <pass / fail> |

## 9. Gate readiness (required)

| Item | Value |
|---|---|
| Final check result | <pass in round n / fail after round 2> |
| Open must-fix findings presented to the person | <RV-nnn, ... / none> |
| Waived must-fix findings (with D34 refs) | <RV-nnn: DEC-nnn, ... / none> |
| Declined suggestions shown to the person | <RV-nnn, ... / none> |
| Suggestions proposed to the person (scope or spec change) | <RV-nnn, ... / none> |
| Baseline citation sample within tolerance | <yes / no / n/a> |

Statement: <"Ready for the <phase> gate: final check passed, no open must-fix findings." / "Not ready: RV-nnn open (must fix); the person may waive in D34.">

## Open questions (required)

Questions the Reviewer agent could not settle from the documents, for the person at the gate.

| # | Question | Who should answer |
|---|---|---|
| 1 | <question> | <name or role> |

## Gap list

"none" (the report is written from evidence; missing inputs are findings).

## Traceability

- Links up to: the phase's deliverables (section 2) and their templates' quality checklists; `.sdlc/orchestration.json` (review focus, reviewer model, max review rounds, sample rate); in spec-change mode, the SC-nnn entry in D35 and its impact report IA-nnn.
- Links down to: the gate record in `state.json` (report path, final check result, open must-fix count, waivers); D34 (waivers); D35 (scoped re-gate result); D25 (findings that recur become learned rules); the methodology owner (findings that recur across phases or projects become template or agent-definition changes).

## Quality checklist (must-fix criteria)

Used by the Reviewer agent on its own report before it is presented, and by the person approving the gate.

- [ ] The review pass and each final-check round ran in fresh sessions, none of them the producer's; no more than two final-check rounds.
- [ ] Every finding has an RV-nnn ID, a list (must fix or could improve), a location, evidence and a suggested fix.
- [ ] Every criterion in section 3 traces to a template quality checklist, a phase check or the review focus; nothing is a matter of taste on the must-fix list.
- [ ] Every must-fix finding is fixed, waived with a D34 entry, or listed as open for the person; every declined suggestion has a reason.
- [ ] The final check added no new suggestions.
- [ ] Baseline: the sample meets the D2 rate and minimum, and every statement without a citation is a must-fix finding.
- [ ] Spec-change mode: the whole phase output was reviewed, not only the changed section, and the SC-nnn and IA-nnn are linked.

<!-- AGENT GUIDANCE
Phase: every phase, Prepare and Baseline included, before its gate; also every spec change before its scoped re-gate. Produced by: the Reviewer agent, with the review focus and model D2 sets for the phase; section 5 by the producing agent. Not approved as a document: the person reads it at the gate, and waivers are recorded in D34.
Create mode: start in a fresh session, only after the producing agent reports done. Read only the phase's deliverables, their inputs, the templates (with their quality checklists), the methodology definitions and the .sdlc/ files (read-only); for the Prepare estate-survey check and Baseline citation sampling, also the repository. Review pass: list must-fix findings against the agreed criteria and could-improve suggestions on judgment, each with RV-nnn, location, evidence and suggested fix. The producing agent then fixes and records section 5. Final check: a new session that confirms pass or fail against section 3 only, no new suggestions; at most two rounds. For low-risk work D2 may limit the review pass to must-fix only.
Ingest mode: existing audit findings, review checklists or coding standards may be used as additional criteria; cite them in section 3.
Reconstruct mode: Baseline only: sample inferred statements at the rate D2 sets and check each against the cited code; a statement without a citation is a must-fix finding; check every template gap appears in the gap report.
Must not: edit any deliverable, code or test (report, never edit); read the producing agent's conversation; run more than two final-check rounds; waive a finding (only a person waives); approve or accept anything; present proposed or inferred content as confirmed.
Gate check: "The orchestrator presents a gate only after a passing final check. A must-fix finding still open can be waived only by the human, recorded in D34." Baseline: "the Reviewer agent's citation sample is within tolerance and has no open must-fix findings." Spec changes: "Every change to an approved deliverable gets a review of the whole phase output before its scoped re-gate."
-->
