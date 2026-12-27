# Sprint 0162 Blueprint: Desktop Graph RPC and UI Residual Diagnosis

## Approach

### Stage 1: Preserve Baseline and Secure Test Authorization

1. Read this sprint pack and Sprint 161's builder evidence. Record
   `git rev-parse HEAD`, `git status --short`, the desktop package version,
   available OS/runtime/browser versions, and the exact desktop executable
   or build under test. Keep private project paths redacted.
2. Preserve Sprint 161's six-row causal matrix and its test results as
   historical evidence. Do not edit the S160/S161 sprint artifacts.
3. Before each Playwright command, present a separate command/output gate
   listing the exact test file, `--workers=1`, expected output roots, and the
   two protected S112 files. Capture their status and hashes before running.
   Wait for explicit authorization; do not interpret pack approval as test
   authorization.

### Stage 2: Trace and Test the Graph Timeout

1. Confirm that the reproduction uses the current target build, not merely
   the V0.27.0-labeled screenshot. Record the user action that enters Graph
   view and the project fixture used.
2. Attempt one live desktop reproduction with an explicitly supplied or
   approved sanitized fixture. Capture the visible error, timings, available
   main-process/webview logs, and build identity. Do not access the unrelated
   project path shown in the screenshot.
3. Read the current graph path without edits. In particular, note that
   `ProjectGraphView.vue` requests `getProjectGraph` and then
   `getProjectGraphState`; its graph-load error and saved-state error are
   handled separately. Determine whether the observed timeout occurs before
   either response, during graph building/rendering, or during a later save.
4. Run the existing `document-graph-view.pw.ts` and
   `projectGraph.test.ts` checks once each. Record that the Playwright test
   exercises a mock harness, while the service test exercises the desktop
   service contract; neither alone proves the live webview-to-main-process
   round trip.
5. If no sanitized project or runtime evidence is available, request the
   minimum additional input from the Lead Developer and mark live
   reproduction blocked. Do not add instrumentation in this sprint.

### Stage 3: Recheck the Six Existing UI Residuals

1. Run each test file named in `requirements.md` once, serially, with one
   worker, after its command/output gate.
2. The diagram test previously changed both protected S112 outputs. If
   either output changes, stop immediately and preserve it for a separate
   disposition; do not restore it.
3. Compare each current result with Sprint 161's observed assertion and
   causal analysis. Record changed, passing, still failing, blocked, or
   skipped outcomes without erasing the earlier evidence or labeling a
   failure pre-existing.

### Stage 4: Recommend Evidence-Based Follow-Up

1. Complete a seven-row matrix for the graph timeout and six residuals.
   Identify a causal owner only when supported by a trace, assertion, or
   controlled comparison.
2. Group follow-up work only where the evidence establishes a shared
   component or owner. Otherwise keep candidate fixes separate.
3. Record exact candidate files and focused tests for each proposed repair,
   plus unresolved inputs or observability gaps. Do not write a repair pack
   until the Lead Developer has reviewed the diagnosis.
4. Keep V0.28 closed and preserve the existing S160/S161 disposition.

## Files to Read

- Graph source and service files listed in `requirements.md`.
- The seven existing UI test files and graph service test listed in
  `requirements.md`.
- Sprint 161 requirements, acceptance, and builder evidence.
- `desktop-app/playwright.config.ts` to record test-server and output
  behavior before running UI tests.

## Files the Builder May Update

- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/builder-evidence.md`
- The S162 entries in `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`

No application, source, test, dependency, generated, or prior-sprint file is
authorized for editing.

## Verification Commands

Run each UI command only after its own explicit command/output authorization.
Run from `desktop-app`, one command at a time:

```powershell
bun run test:ui -- tests/ui/document-graph-view.pw.ts --workers=1
bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1
bun run test:ui -- tests/ui/help-center.pw.ts --workers=1
bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1
bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1
bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1
bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1
bun test src/bun/projectGraph.test.ts
```

Run from the repository root:

```powershell
git diff --check
git status --short
git rev-parse HEAD
```

Do not run `bun run test:ui` without a test selector or any full-suite
acceptance command in this sprint.

## Scope Guards

- Read-only diagnosis only; no source/test edits, temporary instrumentation,
  dependency changes, or generated-file changes.
- Do not infer a live RPC success from mocked UI coverage or service tests.
- Do not infer that the timeout is caused by `getProjectGraph` until the
  actual timed-out operation is identified.
- Preserve each first current outcome and all Sprint 161 evidence. No retry
  or cleanup after a failure or protected-output change.
- A diagnosis that lacks its required project fixture or logs is blocked,
  not a pass. The next action is to request that input, not to guess at a
  repair.
