# Sprint 139 Foundation Contract: V0.23

This document makes the Sprint 139 type-flow and syntax requirements
implementation-testable. It does not authorize implementation and does not
replace later runtime, serialization, or editor contracts.

## Enum Static Identity

- Type inference retains the declared enum type rather than widening an enum
  member to its primitive string or number.
- Retention applies through function arguments and returns, assignments,
  record fields, list elements, nullable values, conditional branches, and
  imported declarations.
- Two distinct enum types are not statically interchangeable merely because
  their corresponding members have equal primitive values. Both numeric- and
  string-valued overlap cases are covered.
- Runtime enum values remain their existing primitive values. Existing runtime
  membership checks, including overlap behavior, are unchanged.

## Built-In DateTimeUnit

- `DateTimeUnit` is a built-in enum available before user declarations and
  function-call type checking.
- It has exactly these members: `years`, `months`, `days`, `hours`,
  `minutes`, and `seconds`.
- Each member's runtime value is the matching primitive string label. Static
  access retains the `DateTimeUnit` enum type.
- Sprint 139 does not add or register the DateTime functions that consume
  these members; those signatures and behaviors are Sprint 140 scope.
- Existing DateTime literals continue to require `Z` or an explicit
  `±HH:mm` offset. No DateTime parsing or arithmetic behavior changes here.

## Complex Literal and Type Foundation

- `im` is the exact lowercase imaginary suffix immediately following a valid
  existing Number literal. The coefficient follows the existing Number
  literal grammar; no whitespace is allowed between the coefficient and
  suffix.
- Required source forms include `5im`, `2 + 3im`, and unary-signed forms
  parsed using the existing unary-expression rules. The suffix binds to the
  Number literal, so `2 + 3im` remains an addition expression whose right
  operand is imaginary.
- The suffix is contextual to a preceding Number literal. A standalone
  identifier named `im` retains existing identifier behavior. A bare `im`
  imaginary-unit expression is not added by this contract; request a product
  clarification before implementing any additional spelling.
- The parser represents an imaginary literal distinctly from an ordinary
  Number literal and retains its original source span. It does not evaluate
  the value.
- `Complex` is a built-in static type. An imaginary literal infers `Complex`;
  the documented mixed expression `2 + 3im` is statically `Complex`.
- For static operator checking, unary `+` and `-` accept Complex and return
  Complex; `+`, `-`, `*`, and `/` accept Complex operands with real Number
  promotion and return Complex; the existing power operation accepts a
  Complex base with a real Number exponent and returns Complex; equality and
  inequality accept real/Complex operands and return Boolean.
- Ordering comparisons involving Complex and Complex-valued exponents are
  rejected statically. Runtime behavior, numerical domains, and diagnostics
  beyond the established type mismatch contract remain Sprint 141 scope.
- No Complex runtime representation, evaluation, standard-library math
  functions, formatting, JSON/CSV behavior, or generated-runtime support is
  delivered in Sprint 139.

## Compatibility Boundary

- Existing non-Complex expressions keep their tokenization, parse tree,
  precedence, source locations, and type behavior.
- Do not broaden numeric syntax, implicitly parse offset-free DateTimes, or
  change public behavior beyond the contracts above.
- If implementation requires changing any of these contracts, stop and seek
  a Product Owner decision before continuing.