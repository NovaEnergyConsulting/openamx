# Sprint 140 DateTime Contract: V0.23

This contract applies to AMX DateTime literals, the V0.23 DateTime built-ins,
and the relevant input/generated-runtime validation paths. It preserves the
existing offset-bearing string representation and makes the master-plan
arithmetic decisions implementation-testable.

## Representation and Validation

- A DateTime string has the form
  `YYYY-MM-DDTHH:mm:ss[.fraction](Z|+/-HH:mm)`. The year has four digits;
  seconds may have one through nine fractional digits. `T` and `Z` are
  uppercase. Calendar and clock fields must identify a real date and valid
  time.
- Preserve the currently accepted field bounds: hour 00-23, minute and
  second 00-59, offset hour 00-23, and offset minute 00-59. Leap-second
  values are not accepted. Offset-free strings are invalid.
- Parse fractions exactly at their represented precision. Do not discard
  fractional digits when comparing instants, computing elapsed differences,
  or adding/subtracting whole units.
- Existing valid input/literal strings remain valid. Malformed strings,
  impossible dates, out-of-range fields, and invalid offsets are rejected
  consistently by static literal validation, runtime validation, input
  validation, and generated-runtime validation.

## Built-In Signatures

The static signatures and runtime arities are:

| Function | Signature | Runtime arity |
| --- | --- | --- |
| `now` | `() -> DateTime` | exactly 0 |
| `createDateTime` | `(day: Number, month: Number, year: Number, hours?: Number, minutes?: Number, seconds?: Number) -> DateTime` | 3 to 6 |
| `dateDiff` | `(from: DateTime, to: DateTime, units: DateTimeUnit) -> Number` | exactly 3 |
| `addToDateTime` | `(datetime: DateTime, value: Number, units: DateTimeUnit) -> DateTime` | exactly 3 |
| `subtractFromDateTime` | `(datetime: DateTime, value: Number, units: DateTimeUnit) -> DateTime` | exactly 3 |

- `DateTimeUnit` is the S139 built-in enum with exactly `years`, `months`,
  `days`, `hours`, `minutes`, and `seconds`. Its runtime member values are
  the matching primitive strings.
- All `createDateTime` fields and `addToDateTime`/
  `subtractFromDateTime` values must be finite integer Numbers. The
  typechecker checks them as Number; runtime validation rejects fractional,
  non-finite, or otherwise invalid values. Omitted hour, minute, and second
  fields default to zero.
- `dateDiff` returns an integer-valued Number. No implicit String-to-DateTime
  coercion is added; a string literal in a DateTime argument position may be
  checked contextually as DateTime under the existing literal rules.
- These are AMX built-ins. Sprint 140 does not expose them or the
  `DateTimeUnit` enum through TypeScript-block bindings.

## Local Construction

- `now()` returns the current host-local instant with an explicit offset for
  that instant.
- `createDateTime(day, month, year, hours?, minutes?, seconds?)` interprets
  the supplied fields as host-local wall-clock fields, validates their
  calendar/clock ranges, defaults omitted time fields to zero, and returns an
  explicit host-local offset.
- Host runtime local-time and daylight-saving resolution applies during
  local construction. If the host normalizes a valid wall-clock input in a
  DST gap or resolves an ambiguous wall-clock time, retain that host behavior
  and record the observed host/runtime in evidence.
- The returned value contains an offset, not a zone identifier. Named/IANA
  timezone support is not part of this contract.

## Difference Semantics

- Differences are signed from `from` toward `to`; exact unit boundaries
  count, partial units do not, and results truncate toward zero.
- For `days`, `hours`, `minutes`, and `seconds`, use elapsed instant
  durations. A day is 24 elapsed hours, not a local calendar-day transition.
  Fractional seconds participate in elapsed calculations before truncation.
- For `years` and `months`, count completed calendar anniversaries in the
  `from` value's fixed offset. Convert the target instant into the `from`
  offset's calendar before comparing anniversaries.
- Each anniversary is calculated directly from the original `from` local
  date/time and an integer year/month displacement, not iteratively from a
  previously clamped anniversary. If the target month lacks the original
  day, clamp to that month's last valid day, matching the addition rule
  below. Preserve the original time-of-day and fractional-second value when
  testing whether an anniversary is complete.
- The result is negative when `to` precedes `from`; partial negative units
  truncate toward zero. Test the same-unit result in both directions,
  including offset differences and month/year boundaries.

## Addition and Subtraction

- `addToDateTime(datetime, value, units)` adds the signed integer value;
  `subtractFromDateTime(datetime, value, units)` subtracts it. Negative
  values are valid, so subtracting a negative value moves forward.
- For `years` and `months`, use calendar arithmetic in the input's fixed
  offset. Clamp a day that does not exist in the target month to the last
  valid target day. This includes month-end and leap-day cases. Preserve the
  local time-of-day, fractional-second value, and input offset.
- For `days`, `hours`, `minutes`, and `seconds`, add/subtract elapsed
  durations (24 hours per day). Preserve the input offset and
  fractional-second value; do not apply named-zone or daylight-saving
  calendar arithmetic.
- If a result is outside the supported four-digit-year DateTime range or
  cannot be represented as a valid DateTime, fail clearly instead of
  wrapping, normalizing into an unrelated date, or dropping the offset.
- Arithmetic preserves the input's explicit offset representation, including
  `Z` versus a signed zero offset, unless an implementation limitation is
  raised for Product Owner decision. `now()` and `createDateTime()` use the
  local offset in explicit form.

## Output and Error Behavior

- DateTime results remain offset-bearing strings. Existing JSON and CSV
  boundaries continue to serialize them as DateTime strings, not objects or
  epoch numbers.
- Invalid argument types, arity, fractional integer-only arguments, unknown
  units, invalid DateTime values, and arithmetic range failures produce
  source-located errors consistent with existing AMX diagnostics.
- The same accepted/rejected inputs and values are required in interpreter
  and generated-runtime execution. Any discrepancy is a blocker, not
  evidence of parity.

## Explicit Boundaries

- No offset-free parsing, IANA zone identifiers, configurable zones,
  timezone database, or cross-host timezone equivalence guarantee.
- No TypeScript-block DateTime API or `DateTimeUnit` exposure.
- No changes to Complex behavior or to unrelated DateTime chart/report
  presentation beyond preserving valid offset-bearing values.