# Sprint 140 Requirements: V0.23 DateTime API and Arithmetic

## Document Status

Architect-prepared sprint packet. Sprint 139 was ACCEPTED/CLOSED on
2026-12-02. This packet authorizes planning only; obtain separate exact
Product Owner authorization before source changes, verification, or sprint
disposition.

## Goal

Implement and register the V0.23 DateTime construction and arithmetic API
with matching AMX typechecker, interpreter, input-validation, and generated
runtime behavior. Keep the existing explicit-offset DateTime string contract,
centralize parsing and arithmetic rules, and prove interpreter/generated
parity for the agreed cases.

## Inputs and Authority

- V0.23 scope and Sprint 140 sequence:
  [`plan-openamxV23MasterSprintPlan.md`](../../plan-openamxV23MasterSprintPlan.md).
- Accepted Sprint 139 implementation and limitations:
  [`Sprint 139 Builder evidence`](../0139-v23-enum-flow-complex-syntax-foundations/builder-evidence.md)
  and [`foundation-contract.md`](../0139-v23-enum-flow-complex-syntax-foundations/foundation-contract.md).
- V0.22 and Sprint 139 disposition records: `planning/state.md` and
  `planning/decisions.md`.
- Normative Sprint 140 behavior: [`datetime-contract.md`](datetime-contract.md).
- Candidate source surfaces: `src/typechecker/checkDocument.ts`,
  `src/runtime/standardLibrary.ts`, `src/runtime/evaluateExpression.ts`,
  `src/runtime/inputData.ts`, `src/runtime/outputData.ts`,
  `src/runtime/valueSerialization.ts`, `src/transpiler/emit.ts`, and
  `src/transpilerRuntime.ts`.
- Candidate focused tests: `tests/evaluator.test.ts`,
  `tests/inputData.test.ts`, `tests/outputData.test.ts`,
  `tests/valueSerialization.test.ts`, `tests/transpiler.test.ts`, and
  existing checker/math tests. Add a focused DateTime test file only if no
  existing test home cleanly owns the shared DateTime utility cases.

## In Scope

- Register these exact functions in AMX typechecking and runtime dispatch:
  - `now(): DateTime`
  - `createDateTime(day, month, year, hours?, minutes?, seconds?): DateTime`
  - `dateDiff(from, to, units): Number`
  - `addToDateTime(datetime, value, units): DateTime`
  - `subtractFromDateTime(datetime, value, units): DateTime`
- Require `DateTimeUnit` for the `units` argument. Reuse the built-in enum
  and six members established by S139. Preserve the S139 decision that
  `DateTimeUnit` and these AMX built-ins are not exposed through TypeScript
  block bindings or calls.
- Centralize DateTime parsing, validation, offset conversion, local
  construction, arithmetic, and formatting in a pure shared utility usable
  by checker/runtime and generated-runtime paths. Avoid drifting duplicate
  implementations.
- Validate integer calendar/clock fields and integer add/sub values at
  runtime. Default omitted time fields to zero. Reject malformed, offset-free,
  invalid-calendar, out-of-range, and unsupported DateTime values.
- Implement local-time `now()` and `createDateTime()` with an explicit host
  local UTC offset. Apply the agreed completed-anniversary, elapsed-duration,
  signed-difference, truncation, month-end, leap-day, and offset-preservation
  rules in `datetime-contract.md`.
- Preserve the currently accepted 1-to-9 digit fractional-second precision
  through parsing, comparison, and arithmetic; do not silently reduce an
  input instant to JavaScript millisecond precision.
- Keep DateTime output as an offset-bearing string in interpreted and
  generated execution, including JSON/CSV/report value boundaries already
  supported for DateTime.
- Add focused tests for type signatures, invalid calls and values, local
  offsets, date arithmetic boundaries, errors, serialization, and
  interpreter/generated parity.

## Out of Scope

- Complex runtime implementation, operations, math functions, formatting,
  serialization, or transpiler parity; Sprint 141 owns these.
- Editor highlighting, V0.23 language specification, guide examples, or
  table-of-contents updates; Sprint 142 owns these.
- Named/IANA timezone identifiers, timezone database APIs, configurable
  timezones, or a zone identifier in serialized values.
- Offset-free DateTime parsing, changes to the existing valid literal
  contract, timezone support for TypeScript blocks, or broader TS bridge
  visibility.
- General output-format redesign, unrelated date/chart behavior, release or
  version changes, publication, deployment, distribution, or platform
  certification.
- Reopening or resolving any V0.22 residual or changing the accepted S139
  static enum/Complex contracts.

## Constraints

- Follow `datetime-contract.md`; do not infer named-zone semantics from the
  host-local offset used during construction.
- Preserve existing DateTime values' explicit offset and fractional-second
  value during add/sub operations. Calendar additions use the input's fixed
  offset; smaller-unit arithmetic uses elapsed duration.
- Range overflow, invalid unit values, fractional numeric arguments, and
  malformed runtime values fail clearly; they must not wrap or silently
  coerce.
- Runtime errors must use the existing source-located AMX diagnostic
  conventions. Typechecker and runtime signatures must agree.
- Preserve user changes and accepted historical evidence. Do not write to
  earlier sprint artifact roots or existing package/build outputs. Use a
  unique authorized S140 evidence root for generated test artifacts.