# Project guide: running a project with the AI-Enabled SDLC

This guide is for the team running a project with the method: the delivery lead, the product owner, the architect and everyone who approves work. It explains what you do at each stage, what the agents do, and where to find things. The full rules are in the methodology document, and the overview deck explains the method in 18 slides. Every project has both in `.methodology/`: the methodology as PDF, Word and Markdown (`AI-Enabled-SDLC-Methodology.*`) and the deck as `AI-Enabled-SDLC-Overview.pptx`. You don't need to read the methodology before you start; the deck is a good first look.

**The short version.** You copy the project starter, open it in VS Code and type `/orchestrator`. From then on the orchestrator tells you where the project stands and what comes next. Agents write the documents, tests and code. You answer their questions, make the decisions and approve each step before the next one starts.

## 1. Before you start

**People.** Name these before day one. One person can hold several roles on a small project.

| Role | What they do |
|---|---|
| Sponsor | Owns the budget and the scope; approves new features |
| Delivery lead | Runs the project with the orchestrator; owns the setup (D1) and the orchestration plan (D2) |
| Product owner | Owns the brief, the stories and the priorities |
| Architect | Makes the design calls; approves architecture and contracts |
| Approvers | Approve each phase and each task card; named per gate in D1 |
| UAT owners | Run user acceptance testing and sign it off |

**Tools**, on every machine that runs the orchestrator:

- VS Code with the Claude Code extension, signed in to a plan with model access
- Git and a GitHub account with admin rights on the project's repositories
- The GitHub command line (`gh`), signed in (`gh auth login`)
- Node.js 18 or later (the CI checks and the schema checks use it)

**Decide one thing up front: one repository or a split layout.**

- **New product:** one repository for everything, frontend and backend side by side. This is the default.
- **Existing product whose code is already in several repositories:** the split layout. The project starter becomes a *product repository* that holds the method, and the existing code repositories are cloned inside it. Nothing is merged. See "One repository or a split layout" in the project starter's `README.md`.

## 2. Day one: set up the project

1. **Copy the project starter** (the `project-starter` folder in the package) to where your projects live. Rename the copy to your project's name.
2. **Make it a git repository** and put it on GitHub:

   ```bash
   cd my-project
   git init
   git add . && git commit -m "Start from the AI-Enabled SDLC project starter"
   gh repo create my-org/my-project --private --source . --push
   ```

3. **Split layout only:** clone each code repository into its folder (`git clone <url> backend`) and add the folder to `.gitignore`.
4. **Open the folder in VS Code** (File → Open Folder). Install the recommended extensions when asked. Always open this outer folder, never a subfolder, or Claude Code won't find the agents.
5. **Open Claude Code and type `/orchestrator`.** It sees that nothing has started and offers to begin Prepare.

You never edit `.claude/`, `.methodology/` or `.sdlc/` by hand. The first two are the method itself, pinned at the version in `.methodology/VERSION`. The third is the orchestrator's record of the project.

## 3. Talking to the orchestrator

The orchestrator is your one point of contact. You can type `/orchestrator` on its own, or add what you want:

| You type | What happens |
|---|---|
| `/orchestrator` | It reports the phase, open gates, cards in progress, pull requests waiting for you, and the next step it proposes. Then it asks before acting. |
| `/orchestrator run the next step` | It runs the next step: an agent drafts, the Reviewer agent checks, the agent fixes. |
| `/orchestrator present the gate` | It shows you what the phase produced and asks for your approval. |
| `/orchestrator run the build` | In Build & Verify, it starts Builder sessions on the ready cards. |
| `/orchestrator raise a change` | It records a change and runs the impact analysis (see section 7). |

Each time you open a new Claude Code session, `/orchestrator` picks up where the project left off. It reads its records in `.sdlc/`, not the old conversation.

**How you approve.** You say so in the conversation: "Approved", "Approved, waiving RV-004 because …", or "Send back: …" with your feedback. The orchestrator records who approved, when and which version, in the document header and in `.sdlc/`. Only the approver that D1 names for that gate can approve. Agents never approve anything except where D2 allows the Reviewer agent to (low-risk tests and cards).

**When an agent has a question,** the orchestrator asks you. Answer in plain words. The orchestrator passes your answer to the agent word for word.

## 4. Prepare (phase 0)

**What you do:**

- Answer the orchestrator's questions about the engagement: who approves what, the environments, the repositories, the budget, the cadence. It fills D1 (engagement setup) as you go.
- Confirm or change its proposed orchestration plan, D2: which agents and models run in each phase, how many run at once, and the review settings.
- **Apply the GitHub settings it gives you.** For each repository it lists the exact settings, with `gh` commands: a protected `main`, required approval, CODEOWNERS, its own merge access, the agents' limited token, and the repository variable `SDLC_ORCHESTRATOR_IDENTITY`. You run them. It then reads them back to check. Agents never change their own guardrails.
- Rename `.github/CODEOWNERS.example` to `.github/CODEOWNERS` once D1 names the approvers.
- Approve the Prepare gate (the delivery lead).

**Existing products** then go through the **Baseline**: agents read the code and write down how the system works today. Every statement cites the code it came from. People who know the system answer questions about rules that aren't in the code. You approve the Baseline before anything new is designed.

## 5. The planning phases (1 to 4)

Each phase runs the same loop: an agent drafts, the Reviewer agent checks it, the agent fixes what was found, and the Reviewer agent confirms the fixes. Then the orchestrator presents the gate to you.

| Phase | The agent writes | You decide and approve |
|---|---|---|
| 1 Discover & Frame | The product brief, risks and build plan (D3–D5): problem, users, features, what the MVP includes | Product owner and sponsor: is this the right problem and the right first release? |
| 2 Requirements Specification | Stories with testable acceptance criteria, non-functional requirements, glossary (D6–D9) | Product owner: is every criterion clear enough to test? Are the priorities right? |
| 3 Design & Guardrail | Architecture, decisions, data model, contracts, UX, threat model, test strategy, and the agent charter `CLAUDE.md` (D10–D17) | Architect: is the design sound? Are the charter's rules the ones agents must follow? |
| 4 Task Design | Task cards, the build schedule in lanes, and the traceability matrix (D18–D20) | Delivery lead: can each card be built as written? Is the order right? |

**At a gate you see:** the phase summary (decisions, constraints, open items), the review result with any open must-fix findings, and which exit conditions are met. You can:

- **approve,**
- **approve with waivers,** giving a reason for each must-fix finding you waive, or
- **send it back** with feedback. The agent fixes, the Reviewer agent checks again, and the gate comes back to you.

**What to look for:** not polish, but precision. The rule of thumb is that the next agent must be able to work without asking questions or guessing. A vague criterion becomes a vague test, and then vague code.

## 6. Build & Verify (phase 5)

### Task 0 comes first

The first card, Task 0, builds the walking skeleton: the project scaffold, the CI pipeline, the test setup, and an empty application that deploys to the development environment. It also wires in the method's **CI checks**, the automatic checks that keep everyone inside the rules. When Task 0's pull request is open, the orchestrator asks you to make two GitHub jobs required before merging: **Method checks** and **Tests (only pending tests may fail)**. It gives you the command and reads the setting back. When you approve Task 0, the checks are locked and can't be changed without your approval.

### Every card, two approvals

For each task card:

1. **The Builder writes the tests first** and shows they fail for the right reason.
2. **You approve the tests** (high- and medium-risk cards; journey, performance and characterization tests always). This is the most valuable review you do: you're agreeing what "done" means before any code exists. Once approved, the tests are locked. No agent can change them.
3. **The Builder writes the code** until the tests pass, then opens a pull request. CI runs every check.
4. **The Reviewer agent reviews the change** against the card and a checklist. The Builder fixes what it finds.
5. **You approve the pull request.** You check it against the card, at the depth its risk tier asks for. The orchestrator merges it.

| Risk tier | Typical cards | Your review |
|---|---|---|
| High | Login, permissions, payments, data migrations, integrations | Approve the tests; read the logic line by line; run it |
| Medium | Business logic, new endpoints, data writes | Approve the tests; check against criteria and contracts; spot-check |
| Low | Text, layout, internal tidy-ups, documentation | The Reviewer agent approves the tests; you read the summary and results and skim the change |

**Where to look on a pull request:**

- **The description** is the Builder's change summary: what changed, why, known gaps.
- **The Reviewer agent's comment** lists its findings and how each was handled.
- **The checks** at the bottom must be green. A red check says in plain words what broke a rule, for example "Locked test … has changed since it was approved". The card can't merge until it's fixed.

**Keep the queue short.** When more pull requests wait for you than D2 allows, the orchestrator starts no new cards. Your approval speed sets the pace of the build.

### When something goes wrong in a card

- **A locked test looks wrong.** The Builder can't touch it. It writes an unlock request with its reason, and you decide. If you agree, the test is changed and approved again.
- **A spec turns out to be wrong,** or the planned approach needs a design change. The Builder stops and writes a blocker note. That card's lane pauses; other lanes keep going. It then follows the change route in section 7.
- **The same mistake keeps happening.** The Reviewer agent proposes a new rule for the charter. You approve it, and every later agent follows it.

### Rules for whoever writes or reads tests

- Every test that gets locked has its ID at the start of its name: `TC-014.1 creates an order`, `CT-07 …`, `JT-F03-MVP …`, `NFR-04 …`. That's how the checks match test results to the approved tests.
- A test that is expected to fail for now ("pending") says why at the top: `// @sdlc waits-for: CT-07`. Long-running tests carry `// @sdlc nightly` and run each night instead.

## 7. When something changes

Changes are normal. The method makes sure that only the affected work is redone, and that a person decides.

| What happens | What you do |
|---|---|
| A stakeholder asks for a new feature | It goes through a short Discovery update first. The sponsor decides whether it joins this release. |
| A new or changed story | It waits for the next release by default. To bring it into this one, the approver swaps it for a story of similar size that leaves. |
| A spec is found wrong | The Change Impact Analyzer reports what it touches and where to restart. You choose the path. Only the affected documents and cards are redone, and each is approved again. |
| A change during a phase, before its gate | Tell the orchestrator. It writes a change note, finds exactly what it touches, and the agent edits only those items. |
| A production incident | You declare an emergency. It still gets a card and tests, then a hotfix release. |

To raise any change, tell the orchestrator in plain words: `/orchestrator raise a change: the client now wants invoices in two currencies`.

## 8. Validate and Release & Learn (phases 6 and 7)

**Validate.** You tag the release candidate and deploy it to staging through CI. The Validation agent runs every test level and scan on the whole release, completes the traceability matrix and finalizes the UAT scripts. Your UAT owners run UAT with real users and sign it off. You decide which defects block the release; each defect becomes a card and goes through the build loop.

**Release.** The Release agent drafts the release notes and the deployment and operational runbooks. You approve them and make the **go/no-go** call. A person promotes the release to production through CI. Agents never deploy. After it is in use, the Release agent logs feedback and incidents and measures the release against the success criteria in the build plan: proceed, pivot or stop. You decide which feedback goes into the next release. The next release starts at Requirements Specification.

## 9. Where is it?

| Question | Look in |
|---|---|
| Where does the project stand? | Type `/orchestrator` |
| Who approves what? | D1, `docs/00-prepare/engagement-setup.md` |
| What agents and models run? | D2, `docs/00-prepare/orchestration-plan.md` |
| What are we building in this release? | D5, `docs/01-discover/product-build-plan.md` |
| What does a story have to do? | The stories and criteria in `docs/02-requirements/prd.md` |
| What rules do the agents follow? | The charter, `CLAUDE.md` |
| What's in a card, and what may it change? | `docs/04-tasks/cards/TASK-nnn.md` |
| What did a card change, and how was it reviewed? | `docs/05-build/summaries/TASK-nnn.md` and `docs/05-build/reviews/TASK-nnn.md`, also on its pull request |
| Which test covers which requirement? | `docs/traceability.csv` |
| What was decided, and why? | `docs/decision-log.md` (D34) and the ADRs in `docs/03-design/adr/` |
| What changed in an approved spec? | `docs/spec-changes.md` (D35) and the impact reports in `docs/changes/` |
| What happened in a phase so far? | That phase folder's `PROGRESS.md`, `REVIEW.md` and `SUMMARY.md` |
| What do the CI checks do? | `.methodology/ci/README.md` |
| What does a finished example look like? | The Consenz worked example in the package (`examples/consenz/`) |

## 10. Good habits

- **Approve tests carefully.** Locked tests are what keeps the code honest. Time spent here saves rework later.
- **Answer agent questions precisely.** Your answer is quoted word for word into the next session.
- **Keep the review queue short.** Waiting pull requests stop new cards from starting.
- **Never fix things by hand on `main`.** Raise a change or a card instead, so the specs stay the source of truth.
- **Say when the method gets in the way.** Problems are fixed in the methodology and released as a new version, never patched inside one project. Tell the methodology owner.
