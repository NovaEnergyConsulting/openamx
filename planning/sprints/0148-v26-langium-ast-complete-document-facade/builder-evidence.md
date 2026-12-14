# Sprint 148 Builder Evidence: Runtime Entry Gate

**Status: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-12-14 the Product Owner accepted and closed Sprint 148 at the evidence scope below. The selected package set executed directly on Node 22.23.2, and the pinned VS Code 1.143.1 Extension Development Host ran with Node 24.21.0. The Langium grammar/facade and bundled VS Code test path are implemented; all required verification commands were run. The root, desktop, and VS Code suites retain documented failures. No release or platform-certification authority is implied.

## Scope and Baseline

- Date: 2026-12-14.
- Host: Windows AMD64; Bun 1.4.5.
- Initial branch/commit: `feat/create-V0.26`, `f6c7c60ed097cba9556b02cb345ec4aaac8713ff`.
- Initial tracked worktree: clean. `git diff --check` passed after Stage 1. The Stage 1 spike is ignored by the repository's singular `spike/` rule.
- Initial PATH Node: v24.13.1, outside the selected package engine range. No existing Node 22.23.2 installation was found in PATH or standard local version-manager directories.
- Node 22.23.2 was downloaded as a portable runtime to this spike only; the machine-wide Node installation was not changed. Download: `https://nodejs.org/dist/v22.23.2/node-v22.23.2-win-x64.zip`. SHA-256 was checked against `https://nodejs.org/dist/v22.23.2/SHASUMS256.txt`: `1177b4137ba5adaa56354ae40f1080c7450e8ae09cecb47da459d1c52ac99f97`.
- Runtime files are under `spike/.runtime/node-v22.23.2-win-x64/`; raw command outputs are under `spike/artifacts/`.

## Runtime and Dependency Evidence

- The isolated S148 spike reproduces the S147 package graph: Langium 4.4.2, Langium CLI 4.4.1, and Typir-Langium 0.3.4. Their shared Langium range is `~4.4.0`; the package engine intersection is `^22.23.2 || ^24.15.0 || >=26`.
- `bun install` installed 33 packages. `bun install --frozen-lockfile` checked 33 installs across 59 packages with no changes. `bun pm ls` showed one `langium@4.4.2`, with `langium-cli@4.4.1` and `typir-langium@0.3.4`.
- The generated spike files are `src/generated/ast.ts`, `src/generated/grammar.ts`, and `src/generated/module.ts`.
- `bun run probe` passed the S147 framing/AST/Typir probe under Bun. `bun run build:node22` produced `dist/probe.cjs` (about 1.4 MB). `node dist/probe.cjs`, with the isolated runtime on PATH, passed directly on Node v22.23.2 for both LF and CRLF. The probe reported matching public ASTs and source locations, exact fence recognition, arithmetic precedence, right-associative exponentiation, comparison/logical precedence, Number inference, and both assignability checks.
- This qualifies the selected candidate runtime; it does not qualify the full S148 production grammar or facade.

## VS Code Host Evidence

- The unchanged runner in `vscode-extension/src/test/runTest.ts` is pinned to VS Code 1.143.1. The S148 `bun run test` was run from `vscode-extension/` with Node v22.23.2 on PATH; no runner or test file was changed.
- The fresh Extension Host log is `vscode-extension/.vscode-test/user-data/logs/20261214T110722/window1/exthost/exthost.log`. Its compile-cache entry identifies the actual Extension Host Node runtime as `v24.21.0` (`vscode-extension` host log path suffix `extension-host/v24.21.0-x64-c3a7e8f2`). This is within `^24.15.0`.
- Use VS Code 1.143.1 as the minimum tested/declared candidate floor only after the separate production code gate. The evidence here is the direct run of the existing pinned host, not a claim that earlier VS Code releases were exhaustively tested.
- `bun run test` result: 31 passing, 1 failing. The first failure was `OpenAMX providers resolves imports from nested files within the containing workspace folder`, with `EBUSY: resource busy or locked, rmdir 'C:\Users\gamez\AppData\Local\Temp\openamx-workspace-import-jyFoWb'`. The Extension Host itself exited with code 0; the test process exited 1. No retry or test edits were made. Full transcript: `spike/artifacts/vscode-test-01.txt`.

## Commands and Results

| Command | CWD | Result |
| --- | --- | --- |
| `node --version` | S148 spike, isolated runtime on PATH | PASS: `v22.23.2`. |
| `bun --version` | S148 spike | PASS: `1.4.5`. |
| `bun install` | S148 spike | PASS: 33 packages installed. Output: `spike/artifacts/bun-install-01.txt`. |
| `bun install --frozen-lockfile` | S148 spike | PASS: 33 installs / 59 packages, no changes. Output: `spike/artifacts/bun-install-frozen-01.txt`. |
| `bun run generate` | S148 spike | PASS on the corrected attempt; Langium generator completed in 90 ms. Output: `spike/artifacts/generate-03.txt`. |
| `bun run probe` | S148 spike | PASS for LF and CRLF. Output: `spike/artifacts/probe-01.txt`. |
| `bun run build:node22` | S148 spike | PASS; CJS bundle targeted to Node 22. Output: `spike/artifacts/build-node22-01.txt`. |
| `node dist/probe.cjs` | S148 spike, isolated runtime on PATH | PASS directly on Node v22.23.2. Output: `spike/artifacts/node22-probe-01.txt`. |
| `bun run test` | `vscode-extension/` | FAIL: 31 passing / 1 failing, EBUSY cleanup failure described above. Output: `spike/artifacts/vscode-test-01.txt`. |
| `git diff --check` | Repository root | PASS; no output. |

The first `bun run generate` attempt exited 1 because PowerShell treated the npm-script banner on stderr as a `NativeCommandError`; the capture pipeline stopped before writing a log. The next attempted capture did not invoke the generator because the persistent PowerShell directory was already the spike and the relative path was duplicated. The corrected command used an explicit absolute `Set-Location` and captured the successful generator output. These shell/capture failures did not require a grammar change. The unchanged VS Code test failure was not retried.

## Output and Cache Preservation

- Before the VS Code test, `vscode-extension/dist` contained 1 file / 10,533,047 bytes and `vscode-extension/out` contained 33 files / 527,538 bytes. Both were snapshotted under `spike/pre-run-artifacts/vscode-extension/`; post-run SHA-256 comparison found no changed, added, or missing files in either directory.
- Before the VS Code test, `.vscode-test` contained 4,801 files / 1,462,934,337 bytes. The pre-run metadata inventory is `spike/artifacts/vscode-test-before.csv`. After the run, comparison found 26 changed, 39 added, and 140 missing paths; the exact delta is `spike/artifacts/vscode-test-after-delta.csv`. The test/cache changes are preserved in place; no cleanup or restoration was performed.
- The Bun cache path was observed as `C:\Users\gamez\.bun\install\cache`, and the npm cache path as `C:\Users\gamez\AppData\Local\npm-cache`. A file-count/size inventory was not captured before the first S148 `bun install`; this is an evidence limitation. No npm install was run.
- The root transpiler cache was inventoried before Stage 1 at 1,137 files / 2,476,061 bytes. Root and desktop tests/builds were not run in this stage.

## Production Work and Compatibility

- Production files changed: root `package.json` and `bun.lock`; `langium-config.json`; `src/language/amx.langium`, `src/language/amx-module.ts`, and generated `src/language/generated/{ast.ts,grammar.ts,module.ts}`; `src/parser/langiumAdapter.ts` and `src/parser/parseDocument.ts`; `vscode-extension/esbuild.mjs`, `vscode-extension/package.json`, and new `vscode-extension/esbuild-tests.mjs`.
- Under the separate test-gate amendment, `vscode-extension/tsconfig.test.json` maps the Langium declaration entry while retaining the existing CommonJS/Node compiler mode. The bundle script compiles `src/test/providers.host.ts` and its Langium graph as Node 22 CJS at the existing `out` path. `src/test/runTest.ts` and every test source remain unchanged.
- The root manifest pins Langium 4.4.2 and Typir-Langium 0.3.4, adds Langium CLI 4.4.1 and `generate:language`, and resolves one Langium copy. The frozen root lock check reported 111 installs across 146 packages with no changes.
- The generated grammar covers the existing public statement and expression variants, including module declarations, functions, types/enums, loops/conditionals, measurements, match, records, tables/charts, and recursive diagrams. Generated nodes are adapted to the pre-existing public AST; `src/ast/types.ts`, checker, and evaluator were not changed.
- `parseDocumentText` still owns YAML/front-matter, Markdown narrative, exact fence recognition, TS opacity, and source-order framing. Executable `amx` contents go through Langium; parser errors and unsupported adapter cases use the unchanged handwritten parser to preserve diagnostics/recovery. Focused LF/CRLF and source-location tests pass.
- VS Code now bundles for `node22` and declares `engines.vscode: ^1.143.1`. Direct Extension Host evidence for 1.143.1 is Node 24.21.0. Official 1.141–1.143 release notes did not identify an Extension Host Node upgrade, so 1.143.1 is the minimum directly tested floor, not a proven earliest historical release.
- The approved test-tsconfig amendment makes `bun run compile-tests` pass. `bun run bundle-tests` bundles `providers.host.ts` and its Langium graph into the existing provider-host path. The final unchanged `bun run test` runs on VS Code 1.143.1 / Extension Host Node 24.21.0 and reports 31 passing, 1 failing. The remaining failure is the same Windows `EBUSY` temp-workspace cleanup error observed in Stage 1. The host exits with code 0; no provider assertion fails. Raw output: `spike/artifacts/vscode-test-phase3-01.txt`. The prior unbundled `No "exports" main defined` failure remains preserved at `spike/artifacts/vscode-test-phase2-02.txt`.
- No test source or runner file changed. No public AST shape, AMX semantics, typechecker/linker, evaluator, renderer, formatter, transpiler, desktop app, or editor provider source changed.

## Verification Outcomes

| Command | CWD | Result |
| --- | --- | --- |
| `bun install` | Repository root | PASS; selected Langium/Typir packages installed. |
| `bun install --frozen-lockfile` | Repository root | PASS; 111 installs / 146 packages, no changes. |
| `bun run generate:language` | Repository root | PASS; generated AST/parser/module under `src/language/generated/`. |
| Focused parser, list, function, dimensions, chart/evaluator, and diagram suites | Repository root | PASS at final focused scopes: 106/0 expression/function set; 29/0 dimension/type-test set; 207/0 parser/chart/evaluator set; 26/0 diagram set. Earlier 71/0 and 104/0 runs are retained in artifacts. |
| `bun test` first full run | Repository root | FAIL: 832 pass / 11 fail / 6,140 assertions. Nine inherited documentation/example failures plus two parser regressions (AMX3008 module-scope declaration and invalid `is` suffix); raw output `spike/artifacts/root-bun-test-01.txt`. |
| `bun test` after local repairs | Repository root | FAIL: 834 pass / 9 fail / 6,146 assertions across 843 tests / 57 files. The nine remaining documentation/example failures match the S147 categories; the release-packaging timeout did not recur. Raw output `spike/artifacts/root-bun-test-02.txt`. S147 baseline: 833 pass / 10 fail / 6,146 assertions. |
| `bun run build` | Repository root | PASS, exit 0. |
| `bun run typecheck` | `desktop-app/` | PASS after removing one unused adapter argument; first failure and successful retry are both preserved. |
| `bun run test` | `desktop-app/` | FAIL: guide/starter tests pass 9/0; RPC contract fails at inherited V0.12 `AMX3002: Expected Number, got Status` before graph checks. No retry. |
| `bun run test:ui` | `desktop-app/` | FAIL before tests: Playwright webServer reports `'.' is not recognized` on Windows. No config/test edits or retry. |
| `bun run build:web` | `desktop-app/` | PASS; Vite, worker, Sharp, and font staging completed. Existing output warnings, if any, are retained in `spike/artifacts/desktop-build-web-01.txt`. |
| `bun run compile-tests` | `vscode-extension/` | PASS after the approved test-tsconfig path mapping; Node 22.23.2. |
| `bun run bundle-tests` | `vscode-extension/` | PASS; bundles the provider test graph for Node 22 CJS, leaving `vscode` external. Esbuild reports the `require.resolve` WASM warning. |
| `bun run test` first amendment attempt | `vscode-extension/` | FAIL with Node16 module settings due extensionless imports and CJS/ESM diagnostics across existing source. Preserved at `spike/artifacts/vscode-compile-tests-node16-01.txt`. |
| `bun run test` after tsconfig amendment | `vscode-extension/` | FAIL while loading provider tests: CJS `require("langium")` cannot resolve Langium's ESM-only exports. VS Code 1.143.1 / Extension Host Node 24.21.0; no Mocha tests started. Output: `spike/artifacts/vscode-test-phase2-02.txt`. |
| `bun run test` after provider bundling | `vscode-extension/` | FAIL: 31 passing / 1 failing; single EBUSY cleanup failure, same test as Stage 1. VS Code 1.143.1 / Extension Host Node 24.21.0. Output: `spike/artifacts/vscode-test-phase3-01.txt`. |
| `git diff --check` | Repository root | PASS; only the existing bun.lock line-ending warning was printed by Git. |

## Final Preservation Audit

- Root `dist`: 20 generated files added and 2 changed; desktop `dist/jobWorker.js` changed; desktop `test-results/.last-run.json` changed after the UI command. These outputs are retained.
- Root `node_modules/.cache/openamx-transpiler-tests`: 162 files added by the full suite. No cleanup was run.
- Desktop `.hutch`, `desktop-app/build`, `desktop-app/artifacts`, and the protected `src/renderer/diagramBrowserRuntime.ts` hash remained unchanged.
- The final provider-bundled VS Code run changed 26 host-cache files, added 30, and had 46 missing metadata entries versus the pre-bundle inventory; see `spike/artifacts/vscode-test-phase3-delta.csv`. `vscode-extension/dist` is unchanged from the pre-bundle snapshot; `out` has one changed file (the provider bundle). No output or cache cleanup was performed.
- The verified output delta is `spike/artifacts/phase2-protected-output-delta-verified.csv`; the initial coarse scan is retained as `spike/artifacts/phase2-output-delta-scan-01.csv`. The exact protected diagram runtime hash matched, and the Phase 2 VS Code host-cache delta is `spike/artifacts/vscode-test-phase2-delta.csv` (0 changes). No artifacts or caches were cleaned or restored.

## Scope Boundary and Next Gate

- No test source or pinned runner file changed. `planning/STATUS.json` remains untouched. S148 planning records now reflect the Builder submission and open questions.
- Runtime entry gate: PASS. Root, desktop, and VS Code commands were run at the documented scopes. Provider bundling resolves the Langium ESM/CJS load failure; the unchanged suite now has 31 passing and one EBUSY cleanup failure.
- Builder recommendation: ACCEPT WITH RECORDED RESIDUALS. Preserve the nine root documentation/example failures, desktop V0.12 RPC assertion, Windows Playwright webServer startup failure, and one VS Code EBUSY cleanup failure. `^1.143.1` is the minimum directly tested host floor; official release notes reviewed do not prove it is the earliest compatible release.
- Product Owner acceptance and closeout: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-12-14. `planning/STATUS.json` remains unchanged. No release or platform-certification authority follows.
