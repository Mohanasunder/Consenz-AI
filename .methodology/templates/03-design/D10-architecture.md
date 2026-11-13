---
id: D10
title: Architecture document
phase: 3
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D5, D6, D7, D8, D9]
mode: create
---

# D10 — Architecture document

**Purpose:** Records the components, integrations and deployment view the system is built on, explains *why* for humans, and is approved by the human at the Design & Guardrail gate together with D11–D17.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "The API layer runs as a single stateless service behind the gateway." `[inferred: infra/k8s/api-deployment.yaml:12]` (example)

## Scope of this document (required)

- Release this version was written for: `<MVP | R2 | ...>`
- Roadmap horizon the architecture must hold for: `<releases from D5 this architecture covers>` (MVP release: the whole roadmap)
- For later releases: this is a delta; sections unchanged since version `<n>` are marked "unchanged".
- Product kind: `<new product | existing product>` (existing products fill the As-is section first)

## Architecture overview (required)

`<One paragraph: the architectural style, the main runtime units and how a request or event moves through them.>` `[proposed]`

Diagram reference: `<path to diagram file or Mermaid block>`

## Components (required)

| Component | Responsibility | Technology | Repository (D1 §3.2) | Features served (F-nn) | NFRs it carries (NFR-nn) | Provenance |
|---|---|---|---|---|---|---|
| `<web-app>` | `<what it owns>` | `<framework, version>` | `<app>`, or in the split layout `<frontend>` | `<F-01, F-03>` | `<NFR-02>` | `[proposed]` (example) |

Repository: the repository ID from D1 §3.2 that owns the component's code. In the one-repository layout every component names that one repository. In the split layout every component sits in exactly one code repository, and a story whose slice crosses repositories is built as one card per repository (Task Design).

## Integrations (required)

| Integration | Direction | Protocol and format | Contracts (CT-nn) | Owning component | Failure mode and handling | Provenance |
|---|---|---|---|---|---|---|
| `<SAP S/4 order API>` | `<outbound \| inbound \| both>` | `<REST/JSON, OData, event>` | `<CT-04>` | `<component>` | `<timeout, retry, fallback>` | `[stated: <document>]` (example) |

## Deployment view (required)

### Environments

| Environment | Purpose | Deployed by | Deployed when | Data | Access |
|---|---|---|---|---|---|
| Development | Shared environment where every accepted card lands and every automated check runs | CI, after acceptance of each card (Task 0 deploys the empty application first) | On every card acceptance (hotfix branches skip it) | `<synthetic / seeded>` | `<who>` |
| Staging | Production-like environment for the release candidate; Validate runs every D16 test level here; hotfix branches take precedence over a release candidate | CI | `<on release-candidate tag, on hotfix branch>` | `<anonymized / production-like>` | `<who>` |
| Production | Promotion of the validated candidate from staging per the deployment runbook (D31), after a recorded go decision; a promotion, never a first deployment | CI pipeline, triggered by a human after the go decision | `<release / hotfix promotion>` | Production | `<who>` |

### Topology and runtime

- Hosting and runtime units per environment: `<...>` `[proposed]`
- Networking, ingress and secrets handling (Builder sessions never read or write secrets or production configuration): `<...>`
- Build and release pipeline shape (built in Task 0): `<stages>`
- Split layout only: each code repository's own CI, and the integration pipeline in the product repository (checks out every code repository at recorded commits and runs the journey tests; runs after every merge to a code repository's `main`, nightly, and on demand for a card branch; a green run's commits are the release candidate): `<...>`
- Observability: logs, metrics, traces, alert routing: `<...>`
- Configuration and feature flags (deferred-built code sits behind a flag): `<...>`

Diagram reference: `<path or Mermaid block>`

## Vertical-slice statement (required)

Each feature in `<release>` can ship as a working vertical slice end to end (UI or entry point, logic, persistence, deployment) without a standalone layer task; shared foundations are built inside the first feature slice that needs them. How the architecture makes this possible is recorded in `<ADR-nnn>`. `[proposed]`

| Feature (F-nn) | Entry point of the slice | Thinnest end-to-end path | Shared foundation it introduces (if first) | Provenance |
|---|---|---|---|---|
| `<F-01>` | `<route / event / job>` | `<one line>` | `<schema, service, UI shell, or none>` | `[proposed]` (example) |

## Enabler features and platform work (required)

Enabler features from D3 as refined by this architecture (changes to D3 go through a proposal in `docs/01-discover/proposed/`, recorded in D35).

| Enabler feature (F-nn) | What it provides | Traces to (NFR-nn / TS-nn) | Proposal filed | Provenance |
|---|---|---|---|---|
| `<F-12 CI and scaffold>` | `<...>` | `<NFR-05, TS-01>` | `<path or none>` | `[proposed]` (example) |

## Cross-cutting concerns (required)

- Authentication and authorization model: `<...>` (threat controls in D15)
- Error handling and resilience: `<...>`
- Data lifecycle, migrations and backups (data model in D12): `<...>`
- Performance and scaling approach against NFR targets: `<...>`
- Accessibility and internationalization approach: `<...>`

## Requirement and NFR coverage check (required)

| NFR-nn | Target (from D8) | Where the architecture meets it | ADR | Provenance |
|---|---|---|---|---|
| `<NFR-01>` | `<p95 < 300 ms>` | `<component, cache, index>` | `<ADR-003>` | `[proposed]` (example) |

Stories or NFRs the design does not yet cover: `<REQ-nnn, NFR-nn, or none>`

## As-is architecture (required for existing products, otherwise "not applicable")

Reconstructed state the design starts from. Changing an existing convention or structure is a deliberate ADR, never a side effect of a card.

| Element | As-is description | Evidence | Kept / changed / retired in this release | ADR if changed |
|---|---|---|---|---|
| `<component or integration>` | `<...>` | `[inferred: <file:line>]` | `<kept>` | `<ADR-nnn or n/a>` (example) |

Conflicts between existing documents and code (code wins for the as-is; conflict logged here and in the gap list): `<...>`

Split layout: citations use paths from the product repository root, so they start with the code repository's folder (`[inferred: backend/src/orders/routes.ts:42]`). Moving the code into one repository is optional and needs an ADR; people do the move, best before Prepare.

## Architectural risks and spikes (optional)

| Risk or open option | Spike run (branch, dates) | Outcome | Resolved by ADR | D4 entry |
|---|---|---|---|---|
| `<...>` | `<throwaway branch, deleted>` | `<...>` | `<ADR-nnn>` | `<R-nn>` (example) |

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<architect / sponsor / platform owner>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<Deployment view: production topology>` | `<no infrastructure access>` | `<platform team>` (example) |

## Traceability (required)

- Up: features `<F-nn...>`, stories `<REQ-nnn...>`, NFRs `<NFR-nn...>`
- Down: ADRs `<ADR-nnn...>`, contracts `<CT-nn...>`, test strategy items `<TS-nn...>`, enabling cards `<TASK-nnn...>`

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every story in the release is served by a named component and, where it crosses a boundary, a contract (CT-nn).
- [ ] Every integration names its direction, mechanism and owning component.
- [ ] Every component names the repository that owns it (D1 §3.2); in the split layout, the integration pipeline is described in the topology.
- [ ] The deployment view covers development, staging and production.
- [ ] Module boundaries let independent features build in parallel, and an ADR records how.
- [ ] Every costly-to-reverse choice links to an ADR; extension points for later releases are stated.
- [ ] Reconstruct mode: every statement cites the code or configuration it comes from.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D11–D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D11–D17 in one approval.
Create mode: Start from D3 (feature list and constraints), D5 (release roadmap and non-negotiable NFRs), D6–D7 (stories), D8 (NFR targets), D9 (terms). Propose architecture options with trade-offs; the human makes the architectural calls. For the MVP release, cover the whole roadmap; for later releases, write only the delta and change D10 only where the architecture changes. Every significant choice gets an ADR (D11). Refine enabler features through a proposal to docs/01-discover/proposed/, never by editing D3. Tag everything [proposed] until the human confirms.
Ingest mode: Sources are architecture docs, design docs, API docs, infrastructure diagrams, security reviews. Map each to the sections above with [stated: <document>] citations; where you interpret, use [inferred: <document>]. Put every unfilled required section, and every conflict between two sources, in the gap list; do not choose silently.
Reconstruct mode: Read code structure, dependency manifests, schemas, API definitions, infrastructure and CI configuration, deployment scripts. Components and integrations can be inferred with high reliability; the deployment view needs infrastructure access and is a gap otherwise. Every statement is [inferred] with a file:line, test, route or document citation; a statement without a citation is rejected. Where documents and code disagree, the code wins for the as-is and the conflict is logged. Fill the As-is section; reconstructed documents carry status baseline.
Must not: Write production code (time-boxed spikes on a throwaway branch only, deleted once the ADR is written); finalize decisions without human choice; edit D3–D9 directly; widen scope in Ingest or Reconstruct mode.
Gate check: "All of D10–D17 approved together, so the charter cannot contradict the architecture; every Enabler feature in the release traces to an NFR-nn or TS-nn item." Also: "The architecture must allow each feature to ship as a working vertical slice; an ADR records how." Also: the AI "checks the design covers every requirement and NFR."
-->
