# Sprint 145 Builder Evidence and Recommendation

## Status and Authority

**Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On
2026-12-06 the Product Owner stated: “Sprint is accepted and can be closed.”
Acceptance is limited to the implementation and evidence recorded here.

- Stage 1 was separately authorized for `@vue-flow/core@1.48.2`, dependency
  installation, the listed source/test files, the approved validation
  commands, existing output roots, and registry access using existing caches.
- The Product Owner separately approved adding
  `desktop-app/src/mainview/components/ProjectExplorer.vue` to Stage 1 for the
  graph toggle and event wiring only.
- Stage 2 was separately authorized for per-project explorer session state,
  Help Center guidance, the listed tests/files, and the specified validation
  commands/output roots.
- No alternate graph package was selected. No S144 graph DTO, graph discovery,
  or graph-state persistence contract was changed.
- No release, version change, distribution, deployment, certification, or
  platform-wide support claim is authorized.

## Baseline and Preservation

- Branch: `feat/create-v0.25`.
- Starting commit: `ae9da0ae2fcf79ebce338b50639a51e74cc20f96`.
- Initial `git status --short --untracked-files=all`: clean.
- Host: Windows x64; Bun 1.4.5; Node.js 24.13.1; Chromium 156.0.8078.4;
  Vue 3.5.41; Vite 6.4.3; candidate `@vue-flow/core@1.48.2`.
- The authorized Bun install resolved/downloaded package data, saved the
  desktop lockfile, and installed 17 packages. Existing caches were reused;
  no cache cleanup was performed.
- Authorized output roots were `desktop-app/.hutch/devkit`,
  `desktop-app/dist`, `desktop-app/test-results`, and
  `desktop-app/node_modules`. The Vite configuration's `root` is
  `desktop-app/src/mainview` and `outDir` is `../../dist`, resolving to the
  authorized `desktop-app/dist`; no output was written to a parent workspace.
- The graph-state and recent-session tests created unique fixtures under
  Windows `%TEMP%` and removed them in `finally` cleanup.
- The temporary Playwright Vite server was stopped after verification.

## Implemented Scope

- Added the graph-view toggle immediately to the left of Project Files,
  graph-mode pane replacement, typed graph loading, deterministic path-sorted
  initial positions, persisted node positions/viewport writes, active-node
  centering, no-active-document fit, file-node navigation, generated-output
  external opening, and explicit graph/state/empty/issue feedback.
- Added accessible node labels and focus behavior, Enter/Space activation,
  visible graph controls, and graph styling for legible edge labels.
- Persisted explorer collapsed/expanded state in per-project recent/workbench
  session data through the existing `setPanelSizes` RPC. The new field is
  optional for compatibility with existing session files and is not stored in
  `.openamx/project.json`.
- Added the compact explorer rail, keeping Graph view and Project Files
  reachable, and updated desktop Help Center guidance.
- Added a session persistence test and focused Graph View Playwright coverage
  using the existing workflow harness.
- No AMX language/runtime, CLI, VS Code extension, language specification,
  numbered examples, or S144 graph service behavior changed.

## Candidate Qualification

- `@vue-flow/core@1.48.2` was installed exactly as retained by the Product
  Owner. Its actual desktop Vite web bundle built successfully, and its
  keyboard/accessibility behavior was exercised in the Chromium harness.
- The core package does not export the `Controls` component. No companion
  dependency was added; accessible graph controls call the core viewport
  methods.
- The candidate repository's archived status remains a watch-item. The
  bundle and keyboard checks below are direct evidence for this Windows
  Vite/Chromium scope; they are not native/installed-app qualification.

## Validation / Test Status

All commands below ran from `D:\Programming\openamx\desktop-app`, except
where noted.

| Command | Result |
| --- | --- |
| `bun run typecheck` | Exit 0. `hutch electrobun prepare` completed and `vue-tsc --noEmit` passed. |
| `bun run build:web` | Exit 0. Vite 6.4.3 transformed 4,130 modules and produced the web bundle; Hutch prepare, guide staging (27 files), job-worker bundling, Sharp runtime copy, and PDF font copy completed. Vite emitted the existing >500 kB chunk warning; the generated JS entry was about 2,997 kB (about 938 kB gzip). |
| `bun test src/bun/projectGraph.test.ts src/bun/configuration.test.ts src/bun/desktopWorkflow.test.ts src/bun/desktopSession.test.ts` | 15 passed, 0 failed, 78 assertions. Covers S144 graph/configuration/workflow regressions and per-project explorer state across service restart. |
| `bun run test:ui -- tests/ui/document-graph-view.pw.ts tests/ui/project-explorer-workflows.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/resizable-runtime.pw.ts tests/ui/workbench-comfort.pw.ts` | Final run: 19 passed, 0 failed, 5 workers. Chromium 156.0.8078.4 on win32/x64; responsive checks covered 820x720, 1024x720, and 1440x900. |
| `bun run test:ui -- tests/ui/document-graph-view.pw.ts` | Stage 1 run: 3 passed, 0 failed after correcting the helper to expect the graph RPC error state instead of a canvas on the simulated failure route. |
| `bun run test:ui -- tests/ui/project-explorer-workflows.pw.ts --grep "file delete requires impact confirmation"` | 1 passed, 0 failed; isolated the first full-suite timeout described below. |
| `Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4183/ -TimeoutSec 10` | HTTP 200 for each manually launched local Vite workflow harness. |

**Tests:** 34 passing, 0 failing in the final focused service and UI runs
(15 + 19).

### First Failures and Retries

1. The first typecheck reported that `@vue-flow/core` did not export
   `Controls` and found recursive node-generic typing errors. The first
   focused repair removed the unavailable component and used core viewport
   methods; a remaining recursive type error was fixed with a structural
   local flow-node type. The next typecheck passed.
2. The direct Playwright command could not start the configured
   `./node_modules/.bin/vite` command on Windows (`'.' is not recognized ...`).
   No Playwright configuration was changed. The same approved harness was
   started with Bun using
   `bun node_modules/vite/bin/vite.js --config spikes/sprint042-workflow-harness/vite.config.ts --host 127.0.0.1 --port 4183 --strictPort`;
   its loopback endpoint returned HTTP 200, and the approved tests then ran.
   The same Windows launch limitation recurred when no reuse server was
   running and was handled with the same direct Bun launch.
3. The first graph UI run had 2 passed and 1 failed because the shared
   `openGraph` helper expected a canvas on the deliberate graph-RPC-failure
   scenario. The helper now expects the explicit alert for that scenario;
   the rerun passed, and the final expanded UI suite passed 19/19.
4. The first Stage 2 multi-file UI run had 16 passed and 1 timeout in the
   existing Trash confirmation scenario. The scenario passed in isolation and
   in the subsequent complete 17-test rerun. The final expanded 19-test run
   passed. No Trash application behavior was changed.
5. A visual checkpoint exposed default white Vue Flow edge-label backgrounds
  and a low-contrast active graph toggle. Both received scoped theme styles;
  the final bundle and UI evidence includes those changes.

## Acceptance Matrix

| Area | Status | Evidence / residual |
| --- | --- | --- |
| Retained candidate bundle qualification | PASS | Authorized `bun run build:web` exit 0 with Vue Flow in the Vite bundle. |
| Candidate accessibility and Enter/Space activation | PASS | Focused keyboard UI scenarios passed for Enter and Space; nodes expose accessible names and visible focus. |
| Active-node centering and no-active graph fit | PASS | Final UI test checks active-node centering and verifies all nodes fit the canvas with no active document. |
| Graph rendering, edges, empty/error/issue states, and navigation | PASS | Focused UI tests cover labeled relationships, RPC/state failures, empty graph, issue navigation, editable nodes, generated outputs, and non-navigable endpoints. |
| Node position and viewport state writes | PASS | UI drag test verifies revision-aware state RPC writes; S144 service tests continue to cover bounded persistence. |
| Explorer minimize/restore, per-project state, and control reachability | PASS | UI tests cover the compact rail and controls; service test verifies distinct project values after service restart. |
| Help Center and responsive workbench | PASS | Help content assertions and 820x720, 1024x720, 1440x900 UI checks pass. |
| Desktop typecheck and authorized focused tests | PASS | Exact commands and results above. |
| Native/installed Electrobun app behavior | NOT RUN | `build:web` qualifies the Vite web bundle and Hutch prepare path, not native packaging or installed-app behavior. |
| S144 RPC-contract runner | CARRIED FAILURE / NOT RUN IN S145 | S144 records its earlier V0.12 `Expected Number, got Status` assertion before graph assertions; S145 did not rerun or alter it. |
| Release, publication, deployment, distribution, certification | NOT RUN | Not authorized. |

## S146 Entry and Watch-Items

- S146 may perform integrated acceptance using the S145 UI and session-state
  implementation.
- Carry the S144 RPC-contract failure unchanged; this submission does not
  establish that its graph assertions pass.
- The Vue Flow repository is archived despite the successful authorized
  Vite/keyboard qualification.
- The Vite chunk-size warning remains. No native/installed-app, non-Windows,
  or release-platform evidence was produced.

## Plan Corrections

- The blueprint did not note that `@vue-flow/core` lacks the `Controls`
  component. Core viewport methods provided the needed controls without an
  extra dependency.
- The existing Playwright web-server command uses POSIX executable syntax and
  does not launch directly on Windows. The authorized local harness was run
  through Bun without changing its configuration.
- The initial candidate theme's edge-label background and active toggle
  colors needed explicit styling for legibility. The plan otherwise held;
  no scope or S144 contract change was needed.

## Builder Recommendation

The Builder recommends accepting Sprint 145 at the recorded implementation
scope **with the residuals above**. S146 should verify the integrated V0.25
acceptance matrix and explicitly carry or disposition the S144 RPC-contract
residual.

No release, publication, deployment, distribution, certification, or
unsupported platform claim follows from this Builder submission.

## Product Owner Closeout (2026-12-06)

The Product Owner stated: “Sprint is accepted and can be closed.” Record
Sprint 145 as **ACCEPTED/CLOSED WITH RECORDED RESIDUALS** at the scope
documented in this evidence. The S144 RPC-contract failure remains a
pre-graph V0.12 assertion failure; the native/installed-app and release gates
remain NOT RUN and unauthorized. No release, publication, deployment,
distribution, certification, or platform-wide support claim follows from
this closeout.
