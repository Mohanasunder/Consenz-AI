---
id: summary
title: Phase summary — Prepare
phase: 0
status: draft
version: 0.1
---

# Phase summary — Prepare

## 1. What was produced

| Deliverable | Path | Status |
|---|---|---|
| D1 — Engagement setup | `docs/00-prepare/engagement-setup.md` | drafted |
| D2 — Orchestration plan | `docs/00-prepare/orchestration-plan.md` | drafted |
| Machine copy | `.sdlc/orchestration.json` | drafted |
| State | `.sdlc/state.json` | drafted |
| Events log | `.sdlc/events.json` | drafted (empty) |
| Product repo test lock | `.sdlc/test-lock.json` | drafted (empty) |
| Product repo pending | `.sdlc/pending.json` | drafted (empty) |
| Code repo test lock | `aplx-py-project-genie/.sdlc/test-lock.json` | drafted (empty) |
| Code repo pending | `aplx-py-project-genie/.sdlc/pending.json` | drafted (empty) |

## 2. Key decisions

1. **Split layout confirmed.** The existing product code lives in `ApplexusLabsPrivate/aplx-py-project-genie` (a separate GitHub organisation from the SDLC product repo). This meets the split-layout criterion (existing product, separate repositories).
2. **Incremental adoption.** 178 Python source files and 4 partial tests already exist. New features and significant enhancements will adopt the SDLC method; existing code is characterisation-tested before being changed. Full Baseline reconstruction targets only what is needed for the first MVP increment.
3. **Models.** sonnet for most producing agents; opus for the Design phase (ADRs, threat model) and all Reviewer agent instances (different model from producer to avoid shared blind spots).
4. **Session ceiling: 4 / lanes: 2.** Single approver; keeping lanes to 2 avoids a review backlog.
5. **Budget: $500 USD / month, alert at 80%.** No budget was stated; $500 is proposed as a starting floor.
6. **Baseline plan.** Design agent reconstructs D10–D17 in Reconstruct mode from the code and `.cursor/rules/` conventions; Discovery agent reconstructs D3 (feature inventory) from the API surface. Citation sample 10% (min 20 statements), tolerance 20%.

## 3. Constraints and risks

| # | Item | Impact | Mitigation |
|---|---|---|---|
| C-1 | No existing CI pipeline in either repository | Agents cannot trigger CI until Task 0 adds workflows | Task 0 is the first build card; it sets up GitHub Actions |
| C-2 | Only 4 existing tests; test coverage unknown | Baseline D16 may show significant gaps | Characterisation tests pin existing behaviour before any change |
| C-3 | Single approver for all gates | Slower throughput; review-queue limit of 3 helps | Weekly cadence proposed; gates can be done in a single review session |
| C-4 | LLM API provider not confirmed (Azure OpenAI vs OpenAI) | May affect agent configuration and cost | Open question OQ-2; to be answered before Baseline starts |
| C-5 | Dev/staging/production environments not yet confirmed | Cannot complete D1 §3 readiness items 2 and 7 | Open question OQ-1; not blocking the Prepare gate if waived by the delivery lead |

## 4. Open items going to the gate

| # | Item | Blocking gate? |
|---|---|---|
| OQ-1 | Environment URLs for dev / staging / production | No — delivery lead may waive at gate; must be resolved before Baseline |
| OQ-2 | LLM API provider (Azure OpenAI vs OpenAI) | No — proposed as [proposed]; must be confirmed before Baseline |
| OQ-3 | Budget acceptance ($500/month) | No — proposed default; must be confirmed before build starts |
| OQ-4 | GitHub guided setup (branch protection for both repos) | No — noted as pending in D1 §10; delivery lead applies after gate |

## 5. What comes next

After the Prepare gate is approved:
1. **Guided setup** — delivery lead applies branch protection and CODEOWNERS on both repositories per D1 §10.
2. **Baseline** — Design agent reconstructs D10–D17 from `aplx-py-project-genie/`; Discovery agent reconstructs D3; Reviewer runs the phase review with citation sampling.
3. **Baseline gate** — delivery lead confirms or corrects the D3 feature inventory and D17 charter; accepts the gap report.
4. **Discover & Frame** — once Baseline is confirmed, the discovery loop begins for the first MVP release.
