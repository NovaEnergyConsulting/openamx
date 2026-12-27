# Sprint 0160 Blueprint: V0.28 Project Explorer and Splitter UX

## Approach

### Stage 1: Explorer Tree and Toolbar

1. At the Builder code gate, propose an exact Stage 1 file list limited to
   the Explorer component, its styles, Project Explorer Help Center content,
   and its existing UI workflow test.
2. Trace current component inputs, typed events, context menu handlers, and
   harness fixtures before changing the grouped list.
3. Derive a deterministic nested tree from the existing `files` and
   `folders` props. Preserve empty folders and all currently listed file
   kinds. Keep expansion local and initialize folders expanded.
4. Implement path-substring search over the tree. While searching, reveal
   matching paths and ancestor folders; preserve and restore the expansion
   state from before the query when it clears.
5. Reorganize existing actions into the compact toolbar and keep accessible
   names, tooltips, focus styles, and the existing collapsed rail behavior.
   Keep menu actions, keyboard interactions, file open, active-file state,
   and drag/drop contracts connected to their current handlers.
6. Add focused tree/search/toolbar regressions and update the help entry.
   Stop for the operator's direct visual review of the expanded and
   minimized Explorer at standard and narrow widths before proceeding to
   the splitter stage.

### Stage 2: Minimized-Explorer Splitter

1. After Stage 1 review and explicit approval of a fresh Stage 2 file plan,
   reproduce the editor/context-preview splitter freeze in the existing
   real-App harness.
2. Trace the actual panel mount, collapse, size, resize-observer, and
   persistence lifecycle implicated by the reproduction. Record the
   observed root cause before changing it.
3. Make the narrowest correction in the existing workbench integration.
   Preserve pointer/keyboard behavior, resize bounds, responsive layouts,
   project-specific sizing, and behavior after Explorer restore.
4. Add or adapt `resizable-runtime.pw.ts` to reproduce the regression in
   minimized and restored states and verify both pointer and keyboard
   resizing.
5. Pause for a direct visual checkpoint of the workbench with the Explorer
   both minimized and restored before final integrated verification.

### Conditional Playwright Startup Fix

- First run the scoped V0.28 UI tests and record whether Playwright reached
  any assertions.
- If the existing Windows web-server startup error recurs before tests
  start, preserve the first failure and propose a separate code-gate plan
  for the minimal `desktop-app/playwright.config.ts` change needed to start
  this harness. Wait for explicit approval, make no broader runner changes,
  and rerun the scoped UI suite once after the approved correction.
- If the issue requires changes outside that one config file, stop and
  request a replan. Do not diagnose or repair the historical S158 run.

### Integrated Verification and Evidence

- Run desktop typecheck, service/unit tests, web build, and the complete
  Playwright UI suite after both stages.
- Inspect the tree, toolbar, search results, active-file state, and minimized
  layout at standard and narrow widths. Record these observations separately
  from automated results; do not infer visual acceptance from a build or
  passing tests.
- Record exact changed files, commands/CWDs, tool/runtime versions,
  per-command test counts, assertion reachability, visual-review results,
  first failures, any approved startup correction, and deviations in
  `builder-evidence.md`.
- Update only S160 planning state/decision entries. Keep S158/S159 history
  unchanged. Sprint 161 owns integrated acceptance and V0.28 closeout.

## Files to Update

### Stage 1

- `desktop-app/src/mainview/components/ProjectExplorer.vue`
- `desktop-app/src/mainview/app.css`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`

### Stage 2

- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/app.css` (only if required by the verified fix)
- `desktop-app/tests/ui/resizable-runtime.pw.ts`

### Conditional Harness Startup Correction

- `desktop-app/playwright.config.ts` only, following the separate code gate
  described above.

### Planning Evidence

- `planning/sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md`
  (new)
- S160-specific entries in `planning/state.md` and
  `planning/decisions.md`

## Scope Guards

- Do not change project discovery, RPC/event contracts, filesystem
  operations, move/trash semantics, persistence schemas, or dependencies.
- Do not persist folder expansion state across reopen; do not redesign
  Graph, editor, preview, other panes, or navigation.
- Do not begin Stage 2 before the Stage 1 visual checkpoint and a fresh
  explicit file-by-file code gate.
- Do not change Playwright configuration unless the first scoped UI run
  fails before assertions; if needed, keep it to the one approved config
  file and a single bounded correction/re-run.
- Do not change anything related to S158 or S159 implementation/evidence.
- Do not claim test or visual success if the UI suite did not reach its
  assertions or the direct visual review was not performed.

## Verification

Run from `desktop-app` after the applicable code gates:

```powershell
bun run typecheck
bun run test
bun run build:web
bun run test:ui
```

Run from the repository root:

```powershell
git diff --check
```
