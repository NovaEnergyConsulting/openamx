# Sprint 157 Blueprint: Transpiler Parity, Documentation, and Examples

## Approach

### 1. Establish baseline, authorization, and protected outputs

- Read S153 inventory/notes, S155 runtime closeout, S156 evidence, and the
  S155/S156 plan corrections. Treat the S155 adapter/catalog as the runtime
  authority and preserve S156's accepted runner residuals.
- Obtain separate approval for the Builder file list, generated-code tests,
  builds, desktop/VS Code checks, caches/temp roots, and retry policy. No
  fresh CLI output artifact is required or authorized. Preserve the recorded
  AMX6001 refusal caused by the existing output target; do not overwrite it,
  choose another path, or rerun the file-writing command.
- Record branch/commit, worktree status, OS/Bun/Node/TypeScript versions,
  package versions, and pre-run inventories for root `dist` and caches,
  desktop outputs, VS Code outputs if used, and OS temp roots.
- Record the protected generated diagram runtime hash/size. It must remain
  at S155's accepted 83,556-byte blob with 11 inputs and no `numpy-ts`.
  Stop if a build changes it; do not manually restore generated output.
- Do not change package manifests/lockfiles or rerun registry package
  lookups. The accepted production pin remains `numpy-ts@1.8.0`.

### 2. Add native-call lowering through the existing helper boundary

- In `src/transpiler/emit.ts`, lower `qualifiedNativeCall` nodes to a
  statically catalogued helper call from the existing
  `openamx/transpiler-runtime` subpath. Generated modules must not import
  `numpy-ts`, resolve arbitrary JS properties, or ship a second adapter.
- Reuse S155's `evaluateNativeApiCall`/fixed catalog dispatch and preserve
  source contexts for the call and each argument. Use the same `AMXRuntime`
  unit descriptors and diagnostic conversion as the interpreter.
- Add the runtime helper in `src/transpilerRuntime.ts` as a narrow public
  helper for generated output. It accepts a fixed qualified path, AMX
  arguments, source context, and an opaque per-run state; it does not expose
  `Environment`, catalog internals, `NativeResult`, or `NativeGenerator` as
  author-facing APIs.
- Thread a per-top-level-run native execution context through the generated
  `__AMXRunContext` and generated module initializers. Imported modules and
  user functions in the same run share this context. Each call to generated
  `run()` creates fresh state; no module-global or process-global Generator
  state is introduced.
- Pass the same per-run context to generated user-function calls that may
  invoke a native operation, including functions imported across the
  transpiled module graph. Preserve the author-visible function signature and
  imported module/output shape.

### 3. Reconcile static result shape without leaking internal types

- Extend `NativeApiOperation` with closed, catalog-generated result-shape
  metadata. Use only the narrowly approved rules: `scalar-preserving` for
  elementwise operations whose AMX result follows input/broadcast shape, and
  `optional-size` for seeded random operations whose result is scalar when
  `size` is omitted and an array when a numeric `size` is supplied. Other
  results retain the existing conservative catalog-overload behavior.
- In `checkDocument.ts`, resolve those rules after argument/overload
  validation. Scalar `an.abs(value)`/`an.multiply(value, 3)` infer scalar
  categories; list inputs infer list results and element categories from the
  catalog. `an.random.random(generator)` infers Number, while
  `an.random.random(generator, count)` infers Number[].
- For shapes/categories not proved by these rules, retain private
  `NativeResult<...>` and existing errors for incompatible concrete
  annotations. Do not widen or expose `CheckedType`, add permissive casts, or
  weaken annotation checking.
- Extend `scripts/check-native-api-catalog.ts` to generate/validate the
  shape-rule metadata deterministically. Do not add an independent
  checker-only list of native function names or modify the S153 callable
  inventory.

- Teach emitter type selection to translate private S155 categories
  (`NativeResult<...>`, `NativeGenerator`, `NativeUnknown`, `NativeObject`)
  into safe generated-code-only representations. Do not emit these internal
  names in public exported type declarations, `AMXRunExports`, package
  declarations, or documentation.
- Use catalog result/result-element categories, explicit dtype arguments, and
  inferred argument shape to preserve Number, Boolean, Complex, scalar/list,
  and multi-result alternatives through generated TS. Do not collapse a
  Boolean/Complex/Number dtype union to a single type.
- Validate runtime native results with the existing AMX runtime boundary.
  A static `NativeResult` is not a runtime value; inspect the actual returned
  AMX value and reject mismatches with the same diagnostic identity as the
  interpreter.
- Ensure native handles are only usable inside the current generated run.
  They cannot be exported, returned to callers, placed in views, serialized,
  or reused by a later `run()`.

### 4. Prove interpreter/transpiler parity

- Extend `tests/transpiler.test.ts` to transpile a representative native
  document, strict-compile the generated TypeScript, execute it with the
  existing test harness, and compare its exports/views with
  `evaluateDocument`/interpreter results.
- Extend `tests/nativeApi.test.ts` and the checker coverage to verify
  scalar/list inference for `an.abs` and `an.multiply`, plus omitted versus
  supplied `size` for `an.random.random`. Verify other result shapes remain
  conservative where the catalog cannot prove a concrete type.
- Cover Number arrays and broadcasting, Boolean results, Complex scalar and
  FFT values, multi-result/list outputs, Measurements and derived/display
  units, explicit per-call dtypes, and seeded random calls.
- Cover a local `fn` calling `an`, an imported function calling `an`, and two
  independently invoked generated runs. Verify same seed gives the expected
  repeatable sequence within equivalent interpreter/generated executions;
  separate run contexts do not share generator/module state.
- Use `an.array_equal` or another verified predicate for Boolean array
  comparisons. Do not call `an.allclose` with omitted optional tolerances in
  S157 tests or the example; leave that S155 runtime defect to its separate
  replan.
- Compare diagnostic code, file, line, and column for invalid shape/type,
  rejected Measurement, excluded native path, and a package domain error.
  Messages may contain implementation-specific details only where the
  acceptance contract permits; preserve stable diagnostic identity.
- Verify list argument copies, existing AMX add/remove mutation semantics,
  imported-list immutability, and serialization/view values remain
  interpreter-compatible. No excluded native mutator is introduced.
- Ensure a generated module contains only the `openamx/transpiler-runtime`
  helper import for native calls and no direct package import or package
  property path.

### 5. Add the language specification and teachable example

- Write `docs/language-spec-v0.27.md` as an additive specification linked to
  the prior spec versions. Cover syntax and precedence for qualified `an`
  calls, the reserved namespace and no-`np` rule, catalog/versioning,
  supported callable categories/exclusions, array/list shape and broadcasting,
  dtype, Measurement rules, explicit seeded Generators, mutation and
  serialization, interpreter/transpiler parity, diagnostics, and runtime
  limitations.
- Document the S155 decisions exactly: no BigInt, global RNG, path/async I/O,
  arbitrary properties, hidden dtype metadata, or unlisted mutators; only
  `fftshift`/`ifftshift` can reorder Measurement lists within the FFT
  namespace, while other FFT operations reject Measurements and Complex
  results remain Complex.
- If the spec names `an.allclose`, preserve its catalog status but disclose
  that omitted optional tolerance arguments currently trigger a runtime
  failure pending the separately authorized S155 replan. Do not claim the
  affected call form is verified or provide it as a working snippet.
- Add `examples/18_Numerical_Computing_with_Native_API.amx` as a focused,
  deterministic, input-free example. Use a typed array/matrix operation, a
  Measurement aggregate, an explicit seeded Generator, a method-only
  `an.ndarray` wrapper, and a Complex transform result. Avoid random
  assertions tied to unseeded behavior and do not use Measurements as FFT
  inputs.
- Include at least one local `fn` wrapper around a native call. Keep diagrams
  using precomputed native results only; do not put native calls into
  frame-evaluated diagram expressions.
- Update `examples/00_Table_of_Contents.amx`, root `README.md`,
  `desktop-app/README.md` and desktop `help-content.json`, and
  `vscode-extension/README.md`. Link to the new spec/example, state
  limitations honestly, and do not claim the S156 VS Code or desktop visual
  runner passed.
- Add focused `tests/examples.test.ts` coverage that evaluates the example
  and checks its documented outcomes, and transpiler tests that compare the
  same example's generated TypeScript behavior.

### 6. Verify, classify, and hand off to integrated acceptance

- Regenerate/check catalog shape metadata, then run `bun run build` before
  focused generated-code tests. This ensures strict compilation reads the
  current `dist/transpilerRuntime.d.ts`, not stale declarations.
- Run focused transpiler/native/example tests, root full tests, desktop
  typecheck/tests/web build, and authorized VS Code compile/test commands
  from the handoff.
- Record the already-attempted CLI output command as blocked by the existing
  target (AMX6001), not as successful file emission. This is a retained
  residual, not a blocker to S157 closeout; no fresh artifact or destination
  is needed or authorized.
- Inventory relevant output/cache/temp roots before and after commands.
  Preserve S156 VS Code 32/1 EBUSY and desktop `test:ui` startup failure
  distinctly; do not repair unrelated runners or retry to force green.
- Verify the protected diagram bundle did not change; if the root build
  regenerates it, compare hash/size and stop if it differs.
- Record exact changed files, generated-code strict compile/run results,
  parity evidence, command/CWD/version and test-count arithmetic, first
  failures/retries, residuals, and scope deviations in Builder evidence.
  No release claim.

## Ownership and Boundaries

- Owned after the revised Builder code-gate approval: `src/transpiler/emit.ts`,
  `src/transpilerRuntime.ts`, narrowly scoped
  `src/typechecker/checkDocument.ts`, `src/numeric/nativeApi.ts`, and
  `scripts/check-native-api-catalog.ts` result-shape metadata/checking;
  `tests/transpiler.test.ts`, `tests/nativeApi.test.ts`,
  `tests/examples.test.ts`, `docs/language-spec-v0.27.md` (new),
  `examples/18_Numerical_Computing_with_Native_API.amx` (new),
  `examples/00_Table_of_Contents.amx`, root `README.md`,
  `desktop-app/README.md`, `desktop-app/src/mainview/components/help-content.json`,
  `vscode-extension/README.md`, and S157 Builder evidence plus
  S157-specific planning-ledger updates.
- The transpiler runtime may call the existing root native adapter. Generated
  modules may not import `numpy-ts` directly.
- Not owned: package manifests/lockfiles, grammar/AST/catalog redesign,
  runtime semantics/Measurement changes, desktop or VS Code implementation
  files beyond docs/help content, diagram runtime, editor transports,
  unrelated tests/runners, or release metadata.

## Stop Conditions

- Stop before edits until the Builder posts a file-by-file code-gate plan and
  receives explicit human approval.
- The initial S157 code gate did not include `checkDocument.ts` or catalog
  result-shape metadata. Do not modify those files until the revised file list
  receives explicit approval.
- Stop if parity requires changing S155 semantics, exposing private runtime
  types, direct package imports in generated output, process-global random
  state, diagram execution of native calls, or changes to package manifests.
- Stop if a command touches an un-inventoried cache/temp/output root, changes
  the protected diagram runtime, or requires unrelated runner repair. Preserve
  failures and ask for scoped direction rather than expanding the sprint.
