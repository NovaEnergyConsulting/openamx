# Sprint 149 Builder Evidence: Langium Linking and Typir Type System

**Status: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-12-14, the
Product Owner accepted and closed Sprint 149 at the evidence scope recorded
below. The shared
semantic path now creates memory-only Langium documents from executable AMX
blocks already present in `OpenAmxDocument`, builds declaration scopes from
those documents and the existing admitted import context, and adapts Typir
types/inference/validation back to the existing checker contracts. No test
source, dependency manifest/lock, module-loader policy, public AST shape, or
evaluator was changed. The root suite matches the accepted S148 baseline;
desktop and VS Code retain their named inherited failures.

## Authority and Baseline

- Sprint 149 implementation and verification were explicitly authorized in
  this session. A later narrow amendment authorized only
  `vscode-extension/tsconfig.test.json` declaration path mappings for the
  existing Typir imports; the pinned runner, bundling script, output path, and
  all tests remain unchanged.
- Initial branch: `feat/create-V0.26`; initial tracked worktree was clean.
  Final HEAD: `e2139a789a6b8e24696de11be13ba906f6638252`.
- Host: Windows x64. Bun: `1.4.5`. The pinned VS Code host is `1.143.1`; its
  Extension Host runtime is Node `24.21.0`, corroborated by the host
  compile-cache path `v24.21.0-x64-c3a7e8f2` and S148's direct host evidence.
- S148 baseline: root `bun test` 834 passing / 9 failing / 6,146 assertions;
  desktop RPC `AMX3002: Expected Number, got Status`; desktop UI server
  startup failure on Windows; VS Code 31 passing / 1 failing at Windows
  `EBUSY` temp-workspace cleanup.
- **Preservation limitation:** pre-run inventories of ignored build outputs
  and caches were not captured before the first write-capable verification.
  Generated outputs and caches were left in place; nothing was cleaned,
  restored, or manually deleted. Exact before/after cache deltas are therefore
  unavailable for S149.
- No dependency installation, package/lock changes, explicit download, or
  manual network operation occurred. No release, publication, deployment,
  distribution, or platform-certification work was performed.

## Changed Files

- `src/language/amx.langium`
- `src/language/generated/ast.ts`
- `src/language/generated/grammar.ts`
- `src/language/amx-module.ts`
- `src/language/amx-linking.ts` (new)
- `src/language/amx-typir.ts` (new)
- `src/parser/langiumAdapter.ts`
- `src/typechecker/checkDocument.ts`
- `vscode-extension/tsconfig.test.json` (approved narrow amendment)
- `planning/sprints/0149-v26-langium-linking-typir-type-system/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`

`src/language/generated/module.ts`, `src/ast/types.ts`,
`src/runtime/moduleLoader.ts`, `src/editor/moduleAnalysis.ts`, package
manifests/locks, all test files, desktop sources, and VS Code provider/runner/
bundle files are unchanged. `planning/STATUS.json` is unchanged.

## Service Architecture

- The grammar declares `Identifier.target` as a Langium cross-reference to the
  generated `NamedDeclaration` union, including function parameters. The
  parser facade reads `target.$refText`, so the public `identifier.name`
  remains a string even before linking.
- `createAmxLangiumDocument(text, metadata)` uses
  `LangiumDocumentFactory.fromString` with an `EmptyFileSystem` service and a
  unique `memory:///` URI. Private WeakMap metadata records the canonical
  module identity supplied by the caller, executable-block index, and
  original-document source start. No file URI is opened by Langium.
- `linkAmxDocuments` indexes only the in-memory block documents it receives.
  `MapScope` combines their top-level declarations with the explicit
  `ModuleCheckContext` import names and built-ins. Function parameters and
  loop variables are scoped locally. Resolved Langium references are linked
  synchronously; unresolved-name diagnostics remain the compatibility
  checker's responsibility.
- `moduleLoader.ts` remains the only filesystem authority. Its canonical
  identities, contained source text, DFS order, import/re-export visibility,
  cycles, limits, and error isolation are not altered. Langium receives no
  workspace scan and no unadmitted path.
- `AmxTypeSystem` encodes every public `CheckedType` variant as a canonical
  Typir custom type: named, list, nullable, null, and measurement vectors.
  Typir's assignability service now decides checker assignability; list and
  nullable relations are registered by the AMX custom kind, and dimension
  vectors are normalized before identity comparison.
- Typir-Langium inference covers literals, identifiers, unary/binary and
  conditional expressions, ranges, lists, list access, records, fields,
  functions, unit attachment/conversion, and type tests. Existing AMX
  validation remains the fallback for contextual or domain-specific rules.
  Typir validation for annotated variable declarations maps to existing
  `AMX3002`/`AMX3007` codes/messages before the checker compatibility adapter
  returns public results.
- `checkDocument`, `checkingActivated`, `CheckedType`,
  `ModuleCheckContext`, `ModuleCheckResult`, and
  `checkDocumentWithRuntimePlan` keep their existing public shapes. The
  evaluator still reads the public AST; no runtime visitor migration is
  claimed.

## Compatibility Matrices

### Symbols and Modules

| Fact | Langium service input/output | Compatibility owner/result |
| --- | --- | --- |
| Local declarations | Indexes direct AMX declarations from supplied block documents in source order | Existing checker still determines duplicates, visibility, and declaration-order errors |
| Imported declarations | Scope entries come only from existing `ModuleCheckContext` maps | `moduleLoader.ts` still validates explicit imports, re-exports, containment, cycles, and limits |
| Built-ins | Internal scope stubs for known type/function/value names | Existing standard-library and built-in checker behavior remains authoritative |
| Function parameters/loop variables | Local scope entries; nearest scope wins | Existing function/loop validation continues to own semantic diagnostics |
| Unresolved references | Remain unlinked in the private Langium model | Existing `AMX3001`/module diagnostics retain message, file, and source position |
| External files | Never discovered by Langium | Only canonical, loader-admitted documents and existing editor caller text are analyzed |

### Types and Diagnostics

| Existing contract | Typir/Langium representation | Adaptation |
| --- | --- | --- |
| `{ kind: 'named', name }` | AMX custom named type | Converts back to the same `CheckedType` shape |
| `{ kind: 'list' | 'nullable', element }` | Recursive AMX custom type with registered assignability | Existing list covariance/null acceptance retained |
| `{ kind: 'null' }` | AMX custom null type | Existing contextual-null checks remain in checker |
| Measurement vector | Canonically keyed AMX custom measurement type | Dimension operations and dimension-canceling products retain existing results |
| `AMX3002`, `AMX3007` annotation mismatch | Typir assignability/validation fact | Existing code/message/source adapter emits the public diagnostic |
| Other AMX/module diagnostics | Existing checker/module adapter | No generic Langium diagnostic is exposed as a replacement |
| TypeScript runtime plan and binding maps | Existing `ModuleCheckResult`/runtime-plan structures | Returned unchanged; no evaluator or TypeScript bridge migration |

## First Failures and Repairs

All first failures were retained in this evidence text and in the command
transcripts produced by the session; no test assertion or failure was masked.

- Initial grammar probe warned that a cross-reference property named `name`
  is discouraged. It was renamed to `target`; the parser adapter uses
  `$refText`. A parser run passed 71/0 with 302 assertions. Langium also
  warned that the declaration union was an unused parser rule; it was changed
  to a type alias. Final `bun run generate:language` completed without
  warnings.
- Early root build found declaration-emission and unary Typir return-type
  errors (`TS4023`, `TS4094`, `TS2322`), followed by malformed class-boundary
  syntax while correcting them. The service was hidden behind
  `AmxTypirAdapter`, the unary rule now returns a Typir `Type`, and the root
  build passed. A later build found optional block-source and inference
  context typing errors; those were corrected and the build passed.
- The first checker inference test run failed at module loading because
  `streamAst` is not exported from Langium's package root. The implementation
  now traverses generated AST children without package-private imports.
- Initial kind-only expression mapping produced parser/type failures when
  nested expressions shared a start position. Mapping now keys by original
  position and AST kind, retains the outermost node, and includes the binary
  operator. Final focused type checking passed 11/0 with 47 assertions.
- First full root run: **832 pass / 11 fail / 6,114 assertions**. The nine
  inherited documentation/example failures remained, plus:
  `Unknown type 'ApparentPower'` from an eager Typir function return lookup,
  and `Expected a measurement value` when dimension-canceling arithmetic was
  inferred as `Measurement<1>`. Typir now defers unresolved function return
  types to the compatibility checker and maps an empty resulting dimension
  vector to `Number`.
- First focused measurement reproduction:
  `bun test tests/measurements.test.ts tests/measurementData.test.ts` reported
  **27 pass / 2 fail / 283 assertions**. The same command after the two local
  repairs reported **29 pass / 0 fail / 315 assertions**.
- The repaired full root run, and the final full root run after the private
  document-metadata addition, both reported **834 pass / 9 fail / 6,146
  assertions**. The nine failures match S148's inherited documentation/
  example group exactly.
- Initial VS Code `bun run test` stopped at `compile-tests`: Node-style
  resolution could not resolve the shared `typir`/`typir-langium` imports.
  After the user's explicit amendment, `tsconfig.test.json` maps those two
  public declaration barrels. An intermediate mapping to
  `typir-langium.d.ts` produced `TS2459` because the type-creator interface is
  exported by the package index, not that submodule; the mapping was corrected
  to `lib/index.d.ts`. No bundle or runner file changed.
- A `bun run build` invocation from `D:\Programming` reported
  `Script not found "build"`; rerunning from the explicit repository root
  passed. The failed invocation made no source changes.

## Verification

| Command | CWD | Runtime | Result |
| --- | --- | --- | --- |
| `bun run generate:language` | Repository root | Bun 1.4.5 | PASS; generated AST/parser refreshed after grammar changes |
| `bun test tests/parser.test.ts tests/modules.test.ts tests/dimensions.test.ts tests/isTypeChecking.test.ts tests/functionBodyTypeChecking.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/typescriptBlocks.test.ts` | Repository root | Bun 1.4.5 | PASS; 223 tests / 0 failures / 1,395 assertions |
| `bun test` first full run | Repository root | Bun 1.4.5 | FAIL; 832/11, 6,114 assertions; 9 inherited + 2 new measurement regressions |
| `bun test tests/measurements.test.ts tests/measurementData.test.ts` first reproduction | Repository root | Bun 1.4.5 | FAIL; 27/2, 283 assertions |
| `bun test tests/measurements.test.ts tests/measurementData.test.ts` after repairs | Repository root | Bun 1.4.5 | PASS; 29/0, 315 assertions |
| `bun test` final | Repository root | Bun 1.4.5 | FAIL at S148 baseline; 834/9, 6,146 assertions, 843 tests across 57 files |
| `bun run build` final | Repository root | Bun 1.4.5 | PASS; diagram runtime generation and `tsc` exited 0 |
| `bun run typecheck` | `desktop-app/` | Bun 1.4.5 | PASS; Hutch prepare and `vue-tsc --noEmit` |
| `bun run test` | `desktop-app/` | Bun 1.4.5 | FAIL at inherited V0.12 RPC assertion `AMX3002: Expected Number, got Status`; guide/starter tests 9/0, 112 assertions |
| `bun run build:web` | `desktop-app/` | Bun 1.4.5 | PASS; Vite 4,130 modules, `index` 2,996.31 kB (937.58 kB gzip), 27 guide files; existing >500 kB chunk warning |
| `bun run test` | `vscode-extension/` | Bun 1.4.5; VS Code 1.143.1 / Extension Host Node 24.21.0 | FAIL at inherited Windows `EBUSY` temp-workspace cleanup; 31 passing / 1 failing. `compile`, `compile-tests`, and `bundle-tests` passed; existing WASM `require.resolve` warning retained |
| `git diff --check` | Repository root | PASS | No output; run after evidence and planning records were updated |

Desktop `bun run test:ui` was not run; the S148 Windows web-server startup
failure remains an inherited residual. No EBUSY retry was attempted. The VS
Code test source, pinned runner, and approved ESM provider bundler remain
unchanged.

## Output, Cache, and Network Boundaries

- Generated grammar output is confined to `src/language/generated/`.
- Root build/test outputs, the authorized desktop Vite/worker/resources
  outputs, and VS Code `out/`/`.vscode-test/` changes were left in place.
  Temporary module workspaces were created/cleaned by the existing tests.
- Because there was no pre-run output/cache inventory, S149 cannot provide
  byte-for-byte output/cache deltas. This is an evidence limitation, not a
  claim that protected outputs were unchanged.
- No manual network or package/cache installation command was run. No
  generated output or cache cleanup/restoration was performed.

## S150/S151 Service Contract and Entry Criteria

- **Document creation:** `createAmxLangiumDocument(text, metadata)` accepts
  only executable block text already present in a parsed document and private
  metadata `{ moduleIdentity, blockIndex, sourceStart }`. It returns a
  `LangiumDocument<Model>` with a unique memory URI. Retrieve the private
  metadata through `getAmxLangiumDocumentMetadata`; no filesystem read is
  possible through this API.
- **Linking:** `linkAmxDocuments(documents, importedSymbols, builtinSymbols)`
  accepts only the caller's admitted documents and visible-name lists. It
  returns an index and link counts; unresolved references are not promoted to
  generic public diagnostics. `moduleLoader` continues to determine actual
  import/re-export visibility and canonical paths.
- **Types:** `amxTypir.isAssignable(actual, expected)` accepts and returns
  existing `CheckedType` values. `amxTypir.inferExpression(node, context)`
  returns `CheckedType | undefined`; the context supplies source-order
  identifiers, units, functions, named types, and fields. Callers must treat
  `undefined` as “use the compatibility checker or report unsupported
  inference,” not as a new AMX diagnostic.
- **Validation:** `amxTypir.validateNode(node, context)` returns only
  `{ code: 'AMX3002' | 'AMX3007', message }` issues. Original-document source
  locations and file identity remain the responsibility of the public
  checker adapter using `AmxLangiumDocumentMetadata`.
- **S150 entry:** consume only generated ASTs from loader-admitted module
  text; traverse those models in source order; do not move filesystem access,
  graph policy, runtime values, I/O, or evaluation semantics into Langium.
- **S151 entry:** use these services to request symbols/type facts and map
  diagnostics back through source metadata; preserve the VS Code LSP and
  desktop RPC transport boundaries. The approved ESM provider test path and
  pinned VS Code runner are inputs, not S149-owned integration targets.
- No private Typir implementation class or custom-kind internals are part of
  the service contract. Public checker/result shapes remain the supported
  consumer boundary.

## Plan Corrections and Residuals

- The S149 packet did not list the existing test compiler's declaration
  mapping file. `bun run test` exposed Node-style resolution errors for the
  new Typir imports; after explicit user approval, only
  `vscode-extension/tsconfig.test.json` gained `typir` and `typir-langium`
  declaration mappings. The approved provider bundle, runner, and tests did
  not change.
- No AMX product decision or public-contract amendment was needed. S148's
  root, desktop, and VS Code residuals remain as recorded. S150/S151, release,
  and platform-certification work are not included.
- Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
  2026-12-14. Preserve the root 834/9 baseline, desktop RPC failure, VS Code
  EBUSY cleanup failure, unrun Windows desktop UI startup check, and missing
  pre-run output/cache inventory. No release or platform-certification claim
  follows from this closeout.