# Sprint 145 Acceptance Criteria

Sprint 145 is complete when the approved graph candidate is integrated into
the desktop workbench, required graph navigation/state and explorer behavior
have focused UI evidence, and all gates/residuals are honestly recorded for
Sprint 146. This sprint does not close V0.25 or authorize release activity.

## Entry, Authority, and Residuals

- S144 is accepted at its recorded scope with residuals: the desktop
  RPC-contract command fails before graph assertions, and Vite/Electrobun
  bundle qualification plus actual keyboard/accessibility behavior were not
  run.
- Candidate `@vue-flow/core@1.48.2` remains the retained baseline only.
  Separate exact authorization covers package/lockfile changes, installation,
  bundle/UI checks, output roots, and network/cache policy.
- If the retained candidate fails bundle or required interaction
  qualification, stop and request a new library decision. No alternate is
  selected without that decision.
- Initial worktree/tool/host state, test scope, output/cache state, and
  authorized changes are recorded. S144 evidence and user changes are
  preserved.

## Workbench Navigation and Layout

- The graph toggle is immediately to the left of Project Files, has an
  accessible name and active state, and is available for an open project.
- Activating Graph View replaces both the document editor and active-document
  context/preview panes. The Project Explorer remains present and usable.
- The explorer can be minimized and restored through an accessible control.
  Its toggle and Project Files control remain reachable when minimized.
- Explorer collapsed/expanded state persists per project in workbench/session
  state and does not leak to another project or enter `.openamx/project.json`
  graph positions.
- Returning to document mode without selecting a node restores the previous
  active document without discarding unsaved edits.

## Graph Rendering, Navigation, and State

- Graph nodes/edges come from the S144 typed graph RPC/state contract. File
  and endpoint types, relationship directions/labels, snippets, and issues
  are represented without changing service semantics.
- A deterministic project-path/folder layout is used for nodes without saved
  positions. No layout dependency is added for this initial layout.
- Entering graph mode centers the active document node; with no active
  document, the graph fits the available view.
- Dragged node positions and viewport pan/zoom save through the revision-aware
  graph-state RPC. Re-entry and project restore recover that state within
  S144's 10,000-position, +/-1,000,000 coordinate/offset, 0.1-4 zoom, and
  2 MiB section bounds.
- New nodes receive deterministic initial positions. Missing/stale saved
  nodes do not appear as phantom nodes.
- Editable AMX/CSV/JSON/CSS file nodes open via the existing document
  activation flow and exit graph mode. Existing unsaved-change/conflict
  handling remains active.
- Generated HTML/PDF/DOCX nodes use the existing external-open behavior and
  leave graph mode active. Endpoint nodes do not navigate.

## Accessibility, Status, and Documentation

- The graph region and nodes have meaningful accessible names and visible
  focus. The qualified candidate's keyboard/ARIA affordances are directly
  verified; Enter/Space on a focused editable file node matches pointer
  activation.
- Loading, empty, graph issue, RPC failure, state persistence conflict/error,
  and rendering/dependency failure are distinct and announced accessibly.
- Narrow and wide workbench layouts keep graph controls and explorer
  minimization usable without page overflow or clipped critical content.
- The Help Center explains how to open Graph View, activate document nodes,
  and minimize/restore the explorer.

## Verification and Handoff

- Focused graph UI and explorer/resizable regression Playwright tests pass,
  S144 graph/configuration tests pass, and desktop typecheck passes; any
  failure or unavailable gate is explicitly classified.
- The exact candidate passes authorized Vite/Electrobun bundle and
  interaction qualification or remains a blocking/unresolved residual with
  a Product Owner decision requested.
- The known S144 aggregate RPC-contract failure is preserved as a failure;
  S145 does not claim its graph assertions passed unless direct evidence
  reaches them.
- Builder evidence records exact commands/CWDs, host/tool versions,
  dependency and output provenance, first failures/retries, and results for
  every criterion. S146 entry conditions and residual owners are explicit.
- Builder recommendation and Product Owner disposition remain separate.
  No release, publication, deployment, distribution, certification, or
  unsupported platform claim follows.
