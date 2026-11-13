<!--
Pull request template (D22). Installed by Task 0 (or Adoption Task 0) as .github/pull_request_template.md.
One pull request per task card, from branch card/TASK-nnn cut from main. Title: "TASK-nnn: <card title>".
The Builder opens it; the Reviewer agent posts the card review; a person approves; only the orchestrator squash-merges.
-->

## Card

- Card: `TASK-<nnn>` <title> — [card](../docs/04-tasks/cards/TASK-<nnn>.md)
- Feature and release: `F-<nn>`, <MVP | R2>; position in feature <first | middle | last | first and last>
- Review tier / uncertainty: <High | Medium | Low> / <High | Normal>
- Lane: `L<n>`; dependencies merged: `<TASK-nnn, ...>`

## Story and criteria covered

- Story: `REQ-<nnn>` (MoSCoW <Must | Should | Could>)
- Criteria on this card: `AC-<nnn>.<n>`, ... (when the story spans several cards, this card's subset; other cards: `<TASK-nnn>`)
- Enabling, defect or hotfix card: `<NFR-nn | TS-nn | defect ref>` instead

## Change summary (D23)

<!-- Paste or generate from docs/05-build/summaries/TASK-<nnn>.md -->

- What changed and why: <...>
- Contracts implemented: `<CT-nn>` (pending contract tests now pass: <yes | n/a>)
- Journey / NFR / characterization obligations: <...>
- Known gaps: <... | none>
- Deviations from the card: <... | none>
- Blockers: <... | none>

## Test gate

- Test-gate record: [D21](../docs/05-build/tests/TASK-<nnn>.md) · [D24 §1](../docs/05-build/reviews/TASK-<nnn>.md)
- Approved by: <person | Reviewer agent (low tier acceptance tests, generated contract tests)>, event `EV-<nnnnn>`
- Unlocks: <none | test IDs, approved by <person>, event `EV-<nnnnn>`>

## Card review (Reviewer agent)

<!-- Posted by the Reviewer agent; full record in D24 §4. -->

**Review pass** (`<yyyy-mm-dd>`, head `<sha>`)

| RV-nnn | List (must fix / could improve) | Location | Finding | Status (fixed / applied / declined-with-reason / open) |
|---|---|---|---|---|
| RV-<nnn> | <must fix> | `<file:line>` | <one line> | <fixed> |

Declined suggestions and reasons: <RV-nnn: reason | none>

**Final check**

| Round (max 2) | Head | Result |
|---|---|---|
| 1 | `<sha>` | <pass | fail> |
| 2 | `<sha>` | <pass | fail | not run> |

## Checklist

- [ ] Branch `card/TASK-<nnn>` cut from `main`; every commit message starts with `TASK-<nnn>`
- [ ] Change stays within the card's Files in scope
- [ ] CI green: all non-pending tests pass, only pending tests fail; lint, type checks, security scan clean
- [ ] Lock manifest verified; no locked test changed outside a logged unlock
- [ ] No new dependency without approval
- [ ] Change summary (D23) accurate and lists known gaps
- [ ] Traceability rows for this card updated
- [ ] Card review posted: review pass done, final check passed (or open findings listed for the approver)
- [ ] Approval by a person (or the D2 low-risk acceptance option for a low-tier card); merge by the orchestrator only, squash
