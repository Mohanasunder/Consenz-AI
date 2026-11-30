---
id: TASK-000-P
title: Adoption Task 0 — product repo journey test skeleton and Commands
repository: consenz-ai
lane: L0
tier: standard
dependencies: []
position_in_feature: standalone
contracts_implemented: []
nfr_tests_owned: []
---

# TASK-000-P — Adoption Task 0: product repo journey test skeleton

## Purpose

Create the journey test skeleton and integration pipeline CI in the product repository (`Consenz AI/`), and complete the product-level Commands tables. This card runs in lane L0 alongside TASK-000-B and TASK-000-F.

## Repository

`Consenz AI/` (product repo) — branch `card/TASK-000-P`, cut from `main`.

## Files in scope

```
Consenz AI/
  .github/workflows/integration.yml   (CREATE — integration pipeline)
  tests/
    journey/
      helpers/    (CREATE — shared fixtures and selectors)
      features/   (CREATE — one .feature or .py stub per high-level flow)
  docs/04-tasks/TASK-000-implementation-plan.md  (CREATE — D18 for Task 0)
  docs/traceability.csv  (UPDATE)
  docs/05-build/summaries/TASK-000-P.md  (CREATE — D23)
  CLAUDE.md  (UPDATE — fill Commands table in main charter)
```

## Acceptance criteria

**AC-001** — Integration pipeline `.github/workflows/integration.yml` exists and:
- triggers on pull requests to `main` in the product repository
- runs a placeholder job "Integration health check" that exits 0 (the real integration test run is added when the first feature card closes)
- references the SDLC schema validator for `.sdlc/` files

**AC-002** — `tests/journey/helpers/` exists with at least:
- `conftest.py` or `fixtures.ts` (depending on journey test framework — use Playwright Python if available; otherwise leave as a placeholder with a comment)
- `README.md` explaining the journey test pattern

**AC-003** — `tests/journey/features/` exists with one stub journey test file `JT-stub.py` (or `.ts`) that is marked pending:
```python
# @sdlc pending waits-for: F-01 release: TBD
# Placeholder — no assertions yet
import pytest
@pytest.mark.skip(reason="pending: no feature released yet")
def test_placeholder():
    pass
```

**AC-004** — `docs/04-tasks/TASK-000-implementation-plan.md` written (D18 for Task 0 scope):
- lists TASK-000-B, TASK-000-F, TASK-000-P in lane L0
- notes dependencies (none) and sequence (all three in parallel)

**AC-005** — Commands table in CLAUDE.md main charter (product-level) filled in:
- Journey tests command
- Nightly suite command
- Integration pipeline command (the `gh workflow run integration.yml` or equivalent)
- Install (frontend) and Install (backend) confirmed as working

**AC-006** — `docs/traceability.csv` updated with rows for TASK-000-B, TASK-000-F, TASK-000-P.

## Definition of done (Task 0 specific)

- AC-001 through AC-006 all pass
- Branch `card/TASK-000-P` opened as a pull request against the product repo `main`
- `docs/05-build/summaries/TASK-000-P.md` written

## Notes for the Builder

- The product repo is `Consenz AI/`, the working directory. The `.sdlc/` files are already valid from Baseline.
- Playwright is listed as a dependency in the backend `requirements.txt` (v1.58.0). If the journey tests are Python-based, they can use Playwright Python. Record the choice in `tests/journey/helpers/README.md`.
- The integration pipeline in this card is a placeholder. The first feature card (position: first) will add its feature's journey test steps.
- Do not add branch protection changes — that is a delivery lead action (DEC-001 waiver; to be applied by the person before this card's PR is merged).
