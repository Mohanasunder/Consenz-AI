---
id: D17
title: Repository charter (CLAUDE.md of a code repository)
phase: 3
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D10, D13, D16, D17]
mode: create
---

# Repository charter — <repository ID from D1 §3.2>

Part of D17, split layout only. Also load the product charter (`CLAUDE.md` in the product repository). This file holds only what differs in this repository; everything else is in the product charter. The Design agent writes it from the "Repository charter" appendix of the D17 template, and the person approves it with the product charter at the Design & Guardrail gate.

Provenance legend: `[stated]` · `[proposed]` · `[inferred: <file:line>]` · `[confirmed]`. In Baseline, every rule cites the code that shows it, for example `[inferred: backend/src/orders/routes.ts:42]`.

## Stack and structure (required)

- Languages, frameworks, package manager: `<...>` `[proposed]`
- Folder layout: `src/` `<module layout, one line each>`; `tests/acceptance`, `tests/contract` (`<provider / consumer>` side), `tests/characterization`, `tests/nfr`, `tests/unit`
- Contract stub for the other side: `<location, generated from D13>`. Acceptance tests in this repository run against it; the journey tests in the product repository prove the two sides together.
- Lock manifest and pending registry: `.sdlc/test-lock.json`, `.sdlc/pending.json`. Written only by the orchestrator; this repository's CI checks them.
- Work only here when your card's Repository field names this repository. The branch (`card/TASK-nnn`) and the pull request live here.

## Conventions (required)

- `<repository-specific rule, one imperative line each>` `[proposed]`

## Commands (required; completed by this repository's Task 0 card)

| Purpose | Command |
|---|---|
| Install | `<...>` |
| Build | `<...>` |
| Run locally | `<...>` |
| Unit tests | `<...>` |
| Acceptance tests | `<...>` |
| Contract tests | `<...>` |
| NFR tests (on demand) | `<...>` |
| Characterization tests | `<...>` |
| Full per-card suite (excludes nightly) | `<...>` |
| Lint | `<...>` |
| Type check | `<...>` |
| Security scan | `<...>` |
| Deploy | Not run by agents. CI deploys accepted cards to development; humans trigger staging and production promotion. |

## Learned rules (required; D25, repository-specific)

Rules that apply only to this repository. Product-wide rules go in the product charter. Written by the orchestrator after human approval, recorded in D35. Start empty.

| LR-nnn | Rule (imperative) | Added on | From review (TASK-nnn) | Approved by |
|---|---|---|---|---|
| LR-001 | `<...>` | `<yyyy-mm-dd>` | `<TASK-nnn>` | `<name>` |
