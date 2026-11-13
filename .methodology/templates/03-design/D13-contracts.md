---
id: D13
title: API and interface contracts
phase: 3
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D6, D7, D8, D9, D10, D11, D12]
mode: create
---

# D13 — API and interface contracts

**Purpose:** Indexes every contract the system exposes or consumes (one CT-nn per operation, event or schema), points to the machine-readable specification and the contract test for each, and is approved by the human at the Design & Guardrail gate together with D10–D17. This file is `docs/03-design/contracts/README.md`; the OpenAPI, AsyncAPI and schema files sit beside it.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "CT-03 `POST /orders` creates a draft order and returns 201 with the order id." `[inferred: src/api/orders.ts:27; tests/contract/CT-03.spec.ts]` (example)

## Scope and conventions (required)

- Release covered: `<MVP | R2 | ...>` (MVP: all contracts the MVP's features need, with extension points noted; later releases: new or changed CT-nn only, unchanged ones marked "unchanged")
- Contract ID rule: one CT-nn per operation, event or schema. A changed contract keeps its CT-nn, bumps its version and gets a new ADR plus a contract-test enabling card; its test is revised through the unlock procedure.
- Specification formats and locations: `<openapi/*.yaml, asyncapi/*.yaml, schemas/*.json>`
- Contract test location and naming: `tests/contract/<CT-nn>.<ext>`; generated from the approved contract files by Task 0 (MVP), a contract-test enabling card (later changes) or Adoption Task 0 (existing products); never written by feature cards.
- Split layout only: each contract names its provider repository and its consumer repositories (D1 §3.2). Contract tests are generated from the same approved spec on both sides: the provider side in the provider's repository, the consumer side in each consumer's repository, each at `tests/contract/<CT-nn>.<ext>` there. Acceptance tests in a code repository run against the other side's contract stub, generated from the same spec: `<stub location and tool>`. The integration pipeline's journey tests prove the sides together.
- Versioning and compatibility policy (from `<ADR-nnn>`): `<...>`
- Authentication and error envelope shared by all operations: `<pointer to shared schema; D15 control IDs>`

## Contract index (required)

Status values: `planned` (this release, not yet implemented) · `existing` (already implemented and unchanged; its test is not pending and must pass at Adoption Task 0's step 5) · `changed` (existing, revised this release; ADR and enabling card required) · `deferred-only` (serves only deferred stories; test stays pending with owner unassigned) · `retired`.

| CT-nn | Kind | Name and summary | Spec file and path within it | Version | Status | Serves (F-nn / REQ-nnn) | Provider / consumer (components; split layout: also repositories, e.g. `order-service (backend) / web-app (frontend)`) | Owning card (Contracts implemented) | Contract test file | ADR | Provenance |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `<CT-01>` | `<operation>` | `<POST /orders — create draft order>` | `<openapi/orders.yaml#/paths/~1orders/post>` | `<1.0>` | `<planned>` | `<F-01 / REQ-003>` | `<order-service / web-app>` | `<TASK-004>` | `<tests/contract/CT-01.spec.ts>` | `<ADR-002>` | `[proposed]` (example) |
| `<CT-02>` | `<event>` | `<order.submitted v1>` | `<asyncapi/orders.yaml#/channels/order.submitted>` | `<1.0>` | `<planned>` | `<F-02 / REQ-007>` | `<order-service / notification-service>` | `<TASK-006>` | `<tests/contract/CT-02.spec.ts>` | `<ADR-002>` | `[proposed]` (example) |
| `<CT-03>` | `<schema>` | `<Order resource schema>` | `<schemas/order.json>` | `<1.0>` | `<existing>` | `<F-01>` | `<order-service / all>` | `<n/a: not pending>` | `<tests/contract/CT-03.spec.ts>` | `<n/a>` | `[inferred: src/api/orders.ts:27]` (example) |

Ownership rule: every CT-nn that has or will have a pending entry and that the committed set needs is listed under Contracts implemented on exactly one open card; the Task design agent assigns and reassigns this at every Task Design approval. The "Owning card" column is filled by Task Design and kept current here for reference; D20 is authoritative.

## Contract details (required)

Repeat per CT-nn. Keep the behavioral statements here; the shape lives in the spec file.

### `<CT-nn>` — `<name>`

- Kind: `<operation | event | schema>` · Spec: `<file#path>` · Version: `<n>` · Status: `<...>`
- Purpose (one line) and stories served: `<REQ-nnn, AC-nnn.n>` `[proposed]`
- Preconditions, authorization and rate limits (D15 control IDs): `<...>`
- Request / payload summary and validation rules (D12 entities referenced): `<...>`
- Responses or outcomes, including every error path and its code: `<...>`
- Idempotency, ordering, retries and timeouts (NFR-nn): `<...>`
- Backward-compatibility notes and extension points for later releases: `<...>`
- Contract test obligations (what `tests/contract/<CT-nn>` must assert): `<schema validity, status codes, error envelope, example round-trip>`
- Waits-for annotation the generated test carries: `// @sdlc waits-for: CT-nn`

## External and third-party contracts consumed (required, or "none")

| CT-nn | External system | Spec source and version | Sandbox / mock available | Owner of change notice | Provenance |
|---|---|---|---|---|---|
| `<CT-09>` | `<SAP S/4 OData Sales Order>` | `<link, version>` | `<mock in tests/contract/mocks/>` | `<integration owner>` | `[stated: <document>]` (example) |

## Shared schemas and error model (optional)

| Schema | File | Used by (CT-nn) | Provenance |
|---|---|---|---|
| `<ErrorEnvelope>` | `<schemas/error.json>` | `<all operations>` | `[proposed]` |

## As-is contracts (required for existing products, otherwise "not applicable")

| CT-nn | Route / topic / schema | Evidence | Known consumer | Kept / changed / retired | Human confirmed (required before Adoption Task 0 generates its test) |
|---|---|---|---|---|---|
| `<CT-21>` | `<GET /api/v1/customers>` | `[inferred: src/routes/customers.py:14]` | `<unknown>` | `<kept>` | `<yes \| no>` (example) |

Contracts without a known consumer are listed in the gap list. Where documents and code disagree, the code wins for the as-is and the conflict is logged.

Split layout only: rebuild each contract from both sides, what the provider repository exposes and what each consumer repository calls, and cite both (`[inferred: backend/src/routes/customers.py:14; frontend/src/api/customers.ts:8]`). Every mismatch (a call to a route the provider lacks, a field the provider never sends, a different error shape) is listed here and in the Baseline gap report.

| CT-nn | Provider side (evidence) | Consumer side (evidence) | Mismatch | Provenance |
|---|---|---|---|---|
| `<CT-21>` | `<returns name, email>` `[inferred: backend/src/routes/customers.py:14]` | `<reads name, email, phone>` `[inferred: frontend/src/api/customers.ts:8]` | `<consumer reads phone, provider never sends it>` | `[inferred]` (example) |

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<architect / integration owner / consumer team>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<CT-21 consumer>` | `<no consumer found in code or docs>` | `<API gateway logs>` (example) |

## Traceability (required)

- Up: features `<F-nn...>`, stories `<REQ-nnn...>`, criteria `<AC-nnn.n...>`, NFRs `<NFR-nn...>`, ADRs `<ADR-nnn...>`, D12 entities, D15 controls
- Down: contract tests `tests/contract/<CT-nn>`, test strategy item `<TS-nn>` (contract testing), owning cards `<TASK-nnn...>`, journey tests that exercise them `<JT-Fnn-Rn...>`

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every operation, event and schema has a CT-nn ID.
- [ ] Every contract states request, response, errors, authentication and versioning.
- [ ] Every story that crosses a component boundary is served by at least one contract.
- [ ] Contracts that already exist and are unchanged are marked existing.
- [ ] Every changed contract links the ADR that allows the change.
- [ ] Reconstruct mode: every contract cites the route or API definition it comes from.
- [ ] Split layout: every contract names its provider and consumer repositories; in Reconstruct mode, both sides are cited and every mismatch is listed.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D12 and D14–D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10–D17 in one approval; a mid-release contract change is approved with its ADR and recorded in D35.
Create mode: Start from the stories and criteria (D6–D7), NFR targets (D8), D9 terms, D10 integrations and D12 entities. Define every operation, event and schema the current release's features need, one CT-nn each, and write the machine-readable spec files beside this index. Note extension points for later releases rather than designing them. Leave "Owning card" for the Task design agent; fill status planned / deferred-only from D5 and the committed set once known. Tag everything [proposed] until confirmed.
Ingest mode: Sources are API docs, OpenAPI/WSDL/AsyncAPI files, interface agreements, integration specs. Map each operation, event or schema to a CT-nn with [stated: <document>] citations; keep the source spec files or convert them and note the conversion. Conflicts between documents go to the gap list.
Reconstruct mode: Read route definitions, controllers, handlers, message producers and consumers, schema and DTO files, generated clients, gateway config. Shape and routes are high reliability with file:line citations; consumers and compatibility intent are often gaps. In the split layout, read both the provider repository and every consumer repository, cite paths from the product repository root (they start with the repository folder) and list mismatches between the sides. Mark reconstructed, unchanged contracts status existing; the human must confirm them before Adoption Task 0 generates their non-pending tests. Where documents and code disagree, the code wins for the as-is and the conflict is logged. A statement without a citation is rejected.
Must not: Write production code or the contract tests themselves (Task 0, a contract-test enabling card or Adoption Task 0 generates them); change a contract without an ADR; finalize decisions without human choice; assign card ownership (Task Design does).
Gate check: "All of D10–D17 approved together." Activity: "A contract is one operation, event or schema with an ID (CT-nn); every contract gets a contract test." Task Design gate downstream: "every CT-nn that has or will have a pending entry and that the committed set needs is listed under Contracts implemented on exactly one open card." Test lifecycle: a pending entry resolves to no open card "and is not marked existing in D13 or D20" — so the existing status here is load-bearing.
-->
