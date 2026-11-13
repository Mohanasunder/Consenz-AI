# .sdlc

Written only by the orchestrator. The orchestrator creates these files in Prepare:

| File | What it holds | Schema |
|---|---|---|
| orchestration.json | Machine copy of the orchestration plan (D2); authoritative for execution | .methodology/schemas/orchestration.schema.json |
| state.json | Phase, release, gate approvals, cards, lanes, dependencies | .methodology/schemas/state.schema.json |
| test-lock.json | Hashes of locked tests and enforcement files, verified by CI | .methodology/schemas/test-lock.schema.json |
| pending.json | Pending tests and the ID each waits for | .methodology/schemas/pending.schema.json |
| events.json | Append-only log of gates, sessions, unlocks, acceptances, merges | .methodology/schemas/events.schema.json |

In the split layout, these five files live in the product repository. Each code repository also has its own `.sdlc/` holding only `test-lock.json` and `pending.json` for its own tests, checked by its own CI (skeleton in `.methodology/templates/code-repository/.sdlc/`). The product repository's `test-lock.json` and `pending.json` cover its journey tests.

A filled example of orchestration.json is in the methodology package under examples/consenz/.
