---
id: D24
task: TASK-000-F
title: Adoption Task 0 — frontend CI and test infrastructure
phase: 5
release: L0
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [TASK-000-F card, D23 TASK-000-F, branch card/TASK-000-F in aplx-react-project-genie, PR #174]
---

## Card

| Field | Value |
|---|---|
| Card | `TASK-000-F`: Adoption Task 0 — frontend CI and test infrastructure |
| Feature and release | Infrastructure, L0, position in feature: standalone |
| Review tier / uncertainty | Standard / Normal |
| Branch and pull request | `card/TASK-000-F` from `Dev-v1` (documented deviation); pull request `#174` targeting `Dev-v1` in `aplx-react-project-genie` |
| D21 record / D22 / D23 | D23: `docs/05-build/summaries/TASK-000-F.md` |

## 1. Test gate approvals

| Pass | Level | Test IDs | Files | Approver | Approved on | Event | Locked | Registered pending |
|---|---|---|---|---|---|---|---|---|
| 1 of 1 | Characterization | CH-001, CH-002, CH-003 | `src/tests/characterization/CH-001_project_list.test.tsx`, `CH-002_auth_flow.test.tsx`, `CH-003_plan_item_view.test.tsx` | `<name (human)>` | `<yyyy-mm-dd>` | `<EV-nnnnn>` | yes | no |

Lock manifest written: `<EV-nnnnn>`. Pending entries registered: none.

## 2. Unlocks approved

None.

## 3. Enforcement files locked

| File | Role | Locked at acceptance event |
|---|---|---|
| `aplx-react-project-genie/.github/workflows/sdlc-checks.yml` | ci-lock-check: runs SDLC method checks and tests | `<EV-nnnnn>` |

## 4. Card review

| Item | Value |
|---|---|
| Pull request | `#174`, head `1b363a7a` reviewed |
| Reviewer agent model | claude-sonnet-4-6 |
| Review pass scope | full |

### 4.1 Review pass

| # | Review checklist item | Result | Evidence |
|---|---|---|---|
| 1 | Change stays within the card's files in scope | pass | Diff (Dev-v1…HEAD) contains exactly: `.github/workflows/sdlc-checks.yml`, `jest.config.cjs`, `src/tests/acceptance/.gitkeep`, `src/tests/contract/.gitkeep`, `src/tests/nfr/.gitkeep`, `src/tests/characterization/.gitkeep`, `src/tests/characterization/CH-001_project_list.test.tsx`, `src/tests/characterization/CH-002_auth_flow.test.tsx`, `src/tests/characterization/CH-003_plan_item_view.test.tsx`. Product-repo artefacts (D23, traceability rows, CLAUDE.md frontend Commands) are on the product-repo `card/TASK-000-F` branch per commit `bcb00d6`. All files are within the card's declared Files in scope. |
| 2 | Every acceptance criterion on the card has a passing test | n/a | Adoption Task 0 infrastructure criteria (file/job existence, config) are verified by inspection. The card's Task 0 specific DoD does not require TC-nnn acceptance test files. The characterization tests are the testable deliverable. |
| 3 | Locked tests unchanged except through the unlock procedure; lock manifest verified | pass | `aplx-react-project-genie/.sdlc/test-lock.json` has `"files": [], "enforcement_files": []` — no locked tests exist yet. No pre-existing locked tests changed. |
| 4 | Contracts (D13) and data model (D12) respected, or an ADR exists | n/a | No contract or data model changes. Infrastructure-only card. |
| 5 | No new dependencies without approval | pass | No `package.json` changes on this branch. All jest mocks use existing dependencies (`jest.mock`, `@testing-library/react`, `ts-jest`). |
| 6 | Change summary is accurate and lists known gaps | pass | D23 (`docs/05-build/summaries/TASK-000-F.md`) is present and comprehensive: 4 deviations documented, 5 known gaps listed, 7 pre-existing test failures described, undocumented behavior noted. The change summary accurately describes all files created. |
| 7 | Pending contract tests, journey test, retired characterization tests | n/a | `contracts_implemented: []`, `nfr_tests_owned: []`, position: standalone. No CT-nn, no JT, no retired characterization tests. |
| 8 | NFR tests this card owns pass, or are nightly and registered pending | n/a | No NFR tests owned. |
| 9 | Traceability matrix updated | pass | `docs/traceability.csv` rows 8–12 cover AC-001 through AC-005 for TASK-000-F, each with correct file paths and status `implemented`. |

Journey helper changes: no helper change.

---

**Must fix:**

| RV-nnn | Location | Finding | Evidence | Suggested fix | Status |
|---|---|---|---|---|---|
| RV-001 | `aplx-react-project-genie/.github/workflows/sdlc-checks.yml`, job `tests`; card AC-001 | The `tests` job runs `npm test -- --watchAll=false --passWithNoTests` with no pending-registry consultation. AC-001 requires the job to "pass if only tests tagged pending fail." The 7 pre-existing, non-pending test failures documented in D23 (e.g. `useSyncTableColumnData.test.ts`, `FormBuilderV2Preview.test.tsx`) will cause the CI `tests` job to exit non-zero on every PR, making the check non-functional from day one. `--passWithNoTests` suppresses only the "no test files found" error; it does not suppress test failures. | Backend CI (TASK-000-B, `aplx-py-project-genie/.github/workflows/sdlc-checks.yml` lines 56–93) solves the identical problem: runs the per-card suite with `continue-on-error: true`, writes JUnit XML into `test-results/`, then calls `node _product/.methodology/ci/sdlc-check.mjs results --junit test-results --product-sdlc _product/.sdlc` which consults the pending registry and reports only non-pending failures. The frontend CI omits this two-step pattern entirely. | Adopt the backend CI pattern: (a) add a `checkout` step for the product repo (using `SDLC_PRODUCT_REPO_TOKEN`), (b) run `npm test` with `continue-on-error: true` and `--json --outputFile=test-results/results.json` or JUnit output, (c) add a step calling `node _product/.methodology/ci/sdlc-check.mjs results ...` to enforce the pending-aware pass/fail rule. | open |
| RV-002 | `aplx-react-project-genie/.github/workflows/sdlc-checks.yml`, job `method-checks`; card AC-001 | AC-001 requires the `method-checks` job to validate `.sdlc/test-lock.json` and `.sdlc/pending.json` "against their schemas." The current job runs `node -e "require('./.sdlc/test-lock.json'); require('./.sdlc/pending.json')"` — a JSON parse check only, not schema validation. D23 (deviation 1) cites the `../.methodology/` path being unavailable in a standalone checkout, but the backend CI (TASK-000-B lines 29–54) solves this by checking out the product repo via `actions/checkout` with `SDLC_PRODUCT_REPO_TOKEN`. The frontend CI does not use this approach, so ajv schema validation, lock-file checks, and pending-registry checks (`sdlc-check.mjs "identity,locks,pending"`) are absent. | Backend CI `method-checks` job checks out the product repo at `_product`, then runs `npx ajv validate --spec=draft2020 -s "_product/.methodology/schemas/test-lock.schema.json" -d ".sdlc/test-lock.json"` and `node _product/.methodology/ci/sdlc-check.mjs "identity,locks,pending" --product-sdlc _product/.sdlc ...`. Frontend CI omits both. | Add a product-repo checkout step (identical to the backend CI lines 30–34) and replace the `node -e "require(...)"` step with the `ajv validate` calls and `sdlc-check.mjs "locks,pending"` call, mirroring TASK-000-B. | open |

---

**Could improve:**

| RV-nnn | Location | Suggestion | Evidence | Suggested change | Status |
|---|---|---|---|---|---|
| RV-003 | `src/tests/characterization/CH-001_project_list.test.tsx` lines 20–33; `CH-002_auth_flow.test.tsx` lines 23–37 | CH-001 and CH-002 set up `jest.mock('@/lib/api', ...)` but do not invoke the service functions they characterize. All six assertions check only `typeof x === 'function'`. These tests will only fail if an export is removed entirely; they will not catch behavioral changes (wrong endpoint, changed return shape). CH-003 is stronger: it invokes `formatDeliveryVersion()` and asserts on return values. | Card AC-004 says "calls the service with a mock API response and asserts on current output." CH-001 and CH-002 do not call the service functions; they only check that the exports are functions. CH-003 invokes `formatDeliveryVersion` (synchronous) and correctly asserts `'Draft'` and `'v1.2'`. | For CH-001 and CH-002, add an `it` that calls the async function (e.g. `const result = await projectApi.getProjects(); expect(result).toEqual(...)`) and asserts on the mock-response shape. The mock is already in place; only the call and assertion are missing. This is strictly within scope and requires no new dependencies. | open |

### 4.2 Builder fixes

| RV-nnn | Action | Reason | Commit |
|---|---|---|---|
| RV-001 | Fixed — `tests` job now checks out the product repo, runs Jest with `continue-on-error: true` and `--json --outputFile=test-results/jest-results.json`, transforms the JSON to JUnit XML via an inline Node.js CJS script, then calls `node _product/.methodology/ci/sdlc-check.mjs results --junit test-results --product-sdlc _product/.sdlc` to enforce pending-aware pass/fail. | Jest-junit not installed; inline transform avoids adding a new devDependency. Gap noted in D23. | TASK-000-F: Fix RV-001 and RV-002 — pending-aware CI and schema validation |
| RV-002 | Fixed — `method-checks` job now checks out the product repo into `_product`, runs `npx ajv validate` for `.sdlc/test-lock.json` and `.sdlc/pending.json` against `_product/.methodology/schemas/`, then calls `node _product/.methodology/ci/sdlc-check.mjs "locks,pending"` (and `identity` on PRs). Mirrors the backend CI pattern exactly. | Deviation 1 in original D23 (schema validation skipped due to unavailable path) is now resolved by checking out the product repo. | TASK-000-F: Fix RV-001 and RV-002 — pending-aware CI and schema validation |
| RV-003 | Declined — CH-001 and CH-002 are locked characterization tests; editing them requires the unlock procedure. Additionally, CH-002's mock (`{ api: { post: fn } }` as named export) does not match `authApi.ts`'s default import (`import api from '../lib/api'`), so adding an invocation test without also fixing the mock would fail — and fixing the mock requires editing the locked file. This is a could-improve suggestion deferred to the first feature card that unlocks these tests. | Locked tests cannot be edited. Mock-import mismatch makes invocation unsafe without unlock. | n/a |

### 4.3 Final check

*(To be filled by the Reviewer agent in a new session after Builder fixes)*

| Round (max 2) | Date | Head reviewed | Result | Must-fix items still failing |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | not run | not run | |

Card review result: fail — open must-fix findings RV-001, RV-002. Reviewer agent, 2026-11-30.

## 5. Proposed charter rules

None — no recurrence pattern observed on this card; RV-001 and RV-002 are Adoption Task 0 implementation gaps, not a recurring mistake type.

---

## Summary

**Result: FAIL (must-fix findings open)**

### Acceptance criteria checklist

| Criterion | Result | Notes |
|---|---|---|
| AC-001 — `sdlc-checks.yml` with two jobs, triggers on PRs to `main` | **partial** | Workflow exists and has two jobs; triggers on `main` and `Dev-v1`. `method-checks` performs JSON parse only, not schema validation (RV-002). `tests` job has no pending-aware logic and will fail on 7 pre-existing failures (RV-001). |
| AC-002 — `jest.config.cjs` updated with `testMatch` and coverage | **met** | `testMatch` explicitly includes `src/tests/**/*.{test,spec}.{ts,tsx}` and `src/tests/**/CH-*.{ts,tsx}`. `coverageThreshold` stub at 0 added with inline comment. |
| AC-003 — Four test directories with `.gitkeep` | **met** | `acceptance/`, `contract/`, `characterization/`, `nfr/` all exist under `src/tests/`; each has `.gitkeep` per the diff. |
| AC-004 — Three characterization tests, `// @sdlc characterization`, API mocked, passing | **met with note** | CH-001, CH-002, CH-003 exist; `// @sdlc characterization` appears on line 1 of each; `jest.mock('@/lib/api', ...)` present in all three; CH-003 invokes `formatDeliveryVersion` and asserts on output; CH-001/CH-002 assertions are `typeof` only (see RV-003, could-improve). No live backend calls. CH-003's mapping to `deliveryApi` (not a PlanItem component) is an acceptable deviation (see Deviations). |
| AC-005 — CLAUDE.md frontend Commands filled, no `<...>` placeholders | **met** | `CLAUDE.md` lines 416–435 contain all 14 Commands rows with actual commands; zero placeholder tokens remain; one additional `Characterization tests` row added beyond the template, documented in D23. |

### Must-fix findings

- **RV-001** (AC-001 `tests` job): No pending-aware logic; 7 pre-existing failures make CI non-functional. Fix: adopt backend CI two-step pattern (`continue-on-error: true` + `sdlc-check.mjs results`).
- **RV-002** (AC-001 `method-checks` job): JSON parse check only; no schema validation, no lock/pending SDLC checks. Fix: add product-repo checkout and use `ajv validate` + `sdlc-check.mjs "locks,pending"` as the backend CI does.

### Could-improve suggestions

- **RV-003** (CH-001, CH-002): Assertions are `typeof === 'function'` only; functions are not invoked against the mock. CH-003 is stronger. Add a call + assertion on the mock-response shape in CH-001 and CH-002.

### Deviations assessed

| Deviation | Assessment |
|---|---|
| D23 deviation 1 — schema validation deferred to integration pipeline | Flagged as RV-002 (must-fix). The backend CI shows the workaround. |
| D23 deviation 2 — branch cut from `Dev-v1`, CI also triggers on `Dev-v1` | Acceptable. The frontend repo's HEAD is `Dev-v1`; the CI still triggers on PRs to `main` as AC-001 requires; adding `Dev-v1` is an improvement, not a subtraction. |
| D23 deviation 3 — CH-003 maps to `deliveryApi` (no PlanItem component in codebase) | Acceptable. The codebase has no "PlanItem" component or service. `deliveryApi.ts`'s `formatDeliveryVersion` and `getDeliveryProcessStatus`/`getDeliveryOutputVersions` are the correct targets for the plan-item domain. |
| D23 deviation 4 — component renders deferred to first feature card | Acceptable. AC-004 wording allows "calls the service with a mock API response." Component-level rendering requires deep provider mocking outside this card's scope. |

### Gate readiness statement

**Not ready.** Two must-fix findings (RV-001, RV-002) mean AC-001 is not fully met: the CI `tests` job lacks pending-aware logic and will fail on pre-existing failures, and the `method-checks` job performs only a JSON parse rather than the required schema validation. The backend CI (TASK-000-B) provides the reference implementation for both fixes. The person should not approve PR #174 until these findings are resolved and a final check passes.

## Open questions

- Will the product-repo GitHub variables (`SDLC_PRODUCT_REPO`, `SDLC_ORCHESTRATOR_IDENTITY`) and secret (`SDLC_PRODUCT_REPO_TOKEN`) be set for the `aplx-react-project-genie` repository before feature cards begin? These are required for the pending-aware CI fix (RV-001, RV-002). The backend CI notes them as "Required GitHub configuration (set by the delivery lead after this PR is merged)."

## Gap list

- RV-001 and RV-002 are open must-fix findings; not gaps in the review record.
- Pre-existing test failures (7 documented in D23) are outside this card's scope and are not registered in the pending registry. The first feature card touching those suites should either fix or register them as pending.

## Traceability

- Up: TASK-000-F card, AC-001–AC-005, infrastructure lane L0
- Down: CH-001, CH-002, CH-003 (characterization); `aplx-react-project-genie/.github/workflows/sdlc-checks.yml` (enforcement file, to be locked on acceptance); RV-001, RV-002, RV-003
