# Sprint 150 Builder Evidence: Runtime Migration and Core Consumer Cutover

**Status: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-12-14, the Product Owner accepted and closed S150 at the implementation and verification scope recorded below. Root tests and build match the inherited baseline; desktop RPC/UI and VS Code cleanup failures remain inherited. This closeout does not claim release or platform readiness.

## Authority and Baseline

- The Product Owner authorized S150 implementation and the exact handoff verification commands, with a pre-write output/cache inventory, preservation of outputs, no manual downloads/dependency changes, and stop-on-out-of-bound writes. The handoff's uncapped retry rule was selected over the `/build` prompt's two-repair limit; every first focused failure and retry was retained.
- Branch: `feat/create-V0.26`. Starting commit: `7c9eaec25b5c0b4529c9d7bf11d6ae7ce9b13db7`. Initial tracked worktree was clean. Windows x64; Bun `1.4.5`; PATH Node `v24.13.1`. VS Code test host: `1.143.1`, Extension Host Node `v24.21.0`, corroborated by the fresh cache path `node-compile-cache/extension-host/v24.21.0-x64-c3a7e8f2`.
- Before any implementation or verification writes, the S150 inventory recorded 7,013 files / 1,978,409,623 bytes across 10 roots. Per-file size, timestamp, and SHA-256 are in `artifacts/pre-run-inventory.csv`.
- No test source, dependency manifest/lockfile, desktop source, VS Code provider/runner/bundler, or `planning/STATUS.json` was changed. No manual network/download or dependency installation occurred. No output/cache was cleaned or restored.

## Changed Files

- `src/language/amx-runtime.ts` (new): private WeakMap handoff from a checker invocation object to its already-created S149 Langium documents.
- `src/typechecker/checkDocument.ts`: register those linked models privately; `ModuleCheckResult` and `CheckedDocumentWithRuntimePlan` public shapes remain unchanged.
- `src/runtime/evaluateDocument.ts`, `src/runtime/moduleLoader.ts`, `src/runtime/typescriptBridge.ts`: route document and loader-admitted module execution through the associated models in original document/block order.
- `src/parser/langiumAdapter.ts`: add a Langium-backed inline-expression parse entry point with the existing parser as fallback.
- `src/formatter/formatAmx.ts`, `src/renderer/renderHtml.ts`, `src/renderer/reportPreparation.ts`: route formatter structure and report inline expressions through the compatibility adapter.
- No changes were needed in `src/cli.ts`, transpiler graph/emitter, `src/runtime/environment.ts`, `src/runtime/diagramModel.ts`, or output/input serialization: their inspected call paths already use the loader, parser facade, or existing runtime/value contracts.

## Runtime and Compatibility Boundary

- `checkDocumentInternal` creates and links the S149 memory-only `LangiumDocument<Model>` objects as before. The internal checked invocation object keys the private runtime context, avoiding changes to public result shapes and avoiding replacement of another invocation's context.
- Runtime block selection uses the private `{ moduleIdentity, blockIndex, sourceStart }` metadata. The Langium model is the primary executable-block source; it is adapted privately to the existing compatibility `StatementNode` representation before the established runtime visitor/value helpers execute. The public `evaluateExpression` and `evaluateStatements` APIs and runtime semantics are unchanged. Generated AST and Typir types are not re-exported from public APIs.
- Checker-derived runtime facts are copied onto adapted declarations: resolved enum values and effective inherited record fields. The first focused run exposed that these are computed on the compatibility nodes after parsing and are not present on a fresh AST adaptation. The repair preserves those established facts.
- The compatibility fallback is bounded to a Langium parse error or `UnsupportedLangiumNodeError` for a block; that block then uses its existing compatibility statements. Other adapter failures propagate. Inline expressions use a synthetic declaration to enter Langium, and fall back to the existing expression parser on parse/adaptation incompatibility.
- `moduleLoader.ts` remains the only filesystem/import/security authority. Its canonicalization, containment, symlink rejection, cycle handling, import order, source overlays, and limits were not changed; the only loader edit stores and passes the checked invocation token for model reuse.
- TypeScript execution/writeback, input validation, outputs, report/view/diagram emissions, serialization, function frames/returns, loops, mutation, and diagnostics continue through existing runtime helpers and result contracts.

## Compatibility and Parity Matrix

| Surface | S150 path and evidence |
| --- | --- |
| Linked executable blocks | Reuses S149 in-memory linked models and their private metadata; module/evaluator suites passed at focused scope. |
| Values, functions, loops, mutation, records/enums, measurements, DateTime/Complex | Existing runtime semantics retained behind the private adapter; focused evaluator, measurement, list, module, and TypeScript suites pass. |
| Enum and inherited-record runtime facts | First focused run had two new enum failures; resolved values/effective fields are now carried to adapted declarations. Both tests pass on retry. |
| TypeScript bridge and validation | Focused `typescriptBlocks.test.ts` passes, including enum objects, output validation, mutable writeback, and source locations. |
| Inputs, outputs, measurement data | Focused input/output/measurement suites pass. |
| Tables, charts, diagrams, renderer/report prep | Focused diagram, diagram HTML, renderer, and report-preparation suites pass; inline expression call sites now use the Langium-backed parser entry point. |
| Formatter | Existing formatter suite passes with structure parsed through `parseAmxStatements`. |
| Transpiler | Focused transpiler, graph, and golden suites pass; graph parsing already uses `parseDocumentText`, which routes executable AMX blocks through the Langium facade. |
| CLI and module security | Root/module tests pass at baseline; CLI continues through `loadEntryModule`. No filesystem/import policy code changed. |
| Public API and test sources | Public AST/checker/evaluator/loader/serialization contracts and all test files unchanged. |

## First Failures and Retries

- First authorized focused command returned **413 pass / 11 fail / 2,509 assertions** (424 tests). Nine failures are the inherited documentation/example group. Two new failures were enum runtime value checks (`preserves enum types while evaluating primitive values and implicit numbering`, and the TypeScript bridge enum-output case). Raw first output: `artifacts/focused-root-01.txt`.
- Cause: the new model adaptation did not carry checker-computed `resolvedValues`; the same compatibility checker also enriches record fields with inherited fields. The private adapter now transfers those derived facts when declarations match by source order, kind, and name.
- The identical focused command after repair returned **415 pass / 9 fail / 2,522 assertions**. The remaining nine matched the inherited group exactly; raw retry: `artifacts/focused-root-02.txt`.
- The same focused command after formatter routing and after inline-expression routing each returned **415 pass / 9 fail / 2,522 assertions**; raw runs: `artifacts/focused-root-03.txt` and `artifacts/focused-root-04.txt`. No retry was made for inherited failures.
- Desktop `bun run test` reproduced the inherited V0.12 RPC assertion after 9 guide/starter tests passed: `Expected Number, got Status` (`AMX3002`, `rpc-contract-check.ts:121`). No retry or repair.
- Desktop `bun run test:ui` reproduced the inherited Windows startup failure before tests: `'.' is not recognized as an internal or external command`. No retry or configuration edit.
- VS Code `bun run test` reported 31 passing / 1 failing at the inherited Windows `EBUSY` temp-workspace cleanup assertion. The Extension Host exited 0; no retry or test edit. Raw output: `artifacts/vscode-test-final.txt`.

## Verification

All handoff verification commands ran unchanged from their specified working directories. Runtime versions are stated above.

| Command | CWD | Result |
| --- | --- | --- |
| `bun test tests/evaluator.test.ts tests/modules.test.ts tests/typescriptBlocks.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/measurements.test.ts tests/measurementData.test.ts tests/diagram.test.ts tests/diagramHtml.test.ts tests/renderer.test.ts tests/reportPreparation.test.ts tests/formatter.test.ts tests/transpiler.test.ts tests/transpilerGraph.test.ts tests/transpilerGolden.test.ts tests/examples.test.ts tests/listSemantics.test.ts` | Repository root | Final: 415 pass / 9 inherited fail / 2,522 assertions; 424 tests. Four runs retained in artifacts. |
| `bun test` | Repository root | 834 pass / 9 fail / 6,146 assertions; 843 tests across 57 files. The nine failures match S149 exactly. Raw output: `artifacts/root-test-final.txt`. |
| `bun run build` | Repository root | PASS; diagram runtime generation and TypeScript compilation exited successfully. |
| `bun run typecheck` | `desktop-app/` | PASS; Hutch prepare and `vue-tsc --noEmit`. |
| `bun run test` | `desktop-app/` | FAIL at inherited V0.12 `AMX3002: Expected Number, got Status`; 9 guide/starter tests pass. |
| `bun run test:ui` | `desktop-app/` | FAIL before test execution; Windows webServer command not recognized. |
| `bun run build:web` | `desktop-app/` | PASS; 1,321 modules bundled; worker, Sharp runtime, and four PDF fonts staged. Raw output: `artifacts/desktop-build-web-final.txt`. |
| `bun run test` | `vscode-extension/` | 31 pass / 1 inherited EBUSY failure; VS Code 1.143.1 / Extension Host Node 24.21.0. Raw output: `artifacts/vscode-test-final.txt`. |
| `git diff --check` | Repository root | PASS; no output. |

VS Code host cache changes are recorded, not treated as source changes. The root suite's inherited nine failures were not modified or reclassified.

## Output and Cache Inventory

- Post-run inventory: 7,426 files / 1,979,319,263 bytes. Full per-file hashes are in `artifacts/post-run-inventory.csv`; comparison is in `artifacts/output-cache-delta.csv`.
- Delta totals: **436 added**, **42 content-changed**, **378 metadata-only**, **23 missing**. No cleanup/restoration occurred.
- Root `dist`: 4 added, 22 content-changed, 246 metadata-only. Root `node_modules/.cache/openamx-transpiler-tests`: 405 added, 21 metadata-only.
- `desktop-app/.hutch`: 1 metadata-only. `desktop-app/dist`: 1 content-changed, 63 metadata-only. `desktop-app/test-results`: 1 metadata-only.
- `vscode-extension/.vscode-test`: 26 added, 14 content-changed, 10 metadata-only, 23 missing metadata entries. `vscode-extension/dist`: 1 content-changed. `vscode-extension/out`: 1 added, 4 content-changed, 36 metadata-only.
- These are observed deltas, not presumed protected-output invariance. The missing entries are retained as reported by the inventory comparison; nothing was restored.

## S151 Runtime/Service Entry Contract

- S151 must consume the supported public parser/checker/evaluator and module-loader contracts. `evaluateDocument`, `evaluateDocumentEnvironment`, and `loadEntryModule` remain the stable runtime entry points; use the existing public `OpenAmxDocument`, result, diagnostic, and environment contracts.
- The private `src/language/amx-runtime.ts` registry and `evaluateDocumentNodesWithRuntimeModels` are S150 implementation details. S151 must not import them, generated `Model` types, Langium documents, or private Typir types, and must not expose those types through editor or desktop RPC.
- Keep `moduleLoader.ts` as the sole filesystem/import/security authority. S151 editor work may use only the S149-approved memory-only services and existing transport boundaries; editor/provider and desktop RPC migration remain separate.
- Before S151 starts, review this evidence and preserve S150's public API boundary, S149 declaration mappings, S148 ESM provider bundler/pinned runner, and all recorded residuals.

## Plan Corrections and Disposition

The blueprint did not explicitly call out checker-derived enum `resolvedValues` and inherited record fields when reusing freshly linked Langium models. The first focused run exposed this gap; the private runtime adapter now carries those facts without changing checker or public AST contracts. No product-semantic decision or module-loader policy amendment was needed.

The Product Owner accepted and closed S150 with recorded residuals. The root 834/9 result, desktop RPC/UI failures, VS Code 31/1 cleanup failure, and output/cache deltas remain visible. No release, publication, deployment, distribution, certification, or broader platform claim is made.
