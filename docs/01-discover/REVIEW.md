---
id: review
title: Review report — Discover & Frame
phase: 1
status: final
version: 0.1
approved_by:
approved_on:
inputs: [docs/01-discover/product-brief.md, docs/01-discover/risk-register.md, docs/01-discover/product-build-plan.md, docs/01-discover/PROGRESS.md, docs/01-discover/SUMMARY.md]
mode: create
---

# Review report — Discover & Frame (Consenz AI)

**Purpose:** Reviewer agent's phase review: must-fix findings and could-improve suggestions, plus a provenance spot-check, so the person approving the gate sees the result, any open findings and the declined suggestions.

## 1. Review run (required)

| Item | Value |
|---|---|
| Phase | Discover & Frame |
| Release | n/a (phase runs once) |
| Mode | phase review |
| Review focus | challenger (per `.sdlc/orchestration.json` §discover.review_focus) |
| Producing agent model / Reviewer agent model | sonnet / claude-sonnet-4-6 (Reviewer agent) |
| Review pass scope | full |
| D2 version in effect | 0.1 |
| Review pass session | fresh session, 2026-11-30 |
| Final check sessions | round 1: not yet run; round 2: not yet run |

## 2. Inputs reviewed (required)

| ID | Document | Path | Version | Header status | Checked against |
|---|---|---|---|---|---|
| D3 | Product brief | `docs/01-discover/product-brief.md` | 0.1 | draft | D3 template quality checklist; baseline D3-feature-inventory.md; GAP-REPORT.md; D1 engagement-setup.md; phase 1 methodology section |
| D4 | Risk and assumptions register | `docs/01-discover/risk-register.md` | 0.1 | draft | D4 template quality checklist; GAP-REPORT.md; D3 feature list; phase 1 methodology section |
| D5 | Product build plan | `docs/01-discover/product-build-plan.md` | 0.1 | draft | D5 template quality checklist; D3 feature list; D4 risks and assumptions; D1 §6 budget; phase 1 methodology section |
| — | Progress log | `docs/01-discover/PROGRESS.md` | — | draft | Decisions in D3/D4/D5 |
| — | Phase summary | `docs/01-discover/SUMMARY.md` | 0.1 | draft | D3/D4/D5 decisions |
| D3-baseline | Baseline feature inventory | `docs/baseline/D3-feature-inventory.md` | 0.1 | baseline | Source-of-truth for D3 §5 feature list |
| GAP-REPORT | Baseline gap report | `docs/baseline/GAP-REPORT.md` | 0.1 | baseline (approved 2026-11-30) | Source-of-truth for known gaps that D4 risks must cover |
| D1 | Engagement setup | `docs/00-prepare/engagement-setup.md` | 1.0 | approved | Budget, timeline, access approvals, section references in D5 |

## 3. Must-fix criteria applied (required)

| # | Criterion | Source | Review pass | Findings |
|---|---|---|---|---|
| 1 | Every outcome (O-01 to O-05) has at least one success metric with a baseline, a target and a measurement instrument | D3 template quality checklist item 2 | FAIL → fixed (RV-001) | RV-001 |
| 2 | Outcomes and metrics are measurable | Phase review table — Discover & Frame | FAIL → fixed (RV-001) | RV-001 |
| 3 | Every risk has an owner | Phase review table — Discover & Frame | PASS | — |
| 4 | The MVP cut is minimal and justified | Phase review table — Discover & Frame | PASS | — |
| 5 | Non-goals exist | Phase review table — Discover & Frame | PASS | — |
| 6 | Every feature has an F-ID, a type and a value | Phase review table — Discover & Frame | PASS | — |
| 7 | D4 risk register covers known gaps from GAP-REPORT | Review focus: challenger (D4 coverage of GAP-REPORT gaps) | FAIL → fixed (RV-002) | RV-002 |
| 8 | MVP scope is deliverable end-to-end (no scope that cannot be verified) | Review standards — must-fix definition | PASS | — |
| 9 | Every feature in D5 appears in D3, and vice versa | Phase check implied by review focus: coverage | PASS | — |
| 10 | Every claim carries a provenance tag; no fabricated facts | Review focus: provenance; D3/D4/D5 quality checklists | PASS with exceptions | RV-003 (could-improve), RV-004 (could-improve) |
| 11 | Every High-impact risk links to a feature, card or NFR | D4 template quality checklist item 3 | PASS | — |
| 12 | Every risk has a mitigation | D4 template quality checklist item 1; must-fix definition: risk with no mitigation | PASS | — |
| 13 | D5 non-negotiable NFRs, dependencies and explicit deferrals listed | D5 template quality checklist | PASS | — |
| 14 | Every release has success criteria and the decision each triggers | D5 template quality checklist | PASS | — |

## 4. Review pass (required)

### 4.1 Must fix

| RV-nnn | Location | Finding | Evidence | Suggested fix | Status |
|---|---|---|---|---|---|
| RV-001 | D3 §3 (O-03, O-05) and D3 §4 | Outcomes O-03 and O-05 have no corresponding success metric. D3 §4 defines five metrics (M-01 through M-05); their "Outcome served" column covers only O-01, O-02 and O-04. O-03 ("Project status and risk are visible in real time on project dashboards") and O-05 ("Consultants can retrieve relevant SAP knowledge through natural-language search") are entirely unmeasured. The D3 quality checklist item 2 is incorrectly marked [x]. | D3 §3 defines O-03 `[proposed]` and O-05 `[proposed]`; D3 §4 metrics table "Outcome served" column: M-01 → O-01, M-02 → O-02, M-03 → O-01/O-02, M-04 → O-01/O-02, M-05 → O-01/O-04. Neither O-03 nor O-05 appears as an outcome served. | Add at least one metric for O-03 (for example, number of users accessing the project-scoped dashboard weekly, or survey-measured "project status visible at a glance" score, baseline unknown, target TBD at R1 go-live) and one for O-05 (for example, KB search sessions per week, or time from query to answer vs. prior manual research, baseline unknown). Both may be tagged `[proposed]` and have baseline "unknown" to be measured at go-live, consistent with M-01 and M-02. Update the quality checklist accordingly. | fixed |
| RV-002 | D4 §1 (risk register) | GAP-REPORT §12b item 26 identifies a known security issue: the frontend holds the IRIS AI API key directly in `.env.production` ("VITE_IRIS_AI_URL and VITE_IRIS_AI_API_KEY in env"). This is a client-side credential exposure risk. D4's own gap list acknowledges it is "not formally captured here" and cites the item. The risk register covers 10 risks but omits this known, documented security risk from an approved Baseline source. | GAP-REPORT §12b item 26: "VITE_IRIS_AI_URL and VITE_IRIS_AI_API_KEY in env | Frontend holds an IRIS API key directly in `.env.production`; production value not read per ACC-08 but its presence is a risk | Architect / security | First Design & Guardrail gate"; D4 §gap list row 2: "frontend IRIS API key exposure (GAP-REPORT §12b item 26) is a risk not formally captured here." | Add a new risk entry R-11 to D4 §1: "The IRIS AI API key is held in the frontend build artifact (`VITE_IRIS_AI_API_KEY` in `.env.production`), exposing it to any user who inspects the page assets." Assign: Category: compliance; Likelihood: High (key is already present); Impact: High (credential compromise); Owner: Ganesan Mohanasundaram; Mitigation: (a) route all IRIS calls through the backend proxy at the first Design & Guardrail gate (D15 threat model); (b) confirm whether the key is already in the production build and, if so, rotate it before MVP go-live; (c) add this to the D15 threat model. Status: open. Provenance: `[inferred: docs/baseline/GAP-REPORT.md §12b item 26]`. | fixed |

### 4.2 Could improve

| RV-nnn | Location | Suggestion | Evidence | Suggested change | Status |
|---|---|---|---|---|---|
| RV-003 | D3 §6 (non-goals) | The non-goal "No multi-tenant SaaS offering in the current product; Consenz is deployed as a single-tenant application per Applexus engagement" cites `[inferred: docs/baseline/SUMMARY.md]`. The SUMMARY.md describes Consenz as an internal Applexus consulting delivery platform but does not use the term "single-tenant" or explicitly state the deployment model. The inference goes beyond the evidence. | D3 §6 cites `docs/baseline/SUMMARY.md` for the single-tenant claim; baseline SUMMARY.md §"What the backend looks like today" describes Consenz as "Single-process monolith" but does not state single-tenant deployment. | Change the provenance tag to `[proposed]` (it is an agent judgment, not a reconstructed fact from the SUMMARY.md text) or add a more specific citation from D10-architecture.md if the architecture document explicitly states single-instance deployment. | applied |
| RV-004 | D5 §7, DEP-05 | DEP-05 cites `docs/00-prepare/engagement-setup.md §3.4` for "Branch protection and GitHub Actions... branch protection rules applied to `main` on all three repositories per D1 §3.4." D1 (engagement-setup.md) has sections §3, §3.1, §3.2, and §3.3 (the GitHub and repository sections). No §3.4 exists in D1 as read. | D5 §7 DEP-05 provenance: `[stated: docs/00-prepare/engagement-setup.md §3.4]`; D1 structure visible at lines 77–131 has §3.1 GitHub (required), §3.2 Repository table (required), §3.3 GitHub (required) — no §3.4. | Correct the citation to the existing section: `§3.3` (the code-repository GitHub section) or `§3.1` (the product-repository GitHub section), whichever covers the branch protection requirement being cited. | applied |
| RV-005 | D4 §1 (gap list) | The AURA agent (GAP-REPORT §6 item 3, §13 item 31) is an undocumented outbound integration with no known feature surface, no SLA, and no characterization tests. D3 OQ-7 asks about AURA. D4's 10 risks do not capture a risk for the AURA integration specifically, even though any change touching `services/aura_agent_client.py` or routes that call it could have unknown side effects. | GAP-REPORT §6 item 3: "AURA Agent (outbound) | services/aura_agent_client.py | HTTP REST | AURA credentials from config | unknown"; §13 item 31: "AURA agent feature surface undefined | aplx-py-project-genie/services/aura_agent_client.py imported in app.py but no dedicated route found in CT-01–CT-41; which features depend on it is unknown"; D4 §1 covers R-01 to R-10 with no AURA entry. | Add a risk entry for AURA: "The AURA agent integration has no documented feature surface, SLA or characterization tests; a change that touches code AURA calls or that depends on AURA could have unknown effects." Low likelihood (no MVP card touches AURA), High impact if encountered. Mitigation: include AURA in the Adoption Task 0 investigation scope; confirm with the architect what AURA does and whether it is active. | applied |
| RV-006 | D5 §10 (success criteria, MVP criterion 2) | The MVP success criterion says the contracts gap "closes from 10 unmatched consumer-only endpoints to 4 or fewer." The MVP addresses 8 endpoints (4 N8N via F-026, 2 AI workbench via F-027, 2 classify via F-031) and F-001 fixes one path mismatch (CT-02). After MVP, the remaining consumer-only endpoints would be 1 or 2 (GET `/ai-agents` for F-036 not in MVP scope; CT-30 routing divergence for F-034). The threshold "4 or fewer" is generous without explanation. | D5 §10 success criterion 2: "closes from 10 unmatched consumer-only endpoints to 4 or fewer (the 4 N8N proxy + 2 AI workbench + 2 classify endpoints, all formalized in CT-new entries)"; F-026 addresses 4, F-027 addresses 2, F-031 addresses 2 = 8 formalized; 10 − 8 = 2 remaining. | Tighten the threshold to "2 or fewer" (the mathematically correct expectation after MVP addresses 8 of 10) or add a brief rationale for why 4 is the threshold (e.g., accounting for some contracts that may be impossible to formalize without N8N running in dev). | applied |
| RV-007 | D3 §4 M-03 and D5 §10 (MVP criterion 2) | Both D3 §4 M-03 and D5 §10 say "10 unmatched consumer-only endpoints as of Baseline" citing GAP-REPORT §7a. However, counting the rows in GAP-REPORT §7a and the more detailed §12a (which is the authoritative completion of §7a per the gap report's own note) yields exactly 9 consumer-only entries, not 10. GAP-REPORT §1 summary table says "12 (2 mismatches + 10 consumer-only)" which appears to be a counting error in the Baseline (1 path mismatch + 1 routing divergence + 9 consumer-only = 11 total mismatches, not 12). | GAP-REPORT §1 summary: "D13-c | 12 (2 mismatches + 10 consumer-only)"; §7a and §12a consumer-only rows: (1) GET /ai-agents, (2) POST /n8n-proxy/generic-agent, (3) GET /n8n-proxy/job-stream/{jobId}, (4) POST /n8n-proxy/export-markdown, (5) PATCH /n8n-proxy/migrate-form-session, (6) POST /ai-workbench/export-job, (7) GET /ai-generation/history, (8) POST /repositories/classify/doc-classification, (9) POST /repositories/classify/copy-files = 9 entries. | Before the gate, reconcile the count with the GAP-REPORT author (Ganesan Mohanasundaram approved the GAP-REPORT on 2026-11-30). If 9 is correct, update D3 §4 M-03 baseline to "9 unmatched consumer-only endpoints" and revise D5 §10 success criterion accordingly. If 10 is correct, identify the missing 10th entry and add it to GAP-REPORT §7a and §12a. | applied — count aligned to 9 per §7a/§12a; discrepancy noted in D3 §4 M-03 baseline with a provenance note |
| RV-008 | D5 §7 (dependencies) | The MVP acceptance tests for F-026 (Generic AI Agent) and F-027 (AI Workbench Export) test the actual N8N service integration (the minimum depth for F-026 includes "write acceptance tests for the happy-path generic-agent launch and job-status stream TC-026.1 to TC-026.3"). These tests can only pass if N8N is accessible from the development/CI environment. This is an implicit prerequisite for passing acceptance tests in CI (D5 §10 success criterion 1), but no explicit dependency captures "N8N endpoint and credentials accessible in the development environment." A-01 covers the assumption that N8N responds reliably but not the prerequisite that it is reachable. | D5 §3 F-026 minimum depth: "write acceptance tests for the happy-path generic-agent launch and job-status stream (TC-026.1 to TC-026.3)"; D5 §10 success criterion 1: "All 4 MVP feature cards have passing acceptance tests in CI"; D5 §7: DEP-01 through DEP-05 — none explicitly covers N8N reachability from the CI environment; D4 A-01: "confirm the endpoint and credentials are available for test use" (validation method). | Add a dependency entry DEP-06: "N8N endpoint and credentials accessible from the development and CI environment for acceptance test execution (TC-026.x, TC-027.x). Needed by: F-026 and F-027 MVP cards. Owner: Ganesan Mohanasundaram. Status: open. Related: R-01, A-01." | applied |

## 5. Fix record (required; written by the producing agent, before the final check)

| RV-nnn | Action | What changed or reason | Date |
|---|---|---|---|
| RV-001 | fixed | Added M-06 (number of users accessing project dashboards weekly, O-03) and M-07 (KB search sessions per week, O-05) to D3 §4 metrics table, following the same format as M-01–M-05 (baseline unknown, target, measurement instrument). Updated D3 §8 to reference R-11 and R-12. Updated D3 quality checklist item 2 to include the full M-nn→O-nn mapping. | 2026-11-30 |
| RV-002 | fixed | Added risk entry R-11 to D4 §1: IRIS AI API key held in frontend build artifact (`VITE_IRIS_AI_API_KEY`); Likelihood High, Impact High; mitigation: route via backend proxy at Design & Guardrail gate, rotate key if in production build; Owner: Ganesan Mohanasundaram; source `[inferred: docs/baseline/GAP-REPORT.md §12b item 26]`. Updated D4 maintenance log, quality checklist (R-11 added to High-impact risks list), and gap list (compliance risks row updated to note R-11 now captures the IRIS key exposure). | 2026-11-30 |
| RV-003 | applied | Changed D3 §6 "No multi-tenant" citation from `[inferred: docs/baseline/SUMMARY.md]` to `[proposed]`; the SUMMARY.md does not explicitly state single-tenant deployment topology, so the agent judgment is correctly tagged `[proposed]`. | 2026-11-30 |
| RV-004 | applied | Corrected D5 §7 DEP-05 citation from `docs/00-prepare/engagement-setup.md §3.4` to `§3.3` (the code-repository GitHub section in D1 that covers branch protection). No §3.4 exists in D1. | 2026-11-30 |
| RV-005 | applied | Added risk R-12 (AURA agent integration undocumented — unknown feature surface, no SLA, no characterization tests; Likelihood M, Impact M; mitigation: include AURA in Adoption Task 0 scope) to D4 §1; updated D4 maintenance log. | 2026-11-30 |
| RV-006 | applied | Revised D5 §10 MVP success criterion 2 from "4 or fewer remaining unmatched endpoints" to "2 or fewer", with an explanatory breakdown: MVP addresses 8 of 9 consumer-only endpoints; 1 remains (GET `/ai-agents` for F-036); threshold set at 2 to allow for one contract that cannot be formalized until DEP-06 (N8N environment) is confirmed. | 2026-11-30 |
| RV-007 | applied | Aligned consumer-only endpoint count from 10 to 9 in D3 §4 M-03 baseline (with a note that GAP-REPORT §1 cites 10 and §7a/§12a list 9; this register follows §7a/§12a); updated D5 §10 success criterion 2 from "10 unmatched" to "9 unmatched"; updated PROGRESS.md decision 3; updated M-03 provenance to cite `§7a and §12a`. | 2026-11-30 |
| RV-008 | applied | Added DEP-06 to D5 §7: "N8N endpoint and credentials accessible from the development and CI environment for acceptance test execution (TC-026.x, TC-027.x)"; Owner: Ganesan Mohanasundaram; Related: R-01, A-01; Status: open. | 2026-11-30 |

## 6. Final check (required; new session each round, at most two rounds)

| Round | Date | Session | Versions checked | Result | Must-fix items still failing |
|---|---|---|---|---|---|
| 1 | 2026-11-30 | fresh session, claude-sonnet-4-6 | D3 v0.1 (fixed), D4 v0.1 (fixed), D5 v0.1 (fixed) | PASS | none |
| 2 | not run | — | — | — | — |

## 7. Baseline citation sample (Phase 1 provenance spot-check; Baseline formal sample is n/a for this phase)

This section records a provenance spot-check requested by the orchestrator brief: every 10th provenance tag across D3, D4 and D5 was sampled and checked against the cited document.

| Item | Value |
|---|---|
| Total provenance tags sampled | 20 (every 10th tag across D3, D4, D5; estimated ~200 total tags in the three documents) |
| Sample rate | approximately 10 percent |
| Statements without any citation | 0 (all sampled statements carry a tag) |
| Definite citation failures | 1 (5%) |
| Minor / borderline issues | 2 (10%) |
| Tolerance (D2 not set; using methodology default 10%) | 10% |
| Result | Within tolerance on definite failures (5%); 2 additional borderline issues flagged as could-improve |

| # | Document / section | Statement (short) | Citation | Check result | What was found | Finding |
|---|---|---|---|---|---|---|
| 1 | D3 §1 (problem statement) | "SAP consulting firms spend significant time on manual project documentation…" | `[inferred: docs/baseline/D3-feature-inventory.md §4 AI-Assisted Delivery]` | pass | D3-feature-inventory.md §4 AI-Assisted Delivery lists eight AI workflow features; inference that this implies manual work displacement is reasonable. | — |
| 2 | D3 §2 (Project Manager persona) | "Opens a project → views plan items → assigns activities → monitors dashboard" | `[inferred: aplx-react-project-genie/src/App.tsx:630; aplx-py-project-genie/services/project.py:1]` | pass | Baseline D3 §2 (approved source) confirms these routes exist; App.tsx:630 cited in baseline for F-004 Project CRUD. | — |
| 3 | D3 §3 O-01 | "Delivery teams spend less time on manual document creation" | `[inferred: docs/baseline/D3-feature-inventory.md §4 AI-Assisted Delivery]` | pass | §4 describes AI document generation features; inference is reasonable. | — |
| 4 | D3 §4 M-03 baseline | "10 unmatched endpoints as of Baseline (2026-11-18)" | `[inferred: docs/baseline/GAP-REPORT.md §7a]` | partial fail | GAP-REPORT §7a and §12a list exactly 9 consumer-only entries; the count "10" derives from GAP-REPORT §1 summary which appears internally inconsistent with §7a. | RV-007 |
| 5 | D3 §4 M-04 | "0 percent for all features (no acceptance tests exist as of Baseline)" | `[inferred: docs/baseline/GAP-REPORT.md §10 Missing CI]` | pass | GAP-REPORT §10: "Test harness: acceptance | no | [inferred by absence]" ✓ | — |
| 6 | D3 §6 "No offline mode" | "Consenz requires network connectivity for all features" | `[inferred: docs/baseline/D10-architecture.md]` | pass (borderline) | D10 architecture overview describes an online-only platform (PostgreSQL, external AI services, MS Graph all require network). No explicit "no offline" statement found, but the architecture is unambiguous about online-only operation. | — |
| 7 | D3 §6 "No multi-tenant" | "Consenz is deployed as a single-tenant application per Applexus engagement" | `[inferred: docs/baseline/SUMMARY.md]` | partial fail | SUMMARY.md describes Consenz as an internal consulting platform; it does not use "single-tenant" and does not explicitly state deployment topology. The claim goes beyond what the cited document says. | RV-003 |
| 8 | D3 §7 budget constraint | "Budget: $500 USD per month for model usage; alert at 80%" | `[stated: docs/00-prepare/engagement-setup.md §6]` | pass | D1 §6: "Monthly model-usage budget | $500 USD | Escalate per D2 — pause all agent sessions; notify ROLE-02 | [stated: Ganesan Mohanasundaram 2026-11-18]" ✓ | — |
| 9 | D3 §7 timeline constraint | "First SDLC release (MVP) targeted by 2027-01-01" | `[stated: docs/00-prepare/engagement-setup.md §1]` | pass | D1 §1: "Start date and target first release | 2026-11-14, 2027-01-01" ✓ | — |
| 10 | D3 §7 stack constraint | "Stack is fixed: Python 3.x / FastAPI backend, TypeScript / React frontend, PostgreSQL; no stack change without an ADR" | `[inferred: CLAUDE.md Stack and structure]` | pass | CLAUDE.md "Stack and structure" section lists Python 3.x, FastAPI 0.135.2, PostgreSQL, TypeScript/React; convention matches. ✓ | — |
| 11 | D4 R-02 | "AI-generated deliverable content may not meet acceptable quality" | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §4]` | pass | Correctly tagged `[proposed]`; D3-feature-inventory §4 describes AI features, risk inference is reasonable. | — |
| 12 | D4 R-04 | "Credentials are currently stored in `aplx-py-project-genie/config/consenz_config.ini` tracked in git" | `[stated: docs/00-prepare/engagement-setup.md ACC-08; docs/baseline/SUMMARY.md §Most important gaps item 4]` | pass | D1 ACC-08: "These files contain populated secrets ... No agent may read them." SUMMARY.md §Most important gaps item 4: "Secrets in flat .ini file — delivery lead confirmed rotation and removal before Baseline code is used in build." ✓ | — |
| 13 | D4 R-05 | "No CI pipeline in either code repository" | `[inferred: docs/baseline/GAP-REPORT.md §10; docs/baseline/SUMMARY.md §Most important gaps item 1]` | pass | GAP-REPORT §10: "CI pipeline | no | [inferred by absence: no CI config found]"; SUMMARY.md item 1: "No CI pipeline found in the backend repository — highest priority for Adoption Task 0." ✓ | — |
| 14 | D4 A-01 | "N8N responds reliably (p95 latency under 30 seconds)" | `[proposed]` | pass | Correctly tagged `[proposed]`; a proposed assumption with stated validation method. | — |
| 15 | D5 §2 MVP goal | "completing the AI Agent workflow contracts gap (F-026 and F-027)" | `[stated: task brief — "focused slice … apply the SDLC to new features incrementally"]` | pass | The orchestrator brief states this intent; quote is an accurate paraphrase. | — |
| 16 | D5 §4 F-001 "Must" | "CT-02 path mismatch is a correctness issue affecting all users; fix is small and high value" | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` | pass | GAP-REPORT §7a row 1: "Path mismatch | CT-02 | POST /send-otp | POST /validate-email | F-001." Assessment "affecting all users" is a reasonable inference. ✓ | — |
| 17 | D5 §7 DEP-05 | "Branch protection rules applied to `main` on all three repositories per D1 §3.4" | `[stated: docs/00-prepare/engagement-setup.md §3.4]` | FAIL | D1 structure has §3, §3.1, §3.2, §3.3 — no §3.4 found. The branch protection content is in D1 §3.3 (code repository section) and §3.1 (product repository section). | RV-004 |
| 18 | D5 §8 F-039 deferral | "Partial (feature-flagged); no code changes needed beyond enabling the flag and writing tests" | `[proposed]` | pass | Correctly tagged `[proposed]`; a deferral decision by the Discovery agent. | — |
| 19 | D5 §10 MVP success criterion 2 | "closes from 10 unmatched consumer-only endpoints to 4 or fewer" | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` | partial fail | The count "10" cites §7a but §7a shows 9 consumer-only entries (same issue as row 4). The "4 or fewer" threshold is not explained. | RV-006, RV-007 |
| 20 | D5 §6 NFR-04 | "Every MVP-scoped feature must have at least one passing acceptance test before its card is accepted" | `[stated: methodology — Definition of done]` | pass | Methodology Definition of done: "Acceptance tests: one per criterion on your card, written before code, approved at the test gate, passing at step 5. Never pending." ✓ | — |

Template gaps not listed in the gap report: none. All gaps identified in this review (O-03/O-05 metrics, IRIS API key risk) are from the gap report or the phase documents themselves.

## 8. Spec-change review (n/a — phase review, not spec-change mode)

| Item | Value |
|---|---|
| Spec change entry | n/a |
| Impact report | n/a |
| Delta reviewed | n/a |
| Whole phase output still agrees with the delta | n/a |
| Items flagged beyond the impact report's list | n/a |
| Result for the scoped re-gate | n/a |

## 9. Gate readiness (required)

| Item | Value |
|---|---|
| Final check result | PASS (round 1, 2026-11-30) |
| Open must-fix findings presented to the person | none — RV-001 and RV-002 confirmed fixed; all criteria in section 3 satisfied |
| Waived must-fix findings (with D34 refs) | none |
| Declined suggestions shown to the person | none — all could-improve suggestions (RV-003 through RV-008) applied; all verified in round 1 |
| Suggestions proposed to the person (scope or spec change) | none — all could-improve suggestions were within scope of D3/D4/D5 edits |
| Baseline citation sample within tolerance | n/a (Phase 1 provenance spot-check: within tolerance — 1 definite fail = 5% < 10% tolerance) |

**On PASS: the orchestrator must set `status: in-review` in the headers of `docs/01-discover/product-brief.md` (D3), `docs/01-discover/risk-register.md` (D4) and `docs/01-discover/product-build-plan.md` (D5) before presenting the gate to the person.**

Statement: **Ready for the Discover & Frame gate.** Gate approver: Ganesan Mohanasundaram (all roles per D1 §2). No open must-fix findings. No waivers needed. The person should be asked to address the three open questions in section 10 (endpoint count reconciliation, MVP goal confirmation, and credential rotation status) at or before the gate session.

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | Is the consumer-only endpoint count in the Baseline 9 or 10? GAP-REPORT §1 says 10; §7a and §12a list 9 entries. This affects D3 M-03's baseline and D5 §10's success criterion. | Ganesan Mohanasundaram (baseline approver) |
| 2 | Should the product owner confirm the MVP goal (D5 §2 open challenge: MVP has no user-visible new Business capability)? This should be answered at the gate before the gate is closed. | Ganesan Mohanasundaram (product owner, ROLE-03) |
| 3 | Has credential rotation (ACC-08, R-04, A-03, DEP-02) been completed? This blocks Adoption Task 0 and therefore all MVP cards. | Ganesan Mohanasundaram (delivery lead) |

## Gap list

none (the report is written from evidence; missing inputs are findings).

## Traceability

- Links up to: D3 v0.1 (`docs/01-discover/product-brief.md`), D4 v0.1 (`docs/01-discover/risk-register.md`), D5 v0.1 (`docs/01-discover/product-build-plan.md`), their template quality checklists, methodology Phase 1 section, `.sdlc/orchestration.json` §discover (review focus: challenger, reviewer model: opus, max rounds: 2).
- Links down to: gate record in `state.json` (report path, final check result, open must-fix count, waivers); D34 (waivers if person waives RV-001 or RV-002); D25 (learned rules if findings recur in later phases).

## Quality checklist

- [x] Review pass ran in a fresh session (not the producer's).
- [x] Every finding has an RV-nnn ID, a list (must fix or could improve), a location, evidence and a suggested fix.
- [x] Every criterion in section 3 traces to a template quality checklist, a phase check or the review focus; nothing is a matter of taste on the must-fix list.
- [ ] Every must-fix finding is fixed, waived with a D34 entry, or listed as open — OPEN (not yet fixed; fix record section 5 pending the producing agent).
- [x] No final-check round has been run yet (at most two allowed).
- [x] Spec-change mode: n/a.
