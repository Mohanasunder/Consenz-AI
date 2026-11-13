---
id: D27
title: Security and quality scan results
phase: 6
release: <MVP | R2 | ...>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D8, D15, D16, D17, D26]
mode: create                 # create | ingest | reconstruct | mixed
---

# D27 — Security and quality scan results: <product name>, <release>

**Purpose:** Record the full security and quality scans run against the release candidate on staging, reviewed against the threat model (D15), so the human can judge residual risk; the human judges residual risk at the Validate gate.

**Provenance legend:** every finding, result or judgement ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Dependency scan: 1 high (lodash 4.17.20, CVE-2021-23337) [inferred: ci/run-4821/sca.json]`.

## 1. Scope and candidate (required)

| Item | Value | Provenance |
|---|---|---|
| Release candidate | <tag or commit sha, same as D26> | [inferred: <git ref>] |
| Environment scanned | <staging name, URL> | [stated: <infra/...>] |
| Scan date | <yyyy-mm-dd> | [inferred: <ci run>] |
| Validate type | <full | targeted hotfix> | [stated] |
| Security-relevant NFRs in scope | <NFR-nn, ...> | [stated: D8] |

## 2. Scans run (required)

One row per scan. Per-card scans ran in Build & Verify step 5; this is the full run on the whole candidate.

| Scan | Tool and version | Configured in (Task 0 / card) | Ruleset / baseline | Result summary | Report | Provenance |
|---|---|---|---|---|---|---|
| Static analysis (SAST) | <tool> | <TASK-000> | <ruleset> | <n critical / high / medium / low> | <path or run> | [inferred: <report>] |
| Dependency / SCA | <tool> | <TASK-000> | <policy> | <n by severity> | <path or run> | [inferred: <report>] |
| Secrets scan | <tool> | <TASK-000> | <rules> | <n findings> | <path or run> | [inferred: <report>] |
| Container / infrastructure config | <tool> | <TASK-nnn> | <benchmark> | <n by severity> | <path or run> | [inferred: <report>] |
| Dynamic / API scan on staging | <tool> | <TASK-nnn> | <profile> | <n by severity> | <path or run> | [inferred: <report>] |
| Lint and type checks | <tools> | <TASK-000> | <charter conventions, D17> | <clean / n issues> | <path or run> | [inferred: <report>] |
| Code quality (complexity, duplication) | <tool> | <TASK-000> | <thresholds, D16 TS-nn> | <summary> | <path or run> | [inferred: <report>] |
| Accessibility scan (if NFR-nn requires) | <tool> | <TASK-nnn> | <WCAG level> | <n by severity> | <path or run> | [inferred: <report>] |

## 3. Findings (required)

Every finding at or above the severity D16 says must be triaged. Each open finding that needs code or configuration change becomes a proposed card; the human decides which block release.

| ID | Scan | Severity | Finding (one line) | Location | Threat model ref (D15) | Disposition (fix / accept / false positive) | Proposed card | Blocking? (human) | Provenance |
|---|---|---|---|---|---|---|---|---|---|
| S-01 | <scan> | <critical / high / medium / low> | <finding> | <file:line | component | dependency> | <T-nn or control C-nn, or "not modelled"> | <disposition> | <proposed/TASK-nnn.md or none> | <yes / no> | [inferred: <report>] |
| S-02 (example) | SCA | high | Prototype pollution in transitive dependency | package-lock.json: lodash 4.17.20 | T-07 (supply chain) | fix | proposed/TASK-031.md | yes | [inferred: ci/run-4821/sca.json] |

## 4. Review against the threat model (required)

One row per threat or control in D15. States whether the control is present in the candidate and what evidence shows it.

| D15 threat / control | Required control | Evidence in candidate | Scan or test covering it | Status (present / partial / missing) | Provenance |
|---|---|---|---|---|---|
| <T-nn / C-nn> | <control as written in D15> | <file, config, route> | <scan id, TC-nnn.n, NFR-nn test> | <status> | [inferred: <file:line>] |

Threats found in the candidate that D15 does not model: <list, each as a proposed D15 change to `docs/03-design/proposed/`, or "none">. [proposed]

## 5. Security-relevant NFR results (required)

Cross-reference to D26 section 6 for NFR-nn with a security, compliance or availability category.

| NFR-nn | D8 target | Result (from D26) | Scan evidence | Meets? | Provenance |
|---|---|---|---|---|---|
| <NFR-nn> | <target> | <value> | <scan id> | <yes / no> | [inferred: D26 §6] |

## 6. Suppressions and accepted findings (required)

Anything suppressed in tool configuration or accepted without a fix, with the approver. Accepted risks are also entered in D4 and the acceptance recorded in D34.

| Finding ID | Reason | Approved by | Approved on | D34 entry | D4 risk | Expires / re-check | Provenance |
|---|---|---|---|---|---|---|---|
| <S-nn> | <reason> | <name> | <yyyy-mm-dd> | <D34 ref> | <R-nn> | <yyyy-mm-dd or release> | [stated] |

## 7. Residual risk judgement (required)

Filled by the human. The Validation agent may draft a proposal tagged `[proposed]`.

| Item | Value | Provenance |
|---|---|---|
| Open critical / high findings after disposition | <n / n> | [inferred: §3] |
| Threat model controls missing or partial | <list or none> | [inferred: §4] |
| Residual risk statement | <one or two sentences> | [proposed] |
| Judgement | <acceptable for release / acceptable with conditions / not acceptable> | [confirmed] |
| Conditions | <fix cards that must be accepted before go/no-go, monitoring to add in D32> | [confirmed] |
| Judged by / on | <name>, <yyyy-mm-dd> | [confirmed] |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <security lead / architect / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: D15 threats and controls; NFR-nn (D8); TS-nn scan configuration items (D16); D17 forbidden actions and conventions; TASK-000 / TASK-nnn that configured each scan.
- Links down to: proposed defect cards in `docs/04-tasks/proposed/`; D4 accepted risks; D34 acceptance entries; proposed D15 changes in `docs/03-design/proposed/`; D31 go/no-go; D32 monitoring items.

## Quality checklist (must-fix criteria)

Used by the Validation agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every scan tool configured in Task 0 has run on the release candidate.
- [ ] Every finding has a severity and a triage decision (fix, accept, false positive).
- [ ] Every finding to fix has a defect card; every accepted finding has a person's name and a D34 entry.
- [ ] Every threat in D15 with a scan-based control has a result.
- [ ] Residual risk is stated and judged by a person.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Validate. Produced by: Validation agent. Approved by: the human at the Validate gate, who judges residual risk and decides which findings block release.
Create mode: start from D15 (threats and controls), D16 (scan tooling and severity thresholds, TS-nn), D8 (security, compliance, availability and accessibility NFRs) and the scan configuration Task 0 set up. Run the full scans on the whole release candidate on staging. Record every scan with its report path; triage each finding to fix / accept / false positive; map each to a D15 threat or control, or mark it "not modelled" and write a proposed D15 change. Write proposed cards for fixes; leave Blocking and the residual risk judgement to the human. Record accepted findings with the approver and mirror them in D4 and D34.
Ingest mode: sources are existing scan reports, pen-test reports and security reviews. Map each finding into section 3 with [inferred: <report>]; map controls to D15 in section 4. Put scans D16 expects but the sources do not report, and D15 controls with no evidence, in the Gap list.
Reconstruct mode: read the CI configuration and tool configs to identify which scans exist and their suppressions; read the last run's reports for results, citing paths. Presence of a control can be inferred from code and config with a citation; whether a risk is acceptable cannot be inferred and stays with the human.
Must not: fix findings directly (cards go to docs/04-tasks/proposed/); suppress or downgrade a finding without a recorded human approval; alter scan configuration to change a result; read or write secrets or production configuration while scanning.
Gate check: "Run full security and quality scans; review against the threat model (D15)." Exit gate: "no open blocking defects"; the human "judges residual risk; decides which defects block release".
-->
