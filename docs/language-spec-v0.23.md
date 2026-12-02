# OpenAMX V0.23 Language Specification

V0.23 adds static enum-type preservation, offset-bearing DateTime operations,
and Complex numbers. This document is additive to the
[V0.22 specification](language-spec-v0.22.md); historical specifications are
unchanged.

## Enum Static Types

The checker retains a declared enum type through function arguments and
returns, assignments, record fields, list elements, nullable values,
conditional branches, and imported declarations. Distinct enum types remain
statically incompatible even when corresponding members have the same
primitive value.

Enum values at runtime remain their existing primitive strings or numbers.
Runtime membership checks, including the existing behavior for overlapping
primitive values, are unchanged. Static enum identity does not add runtime
tags or nominal runtime checks.

`DateTimeUnit` is a built-in enum with exactly six string-valued members:
`years`, `months`, `days`, `hours`, `minutes`, and `seconds`.

## DateTime Values

A DateTime value is a string in the form
`YYYY-MM-DDTHH:mm:ss[.fraction](Z|+/-HH:mm)`. The year has four digits;
fractional seconds, when present, contain one through nine digits. `T` and
`Z` are uppercase. The fields must identify a real date and a valid time.
Hours are `00`-`23`, minutes and seconds are `00`-`59`, and offset hours and
minutes are each `00`-`23` and `00`-`59`. Leap seconds and offset-free strings
are invalid.

Existing valid offset-bearing literals remain valid. DateTime values retain
their explicit offset when serialized; no implicit String conversion or
offset-free parsing is added.

## DateTime Functions

The built-in signatures are:

| Function | Signature |
| --- | --- |
| `now` | `() -> DateTime` |
| `createDateTime` | `(day: Number, month: Number, year: Number, hours?: Number, minutes?: Number, seconds?: Number) -> DateTime` |
| `dateDiff` | `(from: DateTime, to: DateTime, units: DateTimeUnit) -> Number` |
| `addToDateTime` | `(datetime: DateTime, value: Number, units: DateTimeUnit) -> DateTime` |
| `subtractFromDateTime` | `(datetime: DateTime, value: Number, units: DateTimeUnit) -> DateTime` |

`now()` returns the current host-local time with an explicit offset.
`createDateTime` interprets its calendar and clock fields as host-local wall
time, defaults omitted hours, minutes, and seconds to zero, and returns an
explicit host-local offset. Its fields and the add/subtract values must be
finite integers. The host resolves daylight-saving gaps and ambiguities;
results contain an offset, not a zone identifier. Named or IANA timezones and
cross-host timezone equivalence are not provided.

`dateDiff` is signed from `from` toward `to`. Results count whole units and
truncate toward zero. For years and months, it counts completed calendar
anniversaries in the `from` value's fixed offset. The target instant is
converted to that offset before comparison; each anniversary is calculated
from the original `from` value, with an invalid target day clamped to the
last valid day of that month. For days, hours, minutes, and seconds, the
difference uses elapsed time; a day is 24 elapsed hours. Fractional seconds
participate before truncation.

Addition and subtraction accept negative integer values. Years and months
use calendar arithmetic in the input's fixed offset and clamp month-end and
leap-day values to the last valid target day. Days through seconds use
elapsed durations, with 24 hours per day. Operations preserve the input's
time, fractional seconds, and offset representation, including `Z` versus a
signed zero offset. Out-of-range results fail rather than wrap or discard
the offset.

These are AMX built-ins. The DateTime functions and `DateTimeUnit` are not
visible to TypeScript blocks. DateTime JSON and CSV values remain
offset-bearing strings.

## Complex Values

The exact lowercase suffix `im` makes a preceding valid Number literal
imaginary. The coefficient uses the existing Number literal grammar, with no
whitespace before the suffix. Examples include `5im`, `2 + 3im`, and unary
signed forms such as `-5im`. The suffix binds to the Number literal. A bare
`im` unit expression is not defined; a standalone identifier named `im`
retains its existing identifier behavior.

An imaginary literal has static type `Complex`. Real Numbers are promoted
when combined with Complex values. Complex operations use AMX Number
precision (IEEE-754 double precision) and finite real and imaginary
components.

Supported operations are unary `+` and `-`, binary `+`, `-`, `*`, and `/`,
equality `==` and `!=`, and `^` with a Complex base and a real Number
exponent. Number-only operations retain their existing Number behavior.
Ordering comparisons, remainder, and Complex-valued exponents are rejected.
For nonzero `z`, a real-exponent power uses the principal complex logarithm.
Zero to a positive exponent is zero, zero to zero is one, and zero to a
negative exponent is an invalid-domain operation.

The Complex function overloads are:

| Function | Complex result |
| --- | --- |
| `abs(z)` | Number magnitude, using a stable hypot calculation |
| `conjugate(z)` | Complex conjugate |
| `arg(z)` | Number angle in radians in `(-pi, pi]` |
| `sqrt(z)` | Principal Complex square root |
| `exp(z)` | Complex exponential |
| `log(z)` | Principal base-10 Complex logarithm |
| `sin(z)` | Complex sine |
| `cos(z)` | Complex cosine |

`abs` keeps its existing Number and Measurement behavior. `sqrt`, `exp`,
`log`, `sin`, and `cos` keep their existing Number overloads and results.
`sqrt(Number)` retains its current error for negative inputs; a Complex
expression is required for a Complex root. Existing `log(Number)` is base
10. `log(Complex)` is the principal complex logarithm divided by `ln(10)`;
`ln` remains real-only. `conjugate` and `arg` accept Complex values only.
The principal square root returns a nonnegative real root on the nonnegative
real axis and a positive-imaginary root on the negative real axis.

Division by zero, `arg(0)`, and `log(0)` are invalid-domain operations.
Invalid mathematical domains use `AMXSL001`; a valid operation with a
non-finite result uses `AMXSL002`. Complex components normalize signed zero
to positive zero. Non-finite components and results are rejected.

## Complex Text and Serialization

Canonical display and CSV use the same text formatter. Components follow the
existing Number string convention after signed-zero normalization. Zero
terms are omitted: examples include `0`, `2`, `5im`, `-im`, `2+3im`, and
`2-3im`. Unit imaginary coefficients render as `im` or `-im`; spaces are not
inserted between terms. Forms such as `1im`, `2+0im`, and `-0` are not
emitted.

JSON uses an object with exactly two numeric fields, in `real` then
`imaginary` order, for example `{ "real": 2, "imaginary": 3 }`. This shape
is used at top level and when Complex values are nested in supported lists
or records. Internal representation details are not serialized. CSV and
report/value display use canonical text, not the JSON object. Existing CSV
quoting rules still apply.

Complex values are not implicitly converted to String, and Complex
interpolation is not added. Number overloads and their existing behavior
remain unchanged.