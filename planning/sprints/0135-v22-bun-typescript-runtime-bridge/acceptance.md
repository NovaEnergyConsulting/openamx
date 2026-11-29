# Sprint 135 Acceptance Criteria

Sprint 135 is complete when the core Bun evaluator executes statically
validated TypeScript blocks synchronously in document order, transfers only
supported AMX data values under the accepted mutability contract, validates
runtime crossings, and reports failures at the originating document location.
It does not complete editor integration or generated TypeScript support.

## Entry and Authorization

- S134 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS; its final Builder evidence
  and ratified mixed-language contract are the controlling inputs.
- Separate exact S135 authorization names baseline, worktree, files,
  toolchain/package checks, command matrix, evidence/output roots,
  preservation, retry/stop policy, and disposition process.
- The root TypeScript `^5.9.3` production dependency decision is preserved.
- The exact supported Bun version/API and compatibility with the actual
  desktop worker build are evidenced before package/engine requirements are
  declared complete.

## Runtime Bridge

- Full-document static analysis completes before any block is evaluated. A
  later static AMX or TS error prevents all earlier AMX/TS side effects.
- TS bodies are synchronously transpiled without module resolution and
  executed only at their source position. All blocks are prepared before the
  first document block executes so transpiler failure cannot follow earlier
  runtime effects.
- Prior AMX bindings, inputs/imports, and TS outputs are visible exactly as
  permitted by S134. Future declarations remain invisible.
- Supported TS outputs reach later AMX and TS blocks; AMX mutable bindings
  can be updated by TS and the updates are observable to subsequent AMX.
- TS `const` outputs and AMX inputs/imported bindings retain immutable
  behavior; `let` outputs and mutable AMX bindings permit only the approved
  assignments. Mutable lists support the approved in-place operations.
- Enum objects expose only approved enum members and values and are
  read-only. Record values retain existing AMX representation and are
  validated against their declared effective field shape.

## Runtime Validation and Failures

- Validate finite Number, exact String/Boolean, nullable values, recursively
  valid arrays, exact record fields and recursive field types, enum member
  membership, and DateTime reassignment using the existing RFC 3339 rule.
- Reject function/class/symbol/opaque/non-data outputs and invalid values
  even where TypeScript assertions bypass static assignment checks. No
  implicit coercion is performed.
- A TypeScript runtime exception, validation failure, or transpiler failure
  stops evaluation; later nodes do not execute. Diagnostics identify the
  document and failing TS block/source, not a synthetic wrapper line.
- Preserve prior side effects and mutations; do not claim rollback or
  transactional execution.
- The bridge is trusted code execution in Bun. No sandbox, hard resource
  limit, cancellation, or host capability restriction is claimed.

## Compatibility and Packaging

- Documents without TS nodes retain existing AMX behavior and focused
  parser/checker/evaluator/module regressions pass.
- Root CLI production evaluation resolves TypeScript without dev dependencies
  and executes a local mixed fixture.
- The actual packaged desktop Bun worker includes/resolves the compiler and
  exercises a local mixed fixture through its real runtime path.
- Exact Bun version, minimum supported version, TypeScript version, build
  commands, package evidence, and host/architecture results are recorded.
  Unavailable targets remain `BLOCKED/UNAVAILABLE` or `NOT RUN`.
- Focused runtime tests, root no-emit typecheck/build, relevant desktop
  typecheck/tests, and `git diff --check` pass at the authorized scope.
- No TypeScript extension execution, editor UI, generated module emission,
  release, or platform-certification claim is included.
