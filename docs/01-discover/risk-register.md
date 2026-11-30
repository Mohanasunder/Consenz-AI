---
id: D4
title: Risk and assumptions register — Consenz AI
phase: 1
status: approved
version: 1.0
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [docs/01-discover/product-brief.md, docs/baseline/GAP-REPORT.md, docs/baseline/D10-architecture.md, docs/baseline/D11-adrs.md, docs/baseline/D13-contracts-consumer.md]
mode: ingest
produced_by: discovery
produced_on: 2026-11-30
---

# D4 — Risk and assumptions register: Consenz AI

**Purpose:** Record the risks and assumptions that could change scope, design or sequencing, so they are tested early and tracked through every later phase; approved by the human at the Discover & Frame gate and maintained throughout.

**How this document was produced:** Risks and assumptions are inferred from the Baseline gap report and architecture documents. Each entry cites its evidence. No sponsor interviews were conducted; risks and assumptions tagged `[proposed]` are the Discovery agent's judgement and await the product owner's or architect's correction.

**Provenance legend:** `[stated: <source>]` — a person or document said it; `[proposed]` — suggested by the Discovery agent; `[inferred: <file:line | document>]` — reconstructed from evidence.

---

## 1. Risks (required)

Likelihood and impact: High / Medium / Low. Status: open, mitigating, accepted, closed.

| ID | Risk | Category | Likelihood | Impact | Mitigation or response | Owner | Related IDs | Status | Raised in phase | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|
| R-01 | The N8N document-generation service has no documented SLA; a disruption would silently break F-026 (Generic AI Agent) and F-022 (AI Delivery Output Lifecycle), which are core AI workflow features | integration | Medium | High | (a) Define the 4 N8N proxy contracts (CT-new) in MVP so failures are observable via contract tests; (b) confirm SLA with the N8N service owner before R1 go-live; (c) the existing delivery auto-retry scheduler (F-063) partially mitigates transient failures | Ganesan Mohanasundaram | F-022, F-026, F-027, F-063, A-01 | open | 1 | `[inferred: aplx-py-project-genie/services/n8n_proxy.py:1; docs/baseline/GAP-REPORT.md §6]` |
| R-02 | AI-generated deliverable content (IRIS, N8N) may not meet acceptable quality for consultant use, requiring major manual revision; this undermines O-01 and O-02 | technical | Medium | High | (a) Define an AI output acceptance threshold (80% target in D3 §4 M-02) and measure it at MVP go-live; (b) build the ability to revise outputs via chat (F-022 already has this); (c) include a quality check in the MVP success criteria for the first AI workflow run (F-026, F-027) | Ganesan Mohanasundaram | F-022, F-025, F-026, F-027, O-01, O-02 | open | 1 | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| R-03 | The single-process FastAPI application (~14,386-line app.py) is brittle to change; a new route or service added without characterization tests could silently break existing behavior in nearby code | technical | High | High | (a) Adoption Task 0 must write characterization tests for the 12 areas in GAP-REPORT §3 before any MVP card changes them; (b) the MVP scope is limited to 4 partial features (F-001, F-026, F-027, F-031) to minimize surface area; (c) full per-card test suite must pass before any PR is accepted | Ganesan Mohanasundaram | F-001, F-026, F-027, F-031, A-05 | open | 1 | `[inferred: docs/baseline/SUMMARY.md §What the backend looks like today; docs/baseline/GAP-REPORT.md §9]` |
| R-04 | Credentials are currently stored in `aplx-py-project-genie/config/consenz_config.ini` (a flat file tracked in git); if not rotated and removed before build starts, every agent session runs in an environment with live credentials accessible, violating ACC-08 | compliance | High | High | Delivery lead must rotate and remove credential files from the repository and replace with `.example` equivalents before Adoption Task 0 starts; this was identified at Prepare gate (OQ-5) and confirmed as "must resolve before Baseline starts" but noted as still open | Ganesan Mohanasundaram | A-03, DEP-02 (D5) | open | 0 | `[stated: docs/00-prepare/engagement-setup.md ACC-08; docs/baseline/SUMMARY.md §Most important gaps item 4]` |
| R-05 | There is no CI pipeline in either code repository; regression checks run manually only, if at all; a card change that breaks existing behavior may not be caught until later in the development cycle | technical | High | High | Adoption Task 0 must set up GitHub Actions CI for both repositories before the first MVP card begins; the CI must run the per-card test suite, lint, type check and security scan on every pull request | Ganesan Mohanasundaram | DEP-01 (D5), A-05 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §10; docs/baseline/SUMMARY.md §Most important gaps item 1]` |
| R-06 | The OTP authentication endpoint path differs between the provider contract (CT-02: POST `/send-otp`) and the frontend consumer call (POST `/validate-email`); if the live backend serves `/validate-email`, the contract is wrong; if it serves `/send-otp`, the frontend is broken | technical | Medium | High | Confirm the live endpoint path with the backend developer before writing the F-001 acceptance test; resolve in CT-02 at the Design & Guardrail gate; include an end-to-end acceptance test for the confirmed path in MVP | Ganesan Mohanasundaram | F-001, CT-02 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §7a; aplx-react-project-genie/src/services/authApi.ts:69]` |
| R-07 | Legacy stub features (F-071 to F-074, F-020, F-021) are visible to users in the navigation but call disconnected API paths; a user clicking on a workshop or session page gets a silent failure that looks like a system error | scope | Low | Medium | (a) These are deferred to backlog/Won't in D5 to prevent agents from rebuilding them; (b) product owner to decide retire vs. migrate at next Discovery delta; (c) a temporary frontend navigation guard could suppress the broken pages until they are retired | Ganesan Mohanasundaram | F-020, F-021, F-071, F-072, F-073, F-074 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §13 item 34; docs/baseline/D3-feature-inventory.md §13]` |
| R-08 | The IRIS AI proxy is a dependency on an external service (endpoint and credentials in config); no SLA is documented and no characterization tests exist; a change to the IRIS API could silently break F-022, F-025, F-033 and F-062 | integration | Medium | High | (a) Write characterization tests for the IRIS proxy (GAP-REPORT §3 item 10) in Adoption Task 0; (b) confirm IRIS SLA and owner at the first Design & Guardrail gate (open question D3 §10, item 3); (c) add a health-check or circuit-breaker pattern for IRIS calls as an R2 Enabler | Ganesan Mohanasundaram | F-022, F-025, F-033, F-062, A-02 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §6 integration 1; aplx-py-project-genie/services/iris_ai_proxy.py:1]` |
| R-09 | The in-memory REVOKED_TOKENS set (ADR-003) is not persisted; a backend restart silently re-enables any token that was manually revoked; this is a known security gap noted in ADR-003's proposed rationale | compliance | Low | High | (a) Document this as an accepted risk in D34 if the product owner agrees; (b) or propose migrating to a database-persisted revocation store as an R2 System feature; (c) until resolved, operator-initiated session invalidation must be followed by a backend restart only during low-traffic windows | Ganesan Mohanasundaram | F-064, ADR-003 | open | 1 | `[inferred: docs/baseline/D11-adrs.md ADR-003; aplx-py-project-genie/utils.py:8; docs/baseline/GAP-REPORT.md §8 item 2]` |
| R-10 | The LightRAG PostgreSQL schema has no SQL documentation in the repository; the data model for KB storage and retrieval is opaque; a schema change or migration by another team could silently break F-050 and F-051 | technical | Low | Medium | (a) Obtain a DBA export of the LightRAG schema before Adoption Task 0 writes characterization tests for F-050 / F-051; (b) this is gap item 9 in the GAP-REPORT; note as a dependency (DEP-03 in D5) | Ganesan Mohanasundaram | F-050, F-051, F-070 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §2 item 9; aplx-py-project-genie/database/db.py:167]` |
| R-11 | The IRIS AI API key is held in the frontend build artifact (`VITE_IRIS_AI_API_KEY` in `.env.production`), exposing it to any user who can inspect the page assets; anyone with access to the production build bundle can read and reuse the credential to call the external IRIS AI service | compliance | High | High | (a) Route all IRIS calls through the existing backend proxy (F-062 IRIS AI Proxy) so the API key is held server-side only; complete at the first Design & Guardrail gate (D15 threat model); (b) confirm whether the key is in the current production build and, if so, rotate it before MVP go-live; (c) add this exposure to the D15 threat model as a required control. Short-term: rotate key and restrict CORS on the IRIS service | Ganesan Mohanasundaram | F-025, F-062, R-08 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §12b item 26]` |
| R-12 | The AURA agent integration has no documented feature surface, SLA or characterization tests; a change that touches code AURA calls or that depends on AURA could have unknown side effects or reveal a hidden dependency; the integration point is `services/aura_agent_client.py` imported in `app.py` but no dedicated route is confirmed in CT-01–CT-41 | integration | Medium | Medium | (a) Include AURA in the Adoption Task 0 investigation scope; confirm with the architect what AURA does and whether it is active in production; (b) write characterization tests for any AURA-touching routes before MVP cards change nearby code; (c) if AURA is inactive, propose decommissioning the client to reduce undocumented surface area | Ganesan Mohanasundaram | D3 OQ-7, D5 OQ-5 | open | 1 | `[inferred: docs/baseline/GAP-REPORT.md §6 item 3; docs/baseline/GAP-REPORT.md §13 item 31; aplx-py-project-genie/services/aura_agent_client.py]` |

---

## 2. Assumptions (required)

Each assumption names how and when it will be validated. An assumption that fails validation becomes a risk or a spec change (D35).

| ID | Assumption | Validation method | Validate by | Impact if false | Related IDs | Status | Provenance |
|---|---|---|---|---|---|---|---|
| A-01 | The N8N document-generation service responds reliably (p95 latency under 30 seconds for a standard generation job) during the MVP pilot period | Run an N8N load test with representative payloads in the development environment before the MVP performance test; confirm the endpoint and credentials are available for test use | Before MVP go-live (target: 2027-01-01) | F-026 and F-022 are blocked or have degraded UX; delivery lead must decide to defer or accept the gap | F-022, F-026, F-027, F-063, R-01 | unvalidated | `[proposed]` |
| A-02 | The IRIS AI proxy service is available and responds within acceptable latency (p95 under 30 seconds) for AI task agent calls during the MVP pilot period | Confirm IRIS endpoint, credentials and SLA with the IRIS service owner at the first Design & Guardrail gate; run a smoke test from the development environment | First Design & Guardrail gate (before MVP build starts) | F-022, F-025, F-033 are blocked or have degraded UX; a circuit-breaker pattern may be needed as a System feature | F-022, F-025, F-033, F-062, R-08 | unvalidated | `[proposed]` |
| A-03 | The delivery lead will rotate the credentials in `config/consenz_config.ini` and `services/config.ini`, remove the files from the repository and replace them with `.example` equivalents before Adoption Task 0 begins | Delivery lead confirms credential rotation in writing (D34 entry); agents read back the repository to confirm the excluded files are absent or replaced | Before Adoption Task 0 (pre-MVP prerequisite) | Build cannot safely start until this is done; R-04 applies with High likelihood | R-04, DEP-02 (D5) | unvalidated | `[stated: docs/00-prepare/engagement-setup.md ACC-08; docs/baseline/SUMMARY.md §Most important gaps item 4]` |
| A-04 | The CT-02 path mismatch (provider says `/send-otp`, consumer calls `/validate-email`) is a documentation error; the live backend serves the endpoint the frontend calls, and OTP authentication works in production today | Backend developer confirms the live path; the confirmed path is used in the CT-02 fix and the F-001 acceptance test; if confirmed, closing the documentation gap in R1 is low risk | Before the F-001 acceptance test is written (MVP task design) | If the frontend call path is wrong, OTP authentication is broken in production now; the MVP must include a fix to both the backend route and the consumer call, widening F-001 scope | F-001, R-06 | unvalidated | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| A-05 | The 59 currently Active features (all features with status Active in the Baseline D3) work correctly in production despite having no automated acceptance or characterization tests | Adoption Task 0 writes characterization tests for the 12 areas in GAP-REPORT §3; these tests pin observed behavior and become the safety net for MVP changes; if a test reveals a defect, it is filed as a card, not silently carried | Adoption Task 0 completion (before MVP build starts) | A defect in an Active feature discovered during MVP testing could force a scope change or a hotfix, extending the MVP timeline | R-03, DEP-01 (D5) | unvalidated | `[inferred: docs/baseline/GAP-REPORT.md §9; docs/baseline/SUMMARY.md §Most important gaps item 7]` |
| A-06 | The PostgreSQL genie schema plpgsql functions (the backend's primary business-logic layer) produce correct results for all existing Active feature behaviors | Characterization tests in Adoption Task 0 cover the 12 areas in GAP-REPORT §3, including RBAC (item 6), OTP (item 1) and project CRUD (item 4); SQL test functions in `database/test_functions/` provide partial coverage for RBAC | Adoption Task 0 completion | Defects in plpgsql functions could cause silent data corruption or incorrect API responses; confidence in the system's correctness is low until characterization tests pass | R-03, F-003, F-004, F-005 | unvalidated | `[inferred: docs/baseline/GAP-REPORT.md §3; aplx-py-project-genie/database/functions/]` |
| A-07 | The LightRAG knowledge graph database (a separate PostgreSQL connection pool in `database/db.py:167`) is accessible from the development environment and runs on the same server or network as the genie database | Platform owner confirms connectivity at the first Design & Guardrail gate; a connection smoke-test is included in Adoption Task 0 | First Design & Guardrail gate | F-050 (KB Ingestion) and F-051 (KB Search) cannot be tested without LightRAG access; they must be deferred or given mock implementations in test | F-050, F-051, F-070, R-10 | unvalidated | `[inferred: docs/baseline/GAP-REPORT.md open question 6; aplx-py-project-genie/database/db.py:167]` |

---

## 3. Maintenance log (required)

Appended in every later phase: new risks and assumptions, status changes, closures.

| Date | Phase | Change | ID | Reason | By |
|---|---|---|---|---|---|
| 2026-11-30 | Discover & Frame | added | R-01 through R-10 | Initial risk register produced from Baseline documents | Discovery agent |
| 2026-11-30 | Discover & Frame | added | A-01 through A-07 | Initial assumption register produced from Baseline documents | Discovery agent |
| 2026-11-30 | Discover & Frame | added | R-11 | IRIS AI API key exposed in frontend build artifact: added after REVIEW must-fix finding RV-002 | Discovery agent (fix findings) |
| 2026-11-30 | Discover & Frame | added | R-12 | AURA undocumented integration risk: added after REVIEW could-improve finding RV-005 | Discovery agent (fix findings) |

---

## 4. Accepted risks (optional)

None accepted yet. Risks R-07 (legacy stubs) and R-09 (in-memory token revocation) are candidates for the product owner to accept, with D34 entries, if they are judged low enough to tolerate without immediate mitigation.

| ID | Accepted by | Date | D34 entry |
|---|---|---|---|
| — | — | — | — |

---

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | What is the confirmed OTP endpoint path in production? (Blocks A-04 validation and the F-001 acceptance test) | Backend developer / Ganesan Mohanasundaram | 2026-11-30 |
| 2 | Who is the IRIS AI service owner and what are the SLA commitments? | Architect | 2026-11-30 |
| 3 | Who is the N8N service owner and what are the SLA commitments for the document-generation endpoint? | Architect / platform owner | 2026-11-30 |
| 4 | Has credential rotation (A-03 / R-04) been completed, or is it still pending? | Delivery lead | 2026-11-30 |
| 5 | Is the in-memory REVOKED_TOKENS set (R-09) an accepted security trade-off, or should a database-persisted revocation store be on the R2 roadmap? | Architect / product owner | 2026-11-30 |

---

## Gap list

| Section or item | What is missing | Where it might be found |
|---|---|---|
| NFR-linked risks | No D8 NFR targets exist yet; R-01 and R-02 reference latency but cannot link to formal NFR-nn IDs | First Design & Guardrail gate |
| Compliance risks | No D15 threat model; frontend IRIS API key exposure now captured in R-11; people-risk (single approver, no backup named) not formally captured | First Design & Guardrail gate |
| People risk | Sole approver is the delivery lead; no backup named in D1; risk of single-point-of-approval bottleneck not captured | D1 open question; delivery lead |

---

## Traceability

- Links up to: D3 (F-nn, O-nn outcomes, §7 constraints).
- Links down to: D5 (R-nn and A-nn referenced in §7 Dependencies and §10 success criteria), D8 (NFR-nn — not yet produced), D11 (ADR-003, ADR-005), D15 (threat model — not yet produced), D34 (accepted risks), PROGRESS.md (decisions 2–8).

---

## Quality checklist

- [x] Every risk has an R-nn ID, likelihood, impact, an owner (a person) and a mitigation.
- [x] Every assumption has an A-nn ID and states how and when it will be validated.
- [x] Every High-impact risk (R-01, R-02, R-03, R-04, R-05, R-06, R-08, R-09, R-11) links to the feature, card or NFR it threatens.
- [x] Status is "open" for all items (none closed yet); maintenance log records the initial adds.
- [x] Every entry carries a provenance tag.

---

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | Initial risk and assumption register inferred from Baseline documents; all items proposed or inferred |
