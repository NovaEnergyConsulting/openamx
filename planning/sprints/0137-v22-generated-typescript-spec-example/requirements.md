# Sprint 137 Requirements: V0.22 Generated TypeScript, Specification, and Example

## Document Status

Architect-prepared sprint packet. S134, S135, and S136 are ACCEPTED/CLOSED
WITH RECORDED RESIDUALS. S137 depends on S134/S135 and was sequenced to run in
parallel with S136; S136 is now closed. This packet authorizes planning only;
obtain separate exact Product Owner authorization before implementation or
verification.

## Goal

Extend the existing TypeScript module graph emitter to preserve the accepted
mixed AMX/TypeScript source-order and visibility contract, without executing
source while transpiling. Publish the additive V0.22 language specification
and a focused TypeScript-block example, and prove generated-module behavior
against the core evaluator for the covered supported subset.

## Inputs and Authority

- V0.22 decisions and Sprint 137 sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- S134 accepted static contract and internal per-block plans:
  [`mixed-language-contract.md`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md)
  and [`Builder evidence`](../0134-v22-mixed-language-type-analysis/builder-evidence.md).
- S135 accepted runtime bridge and value semantics:
  [`runtime-bridge-contract.md`](../0135-v22-bun-typescript-runtime-bridge/runtime-bridge-contract.md)
  and [`Builder evidence`](../0135-v22-bun-typescript-runtime-bridge/builder-evidence.md).
- S136 cross-surface closeout and residuals:
  [`Builder evidence`](../0136-v22-evaluation-surfaces-editor-diagnostics/builder-evidence.md).
- Existing graph compiler: `src/transpiler/graph.ts`,
  `src/transpiler/emit.ts`, and `src/transpiler/index.ts`.
- Existing code-generation/parity tests: `tests/transpiler.test.ts`,
  `tests/transpilerGolden.test.ts`, and `tests/transpilerGraph.test.ts`.
- Existing V0.20 contract and example: `docs/language-spec-v0.20.md` and
  `examples/16_TypeScript_Transpilation.amx`; these are historical and must
  remain unchanged.
- Normative generation/spec/example requirements for this sprint:
  [`generation-contract.md`](generation-contract.md).

## In Scope

- Emit exact executable `typescriptCodeBlock` bodies at their source-order
  positions relative to AMX executable blocks and supported narrative
  handling, while preserving the S134/S135 binding visibility and output
  semantics.
- Use the accepted internal checked-document runtime plan (or a narrow
  internal codegen projection of it) for visible bindings, output types, and
  mutability. Do not add TS outputs to `ModuleCheckResult` or change public
  module import/export contracts without separate approval.
- Generate strict-valid TypeScript modules that compile for supported mixed
  fixtures. Preserve raw TypeScript logic and block-local scope; do not
  resolve imports or introduce a new generated-module runtime boundary.
- Ensure `transpileDocument`, graph preparation, CLI transpile, and desktop
  TypeScript graph export remain code generation only. They must not call
  `evaluateDocument`, `loadEntryModule`, `Bun.Transpiler`, or execute source or
  generated TypeScript as part of graph generation.
- Add `docs/language-spec-v0.22.md` as an additive contract that describes
  exact fence syntax, static visibility/type rules, runtime behavior, errors,
  supported type mappings, trust/resource boundary, generated TypeScript
  behavior, and compatibility limits.
- Add `examples/17_TypeScript_Blocks.amx` with a clear, executable mixed
  source-order workflow, explicit annotations on exposed TypeScript outputs,
  AMX consumption of those outputs, and a transpilation workflow or link to
  the documented command.
- Update transpiler documentation to distinguish V0.20 AMX-only behavior from
  V0.22 mixed-block emission and to restate that transpilation does not run
  source or generated code.
- Add tests that compile generated mixed modules and execute them separately
  in an isolated test harness, comparing covered exports/results with
  `loadEntryModule` core results. Assert graph transpilation itself leaves a
  side-effect sentinel untouched.
- Preserve historical V0.20 specifications, examples, and no-TS output
  behavior.

## Out of Scope

- Changes to the accepted S134 type map, S135 runtime bridge, S136 editor
  diagnostic behavior, or AMX language/runtime semantics.
- New unsupported TypeScript features, module/package imports, async
  execution, output of functions/classes/opaque values, or any sandbox,
  capability boundary, resource limit, cancellation, or rollback guarantee.
- Executing TypeScript from the transpiler, CLI graph-generation command,
  desktop graph export, or VS Code extension.
- V0.20 specification/example rewrites, broad tutorial redesign, or unrelated
  transpiler/helper refactoring.
- Integrated V0.22 closeout; S138 owns integrated acceptance.
- Release creation/publication, app identity/version changes, distribution,
  or platform certification. S136/S135 residuals remain unless separately
  and directly verified.

## Constraints

- Keep generated modules deterministic and preserve the existing ES2022,
  ESNext, bundler-resolution, `.ts` import-extension and helper-subpath
  contract unless a separately approved amendment is required.
- Generated module execution must preserve the shared binding/visibility
  contract, but the emitter itself must remain pure code generation.
- Generated parity claims are limited to fixtures actually compiled and
  executed. Do not imply complete TypeScript feature coverage from one sample.
- Ensure the new spec is additive and identifies historical V0.20 contracts
  that remain in force for documents without exact `ts` fences.
- Keep tests isolated: write generated modules to temporary/artifact roots,
  never over existing accepted examples, release outputs, or package bundles.
- Preserve raw first failures and every retry. Record unavailable checks as
  `BLOCKED/UNAVAILABLE` or `NOT RUN`.

## Candidate Change Surface

- `src/transpiler/graph.ts` and `src/transpiler/emit.ts`; public transpiler
  types only if required and approved.
- `tests/transpiler.test.ts` and the nearest existing graph/golden tests.
- `docs/language-spec-v0.22.md`, `examples/17_TypeScript_Blocks.amx`, and
  focused transpiler documentation/README references.
- `planning/plan-openamxV22MasterSprintPlan.md` only for a separately
  authorized contract amendment.
- S137 planning/evidence and isolated artifacts under this directory.
