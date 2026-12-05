# Sprint 145 Verification Plan

## Status and Authorization

Architect-prepared candidate. Obtain separate exact Product Owner
authorization before source edits, dependency or lockfile changes, package
installation, UI tests/builds, network/cache-affecting actions, output
destinations, and closeout. No test or build is authorized by this packet.

## S144 Entry Baseline and Residuals

- S144 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Its focused graph,
  configuration, and workflow tests pass 14/0 with 69 assertions; desktop
  typecheck passes.
- `bun run tests/rpc-contract-check.ts` fails at the earlier V0.12 editor
  assertion (`Expected Number, got Status`) before reaching graph assertions.
  Preserve that result and do not infer graph assertions passed from the
  command. Do not fix unrelated editor behavior in S145.
- `@vue-flow/core@1.48.2` is the retained candidate, but actual Vite/
  Electrobun bundle qualification and keyboard/accessibility behavior remain
  NOT RUN. The repository is archived. Obtain separate exact authorization
  for package/lockfile changes and bundle/UI checks. Do not silently switch
  to `@xyflow/vue`.

## Baseline and Preservation

- Record branch/commit and
  `git status --short --untracked-files=all` before write-capable commands.
- Record Bun, Node, Vue/Vite, candidate package version, OS, architecture, and
  Playwright/browser version.
- Preserve existing `desktop-app/dist`, generated runtime/resources, package
  lockfiles, Hutch/Vite caches, user changes, and all S144 evidence. Do not
  clean caches or overwrite outputs without exact authorization.
- Record the authorization scope, output roots, and actual network/cache
  behavior. Preserve first failures and every retry chronologically.

## Dependency and Bundle Qualification

Before adopting the retained candidate, and only after dependency-change
authorization:

1. Record the exact package/version and current manifest/lockfile baseline.
2. Install/update only through the approved package-manager workflow after
   the dependency manifest change is authorized.
3. Run `bun run typecheck` and `bun run build:web` from `desktop-app/` to
   exercise Vue types and the actual Vite/Electrobun preparation/bundle path.
4. Preserve Hutch/Vite outputs and caches; document all generated paths and
   any warnings/failures. This is bundle qualification, not release packaging
   or platform certification.
5. Exercise the exact candidate's keyboard/ARIA support in the UI harness.
   If bundle or required interaction checks fail, stop and request a new
   Product Owner library decision. Do not substitute a package automatically.

## Focused Desktop Verification

The proposed graph UI test does not exist yet. After authorization and
implementation, run from `desktop-app/`:

```powershell
bun run test:ui -- tests/ui/document-graph-view.pw.ts tests/ui/project-explorer-workflows.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/resizable-runtime.pw.ts tests/ui/workbench-comfort.pw.ts
bun test src/bun/projectGraph.test.ts src/bun/configuration.test.ts src/bun/desktopWorkflow.test.ts
bun run typecheck
```

The Playwright configuration uses the desktop Vite workflow harness and
Chromium. Record that scope explicitly; a harness pass is not native
Electrobun or installed-app evidence.

Run `bun run tests/rpc-contract-check.ts` only as separately authorized and
report its known earlier assertion failure exactly. It is not a pass unless
the graph assertions are reached. Prefer the focused graph contract tests
and Playwright RPC harness for direct S145 evidence; do not alter the
unrelated V0.12 assertion merely to obtain a green aggregate command.

## Required UI Scenarios

- Graph button appears immediately left of Project Files, reports its
  selected state accessibly, and is unavailable without an open project.
- With an active document, entering graph mode centers its node. With no
  active document, the graph fits the available view.
- Graph mode replaces both editor and context/preview panes while preserving
  the explorer. Graph toggle and Project Files remain reachable when the
  explorer is minimized.
- Editable document click/Enter/Space opens it and exits graph mode through
  existing unsaved-change handling. Generated-output activation invokes the
  existing external-open behavior and leaves graph mode active. Endpoint
  activation does nothing navigational.
- Dragged positions and pan/zoom restore after graph-mode exit/re-entry and
  project restore. Active-node centering does not reset saved node positions.
  New nodes use deterministic path/folder grouping.
- Explorer collapsed/expanded state persists per project and is independent
  of graph positions and other projects' settings. Existing explorer width
  and resize behavior remain intact.
- Loading, empty graph, graph issue, RPC failure, state conflict/save
  failure, and dependency/render failure remain distinguishable and
  accessible.
- Verify keyboard/ARIA labels, visible focus, and candidate keyboard
  affordances at minimum. Test focused Enter/Space document activation.
- Exercise narrow and wide workbench layouts, recommended initial viewport
  sizes 820x720, 1024x720, and 1440x900, with no page overflow or clipped
  graph controls. Capture exact sizes and results.
- Verify the Help Center explains graph entry, navigation, and explorer
  minimization without making unsupported platform claims.

## Evidence and Stop Rules

- Mark every criterion `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN` with direct
  test/artifact evidence, host/tool scope, and residual owner.
- Preserve the S144 RPC-contract failure and bundle qualification history;
  do not retroactively upgrade either item.
- Stop for candidate incompatibility, unauthorized package/network/cache
  action, lost graph state, silent revision conflict, focus/accessibility
  failure, bypassed unsaved-change handling, project-state leakage, or
  unexplained writes.
- No outer/installed desktop, non-Windows, release, or certification claim
  follows from Playwright or a web bundle.
