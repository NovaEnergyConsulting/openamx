# Sprint 0161 Requirements: V0.28 UI Residual Triage and Closeout

## Document Status

Architect-prepared follow-up pack for the integrated V0.28 acceptance sprint.
Sprint 160 implemented the Explorer and splitter changes and passed its
focused tests and visual checkpoints, but its final full UI run reported six
failures. Sprint 160 remains open. This pack does not accept Sprint 160 on
the Product Owner's behalf and grants no release, deployment, or
platform-readiness authority.

## Objective

Give each of Sprint 160's six remaining full-UI failures an evidence-based
causality disposition, make only narrowly scoped corrections demonstrated to
be caused by Sprint 160, and submit an honest V0.28 closeout recommendation.

## Plan Corrections Carried Forward

- Sprint 160's final full Playwright run reached assertions and reported 78
  passed, 6 failed, and 1 skipped. The failures are listed below. The first
  full run had 14 failures; approved Explorer-related test updates and a
  harness fixture correction reduced the count to six.
- The S160 focused Explorer and splitter suites, desktop typecheck/service
  tests, web build, and direct visual checkpoints passed. The six remaining
  failures have no established causal link to S160; they must be investigated
  individually, not presumed to be baseline failures.
- S158's Windows Playwright attempt did not start its tests, so there is no
  complete prior UI-suite result against which to label the six failures
  pre-existing.
- S160 changed the text in the existing Project Explorer help entry; its
  diff added no help topic. The help-topic count mismatch still requires
  isolation before it can be classified.
- The S160 full UI run rewrote two tracked S112 evidence outputs; they were
  restored only with separate approval. Any new test command that can write
  these files needs a pre-run inventory and explicit command/output gate.
- The S160 Builder's two full-suite attempts and the final 78/6/1 result
  remain immutable evidence. Do not edit S160 evidence or infer a third S160
  run.

## Inputs

- Authority: `planning/plan-openamxV28MasterSprintPlan.md`, including its
  visible S161 plan correction.
- Current Builder record: `planning/ARCHITECT_BRIEFING.md`,
  `planning/sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md`,
  and S160's requirements, blueprint, and acceptance criteria.
- Current worktree and planning records: `planning/STATUS.json`,
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`.
- Six failing UI tests:
  - `desktop-app/tests/ui/diagram-playback.pw.ts`
  - `desktop-app/tests/ui/help-center.pw.ts`
  - `desktop-app/tests/ui/html-chart-security.pw.ts`
  - `desktop-app/tests/ui/shell-components.pw.ts`
  - `desktop-app/tests/ui/v13-language-editor.pw.ts`
  - `desktop-app/tests/ui/v27-native-api-editor.pw.ts`
- S160-owned implementation and harness changes, for causal comparison
  only: `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/App.vue`, `desktop-app/src/mainview/app.css`,
  `desktop-app/src/mainview/components/help-content.json`,
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`, and
  `desktop-app/playwright.config.ts`.

## In Scope

- Read-only, serial triage of all six failures; preserve the first isolated
  outcome and record whether each is directly caused by an S160 change.
- For every failure, identify the failing assertion, observed behavior,
  relevant S160 diff (if any), isolated test result, and disposition:
  S160 regression, assertion/test drift caused by S160, unrelated behavior,
  or unresolved.
- If a failure is directly caused by an S160-owned change, propose a fresh
  file-by-file Builder code-gate plan and make only the minimum correction
  after explicit approval. Preserve intended behavior; do not weaken or
  remove a valid test to obtain a green result.
- If a test expectation became invalid solely because intended S160
  Explorer/help behavior changed, update only that expectation after
  verifying the intended behavior and receiving code-gate approval.
- Re-run directly affected tests after an approved correction. Run one full
  UI suite after approved code/test changes for integrated evidence.
- If no code/test changes are warranted, retain the S160 final full-suite
  result and use serial triage as the new evidence; do not rerun the full
  suite only to seek a different result.
- Submit the S160/V0.28 closeout recommendation with every unresolved or
  unrelated residual clearly attributed and awaiting separate Product Owner
  disposition.

## Residuals to Classify

| Test file | S160 final-run observation |
| --- | --- |
| `diagram-playback.pw.ts` | Expected an `AMXD011` runtime status; observed a completed-preview status. |
| `help-center.pw.ts` | Expected 17 topics; observed 18. |
| `html-chart-security.pw.ts` | Expected more than 100 chart data rows; observed 0. |
| `shell-components.pw.ts` | Expected `Saved report.html`; observed `Saved report.pdf`. |
| `v13-language-editor.pw.ts` | Expected CodeMirror focus was inactive. |
| `v27-native-api-editor.pw.ts` | Expected signature-help element was absent. |

These are reported observations, not established causes. Do not label an
issue pre-existing or unrelated until the S161 evidence supports that
classification.

## Out of Scope

- Broad repairs to diagram playback, chart rendering/security, export
  behavior, V0.13 editor behavior, V0.27 signature help, or unrelated
  baseline/test maintenance.
- Changes to language/runtime semantics, RPC contracts, filesystem
  behavior, package/dependency files, persistence schemas, or release
  surfaces.
- Reopening the completed S159 runtime correction or editing S158/S159
  records.
- Repeating the full UI suite when no relevant changes were made, solely to
  seek a different result.
- Restoring, cleaning, or overwriting test-generated outputs without
  separate explicit approval.

## Constraints

- The S160 implementation worktree is still present and dirty. Before
  changing anything, the Builder must inspect and record the actual branch,
  status, and relevant diffs. Never reset, discard, or overwrite S160 work.
- Read-only diagnosis and each UI command require an explicit Builder
  command gate that lists test files, worker settings, expected side
  effects, and the two known S112 tracked outputs.
- Before any UI run, record baseline status and hashes for the two S112
  outputs listed in the master plan. Do not clean, restore, or modify them
  manually; request approval if a test changes either file.
- Any source or test edits require a fresh file-by-file code gate. The S160
  approval does not authorize S161 edits.
- At most one serial run per residual is allowed before reporting its first
  outcome. After approved changes, run affected tests and at most one
  integrated full UI suite; preserve all outcomes.
- If a failure points to code outside S160-owned surfaces or the cause is
  still unclear, stop code changes and report a separate owner/backlog
  recommendation rather than expanding this sprint.
- Sprint 160 remains open until the Product Owner separately accepts its
  closeout recommendation or returns it for more work. No release or
  platform claim follows.
