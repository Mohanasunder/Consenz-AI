---
id: D11
title: Architecture decision records (ADRs) — Consenz AI Backend (best-effort Baseline)
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10]
mode: reconstruct
---

# D11 — ADRs (Consenz AI Backend — Baseline, best-effort)

**Purpose:** Reconstructed ADRs from code evidence. Rationale is `[proposed]` unless a document or commit history clearly states it. This is a best-effort reconstruction; the human confirms or corrects at the Baseline gate.

Provenance legend: `[inferred: <file:line>]` · `[proposed]` agent suggestion · `[confirmed]` human confirmed.

---

## ADR-001 — Single-process FastAPI application with Uvicorn

| Field | Value |
|---|---|
| ADR status | accepted (observed in code) |
| Decided on | unknown |
| Decided by | unknown |
| Release | Baseline |
| Supersedes | none |
| Trigger | Baseline reconstruction |

### Context

The backend serves as the API layer for a project management platform. A choice was made to run a single Python process rather than a microservices decomposition. [inferred: aplx-py-project-genie/app.py:181-191]

### Decision

Deploy the backend as a single FastAPI + Uvicorn process on port 8012. All routes are defined in one application, supplemented by sub-routers loaded at startup. [inferred: aplx-py-project-genie/app.py:181; aplx-py-project-genie/app.py:14083-14110]

### Alternatives rejected

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| Microservices | [proposed] Likely rejected due to development speed; single team; complexity overhead | [proposed] |
| Flask / Django | [proposed] FastAPI chosen for async support, type hints, and automatic OpenAPI docs | [proposed] |

### Consequences

- Single point of failure; all features share one process
- Straightforward deployment; no service-mesh complexity
- OpenAPI docs available at `/api/qa/v1/docs` [inferred: aplx-py-project-genie/app.py:183]

---

## ADR-002 — Raw SQL via psycopg2 connection pool, all logic in PostgreSQL functions

| Field | Value |
|---|---|
| ADR status | accepted (observed in code) |
| Decided on | unknown |
| Decided by | unknown |
| Release | Baseline |
| Supersedes | none |
| Trigger | Baseline reconstruction |

### Context

The application needs persistent storage. A choice between ORM and raw SQL was made. The cursor rules mandate no direct psycopg2 connections and all logic in `genie` schema PostgreSQL functions. [inferred: aplx-py-project-genie/.cursor/rules/database.mdc:1-30; aplx-py-project-genie/database/db.py:14-50]

### Decision

Use `psycopg2.pool.ThreadedConnectionPool` via the `Database` class. All business logic lives in PostgreSQL functions in the `genie` schema (plpgsql). Services call functions via `SELECT genie.function_name(%s)` with JSON params. Functions return `{"status": int, "message": str, "data": any}`. [inferred: aplx-py-project-genie/database/db.py:46-50; aplx-py-project-genie/.cursor/rules/database.mdc:6-10]

### Alternatives rejected

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| SQLAlchemy ORM | [proposed] Rejected; existing code base and team preference for SQL control | [proposed] |
| Direct psycopg2 connections | Explicitly forbidden by cursor rules | [inferred: aplx-py-project-genie/.cursor/rules/database.mdc:4] |

### Consequences

- Business logic is split between Python (service layer) and PostgreSQL (plpgsql functions)
- Schema migration via numbered SQL files; no ORM migration tooling
- Strong coupling to PostgreSQL; switching databases would require rewriting plpgsql functions

---

## ADR-003 — OTP email → JWT Bearer token authentication

| Field | Value |
|---|---|
| ADR status | accepted (observed in code) |
| Decided on | unknown |
| Decided by | unknown |
| Release | Baseline |
| Supersedes | none |
| Trigger | Baseline reconstruction |

### Context

The application requires user authentication. An OTP-based email login was chosen, issuing a JWT token for subsequent API calls. [inferred: aplx-py-project-genie/utils.py:23-25; aplx-py-project-genie/services/login_otp_service.py:1; aplx-py-project-genie/database/functions/user/validate_otp.sql:1]

### Decision

Authentication flow: (1) POST `/send-otp` with email → generates OTP in DB; (2) POST `/validate-otp` with email + OTP → validates via `genie.validate_otp()` function → returns JWT `access_token`; (3) subsequent requests carry `Authorization: Bearer <token>`; `get_current_user` Depends() extracts `user_id` (int) from JWT. [inferred: aplx-py-project-genie/utils.py:23-25; aplx-py-project-genie/database/functions/user/validate_otp.sql:7-50; aplx-py-project-genie/testsprite_tests/TC000_Authenticate_user_and_obtain_JWT_token.py:6-23]

- JWT secret, algorithm and expiry from `config/consenz_config.ini [ADMIN]`
- In-memory REVOKED_TOKENS set (not persisted across restarts)

### Alternatives rejected

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| Password-based login | [proposed] OTP avoids password storage and management | [proposed] |
| OAuth2 / OIDC | [proposed] Not evidenced; likely not needed for internal tool | [proposed] |
| Session cookies | JWT stateless token chosen | [inferred: aplx-py-project-genie/utils.py:8] |

### Consequences

- REVOKED_TOKENS is in-memory; a process restart re-validates revoked tokens [gap: needs persistent revocation store for production]
- OTP expiry configurable via `otp_expiry_minutes` parameter [inferred: aplx-py-project-genie/database/functions/user/validate_otp.sql:29]

---

## ADR-004 — All routes return JSONResponse with standard envelope; never raise HTTPException in service layer

| Field | Value |
|---|---|
| ADR status | accepted (observed in code, with exceptions) |
| Decided on | unknown |
| Decided by | unknown |
| Release | Baseline |
| Supersedes | none |
| Trigger | Baseline reconstruction |

### Context

The cursor rules mandate a consistent response envelope across all endpoints and forbid HTTPException. The delivery endpoints in app.py do raise HTTPException in a small number of cases. [inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc:1-32; aplx-py-project-genie/.cursor/rules/fastapi.mdc:51-57; aplx-py-project-genie/app.py:13503]

### Decision

All endpoints return `JSONResponse` with `{"status": "success"/"fail"/"error", "message": "...", "data": ...}`. HTTP status codes: 200/201 for success, 400/404 for client errors, 500 for server errors. [inferred: aplx-py-project-genie/.cursor/rules/api-responses.mdc:8-32]

### Alternatives rejected

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| HTTPException | Forbidden by cursor rules; inconsistent error format | [inferred: aplx-py-project-genie/.cursor/rules/fastapi.mdc:51] |
| Mixed approach | Cursor rule enforces JSONResponse consistently | [stated: aplx-py-project-genie/.cursor/rules/fastapi.mdc] |

### Consequences

- Consistent error handling in frontend
- Note: a few delivery endpoints raise HTTPException as an exception (noted in gap list)

---

## ADR-005 — Secrets in consenz_config.ini flat file

| Field | Value |
|---|---|
| ADR status | accepted (observed in code; risk noted) |
| Decided on | unknown |
| Decided by | unknown |
| Release | Baseline |
| Supersedes | none |
| Trigger | Baseline reconstruction |

### Context

The application reads all credentials (DB passwords, JWT secret, API keys) from `config/consenz_config.ini`. This file is excluded from reconstruction (ACC-08). [inferred: aplx-py-project-genie/config.py:11-12; aplx-py-project-genie/utils.py:17-24]

### Decision

[proposed] The team chose to use a local ini file for configuration, not environment variables or a secrets manager. This is a development-era decision. [proposed]

### Alternatives rejected

| Alternative | Why it was rejected | Provenance |
|---|---|---|
| Environment variables | [proposed] Not used; ini file chosen for simplicity | [proposed] |
| Secrets manager (Vault, AWS SSM) | [proposed] Not evidenced | [proposed] |

### Consequences

- **Risk:** credentials in flat files can be accidentally committed. Delivery lead confirmed rotation and removal before Baseline code is used in build (OQ-5). [stated: task brief OQ-5]
- Adoption Task 0 should migrate to environment variables or a secrets manager

---

## Open questions

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | Was there an explicit decision to use a single app.py vs multiple route files? | Original developer | First Design & Guardrail gate |
| 2 | Why was the REVOKED_TOKENS set chosen as in-memory (not persisted)? | Original developer | First Design & Guardrail gate |
| 3 | Is the LightRAG DB on the same PostgreSQL instance as the genie DB? | Platform owner | Baseline gate |

## Gap list

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| ADR rationale | Rationale for all ADRs is proposed, not recoverable from code or commits | Original developers |
| Decided-on dates | No commit history dates available in this session | Git log |
| Decided-by names | Not visible in code | Original developers |

## Traceability

- Up: D10 (architecture)
- Down: D12 (data model), D13 (contracts), D17 (charter)

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version 0.1.
