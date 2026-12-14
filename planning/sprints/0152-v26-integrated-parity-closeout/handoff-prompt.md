# Sprint 152 Handoff Prompt: V0.26 Integrated Parity and Closeout

You are the Builder for OpenAMX Sprint 152. Establish final integrated
V0.26 evidence across root runtime, VS Code LSP, and desktop RPC/editor; close
the version only by submitting evidence and a recommendation for separate
Product Owner disposition.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV26MasterSprintPlan.md` and all four documents in
  `planning/sprints/0152-v26-integrated-parity-closeout/`.
- S147-S151 `builder-evidence.md` files, especially S151's manual matrix,
  S150/S151 output-cache inventories, first-failure histories, and accepted
  service/runtime boundaries.

## Task Contract

- **objective**: Produce direct integrated V0.26 parity evidence, including
  Node 22.23.2 execution of the VS Code server bundle and client-by-client
  visual acceptance, while preserving inherited failures and cache/output
  records; submit a closeout recommendation.
- **owns**: This sprint's `builder-evidence.md`, S152 `artifacts/` inventories,
  protocol transcript and manual UI evidence; S152-specific
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
  entries. No source, package, configuration, or test files are owned.
- **must_not**: Do not add/edit/remove tests or production source/config;
  clean/restore caches/output; change `planning/STATUS.json`; rewrite prior
  sprint evidence; repair root docs/example failures, desktop `AMX3002`,
  Windows UI startup, or VS Code EBUSY; infer visual/runtime/platform passes
  from builds, protocol probes, or user reports; or perform release work.
- **acceptance**: Meet every requirement in `acceptance.md`: classify all
  automated and manual rows; directly run or honestly BLOCK the Node 22.23.2
  server handshake; record visual acceptance per client for existing and new
  features; preserve root 834/9, desktop and VS Code residuals; inventory
  outputs/caches; preserve failures/retries; and submit a separate PO
  disposition recommendation.
- **verification**: After separate exact authorization, run the exact
  commands listed below from their stated CWDs, run the direct Node22 LSP
  probe against `vscode-extension/dist/server.js`, and complete the full
  VS Code/desktop manual matrix. Record host/runtime versions, exact evidence,
  fresh output/cache inventories, and all first failures/uncapped retries.

## Verification Commands

Run only after separate authorization. Establish Node `22.23.2` on PATH for
the direct bundle probe. The temporary JSON-RPC initialize/shutdown harness
belongs under S152 `artifacts/`; it is not a test file or production source.
Do not download/substitute Node if unavailable.

- From repository root: `bun test`; `bun run build`; `node --version`; and
  `node planning/sprints/0152-v26-integrated-parity-closeout/artifacts/node22-lsp-probe.cjs vscode-extension/dist/server.js`.
- From `desktop-app/`: `bun run typecheck`; `bun run test`;
  `bun run test:ui`; `bun run build:web`.
- From `vscode-extension/`: `bun run compile`; `bun run compile-tests`;
  `bun run bundle-tests`; `bun run test`.
- From repository root, after all authorized work: `git diff --check`.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization and Builder code-gate approval for command/surface matrix,
direct Node runtime, visual VS Code/desktop sessions, host/workspace setup,
output/cache roots, network policy, retries, and disposition before execution.
Record branch/commit, worktree state, runtime versions, and fresh S152 output/
cache inventory before write-capable actions. Preserve all S150/S151 artifacts.

## Builder Work

- Run unchanged root, desktop, and VS Code commands and compare with S151.
  Preserve first failures and uncapped retries. Keep automated results,
  direct protocol/RPC probes, visual observations, and Product Owner reports
  as separate evidence classes.
- Execute the Node 22.23.2 server bundle with a bounded LSP handshake and
  record the Node executable/version, server hash, request/response transcript,
  exit status, and CWD. If unavailable, do not download/substitute; record
  BLOCKED and the prerequisite.
- Perform the manual VS Code and desktop matrix in `acceptance.md` for every
  existing and new feature. Record workspace/project, host/runtime, document
  state, exact action, result, and evidence location for each row.
- Verify representative full-document/runtime/CLI/report/transpiler cases,
  module security and open-buffer freshness, workspace containment, stale
  response rejection, Markdown/TS preservation, and serialization.
- Record S151's 31/1 and 32/0 VS Code runs distinctly; root 834/9; desktop
  `AMX3002` and Windows startup failures; and S150/S151 cache deltas. Do not
  repair/reclassify these under S152.
- Write `builder-evidence.md` with exact commands/CWDs, runtimes, dependency
  versions, output/cache inventories, complete manual/automated matrix,
  residual owners, closeout recommendation, and Product Owner disposition
  only after separately supplied.

## Stop Conditions

Stop on unapproved writes, network/cache activity, downloads, cleanup,
release activity, or any need to change source/tests/configuration. If Node
22.23.2 is unavailable, mark the server runtime row BLOCKED. If either UI
cannot be directly exercised, mark the exact rows BLOCKED/NOT RUN. Preserve
all prior evidence and user changes; do not imply V0.26 release readiness.