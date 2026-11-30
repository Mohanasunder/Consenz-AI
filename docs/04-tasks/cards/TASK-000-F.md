---
id: TASK-000-F
title: Adoption Task 0 — frontend CI and test infrastructure
repository: aplx-react-project-genie
lane: L0
tier: standard
dependencies: []
position_in_feature: standalone
contracts_implemented: []
nfr_tests_owned: []
---

# TASK-000-F — Adoption Task 0: frontend CI and test infrastructure

## Purpose

Set up the GitHub Actions CI pipeline, Vitest/Jest configuration, and test directory skeleton for the React/TypeScript frontend. This card must be accepted before any feature card touches the frontend code.

## Repository

`aplx-react-project-genie/` — branch `card/TASK-000-F`, cut from `main`.

## Files in scope

```
aplx-react-project-genie/
  .github/workflows/sdlc-checks.yml   (CREATE)
  jest.config.cjs or vitest.config.ts (UPDATE — add coverage thresholds once agreed)
  src/tests/
    acceptance/   (CREATE — .gitkeep)
    contract/     (CREATE — .gitkeep)
    characterization/  (CREATE — seed files; see Acceptance criteria)
    nfr/          (CREATE — .gitkeep)
  .sdlc/test-lock.json   (already exists — verify only)
  .sdlc/pending.json     (already exists — verify only)
```

CLAUDE.md (product root) `## Commands — frontend` table — fill in all `<...>` values.

## Acceptance criteria

**AC-001** — GitHub Actions workflow `sdlc-checks.yml` runs on every pull-request to `main`:
- job "Method checks": validates `.sdlc/test-lock.json` and `.sdlc/pending.json` against their schemas
- job "Tests (only pending tests may fail)": runs `npm test -- --watchAll=false` (or `npx vitest run`) and passes if only tests tagged pending fail

**AC-002** — `jest.config.cjs` (or `vitest.config.ts`) updated:
- `testMatch` includes `src/tests/**/*.{test,spec}.{ts,tsx}` and `src/tests/**/CH-*.{ts,tsx}`
- coverage configured (threshold left as `0` until the unit coverage rule is agreed at the first Design & Guardrail gate)

**AC-003** — All four test directories exist under `src/tests/` with a `.gitkeep`.

**AC-004** — Seed characterization tests: for each of the following 3 highest-risk frontend areas, one `CH-NNN_*.test.tsx` file exists that renders the component or calls the service with a mock API response and asserts on current output:
1. `CH-001_project_list.test.tsx` — project list page renders with mock project data
2. `CH-002_auth_flow.test.tsx` — OTP validation form: email input → OTP input → token stored
3. `CH-003_plan_item_view.test.tsx` — plan item detail view renders with mock data

Each characterization test:
- carries `// @sdlc characterization` in its first 5 lines
- uses `msw` (Mock Service Worker) or `vi.mock` / `jest.mock` to mock the Axios API instance — never calls the live backend
- PASSES on the current code

**AC-005** — Commands table in `CLAUDE.md` frontend section filled with actual commands verified to work locally.

## Definition of done (Task 0 specific)

- AC-001 through AC-005 all pass
- Branch `card/TASK-000-F` opened as a pull request
- `docs/05-build/summaries/TASK-000-F.md` written (D23)
- `docs/traceability.csv` updated

## Notes for the Builder

- The frontend uses Jest 29 (`jest.config.cjs`). Do not switch to Vitest unless the existing config is already Vitest.
- The 3 characterization tests should use `@testing-library/react` which is already in `package.json`.
- Do NOT install new packages without approval; use existing test dependencies only. If a dependency is missing, record the gap in D23 and use a workaround.
- `aplx-react-project-genie/src/services/api.ts`, `databaseApi.ts`, `attachmentApi.ts`, `documentApi.ts` are legacy stubs (F-071 to F-074 in D3) — do not write characterization tests for these; they are on the retirement list.
- `.sdlc/test-lock.json` and `.sdlc/pending.json` were created in Baseline. Verify; do not recreate.
