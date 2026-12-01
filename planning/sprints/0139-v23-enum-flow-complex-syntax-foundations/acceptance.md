# Sprint 139 Acceptance Criteria

Sprint 139 is complete when the enum static-flow contract, built-in
`DateTimeUnit` environment contract, and Complex parser/typechecker
foundations pass focused evidence and are submitted for separate Product
Owner disposition. Acceptance does not imply DateTime API implementation,
Complex runtime support, V0.23 completion, or release readiness.

## Entry and Preservation

- Sprint 138 and V0.22 remain ACCEPTED/CLOSED WITH RECORDED RESIDUALS as
  recorded on 2026-11-30. No residual is silently reopened or resolved.
- Separate exact Sprint 139 authorization identifies baseline, worktree,
  changed-path allowlist, focused checks, output/evidence roots, preservation
  requirements, retry policy, and disposition process.
- Initial git state is recorded. Existing user changes and historical sprint
  evidence are preserved; no existing artifact or build output is overwritten.

## Enum Static Flow

- Enum member access and values retain their declared static enum type through
  function arguments/returns, assignments, record fields, list elements,
  nullable values, conditional branches, and imported declarations.
- Numeric-valued and string-valued enums are covered, including distinct
  enums whose members share the same primitive value. Static incompatibility
  between distinct enum declarations is preserved.
- Runtime enum values remain primitive, and the existing runtime membership
  and overlap behavior is unchanged.

## DateTimeUnit Environment

- `DateTimeUnit` and exactly its six agreed members are available to static
  analysis and the runtime environment.
- Static member access preserves the declared enum type; runtime values are
  primitive strings matching the member labels.
- No DateTime function is introduced in Sprint 139. Offset-bearing
  DateTime validation remains unchanged.

## Complex Syntax and Static Types

- `5im`, `2 + 3im`, and unary-signed imaginary literals parse with the
  expected AST distinction, exact source spans, and unchanged precedence.
- `Complex` annotations and inference work; `5im` and `2 + 3im` infer
  `Complex`. Existing Number forms and standalone `im` identifiers retain
  their prior behavior.
- Static operator compatibility and invalid cases match
  `foundation-contract.md`, including rejection of ordering and
  Complex-valued exponents. Malformed suffixes and invalid Complex
  assignments produce clear source-located diagnostics.
- No Complex expression is claimed to execute. No Complex math builtin,
  canonical text, JSON/CSV serialization, generated-runtime parity, editor
  highlighting, or V0.23 language-spec documentation is accepted in this
  sprint.

## Verification and Handoff

- Focused parser/typechecker tests and the narrowest applicable non-emitting
  typecheck pass; relevant existing enum/runtime regressions pass.
- `git diff --check` passes, and changed paths are within the authorized
  allowlist.
- Builder evidence preserves exact commands, working directories, tool
  versions, initial failures and every retry, test outcomes, and limitations.
- Builder recommendation and Product Owner disposition are recorded
  separately. No release, publication, deployment, distribution, or platform
  certification authority follows.