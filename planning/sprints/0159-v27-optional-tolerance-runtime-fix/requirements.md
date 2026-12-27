# Sprint 0159 Requirements: V0.27 Optional-Tolerance Runtime Correction

## Document Status

Architect-prepared sprint pack. The Product Owner selected both `an.allclose`
and `an.isclose` because they share the Measurement comparison path. This
scope decision is not approval to edit source or tests; the Builder must first
present a file-by-file plan and receive explicit approval at the code gate.
No release, publication, deployment, or platform-readiness authority is
granted.

## Objective

Make interpreter calls to `an.allclose` and `an.isclose` work when the
optional positional tolerance arguments are omitted, without changing
NumPy-compatible defaults, provided-tolerance behavior, or Measurement
contracts.

The current comparison rule unconditionally selects argument indexes 0
through 3 for Measurement analysis. When `rtol` and/or `atol` are absent,
`getMeasurementInputs` can dereference a source node that does not exist,
throwing a raw `TypeError` before the numerical call executes. Only supplied
arguments may be analyzed.

## Inputs

- Project authority: `planning/plan-openamxV27MasterSprintPlan.md`, especially
  its S155 runtime residual carried through S157-S158.
- Current status and decisions: `planning/ARCHITECT_BRIEFING.md`,
  `planning/state.md`, and `planning/decisions.md`.
- Existing implementation: `src/runtime/nativeApiRuntime.ts`, including
  `measurementArgumentIndices` and `getMeasurementInputs`.
- Regression-test home: `tests/nativeApiRuntime.test.ts`.
- Product Owner scope decision: cover both `an.allclose` and `an.isclose`,
  whose tolerance handling shares the same runtime branch.

## In Scope

- Adjust Measurement argument discovery for `an.allclose` and `an.isclose` so
  it considers only supplied positional arguments and their available source
  nodes.
- Preserve package defaults when `rtol` and/or `atol` are omitted. Do not
  synthesize replacement tolerance values or pass absent values to the
  backend.
- Preserve unit compatibility checks for the compared values and existing
  dimensionless, non-affine tolerance rules for any provided Measurement
  tolerances.
- Add focused interpreter runtime regressions for both calls with omitted
  optional arguments, including the two-argument form and the three-argument
  form where only `rtol` is supplied. Cover ordinary numeric inputs and
  Measurement inputs as appropriate to reproduce the absent-source-node
  failure.
- Retain coverage of supplied tolerance behavior, including the existing
  fully specified call and rejection of unsupported tolerance units.
- Record exact changed files, verification results, test arithmetic, and any
  residuals in this sprint's `builder-evidence.md`; append S159 execution
  results to planning state/decisions.

## Out of Scope

- Any `numpy-ts` package, catalog, manifest, lockfile, or dependency change.
- Changes to transpiler lowering/runtime, the language specification, CLI,
  examples, docs, generated output, or public native API signatures.
- Changes to Measurement semantics beyond safe handling of absent optional
  tolerance arguments.
- Desktop, VS Code, browser, UI, host-runner, or release work.
- Reopening, retrying, repairing, or reclassifying S155-S158 host/UI/CLI
  residuals or editing prior sprint evidence.

## Constraints

- The Builder must obtain explicit approval for the exact file-by-file
  source/test plan before editing any source or test file.
- Preserve existing list, module, diagnostic, and numerical behavior; do
  not silently catch or default a runtime error.
- Keep changes limited to `src/runtime/nativeApiRuntime.ts` and
  `tests/nativeApiRuntime.test.ts`, plus S159 evidence and ledger entries.
- Do not run dependency installation, registry/network commands, cleanup,
  or tests for desktop/VS Code. Do not run `bun run build`, which regenerates
  the protected diagram runtime; use the no-emit typecheck command listed in
  the handoff.
- Preserve the S158 acceptance and all separately recorded S155-S157
  residuals. A passing S159 correction is not a release or platform claim.
