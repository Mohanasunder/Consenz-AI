---
id: D10
title: Architecture document — Consenz AI Backend
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D1, D2]
mode: reconstruct
---

# D10 — Architecture document (Consenz AI — Backend as-is)

**Scope:** This is the Baseline reconstruction for the backend application (`aplx-py-project-genie/`). It describes what EXISTS as of 2026-11-18; it is not a redesign. Instance 2 covers the frontend.

Provenance legend: `[inferred: <file:line>]` reconstructed from evidence · `[stated: <source>]` document stated it · `[proposed]` agent suggestion pending confirmation · `[confirmed]` human confirmed at gate.

---

## Scope of this document

- Release: Baseline (as-is reconstruction; no release target)
- Product kind: existing product
- Roadmap horizon: n/a — Baseline covers the current as-is only
- For later releases: this document is updated as a delta when a release changes the architecture

## Architecture overview

Consenz AI is a project management platform for SAP implementation engagements, with AI-augmented document generation, knowledge management and workflow automation. The backend is a single FastAPI Python application (`aplx-py-project-genie/app.py`) that exposes a REST JSON API under the prefix `/api/dev/v1`. It runs as one process on port 8012, reads configuration from `config/consenz_config.ini`, persists data in a PostgreSQL database via a thread-pooled psycopg2 connection (all SQL logic lives in `genie`-schema PostgreSQL functions), maintains a second PostgreSQL pool for LightRAG knowledge storage, and delegates AI workloads to external services (IRIS, N8N, AURA). Background schedulers handle periodic tasks (system-landscape sync, reconciliation, delivery auto-retry, Microsoft Teams transcript subscription renewal). [inferred: aplx-py-project-genie/app.py:115-178; aplx-py-project-genie/app.py:181-208; aplx-py-project-genie/database/db.py:14-104]

Diagram reference: no diagram file found; the Mermaid block below is reconstructed.

```mermaid
graph TD
    FE["Frontend\n(aplx-react-project-genie)"]
    BE["Backend FastAPI\naplx-py-project-genie/app.py\nport 8012"]
    DB["PostgreSQL\ngenie schema"]
    LGDB["PostgreSQL\nLightRAG schema"]
    IRIS["IRIS AI Service\n(external)"]
    N8N["N8N Document\nGeneration (external)"]
    AURA["AURA Agent\n(external)"]
    MSGraph["Microsoft Graph API\n(Teams/SharePoint)"]
    JIRA["Jira / ServiceNow /\nSAP Cloud ALM (external)"]

    FE -- "HTTP REST Bearer JWT" --> BE
    BE -- "psycopg2 pool" --> DB
    BE -- "psycopg2 pool" --> LGDB
    BE -- "HTTP proxied" --> IRIS
    BE -- "HTTP" --> N8N
    BE -- "HTTP" --> AURA
    BE -- "MSAL / Graph API" --> MSGraph
    BE -- "HTTP sync" --> JIRA
```

## Components

| Component | Responsibility | Technology | Repository | Features served | NFRs it carries | Provenance |
|---|---|---|---|---|---|---|
| FastAPI application | All REST endpoints, request routing, auth enforcement, file upload/download | Python, FastAPI 0.135.2, Uvicorn 0.42.0 | aplx-py-project-genie | All | All | [inferred: aplx-py-project-genie/app.py:181; aplx-py-project-genie/requirements.txt:1] |
| Project management module | CRUD for projects, plan items, comments, activity logs, attachments, forms | Python services + PostgreSQL genie functions | aplx-py-project-genie | Project management | All | [inferred: aplx-py-project-genie/services/project.py; aplx-py-project-genie/services/project_plan.py] |
| Template management module | Task group templates, deliverable templates, project plan templates, workflow templates, form templates | Python services + PostgreSQL genie functions | aplx-py-project-genie | Templates | All | [inferred: aplx-py-project-genie/services/task_group_template.py; aplx-py-project-genie/services/form_template.py] |
| User / role / auth module | OTP email login, JWT issuance, role-based access control, user CRUD | Python services + PostgreSQL genie functions | aplx-py-project-genie | Auth | Security | [inferred: aplx-py-project-genie/services/user_service.py; aplx-py-project-genie/services/login_otp_service.py; aplx-py-project-genie/services/roles_service.py; aplx-py-project-genie/utils.py:23-25] |
| AI features module | IRIS proxy, N8N document generation, AI chart generation, AI agent skills, delivery orchestration, running start, workflow agent | Python services, external HTTP calls | aplx-py-project-genie | AI-enabled delivery, knowledge | All | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py; aplx-py-project-genie/services/n8n_proxy.py; aplx-py-project-genie/services/ai_generation_service.py; aplx-py-project-genie/services/workflow_agent_runner.py] |
| Knowledge management module | Document ingestion, LightRAG knowledge graph, KB search, SAP Notes search, agent knowledge | Python services + LightRAGDatabase pool | aplx-py-project-genie | Knowledge | All | [inferred: aplx-py-project-genie/services/knowledge_ingestion_service.py; aplx-py-project-genie/services/lightrag_service.py; aplx-py-project-genie/services/kb_search_lightrag.py] |
| Nova / System Landscape module | SAP Cloud ALM system landscape integration, Grafana dashboard embedding | Python services, APScheduler | aplx-py-project-genie | System landscape | All | [inferred: aplx-py-project-genie/services/nova/routes.py; aplx-py-project-genie/services/nova/scheduler.py] |
| Integration sync module | Jira, ServiceNow, SAP Cloud ALM ticket sync | Python services, HTTP connectors, APScheduler | aplx-py-project-genie | Integrations | All | [inferred: aplx-py-project-genie/services/integrations/sync_manager.py; aplx-py-project-genie/services/integrations/routes.py] |
| CALM Alerts module | Alert creation, inbox, operations | Python services, background worker | aplx-py-project-genie | Alerts | All | [inferred: aplx-py-project-genie/services/calm_alerts/routes.py; aplx-py-project-genie/services/calm_alerts/worker.py] |
| Dashboard V2 module | AI-driven project dashboards | Python services | aplx-py-project-genie | Dashboard | All | [inferred: aplx-py-project-genie/routers/dashboard_v2_router.py; aplx-py-project-genie/services/dashboard_v2/] |
| AMS Report module | AMS period metrics, summary reports | Python services | aplx-py-project-genie | AMS reports | All | [inferred: aplx-py-project-genie/routers/ams_report_db_router.py; aplx-py-project-genie/tests/test_ams_period_metrics.py] |
| File management module | Temp + permanent upload, download, SharePoint integration | Python services, local `uploads/` directory | aplx-py-project-genie | File management | All | [inferred: aplx-py-project-genie/services/file_upload.py; aplx-py-project-genie/services/project_repository.py; aplx-py-project-genie/app.py:391-651] |
| Background schedulers | Periodic tasks: system landscape sync, reconciliation, delivery auto-retry, Teams transcript renewal | APScheduler 3.10.4 | aplx-py-project-genie | Scheduling | All | [inferred: aplx-py-project-genie/app.py:119-178; aplx-py-project-genie/services/nova/scheduler.py; aplx-py-project-genie/services/reconciliation_scheduler.py; aplx-py-project-genie/services/delivery_auto_retry_scheduler.py] |
| Database access layer | Pooled psycopg2 connections to `genie` schema; `Database.execute_query()` and `Database.transaction()` | psycopg2 2.9.11, PostgreSQL | aplx-py-project-genie | All | All | [inferred: aplx-py-project-genie/database/db.py:14-104] |
| LightRAG database layer | Pooled psycopg2 connections to LightRAG PostgreSQL | psycopg2 2.9.11, PostgreSQL | aplx-py-project-genie | Knowledge | All | [inferred: aplx-py-project-genie/database/db.py:167-296] |
| ApiLogger | JSON-structured, daily-rotating file logs | Python logging, custom handler | aplx-py-project-genie | All | All | [inferred: aplx-py-project-genie/api_logger.py:56] |

## Integrations

| Integration | Direction | Protocol and format | Contracts (CT-nn) | Owning component | Failure mode and handling | Provenance |
|---|---|---|---|---|---|---|
| Frontend (React SPA) | inbound | HTTP REST, JSON, Bearer JWT | CT-01 through CT-nn (see D13) | FastAPI application | 4xx/5xx JSONResponse; CORS middleware | [inferred: aplx-py-project-genie/app.py:193-208] |
| IRIS AI Service | outbound | HTTP, multipart/form-data or JSON; proxied via `/iris-proxy` | CT-IRIS-01 (see D13) | AI features module | HTTP error forwarded; binary result for some paths | [inferred: aplx-py-project-genie/services/iris_ai_proxy.py:1] |
| N8N Document Generation | outbound | HTTP REST, JSON | CT-N8N-01 (see D13) | AI features module | HTTPException on failure; auto-retry scheduler | [inferred: aplx-py-project-genie/services/n8n_proxy.py:1; aplx-py-project-genie/services/delivery_auto_retry_scheduler.py:1] |
| AURA Agent | outbound | HTTP REST, JSON | — | AI features module | [gap: error handling not investigated] | [inferred: aplx-py-project-genie/services/aura_agent_client.py:1] |
| Microsoft Graph API (Teams/SharePoint) | outbound | HTTP, MSAL authentication | — | AI features module, project repository | Webhook validated with clientState; Teams meeting 403 gives permission hint | [inferred: aplx-py-project-genie/services/teams_meeting_service.py; aplx-py-project-genie/app.py:14257-14364] |
| Microsoft Teams transcript webhook | inbound | HTTP POST from Graph, JSON | — | AI features module | Validation token echo; background task; 202 ack | [inferred: aplx-py-project-genie/app.py:14272-14364] |
| Jira | outbound | HTTP REST, JSON | — | Integration sync module | Scheduled sync, error logged | [inferred: aplx-py-project-genie/services/integrations/connectors/] |
| ServiceNow | outbound | HTTP REST, JSON | — | Integration sync module | Scheduled sync, error logged | [inferred: aplx-py-project-genie/services/integrations/connectors/] |
| SAP Cloud ALM | outbound | HTTP REST, JSON | — | Nova / Integration sync | Scheduled sync, error logged | [inferred: aplx-py-project-genie/services/nova/routes.py; aplx-py-project-genie/services/integrations/] |
| Plexus users sync | outbound | HTTP REST | — | User module | On-demand endpoint | [inferred: aplx-py-project-genie/services/plexus_users.py] |
| PostgreSQL (genie schema) | outbound | psycopg2 connection pool | — | Database access layer | Rollback on error; pool retry on drop | [inferred: aplx-py-project-genie/database/db.py:46-103] |
| PostgreSQL (LightRAG schema) | outbound | psycopg2 connection pool, with retry | — | LightRAG database layer | Retry once on dropped connection | [inferred: aplx-py-project-genie/database/db.py:200-284] |
| SharePoint | outbound | Microsoft Graph / MSAL | — | File management module | Download via Graph; error logged | [inferred: aplx-py-project-genie/services/sharepoint_service.py] |

## Deployment view

### Environments

| Environment | Purpose | Deployed by | Deployed when | Data | Access |
|---|---|---|---|---|---|
| Development (local) | Developer machines running uvicorn directly | Developer, manually | On demand | Local PostgreSQL | Developer | [inferred: aplx-py-project-genie/app.py:191] |
| [gap] Staging/Production | No infrastructure config found | Unknown | Unknown | Unknown | Unknown |

### Topology and runtime

- Hosting: [gap: no infrastructure config files found — no Dockerfile, docker-compose, Kubernetes manifests, systemd unit, or CI workflow exist in the backend repository]
- Runtime: Python + Uvicorn; `app.py` starts with `uvicorn.run(app, host=LISTEN_HOST, port=LISTEN_PORT)` [inferred: aplx-py-project-genie/app.py:14382]
- Port: 8012 by default (from `config/consenz_config.ini [App] LISTEN_PORT`) [inferred: aplx-py-project-genie/app.py:258-259]
- Networking: CORS middleware allows localhost:5173, localhost:3000, localhost:8012; a production allow-origins list is commented out [inferred: aplx-py-project-genie/app.py:194-207]
- Secrets and config: read from `config/consenz_config.ini` via configparser at startup; never in environment variables in the current code [inferred: aplx-py-project-genie/config.py:60-107; aplx-py-project-genie/utils.py:17-24]
- Observability: JSON-structured daily-rotating log files under the path set by `[App] ETL_LOG_PATH`; no metrics, tracing or external log aggregation found [inferred: aplx-py-project-genie/api_logger.py:56-131; aplx-py-project-genie/config.py:14-57]
- Build and release pipeline: [gap: no CI configuration found]
- Configuration and feature flags: `_external_dashboards_enabled` read from `[NOVA] EXTERNAL_DASHBOARDS_ENABLED` in consenz_config.ini [inferred: aplx-py-project-genie/services/nova/routes.py:36]

Diagram reference: no diagram file found; described above.

## Vertical-slice statement

[gap: no D3/D5 feature list yet; Baseline does not define slices. This section will be completed at the first Design & Guardrail gate.]

## Enabler features and platform work

[gap: no D3 feature inventory yet; completed by Discover & Frame phase.]

## Cross-cutting concerns

- **Authentication and authorization:** OTP → JWT Bearer token flow. `get_current_user` Depends() on every protected endpoint reads the JWT, extracts `user_id` (int), and returns it. Role checks use `genie.authorize_user_action()` PostgreSQL function. JWT secret/algorithm/expiry from `[ADMIN]` section of consenz_config.ini. REVOKED_TOKENS set in utils.py (in-memory, not persisted). [inferred: aplx-py-project-genie/utils.py:23-25; aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1-50]
- **Error handling and resilience:** All endpoints return JSONResponse with `{"status": "success"/"fail"/"error", "message": "...", "data": ...}`. Never raise HTTPException in service layer (cursor rule, though a small number of HTTPException raises exist in app.py for delivery endpoints). Try/except on all endpoints; LogError + traceback for 500s. DB query errors roll back and return None. LightRAG DB retries once on dropped connection. [inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:51-100; aplx-py-project-genie/database/db.py:85-102; aplx-py-project-genie/database/db.py:244-265]
- **Data lifecycle, migrations and backups:** SQL migrations in `database/migrations/`; numbered sequentially. All business logic and schema management in PostgreSQL functions in `database/functions/` organized by domain. No ORM-managed schema. [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql; aplx-py-project-genie/.cursor/rules/database.mdc:1]
- **Performance and scaling:** ThreadedConnectionPool with MIN_CONN/MAX_CONN from config (default 1–100). Async endpoints where needed; synchronous DB calls wrapped in `run_in_executor` for async contexts. APScheduler for background work. No caching layer found. [inferred: aplx-py-project-genie/database/db.py:26-33; aplx-py-project-genie/database/db.py:160-164]
- **Accessibility and internationalization:** n/a for backend REST API.
- **File storage:** Files uploaded to `uploads/` local directory, with path stored in DB. SharePoint alternative path available for projects with `is_sharepoint=true`. [inferred: aplx-py-project-genie/app.py:391-651; aplx-py-project-genie/services/project_repository.py:1]

## Requirement and NFR coverage check

[gap: no D8 NFR document exists yet. NFRs will be defined in the first Requirements Specification pass.]

## As-is architecture

| Element | As-is description | Evidence | Kept / changed / retired | ADR if changed |
|---|---|---|---|---|
| Application framework | FastAPI 0.135.2 on Uvicorn 0.42.0 | [inferred: aplx-py-project-genie/requirements.txt:1,15] | kept | n/a |
| Route organisation | Single `app.py` + sub-routers in `routers/` and service sub-modules; APIRouter prefix `/api/dev/v1` | [inferred: aplx-py-project-genie/app.py:214-216; aplx-py-project-genie/.cursor/rules/fastapi.mdc:4] | kept | n/a |
| Authentication | OTP email → JWT Bearer token; `get_current_user` Depends(); REVOKED_TOKENS in-memory set | [inferred: aplx-py-project-genie/utils.py:8,23-25; aplx-py-project-genie/services/login_otp_service.py:1] | kept | n/a |
| Database | PostgreSQL via psycopg2 2.9.11, ThreadedConnectionPool; raw SQL calling `genie` schema functions | [inferred: aplx-py-project-genie/database/db.py:14-50; aplx-py-project-genie/requirements.txt:9-10] | kept | n/a |
| LightRAG database | Second PostgreSQL pool, separate schema/database for LightRAG knowledge graph | [inferred: aplx-py-project-genie/database/db.py:167-296; aplx-py-project-genie/config.py:110-165] | kept | n/a |
| Logging | ApiLogger, JSON-structured, daily-rotating files; methods: LogInformation/Error/Warning/Debug/Critical | [inferred: aplx-py-project-genie/api_logger.py:56-163; aplx-py-project-genie/.cursor/rules/logging.mdc:3] | kept | n/a |
| Configuration | configparser reading `config/consenz_config.ini`; sections: App, DB, ADMIN, LIGHTRAG_DB, NOVA, TEAMS_* | [inferred: aplx-py-project-genie/config.py:11-12; aplx-py-project-genie/utils.py:17-24] | kept | n/a |
| Background jobs | APScheduler 3.10.4; 4 schedulers started in lifespan | [inferred: aplx-py-project-genie/app.py:119-178; aplx-py-project-genie/requirements.txt:17] | kept | n/a |
| File storage | Local `uploads/` directory; SharePoint alternative | [inferred: aplx-py-project-genie/app.py:316-317; aplx-py-project-genie/services/sharepoint_service.py] | kept | n/a |
| Response envelope | `{"status": "success"/"fail"/"error", "message": "...", "data": ...}` on all endpoints | [inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc:1-32] | kept | n/a |
| CORS | Allow origins: localhost:5173, 3000, 8012; production allow-all commented out | [inferred: aplx-py-project-genie/app.py:194-207] | kept | n/a |

Conflicts between existing documents and code: none — no prior architecture document was found; this document is the first reconstruction.

## Architectural risks and spikes

| Risk or open option | Spike run | Outcome | Resolved by ADR | D4 entry |
|---|---|---|---|---|
| In-memory REVOKED_TOKENS set is not persisted; tokens survive process restart as valid | — | — | ADR-001 proposed | — |
| `config/consenz_config.ini` contains live secrets (excluded per ACC-08); secrets in flat files risk leakage | — | — | ADR-002 proposed | — |
| Single large `app.py` (~14,386 lines) increases maintenance risk | — | — | ADR-003 proposed | — |
| No CI pipeline found; test execution is manual | — | — | ADR-004 proposed | — |

## Open questions

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | What is the production deployment topology? | Platform owner | Baseline gate |
| 2 | Is there a CI pipeline today (outside the backend repo)? | Delivery lead | Baseline gate |
| 3 | What are the production NFR targets (p95, availability)? | Architect / product owner | First Design & Guardrail gate |
| 4 | Is LightRAG a separate PostgreSQL database on the same server, or different host? | Platform owner | First Design & Guardrail gate |
| 5 | What is IRIS? Is it an Applexus-managed service or third-party? | Architect | Baseline gate |
| 6 | Is AURA (aura_agent_client.py) an internal or external service? | Architect | Baseline gate |

## Gap list

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| Deployment view: production topology | No Dockerfile, docker-compose, Kubernetes manifest, or CI workflow found | Platform team |
| Deployment view: staging environment | Not evidenced in source code | Delivery lead |
| CI pipeline | No `.github/workflows`, CircleCI, or equivalent found | Delivery lead |
| NFR targets | No D8 document; not visible in code | Product owner, first Requirements Specification pass |
| IRIS service description | Only proxy code found; external endpoint not in code | Architect |
| AURA service description | Only client code found | Architect |
| Teams/SharePoint config | Config section names visible; values excluded | Delivery lead (after rotation) |
| LightRAG schema / data model | Only pool code found; no schema SQL | Platform owner |
| Feature-to-route mapping | No D3 feature inventory yet | Discover & Frame phase |

## Traceability

- Up: D1 (estate survey), D2 (Baseline plan)
- Down: D11 (ADRs), D12 (data model), D13 (contracts), D16 (test strategy), D17 (charter)

## Quality checklist

- [x] Every component names the repository that owns it
- [x] All integrations name their direction, mechanism and owning component
- [x] Cross-cutting concerns documented
- [x] As-is section filled with evidence citations
- [ ] Deployment view: staging and production missing (gap — no infrastructure access)
- [x] Every statement cites the code it comes from (Reconstruct mode requirement)
- [ ] NFR coverage: no D8 yet — gap recorded

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version 0.1, together with D11–D17.
