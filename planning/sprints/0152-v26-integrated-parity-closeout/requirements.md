# Sprint 152 Requirements: V0.26 Integrated Parity and Closeout

## Document Status

Architect-prepared final V0.26 integration and closeout packet. S151 is
ACCEPTED/CLOSED WITH RECORDED RESIDUALS. This packet authorizes planning only;
obtain separate exact Product Owner authorization and Builder code-gate
approval before builds, tests, direct runtime probes, manual UAT, network/cache
activity, or closeout. No release, publication, deployment, distribution, or
platform-certification authority is granted.

## Goal

Establish integrated evidence that the S147-S151 Langium/Typir migration
preserves OpenAMX parser, checker, runtime, CLI, report, transpiler, and editor
contracts across root Bun, VS Code, and desktop. Complete the cross-surface
manual matrix, directly verify the Node 22 VS Code server bundle, reconcile
inherited residuals without rewriting history, and submit a V0.26 closeout
recommendation for separate Product Owner disposition.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md),
  including the S151 closeout amendment and final S152 sequence.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md).
- S148-S151 `builder-evidence.md` files are authoritative for exact package
  versions, API contracts, changed files, command histories, first failures,
  host evidence, and cache/output inventories. Do not rely on historical
  pending-status text when later closeout entries supersede it.
- Selected framework set: Langium 4.4.2, Langium CLI 4.4.1,
  Typir-Langium 0.3.4; Node engine intersection
  `^22.23.2 || ^24.15.0 || >=26`; minimum directly tested VS Code host
  `^1.143.1` with Extension Host Node 24.21.0; VS Code client
  `vscode-languageclient@12.0.0`.
- S151's server bundle is `vscode-extension/dist/server.js`, built for
  `node22`; the VS Code test runner remains pinned to 1.143.1. S151 did not
  execute the bundle directly on Node 22.23.2.

## In Scope

- Run unchanged root, desktop, and VS Code test/build/typecheck commands and
  classify every result against the S151 baseline. Preserve all raw first
  failures and uncapped retries; distinguish inherited failures from new
  regressions.
- Directly execute the S151 Node 22 CommonJS language-server bundle using
  Node 22.23.2 with an LSP initialize/shutdown handshake. Record the exact
  Node executable/version, server bundle hash, command/harness, protocol
  responses, exit state, and output. If Node 22.23.2 is not already available
  under approved scope, do not download/substitute a runtime; mark the check
  BLOCKED with its prerequisite.
- Complete direct manual application acceptance for existing and new VS Code
  language features, then complete the equivalent desktop CodeMirror
  acceptance through the actual supported application path. Keep these UI
  observations distinct from automated Extension Host tests, direct LSP
  protocol probes, desktop RPC probes, and Product Owner-reported checks.
- Verify parser/checker/runtime/CLI/report/formatter/transpiler compatibility
  against representative valid, malformed, imported, data-driven, and
  TypeScript-fence examples. Preserve full-document framing, diagnostics,
  source coordinates, serialization, module behavior, and error identity.
- Verify cross-surface parity for diagnostics, completion, formatting, quick
  fixes, hover, definition/navigation, document symbols/outline, references,
  rename, signature help, semantic tokens, inferred-type inlay hints,
  workspace symbols, and AMX folding.
- Verify open-buffer freshness, revision/cancellation/stale-response
  rejection, module overlays, workspace/project containment, ignored/hidden/
  symlink policy, bounded symbol discovery, and no outside-root path exposure.
- Preserve host Markdown folding and Markdown/TypeScript highlighting. Verify
  semantic tokens and folding cover only AMX regions and use original-source
  coordinates.
- Record a final per-row matrix with PASS, FAIL, BLOCKED, or NOT RUN, exact
  evidence, residual owners, and a closeout recommendation. Update S152 state,
  decisions, and questions only as evidence/disposition requires.

## Out of Scope

- New product features, AMX syntax/runtime changes, framework/package changes,
  editor redesign, or repairs to inherited failures.
- Any test-file addition, modification, removal, or assertion weakening.
- Changing the supported Node/VS Code floor, the desktop RPC transport,
  module-loader security, S150 private runtime model, or public parser/checker/
  evaluator API contracts.
- Cleaning/restoring outputs, caches, test directories, or host state from
  S150/S151. No release/version publication, deployment, distribution,
  certification, or claims beyond directly verified hosts.
- Changing `planning/STATUS.json` or rewriting earlier sprint evidence.

## S151 Baseline and Residuals to Preserve

- Root `bun test`: 834 passing / 9 failing / 6,146 assertions across 843 tests
  and 57 files; the nine failures are the inherited documentation/example
  group. Root build and the focused 182/0 editor/parser/module suite pass.
- Desktop `bun run test`: inherited V0.12 RPC assertion
  `AMX3002: Expected Number, got Status` after 9 guide/starter passes.
- Desktop `bun run test:ui`: fails before tests start because the configured
  Windows webServer command is not recognized. This is not evidence that
  desktop editor features fail or pass.
- VS Code `bun run test`: one run 31 passing / 1 failing at the intermittent
  inherited Windows EBUSY cleanup assertion; a separate run passed 32/0.
  Preserve both; do not repair, suppress, or reclassify the EBUSY result.
- S151 direct LSP and desktop RPC/service probes passed at protocol/service
  scope. They do not prove visual UI behavior. The new-feature VS Code and
  desktop UI matrix is NOT RUN/BLOCKED as recorded in S151 evidence.
- S151 did not run `vscode-extension/dist/server.js` directly under Node
  22.23.2. The node22 esbuild target and VS Code host Node 24.21.0 do not
  satisfy that missing evidence row.
- Preserve S150's 23 missing host-cache entries and S151's full output/cache
  deltas, including 238 missing and 261 added `.vscode-test` entries. No
  cleanup/restoration is authorized.
- The Product Owner's broad report that CLI/Desktop/VS Code builds work and
  desktop functionality appears correct is retained separately; it is not a
  substitute for command transcripts, host versions, or row-specific manual
  evidence.

## Constraints

- Use only exact Product Owner authorization for direct runtime, app startup,
  test/build, or manual UAT actions. Establish S152 pre-run output/cache
  inventory and preserve all prior artifacts.
- Do not add/change tests. Manual UI evidence must record client, host/runtime,
  workspace/project, document state, exact action, observed result, and any
  screenshot/transcript path.
- Keep application evidence classes separate: automated tests/builds, direct
  LSP protocol handshake, desktop RPC probes, visual UI acceptance, and
  Product Owner-reported behavior.
- Do not infer platform support, release readiness, or earliest VS Code
  compatibility from Windows-only evidence or a compile target.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this packet.