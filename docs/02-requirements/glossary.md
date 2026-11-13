---
id: D9
title: Domain glossary
phase: 2
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D6, D7]
mode: create
---

**Purpose:** Give every business term used in the brief, stories, criteria, contracts and code exactly one meaning, so agents and stakeholders read the same word the same way; approved by the human at the Requirements Specification gate and extended in later releases.

Provenance legend: `[stated]` · `[stated: <source>]` (cite file/section) · `[proposed]` · `[inferred: <evidence>]` (citation required) · `[confirmed]`.
Example: `Order — a customer's confirmed request for one or more products, created at checkout [stated: D3 §journeys]`.

One glossary file is extended release by release; the header `release` names the release this version was approved with, and each term records the release that introduced it.

## 1. Terms (required)

One row per term. The canonical term is the only form to be used in D6–D20, D13 contract names, data model names (D12) and code identifiers; list the forms to avoid under Synonyms.

| Term (canonical) | Definition (one or two sentences) | Synonyms and forms to avoid | Related terms | Used in (F-nn / REQ-nnn / CT-nn) | Introduced in release | Provenance |
|---|---|---|---|---|---|---|
| Order (example) | A customer's confirmed request for one or more products, created at checkout and identified by an order number. | Purchase, basket (a basket is not an order until confirmed) | Order line, Order status | F-01, REQ-001 | MVP | [stated: D3 §journeys] |
| <term> | <definition> | <synonyms, or "none"> | <terms> | <IDs> | <MVP / R2> | <tag> |

## 2. Enumerations and states (optional)

Closed value sets the stories refer to (statuses, types, roles). Each value gets one meaning; the data model and contracts reuse these names.

| Set | Values (in order where ordered) | Meaning of each value | Used in | Provenance |
|---|---|---|---|---|
| Order status (example) | placed, paid, shipped, delivered, cancelled | <one line per value> | REQ-001, REQ-004 | [stated] |
| <set> | <values> | <meanings> | <IDs> | <tag> |

## 3. Roles and actors (optional)

| Role | Who it is | Permissions in scope (one line) | Used in | Provenance |
|---|---|---|---|---|
| <role> | <one line> | <one line> | <REQ-nnn, ...> | <tag> |

## 4. Abbreviations (optional)

| Abbreviation | Expansion | Note |
|---|---|---|
| <abbr> | <expansion> | <note or blank> |

## 5. Conflicts resolved (required; "none" if empty)

Terms that had more than one meaning across stakeholders, documents or code, and the resolution agreed.

| Term | Meaning A (source) | Meaning B (source) | Resolution | Decided by | Date | Provenance |
|---|---|---|---|---|---|---|
| <term> | <meaning> (<source>) | <meaning> (<source>) | <canonical meaning adopted; other term renamed to ...> | <stakeholder> | <yyyy-mm-dd> | [confirmed] |

## 6. Open questions (required)

| # | Question | Blocks | Who answers | Raised | Status |
|---|---|---|---|---|---|
| 1 | <term whose meaning is unsettled> | <REQ-nnn / AC-nnn.n> | <stakeholder> | <yyyy-mm-dd> | open |

## 7. Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section / item | What the sources did not supply | Source consulted | Needed from |
|---|---|---|---|
| <term> | <e.g. used in code with no definition anywhere> | <file / document> | <who> |

## 8. Traceability (required)

- Up: D3 (users, journeys, feature list), D6/D7 stories and criteria that use each term.
- Down: D12 data model entity names, D13 contract and field names (CT-nn), D14 UX labels, code identifiers should use the canonical terms; a mismatch found later is a spec change recorded in D35.

## 9. Quality checklist (must-fix criteria)

Used by the Requirements agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every term has one definition, the synonyms to avoid and the name used in code.
- [ ] No two terms share a definition, and no term has two meanings.
- [ ] Every term used in D6/D7 with a domain meaning is in the glossary.
- [ ] Conflicts between sources are resolved and recorded, or listed as open questions.
- [ ] Every entry carries a provenance tag.

<!-- AGENT GUIDANCE
Phase: Requirements Specification (Phase 2). Produced by: Requirements agent. Approved by: the human at the Requirements Specification gate.
Create mode: harvest every business noun and state from D3 and the stories and criteria being written in D6/D7. Define each once, in the stakeholders' language, not in implementation terms. Where stakeholders use two words for one thing, pick a canonical term, list the others under Synonyms, and record the choice in §5 once confirmed. Terms you coined to fill a gap are [proposed]. Add terms in later releases; never redefine an approved term without a D35 entry.
Ingest mode: sources are existing glossaries, BRDs, data dictionaries, UI labels and ticket vocabulary. Map each definition with [stated: <file §>]. Where sources define a term differently, record both in §5 with the resolution blank and raise an open question; do not choose silently. List terms used in the sources but never defined in §7.
Reconstruct mode: from entity and table names, enum values, API field names, UI labels and validation messages. Tag [inferred: <file:line | schema | route>]. A code name is evidence of a term, not of its business meaning: state the mechanism ("status enum has 5 values") and list the business meaning as a gap for human interviews when it is not documented.
Must not: make design choices (the glossary names concepts, not tables or classes); write outside docs/02-requirements/.
Gate check: part of the Requirements Specification gate ("the human approves"); supports "every acceptance criterion is testable" by ensuring the terms criteria use have one meaning.
-->
