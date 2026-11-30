---
id: D34
title: Decision log
status: active
version: 1.0
---

# D34 — Decision log: Consenz AI

**Purpose:** Waivers, overrides, and decisions that deviate from the methodology default or gate requirements. Each entry records who decided, when, what was waived and why.

## Waivers

| DEC-nn | Date | Phase | Finding / Item | Waived by | Reason | Action |
|---|---|---|---|---|---|---|
| DEC-001 | 2026-11-18 | Prepare | RV-005 — Branch protection read-back not completed before gate | Ganesan Mohanasundaram | Delivery lead confirmed guided-setup commands (D1 §3.4) will be run before Baseline starts; CI runner added in Task 0 provides enforcement. Waiver accepted: branch protection to be applied and read-back recorded before Baseline phase begins. | Record read-back date in D1 §3.4 guided-setup table once applied |
| DEC-002 | 2026-11-18 | Prepare | RV-006 — CI runner and development environment not provisioned at gate | Ganesan Mohanasundaram | No CI pipeline exists yet (pre-Task-0 state). GitHub Actions enabled on repos will be confirmed before Task 0. Dev environment URL to be confirmed before Baseline. This is the expected state before Task 0 for an existing product with no prior CI. | Confirm GitHub Actions enabled before Task 0; record dev environment URL in D1 before Baseline gate |
| DEC-003 | 2026-11-18 | Prepare | RV-007 — Agent identity not separated from delivery lead / sole approver | Ganesan Mohanasundaram | Single-account setup accepted for initial build. Acknowledged risk: GitHub blocks an author from approving their own PR, which will require a workaround (e.g. a second personal account as reviewer, or relaxing the branch-protection approval requirement). To be addressed before the first build card is opened. Recommendation: add a second account as Build approver before Phase 5 begins. | Add second approver account before Build phase; update D1 §2 and §3 at that point |

## Decisions

| ID | Date | Phase | Decision | Decided by | Context |
|---|---|---|---|---|---|
| D-001 | 2026-11-18 | Prepare | OQ-6: `aplx-react-project-genie` included as second code repository | Ganesan Mohanasundaram | TypeScript/React frontend, 689 tracked files, branch `Dev-v1`; added to D1 §3.2, §4, §9.1; D2 §6; orchestration.json; .sdlc/ files created |
| D-002 | 2026-11-18 | Prepare | OQ-8: Rename product repo remote branch `master` → `main` | Ganesan Mohanasundaram | Local `main` exists; D1 §3.2 and orchestration.json updated to `main`; delivery lead runs rename command in §3.4 |
| D-003 | 2026-11-18 | Prepare | OQ-3: Monthly budget $500 USD confirmed | Ganesan Mohanasundaram | D1 §6 updated to `[stated]` |
| D-004 | 2026-11-18 | Prepare | Could-improve suggestions (RV-014, RV-016, RV-019, RV-020, RV-022) — proceed as per orchestrator recommendation | Ganesan Mohanasundaram | 20% citation tolerance retained; budget escalation wording kept as-is; backup roles to be named when second person available; branch plan is Baseline task |
| D-005 | 2026-11-30 | Baseline | Skip Phases 1–4 (Discover & Frame, Requirements, Design & Guardrail, Task Design) and proceed directly to Adoption Task 0 | Ganesan Mohanasundaram | Existing product; D3 feature inventory from Baseline already serves as the feature list. Adoption Task 0 sets up CI and test infrastructure before any feature work begins. D18/D19 cards produced by orchestrator for Task 0 scope only. |
| D-006 | 2026-11-30 | Baseline | Abandon Adoption Task 0 (Option B); proceed with Phase 1 Discover & Frame (Option A) | Ganesan Mohanasundaram | Decision reversed same day. Task 0 branches exist on GitHub (PRs #1, #192, #174) but were never merged; PRs closed; branches deleted. Lane L0 and cards TASK-000-B/F/P cancelled. Phase 1 begins next. |
