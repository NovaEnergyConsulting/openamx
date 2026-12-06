# OpenAMX V0.25 Master Sprint Plan

## Problem and Proposed Approach

V0.25 adds one desktop-app feature: a project graph showing documents and their import, export, data-input, and data-output relationships. The graph replaces the existing editor and active-document context/preview panes while active. The Project Explorer remains available and becomes minimizable. Use Vue Flow for rendering, a typed graph contract for extensibility, and bounded static analysis for discovery.

The authoritative feature brief is [planning/ideas/features-V25.md](ideas/features-V25.md). The latest planned and accepted baseline is V0.23 Sprint 143, accepted/closed on 2026-12-02, as recorded in [planning/state.md](state.md) and [planning/decisions.md](decisions.md). The sprint directory sequence ends at 0143, so V0.25 starts at Sprint 144.

The Product Owner confirms V0.24 was a quick fix and feature addition without a master plan or sprint sequence, and explicitly authorizes proceeding from the V0.23 plan at Sprint 144. The existence of `docs/language-spec-v0.24.md` and desktop package version 0.24.0 does not establish a V0.24 sprint closeout or release. `planning/STATUS.json` is stale at Sprint 134; this plan uses the accepted state and sprint records for numbering and does not update that file. No V0.24 acceptance or release claim is made.

## Confirmed Product Decisions

- **Version scope:** One desktop-app graph view. No AMX language semantics, CLI, or VS Code extension changes.
- **Nodes:** Include only listed project files; do not create graph nodes for export/output declarations or duplicate input-mapping placeholders. An existing listed CSV/JSON file used by an AMX input is shown once as its ordinary file node. AMX nodes show the first H1 title and a snippet of the opening text truncated with an ellipsis. Other readable files show their filename and a safe text snippet; generated or binary files show filename and kind only.
- **Edges:** Use directed, labeled file-to-file relationships only. Imports flow from importer to imported module. Data inputs flow from a validated project-mapped CSV/JSON file to the consuming AMX document. Exported values and types are implicit in file-to-file import edges; do not create per-export nodes or edges. Omit output-only and endpoint-only relationships for private, per-run, local, missing, invalid, outside-root, or otherwise unlisted inputs/outputs. Never expose their paths.
- **Freshness and failures:** Use current text for open tabs and disk text for unopened project files. A malformed document or unresolved/cyclic import does not remove its file node or block the whole graph; omit affected edges and surface the affected path and issue.
- **Navigation:** Entering graph mode centers on the active document; when none is active, fit the project graph. Clicking a document node activates it and returns to the normal document view.
- **Workbench layout:** Graph mode replaces both the editor and context/preview panes. The explorer remains available. Place a graph button immediately to the left of the existing Project Files control and make the explorer minimizable in a VS Code-like way.
- **Persistence:** Persist graph layout and view state per project in a validated `graph` section of `.openamx/project.json`. Preserve existing input and report settings and use the existing revision-checked atomic write path. Explorer size/collapse state follows existing per-project workbench/session settings, not graph node data.
- **Release authority:** This plan covers implementation, documentation, and verification only. It does not authorize release packaging, version publication, deployment, distribution, certification, or platform-wide support claims.

## Product Owner Amendment (2026-12-06)

For the still-pending Sprint 146 acceptance, the Product Owner confirmed a
strict file-only graph: only listed project files are nodes; imports and
validated project-mapped CSV/JSON inputs remain as file-to-file edges; an
input data file is represented once by its ordinary project-file node, with
its project-relative path; export declarations are implicit in import edges;
all duplicate input-mapping placeholders and endpoint-only output/export
nodes/edges are omitted. Outside-root, local, private, per-run, missing, or
invalid mappings do not produce external file nodes or disclose paths. This
supersedes the earlier endpoint representation prospectively for the
amended S146 contract. S144/S145 historical packets and Builder evidence
remain unchanged.

## Recommended Architecture

- Add typed file-node/file-edge DTOs and a separate `getProjectGraph` RPC rather than overloading `listProjectFiles`; keep file enumeration and graph analysis concerns separate. The amended S146 contract permits only file nodes and file-to-file import/data-input edges.
- Build graph data in the Bun desktop service using bounded project-file discovery and static language analysis. Reuse `analyzeEditorModules` for AMX imports, exports, and type information, and existing declared-input/output schema helpers where suitable. Inspect mapped-input configuration without evaluating documents or loading data. Use open-tab overlays for unsaved text.
- Keep the graph model typed and deterministic while enforcing the current file-only node invariant. Use project-path grouping when no saved positions exist. Persist file-node positions and viewport pan/zoom. Ignore stale saved positions for nodes no longer present; they must not create phantom nodes.
- Qualify Vue Flow's license, Vue compatibility, bundle behavior, accessibility/keyboard interactions, and styling before adding the dependency. Start with `@vue-flow/core`; add companion layout/control packages only when the design requires them.
- Extend the existing project configuration validator and tests to accept graph settings while preserving unknown-field rejection, revision conflict handling, atomic writes, and existing `inputs`/`report` data.
- Preserve existing file containment, symlink exclusion, ignored/dot-file policy, and project size limits. A graph request must not execute AMX or follow project paths outside the open root.
- Update the desktop Help Center content for the new view and its navigation. No V0.25 language-spec addendum or AMX example is needed for this UI-only feature.

## Confirmed Scope

### Project Graph

- Represent all listed project file kinds and apply the confirmed title/snippet fallback rules.
- Discover directed file-to-file imports and validated project-mapped data inputs. Exported declarations are implicit in imports; do not create nodes or edges for output/export declarations or endpoint-only inputs.
- Use current open-buffer text and disk content for unopened documents. Isolate per-document parse and import failures so the remaining graph stays available.
- Enter centered on the active document, return to document view after selecting a document node, and preserve per-project graph layout/view state.

### Desktop Workbench

- Add the graph toggle beside Project Files, replace both document panes while graph mode is active, and make the explorer minimizable.
- Integrate Vue Flow, accessible selection/navigation, empty/loading/error states, and the persistent graph settings contract.
- Update the desktop Help Center and add focused service/RPC/configuration and Playwright coverage.

## Explicit Exclusions

- Changes to AMX syntax or runtime semantics, CLI, VS Code extension, or language specification.
- Executing/evaluating documents to discover graph data; reading outside the project root; resolving external or per-run data contents.
- Reopening V0.23 residuals or rewriting prior sprint evidence/state. Do not correct the stale `planning/STATUS.json` as part of this plan.
- Version changes, release packaging, publication, deployment, distribution, certification, or claims beyond directly verified hosts/platforms.

## Sprint Sequence

V0.25 begins at Sprint 144 following the accepted V0.23 Sprint 143 baseline. S145 depends on the accepted graph contract, analysis/error model, settings schema, and dependency qualification from S144. S146 depends on the integrated UI from S145 and owns acceptance and closeout.

### Sprint 144: Graph Contract, Static Discovery, and Settings Foundation

- Define the extensible graph DTOs, edge labels/directions, file-kind node metadata, bounds, and per-document issue model.
- Qualify Vue Flow in parallel with graph-model/RPC work; verify license, Vue compatibility, bundle behavior, and accessibility requirements before adopting it.
- Implement bounded static graph discovery for listed file kinds, AMX imports/exports, mapped inputs, output endpoints, open-buffer overlays, and isolated analysis failures. This is the original S144 plan; the Product Owner's 2026-12-06 amendment to the pending S146 acceptance supersedes its endpoint representation without rewriting S144 evidence.
- Extend `.openamx/project.json` validation and persistence for graph layout/view state without losing existing input/report settings. Preserve revision checks and atomic writes.
- Add focused graph-service/RPC and configuration tests. Confirm S145 entry criteria and remaining integration risks.

### Sprint 145: Vue Flow Workbench and Explorer Integration

Depends on S144.

- Add the graph toggle and Graph View component, typed nodes/edges, labels, loading/empty/error states, and deterministic initial layout.
- Implement saved node positions and viewport, active-node centering, and node-click navigation back to the selected document.
- Replace both editor/context panes in graph mode. Keep the Project Explorer available and add minimization with persisted workbench state.
- Add focused Playwright tests for graph navigation, state restoration, and explorer behavior.

### Sprint 146: Integrated Acceptance and V0.25 Closeout

Depends on S145.

- Verify the amended file-only discovery contract, file-to-file relationship direction/labels, persistence and existing-setting preservation, navigation, explorer behavior, malformed/cyclic imports, containment, and file-kind display fallbacks. No endpoint-only nodes or edges may appear.
- Verify Help Center content, keyboard/accessibility behavior, and responsive layouts at representative project sizes.
- Run focused desktop tests, typecheck, build, and the relevant UI suite; classify unavailable or unrun host/platform gates and preserve residuals.
- Record exact commands, host, architecture, outcomes, and limitations. Builder evidence/recommendation and Product Owner disposition remain separate. This sprint does not authorize release activity.

## Relevant Files and Surfaces

- [planning/ideas/features-V25.md](ideas/features-V25.md) - authoritative feature brief.
- [planning/plan-openamxV23MasterSprintPlan.md](plan-openamxV23MasterSprintPlan.md), [planning/state.md](state.md), and [planning/decisions.md](decisions.md) - prior plan, accepted baseline, and preserved residuals.
- [planning/STATUS.json](STATUS.json) - known stale sprint counter; not numbering authority for V0.25.
- `desktop-app/src/mainview/App.vue` - workbench pane composition, graph toggle, active-document navigation, and per-project sizing.
- `desktop-app/src/mainview/components/ProjectExplorer.vue` - Project Files control and explorer minimization.
- `desktop-app/src/shared/rpc.ts` - graph DTO/RPC types.
- `desktop-app/src/bun/desktopService.ts` - project file discovery, graph request handling, active tabs/buffers, and settings operations.
- `desktop-app/src/bun/configuration.ts` and `desktop-app/src/bun/configuration.test.ts` - strict project configuration schema, atomic updates, revisions, and persistence tests.
- `src/editor/moduleAnalysis.ts`, `src/typechecker/checkDocument.ts`, `src/runtime/moduleLoader.ts`, and `src/runtime/outputData.ts` - static import/export/input/output facts to reuse without executing documents.
- `desktop-app/tests/rpc-contract-check.ts`, `desktop-app/tests/ui/project-explorer-workflows.pw.ts`, and a focused graph-view UI test - service/RPC and UI test homes.
- `desktop-app/src/mainview/components/help-content.json` and `desktop-app/package.json` - desktop Help Center and Vue Flow dependency.

## Verification

Run the following from `desktop-app`; focused graph test paths are proposed until their sprint files exist.

1. `bun test src/bun/configuration.test.ts` and the focused graph-service test; `bun run tests/rpc-contract-check.ts` for graph RPC/contract behavior.
2. `bun run typecheck` and `bun run build:web` to verify Vue types and bundling of the selected Vue Flow dependency.
3. `bun run test:ui -- tests/ui/document-graph-view.pw.ts tests/ui/project-explorer-workflows.pw.ts` for graph navigation/state and explorer regressions.
4. `bun run test` for the desktop package's established tests and contract check. Root language suites are not required for this desktop-only feature.

Acceptance cases must cover every listed file kind; AMX title/snippet and non-AMX fallbacks; file-to-file import and mapped-input edge direction/labels; no non-file nodes or endpoint-only edges; unsaved buffers overriding disk only for open tabs; malformed/cyclic modules degrading locally; outside-root, symlink, and ignored paths being excluded; graph layout/viewport surviving project reopen without losing input/report settings; active-node centering and node-click return; explorer collapse restoration; and graph controls at narrow and wide workbench sizes.

Record exact host and architecture. Existing accepted evidence is Windows AMD64 scoped; do not claim non-Windows, installed-app, or broader platform certification without direct authorized evidence.

## Decisions and Assumptions

- Confirmed: S144 starts V0.25 per the Product Owner's explicit direction. V0.24 was an unplanned quick fix/feature addition and is not represented as a planned or accepted sprint sequence.
- Confirmed: only listed project files are graph nodes; concrete project-mapped data inputs use their existing file node and a file-to-file edge; exports are implicit in imports; no endpoint-only or duplicate input-mapping nodes are created; paths remain project-relative. Also confirmed are unsaved-buffer freshness, partial analysis failures, pane replacement, persistence location, explorer behavior, and no release authority.
- Recommendation: use a separate graph RPC, static-only graph discovery, and deterministic path-based initial layout to minimize coupling and avoid an unnecessary layout dependency.
- Assumption: a desktop Help Center update is sufficient documentation; a language-spec addendum and numbered AMX example are unnecessary because the feature does not alter the language.
- Assumption: existing project file/node limits are adequate initially. S144/S146 should report performance at representative project sizes and preserve graceful behavior at configured limits.

## Further Considerations

1. If package qualification finds Vue Flow incompatible with the current Vue/Vite/Electrobun bundle or unsuitable licensing, stop before adoption and return a bounded alternative for approval; do not silently substitute another graph library.
2. Keep graph discovery bounded and report truncation/limit errors distinctly from malformed-document diagnostics.