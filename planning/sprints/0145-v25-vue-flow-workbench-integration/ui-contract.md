# Sprint 145 UI Contract: Project Graph Workbench

## Status

This contract applies the confirmed V0.25 master-plan decisions and
Sprint 145-specific Product Owner choices. It is a planning document, not
implementation evidence. The graph service/DTO/state contracts remain owned
by S144.

## Navigation and Pane Composition

- Show a graph-view toggle immediately to the left of the existing Project
  Files control in the Project Explorer header. Give it a visible or
  screen-reader-accessible name such as “Graph view”; expose its active state
  with `aria-pressed` or an equivalent semantic state.
- The toggle switches between normal document mode and graph mode. Returning
  to document mode without selecting a graph node preserves the current
  active document and its existing unsaved-buffer state.
- In graph mode, replace both the editor pane (including document tabs and
  editor controls) and active-document context/preview pane with one Graph
  View surface. Keep the Project Explorer, graph toggle, and Project Files
  actions available.
- The explorer minimization control remains available in a compact rail or
  equivalent VS Code-like collapsed presentation. Collapsing the explorer
  must not hide the graph toggle or Project Files affordance.
- Use the existing per-project recent/workbench/session state mechanism for
  explorer collapsed state. Extend that state explicitly; do not place it in
  persisted graph node positions or the `.openamx/project.json` graph object.

## Graph Entry and Layout

- On graph entry with an active document, retain its file node and center the
  viewport on it without changing saved node positions.
- On graph entry with no active document, fit the graph in the available
  graph viewport.
- Use deterministic project-path/folder grouping for initial positions when
  a node has no saved position. Do not add a layout package for this rule.
- Restore persisted positions and viewport via `getProjectGraphState`, then
  apply the active-node centering/no-active fit rule for the current entry.
- Persist user-moved node positions and viewport pan/zoom via
  `setProjectGraphState` using its expected revision. Debounce continuous
  drag/zoom updates, serialize writes, and surface revision conflicts or save
  failures explicitly. Do not silently discard graph-state updates.
- Keep S144 bounds: 10,000 positions maximum, coordinates/offsets within
  +/-1,000,000, zoom 0.1 through 4, and graph section maximum 2 MiB.
- New nodes with no saved position use the deterministic initial layout.
  Stale saved positions must not create phantom graph nodes; pruning stale
  positions is an implementation choice only if revision-safe and bounded.

## Node Activation

- Pointer click and Enter/Space on a focused editable file node share the
  existing document activation workflow. Selecting an AMX, CSV, JSON, or CSS
  file opens it and exits graph mode.
- Preserve existing unsaved-change and conflict handling; do not bypass the
  normal save/discard/cancel flow.
- Selecting a listed generated HTML/PDF/DOCX node uses the existing
  Project Explorer “Open externally” behavior and leaves graph mode active.
- Endpoint nodes are informational and do not navigate or invoke external
  actions.
- Selecting a file via the explorer while graph mode is active follows the
  same editable-vs-generated behavior as graph-node activation.

## Accessibility and Feedback

- Use the retained graph candidate's keyboard/ARIA support only after its
  behavior is directly validated. Provide a named graph region, meaningful
  accessible node labels, visible focus, and status/error announcements.
- Enter/Space on a focused editable document node activates the same action
  as clicking it. Do not claim a custom arrow-key traversal model; rely on
  the selected candidate's documented/supported focus behavior.
- Loading, empty project, graph issues, graph request failure, graph-state
  load/save failure, and dependency/render failure are distinguishable.
  Failures are visible and actionable; they are not rendered as an empty
  graph.
- Graph issues from S144 remain visible with their safe path and message.
  Provide a route to open the affected editable file where possible, without
  navigating for endpoint nodes.

## Dependency Gate

- Candidate retained by Product Owner: `@vue-flow/core@1.48.2`. Its source
  repository is archived; S144 did not install it or run a Vite/Electrobun
  bundle check.
- Obtain separate authorization for dependency/lockfile changes and
  write-capable bundle/UI checks before integration. Verify the exact
  installed candidate in the actual desktop bundle and keyboard/ARIA flows.
- Do not silently replace it with `@xyflow/vue` or any other library. If
  qualification fails, stop and request a new Product Owner decision with a
  bounded alternative and evidence.
