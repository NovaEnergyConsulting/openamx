# Sprint 155 Handoff Prompt: Numerical Runtime and Measurement Adapter

You are the Builder for OpenAMX Sprint 155. Implement the runtime adapter for
the S154 `an` catalog, with safe AMX/backend conversion, source-located
failures, the explicit seeded Generator contract, and every Measurement
behavior accepted in S153 subject to the explicit S155 FFT/Complex
Measurement decision. Preserve S154's private `NativeResult<...>` static
treatment. Do not implement transpiler or editor-surface integration.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`, including its Executive summary,
  Readiness signals, Plan corrections, and recommended next action.
- `planning/plan-openamxV27MasterSprintPlan.md` and all four documents in
  `planning/sprints/0155-v27-numerical-runtime-measurement-adapter/`.
- S153's `builder-evidence.md`, `api-inventory.csv`,
  `api-inventory-notes.md`, and `numerical-contract.md`.
- S154's `builder-evidence.md`, `src/numeric/nativeApi.ts`,
  `scripts/check-native-api-catalog.ts`, and focused
  `tests/nativeApi.test.ts`.

## Task Contract

- **objective**: Execute accepted qualified `an` catalog calls in the
  interpreter through one safe runtime adapter, preserving the S153 value,
  Measurement, dtype, random, error, alias, and serialization contracts.
- **owns**: After the separate Builder code gate: `src/runtime/nativeApiRuntime.ts`
  (new), `src/runtime/evaluateExpression.ts`, narrowly scoped
  `src/runtime/environment.ts` and `src/runtime/measurement.ts`,
  `src/runtime/evaluateDocument.ts`, `src/runtime/diagramModel.ts`,
  `src/typechecker/checkDocument.ts`, `src/numeric/nativeApi.ts`,
  `scripts/check-native-api-catalog.ts`,
  `scripts/build-diagram-runtime.ts`, generated
  `src/renderer/diagramBrowserRuntime.ts`, `tests/nativeApiRuntime.test.ts`
  (new) and directly related runtime/Measurement/diagram tests,
  `scripts/smoke-native-api-node.mjs` (new), this sprint's
  `builder-evidence.md`, and S155-specific planning-ledger additions.
- **must_not**: Do not alter the exact `numpy-ts@1.8.0` pin, any manifest or
  lockfile, `moduleLoader.ts`, public `CheckedType` into a union, the
  S154-qualified grammar/AST/catalog surface, transpiler/emitter, desktop/
  VS Code UI/RPC/LSP, docs/examples, or prior sprint evidence. Do not expose
  excluded APIs, arbitrary package properties, BigInt, mutators, global/
  unseeded randomness, async/path I/O, or undefined Measurement behavior.
  Do not run npm metadata/install commands, clean/restore caches/temp data,
  manually edit or restore the generated diagram runtime, or allow its
  generated dependency graph to include `numpy-ts`.
- **acceptance**: Meet every criterion in `acceptance.md`: deterministic
  runtime coverage for all 406 PROPOSE paths, robust scalar/list/tuple
  normalization, complete shared Measurement rules, evaluation-owned seeded
  generators that never escape, rejection of Measurements by every FFT
  operation except value-preserving `fftshift`/`ifftshift`, explicit
  diagnostics, no input mutation, unchanged serialization/list/module
  semantics, a `numpy-ts`-free diagram bundle with ordinary dynamic `fn`
  behavior preserved, successful root/Node verification, and honest
  preservation of prior baselines.
- **verification**: After explicit Builder code-gate and command/network
  authorization, run the Bun metadata fetch, catalog check, focused/full root
  tests/build, exact Node 22.23.2 smoke, authorized desktop and VS Code
  commands, and final `git diff --check` below. Inventory relevant output,
  package/test caches, `%TEMP%`/`%TMP%`, runner temp roots, and the generated
  diagram file before and after write-capable validation.

## Product and Implementation Decisions

- S154 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Keep the exact root
  `numpy-ts@1.8.0` package pin. If registry latest or exact-package integrity
  differs, stop for a new Product Owner decision; do not upgrade.
- Retain S154's private, conservative `NativeResult<...>` static category.
  Runtime scalar/list/multi-result normalization is determined by actual
  returned values and catalog metadata. Do not widen the public checker
  union to address this residual.
- Keep the diagram browser runtime on the shared browser-safe AMX evaluator,
  with no static import of the native adapter. Ordinary `fn` calls in
  dynamic diagram expressions remain resolved and executed before each frame
  is drawn. Compute `an` results in the normal document runtime and pass them
  as AMX values; reject direct or transitive native calls in expressions
  evaluated by the diagram frame runtime before browser rendering.
- Inject the native-call executor only into normal document evaluation and
  its user-function frames. The diagram environment must not receive or
  serialize that executor. Extend the diagram bundle build check to fail if
  its module graph includes `numpy-ts`.
- The current 8,782,086-byte generated diagram runtime is an unaccepted
  pre-amendment output and must remain untouched until an approved build
  regenerates it from the isolated dependency graph. Do not manually restore
  the old 80,283-byte version.
- The Lead Developer accepts a diagnostic at the containing user-function
  declaration start for a transitive native call when the inner token is not
  available. Direct-call diagnostics should still use the native path or
  argument source. The previous test's exact column-44 expectation is
  superseded. The two prior repair attempts remain recorded; this acceptance
  change is not a retry-budget reset. After a revised code gate, update the
  assertion and run the test once under the amended criterion. A distinct new
  failure remains subject to the standard two-attempt limit.
- Complete the S153-defined Measurement families that S154 deferred.
  Represent Measurement behavior per catalog operation, and use the same
  machine-readable rule in static checking and runtime validation. Any
  proposed path without an explicit S153 rule must reject Measurement input.
- Apply the Lead Developer's S155 exception: reject Measurement input for all
  `an.fft.*` paths except `fftshift` and `ifftshift`. These shifts must
  preserve each Measurement value and unit exactly in AMX list space. Never
  turn Complex FFT results into Measurements, drop imaginary components, or
  silently discard units. Keep S153's numerical contract unchanged as
  historical evidence.
- `NativeGenerator` is evaluation-scoped and internal. It can be held in an
  environment for later calls, but must not be exported, returned by
  `Environment.toObject()`, exposed through CLI/diagram values, or serialized.
- Use Bun-native registry metadata only. Before tests, resolve and inventory
  the actual OS temp roots; before builds, hash/inventory the tracked
  `src/renderer/diagramBrowserRuntime.ts`. S154's npm-cache baseline gap is
  accepted and irrecoverable; do not rerun npm commands or clean caches.

## Builder Code Gate

Before editing any source, test, script, or other app file, post the exact
file-by-file implementation plan, scope guards, and acceptance criteria, then
stop and wait for explicit human approval of that Builder plan. The prior
Product Owner package decision and acceptance of this sprint packet are not
code-gate approval. Obtain separate authorization for Bun registry access,
build/test/host commands, inventories, retries, and output/temp roots.

## Verification Commands

Run only after the code gate and separate command/network authorization.
Use repository root unless a different CWD is listed. The Node executable is
the existing S148 portable runtime; do not download or substitute Node.

- Repository root:
  - `bun -e "for (const request of ['latest','1.8.0']) { const response=await fetch('https://registry.npmjs.org/numpy-ts/'+request); if(!response.ok) throw new Error(request+' registry status '+response.status); const data=await response.json(); console.log(JSON.stringify({request,version:data.version,license:data.license,engines:data.engines,exports:request==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity})); }"`
  - `bun run check:native-api-catalog`
  - `bun test tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts`
  - `bun test tests/diagram.test.ts`
  - `bun run build`
  - `bun test`
  - `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version`
  - `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\scripts\smoke-native-api-node.mjs`
  - `git diff --check`
- `desktop-app/`:
  - `bun run typecheck`
  - `bun run test`
  - `bun run build:web`
- `vscode-extension/`:
  - `bun run test`

`tests/nativeApiRuntime.test.ts`, `scripts/smoke-native-api-node.mjs`, and
the catalog's machine-readable Measurement rules/checks are S155
deliverables. Run the Node smoke after the root build. The root build is now
expected to regenerate `src/renderer/diagramBrowserRuntime.ts`; accept only
the generator-produced file whose build graph contains no `numpy-ts`, while
preserving ordinary `fn`-driven frames. Do not manually restore the old
artifact or accept an output that still includes the package. The desktop UI
runner failure from S153 is not authorization to repair its runner; do not
infer visual acceptance. Inventory VS Code host temporary roots before its
test.

## Builder Work

1. Establish Builder code-gate approval and command authorization; record
   branch, worktree, versions, S154 root dependency pin, and all repository/
   OS-temp output inventories.
2. Fetch metadata using the exact Bun command. Check latest and pinned
   integrity against S153. Stop if version/integrity changed.
3. Add per-operation Measurement rules to the shared catalog and make the
   catalog checker verify complete rule coverage. Remove duplicate partial
   Measurement allowlists from static and runtime consumers.
4. Implement one safe runtime adapter and dispatch all accepted catalog
   `PROPOSE` paths. Normalize actual scalar/list/multi-results; validate
   shapes, dtypes, unsupported values, package errors, and Measurement rules.
5. Implement evaluation-scoped explicit Generators, deterministic
   per-generator state, and output/environment non-escape. Preserve AMX list
   aliasing, function copy boundaries, imported immutability, module loading,
   and output formats.
6. Expand static Measurement checking to the same catalog rule set. Retain
   private `NativeResult<...>` and existing public checker types.
7. Add focused runtime, Measurement, random, error, list-immutability, and
   serialization tests plus the direct Node 22.23.2 smoke harness. Include
   FFT tests for static/runtime Measurement rejection, exact-unit-preserving
   shifts, and Complex result preservation. Update the transitive diagnostic
   test to accept the containing function declaration start; do not spend a
   third repair attempt trying to recover the inner token column.
8. Run authorized commands. Capture first failures/retries, post-run
   inventories, `diagramBrowserRuntime.ts` hash and size, bundle module-graph
   proof, test arithmetic, and exact runtime results. Stop if `numpy-ts`
   remains in the diagram bundle or if ordinary dynamic `fn` frame behavior
   regresses; never manually edit/restore generated output or clean caches/
   temp roots.
9. Update S155 evidence and ledgers only. Preserve all S154/S153/S152
   results, and report exact changed files, deviations, and unresolved
   blockers for separate Product Owner disposition.
