---
id: D31
title: Deployment runbook, including rollback
phase: 7
release: <MVP | R2 | hotfix TASK-H-nnn>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D10, D11, D15, D17, D26, D27, D28, D29, D30]
mode: create                 # create | ingest | reconstruct | mixed
---

# D31 — Deployment runbook: <product name>, <release>

**Purpose:** Give the human a step-by-step procedure to promote the validated candidate from staging to production through the CI pipeline, verify it, and roll back if needed, with the go/no-go recorded; approved by the human in Release & Learn, who also makes the go/no-go call.

**Promotion, not a first deployment:** CI has deployed every accepted card to the shared development environment since Task 0, and the candidate has run on staging through Validate. This runbook promotes that same artifact.

**Provenance legend:** every step, rule or fact ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Production deploy job: `deploy-prod`, manual approval required [inferred: .github/workflows/release.yml:42]`.

## 1. Release identity (required)

| Item | Value | Provenance |
|---|---|---|
| Release | <MVP | R2 | hotfix TASK-H-nnn> | [stated: D5] |
| Candidate (artifact / tag / sha) promoted | <value, identical to D26 §1> | [inferred: <git ref>] |
| Split layout only: release tag on every repository | The orchestrator tags every repository in D1 §3.2 with the same release tag (`release/<release>`) at the commits of the green integration run that is the release candidate: <repository ID: sha, ...> | [inferred: .sdlc/state.json last_green_integration; git tags] |
| Previous production release tag | <tag> (rollback target; split layout: the same tag in every repository) | [inferred: <git ref>] |
| Branch | <main | hotfix branch from <release tag>> | [inferred: <git ref>] |
| `.sdlc/` state at tag | <test-lock.json and pending.json hashes> | [inferred: .sdlc/] |
| Planned window | <yyyy-mm-dd hh:mm–hh:mm tz> | [stated] |
| Runbook owner / executor | <name> | [stated] |

## 2. Pipeline and environments (required)

From the deployment view in D10 and the CI pipeline built in Task 0.

| Environment | Purpose | Deployed by | Trigger | Config source | Provenance |
|---|---|---|---|---|---|
| Development (shared) | Every accepted card | CI | Card acceptance (not hotfix branches) | <infra/...> | [inferred: <ci workflow:line>] |
| Staging | Release candidate, Validate; hotfix branch takes precedence | CI | <trigger> | <infra/...> | [inferred: <ci workflow:line>] |
| Production | Validated candidate | CI, triggered by a human after the go decision | <manual job / approval step> | <infra/...> | [inferred: <ci workflow:line>] |

### 2.1 CI credentials and access (required)

Credentials are provisioned by a human; Builder sessions never read or write secrets or production configuration (D17 forbidden actions).

| Credential / access | Used by job | Provisioned by | Stored in | Rotation / expiry | Provenance |
|---|---|---|---|---|---|
| <name> | <job> | <name, yyyy-mm-dd> | <secret store, never the repository> | <date or policy> | [stated] |

## 3. Go/no-go (required)

Held before promotion. The decision is recorded here, in D34 and in `state.json`.

| Criterion | Evidence | Met? | Provenance |
|---|---|---|---|
| Validate gate approved: D26 reviewed, no open blocking defects | <D26 approval row> | <yes / no> | [inferred: D26] |
| Residual risk judged acceptable (D27 §7), conditions met | <D27 §7> | <yes / no> | [inferred: D27] |
| No traceability gaps across the committed set (D28) | <D28 approval row> | <yes / no> | [inferred: D28] |
| UAT signed off (D29 §7) | <D29 §7> | <yes / no> | [inferred: D29] |
| Release notes approved (D30) | <D30 approval row> | <yes / no> | [inferred: D30] |
| Operational runbook approved (D32), on-call named | <D32 approval row> | <yes / no> | [inferred: D32] |
| Rollback rehearsed on staging | <date, result> | <yes / no> | [stated] |
| Conditions from D27 / D29 sign-off closed | <cards accepted> | <yes / no / n/a> | [inferred: docs/traceability.csv] |

| Decision | Value |
|---|---|
| Go / no-go | <go | no-go> [confirmed] |
| Decided by / on | <name>, <yyyy-mm-dd hh:mm> [confirmed] |
| Conditions attached | <none | list> [confirmed] |
| D34 entry | <D34 ref> |

## 4. Pre-promotion checks (required)

| # | Check | Command / where | Expected | Provenance |
|---|---|---|---|---|
| 1 | Candidate on staging is the tagged artifact (split layout: every repository's deployed commit matches its tagged commit in §1) | <command> | <sha matches §1> | [inferred: <ci workflow>] |
| 2 | Lock manifest and pending registry verified by CI on the tag (split layout: by each repository's CI on its tag, plus a green integration run on the tagged commits) | <ci check> | green | [inferred: <ci workflow>] |
| 3 | Nightly run on the candidate green | <events.json> | green | [inferred: .sdlc/events.json] |
| 4 | Database backup / snapshot taken | <command> | <snapshot id> | [stated: <infra/...>] |
| 5 | Feature flags for deferred-built code set per D28 §5 | <flag store> | <flags off> | [inferred: D28 §5] |
| 6 | Stakeholders notified, window confirmed | <channel> | ack | [stated] |

## 5. Promotion steps (required)

Executed by the human (or by CI on the human's trigger), in order. Each step names the command, the expected result and the check that proves it.

| # | Step | Command / action | Expected result | Checked by | Provenance |
|---|---|---|---|---|---|
| 1 | Trigger production deploy job for <tag> (split layout: one job per repository, in the order D10 sets, e.g. backend before frontend so the provider serves the contract before its consumer calls it) | <ci command or UI action> | job starts, references <sha> | <log> | [inferred: <ci workflow:line>] |
| 2 | Run data migrations (if any) | <job step> | <n migrations applied, reversible: yes / no> | <log> | [inferred: <migrations path>] |
| 3 | Deploy application | <job step> | <strategy: blue-green / rolling / canary at n %> | <health endpoint> | [stated: D10 / ADR-nnn] |
| 4 | Smoke test in production | <suite or manual checks> | <all pass> | <report> | [inferred: tests/...] |
| 5 | Shift traffic / complete rollout | <action> | 100 % on new version | <dashboard> | [stated] |
| 6 | Record deployment | append to `.sdlc/events.json`, D34, D30 §1 | entries present | <orchestrator> | [stated] |

## 6. Post-promotion verification (required)

| # | Post-deploy check | How | Threshold | Watch period | Provenance |
|---|---|---|---|---|---|
| 1 | Key journeys work (one per Business feature) | <manual or synthetic check per F-nn> | pass | immediately | [inferred: D29 scripts] |
| 2 | Error rate | <dashboard, D32> | <≤ NFR-nn target> | <n minutes / hours> | [stated: D8] |
| 3 | Latency | <dashboard, D32> | <NFR-nn target> | <period> | [stated: D8] |
| 4 | Alerts quiet | <alert console> | no new critical alerts | <period> | [stated: D32] |

## 7. Rollback (required)

Decision rule, procedure and verification. Rollback target is the previous production release tag in section 1.

| Item | Value | Provenance |
|---|---|---|
| Rollback trigger | <any post-promotion threshold breached within the watch period; a Sev-1 incident; human call> | [stated] |
| Decided by | <name / role> | [stated] |
| Data migrations reversible? | <yes: down migrations tested on staging on yyyy-mm-dd | no: forward-fix only, see §8> | [inferred: <migrations path>] |
| Rehearsed on staging | <yyyy-mm-dd, result> | [stated] |

| # | Rollback step | Command / action | Expected result | Provenance |
|---|---|---|---|---|
| 1 | Shift traffic back / redeploy <previous tag> (split layout: in every repository that was promoted, consumers first) | <command> | previous version serving | [inferred: <ci workflow:line>] |
| 2 | Reverse migrations (if reversible) | <command> | schema at previous tag | [inferred: <migrations path>] |
| 3 | Restore data from snapshot (only if required) | <command> | <snapshot id> restored | [stated] |
| 4 | Smoke test | <suite> | pass | [inferred: tests/...] |
| 5 | Record rollback | `.sdlc/events.json`, D33 incident, D34 | entries present | [stated] |

## 8. Hotfix branch rules (required)

Applies when this runbook is executed for a hotfix release, or when a hotfix follows this release.

| Rule | Value for this product | Provenance |
|---|---|---|
| Card ID range | TASK-H-nnn (reserved) | [stated: methodology] |
| Branch from | production release tag <tag>, carrying that tag's `.sdlc/` state; split layout: in the affected repository, from its copy of the release tag | [stated: methodology] |
| Development deploy | skipped | [stated: methodology] |
| Staging | hotfix branch takes precedence over any release candidate; targeted Validate (affected suites plus smoke test) | [stated: methodology] |
| Go decision | required, recorded in D34 and `state.json` | [stated: methodology] |
| Promotion | this runbook, sections 4–7 | [stated] |
| Merge back | to main under the three-way merge of `test-lock.json` and `pending.json`; orchestrator reconciles | [stated: methodology] |
| Documents updated | D30, D31, D33 and D28 for the hotfix | [stated: methodology] |
| Branch naming / commands | <hotfix/TASK-H-nnn>, <commands> | [inferred: D17 Commands] |

## 9. Contacts and communication (required)

| Role | Name | Reach | When |
|---|---|---|---|
| Release executor | <name> | <channel> | during window |
| Go/no-go approver | <name> | <channel> | before and during |
| On-call (D32) | <name> | <channel> | watch period |
| Stakeholder announcement | <name> | <channel> | after verification |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <architect / operations / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: D10 deployment view, ADR-nnn (deployment strategy), D15 controls, D17 forbidden actions and Commands, NFR-nn thresholds (D8), D26–D30, TASK-000 (pipeline), TASK-H-nnn.
- Links down to: `.sdlc/events.json` deployment entries, D34 go/no-go and override entries, D32 watch items, D33 incidents (rollback).

## Quality checklist (must-fix criteria)

Used by the Release agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Prerequisites list every credential and approval, held by people, not agents.
- [ ] Every step has a command, an expected result and who runs it.
- [ ] Post-deploy verification has thresholds and a watch period.
- [ ] Rollback is written as numbered steps and was rehearsed on staging (prerequisites row).
- [ ] The go/no-go decision records the person, the date and the evidence (D26–D30).
- [ ] Split layout: every repository carries the same release tag at the release candidate's commits, and promotion and rollback name the order across repositories.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Release & Learn. Produced by: Release agent. Approved by: the human in Release & Learn (approves the runbook and makes the go/no-go call; the go decision is recorded before any deployment).
Create mode: start from D10 (deployment view), the ADRs on deployment strategy, the CI pipeline built in Task 0 and the infra/ configuration, plus D26–D30 for the go/no-go evidence. Write promotion, verification and rollback as numbered steps with commands and checks; name the human-triggered production job; list every credential as provisioned by a human and stored outside the repository; fill the hotfix rules for this product. Rehearse rollback on staging before the go/no-go and record the date. Leave the decision rows to the human.
Ingest mode: sources are existing runbooks, deployment checklists and ops wiki pages. Map steps into sections 4–7 with [inferred: <document>]; put any step the sources assume but do not state (backup, rollback verification, credential owner) in the Gap list.
Reconstruct mode: read deployment scripts, pipeline definitions, infrastructure config and migration folders, citing file and line. Jobs, triggers, environments and migration reversibility can be inferred; windows, approvers, rollback triggers and credential owners cannot and go in the Gap list.
Must not: deploy without a recorded go decision; read, write or print secrets or production configuration; run the production deploy from an agent session (deployment runs through the CI pipeline, triggered by a human after the go decision); treat the production promotion as the first deployment.
Gate check: "Go/no-go approved before deployment." Activities: "Prepare release notes and the deployment runbook, including rollback"; "Promote the validated candidate from staging to production using the runbook, verify in production, and monitor. This is a promotion, not a first deployment." Hotfix: "the card (ID TASK-H-nnn) branches from the production release tag, carrying that tag's .sdlc/ state; it runs the normal loop without the development-environment deploy, then a targeted Validate on staging from that branch ... a go decision, and promotion; it is then merged back to main".
-->
