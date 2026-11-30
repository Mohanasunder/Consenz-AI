---
id: D3
title: Product feature inventory — Consenz AI (Baseline)
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10, D13-provider, D13-consumer, D16, GAP-REPORT]
mode: reconstruct
---

# D3 — Product feature inventory (Consenz AI — Baseline)

**Purpose:** Catalogue of all features that exist in the Consenz AI product as of 2026-11-18.
This is a Baseline reconstruction; it records existing features only. No new features are proposed here.
Every feature entry cites at least one code location, CT-nn contract, or frontend route.

**Scope:** Both repositories — `aplx-py-project-genie/` (backend) and `aplx-react-project-genie/` (frontend).
Citation paths begin with the repository folder name.

**Provenance legend:** `[inferred: <file:line>]` reconstructed from evidence.
No statement is marked `[confirmed]`; that happens at the gate.

**Type definitions:**
- **Business** — user-facing capability a person uses to accomplish a business goal
- **System** — technical infrastructure feature (auth, file storage, logging, background jobs)
- **Enabler** — integration or platform component that another feature depends on

**Status definitions:**
- **Active** — route + service + DB function + frontend call found
- **Partial** — present but incomplete (backend route exists, no frontend service call found; or consumer-only endpoint with no CT-nn; or feature-flagged)
- **Legacy stub** — service file found, uses hardcoded incorrect base URL (`/api` or `/api/v1`); not wired to the FastAPI backend at `/api/dev/v1`

---

## 1. Authentication & User Management

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-001 | OTP Authentication | Business | Active | Users request a one-time password by email and exchange it for a JWT access token to authenticate. | CT-01, CT-02 | `/auth/login`, `/auth/verify-otp` | `[inferred: aplx-py-project-genie/services/login_otp_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/authApi.ts:69,94]`; `[inferred: aplx-react-project-genie/src/App.tsx:9-10]` |
| F-002 | User Management | Business | Active | Administrators create, read, update and deactivate user accounts and assign them to projects. | CT-17 | `/master-data/users` | `[inferred: aplx-py-project-genie/services/user_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/usersApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:598]` |
| F-003 | Role-Based Access Control | System | Active | Roles with named privileges are defined; users are assigned roles; every protected endpoint calls `genie.authorize_user_action()` to enforce access. | CT-18, CT-40 | `/master-data/roles`, `/master-data/roles/create`, `/master-data/roles/:id/edit`, `/master-data/project-status` | `[inferred: aplx-py-project-genie/services/roles_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/rolesApi.ts:1]`; `[inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1]` |

---

## 2. Project Management

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-004 | Project CRUD & Lifecycle | Business | Active | Users create, view, edit and delete SAP implementation projects with metadata including type, objectives, start/end dates, managers and team members. | CT-13 | `/master-data/projects`, `/master-data/projects/create`, `/master-data/projects/edit/:id` | `[inferred: aplx-py-project-genie/services/project.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectsApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:630]` |
| F-005 | Project Plan Item Management | Business | Active | Users manage the detailed work-breakdown plan items (activities) within a project, including assignment, status and workflow actions. | CT-14 | `/projects/:projectId/:process`, `/projects/management/:projectId` | `[inferred: aplx-py-project-genie/app.py:9144]`; `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:654-668]` |
| F-006 | Comments on Plan Items | Business | Active | Users add, read, edit and delete threaded comments on project plan items. | CT-15 | Embedded in plan-item detail views | `[inferred: aplx-py-project-genie/app.py:2800-2940]`; `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:3464]` |
| F-007 | Kanban Board View | Business | Active | Users view and manage project plan items as a Kanban board, dragging cards between status columns. | CT-14 | `/projects/:projectId/kanban` | `[inferred: aplx-react-project-genie/src/pages/projects/KanbanBoard.tsx:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:815]` |
| F-008 | Gantt Chart View | Business | Active | Users view the project plan as a Gantt timeline chart. | CT-14 | `/projects/:projectId/gantt` | `[inferred: aplx-react-project-genie/src/pages/projects/ProjectGantt.tsx:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:866]` |
| F-009 | Project Settings (SLA, Statuses, Triage, Groups) | Business | Active | Project managers configure project-level activity statuses, SLA targets, assigned groups and triage routing rules. | CT-34 | `/projects/:projectId/settings`, `/projects/:projectId/sla-management`, `/projects/:projectId/configuration-settings` | `[inferred: aplx-py-project-genie/app.py:12503-12698]`; `[inferred: aplx-react-project-genie/src/services/projectSlaApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:793]` |
| F-010 | Project-Scoped Dashboard | Business | Active | Users view a summary dashboard for a specific project showing key metrics and status. | CT-19 | `/projects/:projectId/dashboard` | `[inferred: aplx-py-project-genie/services/project_dashboard.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectDashboardsApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:856]` |
| F-011 | Delivery Activity View (AMS/Ticket) | Business | Active | Consultants and customers view delivery activities, raise new tickets and manage existing ticket activities within a project. | CT-13, CT-14 | `/projects/delivery/:projectId`, `/projects/delivery/:projectId/tickets/new`, `/projects/delivery/:projectId/tickets/:activityId` | `[inferred: aplx-react-project-genie/src/pages/templates/ProjectTemplateDeliveries.tsx:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:671-692]` |
| F-012 | Task Attributes Management | Business | Active | Users view and manage custom task attributes attached to plan items. | CT-14 | `/projects/:projectId/task-attributes`, `/master-data/task-attributes` | `[inferred: aplx-py-project-genie/services/project_plan_additional_attributes.py:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:420,774]` |
| F-013 | Customer Management | Business | Active | Administrators manage customer organisations, assign them to projects, and control bulk assignments. | CT-17 (user sync) | `/master-data/customers` | `[inferred: aplx-py-project-genie/services/customer_service.py:1]`; `[inferred: aplx-py-project-genie/app.py:92]`; `[inferred: aplx-react-project-genie/src/App.tsx:978]` |

---

## 3. Template Management

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-014 | Deliverable Templates | Business | Active | Users create and manage reusable deliverable templates (document blueprints) that specify the structure and prompts for AI document generation. | CT-09 | `/templates/deliverables`, `/templates/deliverables/new`, `/templates/deliverables/:id/edit`, `/templates/deliverables/preview` | `[inferred: aplx-py-project-genie/services/deliverable_template.py:1]`; `[inferred: aplx-react-project-genie/src/services/deliverableTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:276]` |
| F-015 | Task Group Templates | Business | Active | Users define reusable task-group and task templates that can be applied to project plan items. | CT-10 | `/templates/tasks`, `/templates/tasks/create`, `/templates/tasks/:id`, `/templates/tasks/:id/edit` | `[inferred: aplx-py-project-genie/services/task_group_template.py:1]`; `[inferred: aplx-react-project-genie/src/services/taskTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:547]` |
| F-016 | Workflow Templates | Business | Active | Users design and manage reusable workflow templates consisting of agent-step and people-step nodes and connections. | CT-11 | `/templates/workflow`, `/templates/workflow/create`, `/templates/workflow/:id`, `/templates/workflow/:id/edit`, `/templates/agents` | `[inferred: aplx-py-project-genie/services/workflow_template.py:1]`; `[inferred: aplx-react-project-genie/src/services/workflowTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:473]` |
| F-017 | Form Templates | Business | Active | Users build and manage configurable form templates (data-capture forms) that can be attached to project plan items. | CT-12 | `/templates/forms`, `/templates/forms/create`, `/templates/forms/:id/edit` | `[inferred: aplx-py-project-genie/services/form_template.py:1]`; `[inferred: aplx-react-project-genie/src/services/formTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:905]` |
| F-018 | Project Templates | Business | Active | Users create and manage project-level templates that pre-populate a project plan with workstreams and activities. | CT-14 | `/templates/projects`, `/templates/projects/create`, `/templates/projects/:id/edit`, `/templates/projects/:id/deliverables` | `[inferred: aplx-py-project-genie/services/task_group_template.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:429]` |
| F-019 | Plan Item Form Designer | Business | Active | Users design and fill data-capture forms directly on plan items with a drag-and-drop form designer. | CT-16 | `/projects/:projectId/form-designer/:activityId`, `/projects/:projectId/form-calendar/:activityId` | `[inferred: aplx-py-project-genie/app.py:10923]`; `[inferred: aplx-react-project-genie/src/App.tsx:751,759]` |
| F-020 | Workshop Templates | Business | Legacy stub | Frontend pages for creating and editing workshop templates exist; the supporting service file (`workshopApi.ts`) uses a hardcoded `/api/v1` path with raw `fetch` and is not connected to the FastAPI backend. | — | `/templates/workshops`, `/templates/workshops/new`, `/templates/workshops/:id/edit` | `[inferred: aplx-react-project-genie/src/services/workshopApi.ts:151]`; `[inferred: aplx-react-project-genie/src/App.tsx:388]`; `[inferred: aplx-react-project-genie/src/pages/templates]` |
| F-021 | Session Templates | Business | Legacy stub | Frontend pages for session templates exist; the backing service (`sessionApi.ts`) uses a mix of live Axios calls and legacy `/api/v1` raw-fetch calls. | — | `/templates/sessions`, `/templates/sessions/new`, `/templates/sessions/:id/edit` | `[inferred: aplx-react-project-genie/src/services/sessionApi.ts:355]`; `[inferred: aplx-react-project-genie/src/App.tsx:323]` |

---

## 4. AI-Assisted Delivery

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-022 | AI Delivery Output Lifecycle | Business | Active | Delivery managers start AI-driven document generation jobs (delegated to N8N), monitor status, preview content, publish drafts, revise via chat and retry failed jobs. | CT-22 | `/projects/:projectId/ai-enabled-delivery` | `[inferred: aplx-py-project-genie/app.py:13500-13699]`; `[inferred: aplx-py-project-genie/services/n8n_proxy.py:1]`; `[inferred: aplx-react-project-genie/src/services/deliveryApi.ts:76]`; `[inferred: aplx-react-project-genie/src/App.tsx:806]` |
| F-023 | AI Agent Skills Management | Business | Active | Administrators create, version and manage AI agent skill configurations (use-case prompts and parameters) used by IRIS to power AI agents. | CT-35 | Embedded in AI agent page; `/templates/agents` (synced agents view) | `[inferred: aplx-py-project-genie/services/ai_agent_skills.py:1]`; `[inferred: aplx-react-project-genie/src/services/aiAgentSkillsApi.ts:42]`; `[inferred: aplx-react-project-genie/src/App.tsx:505]` |
| F-024 | Deliverable Document Generation | Business | Active | Users generate a document from a deliverable template, configured for a specific project plan item, via the deliverables page. | CT-41 | `/deliverables`, `/deliverables/generate` | `[inferred: aplx-py-project-genie/app.py:10800-10918]`; `[inferred: aplx-react-project-genie/src/pages/deliverables/DocumentGeneratorPage.tsx:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:265]` |
| F-025 | AI Task Agent (IRIS-powered) | Business | Active | Within a plan item, users launch an IRIS-powered AI agent to generate or assist with the work for that activity, selecting a use case first. | CT-21, CT-35 | `/projects/:projectId/activity/:activityId/ai-agent`, `/projects/:projectId/activity/:activityId/ai-agent/select`, `/templates/projects/:id/activity/:activityId/ai-agent` | `[inferred: aplx-react-project-genie/src/pages/templates/AITaskAgentPage.tsx:1]`; `[inferred: aplx-react-project-genie/src/services/irisAI.ts:411]`; `[inferred: aplx-react-project-genie/src/App.tsx:718]` |
| F-026 | Generic AI Agent (N8N-powered) | Business | Partial | Users launch a generic AI agent that submits jobs to N8N and streams status via Server-Sent Events; the frontend calls `/n8n-proxy/*` endpoints that have no corresponding CT-nn in the provider contract index. | CT-?? (consumer-only: `/n8n-proxy/generic-agent`, `/n8n-proxy/job-stream/{id}`, `/n8n-proxy/export-markdown`, `/n8n-proxy/migrate-form-session`) | `/projects/:projectId/activity/:activityId/ai-agent/generic`, `/projects/:projectId/ai-agent/generic` | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:235]`; `[inferred: aplx-react-project-genie/src/App.tsx:702]` |
| F-027 | AI Workbench Export to Repository | Business | Partial | Users export a completed IRIS AI workbench job result into the project repository; the frontend calls `/ai-workbench/export-job` and `/ai-generation/history`, which have no CT-nn in the provider contract index. | CT-?? (consumer-only: `/ai-workbench/export-job`, `/ai-generation/history`) | Embedded in AI agent pages | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349,18363]` |
| F-028 | Document Summarization | Business | Active | Users summarize uploaded documents; the backend exposes a summarization function via the project repository service. | CT-20 (project repository) | Embedded in repository pages | `[inferred: aplx-py-project-genie/services/document_summarization.py:1]`; `[inferred: aplx-py-project-genie/app.py:19]` |
| F-029 | Business Process Runtime | Business | Active | The system executes a named business process step, triggering downstream actions (form submission, delivery trigger) based on a process event JSON payload. | CT-36 | Embedded in plan item detail views | `[inferred: aplx-py-project-genie/services/business_process_runtime.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:3945]` |

---

## 5. Document & Repository Management

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-030 | Project Repository Management | Business | Active | Users create, browse and manage per-project document repositories with structured folder hierarchies, uploading and downloading files from local storage or SharePoint. | CT-20, CT-05, CT-06, CT-07, CT-08 | `/projects/documents`, `/projects/documents/new`, `/projects/documents/:id` | `[inferred: aplx-py-project-genie/services/project_repository.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:875]` |
| F-031 | Document AI Classification | Business | Partial | Users trigger AI-driven document classification and copy-files operations in the repository; the frontend calls `/repositories/classify/doc-classification` and `/repositories/classify/copy-files`, which have no CT-nn in the provider contract index. | CT-?? (consumer-only: `/repositories/classify/doc-classification`, `/repositories/classify/copy-files`) | Embedded in repository pages | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46-60]` |
| F-032 | Runbook Generation & Management | Business | Active | Within a plan item, users generate, view and version procedure runbooks; the Microsoft Teams transcript of a related meeting can be attached as source material. | CT-32 | Embedded in plan item detail views | `[inferred: aplx-py-project-genie/app.py:4207-4340]`; `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:699-767]` |

---

## 6. Workflow Automation

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-033 | Workflow Agent Step Execution | Business | Active | Within a workflow-driven plan item, the system runs an AI agent step (backed by IRIS/AURA), allows the user to run, regenerate and retry steps, and routes people-step actions to their assignees. | CT-30 | `/projects/:projectId/activity/:activityId/ai-agent` | `[inferred: aplx-py-project-genie/routers/workflow_agent_router.py:1-16]`; `[inferred: aplx-py-project-genie/services/workflow_agent_runner.py:1]`; `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:157]` |
| F-034 | Teams Meeting Scheduling | Business | Active | Users schedule Microsoft Teams meetings from within a plan item, specifying participants and time, via the Microsoft Graph API. | CT-33 | Embedded in plan item detail views | `[inferred: aplx-py-project-genie/services/teams_meeting_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/meetingApi.ts:55]`; `[inferred: aplx-py-project-genie/app.py:14257]` |
| F-035 | Teams Transcript Webhook Processing | System | Active | The system receives and processes inbound Microsoft Graph webhook notifications for Teams meeting transcripts and recordings, downloading the content and storing it for downstream use (e.g. runbook generation). | CT-33 (inbound webhook) | — (backend only; consumer is Microsoft Graph) | `[inferred: aplx-py-project-genie/services/teams_transcript_service.py:1]`; `[inferred: aplx-py-project-genie/app.py:14272-14364]` |
| F-036 | AI Agent Registry (Workflow Designer) | Business | Active | The workflow designer displays available AI agents from the backend agent registry when building workflow templates; the backend exposes `GET /ai-agents` from the workflow agent router. | CT-30 (via workflow_agent_router) | `/templates/workflow/create`, `/templates/agents` (SyncedAgents) | `[inferred: aplx-py-project-genie/routers/workflow_agent_router.py:45]`; `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:147]`; `[inferred: aplx-react-project-genie/src/App.tsx:505]` |

---

## 7. Nova Analytics & Dashboards

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-037 | System Landscape Monitoring (Nova / Cloud ALM) | Business | Active | Users monitor SAP Cloud ALM tenant landscapes, view tenant details and system health data synchronised periodically from SAP Cloud ALM. | CT-23 | `/nova/landscape-monitoring`, `/nova/landscape-monitoring/:tenantId` | `[inferred: aplx-py-project-genie/services/nova/routes.py:1]`; `[inferred: aplx-react-project-genie/src/services/novaApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:1038]` |
| F-038 | Grafana Dashboard Embedding | Business | Active | Users view Grafana dashboards embedded in the Nova landscape monitoring view, with data proxied through the backend Grafana gateway. | CT-28 (Grafana gateway) | `/nova/landscape-monitoring/grafana/:dashboardId` | `[inferred: aplx-py-project-genie/services/nova/grafana_gateway.py:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:1046]` |
| F-039 | External Dashboard Embedding | Business | Partial | The Nova landscape view can embed external (non-Grafana) dashboards; controlled by the `EXTERNAL_DASHBOARDS_ENABLED` feature flag in `consenz_config.ini`. | CT-28 | `/nova/landscape-monitoring/external/:dashboardId` | `[inferred: aplx-py-project-genie/services/nova/routes.py:36]`; `[inferred: aplx-react-project-genie/src/App.tsx:1053]` |
| F-040 | AI-Driven Dashboard V2 | Business | Partial | An AI-generated project dashboard presents charts and insights; the frontend's `novaApi.ts` calls both `/dashboard-v2/*` and Grafana-gateway endpoints, with some routing overlap — full wiring is unconfirmed. | CT-28 | `/dashboard-v2`, `/dashboard-v2/relationships`, `/dashboard-v2/templates` | `[inferred: aplx-py-project-genie/routers/dashboard_v2_router.py:1]`; `[inferred: aplx-react-project-genie/src/services/novaApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:145]` |
| F-041 | Custom Project Dashboard Builder | Business | Active | Administrators build and publish custom project dashboards by selecting metrics, roles and projects; users view the published dashboards. | CT-19 | `/dashboard-manager`, `/dashboard-manager/:dashboardId/builder` | `[inferred: aplx-py-project-genie/services/project_dashboard.py:1]`; `[inferred: aplx-react-project-genie/src/services/projectDashboardsApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:831]` |
| F-042 | AI Chart Generation | Business | Partial | The backend can generate chart data on demand via IRIS/AI; no corresponding consumer service call was found in the frontend service files. | CT-37 | — (no frontend service call found) | `[inferred: aplx-py-project-genie/services/ai_chart_service.py:1]`; `[inferred: aplx-py-project-genie/app.py:85]` |
| F-043 | Analytics & Token Usage Tracking | Business | Partial | The backend records analytics view events and AI token usage, exposing them via API; no consumer service call was found in the frontend service files. | CT-38 | — (no frontend service call found) | `[inferred: aplx-py-project-genie/app.py:85]`; `[inferred: aplx-py-project-genie/schemas.py:1]` |

---

## 8. Third-Party Integrations

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-044 | Jira Integration | Enabler | Active | The system syncs Jira tickets bidirectionally with project plan items on a scheduled basis; administrators configure the connector per project. | CT-24 | `/master-data/projects` (integration config embedded in project settings) | `[inferred: aplx-py-project-genie/services/integrations/connectors/]`; `[inferred: aplx-py-project-genie/services/integrations/sync_manager.py:1]`; `[inferred: aplx-react-project-genie/src/services/integrationsApi.ts:1]` |
| F-045 | ServiceNow Integration | Enabler | Active | The system syncs ServiceNow incidents and change requests with project plan items on a scheduled basis. | CT-24 | Embedded in project integration settings | `[inferred: aplx-py-project-genie/services/integrations/connectors/]`; `[inferred: aplx-py-project-genie/services/integrations/routes.py:1]` |
| F-046 | SAP Cloud ALM Integration | Enabler | Active | The system syncs SAP Cloud ALM tasks and notifications with project data; the nova scheduler periodically pulls system-landscape data from Cloud ALM. | CT-23, CT-24 | `/nova/landscape-monitoring` | `[inferred: aplx-py-project-genie/services/nova/scheduler.py:1]`; `[inferred: aplx-py-project-genie/services/integrations/routes.py:1]` |
| F-047 | Microsoft SharePoint Integration | Enabler | Active | Projects configured with `is_sharepoint=true` download attached files from SharePoint via the Microsoft Graph API instead of local file storage. | CT-07 (file download), CT-20 (project repository) | Embedded in repository and file download flows | `[inferred: aplx-py-project-genie/services/sharepoint_service.py:1]`; `[inferred: aplx-py-project-genie/app.py:340-363]` |
| F-048 | CALM Alerts | Business | Partial | The system manages CALM (Cloud ALM) alerts — creates, lists and operates on alerts via a dedicated sub-router and background worker; no consumer service call was found in the frontend service files. | CT-25 | — (no frontend service call found) | `[inferred: aplx-py-project-genie/services/calm_alerts/routes.py:1]`; `[inferred: aplx-py-project-genie/services/calm_alerts/worker.py:1]` |
| F-049 | Plexus Users Sync | System | Active | Administrators trigger a one-way sync of user accounts from the Plexus platform into Consenz. | CT-17 (users sub-route) | Embedded in user management | `[inferred: aplx-py-project-genie/services/plexus_users.py:1]`; `[inferred: aplx-py-project-genie/schemas.py:258]` |

---

## 9. Knowledge Base

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-050 | Knowledge Base Ingestion | Business | Active | Users ingest documents and ticket data into the LightRAG knowledge graph store for use in KB search and AI generation. | CT-26 | `/nova/knowledge-ingestion` | `[inferred: aplx-py-project-genie/services/knowledge_ingestion_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/knowledgeApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:1070]` |
| F-051 | KB Search (LightRAG-powered) | Business | Active | Users submit natural-language queries to the knowledge base and receive streamed NDJSON answers drawn from the LightRAG graph. | CT-26 (`/kb-search/stream`) | `/nova/global-search` | `[inferred: aplx-py-project-genie/services/kb_search_lightrag.py:1]`; `[inferred: aplx-react-project-genie/src/services/kbSearchApi.ts:30]`; `[inferred: aplx-react-project-genie/src/App.tsx:1021]` |
| F-052 | SAP Notes Search | Business | Active | Users search SAP Notes by natural-language query; the backend maintains an asynchronous job queue for search requests and exposes capabilities and job management endpoints. | CT-27 | `/nova/global-search` (KB search page integrates SAP Notes) | `[inferred: aplx-py-project-genie/routers/sap_notes_router.py:32]`; `[inferred: aplx-react-project-genie/src/services/sapNotesSearch.ts:63]` |
| F-053 | Legacy Global Search | Business | Partial | An older keyword-based global search page exists as a deprecated route; the page is still accessible at `/nova/global-search-legacy` but the new KB search (`F-051`) is the active path. | CT-26 (partial) | `/nova/global-search-legacy` | `[inferred: aplx-react-project-genie/src/App.tsx:1029]`; `[inferred: aplx-react-project-genie/src/pages/nova/GlobalSearch.tsx:1]` |

---

## 10. Running Start / Accelerators

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-054 | Running Start Methodology Import | Business | Active | For S4HANA project types, users import the latest published Running Start methodology into the project plan in one click, replacing the existing plan items with the accelerator template. | CT-31 | Embedded in project plan view | `[inferred: aplx-py-project-genie/routers/running_start_router.py:35]`; `[inferred: aplx-react-project-genie/src/services/runningStartApi.ts:1]`; `[inferred: aplx-react-project-genie/src/services/runningStartSyncApi.ts:1]` |

---

## 11. Administration & Master Data

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-055 | Lookup Data Management | System | Active | Administrators create, edit and delete lookup values used throughout the platform (project types, activity statuses, etc.). | CT-03, CT-04 | `/master-data/lookup-values` | `[inferred: aplx-py-project-genie/app.py:279-835]`; `[inferred: aplx-react-project-genie/src/services/lookupApi.ts:92]`; `[inferred: aplx-react-project-genie/src/App.tsx:589]` |
| F-056 | Global Project Status Configuration | Business | Active | Administrators define system-level project status templates (keys and display rules) used across all projects. | CT-40 | `/master-data/project-status` | `[inferred: aplx-py-project-genie/services/global_project_status_service.py:1]`; `[inferred: aplx-react-project-genie/src/services/globalProjectStatusApi.ts:38]`; `[inferred: aplx-react-project-genie/src/App.tsx:999]` |
| F-057 | Relationship Catalog | Business | Active | Users view and manage a catalog of relationships between projects, used for portfolio-level dashboards. | CT-13 (project sub-resource) | `/master-data/relationship-catalog` | `[inferred: aplx-react-project-genie/src/App.tsx:1003]`; `[inferred: aplx-react-project-genie/src/pages/master-data/RelationshipCatalog.tsx:1]` |
| F-058 | Scope Items Management | Business | Active | Users view and manage scope items as master data entries associated with projects. | CT-04 (lookup sub-type) | `/master-data/scope-items` | `[inferred: aplx-react-project-genie/src/App.tsx:581]`; `[inferred: aplx-react-project-genie/src/pages/master-data/ScopeItems.tsx:1]` |
| F-059 | AMS Period Reports | Business | Active | Consultants generate and download PDF AMS (Application Managed Services) period summary reports for a project over a date range. | CT-29 | Embedded in AMS delivery view | `[inferred: aplx-py-project-genie/routers/ams_report_db_router.py:1]`; `[inferred: aplx-react-project-genie/src/services/amsReportApi.ts:26]` |
| F-060 | Project Template Manager (Template-Apply UI) | Business | Active | Users view and manage which templates are applied to a project from a dedicated template-management page. | CT-14, CT-13 | `/project/templates/:projectId` | `[inferred: aplx-react-project-genie/src/App.tsx:847]`; `[inferred: aplx-react-project-genie/src/pages/templates/ProjectTemplateManager.tsx:1]` |
| F-061 | Python Agent (Py Agent) | Business | Active | An AI agent backed by a Python execution engine processes inputs and returns generated outputs; the frontend calls `POST /py-agent/generate` via the custom-endpoint override in `aiAgentApi.ts`. | CT-39 | Embedded in AI agent pages | `[inferred: aplx-py-project-genie/routers/py_agent_router.py:1]`; `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:6459]` |
| F-062 | IRIS AI Proxy | Enabler | Active | All IRIS-powered AI features proxy their requests through the backend IRIS proxy endpoint, which forwards them to the external IRIS AI service and handles binary and streaming responses. | CT-21 | Used by F-022, F-025, F-033 | `[inferred: aplx-py-project-genie/services/iris_ai_proxy.py:1]`; `[inferred: aplx-py-project-genie/schemas.py:6-32]`; `[inferred: aplx-react-project-genie/src/services/irisAI.ts:411]` |
| F-063 | N8N Document Generation Proxy | Enabler | Active | AI delivery jobs delegate document generation to the external N8N service; a background auto-retry scheduler re-attempts failed jobs. | CT-22 (delivery), CT-EXT-02 | Used by F-022, F-026 | `[inferred: aplx-py-project-genie/services/n8n_proxy.py:1]`; `[inferred: aplx-py-project-genie/services/delivery_auto_retry_scheduler.py:1]` |

---

## 12. System: Auth Enforcement, File Upload, Background Jobs, Logging

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-064 | JWT Auth Enforcement | System | Active | Every protected endpoint calls `get_current_user` Depends() to validate the Bearer JWT token; revoked tokens are tracked in an in-memory set (`REVOKED_TOKENS`). | All CT-nn (protected) | — | `[inferred: aplx-py-project-genie/utils.py:23-25]`; `[inferred: aplx-py-project-genie/app.py:280]` |
| F-065 | Temporary & Permanent File Upload | System | Active | Users upload files to a temporary session folder or directly to a permanent project/plan-item path; sessions can be deleted after use. | CT-05, CT-06, CT-07, CT-08 | Embedded in AI agent, repository and deliverable flows | `[inferred: aplx-py-project-genie/services/file_upload.py:1]`; `[inferred: aplx-py-project-genie/app.py:391-651]` |
| F-066 | Background Schedulers | System | Active | Four APScheduler-managed background jobs run periodically: system-landscape sync, knowledge-base reconciliation, delivery auto-retry and Microsoft Teams transcript subscription renewal. | — | — | `[inferred: aplx-py-project-genie/app.py:119-178]`; `[inferred: aplx-py-project-genie/services/nova/scheduler.py:1]`; `[inferred: aplx-py-project-genie/services/reconciliation_scheduler.py:1]`; `[inferred: aplx-py-project-genie/services/delivery_auto_retry_scheduler.py:1]`; `[inferred: aplx-py-project-genie/services/teams_transcript_service.py:1]` |
| F-067 | Integration Ticket Sync Scheduler | System | Active | A startup scheduler periodically pulls and pushes ticket data between Consenz plan items and configured external connectors (Jira, ServiceNow, SAP Cloud ALM). | CT-24 (integrations) | — | `[inferred: aplx-py-project-genie/services/integrations/sync_manager.py:1]`; `[inferred: aplx-py-project-genie/app.py:132]` |
| F-068 | CALM Alerts Background Worker | System | Active | A dedicated background worker processes queued CALM alert operations asynchronously; it starts at application startup and stops at shutdown. | CT-25 | — | `[inferred: aplx-py-project-genie/services/calm_alerts/worker.py:1]`; `[inferred: aplx-py-project-genie/app.py:144-152]` |
| F-069 | Structured Logging (ApiLogger) | System | Active | All route handlers and services emit JSON-structured, daily-rotating log entries via the `ApiLogger` class; log entries include user ID, operation and entity IDs. | — | — | `[inferred: aplx-py-project-genie/api_logger.py:56]`; `[inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:3]` |
| F-070 | LightRAG Knowledge Graph Store | Enabler | Active | A second PostgreSQL connection pool dedicated to the LightRAG schema powers knowledge-graph storage and retrieval for KB search and knowledge ingestion features. | CT-26 (knowledge) | — | `[inferred: aplx-py-project-genie/database/db.py:167-296]`; `[inferred: aplx-py-project-genie/config.py:110-165]` |

---

## 13. Legacy Stubs

These features have frontend pages and service files but the service files are not wired to the FastAPI backend at `/api/dev/v1`; they use hardcoded legacy paths (`/api` or `/api/v1`) with raw `fetch`. They are classified as `Legacy stub` and nominated for retirement or migration in Adoption Task 0.

| Feature ID | Name | Type | Status | Description | Backend routes (CT-nn) | Frontend pages | Evidence |
|---|---|---|---|---|---|---|---|
| F-071 | Workshop Management (Legacy) | Business | Legacy stub | Frontend pages for creating, browsing and viewing workshops exist; the service file (`api.ts`, `databaseApi.ts`) calls `/api/workshops` with raw `fetch` — not the FastAPI backend. No CT-nn corresponds to `/api/workshops`. | — | `/workshops`, `/workshops/new`, `/workshops/:workshopId` | `[inferred: aplx-react-project-genie/src/services/api.ts:4]`; `[inferred: aplx-react-project-genie/src/services/databaseApi.ts:1]`; `[inferred: aplx-react-project-genie/src/App.tsx:179]` |
| F-072 | Session Management (Legacy) | Business | Legacy stub | Frontend pages for creating and viewing workshop sessions and facilitator sessions exist; `sessionApi.ts` uses a mix of live Axios calls and legacy `/api/v1` raw-fetch calls for comment endpoints. | — | `/sessions`, `/sessions/create`, `/sessions/:sessionId`, `/facilitator/sessions` | `[inferred: aplx-react-project-genie/src/services/sessionApi.ts:355]`; `[inferred: aplx-react-project-genie/src/services/workshopApi.ts:151]`; `[inferred: aplx-react-project-genie/src/App.tsx:213]` |
| F-073 | Attachment Management (Legacy) | Business | Legacy stub | An attachment service file exists that calls `/api/v1/attachments/*` with raw `fetch`; the path does not match the FastAPI backend (`/api/dev/v1`). No corresponding backend route or CT-nn found. | — | — (no dedicated frontend page; embedded in legacy session/workshop pages) | `[inferred: aplx-react-project-genie/src/services/attachmentApi.ts:4]` |
| F-074 | Document Library v1 (Legacy) | Business | Legacy stub | A document service file exists that calls `/api/v1/documents/*` with raw `fetch`; the path does not match the FastAPI backend. No corresponding backend route or CT-nn found. | — | — (no dedicated frontend page at `/dev`) | `[inferred: aplx-react-project-genie/src/services/documentApi.ts:34]` |

---

## Unresolved consumer-only endpoints

The following consumer-only endpoints (from D13-consumer §Unmatched) are accounted for in features above but not yet matched to a CT-nn because no provider entry was found in CT-01 to CT-41:

| Endpoint | Method | Feature | Mismatch type |
|---|---|---|---|
| `/validate-email` | POST | F-001 | Path mismatch: provider CT-02 is `/send-otp` |
| `/ai-agents` (list) | GET | F-036 | Consumer-only: now evidenced in `workflow_agent_router.py:45` |
| `/n8n-proxy/generic-agent` | POST | F-026 | Consumer-only: no CT-nn |
| `/n8n-proxy/job-stream/{jobId}` | GET (SSE) | F-026 | Consumer-only: no CT-nn |
| `/n8n-proxy/export-markdown` | POST | F-026 | Consumer-only: no CT-nn |
| `/n8n-proxy/migrate-form-session` | PATCH | F-026 | Consumer-only: no CT-nn |
| `/ai-workbench/export-job` | POST | F-027 | Consumer-only: no CT-nn |
| `/ai-generation/history` | GET | F-027 | Consumer-only: no CT-nn |
| `/repositories/classify/doc-classification` | POST | F-031 | Consumer-only: no CT-nn |
| `/repositories/classify/copy-files` | POST | F-031 | Consumer-only: no CT-nn |

---

## Provider-only contracts (no consumer service call found)

| CT-nn | Feature | Note |
|---|---|---|
| CT-25 | F-048 (CALM Alerts) | No consumer service call found in `src/services/`; may be called from component-level code or be backend-to-backend |
| CT-37 | F-042 (AI Chart Generation) | No consumer service call found; may be called from component-level code |
| CT-38 | F-043 (Analytics & Token Usage) | No consumer service call found; may be called from component-level code |

---

## Feature count summary

| Group | Features | Active | Partial | Legacy stub |
|---|---|---|---|---|
| 1. Authentication & User Management | 3 | 3 | 0 | 0 |
| 2. Project Management | 10 | 10 | 0 | 0 |
| 3. Template Management | 8 | 6 | 0 | 2 |
| 4. AI-Assisted Delivery | 8 | 5 | 3 | 0 |
| 5. Document & Repository Management | 3 | 2 | 1 | 0 |
| 6. Workflow Automation | 4 | 4 | 0 | 0 |
| 7. Nova Analytics & Dashboards | 7 | 3 | 4 | 0 |
| 8. Third-Party Integrations | 6 | 5 | 1 | 0 |
| 9. Knowledge Base | 4 | 3 | 1 | 0 |
| 10. Running Start / Accelerators | 1 | 1 | 0 | 0 |
| 11. Administration & Master Data | 10 | 10 | 0 | 0 |
| 12. System Features | 7 | 7 | 0 | 0 |
| 13. Legacy Stubs | 4 | 0 | 0 | 4 |
| **Total** | **75** | **59** | **10** | **6** |

Note: The table above shows 6 legacy stubs (F-020, F-021 in Group 3, plus F-071–F-074 in Group 13). Groups 3 contains 2 (F-020 Workshop Templates, F-021 Session Templates) and Group 13 contains 4, summing to 6 total legacy stub features.

---

## Gap list

| Item | What the sources did not supply | Suggested source |
|---|---|---|
| CT-25, CT-37, CT-38 consumer calls | Only service files were surveyed; calls may exist in component-level code | Frontend developer survey at Adoption Task 0 |
| CT-02 endpoint name (`/send-otp` vs `/validate-email`) | Mismatch between provider and consumer; correct path not confirmed | Architect / backend developer |
| `/n8n-proxy/*` endpoints on provider side | Four N8N proxy paths called by frontend have no CT-nn | Architect to add to D13 at first Design & Guardrail gate |
| `/ai-workbench/export-job` and `/ai-generation/history` on provider side | No CT-nn found | Architect to add to D13 |
| `/repositories/classify/*` on provider side | No CT-nn found | Architect to extend CT-20 or add new CT |
| Workshop and session backend routes | Whether `/api/workshops` and `/api/sessions` exist as separate services | Architect / platform owner |
| Feature flags beyond `EXTERNAL_DASHBOARDS_ENABLED` | No other feature flags found in code | Developer review |
| AURA agent feature surface | `aura_agent_client.py` imported but no dedicated route found | Architect |
| LibreChat integration | `librechat_enabled` field in schemas; `VITE_LIBRECHAT_URL` in env; no routes found | Developer |

---

## Open questions

| # | Question | Who should answer | Needed by |
|---|---|---|---|
| 1 | Is the correct OTP send path `/send-otp` (backend CT-02) or `/validate-email` (frontend call)? | Architect / backend developer | Adoption Task 0 |
| 2 | Do the `/n8n-proxy/*` endpoints exist in the backend today (possibly in app.py beyond line 300)? | Backend developer | Adoption Task 0 |
| 3 | Do `/ai-workbench/export-job` and `/ai-generation/history` exist in the backend? | Backend developer | Adoption Task 0 |
| 4 | What does AURA agent do and which features depend on it? | Architect | First Design & Guardrail gate |
| 5 | Is LibreChat (`librechat_enabled` field) an active integration or dead code? | Developer | Adoption Task 0 |
| 6 | Are workshop and session management backed by a separate legacy service (not the FastAPI backend)? | Architect / platform owner | Adoption Task 0 |
| 7 | Do CT-25, CT-37, CT-38 have consumer calls in component-level React code not covered by the services survey? | Frontend developer | Adoption Task 0 |

---

## Traceability

- Up: D10 (architecture — component list), D13-provider (CT-01 to CT-41), D13-consumer (frontend service calls, mismatches), GAP-REPORT (gap list, legacy stubs)
- Down: D5 (product build plan — release and MoSCoW assignment, to be produced at Discover & Frame gate), Adoption Task 0 (characterization areas, contract tests)

---

## Quality checklist

- [x] Every feature has an F-nnn ID, a type, a status and at least one evidence citation
- [x] All 41 provider CT-nn accounted for in the feature table (some span multiple features)
- [x] Consumer-only endpoints from D13-consumer §Unmatched are assigned to features or noted as unresolved
- [x] The 6 legacy-stub features (5 service files → F-020, F-021, F-071–F-074) are recorded as `Legacy stub`
- [x] No feature invented without code evidence
- [x] Provider-only CT-25, CT-37, CT-38 recorded as features (F-048, F-042, F-043) with status `Partial`
- [x] Every statement in Reconstruct mode carries a provenance tag
- [x] Gap list records what sources did not supply
- [x] Open questions record what needs a person to answer
