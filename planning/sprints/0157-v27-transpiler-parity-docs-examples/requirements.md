# Sprint 157 Requirements: V0.27 Transpiler Parity, Documentation, and Examples

## Document Status

Architect-prepared implementation and documentation packet. Sprint 156 is
ACCEPTED/CLOSED WITH RECORDED RESIDUALS: its final VS Code host suite reported
32/1 at the Windows EBUSY cleanup assertion, and the desktop Playwright
runner failed before tests started. Neither is a clean host/UI pass. Sprint
157 consumes the accepted S154 catalog and S155 runtime without reopening
either runner residual. This packet is not approval to begin code changes:
the Builder must present a file-by-file plan and wait for explicit approval
at the code gate. No release, publication, deployment, distribution,
certification, or broader platform authority is granted.

## Objective

Lower qualified `an` calls through the shared `openamx/transpiler-runtime`
boundary and prove generated TypeScript matches interpreter behavior for the
accepted numerical API. Publish the V0.27 specification, update root/desktop/
VS Code documentation, and add a numerical-computing example consistent with
the accepted inventory and S155 Measurement/runtime boundaries.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md) is the
  authority for S157 scope and the S158 closeout dependency.
- [S153 Builder evidence](../0153-v27-numpy-ts-qualification/builder-evidence.md),
  [callable inventory](../0153-v27-numpy-ts-qualification/api-inventory.csv),
  [inventory notes](../0153-v27-numpy-ts-qualification/api-inventory-notes.md),
  and the accepted package record define the complete API boundary.
- [S155 Builder evidence](../0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md),
  [runtime adapter](../../../src/runtime/nativeApiRuntime.ts),
  [native catalog](../../../src/numeric/nativeApi.ts), and
  [transpiler runtime](../../../src/transpilerRuntime.ts) define runtime
  semantics, the diagram isolation boundary, private result handling, and
  evaluation-scoped seeded generators.
- [S156 Builder evidence](../0156-v27-editor-desktop-vscode-integration/builder-evidence.md)
  records editor integration and its accepted VS Code EBUSY and desktop UI
  startup residuals.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the
  [Architect briefing](../../ARCHITECT_BRIEFING.md) provide the current
  closeout/readiness context and plan corrections.
- The production package remains exactly `numpy-ts@1.8.0`. S157 does not
  update package manifests or lockfiles.

## In Scope

- Lower every catalogued qualified native call rooted at `an` through a
  shared helper exported by `openamx/transpiler-runtime`. Generated modules
  must not import `numpy-ts` or dispatch by arbitrary JavaScript property
  lookup. Preserve the existing transpiler runtime import boundary.
- Reuse S155's runtime adapter, catalog, conversion, Measurement, Complex,
  error, and exclusion semantics. Do not add a second implementation of
  package dispatch or a transpiler-only interpretation of an operation.
- Produce strict-TypeScript-compilable generated code for native calls,
  including scalar, list, nested list, multi-result, Boolean, Complex,
  Measurement, and private `NativeResult<...>` alternatives. Generated
  TypeScript may use internal safe unions/casts, but must not publish
  `NativeResult`, `NativeGenerator`, `NativeUnknown`, `NativeObject`, or
  package-internal types in exported AMX declarations or results.
- Add narrowly scoped native result-shape inference to the shared catalog and
  checker for scalar-preserving operations and seeded random operations with
  optional `size`. Scalar inputs to calls such as `an.abs(value)` and
  `an.multiply(value, 3)` infer scalar AMX results; list inputs infer
  corresponding list results. For random calls, omitted `size` infers the
  scalar element type, while a statically present numeric `size` infers a
  one-dimensional list. Keep private `NativeResult<...>` for genuinely
  ambiguous result shapes/categories; do not broaden public `CheckedType`.
- Give each top-level generated `run()` invocation a fresh native execution
  context. The same context is shared across generated imported modules and
  user-defined functions within that run; separate `run()` invocations have
  independent module and Generator state. Do not place Generator state in a
  module-global singleton.
- Keep `NativeGenerator` evaluation-scoped and non-serializable. Transpiled
  code can pass a valid internal handle to later random calls in the same run,
  but may not export, return, serialize, or place the handle into a view.
- Preserve the S155 FFT/Complex Measurement decision:
  `fftshift`/`ifftshift` are the only FFT-namespace operations accepting
  Measurements, and they preserve each Measurement leaf; other FFT calls
  reject Measurement input; Complex results remain Complex.
- Prove interpreter/transpiler parity for representative native operations
  and user functions: numeric array calculations, scalar and nested-list
  outputs, Boolean/Complex results, Measurement normalization and derived
  units, explicit seeded random sequences, native calls inside local and
  imported `fn` functions, error codes/source contexts, and table/chart
  values derived from native results.
- Preserve AMX list parameter deep-copy semantics, list alias/mutation
  behavior, imported immutability, and output serialization. Do not expose
  mutating `numpy-ts` functions excluded by the S153 inventory.
- Do not modify the S155 runtime adapter to address the newly reported
  `an.allclose` optional-argument failure. The separate S155 runtime replan
  owns that defect. Use a different verified predicate such as
  `an.array_equal` in S157 parity examples/tests; if the V0.27 specification
  mentions `an.allclose`, state that omitted optional tolerance arguments
  remain a known implementation limitation pending that separate fix.
- Add `docs/language-spec-v0.27.md` as an additive specification. Document
  qualified `an` syntax, catalog/versioning and exclusions, values/shapes/
  broadcasting, dtype, Measurement behavior including the FFT exception,
  explicit Generator use, errors, list semantics, interpreter/transpiler
  parity, and supported-host limitations.
- Update root `README.md`, `desktop-app/README.md` and in-app
  `help-content.json`, and `vscode-extension/README.md` where needed. Keep
  compatibility claims limited to recorded evidence; do not claim clean S156
  UI/host acceptance.
- Add `examples/18_Numerical_Computing_with_Native_API.amx` and update
  `examples/00_Table_of_Contents.amx`. The example must use only catalogued
  APIs, avoid Measurement input to FFT except shifts, use explicit random
  seeds, and be exercised both by the interpreter and generated TypeScript.
- Add focused regression coverage to `tests/transpiler.test.ts` and
  `tests/examples.test.ts` (and directly related S155 runtime tests only if
  necessary) for generated code compilation/execution, parity, private type
  containment, per-run Generator isolation, imports, and documented example
  behavior.

## Out of Scope

- Changes to the `numpy-ts` version, package manifests/lockfiles, S154
  grammar, S155 runtime algorithms, Measurement policy, or public
  `CheckedType` surface. S157 owns only the narrow catalog/result-shape
  metadata and checker inference specified above. If implementation reveals
  a runtime defect, stop and request a separately scoped change rather than
  silently altering S155 semantics.
- Fixing or reclassifying the S155 `an.allclose` optional-argument runtime
  defect. The Lead Developer assigned it to a separate S155 runtime replan.
- VS Code/desktop editor feature implementation, new LSP/RPC messages,
  desktop LSP transport, visual redesign, or another editor UI feature.
- Arbitrary package imports in raw TypeScript fences, Markdown interpolation
  execution changes, changes to `moduleLoader.ts`, diagrams, renderers, or
  report formats.
- New package/API entries, a public ndarray or generator type, unseeded
  randomness, non-catalogued property access, mutating native operations,
  BigInt, path-based I/O, async package calls, or undocumented unit behavior.
- Repair of the accepted VS Code EBUSY or desktop Playwright startup
  residuals. Do not reopen/reclassify S152-S156 evidence.
- Repair or reclassification of the S155 `an.allclose` runtime defect. S157
  may use `an.array_equal` for a distinct verified parity case, but must not
  present it as a substitute test proving `allclose` works. Preserve the
  known limitation for the separately authorized S155 runtime replan.
- Publication, release, version bumping, deployment, distribution,
  certification, or claims beyond the tested surfaces.

## Plan Corrections Carried Forward

- The initial S157 scope excluded the checker, but transpilation is blocked
  before emission when scalar native calls are inferred as lists and
  explicit random `size` results remain `NativeResult<array|number>`. The
  Lead Developer authorized a narrow checker/result-shape replan: infer
  scalar/list shape only for catalogued scalar-preserving operations and
  explicit random `size` overloads, retaining conservative private results
  elsewhere. The initial code gate did not approve these checker/catalog
  changes; obtain a fresh gate.
- S155 had to add validation for private `NativeResult<...>` alternatives in
  inferred/nested result positions without making them public, and preserve
  all Boolean/Complex/Number result categories through the catalog. S157 must
  test the same boundaries in generated TypeScript; do not infer safety from
  the interpreter tests alone.
- S155's Node 22 smoke required a narrow ESM resolver for extensionless
  generated imports. Prefer the existing transpiler test's strict compiler
  and Bun execution path for parity tests; if a Node smoke is added, keep its
  resolver narrow and record it.
- S156's desktop UI runner failed before Playwright startup and the final VS
  Code host suite remained 32/1 EBUSY. Preserve both residuals. Do not spend
  S157 attempts on unrelated runner fixes, and do not claim visual acceptance
  from RPC, builds, or Extension Host tests.
- S157 Stage 2 exposed `TypeError: undefined is not an object` in S155's
  `an.allclose` path when optional tolerances are omitted. The Lead Developer
  directed a separate S155 runtime replan. Do not change that runtime in
  S157; use a verified alternative in parity/example scenarios and mark the
  defect as an implementation limitation without removing `allclose` from
  the catalog.
- The authorized CLI example-transpile command returned AMX6001 because
  `./dist/v27-numerical-computing` already existed (26,397 bytes, SHA-256
  `03CAFE04E91119DAA33E746E3FBF4F8CE550B4C4F9E5F1E0FF11C1596454520F`).
  No overwrite occurred. Per the Lead Developer's disposition, preserve this
  as a residual; do not create or authorize another output path, rerun the
  file-writing command, or claim CLI file emission was validated. The
  strict-compiled generated-code tests remain separate evidence.
- S155's diagram bundle must remain free of `numpy-ts`; native runtime calls
  are not enabled in dynamic diagram frame evaluation. Use precomputed AMX
  values where a diagram consumes a numerical result.

## Constraints and Baselines

- Obtain separate Builder code-gate approval for exact files and scope before
  source/test changes. Obtain any additional authorization needed for builds,
  host tests, and inventories. The authorized CLI output attempt found its
  configured target already existed and returned AMX6001 without overwriting
  it. The Lead Developer's disposition is to retain this as a residual; no
  fresh CLI output artifact is required or authorized. Do not overwrite the
  existing file or select another output path.
- Record branch/commit, worktree state, runtime versions, and pre-run
  inventories for root `dist` and caches, relevant test artifacts, desktop
  build/Hutch/dist/test roots, VS Code `out`/`dist`/`.vscode-test`, resolved
  OS temp roots, and `src/renderer/diagramBrowserRuntime.ts`.
- Preserve S156 baselines: root 869/0; focused root editor/native tests
  47/0; desktop typecheck, RPC/service tests 9/0, and web build pass; VS Code
  final host suite 32/1 EBUSY; desktop `test:ui` failed before startup.
  Earlier VS Code runs and S153/S154 outcomes remain distinct historical
  evidence.
- The generated diagram runtime must remain the S155 version:
  83,556 bytes, Git blob `09126f86625592e71b025e88ad542e78195677cb`,
  SHA-256 `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`,
  with 11 bundle inputs and no `numpy-ts`. If an authorized build changes it,
  stop and report; do not restore or silently accept it.
- Keep raw generated TypeScript, test logs, and outputs in approved,
  inventoried roots. Do not clean/restore caches/temp data or suppress
  failures/retries.

## Deliverables

- Catalog-backed native-call lowering through `openamx/transpiler-runtime`,
  strict TS compilation, interpreter/transpiler parity tests, private
  run-scoped Generator handling, and error identity coverage.
- `docs/language-spec-v0.27.md`, updated root/desktop/VS Code documentation,
  a numerical-computing AMX example, and the updated examples table of
  contents.
- Builder evidence with exact changed files, commands/CWDs, test arithmetic,
  generated TS and parity outcomes, host residuals, inventories, first
  failures/retries, and no release claim.
- Catalogued result-shape rules and focused checker tests for scalar
  elementwise calls and seeded-random `size` overloads, without changing
  public AMX type semantics.
