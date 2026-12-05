# Sprint 145 Requirements: V0.25 Vue Flow Workbench Integration

## Document Status

Architect-prepared planning packet. Sprint 144 is ACCEPTED/CLOSED WITH
RECORDED RESIDUALS at its documented scope. This packet authorizes planning
only; obtain separate exact Product Owner authorization before UI/source
changes, dependency installation or changes, verification/builds,
network/cache actions, or disposition.

## Goal

Integrate the accepted S144 graph service and persisted graph state into the
desktop workbench as an accessible graph view. Preserve existing document
workflows, project explorer functionality, and per-project session behavior.
Leave integrated V0.25 acceptance and closeout to Sprint 146.

## Authority and Inputs

- V0.25 scope and sequence:
  [`plan-openamxV25MasterSprintPlan.md`](../../plan-openamxV25MasterSprintPlan.md).
- Authoritative feature brief: [`features-V25.md`](../../ideas/features-V25.md).
- S144 accepted implementation and retained residuals:
  [Builder evidence](../0144-v25-project-graph-foundation/builder-evidence.md),
  [`state.md`](../../state.md), and [`decisions.md`](../../decisions.md).
- Existing graph DTOs/RPCs, strict graph-state persistence, and focused
  service/configuration tests are S144-owned interfaces. Do not duplicate
  graph discovery or change those contracts without an explicit decision.

## Confirmed Product Requirements

- Add a graph-view button immediately to the left of the existing Project
  Files control. It is available for an open project.
- Graph mode replaces both the document editor and active-document
  context/preview panes. The Project Explorer remains available and can be
  minimized.
- Entering graph mode centers the active document node. If no document is
  active, fit the project graph. Clicking or keyboard-activating an editable
  file node activates that document and returns to the normal document view.
- Generated HTML/PDF/DOCX nodes use the existing Project Explorer
  “Open externally” behavior and leave graph mode active. Endpoint nodes are
  not navigable.
- Restore saved node positions and viewport state from the S144 graph-state
  RPCs. Use deterministic project-path/folder grouping for nodes without
  saved positions; do not add a layout dependency for this initial layout.
- Provide loading, empty, and explicit error/issue states. Do not present an
  RPC failure or graph-limit failure as an empty successful graph.
- Use the selected graph library's keyboard/ARIA affordances and accessible
  names/focus indicators. Enter/Space activates a focused editable document
  node, matching pointer activation.
- Persist explorer collapsed/expanded state per project using existing
  workbench/session state, not the `.openamx/project.json` graph section.
- Update desktop Help Center guidance for the new view and its navigation.
- No AMX language/runtime, CLI, VS Code extension, language-specification, or
  numbered-example changes.

## S144 Entry Conditions and Residuals

- S144 is accepted at its documented scope. Its focused graph/configuration/
  workflow suite (14/0, 69 assertions) and desktop typecheck passed.
- The desktop RPC-contract runner remains failed at the earlier V0.12 editor
  assertion (`Expected Number, got Status`), before its graph assertions.
  Carry this residual; do not change unrelated editor behavior. Direct graph
  service/RPC coverage remains the evidence for S144 graph behavior.
- `@vue-flow/core@1.48.2` remains the Product Owner-retained candidate, but
  its repository is archived and Vite/Electrobun bundle qualification and
  actual keyboard/accessibility behavior were NOT RUN. The package was not
  installed or added in S144.
- Before candidate adoption, obtain separate exact authorization for
  dependency manifest/lockfile changes, any package installation, and the
  bundle/UI checks. Do not substitute `@xyflow/vue` or another library without
  a new Product Owner decision. If the retained candidate fails a required
  gate, stop and request that decision.
- S144 graph persistence bounds remain normative: at most 10,000 saved node
  positions; coordinates and viewport offsets within +/-1,000,000; zoom
  0.1-4; and a graph settings section no larger than 2 MiB.

## Sprint 145 Scope

- Qualify the retained rendering candidate at the actual desktop bundle/UI
  boundary after authorization; integrate only after qualification passes.
- Add the graph toggle and Graph View component, typed service data, edge
  labels, deterministic initial layout, saved positions/viewport, and
  loading/empty/error states.
- Implement active-document centering, no-active-document fit, file-node
  activation, and generated-output external opening.
- Replace both document panes while graph mode is active; retain and minimize
  the explorer. Persist explorer collapse state per project using the
  existing workbench/session state store.
- Add the Help Center topic/content and focused Playwright coverage for graph
  navigation/state and explorer behavior.

## Explicit Exclusions

- Reworking the S144 graph DTO, graph discovery, parsing, mapping semantics,
  configuration schema, or retained residual disposition.
- Resolving the earlier V0.12 RPC-contract assertion unless separately
  authorized as a narrowly scoped task. Do not broaden S145 into unrelated
  editor fixes.
- Selecting an alternate graph package without Product Owner approval.
- Release packaging, version publication, deployment, distribution,
  certification, or claims beyond directly verified hosts/platforms.
- Sprint 146 integrated acceptance/closeout.
