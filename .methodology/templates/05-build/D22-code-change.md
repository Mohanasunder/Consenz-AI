---
id: D22
title: Code change for <TASK-nnn>
phase: 5
release: <MVP | R2 | ...>
status: in-review            # in-review when the pull request is opened; approved when a person approves the pull request
version: 0.1
approved_by:
approved_on:
inputs: [D17, D19, D20, D21]
mode: create                 # create | reconstruct (extending existing code)
---

Purpose: the card's pull request, one per card, which carries the card's change for review against its task card at the depth its review tier requires; a person approves or rejects it (step 8), and the orchestrator alone squash-merges it on acceptance (step 9).

D22 is the pull request itself: the diff, the branch, the CI result and the link to the card. The pull request description follows `.github/pull_request_template.md` (methodology asset `templates/github/pull_request_template.md`): the change summary (D23) is its body and the Reviewer agent's card review (D24) is posted on it. This template lists what the pull request must show; sections below that the GitHub template does not hold go in the description under "Details". The pull request title is `<TASK-nnn>: <card title>`. D22 is exempt from provenance tags.

## Pull request (required)

| Field | Value |
|---|---|
| Repository | `<org/repo>` |
| Branch | `card/<TASK-nnn>` cut from `main` (hotfix: `card/<TASK-H-nnn>` from `release/<tag>`) |
| Base | `main` (hotfix: the release tag's branch, merged back to `main` afterwards) |
| Pull request | `#<n>` <link> |
| Opened by | Builder agent (agent token: push branches and open pull requests only) |
| Commits | free-form, each message starting with `<TASK-nnn>`; not reviewed one by one |
| CI result | <green \| red>, run `<id>` |
| Card review posted | review pass `<date>`, final check <pass \| fail>, round <1 \| 2> (D24) |
| CODEOWNERS approvals required | <none \| tests/ \| .sdlc/ \| .methodology/ \| .github/workflows/ \| CLAUDE.md> |
| Approved by (person) | <name>, `<yyyy-mm-dd>` (or the D2 low-risk acceptance option for a low-tier card: batch \| Reviewer-agent acceptance with sampling) |
| Merge | squash merge by the orchestrator identity only, in dependency order |
| Squash commit on `main` | `<sha>`, recorded in `docs/traceability.csv` |
| Rebases | <none \| date, reason: merge conflict; tests re-run, card review and approval repeated> |

## Card (required)

| Field | Value |
|---|---|
| Card | `<TASK-nnn>`: <title> (`<TASK-H-nnn>` for a hotfix) |
| Feature and release | `<F-nn>` <Business \| System \| Enabler>, <MVP \| R2>, story priority <Must \| Should \| Could> |
| Review tier / uncertainty | <High \| Medium \| Low> / <High \| Normal> |
| Position in feature | <first \| middle \| last \| first and last> |
| Spec versions built against | D6 <v>, D7 <v>, D12 <v>, D13 <v>, D17 <v> (as listed on the card) |
| Dependencies accepted | `<TASK-nnn, TASK-nnn>` |
| Test gate event(s) | `<EV-nnnnn>` (and `<EV-nnnnn>` re-approval if the card carried unlocks) |
| Change summary (D23) | `docs/05-build/summaries/<TASK-nnn>.md` |
| Review record (D24) | `docs/05-build/reviews/<TASK-nnn>.md` |

## Goal (required)

<One sentence copied from the card: the behavior delivered.>

## Requirements covered (required; enabling tasks use the checklist instead)

| Story | Criteria | Acceptance tests | Status |
|---|---|---|---|
| `<REQ-014>` | `<AC-014.1, AC-014.2>` | `<TC-014.1, TC-014.2>` | <passing> |

## Enabling-task checklist (optional; enabling tasks only)

| Check (from the card) | Links to | Result |
|---|---|---|
| <CI green on the skeleton> | `<TS-nn \| NFR-nn>` | <done \| not done> |

## Contracts implemented (required; "none" if the card lists none)

| CT-nn | Contract test | Was pending | Now passing |
|---|---|---|---|
| `<CT-07>` | `tests/contract/<file>` | <yes \| no> | <yes \| no> |

## Journey, NFR and characterization obligations (required)

| Obligation | ID | Expected by position / ownership | Result |
|---|---|---|---|
| Journey test written as failing | `<JT-Fnn-Rn>` | position first | <done \| n/a> |
| Journey test passing | `<JT-Fnn-Rn>` | position last | <passing \| n/a> |
| NFR tests owned | `<NFR-nn>` | pass at step 5, or nightly and registered pending | <passing \| pending nightly> |
| Characterization kept | `<CH-nnn>` | existing code only | <passing \| n/a> |
| Characterization retired | `<CH-nnn>` | unlock approved `<EV-nnnnn>` | <removed from lock \| n/a> |

## Files in scope respected (required)

| File or module | On the card's Files in scope | Change |
|---|---|---|
| `<src/orders/create.ts>` | yes | <added \| modified \| deleted> |
| `<tests/acceptance/orders/create-order.spec.ts>` | yes (approved at test gate) | added |

Files changed outside Files in scope: <none \| list, with the reason and why the card was not returned to Task Design>.

## Checks run (required)

All non-pending tests pass and only pending tests may fail. Nightly-tagged tests are excluded from this run.

| Check | Result | Run reference |
|---|---|---|
| Full test suite (non-pending) | <pass> | `<CI run ID>` |
| Pending tests still failing, as expected | `<list of IDs>` | |
| Unit coverage (D16 rule as restated in the charter) | <n % against target> | |
| Lint | <clean> | |
| Type check | <clean> | |
| Security scan | <clean \| findings listed in D23 known gaps> | |
| Lock manifest verified (`.sdlc/test-lock.json`) | <verified, no hash changes except logged unlocks> | |
| Pending registry consistent (`.sdlc/pending.json`) | <consistent> | |

## Dependencies added (required; "none")

| Dependency | Version | Approved by | Where recorded |
|---|---|---|---|
| <none> | | | <D34 \| card> |

## Deployment (required)

- On acceptance CI deploys this change to the shared development environment: <expected \| not applicable: hotfix branch, skips the development deploy>.
- Migrations touched: <tables>, so parallel cards touching the same tables must run in sequence.

## Deviations and known gaps (required)

- See D23. Summary: <one line, or "none">.

## Open questions (required)

- <what the reviewer must decide, and who: human approver, Design agent for a contract question>

## Gap list (required; "none" unless Reconstruct mode)

- <existing code the card had to extend that no document describes; filed as characterization or as a proposed defect card>

## Traceability (required)

- Up: `<F-nn>`, `<REQ-nnn>`, `<AC-nnn.n>`, `<CT-nn>`, `<NFR-nn>`, `<TS-nn>`, `<ADR-nnn>`
- Down: `<TASK-nnn>`, `<TC-nnn.n>`, `<JT-Fnn-Rn>`, code paths above; `docs/traceability.csv` rows updated: <yes>

## Quality checklist (must-fix criteria)

Used by the Builder's self-check, the Reviewer agent's final check and the person approving the pull request.

- [ ] One pull request for one card, from `card/<TASK-nnn>` cut from `main`; the title starts with the card ID.
- [ ] Every changed file is on the card's Files in scope, or the exception is explained.
- [ ] CI is green: all non-pending tests pass, only pending tests fail, lint, type checks, security scan and lock manifest clean.
- [ ] Every acceptance criterion the card covers has a passing test; contract, journey, NFR and characterization obligations are met.
- [ ] No dependency added without approval; no locked test changed outside a logged unlock.
- [ ] The description holds the change summary (D23) and the card review (review pass and final check) is posted.
- [ ] Nobody but the orchestrator merges, and only after a person approves (or the D2 low-risk option applies to a low-tier card).

<!-- AGENT GUIDANCE
Phase: Build & Verify. Produced by: Builder agent. Approved by: a person at the review gate (step 8, approve or reject the pull request), after the Reviewer agent's card review (review pass, Builder fixes, final check) recorded in D24 and posted on the pull request; the Reviewer agent never approves. Merged by: the orchestrator only, by squash merge, in dependency order (step 9).
Create mode: start from the charter (D17), the card, its context pack and the feature handoff note if one exists; nothing else. Implement until the approved tests pass, building the thinnest end-to-end path first, then widening, within Files in scope. Create the branch card/<TASK-nnn> from main, commit with messages starting with the card ID, push, and open one pull request using the repository's pull request template. Fill the description from the card fields and the step 5 check results; put D23 in the body and link D24 rather than repeating it. After the card review's must-fix list, fix on the same branch and push; the final check runs on the new head.
Ingest mode: not applicable (the Builder has no Ingest mode).
Reconstruct mode: when extending existing code, read it before writing; keep characterization tests passing; a changed convention or structure needs an ADR, never a side effect of a card. Cite the existing files read in the context section of D23.
Must not: edit approved tests (a needed change goes back to step 2 with a reason); touch files outside Files in scope; add dependencies unapproved; read or write secrets or production configuration; change contracts without an ADR; widen scope on its own (stop and write a blocker note in D23); deploy (CI deploys on acceptance); merge the pull request, push to main, or change branch protection, CODEOWNERS or workflows.
Gate check: "Exit gate (per task): Approved tests pass, all automated checks are clean, and the human accepts the change." "All non-pending tests must pass and only pending tests may fail; any other failure returns to step 4." "A card may not end with a pending entry it owns, with one exception: nightly NFR entries." Definition of done per the charter: unit coverage per D16, the card's pending contract tests pass, lint, type and security checks clean, journey and NFR obligations met, change summary written, traceability updated.
-->
