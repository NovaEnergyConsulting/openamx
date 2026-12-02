# Sprint 141 Blueprint: V0.23 Complex Evaluation and Serialization

## Approach

1. Obtain separate exact Product Owner authorization for the baseline,
   source-change allowlist, dependency policy, verification commands,
   artifact root, preservation rules, retry policy, and disposition process.
   Record branch/commit and complete worktree status.
2. Read `complex-contract.md`, S139's accepted `foundation-contract.md`, and
   S139/S140 Builder evidence. Preserve the S140 DST, generated-build, and
   post-recovery audit residuals; S141 does not silently resolve them.
3. Qualify a candidate complex library before adding it. Record license,
   numerical behavior, principal branches, error behavior, package version,
   and root Bun/desktop/generated-runtime availability as required by the
   contract. If no candidate qualifies, stop for a Product Owner decision.
4. Introduce the explicit finite Complex runtime value and a narrow adapter
   for construction, promotion, arithmetic, functions, comparisons, and
   canonical formatting. Keep library-specific objects and exceptions
   inside the adapter.
5. Replace the S139 explicit interpreter refusal with evaluation of
   `imaginaryLiteral`. Implement agreed arithmetic in the evaluator and
   operator-dispatch path, preserving Number-only behavior and source spans.
6. Add checker signatures and runtime dispatch for `conjugate` and `arg`,
   and extend existing `abs`, `sqrt`, `exp`, `log`, `sin`, and `cos`
   overloads only for Complex. Preserve existing Number overloads and the
   established real `log` base-10 behavior.
7. Implement one canonical Complex formatter and use it in report/value
   display and CSV. Add explicit JSON serialization as `{real, imaginary}`;
   never expose the internal brand. Cover top-level, list, and record
   outputs under existing shape rules.
8. Replace the S139 explicit transpiler refusal with generated expression,
   operator, built-in, output-descriptor, and serialization behavior using
   the same adapter contract. Preserve source-located errors and ensure
   dependency resolution works in generated modules and desktop bundles.
9. Add focused tests for every operator/function, promotion, principal
   branches, domains, finite results, canonical text, signed-zero
   normalization, JSON/CSV, and interpreter/generated parity. Keep the
   generated harness and test artifacts isolated.
10. Run authorized focused core, checker, serialization, and transpiler
    tests, plus the narrowest applicable non-emitting typecheck and required
    desktop dependency/bundle compatibility check. Do not run full V0.23
    acceptance or S142 editor/spec work.
11. Record exact commands/CWDs, runtime/package versions, dependency
    qualification evidence, artifact paths, raw first failures and every
    retry, changed files, and residuals in `builder-evidence.md`. Submit a
    recommendation for separate Product Owner disposition.

## Candidate Change Surface

- `src/runtime/complex.ts` or the narrowest suitable existing runtime module
- `src/runtime/evaluateExpression.ts`
- `src/runtime/standardLibrary.ts`
- `src/runtime/valueSerialization.ts`
- `src/runtime/outputData.ts`
- `src/transpiler/emit.ts` and `src/transpilerRuntime.ts`
- `src/typechecker/checkDocument.ts`
- Root and, if required by actual bundling topology, desktop package manifests
  and lockfiles for an explicitly qualified dependency
- `tests/evaluator.test.ts`, `tests/functionBodyTypeChecking.test.ts`,
  `tests/v14MathLibrary.test.ts`, `tests/outputData.test.ts`,
  `tests/valueSerialization.test.ts`, and `tests/transpiler.test.ts`
- Sprint 141 packet and Builder evidence under this directory

Keep changes limited to Complex semantics and direct integration. Do not edit
historical sprint evidence or resolve unrelated DateTime residuals.

## Risks and Stop Conditions

- Existing evaluator/emitter explicitly reject Complex; leaving either
  refusal reachable creates interpreter/generated divergence.
- A generic `{real, imaginary}` object can collide with user record data.
  Use a reliable internal brand and strip it at JSON output.
- Directly serializing a Complex object produces the wrong JSON/CSV/report
  form. Route each boundary through the required formatter/codec.
- Third-party branch cuts and zero/overflow behavior may differ. Normalize
  behavior in the adapter and stop if required semantics cannot be met.
- Existing `log(Number)` is base 10. Preserve it; Complex `log` uses the
  principal base-10 convention recorded in the contract.
- Stop if no dependency candidate satisfies license and bundling needs, if
  the approved math/domain contract must change, if unapproved syntax or
  coercions are required, or if work touches protected historical artifacts.