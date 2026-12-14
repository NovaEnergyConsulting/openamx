# Sprint 149 Handoff Prompt: V0.26 Langium Linking and Typir Type System

You are the Builder for OpenAMX Sprint 149. Implement the shared semantic
analysis layer from the accepted S148 Langium AST/facade and deliver the
service contract needed by S150 and S151.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV26MasterSprintPlan.md` and all four documents in
  `planning/sprints/0149-v26-langium-linking-typir-type-system/`.
- `planning/sprints/0148-v26-langium-ast-complete-document-facade/builder-evidence.md`
  and its accepted packet, especially the generated AST/facade, runtime and
  VS Code host evidence, approved ESM test-bundling path, baselines, and
  residuals.
- Current `src/language/`, `src/parser/langiumAdapter.ts`,
  `src/typechecker/checkDocument.ts`, `src/runtime/moduleLoader.ts`,
  `src/editor/moduleAnalysis.ts`, and existing relevant tests. Treat S148
  evidence and current source as controlling; do not rely on historical
  pending-status text.

## Task Contract

- **objective**: Move shared AMX indexing/scopes/linking, validation, type
  inference, and assignability to Langium/Typir while preserving OpenAMX
  public checker/module contracts, diagnostics, import semantics, and
  module-loader security; publish the service contract for S150/S151.
- **owns**: `src/language/amx-module.ts`, new/narrow service modules under
  `src/language/`, generated service wiring under `src/language/generated/`
  when required, `src/typechecker/checkDocument.ts` and narrowly scoped
  `src/typechecker/` adapters, `src/editor/moduleAnalysis.ts` only if needed
  to preserve its existing API; this sprint's `builder-evidence.md`; and
  S149 planning state/decision/question entries. No dependency changes are
  expected.
- **must_not**: Do not add, modify, or remove test files. Do not change the
  public parser AST/API, AMX syntax/runtime semantics, `src/runtime/moduleLoader.ts`
  security/containment policy, evaluator/runtime traversal, renderer,
  formatter, transpiler, desktop app, VS Code providers, or desktop/VS Code
  transport. Do not reopen S148 residuals or alter `planning/STATUS.json`.
  No release or platform claims.
- **acceptance**: Meet every requirement in `acceptance.md`: Langium module
  indexing/scopes/linking and Typir AMX inference/assignability/validation;
  preserved imports/re-exports, errors/diagnostics and module security;
  unchanged public checker/result contracts and tests; exact evidence; and a
  stable service contract for S150/S151.
- **verification**: From repository root, run `bun test
  tests/parser.test.ts tests/modules.test.ts tests/dimensions.test.ts
  tests/isTypeChecking.test.ts tests/functionBodyTypeChecking.test.ts
  tests/inputData.test.ts tests/outputData.test.ts
  tests/typescriptBlocks.test.ts`, then `bun test` and `bun run build`; from
  `desktop-app/`, run `bun run typecheck`, `bun run test`, and `bun run
  build:web`; from `vscode-extension/`, run `bun run test`; finish with
  `git diff --check`. Run only after separate exact authorization, preserve
  raw first failures/retries, and compare with S148's recorded baselines.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization and Builder code-gate approval for implementation file list,
commands, output/cache/network boundaries, and retries before changes or
verification. Do not modify tests or use test failures as authority to widen
scope. Preserve the accepted S148 state and evidence.

## Builder Work

- Extend the existing Langium language services with AMX indexing, scope
  computation, linking, and validation; integrate Typir-Langium with explicit
  AMX type kinds/inference/assignability rules.
- Build module documents only from canonical identities/text admitted by
  `moduleLoader`. Preserve project-root containment, symlink rules, cycles,
  analysis limits, and error isolation. Do not let Langium scan arbitrary
  files.
- Adapt Typir/Langium facts to `CheckedType`, `ModuleCheckContext`,
  `ModuleCheckResult`, `checkDocument`, and runtime-plan contracts. Preserve
  diagnostic codes/messages, file IDs, source order, imports/re-exports,
  conflicts, and source locations.
- Keep evaluator and editor-provider work deferred to S150/S151. Maintain
  S148's ESM provider test-bundling path and pinned VS Code runner without
  changes.
- Run the exact authorized focused and baseline checks. Record all root,
  desktop, and VS Code results with inherited/new classifications; retain raw
  first failures and retries. Do not fix the known docs/example, desktop RPC,
  Windows UI startup, or VS Code EBUSY failures unless separately scoped.
- Write `builder-evidence.md` with exact changed files, service architecture,
  symbol/type/diagnostic compatibility matrices, commands/CWDs/runtime
  versions, test baseline comparisons, residuals, and explicit S150/S151
  service entry criteria.

## Stop Conditions

Stop and request a narrow amendment if correct linking/type behavior requires
changing AMX semantics, public contracts, tests, module-loader security,
S148's parser/facade, or runtime/editor scope. Stop on unauthorized network or
cache activity, unexplained writes, new duplicate framework packages, or any
attempt to mask an inherited failure. Preserve user changes and all raw
evidence; do not begin S150/S151 or release work.