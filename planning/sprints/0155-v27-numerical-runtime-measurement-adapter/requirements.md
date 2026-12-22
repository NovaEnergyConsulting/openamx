# Sprint 155 Requirements: V0.27 Numerical Runtime and Measurement Adapter

## Document Status

Architect-prepared runtime implementation packet. Sprint 154 is
ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The Product Owner accepted keeping
the private `NativeResult<...>` treatment and assigned the remaining
S153-defined Measurement static rules to S155. The root dependency is already
pinned to the accepted `numpy-ts@1.8.0`. This packet is not approval to begin
code changes: the Builder must first present a file-by-file plan and wait for
explicit approval at the Builder code gate. No release, publication,
deployment, distribution, certification, or broader platform authority is
granted.

## Objective

Implement the shared runtime adapter for the accepted `an` catalog:
convert AMX scalar/list values to safe backend inputs and normalize actual
runtime results back to AMX values, with source-located errors, the approved
seeded Generator contract, and every Measurement rule defined by S153 as
amended by the Lead Developer's FFT/Complex Measurement decision. Preserve
S154's conservative private static result type and all existing AMX list,
Measurement, evaluation, module, and serialization contracts.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md) is the
  authority for S155's runtime scope and later-sprint boundaries.
- [S153 Builder evidence](../0153-v27-numpy-ts-qualification/builder-evidence.md),
  [complete callable inventory](../0153-v27-numpy-ts-qualification/api-inventory.csv),
  [inventory rules](../0153-v27-numpy-ts-qualification/api-inventory-notes.md),
  and [numerical contract](../0153-v27-numpy-ts-qualification/numerical-contract.md)
  define the accepted package candidate, supported API, units, dtypes,
  randomness, mutation, and error contracts.
- [S154 Builder evidence](../0154-v27-qualified-namespace-static-catalog/builder-evidence.md)
  and S154's [catalog](../../../src/numeric/nativeApi.ts),
  [catalog checker](../../../scripts/check-native-api-catalog.ts), and
  [acceptance record](../../state.md) define the existing syntax, catalog,
  private `NativeResult<...>` and `NativeGenerator` categories, and
  accepted residuals.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the
  [Architect briefing](../../ARCHITECT_BRIEFING.md) record S154's closeout
  and the plan corrections that this sprint carries forward.
- The only approved production package is exact `numpy-ts@1.8.0` with the
  S153-verified integrity. Do not float, upgrade, or add child-package
  copies. If the registry's latest stable release or the pinned integrity
  has changed, stop for a new Product Owner decision; do not use npm commands.

## In Scope

- Add a single shared runtime adapter for all S154 catalog entries marked
  `PROPOSE`, using static catalog lookup and fixed package entry points.
  Explicitly reject all catalogued exclusions and any unknown native path;
  never invoke package properties from an unchecked user-provided string.
- Convert finite, rectangular, type-coherent AMX Number, Boolean, and Complex
  scalar/list trees into package values. Enforce rank, shape, broadcasting,
  axes, index, dtype, integer range, empty-input, and package preconditions
  from the S153 contract. Do not persist dtype metadata on AMX lists.
- Normalize each actual package result by its runtime category and shape:
  finite numbers, booleans, AMX Complex values, Measurements, scalars,
  rectangular nested lists, and documented multi-result lists. Validate
  dynamic scalar/array alternatives using catalog metadata and actual values;
  do not expand S154's existing public `CheckedType` union. Keep
  `NativeResult<...>` private and conservative for static alternatives.
- Implement the complete Measurement behavior specified in the S153
  operation matrix. This includes dimensional arithmetic and powers,
  dimensionless elementary functions, compatible comparisons, safe
  selection/shape operations, defined reductions/statistics, the specified
  linear-algebra operations, the amended FFT-shift rule, and
  differences/gradient. Use existing physical/display conversion, unit
  composition/power, affine-unit, and canonical-unit helpers. Reject any
  Measurement operation without an explicit S153 rule or S155 amendment;
  never drop units to call the backend.
- Apply the Lead Developer's S155 FFT/Complex Measurement decision: reject
  Measurement inputs to every `an.fft.*` operation except
  `an.fft.fftshift` and `an.fft.ifftshift`. These two value-preserving shifts
  may reorder a homogeneous Measurement list but must preserve every
  Measurement's numeric value and display unit exactly; handle them in the
  AMX value domain without converting Measurement values into FFT backend
  scalars. FFT outputs that may be Complex are never wrapped as Measurements.
- Replace S154's partial, independent Measurement path sets with a
  machine-readable per-operation rule in the shared native catalog. Every
  proposed API path must declare a specific Measurement rule or an explicit
  reject rule. Static checking and runtime validation must consume the same
  rule identifiers.
- Require `an.random.default_rng(seed)` with an explicit finite safe-integer
  seed and evaluation-scoped `NativeGenerator` handles. Random operations
  require a generator created for the current evaluation; equal seeds
  reproduce sequences and independent generators maintain independent state.
  No implicit/global random state or time-derived seed is permitted.
- Keep generator handles internal to the evaluation environment. They may be
  stored temporarily for later random calls but may not be exported, returned
  as AMX results, included in `Environment.toObject()`/CLI result maps, or
  serialized to JSON/CSV/reports. Reject unsupported exposures explicitly.
- Preserve AMX list alias identity, user-function list deep-copy boundaries,
  imported-list immutability, and error atomicity. The accepted native
  catalog exposes no mutating ndarray method; adapt inputs through copies
  and return fresh lists so package views cannot mutate AMX lists.
- Map package and adapter failures to standard source-located AMX runtime
  diagnostics. Preserve the original package cause/message when reporting a
  failure; do not broadly catch errors, silently default, or return
  success-shaped values.
- For a direct qualified native call, report its call/path or offending
  argument source. When a native call is discovered transitively in a
  user-defined function body and the inner call token is not available to the
  caller, the function declaration start is an accepted source location. The
  diagnostic must still identify the file, line, and column; S155 does not
  require the inner native token's exact column for this transitive case.
- Isolate numerical dispatch from the browser diagram runtime. The shared
  expression evaluator must not statically import `nativeApiRuntime`;
  inject the native-call executor only into normal document evaluation.
  `diagramBrowserRuntime` must continue to resolve and execute ordinary
  user-defined `fn` calls with the existing AMX evaluator before drawing each
  requested frame, but must not include `numpy-ts` or the native catalog
  implementation.
- Native API calculations used as diagram data must execute in normal
  document evaluation before the diagram model is serialized; diagrams may
  consume the resulting AMX bindings. Direct or transitive `an` calls in
  expressions that the diagram frame evaluator would execute are rejected
  with a source-located diagnostic before browser rendering.
- Regenerate `src/renderer/diagramBrowserRuntime.ts` only through
  `scripts/build-diagram-runtime.ts` after the dependency split. The new
  generated output is in S155 scope and must be verified not to embed a
  `numpy-ts` package module. Do not manually edit or restore the currently
  observed oversized generated output.
- Extend the shared static Measurement checker to cover every S153-approved
  Measurement family and reject all unspecified cases, using the same
  catalog rules as the runtime adapter.
- Add focused runtime and Measurement regression tests, including the
  S154-accepted `NativeResult<...>` behavior and non-serializable Generator
  boundary.

## Out of Scope

- Grammar, qualified-call AST, API inventory, namespace resolution,
  completion/signature facts, or package catalog surface redesign. S155
  consumes S154's accepted catalog and may extend its metadata only to encode
  runtime/Measurement dispatch and per-operation rules.
- Native-call TypeScript emission, transpiler runtime changes, language
  specification, examples, desktop/VS Code UI/RPC/LSP integration. These
  remain S156/S157 scope.
- A public `NativeResult` union, general-purpose `NDArray` value type,
  persistent dtype metadata, package constructors, arbitrary property
  access, or new `numpy-ts` functions outside accepted S153 `PROPOSE` rows.
- Changes to `moduleLoader.ts` security/containment, input/output paths,
  existing measurement semantics, renderer/report formats, or package
  placement/version.
- Redesigning diagram syntax, animation behavior, frame transport, SVG output,
  or the diagram payload format. Preserve existing dynamic frame evaluation
  and ordinary user-defined `fn` behavior; only isolate the numerical adapter
  and prohibit native calls in diagram frame expressions.
- Mutating API exposure, implicit random-state APIs, BigInt-backed dtypes,
  asynchronous/path-based I/O, unsupported values, lossy coercion, or any
  undefined Measurement-unit behavior.
- FFT or other Complex results represented as Measurements, and Measurement
  input to any FFT callable except value-preserving `fftshift`/`ifftshift`.
- Reopening or reclassifying the accepted S152/S153/S154 test, cache, UI, or
  platform evidence. No release, publication, deployment, distribution, or
  certification work.

## Plan Corrections Carried Forward

- Use Bun-native registry metadata fetches only. S154's two npm metadata
  calls preceded its accepted fresh inventory, and its later npm-cache delta
  is unattributed and irrecoverable. Do not repeat npm commands or clean/
  restore the cache.
- Before any host/test command, resolve `%TEMP%` and `%TMP%` and inventory
  every actual test-runner root. S154 found both variables resolving to
  `C:\Users\gamez\AppData\Local\Temp`; `D:\AppData\Local\Temp` was absent
  then. Recheck rather than assume those paths are unchanged.
- Inventory the tracked build-generated
  `src/renderer/diagramBrowserRuntime.ts` before builds. The first S155 Stage 2
  build expanded it from 80,283 bytes to 8,782,086 bytes by pulling in the
  new numerical adapter; that output is unaccepted and must not be restored
  manually. After isolating the adapter, a successful build is expected to
  regenerate this file. Accept that generated change only when the build
  dependency graph proves `numpy-ts` is absent and ordinary diagram `fn`
  execution remains covered.
- Encode per-operation Measurement rules in the shared catalog. S154's
  generic catalog references and small hard-coded allowlist did not cover all
  S153-approved Measurement families; S155 is responsible for completing
  their static and runtime classification.
- The Lead Developer accepted the declaration-start source location for a
  transitive native call. Preserve precise direct-call locations, but do not
  retry or expand scope to recover the inner token's column where the
  function-body AST provides only its declaration source.
- The S153 FFT row's Measurement-unit preservation is superseded for S155 by
  the Lead Developer decision: reject Measurement for all FFT callables
  except `fftshift`/`ifftshift`, which preserve the original Measurement
  values and units. Keep S153's original qualification artifact unchanged;
  this explicit S155 exception is the implementation authority.

## Constraints and Baselines

- Obtain separate Product Owner authorization for the Builder code-gate
  plan, registry fetch, builds/tests, direct Node execution, host tests,
  output/cache/temp roots, and retry policy. Product Owner acceptance of the
  package and S154 closeout do not approve S155 code changes.
- Record branch/commit, worktree status, OS/runtime/package versions, and
  pre-run inventories before write-capable commands. Include root `dist`,
  `node_modules`/Bun cache, test caches, desktop output/cache roots, VS Code
  output/test roots if exercised, `%TEMP%`, `%TMP%`, and the generated
  diagram-runtime file. Preserve first failures and every authorized retry;
  do not clean/restore output, caches, or temp roots.
- Preserve S154 baselines: root suite 855/0; desktop suite 9/0 plus RPC
  contract; desktop typecheck and web build pass; VS Code suite 32/0. The
  desktop `test:ui` was not run in S154; S153's Windows startup failure
  remains historical, not a new S155 result.
- Preserve S153's root 845/0, desktop 9/0/build/typecheck, desktop UI startup
  failure, VS Code 31/1 EBUSY, and the accepted S152/S151 historical
  outcomes separately. Do not imply S155 resolves old UI or test-runner
  residuals.
- No package manifest/lockfile changes, manual edits to generated diagram
  output, prior sprint evidence changes, or cache/temp cleanup. The diagram
  runtime may change only as the output of the approved build after the
  adapter is isolated. Update status only to the standard S155
  `apply-pack` marker after this Architect amendment.

## Deliverables

- A catalog-backed runtime adapter for the accepted `an` API, with
  deterministic input/output conversion, unit/dtype/shape validation,
  source-located diagnostics, and explicit Generator handling.
- Complete per-path Measurement rule metadata consumed by static checking
  and runtime validation, covering the accepted S153 contract and explicit
  rejection for every unsupported case.
- Runtime dependency injection that keeps `numpy-ts` out of the generated
  diagram bundle while preserving ordinary `fn`-driven frame evaluation, and
  a regenerated diagram runtime with verifiable package exclusion.
- Runtime tests and an executable direct Node 22.23.2 smoke harness.
- S155 Builder evidence with exact file list, package metadata, all command
  results/test arithmetic, direct host result, inventories, failures/retries,
  deviations, and residual owners.
