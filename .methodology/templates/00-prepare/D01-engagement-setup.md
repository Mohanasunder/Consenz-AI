---
id: D1
title: Engagement setup
phase: 0
status: draft                # draft | in-review | approved
version: 0.1
approved_by:
approved_on:
inputs: []                   # engagement inputs only: statement of work or internal mandate, project plan, access registers
mode: create                 # create | ingest | reconstruct | mixed
---

# D1 — Engagement setup: <project name>

**Purpose:** Make the run executable: name who approves every gate, what the agents may touch, which environments and tools exist, what the agents may spend, and whether the product is new or existing; drafted by the orchestrator, owned and approved by the delivery lead at the Prepare gate.

**Path:** `docs/00-prepare/engagement-setup.md`. Spans releases (no `release` key); revised through D35 when a role, access approval or limit changes.

**Provenance legend:** every statement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | document | system>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `ROLE-03 Architect: J. Rivera, approves the Design & Guardrail gate [stated: SOW-2026-014 §4]`.

## 1. Engagement (required)

| Item | Value | Provenance |
|---|---|---|
| Engagement basis | <statement of work / internal mandate, reference> | [stated: <document>] |
| Sponsor | <name> | [stated] |
| Delivery lead | <name> | [stated] |
| Product | <name, one line> | [stated] |
| Start date and target first release | <yyyy-mm-dd>, <yyyy-mm-dd> | [stated] |
| Methodology version installed | <x.y>, pinned in `.sdlc/orchestration.json` (`methodology_version`) | [stated] |

## 2. Roles and gate approvers (required)

Every gate has a named approver. Agents never approve a gate.

| ROLE-nn | Role | Person | Approves | Backup | Provenance |
|---|---|---|---|---|---|
| ROLE-01 | Sponsor | <name> | Business features on value (Discover & Frame) | <name> | [stated] |
| ROLE-02 | Delivery lead | <name> | Prepare gate; D1, D2 and every D2 revision; escalations | <name> | [stated] |
| ROLE-03 | Product owner | <name> | Discover & Frame, Requirements Specification | <name> | [stated] |
| ROLE-04 | Architect | <name> | Design & Guardrail; System and Enabler features | <name> | [stated] |
| ROLE-05 | <Task Design approver> | <name> | Task Design (committed set, sizing, sequence, lanes) | <name> | [stated] |
| ROLE-06 | <Build approver(s)> | <name> | Test gates (high and medium tier), pull request approval (card acceptance) and, if D2 enables Reviewer-agent acceptance with sampling, the sample reviews | <name> | [stated] |
| ROLE-07 | UAT owner(s) | <name> | UAT sign-off (Validate) | <name> | [stated] |
| ROLE-08 | <Release approver> | <name> | Go/no-go (Release & Learn) | <name> | [stated] |
| ROLE-09 | <Baseline approver, existing products> | <name> | Baseline gate | <name> | [stated] |

### 2.1 Gate approver map (required)

| Gate | Approver (ROLE-nn) |
|---|---|
| Prepare | ROLE-02 |
| Baseline (existing products only) | <ROLE-nn> |
| Discover & Frame | <ROLE-nn> |
| Requirements Specification | <ROLE-nn> |
| Design & Guardrail | <ROLE-nn> |
| Task Design (incl. single-card approvals) | <ROLE-nn> |
| Build & Verify: test gate / change acceptance | <ROLE-nn> |
| Validate (UAT sign-off) | <ROLE-nn> |
| Release & Learn (go/no-go) | <ROLE-nn> |

## 3. Environments (required)

The human provisions every credential. Agents never hold production credentials.

| Environment | Purpose | Location / URL | Provisioned by | Status (ready / pending) | Provenance |
|---|---|---|---|---|---|
| Repository (one row per repository in §3.2) | Source, docs, `.sdlc/`; branch protection on the default branch | <URL> | <name> | <status> | [stated] |
| CI runner | Pipeline, lock and pending checks, D2 agreement check | <service> | <name> | <status> | [stated] |
| Development | Shared environment CI deploys every accepted card to | <URL> | <name> | <status> | [stated] |
| Staging | Production-like; Validate and hotfix validation | <URL> | <name> | <status> | [stated] |
| Production | Promotion target after the go decision; no agent access | <URL> | <name> | <status> | [stated] |
| Secrets store | Credentials for CI and environments | <service> | <name> | <status> | [stated] |

### 3.1 GitHub (required)

The method follows GitHub flow (methodology: Source control and GitHub). Prepare records the setup here; Task 0 (or Adoption Task 0) commits CODEOWNERS and the pull request template, and people apply branch protection, guided by the orchestrator (§3.3). In the split layout, every row below applies to each repository in §3.2.

| Item | Value | Provenance |
|---|---|---|
| Repositories | See §3.2 | [stated] |
| Default branch | `main`, unless §3.2 says otherwise for a repository | [stated] |
| Branch protection on `main` | No direct pushes; CI must pass; one human approval per pull request; squash merge only | [stated] |
| Card branches | `card/TASK-nnn`, cut from `main`, one per task card; hotfix branches `card/TASK-H-nnn` from the release tag | [stated] |
| Release tags | `release/MVP`, `release/R2` … on the commit validated on staging; in the split layout, the same tag on every repository, at the commits of the green integration run that is the release candidate | [stated] |
| CODEOWNERS | A human owner group (<@org/team>) required for `tests/`, `.sdlc/`, `.methodology/`, `.claude/`, `.github/workflows/` and `CLAUDE.md`; in the split layout, each code repository's CODEOWNERS covers its own `tests/`, `.sdlc/`, `.github/workflows/` and `CLAUDE.md` | [stated] |
| Pull request template | `.github/pull_request_template.md`, from the methodology assets; in every repository in §3.2 | [stated] |
| Agent token scopes | Push branches and open pull requests only, in every repository in §3.2; cannot merge to `main`, change branch protection or edit workflows | [stated] |
| Orchestrator identity | <bot account or app>; the only identity that merges pull requests, tags releases and commits `.sdlc/` and approved documents to `main`; write and merge access in every repository in §3.2 | [stated] |
| Token holder | <name>; the human provisions every token | [stated] |

### 3.2 Repositories (required; one row per repository)

The one-repository layout is the default: one row, role `single`. The split layout (an existing product whose code is already in several repositories, or a new product with a reason stated in §8) has one `product` row and one `code` row per code repository. The same list goes into `.sdlc/orchestration.json` (`repositories`).

| ID | Role (single / product / code) | URL | Local folder | Default branch | Holds | Provenance |
|---|---|---|---|---|---|---|
| <app> | single | <org/repo URL> | `.` | `main` | <method files and all code> | [stated] |
| <product> (split layout only) | product | <org/repo URL> | `.` | `main` | Method files (`.claude/`, `.sdlc/`, `.methodology/`, `docs/`), product charter, journey tests, integration pipeline | [stated] |
| <frontend> (split layout only) | code | <org/repo URL> | `frontend/` | `main` | <frontend web app> | [stated] |
| <backend> (split layout only) | code | <org/repo URL> | `backend/` | `main` | <backend API> | [stated] |

In the split layout, each code repository is cloned into its folder inside the product repository and listed in the product repository's `.gitignore`. People open the product repository's folder in VS Code, so Claude Code finds the agents.

### 3.3 Guided setup record (required; one row per repository)

People apply branch protection and grant the orchestrator's account its rights; agents never change their own guardrails. For each repository in §3.2, the orchestrator gives the person a checklist of the exact settings (with `gh` commands where possible), asks the person to confirm when the repository is done, reads the settings back with read-only access, and records the result here. Required checks that Task 0 creates (the lock and pending checks) are re-checked the same way when Task 0 is accepted.

| Repository ID | Protected default branch | Required approval | Required CI checks | CODEOWNERS | Orchestrator write and merge access | Agent token scope | Person confirmed on | Read back on | Gaps (fixed / waived in D34) |
|---|---|---|---|---|---|---|---|---|---|
| <id> | <matches D1 / gap> | <matches / gap> | <matches / pending Task 0 / gap> | <matches / gap> | <matches / gap> | <matches / gap> | <yyyy-mm-dd> | <yyyy-mm-dd> | <none / gap and how resolved> |

## 4. Access approvals and exclusions (required)

Which systems, data and documents agents may read, which are off limits, and who approved each. Every input an agent in D2 reads must be covered by an approval here.

| ACC-nn | System, data or document | Access (read / write / none) | Agents | Approved by | Approved on | Conditions | Provenance |
|---|---|---|---|---|---|---|---|
| ACC-01 | <repository> | <read / write> | <all / named agents> | <name> | <yyyy-mm-dd> | <branch rules> | [stated] |
| ACC-02 (example) | Production database | none | all | <name> | <yyyy-mm-dd> | Excluded: production data | [stated] |
| ACC-03 (example) | Customer personal data | none | all | <name> | <yyyy-mm-dd> | Excluded: use synthetic test data (D16) | [stated] |

## 5. Tooling and model access (required)

| Tool or model | Used by | Access arranged | Account or key holder | Provenance |
|---|---|---|---|---|
| <agent runtime, e.g. Claude Code> | Orchestrator and spawned agents | <yes / pending> | <name> | [stated] |
| <model name> | <agents per D2> | <yes / pending> | <name> | [stated] |
| <scanner, test runner, issue tracker> | <agents> | <yes / pending> | <name> | [stated] |

## 6. Budget and usage limits (required)

These limits are copied into `.sdlc/orchestration.json` (`budget`, `session_limit`) through D2.

| Limit | Value | Action when reached | Provenance |
|---|---|---|---|
| Monthly model-usage budget | <USD> | Escalate per D2 | [stated] |
| Alert threshold | <percent of budget> | `budget_alert` escalation | [stated] |
| Concurrent agent sessions (ceiling for D2) | <n> | Orchestrator waits | [stated] |
| Other (per-session or per-phase cap) | <value> | <action> | [stated] |

## 7. Cadence (required)

| Item | Value | Provenance |
|---|---|---|
| Gate review slots | <e.g. Tue and Thu> | [stated] |
| Expected turnaround for test gates and change reviews | <hours> | [stated] |
| Status reporting to sponsor | <weekly / per gate> | [stated] |
| Release rhythm | <per D5, or target interval> | [stated] |

## 8. Product classification (required)

| Item | Value | Provenance |
|---|---|---|
| Classification | <new / existing> | [stated] |
| Classification check | <code found / no code found> in the repositories in §3.2; consistent with the classification, or checked with the delivery lead on <yyyy-mm-dd> | [inferred: <path>] |
| Repository layout | <one repository (default) / split layout> | [stated] |
| Reason for the split layout (new products only, otherwise "n/a") | <separate teams or companies with different release schedules / a backend serving several clients / a mobile app on app-store releases / a security or compliance rule requiring separate access>; confirmed by an ADR in the first Design & Guardrail | [stated] |
| Adoption mode (existing only) | <incremental (recommended) / strangler / full baseline> | [proposed] |
| Reason | <one line> | [stated] |

## 9. Estate survey (required for existing products, otherwise "n/a")

Run by the orchestrator on the existing code. Feeds the Baseline plan in D2.

### 9.1 Repositories (required for existing products)

| Repository | Size (files / LOC) | Languages | Test suites and state | CI state | Last active | Evidence |
|---|---|---|---|---|---|---|
| <name> | <n / n> | <languages> | <none / partial / running, passing?> | <none / partial / full> | <yyyy-mm-dd> | [inferred: <path>] |

### 9.2 Available documents (required for existing products)

| Document | Type | Date | Likely use in Baseline (Ingest) | Provenance |
|---|---|---|---|---|
| <name> | <architecture / API / BRD / wiki> | <yyyy-mm-dd> | <D10 / D13 / D3 ...> | [stated: <location>] |

### 9.3 Integrations (required for existing products)

| System | Direction | Mechanism | Evidence |
|---|---|---|---|
| <system> | <in / out> | <REST / event / file / RFC> | [inferred: <file:line>] |

### 9.4 People who know the system (required for existing products)

| Person | Area | Available for interviews? |
|---|---|---|
| <name> | <module / business rules> | <yes / limited / no> |

## 10. Readiness checklist (required)

The Prepare exit gate. All items must hold before the delivery lead approves.

| # | Check | Holds? | Evidence |
|---|---|---|---|
| 1 | An approver is named for every gate (§2.1) | <yes / no> | <ref> |
| 2 | Every repository in §3.2 set up and read back with no open gap (§3.3); CI runner and development environment provisioned (§3, §3.1) | <yes / no> | <§3.3 read-back dates> |
| 3 | Access approvals recorded and cover every input D2's agents read (§4) | <yes / no> | <ref> |
| 4 | Methodology assets installed at a pinned version | <yes / no> | <version, path> |
| 5 | `.sdlc/orchestration.json` valid against its schema and in agreement with D2 | <yes / no> | <CI run> |
| 6 | Existing products: estate survey done (§9) and Baseline plan approved (D2) | <yes / no / n/a> | <ref> |
| 7 | Agent token scopes and orchestrator identity set as in §3.1 | <yes / no> | <ref> |
| 8 | Classification consistent with the code found, or checked with the delivery lead (§8) | <yes / no> | <ref> |
| 9 | Reviewer agent report (`docs/00-prepare/REVIEW.md`) has a passing final check and no open must-fix findings | <yes / no> | <ref> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <sponsor / delivery lead> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: engagement inputs (statement of work or mandate).
- Links down to: D2 (agents, limits, Baseline plan), D17 Source control section and Task 0 (branch protection, CODEOWNERS, pull request template), every gate record in `state.json` (approvers), D17 forbidden actions (excluded systems and secrets), D16 test data (excluded personal data), D31 (production access).

## Quality checklist (must-fix criteria)

Used by the orchestrator's self-check, the Reviewer agent's final check and the delivery lead.

- [ ] Every gate in §2.1 has a named approver (ROLE-nn) who is a person, never an agent.
- [ ] Every system, data set and document an agent in D2 reads is covered by an ACC-nn row; production data and personal data are explicitly excluded or approved.
- [ ] §3.1 records branch protection on `main`, CODEOWNERS for the five protected paths, and agent token scopes limited to pushing branches and opening pull requests; only the orchestrator identity merges.
- [ ] No agent holds a production credential; every credential has a human provisioner.
- [ ] Budget, alert threshold and session ceiling have values D2 can copy.
- [ ] For an existing product, the estate survey covers every repository, with an `[inferred: <path>]` citation per row.
- [ ] §3.2 lists every repository, the roles form a valid set (exactly one `single`, or one `product` plus at least one `code`) matching `.sdlc/orchestration.json`, and a new product in the split layout states its reason in §8.
- [ ] Every readiness checklist row has evidence, not just "yes"; §3.3 has a read-back date per repository with every gap fixed or waived in D34; the classification check in §8 is recorded.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Prepare (Phase 0). Produced by: orchestrator. Approved by: the delivery lead at the Prepare gate; the delivery lead owns D1.
Create mode: start from the engagement inputs and the methodology defaults. Fill roles, environments, access, tooling, budget and cadence from what the human states; propose defaults [proposed] where the human has not decided. List every repository in §3.2 (one repository is the default; a new product in the split layout needs a stated reason). If code is found while the product is classified new, or none while it is classified existing, check the classification with the delivery lead before going on. Run the guided setup for each repository and record the read-back in §3.3. Check the environment against the readiness checklist and record evidence. For an existing product, run the estate survey on the code.
Ingest mode: typical sources are statements of work, project plans and access registers. Map them with [stated: <document>]; anything not covered (an approver per gate, an access exclusion) goes to the Gap list.
Reconstruct mode: the estate survey only: repositories, size, languages, test and CI state, integrations, from the code and CI configuration, each [inferred: <path>]. Roles, access approvals and budget are never inferred.
Must not: approve any gate; apply branch protection or grant rights itself (people do, guided by the §3.3 checklist); give agent tokens merge, branch-protection or workflow rights; provision or hold credentials (the human provisions every credential; agents never hold production credentials); grant itself access; write a project management or staffing plan for the humans (Not this).
Gate check: "an approver named for every gate; every repository set up with branch protection and read back by the orchestrator, CI runner and development environment provisioned (the pipeline itself is built in Task 0); access approvals recorded; methodology assets installed at a pinned version; .sdlc/orchestration.json valid against its schema and in agreement with D2; the classification checked against the code found; for existing products, the estate survey done and the Baseline plan approved; the Reviewer agent report has no open must-fix findings (or each is waived in D34). The delivery lead approves."
-->
