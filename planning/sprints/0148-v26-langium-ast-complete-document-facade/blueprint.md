# Sprint 148 Blueprint: V0.26 Langium AST and Complete-Document Compatibility Facade

## Approach

1. Obtain separate exact Product Owner authorization for the production
   file-by-file plan, package installation, supported-runtime probes, build
   outputs, network/cache scope, retries, and preservation boundaries. Record
   branch/commit, worktree state, host/architecture, Node/Bun versions, and
   existing generated outputs/caches before any write-capable operation.
2. **Runtime entry gate, before production changes:** prepare/reuse an
   isolated pinned candidate probe under this sprint's `spike/`, using
   Langium 4.4.2, CLI 4.4.1, and Typir-Langium 0.3.4. Run it on Node
   22.23.2 and record `node --version`, package engines, command/output, and
   result. Verify from authoritative VS Code release/runtime evidence that
   the intended minimum Extension Host satisfies
   `^22.23.2 || ^24.15.0 || >=26`. Keep the existing extension test harness
   unchanged; it is pinned to VS Code 1.143.1. If direct Node or host evidence
   is unavailable or incompatible, stop before changing production
   manifests/source and report BLOCKED.
3. Inventory the current outer-document parser, statement/expression AST,
   diagnostics/recovery, source locations, public exports, and consumers. Use
   S147's responsibility matrix and compatibility-facade contract as the
   agreed design; inspect current code where implementation details differ.
4. Add Langium 4.4.2 / Typir-Langium 0.3.4 runtime dependencies and CLI 4.4.1
   development tooling at the shared root, with one resolved Langium copy.
   Do not add a duplicate framework dependency to desktop or the VS Code
   extension unless a demonstrated package boundary requires a separately
   approved amendment.
5. Add the Langium grammar/module/configuration and generated AST/parser for
   executable AMX blocks under `src/language/`. Generated files must follow
   repository generation conventions and be deterministic. Do not move YAML,
   Markdown, or exact fence recognition into Langium: reuse the existing
   OpenAMX framing behavior, create Langium documents for framed executable
   AMX blocks, and keep `ts` blocks opaque to the AMX parser.
6. Route `parseDocument` / `parseDocumentText` through the new document
   factory and adapt internal Langium nodes to the existing public AST. Keep
   `src/ast/types.ts` public shapes stable. Preserve source order, error codes
   and messages, tolerant recovery behavior, file identity, LF/CRLF, and
   original-document coordinates across multiple AMX blocks.
7. Leave type checking/linking and evaluation on their current implementations
   in this sprint. Preserve checker/evaluator public entry points and results;
   S149 owns Langium linking/Typir type-system migration, S150 owns evaluator
   traversal.
8. Change the VS Code esbuild target from Node 18 to Node 22 only after the
   runtime gate. Set `engines.vscode` to the earliest version whose actual
   Extension Host Node version satisfies the chosen engine range, using
   official version evidence. Do not edit the existing test runner or any
   test file. Keep desktop on its existing RPC transport and verify its
   unchanged Bun worker/web paths.
9. Run authorized existing root, desktop, and VS Code checks unchanged. Compare
   the root suite with S147's 833-pass/10-fail baseline without rewriting
   tests or fixing unrelated failures. Preserve raw first failures/retries,
   exact commands/CWDs, runtime versions, output provenance, and per-surface
   PASS/FAIL/BLOCKED/NOT RUN in `builder-evidence.md`.

## Files and Artifacts

- Production ownership, after the entry gate: root `package.json` and
  `bun.lock`; `langium-config.json`; `src/language/**`; narrowly scoped
  `src/parser/**` adapters; and `src/index.ts` only if public exports require
  an adapter. Keep public AST declarations in `src/ast/types.ts` compatible.
- Runtime contract surfaces: `vscode-extension/esbuild.mjs` and
  `vscode-extension/package.json` only for the evidence-based Node 22 target
  and minimum VS Code engine floor. Do not edit `vscode-extension/src/test/`
  or add/change tests.
- Generated parser/AST output must remain within `src/language/` and be
  reproducible with the documented generator command.
- Isolated runtime proof and disposable generated outputs belong under this
  sprint's `spike/`. Durable command/output summaries and all raw first
  failures/retries belong in this sprint's `builder-evidence.md`.
- Desktop application source, desktop package manifests/lockfiles, runtime,
  typechecker, evaluator, renderer, formatter, transpiler, examples, docs, and
  test files are not owned unless an explicit scope amendment is approved.

## Dependencies and Boundaries

- S147 package/API findings and the 2026-12-14 Product Owner runtime decision
  are accepted inputs. Node 22.23.2 direct runtime proof and compatible
  minimum VS Code Extension Host evidence are hard entry gates.
- S148 owns parser/AST compatibility only. S149 owns indexing, scopes,
  linking, validation, and Typir's AMX type system; S150 owns evaluator
  traversal; S151 owns VS Code LSP/editor integration and desktop RPC service
  adoption; S152 owns integrated parity.
- The current root suite baseline is 833 passing / 10 failing. Treat its
  failures as inherited until direct evidence demonstrates a new regression;
  do not suppress, modify, or retry by weakening tests.
- Preserve S146's graph decision and all recorded residuals. No release,
  deployment, distribution, certification, or platform-wide claim follows.

## Stop Conditions

- Stop before production dependency/source changes if Node 22.23.2 direct
  runtime execution fails or cannot be run, or if the minimum supported VS
  Code host cannot be shown to meet the package engine range.
- Stop and seek a new Product Owner decision if compatibility requires
  changing AMX semantics, public APIs/AST contracts, test files, the selected
  package line, or the S147 service boundaries.
- Stop on writes outside approved roots, unexpected network/cache activity,
  protected-output changes, unexplained generated changes, or any release
  activity. Preserve user changes and all first-failure evidence.