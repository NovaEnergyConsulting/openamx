# Sprint 140 Acceptance Criteria

Sprint 140 is complete when the five DateTime APIs satisfy
`datetime-contract.md` in AMX static checking, interpreter execution,
input/runtime validation, output boundaries, and generated execution, with
remaining limitations recorded for separate Product Owner disposition.
Acceptance does not imply Complex runtime completion, V0.23-wide acceptance,
or release readiness.

## Entry and Preservation

- Sprint 139 is ACCEPTED/CLOSED as recorded in `planning/state.md` and
  `planning/decisions.md`. Its accepted enum/Complex foundation and
  limitations are preserved.
- Separate exact S140 authorization identifies baseline, changed-path
  allowlist, verification commands, artifact destinations, preservation
  requirements, retry policy, and disposition process.
- Initial git state and tool/runtime versions are recorded. Existing user
  changes and accepted sprint evidence are preserved; generated outputs use
  a unique authorized S140 location.

## Signatures and Built-In Environment

- `now`, `createDateTime`, `dateDiff`, `addToDateTime`, and
  `subtractFromDateTime` are recognized with the exact S140 signatures,
  argument order, optional parameters, return types, and arities.
- All three unit-consuming APIs require `DateTimeUnit`. The six S139 members
  remain statically enum-typed and evaluate to their corresponding primitive
  string values.
- `createDateTime` fields and add/sub values reject fractional, non-finite,
  or non-numeric runtime values. Omitted time fields default to zero.
- The new API and `DateTimeUnit` remain unavailable through TypeScript-block
  enum/function exposure, per the accepted S139 Product Owner decision.

## Construction, Parsing, and Validation

- `now()` returns the host-local current time with an explicit correct local
  offset. `createDateTime` returns validated local fields and an explicit
  local offset; tests cover defaults and local-time behavior.
- Valid existing offset-bearing strings, including 1-to-9 fractional
  digits, remain accepted. Offset-free, malformed, impossible-date,
  out-of-range, leap-second, and invalid-offset strings are rejected
  consistently in checker, runtime, input, and generated-runtime paths.
- Parsing, comparison, and arithmetic retain exact fractional-second values
  rather than truncating to milliseconds.
- Host DST normalization is recorded for the tested runtime. No named/IANA
  timezone behavior is claimed.

## Arithmetic

- `dateDiff` returns signed completed years/months in the `from` offset and
  elapsed whole days/hours/minutes/seconds for smaller units, truncating
  toward zero.
- Tests cover both argument directions, exact boundaries, partial units,
  differing explicit offsets, clamped anniversaries, and fractional-second
  boundaries.
- Year/month add and subtract use calendar arithmetic and clamp month-end and
  leap-day targets to the last valid target day. Negative values work for
  both functions. Smaller units use elapsed durations.
- Add/sub preserve the input's explicit offset representation and
  fractional-second value. Range overflow and invalid values fail rather
  than wrap or drop the offset.

## Runtime, Output, and Parity

- The shared DateTime helper owns accepted string validation and arithmetic;
  checker, input/runtime validation, and generated execution do not retain
  behaviorally divergent parsers.
- Runtime errors for bad arity, types, units, invalid strings, integer-only
  arguments, and arithmetic range failures are source-located and consistent
  with existing AMX error conventions.
- Interpreter and generated execution agree for each exercised valid and
  invalid case.
- DateTime result strings retain explicit offsets through JSON, CSV, and
  existing report serialization boundaries. No new object or epoch output
  representation is introduced.
- Focused core, input/output, serializer, and transpiler suites plus the
  narrowest applicable non-emitting typecheck pass. No unrun result is
  reported as passing.

## Handoff and Authority

- Builder evidence records exact commands/CWDs, versions, artifact roots,
  changed paths, raw first failures and every retry, test outcomes, and
  remaining limitations.
- Builder recommendation and Product Owner disposition are recorded
  separately. No release, publication, deployment, distribution, or
  platform-certification authority follows from S140 acceptance.