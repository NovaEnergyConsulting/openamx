# Sprint 151 Blueprint: V0.26 VS Code LSP and Desktop Editor Integration

## Approach

1. Obtain separate exact Product Owner authorization and Builder code-gate
   approval. Record baseline branch/commit, worktree status, host/runtime,
   package/cache state, existing output inventory, exact owned files,
   commands, network policy, and preservation boundaries before any
   write-capable operation. Preserve S150 output/cache deltas, especially the
   23 missing VS Code host-cache entries.
2. Read S149 and S150 Builder evidence, the public service contracts, and
   current VS Code custom providers, shared `src/editor/` services, desktop
   RPC, and CodeMirror integration. Do not import S150's private runtime
   context or generated AST types in either editor transport.
3. Implement a VS Code Language Client and Langium LSP server using the
   official client/server APIs. Qualify/pin any added package versions and
   licenses. Bundle the server as a Node 22 CommonJS entry and launch it using
   the supported Extension Host runtime. Preserve the existing extension
   CommonJS entry, `engines.vscode: ^1.143.1`, pinned 1.143.1 host, S148 ESM
   provider-test bundle, and S149 test declaration mappings.
4. Register LSP handlers for the existing capabilities: diagnostics,
   completion, formatting, quick fixes, hover, definition/navigation,
   document symbols, references, and rename. Reuse shared services and
   established AMX diagnostics; preserve cancellation, unsaved-buffer
   freshness, imported-module overlays, and original-source ranges.
5. Add the five new handlers:
   - Signature help for built-in/local/imported functions with parameter
     labels and cursor-sensitive active parameter.
   - Semantic tokens for executable AMX regions only.
   - Inlay hints for unannotated `let` bindings only when a supported S149
     inference result exists.
   - Workspace symbols limited to the current VS Code workspace folder(s),
     using bounded discovery and no outside-root results.
   - Folding ranges for AMX declarations/nested AMX blocks only, leaving
     Markdown and TypeScript folding to the host.
6. Preserve the public/shared API boundary. Add framework-neutral service
   methods in `src/editor/` where both clients need the same results. Translate
   to LSP protocol types only in the VS Code server adapter; do not make
   `DesktopRPCSchema` depend on Langium or LSP protocol packages.
7. Extend desktop's existing `analyzeBuffer`/`TextAnalysis` payload with
   bounded signature-help, semantic-token, inlay-hint, and folding facts.
   Add a narrowly typed workspace-symbol RPC request/response scoped to the
   current `projectGeneration` and query. Include source revision/request
   identity; reject stale replies. Keep CodeMirror on its existing RPC path
   and add equivalent context help, decorations, inlay UI, workspace symbol
   search, and folding behavior without a second LSP transport.
8. Use existing active project/workspace roots and open-buffer overlays for
   symbol discovery. Respect hidden/ignored paths, symlink and containment
   policy, established inventory bounds, cancellation, and response caps.
   Do not expose absolute/private/outside-root paths in labels or diagnostics.
9. Update [vscode-extension/README.md] and desktop Help Center content for
   the capabilities and their discoverability. Do not change language specs
   or numbered AMX examples because syntax/runtime behavior is unchanged.
10. Run existing root, desktop, and VS Code suites/builds unchanged. Desktop
    `test:ui` is expected to retain the Windows webServer startup residual;
    record whether the suite reaches tests. Preserve the root 834/9 baseline,
    desktop `AMX3002`, and VS Code 31/1 EBUSY failure. Do not add/modify test
    files; complete the documented manual acceptance matrix in both clients.
11. Record every matrix row as PASS, FAIL, BLOCKED, or NOT RUN with host,
    runtime, command, viewport/workspace setup, results, exact first failures
    and uncapped retry history in `builder-evidence.md`. Update planning
    state/decisions/questions for S151 only. Leave `planning/STATUS.json` and
    prior sprint evidence unchanged.

## Files and Artifacts

- Shared editor services: `src/editor/**` and narrowly scoped public
  adapters in `src/language/**` or `src/parser/**`. Do not export generated
  Langium nodes or private Typir/runtime types.
- VS Code client/server: `vscode-extension/src/extension.ts`,
  `vscode-extension/src/providers/**` (replace or narrow custom registration),
  new server/client entry points under `vscode-extension/src/`,
  `vscode-extension/esbuild.mjs` and any focused server-bundle script,
  `vscode-extension/package.json`, and `vscode-extension/bun.lock` only for
  qualified LSP client/server dependencies and build targets.
- Desktop adapter/UI: `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/mainview/CodeEditor.vue`, and narrowly required desktop
  editor/service wiring. Keep root/shared service contracts serializable.
- User guidance: `vscode-extension/README.md` and
  `desktop-app/src/mainview/components/help-content.json`.
- Do not edit any file under `tests/`, `desktop-app/tests/`, or
  `vscode-extension/src/test/`; do not change `moduleLoader.ts` security,
  evaluator/runtime semantics, desktop LSP transport, package/runtime floor,
  or S150 private model registry.
- Builder writes `builder-evidence.md` with the exact implementation file
  list, dependency/license/runtime evidence, existing/new capability matrix,
  manual acceptance matrix, all automated outcomes, residuals, and S152 entry
  recommendations.

## Manual Acceptance Matrix

Record direct interaction results separately for VS Code and desktop. Use the
same representative documents/workspace fixtures where practical; capture
the actual host, runtime, project/workspace root, and revisions. Mark each row
PASS, FAIL, BLOCKED, or NOT RUN in Builder evidence.

| Capability | Acceptance probe |
| --- | --- |
| Existing diagnostics | Valid, malformed, type-invalid, and imported documents show stable AMX codes/messages, file identity, and original line/column. |
| Existing completion | Complete and incomplete AMX buffers produce context-correct completions; `ts`, Markdown, and ordinary fences do not receive AMX completion. |
| Existing formatting/quick fixes | Format executable blocks without changing YAML/Markdown/TS; quick fixes apply only while the source/diagnostic revision remains current. |
| Existing hover/definition/symbols | Hover and navigation resolve local/imported declarations; outline/document symbols preserve nesting and source ranges. |
| Existing references/rename | References and rename cover reachable modules with unsaved open-buffer text and reject unsafe/conflicting names. |
| Signature help | Built-in, local, and imported function signatures; active parameter updates at commas and nested calls, including incomplete calls. |
| Semantic tokens | AMX keywords/types/references/literals receive correct tokens only inside exact AMX fences; Markdown and `ts` tokenization remains host-owned. |
| Inlay hints | Unannotated `let` bindings show supported inferred types; annotated declarations and unsupported/ambiguous inference show no redundant/guessed hint. |
| Workspace symbols | Search returns declarations in the current VS Code workspace folder(s) or desktop project only; open unsaved buffers win; no hidden/outside-root paths leak. |
| Folding | AMX declaration and nested-block folds use original coordinates and do not claim Markdown narrative or `ts` fence folds. |
| Freshness/cancellation | Change document/project during a request; stale response is ignored and cancellation does not publish outdated diagnostics, symbols, or edits. |
| Desktop RPC parity | Each existing/new capability works through the current RPC with revision/project-generation checks and framework-neutral DTOs; no LSP transport is added. |

## Dependencies and Boundaries

- S149 public language/checker/editor service contracts and S150 public
  runtime entry points are accepted inputs. S150's private runtime-model
  registry, generated AST accessors, and Typir internals are not S151 APIs.
- S151 owns VS Code LSP/client integration, shared editor service adapters,
  desktop RPC/CodeMirror parity, and relevant editor/help docs. S152 owns
  integrated parity/closeout.
- Use the directly tested VS Code `^1.143.1` floor and Node 22 target. The
  earliest historical Extension Host runtime floor is unproven; do not lower
  or broaden claims.
- Keep `moduleLoader.ts` as the filesystem/security authority. Workspace
  symbols and import analysis stay inside the current project/workspace and
  current bounds.
- Preserve S150's root 834/9 result, desktop RPC/UI failures, VS Code 31/1
  EBUSY result, and recorded output/cache deltas. Do not clean/restore them.
- No release, deployment, distribution, certification, or platform-wide
  claim follows from this sprint.

## Stop Conditions

- Stop if Langium/LSP client packaging requires changing the supported Node/
  VS Code floor, breaking the approved CommonJS test bundle, exposing private
  framework types over RPC, or introducing a desktop LSP transport.
- Stop on outside-root symbol exposure, host Markdown/TypeScript behavior
  changes, stale document results, source-coordinate regressions, or any
  change to AMX runtime semantics.
- Stop if any test-file edit is required, a residual repair becomes necessary,
  or unapproved network/cache/output changes occur. Request a narrow scope
  amendment rather than broadening S151.
- Preserve all first failures and uncapped retries; do not mask inherited
  failures. No release/platform certification follows.