---
id: D5
title: Product build plan — Consenz AI
phase: 1
status: approved
version: 1.0
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [docs/01-discover/product-brief.md, docs/01-discover/risk-register.md, docs/baseline/D3-feature-inventory.md, docs/baseline/GAP-REPORT.md]
mode: create
produced_by: discovery
produced_on: 2026-11-30
---

# D5 — Product build plan: Consenz AI

**Purpose:** The single source for release scope: which features, at what depth and MoSCoW priority, make up the MVP and each release after it, with the success criteria that decide what happens next.

**Context:** Consenz AI is an existing product (74 features built as of Baseline 2026-11-18). This build plan applies the AI-Enabled SDLC to new and partial features incrementally. All 74 features are carried in the release membership table (§4) so agents do not rebuild them. The MVP is the first SDLC-method release on this existing product; it is not a first-ever launch.

**Provenance legend:** `[stated: <source>]`, `[proposed]`, `[inferred: <citation>]`. Nothing is `[confirmed]` until a person approves it.

---

## 1. Plan status per release (required)

| Release | Plan status | Set at (gate) | Confirmed on | D35 entry | Current state |
|---|---|---|---|---|---|
| MVP | provisional | Discover & Frame gate | | | planned |
| R2 | provisional | Discover & Frame gate | | | planned |
| Backlog | provisional | Discover & Frame gate | | | planned |

---

## 2. MVP goal (required)

- The MVP proves that the AI-Enabled SDLC process works for Consenz AI by completing the AI Agent workflow contracts gap (F-026 and F-027), fixing the OTP authentication contract mismatch (F-001), and establishing the CI pipeline and test infrastructure needed to build safely on this existing product. `[stated: task brief — "focused slice … apply the SDLC to new features incrementally"]`
- Hypothesis it tests: **A-01** — that the N8N document-generation service is reliable enough to close the 4 missing N8N proxy contracts and pass acceptance tests for the generic AI agent end-to-end workflow. `[proposed]`
- **Challenge for the product owner:** `[proposed]` The MVP contains no genuinely new Business capability for end users; its value is correctness and safety (closing contract gaps, establishing tests). If the product owner's priority is adding a user-visible capability, the MVP scope should be revised to include one of the R2 features (for example, the CALM Alerts frontend F-048 or the AI-Driven Dashboard V2 F-040). Without that, the MVP's direct business value is "the platform is safer to change" rather than "users get something new." Please confirm or revise the MVP goal. `[proposed]`

---

## 3. MVP feature set with minimum depth (required)

Every feature in the MVP, with the minimum depth that counts as shipped.

| F-ID | Feature | Type | Minimum depth for MVP (what is in, what is out) | MoSCoW | Existing? | Provenance |
|---|---|---|---|---|---|---|
| F-001 | OTP Authentication (CT-02 fix) | Business | In: confirm and document the live OTP endpoint path; update the provider contract (CT-02) and consumer contract to agree; write one acceptance test (TC-001.1) covering the happy path (request OTP → receive token). Out: no changes to OTP business logic, no new auth methods, no password authentication. | Must | yes | `[inferred: docs/baseline/GAP-REPORT.md §7a CT-02 path mismatch]` |
| F-026 | Generic AI Agent (N8N-powered) — complete | Business | In: define and document 4 missing N8N proxy contracts as new CT entries (POST `/n8n-proxy/generic-agent`, GET `/n8n-proxy/job-stream/{jobId}` SSE, POST `/n8n-proxy/export-markdown`, PATCH `/n8n-proxy/migrate-form-session`); write characterization tests for existing behavior; write acceptance tests for the happy-path generic-agent launch and job-status stream (TC-026.1 to TC-026.3). Out: no changes to N8N integration logic, no new agent types, no batch job processing, no retry-on-failure UI beyond the existing auto-retry scheduler. | Must | yes (Partial) | `[inferred: docs/baseline/GAP-REPORT.md §7a; aplx-react-project-genie/src/services/genericAgentApi.ts:235]` |
| F-027 | AI Workbench Export to Repository — complete | Business | In: define and document 2 missing AI workbench contracts as new CT entries (POST `/ai-workbench/export-job`, GET `/ai-generation/history`); write characterization tests for existing behavior; write acceptance tests for the export-job happy path (TC-027.1 to TC-027.2). Out: no changes to export logic, no new export formats, no batch exports, no history filtering UI. | Must | yes (Partial) | `[inferred: docs/baseline/GAP-REPORT.md §7a; aplx-react-project-genie/src/services/aiAgentApi.ts:18349,18363]` |
| F-031 | Document AI Classification — complete | Business | In: define and document 2 missing repository classification contracts as new CT entries (POST `/repositories/classify/doc-classification`, POST `/repositories/classify/copy-files`); write acceptance tests for the classification happy path (TC-031.1). Out: no changes to classification logic, no new classification model types, no bulk classification UI. | Should | yes (Partial) | `[inferred: docs/baseline/GAP-REPORT.md §7a; aplx-react-project-genie/src/services/projectRepositoryApi.ts:46-60]` |

**Prerequisite (not a feature card, but blocks all MVP cards):** Adoption Task 0 — set up the CI pipeline, characterization tests for the 12 areas in GAP-REPORT §3, and the test harnesses (acceptance, contract, journey, NFR, characterization) in both repositories. This must complete and be accepted before any MVP feature card begins. See DEP-01 in §7.

---

## 4. Release membership and MoSCoW per feature (required)

The complete feature list from D3 with each feature's release and priority. A story's MoSCoW (set in D6) cannot exceed its feature's priority here. Features marked "existing / Won't" are already built and have no planned changes in this release cycle; "Won't" here means no code change is planned, not that the feature is removed.

**Key for Release column:**
- **MVP** — targeted in the first SDLC-method release
- **R2** — targeted in the second release
- **backlog** — deferred indefinitely; retirement or migration decision pending
- **existing** — Active feature, no planned changes in any release; already serves users

### Group 1 — Authentication & User Management

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-001 | OTP Authentication | Business | MVP | Must | CT-02 path mismatch is a correctness issue affecting all users; fix is small and high value | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| F-002 | User Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §1]` |
| F-003 | Role-Based Access Control | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §1]` |

### Group 2 — Project Management

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-004 | Project CRUD & Lifecycle | Business | existing | Won't | Active core feature; no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-005 | Project Plan Item Management | Business | existing | Won't | Active core feature; no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-006 | Comments on Plan Items | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-007 | Kanban Board View | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-008 | Gantt Chart View | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-009 | Project Settings (SLA, Statuses, Triage, Groups) | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-010 | Project-Scoped Dashboard | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-011 | Delivery Activity View (AMS/Ticket) | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-012 | Task Attributes Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |
| F-013 | Customer Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §2]` |

### Group 3 — Template Management

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-014 | Deliverable Templates | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-015 | Task Group Templates | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-016 | Workflow Templates | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-017 | Form Templates | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-018 | Project Templates | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-019 | Plan Item Form Designer | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-020 | Workshop Templates (Legacy stub) | Business | backlog | Won't | Legacy stub; not connected to FastAPI backend; retirement vs. migration decision deferred to product owner | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §3]` |
| F-021 | Session Templates (Legacy stub) | Business | backlog | Won't | Legacy stub; partly disconnected; retirement vs. migration decision deferred to product owner | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §3]` |

### Group 4 — AI-Assisted Delivery

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-022 | AI Delivery Output Lifecycle | Business | existing | Won't | Active, no changes planned for MVP; benefits from N8N contract fix in F-026 | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| F-023 | AI Agent Skills Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| F-024 | Deliverable Document Generation | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| F-025 | AI Task Agent (IRIS-powered) | Business | existing | Won't | Active, no changes planned for MVP; IRIS SLA to be confirmed at Design & Guardrail | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| F-026 | Generic AI Agent (N8N-powered) | Business | MVP | Must | Partial; 4 missing N8N proxy contracts; closes the riskiest AI workflow gap; tests A-01 | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| F-027 | AI Workbench Export to Repository | Business | MVP | Must | Partial; 2 missing AI workbench contracts; completes the AI agent → export workflow with F-026 | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| F-028 | Document Summarization | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |
| F-029 | Business Process Runtime | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §4]` |

### Group 5 — Document & Repository Management

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-030 | Project Repository Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §5]` |
| F-031 | Document AI Classification | Business | MVP | Should | Partial; 2 missing repository classification contracts; extends the AI document workflow started by F-026 and F-027 | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| F-032 | Runbook Generation & Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §5]` |

### Group 6 — Workflow Automation

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-033 | Workflow Agent Step Execution | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §6]` |
| F-034 | Teams Meeting Scheduling | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §6]` |
| F-035 | Teams Transcript Webhook Processing | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §6]` |
| F-036 | AI Agent Registry (Workflow Designer) | Business | existing | Won't | Active (consumer-only endpoint confirmed in Baseline); no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §6]` |

### Group 7 — Nova Analytics & Dashboards

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-037 | System Landscape Monitoring (Nova / Cloud ALM) | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-038 | Grafana Dashboard Embedding | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-039 | External Dashboard Embedding | Business | R2 | Should | Partial (feature-flagged); enable and test once MVP infrastructure is in place | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-040 | AI-Driven Dashboard V2 | Business | R2 | Should | Partial (routing unconfirmed); confirm backend wiring and add acceptance tests in R2 | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-041 | Custom Project Dashboard Builder | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-042 | AI Chart Generation | Business | R2 | Could | Partial (no frontend service call); add frontend integration in R2 | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §7]` |
| F-043 | Analytics & Token Usage Tracking | Business | R2 | Could | Partial (no frontend service call); add frontend integration in R2 | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §7]` |

### Group 8 — Third-Party Integrations

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-044 | Jira Integration | Enabler | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §8]` |
| F-045 | ServiceNow Integration | Enabler | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §8]` |
| F-046 | SAP Cloud ALM Integration | Enabler | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §8]` |
| F-047 | Microsoft SharePoint Integration | Enabler | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §8]` |
| F-048 | CALM Alerts | Business | R2 | Should | Partial (no frontend views); add frontend CALM Alerts management UI in R2; backend is ready | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §8]` |
| F-049 | Plexus Users Sync | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §8]` |

### Group 9 — Knowledge Base

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-050 | Knowledge Base Ingestion | Business | existing | Won't | Active, no changes planned; LightRAG schema documentation (DEP-03) needed before characterization testing | `[inferred: docs/baseline/D3-feature-inventory.md §9]` |
| F-051 | KB Search (LightRAG-powered) | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §9]` |
| F-052 | SAP Notes Search | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §9]` |
| F-053 | Legacy Global Search | Business | R2 | Won't | Deprecated page; retire (remove from navigation) in R2 to avoid user confusion; no new functionality | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §9]` |

### Group 10 — Running Start / Accelerators

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-054 | Running Start Methodology Import | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §10]` |

### Group 11 — Administration & Master Data

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-055 | Lookup Data Management | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-056 | Global Project Status Configuration | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-057 | Relationship Catalog | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-058 | Scope Items Management | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-059 | AMS Period Reports | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-060 | Project Template Manager (Template-Apply UI) | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-061 | Python Agent | Business | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-062 | IRIS AI Proxy | Enabler | existing | Won't | Active, no changes planned; R-08 (IRIS SLA) tracked separately | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |
| F-063 | N8N Document Generation Proxy | Enabler | existing | Won't | Active; benefits from F-026 contract completion; no logic changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §11]` |

### Group 12 — System Features

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-064 | JWT Auth Enforcement | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-065 | Temporary & Permanent File Upload | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-066 | Background Schedulers | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-067 | Integration Ticket Sync Scheduler | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-068 | CALM Alerts Background Worker | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-069 | Structured Logging (ApiLogger) | System | existing | Won't | Active, no changes planned | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |
| F-070 | LightRAG Knowledge Graph Store | Enabler | existing | Won't | Active, no changes planned; LightRAG schema documentation needed (DEP-03) | `[inferred: docs/baseline/D3-feature-inventory.md §12]` |

### Group 13 — Legacy Stubs

| F-ID | Feature | Type | Release | MoSCoW | Reason for placement | Provenance |
|---|---|---|---|---|---|---|
| F-071 | Workshop Management (Legacy) | Business | backlog | Won't | Legacy stub; not connected to FastAPI backend; retirement decision deferred to product owner | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §13]` |
| F-072 | Session Management (Legacy) | Business | backlog | Won't | Legacy stub; partly disconnected; retirement decision deferred to product owner | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §13]` |
| F-073 | Attachment Management (Legacy) | Business | backlog | Won't | Legacy stub; not connected to FastAPI backend; retirement decision deferred | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §13]` |
| F-074 | Document Library v1 (Legacy) | Business | backlog | Won't | Legacy stub; not connected to FastAPI backend; retirement decision deferred | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §13]` |

---

## 5. Initial users (required)

| User group | Count | How onboarded | Why them first | Provenance |
|---|---|---|---|---|
| Applexus delivery team (consultants and project managers on live SAP projects) | Small pilot group — exact count to be confirmed by delivery lead | Existing platform users; MVP changes go into their current environment via CI deployment | They already use the platform; they can validate the AI agent workflow (F-026, F-027) under real project conditions | `[inferred: docs/00-prepare/engagement-setup.md §1; docs/baseline/SUMMARY.md]` |
| Applexus platform administrator | 1 (Ganesan Mohanasundaram) | Direct access; approver and UAT owner | Only one admin; MVP changes to contracts and tests are verified by this user | `[stated: docs/00-prepare/engagement-setup.md §2]` |

---

## 6. Non-negotiable NFRs (required)

Quality attributes the MVP must meet from day one, regardless of depth. Requirements Specification will assign NFR-nn IDs with measurable targets.

| Topic | Non-negotiable statement | Becomes NFR-nn | Provenance |
|---|---|---|---|
| Security | Every new or changed API endpoint must use `get_current_user` Depends() for authentication; no unauthenticated access to business data | NFR-01 (to be assigned) | `[stated: CLAUDE.md Conventions — Validation]` |
| Security | All new SQL calls must use `Database.execute_query(query, params)` with parameterized queries; no string-concatenation SQL | NFR-02 (to be assigned) | `[stated: CLAUDE.md Conventions — Data access]` |
| Security | No secrets, tokens or passwords logged at any log level | NFR-03 (to be assigned) | `[stated: CLAUDE.md Conventions — Logging]` |
| Test coverage | Every MVP-scoped feature (F-001, F-026, F-027, F-031) must have at least one passing acceptance test before its card is accepted | NFR-04 (to be assigned) | `[stated: methodology — Definition of done]` |
| Contracts | Every new API endpoint introduced or formalized in MVP must have a corresponding CT-nn provider contract entry before any card using it starts | NFR-05 (to be assigned) | `[stated: methodology — contracts before code]` |
| Response format | All endpoints return the standard `{"status", "message", "data"}` JSON envelope with appropriate HTTP status codes (200/201 success; 400/404 client error; 500 server) | NFR-06 (to be assigned) | `[stated: CLAUDE.md Conventions — API and events]` |

---

## 7. Dependencies (required)

| ID | Dependency | Needed by | Owner | Status | Related risk | Provenance |
|---|---|---|---|---|---|---|
| DEP-01 | Adoption Task 0: CI pipeline (GitHub Actions), test harnesses (acceptance, contract, characterization, journey, NFR) set up in both repositories; characterization tests written for the 12 areas in GAP-REPORT §3 | MVP — before any MVP feature card begins | Ganesan Mohanasundaram | open | R-03, R-05 | `[inferred: docs/baseline/GAP-REPORT.md §10; docs/baseline/SUMMARY.md §Most important gaps item 1 and 7]` |
| DEP-02 | Credential rotation: secrets in `config/consenz_config.ini` and `services/config.ini` rotated, files removed from repository and replaced with `.example` equivalents (ACC-08) | MVP — before Adoption Task 0 begins | Ganesan Mohanasundaram | open | R-04 | `[stated: docs/00-prepare/engagement-setup.md ACC-08]` |
| DEP-03 | LightRAG schema export: DBA export of the LightRAG PostgreSQL schema (database tables, columns, indexes) needed before characterization tests for F-050 and F-051 can be written in Adoption Task 0 | Adoption Task 0 (before MVP, for KB features) | Ganesan Mohanasundaram / platform owner | open | R-10 | `[inferred: docs/baseline/GAP-REPORT.md §2 item 9]` |
| DEP-04 | CT-02 live path confirmed: backend developer must confirm whether the live OTP endpoint is `/send-otp` or `/validate-email` before the F-001 acceptance test (TC-001.1) can be written | MVP — before F-001 card begins | Ganesan Mohanasundaram / backend developer | open | R-06 | `[inferred: docs/baseline/GAP-REPORT.md §7a]` |
| DEP-05 | Branch protection and GitHub Actions: branch protection rules applied to `main` on all three repositories per D1 §3.3; required before CI runs on MVP cards | MVP — before any MVP card begins | Ganesan Mohanasundaram | open (guided setup pending) | R-05 | `[stated: docs/00-prepare/engagement-setup.md §3.3]` |
| DEP-06 | N8N endpoint and credentials accessible from the development and CI environment for acceptance test execution (TC-026.x, TC-027.x); a firewall rule, CI secret or VPN access may be required before tests for F-026 and F-027 can pass end-to-end | MVP — before F-026 and F-027 cards begin acceptance testing | Ganesan Mohanasundaram | open | R-01, A-01 | `[proposed]` |

---

## 8. Explicit deferrals (required)

Deferred from MVP with reasons, so nobody rebuilds the argument.

| F-ID or item | Deferred to | Reason | Decided by | Date | Provenance |
|---|---|---|---|---|---|
| F-039 External Dashboard Embedding | R2 | Partial (feature-flagged); no code changes needed beyond enabling the flag and writing tests; deferred to keep MVP focused on contracts gap | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-040 AI-Driven Dashboard V2 | R2 | Partial (routing unconfirmed); requires investigation before tests can be written; lower priority than AI agent workflow | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-042 AI Chart Generation | R2 | Partial (no frontend service call); adding a frontend service and UI is a development effort beyond MVP scope | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-043 Analytics & Token Usage | R2 | Partial (no frontend service call); same reason as F-042 | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-048 CALM Alerts frontend | R2 | Partial (no frontend views); backend is ready; adding frontend views is valuable but non-urgent; deferred to keep MVP minimal | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-053 Legacy Global Search (retire) | R2 | Deprecated page; retirement requires a navigation change but no backend work; deferred so it does not widen MVP scope | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| F-020, F-021, F-071 to F-074 (Legacy stubs retire or migrate) | backlog | These require a product owner decision (retire vs. migrate to FastAPI); no SDLC work starts until that decision is made | Discovery agent `[proposed]` | 2026-11-30 | `[proposed]` |
| New user-visible Business feature (e.g. CALM Alerts UI or AI Dashboard V2) | R2 or later | The product owner may want a user-visible new capability in MVP; if so, D5 should be revised to include one R2 feature in MVP, with a comparable Should/Could deferral | Delivery lead to decide | 2026-11-30 | `[proposed]` |

---

## 9. Release roadmap (required)

| Release | Goal | Features (F-IDs) | Target window | Preconditions | Provenance |
|---|---|---|---|---|---|
| MVP | Establish the SDLC pipeline and close the AI Agent workflow contracts gap; fix the OTP auth mismatch | F-001, F-026, F-027, F-031 | 2026-12-01 to 2027-01-01 | DEP-01 (Adoption Task 0 complete), DEP-02 (secrets rotated), DEP-04 (CT-02 path confirmed), DEP-05 (branch protection applied) | `[stated: docs/00-prepare/engagement-setup.md §1; task brief]` `[proposed: scope]` |
| R2 | Add user-visible AI capabilities in the Nova/Analytics area and complete CALM Alerts frontend; retire the deprecated search page | F-039, F-040, F-042, F-043, F-048, F-053 | 2027-Q1 (target window to be set at MVP go/no-go) | MVP decision = proceed; IRIS and N8N SLAs confirmed (A-01, A-02); NFR targets agreed at Design & Guardrail | `[proposed]` |
| Backlog | Decide retire or migrate legacy stubs; consider building new Business features (workshops, sessions) on the FastAPI backend if product owner directs | F-020, F-021, F-071, F-072, F-073, F-074; and any new features proposed by the product owner | Unscheduled | R2 success criteria met; product owner direction on legacy stubs (D3 §10 OQ-6) | `[proposed]` |

---

## 10. Success criteria per release and the decision they trigger (required)

| Release | Success criterion (measurable) | Measured how, by when | If met | If not met | Decision triggered | Provenance |
|---|---|---|---|---|---|---|
| MVP | All 4 MVP feature cards (F-001, F-026, F-027; and F-031 if Should is achieved) have passing acceptance tests in CI and no must-fix findings in the Reviewer agent report | CI pipeline report and Reviewer agent report at the MVP Build & Verify gate; measured by the go/no-go date | Proceed to R2 | Investigate failure; hotfix or scope reduction before the Release & Learn gate | proceed / pivot | `[proposed]` |
| MVP | The contracts gap (D3 §4 M-03) closes from 9 unmatched consumer-only endpoints to 2 or fewer. MVP addresses 8 of the 9: 4 N8N proxy endpoints via F-026, 2 AI workbench endpoints via F-027, 2 classify endpoints via F-031. The 1 remaining endpoint (GET `/ai-agents` for F-036) is a consumer-only entry not in MVP scope; threshold is 2 or fewer to allow for one contract that cannot be formalized until the N8N environment is confirmed accessible (DEP-06). | Count of `CT-??` rows in D13-contracts-consumer.md after MVP merge; measured at MVP go-live | Proceed: contract gap is substantively closed for the AI workflow | Stop: investigate why contracts could not be formalized; defer MVP to fix first | proceed / stop | `[proposed]` `[inferred: docs/baseline/GAP-REPORT.md §7a and §12a]` |
| MVP | No regression in the 59 Active features; all characterization tests from Adoption Task 0 pass on the MVP branch | Characterization test suite in CI; measured at MVP Build & Verify gate | Proceed | Revert or fix the regression before Release & Learn | proceed / stop | `[proposed]` |
| R2 | At least one user-visible Partial feature (F-039, F-040, F-042, F-043, or F-048) is delivered to pilot users and 70% of pilot users confirm it adds value in a brief survey | Pilot user survey; delivery lead collects within 4 weeks of R2 go-live | Proceed to next R; prioritize the next highest-value Partial feature | Pivot: revisit which R2 feature should have been built first | proceed / pivot | `[proposed]` |

---

## 11. Backlog (required; may be empty)

No new features have been proposed for intake yet. The backlog section will be populated as the product owner or delivery team raises new features after the Discover & Frame gate.

| F-ID | Feature | Type | Source | Intake date | Target release | Swap decision | Deferred item | D35 entry | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | none | — | — | — |

---

## 12. Release evaluation record (required after each release; "none yet" before)

none yet

| Release | Evaluated on | Success criteria met | Not met | Decision | Decided by | D33 entry | Discovery delta |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | — |

---

## 13. Revision history (optional)

| Date | Trigger | Proposed by | Change | Approved by | D35 entry |
|---|---|---|---|---|---|
| 2026-11-30 | Initial production — Discover & Frame gate | Discovery agent | D5 v0.1 produced; MVP scope set to F-001, F-026, F-027, F-031; all existing features assigned release and MoSCoW | — | — |

---

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | Should the MVP include a user-visible new Business capability (for example, the CALM Alerts frontend F-048 or the AI-Driven Dashboard V2 F-040)? If yes, which R2 Should feature should be deferred to make room? | Product owner (Ganesan Mohanasundaram) | 2026-11-30 |
| 2 | What is the target go-live date for MVP? The D1 target is 2027-01-01; is this feasible given that Adoption Task 0 must complete first? | Delivery lead (Ganesan Mohanasundaram) | 2026-11-30 |
| 3 | Will the legacy stubs (F-071 to F-074, F-020, F-021) be retired (removed from navigation) or migrated to the FastAPI backend? Until this is decided, the backlog remains open. | Product owner (Ganesan Mohanasundaram) | 2026-11-30 |
| 4 | What are the target NFR values (p95 latency, availability) for the MVP? These are needed to write NFR-nn entries in Requirements Specification. | Architect / product owner | 2026-11-30 |
| 5 | Should AURA agent (undocumented integration found in codebase) be included in the characterization scope for Adoption Task 0? | Architect | 2026-11-30 |

---

## Gap list

| Section or item | What is missing | Where it might be found |
|---|---|---|
| §5 initial user count | Exact pilot group size not stated | Delivery lead at the Discover & Frame gate |
| §6 NFR targets (measurable) | p95 latency, availability, data retention targets are not yet defined; NFR-nn IDs to be assigned at Requirements Specification | Product owner / architect at Design & Guardrail gate |
| §9 R2 target window | "2027-Q1" is a rough estimate; depends on MVP evaluation date | MVP go/no-go decision |

---

## Traceability

- Links up to: D3 (F-nn, O-nn, §8 constraints), D4 (R-nn, A-nn referenced in §7 and §10).
- Links down to: D6 stories (REQ-nnn per MVP feature, MoSCoW cannot exceed feature priority here), D8 (NFR-nn from §6), D18 milestones per release, D20/D28 traceability statuses, JT-Fnn-Rn journey tests (one per Business feature per release), D33 release evaluation.

---

## Quality checklist

- [x] Every release has a status (provisional for MVP and R2) and the MVP has a one-sentence goal.
- [x] Every feature in D3 has a release, a MoSCoW priority, and for the MVP, a minimum depth.
- [x] The MVP cut is minimal: 3 Must features (F-001, F-026, F-027) and 1 Should (F-031), all Partial features closing specific contracts gaps.
- [x] Non-negotiable NFRs (§6), dependencies (§7) and explicit deferrals (§8) are listed.
- [x] Every release has success criteria and the decision each triggers (proceed, pivot or stop).
- [x] One open challenge to the product owner: MVP has no user-visible new capability; product owner should confirm or revise.

---

## Approval

| Version | Status | Release(s) covered | Approved by | Approved on | Notes |
|---|---|---|---|---|---|
| 0.1 | draft | MVP, R2, backlog | | | provisional at Discover & Frame gate |
