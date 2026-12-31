# Sprint 0172 Builder Evidence

**Status:** Implementation halted for replan after the second focused repair
attempt did not resolve the active-document rename test. Sprint 0172 is not
closed. V0.29.0 remains open; no release, distribution, packaging, or
certification is authorized.

## Revision and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-v0.29`
- HEAD: `bd09eec6b257de7ae088eb03cf60e4c89040ab3c`
- Worktree was clean before implementation. No commit was created.
- Host: Windows; Bun `1.4.5`; Node `v24.13.1`
- Desktop package and visible app identity: `0.28.1`, `OpenAMX - V0.28.1`.
  Embedded Bun reported `1.4.4`. The app was launched from this checkout with
  `bun run dev`; its build folder was `desktop-app/build/dev-win-x64`.
- The disposable Windows project was created at
  `C:\Users\gamez\AppData\Local\Temp\openamx-sprint0172-host-acceptance`.
  It was removed after explicit approval. No user project data was used.

## Code-Gate Approval and Scope

The Lead Developer explicitly approved the five-file Builder code plan before
source/test changes. Separate follow-up approvals covered two stale Help
content assertions and changing the active-document regression to exercise
the existing inline rename control. No production behavior or accepted
Sprint 0169/0170 contract was intentionally changed.

## Changed Files

- `desktop-app/src/bun/desktopService.ts`
- `desktop-app/tests/rpc-contract-check.ts`
- `desktop-app/tests/ui/command-palette.pw.ts`
- `desktop-app/tests/ui/help-center.pw.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/builder-evidence.md`

## Implementation Summary

- `openProjectItem` now compares listed Windows paths using `/` separators,
  matching the slash-normalized request while retaining its existing visible
  item, containment, and symlink checks.
- The RPC contract check now covers nested Reveal with a slash-form request.
  Root Reveal, generated output handling, unsafe paths, and symlink rejection
  assertions remain.
- Updated the command-palette and active-document tests to use the current
  “Rename active file” label. Updated the Help test's project-explorer search
  phrase and content assertions to match the current substring search and
  accepted Help content.
- The active-document rename test still fails after two focused attempts.
  Per the Builder stop rule, no third attempt was made. The diagram test was
  not changed because its failure was not reproduced in the native app.

## Automated Verification

Commands ran from `desktop-app` unless otherwise stated.

| Exact command | Result |
| --- | --- |
| `bun test src/bun/projectItemOperations.test.ts` | Exit 0; 5 passing, 0 failing; 103 expectations. |
| `bun run test` | Exit 0; 14 passing, 0 failing; 219 expectations across 3 files. The typed RPC/service/workflow contract script passed, including the nested Reveal regression. |
| `bun run typecheck` | Exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` completed. |
| `git diff --check` (repository root) | Exit 0 after planning-record updates; no whitespace errors. |
| `bun run test:ui --workers=1 tests/ui/command-palette.pw.ts --output test-results\sprint0172-command-palette` | Exit 1 before corrections; 1 failed, 3 passed. The expected “Move or rename active file” was absent; the rendered command was “Rename active file” and was selected after ArrowDown. |
| `bun run test:ui --workers=1 tests/ui/command-palette.pw.ts --output test-results\sprint0172-command-palette-r1` | Exit 0; 4 passing. |
| `bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts --grep "desktop preview bridge reports frame diagnostics in the active token-bound lifecycle" --output test-results\sprint0172-diagram-playback` | Exit 1; 1 failed. The harness status remained “Preview reflects the current buffer” instead of showing AMXD011. |
| `bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center` | Exit 1; the Project Explorer topic was not found for the non-contiguous phrase. |
| `bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center-r1` | Exit 1 after the search phrase correction; the next assertions expected obsolete “whole project” and “Folder duplicate, rename/move” wording. |
| `bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center-r2` | Exit 0; 1 passing. |
| `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and move operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document` | Exit 1; timed out waiting for the obsolete “Rename / Move active file” menu item. |
| `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document-r1` | Exit 1; the menu opened inline rename, not a browser prompt. The active path remained `duplicate.amx`; the failure snapshot showed the inline textbox. |
| `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document-r2` | Exit 1; after filling the inline textbox with `renamed` and pressing Enter, the active path still remained `duplicate.amx`. This was the second focused repair attempt; stopped without a third. |
| `bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --grep "Reveal handles every selection and Copy Path reports clipboard outcomes" --output test-results\sprint0172-reveal-workflow` | Exit 0; 1 passing in the browser harness. |
| `git rev-parse HEAD` (repository root) | `bd09eec6b257de7ae088eb03cf60e4c89040ab3c`. |
| `bun --version` (repository root) | `1.4.5`. |
| `node --version` (repository root) | `v24.13.1`. |
| `desktop-app\build\dev-win-x64\OpenAMXDesktop-dev\bin\bun.exe --version` | `1.4.4`. |

The final full UI suite, `bun run build:web`, and theme suite were not run
after the second active-document failure. The Builder stopped focused repair
work for replan rather than continuing after the stop condition. Root
`git diff --check` was run after planning-record updates and passed.

## Native Graph Prerequisites

`OPENAMX_NATIVE_CDP_URL` and `OPENAMX_ELECTROBUN_BUILD_FOLDER` were both
absent. No native Graph test was run because no approved current host/build
was configured. Sprint 0171's full-suite report also included the explicit
endpoint-dependent skip `stable packaged desktop preview runs diagrams in
its sandboxed WebView2 host`; it is not passing native evidence.

## Direct Windows Host Acceptance

- The current checkout's desktop app showed `OpenAMX - V0.28.1` at
  `2454x1530`. A standard-width visual review was observed.
- Root `report.amx` Reveal succeeded and the app reported
  `Revealed 1 project item.`
- Nested `acceptance-folder\source.amx` Reveal failed before the path fix
  with `acceptance-folder/source.amx: Project item is no longer listed.`
  The Explorer listing used Windows backslashes; the App request used `/`.
  The direct host was not rebuilt/retested after the approved service change.
- Opening a disposable AMX diagram and setting its time slider to `1.0`
  produced the native status `Diagram openamx-diagram-0 frame failed:
  AMXD011.` This demonstrates the expected diagnostic in the native
  workbench, unlike the Vite-harness injection test.
- Narrow-width review was not completed. A right-edge resize attempt left
  the window at `2454x1530`; a bottom-right attempt was rejected as outside
  the captured window.
- Keyboard tree navigation remains unverified: ArrowUp/ArrowDown attempts
  did not produce an observable selected-row change.
- The first Trash attempt targeted `source.amx`, which `importer.amx`
  imports. The service correctly kept the dialog open with
  `Cannot move selected project items to Trash because they are imported by:
  importer.amx.` No file was moved. The correct outbound-import test would
  trash `importer.amx`; the Lead Developer declined the required destructive
  test approval, so that flow was not attempted.
- No direct-host result generalizes beyond Windows.
- The dev app and watcher were stopped after the direct checks. The disposable
  project was removed after explicit approval.

## Acceptance Verdict

Sprint 0172 is incomplete and halted for replan. The approved nested path
change and RPC regression pass automated tests, but the native Reveal path
was not retested on a rebuilt app. The active-document rename test remains
failing after two focused attempts. The diagram harness failure, native
Graph prerequisite, narrow-width review, keyboard selection, and outbound
warning/re-confirmation evidence remain open. V0.29.0 remains open.

## Plan Corrections

The blueprint did not identify that Windows `listProjectFiles` entries use
native backslashes while the Reveal request is slash-normalized; this caused
the nested-only failure. The command and Help tests also retained labels,
search assumptions, and topic wording that no longer matched the accepted
Sprint 0170 behavior. The active-document test additionally assumed a native
prompt although the current UI uses inline rename. No product contract or
scope change was made.
