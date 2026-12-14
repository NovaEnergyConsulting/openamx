# Sprint 152 Acceptance Criteria

Sprint 152 is complete when integrated V0.26 behavior and all editor
capabilities are classified using direct evidence, S151 gaps and inherited
failures remain honest, and the Builder submits a closeout recommendation for
separate Product Owner disposition. Acceptance does not authorize release.

## Runtime and Host Evidence

- The direct Node 22.23.2 probe runs the S151 `vscode-extension/dist/server.js`
  bundle and completes an LSP initialize/shutdown/exit exchange; record the
  exact runtime executable/version, server artifact hash, command, CWD, and
  raw result. If not available, mark BLOCKED and name the prerequisite; a
  Node22 compile, Bun execution, or Node24 VS Code host is not a substitute.
- VS Code 1.143.1 Extension Development Host runtime is recorded directly.
  No earliest historical VS Code runtime floor or non-Windows support is
  claimed without direct evidence.
- Desktop application host/runtime and direct manual test path are recorded.
  Product Owner-reported behavior is captured separately from Builder
  observations and automated outputs.

## Cross-Surface Runtime Parity

- Parser/checker/runtime/CLI behavior matches accepted contracts for existing
  examples and representative malformed documents, imports/re-exports,
  cycles, records/enums, functions, DateTime/Complex, dimensions/measurements,
  inputs/outputs, TypeScript blocks, and report/view/diagram paths.
- Public parser/checker/evaluator APIs, diagnostics/source locations,
  serialization, output formats, and `moduleLoader.ts` security/containment
  remain unchanged.
- Root runtime/build changes introduce no new failures relative to the S151
  baseline. The root suite's nine inherited documentation/example failures
  are preserved and classified separately.

## Editor Acceptance Matrix

Each row has a direct VS Code UI result and a direct desktop UI result, or an
honest BLOCKED/NOT RUN status with prerequisite and residual owner:

- Existing diagnostics, completion, formatting, quick fixes, hover,
  definition/navigation, document symbols/outline, references, and rename.
- Signature help for built-in/local/imported functions, active parameter,
  nested calls, and incomplete calls.
- Semantic tokens only within executable AMX regions; Markdown and TS
  highlighting/folding remain host-owned.
- Inlay hints for supported unannotated `let` declarations without
  redundant/guessed hints.
- Workspace symbols are bounded to the current workspace/project, respect
  open-buffer overlays and ignored/hidden/symlink/outside-root constraints,
  and disclose no private paths.
- AMX declaration/nested-block folding uses original source coordinates and
  does not claim narrative or `ts` ranges.
- Freshness, cancellation, project-generation/document-revision identity,
  and stale-response rejection in VS Code and desktop.
- Desktop feature parity is observed through existing CodeMirror and typed
  RPC, with no second LSP transport.

Direct LSP/RPC service probes do not count as visual UI acceptance. A broad
Product Owner report is separately recorded and does not upgrade individual
matrix rows.

## Automated Verification and Residual Disposition

- Existing root focused/full tests and build, desktop typecheck/test/UI/web
  build, and VS Code test/build commands run unchanged or each are explicitly
  marked FAIL/BLOCKED/NOT RUN with exact scope.
- Preserve root `bun test` 834/9. Preserve desktop `AMX3002` RPC failure and
  Windows UI server startup failure. Preserve both VS Code S151 results:
  31/1 EBUSY and the separate 32/0 run. No inherited failure is relabeled as
  pass or repaired under S152.
- Preserve S150's 23 missing VS Code host-cache entries and S151's full
  output/cache deltas, including 238 missing/261 added `.vscode-test` entries.
  Record S152 pre/post inventories and do not clean/restore any artifacts.
- The final matrix lists PASS/FAIL/BLOCKED/NOT RUN for every automated and
  manual row, with exact commands/CWDs, runtime versions, first failures and
  uncapped retry history, output/cache provenance, and residual owners.
- `git diff --check` passes. Builder submits a closeout recommendation;
  Product Owner disposition remains separate. No release/platform authority.