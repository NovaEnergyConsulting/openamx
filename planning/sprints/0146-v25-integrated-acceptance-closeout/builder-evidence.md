# Sprint 146 Builder Evidence and Recommendation

## Status and Authority

**Builder verification submitted; Product Owner disposition is pending.**
The Product Owner authorized the listed baseline, focused tests, typecheck,
RPC-contract check, Windows Playwright run, and `build:web`, including the
named output/cache boundaries and build-only generated-source gate. This is
not Product Owner acceptance or sprint closeout.

- No source, test, dependency, or lockfile fix was made. The approved build
  did not change `src/renderer/diagramBrowserRuntime.ts`.
- No network access, package install, cache cleanup, release, publication,
  deployment, distribution, or platform certification was performed.
- S144/S145 evidence and dispositions remain unchanged.

## Baseline and Preservation

- Repository: `D:\Programming\openamx`.
- Branch: `feat/create-v0.25`.
- Commit: `2b60db1112bbda2fd767f26159a0afbe91d34cac`.
- Initial `git status --short --untracked-files=all`: clean.
- Host: Windows 11 Home, x64; Bun 1.4.5; Node.js 24.13.1; Vue 3.5.41;
  Vite 6.4.3; `@playwright/test` 1.64.1; Chromium 156.0.8078.4.
- Existing output inventory before checks: `.hutch/devkit` 263 files /
  2,966,239 bytes; `dist` 76 files / 42,748,260 bytes; `test-results`
  6 files / 627,454 bytes; `node_modules/.vite` 80 files / 57,732,480
  bytes. These existing outputs were within the explicitly approved paths.
- `build:web` replaced `desktop-app/dist` as authorized. The final inventory
  was 76 files / 42,748,260 bytes. `test-results` ended at 8 files /
  927,369 bytes after the UI run. `.hutch/devkit` and
  `desktop-app/node_modules/.vite` retained their original counts and sizes.
- The harness-specific
  `desktop-app/spikes/sprint042-workflow-harness/node_modules/.vite` cache
  was authorized but was not created. The Playwright harness process (PID
  41360) returned HTTP 200 on loopback and was stopped; port 4183 had no
  listener afterward.
- The final source status remained clean. Only the planning status and
  closeout records in this submission are changed; no package or lockfile
  change occurred.

## Validation / Test Status

**Tests:** 36 passing, 0 failing across the focused service and selected UI
suites. The separate RPC-contract command failed at the carried pre-graph
V0.12 editor assertion and is reported independently below.

All commands ran from `D:\Programming\openamx\desktop-app` unless otherwise
stated.

| Command | Result |
| --- | --- |
| `bun test src/bun/projectGraph.test.ts src/bun/configuration.test.ts src/bun/desktopWorkflow.test.ts src/bun/desktopSession.test.ts` | Exit 0; 15 passed, 0 failed, 78 assertions. |
| `bun run typecheck` | Exit 0; Hutch Electrobun prepare and `vue-tsc --noEmit` passed. |
| `bun run tests/rpc-contract-check.ts` | Exit 1; stops at the earlier V0.12 editor assertion with `AMX3002: Expected Number, got Status`, before graph assertions. This is a failure, not graph-contract evidence. |
| `bun run build:web` | Exit 0; Vite 6.4.3 transformed 4,130 modules; guide staging reported 27 files; worker bundling and Sharp/PDF font copies completed. Vite emitted the >500 kB chunk warning; the JS entry was 2,996.82 kB (937.62 kB gzip). |
| `bun node_modules/vite/bin/vite.js --config spikes/sprint042-workflow-harness/vite.config.ts --host 127.0.0.1 --port 4183 --strictPort` | Started the approved local harness. `Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4183/ -TimeoutSec 10` returned HTTP 200. PID 41360 was stopped after Playwright; no listener remained. |
| `bun run test:ui -- tests/ui/document-graph-view.pw.ts tests/ui/project-explorer-workflows.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/resizable-runtime.pw.ts tests/ui/workbench-comfort.pw.ts tests/ui/help-center.pw.ts` | Exit 0; 21 passed, 0 failed in Chromium 156.0.8078.4 on win32/x64. Recorded responsive viewports: 820x720, 1024x720, and 1440x900. |
| `git diff --check` | Exit 0; no whitespace errors. |

No retry or repair was needed. The known RPC-contract failure was preserved
without changing unrelated editor behavior. The configured POSIX-style
Playwright web-server command was not used; the documented Bun workaround
was used instead. No native/installed-app, release, non-Windows, or
certification check was run.

## Integrated Matrix Classification

| Area | Status | Direct evidence / residual |
| --- | --- | --- |
| Listed graph file kinds, AMX title and 240-code-point snippet/truncation | PASS | Focused `projectGraph.test.ts` checks AMX, CSV, JSON, CSS, HTML, PDF, and DOCX nodes; title from the open-buffer overlay; 240 Unicode code points plus truncation ellipsis. |
| Import, data-input, data-output, and export direction; mapped and private input paths | PASS | Focused graph tests assert the listed edge directions/labels, project CSV mapping, private/per-run endpoints, path scrubbing, and no private-path disclosure. |
| Open-buffer freshness, malformed/missing/cyclic imports, module and project-file overflow | PASS | Focused graph tests exercise the overlay, malformed and unresolved imports, cycles, per-document 101-module issue, and explicit project inventory overflow. |
| Safe content disclosure | PASS | Graph test asserts private paths are absent and source text is not returned as a full document body. |
| Graph settings, revision writes, and existing `inputs`/`report` preservation | PASS | Focused configuration and graph tests verify revision-aware persistence, preservation, coordinate/position bounds, and zoom rejection. |
| Graph UI entry/exit, position/viewport re-entry, active centering/no-active fit | PASS | Selected Playwright cases exercise graph pane replacement, saved position/viewport, centering, and fit. |
| Editable keyboard navigation, generated-output opening, endpoint non-navigation | PASS | Selected Playwright case exercises Enter and Space, external output opening while graph remains active, and non-navigating endpoint activation. |
| Explorer minimize/restore and per-project session persistence | PASS | UI checks control reachability and restore; service test verifies distinct project state across service restart. |
| Empty, issue, RPC failure, saved-state failure, Help Center, responsive UI | PASS | Selected Playwright tests exercise these states, guidance, and the three recorded viewport sizes. |
| Symlink/ignored/dot-file/containment policy, unreadable imports, folder overflow | NOT RUN | No direct S146 assertion in the authorized selectors established these cases. |
| Full persisted graph section size (2 MiB), all viewport-offset boundary values, loading/rendering failure states | NOT RUN | The selected tests cover position limits, revision behavior, zoom validation, and several error/empty states, but do not directly exercise these specific boundaries/states. |
| Desktop typecheck and approved web bundle | PASS | Exact commands and Windows host scope recorded above; the chunk-size warning remains. |
| Broad RPC-contract runner | FAIL — inherited assertion | Exits at the pre-graph V0.12 `Expected Number, got Status` assertion; graph assertions are not reached. |
| Native/installed app, release packaging, other platforms, certification | NOT RUN | Not exercised or authorized by this sprint run. |

## Plan Corrections

The approved automation selectors do not directly prove every row in the
written integrated matrix. Filesystem symlink/ignored-path and containment
policy, unreadable imports, folder overflow, the 2 MiB persisted-section
bound, all viewport-offset limits, and loading/rendering-failure states
remain unverified. These are recorded as NOT RUN rather than inferred from
implementation or neighboring tests; the Architect should decide whether a
narrow supplemental acceptance run is required. No product behavior change
or accepted-contract divergence was made.

## Builder Recommendation

The Builder submits Sprint 146 for separate Product Owner disposition with
the recorded test/build results, inherited RPC-contract failure, and
unverified matrix rows retained. Do not treat this submission as evidence
that every written acceptance row passed, or as release/platform approval.
The Product Owner may accept the documented scope with residuals or request
a narrowly scoped supplemental verification. No Sprint 146 closeout is
recorded here.
