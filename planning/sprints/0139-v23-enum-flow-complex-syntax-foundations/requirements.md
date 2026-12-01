# Sprint 139 Requirements: V0.23 Enum Flow and Complex Syntax Foundations

## Document Status

Architect-prepared sprint packet. V0.22 and Sprint 138 were accepted/closed
with recorded residuals on 2026-11-30. This packet authorizes planning only;
obtain separate exact Product Owner authorization before source changes,
implementation verification, or sprint disposition.

## Goal

Establish V0.23's static enum-flow behavior, the built-in `DateTimeUnit`
type/environment contract, and the parser/typechecker foundations for Complex
values. Preserve enum runtime representation and existing expression
precedence. Deliver no DateTime operations or Complex runtime arithmetic in
this sprint.

## Inputs and Authority

- V0.23 scope and sequence:
  [`plan-openamxV23MasterSprintPlan.md`](../../plan-openamxV23MasterSprintPlan.md).
- Feature brief:
  [`features-V23.md`](../../ideas/features-V23.md).
- Normative Sprint 139 contract: [`foundation-contract.md`](foundation-contract.md).
- V0.22 accepted disposition and residuals: `planning/state.md` and
  `planning/decisions.md`.
- Candidate implementation surfaces: `src/ast/types.ts`,
  `src/parser/parseExpression.ts`, `src/typechecker/checkDocument.ts`,
  `src/runtime/environment.ts`, and `src/runtime/standardLibrary.ts`.
- Candidate focused tests: `tests/parser.test.ts`,
  `tests/functionBodyTypeChecking.test.ts`, `tests/listSemantics.test.ts`,
  `tests/isTypeChecking.test.ts`, and `tests/evaluator.test.ts`.

## In Scope

- Preserve declared enum identity in static inference through function
  arguments and returns, assignments, records, lists, nullable values,
  conditionals, and imported declarations.
- Cover both numeric-valued and string-valued enums, including distinct enum
  declarations whose members share a primitive value.
- Add built-in enum `DateTimeUnit` with `years`, `months`, `days`, `hours`,
  `minutes`, and `seconds`, available consistently to the typechecker and
  runtime environment. Its static type remains `DateTimeUnit`; runtime values
  remain primitive strings matching the member labels.
- Add a static `Complex` type and parse imaginary numeric literals using the
  exact lowercase `im` suffix, including `5im` and the expression `2 + 3im`.
- Preserve original source spans, existing numeric literal rules, and
  precedence. Establish checker behavior for the agreed Complex operators and
  reject invalid Complex expressions as specified in
  [`foundation-contract.md`](foundation-contract.md).
- Add focused parser and typechecker tests for valid and invalid cases,
  overlapping enum primitives, and the required static value-flow contexts.
- Record exact commands, outcomes, changed paths, and residuals in Builder
  evidence after separate implementation authorization.

## Out of Scope

- Runtime enum tagging or changes to primitive enum values, runtime
  membership checks, or overlapping-primitive behavior.
- The DateTime functions `now`, `createDateTime`, `dateDiff`,
  `addToDateTime`, or `subtractFromDateTime`; these belong to Sprint 140.
- Complex runtime values, arithmetic evaluation, built-in math functions,
  canonical formatting, JSON/CSV serialization, and transpiler parity; these
  belong to Sprint 141.
- Editor highlighting, the V0.23 language specification, and guide examples;
  these belong to Sprint 142.
- Named/IANA timezone support, offset-free DateTime parsing, unrelated
  language changes, release/version changes, publication, deployment,
  distribution, or platform certification.
- Reopening or resolving any V0.22 residual recorded in `planning/state.md`.

## Constraints and Candidate Change Surface

- Keep enum identity a typechecker property. Do not tag or otherwise change
  runtime enum values.
- Use the exact contract in `foundation-contract.md`. Do not add syntax,
  operators, or coercions beyond the confirmed V0.23 scope.
- The existing DateTime requirement for `Z` or an explicit `±HH:mm` offset
  remains unchanged. Sprint 139 does not change DateTime parsing or arithmetic.
- Keep Complex parser/typechecker foundations separate from runtime
  evaluation. Any exhaustive runtime handling needed for compilation must
  fail clearly and must not imply that Complex execution is implemented.
- Preserve user changes and accepted historical evidence. Do not write to
  prior sprint artifact directories or create package/build outputs without
  explicit authorization and an isolated destination.