# Template authoring brief

You are writing deliverable templates for the AI-Enabled SDLC Methodology. Read the methodology document (`docs/AI-Enabled-SDLC-Methodology.md` in the package, `.methodology/AI-Enabled-SDLC-Methodology.md` in a project) in full before writing anything; every template must agree with it. Where the methodology and this brief disagree, the methodology wins, and you report the conflict in your final message.

## What the templates are

The templates, the schemas, the agent definitions, the CI checks, the orchestrator and the methodology document are **methodology assets**: owned by the methodology owner at Applexus, versioned, and installed into a project at a pinned version in Prepare. Projects do not edit them; a finding that recurs across phases or projects comes back as a change to an asset, released as a new version (the fourth feedback loop in Independent review). What a project fills in from a template is a **project deliverable** (D1–D35) or a working artifact, owned by the project. D2 and D17 configure agents but are project deliverables.

## Phases and folders

Eight phases, numbered 0–7, plus the Baseline stage for existing products. Template folders follow the phase numbers; projects use the matching `docs/` folders.

| Phase | Name | Template folder | Deliverables |
|---|---|---|---|
| 0 | Prepare | `00-prepare/` | D1, D2 |
| — | Baseline (existing products only, between Prepare and Discover & Frame) | no folder of its own: it fills D3 (feature inventory), D10, D12, D13, D16, D17 and optionally D8, D11 in Reconstruct mode with header status `baseline`, plus `working-artifacts/gap-report.md` | — |
| 1 | Discover & Frame | `01-discover/` | D3–D5 |
| 2 | Requirements Specification | `02-requirements/` | D6–D9 |
| 3 | Design & Guardrail | `03-design/` | D10–D17 |
| 4 | Task Design | `04-tasks/` | D18–D20, UAT draft |
| 5 | Build & Verify | `05-build/` | D21–D25 |
| 6 | Validate | `06-validate/` | D26–D29 |
| 7 | Release & Learn | `07-release/` | D30–D33 |
| all | Cross-phase | `cross-phase/` | D34, D35 |
| — | Working artifacts | `working-artifacts/` | summary, gap report, review report (REVIEW.md), progress log (PROGRESS.md), impact report (IA-nnn), handoff note, backlog, proposal |
| — | GitHub assets | `github/` | pull request template (D22), CODEOWNERS example; installed into `.github/` by Task 0 or Adoption Task 0 |

Baseline outputs are the same documents a new product has, not a parallel set. Stories and criteria (D6, D7) and characterization tests are not Baseline outputs.

## Output

- One Markdown file per deliverable or working artifact, in the folder named in your assignment.
- File name: `D06-prd.md` style for deliverables (two-digit number, short slug); `summary.md`, `gap-report.md`, `review-report.md`, `progress-log.md`, `impact-report.md`, `handoff-note.md`, `backlog.md`, `proposal.md` for working artifacts; `pull_request_template.md` and `CODEOWNERS.example` for GitHub assets.
- Length: enough to fill, not to read. Most templates are 60–150 lines. The task card (D19) and PRD (D6) may be longer.
- Placeholders in angle brackets: `<one sentence>`, `<F-01>`, `<yyyy-mm-dd>`. Example rows in tables are fine when marked `(example)`.

## The frame every deliverable template follows (methodology: "Deliverable template requirements")

1. **Header** as YAML front matter, exactly these keys, in this order:
   ```yaml
   ---
   id: D6                       # or [D6, D7] when one file holds two deliverables; no zero padding in headers
   title: <deliverable name>
   phase: 2                     # 0–7, or "cross-phase" / "baseline"
   release: <MVP | R2 | ...>    # omit for deliverables that span releases: D1, D2, D3, D4, D5, D10, D11, D15, D17, D20/D28, D34, D35
   status: draft                # draft | in-review | approved | baseline
   version: 0.1
   approved_by:
   approved_on:
   inputs: [D3, D4, D5]         # the deliverables this one is built from, per the methodology
   mode: create                 # create | ingest | reconstruct | mixed
   ---
   ```
2. **Purpose line**: one sentence on what this deliverable is for and who approves it (taken from the methodology's phase section).
3. **Required and optional sections**, each heading suffixed `(required)` or `(optional)`, so Ingest mode can report which are unfilled. Derive the sections from what the methodology says the deliverable contains; do not invent content the methodology does not call for.
4. **Provenance per statement**: every requirement, decision, feature, rule or fact carries a tag at the end of the line or in a table column: `[stated]`, `[proposed]`, `[inferred: <evidence>]`, `[confirmed]`. For `[inferred]` and `[stated: <source>]` a citation is required (file and line, test name, route, or document; in the split layout, file paths start with the code repository's folder). Show this with one example row and a one-line legend near the top of the template. D21–D24 are exempt from provenance tags.
5. **Open questions (required)**: a list of what the author could not resolve and who should answer.
6. **Gap list (required in Ingest and Reconstruct mode, otherwise "none")**: required sections or items the sources did not supply.
7. **Traceability fields**: the IDs this deliverable links up to and down to, using the methodology's ID schemes: `ROLE-nn` roles and `ACC-nn` access approvals (D1), `F-nn` features, `REQ-nnn` stories, `AC-nnn.n` criteria, `TC-nnn.n` acceptance tests, `JT-Fnn-Rn` journey tests (`JT-Fnn-MVP`), `CH-nnn` characterization tests, `CT-nn` contracts, `NFR-nn`, `TS-nn` test-strategy items, `TASK-nnn` cards (`TASK-H-nnn` hotfix), `L0`, `L1` … build lanes (D18), `ADR-nnn`, `RV-nnn` review findings, `IA-nnn` impact reports, `CN-nnn` change notes, `SC-nnn` spec change entries, `DEC-nnn` decisions.

8. **Quality checklist (must-fix criteria) (required)**: a section titled `Quality checklist (must-fix criteria)` (numbered like its neighbours where the template numbers its sections), placed after Traceability and before the Approval section or agent guidance block, with 4–8 checkbox items (`- [ ] ...`) specific to the deliverable. Each item is concrete and checkable from the document itself (an ID present, a rule met, a count right), never a matter of taste. One checklist serves three users: the producing agent's self-check before it reports done, the Reviewer agent's final check (failing items are must-fix findings), and the person approving. Judgment calls (simpler, clearer, better options) belong in the Reviewer agent's could-improve list, not here.

Header status `baseline` marks a document reconstructed in the Baseline stage: downstream agents use it as approved input, but it is unconfirmed. The header moves to `approved` at the first gate where a release revises the document; line-level `inferred` tags stay until a human confirms each statement.

## Agent guidance block

End every template with an HTML comment block the agent reads and the human does not see:

```html
<!-- AGENT GUIDANCE
Phase: <phase name>. Produced by: <agent>. Approved by: <who, at which gate>.
Create mode: <what to start from, what to do>.
Ingest mode: <what sources typically exist, how to map them, what to put in the gap list>.
Reconstruct mode: <what in the code/system to read, what can and cannot be inferred, citation rule> — or "not applicable".
Must not: <the methodology's prohibitions for this agent that bear on this deliverable>.
Gate check: <the exit-gate conditions this deliverable must satisfy, quoted from the methodology>.
-->
```

## Content rules

- Use the methodology's vocabulary exactly: phase names (Prepare, Discover & Frame, Requirements Specification, Design & Guardrail, Task Design, Build & Verify, Validate, Release & Learn) and the Baseline stage, "review tier" not "risk tier", "committed set", "pending", "locked", "unlock procedure", "Discovery delta", MoSCoW values Must/Should/Could/Won't.
- Features have a type: Business / System / Enabler. Stories carry a MoSCoW priority that cannot exceed their feature's. Traceability statuses: committed, deferred, wont, deferred-built, existing.
- Do not restate the methodology's rules at length inside a template; reference the section name in the agent guidance block. A template is a form to fill, not a manual.
- Where the methodology gives a table (task card anatomy, charter sections, test lifecycle, feature list types), the template reproduces that table as the fill-in structure.
- Plain Markdown only: headings, lists, tables, code fences for YAML/JSON. No HTML except the agent guidance comment.

## Working artifacts and schemas (assignment-specific)

- Working artifacts follow the same frame but may drop the YAML `inputs`/`release` keys if they do not apply; keep `id` as the artifact name (e.g. `id: summary`).
- **Roles.** Use "Reviewer agent" every time, never a bare "Reviewer"; people "approve". The Reviewer agent is one role at two levels: the **phase review** before every phase gate, Prepare and Baseline included (report `docs/0N-*/REVIEW.md`, template `review-report.md`), and the **card review** on every card in Build & Verify (recorded in D24 and posted on the card's pull request). Each review has two passes in separate fresh sessions: the **review pass** returns a **must fix** list (fails an agreed criterion: the template's quality checklist, the phase checks, the card, the charter) and a **could improve** list (judgment); the producing agent fixes, applies in-scope suggestions and records declined ones with a reason; the **final check** confirms pass or fail with no new suggestions, at most two rounds. Findings are `RV-nnn`. What the Reviewer agent concentrates on is its **review focus** per phase (challenger, testability, coverage, security), set in D2 with a reviewer model. The Reviewer agent reports and never edits, approves or waives; only a person waives a must-fix finding, in D34. The **Change Impact Analyzer** assesses every change to approved work and recommends; a person decides.
- **Gate artifacts.** Every phase gate is presented with the phase summary (`SUMMARY.md`; for Baseline, the gap report) and `REVIEW.md` from the same folder. Every phase folder also holds `PROGRESS.md` (template `progress-log.md`): the producing agents' running map of items by ID, decisions, open questions and dependencies, with change notes `CN-nnn` for changes raised before the gate.
- **Changes.** A change to approved work starts with an impact report `docs/changes/IA-nnn.md` (template `impact-report.md`), then a D35 entry that links it and records the scoped re-gate (phase checks, Reviewer agent result in spec-change mode, approver). A change during a phase that touches nothing approved is a change note in `PROGRESS.md`, with no D35 entry.
- **Source control.** One branch per card (`card/TASK-nnn` from `main`), commit messages prefixed with the card ID, one pull request per card (D22) whose description is D23, squash-merged by the orchestrator only. Templates that mention merging, approval of a card or the traceability of code use this vocabulary.
- **Repositories.** The **one-repository layout** is the default: write templates for it first. The **split layout** (an existing product whose code is already in several repositories; a new product only with a reason stated in D1 and an ADR) has a **product repository** holding the method files, the product charter, the journey tests and the integration pipeline, and **code repositories** cloned into folders inside it. Never write "multi-repo". Where a template needs split-layout content, mark the row or section "split layout only", or use "one row per repository", and keep the D18 card and lane table columns unchanged (a CI check reads them). Use the repository IDs from D1 §3.2. The fixed rules: a card changes one repository (Repository field) and opens one pull request there, except that a feature's first card also opens a linked pull request in the product repository holding only the journey test; a story spanning repositories is one card per repository, provider first; each repository that holds locked tests has its own `.sdlc/test-lock.json` and `.sdlc/pending.json`; the integration pipeline's green runs give the release candidate's commits; the same release tag goes on every repository. Split-layout citations use paths from the product repository root, so they start with the code repository's folder.
- `.sdlc/` schemas are JSON Schema (draft 2020-12) files, one per file, with a short `description` on every property, and an `examples` array with one realistic example. Derive the fields from the methodology's Test lifecycle rules, Agent architecture and Repository structure. Report any field the methodology implies but does not name. Current schemas: `state` (CI checks its cards, dependencies and lanes against the approved D18), `test-lock`, `pending`, `events`, `orchestration` (the machine copy of D2; authoritative for execution, checked by CI against D2, applied at phase boundaries).

## Your final message

List the files you wrote (full paths), then any conflicts or ambiguities you found in the methodology that the template could not resolve. Keep it under 300 words.
