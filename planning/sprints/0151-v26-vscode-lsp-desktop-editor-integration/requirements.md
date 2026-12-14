# Sprint 151 Requirements: V0.26 VS Code LSP and Desktop Editor Integration

## Document Status

Architect-prepared Sprint 151 packet. S150 is ACCEPTED/CLOSED WITH RECORDED
RESIDUALS. This packet authorizes planning only; obtain separate exact
Product Owner authorization and Builder code-gate approval before production
edits, dependency installation, verification, network/cache activity, or
closeout. S152 integrated parity remains separate.

## Goal

Move VS Code language intelligence to a real Langium Language Server Protocol
(LSP) client/server path, preserve all existing editor behavior, and provide
the five confirmed new capabilities in both VS Code and desktop. Desktop
continues to consume the shared language services through its existing typed
RPC and CodeMirror surfaces; it does not gain a separate LSP transport.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md), as
  amended for the S147-S150 closeouts and S151 capability contracts.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md).
- [S149 Builder evidence](../0149-v26-langium-linking-typir-type-system/builder-evidence.md)
  is authoritative for the public language-service/checker contract and
  module/security boundaries.
- [S150 Builder evidence](../0150-v26-runtime-migration-core-consumer-cutover/builder-evidence.md)
  is authoritative for stable runtime entry points, the private runtime-model
  registry boundary, output/cache inventory/deltas, and current residuals.
- Supported host/package boundary: Langium 4.4.2, Typir-Langium 0.3.4,
  Node engine intersection `^22.23.2 || ^24.15.0 || >=26`, and directly
  tested VS Code `^1.143.1` with Extension Host Node 24.21.0. Do not claim
  an earlier historical VS Code runtime floor.
- Existing shared editor facts live under `src/editor/`; VS Code has custom
  providers under `vscode-extension/src/providers/`; desktop analysis is
  served through `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`, and CodeMirror in
  `desktop-app/src/mainview/CodeEditor.vue`.

## In Scope

- Run a real Langium LSP server for VS Code and integrate it through the
  maintained VS Code Language Client API. Bundle/package the client and
  server for the selected Node 22 / VS Code `^1.143.1` floor, preserving the
  existing extension activation, host test runner, CommonJS build, S148 ESM
  provider-test bundling, and S149 Typir declaration mappings. Qualify any
  new dependency for license, Node/VS Code support, and bundler compatibility.
- Replace the custom VS Code provider registration path with LSP handlers
  while preserving diagnostics, completion, formatting, quick fixes, hover,
  definition/navigation, document symbols/outline, references, and rename.
- Add signature help for built-in, local, and imported functions. Return
  correct signatures/parameter labels and track the active parameter across
  cursor movement, commas, nested calls, and incomplete calls.
- Add semantic tokens only for executable AMX code. Preserve host Markdown
  and TypeScript tokenization/highlighting and map all token ranges to
  original-document coordinates.
- Add inferred-type inlay hints only for unannotated `let` bindings where
  S149 provides a supported inferred type. Unsupported/ambiguous inference
  produces no invented hint or new diagnostic.
- Add workspace symbols limited to the current VS Code workspace folder(s)
  and current desktop project. Honor project/workspace containment, ignored
  and hidden paths, symlink policy, bounded file discovery, and current
  unsaved-buffer text. Never expose or resolve outside-root paths.
- Add folding for AMX declarations and nested AMX blocks. Keep host Markdown
  folding and Markdown/TypeScript behavior intact; do not return ranges that
  capture narrative or `ts` fences as AMX folds.
- Provide equivalent capabilities in desktop through shared `src/editor/`
  services and existing RPC/CodeMirror. Extend framework-neutral RPC DTOs and
  include document revision/project generation or equivalent request identity
  so stale responses are rejected.
- Preserve source coordinates (including LF/CRLF and multiple executable
  blocks), diagnostics/file identity, open-buffer freshness, cancellation,
  workspace/project boundaries, and desktop revision checks.
- Update VS Code extension documentation and desktop editor/help content.
  Verify all existing capabilities and the five new features with a
  documented manual acceptance matrix in both clients.
- Run existing automated suites unchanged. No test files may be added,
  modified, or removed.

## Out of Scope

- AMX syntax/runtime changes, parser/checker/evaluator contract changes,
  public exposure of Langium AST/Typir types, or changes to the S150 private
  runtime-model registry.
- A separate desktop LSP transport, workspace-wide file indexing outside the
  current project/workspace, external path disclosure, or changes to
  `moduleLoader.ts` filesystem/import security.
- New automated test files or edits to existing test files, fixtures, or
  assertions. New LSP behavior is covered by the manual matrix required by
  the V0.26 plan.
- Repairing unrelated root documentation/example failures, desktop V0.12
  RPC assertion, Windows desktop UI server startup, or VS Code EBUSY cleanup.
- S152 integrated parity closeout, release/version publication, deployment,
  distribution, certification, or broader platform claims.

## S150 Baseline and Residuals to Preserve

- Root `bun test`: 834 passing / 9 failing / 6,146 assertions. All nine
  failures match the inherited documentation/example group. Compare S151 to
  this baseline and identify any new regressions separately.
- Desktop `bun run test`: inherited V0.12 `AMX3002: Expected Number, got
  Status` RPC-contract failure after 9 guide/starter passes.
- Desktop `bun run test:ui`: fails before tests start because the configured
  Windows webServer command is not recognized. Do not alter the runner under
  this packet.
- VS Code `bun run test`: 31 passing / 1 failing due to the inherited Windows
  EBUSY temp-workspace cleanup assertion. Keep the 1.143.1 pinned runner and
  existing ESM provider-test bundling path unless a separately approved
  blocker amendment is unavoidable.
- Preserve S150's fresh inventory and output/cache deltas, including 23
  missing VS Code host-cache entries and other recorded changes. Do not
  clean, restore, or reclassify them.
- Preserve S148's earliest historical VS Code runtime-floor uncertainty;
  `^1.143.1` is the minimum directly tested host floor.

## Constraints

- Public/shared language services must not expose generated Langium node
  types or S150's private runtime metadata registry.
- VS Code server/client and desktop RPC share semantic services but keep
  their transport-specific adapters separate. Desktop request/result payloads
  remain serializable, bounded, and framework-neutral.
- Workspace symbols are project/workspace confined and bounded. Open-buffer
  overlays take precedence over disk text for open documents.
- Semantic tokens and folding must be AMX-only and must preserve Markdown/
  TypeScript host behavior. All editor ranges use original-document
  coordinates.
- No changes to test files. Preserve every first failure and retry; use the
  project's uncapped sprint retry policy without weakening assertions.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this packet.