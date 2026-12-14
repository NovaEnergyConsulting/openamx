  local shadowing, duplicates/conflicts, forward references, entry
# Sprint 149 Blueprint: V0.26 Langium Linking, Validation, and Typir Type System

## Approach

1. Obtain separate exact Product Owner authorization and Builder code-gate
   approval. Record baseline branch/commit, worktree state, host/runtime,
   dependency state, outputs/caches, authorized files, commands, network
   scope, and preservation rules. Preserve S148 outputs, test caches, VS Code
   ESM bundle setup, and all user changes.
2. Read S148 `builder-evidence.md` and the current service, typechecker, and
   module-loader code. Treat the S148 generated AST and parser adapter as
   stable input. Do not reopen the facade, Node floor, or test-bundling work.
3. Design Langium document identity around canonical module identities
   supplied by the existing loader. For each admitted source, build/reuse the
   corresponding Langium document and lifecycle; do not let Langium discover
   arbitrary workspace files or bypass root/symlink/size/cycle checks.
4. Add Langium index/scope/link services for AMX declarations and imports.
   Preserve export visibility and ordering, explicit imports/re-exports,
  local shadowing, duplicates/conflicts, forward references, entry
   module rules, and deterministic diagnostics. Keep source-order facts
   needed by current checking and evaluation contracts.
5. Integrate Typir-Langium with custom AMX type kinds/rules. Map existing
   `CheckedType` forms and AMX named/list/nullable/record/enum/measurement
   types, dimension/unit identities, and built-in types to Typir. Implement
   AMX inference and assignability rules without changing language semantics.
6. Register AMX validation rules using Langium validation services and
   Typir diagnostics. Translate results to existing `AmxError`/diagnostic
   shapes, `ModuleCheckResult`, binding/type maps, and runtime-plan contracts.
   Preserve file identity and original source locations across module URIs.
7. Keep `checkDocument` and related public functions as compatibility
   adapters. Preserve `checkDocumentWithRuntimePlan` output, TypeScript block
   visibility/type constraints, and current call sites. Do not migrate
   evaluation or editor providers.
8. Maintain the filesystem security boundary: obtain source text/identities
   from the approved module loader/project analysis; no direct Langium
   filesystem scan, external path indexing, or change to `moduleLoader`
   policy. Preserve module graph bounds and cycles/error isolation.
9. Run the focused existing suites unchanged, then the full root suite/build
   and scoped desktop/VS Code checks. Use the existing S148 provider test
   bundling and pinned host without changes. Preserve all first failures and
   retries; compare root results to 834/9 and record every inherited versus
   new result in `builder-evidence.md`.
10. Deliver the S149 service contract and entry criteria for S150/S151.
    Update `planning/state.md` and `planning/decisions.md` with S149 results;
    record only unresolved product decisions in `planning/questions.md`.
    Leave `planning/STATUS.json` and all prior sprint evidence unchanged.

## Files and Artifacts

- Primary implementation surfaces: `src/language/amx-module.ts`,
  `src/language/**` service modules, generated service wiring under
  `src/language/generated/` where generation requires it, and
  `src/typechecker/checkDocument.ts` plus narrowly scoped files in
  `src/typechecker/`.
- Compatibility call sites may include `src/editor/moduleAnalysis.ts` only
  where required to route its existing API through the new service; do not
  change editor behavior/provider scope.
- Do not modify `src/runtime/moduleLoader.ts` security policy, public AST
  types in `src/ast/types.ts`, evaluator/runtime/renderer/transpiler, desktop
  app, VS Code providers/tests, or any test file. If an owned service adapter
  cannot preserve these boundaries without such changes, stop for an
  amendment.
- No dependency or lockfile change is expected; S148 established the package
  set and root lock. Any need to add/change dependencies requires a narrow
  authorization amendment.
- Builder creates `planning/sprints/0149-v26-langium-linking-typir-type-system/builder-evidence.md`
  with service design, symbol/type compatibility matrices, commands, raw
  outcomes, residuals, and S150/S151 handoff criteria.

## Dependencies and Boundaries

- S148 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S149 consumes its generated
  Langium AST/facade and accepted runtime/test-host setup.
- S149 owns indexing, scopes, cross-reference linking, validation, and Typir
  AMX type rules. S150 owns evaluator traversal; S151 owns LSP/provider and
  desktop service integration; S152 owns integrated parity.
- The `moduleLoader` remains the filesystem/security authority. Langium's
  indexing/linking may model only admitted modules and must preserve canonical
  identity, root containment, symlink, cycle, and analysis-limit semantics.
- Preserve the S148 root, desktop, and VS Code residuals exactly. The directly
  tested VS Code floor is 1.143.1; earliest historical compatibility is not
  established. Windows desktop UI automation remains blocked at server
  startup.
- No release/publication/deployment/distribution/platform-certification
  authority follows from implementation or local tests.

## Stop Conditions

- Stop if Langium document/index lifecycles require bypassing module-loader
  containment or permit arbitrary project/workspace file discovery.
- Stop on changes to public AST/API, AMX type behavior, diagnostics, import
  visibility/order, module security, or analysis limits that are not specified
  by the approved contract.
- Stop if any test-file edit is required, the S148 ESM bundling/runner setup
  needs an unauthorized change, duplicate framework copies appear, or any
  unexplained output/cache/network activity occurs.
- Preserve first failures/retries and all existing S148 residuals; do not
  repair unrelated root docs/examples or desktop/VS Code failures.