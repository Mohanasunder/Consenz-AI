---
id: baseline-summary
title: Baseline phase summary — Consenz AI (both instances)
phase: baseline
status: draft
version: 0.2
approved_by:
approved_on:
instances: 2 of 2 (backend + frontend — both complete)
---

# Baseline phase summary: Consenz AI — Both instances complete

Date produced: 2026-11-18
Mode: Reconstruct
Sources: aplx-py-project-genie/ (FastAPI backend — Instance 1), aplx-react-project-genie/ (React frontend — Instance 2)

## What was reconstructed

| ID | Document | Path | Reliability | Status | Instance |
|---|---|---|---|---|---|
| D17 | Agent charter — product + backend | CLAUDE.md | High | baseline (draft) | 1 |
| D10 | Architecture | docs/baseline/D10-architecture.md | High | baseline (draft) | 1 |
| D11 | ADRs (best-effort) | docs/baseline/D11-adrs.md | Low (rationale proposed) | baseline (draft) | 1 |
| D12 | Data model | docs/baseline/D12-data-model.md | Medium | baseline (draft) | 1 |
| D13 | Contracts — provider side | docs/baseline/D13-contracts-provider.md | High for route list | baseline (draft) | 1 |
| D16 | Test strategy as-is | docs/baseline/D16-test-strategy.md | High | baseline (draft) | 1 |
| D13-consumer | Contracts — consumer side | docs/baseline/D13-contracts-consumer.md | Medium (service files only; component-level not fully surveyed) | baseline (draft) | 2 |
| D17-frontend | Agent charter — frontend section | CLAUDE.md (appended) | High | baseline (draft) | 2 |
| — | Gap report | docs/baseline/GAP-REPORT.md | — | draft | 1 + 2 |
| — | Progress log | docs/baseline/PROGRESS.md | — | final | 1 + 2 |

D15 (threat model) was not produced in this instance; planned for the first Design & Guardrail gate.

## What the backend looks like today

Stack: Python 3.x · FastAPI 0.135.2 · Uvicorn 0.42.0 · psycopg2 2.9.11 · PostgreSQL (genie schema) · python-jose 3.5.0 · pydantic 2.12.5 · APScheduler 3.10.4 · LangChain 1.2.23 / LangGraph 1.1.3 · MSAL 1.34.0

Shape: Single-process monolith, ~14,386-line app.py, 15+ service sub-modules, 16 routers, 4 background schedulers. All business logic in PostgreSQL plpgsql functions inside the genie schema.

Auth: OTP email → JWT Bearer token; get_current_user Depends() on all protected routes; in-memory REVOKED_TOKENS set.

API: 41 endpoint groups (CT-01 to CT-41) under /api/dev/v1; standard envelope {"status", "message", "data"}.

External integrations: IRIS AI · N8N Document Generation · AURA Agent · Microsoft Teams / SharePoint (MS Graph) · Jira · ServiceNow · SAP Cloud ALM · Plexus users.

Repository layout (split): Product repository Consenz AI/; backend aplx-py-project-genie/; frontend aplx-react-project-genie/.

## Most important gaps

1. No CI pipeline found in the backend repository — highest priority for Adoption Task 0.
2. Unit coverage rule undefined — cannot restate in D17 Definition of done; must be agreed at the first Design & Guardrail gate.
3. Full DDL not in repository — data model reconstructed from migration SQL and function arguments; full schema needs DBA export.
4. Secrets in flat .ini file — delivery lead confirmed rotation and removal before Baseline code is used in build (OQ-5 answer).
5. D13 consumer side pending — frontend analysis (Instance 2) needed to confirm consumer relationships and contract mismatches.
6. D15 not produced — planned for first Design & Guardrail gate.
7. ~90% of features have no automated tests — 12 areas identified for characterization in Adoption Task 0.

## ADRs waiting for architect decision

All five ADRs are status `accepted (observed in code)`. Rationale is `[proposed]` — confirm or correct at the Baseline gate.

| ADR | Topic |
|---|---|
| ADR-001 | Single-process FastAPI monolith |
| ADR-002 | Raw SQL psycopg2 + plpgsql (no ORM) |
| ADR-003 | OTP email → JWT auth |
| ADR-004 | JSONResponse envelope |
| ADR-005 | Secrets in consenz_config.ini (risk noted) |

## Open questions needing a person (Baseline gate or later)

| # | Question | Who | Blocks |
|---|---|---|---|
| 1 | Production deployment topology (Dockerfile, Compose, K8s)? | Platform owner | Baseline gate |
| 2 | Is there a CI pipeline outside the backend repository? | Delivery lead | Baseline gate |
| 3 | Agreed unit coverage threshold? | Architect / delivery lead | First Design & Guardrail gate |
| 4 | NFR targets (p95 latency, availability, retention)? | Product owner / architect | First Design & Guardrail gate |
| 5 | Is LightRAG on the same PostgreSQL instance as the genie DB? | Platform owner | Baseline gate |
| 6 | What is IRIS AI — internal or external service? | Architect | Baseline gate |
| 7 | What is AURA Agent? | Architect | Baseline gate |
| 8 | Full DDL available from a database dump or backup scripts? | DBA | Adoption Task 0 |
| 9 | Are SQL test functions in database/test_functions/ run automatically? | Developer | Adoption Task 0 |
| 10 | Is LibreChat still in use? | Developer | Adoption Task 0 |

## Status

Both instances complete. Instance 1 (backend) produced D10, D11, D12, D13 provider side, D16, D17 (product + backend charter). Instance 2 (frontend, 2026-11-18) produced D13 consumer side (`docs/baseline/D13-contracts-consumer.md`) and the D17 frontend repository charter (appended to `CLAUDE.md`). The gap report has been updated with frontend-specific gaps and the §7a contract mismatch analysis. Reviewer agent runs next; Baseline gate follows after Reviewer sign-off.
