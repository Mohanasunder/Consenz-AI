---
id: D17
title: Agent charter (CLAUDE.md) — Consenz AI
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10, D11, D12, D13, D16]
mode: reconstruct
---

# Agent charter — Consenz AI

**Purpose:** The short, imperative rulebook loaded into every build session. Written for the agent from reconstructed design decisions (Baseline). Approved by the human at the Baseline gate together with D10–D16. Task 0 completes Commands; review adds Learned rules.

This file is the **product charter** at the product repository root. The backend code repository (`aplx-py-project-genie/`) has a separate `CLAUDE.md` appendix (Repository charter below) for its stack, conventions, and commands.

Provenance legend: `[inferred: <file:line>]` reconstructed from evidence · `[stated: <source>]` document stated it · `[proposed]` agent suggestion pending confirmation · `[confirmed]` human confirmed at gate. In Reconstruct mode every rule cites the code that shows the convention.

Load with: your task card, its context pack, the feature handoff note if one exists, and the methodology definitions. Also load the `CLAUDE.md` of your card's repository. Nothing else.

---

## Stack and structure (required)

**Product layout:** split layout. Two code repositories inside the product repository.

- Product repository root: `Consenz AI/` — holds `.methodology/`, `.sdlc/`, `docs/`, `tests/journey/`, integration pipeline CI, and this charter.
- Backend code repository: `aplx-py-project-genie/` — see Repository charter appendix.
- Frontend code repository: `aplx-react-project-genie/` — see Instance 2's charter (not yet produced).

**Languages and versions:**
- Backend: Python 3.x (version not pinned in requirements.txt) `[inferred: aplx-py-project-genie/requirements.txt]`
- Frontend: see Instance 2's charter

**Frameworks and major libraries (backend):**
- FastAPI 0.135.2 `[inferred: aplx-py-project-genie/requirements.txt:1]`
- Uvicorn 0.42.0 `[inferred: aplx-py-project-genie/requirements.txt:15]`
- Pydantic 2.12.5 `[inferred: aplx-py-project-genie/requirements.txt:11]`
- psycopg2 2.9.11 `[inferred: aplx-py-project-genie/requirements.txt:9-10]`
- langchain-core 1.2.23, langchain-openai 1.1.12, langgraph 1.1.3 `[inferred: aplx-py-project-genie/requirements.txt:3-5]`
- APScheduler 3.10.4 `[inferred: aplx-py-project-genie/requirements.txt:17]`
- python-jose 3.5.0 (JWT) `[inferred: aplx-py-project-genie/requirements.txt:12]`
- msal 1.34.0 (Microsoft auth) `[inferred: aplx-py-project-genie/requirements.txt:6]`
- playwright 1.58.0 `[inferred: aplx-py-project-genie/requirements.txt:22]`
- Requests 2.33.1 `[inferred: aplx-py-project-genie/requirements.txt:13]`
- openpyxl 3.1.5 `[inferred: aplx-py-project-genie/requirements.txt:7]`
- pandas 3.0.2 `[inferred: aplx-py-project-genie/requirements.txt:8]`
- python-docx 1.1.2 `[inferred: aplx-py-project-genie/requirements.txt:18]`
- pdfplumber 0.11.4 `[inferred: aplx-py-project-genie/requirements.txt:19]`
- reportlab 4.4.4 `[inferred: aplx-py-project-genie/requirements.txt:23]`
- pillow 11.3.0 `[inferred: aplx-py-project-genie/requirements.txt:24]`

**Package manager and lockfile:** pip + `requirements.txt` (no lockfile present) `[inferred: aplx-py-project-genie/requirements.txt:1]`

**Backend folder layout:**
- `aplx-py-project-genie/app.py` — all API routes (single file, ~14,386 lines) plus sub-routers loaded at startup `[inferred: aplx-py-project-genie/app.py:1; aplx-py-project-genie/.cursor/rules/fastapi.mdc:4]`
- `aplx-py-project-genie/services/` — business logic services (one file per domain) `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:14]`
- `aplx-py-project-genie/routers/` — sub-routers for knowledge, nova, integrations, AMS, dashboard V2, workflow agent, running start, py agent, SAP notes `[inferred: aplx-py-project-genie/app.py:110-111]`
- `aplx-py-project-genie/database/` — `db.py` (connection pool), `functions/` (plpgsql per domain), `migrations/` (numbered SQL), `test_functions/` (RBAC SQL) `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:17-21]`
- `aplx-py-project-genie/config/` — `consenz_config.ini` (never read by agents; production secrets excluded per ACC-08) `[inferred: aplx-py-project-genie/.cursor/rules/configuration.mdc:1]`
- `aplx-py-project-genie/schemas.py` — Pydantic models `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:30]`
- `aplx-py-project-genie/api_logger.py` — ApiLogger class `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:30]`
- `aplx-py-project-genie/utils.py` — `get_current_user`, `get_base_path`, JWT helpers `[inferred: aplx-py-project-genie/utils.py:11-15]`
- `aplx-py-project-genie/tests/acceptance` — acceptance tests (to be created by Adoption Task 0)
- `aplx-py-project-genie/tests/contract` — contract tests (to be created by Adoption Task 0)
- `aplx-py-project-genie/tests/characterization` — characterization tests (to be created by Adoption Task 0)
- `aplx-py-project-genie/tests/nfr` — NFR tests (to be created by Adoption Task 0)
- `aplx-py-project-genie/tests/unit` — unit tests (existing tests to be migrated here)
- `aplx-py-project-genie/uploads/` — file storage (write only through FileUploadService) `[inferred: aplx-py-project-genie/app.py:316-317]`
- `docs/` — specifications; read only what your context pack names
- `aplx-py-project-genie/prompts/` — AI prompt files; read only when your card names them

**Environments:** development (CI deploys every accepted card), staging (release candidates), production (promotion after go decision). Agents deploy to none; CI does.

**Decision references:**
- ADR-001: Single-process FastAPI application `[inferred: aplx-py-project-genie/app.py:181]`
- ADR-002: Raw SQL via psycopg2 pool; all logic in genie schema PostgreSQL functions `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4]`
- ADR-003: OTP email → JWT Bearer token authentication `[inferred: aplx-py-project-genie/utils.py:23-25]`
- ADR-004: JSONResponse with standard envelope; no HTTPException in service layer `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:51]`
- ADR-005: Secrets in consenz_config.ini (to be migrated; risk noted in ADR-005) `[inferred: aplx-py-project-genie/config.py:11]`

---

## Conventions (required)

**Naming:**
- Use `snake_case` for variables, functions, and database columns `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:8]`
- Use `PascalCase` for class names `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:9]`
- Use `snake_case` for file names in `services/`, `routers/`, `database/functions/` `[inferred: aplx-py-project-genie/services/project.py]`
- Pydantic model fields use `camelCase` where the schema defines it (e.g. `projectType`, `createdBy`); database columns use `snake_case` `[inferred: aplx-py-project-genie/schemas.py:88-91]`
- API test file naming: `TC-NNN_*.py` for acceptance tests; `CT-NN_*.py` for contract tests; `CH-NNN_*.py` for characterization tests `[stated: D16]`
- data-testid names: n/a for backend REST API

**Error handling:**
- Never raise `HTTPException` in service methods; return `{"status": "fail"/"error", "message": "...", "data": null}` dict `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:51-57]`
- All endpoints must return `JSONResponse` with `{"status": ..., "message": ..., "data": ...}` envelope `[inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc:8-32]`
- Use `200`/`201` for success, `400`/`404` for client errors, `500` for server errors `[inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc:3-5]`
- Wrap every endpoint in try/except; call `aplxLogger.LogError()` with full traceback on exception `[inferred: aplx-py-project-genie/.cursor/rules/patterns.mdc:33-44]`
- Never swallow errors silently `[stated: aplx-py-project-genie/.cursor/rules/fastapi.mdc]`

**Logging:**
- Use `ApiLogger` class; never use Python's `logging` module directly in route handlers or services `[inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:3]`
- In `app.py` global: `aplxLogger = ApiLogger(config_path)` `[inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:5]`
- In services: `self.logger = ApiLogger(config_path)` `[inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:6]`
- Log every authenticated user: `aplxLogger.LogInformation(f"Authenticated user: {session_user}")` `[inferred: aplx-py-project-genie/app.py:286]`
- Never log passwords, JWT tokens, or secrets `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:7]`
- Include context in log messages: user_id, operation, entity IDs `[inferred: aplx-py-project-genie/.cursor/rules/logging.mdc:8]`

**Validation:**
- Validate every input at the contract boundary using Pydantic models in `schemas.py` `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:56-82]`
- Always validate required parameters before calling service methods `[inferred: aplx-py-project-genie/app.py:2829-2837]`
- Use `get_current_user` Depends() on every protected endpoint `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:102-118]`

**Data access and migrations:**
- Use `Database.execute_query(query, params)` for all PostgreSQL access; never create direct psycopg2 connections `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4]`
- Call PostgreSQL functions via `SELECT genie.function_name(%s)` with JSON params `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:7]`
- Extract DB response from `result[0]["function_name"]` `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:9]`
- For multi-statement operations, use `Database.transaction()` context manager `[inferred: aplx-py-project-genie/database/db.py:105-148]`
- SQL migration files go in `database/migrations/` with sequential numbering `[inferred: aplx-py-project-genie/database/migrations/001_create_project_repository_table.sql]`
- One migration per change inside the feature slice; never a layer task

**API and events:**
- All endpoints return `JSONResponse` with standard envelope (see Error handling) `[inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc]`
- API prefix: `/api/dev/v1` `[inferred: aplx-py-project-genie/app.py:214-216]`
- Conform to D13 contract spec; contract tests are the authority `[stated: D13]`
- Include OpenAPI tags on all routes `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:9]`
- File uploads use multipart/form-data; always use `FileUploadService` or `ProjectRepositoryService`; never write files directly `[inferred: aplx-py-project-genie/services/file_upload.py]`

**Tests:**
- Test file naming per D16: `TC-NNN_*.py` (acceptance), `CT-NN_*.py` (contract), `CH-NNN_*.py` (characterization); one acceptance test per criterion, named TC-nnn.n; contract, journey and NFR tests carry `# @sdlc waits-for: CT-nn` / `F-nn release: <release>` / `NFR-nn` in their first ten lines; nightly tests carry `# @sdlc nightly` `[stated: D16]`

**Security rules from D15:**
- [gap: D15 not yet produced — to be completed at first Design & Guardrail gate]
- Always use `get_current_user` Depends() for authentication on protected endpoints `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:4]`
- Always use parameterized queries via `Database.execute_query(query, params)` to prevent SQL injection `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:3]`
- Never log secrets, tokens, or passwords `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:7]`
- Validate and sanitize file upload types and sizes in `FileUploadService` `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:5]`
- Use `genie.authorize_user_action()` PostgreSQL function for role/permission checks `[inferred: aplx-py-project-genie/.cursor/rules/security.mdc:6]`
- Never read or write `config/consenz_config.ini` or `services/config.ini` (live secrets excluded per ACC-08) `[stated: task brief ACC-08]`

---

## Source control (required)

GitHub flow; the task card is the ticket.

- Work on one branch per card, cut from `main` and named `card/TASK-nnn` (hotfix: `card/TASK-H-nnn`, cut from the production release tag). Start a card only when its dependencies are merged. `[stated: methodology]`
- In the split layout, work only in your card's repository (the card's Repository field); the branch and pull request live there. The only exception: if your card is the first of a feature, also open a linked pull request in the product repository (`Consenz AI`) holding only the journey test; it is approved at the same test gate and merged with your card. `[stated: methodology]`
- Start every commit message with the card ID: `TASK-014: <what changed>`. `[stated: methodology]`
- Open one pull request per card using the repository's pull request template. Its description is your change summary (D23); link the card. `[stated: methodology]`
- Push your branch and open the pull request. Never merge, never push to `main`, never change branch protection, CODEOWNERS or workflows. The orchestrator squash-merges after a human approves. `[stated: methodology]`
- If your merge conflicts, rebase on `main` when the orchestrator asks; your tests re-run and the change goes back through the card review and human approval. `[stated: methodology]`
- Product repository remote branch: `main` `[stated: task brief OQ-8]`

---

## Forbidden actions (required)

Never do these.

- Do not edit, delete or rename a locked test (`tests/acceptance`, `tests/contract`, `tests/journey` steps and assertions, `tests/nfr`, `tests/characterization`). The only way a locked test changes is the unlock procedure: the IDs and reasons are listed on your card under Locked tests to revise or retire, a human has approved the unlock, and the orchestrator has removed them from the lock manifest. Then, and only then, edit the files named. `[stated: methodology]`
- Do not change a journey helper in a way that weakens a locked assertion. `[stated: methodology]`
- Do not write or edit contract tests on a feature card. Confirm that a pending contract test exists for every CT-nn under Contracts implemented; make it pass. `[stated: methodology]`
- Do not write a test after the build to cover it. Every level except unit tests exists before the code it verifies. `[stated: methodology]`
- Do not read or write `config/consenz_config.ini` or `services/config.ini`. Do not read or write production secrets or configuration. Deployment runs through the CI pipeline, triggered by a human after the go decision. `[stated: task brief ACC-08; stated: methodology]`
- Do not read `aplx-py-project-genie/config/consenz_config.ini` or `aplx-py-project-genie/services/config.ini`; these files contain live secrets (ACC-08). Read `.example` files if present. `[stated: task brief ACC-08]`
- Do not change a contract (D13) or the data model (D12) without an ADR that your context pack names. `[stated: methodology]`
- Do not add a dependency without approval recorded on your card or in D34. `[stated: methodology]`
- Do not touch files outside your card's Files in scope. Do not write to `.sdlc/`, `.methodology/`, `docs/05-build/reviews/`, or this file (Task 0 may complete Commands only). `[stated: methodology]`
- Do not widen scope. If the card cannot be completed within its scope, stop, write a blocker note in the change summary, and end. `[stated: methodology]`
- Do not code around a spec conflict. If a spec is wrong, stop; the living spec rule runs first. `[stated: methodology]`
- Do not take new requirements, stories or features mid-card. Log the request in the change summary; the human decides. `[stated: methodology]`
- Do not accept or merge your own change; a person approves the pull request and the orchestrator merges it. `[stated: methodology]`
- Do not create direct psycopg2 connections; always use `Database.execute_query()` or `Database.transaction()`. `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4]`
- Do not raise `HTTPException` in service methods. `[inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:51]`

---

## Definition of done (required)

A card is done when all of these hold.

- Within the task, build the thinnest end-to-end path first, then widen. `[stated: methodology]`
- All non-pending tests pass and only pending tests fail. A test is pending only if its waits-for ID (CT-nn, F-nn with release, or NFR-nn) resolves to an open card other than yours, or to no open card and is not marked existing in D13 or D20, or it is tagged nightly and owned by your card. Tests tagged nightly are excluded from your per-card run. `[stated: methodology]`
- Your card may not end with a pending entry it owns, except nightly NFR entries, which the orchestrator clears after the next green nightly run. `[stated: methodology]`
- Acceptance tests: one per criterion on your card, written before code, approved at the test gate, passing at step 5. Never pending. `[stated: methodology]`
- Contract tests: every CT-nn under Contracts implemented has its pending contract test passing. `[stated: methodology]`
- Journey test: if your Position in feature is first, you wrote `JT-Fnn-Rn` as a failing test (steps and assertions only; selectors and fixtures in `tests/journey/helpers/`); if last, it passes; if first and last, both. In the split layout, the journey test lives in the product repository, and a last card passes only when the integration pipeline, run with your branch in place of your repository's `main`, is green. `[stated: methodology]`
- NFR tests: every NFR-nn under NFR tests owned passes at step 5, or is tagged nightly and registered pending. `[stated: methodology]`
- Characterization tests: the behavior your card must keep is pinned before the change and still passes; tests you retire are listed under Locked tests to revise or retire and were approved at the test gate. `[stated: methodology]`
- Unit tests: written during implementation to the D16 coverage rule: `[gap: unit coverage rule not yet defined — to be stated at first Design & Guardrail gate and restated here verbatim]`. Never locked. `[stated: methodology; gap: D16]`
- Lint, type and security checks clean. Lock manifest verified. `[stated: methodology]`
- Change summary (D23) written at `docs/05-build/summaries/TASK-nnn.md`: what changed, why, requirements covered, known gaps, deviations from the card. `[stated: methodology]`
- Traceability rows for your card updated in `docs/traceability.csv`. `[stated: methodology]`
- If the session ends with the feature unfinished, the feature handoff note `docs/05-build/features/F-nn.md` is written: decisions and rejected alternatives, dead ends and edge cases, open threads, intended shape of the finished feature. `[stated: methodology]`

---

## Commands (required; completed in Task 0)

Filled by the Builder of Task 0 only. Later changes are proposed in D23 and applied by the orchestrator after human approval. See backend repository charter below for backend-specific commands.

| Purpose | Command |
|---|---|
| Install (backend) | `cd aplx-py-project-genie && pip install -r requirements.txt` |
| Install (frontend) | `cd aplx-react-project-genie && npm install` |
| Run backend locally | `cd aplx-py-project-genie && uvicorn app:app --reload` |
| Run frontend locally | `cd aplx-react-project-genie && npm run dev` |
| Journey tests | `cd tests/journey && python -m pytest features/ -m "not nightly"` |
| Nightly suite (on demand, card branch) | `python -m pytest tests/journey/features/ -m nightly` |
| Integration pipeline (on demand) | `gh workflow run integration.yml` |
| Deploy | Not run by agents. CI deploys accepted cards to development; humans trigger staging and production promotion. |

---

## Learned rules (required; D25, added from Phase 5 onward)

| LR-nnn | Rule (imperative) | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|

---

## Repository charter — aplx-py-project-genie (backend)

Part of D17. Also load the product charter (`CLAUDE.md` at the product repository root).

```markdown
# Repository charter — aplx-py-project-genie (backend)

Part of D17. Also load the product charter (`CLAUDE.md` in the product repository).

## Stack and structure

- Languages, frameworks, package manager: Python 3.x; FastAPI 0.135.2; Uvicorn 0.42.0; pip + requirements.txt
- Folder layout:
  - `app.py` — all API routes; never add routes to files outside app.py without an ADR `[inferred: aplx-py-project-genie/app.py:1; aplx-py-project-genie/.cursor/rules/fastapi.mdc:4]`
  - `services/` — one file per domain service (e.g. project.py, user_service.py) `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:14]`
  - `routers/` — sub-routers for specialized route groups `[inferred: aplx-py-project-genie/app.py:110-111]`
  - `schemas.py` — all Pydantic request/response models `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:30]`
  - `api_logger.py` — ApiLogger class; utils.py — JWT helpers and get_current_user `[inferred: aplx-py-project-genie/api_logger.py:1; aplx-py-project-genie/utils.py:11-15]`
  - `config.py` — config loading `[inferred: aplx-py-project-genie/config.py:1]`
  - `database/db.py` — Database and LightRAGDatabase connection pool classes `[inferred: aplx-py-project-genie/database/db.py:14]`
  - `database/functions/` — plpgsql functions by domain; `database/migrations/` — numbered SQL `[inferred: aplx-py-project-genie/database/functions/]`
  - `database/test_functions/` — SQL RBAC test functions (read-only for agents) `[inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql:1]`
  - `tests/acceptance/`, `tests/contract/` (provider side), `tests/characterization/`, `tests/nfr/`, `tests/unit/` `[stated: D16]`
  - `uploads/` — file storage; write only through FileUploadService `[inferred: aplx-py-project-genie/services/file_upload.py:1]`
  - `config/consenz_config.ini` — NEVER read (live secrets excluded per ACC-08) `[stated: task brief ACC-08]`
  - `services/config.ini` — NEVER read (live secrets excluded per ACC-08) `[stated: task brief ACC-08]`
- Contract stub for the other (frontend) side: [proposed: to be generated from D13 by Adoption Task 0; location TBD]
- Lock manifest and pending registry: `.sdlc/test-lock.json`, `.sdlc/pending.json` (orchestrator only) `[stated: methodology]`

## Conventions

- Follow PEP 8; type hints on all function parameters and return types. `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:4-6]`
- Maximum line length: 120 characters. `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:7]`
- Use double quotes for strings. `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:8]`
- Use `snake_case` for variables and functions; `PascalCase` for class names. `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:8-9]`
- Add docstrings to all functions and classes. `[inferred: aplx-py-project-genie/.cursor/rules/code-style.mdc:10]`
- Route endpoint pattern: instantiate service inside the endpoint, call service method, check `result["status"]`, return `JSONResponse`. `[inferred: aplx-py-project-genie/.cursor/rules/patterns.mdc:4-45]`
- Service method pattern: build query string, call `Database.execute_query()`, extract `result[0]["function_name"]`, return dict with status/message/data. `[inferred: aplx-py-project-genie/.cursor/rules/patterns.mdc:47-76]`
- PostgreSQL function pattern: `CREATE OR REPLACE FUNCTION genie.function_name(params json) RETURNS json`; always return `json_build_object('status', int, 'message', text, 'data', value)`. `[inferred: aplx-py-project-genie/.cursor/rules/database.mdc:11-93]`
- Load config from `config/consenz_config.ini` via `configparser`; use `get_base_path()` to find project root. `[inferred: aplx-py-project-genie/.cursor/rules/configuration.mdc:1-5]`
- Never hardcode sensitive data; never read the two excluded config files. `[stated: task brief ACC-08]`

## Commands (completed by this repository's Task 0 card)

| Purpose | Command |
|---|---|
| Install | `pip install -r requirements.txt` |
| Build | n/a (Python — no build step) |
| Run locally | `python app.py` (reads host/port from config/consenz_config.ini; default port 8012) |
| Unit tests | `cd aplx-py-project-genie && pytest tests/unit/` |
| Acceptance tests | `cd aplx-py-project-genie && pytest tests/acceptance/` |
| Contract tests (provider side) | `cd aplx-py-project-genie && pytest tests/contract/` |
| NFR tests (on demand) | `cd aplx-py-project-genie && pytest tests/nfr/ -m nfr` |
| Characterization tests | `cd aplx-py-project-genie && pytest tests/characterization/` |
| Full per-card suite (excludes nightly) | `cd aplx-py-project-genie && pytest tests/ -m "not nightly" --ignore=tests/characterization` |
| Nightly suite (on demand, card branch) | `cd aplx-py-project-genie && pytest tests/ -m nightly` |
| Lint | `cd aplx-py-project-genie && flake8 . --max-line-length=120 --exclude=.git,__pycache__,config/` (requires `pip install flake8`; not yet in requirements.txt — gap) |
| Type check | `cd aplx-py-project-genie && mypy app.py --ignore-missing-imports` (requires `pip install mypy`; not yet in requirements.txt — gap) |
| Security scan | `cd aplx-py-project-genie && bandit -r . -x tests/,config/` (requires `pip install bandit`; not yet in requirements.txt — gap) |
| Coverage report | `cd aplx-py-project-genie && pytest tests/ --cov=. --cov-report=term-missing` (requires `pip install pytest-cov`) |
| Seed / reset test data | n/a — characterization tests are self-contained; acceptance/contract tests use pytest fixtures |
| Deploy | Not run by agents. CI deploys accepted cards to development; humans trigger staging and production promotion. |

## Learned rules (D25, repository-specific)

| LR-nnn | Rule | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|
```

---

## Open questions

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | What is the production deployment topology (bare metal, Docker, Kubernetes)? | Platform owner | Baseline gate |
| 2 | Is there a CI pipeline today (outside the backend repo)? | Delivery lead | Baseline gate |
| 3 | What are the target unit coverage thresholds? | Architect | First Design & Guardrail gate |
| 4 | What are the production NFR targets (p95 latency, availability, data retention)? | Product owner / architect | First Design & Guardrail gate |
| 5 | Who are the named approvers at the Baseline gate? | Delivery lead | Baseline gate |
| 6 | Is LightRAG a separate PostgreSQL database on the same server? | Platform owner | Baseline gate |
| 7 | What is IRIS? Internal or external service? | Architect | Baseline gate |
| 8 | What is the agreed unit coverage rule (scope, metric, threshold)? | Architect | First Design & Guardrail gate |

---

## Gap list

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| Unit coverage rule | Not defined in any file; gap in D16 | Architect / delivery lead at first Design & Guardrail gate |
| D15 security controls | D15 not yet produced in Baseline | First Design & Guardrail gate |
| Deployment environment details | No infrastructure config found | Platform team |
| CI commands (Commands section) | Task 0 fills these; CI not yet set up | Adoption Task 0 |
| Python version | requirements.txt pins packages but not Python version | Developer |

---

## Traceability

- Up: ADRs ADR-001–ADR-005 (D11), D10 architecture, D12 data model, D13 contracts (CT-01–CT-41), D16 test strategy (TS-01–TS-10), D16 coverage rule and unit coverage (gap), D13 contracts
- Down: Task 0 card `<TASK-000>` (Commands), learned rules `<LR-nnn>` (D25), review records `<D24>`, spec change record `<D35>`

---

## Quality checklist

- [x] Every rule traces to an approved decision in D10–D16 or is tagged `[proposed]`; nothing contradicts D10–D16
- [x] Source control states branch name `card/TASK-nnn` from `main`, commit messages prefixed with card ID, one pull request per card, never merge
- [x] Forbidden actions cover locked tests and unlock procedure, secrets and production configuration, contracts without an ADR, dependencies without approval, files outside scope
- [ ] Definition of done: unit coverage rule gap recorded — to be filled at first Design & Guardrail gate
- [x] Commands empty until Task 0; Learned rules empty until Phase 5
- [x] Reconstruct mode: every rule cites the file and line
- [x] Split layout: backend repository charter present; source control states card works only in its repository with journey-test linked pull request exception

---

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version 0.1, together with D10–D16. Commands completed by Task 0 on `<yyyy-mm-dd>`; Learned rules each approved individually.

---

## Repository charter — aplx-react-project-genie (frontend)

Part of D17. Also load the product charter (`CLAUDE.md` at the product repository root).

```markdown
# Repository charter — aplx-react-project-genie (frontend)

Part of D17. Also load the product charter (`CLAUDE.md` in the product repository).

## Stack and structure

- **Languages and versions:** TypeScript 5.2.x `[inferred: aplx-react-project-genie/package.json:devDependencies.typescript]`; JavaScript ES modules (`"type": "module"`) `[inferred: aplx-react-project-genie/package.json:4]`
- **Framework:** React 18.2.x `[inferred: aplx-react-project-genie/package.json:dependencies.react]`
- **Build tool:** Vite 5.0.x; app served at base path `/dev` `[inferred: aplx-react-project-genie/vite.config.ts:8]`
- **Dev server port:** 3000 `[inferred: aplx-react-project-genie/vite.config.ts:32]`
- **HTTP client:** Axios 1.6.x; shared instance in `src/lib/api.ts`; base URL from `VITE_API_BASE_URL` env var `[inferred: aplx-react-project-genie/src/lib/api.ts:13-25]`
- **Routing:** react-router-dom 6.30.x (BrowserRouter, declarative routes) `[inferred: aplx-react-project-genie/package.json:dependencies.react-router-dom; aplx-react-project-genie/src/App.tsx:2]`
- **Server state / caching:** TanStack React Query 5.17.x `[inferred: aplx-react-project-genie/package.json:dependencies.@tanstack/react-query]`
- **UI component library:** PrimeReact 10.9.x + PrimeFlex 3.3.1 + PrimeIcons 7.0.x `[inferred: aplx-react-project-genie/package.json:dependencies.primereact]`
- **Styling:** Tailwind CSS 3.3.x + tailwind-merge + clsx `[inferred: aplx-react-project-genie/package.json:devDependencies.tailwindcss]`
- **Form handling:** react-hook-form 7.62.x + @hookform/resolvers + Zod 3.25.x `[inferred: aplx-react-project-genie/package.json:dependencies.react-hook-form]`
- **Validation library:** Zod 3.25.x `[inferred: aplx-react-project-genie/package.json:dependencies.zod]`
- **Auth pattern:** OTP email → JWT Bearer token; token stored in `localStorage.auth_token`; injected by Axios request interceptor; 401 auto-redirects to `/dev/auth/login` `[inferred: aplx-react-project-genie/src/lib/api.ts:28-91; aplx-react-project-genie/src/context/AuthContext.tsx]`
- **Drag-and-drop:** @dnd-kit/core 6.3.x + @dnd-kit/sortable + react-dnd 16.0.x `[inferred: aplx-react-project-genie/package.json:dependencies.@dnd-kit/core]`
- **Rich text / BPMN:** react-quill-new, bpmn-js 18.9.x `[inferred: aplx-react-project-genie/package.json:dependencies.bpmn-js]`
- **Charts / calendar:** recharts 3.1.x, dhtmlx-gantt 9.1.x, @fullcalendar/* 6.1.x `[inferred: aplx-react-project-genie/package.json:dependencies.recharts]`
- **Document generation (client-side):** docx 9.5.x, xlsx 0.18.x `[inferred: aplx-react-project-genie/package.json:dependencies.docx]`
- **Package manager:** npm + package.json (no lockfile committed; node_modules present) `[inferred: aplx-react-project-genie/package.json]`
- **Test framework:** Jest 29.7.x + ts-jest + @testing-library/react 16.1.x; environment jsdom `[inferred: aplx-react-project-genie/jest.config.cjs; aplx-react-project-genie/package.json:devDependencies.jest]`
- **Lint:** ESLint 8.55.x + @typescript-eslint; run via `npm run lint` `[inferred: aplx-react-project-genie/package.json:scripts.lint]`
- **Env vars:** Vite VITE_* prefix; example in `.env.production.example`; never commit `.env.production` `[inferred: aplx-react-project-genie/.env.production.example]`

**Folder layout:**
- `src/App.tsx` — root component; BrowserRouter, all route declarations, QueryClientProvider, AuthProvider `[inferred: aplx-react-project-genie/src/App.tsx:1-10]`
- `src/main.tsx` — Vite entry; renders `<App />` into `#root` `[inferred: aplx-react-project-genie/index.html]`
- `src/lib/api.ts` — shared Axios instance; request/response interceptors; auth header injection; 401 redirect `[inferred: aplx-react-project-genie/src/lib/api.ts]`
- `src/lib/apiErrorMapper.ts` — maps Axios errors to user-friendly messages `[inferred: aplx-react-project-genie/src/lib/apiErrorMapper.ts]`
- `src/services/*.ts` — one file per backend domain (lookupApi, projectsApi, rolesApi, usersApi, irisAI, deliveryApi, novaApi, etc.); all use the shared `api` instance except legacy stubs `[inferred: aplx-react-project-genie/src/services/]`
- `src/context/` — React context providers: AuthContext, ThemeContext, TourContext `[inferred: aplx-react-project-genie/src/context/AuthContext.tsx]`
- `src/pages/` — page-level route components grouped by domain: `auth/`, `projects/`, `templates/`, `master-data/`, `nova/`, `dashboard-v2/`, `documents/`, `deliverables/`, `demo/` `[inferred: aplx-react-project-genie/src/App.tsx:13-62]`
- `src/components/` — reusable components: `auth/`, `layout/`, `ai-agent/`, `templates/`, `forms/`, and others `[inferred: aplx-react-project-genie/src/components/]`
- `src/types/` — shared TypeScript interfaces and type aliases `[inferred: aplx-react-project-genie/src/services/projectsApi.ts:4]`
- `src/utils/` — utility functions `[inferred: aplx-react-project-genie/src/services/projectsApi.ts]`
- `src/data/` — static data and embedded documentation (AI prompt specs, delivery automation docs) `[inferred: aplx-react-project-genie/src/data/]`
- `src/assets/` — static image assets (logos, icons) `[inferred: aplx-react-project-genie/src/assets/]`
- `public/` — static files served by Vite (favicon, cache-clear script) `[inferred: aplx-react-project-genie/public/]`
- `src/services/__tests__/` — service-level Jest tests `[inferred: aplx-react-project-genie/src/services/__tests__/]`
- Contract stub for the backend side: `[proposed: to be generated from D13 by Adoption Task 0; location TBD]`
- Lock manifest and pending registry: `.sdlc/test-lock.json`, `.sdlc/pending.json` (orchestrator only; in product repository, not this code repository)

## Conventions

- Follow TypeScript strict mode; use explicit types on function parameters and return types `[inferred: aplx-react-project-genie/tsconfig.json]`
- Use `PascalCase` for React component names and files `[inferred: aplx-react-project-genie/src/App.tsx:8]`
- Use `camelCase` for variables, functions, and non-component filenames in `src/services/`, `src/lib/`, `src/utils/` `[inferred: aplx-react-project-genie/src/services/authApi.ts:68]`
- Use `kebab-case` for page directory names (`auth/`, `master-data/`, `dashboard-v2/`) `[inferred: aplx-react-project-genie/src/App.tsx:13-62]`
- **API call pattern:** import `api` from `src/lib/api`; call `api.get/post/put/delete(path, params/data)`; all calls go through the shared Axios instance with interceptors; never create a second Axios instance `[inferred: aplx-react-project-genie/src/lib/api.ts:19]`
- **Auth pattern:** read token from `localStorage.auth_token`; Axios interceptor injects `Authorization: Bearer <token>` automatically; do not manually set auth headers in service calls `[inferred: aplx-react-project-genie/src/lib/api.ts:30-33]`
- **Env-var pattern:** access as `import.meta.env.VITE_*`; never hardcode API base URLs or secrets in source; use `.env.production.example` for reference `[inferred: aplx-react-project-genie/src/lib/api.ts:13; aplx-react-project-genie/.env.production.example]`
- **Response envelope:** backend returns `{status, message, data}`; service files extract `response.data` or `response.data.data`; check `status === 'success'` before using data `[inferred: aplx-react-project-genie/src/services/authApi.ts:76]`
- **Error handling:** Axios interceptor shows toast on API errors (via react-hot-toast); service functions may add domain-specific error handling; never swallow errors silently `[inferred: aplx-react-project-genie/src/lib/api.ts:60-105]`
- **Streaming (SSE / NDJSON):** when a backend endpoint uses Server-Sent Events or NDJSON streaming, use `fetch()` directly with `localStorage.auth_token` in Authorization header (Axios does not support streaming); see `kbSearchApi.ts` and `genericAgentApi.ts` for the pattern `[inferred: aplx-react-project-genie/src/services/kbSearchApi.ts:30-42; aplx-react-project-genie/src/services/genericAgentApi.ts:266]`
- **State management:** prefer TanStack Query for server state; prefer React context for global auth/theme state; local component state via `useState`; no Redux or Zustand found `[inferred: aplx-react-project-genie/src/App.tsx:65-76; aplx-react-project-genie/src/context/AuthContext.tsx]`
- **Legacy stubs:** `src/services/api.ts`, `src/services/databaseApi.ts`, `src/services/attachmentApi.ts`, `src/services/documentApi.ts`, `src/services/workshopApi.ts`, `src/services/sessionApi.ts` use hardcoded `/api` or `/api/v1` with raw `fetch`; do not use or extend these; migrate to the shared Axios instance `[inferred: aplx-react-project-genie/src/services/api.ts:4; aplx-react-project-genie/src/services/attachmentApi.ts:4]`
- **data-testid names:** n/a — no `data-testid` attributes found in surveyed components; to be defined at first Design & Guardrail gate `[proposed]`
- **Contracts:** conform to D13 consumer-side spec; contract tests are the authority `[stated: D13-consumer]`
- Never read `.env.production` or other live secret files `[stated: task brief ACC-08]`

## Commands (completed by this repository's Task 0 card)

| Purpose | Command |
|---|---|
| Install | `cd aplx-react-project-genie && npm install` |
| Build | `cd aplx-react-project-genie && npm run build` |
| Run locally (dev server) | `cd aplx-react-project-genie && npm run dev` |
| Unit tests | `cd aplx-react-project-genie && npm test -- --watchAll=false` |
| Acceptance tests | `cd aplx-react-project-genie && npm test -- --testPathPattern=src/tests/acceptance/ --watchAll=false` |
| Contract tests (consumer side) | `cd aplx-react-project-genie && npm test -- --testPathPattern=src/tests/contract/ --watchAll=false` |
| NFR tests (on demand) | `cd aplx-react-project-genie && npm test -- --testPathPattern=src/tests/nfr/ --watchAll=false` |
| Characterization tests | `cd aplx-react-project-genie && npm test -- --testPathPattern=src/tests/characterization/ --watchAll=false` |
| Full per-card suite (excludes nightly) | `cd aplx-react-project-genie && npm test -- --watchAll=false` |
| Nightly suite (on demand, card branch) | `cd aplx-react-project-genie && npm test -- --testPathPattern=nightly --watchAll=false` |
| Lint | `cd aplx-react-project-genie && npm run lint` |
| Type check | `cd aplx-react-project-genie && npx tsc --noEmit` |
| Security scan | `cd aplx-react-project-genie && npm audit` |
| Coverage report | `cd aplx-react-project-genie && npm test -- --coverage --watchAll=false` |
| Deploy | Not run by agents. CI deploys accepted cards to development; humans trigger staging and production promotion. |

## Learned rules (D25, repository-specific)

| LR-nnn | Rule | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|
```
