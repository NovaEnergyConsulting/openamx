# Sprint 146 Verification Plan

## Status and Authorization

Architect-prepared candidate. S144 and S145 are ACCEPTED/CLOSED WITH RECORDED
RESIDUALS. The Product Owner amended the pending S146 graph contract on
2026-12-06 to file-only nodes and file-to-file import/concrete mapped-input
edges. This packet authorizes planning only. Obtain separate exact Product
Owner authorization for the baseline, commands/surfaces, output roots,
`build:web` destination, network/cache policy, source-fix policy, retry/stop
rules, and closeout process before running checks.

## Baseline and Preservation

- Record branch/commit and
  `git status --short --untracked-files=all` before write-capable commands.
- Record OS, architecture, Bun, Node, Vue/Vite, Playwright/Chromium, and
  dependency state. Do not assume S145's Windows x64/Bun 1.4.5 toolchain is
  unchanged.
- Preserve S144/S145 evidence, user changes, `desktop-app/dist`, generated
  resources, package lockfiles, Hutch/Vite caches, and existing
  `desktop-app/test-results`. Obtain explicit approval for every path a
  command may write.
- Do not clean caches or replace outputs as a shortcut. Preserve first
  failures and every retry chronologically.
- S145's Playwright server command failed when invoked through its configured
  POSIX-style `./node_modules/.bin/vite` path on Windows. The authorized
  workaround used Bun to start the same local harness, verified HTTP 200,
  reused the server, and stopped it afterward. Record the actual method and
  process lifecycle.

## Focused Desktop Tests

After authorization, run from `desktop-app/`:

```powershell
bun test src/bun/projectGraph.test.ts src/bun/configuration.test.ts src/bun/desktopWorkflow.test.ts src/bun/desktopSession.test.ts
bun run typecheck
```

The S145 accepted service run used this four-file selection and passed 15
tests/78 assertions. S146 must record its own outcome and exact environment.
Direct graph tests cover graph RPC and graph-state behavior even though the
broad RPC-contract runner retains its earlier failure.

The amended graph acceptance must additionally verify that all returned
nodes are listed file nodes; every edge source/target resolves to a file
node; edge relationships are only `import` and concrete project-mapped
`data-input`; each mapped CSV/JSON source appears once as its ordinary file
node with a project-relative path; exported declarations add no nodes or
edges; and private, per-run, local, missing, invalid, outside-root, or
unlisted input/output relationships add no endpoint-only nodes/edges or path
disclosures. A legacy saved endpoint position must not create a visible node.

The RPC-contract runner is a separate known residual. If included in the
authorized S146 matrix, run from `desktop-app/`:

```powershell
bun run tests/rpc-contract-check.ts
```

S144 records that this exits at the earlier V0.12 editor assertion
`Expected Number, got Status` before reaching graph assertions. Preserve the
failure as `FAIL`; do not claim graph assertions passed. Do not change
unrelated editor behavior without a separate amendment.

## Playwright Integration Suite

The proposed final selector from `desktop-app/` is:

```powershell
bun run test:ui -- tests/ui/document-graph-view.pw.ts tests/ui/project-explorer-workflows.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/resizable-runtime.pw.ts tests/ui/workbench-comfort.pw.ts tests/ui/help-center.pw.ts
```

On Windows, if the configured Playwright `webServer` command fails because
its POSIX-style Vite executable path is not recognized, and the exact local
server/output behavior is authorized, start the same harness in a separate
process from `desktop-app/`:

```powershell
bun node_modules/vite/bin/vite.js --config spikes/sprint042-workflow-harness/vite.config.ts --host 127.0.0.1 --port 4183 --strictPort
```

Verify readiness before running Playwright:

```powershell
Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4183/ -TimeoutSec 10
```

The Playwright configuration reuses an existing local server outside CI.
Record the server PID and stop that specific process after tests. Do not alter
the Playwright configuration merely to conceal the existing launch
limitation. Record browser-harness evidence separately from native/installed
app evidence.

## Build and Output Scope

- `bun run build:web` is required only if included in the exact S146
  authorization. It invokes Hutch preparation, diagram runtime generation,
  Vite, guide staging, worker bundling, Sharp runtime copy, and PDF font copy;
  it writes to existing desktop build/resource paths. Inspect the exact
  current output scope and obtain approval before running.
- Preserve Hutch/Vite caches and existing `desktop-app/dist`; record
  before/after inventories and the exact build provenance.
- S145 `build:web` passed with a Vite chunk-size warning and an approximately
  2,997 kB JavaScript entry (about 938 kB gzip). Record any S146 warning and
  distinguish it from S145 history.
- A Vite bundle and browser harness do not establish native Electrobun,
  installed-app, non-Windows, or release behavior.

## Integrated Scenarios

1. Verify all listed node kinds, AMX title/snippet boundaries, readable
   non-AMX fallbacks, and generated/binary filename/kind display.
2. Verify file-to-file import and concrete mapped-input edge direction and
   labels; verify each mapped project data file appears once with a
   project-relative path and kind; verify export declarations are implicit in
   imports; verify endpoint-only and outside-root inputs/outputs create no
   graph nodes or edges; preserve path privacy and deterministic ordering.
3. Verify current open-buffer text vs unopened disk text, malformed/missing/
   cyclic import degradation, module-limit issues, inventory-limit failure,
   ignored/symlink/outside-root exclusion, and unchanged containment.
4. Verify graph positions/viewport restore within persisted bounds, existing
   project input/report preservation, revision conflicts, and explorer
   collapse state isolation across projects and service restart.
5. Verify graph toggle placement/pressed state, pane replacement, active-node
   centering, no-active fit, editable file activation with unsaved-change
   handling, and generated output external opening while graph remains open.
    The file-only UI fixture must contain no endpoint nodes and assert only
    file nodes are rendered.
6. Verify loading/empty/error/issue feedback, accessible names/focus,
   Enter/Space activation, Help Center content, and responsive behavior at
   820x720, 1024x720, and 1440x900.
7. Audit every inherited S144/S145 residual. Reclassify only with direct
   evidence; preserve the historical S144 RPC-contract failure and all
   platform/build limits unless exact new evidence and Product Owner
   disposition address them.

## Stop Rules and Closeout

- Stop for a contract discrepancy, unauthorized writes/network/cache
  activity, a regression requiring unapproved source changes, or an output
  outside authorized roots. Preserve and report; do not patch or clean.
- Classify every criterion `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN` with direct
  evidence, host/tool scope, and residual owner.
- Run final `git diff --check`, worktree status, and authorized protected
  output/cache audits. Preserve all first failures and retries.
- Submit a Builder recommendation and proposed residual register. Obtain
  separate Product Owner disposition. No release, publication, deployment,
  distribution, or platform-certification authority is authorized.
- This amendment does not reuse the previous S146 verification authorization
  for modified source or new acceptance cases. Obtain a fresh exact code gate
  and execution authorization before implementation or rerunning checks.
