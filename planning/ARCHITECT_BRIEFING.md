# V0.28.1 Closeout Briefing

## Where things stand

The Lead Developer closed the V0.28.1 development cycle on 2026-12-29 after
personally verifying that all fixes work as expected. The current-dev Graph
timeout repair and focused checks are recorded; the full integrated matrix
and historical Graph reproduction were not run and were explicitly waived
for this cycle. These unrun checks are not reported as passing and are not
carry-forward blockers.

## Executive summary

**Business outcome**: All V0.28.1 fixes were accepted by the Lead Developer
after personal verification. The version development cycle is closed.

**Current focus**: None for V0.28.1. Future-version planning is independent.

**What is proven**: The Lead Developer attests that all fixes work as
expected. Sprint 0168's focused Graph UI tests passed 2/0/0; desktop
typecheck, unit/RPC tests (9/0), and web build passed. The relaunched dev app
rendered Graph and Runtime `SUCCESS`.

**What is not live**: The full integrated UI/theme/root/VS Code matrix and
historical Graph reproduction were not run. The historical cause remains
unattributed; the Lead Developer waived these items for V0.28.1 closeout.
No release or distribution approval follows.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Lead Developer behavior acceptance | passed | Lead Developer personally verified all V0.28.1 fixes and accepted the cycle. |
| Focused automated checks | passed | Sprint 0168 focused Graph UI 2/0/0 and desktop unit/RPC 9/0; typecheck and web build passed. |
| Full integrated matrix | attention | Not run; explicitly waived for this cycle and not represented as passed. |
| Historical Graph reproduction | attention | Not run; explicitly waived for this cycle; cause remains unattributed. |

## Current status

Sprint 0168 and V0.28.1 are closed by explicit Lead Developer acceptance.
The full matrix and historical Graph reproduction were waived; no test-pass
claim is made for unrun suites. Release and distribution remain separate.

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
  package/CDP verification target; its earlier launch results remain
  historical evidence only.
- Before the second targeted request budget was added, the Graph canvas
  loaded but Runtime still showed a timeout. Extending
  `invalidatePreviewTargets` cleared the visible Runtime timeout in the
  relaunched dev app. Exact handler durations were not measured.
- The Lead Developer identified the archived V0.27.0 stable package as the
  affected historical build, but its incident project, logs, and trigger
  remain unavailable. Historical attribution was waived for this cycle.
- The Lead Developer waived Sprint 0168's remaining stable-package matrix
  and closed the sprint/version on 2026-12-29. These are not carry-forward
  requirements.

## Risks / watch-items

- The historical Graph cause remains unattributed, and the integrated matrix
  remains unrun. Both are accepted, non-blocking residuals for this closed
  cycle; do not treat them as current V0.28.1 work.

## Open questions for the Architect

None for V0.28.1. The Lead Developer explicitly closed the cycle with the
remaining verification and historical-attribution items waived.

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

Architect follow-up (2026-12-29): read-only package inspection found the Setup
bootstrap and payload, but no verified isolated direct-launch procedure.
`chromiumFlags` is documented for CEF, not the Windows native WebView2
renderer; no project-configured WebView2 CDP/user-data path was verified.
The Lead Developer confirmed the archived `releases/0.27.0/windows-x64`
stable Windows package is the affected historical build. Its manifest source
commit is `e5bbf78d6622f040e200aae37c815f6a896103eb` and its installer hash
matches the manifest; release evidence says manual install/launch was not
performed. The sanitized incident project, timestamped app/WebView logs, and
triggering action remain unavailable, so historical reproduction and
attribution were not performed. The Lead Developer's 2026-12-29 decision
waives these items for this cycle; no new suite or launch attempt was made.

## Recommended next Architect action

**Do**: Begin future-version planning independently; do not reopen V0.28.1
for its waived residuals.

**Owner**: Architect and Lead Developer.

**Decision**: V0.28.1 development cycle is closed by Lead Developer
acceptance. Unrun tests remain unrun; no release authority is implied.
