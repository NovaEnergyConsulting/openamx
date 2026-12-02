# Sprint 140 Blueprint: V0.23 DateTime API and Arithmetic

## Approach

1. Obtain separate exact Product Owner authorization for the baseline,
   source-change allowlist, verification commands, isolated artifact root,
   preservation rules, retry policy, and disposition process. Record branch,
   commit, complete worktree status, and runtime/tool versions.
2. Read `datetime-contract.md` together with the accepted S139
   `foundation-contract.md` and Builder evidence. Keep V0.22 residuals and
   S139's TypeScript-block visibility decision unchanged.
3. Inventory the current DateTime validators and call paths. DateTime
   validation currently appears in the checker, evaluator, input path, and
   generated runtime; first establish one pure helper contract before adding
   arithmetic to avoid inconsistent accepted formats.
4. Implement a shared DateTime utility for strict parse/validation,
   nanosecond-aware instant conversion, explicit-offset formatting, local
   construction, calendar add/sub, and completed anniversary differences.
   Keep it independent of evaluator/typechecker types to avoid dependency
   cycles. Ensure the generated runtime consumes the same implementation
   where its bundle topology permits; otherwise require direct parity tests
   for the generated copy.
5. Register all five exact signatures in the checker and all five runtime
   branches in standard-library dispatch. Require `DateTimeUnit` for the
   unit argument. Ensure DateTime string literals are checked in DateTime
   argument positions and the checker/runtime arities agree.
6. Route existing literal, input, and runtime validation through the shared
   parser. Add finite-integer validation for construction fields and
   add/sub values, with source-located failures and no implicit coercion.
7. Integrate the same DateTime validity and operation behavior into generated
   execution and existing DateTime serialization/output boundaries. Do not
   add TypeScript-block exposure or change DateTime chart semantics.
8. Add table-driven tests for valid/invalid representations, local-offset
   outputs, argument/type/arity errors, every unit, signed and partial
   differences, end-of-month/leap-year arithmetic, offset preservation,
   fractional-second precision, range failures, JSON/CSV, and
   interpreter/generated parity.
9. Run authorized focused core, input/output, serializer, and transpiler
   tests, then the narrowest applicable non-emitting typecheck. Keep test
   output roots isolated. Do not run full V0.23 acceptance or unrelated
   desktop/editor work in this sprint.
10. Record exact commands, CWDs, versions, raw first failures and every
    retry, artifact locations, changed paths, and residuals in
    `builder-evidence.md`. Submit a Builder recommendation for separate
    Product Owner disposition.

## Candidate Change Surface

- `src/typechecker/checkDocument.ts`
- `src/runtime/standardLibrary.ts`
- `src/runtime/evaluateExpression.ts`
- `src/runtime/inputData.ts`
- `src/runtime/outputData.ts` and `src/runtime/valueSerialization.ts` as
  required to preserve existing DateTime output semantics
- `src/transpiler/emit.ts` and `src/transpilerRuntime.ts`
- `tests/evaluator.test.ts`, `tests/inputData.test.ts`,
  `tests/outputData.test.ts`, `tests/valueSerialization.test.ts`,
  `tests/transpiler.test.ts`, and nearest existing checker/math tests
- One focused DateTime utility test file only if existing test homes do not
  provide a clean owner for shared parsing/arithmetic cases
- Sprint 140 packet and Builder evidence under this directory

Keep other consumer edits minimal and justified by the shared DateTime
contract. Do not edit the accepted Sprint 139 evidence or historical
artifacts.

## Risks and Stop Conditions

- Separate DateTime regex implementations can diverge. Do not leave a new
  date arithmetic parser alongside inconsistent old validators.
- JavaScript `Date` has millisecond resolution while existing strings accept
  up to nine fractional digits. Do not silently truncate microsecond or
  nanosecond input; preserve exact fractions in arithmetic and comparisons.
- Calendar anniversaries and elapsed durations differ around month-end,
  leap days, and offsets. Use the direct-from-anchor, clamped anniversary
  rule in the contract and test exact/partial boundaries in both directions.
- Local construction can be host- and DST-dependent. Record the test host,
  use deterministic test setup where possible, and make no IANA-zone claim.
- Generated runtime may not share module topology with the evaluator. Prove
  parity with direct generated execution, not just emitted-source snapshots.
- Stop if preserving S139's TypeScript-block boundary requires exposing
  DateTime built-ins there, if a confirmed contract must change, or if work
  would modify prior artifacts or unrelated V0.22 dispositions.