# Sprint 0167 Builder Evidence

## Closeout outcome

Sprint 0167 is closed. The five scoped UI rows passed their focused
regressions, the native Graph path passed on the current committed
application revision, and the deferred desktop/root checks passed. The
signature-help correction is confined to the Vite test mock and test cursor
sequence; native signature-help service code and CodeEditor were unchanged.
V0.28.1 remains open for its separate final integrated acceptance. The
unknown historical Graph executable remains unidentified.

## Replan execution and signature-help finding

- Resumed at committed HEAD
  `05324d988e3ae6398240ad27fd1fa87f44652f7d` on
  `feat/create-V0.28`; the worktree was clean at start.
- Added `editorSignatureHelpFacts` to the Vite mock's cursor-analysis path
  and mapped its signatures, overloads, and active parameter into
  `TextAnalysis.signatureHelp`.
- The first post-mock UI rerun still failed. Diagnostic evidence showed the
  DOM cursor at offset `83`, while `[2]` starts at source offset `114`; no
  cursor-position RPC request was emitted. The completion popup was still
  active after checking `inv`. Dismissing it with Escape before clicking
  `[2]` allowed CodeMirror to move the cursor and issue the signature-help
  request. The unchanged active-`x2` UI assertions then passed.
- This was a test interaction correction, not a native editor/service defect.
  The temporary diagnostic instrumentation was removed from the test after
  collecting its evidence.

## Current native package identity

- Exact committed revision reported by the native test:
  `05324d988e3ae6398240ad27fd1fa87f44652f7d`.
- Package version: `0.27.0`; build folder:
  `desktop-app/build/sprint0167-native-final`.
- `OpenAMX Desktop-Setup.tar.zst` SHA-256:
  `9B86D8869A6C3E0D972E0E8330700F7BE41E84EB95569C0A5EFD6BEEFB3B4DAE`.
- At build time, uncommitted changes were limited to the Vite mock,
  signature UI test, and planning status. The Electrobun build inputs use
  the committed application sources; the mock/test files are not bundled
  into the production app.
- Windows; Bun `1.4.5`; Node `v24.13.1`; desktop Playwright `1.64.1`.
  The package was run with an isolated WebView2 profile and test-only CDP
  endpoint `127.0.0.1:9239`. The app process was stopped after the test.

## Final focused results

Previously passing outputs for diagram, Help, Export, and focus remain
preserved in the historical pause section below. The final signature-help
and current-revision Graph reruns used new, absent output directories:

| Test | Output | Result |
| --- | --- | --- |
| V0.27 signature-help editor test | `test-results\sprint0167-signature-help-acceptance-retry1` | Exit 0; 1 passed, 0 failed, 0 skipped; multiple `an.add` overloads and active parameter `x2` verified. |
| Current-revision native Graph | `test-results\sprint0167-graph-native-current` | Exit 0; 1 passed, 0 failed, 0 skipped; two nodes rendered, no graph issues, dragged state restored after Graph re-entry. |

The failed post-mock and diagnostic runs remain preserved at
`test-results\sprint0167-signature-help-acceptance`,
`test-results\sprint0167-signature-help-diagnosis-after-mock`, and
`test-results\sprint0167-signature-help-diagnosis-after-mock-retry1`.

## Current native Graph operation evidence

The test-created project contained two AMX files and no sensitive data.
`graph-rpc-evidence.json` records:

| Operation | Duration | Result |
| --- | ---: | --- |
| `getProjectGraph` | 80.9 ms | `ok`; `file:report.amx` and `file:secondary.amx`, zero issues. |
| Initial `getProjectGraphState` | 24.0 ms | `ok`; empty state and revision returned. |
| Post-drag state polls | 17.1 ms, 4.7 ms, 13.7 ms | `ok`; final poll found the persisted node position. |
| `setProjectGraphState` | 7.5 ms | `ok`; `file:secondary.amx` saved at `(343, 42)`. |
| Reloaded `getProjectGraphState` | 6.9 ms | `ok`; the same position returned after Graph was reopened. |

The retained operation record is
`desktop-app/test-results/sprint0167-graph-native-current/project-graph-native.pw.ts-2ad88-es-and-restores-graph-state/graph-rpc-evidence.json`.
This proves only the current package path; it does not identify or repair the
historical Graph timeout.

## Exact validation commands and results

From `desktop-app`:

```powershell
bun run test:ui --workers=1 --grep "desktop CodeMirror presents native completions and every active signature overload" --output test-results\sprint0167-signature-help-acceptance-retry1
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
bun run build
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
$env:OPENAMX_NATIVE_CDP_URL = 'http://127.0.0.1:9239'
bun run test:ui --workers=1 --grep "native Graph RPC loads, saves, and restores graph state" --output test-results\sprint0167-graph-native-current
bun run typecheck
bun run test
bun run build:web
```

- Signature-help UI command -> exit 0; 1 passed, 0 failed, 0 skipped.
- Native package build -> exit 0; included the web build. Vite emitted its
  non-fatal large-chunk advisory.
- Native Graph UI/RPC command -> exit 0; 1 passed, 0 failed, 0 skipped.
- Desktop `bun run typecheck` -> exit 0.
- Desktop `bun run test` -> exit 0; 9 passed, 0 failed, 116 expectations;
  typed RPC/webview and service contract checks passed.
- Desktop `bun run build:web` -> exit 0; Vite transformed 4,130 modules,
  worker/guide/native runtime staging completed, with the same non-fatal
  large-chunk advisory.

From the repository root:

```powershell
bun run build
bun run test
git diff --check
git status --short --untracked-files=all
```

- Root `bun run build` -> exit 0; offline diagram runtime PASS for 11 inputs
  and TypeScript build completed.
- Root `bun run test` -> exit 0; 876 passed, 0 failed, 6,976 expectations
  across 59 files.
- Final `git diff --check` -> exit 0.

## Protected outputs and artifact preservation

The two protected Sprint 112 outputs remain byte-identical:

| Protected file | SHA-256 |
| --- | --- |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` |

All prior and current `test-results/sprint0167-*` directories were retained.
The isolated final native package remains under
`desktop-app/build/sprint0167-native-final`; its test profile and running
process were removed after the test.

## Changed files at closeout

- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- `desktop-app/tests/ui/v27-native-api-editor.pw.ts`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/sprints/0167-v0281-residual-issue-repair/builder-evidence.md`

Earlier Sprint 0167 application/test changes are already part of the current
committed revision. No commit was created in this resumed session.
`planning/ROADMAP.md` is absent; the current V0.28.1 master plan was updated
instead.

## Plan corrections

The Vite mock response alone did not make the test issue a cursor-position
request: the autocomplete popup remained open and the click left the caret at
83 rather than the second argument at offset 114. Dismissing the popup before
the click fixed the test interaction without changing product signature
behavior. The earlier Windows file-selector discovery issue remains
documented; the accepted commands use exact title filters.

## Recommended next Architect action

**Do**: Plan the remaining final integrated acceptance matrix for V0.28.1.
**Owner**: Architect, with Lead Developer approval.
**Decision**: Keep V0.28.1 open until the full repository/UI/theme/VS Code
acceptance is completed with zero failures and zero skips.

---

## Historical Builder Pause Evidence

The records below preserve the state before the Architect's scope amendment.
They remain useful for the earlier diagnostic attempts but are superseded by
the closeout evidence above.

## Outcome

Sprint 0167 is paused at the Lead Developer's request, awaiting an Architect
replan for the signature-help UI boundary. The approved diagram-output,
Help/Export, outline-focus, and native Graph work is implemented and its
focused checks pass. The signature-help UI test fails because the Vite
workflow mock returns no `signatureHelp`; the implicated mock is outside the
current Builder-Owned Areas and was not changed. Sprint 0167 and V0.28.1 are
not closed.

## Starting identity and environment

- Repository branch: `feat/create-V0.28`.
- Starting revision: `1743908273c495159550efd02d452705b923170d`.
- Starting worktree: clean.
- Windows; Bun `1.4.5`; Node `v24.13.1`; desktop Playwright `1.64.1`.
- Native package built from the current checkout into
  `desktop-app/build/sprint0167-native`; package version `0.27.0`.
- Package archive SHA-256:
  `669492BB3980053FAB740CE0F73BA491C516BAE462DE1F21EE6D0867E1CE5AE1`.
- Native test connected over the isolated WebView2 CDP endpoint on
  `127.0.0.1:9238` to the package extracted from that archive. An isolated
  profile was used; the app process and profile were stopped/removed after
  the run.

## Implemented approved work

- `diagram-playback.pw.ts` now routes every generated fixture, screenshot,
  measurement JSON, and corrupt HTML write through the current Playwright
  test's unique output path. Sprint 112 and Sprint 080 inputs remain
  read-only.
- Help test expectations cover all 18 topics, including
  `language-v0.27`; Help content states HTML is the initial Export default.
- Export opens with HTML and a `.html` filename; the focused test verifies
  both before export.
- Forward Tab from the outline toggle focuses CodeMirror through the
  existing editor focus API; Shift+Tab remains unhandled by the new route.
- Added a native Graph test using a test-created temporary project. It fails
  explicitly when CDP is unavailable and removes only its own temporary
  directory.

## Signature-help diagnosis and scope boundary

The V0.27 UI test fails with `.editor-signature-help` absent. It runs against
the Vite workflow mock, not the native desktop RPC service. The CodeEditor
emits a cursor offset and App requests analysis for that offset, but
`spikes/sprint042-workflow-harness/src/mockRpc.ts`'s `analyzeBufferText`
returns diagnostics, completions, highlights, and symbols without a
`signatureHelp` field. The real native service implementation calls
`editorSignatureHelpFacts`, and the existing native API/RPC contract tests
contain checks for `an.add` overloads and active parameter 1. The actual
numeric cursor offset was not logged in this run.

Because `mockRpc.ts` is not listed in Sprint 0167's Builder-Owned Areas, no
attempt was made to change it. The Lead Developer selected “await Architect
replan”; no further signature-help implementation should occur until the
written scope is amended.

## Focused UI and native results

All UI commands below ran from `desktop-app`, serially with one worker. Each
output path was checked absent before its run and was not reused.

| Command selector / output | Result |
| --- | --- |
| Diagram lifecycle title filter; `test-results\sprint0167-diagram-diagnosis-retry1` | Exit 0; 1 passed, 0 failed, 0 skipped. |
| Help titles `bundled help keeps stable topics|help frame stays viewport-bounded`; `test-results\sprint0167-help` | Exit 0; 2 passed, 0 failed, 0 skipped. |
| Export title `runtime panel preserves details, job, output and bottom-only layout`; `test-results\sprint0167-export` | Exit 0; 1 passed, 0 failed, 0 skipped. |
| Focus diagnosis; `test-results\sprint0167-focus-diagnosis` | Exit 1; 0 passed, 1 failed, 0 skipped at the editor-focus assertion. |
| Focus acceptance after correction; `test-results\sprint0167-focus-acceptance` | Exit 0; 1 passed, 0 failed, 0 skipped. |
| Signature-help diagnosis; `test-results\sprint0167-signature-diagnosis` | Exit 1; 0 passed, 1 failed, 0 skipped because `.editor-signature-help` was absent. |
| Native Graph title filter; `test-results\sprint0167-graph-native` | Exit 0; 1 passed, 0 failed, 0 skipped. |

The first diagram invocation used the exact handoff command's Windows
backslash file selector and exited 1 with `No tests found`. Its output
directory remains preserved. The retry omitted the file argument and used
the exact test-title `--grep`; it ran one test and passed. The
`test-results\sprint0167-diagram-diagnosis` directory was not reused.

### Exact commands

From `desktop-app`, all Playwright commands used one worker:

```powershell
bun run test:ui --workers=1 --grep "AMXD009, AMXD010 and AMXD011 clear only the failed diagram and recover without stale geometry" --output test-results\sprint0167-diagram-diagnosis tests\ui\diagram-playback.pw.ts
bun run test:ui --workers=1 --grep "AMXD009, AMXD010 and AMXD011 clear only the failed diagram and recover without stale geometry" --output test-results\sprint0167-diagram-diagnosis-retry1
bun run test:ui --workers=1 --grep "bundled help keeps stable topics|help frame stays viewport-bounded" --output test-results\sprint0167-help
bun run test:ui --workers=1 --grep "runtime panel preserves details, job, output and bottom-only layout" --output test-results\sprint0167-export
bun run test:ui --workers=1 --grep "desktop CodeMirror exposes V0.13 diagram language services and outline" --output test-results\sprint0167-focus-diagnosis
bun run test:ui --workers=1 --grep "desktop CodeMirror exposes V0.13 diagram language services and outline" --output test-results\sprint0167-focus-acceptance
bun run test:ui --workers=1 --grep "desktop CodeMirror presents native completions and every active signature overload" --output test-results\sprint0167-signature-diagnosis
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native'
$env:OPENAMX_NATIVE_CDP_URL = 'http://127.0.0.1:9238'
bun run test:ui --workers=1 --grep "native Graph RPC loads, saves, and restores graph state" --output test-results\sprint0167-graph-native
bun run typecheck
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native'
bun run build
```

From the repository root, `git diff --check` -> exit 0. Commands explicitly
deferred at pause are listed under Other validation evidence.

### Native Graph operation evidence

The new regression ran against revision
`1743908273c495159550efd02d452705b923170d`, desktop package version `0.27.0`,
from `build\sprint0167-native`. It opened a two-file synthetic project,
rendered two graph nodes with no graph issues, dragged `file:secondary.amx`,
saved state through native RPC, and verified the position after leaving and
re-entering Graph view.

| Operation | Duration | Result |
| --- | ---: | --- |
| `getProjectGraph` | 66.7 ms | `ok`; two expected nodes, zero edges, zero issues. |
| Initial `getProjectGraphState` | 6.4 ms | `ok`; empty saved state and revision returned. |
| Post-drag state polls | 13.2 ms, 12.9 ms, 4.5 ms | `ok`; final poll found the persisted node position. |
| `setProjectGraphState` | 13.4 ms | `ok`; saved `file:secondary.amx` at `(343, 42)`. |
| Reloaded `getProjectGraphState` | 9.4 ms | `ok`; same position returned after Graph was reopened. |

The operation evidence is retained at
`desktop-app/test-results/sprint0167-graph-native/project-graph-native.pw.ts-2ad88-es-and-restores-graph-state/graph-rpc-evidence.json`.
This result establishes the current package path only; the historical Graph
executable remains unidentified.

## Other validation evidence

- From `desktop-app`, `bun run typecheck` -> exit 0.
- From `desktop-app`,
  `$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native'; bun run build`
  -> exit 0. This includes `build:web`; Vite emitted the existing
  >500 kB chunk advisory.
- From the repository root, `git diff --check` -> exit 0.
- Desktop `bun run test`, standalone `bun run build:web`, root `bun run build`,
  root `bun run test`, and the remaining full UI acceptance were deferred at
  the Lead Developer's request to await replanning.

## Protected outputs and retained test outputs

Both protected Sprint 112 files were byte-identical before and after the
diagram test:

| Protected file | SHA-256 |
| --- | --- |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` |

All `test-results/sprint0167-*` directories are retained, including the
initial diagram no-tests output and the focus diagnosis failure. The unique
native build and extracted test package remain under
`desktop-app/build/sprint0167-native`.

## Changed files at pause

- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/CodeEditor.vue`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/diagram-playback.pw.ts`
- `desktop-app/tests/ui/help-center.pw.ts`
- `desktop-app/tests/ui/shell-components.pw.ts`
- `desktop-app/tests/ui/project-graph-native.pw.ts`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/sprints/0167-v0281-residual-issue-repair/builder-evidence.md`

No commit was created. `planning/ROADMAP.md` is absent; the master sprint
plan was not changed because Sprint 0167 is not complete.

## Plan corrections

The sprint omitted the Vite workflow mock from its Builder-Owned Areas even
though the V0.27 UI test depends on that mock for its `analyzeBuffer`
response. The Architect must decide whether to amend the ownership/test
boundary or verify signature presentation through a different scoped route.
The handoff's Windows backslash file selector also failed Playwright test
discovery; the exact title filter was a working alternative.

## Recommended next Architect action

**Do**: Replan signature-help verification, then provide a fresh Builder
handoff and validation command.
**Owner**: Architect, with Lead Developer approval.
**Decision**: Keep the out-of-pack mock untouched and leave Sprint 0167 and
V0.28.1 open until the amended acceptance is met.
