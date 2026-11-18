---
id: D2
title: Agent orchestration plan
phase: 0
status: approved
version: 1.0
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-18
inputs: [D1]
mode: create
---

# D2 — Agent orchestration plan: Consenz AI

**Purpose:** Decide how many agents run, which models and modes they use, what the Reviewer agent focuses on in each phase, how the build runs in parallel, how low-risk cards are accepted and when the orchestrator escalates; and, for an existing product, plan the Baseline.

**Path:** `docs/00-prepare/orchestration-plan.md`. Spans releases.

**Provenance legend:** `[stated]` · `[proposed]` · `[inferred: <file>]`.

## 1. Machine copy and change rule (required)

| Item | Value | Provenance |
|---|---|---|
| Machine copy | `.sdlc/orchestration.json`, validated against `.methodology/schemas/orchestration.schema.json` | [stated] |
| `d2_version` in the JSON | `0.1` — matches this document's header version | [proposed] |
| `methodology_version` | `1.5` | [stated] |
| Repositories in machine copy | `consenz-ai` (product), `aplx-py-project-genie` (code); `aplx-react-project-genie` to be added if OQ-6 answer is yes | [proposed] |
| Last generated | 2026-11-14 | [proposed] |

Rules:
- The JSON is authoritative for execution. The orchestrator never reads this document to decide what to run.
- CI checks that this document and the JSON agree (same agents, models, modes, review focus, reviewer models, limits, low-risk acceptance option and version) and fails the build if they do not.
- A change is a revision of this document approved by the delivery lead and recorded in D34. The orchestrator regenerates the JSON, and the change takes effect at the next phase boundary.

## 2. Agent roster per phase (required)

| Phase | Agent | Model | Mode | Per | Split by | Provenance |
|---|---|---|---|---|---|---|
| 0 Prepare | Orchestrator | sonnet | create | phase | — | [proposed] |
| Baseline | Discovery | sonnet | reconstruct | phase | — | [proposed] |
| Baseline | Design | sonnet | reconstruct | phase | — | [proposed] |
| 1 Discover & Frame | Discovery | sonnet | create | phase | — | [proposed] |
| 2 Requirements Specification | Requirements | sonnet | create | phase | — | [proposed] |
| 3 Design & Guardrail | Design | opus | create | phase | — | [proposed] |
| 4 Task Design | Task design | sonnet | create | phase | — | [proposed] |
| 5 Build & Verify | Builder | sonnet | create | lane | — | [proposed] |
| 5 Build & Verify | Reviewer (card review) | opus | create | card | — | [proposed] |
| 6 Validate | Validation | sonnet | create | phase | — | [proposed] |
| 7 Release & Learn | Release | sonnet | create | phase | — | [proposed] |
| All phases | Change Impact Analyzer | sonnet | create | change | — | [proposed] |

No phase has more than one producing instance; the codebase is a single Python monorepo with one team.

## 3. Review per phase (required)

| Phase | Review focus | Producer model | Reviewer model | Max rounds | Review pass scope | Notes | Provenance |
|---|---|---|---|---|---|---|---|
| 0 Prepare | coverage | sonnet | opus | 2 | full | | [proposed] |
| Baseline | coverage, with citation sampling | sonnet | opus | 2 | full | Sample per §6.5 | [proposed] |
| 1 Discover & Frame | challenger | sonnet | opus | 2 | full | Different models to avoid shared blind spots | [proposed] |
| 2 Requirements Specification | testability, coverage | sonnet | opus | 2 | full | | [proposed] |
| 3 Design & Guardrail | security, coverage | opus | sonnet | 2 | full | Reviewer differs from producer | [proposed] |
| 4 Task Design | coverage | sonnet | opus | 2 | full | | [proposed] |
| 5 Build & Verify (card review) | card, tests and review checklist | sonnet | opus | 2 | full | Every card | [proposed] |
| 5 Build & Verify (phase review) | coverage | sonnet | opus | 2 | full | Once, after last card | [proposed] |
| 6 Validate | coverage, security | sonnet | opus | 2 | full | | [proposed] |
| 7 Release & Learn | challenger | sonnet | opus | 2 | full | | [proposed] |

Spec changes: every change to an approved deliverable gets a full review of the phase output before its scoped re-gate, same focus and reviewer model as the phase. [stated]

## 4. Parallelism and session limits (required)

| Limit | Value | JSON key | Provenance |
|---|---|---|---|
| Session limit (concurrent sessions, all agents) | 4 | `session_limit` | [proposed] |
| Lane limit (concurrent Builder sessions) | 2 | `lane_limit` | [proposed] |
| Review-queue limit (PRs waiting before no new card starts) | 3 | `review_queue_limit` | [proposed] |
| Context budget per session | End cleanly at about half the context used, or at feature end | — | [stated] |
| Retry rule | An agent that fails twice on the same input is escalated, not restarted a third time | — | [stated] |

## 5. Lane policy and acceptance (required)

| Item | Policy | Provenance |
|---|---|---|
| Builder sessions | One per lane, up to lane limit (§4) | [stated] |
| Independence tests | Disjoint files in scope; no dependency on a card in another lane except accepted cards; no shared contracts, tables through migrations, or charter | [stated] |
| Serial lane | Task 0 and Adoption Task 0 always serial lane L0 | [stated] |
| Moving a card between lanes | D18 change approved by the human; orchestrator never moves cards | [stated] |
| Plan and running copy | CI checks cards, dependencies and lanes in `state.json` match approved D18 | [stated] |
| Default review tiers | High: data migrations, security-sensitive endpoints; Medium: standard feature work; Low: configuration-only, documentation cards | [proposed] |

### 5.1 Low-risk acceptance option (required)

| Item | Value | JSON key | Provenance |
|---|---|---|---|
| Option | none — a person accepts every card until a pilot justifies sampling | `low_risk_acceptance.mode` = `none` | [proposed] |
| Sample rate | n/a | — | — |
| Switch-back rule | A bad sample switches back to `none` through a D2 revision recorded in D34 | — | [stated] |
| Evidence the pilot supports it | None yet — start with `none`, revisit after first MVP release | — | [proposed] |

## 6. Baseline plan (required for existing products)

Executed in the Baseline stage, before Discover & Frame. Approved at the Prepare gate.

### 6.1 Scope

Both code repositories: `aplx-py-project-genie` (FastAPI backend) and `aplx-react-project-genie` (React frontend, added per OQ-6 decision 2026-11-18). The product repository holds no application code and needs no reconstruction. The incremental adoption mode (D1 §8) governs how new SDLC features are added after Baseline; the Baseline reconstruction itself targets the whole existing codebase of both code repositories. [stated: OQ-6 2026-11-18]

### 6.2 Agents and modes

Three agents in sequence, each in Reconstruct mode (code, config and `.cursor/rules/` as ingest-supplement; deployment runbook as ingest-supplement). D13 is rebuilt from both sides: provider (`aplx-py-project-genie/`) and consumer (`aplx-react-project-genie/`); mismatches go to the gap report. [stated: OQ-6 2026-11-18]

**Per-agent roster**

| Agent | Mode | Deliverables | Source | Provenance |
|---|---|---|---|---|
| Design (instance 1 — backend) | reconstruct | D10, D11 (best-effort), D12, D13 (provider side), D16, D17 (product + backend code-repo sections) | `aplx-py-project-genie/` source, SQL, `database/functions/`, `.cursor/rules/*.mdc`, `database/deploy/DEPLOYMENT_RUNBOOK.md` | [proposed] |
| Design (instance 2 — frontend) | reconstruct | D13 (consumer side), D17 (frontend code-repo section) | `aplx-react-project-genie/src/` services, API calls, `package.json`, `vite.config.ts`, `.env.example` (if any) | [stated: OQ-6 2026-11-18] |
| Discovery | reconstruct | D3 feature inventory | API surface (`routers/`), `config/delivery_use_case_prompts.json`, `.cursor/rules/project-context.mdc`, React routes (`src/pages/`, `App.tsx`), D13 | [proposed] |

Design instance 1 produces first; Design instance 2 produces second; Discovery uses both D13 sides to inform the feature inventory. [proposed]

**Per-repository split**

| Repository | Instance | Deliverables produced | Merged by | Provenance |
|---|---|---|---|---|
| `aplx-py-project-genie` | Design instance 1 | D10, D11, D12, D13 (provider), D16, D17 (backend code-repo section) | Design agent (no merge; instance 1 is the primary Design output) | [proposed] |
| `aplx-react-project-genie` | Design instance 2 | D13 (consumer), D17 (frontend code-repo section) | Design agent (merge consumer D13 into provider D13 to produce final D13; gap report for mismatches) | [stated: OQ-6 2026-11-18] |
| Product repository | n/a | D17 (product section) | Design agent (included in instance 1 above) | [proposed] |

### 6.3 Reconstruction order

| Order | Deliverable | Agent | Source | Provenance |
|---|---|---|---|---|
| 1 | D17 charter (product + backend code repo) | Design instance 1 | `.cursor/rules/`, `app.py`, project conventions | [proposed] |
| 2 | D10 architecture | Design instance 1 | `app.py`, `routers/`, `services/`, `database/`, `requirements.txt` | [proposed] |
| 3 | D11 ADRs (best-effort) | Design instance 1 | Code evidence, `database/deploy/DEPLOYMENT_RUNBOOK.md` | [proposed] |
| 4 | D12 data model | Design instance 1 | `database/functions/`, `database/migrations/`, `schemas.py` | [proposed] |
| 5 | D13 contracts (API, provider side) | Design instance 1 | `routers/*.py`, `schemas.py`, OpenAPI if available | [proposed] |
| 6 | D16 test strategy as-is | Design instance 1 | `tests/`, `testsprite_tests/`, `database/test_functions/`, `requirements.txt`, CI config (none yet) | [proposed] |
| 7 | D13 contracts (API, consumer side) + D17 (frontend code-repo section) | Design instance 2 | `aplx-react-project-genie/src/lib/api.ts`, `src/services/*.ts`, `App.tsx`, `package.json` | [stated: OQ-6 2026-11-18] |
| 8 | D13 final (provider + consumer merged, mismatches in gap report) | Design instance 2 | Instances 1 and 2 D13 outputs | [proposed] |
| 9 | D3 feature inventory | Discovery | `routers/`, `config/delivery_use_case_prompts.json`, React routes (`src/pages/`, `App.tsx`), D13 | [proposed] |

D8 (NFRs) is the Requirements agent's deliverable and is not in scope for this Baseline; NFR gaps are recorded in the gap report. D11 ADRs are best-effort from code evidence; gaps likewise go to the gap report. [proposed]

### 6.4 Interviews

| Person | Topic | When | Provenance |
|---|---|---|---|
| Ganesan Mohanasundaram | Business rules embedded in `config/delivery_use_case_prompts.json` and `config/labs_delivery/*/task.md`; customisation approach; intended feature roadmap | Day 1 of the Baseline time box (to be confirmed with the delivery lead after gate approval) | [proposed] |

### 6.5 Citation sampling and time box

| Item | Value | Provenance |
|---|---|---|
| Citation sample rate | 10% of inferred statements (at least 20 statements sampled) | [proposed] |
| Tolerance | ≤ 20% failure rate — above this the Baseline gate fails and gaps are recorded | [proposed] |
| Time box | 5 working days from Baseline start | [proposed] |

## 7. Escalation rules (required)

| Situation | Action | Escalate to | Provenance |
|---|---|---|---|
| `agent_failed_twice` | Stop the work, escalate | ROLE-02 (delivery lead) | [stated] |
| `model_unavailable` | Stop the work, escalate | ROLE-02 | [stated] |
| `lane_blocked` | Stop that lane, escalate | ROLE-02 | [stated] |
| `budget_alert` (80% of monthly budget) | Pause all sessions, escalate | ROLE-02 | [stated] |
| `review_failed_twice` | Present open findings to person; do not run a third round | ROLE-02 | [stated] |
| `sampling_failed` | Switch back to `none` acceptance via D2 revision; escalate | ROLE-02 | [stated] |
| `plan_gap` | Stop affected work, escalate | ROLE-02 | [stated] |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | Should the Design agent in Baseline run as a single instance or be split by module? (Estate survey shows a single monorepo; single instance proposed.) | ROLE-02 | 2026-11-14 |
| 2 | Is `sonnet` the right model for Builders, or should a faster/cheaper model be used for routine implementation tasks? | ROLE-02 | 2026-11-14 |

## Gap list

none — create mode.

## Traceability

- Links up to: D1 (roles, environments, budget, estate survey).
- Links down to: `.sdlc/orchestration.json` (machine copy), all phase agents, D17 (agent charter), D18 (lane policy), D34 (escalation records), D35 (spec change records).

## Quality checklist

- [x] Every phase in the agent roster is covered.
- [x] Reviewer model differs from producer model for high-risk phases (requirements, design, card reviews).
- [x] Session limit, lane limit and review-queue limit are set and consistent with D1 §6.
- [x] Low-risk acceptance option is set (`none`); switch-back rule stated.
- [x] Existing product: Baseline plan covers every repository in D1 §9.1.
- [x] Escalation rules cover all seven situations in the methodology.
- [ ] `orchestration.json` to be validated against schema after Prepare draft completes.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | Initial draft by orchestrator |
| 1.0 | approved | Ganesan Mohanasundaram | 2026-11-18 | Approved at Prepare gate; OQ-6 (react repo added), OQ-7 (single account waived), OQ-8 (master→main); waivers W-001–W-003 in D34 |
