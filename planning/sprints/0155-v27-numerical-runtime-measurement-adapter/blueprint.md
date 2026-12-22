# Sprint 155 Blueprint: Numerical Runtime and Measurement Adapter

## Approach

### 1. Establish scope, authorization, and pre-run evidence

- Read S153/S154 evidence, S153's complete callable inventory and numerical
  contract, and the S154 Product Owner disposition. Keep the accepted
  `NativeResult<...>` static category private and do not broaden public
  `CheckedType` in this sprint.
- Obtain separate approval for the exact Builder file plan, Bun-only
  registry fetch, root/desktop/VS Code checks, direct Node 22.23.2 smoke,
  network/retry policy, and affected outputs.
- Record branch/commit, worktree and dependency state, OS/architecture,
  Bun/Node/VS Code versions, and pre-run output/cache/temp inventories. Resolve
  `%TEMP%` and `%TMP%`; account for every actual test-runner root.
- Inventory the current tracked Git blob/hash of
  `src/renderer/diagramBrowserRuntime.ts` before `bun run build`. The current
  8,782,086-byte output is unaccepted and must not be manually restored. A
  successful, authorized build after the dependency split is expected to
  regenerate this file; accept only the generated output whose module graph
  excludes `numpy-ts`.
- Preserve the S154 root 855/0, desktop 9/0 plus RPC, and VS Code 32/0
  results, and all older S153/S152 results as separate historical evidence.

### 2. Verify the exact pinned package without npm

- Use a Bun `fetch` to retrieve latest and exact `1.8.0` metadata from the
  registry. Record version, license, engine, exports, and package integrity;
  verify exact integrity against S153. If latest changed or metadata differs,
  stop and obtain a Product Owner decision. Do not run `npm view`, `npm pack`,
  or npm install.
- Verify the repository root manifest/lock still pin exactly
  `numpy-ts@1.8.0`. Do not upgrade, reinstall, modify package manifests, or
  add child-package dependencies.

### 3. Add a shared machine-readable Measurement policy

- Extend `src/numeric/nativeApi.ts` and its generation/check path with
  explicit rule identifiers for every proposed path. Use a closed,
  discriminated rule model covering: reject; dimensionless-only; compatible
  comparison; elementwise unit algebra; unit-preserving unary operations;
  selection/reordering; each supported aggregate/statistic; defined
  linear-algebra operations; value-preserving FFT shifts; Measurement-
  rejecting FFT operations; differences/gradient; and explicit seeded random
  operations.
- Assign each operation from the S153 `numerical-contract.md` to exactly one
  accepted rule or explicit Measurement rejection. Add consistency checks
  that fail if any proposed path has no rule or an invalid rule reference.
- Make both `checkDocument.ts` and the runtime adapter consume these catalog
  rules. Remove/replace S154's duplicated partial `dimensionlessMeasurementCalls`,
  `measurementArithmeticCalls`, and `measurementNativeCalls` policy sets.
  Preserve S154's accepted `NativeResult<...>` representation and all
  unrelated checker behavior.

### 4. Implement the catalog-only runtime adapter

- Add `src/runtime/nativeApiRuntime.ts` as the only boundary that imports or
  invokes `numpy-ts`. Resolve the parsed path to an accepted catalog entry
  and a fixed callable mapping; do not index arbitrary package objects with
  user-provided path segments.
- In `evaluateExpression.ts`, evaluate arguments in existing left-to-right
  order and route `qualifiedNativeCall` through an executor supplied by the
  current `Environment`, with expression, argument, and file source
  locations. Do not statically import `nativeApiRuntime` from
  `evaluateExpression.ts`; keep existing `FunctionCall` flow unchanged.
- Install the native executor only when creating the normal document
  evaluation environment. Ordinary function call frames inherit that
  executor, so user functions containing `an` calls run in the current
  document runtime. The diagram environment and serialized frame context
  must not carry the executor.
- Convert nested AMX values recursively. Require rectangular shape,
  homogeneous supported leaves, valid dimensions/axes/index values, and
  explicit dtype validation where inference is ambiguous. Copy AMX inputs
  before backend operations; reject unsupported values and BigInt before
  calling the package.
- Dispatch all 406 accepted author-facing catalog paths. Use generic
  conversion only where the catalog categories/rules prove it safe.
  Normalize actual scalar/array/tuple results into AMX Number, Boolean,
  Complex, Measurement, or nested lists according to the S153 contract.
  Boolean array leaves must become actual AMX booleans; Complex values must
  retain finite real and imaginary components. Reject non-finite values,
  unsupported backend objects, and lossy coercion.
- Interpret an actual backend result's shape/category rather than treating
  private static `NativeResult<...>` as a runtime value. Preserve
  `NativeResult` as the conservative checker result and do not add a public
  union type. Ensure scalar-vs-list assignments/outputs are validated
  against the actual AMX value at existing runtime validation boundaries.
- Return tuple-like multi-results as the documented outer AMX list in
  result order. Array results must be fresh nested lists; backend objects
  never escape.

### 5. Isolate and preserve diagram frame evaluation

- Keep `evaluateExpression.ts` and `diagramModel.ts` browser-safe: they use the
  shared AMX evaluator and `Environment.functions`, but do not import the
  package adapter, catalog dispatch implementation, or `numpy-ts`.
- Preserve dynamic diagram playback. At each requested time,
  `evaluateDiagramFrame` must resolve and execute ordinary `fn` calls through
  the existing AMX evaluator before `diagramBrowserEntry` draws that frame.
  Do not replace this with a partial evaluator or change the diagram payload/
  frame protocol.
- Precompute numerical native values in normal document evaluation and pass
  those results as AMX scalar/list bindings into diagrams. If a diagram
  property/control expression, or a user function transitively invoked by
  one, contains a qualified native call that would run in the browser frame
  evaluator, fail with a source-located diagnostic before serializing or
  rendering the diagram.
- Keep `scripts/build-diagram-runtime.ts` as the generated bundle boundary.
  Extend its build metadata/check so the build fails if any
  `node_modules/numpy-ts` module enters the diagram bundle. Regenerate
  `src/renderer/diagramBrowserRuntime.ts` from the isolated graph; do not
  manually edit or restore it.

### 6. Implement Measurement and static-check rules

- Normalize compatible Measurement inputs to physical values for backend
  calculation. Reconstruct results with explicit dimensions and display
  units from S153 rules; use existing `MeasurementUnit`, physical/display
  conversion, `composeUnits`, `powerUnit`, `sqrtMeasurement`, and
  `canonicalUnit` helpers.
- Implement S153 arithmetic/addition/subtraction, product/division and integer
  powers, unary-preserving operations, dimensionless elementary functions,
  comparisons, selection/reordering, reductions/statistics, approved
  linear-algebra operations, amended FFT rules, and diff/gradient rules.
- For every `an.fft.*` catalog entry, assign a Measurement-reject rule except
  `an.fft.fftshift` and `an.fft.ifftshift`. For those two operations, apply
  only the data permutation to AMX list structure and preserve each
  Measurement leaf's numeric value and unit unchanged; do not construct a
  backend Complex Measurement or convert Measurement data through an FFT.
  Continue to reject Measurement spacing/axis parameters to frequency
  constructors, as required by S153.
- Preserve aggregate display units: `sum`/`mean` use the first input display
  unit; `min`/`max` preserve the selected Measurement's unit; typed empty
  `sum` uses the visible canonical unit. Apply affine restrictions and
  derived-unit scale/vector rules exactly as specified.
- Keep Complex values as Complex values. FFT and inverse/real/complex
  transform results that may contain imaginary components remain ordinary
  finite AMX Complex scalars/lists; never discard imaginary components or
  attach a Measurement unit to a Complex result.
- Extend static inference for these same rule identifiers. Check compatible
  dimensions and affine restrictions when statically knowable; retain
  runtime checks for values/axes/shapes that are only known during execution.
  Measurement input to any FFT path with `reject` rule fails with `AMX3007`;
  `fftshift`/`ifftshift` infer a Measurement result with the original
  dimension vector.
- Never drop a unit, accept an undefined combination, or return a plain
  Number merely to satisfy a backend signature.

### 7. Implement seeded randomness and handle containment

- Wrap `an.random.default_rng(seed)` and generator-taking operations. Require
  a finite safe-integer seed; reject calls omitting an explicit, valid,
  evaluation-owned generator. Do not expose legacy global random functions.
- Represent the generator as a private opaque `NativeGenerator` object tied
  to the current evaluation. Validate ownership at random call sites.
- Keep handles usable for later random calls in the same environment, but
  prevent them from escaping through exports, `Environment.toObject()`, CLI
  result maps, output serialization, diagrams, or user-visible AMX values.
  Preserve `moduleLoader.ts` and imported-value immutability unchanged.

### 8. Map errors and preserve AMX semantics

- Validate operation arguments before package invocation. Map shape, dtype,
  unsupported operation, unit, package, and non-finite failures to the
  existing diagnostic conventions. Use the qualified path or argument
  source for direct calls. For a native call found transitively in a
  user-defined function, the declaration start of the function body
  containing the native call is an accepted source location when the inner
  call token is not available. Narrowly catch package invocation errors,
  rethrow existing `AmxError`s, and preserve the original cause/message in
  new AMX failures.
- Ensure calls cannot mutate input AMX lists, including on errors. Keep list
  identity/alias rules, deep-copied user-function list parameters, imported
  immutability, and existing JSON/CSV/report output formats.

### 9. Verify runtime behavior and record the result

- Add `tests/nativeApiRuntime.test.ts` for vector/matrix, scalar/list and
  tuple normalization, shape/broadcasting/dtypes, all accepted Measurement
  rule families, affine/incompatible-unit errors, seeded generator
  determinism/isolation, source locations, input immutability, generator
  containment, output serialization, the full FFT Measurement boundary,
  diagram bundle package exclusion, and ordinary `fn` frame execution.
- Add a direct Node 22.23.2 smoke script under `scripts/` that imports the
  built root output and evaluates representative `an` numeric, Measurement,
  and seeded-random calls. This qualifies the OpenAMX adapter on the runtime;
  S153's package-only bundle evidence is not a substitute.
- Run catalog check, focused and full root tests/build, direct Node 22 smoke,
  desktop typecheck/test/web build, and VS Code compile/host test commands
  only after authorization. Inventory the diagram-runtime output, caches,
  and OS temp roots both before and after host tests. Verify build metadata
  shows no `numpy-ts` input in the diagram bundle and the regenerated output
  matches that dependency graph.
- Preserve first failures and approved retries. Compare against S154
  855/0 root, desktop 9/0 plus RPC, and VS Code 32/0; keep S153's distinct
  31/1 EBUSY and desktop UI startup failure historical. No UI pass or
  release/platform claim follows.

## Ownership and Boundaries

- Owned after Builder code-gate approval: `src/runtime/nativeApiRuntime.ts`
  (new); `src/runtime/evaluateExpression.ts`; `src/runtime/environment.ts`
  only for evaluation-scoped generator ownership/result containment;
  `src/runtime/evaluateDocument.ts` for normal-runtime executor installation;
  `src/runtime/diagramModel.ts` for a diagram-safe environment and source-
  located rejection of native frame expressions;
  `src/runtime/measurement.ts` only for directly required shared unit
  helpers; `src/typechecker/checkDocument.ts`; `src/numeric/nativeApi.ts`;
  `scripts/check-native-api-catalog.ts`; `scripts/build-diagram-runtime.ts`
  for the bundle exclusion assertion; generated
  `src/renderer/diagramBrowserRuntime.ts`; `tests/nativeApiRuntime.test.ts`
  and narrowly related runtime/Measurement/diagram tests;
  `scripts/smoke-native-api-node.mjs` (new); S155 `builder-evidence.md`; and
  S155-specific state/decision/question entries.
- Root/child manifests and lockfiles are not owned. The S154 root pin is
  fixed. The currently observed oversized diagram bundle is not approved as
  final; the generated file may change only through the approved isolated
  build and only if its module graph excludes `numpy-ts`.
- Not owned: `moduleLoader.ts`, transpiler/emitter/runtime, desktop/VS Code
  app/source/transport files, language grammar/AST, docs/examples, prior
  sprint evidence, cache/temp cleanup, release files, or certification.

## Stop Conditions

- Stop before source/test changes or validation until the human approves the
  Builder's file-by-file code-gate plan and separate command/network scope.
- Stop on a changed latest candidate or `1.8.0` integrity; do not run npm or
  change package manifests/lockfiles.
- Stop if the S153 contract lacks a deterministic Measurement rule for a
  proposed operation, if a catalog path cannot be safely bound to a fixed
  callable, or if package invocation requires arbitrary property access,
  data loss, global randomness, or changed AMX semantics. Record the precise
  blocker and request a scoped decision; do not silently omit a path.
- Stop if any FFT implementation requires stripping a Measurement unit or
  returning a Complex Measurement. The accepted exception is limited to
  value-preserving `fftshift`/`ifftshift`.
- Stop if an output/cache/temp root was not inventoried, the diagram bundle
  still includes `numpy-ts`, ordinary diagram `fn` behavior regresses, or
  generated output changes outside the approved bundle build. Do not
  manually edit, restore, or silently accept generated/cache output changes.
