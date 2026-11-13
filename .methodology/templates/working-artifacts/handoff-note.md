---
id: handoff-note
title: Feature handoff note <F-nn> <feature name>
phase: 5
release: <MVP | R2 | ...>
status: draft                # not approved as a document; superseded when the feature is done
version: 0.1
approved_by:
approved_on:
mode: create
---

Purpose: carries one feature's working knowledge from a Builder session that ends with the feature unfinished to the session that continues it, so the next session does not rediscover decisions, dead ends and edge cases; written by the Builder before the session ends, loaded by the next session before the task card. Not approved by anyone; it is a working artifact.

Lives at `docs/05-build/features/F-nn.md`. One file per feature, overwritten by each session that hands off; the previous version lives in git. This is not a summary of work done: the change summaries (D23) cover that, and the context pack already points to them. A session may not end mid-feature without this note.

Provenance legend: `[stated]` human said it · `[proposed]` Builder's own choice, awaiting review · `[inferred: <file:line | test | document>]` interpreted from evidence · `[confirmed]` accepted by a human at a review gate.

## Feature state (required)

| Field | Value |
|---|---|
| Feature | `<F-nn>` <name>, <Business \| System \| Enabler>, release <MVP \| R2> |
| Committed cards in this release | `<TASK-010 first, TASK-011, TASK-012, TASK-013 last>` |
| Accepted | `<TASK-010, TASK-011>` |
| In flight | `<TASK-012>` at step <n>: <tests approved \| implementing \| awaiting review \| rejected, feedback in D24> |
| Not started | `<TASK-013>` |
| Journey test | `<JT-Fnn-Rn>`: <written failing at TASK-010, pending until TASK-013> |
| Session ending because | <context about half used \| feature done \| blocked: see D23 blocker note> |
| Handoff written by | <session identifier>, `<yyyy-mm-dd>` |

## Decisions made and alternatives rejected (required)

One row per decision the cards left to the Builder. Decisions already in an ADR or the card are not repeated; cite them.

| Decision | Chosen | Rejected and why | Where it lives | Provenance |
|---|---|---|---|---|
| <example: order total rounding> | round half-even at line level, sum after | round the sum (fails AC-014.3 on three-line orders) | `src/orders/total.ts:41`, TC-014.3 | `[proposed]` |
| <decision> | <choice> | <alternatives, each with the reason> | `<file:line>`, `<ADR-nnn>` if one exists | `[proposed \| confirmed]` |

## Dead ends (required; "none")

What was tried and abandoned, so the next session does not try it again.

- <Approach>: <why it failed: which test, which constraint, which contract>. Time spent: <rough>. `[inferred: <test or file>]`

## Edge cases discovered (required; "none")

Edge cases not in D7 that the build surfaced. Each names where it went.

| Edge case | Found in | Handled now | Routed to | Provenance |
|---|---|---|---|---|
| <example: zero-quantity line> | TC-014.2 setup | rejected with 422 | known gap in D23 TASK-011; needs a D7 criterion, proposal in `docs/02-requirements/proposed/` | `[inferred: tests/acceptance/orders/create-order.spec.ts:88]` |

## Open threads left out of scope (required; "none")

Things noticed but deliberately not done because the card did not cover them.

| Thread | Why out of scope | Where it is recorded | Suggested owner |
|---|---|---|---|
| <example: list endpoint pagination> | TASK-012 Out of scope | backlog `docs/02-requirements/backlog.md` | Requirements agent |

## Intended shape of the finished feature (required)

How the Builder expects the feature to look when the last card is accepted, so the next session widens the same path rather than starting a new one.

- Modules and their responsibilities: `<src/orders/{create,total,repo}.ts>` `[proposed]`
- Data flow for the main journey: <one or two sentences> `[proposed]`
- What the last card must do to make `<JT-Fnn-Rn>` pass: <the remaining steps and assertions> `[inferred: tests/journey/<file>]`
- Helpers and fixtures in `tests/journey/helpers/` the next card should reuse: `<names>`
- Contracts still to satisfy: `<CT-nn>` pending on `<TASK-nnn>`

## Working notes for the next session (optional)

- Commands or setup quirks beyond the charter's Commands section: <one line each; propose permanent changes in D23>
- Files to read first: `<paths>`
- Review feedback pattern to watch: <from D24 of accepted cards>

## Open questions (required)

- <what the Builder could not resolve, and who answers: human approver, Design agent, Task design agent>

## Gap list (required; "none")

- none

## Traceability (required)

- Up: `<F-nn>`, `<REQ-nnn>`, `<AC-nnn.n>`, `<CT-nn>`, `<NFR-nn>`, `<ADR-nnn>`
- Down: `<TASK-nnn>` cards above, `<TC-nnn.n>`, `<JT-Fnn-Rn>`, D23 summaries of accepted cards

## Quality checklist (must-fix criteria)

Used by the Builder's self-check, the Reviewer agent's final check and the approver.

- [ ] Feature state names the cards done, in progress and remaining, with their pull requests.
- [ ] Every decision lists the alternatives rejected and why.
- [ ] Dead ends and edge cases are concrete enough to avoid repeating them.
- [ ] Open threads left out of scope are listed, not silently dropped.
- [ ] It describes the intended shape of the finished feature, not a summary of work done.

<!-- AGENT GUIDANCE
Phase: Build & Verify. Produced by: Builder agent, before a session ends with a feature unfinished. Approved by: no one; it is a working artifact. The next session loads it after the charter and before the task card.
Create mode: write from the session's own memory of the feature, not from the diffs. Record decisions with the alternatives rejected and the reason; dead ends with the failing test or constraint; edge cases with where they were routed; open threads with where they are recorded; and the intended shape of the finished feature. Keep it under two pages. Do not narrate work done; D23 covers that. Cite file and line for anything inferred from code or tests.
Ingest mode: not applicable (the Builder has no Ingest mode).
Reconstruct mode: when the feature extends existing code, record what was learned about the existing code that no document states (conventions relied on, behavior pinned by characterization tests, undocumented integrations), each with a file citation, so the next session does not re-read the whole module.
Must not: end a session mid-feature without this note; use the note to carry scope decisions the human has not made (an open thread is routed to the backlog or a proposal, never promised); edit approved tests or files outside scope while writing it; replace the task card or context pack as the source of what to build.
Gate check: "Before a session ends with a feature unfinished, the agent writes docs/05-build/features/F-nn.md: decisions made and alternatives rejected, dead ends and edge cases discovered, open threads left out of scope, and the intended shape of the finished feature. Not a summary of work done; the change summaries cover that. The next session loads it before the task card. A session may not end mid-feature without this note."
-->
