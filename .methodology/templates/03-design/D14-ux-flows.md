---
id: D14
title: UX flows and wireframes
phase: 3
release: <MVP | R2 | ...>
status: draft
version: 0.1
approved_by:
approved_on:
inputs: [D3, D6, D7, D8, D9, D10, D13]
mode: create
---

# D14 — UX flows and wireframes

**Purpose:** Designs the user flows and wireframes for this release's user-facing stories, per feature, and fixes the `data-testid` names the journey tests select on, approved by the human at the Design & Guardrail gate together with D10–D17. This file is `docs/03-design/ux/README.md`; wireframe files sit beside it.

Provenance legend: `[stated]` human said it · `[proposed]` agent suggested it, awaiting confirmation · `[inferred: <file:line | test | route | document>]` reconstructed from evidence · `[confirmed]` human marked it so at the gate. `[inferred]` and `[stated: <source>]` require a citation.

Example: "Submitting an order with no lines shows an inline error and keeps the user on the form." `[inferred: src/ui/OrderForm.tsx:88; tests/e2e/order.spec.ts::empty-order]` (example)

## Scope and conventions (required)

- Release covered: `<MVP | R2 | ...>` (later releases: delta per feature; unchanged flows marked "unchanged")
- Features with user-facing stories in this release: `<F-nn...>` (Enabler features have no flows or journey tests)
- Wireframe tool and file location: `<docs/03-design/ux/wireframes/*.png | Figma link with frame ids>`
- Design system or component library (from D10 / `<ADR-nnn>`): `<...>`
- Accessibility target (NFR-nn): `<WCAG level>`; responsive breakpoints: `<...>`
- `data-testid` naming rule: `<feature-slug>.<screen>.<element>` in kebab-case, stable across restyling; selectors live in journey helpers (`tests/journey/helpers/`, unlocked), steps and assertions in the locked journey test.

## Personas and entry points (required)

| Persona (D3) | Role and permissions (D15) | Entry points (route / menu / notification) | Provenance |
|---|---|---|---|
| `<Buyer>` | `<role: buyer>` | `</orders>` | `[stated]` (example) |

## Flows per feature (required)

Repeat the block per feature. One journey test per feature per release (`JT-Fnn-Rn`, `JT-Fnn-MVP` for the MVP) asserts the release's depth, so the flow must show which steps are committed in this release.

### `<F-nn>` — `<feature name>` (journey test `<JT-Fnn-Rn>`)

- Goal of the journey and persona: `<...>` `[proposed]`
- Stories covered this release: `<REQ-nnn (Must), REQ-nnn (Should)...>`; stories deferred or Won't that would extend this flow: `<REQ-nnn: deferred>`
- Flow diagram reference: `<path or Mermaid flowchart>`

| Step | Screen / state | User action | System response | Criterion (AC-nnn.n) | Contract (CT-nn) | Wireframe ref | In journey test | Provenance |
|---|---|---|---|---|---|---|---|---|
| 1 | `<Orders list>` | `<clicks New order>` | `<opens empty form>` | `<AC-003.1>` | `<n/a>` | `<wf-orders-01>` | `<yes>` | `[proposed]` (example) |
| 2 | `<Order form>` | `<submits with no lines>` | `<inline error, stays on form>` | `<AC-003.3>` | `<CT-01>` | `<wf-orders-02>` | `<yes>` | `[proposed]` (example) |

Error and edge paths (each maps to a criterion): `<...>`

Empty, loading and permission-denied states: `<...>`

#### `data-testid` names for `<F-nn>`

| data-testid | Screen | Element | Used in journey step | Provenance |
|---|---|---|---|---|
| `<orders.list.new-button>` | `<Orders list>` | `<primary button>` | `<1>` | `[proposed]` (example) |
| `<orders.form.submit>` | `<Order form>` | `<submit button>` | `<2>` | `[proposed]` (example) |
| `<orders.form.error>` | `<Order form>` | `<inline error region>` | `<2>` | `[proposed]` (example) |

## Wireframe index (required)

| Ref | Screen | File or frame | Features (F-nn) | Status | Provenance |
|---|---|---|---|---|---|
| `<wf-orders-01>` | `<Orders list>` | `<wireframes/orders-list.png>` | `<F-01>` | `<draft \| approved>` | `[proposed]` (example) |

## Navigation and information architecture (optional)

- Site map or navigation tree: `<path or Mermaid block>`
- Shared screens and components reused across features (built inside the first feature slice that needs them): `<...>`

## Content and copy rules (optional)

- Terminology follows D9; UI copy owners: `<...>`
- Validation and error message patterns: `<...>`
- Localization scope this release: `<...>`

## As-is flows (required for existing products, otherwise "not applicable")

| Feature (F-nn) | Existing route / screen | Evidence | Kept / changed / retired | Existing selectors reusable as data-testid | Characterization needed |
|---|---|---|---|---|---|
| `<F-04>` | `</customers/:id>` | `[inferred: src/routes.tsx:31]` | `<changed>` | `<yes: customer.detail.save>` | `<yes>` (example) |

## Open questions (required)

| # | Question | Who answers | Needed by |
|---|---|---|---|
| 1 | `<...>` | `<product owner / designer / accessibility lead>` | `<gate or date>` |

## Gap list (required in Ingest and Reconstruct mode, otherwise "none")

| Section or item | What the sources did not supply | Suggested source |
|---|---|---|
| `<F-04 error paths>` | `<no existing test or doc covers them>` | `<support tickets>` (example) |

## Traceability (required)

- Up: features `<F-nn...>`, stories `<REQ-nnn...>`, criteria `<AC-nnn.n...>`, NFRs `<NFR-nn...>` (accessibility, performance), contracts `<CT-nn...>`
- Down: journey tests `<JT-Fnn-Rn...>`, acceptance tests `<TC-nnn.n...>`, cards `<TASK-nnn...>` (first and last card of each feature carry the journey obligation), test strategy item `<TS-nn>` (journey testing)

## Quality checklist (must-fix criteria)

Used by the Design agent's self-check, the Reviewer agent's final check and the approver.

- [ ] Every user-facing story in the release has a flow.
- [ ] Every screen lists its states: empty, loading, error and success.
- [ ] Every interactive element has a data-testid name the journey tests can use.
- [ ] Accessibility notes refer to the NFR-nn they meet.
- [ ] Error messages agree with the acceptance criteria wording in D7.

## Approval

Approved by `<name>` on `<yyyy-mm-dd>`, version `<n>`, together with D10–D13 and D15–D17.

<!-- AGENT GUIDANCE
Phase: Design & Guardrail. Produced by: Design agent. Approved by: the human at the Design & Guardrail gate, together with D10–D17 in one approval.
Create mode: Start from the user-facing stories and criteria (D6–D7) of the current release, personas and journeys in D3, D9 terms, D13 contracts and the accessibility NFRs in D8. Write one flow block per Business feature (and System feature with a user journey); every step maps to a criterion; every error path in D7 appears in the flow. Fix the data-testid names now so the feature's first card can write the journey test as a failing test and the last card can make it pass. Tag everything [proposed] until confirmed.
Ingest mode: Sources are design files, wireframes, screen specs, UI style guides, existing user guides. Map screens and flows with [stated: <document / frame>] citations; where the source has no error paths or states, leave them unfilled and list them in the gap list.
Reconstruct mode: Read routes, navigation config, UI components, existing e2e tests and their selectors, analytics events. Routes and screens are high reliability with file:line citations; intended behavior and error handling are inferred from tests where they exist, otherwise gaps. Reuse stable existing selectors as data-testid names where possible and note where new ones must be added (by a card, not by this document). A statement without a citation is rejected.
Must not: Write production code or UI; finalize decisions without human choice; add stories or screens not backed by a story (that is Create mode and must be tagged [proposed] and routed to Requirements); widen scope in Ingest or Reconstruct mode.
Gate check: "All of D10–D17 approved together." Activity: "Design UX flows and wireframes for user-facing stories." Repository structure: "ux/ — D14, including data-testid names." Test lifecycle (journey): "steps and assertions only, selectors and fixtures in unlocked helpers"; "A journey helper change may not weaken a locked assertion."
-->
