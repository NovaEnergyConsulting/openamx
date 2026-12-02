# Sprint 141 Acceptance Criteria

Sprint 141 is complete when Complex literals and statically accepted
operations execute consistently in the interpreter and generated runtime,
approved functions obey the principal-branch/domain contract, and display,
JSON, and CSV boundaries use their specified representations. Dependency
qualification and limitations are evidenced for separate Product Owner
disposition. Acceptance does not include S142 editor/docs work, V0.23-wide
acceptance, or release readiness.

## Entry and Preservation

- S139 and S140 are ACCEPTED/CLOSED as recorded in `planning/state.md` and
  `planning/decisions.md`. Their contracts remain authoritative.
- S140 residuals remain explicitly recorded: DST gap/ambiguity behavior was
  not exercised; generated parity used source runtime without a build or
  `dist` refresh; post-recovery status/tests were not rerun.
- Separate exact S141 authorization specifies baseline, changed-path and
  dependency allowlists, commands, artifact destinations, preservation,
  retry policy, and disposition process.
- Initial git state is recorded. User changes and historical evidence are
  preserved; generated outputs use a unique authorized S141 root.

## Runtime and Operators

- Complex values are finite, explicitly represented, immutable, and
  distinguishable from ordinary AMX records internally. Signed zero is
  normalized.
- `im` literals evaluate correctly. Real promotion, unary signs, `+`, `-`,
  `*`, `/`, equality/inequality, and Complex-base powers with real
  exponents behave as specified.
- Equality is exact component-wise Number equality; no approximate
  comparison is introduced.
- Ordering, remainder, and Complex-valued exponents remain rejected.
- Division by zero, zero to a negative exponent, and non-finite results
  produce the documented diagnostic categories with source locations.
- Number-only expressions and existing Number built-in behavior remain
  unchanged.

## Approved Functions and Branches

- `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos` have the
  specified static signatures, dispatch, and result types.
- Complex `sqrt`, `log`, and power use principal branches. `arg` returns in
  `(-pi, pi]`, including `+pi` on the negative real axis.
- Zero-domain cases for `arg`, `log`, division, and negative powers are
  rejected. Non-finite results fail rather than escaping as values.
- Existing Number overloads, including base-10 `log(Number)`, preserve
  behavior; `log(Complex)` follows the documented principal base-10 rule.

## Display and Serialization

- Canonical formatting omits zero terms, renders unit imaginary coefficients
  as `im`/`-im`, normalizes signed zero, and matches examples including
  `2-3im`, `5im`, `0`, and real-only output.
- JSON output is exactly `{real, imaginary}` with finite numeric components;
  no internal discriminant leaks. Top-level and nested supported values are
  covered.
- CSV cells and report/value display use canonical text, not JSON object text.
- Runtime output validation and existing shape/quoting rules remain intact.
- No implicit Complex interpolation or unrelated output-format behavior is
  added.

## Generated Runtime and Dependency

- Interpreter and generated execution agree for literals, all operators and
  approved functions, branch/domain failures, canonical formatting, and
  JSON/CSV serialization covered by tests.
- Generated source compiles and runs against the intended runtime path. The
  dependency, if any, is available in root Bun, desktop bundle/runtime, and
  generated modules at the evidenced scope.
- Dependency evidence records exact package/version, license identifier,
  principal-branch/numerical behavior, adapter fit, and bundle availability.
  No unqualified dependency is introduced.
- Focused parser/typechecker/runtime/serialization/transpiler tests and the
  narrowest applicable non-emitting typecheck pass. Any unrun bundle or host
  check is clearly marked NOT RUN or BLOCKED.

## Handoff and Authority

- Builder evidence preserves exact commands/CWDs, versions, dependency
  qualification, artifact paths, raw first failures and every retry,
  changed paths, and residuals.
- Builder recommendation and Product Owner disposition are recorded
  separately. No release, publication, deployment, distribution, or
  platform-certification authority follows from S141 acceptance.