---
id: D23
title: Change summary for <TASK-nnn>
phase: 5
release: <MVP | R2 | ...>
status: in-review            # in-review at step 6; approved on human acceptance of the card
version: 0.1
approved_by:
approved_on:
inputs: [D17, D19, D20, D21, D22]
mode: create                 # create | reconstruct
---

Purpose: the Builder's account of what one card changed and why, with requirements covered, known gaps and deviations from the card, written at step 6 so the Reviewer agent and the person approving can review the change against its card; reviewed by the human at the Build & Verify review gate and loaded into the context pack of later cards in the same feature.

Lives at `docs/05-build/summaries/<TASK-nnn>.md`. D23 is exempt from provenance tags. Keep it to one page: later cards load it as context.

## Card (required)

| Field | Value |
|---|---|
| Card | `<TASK-nnn>`: <title> |
| Feature and release | `<F-nn>`, <MVP \| R2>, position in feature <first \| middle \| last \| first and last> |
| Review tier / uncertainty | <High \| Medium \| Low> / <High \| Normal> |
| Session | <session identifier>; cards carried in this session: `<TASK-nnn, TASK-nnn>` |
| Spec versions built against | <as on the card> |
| Pull request (D22) | `#<n>` on branch `card/<TASK-nnn>`; this summary is its description |
| Outcome of this card | <complete \| stopped: blocker \| stopped: spec check> |

## What changed (required)

- <Behavior added or changed, one bullet per observable change, in the user's or consumer's terms.>
- <Structural change, if any: new module, migration, configuration.>

## Why (required)

- <The goal from the card, and the implementation choice made where the card left room. Reference `<ADR-nnn>` where a decision was already made; anything that needed a new decision is a deviation below.>

## Requirements covered (required; enabling tasks list their checklist instead)

| Story | Criterion | Test | Result at step 5 |
|---|---|---|---|
| `<REQ-014>` | `<AC-014.1>` | `<TC-014.1>` | <pass> |
| `<REQ-014>` | `<AC-014.2>` | `<TC-014.2>` | <pass> |

Contracts implemented: `<CT-nn>` pending tests now pass: <yes>. Journey `<JT-Fnn-Rn>`: <written failing \| passing \| n/a>. NFR owned `<NFR-nn>`: <pass \| pending nightly>. Characterization kept: `<IDs>`; retired under unlock `<EV-nnnnn>`: `<IDs>`.

## Files touched (required)

| File | Change | In Files in scope |
|---|---|---|
| `<path>` | <added \| modified \| deleted> | <yes> |

## Known gaps (required; "none")

- <Behavior the criteria imply but the card did not cover, edge cases found and left untested, scan findings accepted, coverage below target with the reason. Each gap names where it goes: next card in the feature, proposed defect card in `docs/04-tasks/proposed/`, or the feature handoff note.>

## Deviations from the card (required; "none")

| Deviation | Card said | What was done | Reason | Approved by / where |
|---|---|---|---|---|
| <example: test data helper added> | Files in scope: 6 files | 7th file `tests/journey/helpers/orders.ts` | journey selectors must live in unlocked helpers | <human at review \| not yet approved> |

A deviation that touches a contract, the data model or a dependency is not a deviation: it needs an ADR, an approval or a spec change before the card continues.

## Blocker note (required if the card stopped; otherwise "none")

| Field | Value |
|---|---|
| Stopped at step | <2–8> |
| Reason | <spec wrong (living spec rule) \| cannot complete within scope \| dependency not accepted \| locked test wrong> |
| Spec affected | `<D-id, section, version>` or n/a |
| Routed to | <Requirements \| Design \| Task design agent, via orchestrator; D35 entry expected> |
| What is left | <criteria not yet passing, files not yet changed> |
| Scope not widened | confirmed |

## Unlock requests (required; "none" on most cards)

For locked tests found wrong during this card. The request goes on the card; the human approves at the test gate whatever the tier; the Builder edits only after the unlock is logged.

| Test ID | File | Revise or retire | Reason | Criterion also wrong (living spec rule first) | Status |
|---|---|---|---|---|---|
| `<TC-014.2>` | `tests/acceptance/<file>` | revise | <what the test asserts wrongly> | <no \| yes: D7 change recorded in D35 first> | <requested \| approved `<EV-nnnnn>` \| re-approved `<EV-nnnnn>`> |

## Proposed Commands changes (required; "none")

Task 0 writes the Commands section of `CLAUDE.md` directly; every later card proposes changes here and the orchestrator applies them after human approval.

| Command | Current | Proposed | Reason |
|---|---|---|---|
| <test> | `<npm test>` | `<npm test -- --exclude nightly>` | <reason> |

## Notes for the next card in this feature (optional)

- <Decisions or facts the next card's context pack should carry; anything longer belongs in the feature handoff note `docs/05-build/features/F-nn.md`.>

## Open questions (required)

- <what the Builder could not resolve, and who answers>

## Gap list (required; "none" unless Reconstruct mode)

- <existing behavior met in the code that no document describes: characterized and kept, or proposed as a defect card>

## Traceability (required)

- Up: `<F-nn>`, `<REQ-nnn>`, `<AC-nnn.n>`, `<CT-nn>`, `<NFR-nn>`, `<TS-nn>`, `<ADR-nnn>`
- Down: `<TASK-nnn>`, `<TC-nnn.n>`, `<JT-Fnn-Rn>`, files above; `docs/traceability.csv` rows for this card updated at step 6: <yes>

## Quality checklist (must-fix criteria)

Used by the Builder's self-check, the Reviewer agent's final check and the approver.

- [ ] What changed and why matches the diff of the card's pull request.
- [ ] Requirements covered lists the story and exactly the criteria this card covers.
- [ ] Known gaps and deviations from the card are listed, or say "none".
- [ ] A blocker or spec problem is written as a blocker note, not worked around.
- [ ] Requests for new requirements met during the card are logged, not built.
- [ ] It fits on one page, so later cards in the feature can load it.

<!-- AGENT GUIDANCE
Phase: Build & Verify. Produced by: Builder agent at step 6 (Summarize), updated if the card returns to step 4 after rejection. Approved by: the human at the review gate; the Reviewer agent checks "Change summary is accurate and lists known gaps" in its card review. It is the body of the card's pull request (D22).
Create mode: write from the card, the step 5 check results and the diff. State what changed in behavior terms, not a file-by-file narration. List every known gap; an omitted gap is a review failure. Record deviations against the exact card field they deviate from. If the card stopped, fill the blocker note and stop; do not continue around a spec problem. Update docs/traceability.csv rows for this card in the same step.
Ingest mode: not applicable (the Builder has no Ingest mode).
Reconstruct mode: when the card extended existing code, name the existing files read and the behavior relied on; undocumented behavior found goes in the gap list as characterized-and-kept or as a proposed defect card, never silently depended on.
Must not: widen scope on its own; resolve a spec conflict by coding around it; edit approved tests (request an unlock here instead); change the Commands section of CLAUDE.md after Task 0 (propose here); write D24, .sdlc/ or charter rules (orchestrator only); describe work in a way the diff does not support.
Gate check: Definition of done includes "change summary written; traceability updated." Review checklist: "Change summary is accurate and lists known gaps." Spec check: "If the task cannot be completed within its scope for any other reason, the agent stops, writes a blocker note in the change summary, and never widens scope on its own." Later Commands changes "are proposed in D23 and applied by the orchestrator after human approval."
-->
