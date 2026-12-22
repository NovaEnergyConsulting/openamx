# Sprint 157 Acceptance Criteria

Sprint 157 is complete when catalogued `an` calls compile and execute through
the shared transpiler runtime with interpreter-equivalent observable
behavior, the V0.27 language contract is documented, and the numerical
example is validated through both execution paths. Editor integration remains
S156 scope; integrated V0.27 acceptance remains S158 scope.

## Transpiler Lowering and Runtime Boundary

- Every catalogued `PROPOSE` `qualifiedNativeCall` lowers through a helper
  exported by `openamx/transpiler-runtime`. Generated TypeScript contains no
  direct `numpy-ts` import, no arbitrary property dispatch, and no
  independently duplicated adapter implementation.
- The helper delegates to S155's shared native adapter and preserves
  operation path, argument order, unit descriptors, source contexts, and
  diagnostics.
- Generated TypeScript strict-compiles for representative calls and all
  result shapes/categories: Number, Boolean, Complex, Measurement,
  scalar/list/nested list, multi-result, explicit dtype, and catalogued
  overload alternatives.
- S155 `NativeResult<...>` alternatives map to generated-code-private safe
  types/casts and are checked against actual runtime values. Names such as
  `NativeResult`, `NativeGenerator`, `NativeUnknown`, and `NativeObject` do
  not appear in public exports, generated public declarations, or the
  user-facing spec.
- A fresh per-run native context is created by each generated `run()`.
  Generated imported modules and user functions within the same invocation
  share that context; separate invocations do not share module caches or
  random state. No process-global or module-global Generator state is used.
- `NativeGenerator` handles remain internal, evaluation-scoped and
  non-serializable. They cannot escape through exports, user-visible return
  values, tables/charts/diagrams, or JSON/CSV output.

## Static Result-Shape Inference

- The shared catalog carries deterministic result-shape metadata for the
  narrowly approved scalar-preserving and optional-`size` rules; catalog
  generation/checking fails on missing or invalid rule metadata.
- Scalar inputs to catalogued elementwise calls infer scalar results; list
  inputs infer list results with catalogued element categories. At minimum,
  `an.abs(value)` and `an.multiply(value, 3)` are accepted as `Number` in a
  Number-returning function, and corresponding list calls infer Number[].
- For seeded random calls, omitting `size` infers the scalar element type;
  supplying a numeric `size` infers a one-dimensional list. In particular,
  `an.random.random(generator)` is Number and
  `an.random.random(generator, count)` is Number[].
- Result shapes/categories not proved by these rules remain represented by
  private `NativeResult<...>` and cannot satisfy a concrete AMX annotation
  without proof. Public `CheckedType`, author-visible type syntax, and runtime
  semantics remain unchanged.
- Focused checker/transpiler tests cover those cases inside local and
  imported function return annotations, and verify unresolved results remain
  conservative rather than being cast into a concrete type.

## Interpreter/Transpiler Parity

- The example and focused tests compare interpreter and generated TypeScript
  values for numeric arrays/broadcasting, scalar and nested-list results,
  Boolean and Complex outputs, multi-results, explicit dtypes, and
  Measurement conversion/derived units.
- Seeded Generator results match between interpreter and transpiler for the
  same seed and call sequence. Separate run contexts remain independent;
  repeated generated `run()` calls do not reuse prior Generator handles.
- Local and imported user-defined functions can call catalogued native
  operations through the same shared runtime helper. Existing function
  visibility, list-parameter deep-copy behavior, aliasing, mutation, and
  imported-list immutability remain unchanged.
- Error comparisons preserve code, file, line, and column for invalid
  shapes/types, excluded operations, rejected Measurement inputs, and
  representative package domain errors. Error contexts are not silently
  replaced by generic success/fallback values.
- Use a verified predicate such as `an.array_equal` for S157 Boolean-array
  parity tests. Do not invoke `an.allclose` with omitted optional tolerance
  arguments or claim that call form works.
- Table/chart/output values derived from native results preserve the existing
  AMX serialization and view contract. Diagram properties consume
  precomputed results only; no native call is introduced into dynamic
  diagram frame evaluation.

## Specification, Example, and Help Content

- `docs/language-spec-v0.27.md` is additive, links prior compatible
  specifications, and accurately documents qualified syntax, the `an` root,
  catalog coverage/versioning, array/list shape, broadcasting, dtypes,
  Measurements, explicit seeded randomness, mutation, errors, exclusions,
  transpiler behavior, and limitations.
- The spec and example agree with the accepted 1.8.0 inventory and S155
  runtime contract. They do not promise BigInt, `np`, arbitrary JS
  properties, async/path I/O, global RNG, excluded mutators, or an API outside
  the catalog.
- Documentation explicitly states that `fftshift`/`ifftshift` may preserve
  Measurement leaves, other FFT operations reject Measurement inputs, and
  Complex results are not Measurements.
- `examples/18_Numerical_Computing_with_Native_API.amx` is deterministic and
  self-contained, uses only approved catalog calls and explicit seeds, shows
  a user function calling a native operation, and does not pass Measurements
  to FFT transforms.
- `examples/00_Table_of_Contents.amx`, root README, desktop README/in-app
  help, and VS Code README link the correct artifacts and describe scope
  without upgrading S156 runner outcomes to clean passes.
- Focused example tests evaluate the example and verify documented results;
  transpiler tests strict-compile and run generated code for the same
  numerical scenario.
- If `an.allclose` is described in the V0.27 spec, clearly disclose the
  known S155 runtime failure for omitted optional tolerances as a current
  implementation limitation. Keep it in the accepted catalog; its runtime
  fix/reclassification belongs to the separate S155 replan.

## Validation and Residuals

- Catalog check, focused tests, root build/full suite, desktop
  typecheck/tests/web build, and the agreed VS Code checks are run unchanged
  or classified BLOCKED/NOT RUN with exact reason and CWD. Record the CLI
  transpile attempt's AMX6001 refusal because its target already existed as a
  residual; it does not require a fresh output artifact or block closeout.
  Do not overwrite the target, select another path, or claim successful CLI
  file emission.
- Preserve S156's final VS Code host 32/1 EBUSY and desktop `test:ui`
  startup block. Earlier S155 two 31/1 runs, S153 31/1, and S154's 32/0
  remain distinct historical outcomes. Do not repair unrelated runners or
  retry solely to force green.
- Pre/post inventories cover relevant root/desktop/VS Code output/cache
  roots, OS temp roots, and the generated diagram output. No cleanup or
  restoration occurs. The protected diagram file remains the accepted S155
  83,556-byte blob with 11 inputs and no `numpy-ts`; report any unexpected
  change and stop.
- Builder evidence gives exact changed files, package/runtime/compiler
  versions, commands/CWDs, test arithmetic, generated TS strict-compile and
  execution results, parity outcomes, first failures/retries, and residual
  owners. `git diff --check` passes.
- No release, publication, deployment, distribution, certification,
  platform claim, or visual UI acceptance is inferred.
- The `an.allclose` optional-argument defect remains separately tracked and
  is not hidden by avoiding that call form in S157 examples/tests.
