# Sprint 0162 Builder Evidence: Desktop Graph RPC and UI Residual Diagnosis

## Outcome

Sprint 0162 completed its permitted read-only checks and is closed with the
live graph reproduction blocked. The graph UI harness passed 9/9 and the
graph service test passed 8/8. All six residual files were run once, serially,
with one worker: 5 passed, 6 failed, and 1 skipped. Each failed assertion
matches its S161 observation; no underlying repair cause was established.

The diagram test changed both inventoried Sprint 112 outputs. Testing stopped
as required. After separate explicit approval, only those two paths were
restored to their pre-run hashes, which were reverified. The other five
residual tests were then run under their own command/output authorizations.

The live graph timeout diagnosis is blocked: no sanitized project fixture,
relevant app/webview logs, or verified identity of the executable used for
the reported screenshot was available. No production, test, dependency, or
release code was changed. The graph harness and service checks are not proof
of a native desktop RPC round trip.

## Starting Identity and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-V0.28`
- Revision: `6f60ac9fd005e50693a6ea115e263809a2efdea6`
- Host: Microsoft Windows 11 Home, version `10.0.26300`, build `26300`,
  64-bit
- Desktop package version in `desktop-app/package.json`: `0.27.0`
- Bun: `1.4.5`
- Node: `v24.13.1`
- Playwright package: `1.64.1`
- Browser reported by the diagram harness: `HeadlessChrome 156.0.8078.4`
- The local dev payload at
  `desktop-app/build/dev-win-x64/OpenAMXDesktop-dev` includes
  `bin/launcher.exe` (629,760 bytes; last write
  `2026-12-27T23:27:08.8900636Z`). Its Windows file/product version fields
  are empty. `Resources/metadata.json` identifies the app as
  `dev.openamx.desktop`, channel `stable`, hash `bi9aqzmp0kst`; it does not
  identify a repository revision.
- No OpenAMX/Electrobun process was running. This executable was not launched
  or established as the build shown in the screenshot. The screenshot title
  reported by the Architect pack (`V0.27.0`) is not sufficient to establish
  its build revision.
- `OPENAMX_NATIVE_CDP_URL` was unset. The packaged WebView2 diagram test was
  therefore skipped.
- `planning/ROADMAP.md` is absent; no roadmap row was changed.

At the start of this Builder session, the Architect pack's planning changes
were already present in the worktree: `planning/STATUS.json`,
`planning/decisions.md`, `planning/plan-openamxV28MasterSprintPlan.md`,
`planning/questions.md`, `planning/state.md`, and the four S162 sprint-pack
files. Those pre-existing pack contents were retained; only the permitted
S162 planning sections were updated.

## Graph Path and Reproduction Boundary

Read-only inspection established this application path:

1. `ProjectGraphView.vue` calls `getProjectGraph()`. A failed response or
   thrown request is shown as a graph-load error.
2. Only after graph success does it call `getProjectGraphState()`. That
   request has a separate saved-state error and otherwise supplies the graph
   revision, positions, and viewport.
3. The component then builds the Vue Flow nodes and edges. A rendering
   exception has its own render-error state.
4. `setProjectGraphState()` is scheduled after node movement or viewport
   changes, with a 250 ms debounce; save errors are handled separately.

The Bun request handler in `src/bun/index.ts` registers the desktop service
request methods with Electrobun RPC. `getProjectGraph()` in
`src/bun/desktopService.ts` enumerates project files and calls
`buildProjectGraph`; graph building reads and analyzes project files.
`getProjectGraphState()` reads the project configuration, while
`setProjectGraphState()` updates it by revision. These source paths distinguish
the application operations, but do not identify which request timed out in
the reported native run.

The literal `RPC request timed out` was not found in the searched
`desktop-app/src` files. No operation-level runtime log or native reproduction
was available. It would be speculative to attribute the timeout to graph
enumeration, graph-state loading, rendering, state saving, or the RPC
transport. No instrumentation was added.

The user reported that a sanitized fixture and relevant runtime logs were
unavailable. The exact request to unblock live diagnosis is:

- a sanitized minimal project fixture sufficient to open Graph view, with
  private project data and paths removed;
- app/main-process and webview logs covering project open, Graph view entry,
  and the timeout, with timestamps and any logged RPC operation/request ID;
- the exact executable/build identity and repository revision used for the
  reported timeout, plus the exact action taken immediately before it.

Do not access the unrelated project path shown in the screenshot.

## Seven-Row Evidence Matrix

| Case | S162 current outcome and exact failure | Supported evidence and confidence | Owner / proposed follow-up boundary |
| --- | --- | --- | --- |
| Graph RPC timeout | **Live reproduction blocked.** The operation that emitted `RPC request timed out` is unknown. The graph UI harness passed 9/9; the service test passed 8/8. | Static source distinguishes graph load, saved-state load, render, and save. Neither the mock harness nor direct service test exercises the native webview-to-Bun RPC transport. No fixture, runtime logs, or verified target build. **Confidence: blocked/low.** | Owner unassigned until traced. Obtain the fixture, logs, and build identity; then follow `getProjectGraph`, `getProjectGraphState`, render, and `setProjectGraphState` separately. Keep the live reproduction distinct from both existing tests. |
| Diagram playback | **Rechecked once:** 4 passed, 1 failed, 1 skipped; command exit 1. At `diagram-playback.pw.ts:530`, expected `AMXD011` in the last `.runtime-status`; received `Preview reflects the current buffer.` | Matches the S161 assertion/result. S161's comparison found the failing injected-preview bridge path did not use the S160 `openDocument` correction or changed Explorer path. This does not establish a root cause. **Confidence: high for outcome; low for cause.** | Product Owner to assign diagram-runtime follow-up. Keep `diagram-playback.pw.ts` as the focused test; do not pre-scope a code correction from this assertion alone. |
| Help topic inventory | **Rechecked once:** 1 passed, 1 failed; command exit 1. `help-center.pw.ts:52` expected 17 topic IDs, observed 18. | Matches S161. S161 found S160 changed wording of an existing topic and added no topic ID; the cause remains unassigned. **Confidence: high for outcome; low for cause.** | Product Owner / Help Center topic inventory. Focused test is `help-center.pw.ts`; no source correction is justified yet. |
| Chart data table | **Rechecked once:** 0 passed, 1 failed; command exit 1. `html-chart-security.pw.ts:71` expected more than 100 rows, observed 0; the browser reported no errors and 10 chart nodes. | Matches S161. S161 found no S160 changes to chart rendering or table generation. This does not establish the actual cause. **Confidence: high for outcome; low for cause.** | Product Owner / chart-rendering area. Focused test is `html-chart-security.pw.ts`; do not define a correction until the owning code path is diagnosed. |
| Export format | **Rechecked once:** 0 passed, 1 failed; command exit 1. `shell-components.pw.ts:54` expected `Saved report.html`, observed `Saved report.pdf (256 bytes)`. | Matches S161. S161 compared the failure with S160 panel-layout changes and found no export-selection/implementation change. **Confidence: high for outcome; low for cause.** | Product Owner / export behavior. Focused test is `shell-components.pw.ts`; no correction is justified by the assertion alone. |
| V0.13 editor focus | **Rechecked once:** 0 passed, 1 failed; command exit 1. `v13-language-editor.pw.ts:122` expected the source editor to be focused after focusing the outline toggle and pressing Tab; it was inactive. | Matches S161. S161 found no S160 change to CodeMirror or outline behavior. **Confidence: high for outcome; low for cause.** | Product Owner / editor-focus behavior. Focused test is `v13-language-editor.pw.ts`; no correction is justified by the assertion alone. |
| V0.27 signature help | **Rechecked once:** 0 passed, 1 failed; command exit 1. `v27-native-api-editor.pw.ts:60` expected `.editor-signature-help` to be visible; the element was absent. | Matches S161. S161 found no S160 change to CodeEditor or signature-help logic. **Confidence: high for outcome; low for cause.** | Product Owner / native API signature-help behavior. Focused test is `v27-native-api-editor.pw.ts`; no correction is justified by the assertion alone. |

All six residual files now have one current S162 result. The five S161
causality comparisons remain intact; rerunning the assertions did not
establish implementation causes or change their S160 classification.

## Exact Commands and Results

Commands run from `desktop-app`:

| Exact command | Result |
| --- | --- |
| `bun test src/bun/projectGraph.test.ts` | Exit 0; 8 passed, 0 failed, 45 expectations, one file. |
| `bun run test:ui -- tests/ui/document-graph-view.pw.ts --workers=1` | User authorized one run; exit 0; 9 passed. This is the mock Vite harness, not native desktop RPC. |
| `bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1` | User authorized one run; exit 1; 4 passed, 1 failed, 1 skipped. Failure is the `AMXD011` runtime-status assertion described above. Both protected S112 outputs changed; testing stopped until separate restore approval, after which the remaining residual files ran under their own gates. |
| `bun run test:ui -- tests/ui/help-center.pw.ts --workers=1` | User authorized one run; exit 1; 1 passed, 1 failed. Expected 17 help topic IDs, observed 18. |
| `bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1` | User authorized one run; exit 1; 0 passed, 1 failed. Expected more than 100 chart data rows, observed 0. |
| `bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1` | User authorized one run; exit 1; 0 passed, 1 failed. Expected `Saved report.html`, observed `Saved report.pdf (256 bytes)`. |
| `bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1` | User authorized one run; exit 1; 0 passed, 1 failed. The source editor was inactive after the outline-focus/Tab sequence. |
| `bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1` | User authorized one run; exit 1; 0 passed, 1 failed. `.editor-signature-help` was absent. |

From the repository root, before this evidence update:

- `git diff --check`: exit 0. Git reported a line-ending warning for the
  changed S112 raw JSON file (`LF will be replaced by CRLF the next time Git
  touches it`).
- `git rev-parse HEAD`: `6f60ac9fd005e50693a6ea115e263809a2efdea6`.
- `git status --short` showed the existing Architect-pack planning changes
  and these test-created tracked modifications:
  - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
  - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`

After the S162 planning/evidence updates:

- Before the authorized restoration, `git diff --check` exited 0 and warned
  that the changed S112 raw JSON would be converted from LF to CRLF on a
  future Git touch.
- `git status --short --untracked-files=all`: exit 0. The final worktree had
  S162 edits in `planning/ARCHITECT_BRIEFING.md`, `planning/STATUS.json`,
  `planning/decisions.md`, `planning/questions.md`, and `planning/state.md`;
  the pre-existing `planning/plan-openamxV28MasterSprintPlan.md` modification;
  the four pre-existing untracked S162 pack files; and this untracked
  `builder-evidence.md`. There were no staged changes and no application,
  source, test, dependency, release, or protected-output modifications.
- `git diff --cached --name-status`: no output; exit 0.
- Final verification after the restore and documentation updates:
  `git diff --check` exited 0 with no warning; `git status
  --short --untracked-files=all` exited 0; `git diff --cached --name-status`
  had no output; `git rev-parse HEAD` returned
  `6f60ac9fd005e50693a6ea115e263809a2efdea6`; `planning/STATUS.json` parsed
  as valid JSON. Both protected outputs were clean at their baseline hashes.
- `git rev-parse HEAD`: `6f60ac9fd005e50693a6ea115e263809a2efdea6`.
- `planning/STATUS.json` parsed as valid JSON.
- After the diagram output change, with separate explicit approval,
  `git restore -- planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`
  exited 0. Both hashes matched their pre-run baselines. Protected-file
  status and hashes were checked after each later UI command and remained
  clean and unchanged.

## Protected Output Delta

Both protected files were clean before the authorized diagram test. That
test changed them. After separate explicit approval, only these two paths
were restored, and the original hashes were verified. No other output was
restored or cleaned.

| Protected path | Pre-run SHA-256 | Post-run SHA-256 |
| --- | --- | --- |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` | `9C63EB2AE5167DB29C06A6AA4B84719AA525018551D89D0C693D8B3D9477421D` |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` | `B679E3F78F29F9682C47543D594CE4AA16995D2AF6858B77B688EBEF8AB003DB` |

The restoration returned both files to the pre-run hashes above. The other
pre-existing S112 outputs inventoried for the diagram command did not change.
The two native-preview screenshots were absent both before and after because
`OPENAMX_NATIVE_CDP_URL` was unset. Playwright outputs and attachments are
under `desktop-app/test-results/`.

## Changed Files and Scope

- Added this S162 evidence file.
- Updated only the S162 entries in `planning/state.md`,
  `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`,
  and `planning/ARCHITECT_BRIEFING.md`.
- The two protected S112 generated evidence files changed during the
  authorized diagram test and were restored to their baselines only after
  separate explicit approval.
- No application, source, test, dependency, release, S160, or S161 files were
  edited. No temporary instrumentation was added.

## Follow-Up and Plan Corrections

Do not prepare a repair sprint from the screenshot or mock/service results.
The graph diagnosis remains blocked until the sanitized project, relevant
logs, and actual target-build identity are provided. All six residual files
now have one authorized S162 result, but their assertion outcomes do not
establish root causes or justify a repair grouping. Route them to their
owning areas for evidence-based follow-up; do not broaden into implementation.

**Plan corrections:** None — the plan held. Its protected-output stop rule
was triggered as written and satisfied through separate disposition before
the remaining checks resumed. Missing fixture/log/build identity still
blocks live graph diagnosis; it does not justify guessing at a repair or
altering the plan in the Builder session.
