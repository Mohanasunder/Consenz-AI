# CI checks

These are the automatic checks that keep agents (and people) inside the method's rules during Build & Verify. They run on GitHub on every pull request and every merge to `main`, before a person is asked to approve anything.

A project gets them in `.methodology/ci/`. Task 0 (or Adoption Task 0) wires them into the project's pipeline. Nobody runs them by hand in normal use.

## What each check does

| Check | Question it answers | Fails when |
|---|---|---|
| `locks` | Did anyone change an approved test? | A locked test or enforcement file is missing or edited, a lock entry has no logged test gate, or the manifest lost an entry or changed a hash without a person's logged unlock |
| `pending` | Is the pending list honest? | An entry isn't a locked test, disagrees with the test's `@sdlc waits-for` annotation, was added without a test gate, was removed without acceptance, unlock or green nightly run, or was brought back by a merge after being cleared |
| `plan` | Is the orchestrator running the plan you approved? | `.sdlc/orchestration.json` differs from D2: version, agents, models, modes, review focus, reviewer models, limits, low-risk acceptance option, repositories |
| `state` | Is the build following the approved build plan? | A card's lane or dependencies in `.sdlc/state.json` differ from the approved D18, a card or lane is in one and not the other, or an accepted card was reopened |
| `identity` | Did only the orchestrator write `.sdlc/`? | A commit by anyone else changes `.sdlc/`, `events.json` was edited rather than appended to, or an unlock is recorded as approved by someone other than a person |
| `results` | Did only the expected tests fail? | A test failed that isn't pending, or a card's own pending test (contract, journey or NFR it delivers) failed at its step 5, or (split layout) a feature's last card has no green integration run on its branch |
| `nightly` | How did the nightly tests do? | Never fails the build on its own: it writes `nightly-result.json` for the orchestrator to log |

The rules come from the methodology's "Test lifecycle (D16)", "Handoff rules" and "Acceptance scenarios for the orchestrator and CI".

## What is in this folder

| Path | What it is |
|---|---|
| `sdlc-check.mjs` | The command that runs the checks. Node.js 18 or later; no packages to install |
| `lib/` | One file per check |
| `workflows/sdlc-checks.yml` | GitHub workflow for the project repository (one-repository layout) or the product repository (split layout) |
| `workflows/sdlc-nightly.yml` | Nightly run of the tests tagged `@sdlc nightly` |
| `workflows/sdlc-checks-code-repository.yml` | Split layout only: the workflow for each code repository |
| `workflows/sdlc-integration.yml` | Split layout only: the integration pipeline in the product repository |
| `hooks/pre-commit` | Optional: stops a commit that changes a locked test on your own machine |
| `test/` | The ten acceptance scenarios as automated tests, plus tests of each check |

## How a project uses them

### 1. Task 0 wires them in (the Builder does this)

On Task 0 the Builder:

1. Copies `workflows/sdlc-checks.yml` and `workflows/sdlc-nightly.yml` into `.github/workflows/`. In the split layout, the product repository's Task 0 also copies `sdlc-integration.yml`, and each code repository's Task 0 copies `sdlc-checks-code-repository.yml` (as `.github/workflows/sdlc-checks.yml`).
2. Fills in the one step marked "Task 0 fills in this step" in each workflow with the charter's test command. The command must:
   - write JUnit XML into `test-results/` (every common test runner can: Jest, Vitest, Playwright, pytest, JUnit, Go, .NET)
   - leave out tests tagged `@sdlc nightly` in the per-card run, and run only those in the nightly run
3. Changes nothing else in the workflows.

### 2. People set up GitHub (once, after Task 0's pull request is open)

The orchestrator gives the exact `gh` commands and reads the settings back:

- Make the two jobs, **Method checks** and **Tests (only pending tests may fail)**, required status checks for `main`.
- Set the repository variable `SDLC_ORCHESTRATOR_IDENTITY` to the orchestrator's commit name or email (for example `sdlc-orchestrator[bot]`).
- Split layout only: in each code repository, set the variable `SDLC_PRODUCT_REPO` (owner/name) and the secret `SDLC_PRODUCT_REPO_TOKEN` (read-only). In the product repository, set the secret `SDLC_CODE_REPOS_TOKEN` (read-only on every code repository).

### 3. On Task 0's acceptance the orchestrator locks them

The workflow files and the files in `.methodology/ci/` become enforcement files in `.sdlc/test-lock.json`. From then on they change only through the unlock procedure, with a person's approval.

### 4. Rules the tests must follow

- **Every test's name includes its ID:** `TC-014.1 creates an order`, `CT-07 create order`, `JT-F03-MVP order desk`, `NFR-04 latency`, `CH-001 invoice numbering`. That's how the checks match results to locked tests. Unit tests need no ID; they're never locked, but a failing one still fails the build.
- **Pending tests carry an annotation:** `// @sdlc waits-for: CT-07`, `// @sdlc waits-for: F-03 release: MVP` or `// @sdlc waits-for: NFR-04`. Nightly tests also carry `// @sdlc nightly`. Use the comment style of the test's language (`#` in Python).

### 5. The orchestrator's part

- **Hashes.** It computes every hash it writes to `test-lock.json` with `node .methodology/ci/sdlc-check.mjs hash <files>`. The hash is SHA-256 with Windows line endings turned into Unix ones, so Windows and Linux checkouts agree.
- **Nightly results.** After each nightly run it downloads the `nightly-result` artifact (`gh run download`), logs a `nightly-run` event, clears nightly pending entries on green, and asks for a defect card on red.
- **Integration runs (split layout).** It starts `sdlc-integration` for a card's branch (`gh workflow run sdlc-integration -f card=TASK-nnn -f commits='{"frontend":"<sha>"}'`), downloads the `integration-result` artifact and logs an `integration-run` event.

## What a failure looks like

A failing check shows on the pull request with a plain message, for example:

> Locked test tests/acceptance/orders/create-order.spec.ts (TC-014.1, TC-014.2) has changed since it was approved (locked by TASK-010 at EV-00014). A locked file changes only through the unlock procedure, with a person's approval.

The person approving the pull request sees it before approving. The card can't be merged until the check passes.

## Running the checks yourself

From the project root:

```bash
node .methodology/ci/sdlc-check.mjs                              # all method checks on the working copy
node .methodology/ci/sdlc-check.mjs all --base origin/main       # also check .sdlc/ changes since main
node .methodology/ci/sdlc-check.mjs results --junit test-results --card TASK-012
```

Turn on the optional pre-commit hook once per clone: `git config core.hooksPath .methodology/ci/hooks`.

## Testing the checks

```bash
node --test .methodology/ci/test/*.test.mjs
```

The ten acceptance scenarios from the methodology are in `test/acceptance-scenarios.test.mjs`. Each one acts out the orchestrator's and the Builder's moves in a throwaway git repository. It checks that CI lets the right moves through and stops the wrong ones: a locked test edited without an unlock, a pending entry dropped or brought back by a merge, an accepted card reopened, a card moved to another lane. The parts of a scenario that only the orchestrator or a person can do (an impact report, a restart decision) are outside CI and covered by the orchestrator's instructions. A change to the checks or to the rules is not finished until all tests pass.

## Known limits

- The checks read D2 and D18 tables by their column names. Keep the template's headings and column names.
- The integration pipeline and the code-repository workflow are tested only in parts (the checks they call are tested). Their first full run will be on the first split-layout project.
- `identity` runs on pull requests only. On `main`, commits arrive as squash merges, so branch protection and the pull request check cover it.
