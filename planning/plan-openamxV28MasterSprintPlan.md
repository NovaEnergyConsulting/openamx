# OpenAMX V0.28 Master Sprint Plan

## Problem and Proposed Approach

V0.28 focuses exclusively on refactoring and improving the desktop
application's `ProjectExplorer.vue`. The feature brief is the Product Owner's
request in this planning session; no separate V0.28 brief file was found.
Preserve the explorer's current workbench location and surrounding layout,
while replacing its folder-grouped text list with a graphical, hierarchical
file tree and reorganizing its top-level actions into a compact, extensible
toolbar.

Keep project counts, file search, Graph view, minimizing/restoring the
explorer, active-file indication, and all existing project/file/folder
operations. Keep the file and folder context menus, their keyboard access,
and drag-and-drop move rules. Build the tree from the existing `files` and
`folders` inputs and keep current RPC/event contracts unchanged.

The request also reports that minimizing the explorer can freeze the splitter
between the editor and document context/preview pane. Reproduce this state,
identify the actual cause in the existing resizable-panel lifecycle, fix it
without changing the layout contract, and add a regression test.

Planning authority: the [V0.27 master plan](plan-openamxV27MasterSprintPlan.md)
and current [planning state](state.md), [decisions](decisions.md), and
[questions](questions.md). Sprint 158 is ACCEPTED/CLOSED and V0.27.0
implementation is complete. Sprint 159 was used for the separate V0.27
optional-tolerance runtime correction and its Builder closeout was accepted
on 2026-12-27. Sprint 160 is the next available sprint for V0.28
implementation. The accepted S158 Windows Playwright startup block is
historical; V0.28 must record its own UI test result and must not claim that
the old run passed.

## Confirmed Product Decisions

- **Tree behavior:** Show a hierarchical tree with folders expanded on first
  load. Folder nodes can be collapsed individually. Searching temporarily
  reveals matching paths and their ancestors; clearing the query restores the
  expansion state from before the search.
- **Toolbar:** Use a compact, icon-led toolbar with accessible names and
  tooltips, structured so commands can grow without crowding the header.
  Preserve existing global actions, Graph view, counts, search, and explorer
  minimize/restore affordances.
- **Search:** Keep the search box at the top and retain the current
  case-insensitive path-substring matching behavior.
- **File operations:** Keep all existing project, file, and folder context
  menu operations and their current eligibility and effects. Preserve
  keyboard-triggered context menus and eligible-file drag-and-drop.
- **Splitter:** The editor/context splitter must remain operable while the
  explorer is minimized and after it is restored.
- **Acceptance evidence:** Require the automated UI regression suite and a
  direct visual review of the redesigned explorer and minimized layout.
- **UI harness contingency:** If the existing Windows Playwright startup
  blocker recurs, a minimal, isolated harness-startup fix is in scope only to
  enable the scoped UI tests. Do not broaden this into a general runner
  overhaul.
- **Release boundary:** This plan covers implementation and verification only.
  Packaging, publication, deployment, distribution, and certification remain
  separately controlled.

## Recommended Architecture

- Keep the refactor in the existing Vue component and workbench. Derive a
  nested tree from normalized paths in the existing `files` and `folders`
  props, retaining empty folders and all currently listed file kinds. Do not
  introduce a new project-tree RPC, persistence format, or dependency.
- Keep tree expansion state local to the explorer. While a query is active,
  compute the matching files/folders and their ancestor folders as the
  visible result; preserve and restore the user's pre-search expansion state
  when the query clears.
- Retain the component's typed event boundary for file and folder actions.
  Use the existing menu handlers and validations for create, open, duplicate,
  move/rename, delete-to-Trash, reveal, and Trash management. Keep generated
  outputs read-only and externally opened as they are now.
- Compose the toolbar from small, reusable icon controls and an actions/overflow
  menu. Reuse the desktop app's existing icon and theme/style conventions;
  keep accessible labels, tooltips, visible keyboard focus, and current menu
  keyboard behavior.
- Diagnose the splitter issue from a browser reproduction before changing
  panel state or sizing. Keep the existing per-project panel-size persistence
  and responsive constraints; do not treat a passing build as evidence that
  pointer and keyboard resizing work.
- Update the desktop Help Center description to match the tree, toolbar, and
  search behavior. Do not change unrelated documentation surfaces.

## Confirmed Scope

### Desktop Project Explorer

- Replace the current folder-grouped list with an indented, expandable tree.
  Preserve the active file highlight, file-kind identification, counts, root
  and nested folders, generated outputs, and open-file behavior.
- Add the compact toolbar while keeping the explorer in its existing workbench
  position. Retain Graph view, project-wide actions, search, minimize, and the
  collapsed rail's expand/Graph/project actions.
- Preserve case-insensitive search over project paths. Matching descendants
  remain visible with their parent folders; clearing search restores the
  previous expansion state.
- Preserve right-click and keyboard context menus on files and folders,
  existing menu actions and eligibility, menu focus/escape behavior, and
  drag-and-drop of eligible files onto folders.

### Workbench Splitter

- Fix the editor/context-preview splitter freeze when the explorer is
  minimized.
- Preserve pointer and keyboard resizing, valid minimum/maximum sizes,
  responsive layouts, per-project size persistence, and normal behavior after
  restoring the explorer.

### Help and Verification

- Update the Project Explorer Help Center entry for the new tree and toolbar.
- Add or adapt focused UI regressions for tree expansion, search, context
  actions, toolbar controls, and minimized/restored splitter operation.
- Verify the UI in the existing desktop Playwright harness and by direct
  visual review at standard and narrow workbench widths.

## Explicit Exclusions

- Changes to project file discovery, file/folder RPC contracts, filesystem
  operations, serialization, or project persistence schemas.
- New file operations, file kinds, or changes to current context-menu
  eligibility, collision handling, Trash behavior, or move semantics.
- Redesign of Graph view, the code editor, document renderer, other workbench
  panes, or desktop application navigation outside the explorer.
- Persisting individual folder expansion state across project reopen; the
  default assumption is component-local state only.
- New dependencies, broad Playwright/test-runner changes, or unrelated
  desktop test repairs. Only a narrow harness-startup fix needed to execute
  the scoped UI tests is allowed if the known startup block recurs.
- Release packaging, publication, deployment, distribution, certification, or
  broader platform-support claims.

## Sprint Sequence

### Plan correction (2026-12-27)

The original sequence assigned the V0.28 Project Explorer implementation to
Sprint 159 and integrated acceptance to Sprint 160. The repository used
Sprint 159 for the separately assigned V0.27 runtime correction, which the
Product Owner has now accepted. Keep that V0.27 work distinct; shift V0.28
implementation to Sprint 160 and integrated acceptance to Sprint 161. Product
scope and acceptance expectations are unchanged.

Sprint 158 remains the accepted V0.27 feature closeout; Sprint 159 is the
separately accepted V0.27 runtime correction. Sprint 160 is the V0.28
implementation sprint and Sprint 161 is reserved for integrated V0.28
acceptance and closeout. Keep the V0.27 S158 UI startup result distinct from
all V0.28 runs.

### Sprint 160: Project Explorer Tree, Toolbar, and Splitter

- Build the hierarchical tree and compact toolbar using existing project
  inputs and action events. Preserve the search, menu, keyboard, active-file,
  Graph, collapse, and drag-and-drop contracts above.
- Reproduce the minimized-explorer splitter freeze, correct its root cause in
  the existing workbench panel integration, and preserve layout constraints
  and per-project size behavior.
- Update the desktop Help Center and add focused UI regressions. Exercise
  tree/search/action behavior and both pointer and keyboard splitter
  interaction in minimized and restored states.
- The tree/toolbar work in `ProjectExplorer.vue` and splitter work in
  `App.vue` can proceed as separate implementation tracks; integrated
  verification depends on both.

### Sprint 161: Integrated Desktop UX Acceptance and V0.28 Closeout

#### Plan correction (2026-12-28)

Sprint 160's final UI run reached assertions and reported 78 passed, 6 failed,
and 1 skipped. The six remaining failures have not been causally attributed
to Sprint 160. The earlier S158 Windows UI run never started its tests, so it
is not a complete pre-S160 baseline. Sprint 161 must classify each failure
against the S160 diff before calling it unrelated or changing code. Repair
only a demonstrated S160 regression under a fresh file-specific code gate;
otherwise retain the failure for separate Product Owner disposition. The
S160 run also rewrote two tracked Sprint 112 artifacts, so their state must
be inventoried before any new UI run and they must not be restored without
separate approval.

Depends on Sprint 160.

- If S161 makes no code/test changes, retain S160's verified desktop and UI
  results. If approved changes are made, rerun desktop typecheck, service/RPC
  tests, web build, affected UI tests, and one full UI suite. Record commands,
  working directories, runtime/tool versions, raw outcomes, and whether each
  UI test reached its assertions.
- Start with bounded, serial triage of the six remaining failures:
  `diagram-playback.pw.ts` (AMXD011 status), `help-center.pw.ts` (17 expected
  topics, 18 observed), `html-chart-security.pw.ts` (more than 100 expected
  chart rows, 0 observed), `shell-components.pw.ts` (HTML expected, PDF
  status observed), `v13-language-editor.pw.ts` (CodeMirror focus), and
  `v27-native-api-editor.pw.ts` (signature help absent). Preserve each first
  result and record its causal relationship, or lack of one, to S160.
- Do not modify unrelated diagram, chart, export, language-editor, or
  signature-help behavior. If triage proves a failure is unrelated to S160,
  record it as an attention residual with an owner/disposition recommendation
  instead of widening V0.28 scope.
- If S161 makes no code/test changes, use S160's final full-suite outcome and
  the serial triage as the current evidence; do not repeat the full suite
  merely to seek a different outcome. After any approved code/test correction,
  run the affected tests and one full UI suite for integrated evidence.
- Before any UI command, capture the state of
  `sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
  and
  `sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`.
  The Sprint 160 diagram test rewrote these tracked files. Include those
  potential writes in the Builder's command gate; do not restore or clean
  them without separate explicit approval.
- If the existing Windows Playwright web-server startup block recurs, preserve
  the first failure and make only the narrow startup change needed for these
  tests; rerun the scoped acceptance after that change. Do not represent a
  blocked test run as a pass.
- Directly inspect the explorer at standard and narrow widths, including
  expanded and minimized states, toolbar fit, tree readability, search
  results, and splitter interaction. Keep this visual evidence distinct from
  automated checks; repeat the review only if an approved S161 change affects
  the visible Explorer or workbench.
- Record remaining failures or blocked rows and submit the V0.28 closeout for
  separate Product Owner disposition. No release or platform-readiness claim
  follows.

## Relevant Files and Surfaces

- Planning authority: [V0.27 master plan](plan-openamxV27MasterSprintPlan.md),
  [planning state](state.md), [planning decisions](decisions.md),
  [planning questions](questions.md), and the
  [S158 acceptance record](sprints/0158-v27-integrated-acceptance-closeout/acceptance.md).
- Explorer component and workbench: [ProjectExplorer.vue](../desktop-app/src/mainview/components/ProjectExplorer.vue),
  [App.vue](../desktop-app/src/mainview/App.vue), and
  [app.css](../desktop-app/src/mainview/app.css).
- User-facing help: [help-content.json](../desktop-app/src/mainview/components/help-content.json).
- Existing UI regressions: [project-explorer-workflows.pw.ts](../desktop-app/tests/ui/project-explorer-workflows.pw.ts)
  and [resizable-runtime.pw.ts](../desktop-app/tests/ui/resizable-runtime.pw.ts).
- Existing real-App UI harness: [workflow harness entry](../desktop-app/spikes/sprint042-workflow-harness/src/main.ts),
  [Playwright config](../desktop-app/playwright.config.ts), and
  [desktop package scripts](../desktop-app/package.json).

## Verification

Run commands from `desktop-app`; these are existing package scripts:

- `bun run typecheck`
- `bun run test`
- `bun run build:web`
- `bun run test:ui`

The V0.27 S158 `test:ui` attempt was blocked before Playwright started by the
Windows web-server startup command. Treat it only as historical evidence.
For V0.28, run the UI suite and classify its actual outcome; if the startup
block recurs, apply only the user-approved narrow harness fix and record the
before/after result.

Acceptance cases:

1. On first project load, nested folders and supported files appear in a
   readable tree with folders expanded. Folder toggles expose their expanded
   state accessibly; empty folders remain available for folder actions.
2. The active file remains distinguishable. All existing file kinds remain
   listed, and generated output files retain their external-open behavior.
3. Case-insensitive searches match path substrings in files and folders,
   reveal matching nested paths, and do not change total folder/file counts.
   Clearing search restores the expansion state present before the query.
4. Toolbar actions are discoverable by accessible names/tooltips, fit without
   obscuring search or counts at supported workbench widths, and keep Graph
   view, project commands, and minimize/restore usable in expanded and
   collapsed layouts.
5. File/folder right-click and keyboard context menus retain their existing
   commands, eligibility, focus restoration, and operation outcomes. Eligible
   file moves onto folders still work; invalid file drops remain rejected.
6. With the explorer minimized, move the editor/context splitter by pointer
   and keyboard and verify the editor and preview widths change within their
   existing bounds. Restore the explorer and repeat; verify the explorer
   splitter, preview splitter, responsive layout, and per-project sizing
   continue to work.
7. Direct visual review confirms the tree hierarchy, icons, toolbar spacing,
   focus/selection states, and minimized layout remain legible at standard
   and narrow widths. Record visual review separately from automated results.

## Decisions and Assumptions

- Confirmed: the user's V0.28 request is the feature brief; no separate
  versioned brief file was found.
- Confirmed: tree folders start expanded; search temporarily reveals matches
  and restores prior expansion state when cleared.
- Confirmed: use a compact icon-led toolbar with accessible names/tooltips;
  preserve existing commands and visual placement of the explorer.
- Confirmed: automated UI regression and direct visual review are both
  required; a minimal Playwright harness-startup fix is allowed only if the
  existing blocker recurs and prevents the scoped tests.
- Confirmed: release packaging and release actions are outside this plan.
- Assumption: folder expansion is local to the open explorer and is not a new
  per-project persisted preference. All existing project-level panel sizing
  and explorer-collapsed persistence remain unchanged.
- Assumption: all currently supported desktop platforms retain the same
  behavior; this feature does not add or remove platform targets.

## Further Considerations

- The accepted V0.27 S158 closeout records a Windows Playwright startup block.
  The V0.28 closeout must distinguish that historical result from the new
  test run and must not infer browser acceptance from typecheck or build
  success.
-   The report describes the editor/preview splitter as frozen when the
  explorer is minimized. Sprint 160 must first reproduce it in the real-App
  harness and verify the fix against the observed failure mode rather than
  assume a cause from the current panel configuration.

## Post-V0.28 Follow-Up (2026-12-28)

V0.28 remains closed by Lead Developer direction, with Sprint 161's six
unresolved UI failures retained as attention. This follow-up does not change
the V0.28 acceptance result or S160/S161 evidence.

The Lead Developer requested successor work covering those six residuals
and a newly reported Graph view `RPC request timed out` symptom. Sprint 162
is a read-only test and diagnosis stage; it must verify the actual app build
and identify the failing RPC boundary rather than infer a cause from the
screenshot. The screenshot title says V0.27.0, and the exact build/revision
and a reproducible project are not yet established.

Prepare one or more narrowly scoped repair sprint packs only after Sprint
162 supplies current outcomes, supported causes, candidate files, focused
tests, and any missing reproducer or observability requirements. This is
successor follow-up, not a V0.28 reopening or release-readiness decision.

## Sprint 163 Plan Correction and Scope (2026-12-28)

After the S162 closeout, the Lead Developer clarified that incident-related
files are present in the current project directory, including files not
checked into Git. This changes the next step from requesting an external
project by default to a bounded, local evidence inventory. It does not
establish which files are relevant, that the target build matches the
screenshot, or that the timeout's request boundary is known.

Sprint 163 is a read-only live Graph diagnosis gate. Identify local fixture,
logs, and executable/build provenance; perform at most one live reproduction
only after a separate command/output authorization; otherwise record the
precise blocker. Do not rerun the S162 tests, modify or commit local assets,
or pre-scope a repair from unsupported causes. The Lead Developer owns the
six S161/S162 residual dispositions; they remain unresolved until that owner
makes individual decisions. V0.28 and the earlier S160/S161/S162 results
remain closed and unchanged.
