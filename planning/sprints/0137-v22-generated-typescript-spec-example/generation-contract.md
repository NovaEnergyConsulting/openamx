# Sprint 137 Generation, Specification, and Example Contract

## Status

Architect-prepared S137 contract based on accepted S134/S135 behavior.
Ratify any deviation with the Product Owner before implementation. This
document does not authorize source changes and does not change the core
runtime contract.

## Generated Module Semantics

- Preserve source order for AMX statements and exact `typescriptCodeBlock`
  nodes within each module initializer. Narrative remains inert comments;
  ordinary fences remain inert narrative.
- At each TS block, expose only earlier bindings/types visible at that source
  position. Do not make later AMX/TS declarations visible early.
- Permit annotated supported TS outputs and permitted mutations to affect
  subsequent generated AMX/TS statements. Match S134 output mutability,
  input/import immutability, arrays, nullable types, nominal AMX records and
  enums, and branded DateTime reads/assignments.
- Keep unannotated TS declarations local to their block. They are not
  generated module exports. Only the existing explicit AMX export contract
  controls returned module exports; do not silently export TS outputs across
  module boundaries.
- Preserve block-local declarations so repeated local helper names in separate
  TS blocks do not collide. Avoid collisions with generated AMX names and
  module helper identifiers.
- Reuse `CheckedDocumentWithRuntimePlan` from `checkDocumentWithRuntimePlan`
  or an internal projection of that plan for generated visible names, types,
  and outputs. Do not add runtime-plan internals to the public
  `ModuleCheckResult` contract solely for the emitter.
- Generated TypeScript should compile under the documented TypeScript 5.9.3
  / ES2022 / ESNext / bundler-resolution configuration for covered fixtures.
  The generated code is ordinary trusted code when a consumer explicitly runs
  it; transpilation does not provide a sandbox.

The emitter may use a lexical wrapper, generated bridge locals, or another
implementation, provided it preserves the observable source-order values and
mutations in the acceptance fixtures. Do not settle for raw text insertion if
it leaves S134 source names disconnected from the emitter's mangled AMX
locals.

## Code-Generation-Only Boundary

- Graph collection, checking, lowering, and output writing must not invoke
  `evaluateDocument`, `evaluateDocumentEnvironment`, `loadEntryModule`, the
  S135 TypeScript runtime bridge, or execute emitted JavaScript.
- A graph containing a TS block with a side-effect sentinel must be
  transpiled without changing that sentinel. Running generated code is a
  separate explicit test action after compilation.
- Preserve all-or-nothing graph generation on parse/check/lowering failure:
  return diagnostics and no partial generated module list.
- CLI transpilation and desktop TypeScript graph export remain code-generation
  operations only. Any subsequent consumer execution is external to this
  command and clearly distinguished in docs.

## V0.22 Specification Content

`docs/language-spec-v0.22.md` is additive and should cover:

- Scope and compatibility relationship to V0.20, including unchanged
  behavior for documents without exact executable `ts` fences.
- Exact backtick-fence matching and source/body location behavior, referencing
  the finalized S133 fence contract without contradicting it.
- Source-ordered bidirectional visibility, annotation requirements, supported
  scalar/array/nullable/named record/enum mappings, collisions, and mutability
  as ratified in S134.
- Full static checking before any block executes; TypeScript diagnostic code,
  message, and original-source mapping; unsupported import/module/async rules.
- Synchronous trusted Bun execution, supported runtime value validation,
  stop-on-runtime-error behavior, and the explicit lack of rollback,
  sandboxing, hard resource limits, cancellation, or untrusted-code safety.
- Core/CLI/desktop execution scope, Node-hosted VS Code diagnostics without
  execution, and generated TypeScript's code-generation-only boundary.
- Known compatibility limits and handoffs/residuals; avoid claims beyond
  implementation and verification evidence.

Do not edit historical language specification files. Prefer linking to their
accepted contracts for unchanged AMX behavior.

## Example 17 Content

The focused example should demonstrate, in one readable workflow:

- Exact lowercase backtick `ts` fence syntax alongside AMX fences and
  narrative.
- An AMX value visible to TS; a supported explicitly annotated top-level TS
  output visible to subsequent AMX; and one permitted mutable update if it
  remains clear in a teaching example.
- At least one output used by an AMX calculation or report/view, with
  deterministic expected results suitable for core/generated parity tests.
- No unsupported annotations, module imports from TS, asynchronous code, or
  implication that transpilation evaluates the document.
- A concise link or command showing how to transpile the example graph; state
  that compilation/execution of generated code is a separate step.
