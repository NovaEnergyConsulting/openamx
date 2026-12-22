# Sprint 156 Acceptance Criteria

Sprint 156 is complete when the S154/S155 shared native API behavior reaches
both editor surfaces through their existing integrations, with overload-aware
signature help and source-located diagnostics, while all existing editor and
workspace behavior remains intact. No second desktop LSP, numerical runtime
change, or release authority is included.

## Shared Catalog Behavior

- Core editor facts continue to use the shared catalog only. Native
  completions include `an.` root paths, nested namespaces such as
  `an.linalg.` / `an.fft.` / `an.random.`, and method-only
  `an.ndarray.` wrappers. Excluded paths and arbitrary properties are not
  offered.
- Shared signature help includes all applicable catalog overloads and the
  correct active parameter for nested, incomplete, and comma-separated calls.
  Private `NativeResult<...>` and `NativeGenerator` implementation types are
  never shown as public AMX types.
- Unknown/excluded native paths, arity errors, and invalid argument
  categories produce source-located diagnostics through each surface.

## VS Code LSP

- The LSP completion response contains the shared catalog's native candidates
  with appropriate completion kinds for functions/namespaces.
- LSP `textDocument/signatureHelp` forwards all applicable overloads,
  parameter labels, active parameter, and a valid active signature; it does
  not collapse an overload list to only the first shared fact.
- Extension Development Host tests exercise native nested completion,
  method-only wrappers, diagnostic ranges, multi-overload signature help,
  active parameter in nested/incomplete calls, and preserved built-in/local/
  imported function behavior.
- Open-buffer freshness, cancellation, workspace bounds, and Markdown/
  TypeScript fence behavior remain unchanged.

## Desktop RPC and CodeMirror

- `TextAnalysis.signatureHelp` carries every applicable signature, active
  signature, and active parameter through the existing typed RPC. A
  non-overloaded signature remains representable as a one-entry list.
- Desktop CodeMirror displays nested native completion results and all
  supplied overload labels; the active signature and parameter are exposed
  accessibly. No secondary LSP transport is introduced.
- RPC contract tests verify native paths, exclusions/diagnostics, overload
  payloads, path/revision checking, and stale result rejection. CodeMirror UI
  tests verify that the completed DTO is surfaced in the editor harness.
- Active document identity, pending edits, unsaved buffers, project
  containment, source ranges, and cancellation/stale-request behavior remain
  intact.

## Compatibility and Validation

- Root focused tests, root build/full suite, desktop typecheck/test/web build,
  desktop UI suite, and VS Code host suite are run and reported with exact
  counts, CWDs, and first failures/retries. A suite not run or blocked is
  classified honestly.
- Preserve S155's two VS Code host runs at 31/1 EBUSY and S154's distinct
  32/0 run. An EBUSY cleanup failure is not silently repaired or reported as
  a feature failure. Preserve S153's desktop Windows UI startup issue; if
  S156's UI runner still fails before tests, report it as BLOCKED at runner
  startup without unrelated runner repairs.
- Pre/post inventories include root caches/output, desktop build/Hutch/test
  outputs, VS Code `out`/`dist`/`.vscode-test`, resolved OS temp roots, and
  `diagramBrowserRuntime.ts`. No cleanup/restoration occurs. The diagram
  output remains at the S155 generated version, 83,556 bytes
  (`09126f86625592e71b025e88ad542e78195677cb`) and the bundle graph remains
  free of `numpy-ts`; any change is stopped and reported.
- UI automation, Extension Host tests, RPC/service contracts, and any manual
  native visual observations are recorded as distinct evidence classes.
  No visual pass is inferred from service or protocol results.
- `git diff --check` passes, exact changed-file list and test arithmetic are
  recorded, and no runtime/transpiler/docs/release scope is added.

## Residual Disposition

- If the inherited VS Code EBUSY or desktop webServer startup issue prevents
  a clean host/UI result, preserve the raw outcome and evidence. Do not make
  a clean suite a precondition for claiming the native API code paths work,
  but do not claim a clean host/UI pass. Submit any remaining residual for
  separate Product Owner disposition.
