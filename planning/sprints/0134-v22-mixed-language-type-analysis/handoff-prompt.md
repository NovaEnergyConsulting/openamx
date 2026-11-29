# Sprint 134 Handoff Prompt

You are the Builder for OpenAMX Sprint 134: V0.22 Mixed-Language Type
Analysis and Diagnostics.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV22MasterSprintPlan.md`.
- Every S134 packet file, especially `requirements.md`,
  `mixed-language-contract.md`, `acceptance.md`, and `verification-plan.md`.
- S133 [`fence-contract.md`](../0133-v22-typescript-fence-and-ast-contract/fence-contract.md),
  [`Builder evidence`](../0133-v22-typescript-fence-and-ast-contract/builder-evidence.md),
  and its raw `artifacts/run-01/` attempts.
- `src/typechecker/checkDocument.ts`, `src/ast/types.ts`,
  `src/runtime/evaluateDocument.ts`, `src/diagnostics/errors.ts`, the root
  `package.json`/lockfile, and focused checker/evaluator/module tests.

## Authority and Dependency Gates

- S133 Builder evidence reports implementation complete, but Product Owner
  disposition is pending. Obtain the recorded S133 disposition before treating
  S133 as an accepted dependency.
- This packet is planning only. Obtain separate exact S134 authorization
  before source edits or verification.
- Resolve the TypeScript compiler runtime-dependency timing conflict before
  integrating compiler API calls into `checkDocument`/evaluation. The root
  compiler package is currently development-only. Do not create a production
  preflight that imports a dev-only dependency.
- Ratify the mapping and open type decisions in `mixed-language-contract.md`.

## Builder Task After Authorization

- Implement one source-ordered analysis state for AMX and `ts` nodes, retaining
  existing `checkDocument` behavior for AMX-only documents.
- Generate a TypeScript-visible declaration set from only prior AMX/TS
  bindings, inputs/imports, and approved AMX record/enum types.
- Type-check raw TypeScript block bodies with the compiler API, rejecting
  unsupported module/async/output constructs and preserving full TS
  diagnostics at original document locations.
- Feed supported annotated top-level `const`/`let` outputs into later AMX
  checks with accurate type and mutability metadata. Reject collisions and
  assignments that violate AMX input/import/const rules.
- Integrate whole-document static analysis before any AMX block executes.
  Until S135, reject statically valid documents containing `ts` before
  evaluation; do not silently skip TS nodes.
- Add and run focused visibility, mapping, mutability, source-map,
  unsupported-syntax, no-execution, and no-TS regression tests.
- Record exact commands, outputs, package decisions, changed paths, and raw
  first failures/retries in `builder-evidence.md`. Hand the final approved
  contract to S135.

## Stop Conditions

Stop and request a decision/amendment if S133 acceptance is not established,
the compiler dependency sequence remains unresolved, a mapping cannot be
validated by the approved runtime contract, the existing AMX checker would
need a broad rewrite, or work expands into TS execution, editor support,
transpilation, sandboxing, or files outside the allowlist. S134 does not
authorize release, publication, deployment, distribution, or platform
certification.
