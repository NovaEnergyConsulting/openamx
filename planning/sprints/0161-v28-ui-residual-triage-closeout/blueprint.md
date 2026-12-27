# Sprint 0161 Blueprint: V0.28 UI Residual Triage and Closeout

## Approach

### Stage 1: Preserve State and Classify the Six Failures

1. Read the S160 Builder evidence and this pack. Record the actual branch,
   worktree status, and relevant S160 diff; preserve the in-progress S160
   files without reset, restore, or cleanup.
2. Before running any UI test, inventory the two known test-written S112
   artifacts and request explicit authorization for the targeted commands
   and their possible writes.
3. Run each failed test file once in isolation with one worker. Record exact
   command, CWD, test result, assertion reachability, and output/artifact
   deltas.
4. Build a six-row cause matrix. For each failure, compare the failing
   assertion and observed result with the S160 changes, especially Explorer
   markup/help content, workbench panel handling, and the mock RPC fixture.
   Do not call a failure pre-existing without a usable baseline or other
   direct evidence.
5. Stop and report if a test writes outside its declared roots, changes
   either protected S112 artifact, or points to a cause outside S160 scope.
   Do not restore test output without explicit approval.

### Stage 2: Correct Only Proven S160 Regressions

1. If all six failures are unrelated or unresolved, make no code/test edits.
   Record the evidence and propose separate ownership/disposition.
2. If one or more failures are directly attributable to S160, present a
   fresh, file-by-file code-gate plan for the exact S160-owned source/test
   files and the minimum corrections. Wait for explicit approval before
   editing.
3. If a test assertion is stale because intended S160 Explorer/help behavior
   changed, update only that assertion after verifying the product behavior.
   Do not weaken assertions for unrelated functionality.
4. Run each affected test once after its approved correction. Observe the
   two-attempt limit; preserve failures and stop rather than churn.
5. Repeat direct visual review only if an approved production change alters
   visible Explorer/workbench behavior.

### Stage 3: Integrated V0.28 Evidence and Disposition

- If approved S161 code/test changes were made, run typecheck, desktop
  service/RPC tests, web build, affected serial tests, and one full UI suite.
- If no code/test changes were made, do not repeat the unchanged full suite;
  retain S160's final 78/6/1 result and add the serial triage evidence.
- Before any full UI suite, inventory the two tracked S112 outputs and
  obtain explicit authorization for the command's write side effects. If
  either changes, preserve the changed output and request approval before
  restoration.
- Record every command, CWD, tool/runtime version, test counts, assertion
  reachability, first failures, artifact deltas, causal classification,
  approved edits, and residual owner in `builder-evidence.md`.
- Submit a Sprint 160/V0.28 closeout recommendation for separate Product
  Owner disposition. Do not mark Sprint 160 accepted or claim V0.28
  acceptance, release, or platform readiness.

## Files to Update

### Read-Only Triage

- The six test files listed in `requirements.md`.
- S160's changed Explorer/workbench/help/harness files only for causal
  comparison; do not modify them during Stage 1.
- The two S112 generated evidence outputs only for pre/post inventory; do
  not modify or restore them.

### Conditional Approved Correction

- S160-owned surfaces only, and only when the failure is directly attributed
  to an S160 change:
  - `desktop-app/src/mainview/components/ProjectExplorer.vue`
  - `desktop-app/src/mainview/App.vue`
  - `desktop-app/src/mainview/app.css`
  - `desktop-app/src/mainview/components/help-content.json`
  - `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
  - `desktop-app/playwright.config.ts` only for a demonstrated startup issue
- The directly affected UI test among:
  `diagram-playback.pw.ts`, `help-center.pw.ts`,
  `html-chart-security.pw.ts`, `shell-components.pw.ts`,
  `v13-language-editor.pw.ts`, and `v27-native-api-editor.pw.ts`.

### Closeout Records

- `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`
  (new)
- S161-specific entries in `planning/state.md`, `planning/decisions.md`,
  and `planning/questions.md`

## Scope Guards

- No edits before each exact code gate. Read-only inspection does not imply
  code approval.
- Do not repair a failure merely because it is red. Require a demonstrated
  causal link to an S160-owned change.
- Do not edit diagram/chart/export/language implementation or unrelated test
  expectations under this sprint.
- Do not modify S160 evidence, restore or clean S112 outputs, or run a full
  suite without the command/output authorization described above.
- If a residual remains unrelated or unclassified, report it for separate
  Product Owner disposition and stop; do not expand the sprint.

## Verification Commands

Run from `desktop-app`, after command/output authorization:

```powershell
bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1
bun run test:ui -- tests/ui/help-center.pw.ts --workers=1
bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1
bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1
bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1
bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1
```

After approved S161 changes, also run from `desktop-app`:

```powershell
bun run typecheck
bun run test
bun run build:web
bun run test:ui
```

Run from repository root:

```powershell
git diff --check
```
