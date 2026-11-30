# OpenAMX V0.22 Master Sprint Plan

## Problem and Proposed Approach

OpenAMX documents currently execute exact `amx` fenced blocks in source order using one shared AMX environment. V0.22 adds synchronous TypeScript (`ts`) blocks to the same document execution model. Earlier bindings must be visible to later blocks in either language, and supported variables created in TypeScript must become available to later AMX blocks.

The recommended execution host is the existing Bun-backed core runtime. Use Bun's built-in `Bun.Transpiler` to lower TypeScript to JavaScript and the TypeScript compiler API for full diagnostics. Bun's transpiler does not perform semantic type checking, resolve modules, or execute the transformed code. By Product Owner decision on 2026-11-29, TypeScript `^5.9.3` becomes a root production dependency in S134 so document-time diagnostics can run in production preflight. S135 verifies the minimum Bun version and compiler availability in packaged CLI/desktop builds.

Add a dedicated raw-source TypeScript block node and source-ordered mixed-language type analysis. Require explicit TypeScript annotations for top-level `const`/`let` data values crossing into AMX, map only supported AMX-compatible types, and preserve AMX mutability rules for assignments to existing bindings. Type-check the complete document before executing any block; at runtime validate values crossing the bridge and stop evaluation on a block failure.

The selected boundary controls which values are visible to AMX; it is not a security sandbox. TypeScript executing in Bun may access available JavaScript/Bun APIs and cause side effects. V0.22 treats executable documents as trusted code and does not promise CPU/memory limits or containment of untrusted code.

## Confirmed Product Decisions

- **Version scope:** Add synchronous inline TypeScript blocks with source-ordered AMX interoperation. Update editor diagnostics, generated TypeScript behavior, documentation, and examples to match the execution contract.
- **Fence syntax:** Recommended contract is an exact, trimmed, case-sensitive lowercase `ts` info string on backtick fences, following the existing `amx` matching convention. Other fences remain narrative. Confirm this exact spelling rule during Sprint 133.
- **Ordering and visibility:** Blocks execute in document order. A block can read bindings already available at its position; later blocks in either language see newly created bindings and permitted mutations. Future bindings are not visible early.
- **TypeScript outputs:** Explicitly annotated top-level `const` and `let` data values with supported AMX-compatible types are exposed to the AMX environment. Functions, classes, and opaque/non-AMX values do not cross the bridge. TypeScript helpers that are not exposed remain local to their block.
- **Mutation:** TypeScript can read and assign existing mutable AMX bindings. Existing immutability rules remain authoritative, including for immutable imported bindings. TypeScript `const` bindings cannot be reassigned.
- **Type checking:** Run full TypeScript diagnostics and AMX type checking before any document block executes. Synthesize TypeScript declarations from bindings visible at each block and make typed TypeScript outputs visible to subsequent AMX checks. Report diagnostics at original document locations.
- **Execution model:** Synchronous inline TypeScript only. No imports, package resolution, async functions, or top-level await in V0.22. Transformed JavaScript runs in the existing Bun-owned document execution path.
- **Runtime failures:** A TypeScript or AMX runtime error stops evaluation and reports the originating document location. V0.22 does not roll back side effects or mutations that occurred before a runtime failure.
- **Run surfaces:** Apply the shared evaluator to every actual document-evaluation surface, including core APIs, CLI rendering, and desktop preview/render/job workflows. The Node-hosted VS Code extension provides editor diagnostics but does not execute TypeScript blocks.
- **Transpilation:** The V0.20 TypeScript graph transpiler emits `ts` bodies in source order so generated modules preserve the mixed-block behavior. Transpilation remains code generation only and never executes generated or source TypeScript.
- **Trust and resource boundary:** Documents containing TypeScript are trusted executable code. The output bridge is not a capability boundary; no hard CPU/memory limit, filesystem/network/process restriction, or untrusted-code sandbox is promised.
- **Release authority:** This plan authorizes planning and implementation only. It does not authorize publishing a release, changing app identity, or claiming platform certification.

## Recommended Architecture

- Keep AMX parsing/type checking and TypeScript parsing/type checking as distinct language front ends connected by one explicit binding contract.
- Preserve raw TypeScript source and fence locations in the document AST. Do not parse TypeScript as AMX statements or silently treat an unsupported `ts` block as narrative.
- Analyze nodes in source order. Generate a typed TypeScript view of only bindings visible at each block, collect supported top-level data outputs, and feed their declared types into checking of subsequent blocks.
- Complete static validation for the entire document before execution to prevent earlier side effects when a later block has a compile/type error. Runtime errors still stop at the failing block and do not roll back earlier runtime effects.
- Execute each transformed block within a per-document context backed by the existing environment. Transfer values through the declared bridge only; do not expose block lexical declarations or helper functions as AMX bindings.
- Validate bridged runtime values against their declared AMX-compatible types. Reject unsupported or non-data output values with source-located diagnostics rather than coercing them implicitly.
- Use TypeScript's compiler API for full diagnostics and Bun's built-in transpiler for lowering. Confirm that the selected TypeScript compiler and Bun APIs are available in root CLI and packaged desktop worker processes. Do not infer sandboxing from using a worker.
- Keep the VS Code extension on its Node-hosted analysis path. Reuse the same source/type contract for diagnostics without adding a TypeScript execution host to the extension.

## Confirmed Scope

### Mixed-Language Document Contract

- Recognize the agreed `ts` fence syntax and preserve raw source plus original line/column positions.
- Define the accepted TypeScript annotation subset and its mapping to existing AMX types. Reject `any`, `unknown`, unsupported object shapes, or other values that cannot be validated and represented by the AMX environment, unless Sprint 134 records an explicit mapping decision.
- Allow TypeScript to read values available at that point in the document, including inputs and imported values already visible to AMX. Preserve AMX's mutability and imported-binding rules.
- Make annotated TypeScript `const`/`let` data outputs available to subsequent blocks. Apply the same type contract to reassignment of existing AMX bindings.
- Define name collisions, repeated declarations, nullable values, arrays, records, enums, dates/measurements, and serialization/identity behavior in the Sprint 134 contract. Avoid implicit coercion.
- Reject imports, package resolution, async execution, and top-level await in V0.22. Unrecognized or unsupported syntax must produce diagnostics rather than being silently skipped.

### Runtime and Diagnostics

- Type-check the full mixed-language document before evaluating any block. Use the same typed binding view in core/CLI/desktop evaluation and editor diagnostics.
- Preserve original document source mapping for TypeScript compiler diagnostics and runtime exceptions, including offsets introduced by generated wrappers or declarations.
- Execute synchronously in the existing Bun process and preserve source ordering. A block's supported outputs and allowed mutations become visible after that block completes.
- Stop on the first runtime failure and preserve the error location. Do not promise transactional rollback for prior mutations, I/O, or other host side effects.
- Add focused tests for behavior in the core evaluator, CLI, desktop jobs/render paths, and VS Code diagnostics. The extension must report analysis errors without evaluating code.

### Transpilation, Documentation, and Compatibility

- Emit raw `ts` block bodies at their source-order position in generated TypeScript modules and preserve the same binding visibility and data-output contract as core execution.
- Ensure generated TypeScript compiles under the documented toolchain and produces equivalent exports/results for covered fixtures. Transpilation must not invoke document execution.
- Add `docs/language-spec-v0.22.md` as an additive language contract and a focused example such as `examples/17_TypeScript_Blocks.amx`. Do not rewrite historical V0.20 specifications or change its established behavior for documents without `ts` blocks.
- Update the relevant CLI, desktop, extension, and transpiler documentation to state the trusted-code boundary, supported TypeScript subset, error behavior, and lack of resource/sandbox guarantees.

## Explicit Exclusions

- Sandboxing, capability denial, containment of hostile/untrusted documents, or guarantees that TypeScript cannot access Bun/JavaScript host APIs.
- Hard CPU, memory, or wall-clock execution limits; cancellation and rollback of synchronous TypeScript side effects.
- Import statements, package imports, module resolution from TypeScript blocks, and asynchronous execution.
- Executing TypeScript from the Node-hosted VS Code extension.
- Exposing functions, classes, symbols, or opaque/non-AMX values as AMX bindings.
- Unrelated AMX syntax changes, report renderer redesign, app identity changes, licensing changes, release publication, or broad cross-platform certification.
- Resolving or overriding V0.21 residuals. Sprint 132 and V0.21.0 were accepted/closed with recorded residuals; those dispositions remain authoritative.

## Sprint Sequence

Continue after V0.21 Sprint 132, which was accepted and closed with recorded residuals on 2026-11-28. This sequence does not change those residuals or grant release authority. S134 depends on S133. S135 depends on S134. S136 depends on S135. S137 depends on S134 and S135 and may proceed in parallel with S136. S138 depends on S136 and S137.

### Sprint 133: TypeScript Fence and AST Contract

- Add a dedicated TypeScript executable block node retaining raw body text and original source locations.
- Implement the agreed exact `ts` info-string rule, delimiter/indentation behavior, unclosed-fence diagnostic, and narrative preservation for all other fences.
- Ensure parser consumers and document-node traversals preserve TypeScript nodes without attempting AMX statement parsing.
- Add parser tests for exact/case-sensitive info strings, whitespace, backtick and tilde behavior, fence lengths, source coordinates, unclosed blocks, and inert ordinary fences.
- Record the finalized fence contract and AST invariants for the checker/runtime work in S134.

### Sprint 134: Mixed-Language Type Analysis and Diagnostics (depends on Sprint 133)

- Add source-ordered document analysis that tracks AMX bindings, prior TypeScript outputs, inputs, and imported values at each block.
- Integrate the TypeScript compiler API for full diagnostics and generate type declarations representing only currently visible bindings.
- Require explicit annotations on exposed top-level TypeScript data bindings; map the supported subset to AMX types and feed declarations into later AMX checks.
- Promote TypeScript to a root production dependency and ratify the initial mixed-language type map so the compiler-backed preflight is available before S135.
- Define name collisions, redeclarations, mutability, nullable and collection/record mappings, unsupported types, and runtime validation requirements.
- Reject imports, package resolution, async functions, top-level await, unsupported outputs, and invalid AMX/TS assignments with source-located diagnostics.
- Verify the entire document before runtime execution; a type error in any later block must prevent all earlier blocks from executing.
- Add unit tests for cross-language visibility, checker ordering, compiler diagnostics/source maps, annotations, type mappings, mutation rules, and unsupported constructs.

### Sprint 135: Bun TypeScript Runtime Bridge (depends on Sprint 134)

- Use Bun's built-in `Bun.Transpiler` to synchronously lower TypeScript after successful full-document diagnostics; execute transformed code in the existing Bun-owned document context.
- Implement an explicit per-block value bridge for visible bindings, annotated outputs, and permitted reassignment. Preserve AMX mutability and imported-binding constraints.
- Validate runtime values against declared AMX-compatible types and reject function/opaque/non-data outputs rather than exposing them to AMX.
- Map syntax, execution, and validation failures to the original `ts` block and stop evaluation without claiming rollback of prior effects.
- Verify the S134 production TypeScript dependency and confirm the selected compiler version and minimum Bun version, including desktop worker/package availability.
- Add runtime tests for AMX-to-TS reads, TS-to-AMX outputs, mutable binding updates, source order, static-error no-execution behavior, runtime failures, and output validation.

### Sprint 136: Evaluation Surfaces and Editor Diagnostics (depends on Sprint 135)

- Route all core and CLI document evaluations through the mixed-language analyzer/runtime, including rendering paths.
- Route desktop preview, render, and job execution through the same core contract; verify the compiler is available in packaged Bun workers.
- Add live TypeScript and output-contract diagnostics to the Node-hosted VS Code extension without executing TS code there.
- Ensure documents without `ts` blocks retain their existing AMX behavior and that ordinary TypeScript Markdown fences remain inert.
- Add focused core/CLI/desktop/extension tests for matching diagnostics, shared behavior, source locations, and no extension-side execution.

### Sprint 137: Generated TypeScript, Specification, and Example (depends on Sprints 134-135; parallel with Sprint 136)

- Extend the module emitter to include `ts` block bodies in source order and preserve the same visible-binding/output semantics as core evaluation.
- Keep graph transpilation as code generation only; do not evaluate TS while compiling or exporting generated modules.
- Cover mixed AMX/TS examples and compare generated-module results against core evaluation for supported behavior.
- Add `docs/language-spec-v0.22.md` and `examples/17_TypeScript_Blocks.amx`, and update transpiler documentation and tests.
- Preserve historical V0.20 contracts for documents without TypeScript blocks and document compatibility limits for unsupported constructs.

### Sprint 138: Integrated Acceptance and V0.22 Closeout (depends on Sprints 136-137)

- Verify parsing, full mixed-language diagnostics before execution, source-order value sharing, permitted mutation, runtime validation, and source-located failures.
- Verify core/CLI and desktop behavior, editor diagnostics without execution, and generated TypeScript parity without executing during transpilation.
- Verify TypeScript compiler and Bun version compatibility in development, CLI runtime packaging, and desktop worker packaging.
- Run focused parser, checker, runtime, CLI, desktop, extension, and transpiler tests; run root build/typecheck and applicable package checks.
- Test that failures in static analysis execute no blocks; test that runtime failures stop at the error and accurately report the location. Record that prior runtime side effects are not rolled back.
- Record exact commands, outputs, platform evidence, known limitations, and residuals. Do not infer platform certification or release authorization from build/test success.

## Relevant Files and Surfaces

- `planning/plan-openamxV21MasterSprintPlan.md`, `planning/state.md`, and `planning/decisions.md` - prior master plan and accepted S132/V0.21 disposition.
- `src/parser/parseDocument.ts` and `src/ast/types.ts` - executable fence recognition, source coordinates, and document-node representation.
- `src/typechecker/checkDocument.ts` and related typechecker modules - AMX binding/type analysis and cross-language checker integration.
- `src/runtime/evaluateDocument.ts`, `src/runtime/environment.ts`, `src/runtime/moduleLoader.ts`, and `src/runtime/evaluateExpression.ts` - shared environment, input/import bindings, and ordered execution.
- `src/transpiler/index.ts` and `src/transpiler/emit.ts` - generated TypeScript graph behavior and module output.
- `package.json` and lockfile - TypeScript runtime dependency/version and Bun engine contract.
- `desktop-app/src/bun/desktopService.ts`, `desktop-app/src/bun/jobWorker.ts`, and desktop RPC/runtime surfaces - desktop document execution.
- `vscode-extension/src/providers/diagnostics.ts` and `vscode-extension/src/providers/moduleAnalysis.ts` - Node-hosted editor diagnostics and module analysis.
- `tests/parser.test.ts`, `tests/evaluator.test.ts`, `tests/modules.test.ts`, typechecker tests, and `tests/transpiler.test.ts` - nearest existing behavior and compatibility tests.
- Candidate additive artifacts: `docs/language-spec-v0.22.md` and `examples/17_TypeScript_Blocks.amx`.

## Verification

1. Verify parser behavior for exact lowercase `ts`, whitespace/case variants, ordinary fences, delimiter handling, unclosed blocks, and original source coordinates.
2. Verify full-document static analysis across AMX and TS blocks, including future-name rejection, supported annotations and mappings, name collisions, mutability, unsupported types, and compiler diagnostics.
3. Prove a static error anywhere in the document prevents all block execution. Prove runtime errors stop at the failing block with the correct source location.
4. Verify values flow from prior AMX bindings into TS, annotated data values flow from TS into later AMX, and allowed reassignment is visible in both directions while immutability is preserved.
5. Verify non-AMX-compatible values cannot cross the bridge; no functions/classes/opaque values become AMX variables; no implicit coercion occurs.
6. Verify core/CLI, desktop preview/render/jobs, and VS Code diagnostics use a consistent contract. Confirm the extension reports diagnostics without executing TypeScript.
7. Compile and run generated mixed-language fixtures and compare covered results with core evaluation. Verify the transpiler itself has no execution side effects.
8. Verify TypeScript compiler and Bun versions work in the supported runtime and are present in packaged CLI and desktop worker outputs. Record unsupported OS targets as unverified.

## Decisions and Assumptions

- The user selected a variables-only output boundary, source-order bidirectional sharing, explicit TypeScript-annotated outputs, AMX-compatible data values, synchronous inline blocks, full TypeScript diagnostics, execution on evaluation surfaces, generated TypeScript emission, editor diagnostics, stop-on-error behavior, and no hard resource limit.
- The architecture recommendation is the existing Bun runtime plus Bun's built-in TypeScript lowering and the TypeScript compiler API for semantic diagnostics. Bun's transpiler does not execute source, resolve modules, or replace the compiler API.
- A TypeScript-to-AMX binding is a data contract, not an isolation boundary. TypeScript may have host capabilities and side effects. V0.22 makes no sandbox, untrusted-code, or hard CPU/memory guarantee.
- `ts` matching is planned as exact, trimmed, lowercase, and backtick-fenced to mirror existing `amx` parsing; confirm delimiter and whitespace details in Sprint 133.
- TypeScript types are erased at runtime, so the bridge must validate output and reassigned values against the supported AMX type contract.
- The Product Owner moved TypeScript `^5.9.3` to root production dependencies in S134. The root Bun engine was initially `>=1.0.0`; S135 directly exercised Bun 1.4.4 and 1.4.5, and the S138 follow-up raises the declared root minimum to `>=1.4.4`. Earlier Bun versions remain unverified and outside the declared range; this does not certify the outer desktop package or other platforms.
- V0.21 Sprint 132 and V0.21.0 were accepted/closed with recorded residuals on 2026-11-28. Those residuals remain in `planning/state.md`; this plan neither resolves nor expands them.
- This plan authorizes implementation planning only. Release publication, public-host operations, app identity changes, and platform certification remain separately controlled.

## Further Considerations

1. Bun Transpiler documentation: <https://bun.sh/docs/runtime/transpiler>. The synchronous `transformSync` API lowers TypeScript but does not resolve modules or execute the result.
2. The TypeScript compiler API provides full diagnostics but increases runtime/package surface. Confirm whether the same compiler version can be shared by CLI, desktop Bun worker, and the Node-hosted VS Code extension without divergent diagnostics.
3. AMX values include richer types such as records, enums, collections, and measurements. Sprint 134 must define exactly which of these have a sound TypeScript representation and runtime validator before the mixed-language contract is considered stable.
4. Synchronous trusted TypeScript can hang or perform irreversible side effects. If a future version requires untrusted document execution or enforceable resource limits, that is a separate architecture/security decision and is not satisfied by this in-process bridge or a Bun Worker.