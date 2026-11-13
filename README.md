# Project starter: AI-Enabled SDLC

The empty repository layout for a project run with the AI-Enabled SDLC methodology. Open this folder in VS Code (File → Open Folder), rename it to your project, and initialise git.

## New to the method? Read these first

Everything you need to understand the method travels with the project, in `.methodology/`:

| File | What it is |
|---|---|
| `PROJECT-GUIDE.md` | How the team runs a project, step by step: start here |
| `AI-Enabled-SDLC-Overview.pptx` | The 18-slide overview deck, in plain language, with speaker notes |
| `AI-Enabled-SDLC-Methodology.pdf` (or `.docx`) | The full methodology, with diagrams |
| `AI-Enabled-SDLC-Methodology.md` | The same methodology as text; this is the copy the agents read |

They are pinned to the methodology version in `.methodology/VERSION`, so they always describe the method this project runs.

## What is where

```text
project-root/
├── README.md                 # this file
├── CLAUDE.md                 # D17 agent charter (template; the Design agent fills it in Phase 3)
├── .claude/                  # agent definitions (methodology assets, read-only)
│   ├── commands/orchestrator.md  # the orchestrator: type /orchestrator to run it
│   └── agents/               # the ten agents the orchestrator starts
├── .methodology/             # pinned methodology assets, read-only
│   ├── VERSION               # methodology version this project is pinned to
│   ├── PROJECT-GUIDE.md      # how the team runs a project with the method: start here
│   ├── AI-Enabled-SDLC-Overview.pptx   # the overview deck
│   ├── AI-Enabled-SDLC-Methodology.pdf / .docx   # the methodology to read, with diagrams
│   ├── AI-Enabled-SDLC-Methodology.md  # the same, as text for the agents
│   ├── templates/            # every deliverable and working-artifact template, plus code-repository/ (the split-layout skeleton)
│   ├── schemas/              # JSON Schemas for the .sdlc/ files
│   └── ci/                   # CI checks and GitHub workflow templates; Task 0 wires them in (see ci/README.md)
├── .sdlc/                    # orchestrator-only state files (created in Prepare)
├── .github/                  # PR template, CODEOWNERS example; workflows copied from .methodology/ci/ in Task 0
├── .vscode/                  # schema validation for .sdlc/ files, recommended extensions
├── infra/                    # deployment and environment configuration
├── docs/
│   ├── 00-prepare/           # D1, D2
│   ├── baseline/             # existing products only
│   ├── 01-discover/          # D3, D4, D5, proposed/
│   ├── 02-requirements/      # D6–D7 (prd.md), D8, D9, backlog, proposed/
│   ├── 03-design/            # D10, adr/ (D11), D12, contracts/ (D13), ux/ (D14), D15, D16, proposed/
│   ├── 04-tasks/             # D18, cards/ (D19), uat-draft, proposed/
│   ├── 05-build/             # tests/ (D21), summaries/ (D23), reviews/ (D24), features/
│   ├── 06-validate/          # D26, D27, D29
│   ├── 07-release/           # D30–D33
│   ├── changes/              # IA-nnn impact reports
│   ├── traceability.csv      # D20 / D28 (header row only)
│   ├── decision-log.md       # D34
│   └── spec-changes.md       # D35
├── src/                      # D22 code
└── tests/
    ├── acceptance/  contract/  journey/ (helpers/)  nfr/  characterization/  unit/
```

Every phase folder already holds SUMMARY.md, PROGRESS.md and REVIEW.md, copied from the working-artifact templates.

## One repository or a split layout

**One-repository layout (the default).** This folder holds the method files and all the code. Every new product uses it: frontend and backend sit side by side as separate apps under `src/`, built and deployed on their own. A new product splits only with a reason stated in D1 (separate teams with different release schedules, a backend serving several clients, a mobile app on app-store releases, or a security rule requiring separate access) and an ADR.

**Split layout (existing products already split across repositories).** This folder becomes the **product repository**. It holds `.claude/`, `.methodology/`, `.sdlc/`, `docs/`, the product charter (`CLAUDE.md`), the journey tests (`tests/journey/`) and the integration pipeline. Each code repository keeps its own code, history, CI, branch protection and pull requests, and is cloned into a folder inside this one:

```text
product/                 # this folder, the product repository; open it in VS Code
├── .claude/  .methodology/  .sdlc/  docs/  CLAUDE.md  tests/journey/
├── frontend/            # code repository, cloned here, ignored by the product repository
└── backend/             # code repository, cloned here, ignored by the product repository
```

To set it up:

1. Create the product repository from this starter (steps 1 and 2 under Getting started).
2. Clone each code repository into the folder D1 names for it, for example `git clone <url> frontend`. Folder names come from D1 §3.2 and `.sdlc/orchestration.json` (`repositories`).
3. Add each folder to this repository's `.gitignore` (see the commented lines there), so the product repository never tracks their files.
4. Open this outer folder in VS Code and start Claude Code here. Claude Code finds the agents only in the folder it starts in and the folders above it, so starting inside `frontend/` or from a parent folder would miss them.
5. Run `/orchestrator`. In Prepare it records every repository in D1 and walks you through each one's settings.

Each code repository gets the files in `.methodology/templates/code-repository/` (its own `CLAUDE.md`, `.sdlc/test-lock.json`, `.sdlc/pending.json` and test folders) from its Task 0 card. The lock manifest and pending registry are per repository, checked by that repository's CI. Moving to one repository later is optional, decided by an ADR and done by people, never by an agent; it is easiest before Prepare.

## How the files got here

- Documents that exist once per project or release (for example `docs/01-discover/product-brief.md`) are copied from their template at the path the methodology expects, with `status: draft`.
- Documents that repeat (ADRs, contracts, task cards, per-card test, summary and review records, impact reports) are not pre-created. The agent copies the template from `.methodology/templates/` each time it creates one.
- Empty folders hold a `.gitkeep` so git keeps them.

## Getting started

The project guide, `.methodology/PROJECT-GUIDE.md`, explains every stage from here to the first release: what you do, what the agents do, and what to check before you approve. Read it first. The steps below are day one.

1. Copy this folder to where your projects live, rename it to the project name, and run `git init` inside it.
2. Open the folder in VS Code and install the recommended extensions when prompted.
3. Open Claude Code in the folder and type `/orchestrator`. It runs Prepare: it asks the delivery lead for the engagement facts, fills D1 and D2, and creates the `.sdlc/` files. From then on, `/orchestrator` reports where the project stands and runs the next step.
4. Rename `.github/CODEOWNERS.example` to `.github/CODEOWNERS` once the approvers are named in D1.
5. People apply branch protection and grant the orchestrator its rights; agents never change their own guardrails. In Prepare the orchestrator gives you the exact settings for each repository, with `gh` commands where it can, then reads them back and records the result in D1 before Prepare can pass.

All eleven agent definitions are in place (v0.4), and so are the CI checks Build & Verify needs (`.methodology/ci/`). You don't run the checks yourself: Task 0 wires them into GitHub, and in Prepare the orchestrator tells you which settings to apply. `.methodology/ci/README.md` explains what each check does.

The full methodology is in `.methodology/AI-Enabled-SDLC-Methodology.md`.
