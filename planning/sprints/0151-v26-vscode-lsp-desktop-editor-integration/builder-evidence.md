# Sprint 151 Builder Evidence: VS Code LSP and Desktop Editor Integration

**Status: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-12-14, the
Product Owner stated: “This sprint is accepted and can be closed.” The Product
Owner reports that the CLI, desktop app, and VS Code extension build correctly
and that desktop functionality appears correct. This user-reported
verification is recorded separately from direct probe evidence and raw
automated results. No release or platform-readiness claim is made.

## Authority and Baseline

- The Product Owner approved the implementation scope, verification commands,
  Windows/VS Code host, manual setup, output/cache/network boundaries, and the
  sprint packet's uncapped retry policy. The exact
  `vscode-languageclient@12.0.0` dependency was separately approved before
  package changes or installation.
- Starting branch/commit: `feat/create-V0.26` at
  `e49389f3ac5da5ebcbcb4f694bfb79bb972186ba`. Initial tracked worktree was
  clean. Windows x64; Bun `1.4.5`; PATH Node `v24.13.1`. The pinned VS Code
  `1.143.1` Extension Development Host reported Node `24.21.0`.
- S151 pre-run inventory: 7,426 files / 1,979,319,263 bytes across the same
  ten output/cache roots as S150. This matches S150's post-run inventory. The
  prior S150 comparison's 23 missing VS Code host-cache entries were already
  absent at S151 start and were not restored.
- No test file was added, edited, removed, or weakened. `planning/STATUS.json`
  is unchanged. The temporary direct-probe scripts and fixture projects were
  outside the repository and removed after execution.

## Changed Files

- Shared services: `src/editor/folding.ts`, `src/editor/inlayHints.ts`,
  `src/editor/signatureHelp.ts`, `src/editor/workspaceSymbols.ts`.
- VS Code: `vscode-extension/src/extension.ts`,
  `vscode-extension/src/lsp/client.ts`,
  `vscode-extension/src/lsp/server.ts`, `vscode-extension/esbuild.mjs`,
  `vscode-extension/package.json`, `vscode-extension/bun.lock`, and
  `vscode-extension/README.md`.
- Desktop: `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/mainview/App.vue`,
  `desktop-app/src/mainview/CodeEditor.vue`, and
  `desktop-app/src/mainview/components/help-content.json`.
- Planning/evidence: this file, S151 entries in
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`; output/cache inventories and delta files
  under this sprint's `artifacts/` directory.

`vscode-extension/tsconfig.test.json`, `esbuild-tests.mjs`, the pinned host
runner, all test files, AMX syntax/runtime, public parser/checker/evaluator
APIs, `moduleLoader.ts`, S150's private runtime registry, and
`planning/STATUS.json` are unchanged.

## Implementation

- Shared inference hints use only public `CheckedType` binding results and
  source-located, unannotated executable `let` declarations. Shared signature
  help covers built-in, local, and imported functions and tracks nested and
  incomplete calls. Folding facts originate only in parsed AMX block nodes.
  Workspace symbol facts accept caller-admitted files and cap results at 500.
- VS Code now activates a maintained Language Client and a separate Node 22
  CommonJS server bundle. The server uses the existing complete-document
  parser/editor services behind LSP handlers; generated Langium/Typir nodes
  and S150's private registry are not exposed. The handlers cover diagnostics,
  completion, formatting, quick fixes, hover, definition, document symbols,
  references, rename, signature help, semantic tokens, inlay hints, workspace
  symbols, and folding.
- VS Code workspace-symbol discovery is limited to the initialized workspace
  folders, skips hidden/ignored/symlinked paths, uses open-buffer text, yields
  for cancellation, and caps discovery at 2,000 files / 5,000 directories,
  2,000,000 characters and 8 MB per file, and 64 MB aggregate input. Results
  are capped at 500.
- Desktop remains on its existing typed RPC and CodeMirror path. The new
  project-symbol request carries query, `projectGeneration`, and `requestId`;
  replies are checked against both identities. Project file discovery reuses
  the bounded project inventory and current tab overlays, with the same
  per-file/aggregate byte limits. CodeMirror renders the shared hints,
  signature state, fold ranges, and project-symbol search without another
  transport.
- Markdown and TypeScript remain host-owned. No S150 private runtime context,
  generated language types, or module-loader security changes were used.

## Dependencies and Runtime

- Added exact runtime dependency `vscode-languageclient@12.0.0`, license MIT;
  its registry metadata declares `engines.vscode: ^1.91.0`, compatible with
  the selected `^1.143.1` floor. Its Node 22 target is bundled as CommonJS.
- Reused the existing root Langium stack: Langium `4.4.2` (MIT), resolved
  `vscode-languageserver@10.1.2` (MIT), and
  `vscode-languageserver-protocol@3.18.4` (MIT). No direct server package or
  additional Langium/Typir copy was added to the extension.
- The VS Code server/client bundles compiled for `node22`. The pinned
  Extension Development Host directly ran the LSP path on VS Code `1.143.1`
  / Node `24.21.0`. PATH Node `24.13.1` is outside Langium's selected engine
  intersection, and no direct run of this server bundle on Node `22.23.2` was
  available. Do not claim that runtime qualification from the compile alone.

## Automated Verification

| Command and CWD | Result |
| --- | --- |
| Repository root: `bun test tests/editor.test.ts tests/parser.test.ts tests/modules.test.ts tests/functionBodyTypeChecking.test.ts` | PASS, 182 tests / 0 failures / 1,078 expectations. |
| Repository root: `bun test` | FAIL at S150 baseline, 834 pass / 9 fail / 6,146 expectations; 843 tests across 57 files. The nine failures are the inherited documentation/example group. |
| Repository root: `bun run build` | PASS, diagram generation and TypeScript compilation. |
| `vscode-extension/`: `bun install` | PASS; approved client resolved, 7 packages added on the first install. Final install checked 394 installs across 406 packages with no changes. |
| `vscode-extension/`: `bun install --frozen-lockfile` | PASS; 394 installs checked, no changes. |
| `vscode-extension/`: `bun run test` (final run) | FAIL, 31 pass / 1 fail; pinned VS Code `1.143.1` / Extension Host Node `24.21.0`; inherited Windows `EBUSY` temp-workspace cleanup. A separate run during this session passed 32/0, showing the cleanup failure is intermittent; no cleanup assertion or cache was changed. |
| `desktop-app/`: `bun run typecheck` | PASS; `hutch electrobun prepare` and `vue-tsc --noEmit`. |
| `desktop-app/`: `bun run test` | FAIL at inherited V0.12 RPC assertion `AMX3002: Expected Number, got Status`; 9 guide/starter tests pass before the failure. |
| `desktop-app/`: `bun run test:ui` | FAIL before test execution: Windows reports `'.' is not recognized as an internal or external command` for the configured web server. |
| `desktop-app/`: `bun run build:web` | PASS; Vite transformed 4,130 modules, staged 27 guide files. Existing >500 kB chunk warning retained. |
| Repository root: `git diff --check` | PASS; no whitespace errors. Git reports the existing Bun lockfile LF-to-CRLF working-copy warning. |

### First Failures and Retries

- First extension run after adding the approved client: `compile` passed, then
  `compile-tests` reported `TS2307` for
  `vscode-languageclient/node` and `vscode-languageserver/node` under the
  unchanged legacy `moduleResolution: Node` test compiler. The LSP entrypoints
  now use statically bundled CommonJS `require()` with narrow local structural
  types, preserving `tsconfig.test.json` and the S149 Typir mappings. The next
  run exposed `TS2554` in the local client constructor shape; it was corrected
  to the four-argument public overload. The same command then reached the host
  and returned the inherited 31/1 EBUSY result.
- While existing custom providers and advertised LSP handlers coexisted, the
  first host run reported 29 pass / 3 fail: duplicate V0.13 completion labels
  plus two Windows EBUSY cleanup failures. The interim server negotiation was
  reduced to sync-only; the unchanged suite returned to 31/1. The final
  cutover replaced custom registration and enabled LSP capabilities together.
- The first full-capability cutover run closed the connection during
  activation because workspace-folder change access was registered before
  client initialization. The listener now uses the raw standard
  `workspace/didChangeWorkspaceFolders` notification, with notification
  support advertised only after the server handler exists. The following
  Extension Host run reached all tests and returned 31/1.
- One manual direct-protocol attempt omitted `--stdio`, and Langium's server
  bootstrap correctly rejected the missing input stream. The probe was
  corrected to use the required transport argument; no product code change
  was needed.
- Preserve the final EBUSY failure and the separate 32/0 run as observed.
  No inherited residual was repaired, no test assertion was weakened, and no
  retry was made to force a green EBUSY result.

## Direct Protocol and RPC Probes

These are direct service/protocol observations, not visual acceptance of the
editor UI.

- VS Code LSP server, launched from the Node 22 CommonJS bundle under Bun
  `1.4.5` with `--stdio`, in a temporary workspace containing local and
  imported functions, a type, a hidden folder, and an outside-root decoy:
  built-in `format`, local `add`, and imported `multiply` signatures returned
  the expected labels and active parameter 1; semantic tokens returned 32
  entries; four inferred hints were returned; one fold range was returned;
  the imported workspace symbol was found; hidden and outside-root symbols
  were excluded. PASS at server protocol scope. This does not substitute for
  the pinned Extension Host's direct visual acceptance of the new UI.
- Desktop RPC service, Bun `1.4.5`, isolated temporary project with autosave
  disabled and an unsaved AMX overlay: signature help active parameter 1,
  two inferred hints, one fold range, unsaved workspace symbol precedence,
  echoed request/project identity, hidden/outside-root exclusion, and stale
  project-generation rejection all passed. PASS at RPC/service scope; the
  CodeMirror presentation was not directly observed.

## Product Owner Closeout

- **Disposition:** ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-12-14.
- **User-reported verification:** “I've verified that the CLI, the Desktop
  App and the VSCode extension all build correctly. I also checked the Desktop
  App and all functionality seems to be correct.” No command transcripts,
  host/runtime versions, or row-specific Desktop observations accompanied the
  disposition. Treat this as Product Owner acceptance, not as a replacement
  for the recorded command outputs or a claim that the Builder directly
  observed each UI row.
- **Residual evidence preserved:** Full root suite remains 834/9 at the S150
  baseline; desktop tests retain `AMX3002: Expected Number, got Status` and
  the Windows UI startup failure; final VS Code suite is 31/1 at inherited
  EBUSY with a separate 32/0 run. Direct Node 22.23.2 execution and earliest
  historical VS Code runtime compatibility are not proven. The manual matrix
  retains its original NOT RUN/BLOCKED statuses; the user's broad Desktop
  verification is recorded separately.
- No test files or `planning/STATUS.json` were changed. S150's 23 missing
  host-cache entries and all S151 output/cache deltas remain untouched and
  recorded. No S152, release, or platform-certification work was performed.

## Manual Acceptance Matrix

The host suite exercises existing VS Code providers through the Extension
Development Host, and the protocol/RPC probes above exercise the new data
paths. The following matrix records direct editor interaction separately;
no interactive VS Code/desktop UI driver was available in this session.

| Capability | VS Code UI | Desktop CodeMirror UI | Direct evidence / gap |
| --- | --- | --- | --- |
| Existing diagnostics | NOT RUN | NOT RUN | VS Code host suite assertions pass except EBUSY; desktop automated RPC suite stops at inherited AMX3002. |
| Existing completion | NOT RUN | NOT RUN | VS Code host suite passes completion scenarios; no direct desktop UI acceptance. |
| Formatting and quick fixes | NOT RUN | NOT RUN | VS Code host suite passes; desktop UI runner cannot start on Windows. |
| Hover, definition, outline, references, rename | NOT RUN | NOT RUN | VS Code host suite passes these existing behaviors; no direct CodeMirror UI observation. |
| Signature help | BLOCKED | BLOCKED | Direct LSP and RPC probes pass built-in/local/imported labels and active-parameter tracking; visual placement was not observed. |
| AMX-only semantic tokens | BLOCKED | BLOCKED | LSP returned AMX semantic tokens and desktop returned shared AMX highlight facts; cross-fence visual behavior was not manually observed. |
| Inferred-type hints | BLOCKED | BLOCKED | LSP/RPC probes returned supported hints; visual placement was not observed. |
| Workspace symbols | BLOCKED | BLOCKED | LSP and RPC probes found contained declarations, preferred the open overlay, and excluded hidden/outside-root files; search UI was not manually operated. |
| AMX folding | BLOCKED | BLOCKED | LSP/RPC probes returned original-source fold ranges; fold-gutter interaction was not manually observed. |
| Freshness and cancellation | NOT RUN | BLOCKED | Desktop RPC rejects mismatched project generation and UI code discards stale request IDs; no delayed-response or cancellation interaction was exercised. |
| Desktop RPC parity | NOT RUN | BLOCKED | New framework-neutral DTOs and service methods passed direct probes; full CodeMirror parity remains unobserved. |

## Output, Cache, and Network Inventory

- Pre-run: 7,426 files / 1,979,319,263 bytes. Post-run: 7,553 files /
  1,981,141,115 bytes.
- Delta: 367 added, 20 content-changed, 407 metadata-only, 240 missing, and
  6,759 unchanged. The `.vscode-test` root accounts for 261 added and 238
  missing entries, principally old timestamped host logs rotated by the
  authorized test run. `desktop-app/dist` had two removed and two added files.
  All file-level hashes/statuses are in `artifacts/output-cache-delta.csv`;
  pre/post inventories are retained beside it.
- No output or cache was cleaned or restored. The S150 23 missing cache
  entries remain preserved as the S151 starting baseline. Package registry
  access was limited to the approved client and exact package metadata;
  the authorized Bun install updated the extension lock and local dependency
  cache.

## Plan Corrections and Residuals

- The plan's functional boundaries held. The unchanged legacy TypeScript test
  compiler could not resolve the new conditional-export subpaths, so the
  client/server entrypoints use local structural types around statically
  bundled `require()` calls rather than changing test configuration or tests.
- Custom providers and LSP handlers cannot be active simultaneously for the
  same capabilities; the observed duplicate completion failure confirms the
  cutover must replace registrations atomically.
- The LSP workspace-folder feature API must be accessed only after capability
  initialization. The server uses the raw protocol notification with the
  declared capability instead.
- No product-semantic decision, syntax/runtime change, module-loader change,
  or residual repair was needed. Direct visual matrix rows and Node 22.23.2
  bundle execution remain verification gaps. S152 and release work remain
  separate.