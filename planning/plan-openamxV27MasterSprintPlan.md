# OpenAMX V0.27 Master Sprint Plan

## Problem and Proposed Approach

V0.27 integrates `numpy-ts` as OpenAMX's native numerical API so authors can
express vectorized calculations, multidimensional arrays, statistics, linear
algebra, transforms, random sampling, and related numerical algorithms in AMX.
The API is exposed under the reserved `an` namespace (`an.linalg.inv(...)`),
with AMX lists remaining the public data contract and `numpy-ts` arrays used
only as runtime backends.

The Product Owner's V0.27.0 request in this planning session is the
authoritative feature brief; no separate V0.27 brief file was found. The
current plan basis is [V0.26](plan-openamxV26MasterSprintPlan.md) and its
accepted Sprint 152 closeout in [planning state](state.md),
[planning decisions](decisions.md), and the
[S152 closeout packet](sprints/0152-v26-integrated-parity-closeout/).
S152 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. `planning/STATUS.json` is
stale and does not determine sprint numbering.

The current npm registry identifies `numpy-ts@1.8.0` as latest, with MIT
license and Node `>=22`; its API reference reports 476 of 507 NumPy functions
implemented and documents 100+ chainable ndarray methods. Reconfirm the latest
stable version at implementation start, then pin the exact release and lock
the dependency. See the [numpy-ts API reference](https://numpyts.dev/latest/api/overview.md),
[random API](https://numpyts.dev/latest/api/random/overview.md), and
[npm package metadata](https://registry.npmjs.org/numpy-ts/latest).

Implement a version-scoped API catalog and a single runtime adapter, then
extend language parsing, static analysis, editor services, and TypeScript
transpilation to use the same `an` contract. Keep existing AMX values,
Measurement rules, list mutation/copy behavior, and error/source-location
contracts. Qualify the package in root Bun, Node, desktop worker/web, and VS
Code bundles before committing to production integration.

## Confirmed Product Decisions

- **Library baseline:** Use the latest stable `numpy-ts` release when
  implementation begins and pin its exact version. Research at plan drafting
  found `1.8.0`, which declares Node `>=22`; the version is a planning baseline,
  not permission to float the dependency.
- **Sprint 153 candidate decision:** On 2026-12-22, the Product Owner accepted
  the S153 GO recommendation for the exact `numpy-ts@1.8.0` candidate. S154
  may plan its root production dependency and static catalog; implementation
  remains subject to the Builder's separate code gate. Do not upgrade if a
  newer stable release appears without a new Product Owner decision.
- **API boundary:** Expose the pinned package's public callable numerical API,
  including submodule functions and ndarray instance methods. Record every
  callable as included or explicitly excluded in a versioned API inventory.
- **Namespace and syntax:** Use `an` as the root namespace in place of `np`,
  for example `an.linalg.inv(matrix)`. Do not add a `np` alias. Expose ndarray
  methods through `an.<namespace>.<function>` where an equivalent exists and
  through `an.ndarray.<method>(list, ...)` for remaining methods; do not add
  receiver-call syntax such as `list.reshape(...)`.
- **Array contract:** AMX lists and nested lists remain the standard public
  representation. Convert to `numpy-ts` arrays only while evaluating a call;
  convert array results back to nested AMX lists and scalar results to AMX
  scalar values. Shape is represented by list nesting.
- **Dtype contract:** Dtype is per call. Honor explicit dtype arguments,
  infer dtype whenever an AMX list is adapted, and do not attach hidden dtype
  metadata to list identities or serialized values. BigInt dtypes are not
  supported and must fail explicitly.
- **Measurements:** Arrays of Measurements have one dimension vector;
  compatible display units may differ between elements. Support unit-aware
  operations where the result has defined dimensional semantics using existing
  AMX rules. Do not silently strip units; reject incompatible, dimensionless-
  only, or undefined unit combinations with source-located AMX diagnostics.
- **S155 FFT/Complex Measurement decision:** Reject Measurement inputs to all
  `an.fft.*` operations except value-preserving `an.fft.fftshift` and
  `an.fft.ifftshift`. These shifts preserve each Measurement's value and unit;
  Complex FFT results remain Complex and are never wrapped as Measurements.
- **Randomness:** Require an explicit seeded generator created with
  `an.random.default_rng(seed)`, passed to random operations through the
  `an.random` namespace. Do not use implicit process-global state or
  time-seeded defaults.
- **List behavior:** Preserve existing AMX list identity and mutation rules.
  `add`/`remove` mutate a named mutable list and aliases observe the change;
  list parameters are deep-copied at user-function boundaries; imported lists
  remain immutable. Adapt mutating numpy-ts calls to these same rules.
- **Transpilation and surfaces:** AMX calls must behave equivalently in the
  interpreter and generated TypeScript. Integrate the shared API into language
  services and both desktop and VS Code editor surfaces, with related language
  documentation and examples.
- **Release authority:** This plan authorizes implementation, documentation,
  and verification only. Packaging for publication, publication, deployment,
  distribution, certification, and broader platform claims remain separately
  controlled.

## Recommended Architecture

- **Versioned API catalog:** At S153, inventory callable exports, namespaces,
  signatures, overloads, return categories, ndarray-method wrappers, and
  unsupported exports from the pinned package. Generate or maintain one
  strongly typed catalog consumed by runtime dispatch, type checking,
  completion, signature help, and transpilation. Add a check that detects
  missing or stale catalog entries when the package version changes. Do not
  continue the current pattern of independent built-in name/signature lists.
- **Qualified calls:** Extend the grammar and AST with a qualified native-call
  name while retaining existing bare AMX function calls. Resolve the reserved
  `an` root and namespace path as a native API symbol, not as arbitrary
  JavaScript property access. Preserve normal field access, user functions,
  imports, diagnostics, and original source locations.
- **Runtime adapter:** Keep `numpy-ts` imports behind a focused OpenAMX
  adapter. Convert rectangular numeric/Boolean/Complex list trees to backend
  arrays; preserve dimensions, dtype arguments, and source context; normalize
  returned arrays and scalars to AMX values. Reject unsupported values,
  ragged arrays, BigInt conversions, and invalid shapes explicitly. Preserve
  package error causes while attaching AMX file/line/column diagnostics.
- **Measurement adapter:** Carry one dimension vector and a selected display
  unit through each homogeneous Measurement array. Normalize compatible input
  units to physical values for backend work, apply dimensional rules per
  operation, then reconstruct Measurement outputs. Reuse existing
  `MeasurementUnit`, physical-value conversion, composition, and power helpers.
  Follow current aggregate behavior where applicable: `sum`/`mean` use the
  first display unit; `min`/`max` preserve the selected value's unit; empty
  typed aggregates use a canonical visible unit. For elementwise and
  higher-order operations, define deterministic result-unit rules in S153
  before implementation.
- **Mutation and random state:** Resolve mutable list arguments at the AMX
  call site so in-place operations preserve aliases and imported-list
  immutability. Keep generator handles evaluation-scoped and non-serializable;
  require an explicit seed and generator argument so separate evaluations do
  not share random state.
- **Editor and transpiler integration:** Route completion, signature help,
  static validation, and diagnostics through the shared catalog. Lower
  qualified native calls into the existing transpiler runtime builtin
  boundary, preserving source and argument contexts; do not emit direct
  `numpy-ts` imports into each generated module.
- **Package/runtime qualification:** Keep one root dependency unless direct
  bundle evidence requires another placement. Verify the pinned package and
  its WASM/backend behavior with root Bun, supported Node, VS Code's Node 22
  server bundle, desktop's Bun worker, and the browser/Vite build. The
  package's Node `>=22` declaration intersects the V0.26 runtime floor, but
  does not by itself prove bundler or runtime compatibility.

## Confirmed Scope

### Language and Native API

- Parse and statically validate `an` namespace calls, including nested
  namespaces such as `an.linalg.*`, `an.fft.*`, and `an.random.*`.
- Provide argument and result typing for every callable in the approved API
  inventory. Include useful completions, signature help, and source-located
  diagnostics for invalid arity, argument types, shapes, and unsupported
  values.
- Expose the callable API by namespace and provide `an.ndarray` wrappers only
  where an ndarray method has no equivalent standalone/module function.
- Keep ordinary AMX lists as the canonical values between calls. Explicit
  dtypes apply to a call and are not retained on a returned list.

### Numerical Runtime and Measurements

- Cover eligible synchronous, in-memory API families in the pinned package:
  creation, arithmetic, exponential/logarithmic and trigonometric functions,
  rounding, shape/manipulation, reductions/statistics, linear algebra,
  comparison/logic, sorting/search, set/bitwise operations, indexing,
  gradients/differences, polynomials, random generation, FFT, utilities, and
  ndarray methods.
- Preserve nested shape, broadcasting, scalar-return behavior, supported
  dtype conversions, deterministic explicitly-seeded random generation, and
  AMX error/source-location contracts.
- Apply unit-aware behavior where dimensionally defined, including
  compatible-unit normalization, dimensionless-only operations, and derived
  units. Preserve the existing affine-unit and arithmetic restrictions.
- Preserve AMX list aliasing, mutation, function-argument copying, imported
  value immutability, and output/serialization behavior.

### TypeScript Transpiler and Editor Surfaces

- Make transpiled `an` calls match interpreter values, Measurement behavior,
  random state, mutation behavior, and source-located failures.
- Add the shared API to VS Code and desktop completion, signature help,
  diagnostics, and documentation surfaces. Preserve existing project/workspace
  boundaries, unsaved-buffer freshness, and typed desktop RPC behavior.
- Keep raw `ts` fences and Markdown behavior unchanged; the confirmed
  transpiler requirement covers AMX expressions lowered to generated
  TypeScript, not arbitrary package imports inside user-authored TypeScript.

### Documentation and Examples

- Add a V0.27 language-spec document describing qualified `an` calls,
  array/list and dtype behavior, Measurement dimensional rules, explicit
  random generators, mutability, supported API inventory, and exclusions.
- Update the root, desktop, and VS Code help/documentation where needed.
- Add a focused numerical-computing example with interpreter and transpiler
  coverage, and update the example table of contents.

## Explicit Exclusions

- Path-based numpy-ts file I/O and async-only APIs. Keep AMX evaluation
  synchronous and preserve OpenAMX's controlled filesystem/input/output
  boundaries. Include synchronous in-memory APIs where AMX values can
  represent their inputs and outputs.
- BigInt-backed dtypes and unsupported values that cannot be represented by
  current AMX scalars/lists. Report these as explicit errors; do not coerce
  lossy values silently.
- Implicit/global random-state functions or unseeded random behavior. Random
  operations require the explicit `Generator` contract above.
- Unit behavior where no mathematically defined rule exists; never discard
  Measurement units to make a backend call succeed.
- A new general-purpose `NDArray` value type, persistent hidden dtype
  metadata, JavaScript property/method invocation, or a `np` alias.
- Changes to unrelated renderer/report formats, module loading/security,
  existing measurement rules, `ts` fence semantics, or editor workflows.
- Publication, deployment, distribution, certification, or claims beyond
  directly verified runtimes and platforms.
- Reopening or reclassifying accepted V0.26 residuals.

## Sprint Sequence

V0.26 Sprint 152 is the latest accepted closeout. V0.25 Sprint 146 and V0.26
Sprints 147-152 are closed. The Product Owner accepted S153's GO recommendation
for `numpy-ts@1.8.0`, S154 and S155 with recorded residuals, and S156 with
recorded VS Code EBUSY and desktop UI-runner residuals on 2026-12-22;
**Sprint 157 is next**. Keep all S152-S156 evidence and residuals unchanged.

### Sprint 153: numpy-ts Qualification and Numerical Contract

- Verify the exact latest stable package version, license, callable surface,
  Node/Bun requirements, module exports, WASM initialization, bundle size,
  and API exclusions. Produce an inventory with every callable classified.
- Prototype `an.linalg.inv`, a nested-list conversion, one
Measurement-aware operation, one seeded Generator call, a method-only
wrapper, and a transpiled call.
- Qualify the package through root Bun, Node 22.23.2, VS Code Node 22 server
bundle, desktop Bun worker, and desktop/browser Vite. Verify runtime imports,
WASM loading, ESM/CJS handling, and no duplicate package instances.
- Define and review the dimensional-operation matrix, display-unit selection,
shape/ragged-list errors, supported dtype conversions, namespace conflicts,
random-generator state, and mutable-list behavior before production changes.
- **Gate:** do not adopt the dependency or expand runtime support if any
required host/bundle cannot be qualified; return the concrete incompatibility
and affected surface for Product Owner direction.

### Sprint 154: Qualified Namespace Syntax and Static API Catalog

Depends on S153's package qualification and approved API inventory. The
Product Owner accepted exact `numpy-ts@1.8.0` for this planning scope on
2026-12-22. Add the root dependency/catalog only after the Builder code gate;
runtime dispatch remains Sprint 155.

- Add qualified native-call syntax rooted at `an`, AST representation, name
  resolution, namespace conflict diagnostics, and preservation of old
  identifier calls.
- Implement the typed API catalog for signatures, overloads, argument/result
  categories, Measurement rules, ndarray wrappers, and excluded functions.
- Add focused parser, typechecker, completion/signature, and error-location
  tests, including malformed/incomplete qualified calls and user-function
  name conflicts.

S154 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The Product Owner accepted
the private `NativeResult<...>` representation and assigned the remaining
S153-defined Measurement static rules to S155. Preserve both decisions and
do not broaden public `CheckedType` as a side effect of S155.

### Sprint 155: Numerical Runtime and Measurement Adapter

Depends on S154's qualified-call AST and static API catalog.

- Implement the `numpy-ts` adapter, list-tree conversion, shape/dtype
  conversion, scalar/list result normalization, and AMX diagnostic mapping.
- Implement the approved per-operation Measurement dimensional rules and
  explicit seeded Generator wrapper; reject undefined units, unsupported
  values, BigInt conversions, and excluded APIs.
- Adapt mutating methods to AMX alias, function-argument copy, and imported
  immutability semantics.
- Add focused runtime tests for vector/matrix operations, broadcasting,
  reductions, units, affine restrictions, mutation, deterministic random
  calls, error locations, and output serialization.
- Retain S154's private `NativeResult<...>` static type; normalize scalar,
  array, and multi-result values from actual runtime results without adding a
  public union.
- Assign every proposed catalog path a machine-readable Measurement rule
  consumed by both static checking and runtime validation. Complete all
  S153-approved Measurement families and explicitly reject unspecified ones.
- Apply the Lead Developer's S155 FFT/Complex Measurement decision:
  `fftshift`/`ifftshift` are the only FFT-namespace operations accepting
  Measurements, and they preserve units as pure value permutations. Reject
  Measurement for all other FFT transforms and frequency constructors.
- Treat `NativeGenerator` as an evaluation-scoped, non-serializable handle;
  it must not escape through environment results, exports, CLI values, or
  output serialization.
- Use Bun-native registry metadata only. Inventory resolved OS temporary
  roots and the tracked generated diagram runtime before tests/builds; stop
  rather than silently accept a generated-output change.
- Inject the native executor only into normal document evaluation; the shared
  expression evaluator and generated `diagramBrowserRuntime` must not import
  `numpy-ts`. Preserve dynamic diagram frames and ordinary user-defined `fn`
  calls before each frame is drawn. Compute numerical results in the normal
  document runtime and pass them as AMX bindings; direct or transitive native
  calls in diagram-frame expressions are rejected before browser rendering.
- Direct native-call diagnostics use the qualified path/argument location.
  For a native call discovered transitively in a user-defined function, the
  function declaration start is sufficient source context when the inner
  token location is unavailable; no exact nested-token column is required.
- Regenerate the diagram runtime only through its build script and verify the
  build graph excludes `numpy-ts`. The oversized pre-amendment generated
  output is not accepted or manually restored.

S155 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Two VS Code host runs
reported 31/1 at Windows EBUSY during temporary-directory cleanup; preserve
S153's matching 31/1 and S154's distinct 32/0. No release or visual
acceptance is implied.

Post-closeout runtime issue: S157 parity setup exposed a TypeError in
`an.allclose` when optional tolerance arguments are omitted. The Lead
Developer assigned this to a separately authorized S155 runtime replan.
S157 does not modify or reclassify the operation; its examples/parity tests
use verified alternatives and document the implementation limitation.

### Sprint 156: Editor, Desktop, and VS Code Integration

Depends on S154's API catalog; can proceed in parallel with S155 once the
static call contract is stable. S155 is now closed with the EBUSY residual
recorded.

- Use the shared catalog for language-service diagnostics, completion, and
  signature help, including nested `an` namespaces and ndarray wrappers.
- Forward every applicable catalog overload through the VS Code LSP and
  desktop typed RPC. Desktop CodeMirror displays the available signatures,
  active overload, and active parameter from the shared signature facts.
- Verify desktop CodeMirror through its existing RPC and VS Code through the
  extension host/server bundle; do not add a second desktop LSP transport.
- Preserve unsaved-buffer freshness, source ranges, cancellation/stale
  response behavior, and Markdown/TypeScript fence boundaries.
- Add focused editor and applicable desktop/VS Code regression tests.
- Preserve S155's VS Code EBUSY host-test residual and the prior desktop
  Windows UI-runner startup issue; do not repair unrelated test-runner
  behavior or claim visual acceptance without direct evidence.

S156 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Root and desktop service/
build checks passed, but the final VS Code host suite was 32/1 at Windows
EBUSY and desktop `test:ui` failed before Playwright startup. No visual
acceptance or clean host-suite claim follows.

### Sprint 157: Transpiler Parity, Documentation, and Examples

Depends on S154's AST/catalog and S155's runtime adapter. Documentation and
examples may begin from the S153-approved contract. S156 is closed with the
VS Code and desktop UI-runner residuals recorded; S157 does not repair or
reclassify them.

- Lower `an` calls through the shared transpiler runtime and verify strict
  TypeScript compilation, interpreter/transpiler parity, Measurement values,
  mutation, seeded randomness, and diagnostic identity.
- Add narrowly scoped catalog-driven result-shape inference for
  scalar-preserving elementwise calls and seeded-random optional-`size`
  results, so provable scalar results do not become `Number[]` and explicit
  random sizes do not remain `NativeResult<array|number>`. Keep ambiguous
  results private and do not broaden public `CheckedType`.
- Create a fresh private native execution context per generated top-level
  run, shared by that run's imported modules and functions. Preserve S154/
  S155 private `NativeResult`/`NativeGenerator` boundaries and all catalog
  result-element categories, including Boolean/Complex dtype unions.
- Do not emit direct `numpy-ts` imports in generated modules. Lower through
  `openamx/transpiler-runtime`, with no process-global Generator state.
- Keep diagrams on the existing package-free frame evaluator; precompute
  native values before diagram creation and pass AMX values into the view.
- Add the V0.27 language specification, update relevant root/desktop/VS Code
  docs, and add/update a numerical-computing example and table of contents.
- Verify documented snippets against the approved callable inventory and
  explicit exclusions, and execute the example through both interpreter and
  strict-compiled transpiled output.
- Do not modify or work around the S155 `an.allclose` optional-tolerance
  runtime defect in S157. Use `an.array_equal` or another verified predicate
  in examples/parity tests; disclose the known limitation if `allclose` is
  documented. Its fix belongs to a separately authorized S155 runtime
  follow-up.

### Sprint 158: Integrated Acceptance and V0.27 Closeout

Depends on S155-S157.

- Run the root, desktop, and VS Code build/typecheck/test commands unchanged;
  compare raw results with the accepted S152 baseline and preserve first
  failures and inherited residuals.
- Verify API inventory coverage, interpreter/transpiler parity, units,
  dtypes, list mutation/copy behavior, deterministic random calls, serialization,
  diagnostics/source locations, and editor help across both editor surfaces.
- Verify the separately tracked `an.allclose` optional-argument correction if
  it has been authorized and completed; otherwise retain it as an explicit
  attention residual and do not claim that call form passed.
- Exercise the supported Node/Bun/desktop-worker/VS Code bundle/browser build
  rows directly and record runtime versions and exact evidence.
- Record PASS/FAIL/BLOCKED/NOT RUN for every row, inherited/new failures,
  exact commands/CWDs, package/version evidence, residual owners, and a
  closeout recommendation. No release or platform authority follows.

## Relevant Files and Surfaces

- Planning authority: [V0.26 master plan](plan-openamxV26MasterSprintPlan.md),
  [planning state](state.md), [planning decisions](decisions.md), and
  [S152 closeout packet](sprints/0152-v26-integrated-parity-closeout/).
- Language and types: [src/language/amx.langium](../src/language/amx.langium),
  [src/ast/types.ts](../src/ast/types.ts),
  [src/parser/parseExpression.ts](../src/parser/parseExpression.ts),
  [src/typechecker/checkDocument.ts](../src/typechecker/checkDocument.ts),
  [src/language/amx-linking.ts](../src/language/amx-linking.ts).
- Runtime and measurements:
  [src/runtime/standardLibrary.ts](../src/runtime/standardLibrary.ts),
  [src/runtime/evaluateExpression.ts](../src/runtime/evaluateExpression.ts),
  [src/runtime/measurement.ts](../src/runtime/measurement.ts),
  [src/runtime/environment.ts](../src/runtime/environment.ts),
  [src/runtime/valueSerialization.ts](../src/runtime/valueSerialization.ts),
  [src/runtime/outputData.ts](../src/runtime/outputData.ts),
  [src/runtime/moduleLoader.ts](../src/runtime/moduleLoader.ts).
- Editor services:
  [src/editor/completion.ts](../src/editor/completion.ts),
  [src/editor/signatureHelp.ts](../src/editor/signatureHelp.ts),
  [src/editor/moduleAnalysis.ts](../src/editor/moduleAnalysis.ts),
  [desktop-app/src/shared/rpc.ts](../desktop-app/src/shared/rpc.ts),
  [desktop-app/src/bun/desktopService.ts](../desktop-app/src/bun/desktopService.ts),
  [desktop-app/src/mainview/CodeEditor.vue](../desktop-app/src/mainview/CodeEditor.vue),
  [vscode-extension/src/lsp/server.ts](../vscode-extension/src/lsp/server.ts),
  [vscode-extension/src/providers/completion.ts](../vscode-extension/src/providers/completion.ts).
- Transpiler and bundles:
  [src/transpiler/emit.ts](../src/transpiler/emit.ts),
  [src/transpilerRuntime.ts](../src/transpilerRuntime.ts),
  [vscode-extension/esbuild.mjs](../vscode-extension/esbuild.mjs),
  [desktop-app/vite.config.ts](../desktop-app/vite.config.ts),
  root [package.json](../package.json), [desktop-app/package.json](../desktop-app/package.json),
  and [vscode-extension/package.json](../vscode-extension/package.json).
- Existing test/example homes:
  [tests/parser.test.ts](../tests/parser.test.ts),
  [tests/listSemantics.test.ts](../tests/listSemantics.test.ts),
  [tests/measurements.test.ts](../tests/measurements.test.ts),
  [tests/v14MathLibrary.test.ts](../tests/v14MathLibrary.test.ts),
  [tests/transpiler.test.ts](../tests/transpiler.test.ts),
  [tests/examples.test.ts](../tests/examples.test.ts),
  [examples/10_Mathematics_and_Measurement_Operations.amx](../examples/10_Mathematics_and_Measurement_Operations.amx),
  [docs/language-spec-v0.24.md](../docs/language-spec-v0.24.md).

## Verification

Use the repository's existing scripts. The following commands are verified
from current package scripts; S153 must add its direct package/runtime probes
as documented checks rather than representing them as existing scripts.

- From the repository root: `bun run generate:language`, `bun test`, and
  `bun run build`.
- Focused root regression selection: `bun test tests/parser.test.ts
  tests/listSemantics.test.ts tests/measurements.test.ts
  tests/v14MathLibrary.test.ts tests/transpiler.test.ts
  tests/examples.test.ts`.
- From `desktop-app`: `bun run typecheck`, `bun run test`,
  `bun run test:ui`, and `bun run build:web`.
- From `vscode-extension`: `bun run test`.
- Proposed direct qualification probes (not existing package scripts): run
  a numeric/Measurement/random smoke document and transpiled output on Node
  22.23.2 and supported Bun; verify the VS Code `node22` server bundle,
  desktop worker, and browser/Vite bundle load the pinned library and WASM
  backend. Record exact host and package versions.

Acceptance evidence must include:

1. `an.linalg.inv`, `an.fft.*`, nested namespace completion, and method-only
   `an.ndarray.*` calls parse, type-check, execute, and transpile; ordinary AMX
   field access and user functions remain unchanged.
2. Representative 1D/2D operations validate nested shape, broadcasting,
   scalar reductions, explicit dtype handling, ragged-shape/type errors, and
   Number/Boolean/Complex normalization. Dtype is re-inferred on the next call.
3. Compatible Measurement units normalize correctly; dimensional addition,
   multiplication/division, reduction, square root, and dimensionless
   operations preserve or derive units as specified. Incompatible, affine-
   invalid, dimensionless-only, or undefined combinations produce
   source-located AMX diagnostics without dropping units.
4. Two generators created from the same seed produce the same result;
   independent generators do not share state. Calls without an explicit
   generator/seed fail rather than using process-global or time-seeded state.
5. In-place numpy-ts methods preserve AMX alias identity and imported-list
   immutability; list parameters remain isolated by the existing deep-copy
   function boundary.
6. BigInt, path-based I/O, async-only calls, unsupported data values, and
   invalid shapes fail with explicit diagnostics and do not partially mutate
   AMX values. JSON/CSV/report output remains an AMX list/scalar contract.
7. Root, desktop, and VS Code show consistent diagnostics, completion,
   signature help, transpiler output, and example behavior. Keep direct tests,
   editor protocol probes, visual acceptance, and user-reported checks as
   separate evidence classes.

Planning-only validation should check Markdown structure, links, and
diagnostics for the plan; do not run implementation test suites as part of
this planning change.

## Decisions and Assumptions

### Confirmed

- V0.27.0 target; latest stable `numpy-ts` at implementation start, pinned to
  an exact version (current planning research: `1.8.0`).
- Namespace root `an`, complete eligible callable API, module/namespace
  mapping for ndarray methods, canonical AMX lists, explicit Generator
  randomness, transpiler parity, no release authority.
- Synchronous in-memory numerical APIs only; path-based I/O and async-only
  APIs excluded; BigInt rejected.
- Unit-aware arrays have one dimension vector and support only operations
  with defined dimensional semantics.
- AMX list alias, mutation, function-copy, and imported immutability behavior
  is preserved.
- Dtype is ephemeral per call; no hidden metadata on AMX list values.

### Assumptions to Verify in S153

- A nested list supplied to `an` is rectangular and numerically coherent;
  ragged or mixed unsupported values are rejected rather than padded or
  coerced.
- Supported AMX leaves map to numpy-ts numeric, Boolean, or Complex values.
  Measurements use a homogeneous dimension vector; exact output display-unit
  selection for newly covered operations is recorded in the S153 API/unit
  matrix before implementation.
- The reserved `an` root is not shadowable as a user declaration. Qualified
  native calls do not expose arbitrary JavaScript properties or constructors.
- Legacy random functions that depend on global state are not exposed as
  global-state operations; compatible generation is routed through an
  explicit Generator.

## Further Considerations

- The package's Node `>=22` engine aligns with the currently approved VS Code
  runtime floor, but its WASM/browser/worker loading still requires direct
  qualification. Do not infer platform support from documentation or a
  successful compile alone.
- Unit algebra for linear algebra, FFT, gradients, statistics, and other
  higher-order operations varies by function. The S153 dimensional matrix is
  an implementation gate; unsupported or ambiguous unit cases must produce
  explicit diagnostics rather than silently returning plain numbers.
- The public AMX list contract intentionally does not retain backend dtype
  metadata. Document that authors must pass dtype options on calls that need
  a non-inferred dtype, and test that later calls re-infer from AMX values.
- Keep S152's accepted residuals unchanged: root `bun test` follow-up result
  844/0; desktop test/RPC follow-up pass; VS Code 31/1 inherited EBUSY with
  S151's separate 32/0 run retained; Builder visual UI rows remain
  NOT RUN/BLOCKED absent row-level artifacts, notwithstanding the Product
  Owner's reported completion. These remain historical dispositions and do
  not imply release readiness.
