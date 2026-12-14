# Sprint 150 Acceptance Criteria

Sprint 150 is complete when runtime execution and core consumers use the
accepted Langium AST/service path without changing observable AMX behavior,
public contracts, filesystem policy, or test files. The S151 editor boundary
must be documented and ready for separate implementation.

## Runtime and Compatibility

- Evaluator statement/expression visitors consume the generated Langium AST
  for loader-admitted executable blocks in source order. Any internal
  runtime-document adapter remains private; public AST/checker/evaluator
  contracts do not expose Langium nodes or private Typir types.
- Existing public `evaluateDocument`, `evaluateDocumentEnvironment`,
  `evaluateExpression`, checker/runtime-plan, and `loadEntryModule` behavior
  remains compatible, including final values, errors, diagnostic codes,
  source positions, file identities, and failure ordering.
- Functions and call frames, returns/fallthrough, loops/conditionals/match,
  assignments/list mutation, records/enums, units/measurements, DateTime,
  Complex, and built-ins preserve existing results and errors.
- TypeScript blocks retain visibility, transpilation/execution, enum values,
  output/mutable writeback, cloning/immutability, validation, and AMX3022/3025
  diagnostics. Input defaults/validation and output mapping/serialization
  retain current behavior.
- Table/chart/diagram outputs preserve content, measurement handling,
  source/document/statement indexes, and imported-emission order. Narrative
  substitutions and report preparation/rendering remain compatible.

## Module and Security Boundary

- Evaluation reuses only S149-linked Langium documents and module/type context
  for input admitted by `moduleLoader`; no independent Langium workspace scan,
  filesystem read, or import resolver is added.
- `moduleLoader.ts` retains canonicalization, import-root containment,
  symlink rejection, cycle reporting, source-order DFS, source overlays,
  duplicate/conflict rules, limits, and imported immutable binding behavior.
- Any private source metadata maps generated block ranges back to the original
  document, imported file identity, and correct LF/CRLF positions.

## Core Consumers

- CLI run/render/export/transpile preserve commands, diagnostics, output
  destinations, serialization, and exit behavior through the stable facade.
- Formatter output remains stable for existing fixtures and complete
  documents. Transpiler graphs and generated TypeScript preserve imports,
  output structure, and golden output contracts.
- Checker and editor callers continue using existing public facade/result
  shapes. No S151 provider/LSP or desktop RPC feature migration is claimed.

## Verification and Inherited Baselines

- Focused existing evaluator/module/TypeScript/input/output/measurement/
  diagram/render/formatter/transpiler suites pass or failures are directly
  classified. No test files are added, modified, or removed.
- Root `bun test` and `bun run build` results are compared with S149's
  834-pass/9-fail baseline; the nine inherited documentation/example failures
  remain visible, and any new runtime regression is separately identified.
- Desktop typecheck/test/UI/build and VS Code host/test commands are recorded
  at actual scope. Preserve the desktop RPC `AMX3002` failure, Windows UI
  server startup failure, and VS Code 31/1 EBUSY failure; a command not
  reached or blocked before tests is not a pass.
- Use the S149 `tsconfig.test.json` Typir declaration mappings, S148 ESM
  provider bundler, and pinned VS Code runner unchanged. Preserve exact
  runtimes, commands/CWDs, first failures/retries, and fresh S150 output/cache
  inventories/deltas in `builder-evidence.md`.
- `git diff --check` passes. No release or platform-certification conclusion
  is inferred.

## Exit Contract

- S151 can consume a documented evaluator/runtime service boundary without
  importing private Typir or generated-node internals.
- Existing CLI, renderer, formatter, transpiler, module-loader, and runtime
  consumers use the compatibility/service facade consistently.
- S151 editor work and S152 integrated parity remain separate; no test,
  release, or platform scope is silently absorbed.