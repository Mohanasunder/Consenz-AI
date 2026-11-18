---
id: progress
title: Progress log — Baseline
phase: baseline
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D1, D2]
mode: reconstruct
---

# Progress log — Baseline (Consenz AI)

**Purpose:** Working map for the Baseline reconstruction. Records what has been produced, decisions with reasons, open questions, and dependencies between IDs.

## 1. Produced items

| ID | Kind | Document and section | Status | Last change | By (agent) |
|---|---|---|---|---|---|
| D10 | Architecture | `docs/baseline/D10-architecture.md` | drafted | 2026-11-18 | Design (instance 1) |
| D11 | ADRs (best-effort) | `docs/baseline/D11-adrs.md` | drafted | 2026-11-18 | Design (instance 1) |
| D12 | Data model | `docs/baseline/D12-data-model.md` | drafted | 2026-11-18 | Design (instance 1) |
| D13 | Contracts — provider side | `docs/baseline/D13-contracts-provider.md` | drafted | 2026-11-18 | Design (instance 1) |
| D16 | Test strategy as-is | `docs/baseline/D16-test-strategy.md` | drafted | 2026-11-18 | Design (instance 1) |
| D17 | Agent charter (product + backend section) | `CLAUDE.md` | drafted | 2026-11-18 | Design (instance 1) |
| GAP | Gap report | `docs/baseline/GAP-REPORT.md` | drafted | 2026-11-18 | Design (instance 1) |
| SUMMARY | Baseline summary | `docs/baseline/SUMMARY.md` | drafted | 2026-11-18 | Design (instance 1) |

### 1b. Cards and lanes (Build & Verify only)

n/a

## 2. Decisions and reasons

| # | Decision | Reason | Alternatives rejected | IDs affected | Provenance |
|---|---|---|---|---|---|
| 1 | Backend is a FastAPI Python application, running as a single process on port 8012 | Read from app.py and configuration | Microservices decomposition | D10, D17 | [inferred: aplx-py-project-genie/app.py:191] |
| 2 | All routes defined in a single `app.py` file, supplemented by sub-routers in `routers/` and service sub-modules | Consistent with cursor rule [stated: aplx-py-project-genie/.cursor/rules/fastapi.mdc] | Separate route files per domain | D10, D13 | [inferred: aplx-py-project-genie/app.py:1; aplx-py-project-genie/.cursor/rules/fastapi.mdc:4] |
| 3 | Database access via raw SQL through `Database.execute_query()` pool helper; all logic in PostgreSQL functions in `genie` schema | Consistent cursor rule; no ORM | SQLAlchemy/ORM | D12, D13 | [inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4] |
| 4 | Authentication via OTP email → JWT Bearer token; get_current_user dependency on all protected endpoints | Consistent with security rule | Session-based auth | D10, D17 | [inferred: aplx-py-project-genie/utils.py:23-25; aplx-py-project-genie/testsprite_tests/auth_helper.py:34] |
| 5 | Logging via ApiLogger with JSON structured format, daily-rotating files | Cursor rule mandates ApiLogger | Standard Python logging | D17 | [inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:3; aplx-py-project-genie/api_logger.py:56] |
| 6 | Instance 2 (frontend) will produce D13 consumer side; this instance covers only backend/provider side | Brief instruction | Single-pass | D13 | [stated: task brief] |
| 7 | Person answers: credential files will be rotated before Baseline code is used in build; skip config files in reconstruction | Person's answer OQ-5 | Reading live secrets | D10, D17 | [stated: task brief OQ-5] |

## 3. Open questions

| # | Question | Blocks (IDs) | Who should answer | Raised on | Status |
|---|---|---|---|---|---|
| 1 | What is the production deployment topology (bare metal, Docker, Kubernetes, PaaS)? | D10 §Deployment view | Delivery lead / platform owner | 2026-11-18 | open |
| 2 | Is there a CI pipeline today? No CI config was found in the backend repository. | D16 §Existing CI | Delivery lead | 2026-11-18 | open |
| 3 | What are the target unit coverage thresholds, if any? | D16, D17 | Architect | 2026-11-18 | open |
| 4 | What are the production NFR targets (p95 response time, availability, data retention)? | D10, D12 | Product owner / architect | 2026-11-18 | open |
| 5 | Who are the named approvers at the Baseline gate? | D17 Approval | Delivery lead | 2026-11-18 | open |
| 6 | Is LightRAG a separate PostgreSQL database on the same server, or a different host? | D10, D12 | Platform owner | 2026-11-18 | open |
| 7 | What is the purpose and consumer of the IRIS AI proxy? Is IRIS an external service? | D13, GAP | Architect | 2026-11-18 | open |

## 4. Dependencies between IDs

| ID | Depends on | Kind of dependency |
|---|---|---|
| D10 | aplx-py-project-genie/app.py, routers/, services/, database/db.py, requirements.txt | reconstructed from |
| D11 | D10 (decisions observed in code) | evidence for |
| D12 | database/migrations/, database/functions/, schemas.py | reconstructed from |
| D13 | app.py (routes), schemas.py, routers/ | reconstructed from |
| D16 | tests/, testsprite_tests/, database/test_functions/ | reconstructed from |
| D17 | .cursor/rules/*.mdc, app.py conventions, D10, D16 | derived from |
| GAP | D10, D11, D12, D13, D16, D17 (union of gap lists) | unites |
| SUMMARY | all above | summarises |

## 5. Change notes

### Instance 2 (frontend) — 2026-11-18

**What was produced:**

| ID | Kind | Document | Status |
|---|---|---|---|
| D13-consumer | Contracts — consumer side | `docs/baseline/D13-contracts-consumer.md` | drafted |
| D17-frontend | Agent charter — frontend section | `CLAUDE.md` (appended) | drafted |
| GAP update | Frontend gaps §12 | `docs/baseline/GAP-REPORT.md` (appended) | drafted |
| SUMMARY update | Status paragraph | `docs/baseline/SUMMARY.md` | updated |

**Key findings:**

1. Frontend base URL from `VITE_API_BASE_URL` env var; shared Axios instance with Bearer token injection from `localStorage.auth_token`.
2. Contract mismatch: frontend calls POST `/validate-email` (CT-02 is POST `/send-otp`).
3. 10 consumer-only endpoints not in CT-01 to CT-41: `/ai-agents`, four `/n8n-proxy/*` paths, `/ai-workbench/export-job`, `/ai-generation/history`, two `/repositories/classify/*` paths.
4. Five legacy stub service files (`api.ts`, `databaseApi.ts`, `attachmentApi.ts`, `documentApi.ts`, partial `workshopApi.ts`/`sessionApi.ts`) use hardcoded non-backend URLs; not wired to FastAPI.
5. CT-25 (CALM Alerts), CT-37 (AI Charts), CT-38 (Analytics/token-usage): no consumer service calls found.
6. No CI, no frontend test framework beyond unit Jest, no data-testid convention — all Adoption Task 0 items.

**Decisions:**
- Reconstruct mode only; no scope widened; all statements cited.
- Legacy stubs classified as not wired to backend; Adoption Task 0 to retire or migrate.

**Open questions added:**
- OQ-FE-1: Is CT-02 `/send-otp` or `/validate-email`? Architect to confirm.
- OQ-FE-2: Are `/n8n-proxy/*`, `/ai-agents`, `/ai-workbench/*`, `/ai-generation/history` to be added to D13 provider side? Architect to confirm at Design & Guardrail gate.

## Gap list

| Section or item | What is missing | Where it might be found |
|---|---|---|
| Production deployment topology | No infrastructure config files in repo | Platform team / delivery lead |
| CI configuration | No .github/workflows or equivalent | Delivery lead |
| consenz_config.ini content | Excluded per ACC-08 security rule | Delivery lead (after rotation) |
| LightRAG database topology | Only pool code found, no connection params | Platform owner |
| IRIS service description | Only proxy code found | Architect |

## Traceability

- Links up to: D1 (estate survey), D2 (Baseline plan), product source code
- Links down to: D10–D13, D16, D17, GAP-REPORT, SUMMARY, D3-feature-inventory

---

Discovery agent (Baseline) — D3 feature inventory written — 2026-11-18
