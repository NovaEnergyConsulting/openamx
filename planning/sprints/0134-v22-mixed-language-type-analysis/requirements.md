# Sprint 134 Requirements: V0.22 Mixed-Language Type Analysis

## Document Status

Architect-prepared sprint packet. Sprint 133 Builder evidence records its
implementation and focused checks complete; Product Owner disposition is
pending. S134 execution requires separate confirmation that S133 satisfies
the dependency, plus exact S134 authorization. This packet authorizes
planning only.

## Goal

Statically analyze AMX and TypeScript blocks in document order, provide each
TypeScript block with only the bindings and types visible at that position,
and make supported explicitly annotated TypeScript data outputs available to
later AMX checks. Complete static analysis before any document block executes.
Do not execute TypeScript in S134.

## Inputs and Authority

- V0.22 product decisions and S134 sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- Finalized fence and AST contract:
  [`S133 fence-contract.md`](../0133-v22-typescript-fence-and-ast-contract/fence-contract.md).
- S133 raw implementation evidence and pending disposition:
  [`S133 Builder evidence`](../0133-v22-typescript-fence-and-ast-contract/builder-evidence.md).
- Current AMX checker and checked binding model:
  `src/typechecker/checkDocument.ts`.
- Current evaluation preflight:
  `src/runtime/evaluateDocument.ts`.
- TypeScript compiler package is currently in root `devDependencies`;
  root range is `^5.9.3`. Current AMX diagnostic and module contracts live in
  `src/diagnostics/errors.ts` and `src/typechecker/checkDocument.ts`.
- Proposed TypeScript/AMX mapping and decision gates:
  [`mixed-language-contract.md`](mixed-language-contract.md).

## In Scope

- Add source-ordered mixed-document analysis over narrative, AMX executable,
  and S133 `typescriptCodeBlock` nodes.
- Track the binding/type/mutability view at each node, including earlier AMX
  declarations, inputs, imported bindings, prior TypeScript outputs, visible
  AMX records/enums, and existing AMX immutable-binding rules.
- Use the TypeScript compiler API for full static diagnostics of each `ts`
  block. Synthesize only the currently visible declaration view; do not expose
  future bindings or unrelated host/package globals.
- Require explicit supported annotations for top-level TypeScript `const` and
  `let` values that cross into the AMX binding view. Keep local helpers and
  unsupported non-data values from crossing the bridge.
- Define and test collisions, redeclarations, assignment/mutability,
  nullability, arrays, records/enums, unsupported annotations, and the
  runtime validation obligations handed to S135, using
  `mixed-language-contract.md` as the candidate contract.
- Reject imports/module resolution, async functions, top-level await,
  unsupported output declarations, and AMX/TypeScript assignments that
  violate the shared type or mutability contract.
- Map TypeScript diagnostics from the raw body to original document locations
  using S133 `contentSource`; preserve compiler diagnostic code/message and
  file identity without reporting synthetic prelude offsets as user locations.
- Integrate analysis into the existing pre-execution check so any static error
  prevents all earlier AMX blocks from executing. Until S135 implements the
  runtime bridge, a statically valid document containing a `ts` block must
  fail explicitly before evaluation rather than silently skipping that block.
- Add focused mixed-analysis, diagnostic mapping, visibility, mutability,
  unsupported-syntax, and no-execution-before-static-success tests.

## Out of Scope

- Transpiling or executing TypeScript, value transfer, runtime validation, or
  runtime error mapping. S135 owns the runtime bridge and value validator.
- Editor integration; S136 owns VS Code live diagnostics and desktop/CLI
  evaluation-surface integration beyond the core preflight contract.
- Generated TypeScript emission, V0.22 language specification, and examples;
  S137 owns those deliverables.
- Sandboxing, resource limits, capability restrictions, or any claim that
  TypeScript is safe for untrusted documents.
- Broad refactoring of the AMX checker, AMX type semantics, or module loader
  unrelated to mixed source-order analysis.
- Release, publication, distribution, app identity, or platform certification
  work; V0.21 residuals remain unchanged.

## Blocking Dependency-Sequence Decision

The current evaluator calls `checkDocument` before evaluating AMX statements.
If the TypeScript compiler API is added to that preflight path, the compiler
must be available in production CLI/evaluation installs; it is currently a
root development dependency. The V22 master plan currently assigns production
compiler availability to S135. Before implementation, the Product Owner must
resolve this sequencing conflict. The recommended path is to move the root
TypeScript dependency to production in S134 and amend the master-plan
ownership, while S135 verifies Bun/runtime/package compatibility. Do not wire
a dev-only compiler import into a production evaluation path. If the decision
is to defer runtime integration, amend S134 acceptance and S135 dependency
explicitly; do not claim the pre-execution guarantee is complete in S134.

## Candidate Change Surface

- `src/typechecker/checkDocument.ts` and a narrowly scoped mixed-analysis
  helper under `src/typechecker/` if needed.
- `src/diagnostics/errors.ts` only if a focused structured diagnostic
  extension is needed.
- `src/runtime/evaluateDocument.ts` for full preflight and the explicit
  pre-S135 unsupported-execution guard; no TypeScript execution.
- Root `package.json` and lockfile only under the approved dependency decision.
- One focused test file, proposed as `tests/typescriptBlocks.test.ts`, plus
  small additions to existing checker/evaluator tests only where appropriate.
- S134 planning/evidence under this directory.
