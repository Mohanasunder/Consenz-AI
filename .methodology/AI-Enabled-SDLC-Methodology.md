# AI-Enabled SDLC Methodology

Oct 26, 2026 · @Sam Mathew

## How it works, in plain terms

**The idea.** AI agents write the documents, tests and code. People decide what to build, make the important calls, and approve every step before the next one starts. Nothing is accepted because it looks right; it is accepted because it meets criteria agreed before the work began.

**The flow.** A project moves through eight phases:

- **Prepare:** name who approves what, set up the environments, and decide how many agents run and how.
- **Discover & Frame:** agree the problem, the users, the features and what the first release (MVP) includes.
- **Requirements Specification:** write user stories with testable acceptance criteria.
- **Design & Guardrail:** decide the architecture and contracts, and write the rules every agent must follow.
- **Task Design:** cut the work into small task cards, each one buildable in a single agent session.
- **Build & Verify:** for each card, the agent writes the tests first, a person approves them, then the agent writes the code until they pass, and a person approves the change.
- **Validate:** test the whole release together, including user acceptance testing.
- **Release & Learn:** ship, watch how it is used, and feed what is learned into the next release.

Prepare and Discover & Frame happen once; Requirements Specification through Release & Learn repeat for every release. An existing product adds one step after Prepare, the Baseline, where agents read the existing code and write down how the system works today before anything changes. A new product keeps its frontend and backend in one repository; an existing product whose code is already split across repositories keeps them, inside a product repository that holds the method.

**What keeps it safe.**

- **Tests before code.** Tests are approved and locked before the code exists, and an agent can never change them to make its code pass.
- **A second pair of eyes.** A separate Reviewer agent checks every phase's work and every code change: it suggests improvements, then confirms the final version meets the agreed criteria before a person sees it.
- **Small pieces.** Each change is small enough for a person to review properly.
- **Specs stay in charge.** If the build shows a spec is wrong, the spec is fixed first and the code follows. The code never quietly becomes the source of truth. Every change is analyzed for its impact first, and only the affected work is redone; no phase is rerun from scratch.

**What people do.** Decide scope and priorities, make architecture calls, approve tests before code, approve each change against its task card, run UAT and sign it off, approve changes whose impact spreads, and say go or no-go on each release. The rest of this document is the detail behind each of these steps, written for the people and agents that run it.

## Overview

This methodology builds new software with AI agents writing the code and humans owning intent and verification. It runs eight phases, plus a Baseline for existing products, produces 35 deliverables, and puts a human approval gate at the end of every phase and every build task. Every phase and every card is checked first by an independent Reviewer agent.

**Who it is for:** product owners, architects and full-stack developers who direct AI agents instead of hand-writing code, and the orchestrator and phase agents that execute the method.

### Core principles

1. **The specifications are the program.** An agent builds exactly what the documents say and fills gaps with its own defaults. Precision in phases 1–4 is what makes phase 5 work.
2. **Humans own intent and verification; agents own generation.** The human decides scope, makes architectural calls, approves tests and accepts changes. The agent drafts, builds, checks and summarizes.
3. **Verify against criteria agreed before the build.** Acceptance criteria are written in phase 2. Tests derived from them are approved before any code is written. Review asks whether the change meets its task card, not whether the code looks right.
4. **Automated checks first, human judgment second.** Tests, linting, type checks and security scans must pass before a person reviews. Human attention goes to intent, edge cases and architectural fit.
5. **Small, vertical, reviewable units.** Each task card is sized to fit within one agent session and produces one reviewable change; a session may carry several cards of one feature.
6. **Agents never edit approved tests to make them pass.** Changing an approved test requires human approval and a recorded reason.
7. **Living specifications.** When the build reveals a spec is wrong, the spec is updated first and the code regenerated. The code never silently becomes the source of truth.
8. **Minimal context per session.** Each phase hands off through a short phase summary, and each task carries a context pack pointing only to the spec sections, contracts and files it needs.
9. **Build by feature, in vertical slices, riskiest first.** Every unit of work delivers a thin end-to-end slice of one feature. No phase produces layer-shaped work (a data layer, an API layer) on its own.

## Phase model at a glance

Eight phases run in sequence, each closed by a human gate after an independent review. Prepare sets up the engagement and the agents; Discover & Frame through Task Design turn intent into specifications precise enough to build from; Build & Verify builds and verifies one task at a time; Validate and Release & Learn prove and ship the whole. Existing products add a Baseline between Prepare and Discover & Frame.

&#91;embedded content: phase model · 8 phases plus Baseline, 35 deliverables, a reviewed gate per phase\]

Feedback from production never patches code directly: it updates the specifications, then re-enters at Requirements Specification, Design & Guardrail or Task Design per the change-control table, or through a Discovery delta for a new feature.

## Process flows

The two flows below share the same eight phases and the same release loop. They differ at the start, where an existing product needs a Baseline before any intent is written, and inside the loop, where existing code adds characterization tests and the unlock procedure. Change entry points are the same in both.

### How the agents work together

&#91;embedded content: how the work flows · phases and their agents, the review loop, and change handling\]

The orchestrator runs everything. Each phase has one producing agent; inside every phase and every card the work goes through the same loop: build, a review pass by the Reviewer agent, fixes, a final check, then a person's approval. A change, whether during a phase or after its gate, never reruns a phase: the Change Impact Analyzer finds exactly what it touches, only those items are edited, and the phase's checks and a person confirm the result.

### New product

&#91;embedded content: process flow, new product · Prepare, 7 phases, 1 release loop, 4 change entry points\]

Discover & Frame runs once and every later phase runs per release. Changes never enter Build & Verify directly. A new feature goes through a Discovery delta. A new story waits for the next release, or is swapped in with its story approved at Requirements Specification and its card at the Task Design gate. A wrong spec stops work until the spec is fixed. An incident takes the emergency and hotfix path.

### Existing product

&#91;embedded content: process flow, existing product · Prepare, Baseline, then the same loop with characterization and unlock\]

After Prepare, the Baseline and its gate come before any intent is written, so agents design against the system that exists rather than a reconstruction of it. Inside the loop, three things differ: Requirements Specification reconstructs stories only for the features the release touches, Task Design starts with Adoption Task 0, and Build & Verify pins kept behavior with characterization tests and retires changed behavior through the unlock procedure. A fifth change type appears: behavior the code has but no document describes, which is either characterized and kept or filed as a defect.

## Phase 0 — Prepare

Phase 0 sets up the engagement and the agent system before any product work: who approves each gate, what the agents may touch, how many run, and how they are coordinated. *Also known as:* Mobilize, Setup.

**Purpose:** Make the run executable. Every later phase assumes named approvers, provisioned access and an approved orchestration plan; Prepare produces them and, for an existing product, plans the Baseline.

**Entry criteria:** An approved engagement (statement of work or internal mandate), a sponsor and a named delivery lead.

**Activities:**

1. Name the roles: sponsor, delivery lead, product owner, architect, the approver for every gate, UAT owners.
2. Set up the environment: repositories (see One repository or several), branch protection, CODEOWNERS and agent token scopes (see Source control and GitHub), CI runner, development and staging environments, secrets store, model access and usage limits. The human provisions every credential and applies every repository setting; agents never hold production credentials and never change their own guardrails. The orchestrator guides the setup: for each repository in D1 it gives the person a checklist of the exact settings (protected default branch, required approval, required CI checks, CODEOWNERS, the orchestrator account's merge access, the agents' token scope), with `gh` commands where possible; asks the person to confirm each repository is done; reads the settings back with read-only access; and records the result per repository in the readiness checklist. A mismatch keeps Prepare from being ready until it is fixed or waived in D34. The CI checks that Task 0 creates are read back the same way when Task 0 is accepted.
3. Record access approvals: which systems, data and documents agents may read, which are off limits (production data, personal data), and who approved each.
4. Classify the product as new or existing, and list its repositories in D1. A new product uses one repository unless D1 states a reason to split. For an existing product, run the estate survey: repositories, size and languages, test and CI state, available documents, integrations, and the people who know the system. If the orchestrator finds code in a product classified as new, or none in one classified as existing, it checks the classification with the delivery lead before going on.
5. For an existing product, write the Baseline plan in D2: scope (whole product, or the areas the first increment touches), agents and modes, reconstruction order, people to interview for rules outside the code, and a time box.
6. Write the agent orchestration plan (D2): agents, models and modes per phase, the review focus per phase, parallelism, session and review-queue limits, lane policy, default review tiers, the low-risk acceptance option and escalation rules; generate its machine copy `.sdlc/orchestration.json`.
7. Install the methodology assets at a pinned version: templates, schemas and the CI check definitions for the `.sdlc/` files (in `.methodology/ci/`, which Task 0 or Adoption Task 0 wires into the pipeline) in `.methodology/`, and the agent definitions in `.claude/`, where Claude Code finds them. A project created from the project starter already has both.
8. Run the readiness checklist.

**Deliverables:**

- **D1.** Engagement setup: roles and gate approvers, repositories (one row each: role, URL, folder, default branch), environments, access approvals and exclusions, tooling and model access, budget and usage limits, cadence, product classification and, for existing products, the estate survey
- **D2.** Agent orchestration plan: agent roster per phase with model and mode, review focus per phase, parallelism and session limits, lane policy, escalation rules and, for existing products, the Baseline plan; machine copy in `.sdlc/orchestration.json`

**AI does:** The orchestrator drafts D1 and D2 from the engagement inputs and the methodology defaults, runs the estate survey on existing code, gives the person a setup checklist for each repository, and checks the environment against the readiness checklist by reading the settings back.

**Human does:** The delivery lead owns D1 and D2: names the approvers, provisions access and credentials, decides parallelism and budget, and approves.

**Exit gate (readiness checklist):** an approver named for every gate; every repository in D1 with branch protection read back and matching D1, CI runner and development environment provisioned (the pipeline itself is built in Task 0); access approvals recorded; methodology assets installed at a pinned version; `.sdlc/orchestration.json` valid against its schema and in agreement with D2; for existing products, the estate survey done and the Baseline plan approved; the Reviewer agent report has no open must-fix findings (or each is waived in D34). The delivery lead approves.

**Not this:** A project management plan or a staffing plan for the humans. Prepare covers only what the agents and the gates need in order to run.

## Baseline (existing products only)

Baseline runs once, between Prepare and Discover & Frame, when the product already exists. It reconstructs the documents the method depends on from the code and whatever documentation exists, so agents design against the system that is there. It is planned in Prepare (the Baseline plan in D2) and executed here as its own stage with its own gate, because it needs its own agents, its own verification and a human confirmation before any intent is written. *Also known as:* As-is reconstruction.

**Purpose:** Give every later agent an approved, cited picture of the as-is: what the product does, how it is built, and the conventions any change must follow.

**Entry criteria:** Prepare gate passed, with the estate survey and Baseline plan approved and read access to the code and systems granted.

**Activities:**

1. Run the Discovery, Requirements and Design agents in Reconstruct mode, and in Ingest mode for existing documents, in the order the Baseline plan sets: charter, architecture, data model, contracts, feature inventory, test strategy. In the split layout the plan splits the work by repository, and one agent merges each deliverable into one document for the whole product.
2. Tag every statement `inferred` with a citation to its evidence. Paths are given from the product repository's root, so in the split layout they start with the code repository's folder (`[inferred: backend/src/orders/routes.ts:42]`). Contracts are rebuilt from both sides, what the provider exposes and what each consumer calls; the gap report lists every mismatch.
3. Interview the people named in the plan for business rules that live outside the code.
4. Write the gap report.
5. The Reviewer agent samples citations against the code before the gate.

**Outputs** (each with header status `baseline`):

- D3 feature inventory: the feature list section of the brief, for the whole product
- D10 architecture, D12 data model and D13 contracts
- D16 test strategy as-is: existing suites, coverage and CI
- D17 agent charter: conventions and commands
- Optional, where evidence exists: D8 NFRs and D11 ADRs
- The gap report (docs/baseline/SUMMARY.md)

Stories and criteria (D6, D7) are not Baseline outputs; each release's Requirements Specification reconstructs them for the features it touches. Characterization tests are not Baseline outputs either; Adoption Task 0 and later cards write them.

**AI does:** Reconstructs and cites; lists conflicts between documents and code; proposes no changes.

**Human does:** Confirms or corrects the feature inventory and the charter; answers the interview questions; triages the gap report.

**Exit gate:** The human confirms or corrects the inferred D3 feature inventory and the D17 charter and accepts the gap report; the Reviewer agent's citation sample is within tolerance and has no open must-fix findings (or each is waived in D34).

**Not this:** Documenting the whole system for its own sake, or fixing anything. Baseline describes; it changes no code and writes no tests.

**Header status and provenance move separately.** The header status `baseline` lets downstream agents use a document as approved input while marking it unconfirmed. At the first gate where a release revises that document (for D10, usually the first increment's Design & Guardrail gate), its header moves to `approved` like any other document. Line-level `inferred` tags do not move with the header: each statement stays inferred until a human confirms it, normally when a release touches it.

**After Baseline.** The reconstructed documents are the same D3 and D10–D17 a new product would have, not a parallel set. Each release edits them as deltas through the normal phases: Discover & Frame adds the next increment's features to the same D3, Design & Guardrail changes D10–D17 where the release changes them, and confirmations turn inferred lines into confirmed ones. Documentation converges on confirmed over time rather than in one effort; areas no release touches can stay inferred, because no agent builds against them.

### Reconstruction reference

| Deliverable | Reconstructed from | Reliability |
| --- | --- | --- |
| D17 agent charter (conventions, commands) | The code itself | High: conventions are observable |
| D10 architecture, D12 data model, D13 contracts | Code, schemas, API definitions, infrastructure config | High for what exists; deployment view needs infrastructure access |
| D16 test strategy, existing coverage | Test suites, CI configuration | High |
| D3 feature inventory | UI routes, navigation, API surface, existing docs | Medium: capabilities are visible, business intent is inferred |
| D6 stories, D7 criteria for existing features | Not in Baseline: reconstructed in each release's Requirements Specification pass from code behavior, existing tests and UI flows, for touched features only | Medium to low: states what the system does, not what it was meant to do |
| D11 ADRs | Patterns in code, commit history, old docs | Low: rationale is proposed, rarely recoverable |
| D8 NFRs | Timeouts, auth, logging, scaling config | Low: targets are rarely visible in code |

**Rules:**

1. Every reconstructed statement is tagged `inferred` and cites its evidence (file and line, test name, route, document). A statement without a citation is rejected. Nothing becomes `confirmed` until a human marks it so.
2. Where documents and code disagree, the code wins for the as-is and the conflict is logged in the gap report. The gap between intent and reality is often the most valuable finding.
3. Reconstruct in priority order: charter, architecture, contracts and the feature inventory for the whole product. Stories and criteria are not reconstructed in Baseline; the first Requirements Specification pass reconstructs them for the features the release touches, tagged inferred with traceability status existing (see Adopting on an existing product).
4. Existing behavior is pinned with characterization tests (see Test lifecycle), not rewritten as acceptance criteria. Acceptance criteria are written fresh only for what is being changed, and the human decides whether current behavior is the intended behavior.
5. Business rules that live outside the code (configuration tables, SAP customizing, people's heads) are listed in the gap report for human interviews; the agent reconstructs the mechanism, not the rule.

**Gap report:** features without tests, contracts without a known consumer, decisions without rationale, undocumented integrations, missing CI or test harness.

## Phase 1 — Discover & Frame

Phase 1 establishes the problem, users, outcomes and explicit boundaries, and ends with an approved product brief. *Also known as:* Framing, Define Intent.

**Purpose:** Anchor every later decision in an approved statement of intent. Non-goals matter most, because an agent will build what nobody asked for.

**Entry criteria:** The Prepare gate passed (and, for an existing product, the Baseline gate); a sponsor, a problem statement or opportunity, and access to stakeholders or source material.

**Activities:**

1. Gather source material: interviews, notes, existing systems, market or process context.
2. Define the problem, target users and the outcomes that would count as success.
3. Set measurable success metrics.
4. Build the feature list: each capability with an ID (F-01, F-02), a type and the value it delivers. Release membership and MoSCoW priority per feature are set in the product build plan (D5), the single source for release scope. Types: Business (sponsor-visible value, typically five to fifteen), System (functional but supporting: user and role administration, audit logging, notifications, data export, settings), Enabler (platform work: scaffold, CI, authentication infrastructure, observability, integration plumbing). The sponsor approves business features on value; the architect or engagement lead confirms system and enabler features.
5. State non-goals and constraints (budget, timeline, technology, compliance).
6. Record initial risks and assumptions.
7. Write the product build plan: decide which features (business, system and enabler), at what depth and MoSCoW priority, make up the first shippable version (MVP), and sketch the releases after it.

**Deliverables:**

- **D3.** Product brief: problem, target users and main journeys, outcomes, success metrics, feature list (F-IDs, typed Business / System / Enabler, with value; release membership and MoSCoW live in D5), non-goals, constraints
- **D4.** Risk and assumptions register (maintained through every later phase)
- **D5.** Product build plan (for each release: provisional at the Discover & Frame gate or Discovery delta, confirmed at the Requirements Specification gate): MVP goal, MVP feature set with minimum depth per feature, initial users, non-negotiable NFRs, dependencies, explicit deferrals, release roadmap, release membership and MoSCoW per feature, success criteria per release and the decision they trigger

**AI does:** Drafts the brief from source material; challenges vague outcomes and unmeasurable metrics; proposes missing non-goals, risks and assumptions; proposes a minimal MVP cut with reasoning.

**Human does:** Owns the intent; decides scope and non-goals; makes the MVP cut and the deferrals; validates with stakeholders; approves the brief and the build plan.

**Exit gate:** The human approves the product brief and the provisional product build plan, knowing the plan is provisional until stories are sized. The MVP feature set in the build plan becomes the scope boundary for the first pass through Requirements Specification.

**Not this:** Open-ended research or a pre-sales discovery exercise. The phase ends with committed scope, not findings.

### Releases and iteration

Discover & Frame runs once for the product; its build plan (D5) names the MVP and the releases after it. Requirements Specification through Release & Learn then run once **per release**, each against that release's slice of the feature list:

- **MVP release:** Architecture, ADRs and the threat model are done for the whole roadmap, because they must hold beyond the MVP; the data model and contracts cover the MVP's features with extension points for the rest. Requirements Specification and Task Design cover only MVP features at MVP depth.
- **Later releases:** Design & Guardrail is incremental: deltas to D10–D17 for this release's features, with D10 and D11 changed only where the architecture changes. The other phases run in full for that release's features.
- **After each release:** Release & Learn feedback updates the brief and build plan, and the next release starts at Requirements Specification.

Agents build only the current release. Task cards reference only that release's stories, even though the full feature list is visible. Call these releases (MVP, R2, R3), never phases.

## Phase 2 — Requirements Specification

Phase 2 converts the approved intent into precise, uniquely identified, testable requirements. *Also known as:* Requirements, Specify.

**Purpose:** Produce requirements an agent can build from without guessing, and from which tests can be derived directly.

**Entry criteria:** Approved product brief (D3) and product build plan (D5). Stories are written only for the current release's features, at the depth the build plan sets.

**Activities:**

1. Write user stories, each with a unique ID (for example REQ-014) and a link to the feature it serves (F-03). A story that maps to no feature is scope creep and goes to a Discovery delta: a D3 update recorded in D35.
2. Write acceptance criteria per story in Given/When/Then form, including edge cases and error paths.
3. Keep stories small enough for one task card, roughly one to four acceptance criteria. When the business wants parts of a story prioritized or released differently (the happy path now, edge cases later), split it here into stories with their own MoSCoW priority.
4. Define non-functional requirements with measurable targets, each with an ID (NFR-nn).
5. Build the domain glossary so business terms have one meaning.
6. Resolve conflicts and ambiguities with stakeholders.
7. Assign each story a MoSCoW priority (Must, Should, Could, Won't) within its release. A story's priority cannot exceed its feature's. Must stories of the release's features define the release's depth; Won't stories are recorded, not dropped, so agents do not rebuild them.
8. Confirm the release plan. With stories written, sized and prioritized, propose revisions to D5: features that grew move partly to a later release, cheap Should features may be pulled in, and the MVP success criteria are checked against the Must stories. The Requirements agent writes the proposal to docs/01-discover/proposed/; the orchestrator invokes the Discovery agent to apply it before the gate; the human approves the confirmed D5 alongside the PRD; the change is recorded in D35. Design & Guardrail may propose a further revision through D35 if the architecture changes feasibility.
9. Give each acceptance criterion an ID (AC-014.2) so its test can be named (TC-014.2) in the traceability matrix.

**Deliverables:**

- **D6.** Product requirements document (PRD) with user stories and unique IDs
- **D7.** Acceptance criteria per story (Given/When/Then)
- **D8.** Non-functional requirements: performance, security, compliance, availability, accessibility
- **D9.** Domain glossary

**AI does:** Drafts stories and criteria from the brief; flags untestable, vague or conflicting requirements; generates edge cases; checks every outcome in D3 is covered; proposes the D5 confirmation revisions from what the stories revealed.

**Human does:** Validates with stakeholders; confirms each criterion is testable; approves the set.

**Exit gate:** Every acceptance criterion is testable and has an ID, every Business and System feature assigned to this release in D5 maps to at least one story, every story maps to a feature and carries a MoSCoW priority, the confirmed D5 for this release is approved alongside the PRD, and the human approves. The Requirements agent reports the Must ratio across business-feature stories; above roughly 60 percent the approver must defend it.

**Not this:** Requirements analysis notes or discussion summaries. The output is a specification.

## Phase 3 — Design & Guardrail

Phase 3 decides how the system will be built and sets the rules the agent must follow while building it. *Also known as:* Design.

**Purpose:** Lock in the decisions that are costly to reverse, and constrain agent behavior before any planning or code.

**Entry criteria:** Approved requirements (D6–D9).

**Activities:**

1. Choose the architecture, stack and deployment model; record each significant choice as an ADR. The architecture must allow each feature to ship as a working vertical slice, with module boundaries that let independent features build in parallel; an ADR records how. Refine the enabler features in D3 once the architecture is known, through the spec change record. A new product that D1 splits across repositories confirms the split with an ADR; in the split layout, D10 names the repository that owns each component, D13 names each contract's provider and consumer repositories, and D16 says where each test level runs.
2. Define the data model and every API or interface contract.
3. Design UX flows and wireframes for user-facing stories.
4. Model threats and define security controls.
5. Define the test strategy: test levels (see Test lifecycle), coverage expectations per level, test data. A contract is one operation, event or schema with an ID (CT-nn); every contract gets a contract test. Test strategy items that cards link to carry IDs (TS-nn).
6. Write the agent charter from the decisions above.

**Deliverables:**

- **D10.** Architecture document: components, integrations, deployment view, module boundaries for parallel builds
- **D11.** Architecture decision records (ADRs)
- **D12.** Data model
- **D13.** API and interface contracts (for example OpenAPI specs)
- **D14.** UX flows and wireframes
- **D15.** Security and threat model
- **D16.** Test strategy
- **D17.** Agent charter (CLAUDE.md / AGENTS.md)

**AI does:** Proposes architecture options with trade-offs; drafts contracts, data model and ADRs; drafts the charter from approved design decisions; checks the design covers every requirement and NFR.

**Human does:** Makes the architectural calls; approves all design documents, including the charter, at one gate.

**Exit gate:** All of D10–D17 approved together, so the charter cannot contradict the architecture; every Enabler feature in the release traces to an NFR-nn or TS-nn item.

**Not this:** Implementation. No production code is written in this phase. Time-boxed spikes to test an architectural option are allowed on a throwaway branch; the spike is deleted once its ADR is written.

### Agent charter (D17) contents

The charter is short, imperative and written for the agent. It is loaded into every build session. It is a separate document from the architecture doc, which explains *why* for humans.

| Section | What it holds | Completed in |
| --- | --- | --- |
| Stack and structure | Languages, frameworks, folder layout | Phase 3 |
| Conventions | Naming, error handling, logging, patterns to use | Phase 3 |
| Source control | Branch per card (card/TASK-nnn) from main, commit messages prefixed with the card ID, one pull request per card, never merge | Phase 3 |
| Forbidden actions | Editing locked tests except through the unlock procedure, reading or writing secrets and production configuration (applies to Builder sessions; deployment runs through the CI pipeline, triggered by a human after the go decision), changing contracts without an ADR, adding dependencies without approval | Phase 3 |
| Definition of done | All non-pending tests pass and only pending tests fail; unit tests at the coverage D16 requires; the card's pending contract tests pass; lint, type and security checks clean; the card's journey and NFR obligations met; change summary written; traceability updated. Within a task, build the thinnest end-to-end path first, then widen. | Phase 3 |
| Commands | Build, test, lint, run, deploy | Task 0 (Phase 5) |
| Learned rules | Rules added when review catches a recurring mistake | Phase 5 onward |

In the split layout the charter has two parts: the product charter (`CLAUDE.md` in the product repository, every section, product-wide) and one short charter per code repository (`CLAUDE.md` in that repository: its stack and structure, conventions, commands and learned rules). The Design agent writes both, they are approved together, and the Builder loads the product charter plus the charter of its card's repository.

### Test lifecycle (D16)

Tests are defined at the acceptance criterion level, one test per criterion; the other levels attach to contracts, journeys, NFRs and existing behavior. One table governs every level. The per-task loop, the review checklist and the write permissions refer to this table and never restate it.

| Level | Derived from | Written by, when | Approved by | Locked | Pending until | Lives in |
| --- | --- | --- | --- | --- | --- | --- |
| Acceptance (TC-nnn.n) | One acceptance criterion each | Builder, at the start of its card, before code | Human for high and medium review tier; Reviewer agent for low | Yes | Never pending: must pass at step 5 of its own card | tests/acceptance |
| Contract (CT-nn) | One D13 operation, event or schema | Builder of Task 0 for the MVP (all D13 contracts; those serving only deferred stories stay pending with owner unassigned); Builder of a contract-test enabling card for new or changed contracts later; Builder of Adoption Task 0 for existing unchanged contracts (not pending, must pass at its step 5) and for new or changed CT-nn in the first increment (pending). Generated from approved contracts, never written by feature cards | Reviewer agent for generated tests; human for any revision through the unlock procedure | Yes | The card listing the CT-nn under Contracts implemented | tests/contract |
| Journey (JT-Fnn-Rn; JT-Fnn-MVP for the MVP) | The committed stories of one Business feature, or a System feature with a user journey, per release; Enabler features have none | Builder of the feature's first card in the release; steps and assertions only, selectors and fixtures in unlocked helpers | Human, always | Yes (helpers unlocked) | The feature's last committed card in the release | tests/journey |
| NFR (per NFR-nn) | A D8 target | Builder of the card that owns the NFR (Task 0 or the first card touching the target), named on the card | Human, always, for the tests; human judges the results | Yes | The owning card: cleared at its step 5, or after the next green nightly run for tests tagged nightly, recorded in D24 | tests/nfr |
| Characterization (existing products) | Current behavior the card must keep | Builder of Adoption Task 0 for areas the committed set touches; later cards for areas not yet covered. Baseline lists areas in the gap report and writes no tests | Human confirms the behavior is intended | Yes | Never pending | tests/characterization |
| Unit | The agent's implementation choices | Builder, during implementation, to the D16 coverage rule restated in the charter | Reviewer agent checks coverage | No | n/a | tests/unit or beside the code |
| UAT (D29) | Committed features at the release's depth | Task design agent drafts; Validation agent finalizes; business users run | Human sign-off | n/a | n/a | docs/04-tasks/uat-draft.md, then docs/06-validate/ |

**Rules**

1. **Before code.** Every level except unit tests exists before the code it verifies; characterization tests pin existing code instead. No test is written after the build to cover it.
2. **Registration and locking, by the orchestrator only.** At every test gate, including the re-approval inside an unlock, the orchestrator (a) writes the lock manifest (`.sdlc/test-lock.json`, file hashes) for the approved files, (b) creates or appends the review record (D24), (c) appends the gate to `.sdlc/events.json`, a structured append-only log of every test gate, unlock, nightly run, acceptance, rejection, merge, deployment and agent session that CI checks against, and (d) registers in `.sdlc/pending.json` each approved test that is pending. A test is pending if and only if the ID it waits for (a waits-for annotation in the test: CT-nn, F-nn with release, or NFR-nn; never a pending flag) resolves to an open card other than this one, or resolves to no open card and is not marked `existing` in D13 or D20, or the test is tagged nightly and owned by this card. The owner is never stored: the orchestrator and CI resolve it at check time from cards not yet accepted (the open card listing the CT-nn under Contracts implemented, the feature's last open committed card for the release, or the open card naming the NFR-nn under NFR tests owned). Unassigned means no open card claims the entry; every Task Design approval, including a single-card one, assigns each unassigned entry the committed set needs to exactly one open card. `.sdlc/` is not in the lock manifest: CI accepts changes to it only from the orchestrator's commit identity and validates each one (additions only at a logged gate, removals only by rule 3, hash changes only by a logged unlock). CI is the authority; a pre-commit hook is optional.
3. **Gate.** At step 5 and at merge, all non-pending tests pass and only pending tests may fail; tests tagged nightly are excluded from the per-card suite and run nightly, on demand on a card branch, and in Validate; intermediate commits on a card branch are exempt. CI allows a pending entry to be removed only (i) on acceptance of the owning card, for tests that passed in its step 5 run, (ii) when the removal matches an unlock in `events.json`, or (iii) when it matches a green nightly run in `events.json`. A card may not end with a pending entry it owns, with one exception: nightly NFR entries, which the orchestrator clears at the next session after a green nightly run, appending the result to the owning card's D24; a failing nightly run produces a defect card. Task 0 sets up the nightly job.
4. **Unlock procedure, the only way a locked test changes.** (a) The card lists the test IDs to revise or retire and the reason under Locked tests to revise or retire (added at a single-card Task Design approval if the card already exists), and the Task design agent adds the files to its Files in scope; (b) the human approves at the test gate, always a human whatever the review tier, logged in `events.json` and D24; (c) the orchestrator removes those IDs from the lock manifest and any pending entry; (d) the Builder edits or deletes the files; (e) the test gate re-approves; (f) the orchestrator re-locks and re-registers any revised test that is still pending. A card carrying unlocks therefore has two passes through the test gate. This covers a locked test found wrong (when the acceptance criterion itself is wrong, the living spec rule runs first), a revised contract (on a contract-test enabling card, whose Contracts implemented then names the CT-nn), a journey changed by a later release including stories added to the feature in that release (on the feature's first card of the release), characterization tests retired because the behavior is being changed, a journey test asserting deferred behavior, and a story added mid-release to a feature whose current-release journey test is already locked (on the feature's new last open committed card). When no open committed card of the feature remains, the Task design agent creates a single-card journey-revision card to carry the unlock.
5. **Branches.** On every card branch the orchestrator writes lock and pending entries at the test gate. At merge it performs a three-way merge of both files against the merge base: a removal made on either side under a logged authority stays removed, additions are united, and a file whose hash changed on both sides needs an unlock; it never re-hashes. The enforcement files (the CI workflow steps that check locks, pending status and `.sdlc/`, the plan-agreement checks, and the hook) are added to the lock manifest on acceptance of Task 0 or Adoption Task 0, recorded in D24, and change only through the unlock procedure. A journey helper change may not weaken a locked assertion; the Reviewer agent checks this.
6. **Hotfix branches** carry the `.sdlc/` state of the production release tag, take precedence on staging over a release candidate, skip the development-environment deploy, use reserved card IDs (TASK-H-nnn), and merge back to main under the rule 5 three-way merge.

## Phase 4 — Task Design

Phase 4 breaks the approved design into small, sequenced, self-contained task cards, each executable by an agent in one session, and schedules them into build lanes. *Also known as:* Decomposition, Plan the Build.

**Purpose:** Make every unit of work reviewable, and give each task only the context it needs.

**Entry criteria:** Approved design package (D10–D17).

**Activities:**

1. Slice the work into vertical increments, each delivering testable behavior end to end.
2. Sequence the slices by feature: Task 0 first, then features by priority and uncertainty, and within a feature Must stories first in dependency order (see Build order below).
3. Write the task cards with their context packs: **one story, one card** by default. A story too big for one agent session is covered by several cards, each taking a subset of its acceptance criteria; D6 and D7 do not change, and the split is approved with the cards at this gate. Two stories are never combined into one card. A card changes one repository; in the split layout, a story whose slice spans repositories is covered by one card per repository under the same rule, provider first (see One repository or several). Enabling, contract-test enabling, journey-revision, defect, rework and hotfix cards take no new story; defect and rework cards link to the criteria they re-test or rework and to their FB-, INC- or IA- ID.
4. Tag each card with a review tier (see Phase 5) and an uncertainty marker (high when the card tests an unproven assumption: a new integration, AI output quality, a performance target).
5. Select the release's committed set: all Must stories, the Should and Could stories chosen at this gate, and the release's enabler features with their enabling cards. Mark the rest deferred in the traceability matrix; deferred stories are not gaps.
6. Draft the UAT scripts (D29 draft) from the committed stories' acceptance criteria; Validate finalizes and runs them.
7. Link every committed story to at least one card in the traceability matrix; mark deferred and Won't stories with their status (deferred, wont), which are not gaps.

**Deliverables:**

- **D18.** Implementation plan: sequence, dependencies, build schedule with lanes and session limits, and milestones, each a group of feature slices within a release
- **D19.** Task cards, starting with Task 0
- **D20.** Traceability matrix, started: feature → requirement → task → test → code; deferred, wont, deferred-built and existing statuses marked

**AI does:** Proposes the slicing and sequence; drafts task cards and context packs; builds the traceability links and flags uncovered requirements.

**Human does:** Checks card size, sequence and coverage; adjusts review tiers and uncertainty markers; approves.

**Exit gate:** Every story in the committed set maps to at least one task card, and every acceptance criterion of a committed story is on exactly one feature card (defect and rework cards that re-test it are listed in D20 in addition); every card links to a story, to the criteria it re-tests or reworks, or, for enabling and journey-revision cards, to an NFR-nn, TS-nn or JT ID; every CT-nn that has or will have a pending entry and that the committed set needs is listed under Contracts implemented on exactly one open card, and every NFR-nn the committed set must meet is named under NFR tests owned on exactly one card; every card fits one agent session; the build schedule's lanes are independent; the human approves the committed set, the sizing, any story spread across several cards, the sequence and the lanes. Deferred stories are marked in D20 and do not count as gaps.

**Not this:** A schedule or Gantt chart. The implementation plan is one output; the task cards are the primary one.

### Task card anatomy (D19)

| Field | Content |
| --- | --- |
| ID and title | TASK-007: Create order endpoint |
| Feature and release | F-ID, release (MVP, R2) and the story's MoSCoW priority |
| Repository | The one repository this card changes (repository ID from D1); its branch and pull request are there |
| Contracts implemented | D13 contracts this card implements; their pending contract tests must pass when the card ends |
| Spec versions | Versions of the D3–D17 documents the card was written against, so a later spec change shows which accepted cards may need rework |
| Enabling-task checklist | Enabling tasks only: the observable checks that count as done (CI green on the skeleton, scan configured), in place of acceptance criteria |
| Characterization tests | Existing code only: the behavior the card must keep, pinned before the change; retirements go under Locked tests to revise or retire |
| NFR tests owned | NFR-nn targets this card must meet; their tests must pass at step 5, except nightly tests, which stay pending until the next green nightly run |
| Locked tests to revise or retire | Test IDs and reasons, for the unlock procedure; empty on most cards |
| Goal | One sentence on the behavior delivered |
| Requirements covered | One story and its criteria (REQ-014); when the story spans several cards, the subset of its criteria this card covers (AC-014.1, AC-014.2) |
| Acceptance criteria | Copied or referenced from D7 |
| Tests to write first | Named test cases derived from the criteria |
| Files in scope | Files or modules the agent may create or change |
| Context pack | Links to the spec sections, contracts and ADRs this task needs, plus the change summaries and touched files of earlier accepted cards in the same feature; nothing more |
| Dependencies | Tasks that must be accepted first |
| Review tier | High, medium or low; sets review depth (see Phase 5) |
| Uncertainty | High or normal; high cards are built early |
| Position in feature | first, middle, last, or first and last; set in Task Design, drives the journey test obligation and feature completion |
| Journey test | Set by position: the first card writes the feature's journey test as a failing test; the last card must make it pass; a one-card feature does both. In the split layout the journey test lives in the product repository: the first card adds it there in a linked pull request, and the last card's step 5 includes a green integration run |
| Out of scope | What this task must not touch |
| Lane | The D18 lane the card runs in; copied with Dependencies into state.json at the Task Design gate |

### Build order

After Task 0, order at the feature level first: features by priority (Must before Should before Could), and within a priority the most uncertain first, so the assumptions that could sink the product are tested while the codebase is small. Within a feature, cards run in dependency order, Must stories first, so that one session can carry the feature from first card to last. Journey tests are per feature per release (JT-F03-R2) and assert that release's depth; position in feature is computed over the feature's committed cards for the release. When the committed cards change through a swap or deferral, the Task design agent recomputes positions at a single-card approval, and a journey test that asserts deferred behavior is revised with human approval. A story spread across several cards is done when its last card is merged; until then the traceability matrix shows it in progress. Low-uncertainty, high-value work comes after; agents are fast at it, so deferring it costs little.

- **No layer tasks.** A shared foundation (a data model, a service, a UI shell) is built inside the first feature slice that needs it, never as a standalone card. Enabler features are the exception, and they are limited to platform work.
- **Milestones are feature groups.** Progress reads as "F-01 and F-02 done", never "backend 60 percent".
- **Review tier and uncertainty are different things.** Review tier (auth, payments) sets how deeply a human reviews; uncertainty (an unproven integration) sets how early a card is built. A payment feature on a familiar gateway is high tier and normal uncertainty.

### Task 0

Task 0 builds the walking skeleton: repository scaffold, CI pipeline, test harness, linting, type checks, security scanning, the contract tests generated from D13 (which the orchestrator registers as pending at the test gate), and the CI checks from `.methodology/ci/` (it copies their workflows into the pipeline and fills in only the test command, which writes JUnit results; on acceptance the workflows and check scripts become locked enforcement files); CODEOWNERS and the pull request template on GitHub (the human applies the branch protection recorded in D1); the human provisions CI credentials. Later releases have no Task 0; a contract-test enabling card at the start of each release takes its place, generating tests only for new or changed CT-nn, and card IDs continue from the previous release. It ends with an empty application deployed by CI to a shared development environment, where every automated check runs. From here on, CI deploys every accepted card to that environment, so deployment is exercised continuously rather than for the first time at release. It also completes the Commands section of the agent charter (D17). In the split layout, Task 0 (or Adoption Task 0) is one card per repository, all in the serial lane L0 and numbered from TASK-000; the product repository's card builds the integration pipeline and the journey test harness.

Task 0 is an **enabling task**: it delivers no user story, so it links to the test strategy (D16) and non-functional requirements (D8) instead of a requirement. Later enabling tasks (a migration framework, an observability setup) follow the same rule. Every feature card links to one story; defect, rework and journey-revision cards link to the criteria or journey test they re-test or rework.

### Task sizing

A card fits one agent session when all of these hold; otherwise the story is covered by several cards (see the activities above):

- One to four acceptance criteria (enabling tasks: a short checklist instead)
- Files in scope you can list by name, typically under ten
- Its tests run in minutes, not hours
- No design decision left open; anything undecided goes back to Phase 3 first

### Build schedule and lanes (D18)

D18 ends with a build schedule that groups the release's cards into **lanes**. A lane is a sequence of cards run in order by one Builder session at a time (a new session per feature, or when context is half used), normally one feature or a few related features. The orchestrator runs lanes in parallel up to the session limit set in D2.

Lanes are independent when all of these hold:

- Their cards' files in scope are disjoint.
- No card depends on a card in another lane, except cards accepted before the lane starts.
- They do not change the same contracts, the same tables through migrations, or the charter.

Cards that fail these tests go into a **serial lane**, which runs alone. Task 0 is always a serial lane of its own.

| Lane | Cards, in order | Features | Starts after | Notes |
| --- | --- | --- | --- | --- |
| L0 (serial) | TASK-000 | Enabler | — | Walking skeleton |
| L1 | TASK-001 → TASK-004 | F-01 | L0 | Riskiest feature first |
| L2 | TASK-005 → TASK-007 | F-02 | L0 | Separate tables from L1 |

## Phase 5 — Build & Verify

Phase 5 implements task cards test-first, one at a time within a lane and in parallel across lanes, with the human approving each completed task. *Also known as:* Build.

**Purpose:** Produce working code in small increments, each verified against its task card.

**Entry criteria:** Approved implementation plan and task cards (D18–D20). Task 0 runs first; every later task requires its dependencies accepted.

### The per-task loop

1. **Load context.** The agent loads the charter (D17; in the split layout, the product charter and its card's repository charter), the task card, its context pack, the feature handoff note if one exists, and the methodology definitions. Nothing else: no phase summaries, no full upstream documents beyond what the context pack names. Later cards in the same session add their card and context pack to what the session already holds.
2. **Write tests.** Per the Test lifecycle table, the agent writes the tests its card requires: acceptance tests, one per criterion; the feature's journey test for this release if position in feature is first; NFR tests the card owns; characterization tests for the behavior a card on existing code must keep; and a list of locked tests to revise or retire, with reasons, for the unlock procedure. On Task 0, Adoption Task 0 and contract-test enabling cards it generates the contract tests; on every other card it confirms that pending contract tests exist for every CT-nn under Contracts implemented and does not write or edit them. Unit tests follow during implementation and are never locked.
3. **Approve tests (test gate).** Tests are approved per the Test lifecycle table: human for high and medium review tier, Reviewer agent for low tier, human always for journey, NFR and characterization tests. On approval the orchestrator writes the lock manifest, registers pending entries, creates or appends D24 and logs the gate in events.json. A card carrying unlocks makes two passes: unlock approval (always human, whatever the tier), Builder edits, re-approval. From here the approved tests are locked.
4. **Implement.** The agent writes code until the approved tests pass, within the card's files in scope.
5. **Run automated checks.** Full test suite, linting, type checks, security scan, lock manifest. All non-pending tests must pass and only pending tests may fail; any other failure returns to step 4. In the split layout these checks run in the card's repository, and a card that must make a journey test pass also needs a green integration run with its branch in place of its repository's `main`. If a locked test itself turns out to be wrong, return to step 2: the test change needs human approval and a recorded reason.
6. **Summarize.** The agent writes the change summary and updates the traceability matrix.
7. **Card review.** The Reviewer agent runs the review pass on the change (must fix, could improve), including whether journey helper changes weaken locked assertions; the Builder fixes and applies the in-scope suggestions; the Reviewer agent's final check confirms the final version, at most two rounds. The result goes into D24 and onto the pull request, with any proposed charter rules.
8. **Approve (human gate).** The human checks the change against the task card, at the depth its review tier requires, and approves or rejects its pull request.
9. **Accept or reject.** Rejection returns to step 4 with written feedback. A recurring mistake becomes a new charter rule. On acceptance, the orchestrator clears the pending entries this card owns whose tests passed in the step 5 run, the orchestrator squash-merges the card's pull request, and CI deploys the change to the shared development environment (not for hotfix branches).
10. **Spec check.** This check applies at any step from 2 to 8, not only at the end. If the task reveals a spec is wrong, or its planned approach fails in a way that changes the design, stop and write a blocker note; the change goes through change impact analysis and the living spec rule (see Cross-phase practices), and the card resumes once the approved path is done. If the task cannot be completed within its scope for any other reason, the agent stops, writes a blocker note in the change summary, and never widens scope on its own.

**Deliverables (per task):**

- **D21.** Approved test suite for the task
- **D22.** Code change: the card's pull request, one per card in the card's repository, squash-merged by the orchestrator (in the split layout, a feature's first card also has a linked pull request for its journey test in the product repository)
- **D23.** Change summary: what changed, why, requirements covered, known gaps, deviations from the card
- **D24.** Review record: checklist, outcome, feedback
- **D25.** Charter updates (learned rules)

**AI does:** Writes tests, then code; runs all checks; writes the change summary; proposes charter rules from review feedback.

**Human does:** Approves tests before code; checks each change against its card; approves or rejects its pull request; approves charter updates.

**Exit gate (per task):** Approved tests pass, all automated checks are clean, and the human accepts the change. **Phase exit:** every task card accepted and the phase's Reviewer agent report has no open must-fix findings (or each is waived in D34).

**Not this:** Build first, test later. The agent may not modify approved tests; a needed test change goes back to the human with a reason.

### Review tiers

| Tier | Typical scope | Human review |
| --- | --- | --- |
| High | Authentication, authorization, payments, data migrations, external integrations, security controls | Human approves tests before code; line-level review of logic, security review, run it locally |
| Medium | Core business logic, new API endpoints, data writes | Human approves tests before code; review against criteria and contracts, spot-check logic and edge cases |
| Low | UI copy and layout, internal refactors covered by tests, documentation | Reviewer agent approves tests; human reviews the change summary and test results, skims the diff |

**Low-risk acceptance options.** By default a person accepts every card. For low-tier cards only, D2 may switch on one of two options once the pilot shows these reviews are routine: **batch acceptance**, where the person accepts several low-tier pull requests together, each with its card review attached; or **Reviewer-agent acceptance with sampling**, where cards that pass the final check are accepted and a person reviews a sample afterwards (for example one in five) plus every card with an open finding. A bad sample switches the project back to human acceptance. High- and medium-tier cards always need a person.

### Parallel builds

Parallelism comes from the lanes in the D18 build schedule: one Builder session per lane, up to the session limit in `orchestration.json`, scheduled by the rule under Scheduling the build. Each card is still reviewed and accepted separately, and the orchestrator merges in dependency order. Cards that touch shared contracts or the charter sit in a serial lane that runs alone. Most feature cards touch the data model through migrations, so lanes may run in parallel only when their migrations touch separate tables.

### Sessions and feature continuity

An agent session has no memory of earlier sessions, so continuity within a feature comes from two mechanisms, used together:

1. **One session runs a feature's cards consecutively by default.** The agent keeps its own decisions, dead ends and mental model of the feature. The session continues until its context is about half used or the feature is done, whichever comes first.
2. **A feature handoff note on session end.** Before a session ends with a feature unfinished, the agent writes `docs/05-build/features/F-nn.md`: decisions made and alternatives rejected, dead ends and edge cases discovered, open threads left out of scope, and the intended shape of the finished feature. Not a summary of work done; the change summaries cover that. The next session loads it before the task card. A session may not end mid-feature without this note.

Parallel sessions still apply across features; within a feature, cards run in one session wherever context allows.

### Review checklist (D24)

- [ ] Change stays within the card's files in scope
- [ ] Every acceptance criterion on the card has a passing test
- [ ] Locked tests unchanged except through the unlock procedure; lock manifest verified
- [ ] Contracts (D13) and data model (D12) respected, or an ADR exists
- [ ] No new dependencies without approval
- [ ] Change summary is accurate and lists known gaps
- [ ] Pending contract tests for every contract the card implements now pass; journey test written if position is first, passing if position is last; retired characterization tests listed and approved
- [ ] NFR tests this card owns pass, or are nightly and registered pending
- [ ] Traceability matrix updated

## Phase 6 — Validate

Phase 6 confirms the system as a whole meets its requirements and is fit for release. *Also known as:* Verification & Validation.

**Purpose:** Catch what task-level verification cannot: integration issues, coverage gaps, NFR shortfalls and real-user fit.

**Entry criteria:** All task cards accepted in Phase 5.

**Activities:**

1. Deploy the release candidate to a production-like staging environment (in the split layout, the commits of one green integration run, one per repository), then run every D16 test level there: acceptance, contract, journey, NFR and characterization, with no pending tests remaining for the committed set; pending contract tests for deferred stories still fail and are listed in D26.
2. Test non-functional requirements against D8 targets: load, performance, accessibility.
3. Run full security and quality scans; review against the threat model (D15).
4. Complete the traceability matrix and resolve every gap.
5. Run user acceptance testing with real users or stakeholders.

**Deliverables:**

- **D26.** Test results and coverage report, including NFR results
- **D27.** Security and quality scan results
- **D28.** Completed traceability matrix: feature → requirement → task → test → code, no gaps across the committed set
- **D29.** UAT script and sign-off

**AI does:** Runs the suites and scans; completes the traceability matrix and flags gaps; finalizes the UAT scripts drafted in Task Design; triages defects into new task cards.

**Human does:** Runs or oversees UAT; judges residual risk; decides which defects block release; signs off.

**Exit gate:** No traceability gaps across the committed set (deferred, wont and existing stories are marked, not gaps; deferred-built code is behind a flag or included in UAT), no open blocking defects, and UAT signed off.

**Not this:** The first time code is verified. That happened per task in Phase 5. Defects found here go back through Phase 5 as task cards.

## Phase 7 — Release & Learn

Phase 7 deploys the system, supports it in production, and feeds what is learned back into the specifications. *Also known as:* Release & Operate.

**Purpose:** Ship safely, and keep the specifications as the source of truth for the next iteration.

**Entry criteria:** Phase 6 sign-off.

**Activities:**

1. Prepare release notes and the deployment runbook, including rollback.
2. Hold the go/no-go decision.
3. Promote the validated candidate from staging to production using the runbook, verify in production, and monitor. This is a promotion, not a first deployment.
4. Log feedback and incidents.
5. Evaluate the release against its success criteria in the build plan (D5) and record the decision they trigger: proceed, pivot or stop. Then turn accepted feedback into spec changes; they enter the next cycle at Requirements Specification, Design & Guardrail or Task Design, per the change-control table. Should and Could stories left from this release are re-prioritized against the feedback, never carried forward automatically.
6. Run a Discovery delta: the Discovery agent updates D3, D4 and D5 for the next release, recorded in D35 and approved by the human. Discover & Frame does not re-run in full.

**Deliverables:**

- **D30.** Release notes
- **D31.** Deployment runbook, including rollback
- **D32.** Operational runbook: monitoring, alerts, support procedures
- **D33.** Feedback and incident log, including each release's evaluation against D5 (proceed, pivot or stop)

**AI does:** Drafts release notes and runbooks from the specs and change summaries; triages feedback and incidents into proposed spec changes or task cards.

**Human does:** Makes the go/no-go call; approves the runbooks; decides which feedback becomes new requirements.

**Exit gate:** Go/no-go approved before deployment. After release, the human approves which feedback enters the next cycle.

**Not this:** Patching code directly to fix spec-level problems. Specs are updated first, then the change runs through Phase 4 and Phase 5.

## Cross-phase practices

Eight practices run through every phase and keep the specifications, not the code, as the source of truth.

**Deliverables:**

- **D34.** Decision log: decisions too small for an ADR, with date, owner and reason
- **D35.** Spec change record: every change to an approved spec (D3–D20), with the trigger and approval

### Living spec rule

When any phase reveals that an approved spec is wrong or incomplete:

1. Stop the affected work only; lanes the change does not touch keep going.
2. The Change Impact Analyzer writes an impact report (see Change impact analysis): classification, restart point, path forward, affected items and release impact.
3. The human approves the recommended path, or chooses another option the report sets out.
4. The orchestrator routes the update to the owning agent (Discovery for D3–D5, Requirements for D6–D9, Design for D10–D17, Task design for D18–D20); the spec is changed as a delta, never by rerunning the phase, and the change is recorded in D35 with a link to the impact report.
5. Scoped re-gate: the owning phase reruns its exit checks and its review over the whole phase output, and the human approves. Each later phase on the path does the same for its own delta.
6. Update the affected cards and tests (rework cards for accepted work, the unlock procedure for locked tests), then resume.

The agent never resolves a spec conflict by coding around it.

### Change impact analysis

Every change to approved work goes through the Change Impact Analyzer before anything is edited, whatever its source: a Builder blocker note, a Reviewer agent finding, a stakeholder request, production feedback or an incident. The analyzer recommends where to restart and what to redo; the human decides. No change reruns a whole phase: work restarts at the right point and runs forward as deltas.

**The impact report** (`docs/changes/IA-nnn.md`, linked from the D35 entry) states:

1. **Classification:** implementation only (inside one card's scope, no spec change), card, story, design or scope.
2. **Restart point:** the earliest phase whose approved deliverable must change.
3. **Path forward:** each later phase as a delta, for the affected items only.
4. **Affected items:** document sections; open cards to update; accepted cards that need rework cards; locked tests to unlock; pending entries that move; lanes to pause and lanes that continue.
5. **Release impact:** dates, scope, any Must story at risk, and whether D5 must be revised.
6. **Options and their cost,** where there is a real choice (for example, defer the story or redesign now).

**How it works.** The mechanical part is tooling that follows the recorded links: the traceability matrix, each card's dependencies, spec versions and files in scope, the lock manifest, the pending registry and the build schedule. It makes the report complete and repeatable. The judgment part is the Change Impact Analyzer agent: it classifies the change, finds design-level effects the links do not show, and sets out the options. It is separate from the orchestrator, which runs the method but makes no judgments, and from the producing agents, so no agent assesses a change to its own work. An implementation-only change gets a one-line report; a small change, a short one.

**Scoped re-gate.** After the owning agent makes the delta, the owning phase reruns its exit checks and its review over the whole phase output, not only the changed section, and the human approves with the impact report in front of them. Items the checks pass are untouched; only flagged items are reworked. Each later phase on the path repeats this for its own delta. A change never reruns a phase's production work. A single-card Task Design approval is this re-gate for a one-card delta: the Task Design checks and phase review run over D18–D20 and the human approves the card.

**Design change during the build.** When a card's planned approach fails:

- **The card's goal, contracts, data model and architecture still stand:** the Builder tries another approach within the card's scope. The acceptance tests still apply, because they test behavior, not implementation. No change process is needed.
- **The new approach changes an ADR, a contract, the data model or files other cards depend on:** the Builder stops and writes a blocker note; the impact report names the restart point (Design & Guardrail) and the affected cards; the orchestrator pauses those cards' lanes while other lanes continue; the Design agent runs a time-boxed spike, whose code is discarded; the architect decides in a superseding ADR; D10–D17 change as a delta with a scoped re-gate; the Task design agent updates open cards and adds rework and enabling cards, and Task Design re-gates; a contract-test enabling card regenerates changed contract tests, and other locked tests change only through the unlock procedure; D5 is revised if dates or scope move; the risk register and, where it fits, the charter record what failed.

**Limits.** The report is only as complete as the traceability, which is why Task Design and Validate check for traceability gaps. The analyzer recommends and never decides: restarting a phase, moving a release or dropping a Must story is a human call.

### Changes during a phase

A change raised while a phase is still in progress, before its gate, follows the same idea at a smaller scale, so the agent edits the right place without redoing the phase:

1. **Progress log.** Every phase keeps `PROGRESS.md`, maintained by its producing agents as they work: what has been produced so far, by ID; decisions and their reasons; open questions; and which IDs depend on which. In Build & Verify it lists cards, lanes and their status. It is the map an agent uses to find the right place to change.
2. **Change note.** The change is written as a short note (CN-nnn) in the progress log: what should change and why. People and agents can raise one; a person confirms a change an agent raises.
3. **In-phase impact analysis.** The Change Impact Analyzer reads the note, the progress log and the drafts, follows the links, and lists exactly which IDs the change touches, directly and through dependencies, in docs/changes/IA-nnn.md linked from the CN-nnn entry. If an approved upstream deliverable is affected, the change process for approved work above takes over.
4. **Approval when it spreads.** A change to one item with nothing depending on it goes straight to the edit; a wider one needs a person's approval of the impact list first.
5. **Focused edit.** The producing agent starts a fresh session with the note, the impact list, the progress log and only the affected items and what they depend on. It may change only the listed IDs; everything else is read-only.
6. **Check and record.** The Reviewer agent checks the before and after: the edit stayed within the listed IDs, and the rest of the phase still agrees with it. The check is recorded as RV-nnn findings in the phase's REVIEW.md and the change in the progress log; nothing approved changed, so there is no D35 entry. The phase then continues to its normal review and gate.

### Gate handling

- Each phase ends with a human approval gate; each build task has two (tests, then change; the test gate is the Reviewer agent for low review tier).
- Every phase gate, Prepare and Baseline included, is preceded by the phase's Reviewer agent; the orchestrator presents the gate only with a review report whose must-fix findings are resolved or waived (see Independent review). Per-task change gates are preceded by the card review by the Reviewer agent instead.
- In the first version of the tooling, gates are **soft**: the orchestrator warns and asks for confirmation when a phase runs out of order or inputs are missing, but does not block. Record any override in D34.
- Approval is recorded in the document itself: approver, date, version.

### Change control

| Change | Route |
| --- | --- |
| Any change to approved work | Change impact analysis first; then the route below, or the path the impact report recommends and the human approves, with scoped re-gates |
| New or changed requirement | Next release by default (see Mid-release changes); if swapped in, or under the living spec rule: Requirements Specification update, then Task Design cards, then Build & Verify |
| Architecture or contract change | New ADR in Design & Guardrail, charter update if needed; a new or changed contract gets a single-card contract-test enabling card that generates its tests (Reviewer agent approval) or revises them through the unlock procedure (human approval); the orchestrator registers them pending against their CT-nn IDs; then affected task cards |
| Defect against an existing criterion | New task card that adds a locked regression test (TC-014.2a); the original test is never edited. The card passes a single-card Task Design approval, then Build & Verify |
| New feature mid-release | Discovery delta (D3, D5 via D35), then the intake and swap rules below |
| New or changed story mid-release | Backlog for the next release by default; current release only by human swap with a comparable deferral (see Mid-release changes) |
| Recurring agent mistake | Charter rule (D25), approved by the human |

### Mid-release changes

New features, new stories and changed stories arrive in every release. The default is that they wait for the next release; entering the current release is an explicit human swap, never an agent decision. Two routes are distinct: a spec error that blocks a committed card follows the living spec rule immediately; a change of intent from a stakeholder follows the intake and swap rules below. Both start with change impact analysis.

**By what arrives:**

- **New story in an existing feature:** update D6/D7 with a MoSCoW priority, then a task card. Enters at Requirements Specification.
- **New feature:** a Discovery delta first (D3 gets the feature, D5 its release), recorded in D35; then stories, then cards. A feature is a sponsor-level decision and cannot be added by the Requirements or Task design agent alone.
- **Changed story:** held as a proposal in docs/02-requirements/proposed/ until the release it is scheduled into starts, or applied at once if swapped in; then a spec change in D6/D7 recorded in D35, and cards and tests written against the old spec version are identified and get rework cards if already accepted.

**Intake rule:** every new item goes to the backlog unless the human approver swaps it in: features to the backlog section of D5, stories to docs/02-requirements/backlog.md, owned by the Requirements agent.

**Swap rule** (all three required to enter the current release):

1. The human approver decides, at a gate or an explicit interrupt; agents log the request and never act on it.
2. A Should or Could story of comparable size leaves the committed set and is marked deferred, so the release stays the same size. Deferring a Must story is not a swap; it requires a D5 revision through D35, and the Requirements agent moves the story's release in D6.
3. The item gets stories, acceptance criteria and a task card before any build. It enters at Requirements Specification, never directly into Build & Verify.

On any swap or deferral the Task design agent also reassigns contract ownership so every CT-nn the committed set needs still sits on exactly one card, retires or revises an orphaned journey test through the unlock procedure on the feature's new last committed card, or on a single-card journey-revision card when none remains, and marks an already-accepted card whose story is later deferred as `deferred-built` in traceability.

**By phase in progress:**

| Arrives during | Handling |
| --- | --- |
| Requirements Specification | Add to the current pass; re-check the Must ratio |
| Design & Guardrail | Check for contract or data-model impact; ADR first if so |
| Task Design | Joins the committed-set decision at the gate |
| Build & Verify | Builder never takes it; orchestrator logs it; cards in flight finish; a swap gets its story and criteria approved at Requirements Specification, then a single-card Task Design approval |
| Validate or later | Next release, except a defect against an existing criterion, which follows its own route |

**Emergency path:** production incidents and legal or security requirements bypass the swap rule. The human declares the emergency, it is recorded in D34 as an override, and it still gets a story and a card, because an agent needs a card to build from. **Hotfix release:** the card (ID TASK-H-nnn) branches from the production release tag, carrying that tag's `.sdlc/` state; it runs the normal loop without the development-environment deploy, then a targeted Validate on staging from that branch (the affected suites plus a smoke test), taking precedence over any release candidate on staging, a go decision, and promotion; it is then merged back to main, where the orchestrator reconciles the lock manifest and pending registry. D30, D31, D33 and D28 are updated for the hotfix.

### Versioning

All deliverables live in the project repository as Markdown or structured files, versioned with the code. A task card references spec versions, so a later spec change shows which accepted tasks may need rework.

### Phase summaries and context handoff

Every phase ends with a half-page **phase summary** (`docs/0N-*/SUMMARY.md`): the decisions made, constraints set, open items, and a list of the phase's documents. The next phase agent loads the summaries of all earlier phases plus the charter (the Builder is exempt: it loads only its card's context, see Build & Verify), and opens a full document only when its task needs it. This keeps any single session's context small no matter how far the project has progressed. Summaries are drafted by the phase agent and approved with the phase gate; the Build & Verify summary is drafted by a fresh Builder session after the release's last card is accepted.

## Deliverables checklist

A complete project produces 35 deliverables. Each is drafted by the named agent and approved by the human at its phase gate; D21–D24 repeat for every task; D25 only when review finds a recurring mistake.

| ID | Deliverable | Phase | Drafted by | Human role | Key sections |
| --- | --- | --- | --- | --- | --- |
| D1 | Engagement setup | 0 Prepare | Orchestrator | Delivery lead owns and approves | Roles and gate approvers; repositories (role, URL, folder, default branch); environments; access approvals and exclusions; tooling and model access; budget and usage limits; cadence; product classification; estate survey (existing products); readiness checklist with settings read back per repository |
| D2 | Agent orchestration plan | 0 Prepare | Orchestrator | Delivery lead owns and approves | Agent roster per phase (model, mode); review focus and reviewer model per phase; parallelism, session and review-queue limits; default review tiers; low-risk acceptance option; lane policy; escalation rules; Baseline plan (existing products); link to orchestration.json |
| D3 | Product brief | 1 Discover & Frame | Discovery agent | Approve | Problem; target users and main journeys; outcomes and success metrics; feature list (F-ID, type, value); non-goals; constraints |
| D4 | Risk and assumptions register | 1 Discover & Frame | Discovery agent | Approve; maintained throughout | Risks (R-nn: likelihood, impact, owner, mitigation); assumptions (A-nn: how and when validated); status history |
| D5 | Product build plan (MVP and release roadmap) | 1 Discover & Frame | Discovery agent | Make the MVP cut, approve; revisit after each release | MVP goal; per-release status; feature set and depth per release; MoSCoW per feature; non-negotiable NFRs; dependencies; deferrals; roadmap; success criteria and the decision each triggers; feature backlog |
| D6 | PRD with user stories | 2 Requirements Specification | Requirements agent | Validate with stakeholders, approve | Personas; stories (REQ-nnn) grouped by feature, with MoSCoW and release; Must ratio; out of scope; open questions |
| D7 | Acceptance criteria | 2 Requirements Specification | Requirements agent | Confirm testable, approve | Criteria per story (AC-nnn.n) in Given/When/Then; edge and error cases; test data notes |
| D8 | Non-functional requirements | 2 Requirements Specification | Requirements agent | Approve targets | NFR-nn by category; measurable target; how measured; test level; nightly flag |
| D9 | Domain glossary | 2 Requirements Specification | Requirements agent | Approve | Term; definition; synonyms to avoid; name used in code |
| D10 | Architecture document | 3 Design & Guardrail | Design agent | Decide, approve | Context; components and responsibilities, with the repository that owns each; integrations; deployment view; cross-cutting concerns; extension points for later releases |
| D11 | Architecture decision records | 3 Design & Guardrail | Design agent | Decide, approve | Per ADR: context; options considered; decision; consequences; status |
| D12 | Data model | 3 Design & Guardrail | Design agent | Approve | Entities, fields and types; relationships; constraints; migration policy |
| D13 | API and interface contracts | 3 Design & Guardrail | Design agent | Approve | Per CT-nn: request, response, errors, auth, versioning; provider and consumer repositories; events and schemas |
| D14 | UX flows and wireframes | 3 Design & Guardrail | Design agent | Approve | Flows per journey; screens and states; data-testid names; accessibility notes |
| D15 | Security and threat model | 3 Design & Guardrail | Design agent | Approve | Assets; trust boundaries; threats (T-nn); controls (C-nn); residual risk |
| D16 | Test strategy | 3 Design & Guardrail | Design agent | Approve | Test levels and tools; where each level lives and runs; TS-nn items; coverage rule; environments; test data; nightly suites; lock and pending policy |
| D17 | Agent charter | 3 Design & Guardrail | Design agent | Approve | Stack and structure; commands; conventions; prohibitions; definition of done; learned rules; in the split layout, one short charter per code repository |
| D18 | Implementation plan | 4 Task Design | Task design agent | Approve, including the lanes | Milestones (feature groups); sequence and dependencies; build schedule (lanes, serial lane, session limit) |
| D19 | Task cards (incl. Task 0) | 4 Task Design | Task design agent | Check size and sequence, approve | The fields in Task card anatomy, including lane and dependencies |
| D20 | Traceability matrix (started) | 4 Task Design | Task design agent | Check coverage | Rows feature → story → criterion → card → test → code; status (committed, deferred, wont, deferred-built, existing) |
| D21 | Approved test suite (per task) | 5 Build & Verify | Builder agent | Approve before code (Reviewer agent for low tier; human always for journey, NFR and characterization tests) | Test files per level; test IDs; approver; lock record; waits-for annotations |
| D22 | Code change (per task) | 5 Build & Verify | Builder agent | Review | Pull request: diff, branch, CI result, link to card |
| D23 | Change summary (per task) | 5 Build & Verify | Builder agent | Review | What changed and why; requirements covered; known gaps; deviations from the card; blockers |
| D24 | Review record (per task) | 5 Build & Verify | Orchestrator (gate records); Reviewer agent (card review) | Complete, accept or reject | Test-gate record; card review by the Reviewer agent against the checklist; outcome; feedback; unlocks; proposed rules |
| D25 | Charter updates | 5 Build & Verify | Reviewer agent | Approve each rule | LR-nnn rule; the mistake that caused it; approval |
| D26 | Test results and coverage report | 6 Validate | Validation agent | Review | Results by level; coverage; NFR results; expected failures; defects raised |
| D27 | Security and quality scan results | 6 Validate | Validation agent | Judge residual risk | Findings by tool and severity; triage; residual risk decision |
| D28 | Completed traceability matrix | 6 Validate | Validation agent | Confirm no gaps | Completed rows; gaps (must be none); deferred items |
| D29 | UAT script and sign-off | 6 Validate | Task design agent (draft), Validation agent (final) | Run UAT, sign off | UAT-Fnn-n scripts; steps and expected results; tester; result; sign-off |
| D30 | Release notes | 7 Release & Learn | Release agent | Approve | Highlights; features delivered; known issues; upgrade notes |
| D31 | Deployment runbook | 7 Release & Learn | Release agent | Approve, go/no-go | Prerequisites; steps; post-deploy verification; rollback; go/no-go record |
| D32 | Operational runbook | 7 Release & Learn | Release agent | Approve | Monitoring; alerts; dashboards; support procedures; escalation |
| D33 | Feedback and incident log | 7 Release & Learn | Release agent | Decide what enters next cycle | FB-nnn and INC-nnn entries; triage; release evaluation against D5 (proceed, pivot or stop) |
| D34 | Decision log | All | Any agent, via orchestrator | Record overrides and decisions | DEC-nnn: date, owner, decision, reason; gate overrides and waivers |
| D35 | Spec change record | All | Any agent, via orchestrator | Approve each spec change | SC-nnn: change, trigger, documents and cards affected, approval |

### Working artifacts

The 35 deliverables are the things a human approves. The method also depends on these working artifacts, which are not approved as documents but which agents must produce and templates must exist for. An agent builder working from the checklist alone would miss them.

| Artifact | Path | Written by | When | Template needed |
| --- | --- | --- | --- | --- |
| Phase summary | docs/0N-\*/SUMMARY.md | The phase agent (a fresh Builder session for Build & Verify) | End of each phase; approved with the phase gate | Yes |
| Baseline gap report | docs/baseline/SUMMARY.md | Discovery, Requirements and Design agents in Reconstruct mode | End of Baseline; confirmed at the Baseline gate (existing products only) | Yes |
| Feature handoff note | docs/05-build/features/F-nn.md | Builder | Before a session ends with a feature unfinished | Yes |
| Backlog | D5 backlog section (features); docs/02-requirements/backlog.md (stories) | Discovery agent; Requirements agent | On intake of a new item not swapped in | Yes |
| Proposals | docs/0N-\*/proposed/ | Any agent proposing a change it may not write | On a spec change, D5 confirmation, enabler refinement or triaged feedback | Yes, one per target deliverable |
| UAT draft | docs/04-tasks/uat-draft.md | Task design agent | Task Design; finalized as D29 in Validate | Shares the D29 template |
| Orchestrator state | .sdlc/state.json | Orchestrator | Every gate and approval | Schema |
| Lock manifest | .sdlc/test-lock.json (one per repository that holds locked tests) | Orchestrator | Every test gate and unlock | Schema |
| Pending registry | .sdlc/pending.json (one per repository that holds locked tests) | Orchestrator | Every test gate, acceptance and nightly run | Schema |
| Events log | .sdlc/events.json | Orchestrator | Every gate, unlock, nightly run, integration run, acceptance, merge, deployment and agent session | Schema |
| Card branch and pull request | GitHub: card/TASK-nnn in the card's repository, one pull request per card | Builder; orchestrator at merge | Every card | Pull request template |
| Integration run | Integration pipeline in the product repository; commits recorded in state.json and events.json | CI, triggered by merges, nightly and by the orchestrator for a card branch | Split layout only | No |
| Review report | docs/0N-\*/REVIEW.md; docs/baseline/REVIEW.md | The Reviewer agent | Before every phase gate; presented with the gate | Yes |
| Orchestration config | .sdlc/orchestration.json | Orchestrator, generated from D2 | Prepare; regenerated on every approved D2 revision, applied at the next phase boundary | Schema |
| Impact report | docs/changes/IA-nnn.md | Change Impact Analyzer | Every change to approved work, before any edit; approved with the recommended path | Yes |
| Progress log | docs/0N-\*/PROGRESS.md; docs/baseline/PROGRESS.md | The phase's producing agents | Throughout each phase; change notes (CN-nnn) are entries in it | Yes |

**Activities with no artifact of their own**, recorded only as traces in the above: gate approvals and the go/no-go decision (document headers, state.json, D34), stakeholder interviews and validation, spikes in Design & Guardrail (deleted after the ADR), the card review by the Reviewer agent (in D24), deployments to development, staging and production (events and D31), nightly runs (events.json), UAT execution (D29 sign-off), and applying proposals (D35).

## Agent architecture

One orchestrator agent runs the methodology. It produces D1 and D2 itself in Prepare, invokes seven producing agents (plus an optional security specialist), up to three in a phase, the Reviewer agent for every phase and every card, and the Change Impact Analyzer for every change. Agents never talk to each other directly; they hand off through approved documents in the repository, and the human approves every gate. How many agents run, which models they use and how they are coordinated is not decided here but per project, in the agent orchestration plan (D2) approved in Prepare.

&#91;embedded content: agent architecture · orchestrator, phase agents, the Reviewer agent and the Impact Analyzer, 1 repository\]

The Reviewer agent is deliberately separate from the agent whose work it checks, and always runs in fresh sessions, so the work is never grading itself.

### Orchestrator responsibilities

1. Read `.sdlc/state.json` and report the current phase, open gates and next action.
2. Before invoking an agent, check its input documents are `approved` or baseline; in the first version of the tooling, warn and ask if not.
3. Invoke the phase agent with the charter, the methodology definitions and only the inputs it needs.
4. Present outputs to the human for approval and record the approval in the document header and state file.
5. In Phase 5, run the per-task loop: Builder writes tests, test gate (lock, pending registration, D24 created), Builder implements, automated checks, Builder summarizes, card review by the Reviewer agent, human approval of the pull request, pending clearance, merge and deploy to the development environment, next task.
6. Route every change to approved work through the Change Impact Analyzer, run the path the human approves with scoped re-gates, and log overrides in D34.
7. Read `.sdlc/orchestration.json` at each phase boundary and run the phase as it says: which agents, models, modes, review focus, parallelism and session limit.
8. Before every gate, start the phase's Reviewer agent in a fresh session and present the gate only with its review report.
9. In Phase 5, schedule cards into lanes by the scheduling rule below.
10. Escalate to the delivery lead, per D2's escalation rules, whenever the plan does not cover a situation; never improvise an agent, model or level of parallelism.
11. Work across every repository `orchestration.json` lists: start each Builder in its card's repository, keep each repository's lock manifest and pending registry, merge and tag in each repository, and in the split layout run the integration pipeline and record the commits of each green run.

### How agents are started

1. **The orchestrator is the only agent a human starts:** a Claude Code session (or equivalent) opened in the project repository (in the split layout, the product repository, which is the outer folder) and running the orchestrator command, `/orchestrator` (`.claude/commands/orchestrator.md`). It runs in that main session, because only the main session can start other agents. It reads `state.json` and `orchestration.json` and reports where the project stands.
2. **Every other agent is spawned by the orchestrator** as a fresh subagent session from its agent definition in `.claude/agents/`, with the model and mode `orchestration.json` gives for the current phase.
3. **The start prompt holds only:** the agent definition, the charter (D17) once it exists, the methodology definitions, the list of input files (the definition's Reads, filtered to the current release), the template paths and the output paths. Nothing from another agent's conversation.
4. **Builders** start one session per lane on the card's branch and carry consecutive cards of one feature; **Reviewer agents** start only after the producing agent reports done, always in a new session, never the producer's.
5. **Ending:** an agent ends by writing its outputs (and, for a Builder mid-feature, the feature handoff note); the orchestrator logs the session in `events.json`. A session nearing its context budget ends cleanly rather than continuing degraded.
6. **Limits:** concurrent sessions never exceed the session limit in `orchestration.json`; an agent that fails twice on the same input is escalated, not restarted a third time.

### The orchestration plan as configuration

D2 is written for people, in Markdown; `.sdlc/orchestration.json` is its machine copy, validated against `orchestration.schema.json`.

- **JSON is authoritative for execution.** The orchestrator never reads the Markdown to decide what to run. CI checks that the two agree (same agents, models, modes, limits) and fails the build if they do not.
- **Applied at phase boundaries only.** A change made mid-phase takes effect when the next phase starts, so a phase never runs under two plans. A change is a D2 revision approved by the delivery lead and recorded in D34.
- **Escalate, never improvise.** When the plan does not cover a situation (an agent fails twice, a model is unavailable, a lane is blocked, a budget limit is reached), the orchestrator stops that work and escalates per D2's escalation rules.

An excerpt follows; a valid file lists all eight phases (`requirements`, `design`, `tasks`, `validate` and `release` are omitted here) and must match `orchestration.schema.json`.

```json
{
  "methodology_version": "1.3",
  "d2_version": "1.0",
  "session_limit": 3,
  "review_queue_limit": 4,
  "budget": { "monthly_usd": 2000, "alert_at_pct": 80 },
  "phases": {
    "prepare":      { "agents": [{ "role": "orchestrator", "model": "opus" }], "review_focus": ["coverage"] },
    "baseline":     { "agents": [{ "role": "design", "mode": "reconstruct", "model": "opus", "split_by": "module" }], "review_focus": ["coverage"], "citation_sample_pct": 10 },
    "discover":     { "agents": [{ "role": "discovery", "mode": "create", "model": "opus" }], "review_focus": ["challenger"] },
    "build":        { "agents": [{ "role": "builder", "model": "sonnet", "per": "lane" }, { "role": "reviewer", "model": "opus", "per": "card" }], "review_focus": ["coverage"], "max_review_rounds": 2 }
  },
  "escalation": { "to": "delivery-lead", "on": ["agent_failed_twice", "model_unavailable", "lane_blocked", "budget_alert"] }
}
```

### Scheduling the build

The orchestrator schedules Build & Verify from the build schedule in D18, by one rule: **a card is ready when every card in its Dependencies is accepted.**

- At the Task Design gate the orchestrator copies each card's dependencies and lane from D18 into `state.json`.
- Lanes run in parallel, one Builder session per lane, up to the session limit (or the lower lane limit D2 sets, so Reviewer agent sessions keep room); within a lane, cards run in order and one session carries a feature's consecutive cards (see Sessions and feature continuity).
- A lane with no ready card waits. The orchestrator never moves a card to another lane; that is a D18 change approved by the human.
- Merges happen in dependency order. A card whose merge conflicts returns to a Builder session on its lane for a rebase; its tests re-run, and the rebased change goes back through the card review by the Reviewer agent and human approval before merge.
- **Plan and running copy agree.** CI checks that the cards, dependencies and lanes in `state.json` match the approved D18, whose build schedule is a table in a defined format that CI parses, as it does for D2 and `orchestration.json`; a mismatch fails the build. Only an approved D18 change, never the orchestrator alone, changes the order.
- **Review-queue limit.** No new card starts while more pull requests are waiting for human approval than the limit set in D2 (`review_queue_limit`), so parallel work matches how fast people can approve it.

### Multi-agent use by phase

One author per deliverable keeps documents coherent, so a phase uses one producing agent unless the work meets the criteria below. Use more than one agent instance in a phase when at least one of the first five holds and the sixth always holds:

1. **Independent units:** the work splits into units with disjoint outputs (features, lanes, modules).
2. **Independence is the point:** a check must not be done by the author (verification, challenge).
3. **Input too large for one session:** a large codebase in Baseline.
4. **Different expertise or tools:** a security specialist, a performance harness.
5. **Critical path:** parallel work shortens elapsed time materially.
6. **Cheap merge:** outputs combine without a human reconciling conflicting text.

| Phase | Producing agents | Parallel instances | Review focus |
| --- | --- | --- | --- |
| Prepare | Orchestrator | No | Coverage |
| Baseline | Discovery, Requirements, Design in Reconstruct mode | Yes, split by repository or module for a large estate; one agent merges each deliverable | Coverage, with citation sampling |
| Discover & Frame | Discovery | No | Challenger |
| Requirements Specification | Requirements | Optional, split by feature for a large release, one agent merging | Testability, coverage |
| Design & Guardrail | Design; optional security specialist | Optional: threat model alongside architecture | Security, coverage |
| Task Design | Task design | No | Coverage |
| Build & Verify | Builders, one per lane | Yes, by lane up to the session limit | Card review on every card; coverage for the phase |
| Validate | Validation | Suites and scans run in parallel; one author | Coverage, security |
| Release & Learn | Release | No | Challenger |

### Independent review

Every phase's output and every task card are checked by the Reviewer agent before a person sees them. It is one role used at two levels, mandatory at both: the **phase review**, for every phase including Prepare and Baseline, and the **card review**, for every card in Build & Verify.

- **Two passes, two sessions.** The *review pass* returns two lists: **must fix**, where the work fails an agreed criterion (the template's quality checklist, the phase's checks below, the card, the charter), and **could improve**, suggestions on judgment (simplicity, clarity, maintainability, better options, risks). The *final check*, in a new session, confirms the final version meets the agreed criteria: pass or fail, with no new suggestions.
- **Fresh sessions, read-only.** Each pass runs with no access to the producing agent's conversation and reads only the work product, its inputs, the templates, the methodology definitions, the `.sdlc/` files (read-only) and, for the Prepare estate-survey check and Baseline citation sampling, the repository. It reports and never edits.
- **Findings** go to the phase's `REVIEW.md`, or for a card into its review record (D24) and onto its pull request, each with an ID (RV-nnn), its list (must fix or could improve), location, evidence and a suggested fix.
- **Gate entry condition.** The orchestrator presents a gate after a passing final check, or after the second failed round with the open must-fix findings listed; the person resolves or waives each one before approving. A must-fix finding still open can be waived only by the human, recorded in D34.
- **Review focus,** set per phase in D2: *challenger* argues against scope and decisions; *testability* asks whether every criterion can be tested as written; *coverage* checks every upstream item is traced downstream; *security* checks threats, controls, secrets and access. For low-risk work D2 can limit the review pass to must-fix only.
- **A different model where it matters.** D2 can run the Reviewer agent on a different model from the producing agent, so the two do not share blind spots.
- **Spec changes.** Every change to an approved deliverable gets a review of the whole phase output before its scoped re-gate (see Change impact analysis).

**The build-review loop** is the same for a phase and for a card:

1. **Build.** The producing agent does the work and checks it against the deliverable's quality checklist; for code, CI runs the tests, lint, type checks and scans.
2. **Review pass.** The Reviewer agent returns must fix and could improve.
3. **Fix.** The producing agent fixes every must-fix finding, applies the suggestions that stay within scope and change no approved spec, and records each declined suggestion, with a reason, against its RV-nnn in PROGRESS.md (phase) or D23 (card). A suggestion that would change scope or a spec goes to the person as a proposal.
4. **Final check.** The Reviewer agent, in a new session, confirms pass or fail. On a fail the producing agent fixes and the check runs again, at most two rounds; anything still failing goes to the person as an open finding.
5. **The person approves,** seeing the result, any open findings and the declined suggestions. Their feedback returns to step 3 (for a card, per-task step 4), followed by a new final check.
6. **Learn.** A finding that recurs becomes a charter rule (D25) or a template change.

The phase review checks, at least:

| Phase | What the phase review's final check confirms (must-fix criteria) |
| --- | --- |
| Prepare | Every gate has an approver; access approvals cover everything D2's agents read; `orchestration.json` is valid and matches D2; for existing products, the estate survey covers every repository and the Baseline plan has a scope and time box |
| Baseline | A sample of inferred statements (D2 sets the rate; default 10 percent, at least 20) checked against the cited code, passing when no more than 5 percent are wrong unless D2 sets another tolerance; no statement without a citation; every template gap appears in the gap report |
| Discover & Frame | Outcomes and metrics are measurable; non-goals exist; every feature has a type and value; the MVP cut is minimal and justified; every risk has an owner |
| Requirements Specification | Every story maps to a D3 feature in the release; every criterion is testable as written; the Must ratio is reported; every NFR has a measurable target; glossary terms are used consistently |
| Design & Guardrail | Every story is served by a component and a contract; every costly decision has an ADR; every threat has a control; the test strategy covers every NFR; the charter agrees with D10–D16 |
| Task Design | Every committed story has a card and every acceptance criterion is on exactly one feature card; every card meets the sizing rules; lanes are independent; each CT-nn and NFR-nn has exactly one owning card |
| Build & Verify | All cards accepted; traceability rows complete; the pending registry holds only expected entries; learned rules recorded |
| Validate | No traceability gaps; every scan finding triaged; UAT scripts cover every Must story |
| Release & Learn | Runbooks include rollback and post-deploy verification; release notes match the accepted cards; the release is evaluated against D5 |

**Four feedback loops** carry what reviews find to where it can be fixed:

1. **Within a phase or a card:** review pass → fix → final check, at most two rounds.
2. **Across phases:** a later phase finds an upstream spec wrong → change impact analysis and the living spec rule → D35.
3. **Into the agent:** a finding that recurs → a learned rule in the charter (D25).
4. **Into the method:** findings that recur across phases or projects → a change to a template or agent definition, made by the methodology owner in the methodology assets and released as a new version; never patched inside a project.

### Methodology assets and project deliverables

Two kinds of thing are kept apart:

- **Methodology assets:** this document, the agent definitions, the templates, the schemas, the CI checks and the orchestrator itself. Owned by the methodology owner at Applexus, versioned, and installed into a project at a pinned version in Prepare: the agent definitions and the orchestrator command in `.claude/`, everything else in `.methodology/`. Projects do not edit them; improvements come back through the fourth feedback loop.
- **Project deliverables:** D1–D35 and the working artifacts, produced per project from the templates and owned by the project.

The charter (D17) and the orchestration plan (D2) configure agents but are project deliverables: they say how this project's agents behave and run. The agent definitions they refer to are assets.

### Agent definitions

Each agent's definition is a file in the project's `.claude/agents/` folder (the orchestrator's is `.claude/commands/orchestrator.md`), installed from the package's `agents/` folder. The table below is what every definition must respect.

| Agent | Reads | Writes | Must not |
| --- | --- | --- | --- |
| Discovery | Source material, interviews, notes; D5, D33, D35 and docs/01-discover/proposed/ when applying proposals or running a Discovery delta; the codebase in Reconstruct mode | D3–D5; in Baseline, its sections of docs/baseline/SUMMARY.md | Invent requirements or solutions |
| Requirements | D3–D5 (current release's features); the codebase in Reconstruct mode | D6–D9; proposed D5 revision; in Baseline, its sections of docs/baseline/SUMMARY.md | Make design choices; write untestable criteria; omit or under-report the Must ratio |
| Design | D3–D9; current D10–D17 and D35 for release deltas; the codebase in Reconstruct mode | D10–D17; enabler-feature proposals to docs/01-discover/proposed/; in Baseline, its sections of docs/baseline/SUMMARY.md | Write production code; finalize decisions without human choice |
| Task design | D3–D17 (current release only), D35, docs/04-tasks/proposed/ | D18–D20, D29 draft | Create tasks spanning more than one session, feature tasks with no requirement link, or layer tasks (a data layer, an API layer) that deliver no feature slice |
| Builder | D17, one task card, its context pack, the feature handoff note, its card's D20 rows, its card's D24 findings | D21–D23, code, feature handoff note, traceability rows; the Build & Verify SUMMARY.md (a fresh session, after the release's last card); charter Commands section in Task 0 only | Edit approved tests; touch files outside scope; add dependencies unapproved |
| Reviewer agent (every phase and every card) | The work product (a phase's deliverables, or a card with its tests, change and check results), its inputs, the templates, the methodology definitions; the change note and PROGRESS.md for in-phase changes; .sdlc/ files (read-only); the repository for the Prepare and Baseline checks | REVIEW.md for a phase; the card review in D24 and on the pull request; proposed D25 rules | Edit any deliverable, code or test; approve or accept anything except low-tier and generated contract tests at the test gate, and low-tier cards when D2 switches on Reviewer-agent acceptance with sampling; run more than two final-check rounds |
| Validation | D6–D8, D15, D16, D20, D29 draft, full codebase and suites | D26–D29; proposed cards to docs/04-tasks/proposed/ | Fix defects directly; they go back as task cards |
| Release | D5, specs, change summaries, D26–D29 | D30–D33; proposed cards and D3–D5 proposals | Deploy without a recorded go decision |
| Orchestrator | Engagement inputs; state.json, orchestration.json, document headers, events.json; the codebase for the estate survey | D1, D2 drafts; .sdlc/; D24 gate records; D25 rules after approval; D34 and D35 entries; Commands section of CLAUDE.md after human approval (after Task 0) | Approve any gate; run agents, models or parallelism that orchestration.json does not name |
| Change Impact Analyzer | The change request or change note; the specs; PROGRESS.md and in-progress drafts; traceability.csv; task cards; .sdlc/ files and the build schedule (read-only); the codebase | Impact reports in docs/changes/ | Edit any deliverable, code or test; decide the path; assess a change to work it produced |

### Who runs when

| Agent | What it does | When it runs |
| --- | --- | --- |
| Orchestrator | Runs the method: starts every other agent, schedules lanes, presents gates, merges approved pull requests; drafts D1–D2 | Throughout |
| Discovery | Brief, risks, build plan (D3–D5) | Discover & Frame; Baseline; Discovery deltas |
| Requirements | Stories, criteria, NFRs, glossary (D6–D9) | Requirements Specification; Baseline; any later spec delta routed by the orchestrator |
| Design (plus optional security specialist) | Architecture, contracts, data model, UX, threat model, test strategy, charter (D10–D17) | Design & Guardrail; Baseline; any later spec delta routed by the orchestrator |
| Task design | Task cards, build schedule and lanes, traceability (D18–D20); later single-card, rework, defect and journey-revision cards | Task Design; any later card change routed by the orchestrator |
| Builder | A card's tests, then its code and change summary, on the card's branch | Build & Verify, one session per lane |
| Reviewer agent | Review pass (must fix, could improve) and final check, for a phase or a card | Every phase before its gate; every card before human approval; every change |
| Validation | Every test level and scan on the whole release; UAT finalized | Validate |
| Release | Release notes, runbooks, feedback log (D30–D33) | Release & Learn |
| Change Impact Analyzer | Assesses a change and recommends where to restart | Only when a change comes up, during or after a phase |

For one task card only two agents are involved, a Builder and the Reviewer agent; the phase review of Build & Verify runs once, at the end of the phase.

### Shared context every agent loads

- The methodology definitions: phase names, aliases, purpose and "Not this" lines from this document
- The agent charter (D17), once it exists
- Its phase's `PROGRESS.md`, and its phase's `REVIEW.md` (or, for a Builder, its card's D24 findings) when it is fixing findings or making a change
- Its own agent definition: role, inputs, outputs, prohibitions, output templates

### Agent operating modes

Every phase agent works in up to three modes (the Builder in Create and Reconstruct only), and its definition must specify each mode it supports. A real project usually mixes them within one deliverable.

| Mode | Starts from | Produces | Provenance tag |
| --- | --- | --- | --- |
| Create | Upstream deliverables and human input | The deliverable, fresh | `stated` (human said it) or `proposed` (agent suggested it, awaiting confirmation) |
| Ingest | Existing documents in any format: BRDs, wiki pages, spreadsheets, slides, tickets | The deliverable in the standard template, mapped from the sources, plus a gap list of template sections the sources do not cover | `stated` with a source citation, or `inferred` where the agent had to interpret |
| Reconstruct | The code, schemas, contracts, tests, infrastructure and history | The deliverable as the system actually is, plus a gap report | `inferred` with a file, test or route citation; never without one |

**Rules across modes:**

1. Output is always the standard template for that deliverable, whatever the mode, so downstream agents read one shape.
2. Every statement carries a provenance tag; `inferred` and `proposed` statements become `confirmed` only when a human marks them so at the gate.
3. Where sources conflict (two documents, or a document and the code), the agent records both, prefers the code for the as-is, and lists the conflict in the gap list rather than choosing silently.
4. Ingest and Reconstruct never widen scope: they fill the template from evidence and list what is missing. Proposing new features or stories is Create mode and is tagged `proposed`.

### Agent capabilities by mode

| Agent | Create from | Ingest from | Reconstruct from |
| --- | --- | --- | --- |
| Discovery | Interviews, notes, sponsor input | Business cases, BRDs, roadmaps, pitch decks, existing product docs | UI routes, navigation, API surface, feature flags, analytics events |
| Requirements | D3–D5, stakeholder sessions | BRDs, functional specs, ticket backlogs, test plans, support tickets | Code behavior, existing tests, UI flows, validation rules |
| Design | D3–D9, architect decisions | Architecture docs, design docs, API docs, data dictionaries, security reviews | Code structure, schemas, API definitions, infrastructure config, dependency manifests |
| Task design | D3–D17 | Existing backlogs, sprint plans, work breakdowns | Open branches, TODOs, partially built features |
| Builder | Task card, context pack | Not applicable | Existing code it must extend, read before writing |
| Reviewer agent | The work product, its criteria, the templates | Existing review checklists, coding standards, audit findings | Patterns a change should match; citations sampled against the code (Baseline) |
| Validation | D6–D8, D15, D16, D20 | Existing test plans, UAT scripts, scan reports | Existing suites and their coverage |
| Release | Specs, summaries, D26–D29 | Existing runbooks, release notes, incident records | Deployment scripts, pipelines, monitoring config |
| Orchestrator | Engagement inputs, methodology defaults | Statements of work, project plans, access registers | Estate survey: repositories, languages, CI and test state |
| Change Impact Analyzer | Change requests, the recorded links | Change tickets, incident reports | Code dependencies the links do not show |

### Deliverable template requirements

Every deliverable has a template, and every template has the same frame so agents in any mode produce comparable output:

1. **Header:** id, phase, release, status, version, approved\_by, approved\_on, inputs (the document header defined under Repository structure). For deliverables that are not documents (traceability.csv, tests, code) the approval is recorded in state.json instead.
2. **Purpose line:** one sentence on what this deliverable is for and who approves it.
3. **Required sections** specific to the deliverable, each marked required or optional, so Ingest mode can report which are unfilled.
4. **Provenance per statement:** every requirement, decision, feature or rule carries a tag (`stated`, `proposed`, `inferred`, `confirmed`) and, for `inferred` and `stated`-from-source, a citation; D21–D24 are exempt.
5. **Open questions:** what the agent could not resolve and who should answer.
6. **Gap list** (Ingest and Reconstruct): required sections or items the sources did not supply.
7. **Traceability fields:** the IDs this deliverable links up to (feature, story, criterion) and down to (task, test), as applicable.
8. **Quality checklist:** the deliverable's must-fix criteria, short and explicit, used by the producing agent's self-check, the Reviewer agent's final check and the person approving it.

Templates for D1–D35 are built from this frame; the agent definitions for each phase reference the templates they produce and consume.

## Repository structure and handoffs

Agents hand off only through files in the project repository: each agent reads its listed inputs and writes its listed outputs. No agent relies on another agent's conversation, which keeps context small and makes every handoff reviewable.

```text
project-root/
├── CLAUDE.md                    # D17 agent charter; Learned rules section holds D25
├── .sdlc/                       # written only by the orchestrator; not in the lock manifest
│   ├── orchestration.json       # D2 machine copy; read at phase boundaries; authoritative for execution
│   ├── state.json               # phase, release, gate approvals, cards with lanes, dependencies and owner-resolution fields
│   ├── test-lock.json           # hashes of locked tests and enforcement files, verified by CI
│   ├── pending.json             # pending tests keyed by test ID and the F-/CT-/NFR- ID they wait for
│   └── events.json              # append-only log of gates, sessions, unlocks, nightly runs, acceptances, merges
├── .claude/                     # pinned agent definitions: commands/orchestrator.md and agents/*.md; read-only, changed only by upgrading the pin
├── .methodology/                # pinned methodology assets (this document as Markdown, Word and PDF, the overview deck, the project guide, templates, schemas, CI checks in ci/, VERSION); read-only, changed only by upgrading the pin
├── .github/ (or CI equivalent)  # pipeline, built in Task 0 from .methodology/ci/workflows/; the check workflows are locked enforcement files
├── infra/                       # deployment and environment configuration
├── docs/
│   ├── 00-prepare/              # every phase folder also holds SUMMARY.md, PROGRESS.md and REVIEW.md
│   │   ├── engagement-setup.md  # D1
│   │   └── orchestration-plan.md # D2 (human-readable; machine copy in .sdlc/)
│   ├── baseline/                # existing products only
│   │   ├── SUMMARY.md           # gap report
│   │   └── REVIEW.md            # incl. the citation sample
│   ├── 01-discover/
│   │   ├── product-brief.md     # D3
│   │   ├── risk-register.md     # D4
│   │   ├── product-build-plan.md # D5, single source for release scope, incl. the feature backlog
│   │   └── proposed/            # changes to D3–D5 proposed by other agents, applied by Discovery
│   ├── 02-requirements/
│   │   ├── prd.md               # D6, D7 (criteria inline per story, with MoSCoW)
│   │   ├── nfr.md               # D8 (NFR-nn)
│   │   ├── glossary.md          # D9
│   │   ├── backlog.md           # story backlog (BL-nnn), owned by the Requirements agent
│   │   └── proposed/
│   ├── 03-design/
│   │   ├── architecture.md      # D10
│   │   ├── adr/ADR-001-*.md     # D11
│   │   ├── data-model.md        # D12
│   │   ├── contracts/           # D13 (CT-nn per operation, event or schema)
│   │   ├── ux/                  # D14, including data-testid names
│   │   ├── threat-model.md      # D15 (T-nn, C-nn)
│   │   ├── test-strategy.md     # D16 (TS-nn)
│   │   └── proposed/
│   ├── 04-tasks/
│   │   ├── implementation-plan.md   # D18, milestones and build schedule (lanes)
│   │   ├── cards/TASK-000.md …      # D19
│   │   ├── proposed/                # cards proposed by Validation and Release agents
│   │   └── uat-draft.md             # D29 draft
│   ├── 05-build/
│   │   ├── tests/TASK-nnn.md        # D21 record: approved test files per card
│   │   ├── summaries/TASK-nnn.md    # D23
│   │   ├── reviews/TASK-nnn.md      # D24, incl. test approvals and unlocks
│   │   └── features/F-nn.md         # feature handoff notes
│   ├── 06-validate/                 # D26, D27, D29 final
│   ├── 07-release/                  # D30–D33
│   ├── changes/IA-nnn.md            # impact reports, one per change
│   ├── traceability.csv             # D20 / D28, shared across phases
│   ├── decision-log.md              # D34
│   └── spec-changes.md              # D35
├── src/                         # D22 code
└── tests/                       # D21 = every test level a card writes
    ├── acceptance/              # locked after approval
    ├── contract/                # locked
    ├── journey/                 # locked (steps and assertions); helpers/ unlocked
    ├── nfr/                     # locked
    ├── characterization/        # locked, existing products
    └── unit/                    # never locked; may also sit beside the code
```

### One repository or several

**New products use one repository.** The frontend and backend are separate applications in it (for example `src/apps/web` and `src/apps/api`), built and deployed on their own. One repository keeps every card a full vertical slice in one pull request, lets a contract change and both its sides change together, and runs every test level in one CI run. A new product splits only when D1 states a reason (separate teams or companies with different release schedules, a backend that serves several clients, a mobile app on app-store releases, or a security or compliance rule that requires separate access) and an ADR in the first Design & Guardrail confirms it.

**Existing products keep the repositories they have (the split layout).** A new **product repository** holds the method; the existing **code repositories** are cloned inside it, each in the folder D1 names, and listed in its `.gitignore`. The product repository is the outer folder, the one opened in VS Code, because Claude Code finds agent definitions only in the folder it starts in and the folders above.

```text
product/                         # product repository: open this folder
├── CLAUDE.md                    # product charter (D17)
├── .sdlc/                       # orchestration, state and events for the whole product; lock and pending files for its own tests
├── .claude/  .methodology/  docs/
├── .github/                     # integration pipeline
├── tests/journey/               # journey tests (locked; helpers/ unlocked)
├── frontend/                    # code repository, cloned here, ignored by the product repository
│   ├── CLAUDE.md                # this repository's charter
│   ├── .sdlc/                   # test-lock.json and pending.json for this repository's tests
│   ├── .github/                 # this repository's CI, with its own lock and pending checks
│   ├── src/
│   └── tests/                   # acceptance, contract, characterization, nfr, unit
└── backend/                     # code repository, same shape
```

Rules for the split layout:

1. **A card changes one repository** and opens one pull request there. A story whose slice spans repositories gets one card per repository, provider first (the card listing the CT-nn under Contracts implemented), then each consumer. Each acceptance criterion sits on the card in whose repository it can be tested; the story is done when its last card is merged. These cards are parts of one vertical slice, not layer tasks, and milestones still read "F-01 done". A lane may hold a feature's cards from several repositories, run by one Builder session.
2. **Tests run where the code is.** Acceptance and unit tests in a code repository run against the other side's contract stub, generated from D13. Contract tests are generated from D13 on both sides: the provider's in its repository, each consumer's in its own. Journey tests live in the product repository; a feature's first card adds its journey test there in a linked pull request, approved at the same test gate and merged with the card.
3. **Each repository keeps its own locks.** Every repository that holds locked tests has its own `.sdlc/test-lock.json` and `.sdlc/pending.json`, written only by the orchestrator and checked by that repository's CI. Test lifecycle rules 2 to 5 apply per repository. The product repository's `.sdlc/` also holds `orchestration.json`, `state.json` and `events.json` for the whole product.
4. **The integration pipeline proves the sides together.** It lives in the product repository, checks out every code repository at given commits, and runs the journey tests: after every merge to a code repository's `main`, nightly, and on demand for a card branch. The orchestrator records the commits of each green run in `state.json` and `events.json`. The release candidate is the set of commits from one green run.
5. **Releases are tagged everywhere.** The orchestrator puts the same release tag on every repository at the release candidate's commits. A hotfix branch starts from the tag in the repository it fixes.

**Moving to one repository later** is optional. It is decided with an ADR and done by people (tech lead or DevOps, with a tool that keeps history, such as `git subtree` or `git filter-repo`), never by an agent and never in Baseline, which changes no code. It is best done before Prepare, so Baseline citations point at the final paths.

### Document header

Every deliverable starts with a header the orchestrator reads to check gates:

```yaml
---
id: [D6, D7]          # one id, or several when one file holds more than one deliverable
phase: 2
release: MVP
status: draft | in-review | approved | baseline
version: 1.2
approved_by: <name>
approved_on: <date>
inputs: [D3, D4, D5]
---
```

### Handoff rules

1. An agent may start only when its input documents are approved or carry status baseline; in the first version of the tooling the orchestrator warns and asks instead of blocking.
2. An agent writes only to its own phase folder, plus D34 and D35 through the orchestrator, with these exceptions: the Builder writes the files listed in its card's Files in scope, all in the card's repository (plus, in the split layout, a feature's journey test in the product repository on the feature's first card), which may include `src/`, `tests/` (unlocked files, or files unlocked by the unlock procedure), build, CI, dependency and infrastructure configuration other than the locked enforcement files, `docs/05-build/summaries/` and `docs/05-build/features/`, and in Task 0 only the Commands section of `CLAUDE.md` (later Commands changes are proposed in D23 and applied by the orchestrator after human approval); the Design agent writes `CLAUDE.md` (D17), and in the split layout each code repository's `CLAUDE.md`; the Requirements, Task design, Builder and Validation agents update `docs/traceability.csv`; only the orchestrator writes `.sdlc/`, the gate entries of D24 (create and append: gates, unlocks, nightly results, outcomes), and charter rules (D25), the latter from the Reviewer agent's proposals after human approval and recorded in D35; the Reviewer agent writes only review findings, its card reviews into D24 and the phase's `REVIEW.md`, and the Build & Verify summary (docs/05-build/SUMMARY.md) is drafted by a fresh Builder session after the release's last card is accepted; every producing agent appends to its phase's `PROGRESS.md`; in Baseline, the Discovery, Requirements and Design agents write their sections of `docs/baseline/SUMMARY.md`, merged by the agent D2 names; the Change Impact Analyzer writes only `docs/changes/`; the Validation and Release agents write proposed task cards to `docs/04-tasks/proposed/`, which the Task design agent finalizes; spec changes to D6–D20 are routed by the orchestrator to the owning agent (Requirements for D6–D9, Design for D10–D17, Task design for D18–D20), and any other agent writes its proposal to that phase's `proposed/` folder; the Discovery agent updates D3, D4 and D5 at any time, through D35 with human approval, applying proposals that any agent writes to `docs/01-discover/proposed/` (the confirmed D5, enabler-feature refinements from Design, new risks, feedback triaged by the Release agent).
3. Approved tests under `tests/` are write-protected for the Builder agent; CI enforces it; a hook is optional.
4. The orchestrator updates `state.json` to record gate approvals, phase changes and card acceptance only after a recorded human approval, or a Reviewer-agent acceptance that D2 permits; it updates scheduling fields (active cards, sessions, lanes, next action) as the build runs.

### Source control and GitHub

The method follows GitHub flow, the model most product teams use: a protected `main`, a short-lived branch per ticket, a pull request with review and CI, and tags for releases. The ticket is the **task card**, because a card is already sized the way a good human ticket is: one session of work and one reviewable change. In the split layout every rule applies in each repository, and each card's branch and pull request are in the card's repository. Six rules:

1. **One branch per task card,** cut from `main` and named with the card ID (`card/TASK-014`). A card starts only when its dependencies are merged, so every branch starts from code that has passed review. Stories, features and releases have no branches.
2. **Commits are free-form inside the branch,** each message starting with the card ID. Individual commits are not reviewed.
3. **One pull request per card;** the pull request is D22. Its description is the change summary (D23), the Reviewer agent's card review is posted on it, and the human's approval of it is the card's acceptance at step 9.
4. **Squash merge, by the orchestrator only,** in dependency order. `main` gets one commit per accepted card, and the traceability matrix records that commit.
5. **`main` is protected:** no direct pushes except the orchestrator's identity committing approved documents and .sdlc/ after a recorded approval; CI must pass; one human approval, or, for low-tier cards under Reviewer-agent acceptance in D2, the Reviewer agent's passing final check recorded in D24. CODEOWNERS requires a human for `tests/`, `.sdlc/`, `.methodology/`, `.claude/`, the CI workflows and the charter.
6. **Each release is a tag** (`release/MVP`, `release/R2`) on the commit validated on staging; in the split layout, the same tag on every repository. Hotfix branches start from that tag.

**Who does what.** The Builder creates the branch, commits, pushes and opens the pull request; the orchestrator merges, tags releases, and commits approved documents and .sdlc/ to main after each recorded approval; people approve pull requests. The agents' GitHub token can push branches and open pull requests, but cannot merge to `main`, change branch protection or edit locked enforcement files; only the orchestrator's identity merges.

**Where it is set up.** Prepare records each repository, its branch protection, CODEOWNERS and token scopes in D1; the person applies the settings from the orchestrator's checklist, and the orchestrator reads them back before Prepare is ready (see Phase 0). The charter (D17) states the branch and commit conventions; Task 0 (or Adoption Task 0) commits CODEOWNERS and the pull request template to each repository, and the orchestrator reads back the required CI checks it adds once the person has applied them.

**Kept deliberately simple.** Spec documents need no pull requests: their approval is in the document header and the state file. Feature flags are used only when a release must ship with a feature unfinished; otherwise releases are cut at feature boundaries. GitHub labels, milestones and issue mirroring are optional views, never the source of truth; a team that tracks stories in Jira can show cards as subtasks under each story while branches stay per card.

### ID schemes and conventions

Every identifier agents and templates use. Headers write deliverable IDs without zero padding (`id: D6`, `id: [D6, D7]`); template file names use two digits (`D06-...`).

| Thing | ID | Defined in |
| --- | --- | --- |
| Feature | F-nn | D3 |
| Risk, assumption | R-nn, A-nn | D4 |
| Story | REQ-nnn | D6 |
| Acceptance criterion | AC-nnn.n | D7 |
| Non-functional requirement | NFR-nn | D8 |
| Architecture decision | ADR-nnn | D11 |
| Contract (one operation, event or schema) | CT-nn | D13 |
| Threat, control | T-nn, C-nn | D15 |
| Test strategy item | TS-nn | D16 |
| Acceptance test | TC-nnn.n (tests AC-nnn.n) | D21 |
| Journey test | JT-Fnn-Rn, JT-Fnn-MVP | D21 |
| Characterization test | CH-nnn | D21 |
| Task card | TASK-nnn; hotfix TASK-H-nnn; Task 0 is TASK-000 | D19 |
| Learned rule | LR-nnn | D25 |
| Backlog item (before it becomes a story) | BL-nnn | backlog.md |
| Event | EV-nnnnn | .sdlc/events.json |
| Feedback item, incident | FB-nnn, INC-nnn | D33 |
| Decision log entry | DEC-nnn | D34 |
| Spec change entry | SC-nnn | D35 |
| UAT script | UAT-Fnn-n | D29 |
| Build lane | L0 (serial, Task 0), L1, L2 … | D18 |
| Review finding | RV-nnn (per phase report or card review) | REVIEW.md; D24 |
| Role, access approval | ROLE-nn, ACC-nn | D1 |
| Impact report | IA-nnn | docs/changes/ |
| Change note (during a phase) | CN-nnn | PROGRESS.md |

**Conventions:**

- **Waits-for annotation** in a test file, read by the orchestrator at the test gate: `// @sdlc waits-for: CT-07`, `// @sdlc waits-for: F-03 release: MVP`, `// @sdlc waits-for: NFR-04`; nightly tests carry `// @sdlc nightly`. The annotation names what the test waits for; it is not a pending flag.
- **Test names** start with the test ID (`TC-014.1 creates an order`, `CT-07 create order`, `JT-F03-MVP order desk`). CI matches test results to locked tests by these IDs, and the test step writes JUnit XML so any test runner works.
- **Lock hashes** are SHA-256 of the file with Windows line endings turned into Unix ones, computed with `node .methodology/ci/sdlc-check.mjs hash`, so the orchestrator and CI always agree.
- **Header `release` key** is omitted on deliverables that span releases: D1, D2, D3, D4, D5, D10, D11, D15, D17, D20/D28, D34, D35. D5 carries a per-release status table (provisional or confirmed per release) instead of a single status.
- **Append-only records** (D24, D25, D33, D34, D35, backlog, events) are approved per entry, not as a document; their header `approved_by` stays empty.
- **D21 record**: the per-card list of approved test files, levels, IDs and approvers lives at `docs/05-build/tests/TASK-nnn.md`; `.sdlc/` is authoritative when they disagree.
- **Owner resolution data**: at Task Design approval the orchestrator copies each open card's Contracts implemented, NFR tests owned and Position in feature into `state.json`, so pending owners resolve at check time without being stored on the entry.
- **Expected failures**: pending contract tests for deferred stories are reported in D26 under the status `expected failure`, never as defects.

## Adopting on an existing product

The method applies to existing products as well as new ones; the per-release loop from Requirements Specification onward runs unchanged. What differs is the start: a **Baseline** stage reconstructs the missing documents from the code and whatever documentation exists, and Discover & Frame then runs as a delta for the next increment.

### Baseline stage

Baseline is a stage of its own, planned in Prepare and run between Prepare and Discover & Frame; see Baseline (existing products only) above for its activities, outputs, gate, reconstruction reference and rules. When a release's first Requirements Specification pass reconstructs stories for the features it touches, they are tagged inferred with traceability status existing: backed by a characterization test, no card, no MoSCoW, and excluded from the committed set, the Must ratio and the one-test-per-criterion rule until the behavior is changed.

### Adoption Task 0

Always the first card of the first increment's Task Design, scoped to whatever is missing; it adds: CI, test harness, lint and type checks, security scanning, the CI checks for the lock manifest and pending registry, contract tests for existing unchanged contracts once the human has confirmed the D13 contracts involved (not pending; they must pass at this card's step 5) and pending tests for new or changed CT-nn in the first increment, and characterization tests for the behavior the committed set keeps in the areas it touches. It also classifies each legacy test with the human as characterization (locked), unit (unlocked) or quarantined (listed in the gap report). The walking skeleton already walks; this task makes it observable and safe to change.

### Adoption modes

- **Incremental, feature by feature** (recommended): new and changed features go through the method; untouched code is left alone. Traceability grows with each release.
- **Strangler:** new capabilities are built beside the legacy system under the method and traffic moves over feature by feature. Fits when the old system cannot be made testable.
- **Full baseline:** the first Requirements Specification pass reconstructs stories and criteria for the entire product, not only the features the release touches. Expensive and rarely worth it; reserve for regulated products that need complete traceability before any change.

### What changes in the phases

- **Repositories stay as they are.** A product whose frontend and backend are already in separate repositories uses the split layout (see One repository or several): a new product repository holds the method and the code repositories sit inside it. Nothing is merged first.
- **Discover & Frame** runs as a delta: the brief covers the next increment, the feature list flags already-built features of any type as `existing`, and D5's first release is the first increment under the method. That first increment runs Design & Guardrail as the MVP case: architecture, ADRs and threat model for the whole planned roadmap on top of the reconstructed as-is.
- **Design & Guardrail** starts from the as-is: changing an existing convention or structure is a deliberate ADR, never a side effect of a card.
- **Task Design** requires any card touching existing code to pin, with locked characterization tests written before the change, only the behavior it must keep. Behavior being changed gets new acceptance criteria instead, and the card lists the characterization tests it retires, approved at the test gate. Behavior the human confirms as a defect is not pinned; it gets a defect card.

## Acceptance scenarios for the orchestrator and CI

The Test lifecycle rules are the specification for the orchestrator and the CI checks, and prose cannot prove a state machine. The ten scenarios below are the acceptance tests for that tooling: each is an automated test of the CI checks in `.methodology/ci/test/`, and the tooling is not accepted until all ten pass. The parts only the orchestrator or a person can do (an impact report, a restart decision) are checked in the pilot. They are also the final check on the rules themselves; any rule change that breaks a scenario is wrong.

| # | Scenario | Expected outcome |
| --- | --- | --- |
| 1 | Task 0 generates contract tests for every D13 contract; some contracts serve only deferred stories | Tests for committed contracts are pending against their open cards and clear on those cards' acceptance; tests for deferred-only contracts are unassigned, fail without blocking, are listed in D26, and move to the R2 card that lists them, which clears them on acceptance |
| 2 | A feature's first card writes JT-F03-MVP; three middle cards run, two of them on parallel branches; the last card makes it pass | Middle cards pass step 5 with the journey test pending; the last card clears it on acceptance; a parallel branch merged afterwards does not resurrect the entry |
| 3 | A locked acceptance test is found wrong during step 4 of a low-tier card | Step 5 returns to step 2; the unlock request goes on the card; a human approves it regardless of tier; the Builder edits; re-approval re-locks; if the criterion itself is wrong, the living spec rule runs first |
| 4 | A contract changes mid-release after its original card was accepted | An ADR and a contract-test enabling card; the revised test is re-registered pending against that enabling card, which clears it on acceptance; the original accepted card is not involved |
| 5 | A card owns an NFR test tagged nightly | The test is registered pending, excluded from step 5, the card may be accepted with it pending, and the orchestrator clears it after the next green nightly run logged in events.json; a red run creates a defect card |
| 6 | A hotfix on an existing production release while main carries unreleased work | The hotfix branch runs from the release tag's `.sdlc/` state, validates on staging with precedence, promotes, and merges back under the three-way merge without resurrecting entries cleared on main |
| 7 | R2 adds two stories to F03, whose JT-F03-MVP is locked and cleared | The feature's first R2 card carries an unlock of JT-F03-MVP and writes JT-F03-R2 pending; middle R2 cards are not blocked; the last R2 card clears JT-F03-R2 |
| 8 | An existing product: Baseline, Adoption Task 0, then a card that changes some existing behavior and keeps some | Baseline writes no tests; Adoption Task 0 pins kept behavior, classifies legacy tests, and generates non-pending tests for unchanged contracts; the card lists retired characterization tests for an unlock, pins what it keeps, and passes step 5 with the retired tests removed from the lock |
| 9 | During Build & Verify a card's approach fails, and the new approach changes a contract used by two accepted cards and one open card | The Builder stops with a blocker note; the impact report names Design & Guardrail as the restart point, the three cards, the contract tests to regenerate and the lanes to pause; other lanes continue; after the ADR and the D13 delta pass their scoped re-gate, Task Design re-gates with rework cards for the accepted cards and an updated open card; a contract-test enabling card regenerates the contract tests; no accepted card is reopened and no locked test changes outside the unlock procedure |
| 10 | An existing product in the split layout: one story needs a new endpoint in the backend repository and a screen in the frontend repository | Task Design makes two cards, provider first, each with its own repository, branch and pull request, and each criterion on one of them; the first card's linked pull request adds the journey test to the product repository, registered pending there; each code repository's CI checks only its own lock and pending files; the last card passes step 5 only with a green integration run on its branch; on acceptance the orchestrator clears the journey test, records the commits in state.json, and at release tags all three repositories |

## Running a project

The project guide (`PROJECT-GUIDE.md` in the package, `.methodology/PROJECT-GUIDE.md` in every project) is the team's companion to this document. It says, in plain terms, what people do at each stage and what to check before they approve. In short:

1. **Set up.** Copy the project starter, rename it, put it on GitHub, open it in VS Code and type `/orchestrator`. From then on the orchestrator reports where the project stands and runs the next step.
2. **Prepare.** Answer the orchestrator's questions for D1 and D2, then apply the GitHub settings it lists for each repository; it reads them back.
3. **Plan.** At each gate from Discover & Frame to Task Design, read the phase summary and the review result, then approve, approve with waivers, or send back with feedback.
4. **Build.** Task 0 wires in the CI checks, and people make them required. Then approve each card's tests before any code, and its pull request once CI and the Reviewer agent's card review are done.
5. **Validate and release.** Run UAT and sign it off, make the go/no-go call, and decide which feedback enters the next release.

A change at any point goes through the orchestrator, which runs the impact analysis and asks the right person to decide.

## Getting started

Write every agent first, then pilot the complete method on one small internal project, so the pilot team works with the whole method from day one.

1. **Write all the agent definitions:**
   - the orchestrator
   - the seven producing agents and the optional security specialist
   - the Reviewer agent
   - the Change Impact Analyzer

   They are in the package's `agents/` folder and the project starter's `.claude/` folder. Done in version 1.4.
2. **Build the CI checks** that Task 0 wires into the pipeline: locked tests unchanged, the pending registry, plan agreement between D2 and `orchestration.json`, `state.json` against D18, and only the orchestrator writing `.sdlc/`. Enforce the locked-test rule in CI from the first task; a hook is optional. Done in version 1.5: they are in the package's `ci/` folder and the project starter's `.methodology/ci/`, and all ten acceptance scenarios pass as automated tests.
3. **Run the pilot end to end,** from Prepare to Release & Learn. Judge each phase by whether the next agent can work without asking questions or guessing: check whether the brief and acceptance criteria are precise enough to build from, and whether task cards can be executed as written.
4. **Fix what the pilot shows** in the agent definitions and templates, released as a new methodology version (the fourth feedback loop), never patched inside the project.
5. **Track four measures on the pilot:** share of tasks accepted on first review, rework caused by spec gaps, charter rules added per week, and human review time per task. Set target values after the first two weeks, once a baseline exists.
6. **Map to Endeavor, the existing Applexus SDLC methodology.** Reuse Endeavor's existing templates and gate criteria where a deliverable matches, and add only the agent-specific pieces: the charter, task cards, change summaries, review records and traceability.
7. **Roll out** to the full-stack teams with the templates, agent definitions and this document as the reference.

**Open questions for the pilot:**

- [ ] Which project is the pilot?
- [ ] Who is the human approver at each gate: one person, or a role per phase?
- [ ] Is a lighter variant needed for small projects (for example merging D8 into D6, D15 into D10, D24 into D23)?
