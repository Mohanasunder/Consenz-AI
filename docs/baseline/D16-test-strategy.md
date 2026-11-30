---
id: D16
title: Test strategy as-is — Consenz AI Backend (Baseline)
phase: baseline
status: baseline
version: 0.1
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-30
inputs: [D10, D12, D13]
mode: reconstruct
---

# D16 — Test strategy as-is (Consenz AI Backend — Baseline)

**Purpose:** Reconstructed test strategy from the existing test suites. Describes what exists; proposes the SDLC test harness to be set up in Adoption Task 0.

Provenance legend: `[inferred: <file:line>]` · `[proposed]` agent suggestion · `[confirmed]` human confirmed.

---

## Scope and tooling

- Release: Baseline (whole product as-is)
- Test framework: pytest (inferred from test file style and runner comment) [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py:1; aplx-py-project-genie/testsprite_tests/TC000_Authenticate_user_and_obtain_JWT_token.py:1]
- Comment marker for `@sdlc` annotations: `#` (Python) [proposed: Adoption Task 0 to confirm]
- Nightly tag: `# @sdlc nightly` [proposed]
- Waits-for annotation: `# @sdlc waits-for: CT-nn` [proposed]
- Test folder layout (current): `tests/` (unit/integration), `testsprite_tests/` (API/acceptance), `database/test_functions/` (SQL RBAC tests)
- Test folder layout (target, to be set up in Adoption Task 0): `tests/acceptance`, `tests/contract`, `tests/characterization`, `tests/nfr`, `tests/unit`
- CI: [gap: no CI configuration found in backend repository]

---

## Test lifecycle (required)

Reproduced from the methodology's Test lifecycle table; project-specific tooling column added.

| Level | Derived from | Written by, when | Approved by | Locked | Pending until | Lives in | Project tooling and naming |
|---|---|---|---|---|---|---|---|
| Acceptance (TC-nnn.n) | One acceptance criterion each | Builder, at the start of its card, before code | Human for high and medium review tier; Reviewer agent for low | Yes | Never pending: must pass at step 5 of its own card | tests/acceptance | pytest; file per story: `TC-NNN_*.py` |
| Contract (CT-nn) | One D13 operation, event or schema | Builder of Adoption Task 0 for existing unchanged contracts (not pending, must pass at its step 5) and for new or changed CT-nn in the first increment (pending). Generated from approved contracts, never written by feature cards | Reviewer agent for generated tests; human for any revision through the unlock procedure | Yes | The card listing the CT-nn under Contracts implemented | tests/contract | pytest or requests; `CT-NN_*.py` |
| Journey (JT-Fnn-Rn) | The committed stories of one Business feature per release | Builder of the feature's first card | Human, always | Yes (helpers unlocked) | The feature's last committed card in the release | tests/journey (product repo) | pytest + playwright [proposed]; `JT-Fnn-Rn.py`; helpers in `tests/journey/helpers/` |
| NFR (per NFR-nn) | A D8 target | Builder of the card that owns the NFR | Human, always | Yes | The owning card; nightly for load/soak | tests/nfr | [proposed: pytest + locust for load; axe for a11y; bandit/safety for security] |
| Characterization (existing products) | Current behavior the card must keep | Builder of Adoption Task 0 for areas the committed set touches | Human confirms the behavior is intended | Yes | Never pending | tests/characterization | pytest; `CH-NNN_*.py` |
| Unit | The agent's implementation choices | Builder, during implementation, to the D16 coverage rule restated in the charter | Reviewer agent checks coverage | No | n/a | tests/unit or beside the code | pytest; coverage via pytest-cov |
| UAT (D29) | Committed features at the release's depth | Task Design agent drafts; Validation agent finalizes; business users run | Human sign-off | n/a | n/a | docs/06-validate/ | manual / spreadsheet |

---

## Where each level lives and runs

This is the split layout (product repo + backend code repo + frontend code repo).

| Level | Lives in (repository and folder) | Runs in | Notes |
|---|---|---|---|
| Acceptance | `aplx-py-project-genie/tests/acceptance` | Backend CI pipeline | Against the other side's contract stub |
| Contract | Provider side: `aplx-py-project-genie/tests/contract`; consumer side: `aplx-react-project-genie/tests/contract` | Each repository's CI | Both sides generated from approved D13 |
| Journey | Product repository (`Consenz AI`), `tests/journey` | Integration pipeline (product repository) | Written on feature's first card |
| NFR | Backend repository or product repository for end-to-end | Backend CI or integration pipeline | Per NFR kind |
| Characterization | `aplx-py-project-genie/tests/characterization` | Backend CI | Pins backend behavior |
| Unit | `aplx-py-project-genie/tests/unit` or beside module code | Backend CI | pytest + pytest-cov |

Integration pipeline: [proposed] GitHub Actions in product repository; runs after every merge to code repository's `main`, nightly, and on demand; appends to `.sdlc/events.json`. [proposed]

---

## Coverage expectations per level

| Level | Coverage rule | How measured | Enforced where | Provenance |
|---|---|---|---|---|
| Acceptance | One test per acceptance criterion; 100% of AC-nnn.n have a TC-nnn.n | Traceability matrix (D20) | Task Design gate, Validate gate | [stated] |
| Contract | Every CT-nn in D13 has a contract test; existing unchanged contracts pass at Adoption Task 0 | tests/contract vs D13 index | Task 0 / Adoption Task 0; CI | [stated] |
| Journey | One per Business feature per release | D20 position in feature | Feature's first and last card | [stated] |
| NFR | Every NFR-nn has a test owned by exactly one card | D20 NFR tests owned | Task Design gate | [stated] |
| Characterization | Every area of existing code a committed card touches | Gap report areas vs tests/characterization | Adoption Task 0 and each card | [stated] |
| Unit | [gap: no current coverage rule defined — to be agreed at Baseline gate] Write tests for all changed files; no coverage percentage currently enforced | [proposed: pytest-cov; threshold to be set at first Design & Guardrail gate] | Step 5; Reviewer agent | [gap] |

**What unit coverage means in this project:** `[gap: not yet defined — to be stated at first Design & Guardrail gate and restated verbatim in D17]`

---

## Test strategy items (TS-nn)

Items for Adoption Task 0 to implement.

| TS-nn | Item | What done looks like | Enabler feature | Implemented by | Provenance |
|---|---|---|---|---|---|
| TS-01 | Backend CI pipeline (GitHub Actions or equivalent) | CI runs on every pull request; all test levels configured | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-02 | Contract tests for existing CT-nn | `tests/contract/` has one file per CT-nn; all pass at Adoption Task 0 step 5 | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-03 | Characterization test harness | `tests/characterization/` initialized; areas from gap report covered | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-04 | Lock manifest and pending registry CI checks | `.sdlc/test-lock.json` and `.sdlc/pending.json` exist; CI rejects unauthorized changes | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-05 | Security scanning (SAST, dependency audit) | bandit + safety (or equivalent) configured and blocking in CI | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-06 | Lint and type checks | flake8 or ruff; mypy; blocking in CI | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-07 | Integration pipeline in product repository | Product repo CI checks out backend + frontend at recorded commits, runs journey tests; appends to `.sdlc/events.json` | [proposed F-CI] | Adoption Task 0 (product repo Task 0 card) | [proposed] |
| TS-08 | Unit coverage reporting | pytest-cov generating coverage reports; threshold enforced once agreed | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-09 | Nightly job | Nightly workflow tagged tests run; results recorded in events.json | [proposed F-CI] | Adoption Task 0 | [proposed] |
| TS-10 | Test data: seed/reset script | `seed_test_db.py` or equivalent; documented in charter Commands | [proposed F-CI] | Adoption Task 0 | [proposed] |

---

## Test data approach

- Current: TestSprite tests use a live backend at localhost:8012 with a real PostgreSQL database; dummy OTP `123456` for test user `test_user@applexus.com` [inferred: aplx-py-project-genie/testsprite_tests/test_config.json:1-8; aplx-py-project-genie/testsprite_tests/setup_dummy_otp.py]
- Target (to be set up in Adoption Task 0):
  - Synthetic data generation and fixtures per level
  - Acceptance/contract: pytest fixtures + factory functions; isolated per test
  - Journey: test helpers in `tests/journey/helpers/`
  - Personal and sensitive data: never in fixtures; masked in staging [proposed]
  - External system test doubles: mock IRIS, N8N, MS Graph (no current mocks found)
- Development environment data: seeded/reset on deploy [proposed]
- Staging data: production-like, anonymized [proposed]

---

## Nightly job

| Item | Value |
|---|---|
| Schedule | [proposed: `0 2 * * *` (02:00 UTC); to be configured in Adoption Task 0] |
| What runs | Tests tagged `# @sdlc nightly` (load tests, long-running suites); excluded from per-card run |
| Where it runs | [proposed: CI runner; nightly workflow] |
| Result recording | Orchestrator appends each run to `.sdlc/events.json`; green run lets orchestrator clear nightly-pending entries |
| Alerting | [gap: not yet defined] |
| Owner | Delivery lead |

---

## Per-level details

- **Existing tests:** TestSprite tests use `requests` library directly against `localhost:8012`. No pytest fixtures, no isolation. Auth token cached in `tmp/auth_token.txt`. [inferred: aplx-py-project-genie/testsprite_tests/auth_helper.py:10]
- **Workflow agent unit tests:** `unittest.TestCase` style; mock DB via `unittest.mock`. Run with `python -m unittest tests.test_workflow_agent_steps`. [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py:1-4]
- **SQL test functions:** PostgreSQL plpgsql functions for RBAC testing; no test runner integration found. [inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql]
- **Contract tests (target):** Generated from D13 approved spec; pytest + requests; assert schema validity, status codes, error envelope. Consumer side uses a contract stub generated from D13. [proposed]

---

## Automated checks at step 5 and merge

| Check | Tool | Blocking | Provenance |
|---|---|---|---|
| Full test suite: all non-pending tests pass | pytest | yes | [stated] |
| Lint | [proposed: ruff or flake8; to be configured in Adoption Task 0] | yes | [proposed] |
| Type check | [proposed: mypy; to be configured in Adoption Task 0] | yes | [proposed] |
| Security scan | [proposed: bandit + safety; to be configured in Adoption Task 0] | yes | [proposed] |
| Lock manifest and pending registry verification | CI check from Adoption Task 0 | yes | [stated] |
| Unit coverage rule | [proposed: pytest-cov; threshold to be set at first Design & Guardrail gate] | yes | [proposed] |
| Integration run (split layout, journey tests) | Integration pipeline in product repository | yes | [stated] |

---

## Existing test estate

| Suite or folder | Count | Evidence | Proposed classification | Human decision | Provenance |
|---|---|---|---|---|---|
| `aplx-py-project-genie/tests/test_workflow_agent_steps.py` | 1 file, ~10 unit tests | [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py] | unit (uses unittest.mock; no DB) | pending Adoption Task 0 | [inferred: aplx-py-project-genie/tests/test_workflow_agent_steps.py:1] |
| `aplx-py-project-genie/tests/test_ams_period_metrics.py` | 1 file | [inferred: aplx-py-project-genie/tests/test_ams_period_metrics.py] | characterization or unit — requires human review | pending Adoption Task 0 | [inferred: aplx-py-project-genie/tests/test_ams_period_metrics.py] |
| `aplx-py-project-genie/tests/test_ams_summary_agent.py` | 1 file | [inferred: aplx-py-project-genie/tests/test_ams_summary_agent.py] | characterization or unit — requires human review | pending Adoption Task 0 | [inferred: aplx-py-project-genie/tests/test_ams_summary_agent.py] |
| `aplx-py-project-genie/tests/test_dashboard_v2_pdf.py` | 1 file | [inferred: aplx-py-project-genie/tests/test_dashboard_v2_pdf.py] | characterization or unit — requires human review | pending Adoption Task 0 | [inferred: aplx-py-project-genie/tests/test_dashboard_v2_pdf.py] |
| `aplx-py-project-genie/testsprite_tests/TC000-TC008_*.py` | 9 test files (TC000–TC008) | [inferred: aplx-py-project-genie/testsprite_tests/testsprite_backend_test_plan.json] | acceptance (API-level, against live server) — reclassify as acceptance tests | pending Adoption Task 0 | [inferred: aplx-py-project-genie/testsprite_tests/testsprite_backend_test_plan.json:1] |
| `aplx-py-project-genie/database/test_functions/*.sql` | 7 SQL function files | [inferred: aplx-py-project-genie/database/test_functions/] | characterization of RBAC logic | pending Adoption Task 0 | [inferred: aplx-py-project-genie/database/test_functions/authorize_user_action.sql] |

**Existing CI:** [gap: no CI configuration found] [inferred by absence]

---

## Open questions

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | Is there a CI pipeline outside the backend repository? | Delivery lead | Baseline gate |
| 2 | What is the agreed unit coverage threshold? | Architect / delivery lead | First Design & Guardrail gate |
| 3 | Should TestSprite tests be migrated to pytest framework? | Architect | Adoption Task 0 |
| 4 | Are the SQL test functions run in any automated way? | Developer | Adoption Task 0 |
| 5 | What test database is used for local/CI runs? | Developer / platform owner | Adoption Task 0 |

## Gap list

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| Unit coverage rule | No coverage threshold defined | Architect / delivery lead at first Design & Guardrail gate |
| CI configuration | No CI config files found in backend repository | Delivery lead |
| Nightly schedule | Not configured | Adoption Task 0 |
| External system mocks | No mock IRIS, N8N, MS Graph found | Adoption Task 0 |
| Journey test framework | Not yet chosen | Architect |

## Traceability

- Up: D10 (architecture), D12 (data model), D13 (contracts CT-nn list)
- Down: TS-01 through TS-10, Adoption Task 0, D17 (charter — Definition of done unit coverage rule)

## Quality checklist

- [x] Test lifecycle table reproduced with tooling column
- [x] Existing test estate documented
- [x] TS-nn items for Adoption Task 0
- [ ] Unit coverage rule not yet defined — gap recorded
- [ ] CI configuration missing — gap recorded
- [x] Split layout: each level names repository and runner
- [x] Every statement cites evidence

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version 0.1, together with D10–D15 and D17.
