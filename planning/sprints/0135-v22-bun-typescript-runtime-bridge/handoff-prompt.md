# Sprint 135 Handoff Prompt

You are the Builder for OpenAMX Sprint 135: V0.22 Bun TypeScript Runtime
Bridge.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV22MasterSprintPlan.md`.
- All S135 packet files, especially `requirements.md`,
  `runtime-bridge-contract.md`, `acceptance.md`, and `verification-plan.md`.
- S134 [`mixed-language-contract.md`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md),
  [`Builder evidence`](../0134-v22-mixed-language-type-analysis/builder-evidence.md),
  and raw `artifacts/run-01/` attempts.
- S133 [`fence-contract.md`](../0133-v22-typescript-fence-and-ast-contract/fence-contract.md).
- `src/typechecker/checkDocument.ts`,
  `src/typechecker/typescriptAnalysis.ts`, `src/runtime/evaluateDocument.ts`,
  `src/runtime/environment.ts`, `src/runtime/evaluateExpression.ts`, root
  package metadata, desktop worker bundling, and focused tests.

## Authority Gate

S134 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-29. This packet
authorizes planning only. Obtain separate exact Product Owner authorization
before product edits, toolchain changes, packaging, or verification.

Preserve the S134 root production TypeScript `^5.9.3` decision. Establish the
minimum Bun version and tested `Bun.Transpiler` API before changing engine
metadata. Treat TypeScript documents as trusted executable code; no sandbox,
resource limit, rollback, or extension-side execution is authorized.

## Builder Task After Authorization

- Build an internal per-node runtime plan from the completed S134 analysis;
  include visible values/types/mutability, outputs, enum/record definitions,
  and original source locations without changing module public contracts.
- Complete whole-document static analysis and transpile all TS blocks before
  evaluating any document block.
- Execute each transformed block synchronously in source order through an
  explicit per-block value bridge. Preserve AMX mutability/import rules and
  pass only supported values.
- Reuse/extract the AMX runtime validator and validate TS outputs and
  reassigned mutable values recursively. Supply immutable enum value objects.
- Replace `AMX3022` only when the complete runtime bridge is operational.
  Map runtime/validation failures to original document locations and stop at
  the first failing node without claiming rollback.
- Verify the exact Bun API/minimum, production TypeScript resolution in root
  CLI, and TypeScript availability in the actual packaged desktop worker.
- Run focused runtime and regression tests; preserve raw first failures and
  every retry; complete `builder-evidence.md` with commands, versions,
  package evidence, changed paths, and residuals.

## Stop Conditions

Stop and request an amendment if the implementation requires imports, package
resolution, async execution, a sandbox/worker boundary, release-output
mutation, public module contract changes, unapproved engine changes, or a
different runtime representation for records/enums. Do not claim platform
certification from a single host/package lane.
