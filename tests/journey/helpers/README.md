# Journey test helpers

## Framework choice

Journey tests use **Playwright Python** (playwright 1.58.0, available in `aplx-py-project-genie/requirements.txt`).
Shared fixtures live here in `tests/journey/helpers/`; selectors and test data also live here.
Each feature has one test file in `tests/journey/features/JT-Fnn-Rn.py`.

## Configuration

| Setting | Environment variable | Default |
|---|---|---|
| Application base URL | `APP_BASE_URL` | `http://localhost:8000/dev` |
| Test user email | `TEST_USER_EMAIL` | (required; no default) |

## Authentication pattern

The backend uses an OTP email flow (ADR-003). Automated OTP retrieval is **not yet wired**.

Gap: `TEST_OTP_DELIVERY` — a mechanism to intercept the OTP email in CI (e.g., a test email inbox or backend
test-mode override) is required before journey tests can run end-to-end in the pipeline. This is noted in D23
(TASK-000-P) as a known gap and must be addressed before the first feature's journey test is activated.

Until the OTP gap is resolved, journey tests that require authentication are marked pending with
`# @sdlc waits-for: F-01 release: TBD` and skipped via `@pytest.mark.skip`.

## File layout

```
tests/journey/
  helpers/
    README.md        — this file
    conftest.py      — session-scoped Playwright fixtures (browser, page)
  features/
    JT-stub.py       — pending stub; replaced by first feature's journey test
    JT-Fnn-Rn.py     — one file per feature/release
```

## Running journey tests

```
# From the product repository root:
cd tests/journey && python -m pytest features/ -m "not nightly"
```

Install Playwright browsers once after installing dependencies:
```
playwright install chromium
```
