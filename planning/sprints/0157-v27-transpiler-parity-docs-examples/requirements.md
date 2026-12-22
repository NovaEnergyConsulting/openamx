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

- Changes to the `numpy-ts` version, package manifests/lockfiles, S154 grammar
  or catalog surface, S155 runtime algorithms, Measurement policy, or public
  type system. If implementation reveals a runtime defect, stop and request a
  separately scoped change rather than silently altering S155 semantics.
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
- Publication, release, version bumping, deployment, distribution,
  certification, or claims beyond the tested surfaces.

## Plan Corrections Carried Forward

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
- S155's diagram bundle must remain free of `numpy-ts`; native runtime calls
  are not enabled in dynamic diagram frame evaluation. Use precomputed AMX
  values where a diagram consumes a numerical result.

## Constraints and Baselines

- Obtain separate Builder code-gate approval for exact files and scope before
  source/test changes. Obtain any additional authorization needed for the
  CLI example-transpile output, builds, host tests, and inventories.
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
