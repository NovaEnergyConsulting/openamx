# Sprint 134 Acceptance Criteria

Sprint 134 is complete when a source-ordered analyzer checks AMX and TypeScript
blocks against the same visible binding contract, reports original-source
diagnostics, blocks all evaluation on static errors, and leaves documents
without `ts` blocks behaviorally unchanged. TypeScript execution remains
unsupported until S135.

## Entry and Authorization

- S133 Product Owner disposition is recorded; Builder evidence alone does not
  satisfy the dependency gate.
- Separate exact S134 authorization names baseline, worktree, files,
  dependency decision, commands, evidence/output roots, preservation, retry/
  stop policy, and disposition process.
- The Product Owner approves the supported type subset and outstanding record,
  enum, DateTime, collision, and mutability decisions in
  `mixed-language-contract.md`.
- The compiler runtime-dependency sequencing conflict is resolved. No
  production evaluation path imports a development-only TypeScript package.

## Source-Ordered Analysis

- Earlier AMX data bindings, inputs/imports, and TS outputs are visible at
  each block according to the accepted contract; later names are not.
- TS outputs become AMX-visible only after their block and only for supported
  explicitly annotated top-level `const`/`let` declarations.
- Functions, classes, unannotated locals, opaque values, and unsupported
  outputs do not cross into AMX. Unsupported candidate outputs produce
  diagnostics rather than coercion or implicit `any`.
- Name collisions and repeated declarations are rejected with source
  locations. Existing AMX mutability and imported/input immutability remain
  authoritative; TS `const` and `let` mutability is preserved.
- Imports/module resolution, async functions, top-level await, and any other
  accepted unsupported construct produce diagnostics.

## Compiler Diagnostics and Type Mapping

- The TypeScript compiler API reports full diagnostics for each checked body
  using only the currently visible synthetic declarations.
- TypeScript errors retain compiler code/message and map to original file,
  line, and column through `contentSource`; synthetic prelude lines do not
  leak as user locations.
- Every accepted scalar, nullable, array, named record, and enum annotation
  follows the ratified contract. `any`, `unknown`, unsupported unions,
  undefined-bearing types, unsupported records, measurements, and opaque
  values are rejected unless explicitly included in the approved matrix.
- S135 runtime validators have documented obligations for every mapped type;
  S134 does not claim those runtime checks are implemented.

## Preflight and Compatibility

- All mixed-language static analysis completes before any document block is
  evaluated. A static failure in a later node prevents an earlier
  runtime-failing AMX fixture from running.
- Until S135, a statically valid document containing a TS node fails clearly
  before evaluation; it is never silently treated as a successful no-op.
- No TypeScript source executes or is transpiled in S134.
- Existing parser, checker, evaluator, module, and representative no-TS
  document tests pass without changed semantics.
- Focused S134 tests, applicable root no-emit typecheck, and `git diff
  --check` pass. Builder evidence records raw first failures/retries and
  changed paths.
- The final approved type/validation mapping is handed to S135. No editor,
  generated-TypeScript, release, or platform-certification claim is included.
