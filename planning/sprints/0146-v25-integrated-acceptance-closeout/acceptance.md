# Sprint 146 Acceptance Criteria

Sprint 146 is complete when integrated V0.25 behavior has direct evidence
across the authorized graph-service, settings, desktop UI, documentation,
and build surfaces; all checks are classified honestly; inherited residuals
are preserved or explicitly proposed for disposition; and the Builder
submits a closeout recommendation for separate Product Owner disposition.
This sprint does not authorize or certify a release.

## Entry, Authority, and Preservation

- S144 and S145 dispositions are accepted at their recorded scope.
  S144's graph RPC-contract runner failure and S145's platform/native
  limitations are preserved.
- Separate exact S146 authorization specifies baseline, dirty-worktree
  handling, command/surface matrix, output roots, build policy,
  network/cache policy, source-fix policy, retry/stop rules, and closeout
  process.
- Initial branch, commit, full worktree status, toolchain, host, architecture,
  dependency/output/cache state, and authorized write destinations are
  recorded.
- Existing user changes, `dist`, generated resources, lockfiles, test
  outputs, caches, S144/S145 evidence, and earlier sprint artifacts remain
  preserved.
- No release, version bump, publication, deployment, distribution, or
  platform-certification authority is inferred.

## Graph Discovery and Relationship Contract

- Every currently listed project file kind appears as a graph file node with
  correct title/snippet or filename/kind fallback.
- AMX titles and 240-code-point snippets match the accepted S144 contract;
  ellipses, path scrubbing, and snippet bounds are correct.
- Directed import, data-input, data-output, and export relationships use
  their accepted labels/endpoints. Project mapping edges and local/private/
  per-run endpoint behavior preserve path privacy.
- Open-buffer text takes precedence only for open tabs; unopened files use
  disk text.
- Malformed, unreadable, missing, unresolved, or cyclic imports retain file
  nodes, omit affected edges, and report safe path-specific issues without
  blocking unrelated graph content.
- Project file/folder overflow fails explicitly; per-document 101-module
  overflow remains local. Symlink, ignored/dot-file, containment, text, and
  response bounds remain enforced.
- No graph operation evaluates AMX, executes TypeScript, loads mapped data,
  or returns full document bodies/absolute private paths.

## Persistence and Desktop Integration

- Saved node positions and viewport survive graph-mode exit/re-entry and
  project restore within the accepted 10,000-position, +/-1,000,000
  coordinate/offset, zoom 0.1-4, and 2 MiB graph-section bounds.
- Graph state updates preserve existing project `inputs` and `report`
  settings and retain revision-check/atomic-write behavior.
- Explorer collapsed/expanded state persists per project in workbench/session
  state, remains separate from graph state, and does not leak across projects.
- New nodes use deterministic path/folder grouping; active-document entry
  centers the node; no-active-document entry fits the graph.
- Graph mode replaces both document panes and leaves the explorer available.
  Graph and Project Files controls remain accessible in the minimized state.
- Editable document activation uses existing unsaved-change/conflict
  handling and returns to document view. Generated outputs open externally
  and leave graph mode active. Endpoint nodes do not navigate.

## Accessibility, Help, and Responsive Behavior

- Graph region/nodes have accessible names and visible focus. The selected
  candidate's keyboard/ARIA affordances are directly exercised; Enter/Space
  activates a focused editable file node as pointer activation does.
- Loading, empty, issue, RPC failure, graph-state failure/conflict, and
  rendering/dependency failure are distinct and announced appropriately.
- Help Center accurately explains graph entry, document activation, generated
  output behavior, and explorer minimization.
- UI controls remain usable without page overflow at 820x720, 1024x720, and
  1440x900 in the recorded browser harness.

## Verification and Residual Disposition

- Focused graph/configuration/workflow/session tests, desktop typecheck,
  authorized web build, and relevant Playwright suite pass, or each
  unavailable/failed gate is explicitly classified and dispositioned.
- The S144 broad RPC-contract command failure is recorded as a failure if
  re-run; no graph-contract pass is inferred from assertions it does not
  reach.
- S145 bundle/keyboard evidence remains scoped to its exact Windows
  Vite/Chromium environment. The Vue Flow archive status remains a watch-item.
- Native/installed-app behavior, release packaging, non-Windows targets, and
  platform certification remain NOT RUN unless directly and separately
  authorized.
- Builder evidence preserves exact commands, working directories, versions,
  raw first failures and retries, output provenance, matrix results, and
  residual owners. Builder recommendation and Product Owner disposition are
  recorded separately.
