# Sprint 141 Requirements: V0.23 Complex Evaluation and Serialization

## Document Status

Architect-prepared sprint packet. Sprint 139 and Sprint 140 were
ACCEPTED/CLOSED on 2026-12-02. This packet authorizes planning only; obtain
separate exact Product Owner authorization before source changes, dependency
installation, verification, or sprint disposition.

## Goal

Implement Complex runtime values, arithmetic, approved functions, canonical
display, JSON/CSV serialization, and generated-runtime parity on the syntax
and static contracts accepted in Sprint 139. Qualify any numerical dependency
for licensing, behavior, and availability across supported runtime bundles
before adopting it.

## Inputs and Authority

- V0.23 scope and Sprint 141 sequence:
  [`plan-openamxV23MasterSprintPlan.md`](../../plan-openamxV23MasterSprintPlan.md).
- Accepted S139 Complex syntax/type contract:
  [`foundation-contract.md`](../0139-v23-enum-flow-complex-syntax-foundations/foundation-contract.md)
  and [`Builder evidence`](../0139-v23-enum-flow-complex-syntax-foundations/builder-evidence.md).
- S140 closeout and residuals: `planning/state.md`, `planning/decisions.md`,
  and [`Builder evidence`](../0140-v23-datetime-api-arithmetic/builder-evidence.md).
- Normative runtime/value/output contract: [`complex-contract.md`](complex-contract.md).
- Candidate source surfaces: `src/runtime/measurement.ts`,
  `src/runtime/evaluateExpression.ts`, `src/runtime/standardLibrary.ts`,
  `src/runtime/valueSerialization.ts`, `src/runtime/outputData.ts`,
  `src/transpiler/emit.ts`, and `src/transpilerRuntime.ts`.
- Candidate focused tests: `tests/evaluator.test.ts`,
  `tests/functionBodyTypeChecking.test.ts`, `tests/v14MathLibrary.test.ts`,
  `tests/outputData.test.ts`, `tests/valueSerialization.test.ts`, and
  `tests/transpiler.test.ts`.

## In Scope

- Introduce one explicit, finite Complex runtime value with real and
  imaginary components and a reliable runtime type guard. Keep the
  representation consistent across interpreter and generated runtime.
- Evaluate imaginary literals and implement real promotion, unary signs,
  addition, subtraction, multiplication, division, equality/inequality, and
  Complex-base powers with real exponents.
- Implement `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos`
  under the signatures, principal branches, domain rules, and diagnostics in
  `complex-contract.md`. Preserve existing Number behavior for existing
  mathematical overloads.
- Reject ordering comparisons, Complex-valued exponents, invalid domains,
  and non-finite results consistently in interpreter and generated paths.
- Implement canonical display for reports and CSV, and JSON output as the
  object `{real, imaginary}`. Normalize signed zero and omit zero terms.
- Add typed output support for Complex values directly and within supported
  lists/records. Keep JSON structure and canonical text as distinct output
  representations.
- Qualify and document any numerical dependency before adding it. Verify its
  license, principal-branch and finite/domain behavior, Number precision,
  and compatibility with root Bun, desktop bundling, and generated runtime.
- Add focused tests for parser-to-runtime behavior, all approved operators
  and functions, branch/domain cases, normalization, JSON/CSV/display, and
  interpreter/generated parity.

## Out of Scope

- DateTime APIs/arithmetic or changes to the accepted S140 behavior and
  residuals.
- Editor highlighting, desktop decoration, VS Code TextMate changes,
  `docs/language-spec-v0.23.md`, examples, and guide navigation; Sprint 142
  owns these.
- Complex ordering, Complex-valued exponents, new literal spellings,
  additional functions, or general-purpose complex input syntax not stated
  in `complex-contract.md`.
- Implicit Complex string interpolation, custom numeric precision beyond AMX
  Number precision, symbolic algebra, or arbitrary-precision arithmetic.
- Release/version changes, publication, deployment, distribution, or
  platform certification. No package is adopted without the required
  qualification and any necessary separate approval.
- Reopening or resolving S139, S140, or V0.22 dispositions and residuals.

## Constraints

- Preserve the accepted S139 AST, `im` suffix, precedence, static operator
  matrix, and diagnostics except where runtime behavior is explicitly added.
- Runtime components must be finite AMX Numbers. Normalize both `+0` and
  `-0` at construction/operation boundaries.
- Equality compares normalized real and imaginary components exactly using
  AMX Number equality; do not introduce a tolerance.
- Existing Number overloads and all behavior for documents without Complex
  values remain unchanged.
- A dependency candidate that is incompatible with the license, runtime
  bundles, or required principal-branch/domain behavior is not added by
  default. Stop for a Product Owner decision if no candidate qualifies.
- Preserve user changes and accepted historical evidence. Isolate generated
  test outputs under a unique authorized S141 artifact root.