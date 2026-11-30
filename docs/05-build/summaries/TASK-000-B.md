---
id: D23
title: Change summary for TASK-000-B
phase: 5
release: L0
status: in-review
version: 0.1
approved_by:
approved_on:
inputs: [D16, D17]
mode: reconstruct
---

# D23 — Change summary: TASK-000-B

## Card

| Field | Value |
|---|---|
| Card | `TASK-000-B`: Adoption Task 0 — backend CI and test infrastructure |
| Feature and release | Infrastructure, L0, position in feature: standalone |
| Review tier / uncertainty | Standard / Normal |
| Session | session-TASK-000-B; cards carried in this session: `TASK-000-B` |
| Spec versions built against | D16 v0.1, D17 v0.1 |
| Pull request (D22) | branch `card/TASK-000-B`; this summary is its description |
| Outcome of this card | complete |

## What changed

- GitHub Actions CI workflow created at `.github/workflows/sdlc-checks.yml`. Runs on every pull request and push to `main` / `Dev-v1`. Two jobs: "Method checks" (validates `.sdlc/test-lock.json` and `.sdlc/pending.json` schema using AJV, checks lock manifest and pending registry via `sdlc-check.mjs`); "Tests (only pending tests may fail)" (installs dependencies, runs `pytest tests/ -m "not nightly" --ignore=tests/characterization`, checks results via `sdlc-check.mjs`).
- Nightly workflow created at `.github/workflows/sdlc-nightly.yml`. Runs at 02:30 UTC daily and on demand. Runs `pytest tests/ -m nightly`. (Added per Task 0 charter requirement even though not in Files in scope.)
- `pytest.ini` created: `testpaths = tests`, file patterns for `TC-*.py CT-*.py CH-*.py`, marks registered: `pending nightly acceptance contract characterization nfr`.
- Five test directories created with `__init__.py` and `.gitkeep`: `tests/acceptance/`, `tests/contract/`, `tests/characterization/`, `tests/nfr/`, `tests/unit/`.
- Four existing test files migrated via `git mv` to `tests/unit/`: `test_workflow_agent_steps.py`, `test_ams_period_metrics.py`, `test_ams_summary_agent.py`, `test_dashboard_v2_pdf.py`. No test logic changed.
- Five characterization tests seeded in `tests/characterization/`: CH-001 (project CRUD), CH-002 (OTP auth), CH-003 (plan items), CH-004 (deliverable templates), CH-005 (file upload). CH-001–004 skip gracefully when `TEST_DB_URL` is not set. CH-005 uses mocks for `ApiLogger` and runs without a DB.
- `tests/conftest.py` created: `pytest_configure` hook patches `configparser.ConfigParser.read` to inject stub ADMIN/App/Database/Email config sections when the real config file is absent (CI). This allows service modules to be imported without `consenz_config.ini`. Never reads the real config file (ACC-08 compliant).
- Commands table filled in `CLAUDE.md` backend section (Repository charter appendix).
- `docs/traceability.csv` updated with TASK-000-B rows (one per AC).
- `docs/05-build/tests/TASK-000-B.md` (D21) written.

## Why

This card establishes the test infrastructure required before any feature card can touch the backend. It implements D16 TS-01 (CI pipeline), TS-03 (characterization harness), TS-04 (lock manifest CI checks), TS-06 (lint/type check commands), TS-08 (coverage report command) and D17 Commands table (AC-006).

The conftest.py stub-config approach is used because `utils.py` reads `config['ADMIN']['SECRET_KEY']` at module import time (line 23), making any direct service import fail in CI where `consenz_config.ini` is absent. The stub is applied only via `configparser.ConfigParser.read` and never touches the real file.

## Requirements covered

| Story | Criterion | Test | Result at step 5 |
|---|---|---|---|
| infrastructure | AC-001 | CI workflow present (manual check) | pass |
| infrastructure | AC-002 | pytest.ini markers (manual check) | pass |
| infrastructure | AC-003 | 5 test directories with __init__.py | pass |
| infrastructure | AC-004 | 101 unit tests in tests/unit/ — all pass | pass (101 passed) |
| infrastructure | AC-005 | CH-001..CH-005 — 2 passed, 8 skipped (TEST_DB_URL absent) | pass |
| infrastructure | AC-006 | CLAUDE.md backend Commands table filled | pass |

Contracts implemented: none. Journey: n/a (standalone). NFR: none. Characterization: CH-001..CH-005 seeded.

## Files touched

| File | Change | In Files in scope |
|---|---|---|
| `aplx-py-project-genie/.github/workflows/sdlc-checks.yml` | added | yes |
| `aplx-py-project-genie/.github/workflows/sdlc-nightly.yml` | added | yes (Task 0 charter requirement) |
| `aplx-py-project-genie/pytest.ini` | added | yes |
| `aplx-py-project-genie/tests/conftest.py` | added | yes |
| `aplx-py-project-genie/tests/acceptance/__init__.py` | added | yes |
| `aplx-py-project-genie/tests/acceptance/.gitkeep` | added | yes |
| `aplx-py-project-genie/tests/contract/__init__.py` | added | yes |
| `aplx-py-project-genie/tests/contract/.gitkeep` | added | yes |
| `aplx-py-project-genie/tests/characterization/__init__.py` | added | yes |
| `aplx-py-project-genie/tests/characterization/.gitkeep` | added | yes |
| `aplx-py-project-genie/tests/characterization/CH-001_project_crud.py` | added | yes |
| `aplx-py-project-genie/tests/characterization/CH-002_user_auth.py` | added | yes |
| `aplx-py-project-genie/tests/characterization/CH-003_plan_item_crud.py` | added | yes |
| `aplx-py-project-genie/tests/characterization/CH-004_template_deliverable.py` | added | yes |
| `aplx-py-project-genie/tests/characterization/CH-005_file_upload.py` | added | yes |
| `aplx-py-project-genie/tests/nfr/__init__.py` | added | yes |
| `aplx-py-project-genie/tests/nfr/.gitkeep` | added | yes |
| `aplx-py-project-genie/tests/unit/__init__.py` | added | yes |
| `aplx-py-project-genie/tests/unit/.gitkeep` | added | yes |
| `aplx-py-project-genie/tests/unit/test_workflow_agent_steps.py` | moved from `tests/` | yes |
| `aplx-py-project-genie/tests/unit/test_ams_period_metrics.py` | moved from `tests/` | yes |
| `aplx-py-project-genie/tests/unit/test_ams_summary_agent.py` | moved from `tests/` | yes |
| `aplx-py-project-genie/tests/unit/test_dashboard_v2_pdf.py` | moved from `tests/` | yes |
| `CLAUDE.md` (product root) | modified — backend Commands table filled | yes (card scope: backend Commands) |
| `docs/05-build/tests/TASK-000-B.md` | added | yes |
| `docs/traceability.csv` | modified | yes |

## Known gaps

- **Lint, type check, security scan**: `flake8`, `mypy`, and `bandit` are not in `requirements.txt`. Commands are documented in `CLAUDE.md` with `(requires pip install <tool>)` notes. A `requirements-dev.txt` with these tools is proposed as a gap to be addressed in the first feature card or a separate enabling card. Until then, CI does not block on lint/type/security.
- **`testsprite_tests/TC000-TC008_*.py`**: These 9 test files in `testsprite_tests/` are live-server API tests. They were NOT migrated to `tests/unit/` because they require a running backend at `localhost:8012` and cached JWT tokens. Classification (acceptance, characterization, or quarantine) is pending human decision per D16 open question 3.
- **CH-001–CH-004 DB-dependent assertions**: These characterization tests pin method signatures only when `TEST_DB_URL` is absent. Full round-trip behavior will be pinned when a test database is configured. This is acknowledged on the card.
- **SQL test functions in `database/test_functions/`**: Seven plpgsql function files found; not integrated into pytest (no runner). D16 open question 4 tracks this. No action taken in this card.
- **Branch target**: The backend repository is currently on `Dev-v1`; the branch `card/TASK-000-B` was cut from `Dev-v1`. The card noted this blocker — the delivery lead must rename `Dev-v1` to `main` on GitHub before this PR can target `main`. PR is opened targeting `Dev-v1`. The CI workflow fires on both `main` and `Dev-v1` to handle this transition period.
- **`SDLC_PRODUCT_REPO` and `SDLC_PRODUCT_REPO_TOKEN`**: These GitHub Actions variables and secret must be set by the delivery lead after this PR is merged (see `sdlc-checks.yml` comments). Without them, the method-checks job will fail. This is an expected post-merge step.

## Deviations from the card

| Deviation | Card said | What was done | Reason | Approved by / where |
|---|---|---|---|---|
| Nightly workflow added | Files in scope does not list `sdlc-nightly.yml` | Added `.github/workflows/sdlc-nightly.yml` | Task 0 charter (agent charter "What you write") requires both `sdlc-checks.yml` and `sdlc-nightly.yml` | pending human at review |
| `tests/conftest.py` added | Files in scope: test directories and test files | `tests/conftest.py` created | Required to make service imports work in CI without consenz_config.ini; ACC-08 compliant | pending human at review |
| Branch targets `Dev-v1` | Card says cut from `main` | Branch cut from `Dev-v1` | `main` does not exist yet in backend repo; delivery lead must rename it | noted as blocker in card |

## Blocker note

None — card completed. The `Dev-v1` → `main` rename is a delivery lead action, not a card blocker.

## Unlock requests

None.

## Proposed Commands changes

None — this card fills the Commands section (Task 0 privilege).

## Notes for the next card in this feature

- Next feature cards can run `pytest tests/ -m "not nightly" --ignore=tests/characterization` for the per-card suite.
- Set `TEST_DB_URL=postgresql://user:pass@host/dbname` to enable DB-dependent characterization tests.
- Set GitHub variables `SDLC_PRODUCT_REPO` and `SDLC_PRODUCT_REPO_TOKEN` before the CI method-checks job is required.
- The `testsprite_tests/` classification decision (D16 open question 3) should be resolved before the first feature card that covers auth or lookup endpoints.

## Open questions

- Human decision: are CH-001–CH-004 (skip-when-no-DB form) accepted as valid characterization tests for this Adoption Task 0 gate?
- Human decision: should `testsprite_tests/TC000-TC008_*.py` be migrated to `tests/acceptance/` (they target a live server), quarantined, or retired? (D16 open question 3)
- Delivery lead action: rename `Dev-v1` to `main` on GitHub before this PR can be retargeted.
- Delivery lead action: set `SDLC_PRODUCT_REPO`, `SDLC_ORCHESTRATOR_IDENTITY` variable and `SDLC_PRODUCT_REPO_TOKEN` secret in backend repo GitHub settings.
- Should `flake8`, `mypy`, `bandit` be added to a `requirements-dev.txt`? This would let CI run lint and security checks. Proposed as a task for the next card or an enabling card.

## Gap list (Reconstruct mode)

- `testsprite_tests/TC000-TC008_*.py`: live-server API tests found outside `tests/`; not in SDLC test format; classification pending human (D16 open question 3).
- `database/test_functions/*.sql`: 7 SQL RBAC test function files found with no pytest integration; documented in D16 open question 4.
- `utils.py:23` reads `config['ADMIN']['SECRET_KEY']` at module level; this is a code smell (not a card change, but characterized in conftest.py).

## Traceability

- Up: D16 (TS-01, TS-03, TS-04, TS-06, TS-08), D17 (charter: Commands table, test folder layout), ACC-004, AC-001..AC-006
- Down: `TASK-000-B`, CH-001..CH-005, tests/unit/* (4 migrated files), `.github/workflows/sdlc-checks.yml`, `.github/workflows/sdlc-nightly.yml`, `pytest.ini`, `tests/conftest.py`; docs/traceability.csv rows updated: yes

## Quality checklist

- [x] What changed and why matches the diff of the card's pull request.
- [x] Requirements covered lists the story and exactly the criteria this card covers.
- [x] Known gaps and deviations from the card are listed.
- [x] No blocker or spec problem encountered.
- [x] No new requirements taken.
- [x] Summary fits on one page for later context loading.
