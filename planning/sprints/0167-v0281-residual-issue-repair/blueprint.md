# Sprint 0167 Blueprint: V0.28.1 Residual UI and Graph Repair

## Approach

### Stage 1: Establish Scope and Safe Outputs

1. Read the current master plan, this pack, S164's issue ledger/evidence, and
   the S165/S166 Builder evidence. Preserve the historical results.
2. Record `git rev-parse HEAD`, worktree status, runtime/browser versions, and
   the exact current build identity. Do not assume the old screenshot's
   executable matches this checkout.
3. Inventory the two protected Sprint 112 files and every proposed
   `test-results/sprint0167-*` path. A test output path must be absent before
   its run. Preserve any unrelated or pre-existing output.
4. Before each edit, present a new file-by-file code gate. Do not treat this
   pack or the previously granted output-routing decision as permission to
   edit source/tests.

### Stage 2: Route Diagram Test Outputs and Reproduce Once

1. In `diagram-playback.pw.ts`, replace hard-coded destinations for generated
   screenshots, measurement JSON, corrupt/generated HTML, and other outputs
   with paths under the current Playwright test's `testInfo.outputPath()`.
   Pass `testInfo` into helpers as needed. Keep the legacy fixture and
   grammar reads read-only.
2. Preserve all existing assertions, test cases, and the native package
   scenario. Do not change the expected `AMXD011` behavior.
3. Verify the new `test-results/sprint0167-diagram-diagnosis` path is absent.
   Snapshot hashes for both protected Sprint 112 outputs, then run only the
   AMXD009/010/011 lifecycle test once with one worker. Compare hashes and
   record all generated files. The separately required native Graph test
   exercises the actual WebView2/RPC path.
4. If the status assertion fails, trace the actual message from the preview
   event through `App.vue`/`RuntimePanel.vue` and establish the direct cause.
   Present a new code gate for any behavior correction and preserve the full
   regression. If it passes, record the current result without rewriting the
   S162/S164 outcomes.

### Stage 3: Resolve the Confirmed UI Contracts

1. **Help inventory:** confirm the current catalog has 18 entries; update
   only the expected topic list in `help-center.pw.ts` if the test still
   excludes `language-v0.27`. Preserve search, routing, viewport, and
   release-note assertions.
2. **Export default:** inspect the open-workflow initialization in `App.vue`.
   Set HTML and the `.html` filename as the initial selection, retaining
   format selection and all non-HTML paths. Update the focused UI test to
   assert the selected format before export and retain its `Saved
   report.html` completion assertion. Update the Help Center's
   `preview-export` content with the confirmed default.
3. **Editor focus:** reproduce the outline-toggle/Tab sequence. Inspect
   actual focus order and the editor's focus API; implement the smallest
   accessible focus correction so the source editor receives focus. Keep the
   existing focus assertion and add no unrelated keyboard changes.
4. **Signature help:** the paused run established that the Vite workflow
   mock's `analyzeBufferText` omits `TextAnalysis.signatureHelp`; the real
   desktop service already constructs that response. Add a narrowly scoped
   mock response for the tested second `an.add` argument, matching the
   existing signature/overload and active-parameter contract. Preserve all
   UI assertions and do not change the native service or CodeEditor to fix a
   test-fixture omission. Rerun the focused UI test with a new absent output
   path. If it still fails, record the cursor offset and mock response, then
   stop for a fresh file-by-file code gate before expanding scope.
5. Coordinate source edits to `App.vue` and editor integration serially.
   Present distinct code gates for diagnosis and correction whenever a
   diagnostic result changes the proposed file list.

### Stage 4: Exercise the Current Native Graph Path

1. The earlier native pass used the in-progress Sprint 0167 working tree
   while `HEAD` was `1743908273c495159550efd02d452705b923170d`; the sprint
   changes are now committed. Rebuild from the current committed `HEAD` using
   the fresh, absent
   `OPENAMX_ELECTROBUN_BUILD_FOLDER=build\sprint0167-native-final` output.
   Record `git rev-parse HEAD`, worktree status, and executable/package
   metadata. Start only that test package with a test-only Windows WebView2
   CDP endpoint, following the established native test precedent.
2. Add `desktop-app/tests/ui/project-graph-native.pw.ts`. It must fail (not
   skip) if `OPENAMX_NATIVE_CDP_URL` is missing or the `views://mainview/`
   page is unavailable. Use `chromium.connectOverCDP`, locate the real
   desktop RPC bridge as the existing packaged-app test does, and create a
   synthetic project in a unique OS temporary directory.
3. Through the real app/RPC path, open the synthetic project/document, enter
   Graph view, and verify expected nodes and absence of graph/load errors.
   Record elapsed time and success/error for `getProjectGraph()` and
   `getProjectGraphState()`. Drag a node, verify a successful
   `setProjectGraphState()`, reload/re-enter Graph view, and verify saved
   state. Keep request evidence in the test output/evidence, with no absolute
   personal paths or sensitive contents.
4. If any operation times out or fails, retain enough operation-level
   evidence to distinguish graph construction, saved-state load, rendering,
   and state save. Only then propose a cause-specific code gate. If all
   operations pass, report the exact current build and the limitation that
   the unidentified historical executable was not tested.
5. The synthetic project must contain only test-created data. Clean only the
   exact temporary directory created by that test, in its own teardown.

### Stage 5: Verify and Close

1. Retain the passing focused evidence already recorded for diagram, Help,
   Export, focus, and the prior native Graph pass. Do not reuse or overwrite
   their outputs. Run the signature-help UI test after the mock correction
   with a new absent output path. If any other source surface changes, rerun
   its focused test with another new absent path.
2. Rebuild and rerun native Graph on current `HEAD` as described in Stage 4,
   using new absent build and Playwright output paths. Do not reuse
   `build\sprint0167-native` or `test-results\sprint0167-graph-native`.
3. Run desktop `typecheck`, desktop unit/RPC tests, desktop web build, and
   root build/tests. Do not run the full UI/theme/VS Code matrix here; retain
   it for final integrated acceptance.
4. Run `git diff --check`; inspect final worktree status and the changed-file
   list. Confirm protected Sprint 112 hashes are unchanged and no generated
   output overwrote earlier evidence.
5. Create `builder-evidence.md`. Update only the Sprint 0167 entries in
   `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
   `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. Update the
   master plan's issue statuses with exact evidence; do not rewrite S160-S166
   history.

## Builder-Owned Areas

Potential source/test files are limited to the confirmed residual surfaces:

- `desktop-app/tests/ui/diagram-playback.pw.ts`
- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/RuntimePanel.vue`
- `desktop-app/tests/ui/help-center.pw.ts`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/shell-components.pw.ts`
- `desktop-app/src/mainview/CodeEditor.vue`
- `desktop-app/tests/ui/v13-language-editor.pw.ts`
- `desktop-app/tests/ui/v27-native-api-editor.pw.ts`
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` (test-only
  signature-help response for the established UI contract)
- `desktop-app/tests/ui/project-graph-native.pw.ts` (new)
- Graph source only if a native failure demonstrates the cause:
  `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/index.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/bun/projectGraph.ts`, and
  `desktop-app/src/mainview/components/ProjectGraphView.vue`
- `desktop-app/src/bun/projectGraph.test.ts` or
  `desktop-app/tests/rpc-contract-check.ts` only if a focused native finding
  requires a regression at that boundary.
- `planning/sprints/0167-v0281-residual-issue-repair/builder-evidence.md`
  and Sprint 0167 closeout entries in the planning ledgers and briefing.
- Unique Sprint 0167 build and Playwright output paths only.

No other source, test, fixture, product, historical artifact, release, or
generated file may be changed.

## Verification Commands

From `desktop-app`, rerun the signature-help UI test after the mock change.
Use the exact title filter without a Windows file selector; the earlier
backslash selector caused Playwright to report `No tests found`. Confirm the
new output path is absent first:

```powershell
bun run test:ui --workers=1 --grep "desktop CodeMirror presents native completions and every active signature overload" --output test-results\sprint0167-signature-help-acceptance
```

From `desktop-app`, after confirming the build folder is absent, build the
current native package:

```powershell
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
bun run build
```

With that exact test-only package running and its WebView2 CDP endpoint in
`OPENAMX_NATIVE_CDP_URL`, confirm the test output path is absent, then run
the native graph regression from `desktop-app`:

```powershell
bun run test:ui --workers=1 --grep "native Graph RPC loads, saves, and restores graph state" --output test-results\sprint0167-graph-native-current
```

After any correction, use a new absent output directory, for example
`test-results/sprint0167-<issue>-acceptance`; never reuse a diagnosis path.

Run these checks from `desktop-app`:

```powershell
bun run typecheck
bun run test
bun run build:web
```

Run these checks from the repository root:

```powershell
bun run build
bun run test
git diff --check
git status --short --untracked-files=all
```

## Plan Corrections Applied

- Sprint 0166's test-owned iframe correction passed the focused chart-security
  test without a product change. Do not turn that outcome into a renderer fix.
- Sprint 0164's protected-output conflict is resolved only by routing every
  diagram-test write to a unique test output path. Do not restore protected
  files after the run.
- The old Graph artifact bundle is unavailable. Sprint 0167 is authorized to
  gather current-build native evidence with a test-created temporary project;
  this does not identify an unknown historical executable.
