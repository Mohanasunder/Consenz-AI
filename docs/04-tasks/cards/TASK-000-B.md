---
id: TASK-000-B
title: Adoption Task 0 — backend CI and test infrastructure
repository: aplx-py-project-genie
lane: L0
tier: standard
dependencies: []
position_in_feature: standalone
contracts_implemented: []
nfr_tests_owned: []
---

# TASK-000-B — Adoption Task 0: backend CI and test infrastructure

## Purpose

Set up the GitHub Actions CI pipeline, pytest configuration, and test directory skeleton for the FastAPI backend. This card must be accepted before any feature card touches the backend code.

## Repository

`aplx-py-project-genie/` — branch `card/TASK-000-B`, cut from `main` (currently `Dev-v1`; delivery lead renames before this card starts).

## Files in scope

```
aplx-py-project-genie/
  .github/workflows/sdlc-checks.yml   (CREATE)
  pytest.ini or pyproject.toml        (CREATE or UPDATE)
  tests/
    acceptance/   (CREATE — empty __init__.py + .gitkeep)
    contract/     (CREATE — empty __init__.py + .gitkeep)
    characterization/  (CREATE — seed files; see Acceptance criteria)
    nfr/          (CREATE — empty __init__.py + .gitkeep)
    unit/         (CREATE — migrate existing test files here)
  .sdlc/test-lock.json   (already exists — verify only)
  .sdlc/pending.json     (already exists — verify only)
```

CLAUDE.md (product root) `## Commands — backend` table — fill in all `<...>` values.

## Acceptance criteria

**AC-001** — GitHub Actions workflow `sdlc-checks.yml` runs on every pull-request to `main`:
- job "Method checks": lints `.sdlc/` with the schema validator; fails if `test-lock.json` or `pending.json` is invalid
- job "Tests (only pending tests may fail)": runs `pytest tests/` and passes if only tests tagged `@sdlc pending` fail

**AC-002** — `pytest.ini` (or `pyproject.toml [tool.pytest.ini_options]`) sets:
- `testpaths = tests`
- `python_files = test_*.py TC-*.py CT-*.py CH-*.py`
- marks registered: `pending`, `nightly`, `acceptance`, `contract`, `characterization`, `nfr`

**AC-003** — All five test directories exist with an `__init__.py` and at least a `.gitkeep`.

**AC-004** — Existing test files (currently found in `aplx-py-project-genie/tests/` or scattered) are moved to `tests/unit/` with no test logic changed.

**AC-005** — Seed characterization tests: for each of the following 5 highest-risk backend areas, one `CH-NNN_*.py` file exists that calls the relevant service or DB function and captures its current output (snapshot test pattern). It must PASS on the current code:
1. `CH-001_project_crud.py` — project create + get + delete round-trip
2. `CH-002_user_auth.py` — OTP flow: request OTP → validate → token returned
3. `CH-003_plan_item_crud.py` — plan item create + get + delete
4. `CH-004_template_deliverable.py` — deliverable template get list
5. `CH-005_file_upload.py` — upload temp file, verify session ID returned, delete

Each characterization test:
- carries `# @sdlc characterization` in its first 10 lines
- uses a test-only database connection (env var `TEST_DB_URL`) or mocks the DB function response
- is NOT locked (characterization tests are locked only after human approval of the first Design & Guardrail gate)

**AC-006** — Commands table in `CLAUDE.md` backend section filled with the actual commands verified to work locally.

## Definition of done (Task 0 specific)

- AC-001 through AC-006 all pass
- Branch `card/TASK-000-B` opened as a pull request
- `docs/05-build/summaries/TASK-000-B.md` written (D23)
- `docs/traceability.csv` updated with Task 0 row

## Notes for the Builder

- The backend is on branch `Dev-v1` locally; the delivery lead must set `main` as default on GitHub before this card's branch can target it. If not done, raise a blocker in D23 and stop.
- `aplx-py-project-genie/config/consenz_config.ini` MUST NOT be read. Use `.env.example` patterns or env vars for test DB credentials.
- The 5 characterization tests do NOT need to call a live database if no test DB URL is available. If `TEST_DB_URL` is not set, the test should skip (`pytest.importorskip` or `pytest.mark.skipif`) — but the file must exist and the test logic must be correct.
- The `.sdlc/test-lock.json` and `.sdlc/pending.json` files were created in Baseline and should already be valid. Verify with the schema validator; do not recreate.
