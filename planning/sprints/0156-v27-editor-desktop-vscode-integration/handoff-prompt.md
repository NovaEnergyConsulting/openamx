# Sprint 156 Handoff Prompt: V0.27 Editor, Desktop, and VS Code Integration

You are the Builder for OpenAMX Sprint 156. Expose the S154/S155 catalog-backed
native API diagnostics, completions, and overload-aware signature help through
the existing VS Code LSP and desktop CodeMirror/typed-RPC surfaces.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`, including its `Plan corrections`,
  Executive summary, Readiness signals, and next Architect action.
- `planning/plan-openamxV27MasterSprintPlan.md` and all four documents in
  `planning/sprints/0156-v27-editor-desktop-vscode-integration/`.
- S154's `builder-evidence.md`, `src/numeric/nativeApi.ts`,
  `src/editor/completion.ts`, and `src/editor/signatureHelp.ts`.
- S155's `builder-evidence.md`, especially the accepted VS Code EBUSY
  residual, diagram bundle proof, and runtime/catalog behavior.

## Task Contract

- **objective**: Deliver consistent catalog-backed native completion,
  diagnostics, and overload-aware signature help through VS Code LSP and
  desktop CodeMirror's existing typed RPC.
- **owns**: After the Builder code gate, narrowly related shared editor
  facts/tests; `vscode-extension/src/lsp/server.ts` and
  `vscode-extension/src/test/providers.host.ts`; `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/mainview/App.vue`,
  `desktop-app/src/mainview/CodeEditor.vue`,
  `desktop-app/tests/rpc-contract-check.ts`, a focused
  `desktop-app/tests/ui/v27-native-api-editor.pw.ts` or existing directly
  relevant UI test, and S156 `builder-evidence.md` plus S156 planning-ledger
  entries.
- **must_not**: Do not change S155 runtime/catalog semantics, package
  manifests/lockfiles, grammar/AST, `moduleLoader.ts`, transpiler, docs/
  examples, `diagramBrowserRuntime.ts`, or editor workspace/security
  boundaries. Do not add a second desktop LSP, native package copies,
  arbitrary property access, or public `NativeResult`/`NativeGenerator`
  types. Do not repair the inherited VS Code EBUSY or Windows Playwright
  webServer startup issue under this sprint; do not clean/restore caches/temp
  data or claim visual acceptance from protocol/RPC tests.
- **acceptance**: Meet every criterion in `acceptance.md`: catalog-only
  nested completion, source-located diagnostics, all overloads preserved in
  VS Code and desktop signature help, accessible CodeMirror output,
  existing typed-RPC/request identity and LSP workspace/open-buffer behavior
  preserved, focused host/UI regressions, and honest treatment of EBUSY/UI
  runner residuals.
- **verification**: After separate code-gate and command/host authorization,
  run the exact root, desktop, and VS Code commands below; record runtimes,
  CWDs, test-count arithmetic, first failures/retries, OS temp/output
  inventories, and each evidence class. Do not retry solely to turn an
  inherited failure green.

## Builder Code Gate

Before changing any source, test, script, or app file, post a staged,
file-by-file plan with scope guards and acceptance criteria; stop and wait
for explicit approval of that Builder plan. Because this sprint touches two
editor surfaces, propose an operator review checkpoint between the shared/LSP
stage and desktop CodeMirror stage. Pack approval is not code-gate approval.
Obtain separate authorization for host/test/build commands, desktop UI
harness, caches/temp roots, retries, and any manual native interaction.

## Implementation Decisions

- Reuse S154 shared facts and the S155 catalog. Do not duplicate API paths or
  signatures in the LSP or desktop.
- Return every native overload through VS Code LSP. Extend the desktop RPC
  signature-help payload with a `signatures` array, `activeSignature`, and
  `activeParameter`, mirroring LSP semantics; CodeMirror displays all
  overload labels and marks the active signature/parameter accessibly.
- Preserve the desktop service's typed RPC, `path`/`revision` validation,
  active request identity, pending-edit ordering, and stale-response
  rejection. Desktop does not receive a second LSP transport.
- The current VS Code EBUSY results are accepted historical residuals:
  S155 had two 31/1 runs, S153 had 31/1, and S154 recorded a distinct 32/0.
  Keep every run separate. The prior desktop `test:ui` startup issue is
  historical and not a runner-fix authorization.
- Inventory `%TEMP%`/`%TMP%`, test-runner temp roots, caches, and the S155
  generated diagram runtime before tests/builds. The diagram file should
  remain 83,556 bytes with blob
  `09126f86625592e71b025e88ad542e78195677cb`; stop if its output changes.

## Verification Commands

Run only after separate authorization. Use repository root except where a
subdirectory is stated.

- Repository root:
  - `bun run check:native-api-catalog`
  - `bun test tests/editor.test.ts tests/nativeApi.test.ts`
  - `bun run build`
  - `bun test`
  - `git diff --check`
- `desktop-app/`:
  - `bun run typecheck`
  - `bun run test`
  - `bun run build:web`
  - `bun run test:ui`
- `vscode-extension/`:
  - `bun run test`

`bun run test:ui` may reproduce the inherited Windows webServer startup
failure; preserve the exact output and do not repair that runner. The VS Code
test may reproduce the accepted EBUSY cleanup residual. Run output/cache/temp
inventories before and after host suites. A blocked UI runner is not a
surface pass; service and host evidence must remain separately labeled.

## Builder Work

1. Record starting branch/commit/worktree, host/editor versions, package
   state, and pre-run cache/output/temp inventories.
2. Run the shared catalog consistency and focused root tests. Verify
   completion facts for `an.`, nested namespaces, `an.ndarray`, exclusions,
   and legacy functions.
3. Wire all core signature overloads through LSP. Add Extension Development
   Host tests for nested/incomplete native completion, diagnostics,
   overload arrays, active parameters, and existing built-in/local/imported
   help.
4. Extend the desktop `TextAnalysis` signature DTO and map overloads through
   the existing desktop service/RPC. Preserve revision/path/request identity
   checks. Update CodeMirror's accessible signature-help presentation and
   add RPC plus UI-harness regressions.
5. Stop for the agreed operator review checkpoint before proceeding to the
   second app surface if the approved staged plan requires it.
6. Run all authorized root, desktop, and VS Code commands. Preserve S155's
   EBUSY and historical desktop UI runner results. Record outcomes rather
   than repairing unrelated runners or forcing retries.
7. Compare pre/post inventories and diagram bundle hash/size; do not clean or
   restore. Update only S156 evidence and planning records, then submit exact
   changed files, test arithmetic, deviations, residuals, and evidence.
