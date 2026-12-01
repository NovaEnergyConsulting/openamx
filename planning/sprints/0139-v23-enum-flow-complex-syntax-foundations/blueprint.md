# Sprint 139 Blueprint: V0.23 Enum Flow and Complex Syntax Foundations

## Approach

1. Obtain separate exact Product Owner authorization for the baseline,
   source-change allowlist, verification commands, preservation rules,
   artifact destinations, retry policy, and disposition process. Record the
   initial branch/commit and complete worktree state.
2. Read `foundation-contract.md` as the implementation contract. Keep the
   accepted V0.22 disposition and residuals unchanged.
3. Trace the existing enum type representation and inference/merge paths in
   `src/typechecker/checkDocument.ts`. Fix widening at its controlling source
   so declared enum identity survives every listed value-flow context.
4. Add focused static tests for string and numeric enums, same-primitive
   overlaps, function boundaries, records, collections, nullable values,
   conditionals, assignments, and imported declarations. Assert that runtime
   enum representation and membership behavior remain unchanged.
5. Register `DateTimeUnit` in the existing built-in enum/type environment
   path. Ensure the checker sees its six members as `DateTimeUnit` and the
   runtime environment exposes the corresponding primitive string values.
   Do not add the DateTime function implementations or signatures assigned
   to Sprint 140.
6. Add the Complex static type and imaginary-literal AST/parser path. Keep
   the suffix contextual to numeric literals, preserve source spans, and
   verify ordinary expressions retain their precedence and behavior.
7. Implement only the static operator compatibility in
   `foundation-contract.md`. Do not add Complex runtime evaluation or math
   functions. Keep any necessary exhaustive runtime fallback explicit and
   non-operational.
8. Run the authorized focused parser, checker, and regression tests, then the
   narrowest authorized non-emitting typecheck. Do not run broad package or
   release commands without an isolated output plan and explicit authority.
9. Record exact commands/CWDs, versions, changed files, raw failures and
   retries, final acceptance status, and handoff notes in `builder-evidence.md`.
   Submit a Builder recommendation for separate Product Owner disposition.

## Candidate Change Surface

- `src/ast/types.ts`
- `src/parser/parseExpression.ts`
- `src/typechecker/checkDocument.ts`
- `src/runtime/environment.ts` and, if required by the existing built-in
  registration design, `src/runtime/standardLibrary.ts`
- `tests/parser.test.ts`, `tests/functionBodyTypeChecking.test.ts`,
  `tests/listSemantics.test.ts`, `tests/isTypeChecking.test.ts`,
  `tests/evaluator.test.ts`, and the nearest existing imported-module test
- Sprint 139 packet and Builder evidence under this directory

Keep any additional consumer edits minimal and justified by the new AST or
built-in environment contract. Do not edit historical sprint evidence.

## Risks and Stop Conditions

- Enum types may be widened in more than one inference or merge path. Add a
  regression at each specified value-flow boundary; do not compensate with
  runtime tagging.
- Built-in enum registration may be split across checker and runtime
  environments. Verify both sides without adding the later DateTime APIs.
- The `im` suffix can affect token boundaries and source spans. Stop if the
  existing number lexer cannot recognize it contextually without changing
  ordinary identifier or numeric behavior; request a contract amendment.
- Complex type support may touch evaluator/transpiler exhaustive switches.
  Do not implement Complex evaluation in this sprint to make those paths
  appear complete.
- Stop for any requested change to accepted V0.22 behavior, unrelated
  residuals, or release/platform authority.