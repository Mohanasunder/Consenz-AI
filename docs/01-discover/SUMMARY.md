---
id: summary
title: Phase summary — Discover & Frame
phase: 1
produced_by: discovery
produced_on: 2026-11-30
status: draft
version: 0.1
approved_by:
approved_on:
mode: ingest
---

# Phase summary — Discover & Frame (Consenz AI)

**Purpose:** Half-page handoff for the next phase agent. References IDs; does not restate full documents.

---

## 1. Decisions made (required)

| Decision | Where recorded | Provenance |
|---|---|---|
| Phase 1 D3 expands the Baseline feature inventory (all 74 features, all existing); business intent (problem statement, outcomes, users, metrics) added as `[proposed]` | D3 v0.1; PROGRESS.md decision 2 | `[proposed]` |
| MVP scope: F-001 (OTP auth CT-02 fix, Must), F-026 (Generic AI Agent complete, Must), F-027 (AI Workbench Export complete, Must), F-031 (Document AI Classification complete, Should) | D5 §3, §4; PROGRESS.md decision 3 | `[proposed]` |
| All 59 Active core features assigned "Won't" for MVP (no code changes planned); they are characterization-tested in Adoption Task 0 | D5 §4; PROGRESS.md decision 4 | `[proposed]` |
| Legacy stubs F-020, F-021, F-071 to F-074 assigned to backlog; retirement vs. migration decision deferred to product owner | D5 §8; PROGRESS.md decision 5 | `[proposed]` |
| Nova Analytics Partial features (F-039, F-040, F-042, F-043, F-048) and legacy search retirement (F-053) deferred to R2 | D5 §8; PROGRESS.md decision 6 | `[proposed]` |
| 12 risks (R-01 to R-12) and 7 assumptions (A-01 to A-07) registered. R-01 to R-10 from Baseline documents; R-11 (IRIS API key in frontend build artifact, Likelihood H / Impact H) and R-12 (AURA undocumented integration, Likelihood M / Impact M) added in fix-findings pass | D4 §1–§2; PROGRESS.md decisions 1–8; REVIEW.md §5 RV-002, RV-005 | `[inferred: docs/baseline/GAP-REPORT.md §12b item 26; docs/baseline/GAP-REPORT.md §6 item 3]` |

---

## 2. Constraints set (required)

- Stack is fixed: Python/FastAPI backend, React/TypeScript frontend, PostgreSQL; no stack change without an ADR (D3 §7, CLAUDE.md). `[inferred: CLAUDE.md]`
- Secrets in `config/consenz_config.ini` must be rotated before Adoption Task 0 begins; ACC-08 blocks all build work until resolved (D4 R-04, D5 DEP-02). `[stated: docs/00-prepare/engagement-setup.md ACC-08]`
- MVP scope is bounded to F-001, F-026, F-027, F-031; no agent may widen this without a D35-recorded product owner decision (D5 §3). `[proposed]`
- Budget: $500 USD/month model usage; concurrent sessions capped at 4 (D3 §7, D1 §6). `[stated: D1]`
- No production data or PII accessible to agents; all test data must be synthetic (ACC-03, ACC-04). `[stated: D1]`
- All API endpoints must use the standard `{"status", "message", "data"}` envelope (NFR-06, D5 §6, CLAUDE.md). `[stated: CLAUDE.md]`

---

## 3. Open items (required)

| Item | Owner | Needed by | Tracked in |
|---|---|---|---|
| OTP live endpoint path confirmed (`/send-otp` or `/validate-email`); blocks F-001 acceptance test | Backend developer / Ganesan Mohanasundaram | Before F-001 card begins (MVP Task Design) | D3 §10 OQ-1; D4 OQ-1; D5 §7 DEP-04 |
| IRIS AI and N8N SLA and service owner confirmed; blocks A-01 and A-02 validation | Architect | First Design & Guardrail gate | D4 OQ-2, OQ-3; D3 §10 OQ-3, OQ-4 |
| Credential rotation (ACC-08 / R-04 / A-03) completed | Ganesan Mohanasundaram | Before Adoption Task 0 | D4 R-04; D5 DEP-02 |
| Product owner confirms MVP goal: should MVP include a user-visible new Business capability? | Ganesan Mohanasundaram (product owner) | Discover & Frame gate | D5 §2 open challenge; D5 OQ-1 |
| NFR targets (p95 latency, availability) agreed | Architect / product owner | First Design & Guardrail gate | D5 §6; D5 OQ-4 |
| Legacy stub decision (retire vs. migrate F-020, F-021, F-071 to F-074) | Ganesan Mohanasundaram | Before backlog can be cleared | D3 §10 OQ-6; D5 OQ-3 |
| LightRAG schema export from DBA | DBA / platform owner | Adoption Task 0 | D5 §7 DEP-03; D4 R-10 |
| N8N endpoint and credentials accessible from dev/CI environment for F-026 and F-027 acceptance tests | Ganesan Mohanasundaram | Before F-026 and F-027 cards begin | D5 §7 DEP-06; D4 R-01, A-01 |

---

## 4. Documents of this phase (required)

| ID | Document | Path | Version | Status |
|---|---|---|---|---|
| D3 | Product brief | `docs/01-discover/product-brief.md` | 0.1 | draft |
| D4 | Risk and assumptions register | `docs/01-discover/risk-register.md` | 0.1 | draft |
| D5 | Product build plan | `docs/01-discover/product-build-plan.md` | 0.1 | draft |
| REVIEW | Review report — fix-findings pass complete; pending Reviewer final check | `docs/01-discover/REVIEW.md` | — | fix-findings complete |
| PROGRESS | Progress log (change notes recorded for all RV-001–RV-008 fixes) | `docs/01-discover/PROGRESS.md` | — | draft |

---

## 5. Phase-specific notes

**Discover & Frame:** MVP goal in one line: establish the SDLC pipeline and close the AI Agent workflow contracts gap, delivering F-001 (OTP auth fix), F-026 (Generic AI Agent complete), F-027 (AI Workbench Export complete) as Must and F-031 (Document AI Classification complete) as Should.

Scope boundary for the first Requirements Specification pass: F-001, F-026, F-027, F-031 (and the Adoption Task 0 prerequisite). Requirements Specification must not write stories for any other feature without a D35-recorded product owner decision.

---

## 6. Overrides and gate notes (optional)

None.

---

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | Is the REVIEW.md from the Reviewer agent complete before this gate is presented? | Reviewer agent (must run before gate) |

---

## Gap list

| Document | Unfilled required sections |
|---|---|
| D3 | §4 success metrics — all baselines are "unknown" (no production analytics accessible); §2 user research not conducted |
| D4 | NFR-linked risks cannot reference NFR-nn IDs (D8 not yet produced); IRIS API key risk now captured in R-11; people-risk (single approver) not formally captured |
| D5 | §5 initial user count not confirmed; §6 NFR targets are non-negotiable statements only, not measurable targets |

---

## Traceability

- Links up to: `docs/baseline/SUMMARY.md`, `docs/00-prepare/engagement-setup.md` (D1), `docs/baseline/D3-feature-inventory.md` (F-001 to F-074).
- Links down to: D6 stories for MVP features (REQ-nnn per F-001, F-026, F-027, F-031), D8 NFR-nn (Design & Guardrail gate), D18 milestones.

---

## Quality checklist

- [x] Fits in roughly half a page of decisions, constraints and open items.
- [x] Lists all decisions made, constraints set and open items, each with the ID it concerns.
- [x] Lists every document of the phase with path and version, plus REVIEW.md and PROGRESS.md.
- [x] References REVIEW.md rather than repeating findings.
- [x] Nothing `[proposed]` or `[inferred]` is presented as confirmed.

---

## Approval

| Version | Approved by | Approved on | Gate |
|---|---|---|---|
| 0.1 | | | Discover & Frame gate |
