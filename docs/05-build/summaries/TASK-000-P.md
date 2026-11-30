---
id: D23
card: TASK-000-P
title: Adoption Task 0 — product repo journey skeleton and Commands
repository: consenz-ai
branch: card/TASK-000-P
outcome: done
date: 2026-11-30
---

# Change summary — TASK-000-P

## What changed and why

Created the journey test skeleton and integration pipeline CI in the product repository (`Consenz AI/`),
and filled the product-level Commands tables in `CLAUDE.md`. This establishes the journey test harness
so that feature cards can add their `JT-Fnn-Rn.py` files to `tests/journey/features/` and have them
run in CI.

### Files created

| File | Purpose |
|---|---|
| `.github/workflows/integration.yml` | Integration pipeline — triggers on PRs to `main`; runs SDLC schema validation; placeholder for journey test execution |
| `tests/journey/helpers/README.md` | Documents journey test framework choice (Playwright Python), base URL, auth pattern, and file layout |
| `tests/journey/helpers/conftest.py` | Session-scoped Playwright fixtures: `browser_context` and `page` |
| `tests/journey/features/JT-stub.py` | Pending stub journey test; marked skip; waits-for F-01 |
| `docs/04-tasks/TASK-000-implementation-plan.md` | D18 for Task 0 scope: three parallel cards (TASK-000-B, -F, -P) in lane L0 |

### Files updated

| File | Change |
|---|---|
| `CLAUDE.md` | Filled the main Commands table (product level): Install (backend/frontend), Run locally (backend/frontend), Journey tests, Nightly suite, Integration pipeline |
| `docs/traceability.csv` | Added rows for TASK-000-B, TASK-000-F, TASK-000-P |

## Commands verified

- `uvicorn app:app --reload` — confirmed: `app` is the FastAPI object at `aplx-py-project-genie/app.py:181`.
- `npm run dev` — confirmed: `"dev": "vite"` in `aplx-react-project-genie/package.json:scripts`.

## Requirements covered

- AC-001: Integration pipeline created; triggers on PRs to `main`; placeholder job exits 0; validates `.sdlc/state.json` against `.methodology/schemas/state.schema.json`.
- AC-002: `tests/journey/helpers/` exists with `conftest.py` and `README.md`.
- AC-003: `tests/journey/features/JT-stub.py` exists and is marked pending.
- AC-004: `docs/04-tasks/TASK-000-implementation-plan.md` written with all three Task 0 cards.
- AC-005: Commands table in `CLAUDE.md` main charter filled; Journey tests, Nightly suite, Integration pipeline, Install (frontend/backend) all confirmed.
- AC-006: `docs/traceability.csv` updated with rows for TASK-000-B, TASK-000-F, TASK-000-P.

## Contracts implemented

None. TASK-000-P is an enabling (infrastructure) card; no D13 contract tests are associated.

## Journey / NFR / characterization obligations

- Position in feature: `standalone`. No journey test activation required.
- `JT-stub.py` is a pending stub (`waits-for: F-01 release: TBD`); it is excluded from the per-card run.

## Known gaps

1. **OTP automation not wired.** Journey tests that require authentication cannot run end-to-end until an
   automated OTP delivery mechanism is available in CI (e.g., a test-mode email override or inbox intercept).
   Noted in `tests/journey/helpers/README.md`. Must be resolved before the first feature's journey test is
   activated in the integration pipeline.

2. **Playwright browsers not pre-installed on CI runner.** The integration pipeline does not yet run
   `playwright install chromium`. This step must be added when the first journey test is activated.

3. **Branch protection and CODEOWNERS.** Not applied by this card (DEC-001 waiver; delivery lead action
   required before this PR is merged).

4. **Nightly CI job.** A nightly GitHub Actions workflow for the product repository is not part of this card's
   scope. Journey tests tagged `@sdlc nightly` will be added when the first nightly-scoped journey test is
   written.

## Deviations from the card

None. All six acceptance criteria (AC-001 through AC-006) are met within the card's Files in scope.

## Blockers

None.

## Unlock requests

None.

## Declined suggestions

None.
