# Sprint 0168 Builder Blocked Briefing

## Where things stand

The stable desktop package built, but its launcher still fails with an
installer error after two tries. A separately authorized fix gave graph
construction and preview invalidation targeted 15-second RPC budgets; the
reopened dev app now shows the Graph canvas and Runtime `SUCCESS` for the
project. Focused checks pass, but Sprint 0168's full integrated matrix and
the historical Graph incident gate remain open.

## Executive summary

**Business outcome**: The current dev Graph timeout is resolved for the
opened project by extending only the two slow/queued Graph-transition RPC
requests.

**Current focus**: Resolve the stable-package launch prerequisite, then run
the full Sprint 0168 integrated matrix.

**What is proven**: The stable package build passed at revision
`f8720a6a90e2c93f9c88b45b162dfd7bf1b814df`. The generated app launcher and
Setup stub have the same SHA-256; matching installer sidecars were
hash-verified. Two focused Graph UI tests, desktop typecheck, desktop
unit/RPC tests, and desktop web build pass. The relaunched dev app renders the
Graph canvas and reports Runtime `SUCCESS`.

**What is not live**: The native Graph test, full UI/theme/desktop/root/VS
Code matrix, and historical Graph timeout reproduction were not run. The
historical timeout remains unattributed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Sprint 0168 stable package build | passed | Desktop `bun run build` exited 0 at the exact current revision. |
| Stable package launch and CDP endpoint | attention | The stable launcher returned the installer-incomplete message twice; the dev app did not expose port 9239 or demonstrate profile isolation. |
| Current dev Graph behavior | passed | Graph canvas renders and Runtime reports `SUCCESS`; no timeout text after scoped request-budget changes. |
| Current-build integrated matrix | attention | No suite ran; the matrix is incomplete, not passed or skipped. |
| Historical Graph incident gate | attention | Original executable/build, revision, project, logs, and triggering action remain unavailable. |

## Current status

The separately approved Graph timeout repair is implemented and verified,
but Sprint 0168 is not closed: the stable package/CDP matrix remains
incomplete. `planning/STATUS.json` is `building`, sprint 168. No
`planning/ROADMAP.md` exists; the V0.28.1 master plan records the remaining
launch and historical-incident blockers. V0.28.1 remains open.

## Since last sprint

The Builder produced the Sprint 0168 stable Windows package from current
HEAD. The app launcher returned the installer-incomplete error twice.
Separately, the Lead Developer authorized a bounded dev-app repair: targeted
15,000 ms budgets for graph construction and preview-target invalidation,
plus harness assertions. The reopened project now loads Graph without the
Runtime timeout. The global one-second RPC default and graph-building
algorithm remain unchanged.

## Architecture / file map

- `desktop-app\build\sprint0168-native\stable-win-x64`: generated stable
  package, version `0.27.0`, app hash `408q7lblom7n`.
- `desktop-app\build\sprint0168-native\stable-win-x64\.installer`: matching
  metadata/archive sidecars staged for one retry; the folder is in the
  ignored generated build output.
- `planning\sprints\0168-v0281-current-build-integrated-verification\builder-evidence.md`:
  exact build identity, launch attempts, hashes, and unrun matrix.
- `planning\sprints\0164-v0281-reproduction-contract-root-cause-triage\issue-ledger.md`:
  append-only Sprint 0168 current disposition.
- `desktop-app\.hutch\devkit\api\shared\rpc.ts`: generated RPC client default
  request timeout is 1,000 ms.
- `desktop-app\src\mainview\components\ProjectGraphView.vue` and
  `desktop-app\src\bun\desktopService.ts`: Graph client call and server
  handler path being considered for a bounded latency diagnostic.
- `desktop-app\src\mainview\App.vue`: per-request preview-target invalidation
  budget while the Graph transition removes the preview frame.
- `desktop-app\spikes\sprint042-workflow-harness\src\mockRpc.ts` and
  `desktop-app\tests\ui\document-graph-view.pw.ts`: harness records and tests
  both per-request budgets.
- No graph algorithm, global timeout, or user project content changed.

## Decisions

- The root `bun run run:app` app is a dev build and is not the stable
  package/CDP verification target.
- Before the second targeted request budget was added, the Graph canvas
  loaded but Runtime still showed a timeout. Extending
  `invalidatePreviewTargets` cleared the visible Runtime timeout in the
  relaunched dev app. Exact handler durations were not measured.
- The historical Graph executable, source revision, sanitized project,
  timestamped logs, and triggering action remain unavailable.
- Keep Sprint 0168 incomplete until the exact stable package can be started
  with a disposable profile and CDP bound to `127.0.0.1:9239`.
- Keep V0.28.1 open until its historical Graph timeout is reproduced and
  attributed using the original incident evidence.

## Risks / watch-items

- The generated Setup stub and app launcher are byte-identical, and neither
  launch attempt produced a usable app or CDP endpoint.
- The added `.installer` directory did not resolve the reported error; do
  not make more package changes without an agreed procedure.
- Current-build Graph behavior is unknown for Sprint 0168; Sprint 0167's
  pass remains evidence only for its recorded build and revision.
- The historical Graph incident is an external blocker; current package
  behavior cannot replace the missing incident evidence.

## Open questions for the Architect

- What supported package-assembly or direct-launch procedure runs this exact
  stable Windows package in an isolated profile without replacing or
  attaching to the normal installation?
- Which exact command/configuration exposes the test-only WebView2/CDP
  endpoint at `127.0.0.1:9239` for that package?
- Should Sprint 0168 resume with that procedure, or should the launch
  prerequisite receive a separate bounded sprint?

## Validation / test status

**Tests:** 11 passing, 0 failing.

This is 2 focused Graph UI checks and 9 desktop unit tests. Desktop typecheck,
RPC contract checks, and web build also passed. The full UI/theme/root/VS
Code matrix against the stable package remains unrun; the two integrated
Sprint 0168 Playwright output folders remain unused.

## Evidence

- Exact source revision: `f8720a6a90e2c93f9c88b45b162dfd7bf1b814df`;
  branch `feat/create-V0.28`; Windows; Bun `1.4.5`; Node `v24.13.1`.
- From repository root, an initial
  `$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'; bun run build`
  exited 0 but ran the root build. It is not counted as the desktop package
  build.
- From `desktop-app`,
  `$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'; bun run build`
  exited 0. Vite transformed 4,130 modules; its large-chunk advisory was
  non-fatal; Electrobun reported the stable Windows build complete.
- From the repository root,
  `$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-dev-exploration'; bun run run:app`
  built the dev bundle into
  `desktop-app\build\sprint0168-dev-exploration\dev-win-x64` and opened
  `OpenAMX - V0.27.0`. The Welcome screen showed a populated recent-project
  list; no project was opened. `Test-NetConnection 127.0.0.1 -Port 9239`
  reported `TcpTestSucceeded=False`. This is exploratory only, not acceptance.
- After the dev command rebuilt the disposable root `dist`, root
  `bun run build` exited 0 and restored the root package build output.
- After the Lead Developer relaunched the dev app, the UI showed
  `RPC request timed out.` in both Graph and Runtime for `D:\Programming\ptdt`;
  the explorer showed 16 folders and 38 files. No project document content
  was read.
- Source inspection found `DEFAULT_MAX_REQUEST_TIME = 1000` in the generated
  Electrobun RPC client. The Graph call and preview-target invalidation used
  that default during a Graph transition.
- Focused tests passed for the 15,000 ms Graph request and preview invalidation
  options; desktop typecheck/unit-RPC tests and web build passed. On the
  Lead-Developer-relaunched default dev app, the Project graph canvas rendered
  and Runtime showed `SUCCESS`; no timeout text remained.
- Two attempted read-only timing invocations exited 1 before executing:
  PowerShell/Bun removed embedded quotes from the `bun -e` JavaScript, which
  then failed parsing with `Expected string but found "."`. No project files
  were read. The Builder stopped under the two-attempt rule.
- Package archive
  `desktop-app\build\sprint0168-native\stable-win-x64\OpenAMX Desktop-Setup.tar.zst`
  SHA-256:
  `F3657607912963AF2F79166AC89B871D62E23A293D247092292AF159BF9FE9A1`.
  Package app hash: `408q7lblom7n`. Package version: `0.27.0`.
- The Lead Developer reported this error from the exact app launcher:
  “The installer package is incomplete. Download it again and keep its
  .installer folder beside Setup.” After staging matching metadata/archive
  sidecars and verifying their hashes, the same error was reported. No
  further launch attempt was made.
- Before the build, the native build folder and both Sprint 0168
  `test-results` folders were absent. The UI and theme result folders remain
  absent.
- Protected Sprint 112 SHA-256 hashes are unchanged:
  - `production-browser-measurements-v2.json`:
    `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14`
  - `standalone-diagram-frame-error.png`:
    `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF`
- No UI/theme/typecheck/unit/RPC/root/VS Code test command ran. `git
  diff --check` is recorded after this planning update.

## Plan corrections

The blueprint did not identify the supported launch/package-assembly
procedure needed to run the generated stable package with an isolated profile
and CDP. Staging the matching `.installer` sidecars did not resolve the
reported error. The dev observation exposed two Graph-transition requests using the shared
one-second timeout. Targeted 15-second budgets resolved the visible timeout
without changing the global default. Exact handler durations remain
unmeasured, and no historical Graph cause was established.

## Recommended next Architect action

**Do**: Define a safe launch procedure for the exact Sprint 0168 stable
package, then run its full integrated matrix.

**Owner**: Architect and Lead Developer.

**Decision**: Preserve the current-dev fix and failed stable-launch evidence.
Keep V0.28.1 open until the full matrix and historical Graph incident gate
are satisfied.
