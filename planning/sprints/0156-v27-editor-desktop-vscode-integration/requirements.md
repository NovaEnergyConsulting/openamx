# Sprint 156 Requirements: V0.27 Editor, Desktop, and VS Code Integration

## Document Status

Architect-prepared integration packet. Sprint 155 is ACCEPTED/CLOSED WITH
RECORDED RESIDUALS: the native runtime and shared catalog are implemented,
while two authorized VS Code host runs each recorded 31 passing / 1 failing
at the Windows `EBUSY` temporary-directory cleanup assertion. This is an
accepted runner residual, not a clean host pass or a native editor failure.
The packet authorizes planning only; obtain a separate Builder code-gate
approval before source, test, or configuration changes. No release,
publication, deployment, distribution, certification, or broader platform
authority is granted.

## Objective

Expose the shared `an` catalog's diagnostics, nested namespace completions,
and overload-aware signature help consistently through the VS Code LSP and
desktop CodeMirror's existing typed RPC. Preserve existing editor behavior,
workspace boundaries, unsaved-buffer freshness, request identity, and the
desktop transport architecture.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md) defines
  Sprint 156 scope and its dependency on S154's shared catalog.
- [S154 Builder evidence](../0154-v27-qualified-namespace-static-catalog/builder-evidence.md)
  and [shared native API catalog](../../../src/numeric/nativeApi.ts) define
  all 406 approved author-facing API paths, exclusions, signatures, and
  static result/Measurement rules.
- [S155 Builder evidence](../0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md)
  records the runtime behavior, diagram bundle exclusion, direct Node smoke,
  accepted VS Code EBUSY residual, and test baselines.
- The shared editor contracts are
  [completion facts](../../../src/editor/completion.ts) and
  [signature-help facts](../../../src/editor/signatureHelp.ts). Reuse these
  facts; do not add parallel API name/signature tables.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md) record S155 closeout and
  its plan corrections.

## In Scope

- Integrate catalog-backed completions, diagnostics, and signature help into
  the active VS Code Language Server path. Support root/nested prefixes such
  as `an.`, `an.linalg.`, `an.fft.`, `an.random.`, and `an.ndarray.`.
- Forward all applicable catalog overloads through the VS Code LSP
  `SignatureHelp` response, including labels, parameters, active parameter,
  and a valid active signature. Do not collapse the shared fact's overload
  list to a single signature.
- Preserve source-located static diagnostics for unknown/excluded native
  paths, invalid arity, invalid argument categories, and unsupported
  Measurement combinations. VS Code diagnostic ranges must point to the
  relevant AMX call/argument source.
- Expose the same shared completion/signature facts to desktop through its
  existing typed RPC and CodeMirror surface. Extend the `TextAnalysis`
  signature-help payload to carry all overload signatures and active
  indices; have CodeMirror present the available overload labels and active
  parameter accessibly.
- Preserve desktop request path/revision validation, `requestIdentity`,
  pending-edit ordering, stale-response rejection, and current project/
  workspace containment. Preserve VS Code open-document overlays,
  cancellation checks, and workspace scoping.
- Keep native completions confined to executable AMX regions. Preserve
  Markdown/TypeScript fence behavior, existing built-in/user/imported
  completion and signature help, ordinary field access, and existing
  diagnostics.
- Add focused shared-editor tests, desktop RPC/CodeMirror integration tests,
  and VS Code Extension Development Host tests for native completion,
  diagnostics, nested/incomplete calls, overloads, active parameters, and
  legacy behavior.
- Use at most the existing single desktop typed RPC transport. Do not add a
  desktop LSP client/server or package/API copies.

## Out of Scope

- Numerical adapter, value conversion, Measurement, dtype, random, or
  evaluator changes. These are covered by S155.
- Transpiler integration, language specification, examples, broad help
  content, or release preparation. These are later S157/S158 scope.
- A new desktop transport, unbounded workspace search, arbitrary JavaScript
  member access, new `numpy-ts` API paths, new package dependencies, or a
  public `NativeResult`/`NativeGenerator` type.
- Repairing the inherited Windows VS Code EBUSY cleanup behavior or desktop
  Playwright webServer startup behavior unless a separate, directly related
  defect is proven and separately authorized.
- Reopening or reclassifying S152-S155 test, cache, UI, or platform evidence.
  No release, publication, deployment, distribution, or certification work.

## Plan Corrections Carried Forward

- S155's private `NativeResult<...>` stays internal. Surface signatures and
  diagnostics must not leak private runtime-only types such as
  `NativeGenerator`, `NativeObject`, or private union encodings.
- S155's two VS Code host runs each failed 31/1 at Windows `EBUSY` while
  removing a temporary workspace directory. S153 had the same 31/1 result;
  S154 separately recorded 32/0. Preserve every run distinctly and do not
  rerun repeatedly to force a green result.
- S153's Windows desktop `test:ui` startup failure remains historical;
  S154 did not run it. If S156's UI runner fails before tests, classify it
  accurately and do not repair the unrelated runner under this scope.
- Before host tests, inventory resolved `%TEMP%`/`%TMP%`, actual test-runner
  temp roots, repository output/cache roots, and the generated diagram
  runtime. S155's `diagramBrowserRuntime.ts` is 83,556 bytes, built from
  11 inputs with no `numpy-ts`; it is not an S156 implementation target.
- Use the exact accepted root `numpy-ts@1.8.0`; no S156 package install or
  package metadata lookup is needed.

## Constraints and Baselines

- Obtain separate Product Owner authorization for the Builder's file-by-file
  plan, host/test/build commands, native/browser sessions, output/cache/temp
  roots, and retry policy. The Architect pack is not the Builder code gate.
- Record branch/commit, worktree state, OS/runtime/editor versions, and
  pre/post output/cache/temp inventories. Preserve first failures and
  approved retries; do not clean/restore outputs or caches.
- S155 baseline: root tests 869/0 across 59 files; focused runtime/static
  tests 54/0; diagram tests 28/0; root build and Node 22.23.2 smoke pass;
  desktop typecheck and web build pass, desktop tests 9/0 plus RPC; VS Code
  host suite 31/1 EBUSY on two runs. Keep S154's distinct 32/0 result.
- The diagram browser bundle should remain at the generated S155 behavior:
  no `numpy-ts` module and no unrequested diagram output change. If S156
  builds change its hash/size, stop and report rather than silently accepting
  the output.

## Deliverables

- Catalog-backed VS Code LSP completion, diagnostics, and overload-aware
  signature help, with Extension Development Host regression coverage.
- Desktop CodeMirror typed-RPC payload and UI handling for native completions
  and all signature overloads, with RPC contract and applicable UI tests.
- Focused regressions for fresh open buffers, request/revision identity,
  nested/incomplete calls, direct source ranges, exclusions, and preserved
  Markdown/TypeScript behavior.
- S156 Builder evidence with exact file list, host versions, test arithmetic,
  commands/CWDs, first failures/retries, output/cache/temp inventories, and
  any blocked visual/UI rows.
