# Sprint 135 Requirements: V0.22 Bun TypeScript Runtime Bridge

## Document Status

Architect-prepared sprint packet. Sprint 134 was ACCEPTED/CLOSED WITH
RECORDED RESIDUALS on 2026-11-29. This packet authorizes planning only;
obtain separate exact Product Owner authorization before implementation or
verification.

## Goal

Execute statically validated inline TypeScript blocks synchronously in the
existing Bun-owned document evaluation path. Transfer only the bindings
permitted by the accepted S134 contract, validate every value crossing the
AMX/TypeScript boundary, preserve source order and mutability, and report
runtime failures at their original document locations.

## Inputs and Authority

- V0.22 product decisions and S135 sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- S134 accepted mixed-language contract:
  [`mixed-language-contract.md`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md).
- S134 raw implementation evidence and runtime obligations:
  [`Builder evidence`](../0134-v22-mixed-language-type-analysis/builder-evidence.md).
- S133 fence and raw-body source-location contract:
  [`fence-contract.md`](../0133-v22-typescript-fence-and-ast-contract/fence-contract.md).
- Current static analysis: `src/typechecker/checkDocument.ts` and
  `src/typechecker/typescriptAnalysis.ts`.
- Current evaluator and environment: `src/runtime/evaluateDocument.ts`,
  `src/runtime/environment.ts`, and `src/runtime/evaluateExpression.ts`.
- Approved runtime/compiler contract proposal:
  [`runtime-bridge-contract.md`](runtime-bridge-contract.md).

## In Scope

- Use Bun's built-in `Bun.Transpiler` to synchronously lower checked TS source
  without resolving modules. Confirm `transformSync` behavior and exact API
  options on the selected pinned Bun versions before implementing the host.
- Add an explicit per-document/per-block runtime plan from the accepted
  source-ordered analyzer. Include the bindings visible at each TS node, their
  CheckedType and mutability, output declarations, source locations, and
  enum/record metadata needed by the bridge. Keep module public export
  contracts unchanged unless separately approved.
- Execute each TS block synchronously at its source position in the existing
  Bun process. Earlier AMX values are readable; permitted assignments and
  outputs become visible to later blocks. Do not execute TS in the Node-hosted
  VS Code extension.
- Transfer only supported AMX-compatible data values. Reject function,
  class, symbol, opaque, or otherwise unsupported outputs at compile time or
  runtime; do not coerce values implicitly.
- Reuse or narrowly extract existing runtime type validation so TS outputs
  and reassigned mutable AMX bindings are checked recursively against the
  accepted S134 mapping. Validate finite numbers, exact scalar types, nulls,
  arrays, records, enum values, and DateTime reassignment.
- Preserve AMX mutation rules: mutable AMX values and TS `let` outputs may be
  reassigned; inputs/imports and TS `const` outputs remain immutable, including
  immutable array contents. Validate post-block values before exposing them.
- Provide enum runtime value objects corresponding to the synthetic S134 enum
  declarations and resolved AMX member values.
- Remove the unconditional S135 `AMX3022` rejection only after all static
  analysis succeeds and the TS execution path is available. If validation or
  execution fails, stop at that block and report its original document
  location. Do not roll back prior side effects or mutations.
- Make the TypeScript compiler and Bun APIs available in root CLI runtime and
  packaged desktop Bun workers. Record exact package/tool versions, bundle
  evidence, and unsupported targets; do not infer platform certification.
- Add runtime tests for bidirectional value flow, source order, mutation,
  validation failures, no execution after static failure, runtime errors, and
  packaging/toolchain compatibility.

## Out of Scope

- TypeScript editor diagnostics or desktop UI integration; S136 owns those
  surfaces.
- Generated TypeScript emission, graph transpiler semantics, language spec,
  and examples; S137 owns those deliverables.
- Module imports, package resolution, async functions, top-level await,
  worker-based isolation, sandboxing, capability denial, cancellation,
  resource limits, or untrusted-code guarantees.
- Transactional rollback of earlier AMX/TS assignments, I/O, or other host
  side effects after a runtime failure.
- Broad AMX evaluator or type-system changes unrelated to executing the
  accepted S134 contract.
- Release creation/publication, app identity/version changes, distribution,
  or platform certification. V0.21 residuals remain unchanged.

## Constraints

- Complete full-document S134 static analysis before executing any block.
  A static failure anywhere means no AMX or TypeScript block executes.
- Keep `ts` evaluation synchronous and source-ordered; no imports or async
  behavior may be enabled as a side effect of the runtime host.
- A binding bridge is a data boundary, not a sandbox. Executed TS is trusted
  code in the Bun host and may access available JavaScript/Bun APIs or cause
  irreversible side effects.
- Preserve S134's production TypeScript dependency decision. S135 may change
  the root Bun minimum/engine only if the API compatibility evidence requires
  it and the exact change is separately authorized.
- Do not declare a desktop worker or OS target supported without inspecting
  and exercising the actual packaged runtime path.

## Candidate Change Surface

- `src/runtime/evaluateDocument.ts` and `src/runtime/environment.ts`.
- `src/runtime/evaluateExpression.ts` or a small shared runtime-value
  validator module if extraction avoids duplicate contracts.
- `src/typechecker/checkDocument.ts` for an internal per-block runtime plan;
  `src/typechecker/typescriptAnalysis.ts` only for bridge metadata required by
  the accepted S134 analysis.
- Root `package.json`/lockfile and desktop bundling/package config only when
  needed to prove the accepted TypeScript dependency in real runtime output.
- Focused root runtime tests and narrowly scoped desktop worker/package
  verification tests.
- S135 planning, evidence, and authorized artifacts under this directory.
