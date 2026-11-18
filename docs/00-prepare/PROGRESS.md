---
id: progress
title: Progress log — Prepare
phase: 0
status: draft
version: 0.1
approved_by:
approved_on:
inputs: []
mode: create
---

# Progress log — Prepare

**Purpose:** Map of Prepare work in progress: what has been produced, decisions and their reasons, open questions.

## 1. Produced items

| ID | Kind | Document and section | Status | Last change | By |
|---|---|---|---|---|---|
| D1 | document | `docs/00-prepare/engagement-setup.md` | drafted | 2026-11-14 | Orchestrator |
| D2 | document | `docs/00-prepare/orchestration-plan.md` | drafted | 2026-11-14 | Orchestrator |
| orchestration.json | machine copy | `.sdlc/orchestration.json` | drafted | 2026-11-14 | Orchestrator |
| state.json | machine file | `.sdlc/state.json` | drafted | 2026-11-14 | Orchestrator |
| events.json | machine file | `.sdlc/events.json` | drafted | 2026-11-14 | Orchestrator |
| test-lock.json (product) | machine file | `.sdlc/test-lock.json` | drafted | 2026-11-14 | Orchestrator |
| pending.json (product) | machine file | `.sdlc/pending.json` | drafted | 2026-11-14 | Orchestrator |
| test-lock.json (code) | machine file | `aplx-py-project-genie/.sdlc/test-lock.json` | drafted | 2026-11-14 | Orchestrator |
| pending.json (code) | machine file | `aplx-py-project-genie/.sdlc/pending.json` | drafted | 2026-11-14 | Orchestrator |

### 1b. Cards and lanes

n/a — Prepare phase

## 2. Decisions and reasons

| # | Decision | Reason | Alternatives rejected | IDs affected | Provenance |
|---|---|---|---|---|---|
| 1 | Split layout (2 repositories) | Existing product: code lives under ApplexusLabsPrivate org; SDLC orchestration in Mohanasunder; different GitHub orgs justify a split | One-repository layout: not viable without migrating the code repo | D1 §3.1, D2, orchestration.json | [inferred: aplx-py-project-genie/.git/config] |
| 2 | Incremental adoption mode | 178 Python files already exist; forcing full Baseline on all code is high risk; incremental lets new features adopt the method first | Strangler: overkill for a single-team product; Full Baseline: too disruptive | D1 §8, D2 §6 | [proposed] |
| 3 | sonnet for most producing agents; opus for Design phase and all Reviewer instances | Design needs the strongest model for ADRs and threat models; Reviewer uses a different model from the producer to avoid shared blind spots; sonnet is sufficient and cheaper for routine phases | All-opus: higher cost for no clear benefit in routine phases | D2 §2 and §3 | [proposed] |
| 4 | Session limit 4, lane limit 2 | Single approver (Ganesan Mohanasundaram); too many parallel lanes would create a review backlog; 2 Builder lanes + 2 reviewer slots fits within the 4-session ceiling | Higher parallelism: would exceed one person's review bandwidth | D2 §4 | [proposed] |
| 5 | Budget $500/month, alert at 80% | No budget stated; $500 is a reasonable floor for a small-team AI-assisted delivery; alert at 80% gives 20% headroom to finish a phase before stopping | Lower: might halt mid-phase; higher: no stated authority | D1 §6, D2 | [proposed] |
| 6 | Citation sampling: 10%, minimum 20 statements, tolerance 20% | Monorepo without unit tests; 20% tolerance acknowledges incomplete docs and allows the Baseline gate to pass with acknowledged gaps | Lower tolerance: would force a gate fail; higher: defeats the purpose of sampling | D2 §6.5 | [proposed] |

## 3. Open questions

| # | Question | Blocks | Who should answer | Raised on | Status |
|---|---|---|---|---|---|
| 1 | What are the dev, staging and production environment URLs / deployment targets? | D1 §3 readiness checklist item 2 | ROLE-02 | 2026-11-14 | open |
| 2 | Is the LLM API provider Azure OpenAI or public OpenAI? | ACC-05, D1 §5 | ROLE-02 | 2026-11-14 | open |
| 3 | Is the proposed monthly budget of $500 USD acceptable? | D1 §6, orchestration.json | ROLE-02 | 2026-11-14 | open |
| 4 | Does the delivery lead have write access to both GitHub repositories for guided setup? | D1 §10 readiness checklist item 7 | ROLE-02 | 2026-11-14 | open |

## 4. Dependencies between IDs

| ID | Depends on | Kind |
|---|---|---|
| D2 | D1 | orchestration plan builds on engagement setup |
| orchestration.json | D2 | machine copy of D2 |
| state.json | orchestration.json | uses d2_version from D2 |
| test-lock.json (code) | D1 §3 (code repository) | lives in code repository |
| pending.json (code) | D1 §3 (code repository) | lives in code repository |

## 5. Change notes

none

## Gap list

none — create mode

## Traceability

- Links up to: mandate (stated by Ganesan Mohanasundaram on 2026-11-14).
- Links down to: D1, D2, orchestration.json, state.json, events.json, test-lock.json (both repos), pending.json (both repos), REVIEW.md, SUMMARY.md.
