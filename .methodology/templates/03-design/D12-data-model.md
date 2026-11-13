---
id: D12
title: Data model
phase: 3
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D9, D10, D11]
mode: create
---

# D12 — Data model

**Purpose:** Defines the entities, relationships and rules the system persists for this release's features, with extension points for roadmap features not in this release, and is approved by the human at the Design & Guardrail gate together with D10–D17.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "Order has many OrderLine; an Order with zero lines cannot be submitted." `[inferred: src/db/schema.prisma:41; tests/unit/order.spec.ts::rejects-empty]` (example)

## Scope (required)

- Release covered: `<MVP | R2 | ...>` (MVP: this release's features in full, extension points for the rest of the D5 roadmap; later releases: delta only, unchanged entities marked "unchanged")
- Storage technology and ownership (from D10 / `<ADR-nnn>`): `<...>`
- Migration approach (migrations are written inside the first feature slice that needs them, never as a layer task): `<tool, folder, naming>`
- Glossary alignment: entity names use D9 terms; deviations listed under Open questions.

## Entity overview (required)

Diagram reference: `<path to ER diagram or Mermaid erDiagram block>`

| Entity | Purpose (one line) | Owning component (D10) | Features served (F-nn) | Status | Provenance |
|---|---|---|---|---|---|
| `<Order>` | `<a customer's request to buy>` | `<order-service>` | `<F-01, F-02>` | `<new \| changed \| existing \| extension point>` | `[proposed]` (example) |

## Entities (required)

Repeat the block per entity.

### `<Entity name>`

| Attribute | Type | Required | Default | Constraints and validation | Source story / criterion | Provenance |
|---|---|---|---|---|---|---|
| `<id>` | `<uuid>` | yes | generated | primary key | `<REQ-001>` | `[proposed]` (example) |
| `<status>` | `<enum: draft, submitted, cancelled>` | yes | draft | `<state machine below>` | `<AC-003.2>` | `[proposed]` |

- Identity and uniqueness: `<...>`
- Lifecycle or state machine (if any): `<states, transitions, who triggers>`
- Retention, deletion and audit rules (link to D15 controls and NFR-nn): `<...>`
- Personal or sensitive data fields (D15 asset reference): `<field list or none>`

## Relationships (required)

| From | To | Cardinality | Ownership / cascade | Rule | Provenance |
|---|---|---|---|---|---|
| `<Order>` | `<OrderLine>` | `<1..*>` | `<Order owns; delete cascades>` | `<an order has at least one line when submitted>` | `[stated]` (example) |

## Invariants and business rules (required)

| Rule ID | Rule | Enforced where (DB constraint / service / UI) | Criterion it serves (AC-nnn.n) | Provenance |
|---|---|---|---|---|
| `<DM-01>` | `<...>` | `<DB unique index + service check>` | `<AC-004.1>` | `[proposed]` (example) |

## Extension points for roadmap features not in this release (required)

For each feature in D5 scheduled after this release that will touch persistence: what this release leaves room for, without building it.

| Roadmap feature (F-nn, release) | Likely data need | Extension point reserved now | Deliberately not built now | Provenance |
|---|---|---|---|---|
| `<F-07, R2>` | `<multi-currency pricing>` | `<currency column nullable on Price; no FK yet>` | `<exchange-rate table>` | `[proposed]` (example) |

## Data classification and volume (optional)

| Entity | Classification (D15) | Expected volume at `<horizon>` | Growth driver | Indexing / partitioning note | Provenance |
|---|---|---|---|---|---|
| `<...>` | `<public \| internal \| confidential \| personal>` | `<rows>` | `<...>` | `<...>` | `[proposed]` |

## Test data approach for this model (optional)

- Seed and fixture strategy (detail in D16): `<...>`
- Anonymization rules for staging: `<...>`

## As-is data model (required for existing products, otherwise "not applicable")

| Element | As-is description | Evidence | Kept / changed / retired in this release | ADR if changed | Characterization needed |
|---|---|---|---|---|---|
| `<table or column>` | `<...>` | `[inferred: <schema file:line>]` | `<kept>` | `<ADR-nnn or n/a>` | `<yes: area>` (example) |

Conflicts between existing documents and the schema (schema wins for the as-is; conflict logged here and in the gap list): `<...>`

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<domain owner / architect / DBA>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Retention rules for Customer>` | `<not in schema or docs>` | `<compliance owner>` (example) |

## Traceability (required)

- Up: features `<F-nn...>`, stories `<REQ-nnn...>`, criteria `<AC-nnn.n...>`, NFRs `<NFR-nn...>`, ADRs `<ADR-nnn...>`, D9 terms
- Down: contracts `<CT-nn...>` (schemas), test strategy items `<TS-nn...>`, cards `<TASK-nnn...>` that own each migration, D15 assets

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every entity has its fields, types, keys and constraints.
- [ ] Every relationship has a cardinality and an owning side.
- [ ] Invariants and business rules are stated where the model enforces them.
- [ ] The migration policy states how migrations are written and that cards touching the same tables run in sequence.
- [ ] Every entity a release story needs is present; later-release extension points are noted.
- [ ] Reconstruct mode: every entity cites its schema or migration file.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D11 and D13–D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10–D17 in one approval.
Create mode: Start from the stories and criteria (D6–D7) of the current release, D8 targets, D9 terms, and the storage decisions in D10/D11. Model only this release's features in full; for every later-release feature in D5 that touches data, reserve an extension point and record what is deliberately not built. Use D9 names. Every attribute and rule traces to a story or criterion; a rule with no story is [proposed] and goes to Open questions. Tag everything [proposed] until confirmed.
Ingest mode: Sources are data dictionaries, ER diagrams, design docs, interface specs, spreadsheets. Map to the entity blocks with [stated: <document>] citations; interpretation is [inferred: <document>]. Record conflicts between sources in the gap list, never resolve them silently; list unfilled required sections.
Reconstruct mode: Read schema files, migrations, ORM models, constraints, indexes, seed data and tests. Structure, types, constraints and relationships are high reliability with file:line citations; business meaning and retention rules are usually not visible and go to the gap list. Where documents and the schema disagree, the schema wins for the as-is and the conflict is logged. Fill the As-is section and name the areas that need characterization tests (written by Adoption Task 0 or later cards, never in Baseline).
Must not: Write production code or migrations (the Builder does, inside the first feature slice that needs them); finalize decisions without human choice; change a contract or persisted shape without an ADR; widen scope in Ingest or Reconstruct mode.
Gate check: "All of D10–D17 approved together." Design & Guardrail activity: "Define the data model and every API or interface contract." Releases: "the data model and contracts cover the MVP's features with extension points for the rest." Review checklist downstream: "Contracts (D13) and data model (D12) respected, or an ADR exists."
-->
