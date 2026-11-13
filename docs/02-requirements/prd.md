---
id: [D6, D7]
title: Product requirements document and acceptance criteria
phase: 2
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D4, D5]
mode: create
---

**Purpose:** Convert the approved intent for this release into uniquely identified, testable user stories (D6) with Given/When/Then acceptance criteria (D7) an agent can build from without guessing; validated with stakeholders and approved by the human at the Requirements Specification gate, alongside the confirmed D5.

Provenance legend: `[stated]` human or D3–D5 said it · `[stated: <source>]` taken from a document (cite file and section/line) · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <evidence>]` interpreted from code, tests, routes or documents (citation required) · `[confirmed]` human marked it so at the gate.
Example: `REQ-014 Customer sees order status [inferred: src/orders/status.ts:42; test orders.status.spec.ts]`.

## 1. Release scope (required)

| Item | Value |
|---|---|
| Release | <MVP> |
| D5 version this PRD was written against | <0.3> |
| Release goal (from D5) | <one sentence> [stated] |
| Depth rule (from D5) | <minimum depth per feature, one line> [stated] |

### Features in scope for this release (from D5)

| Feature | Type | Feature MoSCoW | Minimum depth (D5) | Stories written | Provenance |
|---|---|---|---|---|---|
| F-01 <name> (example) | Business | Must | <one line> | REQ-001, REQ-002 | [stated] |
| <F-nn> | <Business / System / Enabler> | <Must / Should / Could / Won't> | <one line> | <REQ-nnn, ...> | <tag> |

Enabler features need no story; they trace to NFR-nn or TS-nn items (checked at the Design & Guardrail gate).

## 2. Users and journeys referenced (optional)

| User / role | Main journey (from D3) | Stories serving it |
|---|---|---|
| <role> | <one line> [stated] | <REQ-nnn, ...> |

## 3. User stories with acceptance criteria (required)

One block per story. Repeat the block. A story's MoSCoW priority cannot exceed its feature's. A story that maps to no feature is scope creep: do not write it here; raise a Discovery delta (D3 update via D35) or file it in `docs/02-requirements/backlog.md`.

### REQ-<nnn> — <story title>

| Field | Value |
|---|---|
| Feature | <F-nn> (<Business / System>) |
| MoSCoW (within release) | <Must / Should / Could / Won't> |
| Release | <MVP> |
| Traceability status | <committed / deferred / wont / existing> (set to committed or deferred at the Task Design gate; wont and existing set here) |
| Provenance | <[stated] / [proposed] / [inferred: <evidence>] / [confirmed]> |
| Spec version introduced | <0.1> |

**Story:** As a <role>, I want <capability>, so that <outcome>. <tag>

**Preconditions and data:** <state, roles, fixtures the criteria assume, or "none"> <tag>

**Acceptance criteria (D7):** one test per criterion (TC-<nnn>.<n>), named in `docs/traceability.csv`.

| AC ID | Given | When | Then | Kind | Testable (Y/N) | Provenance |
|---|---|---|---|---|---|---|
| AC-<nnn>.1 | <context> | <action> | <observable result> | main path | Y | <tag> |
| AC-<nnn>.2 | <context> | <action> | <observable result> | edge case | Y | <tag> |
| AC-<nnn>.3 | <context> | <invalid action> | <error shown / rejected with ...> | error path | Y | <tag> |

**Out of scope for this story:** <what the story deliberately does not cover> <tag>

**Notes and dependencies:** <other REQ-IDs, NFR-nn, glossary terms, or "none">

---

### REQ-001 — Customer views order status (example)

| Field | Value |
|---|---|
| Feature | F-01 (Business) |
| MoSCoW (within release) | Must |
| Release | MVP |
| Traceability status | committed |
| Provenance | [stated] |
| Spec version introduced | 0.1 |

**Story:** As a customer, I want to see the current status of an order I placed, so that I know when to expect it. [stated]

| AC ID | Given | When | Then | Kind | Testable (Y/N) | Provenance |
|---|---|---|---|---|---|---|
| AC-001.1 | a signed-in customer with one placed order | they open the order page | the order's status and last-updated time are shown | main path | Y | [stated] |
| AC-001.2 | a signed-in customer with no orders | they open the orders list | an empty state with a link to the catalogue is shown | edge case | Y | [proposed] |
| AC-001.3 | a signed-in customer | they request an order belonging to another customer | a not-found response is returned and no order data is disclosed | error path | Y | [proposed] |

## 4. Won't stories for this release (required)

Recorded so agents do not rebuild them; status `wont` in traceability. Write "none" if empty.

| REQ ID | Feature | Story (one line) | Reason | Provenance |
|---|---|---|---|---|
| <REQ-nnn> | <F-nn> | <one line> | <why not in this release> | <tag> |

## 5. Existing stories (optional; existing products only)

Stories reconstructed for features this release touches, tagged `[inferred: ...]`, traceability status `existing`: backed by a characterization test, no card, no MoSCoW, excluded from the committed set, the Must ratio and the one-test-per-criterion rule until the behavior is changed.

| REQ ID | Feature | Behavior as the system has it (one line) | Evidence | Keep / change / defect (human decides) |
|---|---|---|---|---|
| <REQ-nnn> | <F-nn> | <one line> | [inferred: <file:line / test / route>] | <keep / change / defect> |

## 6. Coverage checks (required)

| Check | Result |
|---|---|
| Every D3 outcome covered by at least one story | <yes / list uncovered outcomes> |
| Every Business and System feature assigned to this release in D5 maps to at least one story | <yes / list uncovered features> |
| Every story maps to exactly one feature and carries a MoSCoW priority | <yes / list exceptions> |
| Every acceptance criterion has an ID and is testable | <yes / list AC IDs flagged> |
| No story priority exceeds its feature's priority | <yes / list exceptions> |
| Untestable, vague or conflicting requirements flagged | <list REQ/AC IDs and what was done> |

## 7. Must ratio report (required)

Across business-feature stories in this release (exclude System and Enabler features, Won't stories and `existing` stories).

| Measure | Value |
|---|---|
| Business-feature stories in release | <n> |
| of which Must | <n> |
| Must ratio | <nn %> |
| Above roughly 60 percent? | <no / yes: approver's defence recorded below> |

Approver's defence (if above threshold): <one paragraph, or "not required">

## 8. D5 confirmation proposal (required)

With stories written, sized and prioritized, the proposed revisions to D5 for this release.

| Item | Value |
|---|---|
| Proposal file | `docs/01-discover/proposed/<yyyy-mm-dd>-d3-confirmation-<release>.md` |
| Features that grew (move partly to a later release) | <F-nn: which stories move, or "none"> |
| Cheap Should features proposed to pull in | <F-nn, or "none"> |
| MVP / release success criteria checked against Must stories | <met / gaps listed> |
| Applied by Discovery agent, recorded in D35 | <D35 entry ref, or "pending"> |

## 9. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <question> | <REQ-nnn / AC-nnn.n> | <stakeholder / role> | <yyyy-mm-dd> | open |

## 10. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <§ or REQ/AC ID> | <gap> | <file / document> | <who> |

## 11. Traceability (required)

- Up: D3 outcomes <list>, features <F-nn, ...>, D5 version <n>.
- Down: each AC-nnn.n → TC-nnn.n (acceptance test), each committed story → TASK-nnn (set in Task Design), each Business feature → JT-Fnn-<release>; rows live in `docs/traceability.csv` (D20/D28).
- Related: NFR-nn referenced by stories <list>, glossary terms <list>.

## 12. Quality checklist (must-fix criteria)

Used by the Requirements agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every story has a REQ-nnn ID, maps to a D3 feature in this release, and has a MoSCoW priority no higher than its feature's.
- [ ] Every story has one to four acceptance criteria, each with an AC-nnn.n ID in Given/When/Then, including edge and error cases.
- [ ] Every criterion is testable as written: an observable result, no words like "fast" or "user-friendly" without a number.
- [ ] Every Business and System feature assigned to this release in D5 maps to at least one story.
- [ ] Won't stories are recorded, not dropped; the Must ratio across business-feature stories is reported.
- [ ] The D5 confirmation proposal is written to `docs/01-discover/proposed/`.
- [ ] Glossary terms (D9) are used consistently; reconstructed stories carry `inferred` with a citation and status existing.

<!-- AGENT GUIDANCE
Phase: Requirements Specification (Phase 2). Produced by: Requirements agent. Approved by: the human at the Requirements Specification gate, together with the confirmed D5 (applied by the Discovery agent from this document's §8 proposal).
Create mode: start from approved D3 (outcomes, journeys, feature list), D4 and D5 (this release's features, depth, MoSCoW per feature). Write stories only for the current release's features at the depth D5 sets. Number stories REQ-nnn continuously across releases; number criteria AC-nnn.n. Generate edge cases and error paths for every story. Tag human-sourced statements [stated], your own additions [proposed]. Fill §6 and §7 before presenting. Write the D5 confirmation proposal to docs/01-discover/proposed/ and point to it in §8. Update docs/traceability.csv with one row per criterion.
Ingest mode: sources are BRDs, functional specs, ticket backlogs, test plans, support tickets. Map each requirement to a story block, tag [stated: <file §/line>]; where you had to interpret, [inferred: <evidence>]. Keep source IDs in Notes. Put unfilled required sections, criteria without a testable Then, stories with no feature in D3, and conflicting sources in §10; never resolve a conflict silently and never add stories the sources do not support (that is Create mode, tagged [proposed]).
Reconstruct mode: only for features this release touches, from code behavior, existing tests, UI flows and validation rules. Every statement [inferred: <file:line | test name | route>]; a statement without a citation is rejected. Record reconstructed stories in §5 with status existing; do not write acceptance criteria for behavior that is not changing (characterization tests pin it). List business rules that live outside the code in §10 for human interviews. Where documents and code disagree, record both, prefer the code for the as-is, list the conflict in §10.
Must not: make design choices (no stack, schema, endpoint or UI decisions in stories); write untestable criteria; omit or under-report the Must ratio; add a feature (sponsor-level decision via Discovery delta); let a story's priority exceed its feature's; drop Won't stories; write outside docs/02-requirements/ except docs/traceability.csv and docs/01-discover/proposed/.
Gate check: "Every acceptance criterion is testable and has an ID, every Business and System feature assigned to this release in D5 maps to at least one story, every story maps to a feature and carries a MoSCoW priority, the confirmed D5 for this release is approved alongside the PRD, and the human approves. The Requirements agent reports the Must ratio across business-feature stories; above roughly 60 percent the approver must defend it."
-->
