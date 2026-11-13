# Code-repository skeleton (split layout only)

Use this folder only for a product in the split layout: an existing product whose code is already in several repositories (for example a frontend and a backend). New products use one repository and don't need it.

It is a template: in a project it sits in `.methodology/templates/code-repository/`, with the other templates, so nothing has to be deleted when it isn't used.

In the split layout, the project starter becomes the **product repository**. It holds the method: `.claude/`, `.methodology/`, `.sdlc/`, `docs/`, the product charter and the journey tests. Each **code repository** keeps its code, history, CI and pull requests, and gets the files in this folder.

## What it adds to a code repository

```text
<code repository>/
├── CLAUDE.md            # this repository's part of the charter (D17): stack, conventions, commands, learned rules
├── .sdlc/
│   ├── test-lock.json   # lock manifest for this repository's tests (orchestrator only)
│   └── pending.json     # pending registry for this repository's tests (orchestrator only)
└── tests/
    ├── acceptance/      # locked after approval
    ├── contract/        # locked; this repository's side of each D13 contract
    ├── characterization/ # locked
    ├── nfr/             # locked
    └── unit/            # never locked; may also sit beside the code
```

Journey tests are not here. They live in the product repository (`tests/journey/`) and run in its integration pipeline.

## Who copies it

Task 0 (or Adoption Task 0) is one card per repository in the split layout. Each code repository's Task 0 card copies these files into that repository. It also adds the repository's CI, including the lock and pending checks (the product repository's `.methodology/ci/workflows/sdlc-checks-code-repository.yml`, copied as `.github/workflows/sdlc-checks.yml`; it runs the check scripts from the product repository), its CODEOWNERS (covering `tests/`, `.sdlc/`, `.github/workflows/` and `CLAUDE.md`) and the pull request template. The Design agent fills `CLAUDE.md`; the Task 0 card completes its Commands section. Nobody edits the `.sdlc/` files by hand: only the orchestrator writes them.

Schemas for the two `.sdlc/` files are in the product repository: `.methodology/schemas/test-lock.schema.json` and `.methodology/schemas/pending.schema.json`.
