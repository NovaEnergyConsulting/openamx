# Sprint 156 Builder Evidence

## Status

The approved editor-surface implementation is complete. Catalog-backed help
and diagnostics pass the root, VS Code feature, desktop RPC, typecheck, and
web-build checks. The VS Code suite retains its known EBUSY cleanup failure;
the desktop Playwright suite did not start because its configured Windows
webServer command failed. On 2026-12-22, the Product Owner accepted Sprint
156 as **CLOSED WITH RECORDED RESIDUALS**. No release or visual-acceptance
claim is made.

## Authority and baseline

- Stage 1 and Stage 2 file plans, their exact validation commands, and
  read-only inventories were separately approved. No runner repair, cache or
  temp cleanup, or restoration was authorized or performed.
- Starting branch: `feat/create-v0.27`; starting commit:
  `e2f01991cb68781c847d8bb33cde9d0627a5802a`; starting worktree clean.
- Host: Windows `10.0.26300.0`, Bun `1.4.5`, PATH Node `v24.13.1`, VS Code
  CLI `1.151.1`; the Extension Development Host used the existing
  `1.143.1` installation.
- The Product Owner reviewed the Stage 1 output before approving the desktop
  stage. Desktop remained on the existing typed RPC; `App.vue` and its
  request-identity checks were not changed.

## Implementation and changed files

- `vscode-extension/src/lsp/server.ts`: maps every shared signature overload
  to LSP signatures and preserves the shared active parameter.
- `vscode-extension/src/test/providers.host.ts`: exercises native root,
  nested, and ndarray completion; excluded-path diagnostic ranges; native
  overloads; nested active-parameter help; and legacy built-in/local help.
- `desktop-app/src/shared/rpc.ts`: represents signature help as a signature
  list and active indices.
- `desktop-app/src/bun/desktopService.ts`: forwards every shared overload and
  wraps a legacy signature as a one-entry list.
- `desktop-app/src/mainview/CodeEditor.vue`: renders all signatures and
  exposes the active signature and parameter accessibly.
- `desktop-app/tests/rpc-contract-check.ts`: covers root/nested/ndarray
  completion, source-located native diagnostics, overload and legacy payloads,
  and stale path/revision rejection.
- `desktop-app/tests/ui/v27-native-api-editor.pw.ts`: focused CodeMirror
  completion and signature presentation test; the Playwright runner did not
  start, so this test was not executed.
- `planning/STATUS.json`, `planning/state.md`,
  `planning/decisions.md`, this evidence file, and
  `planning/ARCHITECT_BRIEFING.md`: Builder progress and residual records.

No shared catalog facts, App.vue, package manifests/lockfiles, runtime,
transpiler, docs/examples, generated diagram source, or test-runner code was
changed. No `planning/ROADMAP.md` exists.

## Validation / test status

**Tests:** 910 passing, 1 failing.

All commands below were authorized. Commands are listed with their working
directory and exact result.

| Command | Working directory | Result |
| --- | --- | --- |
| `bun run check:native-api-catalog` | repository root | Exit 0. 406 paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package files verified. |
| `bun test tests/editor.test.ts tests/nativeApi.test.ts` | repository root | Exit 0. 47 passed, 0 failed; 887 expectations. |
| `bun run build` | repository root | Exit 0. TypeScript build passed; diagram build reported 11 inputs and excluded `numpy-ts`. |
| `bun test` | repository root | Exit 0. 869 passed, 0 failed across 59 files. |
| `bun run test` | `vscode-extension/` | Three authorized runs. First two: 31 passed / 2 failed (inherited EBUSY cleanup and a legacy `sum` completion test-order failure). After two focused test-isolation adjustments, final run: 32 passed / 1 failed; the only failure was Windows `EBUSY` removing a temporary `openamx-workspace-import-*` directory. The new native LSP test passed. No EBUSY retry or runner repair. |
| `bun run typecheck` | `desktop-app/` | Exit 0. `hutch electrobun prepare` and `vue-tsc --noEmit` passed. |
| `bun run test` | `desktop-app/` | Final run exit 0. 9 passed, 0 failed across 2 Bun test files (112 expectations); the typed RPC contract script completed all checks. Earlier attempts exposed and corrected a test fixture category mismatch, duplicate fixture declaration, and an off-by-one expected diagnostic column. |
| `bun run build:web` | `desktop-app/` | Exit 0. Vite built 4,130 modules; 27 guide files staged; worker bundle 22.71 MB; diagram graph reported 11 inputs and no `numpy-ts`. Vite emitted its existing non-failing large-chunk warning. |
| `bun run test:ui` | `desktop-app/` | Exit 1 before Playwright started. WebServer reported `'.' is not recognized as an internal or external command, operable program or batch file.` No UI tests were discovered or run. This is the inherited Windows startup issue; no retry or runner repair. |
| `git diff --check` | repository root | Exit 0. |

The desktop RPC test's first invalid fixture passed a string where the
catalog requires an object for `an.ndarray.astype`; the fixture was changed
to test wrapper completion via an incomplete `an.ndarray.` prefix instead.
The subsequent diagnostic-column assertion expected 19 while the source
reported 18; the expectation was corrected using the one-based line column.
The final desktop RPC contract run passed.

## Output, cache, and temporary-root inventory

`%TEMP%` and `%TMP%` resolved to the same local temp root throughout. The
inventory was read-only; no cache or temp roots were cleaned or restored.

| Root | Before Stage 1 checks | After Stage 2 checks |
| --- | ---: | ---: |
| Root `dist` | 300 files / 8,322,493 bytes | 300 / 8,322,493 |
| Root `node_modules/.cache` | 3,154 / 6,742,667 | 3,235 / 6,913,525 |
| Bun install cache | 73,946 / 1,773,845,882 | 73,951 / 1,774,685,165 |
| Desktop `build` | 99 / 304,951,431 | 99 / 304,951,431 |
| Desktop `dist` | 76 / 47,460,796 | 76 / 47,461,490 |
| Desktop `artifacts` | 4 / 120,153,605 | 4 / 120,153,605 |
| Desktop `test-results` | 1 / 45 | 1 / 45 |
| Desktop `.hutch` | 267 / 2,967,194 | 267 / 2,967,194 |
| Desktop `node_modules/.vite` | 76 / 57,387,266 | 76 / 57,387,266 |
| VS Code `out` | 48 / 20,357,350 | 48 / 20,362,021 |
| VS Code `dist` | 2 / 16,497,898 | 2 / 16,498,014 |
| VS Code `.vscode-test` | 4,745 / 1,479,020,283 | 4,748 / 1,479,112,267 |
| `%TEMP%` / `%TMP%` | 1,786 / 706,973,324 | 1,919 / 707,397,524 |

The generated `src/renderer/diagramBrowserRuntime.ts` remained unchanged:
83,556 bytes, SHA-256
`2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`,
Git blob `09126f86625592e71b025e88ad542e78195677cb`. The build graph remained
at 11 inputs without `numpy-ts`.

## Risks / residuals

- VS Code host: final 32/1 on the already accepted Windows EBUSY temp
  directory cleanup behavior. The native LSP feature test passed; this is
  not a clean suite result.
- Desktop browser UI: blocked before test startup by the Windows webServer
  command. RPC, typecheck, and web build success do not prove CodeMirror UI
  behavior or visual acceptance.
- The Product Owner accepted Sprint 156 with both residuals recorded. They
  remain visible and are not reclassified as clean test or UI passes.

## Plan corrections

None — the plan held. Both host-runner issues were anticipated by the sprint
packet; their evidence is preserved, and neither was repaired or retried to
force a green result.
