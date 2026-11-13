---
id: D2
title: Agent orchestration plan
phase: 0
status: draft                # draft | in-review | approved
version: 0.1
approved_by:
approved_on:
inputs: [D1]
mode: create                 # create | ingest | reconstruct | mixed
---

# D2 — Agent orchestration plan: <project name>

**Purpose:** Decide how many agents run, which models and modes they use, what the Reviewer agent focuses on in each phase, how the build runs in parallel, how low-risk cards are accepted and when the orchestrator escalates, and, for an existing product, plan the Baseline; drafted by the orchestrator, owned and approved by the delivery lead at the Prepare gate.

**Path:** `docs/00-prepare/orchestration-plan.md`. Spans releases (no `release` key).

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Build: Builder on sonnet, one session per lane [proposed]`.

## 1. Machine copy and change rule (required)

| Item | Value |
|---|---|
| Machine copy | `.sdlc/orchestration.json`, validated against `schemas/orchestration.schema.json` |
| `d2_version` in the JSON | <must equal this document's header version> |
| `methodology_version` | <x.y, as installed in Prepare (D1 §1)> |
| Last generated | <yyyy-mm-dd> |
| Repositories | Copied from D1 §3.2 into `repositories` (ID, role, URL, folder, default branch, holds); one `single` entry in the one-repository layout, or one `product` entry plus one `code` entry per code repository in the split layout |

Rules:

- The JSON is authoritative for execution. The orchestrator never reads this document to decide what to run.
- CI checks that this document and the JSON agree (same agents, models, modes, review focus, reviewer models, limits, low-risk acceptance option, repositories and version) and fails the build if they do not.
- A change is a revision of this document approved by the delivery lead and recorded in D34. The orchestrator regenerates the JSON, and the change takes effect at the next phase boundary, never mid-phase.

## 2. Agent roster per phase (required)

One row per producing agent. Modes: create, ingest, reconstruct, mixed (Builder: create or reconstruct only). "Per" is the unit for which one instance runs: phase (single instance), lane, card or feature.

| Phase | Agent | Model | Mode | Per | Split by (if parallel) | Provenance |
|---|---|---|---|---|---|---|
| 0 Prepare | Orchestrator | <model> | create | phase | — | [proposed] |
| Baseline (existing only) | Discovery / Requirements / Design | <model> | reconstruct (ingest for existing documents) | phase | <repository / module> | [proposed] |
| 1 Discover & Frame | Discovery | <model> | <create / ingest> | phase | — | [proposed] |
| 2 Requirements Specification | Requirements | <model> | <mode> | <phase / feature> | <feature, one agent merging> | [proposed] |
| 3 Design & Guardrail | Design; optional security specialist | <model> | <mode> | phase | — | [proposed] |
| 4 Task Design | Task design | <model> | <mode> | phase | — | [proposed] |
| 5 Build & Verify | Builder | <model> | create | lane | — | [proposed] |
| 5 Build & Verify | Reviewer agent (card review) | <model> | create | card | — | [proposed] |
| 6 Validate | Validation | <model> | <mode> | phase | — | [proposed] |
| 7 Release & Learn | Release | <model> | <mode> | phase | — | [proposed] |
| All phases | Change Impact Analyzer | <model> | create | change (only when a change comes up) | — | [proposed] |

Reason for any phase with more than one instance (one of the multi-agent criteria 1–5 holds, and the merge is cheap): <one line per phase, or "none">.

## 3. Review per phase (required)

The Reviewer agent runs the phase review before every gate and the card review on every card in Build & Verify. Each review has two passes in separate fresh sessions: the review pass (must fix, could improve) and the final check (pass or fail, at most two rounds). Findings go to the phase's `REVIEW.md`, or for a card to D24 and its pull request. The Reviewer agent never edits.

Review focus: **challenger** argues against scope and decisions; **testability** asks whether every criterion can be tested as written; **coverage** checks every upstream item is traced downstream; **security** checks threats, controls, secrets and access. Use a reviewer model different from the producing agent's model where shared blind spots matter (requirements, design, security, card review on high-tier cards).

| Phase | Review focus | Producer model | Reviewer agent model | Max review rounds (≤ 2) | Review pass scope (full / must-fix only) | Notes | Provenance |
|---|---|---|---|---|---|---|---|
| 0 Prepare | coverage | <model> | <model> | 2 | full | | [proposed] |
| Baseline | coverage, with citation sampling | <model> | <model> | 2 | full | Sample per §6.5 | [proposed] |
| 1 Discover & Frame | challenger | <model> | <model> | 2 | full | | [proposed] |
| 2 Requirements Specification | testability, coverage | <model> | <different model> | 2 | full | | [proposed] |
| 3 Design & Guardrail | security, coverage | <model> | <different model> | 2 | full | | [proposed] |
| 4 Task Design | coverage | <model> | <model> | 2 | full | | [proposed] |
| 5 Build & Verify (card review) | the card, its tests and the review checklist | <Builder model> | <different model> | 2 | <full; must-fix only for low tier if chosen> | Every card | [proposed] |
| 5 Build & Verify (phase review) | coverage | <model> | <model> | 2 | full | Once, after the last card | [proposed] |
| 6 Validate | coverage, security | <model> | <model> | 2 | full | | [proposed] |
| 7 Release & Learn | challenger | <model> | <model> | 2 | full | | [proposed] |

Spec changes: every change to an approved deliverable gets a review of the whole phase output before its scoped re-gate, with the same focus and reviewer model as the phase. [stated]

## 4. Parallelism and session limits (required)

| Limit | Value | JSON key | Provenance |
|---|---|---|---|
| Session limit (concurrent agent sessions, all agents) | <n; not above the ceiling in D1 §6> | `session_limit` | [stated] |
| Lane limit (concurrent Builder sessions) | <n; below the session limit so Reviewer agent sessions keep room, or "same as session limit"> | `lane_limit` | [proposed] |
| Review-queue limit (pull requests waiting for human approval before no new card starts) | <n> | `review_queue_limit` | [proposed] |
| Context budget per session | End cleanly at about half the context used, or at feature end | — | [stated] |
| Retry rule | An agent that fails twice on the same input is escalated, not restarted a third time | — | [stated] |

## 5. Lane policy and acceptance (required)

How Build & Verify runs in parallel. Lanes are defined per release in D18; this section sets the policy D18 must follow.

| Item | Policy | Provenance |
|---|---|---|
| Builder sessions | One per lane, up to the lane limit (§4); in the split layout a lane may hold a feature's cards from several repositories, and the session works in each card's repository in turn | [stated] |
| Independence tests | Disjoint files in scope; no dependency on a card in another lane except cards accepted before the lane starts; no shared contracts, tables through migrations, or charter | [stated] |
| Serial lane | Cards failing the tests run in a serial lane, alone; Task 0 (and Adoption Task 0) is always serial lane L0; in the split layout, L0 holds one Task 0 card per repository, product repository included, numbered from TASK-000 | [stated] |
| Moving a card between lanes | D18 change approved by the human; the orchestrator never moves cards | [stated] |
| Plan and running copy | CI checks that cards, dependencies and lanes in `state.json` match the approved D18 | [stated] |
| Default review tiers | <any project-specific defaults, e.g. all data migrations High> | [proposed] |

### 5.1 Low-risk acceptance option (required)

By default a person accepts every card. For low-tier cards only, one option may be switched on once the pilot shows these reviews are routine. High- and medium-tier cards always need a person.

| Item | Value | JSON key | Provenance |
|---|---|---|---|
| Option | <none / batch acceptance / Reviewer-agent acceptance with sampling> | `low_risk_acceptance.mode` (`none` / `batch` / `reviewer_sampling`) | [proposed] |
| Sample rate (sampling only) | <e.g. 1 in 5 = 0.2>; plus every card with an open finding | `low_risk_acceptance.sample_rate` | [proposed] |
| Who reviews samples | <ROLE-nn from D1> | — | [stated] |
| Switch-back rule | A bad sample switches the project back to human acceptance, through a D2 revision recorded in D34 | — | [stated] |
| Evidence the pilot supports it | <cards reviewed, rejection rate> | — | [stated] |

## 6. Baseline plan (required for existing products, otherwise "n/a")

Executed in the Baseline stage. Approved at the Prepare gate.

### 6.1 Scope

<whole product / the areas the first increment touches: list repositories, modules> [proposed]

### 6.2 Agents and modes

<which agents, Reconstruct and Ingest, split by repository or module; one agent merges each deliverable> [proposed]

In the split layout, split by repository: one instance per code repository, and name the agent that merges each deliverable into one version for the product. Citations use paths from the product repository root, so they start with the code repository's folder (`[inferred: backend/src/orders/routes.ts:42]`). D13 is rebuilt from both sides (what the provider exposes, what each consumer calls), and mismatches go to the gap report.

| Repository ID (D1 §3.2) | Instance | Deliverables it reconstructs | Merged by |
|---|---|---|---|
| <backend> | <Design, Discovery> | <D10, D12, D13 provider side, D16, D17 part, D3 API surface> | <Design / Discovery> |
| <frontend> | <Design, Discovery> | <D10, D13 consumer side, D16, D17 part, D3 UI routes> | <Design / Discovery> |

### 6.3 Reconstruction order

| Order | Deliverable | Agent | Source (code / documents) |
|---|---|---|---|
| 1 | D17 charter | Design | <code> |
| 2 | D10 architecture | Design | <code, infrastructure config, docs> |
| 3 | D12 data model | Design | <schemas, migrations> |
| 4 | D13 contracts | Design | <API definitions> |
| 5 | D3 feature inventory | Discovery | <UI routes, API surface, docs> |
| 6 | D16 test strategy as-is | Design | <suites, CI config> |
| 7 (optional) | D8 NFRs, D11 ADRs | Requirements, Design | <where evidence exists> |

### 6.4 Interviews

| Person (from D1 §9.4) | Topic: business rules outside the code | When |
|---|---|---|
| <name> | <configuration tables, customizing, rules held by people> | <yyyy-mm-dd> |

### 6.5 Citation sampling and time box

| Item | Value |
|---|---|
| Citation sample rate | <percent; default 10, at least 20 statements> |
| Tolerance | <highest failure rate at which the Baseline gate can pass> |
| Time box | <days or end date> |

## 7. Escalation rules (required)

The orchestrator stops the affected work and escalates. It never improvises an agent, model or level of parallelism.

| Situation | Escalate to | Action while waiting | Provenance |
|---|---|---|---|
| Agent failed twice on the same input | <ROLE-nn, delivery lead> | Stop that agent's work | [stated] |
| Model unavailable | <ROLE-nn> | Stop affected sessions | [stated] |
| Lane blocked | <ROLE-nn> | Lane waits | [stated] |
| Budget alert reached | <ROLE-nn> | <continue running sessions / stop new sessions> | [stated] |
| Final check still failing after two rounds | <ROLE-nn, the gate approver> | Present the open finding at the gate; no third round | [stated] |
| Bad sample under Reviewer-agent acceptance | <ROLE-02> | Switch back to human acceptance | [stated] |
| Any situation the plan does not cover | <ROLE-nn> | Stop that work | [stated] |

## 8. Revision history (required)

| Version | Change | Approved by | Approved on | D34 entry | Applied at phase boundary |
|---|---|---|---|---|---|
| 0.1 | Initial draft | | | | Prepare |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <delivery lead> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: D1 (roles, budget and session ceiling, access approvals, product classification, estate survey).
- Links down to: `.sdlc/orchestration.json`; every phase's `REVIEW.md` (review focus, reviewer model) and every card's D24 card review; D18 build schedule (lane policy, session limit); Baseline outputs and `docs/baseline/SUMMARY.md` (Baseline plan); D34 (revisions, escalations).

## Quality checklist (must-fix criteria)

Used by the orchestrator's self-check, the Reviewer agent's final check and the delivery lead.

- [ ] Every phase has a roster row with model and mode, and every phase has a review focus and a reviewer model.
- [ ] Max review rounds is 2 or less everywhere; the Reviewer agent never runs in the producer's session.
- [ ] Session limit does not exceed the D1 ceiling; lane limit and review-queue limit are set.
- [ ] The low-risk acceptance option is stated (none, batch, or Reviewer-agent acceptance with sampling and a sample rate) and applies to low-tier cards only.
- [ ] Every escalation situation names a role from D1.
- [ ] `.sdlc/orchestration.json` validates against its schema and matches this document field for field, with `d2_version` equal to this header's version.
- [ ] For an existing product, the Baseline plan has a scope, a reconstruction order, a citation sample rate and tolerance, and a time box.
- [ ] The repositories in `orchestration.json` match D1 §3.2; in the split layout, the Baseline plan splits by repository and names the agent that merges each deliverable.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Prepare (Phase 0). Produced by: orchestrator. Approved by: the delivery lead at the Prepare gate; every later revision also by the delivery lead, recorded in D34.
Create mode: start from D1 and the methodology defaults (Multi-agent use by phase table for agents and review focus; default citation sample 10 percent, at least 20). Use one producing agent per phase unless the multi-agent criteria hold and the merge is cheap. Then generate .sdlc/orchestration.json from this document and validate it against the schema; set d2_version to this header's version. For an existing product, write §6 from the estate survey in D1 §9.
Ingest mode: sources are existing project plans or an earlier project's D2. Map with [stated: <document>]; anything the plan needs that the source lacks goes to the Gap list.
Reconstruct mode: not applicable; the plan is a decision, not a finding. The Baseline plan's scope may cite the estate survey [inferred: D1 §9].
Must not: approve the plan; switch on a low-risk acceptance option for high- or medium-tier cards; set more than two review rounds; run agents, models or parallelism that orchestration.json does not name; apply a revision mid-phase; set a session limit above the D1 ceiling; let the JSON and this document disagree.
Gate check: "methodology assets installed at a pinned version; .sdlc/orchestration.json valid against its schema and in agreement with D2; for existing products, the estate survey done and the Baseline plan approved; the Reviewer agent report has no open must-fix findings (or each is waived in D34)." Prepare phase review: "Every gate has an approver; access approvals cover everything D2's agents read; orchestration.json is valid and matches D2; for existing products ... the Baseline plan has a scope and time box."
-->
