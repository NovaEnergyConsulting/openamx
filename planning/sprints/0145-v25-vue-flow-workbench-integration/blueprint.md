# Sprint 145 Blueprint: V0.25 Vue Flow Workbench Integration

## Approach

1. Reconcile this packet with the V25 master plan and S144 accepted evidence.
   Record branch/commit/worktree and obtain exact Product Owner authorization
   for implementation, dependency/lockfile changes, tests/builds, output
   roots, and network/cache behavior.
2. Resolve the S145 dependency entry gate before UI integration. The retained
   candidate is `@vue-flow/core@1.48.2`; S144 did not prove Vite/Electrobun
   bundle compatibility or actual keyboard/accessibility behavior. If
   authorized checks fail, stop for a new library decision; do not substitute
   `@xyflow/vue` or another package silently.
3. Keep the S144 `ProjectGraph`, graph-state RPCs, file/endpoint identities,
   issue model, and persistence bounds as inputs. Direct graph-service tests
   remain authoritative for S144 behavior. Carry the RPC-contract runner's
   earlier V0.12 editor failure without changing unrelated code.
4. Add a Graph View component driven by `getProjectGraph`. Map typed service
   nodes/edges into the selected candidate's Vue node/edge types without
   weakening the shared DTO types. Render labels, snippets, endpoint kinds,
   issues, and explicit loading/empty/error states.
5. Add the Graph View toggle immediately before Project Files. In graph mode,
   replace both document panes and keep the Project Explorer visible. Ensure
   the toggle and Project Files control remain reachable when the explorer is
   minimized.
6. Implement deterministic folder/path-grouped positions for nodes without
   saved positions. Restore saved state; center the active document on graph
   entry or fit the graph when there is no active document. Persist pan/zoom
   and user-dragged positions through the S144 revision-aware graph-state
   RPCs, respecting S144 bounds and surfacing conflicts/failures.
7. Route editable node activation through the existing document navigation
   flow and unsaved-change handling. Route generated output activation
   through the existing native “Open externally” operation without exiting
   graph mode. Endpoint nodes are non-navigable.
8. Extend per-project recent/workbench/session state to persist explorer
   collapsed/expanded behavior separately from graph state. Preserve existing
   panel widths and project restore semantics.
9. Update the desktop Help Center and add focused Playwright coverage for
   graph entry/exit, selection/navigation, saved view restoration, explorer
   minimization, keyboard activation, and generated-output behavior.
10. Run authorized focused tests, typecheck, and the approved bundle/UI
    qualification. Record each gate as `PASS`, `FAIL`, `BLOCKED`, or
    `NOT RUN`; keep browser-harness evidence distinct from native/installed
    app claims. Confirm S146 entry criteria.

## Dependencies and Work Slices

- Candidate dependency qualification gates UI implementation and package
  adoption. It is a required early task, not a passed S144 prerequisite.
- The Graph View component and workbench pane switch depend on the accepted
  graph DTO/RPC from S144.
- Graph-state restore/persistence UI depends on the accepted state RPC and
  bounds; viewport and drag writes must respect revision checks.
- Explorer minimization depends on session/recent-state extension, but can
  proceed in parallel with Graph View after the workbench panel contract is
  agreed.
- The Help Center update is part of the user-visible view integration;
  S146 verifies final content and navigation.
- S146 depends on integrated S145 UI and owns cross-surface acceptance and
  V0.25 closeout.

## Source Owners and Test Homes

- `desktop-app/src/mainview/App.vue` - graph toggle, mode state, panel
  composition, active-document centering, and navigation.
- `desktop-app/src/mainview/components/ProjectExplorer.vue` - graph and
  Project Files controls, explorer minimized presentation, and node/explorer
  activation consistency.
- New `desktop-app/src/mainview/components/ProjectGraphView.vue` - proposed
  component for the Vue Flow canvas, graph display states, layout, and
  keyboard activation.
- `desktop-app/src/shared/rpc.ts` - existing S144 graph/state DTOs and
  workbench/recent-project session types.
- `desktop-app/src/bun/desktopService.ts` - existing graph RPCs and recent
  project session state operations.
- `desktop-app/src/mainview/components/help-content.json` - desktop Help
  Center content.
- Proposed `desktop-app/tests/ui/document-graph-view.pw.ts` - Graph View UI
  acceptance home, using the existing workflow harness conventions.
- Existing regression homes:
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`,
  `desktop-app/tests/ui/project-explorer-paths.pw.ts`,
  `desktop-app/tests/ui/resizable-runtime.pw.ts`, and
  `desktop-app/tests/ui/workbench-comfort.pw.ts`.

## Preservation and Stop Conditions

- Preserve unrelated worktree changes, S144 evidence, current `dist`, package
  lockfiles, Hutch/Vite caches, and prior sprint artifacts. Use only
  authorized output roots.
- Stop if the retained Vue Flow candidate cannot bundle or meet required
  keyboard/ARIA behavior, graph state conflicts cannot be surfaced safely,
  node activation bypasses unsaved-change handling, or explorer collapse
  state leaks across projects.
- Stop on unexplained writes, unauthorized network/cache activity, or a
  request to silently switch graph libraries. Preserve evidence and request
  disposition.
- No release, publication, deployment, distribution, certification, or
  platform-wide support claim follows from S145.
