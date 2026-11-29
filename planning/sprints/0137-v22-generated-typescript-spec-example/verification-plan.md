# Sprint 137 Verification Plan

## Status and Authorization

Architect-prepared candidate. S134, S135, and S136 are ACCEPTED/CLOSED WITH
RECORDED RESIDUALS. This packet does not authorize implementation, generated
module execution, or verification. Obtain separate exact Product Owner
authorization for baseline, worktree, files, temporary outputs, commands,
evidence roots, preservation, retry/stop policy, and disposition.

## Baseline and Preservation

- Record baseline commit/branch, initial `git status --short --untracked-files=all`,
  root Bun/TypeScript versions, and the configured TS compile settings.
- Preserve S133-S136 accepted evidence, including S136's raw Extension Host
  failures, existing worker/VSIX artifacts, and the S136-noted unrelated
  `src/renderer/diagramBrowserRuntime.ts` state if it remains present.
- Keep product edits within the module graph/emitter, transpiler tests,
  additive V0.22 spec/example, and narrowly necessary transpiler docs.
- Write generated modules and test harnesses into a unique temporary or
  authorized artifact root. Do not overwrite examples, `dist`, release
  outputs, desktop packages, or previous sprint artifacts.
- Transpilation and generated-code execution are separate phases. Any test
  that runs generated code must do so explicitly after successful codegen and
  compilation, in an isolated local fixture.

## Emitter and Graph Matrix

1. Mixed sequence of narrative, AMX, exact TS, AMX, and another TS block is
   emitted in source order; output and generated initialization order are
   asserted.
2. AMX scalar/record/enum/array values visible before a TS block are
   accessible under source names; later AMX declarations are not exposed to
   earlier blocks.
3. Explicit annotated TS outputs are available to later AMX/TS blocks with
   the S134 CheckedType and mutability, including `const` versus `let` and
   immutable arrays.
4. Assignments from TS to mutable AMX bindings are observable later;
   assignments to inputs/imports/const and unsupported output types are
   rejected by the accepted checker before code generation.
5. TS local helper declarations stay scoped. They do not collide with later
   block locals, generated `__amx` identifiers, module helper declarations,
   or the generated `run`/`__amxInitialize` APIs.
6. Reachable graph with a mixed entry and/or dependency compiles and preserves
   existing import ordering and explicit AMX export boundaries. TS locals
   are not implicitly exported to importing modules.
7. Unsupported ordinary fences remain inert; documents without exact TS
   nodes retain existing generated TypeScript goldens.
8. A diagnostic in a later module/block produces no partial generated module
   list. No source or generated module runs during graph preparation.

## Compile, Execute, and Compare

- Strict-compile representative generated modules with the documented
  TypeScript 5.9.3, ES2022 target, ESNext modules, and bundler-resolution
  settings accepted by the project.
- In a separate test phase, explicitly execute the compiled/generated module
  harness and the same input through core `loadEntryModule`.
- Compare the covered public exports, selected final bindings where
  observable, output values, enum values, and report/view snapshots. Normalize
  only known representation differences already established by existing
  transpiler tests; do not hide semantic mismatches with broad serialization.
- Place a global/local sentinel side effect in a valid `ts` block. Assert
  `prepareGraph`/`transpileDocument` leaves it unchanged. Execute generated
  code separately and assert that only this explicit run changes the
  sentinel.
- Verify transpiler diagnostics/source positions for TypeScript blocks remain
  tied to original `.amx` sources if lowering introduces a diagnostic.

## Specification and Example Matrix

- Confirm `docs/language-spec-v0.22.md` is additive and accurately cites the
  S133 fence contract and S134/S135 accepted mapping/runtime behavior.
- Confirm no historical V0.20 spec is modified; no-TS generated output and
  behavior remain unchanged for retained golden fixtures.
- Parse/check/evaluate `examples/17_TypeScript_Blocks.amx` through core and
  generate/compile/run it through the graph transpiler; expected results
  match.
- Verify example links/commands and transpiler docs clearly distinguish
  graph generation from explicit compilation and execution.

## Candidate Commands

Run only after authorization, from repository root:

```powershell
bun test tests/transpiler.test.ts tests/transpilerGolden.test.ts tests/transpilerGraph.test.ts
bun test tests/parser.test.ts tests/typescriptBlocks.test.ts
bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json
git diff --check
git status --short --untracked-files=all
```

The focused generated parity test should create/clean only its unique
temporary/artifact root. If generated fixture compilation or execution is a
separate command, record its exact command, CWD, TypeScript options, runtime,
and result. Do not run CLI/desktop graph export against existing outputs.

## Stop Rules

- Stop if emitter changes cause a no-TS golden/regression difference without
  a demonstrated defect and approved compatibility amendment.
- Stop if preserving parity requires exporting TS locals across module
  boundaries, changing the accepted S134/S135 contract, or changing the
  generated helper's public API without approval.
- Stop if the transpiler, graph preparation, or CLI/desktop transpile path
  evaluates TS source or generated modules.
- Stop if tests write into accepted artifact/package outputs or if work
  expands to S138 integrated closeout.
- Preserve raw first failures and every authorized retry; no retry cap.
  Record blocked/unavailable checks honestly.
