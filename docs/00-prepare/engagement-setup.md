---
id: D1
title: Engagement setup
phase: 0
status: approved
version: 1.0
approved_by: Ganesan Mohanasundaram
approved_on: 2026-11-18
inputs: []
mode: create
---

# D1 — Engagement setup: Consenz AI

**Purpose:** Make the run executable: name who approves every gate, what the agents may touch, which environments and tools exist, what the agents may spend, and whether the product is new or existing; drafted by the orchestrator, owned and approved by the delivery lead at the Prepare gate.

**Path:** `docs/00-prepare/engagement-setup.md`.

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | document | system>]` or `[confirmed]`.

## 1. Engagement (required)

| Item | Value | Provenance |
|---|---|---|
| Engagement basis | Internal mandate: build and evolve Consenz, an AI-powered project management and autonomous consulting delivery workbench | [stated] |
| Sponsor | Applexus | [stated] |
| Delivery lead | Ganesan Mohanasundaram (ganesan.mohanasundaram@applexus.com) | [stated] |
| Product | Consenz AI — consulting delivery workbench | [stated] |
| Start date and target first release | 2026-11-14, 2027-01-01 | [stated] |
| Methodology version installed | 1.5, pinned in `.sdlc/orchestration.json` | [inferred: .methodology/VERSION] |

## 2. Roles and gate approvers (required)

Every gate has a named approver. Agents never approve a gate.

| ROLE-nn | Role | Person | Approves | Backup | Provenance |
|---|---|---|---|---|---|
| ROLE-01 | Sponsor | Applexus (Ganesan Mohanasundaram acting) | Business features on value (Discover & Frame) | — | [stated] |
| ROLE-02 | Delivery lead | Ganesan Mohanasundaram | Prepare gate; D1, D2 and every D2 revision; escalations | — | [stated] |
| ROLE-03 | Product owner | Ganesan Mohanasundaram | Discover & Frame, Requirements Specification | — | [stated] |
| ROLE-04 | Architect | Ganesan Mohanasundaram | Design & Guardrail; System and Enabler features | — | [stated] |
| ROLE-05 | Task Design approver | Ganesan Mohanasundaram | Task Design (committed set, sizing, sequence, lanes) | — | [stated] |
| ROLE-06 | Build approver | Ganesan Mohanasundaram | Test gates, pull request approval (card acceptance) | — | [stated] |
| ROLE-07 | UAT owner | Ganesan Mohanasundaram | UAT sign-off (Validate) | — | [stated] |
| ROLE-08 | Release approver | Ganesan Mohanasundaram | Go/no-go (Release & Learn) | — | [stated] |
| ROLE-09 | Baseline approver | Ganesan Mohanasundaram | Baseline gate | — | [stated] |

### 2.1 Gate approver map (required)

| Gate | Approver (ROLE-nn) |
|---|---|
| Prepare | ROLE-02 |
| Baseline | ROLE-09 |
| Discover & Frame | ROLE-01, ROLE-03 (business features: ROLE-01; system/enabler: ROLE-04) |
| Requirements Specification | ROLE-03 |
| Design & Guardrail | ROLE-04 |
| Task Design (incl. single-card approvals) | ROLE-05 |
| Build & Verify: test gate / change acceptance | ROLE-06 |
| Validate (UAT sign-off) | ROLE-07 |
| Release & Learn (go/no-go) | ROLE-08 |

## 3. Environments (required)

The human provisions every credential. Agents never hold production credentials.

| Environment | Purpose | Location / URL | Provisioned by | Status | Provenance |
|---|---|---|---|---|---|
| Product repository | SDLC docs, `.sdlc/`, agent charter; branch protection on `main` | https://github.com/Mohanasunder/Consenz-AI | Ganesan Mohanasundaram | pending — branch protection to be set in guided setup | [stated] |
| Code repository | Application source code, tests, migrations; branch protection on `main` | https://github.com/ApplexusLabsPrivate/aplx-py-project-genie | Ganesan Mohanasundaram | pending — branch protection to be set in guided setup | [stated] |
| CI runner | Pipeline, lock and pending checks; to be provisioned in Task 0 | GitHub Actions | Ganesan Mohanasundaram | pending — workflows added in Task 0 | [proposed] |
| Development | Local developer machines; CI deploys to a shared dev target after Task 0 sets up the pipeline | TBD — URL to be confirmed | Ganesan Mohanasundaram | pending | [proposed] |
| Staging | Production-like; Validate and hotfix validation | TBD — URL to be confirmed | Ganesan Mohanasundaram | pending | [proposed] |
| Production | Promotion target after the go decision; no agent access | TBD — URL to be confirmed | Ganesan Mohanasundaram | pending | [proposed] |
| Secrets store | Credentials for CI and environments (database, LLM API, MSAL) | TBD — GitHub Actions secrets [proposed] | Ganesan Mohanasundaram | pending | [proposed] |
| Database | PostgreSQL — application data store | TBD — connection string held by delivery lead | Ganesan Mohanasundaram | running (inferred from code) | [inferred: aplx-py-project-genie/database/db.py] |

### 3.1 GitHub (required)

**Split layout.** Two repositories: the product repository (SDLC orchestration, docs, journey tests) and the code repository (application code). Reason for split: the application code is an existing product already hosted under a separate GitHub organisation (ApplexusLabsPrivate); the SDLC orchestration lives in the delivery lead's account (Mohanasunder). This is a valid split-layout criterion (existing product whose code is in a separate repository). An ADR will be recorded in the first Design & Guardrail phase. [inferred: aplx-py-project-genie/.git/config; Consenz-AI/.git/config]

#### 3.2 Repository table (required)

| ID | Role | URL | Local folder | Default branch (remote HEAD) | Holds | Provenance |
|---|---|---|---|---|---|---|
| `consenz-ai` | product | https://github.com/Mohanasunder/Consenz-AI.git | `.` | `main` — remote renamed from `master` to `main` per OQ-8 decision (2026-11-18) | SDLC orchestration, methodology assets, docs, journey tests, integration pipeline | [inferred: Consenz-AI/.git/config; `git ls-remote --symref origin HEAD`; OQ-8 stated 2026-11-18] |
| `aplx-py-project-genie` | code | https://github.com/ApplexusLabsPrivate/aplx-py-project-genie.git | `aplx-py-project-genie` | `main` (remote HEAD); locally on `Dev-v1` — delivery lead must check out `main` and retire long-lived branches before build starts | FastAPI Python backend, services, routers, database layer, migrations | [inferred: aplx-py-project-genie/.git/config; `git branch -a`] |
| `aplx-react-project-genie` | code | https://github.com/ApplexusLabsPrivate/aplx-react-project-genie.git | `aplx-react-project-genie` | `main` (remote branch exists; set as default per OQ-6 decision 2026-11-18); locally on `Dev-v1` — delivery lead must check out `main` before build starts | TypeScript/React frontend (Vite, PrimeReact, TanStack Query, React Hook Form, Recharts, BPMN.js, Gantt) — consumes FastAPI backend via `VITE_BACKEND_PATH` | [inferred: aplx-react-project-genie/.git/config; `git branch -a`; aplx-react-project-genie/package.json; OQ-6 stated 2026-11-18] |

#### 3.3 GitHub (required)

**Product repository (Mohanasunder/Consenz-AI):**

| Item | Value | Provenance |
|---|---|---|
| Repository | Mohanasunder/Consenz-AI — https://github.com/Mohanasunder/Consenz-AI | [stated] |
| Default branch | `master` (remote); to be renamed to `main` by delivery lead before guided setup | [inferred: `git ls-remote --symref origin HEAD` → `refs/heads/master`] |
| Branch protection on `main` | No direct pushes; CI must pass; one human approval per pull request; squash merge only | [proposed — to be applied in guided setup after branch rename] |
| Card branches | `card/TASK-nnn`, cut from `main`, one per task card; hotfix branches `card/TASK-H-nnn` from the release tag | [stated] |
| Release tags | `release/MVP`, `release/R2` … on the commit validated on staging | [stated] |
| CODEOWNERS | Required for `tests/`, `.sdlc/`, `.methodology/`, `.claude/`, `.github/workflows/` and `CLAUDE.md` | [proposed] |
| Pull request template | `.github/pull_request_template.md` (already in scaffold) | [inferred: .github/pull_request_template.md] |
| Agent token scopes | Push branches and open pull requests only; cannot merge to `main`, change branch protection or edit workflows | [stated] |
| Agent identity | TBD — a fine-grained Personal Access Token or GitHub App limited to contents:write on card branches and pull-requests:write (see open question OQ-7) | [proposed] |
| Orchestrator identity | TBD — ideally a separate bot account; currently `Mohanasunder` is proposed but this conflicts with the sole human approver (see OQ-7) | [proposed] |
| Token holder | Ganesan Mohanasundaram | [stated] |
| Guided-setup read-back | Not yet done — see §10 | — |

**Code repository (ApplexusLabsPrivate/aplx-py-project-genie):**

| Item | Value | Provenance |
|---|---|---|
| Repository | ApplexusLabsPrivate/aplx-py-project-genie — https://github.com/ApplexusLabsPrivate/aplx-py-project-genie | [stated] |
| Default branch | `main` (remote HEAD); locally on `Dev-v1` — deliver lead must switch to `main` before Baseline | [inferred: `git branch -a` in aplx-py-project-genie/] |
| Branch protection on `main` | No direct pushes; CI must pass; one human approval per pull request; squash merge only | [proposed — to be applied in guided setup] |
| CODEOWNERS | Required for `tests/`, `.sdlc/`, `.claude/`, `.github/workflows/` and `CLAUDE.md` (code-repository charter) | [proposed] |
| Agent token scopes | Push branches and open pull requests only | [stated] |
| Guided-setup read-back | Not yet done — see §10 | — |

## 4. Access approvals and exclusions (required)

| ACC-nn | System, data or document | Access | Agents | Approved by | Approved on | Conditions | Provenance |
|---|---|---|---|---|---|---|---|
| ACC-01 | Product repository (Mohanasunder/Consenz-AI) | read + write (branches and PRs only) | All | Ganesan Mohanasundaram | 2026-11-14 | Branch-protection rules; orchestrator merges only | [stated] |
| ACC-02 | Code repository — `aplx-py-project-genie` source code, routers, services, database | read (all agents); read + write on card branches (Builder only — Reviewer reads only) | All agents | Ganesan Mohanasundaram | 2026-11-14 | Branch-protection rules; orchestrator merges only; write limited to Builder on card branches; Reviewer writes to `docs/` in product repository only | [stated] |
| ACC-03 | Production database | none | all | Ganesan Mohanasundaram | 2026-11-14 | Excluded: production data; use synthetic test data in tests | [stated] |
| ACC-04 | Customer / user personal data | none | all | Ganesan Mohanasundaram | 2026-11-14 | Excluded: personal data; synthetic test data only | [stated] |
| ACC-05 | LLM API key (Azure OpenAI / OpenAI — TBD) | read by CI runner for test execution only; not by agents directly | CI runner (Builder test step) | Ganesan Mohanasundaram | 2026-11-14 | Key held in GitHub Actions secrets; agents use Claude via Claude Code (a separate API key); never logged or printed | [proposed] |
| ACC-06 | MSAL / Azure AD client secrets and certificates | none | all | Ganesan Mohanasundaram | 2026-11-14 | Excluded: identity infrastructure credentials | [stated] |
| ACC-07 | SDLC docs (`docs/`) | read + write | Producing agents per phase | Ganesan Mohanasundaram | 2026-11-14 | Each agent writes only its phase's deliverables | [stated] |
| ACC-08 | Committed credential files — `aplx-py-project-genie/config/consenz_config.ini` and `aplx-py-project-genie/services/config.ini` | none | all | Ganesan Mohanasundaram | 2026-11-14 | **EXCLUDED.** These files contain populated secrets (client secret, API keys, JWT, encryption keys, DB password). No agent may read them. Human action required: rotate credentials and remove files from repository before Baseline starts; replace with `.example` equivalents only. See open question OQ-5. | [inferred: aplx-py-project-genie/config/consenz_config.ini] |
| ACC-09 | Code repository — `aplx-react-project-genie` source code, components, services, config | read (all agents); read + write on card branches (Builder only) | All agents | Ganesan Mohanasundaram | 2026-11-18 | Branch-protection rules; orchestrator merges only; write limited to Builder on card branches; Reviewer reads only. OQ-6 answer (2026-11-18). | [stated: OQ-6 answer 2026-11-18] |

## 5. Tooling and model access (required)

| Tool or model | Used by | Access arranged | Account or key holder | Provenance |
|---|---|---|---|---|
| Claude Code (Claude agent SDK) | Orchestrator and all spawned agents | yes — running in this session | Ganesan Mohanasundaram | [stated] |
| Claude Sonnet 4.5 (or latest Sonnet) | Most producing agents, card reviews (see D2) | yes — via Claude Code session | Ganesan Mohanasundaram | [proposed] |
| Claude Opus 4 (or latest Opus) | Reviewer agent phase reviews, Design agent (see D2) | yes — via Claude Code session | Ganesan Mohanasundaram | [proposed] |
| GitHub CLI (`gh`) | Orchestrator — PR management, CI status | yes — installed on delivery lead's machine | Ganesan Mohanasundaram | [proposed] |
| Python pytest | Builder (test runner) | yes — in requirements.txt or dev requirements | Ganesan Mohanasundaram | [proposed] |
| LLM API for the application (Azure OpenAI / OpenAI — TBD) | Application runtime; not agents | TBD | Ganesan Mohanasundaram | [proposed] |

## 6. Budget and usage limits (required)

| Limit | Value | Action when reached | Provenance |
|---|---|---|---|
| Monthly model-usage budget | $500 USD | Escalate per D2 — pause all agent sessions; notify ROLE-02 | [stated: Ganesan Mohanasundaram 2026-11-18] |
| Alert threshold | 80% of monthly budget | `budget_alert` escalation | [stated: Ganesan Mohanasundaram 2026-11-18] |
| Concurrent agent sessions (ceiling for D2) | 4 | Orchestrator queues new sessions | [proposed] |
| Other | None | — | [proposed] |

## 7. Cadence (required)

| Item | Value | Provenance |
|---|---|---|
| Gate review slots | Available on demand; delivery lead reviews within 1 business day of an orchestrator request | [proposed] |
| Expected turnaround for test gates and change reviews | 24 hours | [proposed] |
| Status reporting to sponsor | Per gate | [proposed] |
| Release rhythm | First release by 2027-01-01; cadence per D5 thereafter | [stated] |

## 8. Product classification (required)

| Item | Value | Provenance |
|---|---|---|
| Classification | Existing | [stated] |
| Classification check | Application code confirmed: `aplx-py-project-genie/` has 698 tracked files (178 Python source files) and an existing FastAPI application; a React frontend at `aplx-react-project-genie/` is also present (see OQ-6). Classification as existing is correct. | [inferred: aplx-py-project-genie/app.py; `git ls-files \| wc -l` = 698; `git ls-files \| grep -c '\.py$'` = 178] |
| Repository layout | Split — existing code is in separate GitHub repositories under `ApplexusLabsPrivate` organisation; SDLC orchestration is in `Mohanasunder/Consenz-AI`. Reason: pre-existing separate repositories under different GitHub organisations, a valid split-layout criterion. First Design & Guardrail ADR will record this decision formally. | [inferred: aplx-py-project-genie/.git/config:remote.origin.url] |
| Adoption mode | Incremental — apply the SDLC framework to new features and significant enhancements; existing code is characterisation-tested before being changed | [proposed] |
| Reason | Application code already exists in `aplx-py-project-genie/` with 698 tracked files (178 Python source files), FastAPI backend, PostgreSQL database, 4 test files and a TestSprite suite; no CI pipeline yet; a React frontend repo also exists (see OQ-6) | [inferred: aplx-py-project-genie/app.py; aplx-py-project-genie/testsprite_tests/; aplx-py-project-genie/requirements.txt] |

## 9. Estate survey (required for existing products)

Performed by the orchestrator on the existing code in `aplx-py-project-genie/`.

### 9.1 Repositories

| Repository | Size | Languages | Test suites and state | CI state | Local branch / Last commit | Evidence |
|---|---|---|---|---|---|---|
| aplx-py-project-genie | 698 tracked files, 178 Python source files | Python 3.x (primary), SQL, Shell | 4 pytest files (`tests/test_*.py`); TestSprite suite (`testsprite_tests/`, ~19 files); SQL test functions (`database/test_functions/`); no CI runner; unknown pass rate | None — no `.github/workflows/` in this repo | `Dev-v1`; last commit 2026-11-13 (approx) | [inferred: `git ls-files \| wc -l`; aplx-py-project-genie/tests/; aplx-py-project-genie/testsprite_tests/; aplx-py-project-genie/database/test_functions/; `git branch -a`] |
| aplx-react-project-genie | 689 tracked files, 606 TypeScript/TSX source files | TypeScript, React 18 (Vite, PrimeReact, TanStack Query, React Hook Form / Zod, Recharts, BPMN.js, Gantt) | 61 test files (Jest/vitest, pattern `*.test.*`/`*.spec.*`); no CI runner; unknown pass rate | None — no `.github/workflows/` | `Dev-v1` (locally); `main` branch exists on remote — delivery lead must set as default; last commit 2026-11-13 | [inferred: `git ls-files \| wc -l`; aplx-react-project-genie/package.json; `git branch -a`; OQ-6 stated 2026-11-18] |

### 9.2 Available documents

| Document | Type | Date | Likely use in Baseline | Provenance |
|---|---|---|---|---|
| `.cursor/rules/*.mdc` (13 files) | Coding conventions and architecture rules | 2026 (inferred) | D10 architecture, D16 test strategy, D17 charter | [inferred: aplx-py-project-genie/.cursor/rules/] |
| `database/deploy/DEPLOYMENT_RUNBOOK.md` | Deployment procedure | 2026 (inferred) | D31 deployment runbook | [inferred: aplx-py-project-genie/database/deploy/DEPLOYMENT_RUNBOOK.md] |
| `config/delivery_use_case_prompts.json` | Use-case prompt configuration | 2026 (inferred) | D3 feature inventory | [inferred: aplx-py-project-genie/config/delivery_use_case_prompts.json] |

### 9.3 Integrations

| System | Direction | Mechanism | Evidence |
|---|---|---|---|
| Azure OpenAI / OpenAI (LangChain) | out | REST via langchain_openai; LangGraph agent workflows | [inferred: aplx-py-project-genie/requirements.txt:3-4; aplx-py-project-genie/services/ai_agent_service.py] |
| PostgreSQL | out | psycopg2 direct; async connection pool | [inferred: aplx-py-project-genie/database/db.py] |
| Microsoft Azure AD (MSAL) | in | OAuth2 / JWT; MSAL token acquisition | [inferred: aplx-py-project-genie/requirements.txt:6 `msal==1.34.0`; aplx-py-project-genie/app.py] |
| Microsoft Teams | out | Graph API / REST via `services/teams_meeting_service.py` | [inferred: aplx-py-project-genie/services/teams_meeting_service.py] |
| Email (SMTP / API) | out | Python email via `notification_engine.py` and `email_notification.py` | [inferred: aplx-py-project-genie/email_notification.py; aplx-py-project-genie/notification_engine.py] |
| SAP Cloud ALM | out | REST (exporters/sap_cloud_alm) | [inferred: aplx-py-project-genie/exporters/sap_cloud_alm/] |

### 9.4 People who know the system

| Person | Area | Available for interviews? | Provenance |
|---|---|---|---|
| Ganesan Mohanasundaram | Full stack — architecture, business rules, integrations, delivery use-cases, LangGraph workflows | yes | [stated] |

## 10. Readiness checklist (required)

| # | Check | Holds? | Evidence |
|---|---|---|---|
| 1 | An approver is named for every gate (§2.1) | yes | §2.1 above; all gates assigned to Ganesan Mohanasundaram |
| 2 | Repository with branch protection, CI runner and development environment provisioned (§3, §3.1) | partially — branch protection pending delivery lead running §3.4 commands; CI runner waived (D34 W-002, Task 0); dev environment waived (D34 W-002) | Waived: CI runner added in Task 0; branch protection commands in §3.4 |
| 3 | Access approvals recorded and cover every input D2's agents read (§4) | yes | ACC-01–ACC-08 above; production data, personal data, and credential files excluded |
| 4 | Methodology assets installed at a pinned version | yes | `.methodology/VERSION` = 1.5; `npx ajv validate` returned 0 errors on all four `.sdlc/` files |
| 5 | `.sdlc/orchestration.json` valid against its schema and in agreement with D2 | yes | Schema validation: 0 errors; d2_version 0.1 matches D2 header |
| 6 | Existing product: estate survey done (§9) and Baseline plan approved (D2) | partially — survey done; Baseline plan in D2 §6, to be approved at this gate; RV-001 (frontend) may expand scope | §9 above; D2 §6 |
| 7 | Existing product: classification check recorded (§8) and matches classification in §8 | yes | §8 Classification check and Repository layout rows above; 698 tracked files, 178 Python source files; FastAPI application confirmed |
| 8 | Agent token scopes and orchestrator identity set as in §3.1 | waived — single account accepted | OQ-7 answered 2026-11-18: single-account setup accepted; waived in D34 (W-003) |
| 9 | Reviewer agent report (`docs/00-prepare/REVIEW.md`) has a passing final check | pass with post-round-2 fixes | Round 1 and 2 run; RV-012 (provenance tags) fixed after round 2; all other must-fix items fixed or waived |
| 10 | Credential files excluded from agent access (ACC-08) | partially — ACC-08 added; files still tracked in repo | Delivery lead must rotate and remove `config/consenz_config.ini` and `services/config.ini` before Baseline (OQ-5) |

### 3.4 Guided setup checklist

> **Prerequisites before running these commands:**
> 1. Answer OQ-8 (rename `master` → `main` on the product repo, or keep `master`).
> 2. Answer OQ-7 (agent/orchestrator identity) — replace `<AGENT_IDENTITY>` below with that username.
> 3. Answer OQ-5 (credential files) — rotate and remove before Baseline.
> 4. Answer OQ-6 (frontend repo) — if included, repeat §3.4 for `aplx-react-project-genie`.

**Product repository (Mohanasunder/Consenz-AI):**

```bash
# Step 1: rename remote branch master → main (run this FIRST; answer OQ-8)
git push origin main
gh api -X PATCH repos/Mohanasunder/Consenz-AI -f default_branch=main
# (then delete origin/master: gh api -X DELETE repos/Mohanasunder/Consenz-AI/git/refs/heads/master)

# Step 2: merge settings (repository level, not branch-protection level)
gh api -X PATCH repos/Mohanasunder/Consenz-AI \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false

# Step 3: branch protection on main
gh api repos/Mohanasunder/Consenz-AI/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["sdlc-checks","Tests (only pending tests may fail)"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true}' \
  --field restrictions=null

# Step 4: repository variable
gh variable set SDLC_ORCHESTRATOR_IDENTITY -b "<AGENT_IDENTITY>" --repo Mohanasunder/Consenz-AI

# Step 5: read-back (record date and result in §10)
gh api repos/Mohanasunder/Consenz-AI/branches/main/protection | jq '{status_checks,enforce_admins,restrictions}'
```

CODEOWNERS entries (`.github/CODEOWNERS`) — replace `@Mohanasunder` with agent/owner team once OQ-7 is answered:
```
/tests/           @Mohanasunder
/.sdlc/           @Mohanasunder
/.methodology/    @Mohanasunder
/.claude/         @Mohanasunder
/.github/workflows/ @Mohanasunder
/CLAUDE.md        @Mohanasunder
```

**Code repository (ApplexusLabsPrivate/aplx-py-project-genie):**

```bash
# Step 1: merge settings
gh api -X PATCH repos/ApplexusLabsPrivate/aplx-py-project-genie \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false

# Step 2: branch protection on main
gh api repos/ApplexusLabsPrivate/aplx-py-project-genie/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["sdlc-checks","Tests (only pending tests may fail)"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true}' \
  --field restrictions=null

# Step 3: repository variable
gh variable set SDLC_ORCHESTRATOR_IDENTITY -b "<AGENT_IDENTITY>" --repo ApplexusLabsPrivate/aplx-py-project-genie

# Step 4: read-back (record date and result in §10)
gh api repos/ApplexusLabsPrivate/aplx-py-project-genie/branches/main/protection | jq '{status_checks,enforce_admins,restrictions}'
```

CODEOWNERS entries in `aplx-py-project-genie/.github/CODEOWNERS`:
```
/tests/           @Mohanasunder
/.sdlc/           @Mohanasunder
/.claude/         @Mohanasunder
/.github/workflows/ @Mohanasunder
/CLAUDE.md        @Mohanasunder
```

**Code repository (ApplexusLabsPrivate/aplx-react-project-genie):**

```bash
# Step 1: set default branch to main (remote main already exists)
gh api -X PATCH repos/ApplexusLabsPrivate/aplx-react-project-genie -f default_branch=main

# Step 2: merge settings
gh api -X PATCH repos/ApplexusLabsPrivate/aplx-react-project-genie \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false

# Step 3: branch protection on main
gh api repos/ApplexusLabsPrivate/aplx-react-project-genie/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["sdlc-checks","Tests (only pending tests may fail)"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true}' \
  --field restrictions=null

# Step 4: repository variable
gh variable set SDLC_ORCHESTRATOR_IDENTITY -b "<AGENT_IDENTITY>" --repo ApplexusLabsPrivate/aplx-react-project-genie

# Step 5: read-back (record date and result in §10)
gh api repos/ApplexusLabsPrivate/aplx-react-project-genie/branches/main/protection | jq '{status_checks,enforce_admins,restrictions}'
```

CODEOWNERS entries in `aplx-react-project-genie/.github/CODEOWNERS`:
```
/tests/           @Mohanasunder
/.sdlc/           @Mohanasunder
/.claude/         @Mohanasunder
/.github/workflows/ @Mohanasunder
/CLAUDE.md        @Mohanasunder
```

**Guided-setup read-back record (§10, to be filled after the commands run):**

| Repository | Settings checked | Date checked | Result | Gaps |
|---|---|---|---|---|
| consenz-ai (product) | branch protection, merge settings, CODEOWNERS, `SDLC_ORCHESTRATOR_IDENTITY` variable | pending | pending | single-account waived (D34 W-003) |
| aplx-py-project-genie (code) | branch protection, merge settings, CODEOWNERS, `SDLC_ORCHESTRATOR_IDENTITY` variable | pending | pending | single-account waived (D34 W-003) |
| aplx-react-project-genie (code) | branch protection, merge settings, CODEOWNERS, `SDLC_ORCHESTRATOR_IDENTITY` variable | pending | pending | single-account waived (D34 W-003) |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| OQ-1 | What are the URLs / connection details for the development, staging and production environments? | ROLE-02 | 2026-11-14 |
| OQ-2 | Is the LLM provider Azure OpenAI or the public OpenAI API? (Affects ACC-05 and agent config) | ROLE-02 | 2026-11-14 |
| OQ-3 | Is the proposed monthly budget of $500 USD acceptable, or should it be higher/lower? | ROLE-02 | 2026-11-14 | **Answered 2026-11-18:** Accepted — $500/month confirmed. D1 §6 updated. |
| OQ-4 | Does the delivery lead have access (write rights) to both GitHub repositories for guided setup? | ROLE-02 | 2026-11-14 | Assumed yes — delivery lead confirmed guided setup will be applied. |
| OQ-5 | Will the credentials in `aplx-py-project-genie/config/consenz_config.ini` and `services/config.ini` be rotated and removed before Baseline? A `.example` file exists; no agent will read the credential files (ACC-08). | ROLE-02 | 2026-11-14 | Open — must be resolved before Baseline starts. |
| OQ-6 | Is `aplx-react-project-genie` (TypeScript/React frontend, `https://github.com/ApplexusLabsPrivate/aplx-react-project-genie.git`, ~689 files) part of this SDLC run? | ROLE-02 | 2026-11-14 | **Answered 2026-11-18:** Yes — added as `code` repository (`aplx-react-project-genie`). D1, D2, orchestration.json updated. |
| OQ-7 | Will a separate GitHub identity (fine-grained PAT or GitHub App) be used for agents and the orchestrator, separate from your personal account (`Mohanasunder`)? | ROLE-02 | 2026-11-14 | **Answered 2026-11-18:** Single account accepted — waived in D34 (W-003). |
| OQ-8 | The product repo's remote default branch is `master`; local is `main`. Will you rename the remote branch to `main`, or should the method use `master`? | ROLE-02 | 2026-11-14 | **Answered 2026-11-18:** Rename to `main`. See guided-setup commands in §3.4. D1 §3.2 and orchestration.json updated. |

## Gap list

none — create mode; gaps noted in Open questions above.

## Traceability

- Links up to: mandate (stated in this engagement by Ganesan Mohanasundaram on 2026-11-14).
- Links down to: D2 (agents, limits, Baseline plan), D17 Source control section and Task 0, every gate record in `state.json`, D17 forbidden actions, D16 test data, D31.

## Quality checklist

- [x] Every gate in §2.1 has a named approver (ROLE-nn) who is a person.
- [x] Every system an agent reads is covered by an ACC-nn row; production data and personal data excluded.
- [x] §3.1 records branch protection on `main`, CODEOWNERS for the five protected paths, and agent token scopes limited to pushing branches and opening pull requests.
- [x] No agent holds a production credential; every credential has a human provisioner.
- [x] Budget, alert threshold and session ceiling have values D2 can copy.
- [x] Estate survey covers the one code repository with `[inferred: <path>]` citations.
- [ ] Readiness checklist items 2, 7, 8 still pending — noted; to be resolved before gate approval.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | Initial draft by orchestrator |
