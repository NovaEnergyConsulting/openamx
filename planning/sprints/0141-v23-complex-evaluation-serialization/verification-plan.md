# Sprint 141 Verification Plan

## Status and Authorization

Architect-prepared candidate. S139 and S140 are ACCEPTED/CLOSED; this packet
is planning only and does not authorize implementation, dependency
installation, package builds, verification, or sprint disposition. Obtain
separate exact Product Owner authorization for baseline, paths, dependency
policy, commands, artifact roots, preservation, retry policy, and disposition.

## Baseline and Preservation

- Record branch/commit, `git status --short --untracked-files=all`, Bun,
  TypeScript, Node/desktop tool versions as applicable, OS, architecture,
  and root/desktop dependency state.
- Preserve S139/S140 Builder records and accepted V0.22 evidence. Keep the
  S140 residuals recorded in `planning/state.md`; they are not S141 passes.
- Use a unique S141 evidence root, for example
  `planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/`.
  Redirect transpiler artifacts beneath it using the test harness override.
- Preserve first failures and every retry chronologically. No retry cap
  applies while attempts stay in the separately authorized scope.
- Do not overwrite desktop bundles, existing `dist`, release outputs, or
  prior sprint artifacts. No public network or release activity is authorized.

## Focused Root Checks

Run only after authorization from the repository root. Candidate focused
suite, aligned with the V0.23 master plan and S139 coverage:

```powershell
bun test tests/functionBodyTypeChecking.test.ts tests/evaluator.test.ts tests/v14MathLibrary.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts
```

Run `tests/parser.test.ts` only if the implementation changes the accepted
literal/AST path; S141 must not change that syntax contract. Inspect
`package.json` for the narrowest non-emitting typecheck. Run a desktop
dependency/bundle compatibility check only to an authorized isolated output
location; do not overwrite existing app outputs. Finish with:

```powershell
git diff --check
git status --short --untracked-files=all
```

The full root suite, VS Code grammar/provider tests, desktop UI tests,
specification/example checks, and integrated V0.23 closeout belong to S143 or
S142 as specified in the master plan, unless separately authorized for a
specific dependency gate.

## Dependency Qualification

Before adding any package:

1. Record package name/version, license identifier/source, and approval basis.
2. Test or inspect Number precision, principal branches, signed-zero
   behavior, zero-domain behavior, overflow/underflow, and NaN/infinity
   handling against `complex-contract.md`.
3. Confirm the adapter can map library results/errors to the contract without
   exposing dependency exceptions or changing canonical text.
4. Prove package resolution in root Bun execution, the actual desktop bundle
   path at an isolated target, and generated runtime execution.
5. If any gate fails or no suitable package exists, stop for Product Owner
   direction before installing an alternative or implementing custom math.

## Scenario Matrix

1. Evaluate all literal forms from S139, then verify unary signs, real
   promotion, addition, subtraction, multiplication, division, and exact
   equality/inequality. Include signed-zero normalization and mixed Number/
   Complex cases.
2. Verify power for real and non-real bases with positive, negative,
   fractional, and zero real exponents; exercise the negative-real branch
   cut, zero base, and finite-result boundary.
3. Test each approved function with representative real and Complex inputs:
   magnitude stability, conjugation, angle range, principal square root,
   complex exponential/logarithm, and complex sine/cosine. Include zero
   domains and non-finite-result cases.
4. Assert ordering, remainder, Complex exponents, and unsupported function
   signatures fail statically or at runtime at the agreed boundary, with
   source-located diagnostics.
5. Verify canonical output for zero, real-only, imaginary-only, unit
   coefficients, mixed signs, exponents, and signed zero. Test report
   display, JSON top-level/nested values, CSV scalar cells, quoting, and
   invalid runtime objects.
6. Run every covered valid and invalid fixture through interpreter and
   generated execution. Compare numeric components, diagnostics/source
   locations, text forms, and JSON/CSV outputs.
7. Verify old Number math behavior and documents without Complex expressions
   remain unchanged. Confirm no Complex interpolation or implicit string
   conversion was introduced.

## Evidence and Stop Rules

- Mark each criterion PASS, FAIL, BLOCKED, or NOT RUN with direct evidence.
  Record commands/CWDs, versions, dependency/license evidence, artifact
  paths, raw failures/retries, changed paths, and limitations.
- Stop if interpreter/generated behavior diverges, a branch/domain rule
  cannot be met, a dependency license or bundle fit is unresolved, internal
  runtime values leak into JSON, or existing Number behavior changes.
- Stop on writes outside authorized paths or to historical artifacts;
  preserve and report the incident rather than restoring files without
  explicit authorization.
- Submit a Builder recommendation and wait for separate Product Owner
  disposition. Do not infer V0.23 completion or release authority.