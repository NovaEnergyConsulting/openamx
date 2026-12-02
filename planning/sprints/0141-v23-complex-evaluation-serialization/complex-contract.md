# Sprint 141 Complex Contract: V0.23

This contract implements the Complex syntax and static typing accepted in
Sprint 139. It defines finite runtime values, operations, approved functions,
principal branches, canonical display, and JSON/CSV boundaries. It does not
authorize editor, specification, or example work assigned to Sprint 142.

## Runtime Value

- Represent a Complex value explicitly as finite `real` and `imaginary`
  Number components. Include an internal discriminant/brand or equivalent
  reliable guard so a Complex value cannot be confused with an ordinary AMX
  record.
- Keep runtime values immutable. The interpreter and generated runtime use
  the same representation contract and equivalent operations.
- Normalize negative zero to positive zero at construction and after each
  operation. Reject NaN and infinite components/results.
- A numeric literal with the accepted `im` suffix evaluates to
  `{real: 0, imaginary: coefficient}` in the internal Complex model. Unary
  signs and operators follow the existing AST and precedence accepted in
  S139.

## Arithmetic and Comparison

- Promote a real Number operand to a Complex value with zero imaginary part
  for `+`, `-`, `*`, `/`, and equality/inequality when the other operand is
  Complex. Operations with two Number operands retain existing Number
  behavior and return type.
- Complex/Complex and mixed arithmetic return Complex. Support unary `+`
  and `-`; binary `+`, `-`, `*`, `/`; equality `==`/`!=`; and `^` with a
  Complex base and real Number exponent.
- Equality is exact component-wise AMX Number equality after signed-zero
  normalization. No epsilon/tolerance comparison is used.
- Division by zero is a domain error. Ordering comparisons, remainder, and
  Complex-valued exponents remain rejected as established by S139.
- For nonzero `z`, power uses the principal complex logarithm:
  `z^w = exp(w * Log(z))` for real `w`. For zero base, exponent greater than
  zero returns zero; exponent equal to zero returns one for compatibility
  with existing Number power; a negative exponent is a domain error.
- All operation outputs must have finite components. Do not silently return
  NaN, infinity, or an implementation-specific non-finite sentinel.

## Functions and Overloads

| Function | Complex overload | Result |
| --- | --- | --- |
| `abs(z)` | Complex input | Number magnitude, computed with a stable hypot operation |
| `conjugate(z)` | Complex input | Complex value with negated imaginary component |
| `arg(z)` | Complex input | Number angle in radians in `(-pi, pi]` |
| `sqrt(z)` | Complex input | Principal square root as Complex |
| `exp(z)` | Complex input | Complex exponential |
| `log(z)` | Complex input | Principal base-10 complex logarithm |
| `sin(z)` | Complex input | Complex sine |
| `cos(z)` | Complex input | Complex cosine |

- `abs` retains its existing Number/Measurement behavior; the Complex
  overload returns Number.
- `sqrt`, `exp`, `log`, `sin`, and `cos` retain their existing Number
  overload and result type for Number arguments. A Complex argument returns
  Complex. Existing Number domain/error behavior is unchanged.
- `conjugate` and `arg` accept Complex values only. Do not add a Number
  overload implicitly.
- Existing AMX `log(Number)` is base 10. To preserve its established
  meaning, `log(Complex)` is the principal base-10 logarithm
  `Log(z) / ln(10)`. `ln` remains the existing real-only natural logarithm;
  do not add a Complex `ln` overload in this sprint.
- `arg(0)` and `log(0)` are domain errors. `arg` on the negative real axis
  returns `+pi`, including when the imaginary component is signed zero.
- `sqrt` follows the principal branch, returning the nonnegative real root
  for nonnegative real inputs and the positive-imaginary root on the negative
  real axis.
- `sqrt(Number)` preserves current behavior, including its current error for
  a negative real Number. To request a Complex root, the expression must be
  Complex (for example, `sqrt(-1 + 0im)`).

## Branch, Domain, and Diagnostic Rules

- Principal branches apply to Complex `sqrt`, `log`, and power. `arg` is in
  `(-pi, pi]` and returns radians.
- Complex `log` is undefined at zero. Division by zero and zero raised to a
  negative real exponent are invalid-domain errors. `arg(0)` is undefined
  and is also an invalid-domain error.
- Invalid-domain inputs use the established mathematical invalid-input
  diagnostic family (`AMXSL001`). A mathematically valid operation whose
  result has a non-finite component uses the established non-finite-result
  family (`AMXSL002`). Preserve source locations in interpreter and
  generated execution.
- `abs` must use a numerically stable magnitude calculation to avoid
  avoidable overflow/underflow. `exp`, `sin`, `cos`, and power must reject
  non-finite results instead of returning them.
- Domain and result diagnostics must agree across interpreter and generated
  runtime for the tested cases. Do not leak third-party exception text as a
  user-facing diagnostic.

## Canonical Text and Output

- Canonical display and CSV use one formatter. Serialize finite components
  using the existing AMX Number string convention (`String(number)`), after
  normalizing signed zero.
- Omit zero terms. A zero value is `0`; a real-only value is its real text;
  imaginary-only values omit the real term; unit imaginary coefficients
  render as `im` or `-im`; mixed values have no spaces, such as `2+3im` and
  `2-3im`.
- Examples: `5im`, `-im`, `2`, `2+3im`, `2-3im`, and `0`. Do not emit
  `2+0im`, `0+5im`, `1im`, `-1im`, `-0`, or `0-0im`.
- JSON uses an object with exactly `real` and `imaginary` numeric fields, in
  that order: `{ "real": 2, "imaginary": 3 }`. Do not serialize the
  internal brand/discriminant. JSON supports Complex values at top level and
  nested within otherwise supported lists/records.
- CSV represents a Complex scalar as the canonical text form. Complex-valued
  record fields are eligible where the existing CSV rules allow scalar
  fields; quote the canonical text only under the existing CSV quoting
  rules.
- Report/value display uses canonical text, not the internal object shape.
  Keep JSON encoding separate from text formatting.
- Do not broaden string interpolation or introduce implicit conversions to
  String in Sprint 141.

## Dependency Qualification Gate

Before adding a complex-arithmetic dependency, record in Builder evidence:

- Package name, exact resolved version, license identifier, and where the
  license was verified. Do not infer license compatibility from a package
  name or transitive dependency status.
- Precision and numerical behavior for supported finite AMX Number inputs,
  including principal branch conventions, signed zero, division by zero,
  overflow, underflow, and non-finite results.
- Whether its API can be hidden behind a narrow OpenAMX adapter without
  changing the specified diagnostics or canonical format.
- Successful availability in root Bun execution, desktop bundling/runtime,
  and the generated runtime path. Source-only test success is not proof of
  bundle availability.
- If no candidate meets the contract, stop and request a Product Owner
  decision before introducing an unreviewed dependency or replacing the
  planned adapter with custom arithmetic.