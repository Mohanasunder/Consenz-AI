---
id: D12
title: Data model — Consenz AI Backend (Baseline)
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10, D11]
mode: reconstruct
---

# D12 — Data model (Consenz AI Backend — Baseline, as-is)

**Purpose:** Reconstructed data model from migrations, SQL functions, Pydantic schemas, and service code. Every statement is `[inferred]`. This is not a redesign; it describes what exists as of 2026-11-18.

Provenance legend: `[inferred: <file:line>]` · `[proposed]` agent suggestion · `[confirmed]` human confirmed.

---

## Scope

- Release: Baseline (whole product as-is)
- Storage technology: PostgreSQL; schema `genie` for application data; separate PostgreSQL database for LightRAG knowledge [inferred: aplx-py-project-genie/.cursor/rules/project-context.mdc:1; aplx-py-project-genie/config.py:110]
- Migration approach: numbered SQL files in `database/migrations/`; applied manually or via scripts; no ORM migration tooling [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql]
- Glossary alignment: entity names from Pydantic schemas and DB function names; no D9 term glossary yet

## Entity overview

Diagram reference: no ER diagram file found; described below.

| Entity | Purpose | Owning component | Features served | Status | Provenance |
|---|---|---|---|---|---|
| project | A project engagement | Project management | All | existing | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:38-70] |
| project_plan_item | A task/activity within a project plan | Project management | Project plan | existing | [inferred: aplx-py-project-genie/app.py:9144] |
| project_plan_item_attachments | File attachments for plan items | File management | Attachments | existing | [inferred: aplx-py-project-genie/app.py:408: "Skips the temporary folder step — files stored immediately in permanent location"] |
| project_plan_item_comments | Comments on plan items | Project management | Comments | existing | [inferred: aplx-py-project-genie/app.py:2800-2898] |
| project_plan_item_forms | Forms associated with plan items | Project management | Forms | existing | [inferred: aplx-py-project-genie/services/project_plan_item_form.py] |
| repository_template | Project file/folder repository structure | File management | Repository | existing | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:1-56] |
| user | System user | User/auth | Auth, user mgmt | existing | [inferred: aplx-py-project-genie/database/functions/user/create_user.sql; aplx-py-project-genie/schemas.py:241-254] |
| role | RBAC role | User/auth | Roles | existing | [inferred: aplx-py-project-genie/schemas.py:285-291; aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1] |
| user_roles | User-role assignment | User/auth | RBAC | existing | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:21-29] |
| lookup | Configurable lookup/reference data | All | Lookups | existing | [inferred: aplx-py-project-genie/app.py:279-303; aplx-py-project-genie/schemas.py] |
| task_group_template | Templates for task groups | Templates | Templates | existing | [inferred: aplx-py-project-genie/schemas.py:55-69] |
| deliverable_template | Templates for deliverables | Templates | Templates | existing | [inferred: aplx-py-project-genie/schemas.py:71-85] |
| project_plan_template | Templates for project plans | Templates | Templates | existing | [inferred: aplx-py-project-genie/schemas.py:87-102] |
| workflow_template | Workflow automation templates | Templates | Workflows | existing | [inferred: aplx-py-project-genie/schemas.py:104-121; aplx-py-project-genie/services/workflow_template.py] |
| task_template | Individual task/workshop templates | Templates | Templates | existing | [inferred: aplx-py-project-genie/schemas.py:123-135] |
| form_template | Form templates for activities | Templates | Forms | existing | [inferred: aplx-py-project-genie/schemas.py:386-399; aplx-py-project-genie/services/form_template.py] |
| project_config | Per-project configuration | Project management | Config | existing | [inferred: aplx-py-project-genie/database/migrations/002_create_project_config_table.sql:1] |
| notification_log | Email/notification log | Notifications | Notifications | existing | [inferred: aplx-py-project-genie/database/migrations/005_add_notification_log_delivery_status_and_retry.sql] |
| project_plan_item_line_items | Line items within plan item forms | Project management | Forms | existing | [inferred: aplx-py-project-genie/database/migrations/021_create_project_plan_item_line_items.sql] |
| customer | Customer/client entities | Customer mgmt | Customers | existing | [inferred: aplx-py-project-genie/services/customer_service.py; aplx-py-project-genie/database/migrations/020_system_landscape_and_customers_qa.sql] |
| project_assigned_group | Groups assigned to projects | Project settings | Groups | existing | [inferred: aplx-py-project-genie/services/project_assigned_group_service.py] |
| triage_routing_rule | Rules for ticket triage routing | Project settings | Triage | existing | [inferred: aplx-py-project-genie/services/triage_routing_rule_service.py] |
| global_project_activity_status | Project activity status configurations | Project settings | Statuses | existing | [inferred: aplx-py-project-genie/services/global_project_status_service.py] |
| delivery_process_document | AI delivery output tracking | AI delivery | Delivery | existing | [inferred: aplx-py-project-genie/services/delivery_process_document.py] |
| project_plan_additional_attributes | Additional metadata for plan items | Project management | Plan | existing | [inferred: aplx-py-project-genie/services/project_plan_additional_attributes.py] |
| project_sla | SLA configurations per project | Project settings | SLA | existing | [inferred: aplx-py-project-genie/services/project_sla_service.py] |
| project_ticket_status | Ticket status per project | Project settings | Tickets | existing | [inferred: aplx-py-project-genie/services/project_ticket_status_service.py] |
| project_activity_log | Audit log of project activity | Project management | Audit | existing | [inferred: aplx-py-project-genie/services/project_activity_log_service.py] |
| project_dashboard | Project dashboards | Dashboard | Dashboard | existing | [inferred: aplx-py-project-genie/services/project_dashboard.py; aplx-py-project-genie/schemas.py] |
| ai_agent_skills | AI agent skill definitions and versions | AI features | AI skills | existing | [inferred: aplx-py-project-genie/services/ai_agent_skills.py] |

## Entities (key entities — partial reconstruction)

### project

| Attribute | Type | Required | Default | Constraints | Provenance |
|---|---|---|---|---|---|
| id | integer | yes | auto | primary key | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:38] |
| name | varchar | yes | — | not null | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:40] |
| project_type | varchar | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:41] |
| description | varchar | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:42] |
| status | varchar | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:43] |
| start_date | date | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:44] |
| end_date | date | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:45] |
| project_manager | — | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:46] |
| delivery_manager | — | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:47] |
| plexus_id | — | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:48] |
| client_id | integer | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:49] |
| customer_id | — | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:50] |
| repository | — | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:52] |
| sharepoint_url | text | — | — | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:53] |
| is_sharepoint | boolean | — | false | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:54; aplx-py-project-genie/app.py:345] |
| created_on | timestamptz | yes | NOW() | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:57] |

- Identity: integer primary key
- Personal / sensitive data fields: none directly; customer data via foreign key
- Full schema: [gap: no CREATE TABLE SQL found; would require database access]

### repository_template

| Attribute | Type | Required | Default | Constraints | Provenance |
|---|---|---|---|---|---|
| id | bigint | yes | nextval | primary key | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:14] |
| project_id | integer | — | — | FK to project | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:22] |
| name | varchar | yes | — | not null | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:16] |
| description | varchar | yes | — | not null | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:17] |
| type | varchar | — | — | FOLDER or FILE | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:18] |
| path | text | — | — | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:19] |
| definition | jsonb | — | '{}' | nested structure | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:20] |
| other_info | jsonb | — | '{}' | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:21] |
| created_by | integer | yes | — | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:23] |
| created_on | timestamptz | yes | — | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:24] |
| last_updated_by | integer | — | — | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:25] |
| last_updated_on | timestamptz | — | — | — | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:26] |

### user

| Attribute | Type | Required | Default | Constraints | Provenance |
|---|---|---|---|---|---|
| id | integer | yes | auto | primary key | [inferred: aplx-py-project-genie/schemas.py:241] |
| first_name | varchar | yes | — | not null | [inferred: aplx-py-project-genie/schemas.py:242] |
| last_name | varchar | yes | — | not null | [inferred: aplx-py-project-genie/schemas.py:243] |
| middle_name | varchar | — | null | — | [inferred: aplx-py-project-genie/schemas.py:244] |
| email | varchar | yes | — | email format, unique | [inferred: aplx-py-project-genie/schemas.py:245] |
| status | integer | — | 1 | — | [inferred: aplx-py-project-genie/schemas.py:246] |
| type | integer | — | 1 | 1=Internal, 2=Customer, 3=SAP, 4=Partner | [inferred: aplx-py-project-genie/schemas.py:247] |
| created_by | integer | — | null | — | [inferred: aplx-py-project-genie/schemas.py:252] |
| last_updated_by | integer | — | null | — | [inferred: aplx-py-project-genie/schemas.py:253] |
| librechat_enabled | boolean | — | null | LibreChat provisioning | [inferred: aplx-py-project-genie/schemas.py:254] |

- Identity: integer primary key
- Personal data fields: first_name, last_name, middle_name, email [inferred: aplx-py-project-genie/schemas.py:241-254]

### role

| Attribute | Type | Required | Default | Constraints | Provenance |
|---|---|---|---|---|---|
| id | integer | yes | auto | primary key | [inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql:4] |
| name | varchar(128) | yes | — | not null | [inferred: aplx-py-project-genie/schemas.py:286] |
| description | varchar(512) | — | '' | — | [inferred: aplx-py-project-genie/schemas.py:287] |
| status | integer | — | 1 | — | [inferred: aplx-py-project-genie/schemas.py:288] |
| privileges | jsonb | — | {} | — | [inferred: aplx-py-project-genie/schemas.py:289] |
| is_workflow_role | boolean | — | false | — | [inferred: aplx-py-project-genie/schemas.py:290] |
| created_by | integer | yes | — | — | [inferred: aplx-py-project-genie/schemas.py:291] |

### lookup

| Attribute | Type | Required | Default | Constraints | Provenance |
|---|---|---|---|---|---|
| id | integer | yes | auto | primary key | [inferred: aplx-py-project-genie/app.py:710-714] |
| lookup_type | varchar | yes | — | not null | [inferred: aplx-py-project-genie/app.py:280; testsprite_tests test plan TC001] |
| display_value | varchar | — | — | — | [inferred: aplx-py-project-genie/schemas.py] |
| data_value | varchar | — | — | — | [inferred: aplx-py-project-genie/app.py:661] |
| created_by | integer | — | — | — | [inferred: aplx-py-project-genie/app.py:757] |
| last_updated_by | integer | — | — | — | [inferred: aplx-py-project-genie/app.py:800] |

### workflow_template / project_plan_template

Pydantic schema [inferred: aplx-py-project-genie/schemas.py:104-121]:
- id, title, description, projectType, status, createdBy, createdAt, lastModified, lastUsed, usageCount, s4hanaVersion, activities (JSON)

Workflow definition structure (nodes + connections): [inferred: aplx-py-project-genie/schemas.py:313-347]
- Node: id, x, y, type (start/step/end/agent), label, color, actions, effort, isDefault, role
- Connection: id, from, to, action, label, color
- Agent node kind: `{kind: "agent", agent: {agentKey, level, inputs, ...}}` [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py:17-21]

### form_template

| Attribute | Type | Provenance |
|---|---|---|
| id | integer | [inferred: aplx-py-project-genie/schemas.py:387] |
| title | varchar | [inferred: aplx-py-project-genie/schemas.py:388] |
| description | varchar | [inferred: aplx-py-project-genie/schemas.py:389] |
| tags | json array | [inferred: aplx-py-project-genie/schemas.py:390] |
| category | varchar | [inferred: aplx-py-project-genie/schemas.py:391] |
| project_id | integer | [inferred: aplx-py-project-genie/schemas.py:392] |
| status | varchar | Draft/Published/Archived | [inferred: aplx-py-project-genie/schemas.py:393] |
| form | jsonb | form definition | [inferred: aplx-py-project-genie/schemas.py:394] |
| created_by | integer | [inferred: aplx-py-project-genie/schemas.py:395] |
| created_on | timestamptz | [inferred: aplx-py-project-genie/schemas.py:396] |
| last_updated_by | integer | [inferred: aplx-py-project-genie/schemas.py:397] |
| last_updated_on | timestamptz | [inferred: aplx-py-project-genie/schemas.py:398] |
| published_on | timestamptz | [inferred: aplx-py-project-genie/schemas.py:399] |

## Relationships

| From | To | Cardinality | Ownership / cascade | Provenance |
|---|---|---|---|---|
| project | user | many-to-many (through user_roles/project assignments) | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:58-70] |
| project | customer | many-to-one | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:50-51] |
| project | repository_template | one-to-many | project owns | [inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:22] |
| project | project_plan_item | one-to-many | project owns | [inferred: aplx-py-project-genie/app.py:9144] |
| project_plan_item | project_plan_item_attachments | one-to-many | item owns | [inferred: aplx-py-project-genie/app.py:408] |
| project_plan_item | project_plan_item_comments | one-to-many | item owns | [inferred: aplx-py-project-genie/app.py:2800] |
| project_plan_item | project_plan_item_forms | one-to-many | item owns | [inferred: aplx-py-project-genie/services/project_plan_item_form.py] |
| project_plan_item_forms | project_plan_item_line_items | one-to-many | form owns | [inferred: aplx-py-project-genie/database/migrations/021_create_project_plan_item_line_items.sql] |
| project_plan_item_forms | project_plan_item_forms (parent) | self-referencing (parent_id) | — | [inferred: aplx-py-project-genie/database/migrations/022_add_parent_id_to_project_plan_item_forms.sql] |
| user | role | many-to-many (through user_roles) | — | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:21-29] |

## Invariants and business rules

| Rule ID | Rule | Enforced where | Provenance |
|---|---|---|---|
| DM-01 | Super Admin role bypasses project-level ownership filters | PostgreSQL genie function | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql:14-30] |
| DM-02 | OTP expires after configurable minutes (default 10) | PostgreSQL genie.validate_otp function | [inferred: aplx-py-project-genie/database/functions/user/validate_otp.sql:29] |
| DM-03 | Comment type "file" requires files to be provided | Service / endpoint validation | [inferred: aplx-py-project-genie/app.py:2849-2857] |
| DM-04 | Form definition is required for form creation/update | Service / endpoint validation | [inferred: aplx-py-project-genie/app.py:9061-9066] |
| DM-05 | Repository files stored permanently in `uploads/{project_id}/{item_id}/{type}/` | FileUploadService | [inferred: aplx-py-project-genie/app.py:408-412] |

## Extension points for roadmap features

[gap: no D5 roadmap exists yet — this section will be completed at the first Design & Guardrail gate]

## Data classification and volume

| Entity | Classification | Provenance |
|---|---|---|
| user | personal data (name, email) | [inferred: aplx-py-project-genie/schemas.py:241-254] |
| project | internal | [inferred: aplx-py-project-genie/database/functions/project/get_projects.sql] |
| lookup | internal/configurable | [inferred: aplx-py-project-genie/app.py:279-303] |
| notification_log | internal; may contain email addresses | [inferred: aplx-py-project-genie/database/migrations/005_add_notification_log_delivery_status_and_retry.sql] |

## As-is data model

| Element | As-is description | Evidence | Kept / changed / retired | ADR |
|---|---|---|---|---|
| genie schema | All application tables live in `genie` PostgreSQL schema | [inferred: aplx-py-project-genie/.cursor/rules/project-context.mdc:9; aplx-py-project-genie/.cursor/rules/database.mdc:7] | kept | n/a |
| JSONB for definitions | Templates, forms, workflow definitions stored as JSONB in `definition`/`activities`/`workflow`/`form` columns | [inferred: aplx-py-project-genie/schemas.py:98; aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql:20] | kept | n/a |
| SQL migration files | Numbered SQL files in `database/migrations/`; applied manually | [inferred: aplx-py-project-genie/database/migrations/] | kept | n/a |
| genie PostgreSQL functions | All business logic in plpgsql; no ORM | [inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4; aplx-py-project-genie/database/functions/] | kept | n/a |
| LightRAG DB | Separate PostgreSQL pool for knowledge storage | [inferred: aplx-py-project-genie/database/db.py:167-296; aplx-py-project-genie/config.py:110] | kept | n/a |

## Open questions

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | What is the full DDL for all tables? (Cannot read from code alone; would need DB access or DDL scripts) | DBA / platform owner | First Design & Guardrail gate |
| 2 | What are the foreign key constraints between tables? | DBA | First Design & Guardrail gate |
| 3 | What are the LightRAG DB schema tables? | Platform owner | Baseline gate |
| 4 | What are the retention rules for personal data (user, notification_log)? | Compliance / product owner | First Design & Guardrail gate |
| 5 | Is project_plan_item the same table as activity? | Developer | Baseline gate |

## Gap list

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| Full DDL for all tables | CREATE TABLE statements not found in migration files (only indexes and comments) | Database dump or DBA |
| Foreign key constraints | Not in migration SQL files found | Database dump |
| LightRAG schema | Only pool code found; no schema SQL | Platform owner |
| Data volumes | No configuration or docs indicate row counts | Platform team |
| Retention rules | Not visible in code | Compliance owner |

## Traceability

- Up: D10 (architecture), D11 (ADRs)
- Down: D13 (contracts — schema references), D16 (test strategy — data areas), D17 (charter)

## Quality checklist

- [x] Key entities documented with available attributes and evidence
- [x] Known relationships listed
- [x] Invariants documented
- [ ] Full DDL not available — gap recorded
- [x] Migration approach stated
- [x] Every entity cites its schema or migration file (Reconstruct mode)

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version 0.1, together with D10–D11 and D13–D17.
