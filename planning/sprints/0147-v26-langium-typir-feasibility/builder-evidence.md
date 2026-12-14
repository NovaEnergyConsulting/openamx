# Sprint 147 Builder Evidence: Langium/Typir Feasibility

**Gate result: BLOCKED for S148 entry pending the production Node-target decision.** The final isolated candidate uses Langium 4.4.2, Langium CLI 4.4.1, and Typir-Langium 0.3.4. Their dependency ranges align and the lock contains one Langium version. The package engine was raised to the packages' supported intersection; the existing V0.26 VS Code Node 18 target remains unresolved and no production migration is authorized.

## Scope and Baseline

- Date: 2026-12-14.
- Host: Windows x64, Bun 1.4.5, Node v24.13.1.
- Branch/commit: `feat/create-V0.26`, `b0b3a3301b8c7c950b69f63f43419a0605d49c05`.
- Initial worktree: clean. After the run, only this sprint's `spike/` is untracked; no production source, app, test, production manifest/lockfile, prior sprint record, or `planning/STATUS.json` was changed.
- The user first directed the spike to use the latest Langium and Typir-Langium releases, then directed that Langium match Typir's declared range and that the package Node minimum be raised. Final pins are Langium 4.4.2 (the newest version in `~4.4.0`), CLI 4.4.1, and Typir-Langium 0.3.4. The spike package's engine is `^22.23.2 || ^24.15.0 || >=26`. These changes remain isolated to the spike manifest/lock; production manifests and the existing VS Code target were not changed.

## Package Metadata and Compatibility

Metadata access date: 2026-12-14. The exact required commands were run from the repository root:

```text
npm view langium version license engines peerDependencies --json
npm view langium-cli version license engines peerDependencies --json
npm view typir-langium version license engines peerDependencies --json
```

Raw results:

```json
{
  "version": "4.5.0",
  "license": "MIT",
  "engines": {
    "npm": ">=10.2.3",
    "node": "^22.22.2 || ^24.15.0 || >=26"
  }
}
```

```json
{
  "version": "4.5.0",
  "license": "MIT",
  "engines": {
    "npm": ">=10.2.3",
    "node": "^22.22.2 || ^24.15.0 || >=26"
  }
}
```

```json
{
  "version": "0.3.4",
  "license": "MIT",
  "engines": {
    "npm": ">= 12.0.2",
    "node": ">= 22.23.2"
  }
}
```

No `peerDependencies` property was returned for these packages. Additional metadata queries and the resolved lock establish:

The selected compatibility-aligned versions were queried from the repository root:

```text
npm view langium@4.4.2 version license engines dependencies --json
npm view langium-cli@4.4.1 version license engines dependencies --json
npm view typir-langium@0.3.4 version license engines dependencies --json
```

Raw Langium 4.4.2 metadata:

```json
{
  "version": "4.4.2",
  "license": "MIT",
  "engines": {
    "npm": ">=10.2.3",
    "node": "^22.22.2 || ^24.15.0 || >=26"
  },
  "dependencies": {
    "chevrotain": "~13.2.0",
    "vscode-uri": "~3.1.0",
    "chevrotain-allstar": "~0.5.0",
    "vscode-languageserver": "~10.1.0",
    "@chevrotain/regexp-to-ast": "~13.2.0",
    "vscode-languageserver-types": "~3.18.0",
    "vscode-languageserver-protocol": "~3.18.2",
    "vscode-languageserver-textdocument": "~1.0.13"
  }
}
```

Raw Langium CLI 4.4.1 metadata:

```json
{
  "version": "4.4.1",
  "license": "MIT",
  "engines": {
    "npm": ">=10.2.3",
    "node": "^22.22.2 || ^24.15.0 || >=26"
  },
  "dependencies": {
    "chalk": "~5.6.2",
    "lodash": "~4.18.1",
    "langium": "~4.4.0",
    "fs-extra": "~11.4.0",
    "commander": "~15.0.0",
    "jsonschema": "~1.5.0",
    "langium-railroad": "~4.4.0"
  }
}
```

Raw Typir-Langium 0.3.4 metadata:

```json
{
  "version": "0.3.4",
  "license": "MIT",
  "engines": {
    "npm": ">= 12.0.2",
    "node": ">= 22.23.2"
  },
  "dependencies": {
    "typir": "~0.3.4",
    "langium": "~4.4.0"
  }
}
```

No `peerDependencies` property was returned for the selected versions. Full resolved versions and integrity records are in the final `spike/bun.lock`.

- The latest `langium-cli@4.5.0` depends on `langium: ~4.5.0`, while latest `typir-langium@0.3.4` depends on `langium: ~4.4.0`. Installing both latest packages produced top-level Langium 4.5.0 and nested Langium 4.4.2; that candidate was rejected.
- `typir-langium@0.3.4` depends on `langium: ~4.4.0` and `typir: ~0.3.4`.
- `langium@4.4.2` and `langium-cli@4.4.1` both declare Node `^22.22.2 || ^24.15.0 || >=26`. Typir-Langium 0.3.4 declares Node `>=22.23.2`. The spike package therefore declares their intersection: `^22.23.2 || ^24.15.0 || >=26`.
- The final isolated lock resolves one `langium@4.4.2`; both CLI 4.4.1 and Typir-Langium 0.3.4 declare `langium: ~4.4.0`. `bun pm ls` reports one top-level Langium package.
- Langium 4.5.0 runtime dependencies include Chevrotain `~13.2.0`, `chevrotain-allstar ~0.5.0`, `@chevrotain/regexp-to-ast ~13.2.0`, vscode-languageserver `~11.0.2`, vscode-languageserver-protocol `~3.18.7`, vscode-languageserver-textdocument `~1.0.16`, vscode-languageserver-types `~3.18.6`, and vscode-uri `~3.2.0`.
- Langium CLI 4.5.0 dependencies include chalk `~6.0.1`, commander `~15.1.0`, fs-extra `~11.4.1`, jsonschema `~1.5.0`, lodash `~4.18.1`, Langium `~4.5.0`, and langium-railroad `~4.5.0`.
- The selected Langium CLI 4.4.1 dependencies include Langium `~4.4.0`, langium-railroad `~4.4.0`, chalk `~5.6.2`, commander `~15.0.0`, fs-extra `~11.4.0`, jsonschema `~1.5.0`, and lodash `~4.18.1`.
- The candidate originally tested before the user's latest-version direction was Langium 3.5.0, CLI 3.5.2, and Typir-Langium 0.2.2. Their published Node engines were `>=18.0.0`; CLI and Typir-Langium both declared Langium `~3.5.0`, and Typir declared `~0.2.2`. That aligned candidate generated and passed the original probe. Its lockfile was superseded when the user requested latest releases; the old resolved graph was not retained.

Package/source references, accessed 2026-12-14:

- https://www.npmjs.com/package/langium/v/4.5.0
- https://www.npmjs.com/package/langium-cli/v/4.5.0
- https://www.npmjs.com/package/langium/v/4.4.2
- https://www.npmjs.com/package/langium-cli/v/4.4.1
- https://www.npmjs.com/package/typir-langium/v/0.3.4
- https://github.com/eclipse-langium/langium
- https://langium.org/docs/
- https://github.com/TypeFox/typir/tree/main/packages/typir-langium
- https://typir.org/

## Prototype and Direct API Evidence

All prototype files and generated output are under this sprint's `spike/`, which is local-only and ignored by the repository's root `.gitignore`; durable findings and reproduction notes are recorded in this evidence file:

- `package.json`, `bun.lock`, `langium-config.json`
- `src/amx.langium`, generated AST/parser/services in `src/generated/`
- `src/probe.ts`, `src/preflight-generated-runtime.ts`
- `dist/probe.bun.js`, `dist/probe.cjs`
- `pre-run-artifacts/` preserves prior build outputs, the root test transcript, and the pre-test transpiler cache.

The Langium 4.4.1 CLI generated the parser and AST successfully. The probe creates Langium shared/core services, creates a `LangiumDocument` through `LangiumDocumentFactory`, and runs it through `DocumentBuilder`; this is required because the Typir inference cache is document-scoped.

The probe frames a complete sample through the current `parseDocumentText` boundary, then feeds the exact executable `amx` region to the generated Langium parser. It verifies YAML front matter, narrative, ordinary `js` and non-exact `amx extra` fences, exact `amx`, and `ts` fences. It compares old and Langium ASTs and original-document source lines/columns for LF and CRLF. This demonstrates a compatibility-framing boundary; it is not evidence that the spike has replaced Markdown/YAML framing with a Langium full-document grammar.

Representative AST results match current parser behavior:

- `1 + 2 * 3` -> `1 + (2 * 3)`.
- `2 ^ 3 ^ 2` -> `2 ^ (3 ^ 2)`.
- `1 < 2 and 3 >= 4` -> `(1 < 2) and (3 >= 4)`.
- `if true then 7 else 9` -> matching conditional-expression fields.
- Four statement source positions match the original document under both LF and CRLF.

The Typir-Langium 0.3.4 probe calls `createTypirLangiumServicesWithAdditionalServices`, registers typed AST inference rules, and exposes the result through an AMX compatibility-service adapter. It infers `Number`; assignability reports Number-to-Number true and Number-to-Boolean false. This exercises the latest typed-specifics/additional-services API and the Langium document lifecycle, not only README-level integration.

Probe result for both LF and CRLF: front matter title `S147 probe`; 2 narrative nodes; 4 AMX statements; TS fence retained; exact fence recognition, source-location parity, AST parity, arithmetic precedence, exponent associativity, comparison/logical precedence, Typir `Number` inference, and both assignability assertions all passed.

Limitations: the grammar covers representative numeric/boolean expressions and `let`, not the complete AMX grammar. Typir validation diagnostics, declaration lifecycle, full document framing as a Langium grammar, module linking, generated evaluator traversal, and editor capabilities were not implemented or qualified in this spike.

## Sprint Notes for Reuse

- The local-only grammar uses a precedence ladder: OR, AND, comparison, additive, multiplicative, then power; power recurses on its right operand. The grammar accepts a minimal `let name = expression` statement and number/boolean primaries. It is a feasibility fixture, not the S148 grammar.
- Full-document framing remains the existing OpenAMX `parseDocumentText` boundary. It separates YAML, narrative, ordinary fences, exact `amx`, and `ts`; only extracted AMX code is parsed by Langium in this probe.
- The tested Typir-Langium path is `createTypirLangiumServicesWithAdditionalServices`, `initializeLangiumTypirServices`, a `LangiumTypeSystemDefinition`, `LangiumDocumentFactory.fromString`, and `DocumentBuilder.build`. The custom `amxCompatibility` service demonstrates keeping inferred type names behind a facade.
- Root `.gitignore` now ignores directories named exactly `spike/`. The tracked plural `desktop-app/spikes/` history is intentionally not ignored or untracked; the S147 spike source and large pre-run snapshots remain only in the local worktree.

## Responsibility Matrix

| Responsibility | S148 architecture owner | Evidence / preserved constraint |
| --- | --- | --- |
| YAML front matter, Markdown narrative, exact AMX/TS fence framing | Retained OpenAMX domain logic | Current `parseFrontMatter` and `parseDocumentText` behavior is the compatibility boundary; the prototype passes framed AMX bodies to Langium. Preserve YAML semantics, ordinary Markdown, exact info strings, LF/CRLF, and original offsets. |
| AMX grammar and expression parser | Langium | Generated parser directly matched the representative AST/precedence cases. Grammar actions must preserve right-associative `^` and current operator precedence. |
| Public AST and parser entrypoints | Custom Langium service / compatibility facade | Keep `OpenAmxDocument`, `StatementNode`, `V02ExpressionNode`, `parseDocument`, and `parseDocumentText` shapes stable. Generated nodes remain internal. |
| Declaration indexing | Langium `IndexManager` plus custom Langium service | Candidate for cross-document names; retain AMX export visibility, source ordering, duplicate rules, and re-export semantics. Not exercised by the spike. |
| Scopes and cross-references | Custom Langium service using Langium scopes/linker | Encode AMX import/export and shadowing rules; do not let generic linking bypass the existing module resolver/security boundary. Not exercised. |
| Type inference and assignability | Typir-Langium plus AMX-specific rules | Latest API directly inferred a primitive expression and checked assignability. Map AMX `CheckedType`, measurement vectors, records/enums, nullable/list rules, and built-ins explicitly; broad parity remains untested. |
| Semantic validation and diagnostics | Custom Langium service plus retained AMX diagnostic policy | Preserve `AmxError`, codes/messages, file identity, and existing `ModuleCheckResult`/runtime-plan contracts. Typir validation registration was initialized, but AMX validation rules were not probed. |
| Source ranges and coordinate conversion | Custom Langium service | Langium ranges are block-relative; convert to original-document offsets and existing 1-based `SourceLocation`/UTF-16 columns, including front matter and CRLF. Current public AST has start locations, not end ranges. |
| Filesystem/module resolution and security | Retained OpenAMX domain logic | `moduleLoader` owns canonicalization, containment, symlink rejection, cycles, source-order traversal, and limits. Langium must consume approved in-memory module text, never replace this policy. |
| Evaluation, runtime values, I/O, rendering, transpilation | Retained OpenAMX domain logic over an internal Langium AST adapter | Langium/Typir do not execute AMX. Preserve `evaluateDocument`, runtime values, input/output rules, TypeScript bridge, rendering, serialization, and CLI behavior. |
| Formatting | Retained OpenAMX domain logic | `formatAmxDocument` formats only executable regions and preserves the rest of the document and line endings. |
| Existing VS Code diagnostics, completion, formatting, quick fixes, hover, definitions, symbols, references, rename | Langium LSP handlers plus custom Langium services/adapters | Current extension providers consume shared parser/checker facts; preserve existing provider behavior, source locations, revision freshness, and diagnostic identity. Not exercised in this spike. |
| Five new editor features: signature help, semantic tokens, inferred-type inlay hints, workspace symbols, AMX folding | Custom Langium LSP handlers using Langium/Typir services | Signature help needs AMX function scope/active-parameter logic; semantic tokens and folding must be AMX-only; inlay hints use Typir results; workspace symbols must stay inside the selected workspace/project. Not exercised. |
| Desktop editor integration | Retained OpenAMX RPC boundary | Keep the current typed RPC and CodeMirror transport, freshness/revision checks, and source offsets. Do not add a second desktop LSP transport. |
| Markdown/TypeScript host highlighting and folding | Retained host behavior | Preserve existing Markdown/TypeScript handling in VS Code and CodeMirror; AMX-only features must not capture those regions. |

## Compatibility-Facade Contract

- Keep public parser/checker/evaluator entrypoints and public AST/result shapes stable. The facade accepts complete source text and optional file identity, preserves current framing, and returns the existing `OpenAmxDocument` contract.
- Build internal Langium documents for framed executable regions and retain a private association from the public document to the Langium documents (for example, an internal `WeakMap` keyed by `OpenAmxDocument`). Do not add enumerable Langium fields to public AST objects or expose generated node types from public APIs.
- Keep `checkDocument`, `checkDocumentWithRuntimePlan`, `CheckedType`, `ModuleCheckContext`, `ModuleCheckResult`, and TypeScript runtime-plan contracts stable. Translate Typir results into existing AMX types/diagnostics; retain custom rules where Typir does not model AMX semantics.
- Let runtime visitors access internal Langium nodes through a private evaluator-facing adapter. Execution order, module loading/security, runtime values, I/O, and rendering remain OpenAMX-owned.
- Translate Langium/Typir diagnostics to existing `AmxError`/`AmxDiagnostic` codes, messages, file paths, and source positions. Map code-block-relative offsets back to the original document; preserve half-open editor ranges and UTF-16 columns.
- Keep desktop consumers behind the existing RPC DTOs and VS Code consumers behind the LSP. Both use the same language services but distinct transports.

## Verification Results

| Command | CWD | Result |
| --- | --- | --- |
| `bun --version` | Repository root | PASS: `1.4.5`. |
| `node --version` | Repository root | PASS inventory: `v24.13.1`; not Node 18. |
| `npm view ...` (three required latest metadata queries) | Repository root | PASS; raw JSON above. |
| `npm view langium versions --json`, `npm view langium-cli versions --json`, `npm view typir-langium versions --json` | Repository root | PASS; identified candidate 3.x/0.2.x lines before the latest-version direction. |
| Versioned metadata and `dependencies` queries for initial 3.x, requested 4.5.0, and final 4.4.2/4.4.1 candidates | Repository root | PASS; raw latest results and final selected ranges are recorded above. |
| `bun install` (initial 3.x candidate, requested latest pair, then aligned 4.4.x update) | Spike | PASS; final manifest pins Langium 4.4.2, CLI 4.4.1, and Typir-Langium 0.3.4. |
| `bun install --frozen-lockfile` | Spike | PASS for final lock: 33 installs across 59 packages, no changes. |
| `bun run generate` | Spike | PASS with Langium CLI 4.4.1 and Langium 4.4.2. |
| `bun run probe` | Spike | PASS for the aligned package set, LF and CRLF. |
| `bun run build:bun` | Spike | PASS: 463 modules, `dist/probe.bun.js` 1.45 MB. |
| `bun run build:node18` | Spike | PASS: CJS bundle targeted to Node 18, `dist/probe.cjs` about 1.4 MB. |
| `bun dist/probe.bun.js` | Spike | PASS; same LF/CRLF results as source probe on Langium 4.4.2 / Typir-Langium 0.3.4. |
| `node dist/probe.cjs` | Spike | BLOCKED / NOT RUN per handoff: host reports Node v24.13.1, not v18, and is also below Langium's allowed Node 24 floor of v24.15.0. No Node runtime was installed or substituted. The package now declares `^22.23.2 || ^24.15.0 || >=26`; supported-Node runtime behavior remains unverified. |
| `bun run src/preflight-generated-runtime.ts` | Spike | PASS: shared diagram generator output matched protected `src/renderer/diagramBrowserRuntime.ts`; root/desktop builds should not rewrite it. |
| `bun test` | Repository root | FAIL: 833 pass, 10 fail, 6,146 assertions, 843 tests across 57 files. Nine failures are documentation/example checks; the remaining desktop release-packaging test timed out after 5,000 ms. No retry or test edits. Full transcript: `spike/pre-run-artifacts/root-bun-test-run-01.txt`. |
| `bun run build` | Repository root | PASS, exit 0. |
| `bun run typecheck` | `desktop-app/` | PASS, exit 0; Hutch prepare completed and `vue-tsc --noEmit` reported no diagnostics. |
| `bun run build:web` | `desktop-app/` | PASS, exit 0; Vite 6.4.3 transformed 4,130 modules, entry 2,996.31 kB (937.58 kB gzip), 27 guide files staged, 18.0 MB job worker built, sharp runtime and four fonts copied. Existing >500 kB chunk warning remains. |
| `bun run compile` | `vscode-extension/` | PASS, exit 0; Node-targeted extension bundle compiled. |
| `git diff --check` | Repository root | PASS before package-alignment and planning-record edits; rerun after final edits. |

## First Failures and Repairs

All failures below are preserved in this evidence; no production fixes or test changes were made.

1. `bun run generate` in the spike initially failed with exit 2: `projectName` `openamx-s147` did not match Langium's JavaScript identifier pattern. Changed it to `openamxS147`; generation passed.
2. The next `bun run generate` failed with exit 2: eight expression rules (`Conditional`, `OrExpression`, `AndExpression`, `ComparisonExpression`, `AdditiveExpression`, `MultiplicativeExpression`, `PowerExpression`, `PrimaryExpression`) needed inferred AST types. Changed those rule headers from `returns Expression` to `infers Expression`; generation passed.
3. First `bun run probe` failed before parsing: `Export named 'EmptyFileSystem' not found` from `langium/node`. Imported the actual root export; rerun advanced.
4. The next probe failed because executable blocks do not have `contentSource` (that property belongs to TS blocks). Used the executable fence opener line plus one for the AMX content start; rerun advanced.
5. The next probe failed with `AST node has no document` from Typir's document cache. Switched from a raw parser result to `LangiumDocumentFactory.fromString` and `DocumentBuilder.build`; this exercised the real document lifecycle.
6. The next probe failed with `reflection.getAllTypes is not a function`; the generated reflection class had been passed instead of an instance. Passed an instance; the direct probe passed.
7. The first Node 18 CJS bundle build failed because top-level `await` is not supported in CJS. Wrapped the probe in `main()`; the same build command passed.
8. The unchanged root test suite's first run is the recorded FAIL above. It was not retried, and no unrelated test fixes were attempted.

## Output and Cache Preservation

- Before build baselines, copied root `dist/` (244 files, 2,204,485 bytes), `desktop-app/dist/` (76 files, 42,747,743 bytes), and `vscode-extension/dist/` (1 file, 10,533,047 bytes) to `spike/pre-run-artifacts/`. Relative-path and SHA-256 comparison reported 0 mismatches for all three snapshots before the builds. The original snapshots remain under the spike; desktop release `artifacts/` and desktop `build/` were not targeted.
- Before root tests, snapshotted `node_modules/.cache/openamx-transpiler-tests` (1,056 files, 2,305,203 bytes). After tests it contained 1,137 files: 81 test-created files, 0 changed/missing pre-existing files. No cleanup was run. The pre-test `openamx-output-tests` directory contained no files.
- `bun pm cache` reported `C:\Users\gamez\.bun\install\cache`; `npm config get cache` reported `C:\Users\gamez\AppData\Local\npm-cache`. After package work, recursive inventory reported 68,553 Bun cache files (1,356,718,036 bytes) and 28,119 npm cache files (2,866,984,922 bytes). No cache cleanup was performed. The cache baseline was captured after the required metadata queries, so metadata-query cache writes cannot be separated from the pre-query state.
- The existing Hutch directory was listed before the desktop commands (`dependencies.lock`, `devkit/`, `devkit.lock`, `locks/`), but its contents were not fingerprinted before `hutch electrobun prepare`; its exact byte-for-byte preservation is therefore unverified.
- The build snapshots and raw root-test transcript are retained within the approved spike output root. No Node 18 installation or cache cleanup occurred.

## Plan Corrections

The requested latest Langium 4.5.0 falls outside Typir-Langium 0.3.4's declared `~4.4.0` range, so the final spike selects Langium 4.4.2 and CLI 4.4.1. The isolated package Node range was raised to the packages' supported intersection. The V0.26 plan's VS Code Node 18 target remains unchanged and is not compatible with this candidate; the Architect must reconcile the production target before S148.

## S148 Recommendation

**BLOCKED; do not begin S148 migration yet.** The selected Langium 4.4.2 / CLI 4.4.1 / Typir-Langium 0.3.4 set is range-aligned and the direct Bun probe passes with one Langium copy. The spike package's Node engine now reflects the supported intersection, but the V0.26 plan and VS Code bundle target still specify Node 18. The host has no supported Node runtime for this candidate. A passing Bun probe and Node 18-targeted compile do not establish runtime support on Node 22.23.2 or later.

Architect/Product Owner decision required: update the V0.26 VS Code runtime/build target and acceptance boundary to the selected Node engine range, or choose another package line compatible with the existing Node 18 target. S148 remains gated until that plan change and direct supported-Node runtime evidence are available. Do not infer platform or release readiness.

## Product Owner Disposition

On 2026-12-14 the Product Owner stated: “This sprint is finished and can be closed.” Record S147 as **ACCEPTED/CLOSED WITH RECORDED RESIDUALS** at the evidence scope above. This closes the feasibility sprint only; the S148 production Node-target decision remains open and S148 remains blocked pending Architect/Product Owner direction. Preserve the root test failure, the unrun supported-Node runtime probe, and the Hutch-cache pre-inventory gap. No production migration, release, publication, deployment, distribution, or platform-certification authority follows from this disposition.
