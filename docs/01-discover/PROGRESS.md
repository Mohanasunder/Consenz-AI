---
id: progress
title: Progress log — Discover & Frame
phase: 1
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [docs/baseline/D3-feature-inventory.md, docs/baseline/SUMMARY.md, docs/baseline/GAP-REPORT.md, docs/baseline/D10-architecture.md, docs/baseline/D11-adrs.md, docs/baseline/D12-data-model.md, docs/baseline/D13-contracts-provider.md, docs/baseline/D13-contracts-consumer.md, docs/baseline/D16-test-strategy.md, docs/00-prepare/engagement-setup.md]
mode: ingest
---

# Progress log — Discover & Frame (Consenz AI Phase 1)

**Purpose:** The map of this phase's work: produced items, decisions, open questions, and dependencies, so an agent can continue without redoing the phase.

**Provenance legend:** `[stated]`, `[proposed]`, `[inferred: <citation>]`, `[confirmed]`.

---

## 1. Produced items (required)

| ID | Kind | Document and section | Status | Last change | By (agent) |
|---|---|---|---|---|---|
| D3 | Product brief | `docs/01-discover/product-brief.md` | drafted | 2026-11-30 | Discovery |
| D4 | Risk and assumptions register | `docs/01-discover/risk-register.md` | drafted | 2026-11-30 | Discovery |
| D5 | Product build plan | `docs/01-discover/product-build-plan.md` | drafted | 2026-11-30 | Discovery |
| O-01 | Outcome | D3 §3 | drafted | 2026-11-30 | Discovery |
| O-02 | Outcome | D3 §3 | drafted | 2026-11-30 | Discovery |
| O-03 | Outcome | D3 §3 | drafted | 2026-11-30 | Discovery |
| O-04 | Outcome | D3 §3 | drafted | 2026-11-30 | Discovery |
| O-05 | Outcome | D3 §3 | drafted | 2026-11-30 | Discovery |
| R-01 through R-10 | Risks | `docs/01-discover/risk-register.md` §1 | drafted | 2026-11-30 | Discovery |
| R-11 | Risk (must-fix RV-002) | `docs/01-discover/risk-register.md` §1 | added | 2026-11-30 | Discovery (fix findings) |
| R-12 | Risk (could-improve RV-005) | `docs/01-discover/risk-register.md` §1 | added | 2026-11-30 | Discovery (fix findings) |
| A-01 through A-07 | Assumptions | `docs/01-discover/risk-register.md` §2 | drafted | 2026-11-30 | Discovery |
| DEP-01 | Dependency | D5 §7 | drafted | 2026-11-30 | Discovery |
| DEP-02 | Dependency | D5 §7 | drafted | 2026-11-30 | Discovery |
| DEP-03 | Dependency | D5 §7 | drafted | 2026-11-30 | Discovery |
| DEP-06 | Dependency (could-improve RV-008) | D5 §7 | added | 2026-11-30 | Discovery (fix findings) |
| M-06 | Success metric (must-fix RV-001) | D3 §4 | added | 2026-11-30 | Discovery (fix findings) |
| M-07 | Success metric (must-fix RV-001) | D3 §4 | added | 2026-11-30 | Discovery (fix findings) |

### 1b. Cards and lanes (Build & Verify only)

n/a — Phase 1, Discover & Frame.

---

## 2. Decisions and reasons (required)

| # | Decision | Reason | Alternatives rejected | IDs affected | Provenance |
|---|---|---|---|---|---|
| 1 | Mode set to `ingest` for D3 and D4 | Source material is the approved Baseline documents; business-intent additions tagged `[proposed]` | Create mode (no interviews conducted) | D3, D4 | [stated: task brief] |
| 2 | Phase 1 D3 expands the Baseline D3 feature inventory | Baseline D3 already reconstructed 74 features; Phase 1 adds problem statement, outcomes, users, metrics, non-goals, constraints | Starting D3 from scratch | D3 | [stated: task brief — "D3 already exists from Baseline; expand it"] |
| 3 | MVP scope: F-026 (Generic AI Agent) + F-027 (AI Workbench Export) as Must, F-031 (Document AI Classification) as Should, with F-001 (OTP auth CT-02 fix) as Must | These Partial features form a coherent AI-agent-to-repository workflow; they close 8 of 9 consumer-only endpoint gaps (GAP-REPORT §7a and §12a list 9; the §1 summary cites 10 — see REVIEW RV-007); they test the N8N integration, which is the riskiest unvalidated dependency | Alternative: Nova Analytics partial features (F-039, F-040) — deferred to R2 because they are UI-only enhancements with lower delivery risk | F-001, F-026, F-027, F-031 | [proposed] |
| 4 | Active core features assigned "Won't" for MVP (no-change) | 59 of 74 features are already Active; they need characterization tests (Adoption Task 0) but no code changes in MVP | Attempting to change stable features in R1 would widen scope and increase regression risk | F-002 to F-025 (excluding F-001, F-026, F-027), F-028 to F-030, F-032 to F-038, F-041, F-044 to F-052, F-054 to F-070 | [proposed] |
| 5 | Legacy stubs (F-020, F-021, F-071 to F-074) assigned to backlog/Won't | They are disconnected from the FastAPI backend; rewriting them is a scope-widening new feature build; retirement decision needs the product owner | Retiring in MVP (too broad) | F-020, F-021, F-071, F-072, F-073, F-074 | [proposed] |
| 6 | Nova Analytics partial features (F-039, F-040, F-042, F-043, F-048) deferred to R2 | Gaps are UI-layer additions on existing backend routes; they are valuable but lower risk than the N8N contracts gap; R1 is already coherent without them | Including all Partial features in R1 (too broad) | F-039, F-040, F-042, F-043, F-048 | [proposed] |
| 7 | 5 user personas proposed from RBAC evidence in codebase and feature descriptions | No interview notes available; personas inferred from the RBAC roles service, project management feature descriptions, and AI delivery feature set | Waiting for formal user research (not available; not blocking) | D3 §2 | [inferred: aplx-py-project-genie/services/roles_service.py; aplx-react-project-genie/src/App.tsx] |
| 8 | Success metrics proposed with baseline "unknown" | No production analytics data available to agents (ACC-03: no production DB access); baselines must be measured at R1 go-live | Deferring metrics entirely (would leave O-01 through O-05 unmeasured) | D3 §4 | [proposed] |

---

## 3. Answered questions (from task brief — section 3 of this template)

Questions answered by the delivery lead through the task brief; recorded here before use in documents.

| # | Question | Answer | Used in | Provenance |
|---|---|---|---|---|
| Q-1 | What is the mode and product classification for Phase 1? | Baseline, incremental adoption, existing product, D3 already exists from Baseline | D3 §header, D5 §header | [stated: task brief] |
| Q-2 | Should D3 be written from scratch or expanded? | Expand and complete the Baseline D3; do not start from scratch | D3 — started from Baseline feature inventory | [stated: task brief] |
| Q-3 | How large should R1 be? | A focused slice — not the whole product; apply SDLC to new features incrementally | D5 §2, §3 | [stated: task brief — "R1 should be a focused slice — not the whole product"] |
| Q-4 | What is the delivery intent for new features? | Apply the AI-Enabled SDLC to new features on this existing product incrementally | D5 §2 | [stated: task brief — "He wants to apply the AI-Enabled SDLC to new features on this existing product incrementally"] |

---

## 4. Dependencies between IDs (required)

| ID | Depends on | Kind of dependency |
|---|---|---|
| D4 R-01 through R-10 | D3 F-IDs, D3 O-IDs | Risks link to features and outcomes they threaten |
| D5 MVP scope | D4 A-01 (N8N assumption), R-01 (N8N risk) | MVP tests riskiest assumption via F-026 and F-027 |
| D5 §7 DEP-01 (Adoption Task 0) | D5 MVP all features | Test infrastructure prerequisite before any MVP card starts |
| D5 §7 DEP-02 (secrets rotation) | D5 MVP all features, D4 R-04 | Cannot start build on shared environment until ACC-08 resolved |
| D5 §7 DEP-03 (CT-02 path confirmed) | F-001 MVP fix | CT-02 path mismatch resolution blocks writing the acceptance test for F-001 |
| D3 §4 success metrics | D3 §3 outcomes O-01 through O-05 | Each metric serves one or more outcomes; M-06→O-03, M-07→O-05 added in fix findings |
| D5 §10 success criteria | D3 §4 success metrics, D4 A-01, A-02 | MVP success criteria validate the riskiest assumptions |
| R-11 | F-025, F-062 | IRIS API key exposure risk links to IRIS-dependent features |
| R-12 | D3 OQ-7, D5 OQ-5 | AURA integration risk links to open questions about AURA's role |
| DEP-06 | F-026, F-027, R-01, A-01 | N8N reachability prerequisite for acceptance tests TC-026.x and TC-027.x |

---

## 5. Change notes (required; "none" if none)

| Date | Trigger | Change | IDs affected |
|---|---|---|---|
| 2026-11-30 | REVIEW must-fix RV-001 | Added metrics M-06 (dashboard users weekly, O-03) and M-07 (KB search sessions weekly, O-05) to D3 §4; updated D3 quality checklist item 2 citation | M-06, M-07, O-03, O-05 |
| 2026-11-30 | REVIEW must-fix RV-002 | Added risk R-11 (IRIS AI API key in frontend build artifact) to D4 §1; updated D4 maintenance log and quality checklist | R-11, F-025, F-062 |
| 2026-11-30 | REVIEW could-improve RV-003 | Changed D3 §6 "No multi-tenant" citation from `[inferred: docs/baseline/SUMMARY.md]` to `[proposed]` | D3 §6 |
| 2026-11-30 | REVIEW could-improve RV-004 | Corrected D5 §7 DEP-05 citation from `§3.4` to `§3.3` | DEP-05 |
| 2026-11-30 | REVIEW could-improve RV-005 | Added risk R-12 (AURA undocumented integration) to D4 §1; updated D4 maintenance log | R-12 |
| 2026-11-30 | REVIEW could-improve RV-006 | Revised D5 §10 MVP success criterion 2 threshold from "4 or fewer" to "2 or fewer" with explanatory breakdown | D5 §10 |
| 2026-11-30 | REVIEW could-improve RV-007 | Changed consumer-only endpoint count from 10 to 9 in D3 §4 M-03 and D5 §10 success criterion 2; updated PROGRESS.md decision 3; updated D3 §4 M-03 provenance to cite §7a and §12a | M-03, D5 §10 |
| 2026-11-30 | REVIEW could-improve RV-008 | Added DEP-06 (N8N endpoint and credentials accessible from dev/CI) to D5 §7 | DEP-06 |

---

## Gap list

| Section or item | What is missing | Where it might be found |
|---|---|---|
| Baseline metrics for O-01 and O-02 | No production analytics data accessible (ACC-03) | Delivery lead to baseline at R1 go-live |
| OTP live endpoint path | CT-02 says `/send-otp`; consumer calls `/validate-email`; true live path unknown | Backend developer to confirm before writing F-001 acceptance test |
| NFR targets (p95 latency, availability) | Not in source material; needed for D8 | Product owner / architect at first Design & Guardrail gate |
| Group 11 feature count discrepancy | Baseline D3 feature count summary says 10 features for group 11 but only 9 F-IDs (F-055 to F-063) are listed; one feature may be missing or miscounted | Baseline D3 author / next reconciliation |

---

## Traceability

- Links up to: docs/baseline/D3-feature-inventory.md (F-001 through F-074), docs/baseline/SUMMARY.md, docs/baseline/GAP-REPORT.md, docs/00-prepare/engagement-setup.md (D1).
- Links down to: D3, D4, D5 in this phase; REVIEW.md (review results); SUMMARY.md (gate handoff).

---

## Quality checklist

- [x] Every ID the phase has produced appears in section 1 with its document, section and status.
- [x] Every decision has a reason; every open question names who should answer.
- [x] Section 4 lists the dependencies an impact analysis would need to follow.
- [x] Change notes section says "none" (no in-phase changes raised).
- [x] Answered questions from the task brief recorded in section 3.
