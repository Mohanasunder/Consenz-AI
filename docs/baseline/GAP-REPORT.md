---
id: gap-report
title: Baseline gap report — Consenz AI
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10, D11, D12, D13, D16, D17]
mode: reconstruct
---

# Baseline gap report: Consenz AI

**Purpose:** Union of the gap lists of all reconstructed documents, plus what the code cannot tell us. Presented at the Baseline gate together with `docs/baseline/REVIEW.md`.

Provenance: every finding ends with `[inferred: <file:line>]` or `[stated: <source>]`. Split layout: citations start with repository folder.

---

## 0. Baseline plan followed

| Item | Planned | Actual |
|---|---|---|
| Scope | Whole product, backend (Instance 1) | Backend (`aplx-py-project-genie/`); frontend by Instance 2 |
| Agents and modes | Reconstruct; Ingest for existing documents | Design agent Instance 1; Reconstruct mode |
| Reconstruction order | charter, architecture, data model, contracts, feature inventory, test strategy | As planned: D17 → D10 → D11 → D12 → D13 → D16 |
| Interviews | None planned | None held |
| Time box | 2026-11-18 | 2026-11-18 |

---

## 1. Reconstructed documents and their status

| ID | Document | Path | Reliability | Statements | Of which cited | Gap list items | Header status |
|---|---|---|---|---|---|---|---|
| D17 | Agent charter (conventions, commands) | `CLAUDE.md` | High | ~80 | ~80 | 5 | baseline |
| D10 | Architecture | `docs/baseline/D10-architecture.md` | High for components/integrations; deployment view gap | ~60 | ~60 | 9 | baseline |
| D11 | ADRs (best-effort) | `docs/baseline/D11-adrs.md` | Low (rationale proposed) | ~30 | ~30 | 3 | baseline |
| D12 | Data model | `docs/baseline/D12-data-model.md` | Medium (DDL not in repo) | ~50 | ~50 | 5 | baseline |
| D13-p | Contracts (provider side) | `docs/baseline/D13-contracts-provider.md` | High for route list; spec detail gap | ~60 | ~60 | 7 | baseline |
| D16 | Test strategy as-is | `docs/baseline/D16-test-strategy.md` | High | ~50 | ~50 | 5 | baseline |
| D3 | Product feature inventory | `docs/baseline/D3-feature-inventory.md` | Medium (inferred from routes/pages) | ~100 | ~100 | 9 | baseline |
| D13-c | API contracts (consumer side) | `docs/baseline/D13-contracts-consumer.md` | High for endpoint list; mismatch gap | ~50 | ~50 | 12 (2 mismatches + 10 consumer-only) | baseline |

---

## 2. Union of gap lists

| # | Source | Section or item missing | Why not available | Who can answer | Blocks first increment? |
|---|---|---|---|---|---|
| 1 | D10 | Production deployment topology | No Dockerfile, docker-compose, Kubernetes manifest or CI workflow in backend repository | Platform team | yes |
| 2 | D10 | CI pipeline | No `.github/workflows` or equivalent found in backend repository | Delivery lead | yes |
| 3 | D10 | Staging environment | Not evidenced in source code | Delivery lead | yes |
| 4 | D10 | NFR targets (p95, availability) | No D8 document; not visible in code | Product owner / architect | no (first Design & Guardrail gate) |
| 5 | D10 | IRIS service description | Only proxy code found; external endpoint not in code | Architect | no |
| 6 | D10 | AURA service description | Only client code found | Architect | no |
| 7 | D11 | ADR rationale and decided-on dates | Not in code or accessible commit history in this session | Original developers | no |
| 8 | D12 | Full DDL for all tables | CREATE TABLE not in migration files found; only migration index SQL | DBA / platform owner | no |
| 9 | D12 | LightRAG database schema | Only pool code found; no schema SQL | Platform owner | no |
| 10 | D12 | Foreign key constraints | Not in migration SQL found | DBA | no |
| 11 | D12 | Data volumes and retention rules | Not in code | Compliance / platform team | no |
| 12 | D13 | Machine-readable OpenAPI spec file | Auto-generated only; no committed openapi.yaml | Developer | no |
| 13 | D13 | Consumer-side analysis | Pending Instance 2 (frontend analysis) | Instance 2 | yes |
| 14 | D13 | Versioning and backward-compatibility policy | Not documented | Architect | no |
| 15 | D13 | IRIS and N8N API specs | Only client/proxy code found | Architect | no |
| 16 | D16 | Unit coverage rule | No coverage threshold defined anywhere | Architect / delivery lead | yes |
| 17 | D16 | CI configuration | No CI config in backend repository | Delivery lead | yes |
| 18 | D16 | Nightly job schedule | Not configured | Adoption Task 0 | no |
| 19 | D17 | Unit coverage rule (verbatim, for Definition of done) | Depends on gap 16 | Same as gap 16 | yes |
| 20 | D17 | D15 security controls reference | D15 not produced in Baseline | First Design & Guardrail gate | no |

---

## 3. Areas to characterize

Adoption Task 0 must write characterization tests for the following areas before any card changes them.

| # | Area | Current behavior | Evidence | Existing test coverage | Likely touched by | Suggested owner |
|---|---|---|---|---|---|---|
| 1 | OTP authentication flow (send-otp, validate-otp) | Email OTP, 10-min expiry, JWT return | [inferred: aplx-py-project-genie/database/functions/user/validate_otp.sql:1] | Partial (TestSprite TC000) | Auth changes | Adoption Task 0 |
| 2 | Lookup CRUD (CT-03, CT-04) | GET by type, GET all, POST, PUT | [inferred: aplx-py-project-genie/app.py:279-835] | Partial (TestSprite TC001, TC005–TC008) | Lookup changes | Adoption Task 0 |
| 3 | File upload (temp and permanent) | Temp session + permanent path; uploads/{project_id}/{item_id}/{type}/ | [inferred: aplx-py-project-genie/app.py:391-651] | Partial (TestSprite TC002–TC004) | File mgmt changes | Adoption Task 0 |
| 4 | Project CRUD | Create/read/update/delete projects | [inferred: aplx-py-project-genie/services/project.py] | None found | Any project feature | Adoption Task 0 |
| 5 | Project plan item CRUD | Plan item lifecycle | [inferred: aplx-py-project-genie/app.py:9144] | None found | Plan changes | Adoption Task 0 |
| 6 | RBAC (authorize_user_action) | Super admin bypass; role + privilege checks | [inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1] | Partial (SQL test functions) | Auth/role changes | Adoption Task 0 |
| 7 | Workflow template CRUD | Workflow definition: nodes + connections | [inferred: aplx-py-project-genie/schemas.py:313-347] | None found | Workflow changes | Adoption Task 0 |
| 8 | Form template CRUD and versioning | Draft/Published/Archived lifecycle; form_template_versions | [inferred: aplx-py-project-genie/services/form_template.py] | None found | Form changes | Adoption Task 0 |
| 9 | Workflow agent step execution | Agent node vs people node; validate_definition | [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py:1] | Partial (unit tests) | Workflow agent changes | Adoption Task 0 |
| 10 | IRIS proxy forwarding | Proxy request to IRIS; binary/JSON response | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py:1] | None found | AI feature changes | Adoption Task 0 or later card |
| 11 | Teams meeting scheduling and transcript webhook | Schedule meeting via MS Graph; validate clientState; background transcript download | [inferred: aplx-py-project-genie/app.py:14257-14364] | None found | Teams feature changes | Later card |
| 12 | Delivery output lifecycle | run → running → completed/failed; publish; retry | [inferred: aplx-py-project-genie/app.py:13500-13699] | None found | AI delivery changes | Later card |

---

## 4. Legacy tests to classify

| Test file or suite | Count | What it exercises | Proposed class | Reason | CI status today |
|---|---|---|---|---|---|
| `aplx-py-project-genie/tests/test_workflow_agent_steps.py` | ~10 tests | Workflow agent step definitions; mocks DB | unit | No DB; uses unittest.mock; pure logic tests | Unknown (no CI) |
| `aplx-py-project-genie/tests/test_ams_period_metrics.py` | unknown | AMS period metrics | characterization or unit — human review needed | May exercise DB; scope unclear without reading file | Unknown |
| `aplx-py-project-genie/tests/test_ams_summary_agent.py` | unknown | AMS summary agent | characterization or unit — human review needed | May exercise AI agent; scope unclear | Unknown |
| `aplx-py-project-genie/tests/test_dashboard_v2_pdf.py` | unknown | Dashboard V2 PDF generation | characterization or unit — human review needed | May exercise file generation; scope unclear | Unknown |
| `aplx-py-project-genie/testsprite_tests/TC000-TC008_*.py` | 9 files | Auth and lookup CRUD API endpoints (live server) | acceptance (reclassify) | API-level tests against localhost:8012; require live DB | Unknown (no CI; manual only) |
| `aplx-py-project-genie/database/test_functions/*.sql` | 7 SQL files | RBAC authorization functions | characterization (plpgsql logic) | Test RBAC SQL functions; no test runner | Unknown |

---

## 5. Business rules outside the code

| # | Rule or decision | Where it lives | Mechanism in code | Evidence | Who to interview | Features affected |
|---|---|---|---|---|---|---|
| 1 | OTP expiry time | `consenz_config.ini` or DB | `v_otp_expiry_minutes` parameter defaulting to 10 | [inferred: aplx-py-project-genie/database/functions/user/validate_otp.sql:29] | Platform owner | Auth |
| 2 | CORS allowed origins for production | `consenz_config.ini` or deployment config | Allow-origins array in app.py middleware; production `allow_origins=["*"]` is commented out | [inferred: aplx-py-project-genie/app.py:195-207] | Architect | All frontend calls |
| 3 | IRIS API endpoint and authentication | `consenz_config.ini` | IrisAIProxyService reads from config | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py] | Architect | AI features |
| 4 | N8N endpoint and authentication | `consenz_config.ini` | N8NProxyService reads from config | [inferred: aplx-py-project-genie/services/n8n_proxy.py] | Architect | AI delivery |
| 5 | Teams Graph app credentials and webhook client state | `consenz_config.ini` sections TEAMS_* | get_webhook_config() reads from config | [inferred: aplx-py-project-genie/app.py:14301-14305] | Platform owner | Teams integration |
| 6 | External dashboards enabled flag | `consenz_config.ini [NOVA] EXTERNAL_DASHBOARDS_ENABLED` | Boolean flag in nova routes | [inferred: aplx-py-project-genie/services/nova/routes.py:36] | Product owner | Nova dashboard |
| 7 | Plexus users API URL | Lookup table PLEXUS_USERS (display_value) | `SyncPlexusUsersRequest` schema doc | [inferred: aplx-py-project-genie/schemas.py:258] | Platform owner | User sync |

---

## 6. Undocumented integrations

| # | Integration | Found in | Protocol / contract | Credentials needed | Owner known? | Evidence |
|---|---|---|---|---|---|---|
| 1 | IRIS AI Service (outbound) | `services/iris_ai_proxy.py` | HTTP REST or multipart; API and endpoint from config | IRIS API key/token from consenz_config.ini | unknown | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py:1] |
| 2 | N8N Document Generation (outbound) | `services/n8n_proxy.py` | HTTP REST JSON | N8N endpoint + auth from config | unknown | [inferred: aplx-py-project-genie/services/n8n_proxy.py:1] |
| 3 | AURA Agent (outbound) | `services/aura_agent_client.py` | HTTP REST | AURA credentials from config | unknown | [inferred: aplx-py-project-genie/services/aura_agent_client.py:1] |
| 4 | LibreChat (outbound) | `schemas.py:254 librechat_enabled field` | unknown | unknown | unknown | [inferred: aplx-py-project-genie/schemas.py:254] |
| 5 | Microsoft Teams / SharePoint (outbound + inbound webhook) | `services/teams_meeting_service.py`, `services/sharepoint_service.py`, `services/teams_transcript_service.py` | MSAL / MS Graph API | TEAMS_* credentials from config | yes (Applexus) | [inferred: aplx-py-project-genie/app.py:14257-14364] |

---

## 7. Contracts without a known consumer

Provider-side contracts with no confirmed consumer found (pending Instance 2 analysis).

| CT-nn | Contract | Exposed at | Searched in | Evidence | Proposed action |
|---|---|---|---|---|---|
| CT-39 | Py Agent | `/py-agent/*` | backend only | [inferred: aplx-py-project-genie/routers/py_agent_router.py] | confirm consumer via Instance 2 |
| CT-27 | SAP Notes search and sync | `/sap-notes/*` | backend only | [inferred: aplx-py-project-genie/routers/sap_notes_router.py] | confirm consumer via Instance 2 |
| CT-26 | Knowledge ingestion and search | `/knowledge/*`, `/kb-search/*` | backend only | [inferred: aplx-py-project-genie/routers/knowledge_router.py] | confirm consumer via Instance 2 |
| CT-33 | Teams transcript webhook | `GET/POST /graph/transcript-notifications` | backend only; consumer is Microsoft Graph | [inferred: aplx-py-project-genie/app.py:14265-14364] | keep existing; consumer = MS Graph (inbound) |

---

## 7a. Contract mismatches between repositories

Consolidated view of all mismatches between D13-contracts-provider.md and D13-contracts-consumer.md. Cross-reference: §12a catalogues the same mismatches with file evidence. §7a is the authoritative consolidated view.

| Mismatch type | CT-nn | Provider endpoint | Consumer endpoint | Feature | Evidence | Status |
|---|---|---|---|---|---|---|
| Path mismatch | CT-02 | POST `/send-otp` | POST `/validate-email` | F-001 | `[inferred: aplx-react-project-genie/src/services/authApi.ts:69]` | open — confirm live path with backend developer |
| Routing divergence | CT-30 | `/workflow-agent/*` sub-router | `/projects/plan-items/{pid}/{lid}/agent-steps/{sid}*` | F-034 | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:157]` | open — confirm whether same sub-router or distinct endpoints |
| Consumer-only | CT-?? | — | GET `/ai-agents` | F-036 | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:147]` | open — add provider CT entry at Design & Guardrail |
| Consumer-only | CT-?? | — | POST `/n8n-proxy/generic-agent` | F-026 | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:235]` | open — add provider CT entries for N8N proxy |
| Consumer-only | CT-?? | — | GET `/n8n-proxy/job-stream/{jobId}` (SSE) | F-026 | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:266]` | open — add provider CT entry |
| Consumer-only | CT-?? | — | POST `/n8n-proxy/export-markdown` | F-026 | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:159]` | open — add provider CT entry |
| Consumer-only | CT-?? | — | PATCH `/n8n-proxy/migrate-form-session` | F-026 | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:523]` | open — add provider CT entry |
| Consumer-only | CT-?? | — | POST `/ai-workbench/export-job` | F-027 | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349]` | open — add provider CT entry |
| Consumer-only | CT-?? | — | GET `/ai-generation/history` | F-027 | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18363]` | open — add provider CT entry |
| Consumer-only | CT-?? | — | POST `/repositories/classify/doc-classification` | F-031 | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46]` | open — add provider CT entry (extend CT-20) |
| Consumer-only | CT-?? | — | POST `/repositories/classify/copy-files` | F-031 | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:57]` | open — add provider CT entry (extend CT-20) |
| Provider-only | CT-25 | GET `/nova/calm-alerts*` | — (no consumer call found) | F-048 | `[inferred: aplx-py-project-genie/services/calm_alerts/]` | open — confirm consumer via frontend survey or additional code review |
| Provider-only | CT-37 | POST `/ai-chart*` | — (no consumer call found) | F-042 | `[inferred: aplx-py-project-genie/app.py]` | open — confirm consumer via frontend survey or additional code review |
| Provider-only | CT-38 | GET `/analytics*` | — (no consumer call found) | F-043 | `[inferred: aplx-py-project-genie/app.py]` | open — confirm consumer via frontend survey or additional code review |

---

## 8. Decisions without rationale

| # | Decision observed | Evidence | Rationale found? | Proposed ADR | Who might know |
|---|---|---|---|---|---|
| 1 | Single app.py file (~14,386 lines) for all routes | [inferred: aplx-py-project-genie/app.py:1] | none | ADR-001 (proposed) | Original developer |
| 2 | In-memory REVOKED_TOKENS set (not persisted) | [inferred: aplx-py-project-genie/utils.py:8] | none | ADR-003 (proposed) | Original developer |
| 3 | Secrets in consenz_config.ini flat file (not env vars) | [inferred: aplx-py-project-genie/config.py:11] | none | ADR-005 (proposed) | Original developer |
| 4 | LightRAG in a separate PostgreSQL database pool | [inferred: aplx-py-project-genie/database/db.py:167] | none | — | Platform owner |
| 5 | Duplicate include_router calls in app.py (lines 14083, 14085, 14371) | [inferred: aplx-py-project-genie/app.py:14083-14371] | Comment at 14367 explains: routes added after first include; workaround | n/a | Code comment |

---

## 9. Features without tests

| Feature area | Evidence of feature | Tests found | Risk if changed blind |
|---|---|---|---|
| Project management (CRUD, plan items, comments, forms) | [inferred: aplx-py-project-genie/services/project.py; aplx-py-project-genie/services/project_plan.py] | None (beyond TestSprite partial) | H |
| AI delivery (N8N generation, delivery orchestrator) | [inferred: aplx-py-project-genie/app.py:13500-13699] | None | H |
| Knowledge base (LightRAG, ingestion, search) | [inferred: aplx-py-project-genie/services/lightrag_service.py; aplx-py-project-genie/services/knowledge_ingestion_service.py] | None | H |
| Teams integration (meeting, transcript, recording) | [inferred: aplx-py-project-genie/app.py:14100-14364] | None | H |
| Nova / Cloud ALM integration | [inferred: aplx-py-project-genie/services/nova/routes.py] | None | M |
| Jira/ServiceNow/SAP ALM sync | [inferred: aplx-py-project-genie/services/integrations/] | None | M |
| Workflow agent step execution | [inferred: aplx-py-project-genie/services/workflow_agent_runner.py] | Partial unit (test_workflow_agent_steps.py) | M |
| IRIS AI proxy | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py] | None | H |
| Running Start | [inferred: aplx-py-project-genie/routers/running_start_router.py] | None | M |
| CALM Alerts | [inferred: aplx-py-project-genie/services/calm_alerts/] | None | M |

---

## 10. Missing CI, test harness and enforcement

| Capability | Present today? | Evidence | To be added in Adoption Task 0 |
|---|---|---|---|
| CI pipeline | no | [inferred by absence: no CI config found] | yes |
| Test harness: acceptance | no | [inferred by absence] | yes |
| Test harness: contract | no | [inferred by absence] | yes |
| Test harness: journey | no | [inferred by absence] | yes |
| Test harness: NFR | no | [inferred by absence] | yes |
| Test harness: characterization | no | [inferred by absence] | yes |
| Test harness: unit (beyond existing) | partial | [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py] | yes (standardize) |
| Lint | no | [inferred by absence] | yes |
| Type check | no | [inferred by absence] | yes |
| Security scanning (SAST, dependency audit) | no | [inferred by absence] | yes |
| Lock manifest and pending registry checks (.sdlc/) | no | — | yes |
| Nightly job | no | [inferred by absence] | yes |
| Integration pipeline (product repository) | no | — | yes |
| Coverage reporting | no | [inferred by absence] | yes |

---

## 11. Conflicts between documents and code

No prior architecture or design documents were found. No conflicts to record. The `.cursor/rules/` files are developer guidance documents; where they describe a convention that is not fully followed in app.py (e.g. a few HTTPException raises in delivery endpoints), the code is taken as the as-is.

| # | Topic | Rule says | Code does | Evidence | Kept in reconstructed document | Decision needed? |
|---|---|---|---|---|---|---|
| 1 | Error handling — no HTTPException | Cursor rule: "NEVER use HTTPException" | Delivery endpoints raise HTTPException in a few places | [inferred: aplx-py-project-genie/app.py:13503; aplx-py-project-genie/.cursor/rules/fastapi.mdc:51] | Code (as-is noted in D10) | yes: adopt convention or document exception |

---

## Open questions

| # | Question | Who should answer | Blocks |
|---|---|---|---|
| 1 | What is the production deployment topology? | Platform owner | Baseline gate |
| 2 | Is there a CI pipeline outside the backend repository? | Delivery lead | Baseline gate |
| 3 | What are the target unit coverage thresholds? | Architect | First Design & Guardrail gate |
| 4 | What are the production NFR targets (p95, availability, retention)? | Product owner / architect | First Design & Guardrail gate |
| 5 | Who are the named approvers at the Baseline gate? | Delivery lead | Baseline gate |
| 6 | Is LightRAG a separate PostgreSQL database on the same server? | Platform owner | Baseline gate |
| 7 | What is IRIS? Internal or external service? | Architect | Baseline gate |
| 8 | What is AURA? | Architect | Baseline gate |
| 9 | What is LibreChat? Is it still in use? | Developer | Adoption Task 0 |
| 10 | Is the full DDL available in a database dump or backup scripts? | DBA | Adoption Task 0 |
| 11 | Are the SQL test functions in `database/test_functions/` run in CI or manually? | Developer | Adoption Task 0 |

---

## Gap list (this report itself)

| Section | What is missing | Why |
|---|---|---|
| §7a contract mismatches | Completed 2026-11-18 | D13-consumer produced by Instance 2; mismatch table now in §7a |
| §3 areas to characterize — full list | Only key areas listed; full service survey needs deeper read | Time box |
| §5 business rules — full config section names | Config file excluded per ACC-08 | Security exclusion |

---

## Traceability

- Links up to: D10, D11, D12, D13, D16, D17 (gap lists from each)
- Links down to: Discover & Frame delta, Adoption Task 0 (characterization areas, legacy test classification, contract tests for CT-01–CT-41 existing unchanged), interview list for business rules, proposed ADR-001–ADR-005

---

## Quality checklist

- [x] Union of gap lists from every Baseline document
- [x] Features without tests listed
- [x] Contracts without known consumer listed
- [x] Decisions without rationale listed
- [x] Undocumented integrations listed
- [x] Missing CI and test harness listed
- [x] Areas to characterize listed
- [x] Legacy tests to classify listed
- [x] Business rules outside the code with people to interview
- [x] Conflicts between documents and code recorded (code taken as as-is)
- [x] Every statement cites evidence
- [x] §7a contract mismatches: completed 2026-11-18 (D13-consumer now available)

---

## 12. Frontend gaps (Instance 2 — aplx-react-project-genie)

Added 2026-11-18 by Design agent Instance 2.

### 12a. Contract mismatches (§7a — now complete)

| # | Type | CT-nn | Provider path | Consumer path | Evidence | Proposed action |
|---|---|---|---|---|---|---|
| 1 | Path mismatch | CT-02 | POST `/send-otp` | POST `/validate-email` | `[inferred: aplx-react-project-genie/src/services/authApi.ts:69]` | Confirm with backend developer which path is live; update CT-02 or add new CT at Design & Guardrail |
| 2 | Consumer-only | CT-?? | — | GET `/ai-agents` | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:147]` | Add provider CT entry at Design & Guardrail |
| 3 | Consumer-only | CT-?? | — | POST `/n8n-proxy/generic-agent` | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:235]` | Add provider CT entries for N8N proxy |
| 4 | Consumer-only | CT-?? | — | GET `/n8n-proxy/job-stream/{jobId}` (SSE) | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:266]` | Add provider CT entry |
| 5 | Consumer-only | CT-?? | — | POST `/n8n-proxy/export-markdown` | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:159]` | Add provider CT entry |
| 6 | Consumer-only | CT-?? | — | PATCH `/n8n-proxy/migrate-form-session` | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:523]` | Add provider CT entry |
| 7 | Consumer-only | CT-?? | — | POST `/ai-workbench/export-job` | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349]` | Add provider CT entry |
| 8 | Consumer-only | CT-?? | — | GET `/ai-generation/history` | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18363]` | Add provider CT entry |
| 9 | Consumer-only | CT-?? | — | POST `/repositories/classify/doc-classification` | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46]` | Add provider CT entry (extend CT-20) |
| 10 | Consumer-only | CT-?? | — | POST `/repositories/classify/copy-files` | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:57]` | Add provider CT entry (extend CT-20) |
| 11 | Routing divergence | CT-30 | `/workflow-agent/*` sub-router | `/projects/plan-items/{pid}/{lid}/agent-steps/{sid}*` | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:157]` | Confirm whether these are the same sub-router or distinct endpoints |

### 12b. Frontend-specific structural gaps

| # | Item | Evidence | Who can answer | Blocks |
|---|---|---|---|---|
| 21 | No CI pipeline in frontend repository | No `.github/workflows/` found in `aplx-react-project-genie/` | Delivery lead | Adoption Task 0 |
| 22 | No package-lock.json or lockfile | Only `package.json`; `node_modules` present | Developer | Adoption Task 0 |
| 23 | No `data-testid` naming convention defined | No `data-testid` attributes found in surveyed components | Architect / frontend lead | First Design & Guardrail gate |
| 24 | No test framework for acceptance/contract/journey tests | Jest 29 configured for unit tests only; no playwright.config or cypress.config found | Developer | Adoption Task 0 |
| 25 | Legacy stub service files not wired to backend | `api.ts`, `databaseApi.ts`, `attachmentApi.ts`, `documentApi.ts` use hardcoded `/api` or `/api/v1` with raw `fetch` — not the FastAPI backend path | Developer | Adoption Task 0 |
| 26 | VITE_IRIS_AI_URL and VITE_IRIS_AI_API_KEY in env | Frontend holds an IRIS API key directly in `.env.production`; production value not read per ACC-08 but its presence is a risk | Architect / security | First Design & Guardrail gate |
| 27 | Frontend unit coverage rule undefined | No coverage threshold set in jest.config.cjs | Architect | First Design & Guardrail gate |
| 28 | VITE_LIBRECHAT_URL in env example | LibreChat widget URL present in env — same open question as backend (OQ-9: is LibreChat still used?) | Developer | Adoption Task 0 |
| 29 | Frontend D15 security controls | D15 not produced in Baseline; frontend CORS origin, CSP, auth storage risks not documented | First Design & Guardrail gate | no |
| 30 | CT-25, CT-37, CT-38 consumer calls not found in services | Only service files surveyed; calls may exist in component-level code | Developer | Adoption Task 0 |

---

## 13. D3 feature inventory — additional gaps

New gaps surfaced by the Discovery agent (D3) that are not already covered in §12. D13 mismatch and consumer-only endpoint items are covered in §12a and are not repeated here.

| # | Item | Evidence | Who can answer | Blocks |
|---|---|---|---|---|
| 31 | AURA agent feature surface undefined | `aplx-py-project-genie/services/aura_agent_client.py` imported in app.py but no dedicated route found in CT-01–CT-41; which features depend on it is unknown | Architect | First Design & Guardrail gate |
| 32 | LibreChat integration status | `librechat_enabled` field in schemas; `VITE_LIBRECHAT_URL` in frontend env example; no backend routes found — may be active, dead code, or future | Developer | Adoption Task 0 |
| 33 | Feature flags not catalogued | Only `EXTERNAL_DASHBOARDS_ENABLED` env flag found; no other feature flags identified in code scan | Developer | Adoption Task 0 |
| 34 | Workshop and session management backend unknown | `src/services/workshopApi.ts` and `sessionApi.ts` call hardcoded `/api/workshops` and `/api/sessions` with raw `fetch`; no corresponding FastAPI routes found — may be a separate legacy service | Architect / platform owner | Adoption Task 0 |

---

## Baseline gate record

| Item confirmed or corrected by the human | Decision | By | On |
|---|---|---|---|
| D17 charter (CLAUDE.md) | confirmed | Ganesan Mohanasundaram | 2026-11-30 |
| D3 feature inventory | confirmed | Ganesan Mohanasundaram | 2026-11-30 |
| This gap report | confirmed | Ganesan Mohanasundaram | 2026-11-30 |
| Reviewer agent citation sample (`docs/baseline/REVIEW.md`) | confirmed | Ganesan Mohanasundaram | 2026-11-30 |
