# Sprint 0168 Builder Evidence

## Lead Developer Closeout Disposition (2026-12-29)

The Lead Developer stated, “I have personnaly verified that all the fixes
work as expected,” and accepted closure of Sprint 0168 and the V0.28.1
development cycle. The remaining integrated matrix and historical Graph
reproduction/attribution were waived as closeout conditions. This decision
does not claim the unrun suites passed or that the historical cause was
identified.

## Outcome

The separately authorized Graph-timeout repair was implemented and verified
in the current dev app. At the time of this report, the integrated matrix was
incomplete: the stable Windows package launcher failed twice and no localhost
CDP endpoint was available. The Lead Developer later closed the sprint and
version with the explicit waiver above. No project files were changed by the
verification work.

## Source and package identity

- Branch: `feat/create-V0.28`.
- Exact source revision: `f8720a6a90e2c93f9c88b45b162dfd7bf1b814df`.
- Desktop package version: `0.27.0`.
- App identifier/channel/target: `dev.openamx.desktop` / `stable` /
  `stable-win-x64`.
- Electrobun app hash: `408q7lblom7n`.
- Build folder: `desktop-app\build\sprint0168-native`.
- Setup archive:
  `desktop-app\build\sprint0168-native\stable-win-x64\OpenAMX Desktop-Setup.tar.zst`
  SHA-256 `F3657607912963AF2F79166AC89B871D62E23A293D247092292AF159BF9FE9A1`.
- The app launcher
  `desktop-app\build\sprint0168-native\stable-win-x64\OpenAMXDesktop\bin\launcher.exe`
  and `OpenAMX Desktop-Setup.exe` have the same SHA-256:
  `AC3DAC90915A645BBAFBB3CB10605B6DD55C6C4CF81F9B3FE3404B440B26A601`.

## Build and launch attempts

Environment: Windows; Bun `1.4.5`; Node `v24.13.1`.

1. An initial command ran from the repository root:

   ```powershell
   $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'
   bun run build
   ```

   Exit 0, but it invoked the root build, not the desktop package build. The
   desktop output folder remained absent; this result is not counted as the
   Sprint 0168 package build. The worktree had no generated tracked changes.

2. The exact desktop build then ran from `desktop-app`:

   ```powershell
   $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'
   bun run build
   ```

   Exit 0. Vite transformed 4,130 modules; the existing large-chunk advisory
   was non-fatal. Electrobun reported a completed build at
   `desktop-app\build\sprint0168-native\stable-win-x64`.

3. The Lead Developer launched
   `desktop-app\build\sprint0168-native\stable-win-x64\OpenAMXDesktop\bin\launcher.exe`
   with the requested isolated-profile/CDP setup. The reported error was:
   “The installer package is incomplete. Download it again and keep its
   .installer folder beside Setup.”

4. The generated output contained `OpenAMX Desktop-Setup.exe`, its metadata
   sidecar, and its `.tar.zst` payload, but no `.installer` directory. The
   two matching sidecars were copied (not moved) into
   `desktop-app\build\sprint0168-native\stable-win-x64\.installer`. Their
   SHA-256 hashes matched the original files:
   - `OpenAMX Desktop-Setup.metadata.json`:
     `F783EF4937FA1ED54612C7B846BAE8C9E6B5AB4CDD773D1FD63A92BAE025620F`
   - `OpenAMX Desktop-Setup.tar.zst`:
     `F3657607912963AF2F79166AC89B871D62E23A293D247092292AF159BF9FE9A1`

   The Lead Developer retried the same app launcher and reported the same
   error. Startup remains unresolved; no further launch attempt was made.

The root manifest defines `run:app` as `(cd desktop-app && bun run run)`.
The Lead Developer authorized it for exploration only. From the repository
root, it was run with the unique build folder:

```powershell
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-dev-exploration'
bun run run:app
```

The desktop `run` script built and launched with `--env=dev`; Electrobun
completed at `desktop-app\build\sprint0168-dev-exploration\dev-win-x64`.
The app opened to its Welcome screen and reported `OpenAMX - V0.27.0`. A
recent-project list was visible, so profile isolation was not demonstrated;
no project was opened. `Test-NetConnection 127.0.0.1 -Port 9239` reported
`TcpTestSucceeded=False`. The dev runner therefore did not provide the
isolated profile/CDP setup required for acceptance.

## Current dev-app timeout observation

After the Lead Developer relaunched the app, the target window was the dev
app from the default `desktop-app\build\dev-win-x64` folder. The Lead
Developer opened `D:\Programming\ptdt`; the UI showed Graph view and
`RPC request timed out.` in both the Graph pane and Runtime drawer. The
project explorer reported 16 folders and 38 files. No project document
contents were read by the Builder.

The generated RPC client in
`desktop-app\.hutch\devkit\api\shared\rpc.ts` sets
`DEFAULT_MAX_REQUEST_TIME = 1000`. The Graph view calls
`getProjectGraph()` without request options, and the desktop handler in
`desktop-app\src\bun\desktopService.ts` enumerates project files and calls
`buildProjectGraph`. This makes graph-handler latency a plausible hypothesis,
but does not distinguish server computation from IPC/transport delay or prove
the graph computation exceeded one second.

### Read-only diagnostic attempts

The intended diagnostic was one call to
`createDesktopService("D:\\Programming\\ptdt").request.getProjectGraph()`,
reporting only elapsed time and aggregate node/edge/issue counts.

1. From the repository root, the `bun -e` command importing
   `desktop-app/src/bun/desktopService.ts` and calling the handler exited 1:

   ```powershell
   bun -e 'import { createDesktopService } from "./desktop-app/src/bun/desktopService.ts"; const service = createDesktopService("D:\\Programming\\ptdt"); const started = performance.now(); const response = await service.request.getProjectGraph(); const elapsedMs = performance.now() - started; console.log(JSON.stringify(response.ok ? { ok: true, elapsedMs: Number(elapsedMs.toFixed(1)), nodes: response.nodes.length, edges: response.edges.length, issues: response.issues.length } : { ok: false, elapsedMs: Number(elapsedMs.toFixed(1)), errorCode: response.error.code }));'
   ```

   PowerShell/Bun argument quoting removed embedded quotes; Bun reported
   `Expected string but found "."`.
2. A second invocation assigned the JavaScript source to a PowerShell
   single-quoted here-string and ran `bun -e $source`. It also exited 1 with
   embedded quotes removed and a Bun parse error. The source would import
   `createDesktopService`, invoke `getProjectGraph()` once, and print only
   elapsed time and aggregate node/edge/issue counts.

Both failures occurred before the diagnostic script executed. No project
file contents were read and no handler timing or graph counts were obtained.
Under the sprint's two-attempt stop rule, no third command variant was tried.

## Authorized Graph-timeout repair and live verification

After the timeout persisted in Runtime even when the Graph canvas rendered,
source tracing found a second related path: removing the preview iframe while
entering Graph invokes `invalidatePreviewTargets`; its rejection is surfaced
in Runtime status. Both requests could be queued while the main process
constructs the graph and exceed the shared one-second default.

The Lead Developer approved a separate repair scope beyond Sprint 0168's
original no-code restriction:

- `desktop-app\src\shared\rpc.ts`: allow request options on
  `getProjectGraph` and `invalidatePreviewTargets`.
- `desktop-app\src\mainview\components\ProjectGraphView.vue`: give only
  `getProjectGraph` a 15,000 ms request budget.
- `desktop-app\src\mainview\App.vue`: give only preview target invalidation a
  15,000 ms request budget.
- `desktop-app\spikes\sprint042-workflow-harness\src\mockRpc.ts`: record both
  per-request timeout options in the harness snapshot.
- `desktop-app\tests\ui\document-graph-view.pw.ts`: assert both budgets.

The global 1,000 ms default, graph-building algorithm, state read/write
budgets, and user project files were not changed.

After the Lead Developer relaunched the default dev build and opened
`D:\Programming\ptdt`, the UI showed a Project graph canvas and 16 folders / 38
files. The Runtime drawer showed `SUCCESS` and
`Analysis completed for the current buffer.` No `RPC request timed out.`
text was present. This live result verifies current dev-app behavior for the
opened project, but does not establish operation timings or historical
incident attribution.

The Builder also tried `bun run run:app` with
`OPENAMX_ELECTROBUN_BUILD_FOLDER=build\sprint0168-graph-fix`. The web and
Electrobun build completed, but the `hutch electrobun run --env=dev` stage
exited 1 with `FileNotFound`; direct CUA launch of that custom-folder launcher
showed a blank WebView. The Lead Developer then relaunched the default dev
build, which is the instance used for the successful live verification.

## Verification matrix

| Suite or check | Result |
| --- | --- |
| Sprint 0168 stable desktop package build | Exit 0 |
| Root `bun run run:app` | Initial exploratory run exited 0; custom-folder attempt exited 1 with `FileNotFound`; latest default-build relaunch verified visually, exit code uncollected |
| Current dev Graph UI after repair | Manual observation: graph canvas visible; Runtime shows `SUCCESS`; no RPC-timeout text |
| Read-only Graph handler timing diagnostic | Two invocations exited 1 during command parsing; handler not run |
| Focused Graph timeout UI tests | Exit 0; 2 passed, 0 failed, 0 skipped |
| Desktop typecheck | Exit 0 |
| Desktop unit/RPC tests | Exit 0; 9 passed, 0 failed, 116 expectations; typed RPC and webview contract check passed |
| Desktop web build | Exit 0; Vite transformed 4,130 modules; existing large-chunk advisory |
| Full desktop UI suite, including native Graph and CDP-gated tests | Not run; matching package did not start and CDP was unavailable |
| Desktop theme suite | Not run |
| Desktop package build after repair | Not run; dev app rebuilt by Lead Developer |
| Root `bun run build` | Exit 0 (initial root invocation and final restore after the dev launch) |
| Root `bun run test` | Not run |
| VS Code tests | Not run |
| `git diff --check` | Exit 0 after planning updates |

The two focused UI tests, desktop typecheck, desktop unit/RPC tests, and desktop
web build passed. The full UI/theme, root tests, and VS Code suites remain
unrun. The Lead Developer relaunched the default dev build to verify the
opened project; no process exit code or graph-operation timing was collected
for that user-launched instance.

Exact repair validation commands, run from `desktop-app`:

```powershell
bun run test:ui --workers=1 --grep "graph generation uses an extended per-request RPC timeout" --output test-results\sprint0168-graph-timeout-fix
bun run test:ui --workers=1 --grep "graph generation uses an extended per-request RPC timeout|graph view gives preview cleanup an extended per-request RPC timeout" --output test-results\sprint0168-graph-timeout-fix-invalidation
bun run typecheck
bun run test
bun run build:web
```

The first focused run passed 1/0/0; the final focused run passed 2/0/0. The
desktop test command passed 9/0 with 116 expectations; the typecheck and web
build exited 0.

## Output preservation

Before the build, these Sprint 0168 output paths were absent:

- `desktop-app\build\sprint0168-native`
- `desktop-app\test-results\sprint0168-ui`
- `desktop-app\test-results\sprint0168-theme`

The integrated UI/theme result paths remain unused. Focused repair outputs
exist at `test-results\sprint0168-graph-timeout-fix` and
`test-results\sprint0168-graph-timeout-fix-invalidation`. The Sprint 112
protected outputs were byte-identical at the final check:

| Protected file | SHA-256 |
| --- | --- |
| `planning\sprints\0112-v18-scene-serialization-render-compatibility\artifacts\raw\production-browser-measurements-v2.json` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` |
| `planning\sprints\0112-v18-scene-serialization-render-compatibility\artifacts\ui\standalone-diagram-frame-error.png` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` |

`planning/STATUS.json` parses as `phase=building`, `sprint=168`.
`git status --short --untracked-files=all` listed only the planned
planning updates and the separately approved five-file code repair.
The Lead Developer approved rebuilding the disposable root `dist`. The
default dev app was later relaunched by the Lead Developer; the generated
Sprint 0168 dev exploration output remains separate.

## Historical Graph incident

No historical Graph reproduction ran in Sprint 0168. The Lead Developer
identified the archived V0.27.0 stable package as the affected build, but the
sanitized project, timestamped app/WebView logs, and triggering action were
unavailable. The cause remains unattributed and was explicitly waived as a
V0.28.1 closeout condition.

## Plan corrections

The blueprint did not identify the supported launch/package-assembly path
needed to start the stable package with an isolated profile and CDP. Staging
the matching `.installer` sidecars did not resolve that launcher error.
The dev-app investigation showed two Graph-transition RPCs sharing the
one-second default; applying 15-second budgets only to graph construction and
preview-target invalidation resolved the visible timeout in the reopened
project. The handler duration remains unmeasured, and the historical Graph
incident remains unattributed.

## Final disposition

No further V0.28.1 action is planned. Preserve this evidence as historical
context; the waived matrix and incident attribution are not carry-forward
items. No release or distribution decision is implied.
