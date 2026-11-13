---
id: D32
title: Operational runbook
phase: 7
release: <MVP | R2 | ...>
status: draft                # draft | in-review | approved | baseline
version: 0.1
approved_by:
approved_on:
inputs: [D8, D10, D13, D15, D17, D26, D27, D31]
mode: create                 # create | ingest | reconstruct | mixed
---

# D32 — Operational runbook: <product name>, <release>

**Purpose:** Tell the people operating the system in production what to monitor, which alerts fire on what thresholds, and how to handle support requests and incidents so feedback reaches D33 and the specs rather than being patched in code; approved by the human in Release & Learn.

**Provenance legend:** every monitor, alert, procedure or fact ends with `[stated]`, `[proposed]`, `[inferred: <file:line | test | route | document>]` or `[confirmed]`. `[stated: <source>]` and `[inferred: ...]` require a citation.
Example: `Alert: p95 latency > 400 ms for 5 min [stated: NFR-03; inferred: infra/alerts.yml:17]`.

## 1. System overview for operators (required)

| Item | Value | Provenance |
|---|---|---|
| Components in production (D10) | <list with one-line role each> | [stated: D10] |
| External integrations (D10 / D13) | <system, contract CT-nn, direction, owner> | [stated: D10] |
| Environments | development (shared), staging, production; see D31 §2 | [stated: D31] |
| Runtime access | <who has production access; agents have none> | [stated: D17] |
| Architecture and ADR references | <D10 sections, ADR-nnn on observability and operations> | [stated] |

## 2. Monitoring (required)

What is observed, where, and which NFR-nn target it tracks. Observability set up as an Enabler feature traces to its NFR-nn or TS-nn item.

| Signal | Source (component / integration) | Dashboard / query | NFR-nn tracked | Normal range | Configured in (card) | Provenance |
|---|---|---|---|---|---|---|
| <availability / uptime> | <component> | <dashboard link or query> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <request latency p95> | <component> | <dashboard> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <error rate> | <component> | <dashboard> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <queue depth / job lag> | <component> | <dashboard> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <integration health, CT-nn> | <external system> | <dashboard> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <security signals from D15 controls> | <component> | <dashboard / SIEM> | <NFR-nn> | <range> | <TASK-nnn> | [inferred: <infra/...:line>] |
| <business metric from D3 success metrics> | <analytics event> | <dashboard> | — (feeds D33 release evaluation) | <range> | <TASK-nnn> | [inferred: <analytics config>] |

### 2.1 Logs and audit (required)

| Log | Where | Retention | Contains / must not contain (D15) | Provenance |
|---|---|---|---|---|
| <application log> | <store> | <days> | <no secrets, no personal data beyond D15 allowance> | [stated: D15 / D17 conventions] |
| <audit log (System feature)> | <store> | <days> | <who did what when> | [stated: F-nn] |

## 3. Alerts (required)

| Alert | Condition and threshold | Severity | NFR-nn / D15 control | Routed to | Response procedure (§5) | Configured in | Provenance |
|---|---|---|---|---|---|---|---|
| <name> | <signal op threshold for duration> | <Sev-1 / Sev-2 / Sev-3> | <NFR-nn / C-nn> | <on-call channel> | <P-nn> | <infra/...> | [inferred: <infra/...:line>] |
| High error rate (example) | 5xx > 1 % of requests for 5 min | Sev-1 | NFR-05 | on-call pager | P-01 | infra/alerts.yml | [inferred: infra/alerts.yml:17] |

Nightly NFR test run (`tests/nfr`, tagged nightly) failure is also an alert: a red run creates a defect card; it is logged in `.sdlc/events.json`. [stated: methodology]

## 4. Severity and response targets (required)

| Severity | Definition | Acknowledge within | Resolve or mitigate within | Who decides | Provenance |
|---|---|---|---|---|---|
| Sev-1 | <user-facing outage, data loss, security breach> | <minutes> | <hours> | <on-call lead> | [stated: NFR-nn] |
| Sev-2 | <degraded feature, workaround exists> | <time> | <time> | <on-call> | [stated] |
| Sev-3 | <cosmetic, single user, no workaround needed> | <time> | <next release> | <support> | [stated] |

## 5. Procedures (required)

One procedure per alert or common support situation, with ID `P-nn`. Each ends by logging the item in D33; none ends in a code change.

### P-01: <procedure name> (required, repeat per procedure)

| Item | Value | Provenance |
|---|---|---|
| Triggered by | <alert or request type> | [stated] |
| Diagnose | <steps, queries, dashboards> | [proposed] |
| Mitigate | <steps: restart, scale, disable flag `<flag>`, fail over, rollback per D31 §7> | [proposed] |
| Escalate to | <role, when> | [stated] |
| Record | D33 incident entry; D34 if an emergency is declared | [stated] |

## 6. Support procedures (required)

| Item | Value | Provenance |
|---|---|---|
| Intake channels | <helpdesk, email, in-app> | [stated] |
| Triage owner | <role> | [stated] |
| First-line checklist | <known issues from D30; FAQ; account and permission checks> | [stated: D30] |
| Logging rule | every request is a D33 feedback item with its triage (defect / gap / new feature) | [stated: methodology] |
| Routing | defects → proposed card via Release agent; gaps and new features → spec change or Discovery delta via D35; never a direct code patch | [stated: methodology] |
| User data requests | <procedure under D15 and compliance NFR-nn> | [stated: D15] |

## 7. Incident management (required)

| Item | Value | Provenance |
|---|---|---|
| Declaring an incident | <who, how> | [stated] |
| Communication | <status channel, cadence, stakeholder list> | [stated] |
| Emergency path | the human declares the emergency; recorded in D34 as an override; a story and a TASK-H-nnn card are still written; hotfix per D31 §8 | [stated: methodology] |
| Rollback authority | <role>, per D31 §7 | [stated: D31] |
| Post-incident | D33 entry with root cause, triage and route; spec change if the cause is a spec gap | [stated: methodology] |

## 8. Routine operations (required)

| Task | Frequency | Procedure / command | Owner | Provenance |
|---|---|---|---|---|
| Backups and restore test | <frequency> | <command, verified how> | <role> | [inferred: <infra/...>] |
| Certificate and credential rotation | <frequency> | <procedure; humans only> | <role> | [stated: D15] |
| Dependency and scan review | <frequency> | <scan jobs from D27 §2> | <role> | [stated: D27] |
| Nightly NFR run review | daily | check `.sdlc/events.json`; red run → defect card | <orchestrator / role> | [stated: methodology] |
| Capacity review against NFR-nn | <frequency> | <dashboard> | <role> | [stated: D8] |
| Feature flag review (deferred-built code) | per release | flags from D28 §5 | <role> | [stated: D28] |

## 9. Contacts and on-call (required)

| Role | Name | Reach | Hours |
|---|---|---|---|
| On-call engineer | <name / rotation> | <pager, channel> | <24x7 / business hours> |
| Service owner | <name> | <channel> | <hours> |
| Security contact | <name> | <channel> | <hours> |
| Integration owners (per external system) | <name> | <channel> | <hours> |
| Human approver for emergencies | <name> | <channel> | <hours> |

## Open questions (required)

| # | Question | Who should answer | Raised on |
|---|---|---|---|
| 1 | <question> | <operations lead / architect / human approver> | <yyyy-mm-dd> |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What is missing | Where it might be found |
|---|---|---|
| <section> | <gap> | <person or source> |

## Traceability

- Links up to: NFR-nn targets (D8), D10 components and integrations, CT-nn (D13), D15 controls, D17 forbidden actions, Enabler F-nn and TS-nn for observability, TASK-nnn that configured monitors and alerts, D27 §7 conditions, D31.
- Links down to: D33 feedback and incident items, D34 emergency declarations, TASK-H-nnn hotfix cards, D4 risks.

## Quality checklist (must-fix criteria)

Used by the Release agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every NFR-nn with an operational target has a monitor and an alert.
- [ ] Every alert names who responds and the escalation path.
- [ ] Support procedures cover the release's features and known issues.
- [ ] Dashboards and log locations are named.
- [ ] Incident handling routes into D33 (INC-nnn) and the emergency path.

## Approval

| Version | Status | Approved by | Approved on | Notes |
|---|---|---|---|---|
| 0.1 | draft | | | |

<!-- AGENT GUIDANCE
Phase: Release & Learn. Produced by: Release agent. Approved by: the human in Release & Learn.
Create mode: start from D8 (every NFR-nn becomes a monitored signal and, where a threshold exists, an alert), D10 (components, integrations), D15 (controls to observe, data handling rules for logs), the observability configuration built by the Enabler cards, D27 §7 conditions and D31. Write monitors, alerts and procedures with IDs; make every procedure end in a D33 entry and route code changes through cards, never through a direct patch. Record the nightly NFR run as an operational signal. Fill contacts with the human.
Ingest mode: sources are existing runbooks, on-call guides, alert configurations and support SOPs. Map entries into sections 2–8 with [inferred: <document>]; put NFR-nn with no monitor, D15 controls with no signal, and alerts with no procedure in the Gap list.
Reconstruct mode: read monitoring and alerting config, dashboards-as-code, log configuration and pipeline schedules, citing file and line. Signals, thresholds and routing can be inferred; severity definitions, response targets, owners and contacts cannot and go in the Gap list.
Must not: deploy or change production configuration (agents have no production access; humans provision credentials); propose patching code directly for a production problem (specs first, then a card); read or write secrets; omit the D33 logging step from any procedure.
Gate check: D32 "Operational runbook: monitoring, alerts, support procedures" drafted by the Release agent and approved by the human; activities "verify in production, and monitor" and "Log feedback and incidents"; "Not this: Patching code directly to fix spec-level problems."
-->
