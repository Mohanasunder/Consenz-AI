---
id: D3
title: Product brief — Consenz AI
phase: 1
status: approved
version: 1.0
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [docs/baseline/D3-feature-inventory.md, docs/baseline/SUMMARY.md, docs/baseline/D10-architecture.md, docs/baseline/GAP-REPORT.md, docs/00-prepare/engagement-setup.md]
mode: ingest
produced_by: discovery
produced_on: 2026-11-30
---

# D3 — Product brief: Consenz AI

**Purpose:** Anchor every later decision in an approved statement of intent (problem, users, outcomes, feature list, non-goals, constraints); approved by the human sponsor at the Discover & Frame gate.

**How this document was produced:** This is the Phase 1 expansion of the Baseline D3 feature inventory (`docs/baseline/D3-feature-inventory.md`). The feature inventory (all 74 features, all marked `existing`) is carried forward from the Baseline. The problem statement, user personas, outcomes, success metrics, non-goals and constraints are new additions in this Phase 1 version, tagged `[proposed]` or `[inferred: <citation>]` because no sponsor interviews were conducted.

**Provenance legend:** `[stated: <source>]` — a person or document said it; `[proposed]` — suggested by the Discovery agent, pending approval; `[inferred: <file:line | document>]` — reconstructed from evidence.

---

## 1. Problem statement (required)

- SAP consulting firms spend significant time on manual project documentation, coordination and status reporting during complex SAP implementation and Application Managed Services (AMS) engagements, reducing the time consultants can spend on high-value advisory work. `[inferred: docs/baseline/D3-feature-inventory.md §4 AI-Assisted Delivery]`
- Delivery teams lack AI-integrated tooling embedded in their project workflow: document generation is unstructured, knowledge is siloed in email and SharePoint, and ticket tracking requires double entry between third-party tools and internal project plans. `[inferred: docs/baseline/D3-feature-inventory.md §4, §5, §8; docs/baseline/SUMMARY.md §Most important gaps]`
- Without structured AI assistance and test-covered contracts, the platform's AI features (IRIS, N8N) are hard to extend safely; the growing contract gap (10 consumer-only endpoints with no matching provider contract) makes the system brittle to change. `[inferred: docs/baseline/GAP-REPORT.md §7a]`
- **Challenge to the product owner:** `[proposed]` The baselines for "time to generate a deliverable" and "AI output acceptance rate" are unknown. These should be measured before or at R1 go-live so that the success criteria in D5 can be evaluated. Without a baseline, the success metrics below are targets only.

---

## 2. Target users and main journeys (required)

| User / role | Who they are | Main journey (one line) | Frequency | Provenance |
|---|---|---|---|---|
| Project Manager | An Applexus or client project manager responsible for an SAP implementation or AMS project | Opens a project → views plan items → assigns activities → monitors dashboard | Daily | `[inferred: aplx-react-project-genie/src/App.tsx:630; aplx-py-project-genie/services/project.py:1]` |
| Consultant / Delivery Analyst | An Applexus consultant working on a project plan item | Opens a task → runs an AI agent or generates a deliverable → publishes output → closes item | Daily | `[inferred: aplx-react-project-genie/src/App.tsx:718; aplx-py-project-genie/services/n8n_proxy.py:1]` |
| System Administrator | An Applexus platform admin managing master data, users and roles | Creates users / roles → configures lookup values and project statuses → manages integrations | Weekly | `[inferred: aplx-py-project-genie/services/roles_service.py:1; aplx-py-project-genie/services/user_service.py:1]` |
| Customer / External Stakeholder | A client-side project lead or end-user viewing delivery status and raising tickets | Views delivery activity → raises a ticket → tracks resolution | Weekly | `[inferred: aplx-react-project-genie/src/App.tsx:671-692; aplx-py-project-genie/services/project.py]` |
| Knowledge Manager | An Applexus consultant responsible for ingesting and curating project knowledge | Ingests documents or ticket data → runs KB search → feeds answers into active deliverables | Ad hoc | `[inferred: aplx-react-project-genie/src/App.tsx:1070; aplx-py-project-genie/services/knowledge_ingestion_service.py:1]` |

---

## 3. Outcomes (required)

What would count as success for the sponsor and the users. Each outcome is later checked for story coverage by the Requirements agent.

| ID | Outcome | For whom | Provenance |
|---|---|---|---|
| O-01 | Delivery teams spend less time on manual document creation and can generate structured deliverables from AI agents in a fraction of the current time | Consultant / Delivery Analyst | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §4 AI-Assisted Delivery]` |
| O-02 | AI-generated deliverable content meets quality expectations without requiring major revision, so consultants can trust the tool's output | Consultant / Delivery Analyst, Project Manager | `[proposed]` |
| O-03 | Project status and risk are visible in real time on project dashboards, reducing the need for manual status emails | Project Manager, Customer / External Stakeholder | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §7 Nova Analytics]` |
| O-04 | Ticket data between Consenz and third-party tools (Jira, ServiceNow, SAP Cloud ALM) stays in sync automatically, eliminating double entry | Consultant / Delivery Analyst, System Administrator | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §8 Third-Party Integrations]` |
| O-05 | Consultants can retrieve relevant SAP knowledge and historical project artifacts through natural-language search, reducing time spent on research | Consultant / Delivery Analyst, Knowledge Manager | `[proposed]` `[inferred: docs/baseline/D3-feature-inventory.md §9 Knowledge Base]` |

---

## 4. Success metrics (required)

Baselines are `unknown` because no production analytics data is accessible to agents (ACC-03). The delivery lead should baseline these at or before R1 go-live.

| Metric | Baseline | Target | Measured how | Outcome served | Provenance |
|---|---|---|---|---|---|
| Time to produce a standard project deliverable (from task open to AI output published) | unknown — to be baselined at R1 go-live | Reduce by 30 percent within 90 days of R2 go-live | Average of `delivery_output.published` minus `delivery_output.started` events in platform logs | O-01 | `[proposed]` |
| AI output acceptance rate (percent of AI-generated deliverables accepted without major manual revision) | unknown — to be baselined at R1 go-live | 80 percent accepted without major revision within 90 days of R2 go-live | Ratio of published outputs to revise-and-retry events in platform logs | O-02 | `[proposed]` |
| Consumer-only endpoint coverage (number of frontend-to-backend API calls with no matching provider contract CT-nn) | 9 unmatched endpoints as of Baseline (2026-11-18) [GAP-REPORT §1 summary cites 10; §7a and §12a list 9 entries; this register uses the §7a/§12a count — see REVIEW RV-007] | 0 unmatched endpoints by MVP go-live | Count of `CT-??` rows in D13-contracts-consumer.md | O-01, O-02 | `[inferred: docs/baseline/GAP-REPORT.md §7a and §12a]` |
| Automated test coverage on features changed in a release (percent of changed features with passing acceptance tests) | 0 percent for all features (no acceptance tests exist as of Baseline) | 100 percent for MVP-scoped features (F-001, F-026, F-027, F-031) by MVP go-live | Count of passing TC-nnn.n tests per feature / total features in release, reported in CI | O-01, O-02 | `[inferred: docs/baseline/GAP-REPORT.md §10 Missing CI]` |
| Time to onboard a new SAP project (from project creation to plan items populated and team assigned) | unknown — to be baselined at next Project Manager session | Reduce by 25 percent within 90 days of R2 go-live using Running Start and Project Templates | Average `project.setup_complete` minus `project.created` events, or delivery lead estimate | O-01, O-04 | `[proposed]` |
| Number of users accessing project dashboards (F-010, F-037) in a given week | unknown — to be baselined at R1 go-live | Increase by 20 percent above baseline within 90 days of R2 go-live as dashboard and monitoring features are confirmed and improved | Count of unique user sessions with `/dashboard` or `/nova` route in platform logs | O-03 | `[proposed]` |
| KB search sessions per week (number of queries submitted to F-051 LightRAG KB Search) | unknown — to be baselined at R1 go-live | Reach 20 KB search sessions per week from the pilot team within 90 days of R2 go-live | Count of search queries submitted via the KB Search API (F-051) in platform logs | O-05 | `[proposed]` |

---

## 5. Feature list (required)

All features listed here are `existing` — built in one or both repositories as of the Baseline (2026-11-18). The Baseline D3 feature inventory (`docs/baseline/D3-feature-inventory.md`) is the definitive citation source for each feature. Release membership and MoSCoW priority are set in D5, not here.

**Type definitions:** Business = user-facing capability; System = supporting technical feature; Enabler = integration or platform component another feature depends on.
**Existing status:** yes = built; `[Partial]` = built but incomplete (backend or frontend gaps); `[Legacy stub]` = frontend exists but not wired to the FastAPI backend.

### Group 1 — Authentication & User Management

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-001 | OTP Authentication | Business | Users securely access the platform via email one-time password without maintaining passwords | yes | `[inferred: aplx-py-project-genie/services/login_otp_service.py:1; aplx-react-project-genie/src/services/authApi.ts:69]` |
| F-002 | User Management | Business | Administrators create and manage user accounts and project assignments from a central page | yes | `[inferred: aplx-py-project-genie/services/user_service.py:1; aplx-react-project-genie/src/App.tsx:598]` |
| F-003 | Role-Based Access Control | System | Role and privilege enforcement ensures every user sees and acts only within their permitted scope | yes | `[inferred: aplx-py-project-genie/services/roles_service.py:1; aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1]` |

### Group 2 — Project Management

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-004 | Project CRUD & Lifecycle | Business | Project managers create and track SAP implementation projects with full lifecycle metadata in one place | yes | `[inferred: aplx-py-project-genie/services/project.py:1; aplx-react-project-genie/src/App.tsx:630]` |
| F-005 | Project Plan Item Management | Business | Teams manage granular work-breakdown activities, assignments and statuses within a project | yes | `[inferred: aplx-py-project-genie/app.py:9144; aplx-react-project-genie/src/App.tsx:654-668]` |
| F-006 | Comments on Plan Items | Business | Teams collaborate on tasks through threaded comments, reducing coordination by email | yes | `[inferred: aplx-py-project-genie/app.py:2800-2940]` |
| F-007 | Kanban Board View | Business | Teams visualize work status at a glance using drag-and-drop card columns | yes | `[inferred: aplx-react-project-genie/src/pages/projects/KanbanBoard.tsx:1; aplx-react-project-genie/src/App.tsx:815]` |
| F-008 | Gantt Chart View | Business | Project managers track timelines and dependencies on an interactive Gantt chart | yes | `[inferred: aplx-react-project-genie/src/pages/projects/ProjectGantt.tsx:1; aplx-react-project-genie/src/App.tsx:866]` |
| F-009 | Project Settings (SLA, Statuses, Triage, Groups) | Business | Project managers configure project-level SLA targets, activity statuses and triage routing rules | yes | `[inferred: aplx-py-project-genie/app.py:12503-12698; aplx-react-project-genie/src/App.tsx:793]` |
| F-010 | Project-Scoped Dashboard | Business | Project stakeholders see a live summary of project health and key metrics in one dashboard | yes | `[inferred: aplx-py-project-genie/services/project_dashboard.py:1; aplx-react-project-genie/src/App.tsx:856]` |
| F-011 | Delivery Activity View (AMS/Ticket) | Business | Consultants and customers manage AMS ticket delivery activities and raise new tickets in a structured view | yes | `[inferred: aplx-react-project-genie/src/pages/templates/ProjectTemplateDeliveries.tsx:1; aplx-react-project-genie/src/App.tsx:671-692]` |
| F-012 | Task Attributes Management | Business | Teams capture custom metadata on plan items to meet project-specific tracking needs | yes | `[inferred: aplx-py-project-genie/services/project_plan_additional_attributes.py:1; aplx-react-project-genie/src/App.tsx:420,774]` |
| F-013 | Customer Management | Business | Administrators manage customer organisations and their project assignments centrally | yes | `[inferred: aplx-py-project-genie/services/customer_service.py:1; aplx-react-project-genie/src/App.tsx:978]` |

### Group 3 — Template Management

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-014 | Deliverable Templates | Business | Authors build reusable document blueprints that drive consistent AI-generated deliverables across projects | yes | `[inferred: aplx-py-project-genie/services/deliverable_template.py:1; aplx-react-project-genie/src/App.tsx:276]` |
| F-015 | Task Group Templates | Business | Project managers define reusable work-breakdown packages to accelerate project setup | yes | `[inferred: aplx-py-project-genie/services/task_group_template.py:1; aplx-react-project-genie/src/App.tsx:547]` |
| F-016 | Workflow Templates | Business | Authors design reusable agent-and-people workflow blueprints for repeatable delivery steps | yes | `[inferred: aplx-py-project-genie/services/workflow_template.py:1; aplx-react-project-genie/src/App.tsx:473]` |
| F-017 | Form Templates | Business | Authors build configurable data-capture forms that standardize information collection on tasks | yes | `[inferred: aplx-py-project-genie/services/form_template.py:1; aplx-react-project-genie/src/App.tsx:905]` |
| F-018 | Project Templates | Business | Administrators pre-populate new projects with standard workstreams and activities in one click | yes | `[inferred: aplx-py-project-genie/services/task_group_template.py:1; aplx-react-project-genie/src/App.tsx:429]` |
| F-019 | Plan Item Form Designer | Business | Consultants design and fill task-specific forms with a drag-and-drop interface directly on plan items | yes | `[inferred: aplx-py-project-genie/app.py:10923; aplx-react-project-genie/src/App.tsx:751,759]` |
| F-020 | Workshop Templates | Business | Frontend pages for creating and editing workshop templates exist; not connected to the FastAPI backend | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/workshopApi.ts:151; aplx-react-project-genie/src/App.tsx:388]` |
| F-021 | Session Templates | Business | Frontend pages for session templates exist; backing service uses mixed legacy and live API paths | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/sessionApi.ts:355; aplx-react-project-genie/src/App.tsx:323]` |

### Group 4 — AI-Assisted Delivery

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-022 | AI Delivery Output Lifecycle | Business | Delivery managers orchestrate AI document-generation jobs from trigger through published output with status monitoring and retry | yes | `[inferred: aplx-py-project-genie/app.py:13500-13699; aplx-react-project-genie/src/services/deliveryApi.ts:76]` |
| F-023 | AI Agent Skills Management | Business | Administrators configure the use-case prompts and parameters that power AI agents, controlling their scope and behaviour | yes | `[inferred: aplx-py-project-genie/services/ai_agent_skills.py:1; aplx-react-project-genie/src/services/aiAgentSkillsApi.ts:42]` |
| F-024 | Deliverable Document Generation | Business | Users generate structured project documents from deliverable templates with a single action | yes | `[inferred: aplx-py-project-genie/app.py:10800-10918; aplx-react-project-genie/src/pages/deliverables/DocumentGeneratorPage.tsx:1]` |
| F-025 | AI Task Agent (IRIS-powered) | Business | Consultants run IRIS-backed AI agents on individual plan items to generate or assist with the work for that activity | yes | `[inferred: aplx-react-project-genie/src/pages/templates/AITaskAgentPage.tsx:1; aplx-react-project-genie/src/services/irisAI.ts:411]` |
| F-026 | Generic AI Agent (N8N-powered) | Business | Users launch an N8N-backed generic AI agent and stream job status via Server-Sent Events; four N8N proxy endpoints lack formal contracts | yes `[Partial]` | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:235; docs/baseline/GAP-REPORT.md §7a]` |
| F-027 | AI Workbench Export to Repository | Business | Users export a completed AI workbench result into the project repository; two endpoints lack formal contracts | yes `[Partial]` | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349,18363; docs/baseline/GAP-REPORT.md §7a]` |
| F-028 | Document Summarization | Business | Users summarize uploaded documents using AI to accelerate review without reading the full file | yes | `[inferred: aplx-py-project-genie/services/document_summarization.py:1; aplx-py-project-genie/app.py:19]` |
| F-029 | Business Process Runtime | Business | The system executes named business process steps automatically, triggering downstream forms and delivery actions | yes | `[inferred: aplx-py-project-genie/services/business_process_runtime.py:1; aplx-react-project-genie/src/services/projectTemplateApi.ts:3945]` |

### Group 5 — Document & Repository Management

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-030 | Project Repository Management | Business | Teams manage per-project document stores with folder hierarchies, uploading and downloading from local storage or SharePoint | yes | `[inferred: aplx-py-project-genie/services/project_repository.py:1; aplx-react-project-genie/src/App.tsx:875]` |
| F-031 | Document AI Classification | Business | Users trigger AI-driven document classification and copy-files operations in the repository; two classification endpoints lack formal contracts | yes `[Partial]` | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46-60; docs/baseline/GAP-REPORT.md §7a]` |
| F-032 | Runbook Generation & Management | Business | Teams generate and version procedure runbooks using AI, with Teams meeting transcripts as optional source material | yes | `[inferred: aplx-py-project-genie/app.py:4207-4340; aplx-react-project-genie/src/services/projectRepositoryApi.ts:699-767]` |

### Group 6 — Workflow Automation

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-033 | Workflow Agent Step Execution | Business | The system executes AI and people steps within workflow-driven plan items, routing people-step actions to assignees | yes | `[inferred: aplx-py-project-genie/routers/workflow_agent_router.py:1-16; aplx-py-project-genie/services/workflow_agent_runner.py:1]` |
| F-034 | Teams Meeting Scheduling | Business | Users schedule Microsoft Teams meetings from within plan items via MS Graph, without leaving the project tool | yes | `[inferred: aplx-py-project-genie/services/teams_meeting_service.py:1; aplx-react-project-genie/src/services/meetingApi.ts:55]` |
| F-035 | Teams Transcript Webhook Processing | System | The system receives Microsoft Teams meeting transcripts via webhook and stores them for downstream use such as runbook generation | yes | `[inferred: aplx-py-project-genie/services/teams_transcript_service.py:1; aplx-py-project-genie/app.py:14272-14364]` |
| F-036 | AI Agent Registry (Workflow Designer) | Business | The workflow designer exposes the backend agent registry so authors can select real agents when building workflow templates | yes | `[inferred: aplx-py-project-genie/routers/workflow_agent_router.py:45; aplx-react-project-genie/src/services/workflowAgentApi.ts:147]` |

### Group 7 — Nova Analytics & Dashboards

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-037 | System Landscape Monitoring (Nova / Cloud ALM) | Business | Users monitor SAP Cloud ALM tenant health and system-landscape data synchronized periodically | yes | `[inferred: aplx-py-project-genie/services/nova/routes.py:1; aplx-react-project-genie/src/App.tsx:1038]` |
| F-038 | Grafana Dashboard Embedding | Business | Users view Grafana analytics dashboards embedded in the Nova monitoring view without leaving the platform | yes | `[inferred: aplx-py-project-genie/services/nova/grafana_gateway.py:1; aplx-react-project-genie/src/App.tsx:1046]` |
| F-039 | External Dashboard Embedding | Business | Administrators embed external (non-Grafana) dashboards; controlled by the EXTERNAL_DASHBOARDS_ENABLED feature flag | yes `[Partial]` | `[inferred: aplx-py-project-genie/services/nova/routes.py:36; aplx-react-project-genie/src/App.tsx:1053]` |
| F-040 | AI-Driven Dashboard V2 | Business | An AI-generated project dashboard presents charts and insights; frontend-to-backend routing is partially unconfirmed | yes `[Partial]` | `[inferred: aplx-py-project-genie/routers/dashboard_v2_router.py:1; aplx-react-project-genie/src/services/novaApi.ts:1]` |
| F-041 | Custom Project Dashboard Builder | Business | Administrators build and publish custom project dashboards by selecting metrics, roles and projects | yes | `[inferred: aplx-py-project-genie/services/project_dashboard.py:1; aplx-react-project-genie/src/App.tsx:831]` |
| F-042 | AI Chart Generation | Business | The system generates chart data on demand via AI; no frontend service call confirmed as of Baseline | yes `[Partial]` | `[inferred: aplx-py-project-genie/services/ai_chart_service.py:1; docs/baseline/GAP-REPORT.md §7]` |
| F-043 | Analytics & Token Usage Tracking | Business | The system records analytics events and AI token usage; no frontend service call confirmed as of Baseline | yes `[Partial]` | `[inferred: aplx-py-project-genie/app.py:85; docs/baseline/GAP-REPORT.md §7]` |

### Group 8 — Third-Party Integrations

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-044 | Jira Integration | Enabler | Consenz syncs bidirectionally with Jira, keeping project plan items and Jira tickets in step without double entry | yes | `[inferred: aplx-py-project-genie/services/integrations/sync_manager.py:1; aplx-react-project-genie/src/services/integrationsApi.ts:1]` |
| F-045 | ServiceNow Integration | Enabler | Consenz syncs ServiceNow incidents and change requests with project plan items on a scheduled basis | yes | `[inferred: aplx-py-project-genie/services/integrations/connectors/; aplx-py-project-genie/services/integrations/routes.py:1]` |
| F-046 | SAP Cloud ALM Integration | Enabler | Consenz pulls SAP Cloud ALM task and notification data into the project view, keeping it aligned with the SAP delivery chain | yes | `[inferred: aplx-py-project-genie/services/nova/scheduler.py:1; aplx-py-project-genie/services/integrations/routes.py:1]` |
| F-047 | Microsoft SharePoint Integration | Enabler | Projects configured for SharePoint download attached files from SharePoint via MS Graph instead of local storage | yes | `[inferred: aplx-py-project-genie/services/sharepoint_service.py:1; aplx-py-project-genie/app.py:340-363]` |
| F-048 | CALM Alerts | Business | The system manages Cloud ALM alerts via a dedicated backend sub-router and background worker; no frontend views confirmed | yes `[Partial]` | `[inferred: aplx-py-project-genie/services/calm_alerts/routes.py:1; docs/baseline/GAP-REPORT.md §7]` |
| F-049 | Plexus Users Sync | System | Administrators sync Plexus platform user accounts into Consenz in one administrative action | yes | `[inferred: aplx-py-project-genie/services/plexus_users.py:1; aplx-py-project-genie/schemas.py:258]` |

### Group 9 — Knowledge Base

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-050 | Knowledge Base Ingestion | Business | Users ingest project documents and ticket data into the LightRAG knowledge graph, making them searchable by AI | yes | `[inferred: aplx-py-project-genie/services/knowledge_ingestion_service.py:1; aplx-react-project-genie/src/App.tsx:1070]` |
| F-051 | KB Search (LightRAG-powered) | Business | Users ask natural-language questions and receive streamed answers drawn from the knowledge graph | yes | `[inferred: aplx-py-project-genie/services/kb_search_lightrag.py:1; aplx-react-project-genie/src/services/kbSearchApi.ts:30]` |
| F-052 | SAP Notes Search | Business | Users search SAP Notes by natural-language query via an asynchronous job queue with capability management | yes | `[inferred: aplx-py-project-genie/routers/sap_notes_router.py:32; aplx-react-project-genie/src/services/sapNotesSearch.ts:63]` |
| F-053 | Legacy Global Search | Business | A deprecated keyword-based search page still accessible but superseded by KB Search (F-051) | yes `[Partial]` | `[inferred: aplx-react-project-genie/src/App.tsx:1029; aplx-react-project-genie/src/pages/nova/GlobalSearch.tsx:1]` |

### Group 10 — Running Start / Accelerators

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-054 | Running Start Methodology Import | Business | Project managers import the latest Applexus Running Start methodology into an S/4HANA project plan in one click | yes | `[inferred: aplx-py-project-genie/routers/running_start_router.py:35; aplx-react-project-genie/src/services/runningStartApi.ts:1]` |

### Group 11 — Administration & Master Data

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-055 | Lookup Data Management | System | Administrators manage system-wide lookup values (project types, activity statuses) used throughout the platform | yes | `[inferred: aplx-py-project-genie/app.py:279-835; aplx-react-project-genie/src/services/lookupApi.ts:92]` |
| F-056 | Global Project Status Configuration | Business | Administrators define system-level project status templates used across all projects | yes | `[inferred: aplx-py-project-genie/services/global_project_status_service.py:1; aplx-react-project-genie/src/App.tsx:999]` |
| F-057 | Relationship Catalog | Business | Users view and manage project relationships for portfolio-level dashboards and dependency tracking | yes | `[inferred: aplx-react-project-genie/src/App.tsx:1003; aplx-react-project-genie/src/pages/master-data/RelationshipCatalog.tsx:1]` |
| F-058 | Scope Items Management | Business | Users manage scope items as master-data entries associated with projects | yes | `[inferred: aplx-react-project-genie/src/App.tsx:581; aplx-react-project-genie/src/pages/master-data/ScopeItems.tsx:1]` |
| F-059 | AMS Period Reports | Business | Consultants generate and download PDF AMS period summary reports for a project over a date range | yes | `[inferred: aplx-py-project-genie/routers/ams_report_db_router.py:1; aplx-react-project-genie/src/services/amsReportApi.ts:26]` |
| F-060 | Project Template Manager (Template-Apply UI) | Business | Users view and manage which templates are applied to a project from a dedicated template management page | yes | `[inferred: aplx-react-project-genie/src/App.tsx:847; aplx-react-project-genie/src/pages/templates/ProjectTemplateManager.tsx:1]` |
| F-061 | Python Agent | Business | An AI agent backed by a Python execution engine processes inputs and returns generated outputs on demand | yes | `[inferred: aplx-py-project-genie/routers/py_agent_router.py:1; aplx-react-project-genie/src/services/aiAgentApi.ts:6459]` |
| F-062 | IRIS AI Proxy | Enabler | All IRIS-powered AI features route their requests through a secure backend proxy to the external IRIS AI service | yes | `[inferred: aplx-py-project-genie/services/iris_ai_proxy.py:1; aplx-react-project-genie/src/services/irisAI.ts:411]` |
| F-063 | N8N Document Generation Proxy | Enabler | AI delivery jobs delegate document generation to N8N; a background scheduler retries failed jobs automatically | yes | `[inferred: aplx-py-project-genie/services/n8n_proxy.py:1; aplx-py-project-genie/services/delivery_auto_retry_scheduler.py:1]` |

### Group 12 — System: Auth Enforcement, File Upload, Background Jobs, Logging

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-064 | JWT Auth Enforcement | System | Every protected endpoint validates Bearer tokens, ensuring authenticated-only access across the whole API | yes | `[inferred: aplx-py-project-genie/utils.py:23-25; aplx-py-project-genie/app.py:280]` |
| F-065 | Temporary & Permanent File Upload | System | Users upload files safely to session or permanent project paths via a managed service that controls paths and types | yes | `[inferred: aplx-py-project-genie/services/file_upload.py:1; aplx-py-project-genie/app.py:391-651]` |
| F-066 | Background Schedulers | System | Four APScheduler jobs keep system-landscape sync, KB reconciliation, delivery retry and transcript subscription current without human intervention | yes | `[inferred: aplx-py-project-genie/app.py:119-178; aplx-py-project-genie/services/nova/scheduler.py:1]` |
| F-067 | Integration Ticket Sync Scheduler | System | A scheduler keeps project plan items and external tickets (Jira, ServiceNow, SAP ALM) synchronized on a timed cadence | yes | `[inferred: aplx-py-project-genie/services/integrations/sync_manager.py:1; aplx-py-project-genie/app.py:132]` |
| F-068 | CALM Alerts Background Worker | System | A background worker processes queued Cloud ALM alert operations asynchronously, decoupling alert handling from API latency | yes | `[inferred: aplx-py-project-genie/services/calm_alerts/worker.py:1; aplx-py-project-genie/app.py:144-152]` |
| F-069 | Structured Logging (ApiLogger) | System | All route handlers and services emit structured, daily-rotating JSON log entries with user, operation and entity context | yes | `[inferred: aplx-py-project-genie/api_logger.py:56; aplx-py-project-genie/.cursor/rules/logging.mdc:3]` |
| F-070 | LightRAG Knowledge Graph Store | Enabler | A dedicated PostgreSQL connection pool powers the LightRAG knowledge graph, enabling KB search and knowledge ingestion features | yes | `[inferred: aplx-py-project-genie/database/db.py:167-296; aplx-py-project-genie/config.py:110-165]` |

### Group 13 — Legacy Stubs (not connected to the FastAPI backend)

| F-ID | Feature | Type | Value delivered | Existing? | Provenance |
|---|---|---|---|---|---|
| F-071 | Workshop Management (Legacy) | Business | Frontend pages for browsing and managing workshops exist but are connected to a disconnected legacy API path; not usable in the current platform | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/api.ts:4; aplx-react-project-genie/src/App.tsx:179]` |
| F-072 | Session Management (Legacy) | Business | Frontend pages for creating and viewing workshop sessions exist but are partly connected to a disconnected legacy API; not reliably usable | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/sessionApi.ts:355; aplx-react-project-genie/src/App.tsx:213]` |
| F-073 | Attachment Management (Legacy) | Business | An attachment service calls a disconnected legacy API path; no corresponding FastAPI backend route exists | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/attachmentApi.ts:4]` |
| F-074 | Document Library v1 (Legacy) | Business | A document service calls a disconnected legacy API path; no corresponding FastAPI backend route exists | yes `[Legacy stub]` | `[inferred: aplx-react-project-genie/src/services/documentApi.ts:34]` |

### 5.1 Enabler refinements from Design & Guardrail (optional)

None yet — this section is filled when Design & Guardrail produces enabler refinements.

| F-ID | Refinement | Proposed by | D35 entry | Provenance |
|---|---|---|---|---|
| — | — | — | — | — |

---

## 6. Non-goals (required)

- Consenz AI is not a general-purpose project management tool; it is designed for SAP consulting delivery contexts (SAP implementations, AMS). `[proposed]`
- The platform does not replace SAP Cloud ALM, Jira, ServiceNow or Microsoft Teams; it integrates with them. `[proposed]`
- No direct transactional integration with the SAP S/4HANA or ECC application layer; Consenz manages the delivery project, not the SAP system being implemented. `[proposed]`
- No offline mode; Consenz requires network connectivity for all features including AI generation. `[inferred: docs/baseline/D10-architecture.md]`
- No multi-tenant SaaS offering in the current product; Consenz is deployed as a single-tenant application per Applexus engagement. `[proposed]`
- The workshop and session features (F-071 to F-074 legacy stubs) are not being rebuilt as new features in this SDLC run; they are nominated for retirement or migration in a later release. `[proposed]`

---

## 7. Constraints (required)

| Kind | Constraint | Provenance |
|---|---|---|
| Budget | $500 USD per month for model usage; alert at 80% | `[stated: docs/00-prepare/engagement-setup.md §6]` |
| Timeline | First SDLC release (MVP) targeted by 2027-01-01 | `[stated: docs/00-prepare/engagement-setup.md §1]` |
| Technology | Stack is fixed: Python 3.x / FastAPI backend, TypeScript / React frontend, PostgreSQL; no stack change without an ADR | `[inferred: CLAUDE.md Stack and structure]` |
| Technology | Secrets currently held in `config/consenz_config.ini`; rotation and removal required before build starts (ACC-08) | `[stated: docs/00-prepare/engagement-setup.md ACC-08]` |
| Technology | Single-process FastAPI monolith (~14,386-line app.py); new routes must follow the existing service and router pattern (ADR-001) | `[inferred: docs/baseline/D10-architecture.md; docs/baseline/D11-adrs.md ADR-001]` |
| Technology | In-memory REVOKED_TOKENS set (ADR-003); tokens are not persisted across restarts; a restart invalidates all sessions | `[inferred: docs/baseline/D11-adrs.md ADR-003; aplx-py-project-genie/utils.py:8]` |
| Compliance | No production data or personal data accessible to agents (ACC-03, ACC-04); all tests use synthetic data | `[stated: docs/00-prepare/engagement-setup.md ACC-03, ACC-04]` |
| Compliance | GDPR and data-privacy requirements apply per existing Applexus policies; no new PII handling introduced without a compliance review | `[proposed]` |
| Organizational | Concurrent agent sessions capped at 4; monthly model-usage budget $500 USD | `[stated: docs/00-prepare/engagement-setup.md §6]` |
| Organizational | All gate approvals: Ganesan Mohanasundaram (single approver across all roles per D1) | `[stated: docs/00-prepare/engagement-setup.md §2]` |

---

## 8. Initial risks and assumptions (required)

Summary only; the full register is D4 (`docs/01-discover/risk-register.md`).

- **Top risks:** R-01 (N8N integration reliability), R-02 (AI output quality below threshold), R-03 (single-process monolith change risk), R-04 (secrets in config file — must resolve before build), R-05 (no CI pipeline), R-06 (CT-02 OTP path mismatch may be a live break), R-07 (legacy stubs confuse users), R-08 (IRIS AI external dependency), R-09 (in-memory token revocation security gap), R-10 (LightRAG schema undocumented), R-11 (IRIS AI API key exposed in frontend build artifact), R-12 (AURA integration undocumented — unknown feature surface and side effects).
- **Key assumptions:** A-01 (N8N responds within acceptable latency), A-02 (IRIS AI is available and responsive), A-03 (secrets will be rotated before build starts), A-04 (CT-02 path mismatch is a documentation error, not a live break), A-05 (existing active features work correctly in production), A-06 (PostgreSQL genie schema functions are correct), A-07 (LightRAG runs on accessible PostgreSQL instance).

---

## 9. Source material (optional)

| Source | Type | Date | Used for |
|---|---|---|---|
| `docs/baseline/D3-feature-inventory.md` | Baseline feature inventory (reconstruct) | 2026-11-18 | §5 feature list (all F-IDs, existing flags, provenance) |
| `docs/baseline/SUMMARY.md` | Baseline phase summary | 2026-11-18 | §1 problem statement, §2 target users context |
| `docs/baseline/GAP-REPORT.md` | Baseline gap report | 2026-11-18 | §1 problem statement, §7 constraints, §8 risks/assumptions |
| `docs/baseline/D10-architecture.md` | Architecture (reconstruct) | 2026-11-18 | §7 technology constraints |
| `docs/baseline/D11-adrs.md` | ADRs (reconstruct, low reliability) | 2026-11-18 | §7 technology constraints |
| `docs/00-prepare/engagement-setup.md` | D1 engagement setup (approved) | 2026-11-18 | §7 budget, timeline, compliance constraints; §2 user context |

---

## 10. Discovery delta history (optional)

None yet — this is the initial Phase 1 D3.

| Date | Trigger | Change | D35 entry | Approved by |
|---|---|---|---|---|
| — | — | — | — | — |

---

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | What is the confirmed live endpoint path for OTP validation: `/send-otp` (CT-02 provider) or `/validate-email` (consumer call)? This must be resolved before writing the F-001 acceptance test. | Backend developer / Ganesan Mohanasundaram | 2026-11-30 |
| 2 | What are the production NFR targets for p95 latency and availability? These are needed for D8 and for the Design & Guardrail gate. | Architect / product owner | 2026-11-30 |
| 3 | What is IRIS AI — an internal Applexus service or an external vendor? Who owns the SLA? | Architect | 2026-11-30 |
| 4 | What is N8N — self-hosted or cloud? Who owns the SLA for the N8N document generation endpoint? | Architect / platform owner | 2026-11-30 |
| 5 | What is the current time to generate a standard deliverable (baseline for metric M-01)? This should be measured before or at MVP go-live. | Product owner / delivery lead | 2026-11-30 |
| 6 | Will the legacy stub features (F-071 to F-074, F-020, F-021) be retired or migrated to the FastAPI backend? This affects the backlog scope in D5. | Product owner | 2026-11-30 |
| 7 | Is LibreChat (referenced in `schemas.py:254` and frontend env) still in active use? If so, it represents an undocumented integration to characterize. | Developer / architect | 2026-11-30 |

---

## Gap list (required in Ingest mode)

| Section or item | What is missing | Where it might be found |
|---|---|---|
| §1 problem statement | No sponsor interview; business goals inferred from code features; cost of doing nothing is not quantified | Sponsor interview or business case |
| §2 target users | No user research; personas inferred from RBAC roles and feature descriptions | User interviews, UAT owners |
| §4 success metrics — baselines | Production analytics not accessible to agents (ACC-03); all baselines are "unknown" | Delivery lead at MVP go-live |
| §5 feature count | Baseline D3 feature count summary says 75 features but only 74 F-IDs (F-001 to F-074) are listed; one may be miscounted | Baseline D3 author reconciliation |
| §7 technology — AURA service | AURA agent client found in code but no routes or features documented; AURA's role is unclear | Architect (open question CLAUDE.md OQ-7) |
| §7 compliance — data residency | No data-residency requirement documented | Applexus compliance team |

---

## Traceability

- Links up to: none (D3 is the root of intent). Source material listed in §9.
- Links down to: D4 (R-nn and A-nn referenced in §8), D5 (release membership and MoSCoW per F-nn), D6 stories (REQ-nnn per F-nn for each release), D20/D28 traceability rows.
- Source-of-truth notes: release scope is in D5, not here; outcomes O-01 through O-05 are checked for story coverage at the Requirements Specification gate.

---

## Quality checklist

- [x] The problem statement names who has the problem and what it costs them, without proposing a solution.
- [x] Every outcome (O-01 to O-05) has at least one success metric with a baseline (marked unknown), a target and a measurement instrument. M-01→O-01, M-02→O-02, M-03→O-01/O-02, M-04→O-01/O-02, M-05→O-01/O-04, M-06→O-03, M-07→O-05.
- [x] Every feature has an F-nn ID, a type (Business / System / Enabler) and the value it delivers; release membership and MoSCoW are left to D5.
- [x] Non-goals are stated (§6); constraints cover budget, timeline, technology and compliance (§7).
- [x] Initial risks and assumptions are recorded in D4 and referenced in §8.
- [x] Every statement carries a provenance tag; nothing proposed or inferred is presented as confirmed.

---

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | Phase 1 expansion of Baseline D3; all features existing; business intent sections proposed |
