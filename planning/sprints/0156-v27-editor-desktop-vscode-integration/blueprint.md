# Sprint 156 Blueprint: V0.27 Editor, Desktop, and VS Code Integration

## Approach

### 1. Establish the baseline and authority

- Read S154's catalog/editor facts, S155's runtime closeout, and the accepted
  VS Code EBUSY residual. Do not infer UI success from core facts or a build.
- Obtain separate Builder code-gate approval and Product Owner authorization
  for the staged file plan, test/build commands, Extension Development Host,
  desktop Playwright/CodeMirror harness, output/cache/temp roots, retry
  policy, and any native-window observation.
- Record branch/commit, tracked/untracked state, Windows/Bun/Node/VS Code
  versions, package state, and pre-run inventories for root caches/output,
  desktop `build`/`dist`/Hutch/test-results, VS Code `out`/`dist`/
  `.vscode-test`, resolved OS temp roots, and
  `src/renderer/diagramBrowserRuntime.ts`.
- Keep S155's diagram runtime output unchanged. The S155 file is 83,556 bytes
  and its bundle graph has 11 inputs with no `numpy-ts`; stop if a S156 build
  unexpectedly changes its generated output.

### 2. Verify the shared catalog contract

- Use `NATIVE_API_CATALOG` and `editorCompletionFacts`/
  `editorSignatureHelpFacts` as the single source of truth. Do not copy
  accepted API names, overloads, or exclusions into LSP or desktop tables.
- Confirm core completion supports root and nested prefixes and excludes
  catalog `EXCLUDE` paths. Confirm signature facts return all applicable
  overloads and the current active parameter.
- Preserve private result typing: never show `NativeResult<...>`,
  `NativeGenerator`, `NativeObject`, or package-internal types as AMX types.
  LSP signature labels may be derived from catalog signatures; any
  user-facing category normalization must reuse shared metadata.

### 3. Complete the VS Code LSP mapping

- In `vscode-extension/src/lsp/server.ts`, map every shared overload to an
  LSP `SignatureInformation` entry. Preserve parameter labels, active
  parameter, and an in-range active signature. Do not return only
  `fact.label` when `fact.overloads` is present.
- Keep LSP completion sourced from the shared facts, with LSP completion
  kinds, catalog-only candidate paths, nested namespace behavior, and the
  existing cancellation/open-document path.
- Keep diagnostics sourced from the current open document/module analysis.
  Unknown/excluded paths and invalid native calls must surface the shared
  source-located diagnostic ranges.
- Add Extension Development Host tests in
  `vscode-extension/src/test/providers.host.ts` for `an.`/nested completions,
  method-only wrappers, excluded/unknown calls, multi-overload signature
  help, active parameters in nested/incomplete calls, and legacy built-in/
  user-function help.

### 4. Complete desktop RPC and CodeMirror mapping

- Extend `TextAnalysis.signatureHelp` in `desktop-app/src/shared/rpc.ts` to
  carry a signature list, active signature, and active parameter while
  preserving the existing analysis request's `path`, `revision`, and result
  envelope.
- Map the shared core fact's `overloads` to this DTO in
  `desktop-app/src/bun/desktopService.ts`. When no overload list is present,
  return the existing single signature as a one-entry list. Use the shared
  active parameter and a deterministic in-range active signature; do not
  duplicate native signature definitions.
- Preserve App.vue's pending-edit sequencing, active document/revision
  checks, `requestIdentity`, and stale request rejection.
- Update CodeEditor.vue to display the provided native completion labels and
  all applicable overload signatures, with the active signature/parameter
  marked accessibly. Keep the UI on the existing typed RPC and CodeMirror
  integration; do not add an LSP transport.
- Extend `desktop-app/tests/rpc-contract-check.ts` for native completion,
  invalid-call diagnostics, nested prefixes, overload payload, and stale
  path/revision. Extend/add a Playwright test under
  `desktop-app/tests/ui/` for CodeMirror suggestions and signature help.
  Keep this UI harness separate from native Electrobun visual evidence.

### 5. Preserve shared editor behavior and boundaries

- Add or extend focused root tests in `tests/editor.test.ts` and/or
  `tests/nativeApi.test.ts` for native root/nested completion, ndarray
  wrappers, exclusions, and overload facts.
- Preserve existing built-in/local/imported function signatures and
  completions, field access, syntax recovery, Markdown/TypeScript fences,
  project/workspace containment, imported/unsaved buffer freshness, and
  stale response/cancellation behavior.
- Test that a document outside an executable AMX fence produces no native
  API completion/signature facts. Direct and excluded-call diagnostics must
  retain original source locations.

### 6. Validate and report the editor surfaces

- Run catalog consistency, focused shared tests, root build/full suite,
  desktop typecheck/test/web build and Playwright UI suite, and VS Code
  compile/Extension Development Host suite only after authorization.
- Inventory `%TEMP%`/`%TMP%` and actual host-test roots before VS Code and
  Playwright test runs. Preserve all first failures and retries; never clean
  or restore temp/cache data.
- Preserve S155 VS Code 31/1 EBUSY on two runs and S154's separate 32/0.
  If the same EBUSY occurs, keep it as an inherited residual; do not repair
  the host cleanup code. If desktop `test:ui` fails before tests, preserve
  that result without repairing its Windows webServer command.
- Compare pre/post `diagramBrowserRuntime.ts` size/hash and package graph.
  It must remain unchanged and free of `numpy-ts`.
- Record exact files, command/CWD, host versions, test-count arithmetic,
  failure/retry history, UI evidence class, and any BLOCKED/NOT RUN row in
  `builder-evidence.md`. Do not claim visual acceptance from RPC or host
  automation alone.

## Ownership and Boundaries

- Owned after Builder code-gate approval: shared editor facts/tests only if
  directly needed (`src/editor/completion.ts`,
  `src/editor/signatureHelp.ts`, `tests/editor.test.ts`,
  `tests/nativeApi.test.ts`); VS Code LSP mapping and host tests
  (`vscode-extension/src/lsp/server.ts`,
  `vscode-extension/src/test/providers.host.ts`); desktop signature DTO and
  service/UI mapping (`desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/mainview/App.vue`,
  `desktop-app/src/mainview/CodeEditor.vue`); focused RPC and UI tests
  (`desktop-app/tests/rpc-contract-check.ts`,
  `desktop-app/tests/ui/v27-native-api-editor.pw.ts` or an existing directly
  relevant UI test); and S156 Builder evidence/planning-ledger additions.
- Not owned: root or child manifests/lockfiles, grammar/AST, native runtime,
  `moduleLoader.ts`, transpiler, diagram runtime/source/build script, docs/
  examples, generic host cleanup, prior sprint evidence, release work.
- No desktop LSP or second native transport is allowed.

## Stop Conditions

- Stop before source/test changes until the Builder posts its staged
  file-by-file code-gate plan and receives explicit approval.
- Stop if exposing a native API requires changing S155 runtime/catalog
  semantics, widening public `CheckedType`, adding package/API copies, or
  changing desktop transport.
- Stop if a run would touch un-inventoried caches/temp roots or changes the
  S155 diagram runtime. Do not clean/restore output or test caches.
- If native VS Code or desktop UI interaction is unavailable, mark those
  observations BLOCKED/NOT RUN; do not infer them from service tests or RPC.
