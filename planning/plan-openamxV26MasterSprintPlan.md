# OpenAMX V0.26 Master Sprint Plan

## Problem and Proposed Approach

V0.26 replaces the shared custom `.amx` document reader, parser, and type-analysis path with Langium and Typir-Langium, then migrates AMX evaluation to the Langium AST. It also introduces a Langium language server for VS Code and five new editor capabilities, with desktop using the same language services through its existing RPC.

The authoritative feature requirements are the Product Owner request for V0.26.0 in the planning conversation; no separate V0.26 feature-brief file exists. The latest master plan is [V0.25](plan-openamxV25MasterSprintPlan.md). The accepted V0.25 Sprint 146 closeout and residuals are recorded in [planning state](state.md), [planning decisions](decisions.md), and the [S146 closeout packet](sprints/0146-v25-integrated-acceptance-closeout/). Sprints 147-151 are ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S147 qualified the package/runtime boundary, S148 implemented the parser/facade, S149 established linking/type services, S150 completed runtime/core-consumer cutover, and S151 integrated editor services. Sprint 152 owns integrated parity and closeout. `planning/STATUS.json` is stale and is not numbering authority.

Use Langium and Typir-Langium for syntax and semantic services where they replace handwritten infrastructure. AMX evaluation, filesystem/import security, runtime I/O, rendering, and compatibility remain OpenAMX domain behavior over private Langium models. S147-S150 have established the package, parser, linking/type, and runtime boundaries; S151 owns editor integration.

## Confirmed Product Decisions

- **Document scope:** Parse the complete `.amx` document, including YAML front matter, Markdown narrative, exact `amx` fences, and `ts` fences. Preserve current front-matter/YAML semantics, source coordinates, Markdown behavior, and TypeScript block behavior.
- **Compatibility:** Preserve existing parser/checker/evaluator APIs and AST facade in addition to equivalent user-visible behavior. Preserve evaluation results, error and diagnostic codes, source locations, serialization, module behavior, and editor behavior.
- **Runtime boundary:** Keep the AMX evaluator domain-specific, but move its internal traversal to Langium AST nodes.
- **Editor architecture:** Run a real Langium LSP server in VS Code. Desktop CodeMirror calls the same Langium services through its existing RPC; do not add a separate LSP transport to desktop.
- **VS Code runtime floor (Product Owner decision, 2026-12-14):** Raise the production VS Code runtime floor to the supported intersection for Langium 4.4.2, Langium CLI 4.4.1, and Typir-Langium 0.3.4: `^22.23.2 || ^24.15.0 || >=26`. Determine and declare the minimum VS Code release whose extension host satisfies this floor; compile target and extension-host runtime support are separate checks.
- **Existing editor behavior:** Preserve diagnostics, completion, formatting, quick fixes, hover, definition/navigation, document symbols/outline, references, and rename.
- **New editor features:** Add signature help for built-in, local, and imported functions with active-parameter tracking; semantic tokens for AMX code only; inferred-type inlay hints on unannotated `let` bindings; workspace symbols within the current workspace/project; and folding for AMX declarations and nested blocks. Preserve host Markdown folding and Markdown/TypeScript highlighting. Provide equivalent capabilities in VS Code and desktop through their respective transports.
- **Test constraint:** Do not add, modify, or remove test files. Run existing suites unchanged and verify new LSP features through a documented manual acceptance matrix.
- **Release authority:** This plan authorizes implementation, documentation, and verification only. It does not authorize release packaging for publication, version publication, deployment, distribution, certification, or broader platform claims.

## Recommended Architecture

- **Langium language definition:** Establish the Langium grammar and generated AST for executable AMX blocks. The complete-document compatibility facade continues to use the existing OpenAMX YAML/front-matter, Markdown narrative, and exact-fence framing, then creates Langium documents for executable blocks. S147 proved this framing boundary, not a Langium grammar for Markdown/YAML; do not replace those behaviors with a new grammar in S148. Candidate source locations are `src/language/amx.langium`, `src/language/amx-module.ts`, and `langium-config.json`.
- **Compatibility facade:** Keep current public parser/checker/evaluator entry points and custom AST types stable through adapters. The internal parser, semantic analysis, and evaluator consume Langium AST; adapters translate to/from existing public contracts and map Langium diagnostics to existing `AmxError` and diagnostic shapes.
- **Langium services:** Reuse `LangiumDocument` and `DocumentBuilder`, `IndexManager`, `ScopeComputation`, `ScopeProvider`, `Linker`, and `ValidationRegistry`/`DocumentValidator` where applicable. Add custom services for AMX document framing, module resolution, and policies not owned by Langium.
- **Typir integration:** Register Typir-Langium as a language service. Map existing named, list, nullable, measurement, record, enum, dimension/unit, and built-in types to Typir kinds and rules. Add AMX-specific inference, assignability, and validation rules, translating results to existing `CheckedType`, `ModuleCheckResult`, and diagnostic contracts.
- **Runtime:** Move evaluation visitors to Langium AST while retaining the current runtime value model, standard library, input validation, TypeScript bridge, module security/containment, and renderer/transpiler contracts.
- **Editor services:** Use Langium LSP handlers for VS Code. Expose the same language services to desktop through the current RPC, preserving open-buffer freshness, document revisions, and original-source offsets.
- **Qualification gate:** Use Langium 4.4.2, Langium CLI 4.4.1, and Typir-Langium 0.3.4, as range-aligned in S147. Before production adoption, run the retained/reproduced direct probe on Node 22.23.2 (the minimum supported line), verify the selected minimum VS Code Extension Host's actual Node runtime is in `^22.23.2 || ^24.15.0 || >=26`, and compile for `node22`. Also verify Bun `>=1.4.4` and desktop worker/web integration. A successful Node 18-targeted compile is not runtime evidence.

## Confirmed Scope

### Core Language Pipeline

- Replace the custom reader/parser/type-analysis path with Langium and Typir-Langium while preserving public API and AST compatibility.
- Preserve YAML front matter, Markdown narrative, exact fenced-block recognition, source coordinates, LF/CRLF behavior, parse recovery, and diagnostic contracts.
- Use Langium document/index/scope/link/validation lifecycle and Typir types/inference/assignability where useful; retain custom AMX rules and runtime semantics where necessary.
- Migrate evaluation traversal to Langium AST and preserve source-order execution, imports/re-exports, functions, records/enums, units/measurements, DateTime/Complex, inputs, TypeScript blocks, and outputs.
- Keep CLI run/render/export/transpile, module loading, formatter, editor analysis, desktop preview/workflow, and VS Code extension behavior compatible.

### VS Code and Desktop Language Services

- Move the VS Code extension's existing language features onto the Langium language server.
- Add signature help, semantic tokens, inlay hints, workspace symbols, and AMX folding with the confirmed behaviors above.
- Keep desktop editor integration on the existing RPC and CodeMirror surfaces while consuming the shared Langium services.
- Update the relevant VS Code and desktop editor/help documentation for discoverability. No language-spec addendum is planned because this feature adds no AMX syntax or runtime semantics.

## Explicit Exclusions

- AMX syntax or runtime-semantic changes, new exports or serialization formats, Markdown/TypeScript language-server behavior changes, and a second desktop LSP transport.
- Rewriting rendering, data formats, input/output policies, or unrelated editor/workbench workflows.
- Test-file changes of any kind.
- Selecting a replacement language framework beyond the requested Langium and Typir-Langium without returning a blocker for Product Owner direction.
- Reopening V0.25 residuals, changing `planning/STATUS.json`, or inferring release or platform authority.

## Sprint Sequence

S147-S151 are ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S148 depends on S147's feasibility and service contract; S149 depends on S148's generated document model. S150 consumed S149's semantic service contract for runtime migration. S151 integrated editor services from the same contract. S152 now owns integrated parity and V0.26 closeout.

### Sprint 147: Langium/Typir Feasibility and Service Architecture

- Verify compatible package versions, licenses, Node/Bun support, bundlers, grammar generation, and the Typir-Langium integration API.
- Prototype complete-document framing and representative AMX expressions, including precedence and associativity currently handled by the Pratt parser.
- Map each current reader/parser/typechecker/editor responsibility to a Langium/Typir built-in service, a custom Langium service, or retained OpenAMX domain logic.
- Define the compatibility facade for APIs, AST nodes, diagnostics, source ranges, and evaluator access.
- Record dependency and build results for root Bun, desktop worker/web, and the originally targeted VS Code Node 18 CommonJS bundle. The S147 compile is not runtime proof; its target was superseded by the S148 runtime decision below.

### Sprint 148: Langium AST and Complete-Document Compatibility Facade

Depends on S147.

- First qualify the S147 candidate on Node 22.23.2 and establish the minimum VS Code release whose extension host satisfies the approved runtime range. Stop before production dependency/source changes if either runtime gate cannot be proven.
- Adopt the aligned Langium/Typir package set after the runtime gate. Keep dependencies at the shared root unless direct package/bundler evidence requires otherwise; avoid duplicate framework copies.
- Implement the generated Langium AST/parser for executable AMX blocks and the complete-document facade/document factory. Retain the current OpenAMX front-matter/YAML, Markdown, and exact `amx`/`ts` fence framing; map block-relative Langium ranges to original-document offsets.
- Add adapters preserving current `parseDocument`/`parseDocumentText`, checker/evaluator entry points, public AST/result shapes, parse recovery, diagnostics, and source locations. Do not migrate type analysis/linking or evaluator traversal; those are S149/S150.
- Raise the VS Code bundle target and supported VS Code engine floor only to values directly supported by runtime evidence. Keep existing provider behavior; S151 owns the Langium LSP migration and new editor features.
- Run existing tests unchanged; do not edit test files.

### Sprint 149: Langium Linking, Validation, and Typir Type System

Depends on S148.

- S148 directly verified the selected Langium/Typir probe on Node 22.23.2 and
	VS Code 1.143.1's Extension Host on Node 24.21.0. Preserve its approved
	ESM-provider test bundling; test sources and the pinned runner remain
	unchanged. `^1.143.1` is the minimum directly tested host, not a proven
	earliest historical runtime floor.
- Preserve S148's 9 inherited root documentation/example failures, desktop
	V0.12 RPC assertion and Windows Playwright startup failure, and one VS Code
	EBUSY cleanup failure. Do not repair or reclassify these as part of S149.
- Move module symbol indexing, scopes, cross-reference linking, and applicable diagnostics into Langium services.
- Integrate Typir inference, assignability, custom AMX types, and AMX validation rules.
- Preserve import/re-export order and visibility, duplicate/conflict rules, module cycles and containment, entry-module rules, analysis limits, and error contracts.
- Confirm the service contract and entry criteria for parallel runtime and editor work.

### Sprint 150: Runtime Migration and Core Consumer Cutover

Depends on S149.

- Consume only Langium documents/models created for loader-admitted executable blocks through the S149 memory-only service contract. Reuse its private module/block/source metadata; do not expose Langium nodes through public AST/checker APIs or create file-backed Langium workspace documents.
- Rework statement and expression evaluation over generated Langium AST, preserving source-order execution, function call frames/returns, loops/conditionals/match, mutation, and all current diagnostic/source-location behavior.
- Preserve functions, records/enums, dimensions/units/measurements, DateTime/Complex behavior, inputs/outputs, TypeScript bridge visibility and writeback, report/view/diagram emissions, serialization, and runtime validation.
- Keep `moduleLoader.ts` as the sole filesystem/import/security authority. Route its evaluation call sites and the existing CLI, renderer, formatter, and transpiler through the compatibility/service boundary without changing import containment, cycle/order, output, or public API contracts.
- Preserve S149's service contracts and Typir adapter boundary; do not duplicate or bypass type inference/assignability with private Typir implementation details.
- Preserve the approved VS Code test compiler declaration mappings from S149 and the S148 provider test bundler/runner. Do not edit tests.
- Run existing root and applicable desktop suites/builds unchanged; classify any inherited failure separately.

### Sprint 151: VS Code LSP and Desktop Service Integration

Depends on the S149 shared language-service contract; S150 runtime/core cutover
is complete. Use only public parser/checker/evaluator and editor-service
contracts. Do not import S150's private runtime-model registry, generated
Langium `Model` types, or private Typir types.

- Replace VS Code custom providers with a real Langium LSP server/client path. Preserve diagnostics, completion, formatting, quick fixes, hover, definition/navigation, document symbols/outline, references, and rename, including error codes, original-document coordinates, open-buffer freshness, cancellation, and workspace containment.
- Add signature help for built-in/local/imported functions with correct parameter labels and active-parameter tracking; semantic tokens only within AMX code; inferred-type inlay hints only for unannotated `let` bindings; workspace symbols limited to the active VS Code workspace; and folding for AMX declarations/nested AMX blocks.
- Provide equivalent capabilities in desktop through the existing typed RPC and CodeMirror surfaces; do not add a separate desktop LSP transport. Preserve `projectGeneration`, document revision, request identity, unsaved-buffer overlays, source offsets, and stale-response rejection. Workspace symbols remain project-scoped and disclose no outside-root paths.
- Keep host Markdown folding and Markdown/TypeScript highlighting intact. Semantic tokens, inlay hints, and folding must not claim narrative or `ts` fence ranges.
- Update VS Code and desktop editor/help documentation for discoverability. Do not add a language-spec addendum or change AMX syntax/runtime behavior.
- Verify all existing capabilities and five new features through a documented manual acceptance matrix in both VS Code and desktop. Run existing automated suites unchanged; do not add, modify, or remove test files.
- Qualify any client/server packaging or dependency change for the selected Node 22 / VS Code `^1.143.1` floor, the approved CommonJS bundles, Bun, and desktop worker/web boundaries. Keep generated language/Typir dependencies singular where practical.

### Sprint 152: Integrated Parity Acceptance and V0.26 Closeout

Depends on S150 and S151. Both are ACCEPTED/CLOSED WITH RECORDED RESIDUALS.

- Record the S151 automated baseline and residuals: root `bun test` 834/9;
	desktop RPC `AMX3002: Expected Number, got Status`; desktop Windows
	`test:ui` server startup failure; VS Code 31/1 EBUSY with a separate 32/0
	run. Preserve S151's output/cache inventory and 238 missing VS Code host
	cache entries; do not clean or restore them.
- Run existing root, desktop, and VS Code suites/build/typechecks unchanged.
	Compare results with S151, preserve all first failures and uncapped retries,
	and distinguish test failures, user-reported verification, direct protocol
	probes, and visual application evidence.
- Directly execute the VS Code Node 22 server bundle on Node 22.23.2, or mark
	that runtime row BLOCKED with the missing prerequisite. Do not treat
	`esbuild --target=node22`, Bun execution, or Extension Host Node 24.21.0 as
	direct Node 22.23.2 evidence.
- Complete and record the manual matrix for all existing capabilities and
	five new editor features in both VS Code and desktop. The S151 protocol/RPC
	probes do not count as visual editor acceptance. If direct interaction is
	unavailable, mark the exact client/row BLOCKED or NOT RUN; do not infer a
	pass from builds, protocol results, or the Product Owner's broad report.
- Verify parser/checker/runtime/CLI/report/transpiler parity against existing
	examples and representative malformed/imported documents, including source
	coordinates, open-buffer freshness, workspace/project containment, stale
	request rejection, Markdown/TypeScript preservation, and serialization.
- Record exact commands/CWDs, host/runtime versions, manual setup, all matrix
	statuses, inherited/new failures, cache/output deltas, first failures and
	retries, residual owners, and closeout recommendation. Do not modify test
	files.
- S152 owns integrated acceptance and V0.26 closeout only. Release packaging,
	publication, deployment, distribution, certification, and broader platform
	claims remain outside its authority.
- **Confirmed numbering:** V0.25 Sprint 146 and V0.26 Sprints 147-151 are closed in the current state and decision records. Sprint 152 is next.

## Relevant Files and Surfaces

- [V0.25 master plan](plan-openamxV25MasterSprintPlan.md), [planning state](state.md), [planning decisions](decisions.md), and [S146 closeout packet](sprints/0146-v25-integrated-acceptance-closeout/).
- Reader/AST: [src/parser/parseDocument.ts](../src/parser/parseDocument.ts), `src/parser/parseFrontMatter.ts`, `parseStatements.ts`, `parseExpression.ts`, `parseIf.ts`, `parseFor.ts`, and [src/ast/types.ts](../src/ast/types.ts).
- Type/runtime: [src/typechecker/checkDocument.ts](../src/typechecker/checkDocument.ts), `src/typechecker/typescriptAnalysis.ts`, `dimensionTypes.ts`, `declarationRegistry.ts`; [src/runtime/moduleLoader.ts](../src/runtime/moduleLoader.ts), [evaluateDocument.ts](../src/runtime/evaluateDocument.ts), `evaluateExpression.ts`, `typescriptBridge.ts`, and `environment.ts`.
- Shared consumers: `src/editor/completion.ts`, `highlighting.ts`, `moduleAnalysis.ts`, `refactoring.ts`, `symbols.ts`; `src/formatter/formatAmx.ts`; `src/transpiler/graph.ts`, `filesystemGraph.ts`; and `src/cli.ts`.
- VS Code: [vscode-extension/src/extension.ts](../vscode-extension/src/extension.ts), `vscode-extension/src/providers/`, `vscode-extension/esbuild.mjs`, `vscode-extension/package.json`, and `vscode-extension/bun.lock`.
- Desktop: [desktop-app/src/bun/desktopService.ts](../desktop-app/src/bun/desktopService.ts), `desktop-app/src/bun/desktopWorkflow.ts`, `desktop-app/src/shared/rpc.ts`, [desktop-app/src/mainview/CodeEditor.vue](../desktop-app/src/mainview/CodeEditor.vue), and existing package scripts.
- Dependency/build: root `package.json`/`bun.lock`; proposed `langium-config.json` and `src/language/` grammar, services, and generated output. Do not duplicate dependencies across packages without confirming bundler/package resolution in S147.

## Verification

Run the existing repository scripts unchanged; no implementation test suite is authorized as part of this planning document.

1. From the repository root: `bun test` and `bun run build`.
2. From `desktop-app`: `bun run typecheck`, `bun run test`, `bun run test:ui`, and `bun run build:web`. Report the known RPC-contract failure separately if it persists.
3. From `vscode-extension`: `bun run test`, including the Node-hosted extension path. Record the test host's actual Node version and ensure the minimum supported VS Code host meets the declared package engine range; do not infer runtime compatibility from esbuild output.
4. Manual parity matrix: existing `.amx` examples and representative malformed input; front matter, narrative, fenced AMX/TS blocks, source offsets, and line endings; parser/checker/runtime results and diagnostics; imports/re-exports, open-buffer overlays, cycles, and project-root containment; current completion, diagnostics, formatting, quick fixes, hover, definitions, symbols, references, and rename; and all five new features in VS Code and corresponding desktop workflows.
5. Verify workspace symbols do not resolve or expose files outside the current workspace/project. Verify semantic tokens, inlay hints, and folding use original document coordinates and do not alter Markdown/TypeScript behavior.
6. Record exact host and runtime versions. Existing V0.25 evidence is Windows x64 scoped; do not claim other platforms or installed-app behavior without direct evidence.

## Decisions and Assumptions

- **Confirmed:** Complete-document parsing; stable public APIs and AST facade; evaluator over Langium AST; real VS Code LSP; desktop access through existing RPC; existing editor capability parity; the five named new features and their contracts; and no test-file changes.
- **Confirmed numbering:** V0.25 Sprint 146 and V0.26 Sprints 147-151 are closed in the current state and decision records. Sprint 152 is next. The S146 builder packet retains an earlier pending-status section; follow the later state/decision closeout and preserve its residuals.
- **Confirmed runtime decision (2026-12-14):** The Product Owner selected raising the VS Code runtime floor to the S147 package intersection `^22.23.2 || ^24.15.0 || >=26`. S148 must directly verify Node 22.23.2 and a compatible minimum VS Code Extension Host before production adoption; update the bundle target to `node22` and `engines.vscode` only from direct/official evidence.
- **S147 plan correction:** The spike framed complete source with the existing `parseDocumentText` implementation and passed framed AMX bodies to Langium. It did not replace Markdown/YAML framing with a Langium full-document grammar. S148 keeps that existing framing boundary and provides a complete-document facade over Langium executable-block documents.
- **Inherited residuals:** S146's desktop RPC-contract command fails at the pre-graph V0.12 assertion `AMX3002: Expected Number, got Status`; its graph assertions are not reached. Other acceptance rows are recorded as NOT RUN. Do not classify these as new migration failures or resolved evidence without direct checks.
- **Assumption:** Update relevant editor/help documentation; no language-spec addendum is needed because syntax and runtime semantics are unchanged.
- **Recommendation:** S147 verifies whether Langium's grammar/infix facilities can preserve the current Pratt parser's precedence and associativity, and inspects the actual Typir-Langium package/API before selecting versions.

## Further Considerations

1. S150 captured its own pre/post output/cache inventory. Preserve its recorded 23 missing VS Code host-cache entries and other deltas as observations; do not clean/restore them or infer source regressions from cache metadata alone.
2. S151's direct UI matrix remains NOT RUN/BLOCKED for new editor features, and direct Node 22.23.2 execution of the server bundle is unverified. S152 must classify these explicitly; the accepted S151 disposition does not upgrade the evidence.
3. No automated regression tests may be added or changed under the confirmed constraint. The manual acceptance matrix and unchanged suites must make this verification limitation explicit in closeout evidence.