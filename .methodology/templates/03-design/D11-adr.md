---
id: D11
title: Architecture decision record ADR-nnn <short title>
phase: 3
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D10]
mode: create
---

# ADR-nnn — <Decision title, stated as the choice made>

**Purpose:** Records one significant, costly-to-reverse architectural decision with its context, alternatives and consequences, and is approved by the human at the Design & Guardrail gate (or, for a mid-release architecture or contract change, before the affected cards are written). One ADR per file: `docs/03-design/adr/ADR-nnn-<slug>.md`.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | commit | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "Decision: one relational schema shared by all services, owned by migration files in `src/db/migrations`." `[inferred: src/db/migrations/0001_init.sql; commit a1b2c3d]` (example)

## Status (required)

| Field | Value |
|---|---|
| ADR status | `<proposed \| accepted \| superseded by ADR-nnn \| deprecated>` |
| Decided on | `<yyyy-mm-dd>` |
| Decided by | `<human who made the call>` |
| Release | `<MVP \| R2 \| ...>` |
| Supersedes | `<ADR-nnn or none>` |
| Trigger | `<Design & Guardrail pass \| architecture or contract change mid-release (D35 ref) \| living spec rule (D35 ref) \| Baseline reconstruction>` |

## Context (required)

`<The forces at play: the requirements, NFRs, constraints from D3/D5, existing as-is state, and what made a decision necessary. Two to six sentences.>` `[stated | proposed | inferred: <evidence>]`

Requirements and constraints driving this decision: `<F-nn, REQ-nnn, NFR-nn, D3 constraint>`

## Decision (required)

`<The decision, in one or two imperative sentences. What we will do.>` `[proposed]`

- Scope of the decision (components, contracts, data model areas it binds): `<...>`
- Vertical-slice impact (only if this is the ADR D10 names for how each feature ships as a vertical slice): `<how a feature's thinnest end-to-end path works under this decision>`

## Alternatives rejected (required)

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| `<option B>` | `<the trade-off that lost>` | `[proposed]` (example) |
| `<do nothing / keep as-is>` | `<...>` | `[proposed]` |

Spike run to test an option (if any): `<branch name, dates, outcome; branch deleted on `<yyyy-mm-dd>`>`

## Consequences (required)

- Positive: `<...>`
- Negative and accepted costs: `<...>`
- Follow-on work this creates: `<enabler feature proposal to docs/01-discover/proposed/, TS-nn item, NFR-nn, charter rule in D17>`
- Charter (D17) sections this decision constrains: `<Stack and structure | Conventions | Forbidden actions | none>`
- Contracts (D13) and data model (D12) elements affected: `<CT-nn, entity names>`
- If this ADR changes an existing contract: contract-test enabling card required `<TASK-nnn or to be created>`; revised tests go through the unlock procedure.

## Provenance of the rationale (required in Reconstruct mode, otherwise "not applicable")

Reconstructed rationale is proposed, rarely recoverable. State what the evidence shows and what is inferred.

| Element | Evidence | Reliability | Provenance |
|---|---|---|---|
| The decision as implemented | `<file:line, config, dependency manifest>` | High: the pattern is observable | `[inferred: <file:line>]` (example) |
| The reason it was made | `<commit message, old doc, issue, or none>` | Low: rationale proposed | `[proposed]` or `[inferred: <commit / document>]` |
| Alternatives considered at the time | `<evidence or none>` | Low | `[proposed]` |

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<architect / sponsor / platform owner>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Alternatives rejected>` | `<no record of options considered>` | `<original team interview>` (example) |

## Traceability (required)

- Up: features `<F-nn...>`, stories `<REQ-nnn...>`, NFRs `<NFR-nn...>`, D10 section `<name>`
- Down: contracts `<CT-nn...>`, test strategy items `<TS-nn...>`, cards `<TASK-nnn...>`, charter rules `<D17 section>`, spec change record `<D35 entry>`
- Related ADRs: `<ADR-nnn...>`

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The ADR has an ADR-nnn ID, a status (proposed, accepted, superseded) and the date of the decision.
- [ ] Context states the forces; at least two options are considered with their trade-offs.
- [ ] The decision names who chose it; agents propose, people decide.
- [ ] Consequences list what becomes easier and harder, and which documents, contracts or cards change.
- [ ] A superseding ADR links the one it replaces; the replaced ADR is marked superseded, not edited.
- [ ] Reconstructed rationale is tagged `[inferred]` or `[proposed]`, never `[stated]`.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10 and D12–D17 (or as a mid-release ADR on `<yyyy-mm-dd>`, recorded in D35).

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10 and D12–D17; a mid-release ADR (architecture or contract change) is approved by the human when written and recorded in D35.
Create mode: One ADR per significant choice named in D10: architecture style, stack, deployment model, data store, integration approach, authentication, and the ADR D10 names for how each feature ships as a vertical slice. Propose options with trade-offs; the human decides. Number sequentially (ADR-001...), one file each in docs/03-design/adr/. Later releases add ADRs only where the architecture changes; a new or changed contract always gets a new ADR and a contract-test enabling card. Repository layout: a new product in the split layout (reason stated in D1 §8) gets an ADR in its first Design & Guardrail confirming the split; moving an existing split product into one repository is also an ADR, carried out by people (tech lead or DevOps), never by an agent, best before Prepare so Baseline citations point at final paths.
Ingest mode: Sources are existing ADRs, design docs, architecture review notes, RFCs. Map each decision to this shape with [stated: <document>] citations. Where the source gives a decision without alternatives or consequences, leave the section unfilled and list it in the gap list.
Reconstruct mode: Read patterns in code, dependency manifests, configuration, commit history and old docs. The decision as implemented can be inferred with a file:line citation; the rationale and alternatives are low reliability and must be tagged [proposed] unless a commit or document states them. Fill the Provenance of the rationale section. Never state a reason without evidence or a [proposed] tag; a statement without a citation is rejected.
Must not: Write production code (spikes only, on a throwaway branch, deleted once the ADR is written); finalize decisions without human choice; change a contract without an ADR; edit D3–D9 directly.
Gate check: "All of D10–D17 approved together, so the charter cannot contradict the architecture." Also: "record each significant choice as an ADR. The architecture must allow each feature to ship as a working vertical slice; an ADR records how." Change control: "Architecture or contract change: New ADR in Design & Guardrail, charter update if needed."
-->
