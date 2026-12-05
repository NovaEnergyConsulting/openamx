# Sprint 144 Requirements: V0.25 Project Graph Foundation

## Document Status

Architect-prepared planning packet. Sprint 143 is ACCEPTED/CLOSED at its
recorded scope. Sprint 144 is the first V0.25 sprint. This packet defines
planning and acceptance boundaries only; it does not authorize implementation,
dependency installation, verification, builds, network access, or release
activity. Obtain separate exact Product Owner authorization before those
actions.

## Goal

Establish the typed project-graph contract, bounded static discovery and
diagnostics, graph settings persistence, and focused service/RPC/configuration
evidence required by Sprint 145's Vue Flow workbench integration.

## Authority and Inputs

- V0.25 scope and sequence: [`plan-openamxV25MasterSprintPlan.md`](../../plan-openamxV25MasterSprintPlan.md).
- Authoritative feature brief: [`features-V25.md`](../../ideas/features-V25.md).
- Accepted Sprint 143 baseline and retained limitations:
  [`state.md`](../../state.md), [`decisions.md`](../../decisions.md), and
  [Sprint 143 acceptance](../0143-v23-integrated-acceptance-closeout/acceptance.md).
- Current planning state is not `planning/STATUS.json`, which the V25 plan
  records as stale at Sprint 134. Do not update it or use it for numbering.

## Confirmed Product Requirements

- Provide one desktop-only project graph view. No AMX language/runtime,
  CLI, VS Code extension, or language-spec changes are in scope.
- Include every project file returned by the existing project-file listing.
  Keep the existing hidden/ignored-path, symlink, containment, and file/folder
  bounds.
- AMX file nodes show the first H1 title and an opening-text snippet. The
  Product Owner confirmed a 240 Unicode-code-point source cap; append `...`
  only when the snippet is truncated. Other readable project files may show a
  safe text snippet. Generated/binary files show filename and kind only.
- Use directed, labeled relationships: importer to imported module; resolved
  project data source to consuming AMX document; AMX document to output/export
  endpoint when no concrete file target exists.
- Per-run, external/private, unresolved, and targetless input/output
  relationships use labeled endpoint nodes. The Product Owner confirmed that
  only a validated project-scope input mapping may connect to a listed project
  file node; local/private and per-run mappings remain endpoints even if their
  path happens to be inside the project. Do not expose their absolute paths.
- Use current text for open tabs and disk text for unopened files. Do not
  evaluate documents, execute TypeScript blocks, or load mapped data contents
  to discover graph relationships.
- Malformed documents and unresolved/cyclic imports retain their file nodes,
  omit affected import edges, and surface a path-specific issue without
  blocking other graph content.
- Preserve graph node positions and viewport pan/zoom in a validated `graph`
  section of `.openamx/project.json`; preserve `inputs` and `report` settings,
  strict unknown-field rejection, revision checks, and atomic writes.
- Keep graph settings separate from explorer sizing/collapse state, which
  follows existing project workbench/session settings.
- Sprint 144 qualifies Vue Flow before adoption. If it fails qualification,
  stop and return an alternative for Product Owner approval; do not silently
  substitute a library.
- No release packaging, version publication, deployment, distribution,
  certification, or platform-wide support claim is authorized.

## Sprint 144 Scope

- Define extensible node, edge, endpoint, issue, and RPC contracts.
- Implement bounded, static-only graph discovery over listed project files,
  including imports/exports, mapped inputs, output endpoints, open-buffer
  overlays, and isolated per-document failures.
- Reuse `analyzeEditorModules` and existing input/output schema helpers where
  suitable; do not overload `listProjectFiles`.
- Extend project configuration validation and persistence for graph layout and
  view state without changing existing settings.
- Qualify the Vue Flow candidate in parallel with graph-model/service work.
- Add focused graph-service/RPC and configuration tests. UI integration and
  Playwright graph navigation are Sprint 145 work.

## Confirmed Bounds and Limit Behavior

- Reuse the current project listing bounds of 5,000 files and 5,000 folders.
  A project-wide inventory overflow fails the graph request with an explicit
  limit error; it must not return a silently truncated graph.
- Reuse the current editor module-analysis bound of 101 reachable modules.
  A per-document module-analysis limit is a path-specific issue; other
  documents remain available.
- Keep project-wide limit errors distinct from malformed-document diagnostics.
- Existing text limits are 2,000,000 characters for ordinary documents and
  20,000,000 for CSV/JSON. Graph discovery must not read entire generated or
  binary files merely to produce their filename/kind node.

## Explicit Exclusions

- Sprint 145 Vue Flow workbench, explorer minimization, graph controls,
  active-node centering, and node-click navigation.
- Help Center content changes (planned for the UI integration/acceptance
  sequence), language-spec addenda, or numbered AMX examples.
- Running/evaluating AMX, resolving external data contents, reading outside
  the project root, or following symlinks.
- Fixing V0.23/V0.22 residuals, changing `planning/STATUS.json`, or claiming
  V0.24 had an accepted sprint or release.
- Release, publication, deployment, distribution, certification, or
  unsupported host/platform claims.

## Entry and Exit Boundaries

- Entry: the V0.23 Sprint 143 closeout is the accepted numbering baseline.
  It does not imply V0.25 implementation authorization.
- Exit: graph DTO/RPC and settings contracts are documented and tested;
  discovery and limit/error behavior have focused evidence; Vue Flow
  qualification and any remaining blockers are recorded; Sprint 145 entry
  criteria are explicit.
- Builder evidence and recommendation remain separate from Product Owner
  disposition. Sprint 144 completion does not close V0.25.
