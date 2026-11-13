---
id: D30
title: Release notes
phase: 7
release: <MVP | R2 | hotfix TASK-H-nnn>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D23, D26, D27, D28, D29]
mode: create                 # create | ingest | reconstruct | mixed
---

# D30 — Release notes: <product name>, <release>

**Purpose:** Tell users and stakeholders, per feature, what this release delivers, what changed, what is known not to work and what was deferred, drawn from the specs and change summaries; approved by the human in Release & Learn before the go/no-go.

**Provenance legend:** every feature statement, change or known issue ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Orders can now be created from the job screen [stated: REQ-014; inferred: docs/05-build/summaries/TASK-007.md]`.

## 1. Release summary (required)

| Item | Value | Provenance |
|---|---|---|
| Release | <MVP | R2 | hotfix TASK-H-nnn> | [stated: D5] |
| Release goal (D5) | <one sentence> | [stated: D5] |
| Candidate promoted | <tag or sha, same as D26>; split layout: the same release tag on every repository, at the commits of the green integration run that is the release candidate (<repository ID: sha, ...>) | [inferred: <git ref>] |
| Production release date | <yyyy-mm-dd> (filled after promotion) | [inferred: .sdlc/events.json] |
| Audience of these notes | <end users / sponsor / operations> | [stated] |
| Headline | <two or three sentences in business language> | [proposed] |

## 2. Features in this release (required)

One subsection per committed Business and System feature. Enabler features are listed in section 3. Deferred and Won't items are in section 4.

### 2.1 F-<nn>: <feature name> (required, repeat per feature)

| Item | Value | Provenance |
|---|---|---|
| Type | <Business / System> | [stated: D3] |
| Value delivered (D3) | <one sentence> | [stated: D3] |
| Depth in this release (D5) | <minimum depth as set in D5> | [stated: D5] |
| Stories delivered | <REQ-nnn (Must), REQ-nnn (Should) ...> | [inferred: docs/traceability.csv] |
| Cards | <TASK-nnn, ...> | [inferred: docs/traceability.csv] |
| UAT | <signed off / signed off with conditions (D29 §7)> | [inferred: D29] |

**What users can now do** [stated: D6 stories]
- <capability in user language> [stated: REQ-nnn]
- <capability> [stated: REQ-nnn]

**Changes to existing behavior** (existing products or later releases) [inferred: D23]
- <what changed and why, with the retired characterization test or revised journey> [inferred: docs/05-build/summaries/TASK-nnn.md]

**Known issues and limitations**
- <open non-blocking defect, proposed card, workaround> [inferred: D26 §3 / D29 §6.1]
- <deferred-built code behind flag `<flag>`, not yet enabled> [inferred: D28 §5]

### 2.2 F-<nn>: <feature name> (required, repeat per feature)

<same structure>

## 3. Platform and enabler changes (required)

| F-nn (Enabler) | Change | Serves (NFR-nn / TS-nn) | Cards | User-visible impact | Provenance |
|---|---|---|---|---|---|
| <F-nn> | <what was set up or changed> | <NFR-nn / TS-nn> | <TASK-nnn> | <none / describe> | [inferred: docs/05-build/summaries/TASK-nnn.md] |

## 4. Not in this release (required)

So nobody expects it and no agent rebuilds it.

| F-nn / REQ-nnn | Item | Status (deferred / wont / deferred-built) | Planned release (D5) or reason | Provenance |
|---|---|---|---|---|
| <REQ-nnn> | <story in user language> | <status> | <R2 | Won't: reason> | [inferred: docs/traceability.csv] |

## 5. Breaking changes, migrations and actions required (required, or "none")

| Change | Affected (users / integrations / data) | Contract (CT-nn) or ADR | Action required by whom | Provenance |
|---|---|---|---|---|
| <change> | <who> | <CT-nn / ADR-nnn> | <action, deadline> | [inferred: D13 / D11] |

## 6. Fixed defects (required, or "none")

Defects found in Validate, UAT or production (hotfix) that this release fixes.

| Card | Against criterion | Symptom | Regression test | Source (D26 / D29 / D33 item) | Provenance |
|---|---|---|---|---|---|
| <TASK-nnn / TASK-H-nnn> | <AC-nnn.n> | <symptom> | <TC-nnn.na> | <reference> | [inferred: docs/05-build/summaries/TASK-nnn.md] |

## 7. Quality summary (required)

| Item | Value | Provenance |
|---|---|---|
| Test results | <levels run, all non-pending green (D26)> | [inferred: D26] |
| NFR results | <n of n targets met; shortfalls and waivers> | [inferred: D26 §6] |
| Security scan residual risk judgement | <acceptable / with conditions> | [inferred: D27 §7] |
| Traceability | <no gaps across the committed set (D28)> | [inferred: D28] |
| UAT | <signed off on yyyy-mm-dd by name> | [inferred: D29 §7] |

## 8. Support and feedback (optional)

- Where to report issues: <channel>; feedback is logged in D33 and triaged into spec changes or cards. [stated]
- Operational contacts: see D32. [stated]

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <product owner / sponsor / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: F-nn and value (D3), release goal and depth (D5), REQ-nnn (D6), TASK-nnn / TASK-H-nnn (D19), CT-nn (D13), ADR-nnn (D11), D23 summaries, D26–D29.
- Links down to: D31 (promotion of this candidate), D33 (feedback against these notes), the next Discovery delta (D3/D5 via D35).

## Quality checklist (must-fix criteria)

Used by the Release agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Features delivered match the accepted cards and the committed set; nothing deferred is listed as delivered.
- [ ] Known issues include every accepted finding and open defect that users can see.
- [ ] Upgrade notes cover migrations, configuration and contract changes.
- [ ] Hotfixes are added with their TASK-H-nnn cards.
- [ ] Split layout: the candidate names one commit per repository, matching D26 §1.
- [ ] Language is for users, without internal IDs except where support needs them.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Release & Learn. Produced by: Release agent. Approved by: the human in Release & Learn, before the go/no-go decision.
Create mode: start from D5 (release goal, depth, deferrals), D3 (feature value), D6 (stories), docs/traceability.csv and the D23 change summaries; cross-check against D26–D29. Write one subsection per committed Business and System feature in user language, drawn from the stories, not from the code. List Enabler changes, everything not in the release with its status, breaking changes with their CT-nn or ADR, fixed defects, and the quality summary. For a hotfix, cover only the TASK-H-nnn card(s) and reference the production release tag they patch.
Ingest mode: sources are existing release notes, changelogs or ticket exports. Map entries to F-nn and REQ-nnn with [inferred: <document>]; entries that map to no feature or story go in the Gap list as untraced changes. Do not add features.
Reconstruct mode: read commit history, merged pull requests and tags between the previous and current release, citing commit refs. What changed can be inferred; why, and which story it serves, only where the commit or summary names a card or REQ-nnn; otherwise list it in the Gap list.
Must not: describe behavior the change summaries do not confirm; present deferred or deferred-built work as delivered; omit known issues the human has accepted as non-blocking; deploy or announce without a recorded go decision.
Gate check: "Prepare release notes and the deployment runbook, including rollback" before "Go/no-go approved before deployment". Deliverables checklist: D30 drafted by the Release agent, human approves. Hotfix: "D30, D31, D33 and D28 are updated for the hotfix."
-->
