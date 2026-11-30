---
id: D21
title: Approved test suite for TASK-000-B
phase: 5
release: L0
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D16, D17]
mode: reconstruct
---

# D21 — Approved test suite for TASK-000-B

## Card

| Field | Value |
|---|---|
| Card | `TASK-000-B`: Adoption Task 0 — backend CI and test infrastructure |
| Feature and release | Infrastructure, L0, position in feature: standalone |
| Review tier | Standard |
| Test gate pass | 1 of 1 |
| Gate event | (to be filled by orchestrator) |

## Approved tests per level

| Level | Test IDs | File | Derived from | Approver | Tier applied | Lock status | Pending status | Waits for |
|---|---|---|---|---|---|---|---|---|
| Characterization | CH-001 | tests/characterization/CH-001_project_crud.py | ProjectService.get_projects (services/project.py:312); create_project (services/project.py:668) | human | always human | draft (pending gate) | never pending | n/a |
| Characterization | CH-002 | tests/characterization/CH-002_user_auth.py | LoginOtpService.validate_email_and_generate_otp (services/login_otp_service.py:69); validate_otp (services/login_otp_service.py:122) | human | always human | draft (pending gate) | never pending | n/a |
| Characterization | CH-003 | tests/characterization/CH-003_plan_item_crud.py | ProjectService.get_project_plan_items (services/project.py:1290); delete_project_plan_items (services/project.py:6320) | human | always human | draft (pending gate) | never pending | n/a |
| Characterization | CH-004 | tests/characterization/CH-004_template_deliverable.py | DeliverableTemplateService.get_all_templates (services/deliverable_template.py:28) | human | always human | draft (pending gate) | never pending | n/a |
| Characterization | CH-005 | tests/characterization/CH-005_file_upload.py | FileUploadService.upload_files (services/file_upload.py:30); session ID pattern (services/file_upload.py:54–58) | human | always human | draft (pending gate) | never pending | n/a |
| Unit | n/a | tests/unit/ (4 migrated files) | Existing tests: test_workflow_agent_steps.py, test_ams_period_metrics.py, test_ams_summary_agent.py, test_dashboard_v2_pdf.py | Reviewer agent checks coverage | n/a | not locked | n/a | n/a |

## Contract tests confirmed, not written

None — this is Adoption Task 0; no Contracts implemented.

## Locked tests to revise or retire

None.

## Waits-for annotation convention

No contract, journey or NFR tests in this card. Characterization tests carry no waits-for annotation.

## Step 5 expectation

| Must pass at step 5 | Must still fail (pending) |
|---|---|
| CH-001 through CH-005 (skip when TEST_DB_URL absent; CH-005 passes via mock); all 101 migrated unit tests | none |

## Open questions

- The human must confirm that the 5 characterization areas (project CRUD, OTP auth, plan items, deliverable templates, file upload) correctly represent the highest-risk backend areas for the committed MVP feature set.
- The human must confirm that CH-001 through CH-004 (currently skipped when TEST_DB_URL is absent) are accepted as characterization tests in their skip-when-no-DB form for CI purposes.

## Gap list

- CH-001 through CH-004 test only method signatures when TEST_DB_URL is absent. Actual round-trip DB behavior is pinned only when TEST_DB_URL is configured. This is an acknowledged gap at Adoption Task 0 (noted in the card).
- `testsprite_tests/TC000-TC008_*.py` are live-server API tests that require a running backend at localhost:8012. They are not migrated to `tests/unit/` because they require an external live server. Classification decision (acceptance, characterization, or quarantine) is pending human review per D16 open question 3.

## Traceability

- Up: D16 (TS-01, TS-03, TS-05, TS-06, TS-08), D17 (charter: Commands, characterization areas), ACC-004, AC-001..AC-006
- Down: `TASK-000-B`, CH-001..CH-005, tests/unit/* (4 migrated files); docs/traceability.csv rows updated: yes
