# Sprint 155 Acceptance Criteria

Sprint 155 is complete when all accepted S154 native API paths execute
through one safe runtime adapter, runtime values are normalized to the AMX
contract, every S153-defined Measurement rule is implemented consistently in
static checking and runtime validation, and existing AMX semantics remain
intact. Transpiler/UI integration and release remain out of scope.

## Catalog and Runtime Boundary

- The production root remains pinned to exact `numpy-ts@1.8.0` and S153
  integrity; no manifest/lockfile or child-package change occurs.
- Every one of the 406 accepted AMX call paths marked `PROPOSE` has a
  deterministic runtime dispatch mapping. Every `EXCLUDE` and unknown path
  fails explicitly before invocation. No arbitrary user-supplied property
  access, constructor, or unlisted package callable is reachable.
- The runtime adapter is the only `numpy-ts` invocation boundary. Package
  imports, catalog dispatch, static checking, and runtime Measurement rules
  cannot drift into separate path allowlists.
- `NativeResult<...>` remains the private conservative S154 static category;
  it is not made a public union or AMX type. Actual backend scalar/array/
  multi-result values are normalized from their runtime shape and category
  and validated by existing runtime/output boundaries.

## Input, Output, Shape, and Dtype

- Finite Number, Boolean, and Complex scalar/list inputs convert correctly.
  Nested arrays preserve rectangular dimensions, standard trailing-axis
  broadcasting, scalar behavior, and declared operation result order.
- Ragged/mixed/unsupported input, invalid rank/shape/axis/index, invalid
  explicit dtype, integer range loss, unsupported BigInt promotion, empty
  ambiguity, and non-finite inputs/results fail with source-located AMX
  diagnostics before returning any partial result.
- Backend Boolean array leaves normalize to AMX `Boolean`, Complex values to
  finite AMX Complex, arrays to fresh nested lists, rank-zero values to
  scalars, and multi-results to the documented outer list. No backend
  `NDArray`, typed array, generator, or opaque object escapes.
- Dtype is inferred per call or validated as an explicit per-call option.
  No hidden dtype metadata is added to AMX values or serialization.

## Measurement Contract

- Every proposed API catalog entry has one machine-readable Measurement rule:
  an explicit accepted operation rule or explicit rejection. Catalog
  consistency checking fails on a missing, duplicate, or invalid rule.
- Static checking and runtime adapter consume the same rule identifiers.
  They implement S153's accepted arithmetic/power, dimensionless,
  comparison, selection/shape, aggregate/statistics, linear-algebra,
  difference/gradient, copy, and random Measurement contracts; unsupported
  cases fail with `AMX3007` and source context. FFT Measurement behavior
  follows the S155 decision below, not the superseded S153 FFT row.
- Compatible units normalize through physical values and reconstruct in the
  S153-selected display unit. `sum`/`mean` use the first display unit;
  `min`/`max` preserve the selected input's unit; derived product/power/
  reciprocal units use existing helpers and the specified scales.
- Affine restrictions, incompatible dimensions, unsupported dimensionless
  functions, invalid matrix/difference dimensional cases, empty typed
  aggregates, and absent canonical units behave exactly as S153 specifies.
  No unit is silently discarded or guessed.

## FFT and Complex Measurement Decision

- For every `an.fft.*` callable other than `an.fft.fftshift` and
  `an.fft.ifftshift`, Measurement arguments are rejected with a source-located
  `AMX3007` before backend invocation. This includes Fourier transforms and
  frequency constructors; their spacing parameters remain dimensionless
  Numbers as specified by S153.
- `fftshift` and `ifftshift` are the sole exception because they only
  permute values. They may accept homogeneous Measurement arrays and must
  preserve each leaf's value, unit scale, offset, vector, factors, and display
  text exactly. They must not normalize Measurements through the FFT backend.
- Measurement FFT outputs are never constructed. Complex FFT results remain
  ordinary AMX Complex scalars/lists, with finite real and imaginary
  components preserved; no imaginary component is dropped and no unit is
  attached to a Complex result.
- Static checking and runtime validation use the same explicit catalog rule.
  Tests cover Measurement rejection for representative transform and
  frequency functions, successful exact-unit-preserving shifts, non-
  Measurement Complex FFT outputs, and source locations.
- This is the Lead Developer's 2026-12-22 decision for S155. S153's
  qualification contract remains historical and unchanged; this narrower
  rule is the S155 implementation authority.

## Generator, Mutation, Errors, and Outputs

- `default_rng` requires a finite safe-integer seed; equal seeds reproduce
  results and independent generators maintain independent state. Random
  calls without a generator from the current evaluation fail. No
  process-global or time-seeded operation is exposed.
- A `NativeGenerator` can be held for use within its evaluation only. It is
  not a public AMX value, type annotation, export, `Environment.toObject()`
  result, CLI result, diagram value, or JSON/CSV/report serialization value.
- AMX input list identity is not mutated by successful or failed native
  operations. Existing aliases, user-function deep-copy behavior, and
  imported immutability remain unchanged. No excluded mutating ndarray
  method is exposed.
- Package/adapter failures map to source-located AMX diagnostics and retain
  useful package error context. Existing `AmxError`s remain intact; no broad
  catch, silent fallback, or success-shaped default is introduced.
- JSON/CSV/report output remains the existing AMX scalar/list/Measurement/
  record contract. Unsupported internal handles cannot be serialized or
  leak into outputs.

## Diagram Runtime Isolation and Function Behavior

- `evaluateExpression.ts` has no static dependency on
  `nativeApiRuntime.ts` or `numpy-ts`. The normal document evaluation
  environment receives the native executor through explicit dependency
  injection; its user-function call frames can invoke accepted `an` calls.
- `diagramModel.ts` and the generated `diagramBrowserRuntime.ts` receive no
  native executor. The generated bundle's dependency graph contains no
  `node_modules/numpy-ts` input or package implementation.
- Existing dynamic diagram frames remain supported. For ordinary AMX
  expressions, `evaluateDiagramFrame` resolves called user-defined `fn`
  declarations from the environment and executes them through the shared
  evaluator before frame geometry is passed to the SVG renderer.
- Numerical results needed by a diagram are computed in the normal document
  runtime and supplied as AMX bindings. A direct or transitive native call
  from an expression that the browser frame evaluator would execute fails
  with a source-located diagnostic before scene serialization/rendering; it
  must not fail later as an opaque browser runtime error. A direct call's
  diagnostic points to the qualified call/path or offending argument.
- For a transitive native call in a user-defined function, a source-located
  diagnostic at the declaration start of the function body containing the
  call is sufficient when the inner native token location is unavailable.
  The diagnostic includes file, line, and column. Do not require the exact
  nested native-call column (the superseded assertion expected column 44;
  the accepted function-declaration location is column 1 in that fixture).
- Tests show: (1) top-level native evaluation and ordinary `fn` use in a
  diagram work; (2) dynamic time-dependent `fn` calls still produce the
  expected frames; (3) direct diagnostics identify the native path; (4)
  transitive diagnostics identify the containing function declaration start;
  (5) direct and transitive native frame calls fail clearly; and (6) the
  generated diagram bundle remains free of `numpy-ts`.
- The Stage 2 pre-amendment 8,782,086-byte diagram output remains unaccepted
  and untouched until the approved isolated build generates its replacement.
  Do not restore the old 80,283-byte blob manually; record old/new hashes,
  sizes, and build-graph proof.

## Verification, Corrections, and Scope

- `bun run check:native-api-catalog`, focused runtime/Measurement tests,
  `bun run build`, full root `bun test`, and the direct Node 22.23.2
  OpenAMX runtime smoke pass. Desktop and VS Code checks are run after
  authorization or explicitly classified BLOCKED/NOT RUN.
- `bun run build` regenerates `diagramBrowserRuntime.ts` from the isolated
  dependency graph, and the build's bundle check passes with zero
  `numpy-ts` modules. The resulting source and its build metadata are
  inventoried; no manual restore is used.
- S154 baselines are preserved distinctly: root 855/0; desktop 9/0 plus RPC;
  VS Code 32/0. S153 VS Code 31/1 EBUSY and desktop `test:ui` startup failure
  remain historical; no visual UI pass or inherited-failure fix is implied.
- Bun-native registry metadata is used; no npm metadata command is run.
  Pre/post inventories include `%TEMP%`, `%TMP%`, actual test-runner roots,
  package/build/test caches, and `src/renderer/diagramBrowserRuntime.ts`.
  No output/cache/temp root is cleaned/restored; the protected generated file
  is unchanged unless a separately approved plan explicitly allows it.
- Builder evidence records exact file list, package/runtime versions,
  commands/CWDs, test-count arithmetic, Node 22 smoke result, inventories,
  first failures/retries, and deviations. `git diff --check` passes.
- No transpiler feature, desktop/VS Code UI integration, documentation/
  example work, publication, deployment, distribution, certification, or
  release claim is made.
