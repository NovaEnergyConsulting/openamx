# Sprint 152 Blueprint: V0.26 Integrated Parity and Closeout

## Approach

1. Obtain separate exact Product Owner authorization and Builder closeout
   gate approval for the command/surface matrix, direct Node 22.23.2 runtime,
   visual VS Code/desktop sessions, host/workspace setup, output/cache roots,
   network policy, retry policy, and disposition process. Record branch/
   commit, tracked/untracked status, OS/architecture, Bun/Node/VS Code versions,
   package state, and exact initial output/cache inventory before writes.
2. Read S147-S151 evidence, accepted packets, and S151's manual acceptance
   matrix. Preserve every earlier baseline/failure and cache/output delta;
   do not repair residuals or rewrite historical evidence.
3. Verify S151 artifact inputs: root lock/package set, Node22 server bundle,
   LSP client/server entrypoints, S149 public language services, S150 runtime
   API boundary, desktop RPC DTOs, and README/Help Center. Record hashes and
   avoid rebuilding protected output until its authorized path is inventoried.
4. Run existing root focused and full tests plus root build unchanged. Compare
   root `bun test` with 834/9; preserve the nine inherited documentation/
   example failures, first outputs, and every uncapped retry. Identify any
   new failure separately rather than weakening checks.
5. From `vscode-extension/`, run the existing frozen install and test/build
   commands unchanged. Preserve both the S151 31/1 EBUSY run and separate
   32/0 result as historical outcomes. Directly run the pinned VS Code
   Extension Development Host and record its actual Node version.
6. **Direct Node gate:** Use Node 22.23.2 only if already available or
   separately approved. Run `node --version`, then a bounded JSON-RPC LSP
   initialize/initialized/shutdown/exit probe against
   `vscode-extension/dist/server.js --stdio`. Use an ephemeral probe harness
   under this S152 `artifacts/` directory, not a test directory or production
   source. Capture server hash, input/response transcript, exit status, and
   runtime path. If unavailable, do not download or substitute Node; mark
   BLOCKED and carry the direct runtime residual.
7. Run desktop `typecheck`, `test`, `test:ui`, and `build:web` unchanged.
   Preserve the RPC `AMX3002` failure and Windows UI server-start failure.
   They are not new S152 regressions and do not establish direct native UI
   acceptance.
8. Complete S151's manual matrix in VS Code 1.143.1 and desktop using the
   actual app/Extension Host paths. Verify all existing capabilities and the
   five new features, source positions, exact fences, host Markdown/TS
   behavior, workspace/project bounds, open-buffer overlays, cancellation,
   stale revisions, and errors. Keep protocol/RPC checks separate from UI
   observations; record each row as PASS/FAIL/BLOCKED/NOT RUN per client.
9. Run a cross-surface functional parity set on representative examples:
   basic and malformed input; imports/re-exports and cycles; records/enums,
   functions, DateTime/Complex, dimensions/measurements; inputs/outputs and
   TypeScript blocks; reports/charts/diagrams; CLI render/run/export/transpile;
   serialization and error locations. Reuse existing tests unchanged.
10. Compare final output/cache inventory to S152 pre-run and S151 post-run.
    Preserve the 23 S150 and 238 S151 missing host-cache entries plus all
    S151 output deltas; no cleanup or restore. Run `git diff --check`, audit
    final worktree and protected output roots, and prepare evidence/residual
    owners for Product Owner disposition.
11. Update `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
    and this S152 evidence only with S152 outcomes. Leave `STATUS.json` and all
    prior sprint evidence unchanged. Submit a Builder recommendation; await
    separate Product Owner closeout. Do not perform release work.

## Files and Artifacts

- Primary implementation files are not owned. S152 is verification, manual
  parity, evidence, and closeout only.
- Allowed S152 evidence artifacts: this sprint's `builder-evidence.md`,
  `artifacts/` inventory/probe transcripts/screenshots/metadata, and required
  updates to `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md`. Any ephemeral LSP probe harness stays under S152
  `artifacts/`; it is not a test source and must not be added under test trees.
- Do not modify source, package/lock, test, VS Code/desktop configuration,
  S148-S151 evidence, `planning/STATUS.json`, or prior output/cache artifacts.
  If a source/config fix is required, stop and request a separately approved
  follow-up scope.

## Dependencies and Boundaries

- S152 depends on accepted S150 runtime and S151 editor implementations.
  Treat their evidence/residuals as fixed baselines, not as broad support
  claims.
- S151's LSP protocol and desktop RPC probes are service-level evidence only.
  S152 directly checks the live VS Code/desktop UI matrix and direct Node
  22.23.2 server runtime.
- S150's private runtime model registry remains private; `moduleLoader.ts`
  remains the filesystem/security authority. S152 makes no API or behavior
  changes.
- Automated test failures remain failures unless directly corrected in a
  separately authorized sprint. Product Owner closeout is distinct from
  Builder evidence.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S152.

## Stop Conditions

- Stop before runtime/app/build/test actions without exact authorization or
  if a command writes outside authorized roots. Preserve user data and prior
  inventories.
- Stop and seek separate approval for source/config/test edits, dependency
  changes, downloads, cache cleanup/restoration, or release activity.
- If Node 22.23.2 is unavailable, do not download/substitute it; record the
  missing prerequisite and classify the server runtime row BLOCKED.
- If VS Code/desktop visual interaction cannot be performed through the real
  host, mark the exact rows BLOCKED/NOT RUN; do not infer them from probes or
  reported functionality.