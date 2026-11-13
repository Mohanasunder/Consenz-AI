---
id: summary
title: Phase summary — <phase name>
phase: <0–7>                 # Baseline uses the gap report template instead
release: <MVP | R2 | ...>    # omit for Prepare and Discover & Frame, which run once for the product
status: draft                # draft | in-review | approved
version: 0.1
approved_by:
approved_on:
mode: create                 # create | ingest | reconstruct | mixed
---

# Phase summary — <phase name> (<release>)

**Purpose:** A half-page handoff that lets the next phase agent load the decisions, constraints and open items of this phase without opening its full documents; drafted by the phase agent (the Reviewer agent for Build & Verify) and approved with the phase gate.

**Path:** `docs/0N-*/SUMMARY.md` (`docs/00-prepare/` to `docs/07-release/`). Keep it to roughly half a page; the documents listed in section 4 hold the detail. At the gate it is presented together with the Reviewer agent's report, `REVIEW.md` in the same folder; the summary does not repeat the findings, it references the report in section 4. The phase's `PROGRESS.md` (the working map, with change notes CN-nnn) stays in the folder and is not summarized here.

**Provenance legend:** decisions and constraints end with `[stated]`, `[proposed]`, `[inferred: <citation>]` or `[confirmed]`; a summary normally restates approved content, so most lines are `[confirmed]`.

## 1. Decisions made (required)

The decisions this phase settled that a later agent must respect. Reference the document and ID; do not restate the reasoning.

| Decision | Where recorded (document, ID) | Provenance |
|---|---|---|
| <decision in one line> | <D-nn section / ADR-nnn / D34 entry> | [confirmed] |
| MVP contains F-01, F-02, F-04 at the depth in D5 section 3 (example) | D5 v1.0 | [confirmed] |

## 2. Constraints set (required)

Rules, boundaries and limits a later phase inherits: scope boundary, non-goals, NFR targets, locked contracts, forbidden actions, review tiers.

- <constraint> (<document, ID>) [confirmed]
- <constraint> [confirmed]

## 3. Open items (required)

What this phase left unresolved and who owns it. Items entering the next phase as work are named by ID.

| Item | Owner (person or agent) | Needed by (phase or gate) | Tracked in (D4 R-nn / Open questions of D-nn / D34) |
|---|---|---|---|
| <item> | <owner> | <phase or gate> | <ref> |

## 4. Documents of this phase (required)

| ID | Document | Path | Version | Status |
|---|---|---|---|---|
| <D-nn> | <name> | `docs/0N-*/<file>` | <x.y> | approved |
| REVIEW | Review report (final check: <pass / fail>; open must-fix findings: <n>; waivers: <DEC-nnn>) | `docs/0N-*/REVIEW.md` | <x.y> | final |
| PROGRESS | Progress log (change notes: <CN-nnn, ... / none>) | `docs/0N-*/PROGRESS.md` | — | draft |

## 5. Phase-specific notes (optional)

Fill only what applies to this phase; delete the rest.

- **Prepare:** product classification (new / existing); approver per gate (ROLE-nn list in D1); session limit and budget; D2 version and `methodology_version` in `.sdlc/orchestration.json`; for existing products, Baseline plan scope and time box.
- **Discover & Frame:** MVP goal in one line; scope boundary for the first Requirements Specification pass (F-IDs).
- **Requirements Specification:** Must ratio across Business-feature stories (<nn percent>; above roughly 60 percent the approver defended it in <D34 ref>); confirmed D5 version; Discovery deltas raised.
- **Design & Guardrail:** architecture in one line; ADRs added (ADR-nnn list); contracts count (CT-nn range); charter version; spikes run and deleted.
- **Task Design:** committed set size (stories, cards); deferred stories count; Task 0 / Adoption Task 0 card ID; high-uncertainty cards; milestones.
- **Build & Verify (drafted by a fresh Builder session after the release's last card is accepted):** cards accepted (TASK-nnn range); unlocks performed; charter rules added (D25); recurring review findings; pending entries remaining (nightly NFR only) and deferred-only contract tests still failing.
- **Validate:** suites run on staging per level; defects raised as cards; residual risk judgment; UAT sign-off reference.
- **Release & Learn:** go/no-go reference; release evaluation decision (proceed / pivot / stop); feedback entering the next cycle and its entry point.

## 6. Overrides and gate notes (optional)

Soft-gate overrides or out-of-order runs during this phase, each with its D34 entry.

| Override | D34 entry | Approved by |
|---|---|---|
| <override> | <ref> | <name> |

## Open questions (required)

Questions about the summary itself that the drafting agent could not resolve (open work items go in section 3).

| # | Question | Who should answer |
|---|---|---|
| 1 | <question> | <name or role> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Document | Unfilled required sections (from that document's Gap list) |
|---|---|
| <D-nn> | <sections> |

## Traceability

- Links up to: the summaries of earlier phases; the charter (D17) once it exists.
- Links down to: the next phase agent's inputs; IDs introduced in this phase (F-nn, REQ-nnn, AC-nnn.n, NFR-nn, CT-nn, TS-nn, ADR-nnn, TASK-nnn, TC-nnn.n, JT-Fnn-Rn as applicable).

## Quality checklist (must-fix criteria)

Used by the phase agent's self-check, the Reviewer agent's final check and the approver.

- [ ] It fits on about half a page.
- [ ] It lists the decisions made, constraints set and open items, each with the ID it concerns.
- [ ] It lists every document of the phase with path and version, plus REVIEW.md and PROGRESS.md.
- [ ] It references REVIEW.md rather than repeating findings.
- [ ] Nothing `[proposed]` or `[inferred]` is presented as confirmed.

## Approval

| Version | Approved by | Approved on | Gate |
|---|---|---|---|
| 0.1 | | | <phase name> gate |

<!-- AGENT GUIDANCE
Phase: every phase (Prepare, Discover & Frame, Requirements Specification, Design & Guardrail, Task Design, Build & Verify, Validate, Release & Learn); the Baseline stage uses the gap report template. Produced by: the phase agent for its own phase (orchestrator for Prepare; Discovery, Requirements, Design, Task design, Validation, Release); for Build & Verify a fresh Builder session drafts docs/05-build/SUMMARY.md after the release's last card is accepted. Approved by: the human, with the phase gate.
Create mode: write it last, from the phase's approved documents. Half a page: decisions, constraints, open items, document list. Reference IDs instead of restating content. The next phase agent loads the summaries of all earlier phases plus the charter and opens a full document only when its task needs it; the Builder never loads summaries (it loads only the charter, its card, context pack and feature handoff note), so do not write the summary for the Builder.
Ingest mode: when the phase's documents were ingested, roll their Gap lists up into this summary's Gap list so the next agent knows which sections are unfilled.
Reconstruct mode: the Baseline stage is its own stage with its own gate, between Prepare and Discover & Frame; its summary is the gap report (docs/baseline/SUMMARY.md), which has its own template, and its outputs are the D3 feature inventory, D10, D12, D13, D16, D17 and, where evidence exists, D8 and D11, all with header status baseline (no stories, no characterization tests). For a phase run in Reconstruct mode, roll up the gap lists as in Ingest mode and keep the inferred tags visible.
Must not: restate full documents; copy or restate the Reviewer agent's findings (reference REVIEW.md); include detail the next agent would need to check again; present proposed or inferred items as confirmed; be loaded by the Builder.
Gate check: "Every phase ends with a half-page phase summary (docs/0N-*/SUMMARY.md): the decisions made, constraints set, open items, and a list of the phase's documents." "Summaries are drafted by the phase agent and approved with the phase gate; the Build & Verify summary is drafted by a fresh Builder session after the release's last card is accepted." "Every phase gate, Prepare and Baseline included, is preceded by the phase's Reviewer agent; the orchestrator presents the gate only with a review report whose must-fix findings are resolved or waived."
-->
