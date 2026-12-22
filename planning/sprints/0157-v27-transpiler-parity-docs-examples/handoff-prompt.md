# Sprint 157 Handoff Prompt: V0.27 Transpiler Parity, Documentation, and Examples

You are the Builder for OpenAMX Sprint 157. Lower accepted `an` calls through
the shared transpiler runtime, prove strict-TypeScript interpreter parity,
and publish the V0.27 specification and numerical-computing example.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`, including its `Plan corrections`,
  Executive summary, Readiness signals, and recommended next action.
- `planning/plan-openamxV27MasterSprintPlan.md` and all four documents in
  `planning/sprints/0157-v27-transpiler-parity-docs-examples/`.
- S153's inventory/notes, S155's `builder-evidence.md`,
  `src/runtime/nativeApiRuntime.ts`, `src/numeric/nativeApi.ts`, and
  `src/transpilerRuntime.ts`.
- S156's `builder-evidence.md`; preserve its final VS Code 32/1 EBUSY and
  desktop Playwright startup block.

## Task Contract

- **objective**: Make generated TypeScript execute accepted `an` calls
  through the shared transpiler runtime with interpreter-equivalent values,
  state, and diagnostics, and document/example the accepted V0.27 contract.
- **owns**: After the revised Builder code gate: `src/transpiler/emit.ts`,
  `src/transpilerRuntime.ts`, narrowly scoped
  `src/typechecker/checkDocument.ts`, `src/numeric/nativeApi.ts`, and
  `scripts/check-native-api-catalog.ts` result-shape metadata/checking,
  `tests/transpiler.test.ts`, `tests/nativeApi.test.ts`,
  `tests/examples.test.ts`, `docs/language-spec-v0.27.md` (new),
  `examples/18_Numerical_Computing_with_Native_API.amx` (new),
  `examples/00_Table_of_Contents.amx`, root `README.md`,
  `desktop-app/README.md`,
  `desktop-app/src/mainview/components/help-content.json`,
  `vscode-extension/README.md`, this sprint's `builder-evidence.md`, and
  S157-specific planning-ledger entries.
- **must_not**: Do not change package versions/manifests/lockfiles, catalog
  inclusion/exclusion scope, S155 runtime/Measurement semantics, editor
  implementation/transport, `moduleLoader.ts`, diagram runtime,
  renderer/report formats, or unrelated runner behavior. The only catalog
  change allowed is the specified result-shape metadata. Do not broaden
  public `CheckedType`. Do not emit direct `numpy-ts` imports, leak private
  `NativeResult`/`NativeGenerator` types, use process-global randomness,
  allow native calls in dynamic diagram frames, or change raw TypeScript
  fence semantics. Do not clean/restore caches/temp data or claim release/
  visual acceptance. Do not modify `src/runtime/nativeApiRuntime.ts` or try
  to fix/reclassify the S155 `an.allclose` optional-argument defect; it belongs
  to the separately authorized S155 runtime replan.
- **acceptance**: Meet every condition in `acceptance.md`: generic
  catalog-backed lowering through `openamx/transpiler-runtime`, narrow
  scalar/list result-shape inference for proven catalog rules, strict
  generated TS compilation, interpreter parity for values/Measurements/
  randomness/errors/views/imported functions, per-run isolation, private
  types/handles contained, complete V0.27 spec/example/docs, and honest
  preservation of S156 host/UI residuals. Keep the recorded CLI AMX6001
  refusal as a residual; no fresh CLI output artifact is required or
  authorized, and file emission must not be claimed as verified.
- **verification**: After explicit code-gate and command authorization, run
  the exact catalog, focused/full root, build, desktop,
  and VS Code commands below. Record exact versions, CWDs, test-count
  arithmetic, generated output/cache/temp inventories, first failures/
  retries, strict compile and execution evidence, and interpreter parity.

## Builder Code Gate

Before any source, test, example, or documentation edit, post the staged
file-by-file plan, scope guards, and acceptance criteria, then wait for
explicit human approval. The Architect pack is not code-gate approval.
Obtain separate authorization for the transpiler test harness,
root/desktop/VS Code commands, and pre/post-inventory roots. No fresh CLI
output directory is required or authorized. Preserve the recorded AMX6001
refusal because the target already existed; do not overwrite it, choose
another path, or rerun the CLI file-writing command.

The initial S157 code gate did not include `src/typechecker/checkDocument.ts`,
`src/numeric/nativeApi.ts`, or `scripts/check-native-api-catalog.ts`. The
Lead Developer's replan direction permits planning this narrow checker/
catalog result-shape scope only; a fresh code gate must list and receive
explicit approval for those files. Existing partial edits in
`src/transpiler/emit.ts`, `src/transpilerRuntime.ts`,
`tests/transpiler.test.ts`, and `tests/nativeApi.test.ts` are Builder work in
progress: preserve and review them; do not reset or revert the worktree.

## Implementation Decisions

- Native lowering calls a shared helper from `openamx/transpiler-runtime`;
  generated TypeScript never imports `numpy-ts` or performs dynamic package
  member lookup.
- Create a fresh private native execution context for each generated
  top-level `run()` and share it across that run's imported modules and
  generated user-function calls. No module-global Generator/session state.
- Preserve S155's private `NativeResult<...>` by mapping it to generated-code
  internal result unions/types as needed. Do not export those internal names
  or broaden public `CheckedType`.
- Add narrow catalog-driven result-shape rules: scalar-preserving elementwise
  calls (including `an.abs` and `an.multiply`) resolve scalar versus list
  shape from input shape; seeded random calls resolve scalar versus list from
  whether optional `size` is supplied. Keep `NativeResult<...>` for genuinely
  ambiguous results; do not add an unchecked API-name table.
- Verify S155's per-run seeded Generator, Measurement, FFT, Complex,
  list-copy, diagnostics, and output rules directly in generated execution,
  not only in the interpreter.
- Keep diagrams on the existing package-free dynamic evaluator. `an`
  results must be computed before diagram creation and passed as AMX values.
- S157 parity/example assertions use `an.array_equal` or another verified
  predicate, not `an.allclose` with omitted optional tolerances. If the spec
  discusses `allclose`, disclose the known implementation limitation without
  removing it from the accepted catalog or claiming it is fixed.
- Carry S156's final VS Code host result 32/1 EBUSY and desktop
  `test:ui` startup block as residuals. Do not repair or rerun until green.

## Verification Commands

Run only after the code gate and separate command authorization. Paths are
from the repository root unless a different CWD is stated.

- Repository root:
  - `bun run scripts/check-native-api-catalog.ts --write-catalog`
  - `bun run check:native-api-catalog`
  - `bun run build`
  - `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts`
  - `bun test`
  - `git diff --check`
- `desktop-app/`:
  - `bun run typecheck`
  - `bun run test`
  - `bun run build:web`
- `vscode-extension/`:
  - `bun run compile`
  - `bun run test`

The focused transpiler suite must strict-compile and execute generated
modules as part of its test assertions. Do not infer interpreter parity from
successful transpilation alone. `bun run test:ui` is not required for this
transpiler/docs sprint; preserve S156's startup failure as historical
evidence rather than attempting an unrelated runner repair. VS Code
`bun run test` may reproduce EBUSY; record it accurately and do not retry
only to force a green result.
Run the root build before focused strict transpiler tests so they resolve the
current `dist/transpilerRuntime.d.ts` rather than stale generated declarations.

The CLI command
`bun run src/cli.ts transpile examples/18_Numerical_Computing_with_Native_API.amx --out-dir ./dist/v27-numerical-computing`
was already attempted and returned AMX6001 because its target existed. Record
that as a residual, not as successful CLI file emission. No fresh output
artifact is needed or authorized; do not rerun the command or overwrite the
existing target.

## Builder Work

1. Establish approval, worktree/runtime baseline, and pre-run output/cache/
   temp inventories. Record the protected diagram runtime hash before builds.
2. Implement qualified-call lowering through the shared transpiler runtime
   and a private per-run native context shared across imported modules and
   user functions.
3. Add only the approved catalog-driven scalar/list inference in the
   checker: scalar-preserving elementwise calls and optional-size random
   overloads. Keep public `CheckedType` unchanged and private ambiguous
   results conservative.
4. Ensure all S155 result categories strict-compile, private types are not
   exported, runtime Generator handles are contained, and native errors
   preserve interpreter diagnostic identity.
5. Add interpreter/generated parity tests for scalar/list return annotations,
   numeric arrays, Measurements,
   Complex/FFT, dtype unions, explicit seeded random, imports/functions,
   errors, list semantics, and table/chart outputs. Use a verified array
   predicate; do not add an omitted-tolerance `allclose` call.
6. Add the additive V0.27 spec, numerical example, TOC entry, and scoped root/
   desktop/VS Code documentation/help updates. Verify the example with both
   interpreter and transpiler harnesses.
7. Run the authorized commands and capture first failures/retries,
   output/cache/temp deltas, diagram hash/size, strict TypeScript compiler
   diagnostics, and parity results. Stop if the protected diagram runtime
   changes.
8. Update only S157 evidence/planning records. Preserve both S156 residuals,
   record the separate `an.allclose` S155 runtime replan dependency, report
   exact changed files and test arithmetic, and make no release or visual
   acceptance claim.
