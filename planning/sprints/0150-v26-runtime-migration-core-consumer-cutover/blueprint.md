# Sprint 150 Blueprint: V0.26 Runtime Migration and Core Consumer Cutover

## Approach

1. Obtain separate exact Product Owner authorization and Builder code-gate
   approval. Record baseline branch/commit, worktree state, host/runtime,
   dependency state, existing generated outputs/caches, exact files/commands,
   output roots, and network/cache boundaries before write-capable work.
   S149 did not capture pre-run ignored output/cache inventories; establish
   fresh S150 inventories and preserve all artifacts.
2. Read S149 `builder-evidence.md`, especially its S150/S151 Service Contract
   and Entry Criteria. Inspect current evaluator, `typescriptBridge`,
   `moduleLoader`, input/output, diagram, renderer, formatter, and transpiler
   call sites. Do not reopen the parser facade, S149 checker/type services,
   module security, or runtime floor.
3. Design a private runtime execution context that reuses S149-linked
   `LangiumDocument<Model>` instances and their private module/block/source
   metadata. Keep it internal to language/runtime modules; do not change
   public `OpenAmxDocument` or `CheckedDocumentWithRuntimePlan` shapes. If
   S149's current check path cannot supply reusable models, make the smallest
   private adapter extension and document why; do not expose generated nodes.
4. Migrate evaluator expression/statement dispatch to Langium AST nodes in
   source order. Retain existing value helpers, environments, type/result
   adapters, diagnostics, error positions, function frames/returns, iteration,
   mutation, and report/view/diagram emission behavior. Any compatibility
   fallback must be explicit, bounded, and preserve the original error
   contract; do not silently make a second handwritten runtime authoritative.
5. Migrate document/module execution while keeping `moduleLoader.ts` as the
   only filesystem authority. Loader-admitted documents, import DFS order,
   source overlays, canonical identities, imported immutable bindings,
   input/output mappings, graph limits, and cycle/security failures must be
   unchanged. Use the S149 link/type context; do not independently rediscover
   or relink modules.
6. Preserve TypeScript block preparation/execution and its boundary: block
   visibility, enum constants, mutable writeback, cloned immutable outputs,
   runtime validation, and diagnostics remain equivalent. Preserve input
   defaults/data validation and output serialization.
7. Migrate diagram model evaluation, narrative inline substitutions, report
   preparation/rendering, formatter parser usage, and transpiler graph/emitter
   facts through the compatibility/service facade as needed. Keep document
   indexes, statement indexes, imported diagram ordering, report identity,
   formatter output, generated TypeScript output, and CLI behavior stable.
8. Run focused existing suites before full suites; do not add/edit tests.
   Compare the full root suite against S149's 834/9 baseline. Run root build,
   desktop typecheck/test/UI/build as authorized, and VS Code test using the
   existing Typir declaration mappings, ESM test bundler, and pinned runner.
   Classify inherited failures separately. Preserve all first failures and
   retries without a retry cap; do not repair unrelated residuals.
9. Complete runtime parity matrices for representative examples, malformed
   documents, imported graphs, public APIs, diagnostics/source positions,
   serialization, outputs, and generated transpiler artifacts. Record exact
   commands/CWDs, runtime versions, output/cache provenance, scope/results,
   and every failure/retry in `builder-evidence.md`.
10. Update `planning/state.md` and `planning/decisions.md` with S150 findings;
    update `planning/questions.md` only for actual unresolved decisions.
    Deliver the internal runtime/service contract needed by S151. Leave
    `planning/STATUS.json` and prior sprint evidence unchanged.

## Files and Artifacts

- Primary runtime: `src/runtime/evaluateExpression.ts`,
  `src/runtime/evaluateDocument.ts`, `src/runtime/typescriptBridge.ts`,
  `src/runtime/environment.ts`, `src/runtime/diagramModel.ts`, and narrowly
  scoped `src/runtime/inputData.ts` / output adapters as needed.
- Module execution: `src/runtime/moduleLoader.ts` only for passing/reusing
  runtime contexts and Langium models. Its filesystem access, realpath,
  containment, symlink, cycle, import order, overlay, and bounds policies are
  explicitly protected.
- Internal Langium/runtime adapter: `src/language/amx-module.ts`,
  `src/language/amx-linking.ts`, `src/language/amx-typir.ts`, and narrowly
  scoped `src/parser/langiumAdapter.ts`; preserve public parser/checker APIs
  and do not export generated AST types.
- Core consumer adapters: `src/renderer/renderHtml.ts`,
  `src/renderer/reportPreparation.ts`, `src/formatter/formatAmx.ts`,
  `src/transpiler/graph.ts`, `src/transpiler/filesystemGraph.ts`,
  `src/transpiler/emit.ts`, and `src/cli.ts` only where required for stable
  facade routing. Keep rendered/transpiled output contracts unchanged.
- No test file, public AST declaration, production dependency/lockfile,
  desktop source/manifest, VS Code provider/runner/bundler, or release file is
  owned. If the cutover cannot be completed without one, stop for a narrow
  scope amendment.
- Builder creates this sprint's `builder-evidence.md`, including the exact
  changed-file list, runtime parity and consumer matrices, S149 baseline
  comparison, first failures/retries, output/cache inventory/deltas, and S151
  entry contract.

## Dependencies and Boundaries

- S149 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Use its private Langium
  documents, `linkAmxDocuments`, Typir inference/assignability/validation,
  public result adapters, and memory-only source metadata.
- S150 owns evaluator traversal and core consumer cutover. S151 owns VS Code
  LSP/editor-provider and desktop language-service integration. S152 owns
  integrated parity/closeout.
- `moduleLoader.ts` remains sole owner of filesystem/import security. Langium
  consumes only module/block text and identities it admits; never scan a
  workspace or resolve an import directly through Langium.
- Preserve S149's root 834/9 baseline, desktop `AMX3002`, Windows UI startup,
  and VS Code EBUSY failures. Do not reclassify them without direct evidence.
- Preserve the S148 Node 22/VS Code `^1.143.1` support boundary and S149's
  Typir declaration mappings / S148 ESM provider test bundler.
- No release, publication, deployment, distribution, or platform
  certification follows from this sprint.

## Stop Conditions

- Stop if reuse of Langium models requires exposing generated nodes publicly,
  bypassing the S149 service contract, duplicating linking/type analysis, or
  weakening loader security.
- Stop on AMX behavior, diagnostic/source-location, function, data, report,
  formatting, serialization, or transpiler-output changes not specified by
  accepted contracts. Request a narrow product decision instead of guessing.
- Stop if any test edit, dependency/lock change, editor migration, release
  activity, unauthorized network/cache action, or destructive artifact
  cleanup becomes necessary.
- Preserve all first failures and retries, S149's cache-inventory limitation,
  and user changes. Do not mask inherited root, desktop, or VS Code failures.