# Sprint 0165 Builder Handoff: V0.28.1 Chart Table Test Contract Correction

You are the Builder for OpenAMX Sprint 0165. Execute only the scope in this folder. This is a focused UI test-contract correction; do not change product behavior or reopen V0.28.

## Read First

- `.agents/120x-agent-identity.md`
- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/requirements.md`
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/blueprint.md`
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/acceptance.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/builder-evidence.md`
- `docs/language-spec-v0.19.md`, sections 1-2
- `desktop-app/tests/ui/html-chart-security.pw.ts`
- `tests/fixtures/examples/kitchen-sink.amx`, section 12

## Task Contract

- **objective:** Align the chart-security UI test's generated AMX source with the V0.19 `showTable` contract so the existing visible-table security assertions exercise explicitly enabled tables.
- **owns:** After explicit code-gate approval, edit only `desktop-app/tests/ui/html-chart-security.pw.ts`; run only that focused UI test with one worker and the new sprint-specific output directory; create this sprint's `builder-evidence.md`; and update Sprint 0165-specific closeout entries in `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`.
- **must_not:** Change product/source behavior, the shared kitchen-sink fixture, the specification, or any other test; weaken or remove assertions; run the diagram test or unrelated/broad suites; overwrite shared or pre-existing test output; change protected/prior-sprint artifacts; assign causes or dispositions to the other S164 residuals; reopen V0.28 or imply release/readiness authority.
- **acceptance:** Meet every criterion in `acceptance.md`, including a clean 1/0/0 focused result, preserved visible-table/security coverage, and no source/test change outside the single authorized UI test.
- **verification:** After the code gate is approved, run from `desktop-app` only after verifying that `test-results/sprint0165-chart-contract` is absent:

  ```powershell
  bun run test:ui --workers=1 --output test-results/sprint0165-chart-contract tests/ui/html-chart-security.pw.ts
  ```

  From the repository root, run:

  ```powershell
  git diff --check
  git status --short --untracked-files=all
  ```

## Mandatory Builder Code Gate

Before editing the UI test, stop and present the concrete file-by-file plan, scope guards, and acceptance criteria. Wait for explicit approval of that plan. Do not treat approval of the sprint pack as approval to edit the test.

## Test Output Gate

Before running the test, verify that `desktop-app/test-results/sprint0165-chart-contract` does not exist. If it exists, stop and request authorization; do not delete, clean, or reuse it. Do not replace or clean the shared `desktop-app/test-results/` directory.

## Closeout

Record the exact command and result counts, the output-path precondition, final revision/worktree observations, files changed, and any divergence in `builder-evidence.md` and the Sprint 0165 closeout entries. Preserve all S160-S164 evidence, leave all non-chart residuals unresolved or blocked, and stop after this sprint's verification.
