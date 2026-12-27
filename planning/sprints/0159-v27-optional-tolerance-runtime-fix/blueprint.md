# Sprint 0159 Blueprint: V0.27 Optional-Tolerance Runtime Correction

## Approach

1. At the Builder code gate, name the two owned code files and the exact
   focused/full verification commands. Wait for explicit approval before
   editing source or tests.
2. Add focused regressions that call both `an.allclose` and `an.isclose` with
   two positional arguments, then with only the optional `rtol` argument.
   Include Measurement operands to exercise Measurement analysis and ordinary
   numeric values to protect the general interpreter path.
3. Correct argument discovery in `src/runtime/nativeApiRuntime.ts` so omitted
   optional values have no runtime value or source-node lookup. Retain
   existing validation for every argument that is actually supplied.
4. Confirm omitted tolerances continue to use the package's defaults and that
   supplied numeric or valid dimensionless Measurement tolerances preserve
   existing results. Keep dimensioned/affine tolerance rejection intact.
5. Run the focused tests, no-emit TypeScript check, full root tests, and
   whitespace check. Do not run the root build because it regenerates
   `src/renderer/diagramBrowserRuntime.ts`.
6. Record the exact diff file list, command outcomes, test arithmetic, and
   any divergence in `builder-evidence.md`. Update only S159 entries in
   planning state and decisions; preserve older evidence unchanged.

## Files to Update

- `src/runtime/nativeApiRuntime.ts`
- `tests/nativeApiRuntime.test.ts`
- `planning/sprints/0159-v27-optional-tolerance-runtime-fix/builder-evidence.md`
  (new execution evidence)
- S159-specific entries in `planning/state.md` and `planning/decisions.md`

## Scope Guards

- Do not change package metadata, the catalog, transpiler, examples, docs,
  generated files, desktop/VS Code code, or prior sprint records.
- Do not change the comparison API, defaults, Measurement unit rules, or
  runtime error policy to make tests pass.
- If a correct fix requires scope beyond the runtime argument-selection path
  and its focused tests, stop and request a replan instead of expanding scope.
- Do not run build scripts that regenerate tracked output, network operations,
  package installation, test-runner retries, cleanup, or unrelated host/UI
  suites.

## Verification

From repository root, after code-gate approval:

```powershell
bun run tsc --noEmit
bun test tests/nativeApiRuntime.test.ts
bun test
git diff --check
```
