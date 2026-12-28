# Sprint 0167 Builder Pause Evidence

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
