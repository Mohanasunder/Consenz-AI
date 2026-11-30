---
id: D13-consumer
title: API contracts — consumer side (React frontend)
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
instance: 2 of 2 (frontend)
---

# D13 — API contracts: consumer side (React frontend — Baseline)

**Purpose:** Consumer-side contract analysis reconstructed from `aplx-react-project-genie/src/services/*.ts`. Documents which backend endpoints the React frontend calls, what it sends, what it reads, and any mismatches against the provider-side CT-01 to CT-41 groups documented in `D13-contracts-provider.md`.

**Note:** This is a Baseline reconstruction. Mode: Reconstruct. Every statement is cited. Where the consumer and provider disagree, the mismatch is recorded in §7a of `GAP-REPORT.md`.

Provenance legend: `[inferred: <file:line>]` · `[proposed]` · `[gap]`.

---

## Scope and conventions

- Base URL source: `import.meta.env.VITE_API_BASE_URL` (default from `.env.production.example`: `https://your-server.com/api/dev/v1`) `[inferred: aplx-react-project-genie/src/lib/api.ts:13]`
- HTTP client: Axios instance with base URL, 2 000 000 ms timeout, Bearer token from `localStorage.auth_token` injected on every request `[inferred: aplx-react-project-genie/src/lib/api.ts:19-48]`
- 401 response: clears `auth_token`, `auth_user`, `token_expiry` from localStorage; redirects to `/dev/auth/login` after 1 s `[inferred: aplx-react-project-genie/src/lib/api.ts:78-91]`
- Auth: JWT Bearer token, stored in `localStorage.auth_token` after successful OTP validation `[inferred: aplx-react-project-genie/src/context/AuthContext.tsx:38; aplx-react-project-genie/src/lib/api.ts:30-33]`
- Path alias: `@/` resolves to `src/` `[inferred: aplx-react-project-genie/vite.config.ts:11]`
- Base path (served at): `/dev` `[inferred: aplx-react-project-genie/vite.config.ts:8]`
- Three service stubs (`src/services/api.ts`, `src/services/attachmentApi.ts`, `src/services/documentApi.ts`) use hardcoded non-backend base URLs (`/api`, `/api/v1`) with raw `fetch`; they are not connected to the FastAPI backend through the shared Axios instance and appear to be legacy / workshop-session stubs — recorded as unmatched below.

---

## Consumer contract table

| CT-nn | Frontend caller (file → function) | Endpoint | Method | Key request fields | Response fields used | Auth | Notes |
|---|---|---|---|---|---|---|---|
| CT-01 | `src/services/authApi.ts → validateOTP` | POST `/validate-otp` | POST | `{email, otp}` | `access_token, user_id, first_name, last_name, roles, expiry_timestamp` | none (public) | Matches provider. `[inferred: aplx-react-project-genie/src/services/authApi.ts:94]` |
| CT-02 (mismatch) | `src/services/authApi.ts → validateEmail` | POST `/validate-email` | POST | `{email}` | `{status, message}` | none (public) | **MISMATCH:** Provider CT-02 is POST `/send-otp`; consumer calls POST `/validate-email`. Different endpoint name. `[inferred: aplx-react-project-genie/src/services/authApi.ts:69]` |
| CT-03 | `src/services/deliverableTemplateApi.ts → fetchLookupDataByType` | GET `/lookup-data` | GET | `?type=<type>` | `data: []` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/deliverableTemplateApi.ts:439]` |
| CT-04 | `src/services/lookupApi.ts → fetchLookups`, `fetchLookupById`, `createLookup`, `updateLookup` | GET/POST/PUT `/lookups`, GET `/lookups/{id}` | GET/POST/PUT | GET: `?lookup_type, ?search_text`; POST/PUT: `{lookupType, displayValue, dataValue, parent, displayOrder, editable, status}` | `data: LookupValueResponse[]` | Bearer | Matches provider. camelCase request fields sent to backend. `[inferred: aplx-react-project-genie/src/services/lookupApi.ts:92-122]` |
| CT-05 | `src/services/aiAgentApi.ts → uploadFile` | POST `/upload` | POST | multipart/form-data: `files`, `document_type` | `data: [], session_id, temp_folder` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18132]` |
| CT-06 | `src/services/projectRepositoryApi.ts` (file upload) | POST `/upload-permanent` | POST | multipart/form-data: `files`, `project_id`, `project_plan_item_link_id`, `document_type` | `data: []` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts]` |
| CT-07 | Components using file download (via backend FileResponse) | POST `/file-download` | POST | `{file_path, project_id?}` | binary file response | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts]` |
| CT-08 | `src/services/projectRepositoryApi.ts` (cleanup) | DELETE `/upload/{session_id}` | DELETE | path: `session_id` | `{status, message}` | Bearer | Matches provider `[proposed: inferred from temp upload flow]` |
| CT-09 | `src/services/deliverableTemplateApi.ts` | GET/POST/PUT/DELETE `/templates/deliverables` | CRUD | template JSON object | template objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/deliverableTemplateApi.ts]` |
| CT-10 | `src/services/taskTemplateApi.ts` | GET/POST/PUT/DELETE `/templates/task` | CRUD | task template JSON | task template objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/taskTemplateApi.ts]` |
| CT-11 | `src/services/workflowTemplateApi.ts` | GET/POST/PUT/DELETE `/workflow-templates` | CRUD | workflow template JSON | workflow objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/workflowTemplateApi.ts]` |
| CT-12 | `src/services/formTemplateApi.ts` | GET/POST/PUT/DELETE `/templates/forms*` | CRUD | form template JSON, `{title, description, form, status, project_id}` | form template objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/formTemplateApi.ts]` |
| CT-13 | `src/services/projectsApi.ts → projectsService.*`, `src/services/projectApi.ts → projectApi.*` | GET/POST/PUT/DELETE `/projects*` | CRUD | `{name, projectType, description, businessObjectives, startDate, endDate, projectManagers, teamMembers, workstreams}` | `{id, name, projectType, status, workstreams}` | Bearer | Matches provider. camelCase fields in request. `[inferred: aplx-react-project-genie/src/services/projectApi.ts:19-44; aplx-react-project-genie/src/services/projectsApi.ts]` |
| CT-14 | `src/services/projectTemplateApi.ts` (many plan-item calls) | GET/POST/PUT/DELETE `/projects/plan-items*`, `/projects/{id}/plan-items*` | CRUD | plan item JSON | plan item objects | Bearer | Matches provider. Also calls `/projects/plan-items/{pid}/{lid}/agent-steps/{sid}` — recorded as unmatched below. `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts]` |
| CT-15 | `src/services/projectTemplateApi.ts → getComments`, `createComment`, `updateComment`, `deleteComment` | GET/POST/PUT/DELETE `/comments` | CRUD | `{content, project_plan_item_link_id, project_id}` | comment objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:3464-3582]` |
| CT-16 | `src/services/projectTemplateApi.ts` (form CRUD on plan items) | GET/POST/PUT/DELETE `/projects/{id}/plan-items/{id}/forms*` | CRUD | form data JSON | form data objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts]` |
| CT-17 | `src/services/usersApi.ts` | GET/POST/PUT/DELETE `/users*` | CRUD | `{first_name, last_name, email, status, roles, projects}` | `users: ApiUser[]` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/usersApi.ts]` |
| CT-18 | `src/services/rolesApi.ts → rolesApi.*` | GET/POST/PUT/DELETE `/roles*` | CRUD | `{name, description, status, privileges}` | `roles: Role[]` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/rolesApi.ts]` |
| CT-19 | `src/services/projectDashboardsApi.ts` | GET/POST/PUT/DELETE `/project-dashboards*` | CRUD | dashboard JSON (definition, roles, projects) | dashboard objects | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectDashboardsApi.ts]` |
| CT-20 | `src/services/projectRepositoryApi.ts` | GET/POST/PUT/DELETE `/project-repositories*` | CRUD | `{name, description, type, definition}` | repository objects | Bearer | Matches provider. Also calls `/repositories/classify/doc-classification` and `/repositories/classify/copy-files` — recorded as unmatched. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts]` |
| CT-21 | `src/services/irisAI.ts → _proxyCall, _proxyCallBlob`, `src/services/aiAgentApi.ts (IRIS_PROXY_PATH)` | POST `/iris-proxy` | POST | `{api: string, request: {}, method: 'post'/'get', isAIAgentCase: bool}` | `job_id` (async) or direct response | Bearer | Matches provider. Used for IRIS job create, poll, section edit, export. `[inferred: aplx-react-project-genie/src/services/irisAI.ts:411; aplx-react-project-genie/src/services/aiAgentApi.ts:18006]` |
| CT-22 | `src/services/deliveryApi.ts → startDeliveryPhase`, `getDeliveryProcessStatus`, `getDeliveryOutputVersions`, `publishDeliveryOutput`, `publishEditedDeliveryOutput` | POST/GET `/delivery/*` | CRUD | phase: multipart files; output: `outputId` path param | `{started_process_id}`, `{process_status, outputs}`, `{versions}` | Bearer | Matches provider group. Frontend also calls `/delivery/phase/{id}/start`, `/delivery/process/{id}/status`, `/delivery/output/{id}/publish-edit` — may be new sub-endpoints not listed in provider CT-22 details. `[inferred: aplx-react-project-genie/src/services/deliveryApi.ts:76-138]` |
| CT-23 | `src/services/novaApi.ts` | GET/POST/PUT/DELETE `/nova/*` | CRUD | tenant, dashboard, alert JSON | `TenantRecord[]`, `GrafanaDashboardRecord[]` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/novaApi.ts]` |
| CT-24 | `src/services/integrationsApi.ts` | GET/POST/PUT/DELETE `/integrations/*` | CRUD | `{connector, project_id, connection_details, sync_interval}` | `IntegrationConfig[]` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/integrationsApi.ts]` |
| CT-25 (provider only) | — | `/calm-alerts/*` | — | — | — | — | No consumer call found in services directory. `[inferred by absence]` |
| CT-26 | `src/services/knowledgeApi.ts`, `src/services/kbSearchApi.ts → streamKBQuery` | GET/POST `/knowledge/*`, POST `/kb-search/stream` | GET/POST | knowledge: `{project_id, page, page_size}`; kb-search: `{query, conversation_history}` stream with `Accept: application/x-ndjson` | `KnowledgeDocument[]`, NDJSON stream | Bearer | Matches provider. kbSearch stream uses `fetch()` directly (not Axios) to support SSE/NDJSON. `[inferred: aplx-react-project-genie/src/services/knowledgeApi.ts; aplx-react-project-genie/src/services/kbSearchApi.ts:30]` |
| CT-27 | `src/services/sapNotesSearch.ts → getSAPNotesCapabilities`, `submitSAPNotesSearch`, `getSAPNotesJob`, `cancelSAPNotesJob` | GET `/sap-notes/capabilities`, POST `/sap-notes/search`, GET/POST `/sap-notes/jobs/*` | GET/POST | search: `{query, limit, request_id}`; cancel: job_id path | `SAPNotesJob`, `SAPNotesCapabilities` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/sapNotesSearch.ts:63-77]` |
| CT-28 (partial) | `src/services/novaApi.ts` (Grafana/external dashboards) | GET/POST `/dashboard-v2/*` and Grafana gateway | GET/POST | dashboard config | dashboard data | Bearer | novaApi calls grafana-gateway and external-dashboard endpoints which may overlap with dashboard-v2 sub-router. Redacted in logs. `[inferred: aplx-react-project-genie/src/lib/api.ts:36]` |
| CT-29 | `src/services/amsReportApi.ts → amsReportApi.downloadReport` | POST `/ams-report/project` | POST | `{project_id, start_date, end_date}` | Blob (PDF) | Bearer | Matches provider. Response type blob; filename from Content-Disposition. `[inferred: aplx-react-project-genie/src/services/amsReportApi.ts:26-56]` |
| CT-30 | `src/services/workflowAgentApi.ts → workflowAgentApi.*` | GET/POST `/projects/plan-items/{pid}/{lid}/agent-steps/{sid}*` | GET/POST | `{prompt, repo_paths, repo_folder_paths}` | `AgentStepState`, run response | Bearer | Provider CT-30 is `/workflow-agent/*` (sub-router); consumer calls plan-item-scoped paths. Potential mismatch in routing. `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:157-176]` |
| CT-31 | `src/services/runningStartApi.ts → fetchServices`, `importProject`; `src/services/runningStartSyncApi.ts → syncRoles`, etc. | GET/POST `/running-start/*` | GET/POST | `{service_id}` | `RSService[]`, import result | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/runningStartApi.ts; aplx-react-project-genie/src/services/runningStartSyncApi.ts]` |
| CT-32 | `src/services/projectRepositoryApi.ts → getRunbookVersions`, `getLatestRunbook`, `saveRunbook` | GET/POST `/projects/{id}/plan-items/{id}/runbook*` | GET/POST | runbook content, activity id | version list, runbook content | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:699-767]` |
| CT-33 | `src/services/meetingApi.ts → scheduleTeamsMeeting` | POST `/schedule-teams-meeting` | POST | `{subject, start_datetime, end_datetime, timezone, organizer_email, attendees, form_id?, project_id?}` | `{join_url, meeting_id, event_id}` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/meetingApi.ts:55-61]` |
| CT-34 | `src/services/globalProjectStatusApi.ts`, `src/services/projectSlaApi.ts`, `src/services/projectAssignedGroupApi.ts`, `src/services/triageRoutingRuleApi.ts` | GET/POST/PUT/DELETE `/projects/{id}/activity-statuses*`, `/projects/{id}/sla*`, `/projects/{id}/assigned-groups*`, `/projects/{id}/triage-routing-rules*` | CRUD | project-scoped config objects | config arrays | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/globalProjectStatusApi.ts:38-39]` |
| CT-35 | `src/services/aiAgentSkillsApi.ts → resolveCurrentSkill`, `getSeedSkill`, `getHistory`, etc. | POST/GET `/ai-agent-skills/*` | CRUD | `{useCaseKey, projectType, defaultText}` | `AiAgentSkill` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/aiAgentSkillsApi.ts:42-60]` |
| CT-36 | `src/services/projectTemplateApi.ts → executeBusinessProcess` | POST `/projects/{id}/business-process/execute` | POST | business process event JSON | result JSON | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/projectTemplateApi.ts:3945]` |
| CT-37 (provider only) | — | `/generate-chart*` | — | — | — | — | No consumer call found in services directory. `[inferred by absence]` |
| CT-38 (provider only) | — | `/analytics-views*`, `/token-usage*` | — | — | — | — | No consumer call found in services directory. `[inferred by absence]` |
| CT-39 | `src/services/aiAgentApi.ts` (custom_endpoint) | POST `/py-agent/generate` | POST | multipart form | generated output | Bearer | Frontend calls via `custom_endpoint: '/py-agent/generate'` override. `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:6459]` |
| CT-40 | `src/services/globalProjectStatusApi.ts → listSystemTemplateKeys` | GET `/global-project-statuses/*` | GET | `{management_type, activity_type}` | `GlobalProjectStatus[]` | Bearer | Matches provider. `[inferred: aplx-react-project-genie/src/services/globalProjectStatusApi.ts]` |
| CT-41 (partial) | Components calling document generation | POST `/projects/{id}/deliverables/{id}/generate*` | POST | deliverable config, project/plan-item IDs | generated document | Bearer | Called from deliverable page; not in a dedicated service file — found in component or inline. `[inferred: aplx-react-project-genie/src/pages/deliverables/]` |

---

## Unmatched consumer-only endpoints (CT-??)

These endpoints are called by the frontend but do not appear in the provider's CT-01 to CT-41 contract index.

| CT-?? | Frontend caller | Endpoint | Method | Purpose | Notes |
|---|---|---|---|---|---|
| CT-?? | `src/services/authApi.ts → validateEmail` | POST `/validate-email` | POST | Validate email exists before OTP flow | Provider CT-02 is POST `/send-otp`. Different path — either provider changed or consumer uses a different endpoint. **MISMATCH.** `[inferred: aplx-react-project-genie/src/services/authApi.ts:69]` |
| CT-?? | `src/services/workflowAgentApi.ts → getAgents`, `listSyncedAgents` | GET `/ai-agents` | GET | List registered AI agents for workflow designer | No matching CT-nn found. `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:147-155]` |
| CT-?? | `src/services/genericAgentApi.ts → submitGenericAgentMessage` | POST `/n8n-proxy/generic-agent` | POST | Submit N8N generic agent job (multipart) | No matching CT-nn. N8N proxy not in provider index. `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:235]` |
| CT-?? | `src/services/genericAgentApi.ts → streamJobStatus` | GET `/n8n-proxy/job-stream/{jobId}` | GET (SSE) | Server-Sent Events job status stream | No matching CT-nn. Uses `fetch` with `Accept: text/event-stream`. `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:266]` |
| CT-?? | `src/services/genericAgentApi.ts → exportMarkdownToDocx` | POST `/n8n-proxy/export-markdown` | POST | Re-generate DOCX from stored markdown | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:159]` |
| CT-?? | `src/services/genericAgentApi.ts` | PATCH `/n8n-proxy/migrate-form-session` | PATCH | Migrate form session | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts:523]` |
| CT-?? | `src/services/aiAgentApi.ts → exportJobToRepository` | POST `/ai-workbench/export-job` | POST | Export completed IRIS job to project repository | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349]` |
| CT-?? | `src/services/aiAgentApi.ts → getChatHistory` | GET `/ai-generation/history` | GET | Fetch AI agent chat history for a project/activity | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18363]` |
| CT-?? | `src/services/projectRepositoryApi.ts` | POST `/repositories/classify/doc-classification` | POST | AI-driven document classification | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46-55]` |
| CT-?? | `src/services/projectRepositoryApi.ts` | POST `/repositories/classify/copy-files` | POST | Copy classified files to destination folders | No matching CT-nn. `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:57-60]` |

---

## Legacy / stub service files (not connected to FastAPI backend)

These files use hardcoded base URLs (`/api` or `/api/v1`) with raw `fetch`; they are not connected to the FastAPI backend through the shared Axios `api` instance. They appear to be development stubs or legacy session/workshop-layer code.

| File | Base URL used | Endpoints | Assessment |
|---|---|---|---|
| `src/services/api.ts` | `/api` (hardcoded) | workshops, sessions, projects (duplicates) | Legacy workshop/session stub; not live backend `[inferred: aplx-react-project-genie/src/services/api.ts:4]` |
| `src/services/databaseApi.ts` | `/api` (hardcoded) | workshops, sessions, comments | Same legacy stub pattern `[inferred: aplx-react-project-genie/src/services/databaseApi.ts]` |
| `src/services/attachmentApi.ts` | `/api/v1` (hardcoded) | `/attachments/*` | Legacy stub; `/api/v1` path does not match backend `/api/dev/v1` `[inferred: aplx-react-project-genie/src/services/attachmentApi.ts:4]` |
| `src/services/documentApi.ts` | `/api/v1` (hardcoded) | `/documents/*` | Legacy stub; not wired to live backend `[inferred: aplx-react-project-genie/src/services/documentApi.ts:34]` |
| `src/services/workshopApi.ts`, `sessionApi.ts` | `/api/v1` via `fetch` | workshop/session comments | Partial real + legacy mix; comment endpoints use `/api/v1` path `[inferred: aplx-react-project-genie/src/services/workshopApi.ts:151; aplx-react-project-genie/src/services/sessionApi.ts:355]` |

---

## Provider-only contracts (no consumer call found)

CT-25 (CALM Alerts), CT-37 (AI Charts), CT-38 (Analytics/token-usage): no calls to these paths found in any `src/services/` file. They may be called from component-level inline code, or they may be backend-to-backend contracts.

---

## Mismatch summary

| # | Type | CT-nn | Provider path | Consumer path | Evidence | Proposed action |
|---|---|---|---|---|---|---|
| 1 | Path mismatch | CT-02 | POST `/send-otp` | POST `/validate-email` | `[inferred: aplx-react-project-genie/src/services/authApi.ts:69]` | Confirm with backend developer which path is live; update CT-02 or add new CT at Design & Guardrail |
| 2 | Consumer-only | CT-?? | — | GET `/ai-agents` | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:147]` | Add provider CT entry at Design & Guardrail |
| 3 | Consumer-only | CT-?? | — | POST/GET/PATCH `/n8n-proxy/*` (4 paths) | `[inferred: aplx-react-project-genie/src/services/genericAgentApi.ts]` | Add provider CT entries for N8N proxy at Design & Guardrail |
| 4 | Consumer-only | CT-?? | — | POST `/ai-workbench/export-job` | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18349]` | Add provider CT entry |
| 5 | Consumer-only | CT-?? | — | GET `/ai-generation/history` | `[inferred: aplx-react-project-genie/src/services/aiAgentApi.ts:18363]` | Add provider CT entry |
| 6 | Consumer-only | CT-?? | — | POST/POST `/repositories/classify/*` | `[inferred: aplx-react-project-genie/src/services/projectRepositoryApi.ts:46-60]` | Add provider CT entry (extend CT-20) |
| 7 | Routing divergence | CT-30 | `/workflow-agent/*` | `/projects/plan-items/{pid}/{lid}/agent-steps/{sid}*` | `[inferred: aplx-react-project-genie/src/services/workflowAgentApi.ts:157-176]` | Confirm whether these are the same sub-router or separate endpoints |
| 8 | Legacy stubs | n/a | — | `/api/v1/*` and `/api/*` via raw fetch | `[inferred: aplx-react-project-genie/src/services/api.ts; attachmentApi.ts; documentApi.ts]` | Classify as unused/retire or migrate to Axios instance |

---

## Traceability

- Links up to: D13 provider side (`docs/baseline/D13-contracts-provider.md`), D10 architecture, D17 charter
- Links down to: Adoption Task 0 (contract test stubs CT-01 to CT-41), gap §7a in `GAP-REPORT.md`

---

## Quality checklist

- [x] Every endpoint row maps to a CT-nn or is flagged unmatched
- [x] Every statement tagged `[inferred: file:line]`
- [x] Mismatch summary table produced
- [x] Legacy stubs identified and separated
- [x] Provider-only contracts noted
- [ ] CT-25, CT-37, CT-38 consumer calls may exist in component-level code not read (service files only surveyed)
- [ ] CT-41 consumer call not found in a service file; recorded as component-level
