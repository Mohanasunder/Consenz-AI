---
id: D25
title: Charter update (learned rule) <LR-nnn>
phase: 5
release: <MVP | R2 | ...>    # release in which the rule was learned; the rule applies to every later session
status: draft                # draft when proposed in D24; approved when appended to CLAUDE.md
version: 0.1
approved_by:
approved_on:
inputs: [D17, D24]
mode: create
---

Purpose: one learned rule added to the agent charter when review catches a recurring agent mistake, so the mistake stops recurring in every later build session; proposed by the Reviewer agent in D24, approved by the human, appended by the orchestrator to the Learned rules section of `CLAUDE.md` (D17) and recorded in D35.

Append-only record: each rule is approved individually, so the header `approved_by` stays empty. The rule itself is written for the agent: short, imperative, one behavior. The entry below is the record; only the rule line goes into `CLAUDE.md`.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it · `[inferred: <file:line | test | route | document>]` interpreted from evidence · `[confirmed]` human confirmed at the gate.

## Rule entry (required)

| Field | Value |
|---|---|
| Rule ID | `<LR-nnn>` (sequential within `CLAUDE.md` Learned rules) |
| Rule | <One imperative sentence the Builder can obey without judgment, e.g. "Return 404, never 403, for a resource the caller is not permitted to see."> `[proposed]` |
| Charter section it extends | <Conventions \| Forbidden actions \| Definition of done \| Commands \| Stack and structure> |
| Recurring mistake | <What the agent did, in behavior terms, and what it should have done.> `[inferred: D24 TASK-012 §4 item 4; D24 TASK-019 §4 item 4]` |
| Cards where it occurred | `<TASK-012, TASK-019>` (at least two, or one with a high-tier consequence) |
| Why a rule and not a spec change | <The specs were right; the agent's default was wrong. If a spec was wrong, the living spec rule applies instead and no D25 is written.> `[proposed]` |
| Review feedback that prompted it | <D24 reference and the human's words, if any> `[stated: D24 TASK-019 §6]` |
| Proposed by | Reviewer agent, in `docs/05-build/reviews/<TASK-nnn>.md` §5 |
| Approved by | <name (human)> |
| Approved on | `<yyyy-mm-dd>` |
| Applied by | orchestrator; `CLAUDE.md` version <v> → <v+1>; D35 entry `<SC-nnn>` |
| Rule (example) | Run migrations inside a transaction and include the down migration in the same file. `[confirmed]` |

## Text appended to CLAUDE.md (required)

Exactly the row the orchestrator appends to the Learned rules table in `CLAUDE.md` (D17):

```text
| LR-<nnn> | <rule sentence> | <yyyy-mm-dd> | <TASK-nnn, TASK-nnn> | <name> |
```

## Scope and exceptions (optional)

- Applies to: <all cards \| cards touching <module or layer> \| existing-code cards only> `[proposed]`
- Does not apply when: <stated exception, or "none"> `[proposed]`
- Conflicts checked against: Conventions <section>, `<ADR-nnn>`, D16 <TS-nn>: <no conflict \| conflict resolved how> `[inferred: <reference>]`

## How the rule is checked (optional)

- How the Reviewer agent will check it on later cards: <checklist item it attaches to, or a lint rule proposed as an enabling card> `[proposed]`
- Cards after approval where the mistake recurred: <none yet> (if it recurs, the rule is unclear; revise through a new D25)

## Open questions (required)

- <what the Reviewer agent could not resolve, e.g. whether the rule belongs in a convention or a forbidden action, and who answers>

## Gap list (required; "none")

- none

## Traceability (required)

- Up: `<TASK-nnn>` cards where it occurred, D24 §4 items and §5 rows, `<ADR-nnn>`, `<NFR-nn>`, `<TS-nn>` the rule protects
- Down: `CLAUDE.md` Learned rules `<LR-nnn>`, D35 `<SC-nnn>`

## Quality checklist (must-fix criteria)

Used by the Reviewer agent's self-check, the Reviewer agent's final check and the approver.

- [ ] The rule is one imperative line with an LR-nnn ID.
- [ ] The recurring mistake is named, with the cards where it occurred (RV-nnn findings in D24).
- [ ] The rule does not contradict D10–D17 or an existing learned rule.
- [ ] A person approved it; the approval and the D35 entry are recorded.
- [ ] How the Reviewer agent will check it on later cards is stated.

<!-- AGENT GUIDANCE
Phase: Build & Verify (Phase 5 onward; the charter's Learned rules section is "Completed in: Phase 5 onward"). Produced by: Reviewer agent (proposal, in D24 §5); this entry is finalized and appended to CLAUDE.md by the orchestrator. Approved by: the human, each rule individually, at the review gate of the card whose D24 carries the proposal or at the next gate.
Create mode: start from D24 card reviews (recurring RV-nnn findings) and human feedback across cards. Propose a rule only when the same mistake appears on more than one card, or once with a high-tier consequence. Write the rule as one imperative sentence the Builder can obey without judgment; cite the D24 items that show the recurrence. Check the rule does not contradict Conventions, an ADR or D16 before proposing. Tag the rule [proposed] until the human approves, then [confirmed].
Ingest mode: existing coding standards or review checklists may be the source of a rule the team already follows informally; cite the document and tag [stated: <document>].
Reconstruct mode: not applicable.
Must not: Reviewer agent must not write CLAUDE.md (orchestrator applies after approval); orchestrator must not append a rule without a recorded human approval and a D35 entry; no rule may change Stack and structure or override an ADR without that ADR being revised in Design & Guardrail; no rule may weaken the Forbidden actions or the Definition of done; a wrong spec is never patched with a charter rule (living spec rule instead).
Gate check: Change control: "Recurring agent mistake | Charter rule (D25), approved by the human." Handoff rules: "only the orchestrator writes ... charter rules (D25), the latter from the Reviewer agent's proposals in D24 after human approval and recorded in D35." Deliverables checklist: "D25 only when review finds a recurring mistake"; human role "Approve each rule."
-->
