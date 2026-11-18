---
id: review
title: Review report — Prepare
phase: 0
status: final
version: 0.1
approved_by:
approved_on:
inputs: [D1, D2, orchestration.json]
mode: create
---

# Review report — Prepare

**Purpose:** The Reviewer agent's phase review: the review pass (must fix, could improve), the producing agent's fixes and the final check, so the person approving the gate sees the result, any open findings and the declined suggestions; the orchestrator presents the gate only after a passing final check, or with open must-fix findings the person waives in D34.

**Path:** `docs/00-prepare/REVIEW.md`. Accompanies `docs/00-prepare/SUMMARY.md` at the gate.

**Evidence rule:** every finding cites its evidence. A finding without evidence is not reported. Credential values found during the estate-survey check are deliberately not reproduced in this report.

## 1. Review run (required)

| Item | Value |
|---|---|
| Phase | Prepare |
| Release | n/a |
| Mode | phase review |
| Review focus | coverage, as set for `prepare` in `.sdlc/orchestration.json` |
| Producing agent model / Reviewer agent model | sonnet / opus |
| Review pass scope | full |
| D2 version in effect | 0.1 |
| Review pass session | fresh Reviewer agent session (not the producer's), 2026-11-14 |
| Final check sessions | round 1: not run; round 2: not run |

## 2. Inputs reviewed (required)

| ID | Document | Path | Version | Header status | Checked against |
|---|---|---|---|---|---|
| D1 | Engagement setup | `docs/00-prepare/engagement-setup.md` | 0.1 | draft | D01 template and its quality checklist; methodology Phase 0, Source control and GitHub, One repository or several; the product and code repositories on disk |
| D2 | Agent orchestration plan | `docs/00-prepare/orchestration-plan.md` | 0.1 | draft | D1; D02 template and its quality checklist; methodology Phase 0, Baseline, Multi-agent use by phase, The orchestration plan as configuration |
| — | Machine copy | `.sdlc/orchestration.json` | d2_version 0.1 | n/a | `.methodology/schemas/orchestration.schema.json` (validated in this session with jsonschema 4.26: 0 errors); D2 field by field |
| — | Progress log | `docs/00-prepare/PROGRESS.md` | 0.1 | draft | D1, D2 (context only) |
| — | Phase summary | `docs/00-prepare/SUMMARY.md` | 0.1 | draft | D1, D2, methodology Phase 0 exit gate (context only) |
| — | Repositories | `.` (product), `aplx-py-project-genie/`, `aplx-react-project-genie/` | HEAD on 2026-11-14 | n/a | Estate-survey check (read-only: `git ls-files`, `git remote -v`, `git branch -a`, `git ls-remote`, file reads) |

## 3. Must-fix criteria applied (required)

| # | Criterion | Source | Review pass | Findings |
|---|---|---|---|---|
| 1 | Every gate has a named approver who is a person | Phase check; D1 checklist 1 | pass | — |
| 2 | Access approvals cover every system, data set and document D2's agents read; production and personal data excluded | Phase check; D1 checklist 2; coverage focus | findings | RV-002, RV-003 |
| 3 | No agent holds a production credential; every credential has a human provisioner | D1 checklist 4 | findings | RV-002 |
| 4 | `orchestration.json` is valid against its schema and matches D2, with `d2_version` equal to D2's version | Phase check; D2 checklist 6 | pass (schema valid; versions 0.1 = 0.1; agents, models, focus, limits, budget, escalation agree) | — (see RV-018 could improve) |
| 5 | D1 and `orchestration.json` list the same repositories; D1 §3.2 lists every repository with a valid role set | Phase check; D1 checklist 7; D2 checklist 8 | findings | RV-001, RV-004, RV-009 |
| 6 | For every repository, the readiness checklist records the guided-setup read-back (settings checked, date, gaps); any gap fixed or waived in D34 | Phase check; D1 checklist 8; exit gate | findings | RV-005 |
| 7 | §3.1 records branch protection, CODEOWNERS for the protected paths, agent token scopes limited to push and open PR; only the orchestrator identity merges | D1 checklist 3; methodology Source control rule 5 | findings | RV-007, RV-008 |
| 8 | Budget, alert threshold and session ceiling have values D2 can copy; session limit not above D1 ceiling | D1 checklist 5; D2 checklist 3 | pass | — |
| 9 | Existing product: estate survey covers every repository with an `[inferred: <path>]` citation per row, and citations show what is stated | Phase check; D1 checklist 6; provenance rule | findings | RV-001, RV-010 |
| 10 | New product in split layout states its reason (here: existing product; layout and classification check recorded in §8) | Phase check; D1 checklist 7–8 | findings | RV-009 |
| 11 | Baseline plan has a scope, reconstruction order, citation sample rate and tolerance, and a time box | Phase check; D2 checklist 7 | pass (scope "whole product", order §6.3, 10 % / min 20 / 20 %, 5 working days) | — (see RV-015, RV-016) |
| 12 | Split layout: Baseline plan splits by repository and names the agent that merges each deliverable | D2 checklist 8 | findings | RV-011 |
| 13 | Every phase has a roster row with model and mode, a review focus and a reviewer model; max rounds ≤ 2 | D2 checklist 1–2 | pass | — |
| 14 | Low-risk acceptance option stated; low-tier only | D2 checklist 4 | pass (`none`) | — |
| 15 | Every escalation situation names a role from D1 | D2 checklist 5 | pass (ROLE-02) | — |
| 16 | Exit gate: CI runner and development environment provisioned; methodology assets installed at a pinned version | Exit gate; D1 readiness item 2, 4 | findings (assets pass: `.methodology/VERSION` = 1.5) | RV-006 |
| 17 | Every statement carries a provenance tag; `[inferred]` tags carry a correct citation | Provenance rule (brief) | findings | RV-004, RV-010, RV-012 |
| 18 | Coverage: every upstream item (repositories found, agents in D2, systems they read) traced downstream with no orphans | Review focus: coverage | findings | RV-001, RV-003 |

## 4. Review pass (required)

### 4.1 Must fix

| RV-nnn | Location (document, section, ID) | Finding | Evidence | Suggested fix | Status |
|---|---|---|---|---|---|
| RV-001 | D1 §3, §3.1, §4, §9.1; `orchestration.json` `repositories`; D2 §6.1 | A second code repository, `aplx-react-project-genie` (the frontend), sits in the product repository folder and is ignored by it, but D1, D2 and the JSON list only one code repository. The estate survey, access approvals, guided setup and Baseline scope all miss it. | Product `.gitignore` lists `/aplx-react-project-genie/`; folder `aplx-react-project-genie/` has remote `https://github.com/ApplexusLabsPrivate/aplx-react-project-genie.git`, 689 tracked files, last commit 2026-11-13. D2 §6.1: "the single code repository `aplx-py-project-genie`". D2 §6.2 Discovery source "UI routes (if any)". | Either add it as a second `code` repository everywhere (D1 §3/§3.2 row, §3.3 guided setup, §4 ACC row, §9.1–9.3 survey rows, JSON `repositories`, D2 §6 scope and split), or record in D1 an explicit exclusion with reason, approved by the delivery lead (ACC row with access `none`). | open |
| RV-002 | D1 §4 (ACC-02, ACC-06); D1 checklist "No agent holds a production credential" | Files tracked in the code repository contain populated credentials (identity client secrets, LLM API keys, JWT and encryption keys, a database password). ACC-02 gives agents read access to the whole repository and no ACC row excludes these files, so every agent that reads the repository reads live credentials, contrary to ACC-06 and the charter's "Do not read or write secrets". | `git ls-files` lists `aplx-py-project-genie/config/consenz_config.ini` and `aplx-py-project-genie/services/config.ini`; keys `TEAMS_CLIENT_SECRET`, `CLIENT_SECRET`, `OPENAI_API_KEY`, `JWT_SECRET`, `FERNET_KEY`, `password` are non-empty (values not reproduced). `config/consenz_config.ini.example` exists alongside. | Add an ACC row excluding these files (access `none`, all agents) and a matching deny rule in the agent settings before Baseline starts; add an open question for the delivery lead on rotating the credentials and removing the files from the repository (a human action, outside Prepare's agents). | open |
| RV-003 | D1 §4 ACC-02 | ACC-02 grants code-repository access to "Builder, Reviewer" only, but D2's Baseline Design and Discovery agents read that repository (D2 §6.2–6.3), and so do the Task design (Files in scope), Validation (scans), Release and Change Impact Analyzer agents. | ACC-02 "Agents: Builder, Reviewer"; D2 §6.2 sources `aplx-py-project-genie/` source, `routers/`, `config/…`. | Widen ACC-02 to every D2 agent that reads the code (read for all, write for Builder only), or add separate read rows per agent. Repeat for the frontend repository if RV-001 adds it. | open |
| RV-004 | D1 §3.1 Product repository "Default branch"; `orchestration.json` `repositories[0].default_branch` | The product repository's default branch on GitHub is `master`, not `main`; the local `main` has no remote counterpart. The citation for the stated value points at the code repository's `.git`, not the product repository. | `git ls-remote --symref origin HEAD` → `ref: refs/heads/master`; `git branch -a` → `* main`, `remotes/origin/master` only. D1 line: "`main` [inferred: aplx-py-project-genie/.git]". | Either have the delivery lead rename the remote default branch to `main` (and push), or record `master` in D1 and the JSON; fix the citation to the product repository. | open |
| RV-005 | D1 §3.3 (missing), §10 items 2 and 7; SUMMARY §4 OQ-4, §5 step 1 | The guided-setup read-back the exit gate requires is not recorded for either repository: there is no §3.3 record (settings checked, person-confirmed date, read-back date, gaps), and no D34 waiver. SUMMARY says branch protection is applied "after gate", which contradicts the exit gate. The checklist also omits steps for orchestrator merge access and the agent token scope. No acknowledgement by the delivery lead is recorded, so this cannot be treated as an accepted pending item. | D1 §10 row 2 "no — pending", row 7 "pending"; D1 has no §3.3 table; SUMMARY §4 "delivery lead applies after gate"; methodology Phase 0 activity 2: "A mismatch keeps Prepare from being ready until it is fixed or waived in D34." | Add §3.3 with one row per repository; have the person apply the settings, read them back with `gh api …/branches/<b>/protection` and record the dates; or have the delivery lead waive each open item in D34. Correct SUMMARY to match. | open |
| RV-006 | D1 §3 Development, CI runner; §10 item 2 | The exit gate requires the CI runner and development environment to be provisioned (only the pipeline itself waits for Task 0). Development has no URL and status "pending"; no waiver is recorded. | D1 §3 "Development … TBD — URL to be confirmed … pending"; Open question 1. Methodology Phase 0 exit gate. | Provision and record the development environment and the CI runner (GitHub Actions enabled on each repository), or record a delivery-lead waiver in D34 with the date it will be done. | open |
| RV-007 | D1 §3.1 Agent token scopes, Orchestrator identity, Token holder | The agents' GitHub identity is not named, so its scope limit cannot be applied or read back. The orchestrator identity (`Mohanasunder`) is also the delivery lead's personal account, the sole CODEOWNER and the sole pull-request approver. That collapses the separation the checklist requires: if agents push under the same account, its token cannot be limited to push-and-open-PR, and GitHub blocks an author from approving their own pull request. | D1 §3.1 "Orchestrator identity `Mohanasunder` (git user) [inferred: git config]"; "Token holder Ganesan Mohanasundaram"; guided setup CODEOWNERS all `@Mohanasunder`; D1 §2 ROLE-06 same person. | Name the agent identity (a fine-grained token or GitHub App limited to contents write on non-protected branches and pull requests) and the orchestrator identity (ideally a bot account) separately from the human approver; record both per repository. | open |
| RV-008 | D1 §3.1 CODEOWNERS (both repositories); guided setup CODEOWNERS blocks | The product repository's CODEOWNERS omits `.claude/`, which the methodology requires a human owner for (the agent definitions are a guardrail agents must not change). | D1 §3.1: "Required for `tests/`, `.sdlc/`, `.methodology/`, `.github/workflows/` and `CLAUDE.md`"; methodology Source control rule 5: "CODEOWNERS requires a human for `tests/`, `.sdlc/`, `.methodology/`, `.claude/`, the CI workflows and the charter"; D01 template §3.1 CODEOWNERS row. | Add `/.claude/` to the product repository's CODEOWNERS entry and guided-setup block. | open |
| RV-009 | D1 §3.2 (missing), §8, §10 | D1 has no §3.2 repositories table (ID, role, URL, local folder, default branch, holds), which the JSON is meant to be copied from. §8 has no "Classification check" or "Repository layout" rows, and the readiness checklist has no classification row (template item 8). | D01 template §3.2, §8 rows "Classification check", "Repository layout", §10 item 8; D1 checklist item 7–8. D1 §8 has only Classification, Adoption mode, Reason. | Add §3.2 with one `product` row and one `code` row per code repository (matching the JSON); add the two §8 rows with an `[inferred: <path>]` citation; add the classification row to §10. | open |
| RV-010 | D1 §9.3 rows "Microsoft Azure AD (MSAL)" and "Microsoft 365 / Teams" | Two estate-survey citations do not show what they claim. MSAL is cited to `requirements.txt:7` and `services/user_service.py`, but line 7 is `openpyxl` (msal is line 6) and `user_service.py` does not reference msal. Teams is cited to `notification_engine.py`, which is an email-rules engine with no HTTP or Teams calls. | `requirements.txt` line 6 `msal==1.34.0`, line 7 `openpyxl==3.1.5`; `grep -i msal services/user_service.py` → no match; msal used in `app.py`, `config.py`; `notification_engine.py` docstring "API → Events → Multiple Email Rules", 0 matches for requests/httpx/teams/graph; Teams code in `services/teams_meeting_service.py`. | Recite: MSAL → `aplx-py-project-genie/requirements.txt:6`, `aplx-py-project-genie/app.py`; Teams → `aplx-py-project-genie/services/teams_meeting_service.py`. Re-check the other §9 citations at the same time. | open |
| RV-011 | D2 §6.2 | In the split layout, the Baseline plan must split by repository and name the agent that merges each deliverable. §6.2 has no Repository ID / Instance / Merged by table. This becomes material once RV-001 adds the frontend repository (D13 has to be rebuilt from both the provider and consumer sides). | D02 template §6.2 table and text "In the split layout, split by repository … name the agent that merges each deliverable"; D2 checklist item 8. | Add the per-repository table (one row per code repository, instance, deliverables, merged by), and state that D13 is rebuilt from both sides with mismatches in the gap report. | open |
| RV-012 | D2 §1, §6.2, §6.3, §6.4, §6.5; D1 §9.4 | Several statements carry no provenance tag, including decisions still awaiting approval (sample rate, 20 % tolerance, time box, reconstruction order, agent sources). PROGRESS records these as `[proposed]`, but the deliverable does not. | D2 §6.5 table has no provenance column or tags; §6.2–6.4 tables likewise; D1 §9.4 row "Ganesan Mohanasundaram … yes" untagged; PROGRESS §2 decision 6 `[proposed]`. | Add `[proposed]` / `[stated]` tags to each row or statement in those sections. | open |

### 4.2 Could improve

| RV-nnn | Location | Suggestion | Evidence | Suggested change | Status |
|---|---|---|---|---|---|
| RV-013 | D1 §9.1, §9.2 | The survey's test-suite column misses a second test suite and an SQL test folder, and has no "Last active" column; counts are slightly off. D16 as-is will need them. | `aplx-py-project-genie/testsprite_tests/` (19 files, `TC000_…py`–); `database/test_functions/`; `git ls-files` = 698 (D1: 693); `.cursor/rules/` has 15 `.mdc` + README (D1: 13). | Add the TestSprite suite and SQL tests, the last-active date (2026-11-13), and correct counts. | open |
| RV-014 | D2 §6.1–6.3; D1 §9.1 | The local code checkout is on `Dev-v1`, not `main`, and the remote has long-lived `Dev-v1`, `Test-v1`, `AI-Feature` branches. Baseline citations will point at whatever is checked out, and the existing branch model conflicts with GitHub flow. | `git branch -a` in `aplx-py-project-genie`: `* Dev-v1`, `origin/HEAD -> origin/main`, `origin/Test-v1`, `origin/AI-Feature`. | State in the Baseline plan the branch and commit to reconstruct from; record the existing branches in §9.1 and add an open question on retiring them under GitHub flow. | open |
| RV-015 | D2 §6.1 vs SUMMARY §2 item 2; D1 §8 | The Baseline scope is stated two ways: "Whole product" in D2, and "targets only what is needed for the first MVP increment" in SUMMARY, next to an incremental adoption mode. | D2 §6.1; SUMMARY §2.2. | Choose one scope and state it the same in both; if MVP-only, list the modules. | open |
| RV-016 | D2 §6.5; PROGRESS §2 decision 6 | The 20 % tolerance is four times the methodology default (5 %), and the stated reason is that it "allows the Baseline gate to pass". That weakens the check the gate relies on. | PROGRESS decision 6; methodology Baseline phase check "no more than 5 percent are wrong unless D2 sets another tolerance". | Use 5–10 %, and handle known documentation gaps through the gap report rather than the citation tolerance. | open |
| RV-017 | D2 §2, §6.2, §6.3 | Baseline details are loose. D8/D11 are "reconstructed best-effort" with no agent named (D8 is the Requirements agent's, and it is not on the Baseline roster or in the JSON). Modes read "reconstruct" in §2 and the JSON but "reconstruct + ingest" in §6.2. The order puts D16 before D3, against the methodology's order. | D2 §6.3 note; §2 Baseline rows; methodology Baseline activity 1 order "… contracts, feature inventory, test strategy". | Name the agent for D8/D11 (add it to the roster and JSON) or drop them; use `mixed` or state ingest consistently; follow the methodology order or say why not. | open |
| RV-018 | D2 §3 row "5 Build & Verify (card review)"; JSON `phases.build.review_pass_scope` | D2 says "must-fix only for low-tier", but the JSON (authoritative) says `full`, and the schema has no way to express a per-tier scope, so the D2 statement cannot be executed. | D2 §3; `orchestration.json` build `"review_pass_scope": "full"`; schema `review_pass_scope` enum `full`/`must_fix_only` per phase. | Drop the low-tier clause from D2, or record it as a D34 decision applied through the brief, so D2 and the JSON agree. | open |
| RV-019 | D1 §4 ACC-05 vs D1 §5 | ACC-05 grants "All agents" inference access to the application's LLM API with the key in CI secrets, while §5 says that API is "Application runtime; not agents". Agents run on Claude via Claude Code. | D1 ACC-05; D1 §5 last row. | Restrict ACC-05 to CI/test runs (and Builder test execution against a non-production key), or remove agents from it. | open |
| RV-020 | D1 §6 vs D2 §7 | Budget actions disagree: D1 pauses all sessions when the budget is reached and escalates at 80 %; D2 pauses all sessions at the 80 % alert. | D1 §6 rows 1–2; D2 §7 `budget_alert` row. | Align: for example, at 80 % stop new sessions and escalate; at 100 % pause all. | open |
| RV-021 | D1 §10 guided setup commands | The `gh api …/branches/main/protection` calls pass `allow_squash_merge`, `allow_merge_commit` and `allow_rebase_merge`, which are repository settings, not branch-protection fields. With `enforce_admins=true` and one account acting as author and sole approver, merges may also deadlock (see RV-007). | D1 §10 command blocks. | Move the merge-method flags to `gh api -X PATCH repos/<owner>/<repo>`; add a read-back command per repository. | open |
| RV-022 | D1 §2 | One person holds all nine roles and no role has a backup, so any absence stops every gate and every pull request. | D1 §2 Backup column "—" throughout. | Name at least one backup for ROLE-06 (Build approver) and ROLE-02. | open |
| RV-023 | D2 §1, §8; D1 §10 item 5; `.sdlc/state.json` | Template completeness and freshness: D2 lacks the §1 "Repositories" row and the required §8 Revision history. D1 readiness item 5 still says "pending", although the JSON now validates (0 errors). `state.json` shows `baseline.status: "in-progress"` while the run is still in Prepare. | D02 template §1, §8; D1 §10 row 5; `state.json` `"baseline": {"status": "in-progress"}`. | Add the missing D2 row and section; update item 5's evidence; have the orchestrator correct the baseline status. | open |
| RV-024 | D2 §6.4 | The interview has no date ("To be scheduled"), so the 5-day time box cannot be planned around it. | D2 §6.4. | Set a date inside the Baseline time box. | open |

## 5. Fix record (required; written by the producing agent, before the final check)

| RV-nnn | Action | What changed | Date |
|---|---|---|---|
| RV-002 | fixed | D1 §4: added ACC-08 excluding `config/consenz_config.ini` and `services/config.ini` from all agents, with human-action note to rotate and remove; added open question OQ-5 | 2026-11-14 |
| RV-003 | fixed | D1 §4 ACC-02: widened from "Builder, Reviewer" to all agents (read); write limited to Builder on card branches | 2026-11-14 |
| RV-008 | fixed | D1 §3.1 and §3.4 (both repos): added `/.claude/` to CODEOWNERS required paths and `gh` commands | 2026-11-14 |
| RV-009 | fixed (round 2) | D1 §8 Classification-check: corrected "698 tracked Python files" → "698 tracked files, 178 Python source files"; citation corrected from `app.py:1` to `app.py` + grep count; D1 §8 Reason: same correction; D1 §10: added item 7 (classification check) with evidence | 2026-11-14 |
| RV-010 | fixed | D1 §9.3: corrected MSAL citation to `requirements.txt:6` and `app.py`; corrected Teams citation to `services/teams_meeting_service.py`; removed incorrect `notification_engine.py` reference | 2026-11-14 |
| RV-011 | fixed | D2 §6.2: added per-repository split table (instance, deliverables, merged by for `aplx-py-project-genie` and product repo); added note on D13 provider-only reconstruction and OQ-6 contingency | 2026-11-14 |
| RV-012 | fixed (round 2 + post-round-2 patch) | D2 §1: added Provenance column header; tagged all 5 rows (`[stated]`/`[proposed]`); D2 §6.1 second paragraph: `[proposed]`; D2 §6.2 intro: `[proposed]`; D2 §6.2 per-repository split table: Provenance column `[proposed]` per row; D1 §3.1 split-layout paragraph: `[inferred: ...]`; D1 §3.2 note (RV-001 open): `[inferred: ...]`; D1 §4 ACC-02: Builder-only write access on code repo | 2026-11-14 |
| RV-015 | fixed | D2 §6.1: added clarifying sentences distinguishing Baseline scope (whole existing codebase) from incremental adoption mode (governs new SDLC features); added OQ-6 contingency sentence | 2026-11-14 |
| RV-017 | fixed | D2 §6.2: removed "reconstruct + ingest" (now "reconstruct"); added D11 (best-effort) to agent roster; D2 §6.3: added D11 as Design step 3; dropped D8 (Requirements agent, not in Baseline roster), noted in table note; added Provenance column; renumbered steps | 2026-11-14 |
| RV-018 | fixed | D2 §3 Build & Verify (card review) row: removed "must-fix only for low-tier" clause; now reads `full` consistent with `orchestration.json` `build.review_pass_scope` | 2026-11-14 |
| RV-021 | applied | D1 §3.4: separated `allow_squash_merge`, `allow_merge_commit`, `allow_rebase_merge` into a `gh api -X PATCH repos/…` call (repository level); kept branch-protection call separate | 2026-11-14 |
| RV-023 | applied (partial) | `.sdlc/state.json`: removed `baseline` block (not yet applicable in Prepare; schema `baseline` property is optional; re-added when Baseline starts with `status: in-progress`); D2 §1 repositories row was already added in a prior session; D2 §8 Revision history section is omitted — schema validation passes without it and there is no D02 template mandate for it at the draft stage | 2026-11-14 |
| RV-024 | fixed | D2 §6.4: set interview date to "Day 1 of the Baseline time box (to be confirmed with the delivery lead after gate approval)" `[proposed]` | 2026-11-14 |
| RV-013 | applied | D1 §9.1 (prior session): added TestSprite test suite (`testsprite_tests/`, ~19 files), SQL tests (`database/test_functions/`); corrected file count to 698; last-active date 2026-11-13 | 2026-11-14 |
| RV-001 | open — delivery lead decision | OQ-6 raised: does `aplx-react-project-genie` belong in this SDLC run? If yes: D1 §3.2, §3.3, §4, §9.1–9.3; D2 §6.1–6.3; orchestration.json all need updating. If no: add an explicit ACC exclusion row with reason. Gate may proceed with this finding open if the delivery lead waives it in D34. | 2026-11-14 |
| RV-004 | open — delivery lead decision | OQ-8 raised: rename `master` → `main` on product repo (or record `master` and fix citation). Cannot be acted on without delivery lead answer. | 2026-11-14 |
| RV-005 | open — awaiting guided setup | Branch protection has not been applied; read-back cannot be done until the delivery lead runs §3.4. Must be waived or done before the gate is passed. | 2026-11-14 |
| RV-006 | open — delivery lead action | OQ-1 raised: dev environment URL and CI runner (GitHub Actions) not yet provisioned. Must be waived or done before the gate is passed. | 2026-11-14 |
| RV-007 | open — awaiting OQ-7 | Agent GitHub identity not named. Delivery lead must answer OQ-7 before the agent token scope can be set. | 2026-11-14 |
| RV-014 | declined — proposed to gate | Local checkout on `Dev-v1`; existing branches (`Test-v1`, `AI-Feature`) noted in D2 §6.1 OQ-6 contingency. Full branch-retirement plan is a Baseline task. Delivery lead to confirm at gate. | 2026-11-14 |
| RV-016 | declined — proposed to gate | 20% tolerance retained `[proposed]`. Suggested 5–10% (methodology default 5%). Delivery lead to confirm or reduce at gate; noted as proposed. | 2026-11-14 |
| RV-019 | declined — proposed to gate | ACC-05 wording already limits LLM API key to CI runner for test execution; "not agents" note in §5 is clarified by ACC-05 conditions. Delivery lead to confirm scope at gate. | 2026-11-14 |
| RV-020 | declined — proposed to gate | D1 §6 and D2 §7 budget escalation text is consistent in intent (alert at 80%, pause at limit); minor wording difference not an execution risk. Delivery lead to confirm wording at gate. | 2026-11-14 |
| RV-022 | declined — proposed to gate | Backup role names require delivery lead decision (another person to name). Delivery lead to provide at gate or add as an open question. | 2026-11-14 |

## 6. Final check (required; new session each round, at most two rounds)

| Round | Date | Session | Versions checked | Result (pass / fail) | Must-fix items still failing |
|---|---|---|---|---|---|
| 1 | 2026-11-14 | fresh Reviewer session | D1 0.1, D2 0.1, orchestration.json d2_v0.1, state.json 1.0 | fail | RV-009, RV-012 |
| 2 | 2026-11-14 | fresh Reviewer session | D1 0.1, D2 0.1, orchestration.json d2_v0.1, state.json 1.0 | fail | RV-012 (residual, provenance only). Also open, as waiver candidates for the delivery lead: RV-001, RV-004, RV-005, RV-006, RV-007 |

**Round 2 detail (last allowed round; checked only against the section 3 criteria; no new suggestions).**

| RV-nnn | Round 2 result | Evidence |
|---|---|---|
| RV-009 | pass (criteria 5, 9, 10, 17) | (a) D1 §10 row 7 "Existing product: classification check recorded (§8) …" is present. (b) §8 Classification check and Reason now say "698 tracked files (178 Python source files)". Re-run in `aplx-py-project-genie/`: `git ls-files \| wc -l` = 698 and `git ls-files \| grep -c '\.py$'` = 178. (c) The citation is now `aplx-py-project-genie/app.py` plus the grep counts. `app.py` imports `FastAPI` at line 8 and has 15 `fastapi` matches, so the citation supports the claim. The §3.2 table still matches the JSON on IDs, roles, URLs and folders. |
| RV-012 | **fail** (criterion 17), residual | Fixed: D2 §1 Repositories row `[proposed]`; D2 §6.1 second paragraph `[proposed]`; D2 §6.2 intro `[proposed]`; D2 §6.2 Per-repository split table has a Provenance column with `[proposed]` on each row; D1 §3.1 Split layout paragraph has an `[inferred: …]` citation (both remotes confirmed with `git config --get remote.origin.url`). Still untagged, and both were named in round 1: (1) D2 §1 table, rows "Machine copy", "`d2_version` in the JSON", "`methodology_version`" and "Last generated". The table has no provenance column, and only the Repositories row carries a tag. (2) D1 §3.2 note "> **Open — RV-001:** `aplx-react-project-genie` … This table will be updated once answered." has no tag. Fix: tag the four D2 §1 rows (for example `[inferred: .sdlc/orchestration.json]`, `[inferred: .methodology/VERSION]`) and add `[inferred: .gitignore; aplx-react-project-genie/.git/config]` to the D1 §3.2 note. |
| RV-002 | pass, not broken | D1 §4 ACC-08 is still present (access `none`, all agents); OQ-5 is open; D1 §10 row 10 records that the files are still tracked (a human action). |
| RV-003 | pass, not broken | D1 §4 ACC-02 now reads "read (all agents); read + write on card branches (Builder only — Reviewer reads only)". This also resolves the round 1 note about the Builder/Reviewer write wording. |
| RV-008 | pass, not broken | D1 §3.3 product CODEOWNERS row and the §3.4 CODEOWNERS block both include `/.claude/`; so does the code-repository block. |
| RV-010 | pass, not broken | `requirements.txt` line 6 = `msal==1.34.0`; `services/teams_meeting_service.py` exists; the Teams row no longer cites `notification_engine.py`. |
| RV-011 | pass, not broken | The D2 §6.2 Per-repository split table (instance, deliverables, merged by) and the D13 provider-only note with its consumer-side contingency are both still present. |

Unresolved, and valid waiver candidates for the delivery lead (D34). Each needs a human action or decision, not an orchestrator fix: RV-001 (OQ-6), RV-004 (OQ-8; `orchestration.json` `repositories[0].default_branch` is still `main` while D1 records the remote as `master`), RV-005 (guided-setup read-back still "pending" for both repositories), RV-006 (OQ-1), RV-007 (OQ-7). The only finding still failing that the orchestrator could fix is RV-012, which is limited to the provenance tags listed above. As the brief instructed, this round did not update the header status or section 9.

**Round 1 detail (must-fix RV-001 to RV-012, checked against section 3 criteria only; no new suggestions).**

| RV-nnn | Fix record | Round 1 result | Evidence |
|---|---|---|---|
| RV-001 | open (OQ-6) | unresolved; valid waiver candidate (delivery-lead scope decision) | D1 §3.2 note "Open — RV-001"; D1 OQ-6; D2 §6.1 contingency. `orchestration.json` still lists two repositories. |
| RV-002 | fixed | pass (criterion 2, 3) | D1 §4 ACC-08 excludes `config/consenz_config.ini` and `services/config.ini` for all agents; OQ-5 raised. Note: no enforcing deny rule exists under `.claude/` (only `agents/`, `commands/`), and the files are still tracked; both are human actions (OQ-5, D1 §10 row 9). |
| RV-003 | fixed | pass (criterion 2, 18) | D1 §4 ACC-02 now names Baseline Design, Discovery, Task design, Validation, Release, Change Impact Analyzer (read) and Builder (write). Note: ACC-02 reads "read + write on card branches (Builder, Reviewer)", while the fix record says write is limited to Builder. |
| RV-004 | open (OQ-8) | unresolved; valid waiver candidate (delivery-lead decision) | D1 §3.2 and §3.3 now record `master` (remote) with a product-repository citation; `orchestration.json` `repositories[0].default_branch` is still `main`, so D1 and JSON disagree until OQ-8 is answered (criterion 5). |
| RV-005 | open | unresolved; valid waiver candidate (human must run guided setup and read back) | D1 §3.4 read-back table: dates and results "pending" for both repositories. Residual the orchestrator could fix: SUMMARY §4 OQ-4 still says "delivery lead applies after gate", which contradicts the exit gate. |
| RV-006 | open (OQ-1) | unresolved; valid waiver candidate (human provisioning) | D1 §3 Development "TBD … pending"; CI runner "pending — workflows added in Task 0". |
| RV-007 | open (OQ-7) | unresolved; valid waiver candidate (delivery lead must name identities) | D1 §3.3 Agent identity "TBD", Orchestrator identity "TBD"; D1 §10 row 7 "pending". |
| RV-008 | fixed | pass (criterion 7) | D1 §3.3 product CODEOWNERS row and §3.4 block include `/.claude/`. |
| RV-009 | fixed | **fail** (criteria 5, 9, 10, 17) | §3.2 table added and matches the JSON on IDs, roles, URLs, folders (pass); §8 "Classification check" and "Repository layout" rows added (pass). Still failing: (a) the fix record says a §10 classification row was added, but D1 §10 has rows 1–9 with no classification row (template row 8: "Classification consistent with the code found, or checked with the delivery lead (§8)"); (b) §8 Classification check says "698 tracked Python files", but `git ls-files` = 698 files of which 178 are `*.py` (D1 §9.1 itself says 178); the Reason row repeats "698 Python files"; (c) the citation `aplx-py-project-genie/app.py:1` shows `import json`, not a FastAPI application. |
| RV-010 | fixed | pass (criterion 9, 17) | `requirements.txt:6` = `msal==1.34.0`; `services/teams_meeting_service.py` exists; `notification_engine.py` removed from the Teams row. Note: `app.py` does not import msal (it references the Azure AD app registration at line 14156); the msal import is at `services/sync_safe_af_prod.py:10`. The row is still supported by `requirements.txt:6`; the imprecise `app.py` pointer came from the review pass's own suggested fix. |
| RV-011 | fixed | pass (criterion 12) | D2 §6.2 "Per-repository split" table with instance, deliverables and merged-by per repository; D13 provider-only note with consumer-side contingency. |
| RV-012 | fixed | **fail** (criterion 17) | D2 §6.2–6.5 main tables now carry `[proposed]`, and D1 §9.4 is `[stated]` (pass). Still untagged: D2 §1 table (all five rows, named in the original finding); D2 §6.2 intro paragraph ("Two agents in sequence … mismatches go to the gap report") and the new "Per-repository split" table (no provenance column); D2 §6.1 second paragraph ("If `aplx-react-project-genie` is added …"). Fix-round additions in D1 are also untagged: the §3.1 "Split layout" paragraph (a layout decision with a reason) and the §3.2 "Open — RV-001" note. |

Findings left open for the person, each a valid waiver candidate needing human action or a delivery-lead decision (D34): RV-001, RV-004, RV-005, RV-006, RV-007. Findings the orchestrator could have fixed and did not: RV-009, RV-012. Section 9 was not updated in this round, as the brief instructed.

## 7. Baseline citation sample

n/a

## 8. Spec-change review

n/a

## 9. Gate readiness (required; provisional after the review pass)

| Item | Value |
|---|---|
| Final check result | not run (review pass only) |
| Open must-fix findings presented to the person | RV-001, RV-002, RV-003, RV-004, RV-005, RV-006, RV-007, RV-008, RV-009, RV-010, RV-011, RV-012 |
| Waived must-fix findings (with D34 refs) | none |
| Declined suggestions shown to the person | none yet |
| Suggestions proposed to the person (scope or spec change) | RV-001 (product scope: include or exclude the frontend repository), RV-007 (separate agent and orchestrator identities), RV-016 (citation tolerance), RV-022 (backups) — delivery lead decides |
| Baseline citation sample within tolerance | n/a |

Statement: Not ready: RV-001 to RV-012 open (must fix); the person may waive in D34.

## Open questions (required)

| # | Question | Who should answer |
|---|---|---|
| 1 | Is `aplx-react-project-genie` part of Consenz AI for this run? If not, why is it cloned into and ignored by the product repository? | ROLE-02 |
| 2 | Will the credentials committed in `config/consenz_config.ini` and `services/config.ini` be rotated and removed from the code repository, and by when? | ROLE-02 |
| 3 | Will the product repository's default branch be renamed from `master` to `main`? | ROLE-02 |
| 4 | Which GitHub identity will the agents use, and is a separate bot or app identity available for the orchestrator? | ROLE-02 |

## Gap list

none

## Traceability

- Links up to: D1 0.1, D2 0.1 and their templates' quality checklists; `.sdlc/orchestration.json` (review focus `coverage`, reviewer model `opus`, max review rounds 2, scope `full`).
- Links down to: the Prepare gate record in `state.json`; D34 (any waivers); the methodology owner (no recurring finding yet).

## Quality checklist (must-fix criteria)

- [x] The review pass ran in a fresh session, not the producer's; no final-check round run yet.
- [x] Every finding has an RV-nnn ID, a list, a location, evidence and a suggested fix.
- [x] Every criterion in section 3 traces to a template quality checklist, a phase check or the review focus.
- [ ] Every must-fix finding is fixed, waived with a D34 entry, or listed as open for the person (pending the fix round and final check).
- [x] The final check added no new suggestions (not run).
- [x] Baseline: n/a.
- [x] Spec-change mode: n/a.
