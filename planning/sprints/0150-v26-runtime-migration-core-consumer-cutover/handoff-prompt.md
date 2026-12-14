# Sprint 150 Handoff Prompt: V0.26 Runtime Migration and Core Consumer Cutover

You are the Builder for OpenAMX Sprint 150. Migrate runtime evaluation over
the accepted Langium AST and cut core consumers over through the compatibility
service boundary. S151 editor integration is separate.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV26MasterSprintPlan.md` and all four documents in
  `planning/sprints/0150-v26-runtime-migration-core-consumer-cutover/`.
- `planning/sprints/0149-v26-langium-linking-typir-type-system/builder-evidence.md`,
  especially `S150/S151 Service Contract and Entry Criteria`, changed-file
  list, root/host baselines, first failures, and cache-inventory limitation.
- `planning/sprints/0148-v26-langium-ast-complete-document-facade/builder-evidence.md`
  and current runtime, module-loader, renderer, formatter, transpiler, CLI,
  and tests identified in `blueprint.md`.

## Task Contract

- **objective**: Move OpenAMX runtime evaluation to the generated Langium AST
  and route core consumers through the compatibility/service facade while
  preserving runtime semantics, public contracts, and loader security.
- **owns**: `src/runtime/evaluateExpression.ts`, `evaluateDocument.ts`,
  `typescriptBridge.ts`, `environment.ts`, `diagramModel.ts`, narrowly scoped
  input/output runtime adapters, and `src/runtime/moduleLoader.ts` only for
  evaluation orchestration/model reuse; private adapters in `src/language/`
  and `src/parser/langiumAdapter.ts`; required renderer/report-preparation,
  formatter, transpiler, and CLI call-site changes; this sprint's
  `builder-evidence.md`; and S150 planning records. No tests or dependency
  manifests/lockfiles are owned.
- **must_not**: Do not add/edit/remove test files; change public AST, parser,
  checker, module, evaluator, CLI, serialization, or diagnostic contracts;
  modify module-loader filesystem/import/security policy; expose Langium AST
  or Typir internals publicly; implement S151 editor/provider/desktop RPC
  features; alter S149 residuals; change `planning/STATUS.json`; or claim
  release/platform readiness.
- **acceptance**: Meet every requirement in `acceptance.md`: evaluator uses
  S149-linked generated models; all runtime/value/TypeScript/data/report/
  diagram/formatter/transpiler behavior is preserved; loader security and
  public APIs remain stable; unchanged suites are classified against 834/9;
  evidence and S151 runtime/service contract are complete.
- **verification**: After separate exact authorization, run every command in
  `Verification Commands` from its stated working directory. Record runtime,
  fresh output/cache baselines, first failures/retries, and inherited/new
  classifications.

## Verification Commands

Run only after separate exact authorization:

```text
Repository root:
bun test tests/evaluator.test.ts tests/modules.test.ts tests/typescriptBlocks.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/measurements.test.ts tests/measurementData.test.ts tests/diagram.test.ts tests/diagramHtml.test.ts tests/renderer.test.ts tests/reportPreparation.test.ts tests/formatter.test.ts tests/transpiler.test.ts tests/transpilerGraph.test.ts tests/transpilerGolden.test.ts tests/examples.test.ts tests/listSemantics.test.ts
bun test
bun run build

desktop-app/:
bun run typecheck
bun run test
bun run test:ui
bun run build:web

vscode-extension/:
bun run test

Repository root:
git diff --check
```

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization and Builder code-gate approval for implementation files,
commands, runtime, output/cache/network boundaries, and retries before edits
or verification. Establish a fresh S150 inventory before write-capable
commands; S149's missing pre-run cache inventory cannot be reconstructed.
Preserve all S148/S149 evidence and first failures.

## Builder Work

- Build a private runtime execution context that reuses S149-linked
  `LangiumDocument<Model>` objects and source metadata. Keep generated nodes
  internal and preserve public AST/checker/evaluator shapes.
- Move statement/expression evaluation to Langium AST while preserving source
  order, function frames/returns, loops/conditionals/match, mutation, values,
  diagnostics, and source locations.
- Integrate the runtime with loader-admitted modules and existing checker
  results. Keep `moduleLoader` as the only filesystem/import/security layer;
  do not independently discover, read, or relink modules.
- Preserve TypeScript bridge, data validation, outputs, view/diagram
  emissions, rendering/substitution, formatter, transpiler, and CLI contracts.
  Route consumers through the stable compatibility/service boundary.
- Run the authorized focused and full checks unchanged. Compare root tests
  to 834 pass / 9 fail, preserve residual failures without reclassification,
  and retain raw first failures and retries without a retry cap.
- Write `builder-evidence.md` with exact changed files, internal runtime API,
  behavior/parity matrices, commands/CWDs/host versions, fresh output/cache
  deltas, inherited/new test results, and S151 entry criteria.

## Stop Conditions

Stop and request a narrow amendment if Langium runtime access requires public
AST changes, new AMX semantics, module-loader policy changes, test edits,
duplicate linking/type systems, or S151 scope. Stop on unauthorized network/
cache activity, unexplained writes, or destructive output cleanup. Preserve
user changes, all first failures/retries, and the S149 cache-inventory limit;
do not mask residual root, desktop, or VS Code failures.