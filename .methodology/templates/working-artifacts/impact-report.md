---
id: IA-<nnn>
title: Impact report — <short title of the change>
phase: <phase in progress when the change came up, or "cross-phase">
release: <MVP | R2 | ...>
status: draft                # draft | presented | decided
version: 0.1
approved_by:                 # the person who chose the path (section 9)
approved_on:
inputs: [<the change request, the specs and records the analysis followed>]
mode: create
---

# IA-<nnn> — Impact report: <short title of the change>

**Purpose:** Assess one change to approved work before anything is edited: classify it, name the earliest phase that must restart, set out the path forward as deltas, list every affected item by ID and the release impact, and recommend an option; the Change Impact Analyzer recommends and a person decides.

**Path:** `docs/changes/IA-<nnn>.md`, one per change; linked from the D35 entry it leads to. An implementation-only change gets a one-line report (section 1 and the decision); a small change, a short one.

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | link followed>]` or `[confirmed]`. Affected items found by following recorded links cite the link; items found by judgment are `[proposed]`.
Example: `TASK-012 accepted against D13 1.2; CT-07 changes → rework card needed [inferred: docs/04-tasks/cards/TASK-012.md Spec versions]`.

## 1. The change (required)

| Item | Value |
|---|---|
| Change | <one or two sentences: what should change and why> |
| Source | <Builder blocker note (TASK-nnn D23) / Reviewer agent finding (RV-nnn) / stakeholder request / production feedback (FB-nnn) / incident (INC-nnn) / change note CN-nnn that reached approved work> |
| Raised by / on | <name or agent>, <yyyy-mm-dd> |
| Work stopped so far | <TASK-nnn at step n / none> |

## 2. Classification (required)

| Classification | Meaning | This change |
|---|---|---|
| implementation | Inside one card's scope, no spec change: the Builder tries another approach; no change process needed | <x / blank> |
| card | Changes one or more cards (scope, files, tests) but no story, design or scope | <x / blank> |
| story | Changes stories or acceptance criteria (D6/D7) | <x / blank> |
| design | Changes an ADR, a contract, the data model, the charter, or files other cards depend on (D10–D17) | <x / blank> |
| scope | Changes features, release membership or a Must story (D3–D5) | <x / blank> |

Reason: <one line> [proposed]

## 3. Restart point (required)

Earliest phase whose approved deliverable must change: <Discover & Frame / Requirements Specification / Design & Guardrail / Task Design / Build & Verify / none (implementation only)> [proposed]

## 4. Path forward (required)

Each phase from the restart point onward, as a delta for the affected items only. No phase reruns its production work; each runs a scoped re-gate.

| Phase | Owning agent | Delta (affected items only) | Scoped re-gate (phase checks + Reviewer agent + approver) |
|---|---|---|---|
| <Design & Guardrail> | <Design> | <superseding ADR-nnn; D13 CT-07 response change; spike (time-boxed, code discarded)> | <yes / no> |
| <Task Design> | <Task design> | <update open cards TASK-014, TASK-015; add rework card for TASK-012; contract-test enabling card for CT-07> | <yes> |
| <Build & Verify> | <Builder> | <resume L2 after re-gate; rework card in L2> | per card |

## 5. Affected items (required; "none" in a row if empty)

Found by following the recorded links: the traceability matrix, each card's dependencies, spec versions and files in scope, the lock manifest, the pending registry and the build schedule; plus design-level effects the links do not show.

### 5.1 Document sections

| Document | Section and IDs | Version now | Change | Owning agent | Provenance |
|---|---|---|---|---|---|
| <D13> | <CT-07> | <1.2> | <response adds `status_reason`> | <Design> | <tag> |

### 5.2 Open cards to update

| Card | Lane | Field(s) to change | Why | Provenance |
|---|---|---|---|---|
| <TASK-014> | <L2> | <Contracts implemented, Tests to write first, Spec versions> | <CT-07 changes> | [inferred: <link>] |

### 5.3 Accepted cards needing rework cards

| Accepted card | Squash commit | Built against | Rework needed | Provenance |
|---|---|---|---|---|
| <TASK-012> | <sha> | <D13 1.2> | <rework card: return new field> | [inferred: <card Spec versions>] |

### 5.4 Locked tests to unlock

| Test ID | File | Revise / retire | Card that carries the unlock | Provenance |
|---|---|---|---|---|
| <CT-07> | <tests/contract/...> | <revise> | <contract-test enabling card TASK-0nn> | [inferred: .sdlc/test-lock.json] |

### 5.5 Pending entries that move

| Test ID | Waits for | Owner now | Owner after | Provenance |
|---|---|---|---|---|
| <CT-07> | <CT-07> | <TASK-014> | <TASK-014 (unchanged) / TASK-0nn> | [inferred: .sdlc/pending.json] |

### 5.6 Lanes

| Lane | Pause / continue | Cards affected | Paused until | Provenance |
|---|---|---|---|---|
| <L2> | pause | <TASK-014, TASK-015> | <Task Design re-gate> | [inferred: D18 §7a] |
| <L1> | continue | none | — | [inferred: D18 §7b] |

The orchestrator records each paused lane and card in `state.json` with this report's ID.

### 5.7 Repositories affected

One row per repository the change touches (D1 §3.2). In the one-repository layout, one row. In the split layout, name each code repository whose code, tests, lock manifest or pending registry changes, and the product repository if journey tests or the integration pipeline change. A changed contract usually touches the provider repository and every consumer repository.

| Repository ID | What changes there (code / tests / `.sdlc/test-lock.json` / `.sdlc/pending.json` / journey tests / integration pipeline) | Cards | Provenance |
|---|---|---|---|
| <backend> | <provider side of CT-07; contract test revised> | <TASK-0nn> | [inferred: D13 CT-07 provider] |
| <frontend> | <consumer side of CT-07; contract test revised> | <TASK-014> | [inferred: D13 CT-07 consumer] |

## 6. Release impact (required)

| Item | Value |
|---|---|
| Dates | <no change / milestone Mn moves by n days> |
| Scope | <no change / REQ-nnn deferred / F-nn moved to R2> |
| Must stories at risk | <REQ-nnn, ... / none> |
| D5 revision needed | <yes: what / no> |
| Other lanes and milestones | <unaffected / list> |

## 7. Options and their cost (required where there is a real choice; otherwise "one path")

| Option | What happens | Cost (cards, days, risk) | Release impact |
|---|---|---|---|
| A | <redesign now: superseding ADR, rework card, CT-07 revised> | <3 cards, ~2 days, L2 paused> | <none> |
| B | <defer REQ-nnn to R2> | <1 card removed> | <Should story out of MVP> |

## 8. Recommendation (required)

<Option letter and one or two sentences of reasoning.> [proposed]

## 9. Decision (required; written by the orchestrator from the person's decision)

| Item | Value |
|---|---|
| Option chosen | <A / B / other> |
| Decided by | <name, role from D1> |
| Decided on | <yyyy-mm-dd> |
| Notes | <conditions, changes to the recommendation> |
| Recorded in | <D35 SC-nnn (approved work changes) / D34 DEC-nnn (a phase restart, release move or Must deferral) / none (implementation only)> |

## 10. Links to D35 entries (required; "none" for implementation-only)

| SC-nnn | Document changed | Scoped re-gate result |
|---|---|---|
| <SC-nnn> | <D13 1.2 → 1.3> | <pending / passed on yyyy-mm-dd> |

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | <question the links could not settle> | <architect / product owner> |

## Gap list (required)

Links that were missing or broken while tracing (a story with no card, a card with no spec versions): <list, or "none">. Each is a traceability gap reported to the Task design agent.

## Traceability

- Links up to: the change source (TASK-nnn D23, RV-nnn, FB-nnn, INC-nnn, CN-nnn); the approved documents in section 5.1.
- Links down to: D35 entries (section 10); D34 (decisions); `state.json` paused lanes and cards; rework, enabling and journey-revision cards; unlocks in D24 and `events.json` (`impact-analysis` event).

## Quality checklist (must-fix criteria)

Used by the Change Impact Analyzer's self-check, the Reviewer agent's check and the person deciding.

- [ ] The change and its source are stated, and the report was written before any deliverable was edited.
- [ ] Exactly one classification is chosen, with a reason, and the restart point matches it.
- [ ] Every phase from the restart point onward has a delta and a scoped re-gate; no phase reruns its production work.
- [ ] Affected items are listed by ID in all seven lists (sections, open cards, accepted cards, locked tests, pending entries, lanes, repositories), or "none".
- [ ] Release impact states dates, scope, Must stories at risk and whether D5 must change.
- [ ] Where there is a real choice, each option has a cost, and the recommendation names one.
- [ ] The decision is a person's, recorded with name and date.

<!-- AGENT GUIDANCE
Phase: any phase, whenever a change to approved work comes up (and a change note during a phase that reaches approved work). Produced by: the Change Impact Analyzer, in a fresh session; section 9 by the orchestrator from the person's decision. Approved by: the person named in D1 for the affected gate (a phase restart, a release move or a Must deferral always by a person; recorded in D34).
Create mode: run the mechanical tracing first (traceability.csv, card dependencies, spec versions and files in scope, test-lock.json, pending.json, the D18 build schedule) so the lists are complete and repeatable; then use judgment to classify, find design-level effects the links do not show, and set out real options with their cost. Keep implementation-only reports to one line.
Ingest mode: change tickets and incident reports as the change source; cite them.
Reconstruct mode: read code dependencies the recorded links do not show (callers of a changed contract, shared tables) and cite file and line.
Must not: edit any deliverable, code or test; decide the path; assess a change to work it produced; pause or resume lanes itself (the orchestrator does, from the decision).
Gate check: "Every change to approved work goes through the Change Impact Analyzer before anything is edited ... The analyzer recommends and never decides: restarting a phase, moving a release or dropping a Must story is a human call."
-->
