# Sprint 0160 Builder Evidence

## Stage 1 Checkpoint (2026-12-27)

Stage 1 Explorer implementation and focused verification are complete. At
that checkpoint, operator visual review was pending and Stage 2 splitter
reproduction and implementation had not started.

### Changed files

- `desktop-app/src/mainview/components/ProjectExplorer.vue`
- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/app.css`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`
- `desktop-app/tests/ui/resizable-runtime.pw.ts`
- `desktop-app/tests/ui/css-editor.pw.ts`
- `desktop-app/tests/ui/document-graph-view.pw.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`
- `desktop-app/tests/ui/project-explorer-paths.pw.ts`
- `desktop-app/tests/ui/workbench-comfort.pw.ts`
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- `desktop-app/playwright.config.ts` (separate approved Windows startup
  correction only)
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md`

The Explorer uses the Reka UI tree primitives already present in the desktop
dependencies. No dependency, RPC, filesystem, or persistence-schema changes
were made. No `App.vue` change was made during Stage 1; its separate Stage 2
change is recorded below.

### Validation

Environment: Windows; Bun 1.4.5; Vite 6.4.3; Node v24.13.1 as reported by
Vite. The Playwright UI runs used the existing Sprint 042 workflow harness.

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run typecheck` | `desktop-app` | Exit 0; `hutch electrobun prepare` completed and `vue-tsc --noEmit` passed. |
| `bun run test:ui -- tests/ui/project-explorer-workflows.pw.ts` (first run) | `desktop-app` | Exit 1 before tests/assertions. Windows rejected the configured `./node_modules/.bin/vite` web-server command: `'.' is not recognized as an internal or external command, operable program or batch file.` |
| `bun run vite --version` | `desktop-app` | Exit 0; resolved local Vite 6.4.3 (`win32-x64`, Node v24.13.1). |
| `bun run test:ui -- tests/ui/project-explorer-workflows.pw.ts` (after the separately approved startup correction) | `desktop-app` | Exit 0; 6 passed, 0 failed; assertions ran; 14.4 seconds. |
| `bun run typecheck` | `desktop-app` | Exit 0 after the responsive narrow-rail adjustment. |
| `bun run test:ui -- tests/ui/project-explorer-workflows.pw.ts` (final Stage 1 verification) | `desktop-app` | Exit 0; 6 passed, 0 failed; assertions ran; 9.8 seconds. These are the same six tests, not twelve distinct tests. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. |

The approved Playwright change is limited to `desktop-app/playwright.config.ts`:
the web-server command now invokes the installed Vite CLI through
`bun run vite`, with its existing config, host, port, and strict-port options
unchanged. The original pre-assertion failure is retained above.

### Direct visual review

Reviewed the real-App harness at 1280x800 and 700x800.

- At 1280px, the expanded tree showed the root and nested `libraries` and
  `reports` folders; counts, search, and all three toolbar actions fit. The
  active `report.amx` was visibly highlighted. Long names truncate with an
  ellipsis while file kinds remain visible.
- At 700px, the responsive stacked Explorer kept counts, search, and toolbar
  visible. Its panel was 678px wide and 117px high, with the expanded tree
  available by scrolling inside the Explorer. Searching `PREVIEW` showed the
  matching `preview.html` and its expanded `reports` ancestor.
- The minimized rail showed all actions at 1280px. At 700px, the rail now
  lays out the expand, Graph, and Project Files controls horizontally inside
  its 44px row; each control was visible and within the panel bounds.
- Minimizing the Explorer emitted the existing workbench warning
  `Invalid layout total size ... Layout normalization will be applied` at
  both widths. This stage did not diagnose or change the workbench splitter;
  carry the warning into Stage 2 reproduction.

## Stage 1 Plan Corrections

The plan held. The existing Reka UI tree primitive was suitable and required
no new dependency. Visual review showed that the collapsed rail's original
vertical arrangement did not fit the responsive 44px row; the Explorer CSS
now arranges those controls horizontally at stacked workbench widths. The
workbench normalization warning remains for Stage 2 investigation.

## Stage 2 Read-only Splitter Diagnosis (2026-12-27; before code approval)

No Stage 2 source or test files have been changed.

At 1024x720 in the real-App workflow harness, minimizing the Explorer left a
single physical resize handle between the editor and context panels, but
reported `aria-controls="explorer-panel"` and `aria-valuenow="5"`. The
panel widths were 48px, 414px, and 528px. Keyboard Home/End/ArrowRight and a
40px pointer drag left those widths unchanged.

The cause is the conditional removal of the Explorer resize handle in
`App.vue` while retaining all three panels. Reka UI's
`getResizeHandlePanelIds` maps each resize handle's DOM index to the same
index in the panel array (`panels[index]` and `panels[index + 1]`). With the
first handle removed, the remaining editor/context handle becomes handle
index 0 and is incorrectly paired with the fixed-size Explorer/editor
panels. Since the Explorer's min and max are both its collapsed width, that
pair cannot resize. This also explains the incorrect collapsed handle
accessibility values.

The reproduction emitted
`Invalid layout total size: 4.887983706720977%, 33.59674134419552%, 44%.`
The collapsed Explorer percentage replaces the expanded percentage, but
`defaultEditorPercent` still subtracts the expanded Explorer percentage.
The resulting defaults therefore do not sum to 100 and Reka UI normalizes
them. A related `onPanelLayout` trace shows that a successful resize while
collapsed would overwrite the saved expanded Explorer width with the
collapsed width; preserve the last expanded width when persisting such a
layout.

The proposed Stage 2 code gate covers only `App.vue`, `app.css`, and
`tests/ui/resizable-runtime.pw.ts`: retain a disabled, non-visible first
handle slot; calculate defaults from the active collapsed/expanded Explorer
size; preserve the saved expanded width; and add minimized/restored keyboard
and pointer resize assertions with min/max and persistence checks.

## Stage 2 Builder Checkpoint (2026-12-27)

Implemented the approved Stage 2 plan in:

- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/app.css`
- `desktop-app/tests/ui/resizable-runtime.pw.ts`

The first Explorer handle remains in the group as hidden, disabled, and
untabbable while minimized, preserving panel-index mapping for the visible
editor/context handle. Collapsed editor and Graph defaults now use the active
Explorer share and total 100%. Collapsed layout events no longer overwrite
the saved expanded Explorer width. The regression asserts actual panel
geometry changes after pointer and keyboard input while minimized and
restored, checks bounds, validates handle mapping and restored Explorer
width, and rejects the previous normalization warning.

### Stage 2 focused verification

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run typecheck` | `desktop-app` | Exit 0; `hutch electrobun prepare` completed and `vue-tsc --noEmit` passed. |
| `bun run test:ui -- tests/ui/resizable-runtime.pw.ts` | `desktop-app` | Exit 0; 3 passed, 0 failed; assertions ran; 7.3 seconds. |

### Stage 2 direct visual review

Reviewed the real-App harness at 1280x800 and 700x800.

- At 1280px, expanded, minimized, and restored Explorer panel widths were
  220px, 48px, and 220px. The minimized Explorer handle was hidden and
  untabbable; the visible editor/context handle remained correctly located.
  No layout-normalization warning occurred.
- At 700px, the stacked workbench retained its existing layout. The expanded
  Explorer showed counts, toolbar, and search above its scrollable tree. The
  minimized rail displayed all three actions horizontally within its 44px
  row. The editor and context panes remained visible.
- Pointer and keyboard splitter changes were verified by the focused
  automated regression, separately from this visual inspection.

The operator accepted the Stage 2 visual checkpoint before integrated
verification; command results follow.

## Integrated Verification First Run (2026-12-27)

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run typecheck` | `desktop-app` | Exit 0; desktop typecheck passed. |
| `bun run test` | `desktop-app` | Exit 0; 9 passed, 0 failed, 116 expectations. Typed RPC/webview boundary check passed 4 assertions; additional service/workflow contracts passed. |
| `bun run build:web` | `desktop-app` | Exit 0; offline diagram runtime, Vite build, guide staging, worker bundle, native Sharp runtime, and PDF fonts completed. Vite emitted a non-fatal warning that the main chunk exceeds 500 kB. |
| `bun run test:ui` (first full run) | `desktop-app` | Exit 1; 85 tests using 8 workers: 70 passed, 14 failed, 1 skipped; assertions ran. |

Eight of the 14 UI failures across five files are directly connected to the
Explorer/toolbar/help workflows: `css-editor.pw.ts` expects an exact `New CSS`
button rather than the existing Project Files > New > CSS file path;
`document-graph-view.pw.ts` has two failures (icon-only toolbar text and old
help wording); `initial-active-document.pw.ts` has two failures (file
selectors still require button roles); `project-explorer-paths.pw.ts` expects
the removed grouped DOM; and `workbench-comfort.pw.ts` has file selectors
requiring button roles. At this first-run point, no edits had been made; the
separate test gate and its results follow.

The other six failures are preserved without repair: `diagram-playback`
expected an AMXD011 runtime status but received a completed preview;
`help-center.pw.ts` expects 17 topics but sees 18; `html-chart-security`
expected over 100 data rows but saw 0; `shell-components` expected HTML but
received PDF export status; and the V0.13 focus and V0.27 signature-help
tests failed their assertions. No causal link to the Sprint 160 changes has
been identified.

At this first-run checkpoint, final whitespace validation and the approved
full-suite rerun were still pending.

## Dependent UI Test Gate and Focused Rerun

The Lead Developer approved a five-file, test-only gate to align old
Explorer/CSS/help assertions with the approved tree and toolbar:

- `desktop-app/tests/ui/css-editor.pw.ts`
- `desktop-app/tests/ui/document-graph-view.pw.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`
- `desktop-app/tests/ui/project-explorer-paths.pw.ts`
- `desktop-app/tests/ui/workbench-comfort.pw.ts`

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run test:ui -- tests/ui/css-editor.pw.ts tests/ui/document-graph-view.pw.ts tests/ui/initial-active-document.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/workbench-comfort.pw.ts --workers=1` | `desktop-app` | Exit 1; 22 tests using 1 worker: 20 passed, 2 failed. The graph, CSS, path, and workbench comfort cases passed. |

Both remaining failures are in `initial-active-document.pw.ts`: after opening
`second.amx`, the harness preview remains on `3` rather than the expected
`5`. Read-only tracing found `mockRpc.openDocument` assigns `activePath`
before requesting `sourceForPath(activePath)`; the helper then treats that
path as the current document and returns the prior `currentText`. The
production `App.vue` path is unchanged. A separate one-file gate for the
harness fixture was approved to resolve changed-path content before updating
the active path.

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run test:ui -- tests/ui/initial-active-document.pw.ts --workers=1` | `desktop-app` | Exit 0; 7 passed, 0 failed; assertions ran; 24.2 seconds. |

## Final Full UI Rerun and Builder Stop

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run test:ui` (approved final full-suite rerun) | `desktop-app` | Exit 1; 85 tests using 8 workers: 78 passed, 6 failed, 1 skipped; assertions ran; 23.4 seconds. |

The full rerun passed all Explorer, CSS workflow, graph toolbar/help,
initial-active-document, Windows path, workbench comfort, and splitter
regressions. The remaining failures were:

- `diagram-playback.pw.ts`: expected an `AMXD011` runtime status, received a
  completed-preview status.
- `help-center.pw.ts`: expected 17 topics, observed 18.
- `html-chart-security.pw.ts`: expected over 100 chart data rows, observed 0.
- `shell-components.pw.ts`: expected `Saved report.html`, observed
  `Saved report.pdf`.
- `v13-language-editor.pw.ts`: the expected CodeMirror focus was inactive.
- `v27-native-api-editor.pw.ts`: signature-help element was absent.

The first full UI attempt had 14 failures; the approved test updates and
one-file harness correction reduced that result to six. The two full runs
exhausted the Builder's repair budget. No third full run or unrelated repair
was attempted. At that point Sprint 160 awaited disposition; the subsequent
Lead Developer closeout is recorded below.

The full UI suite also regenerated two tracked files outside S160, both clean
before testing:

- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`

They are outputs written by `tests/ui/diagram-playback.pw.ts`; no manual edits
were made. With explicit operator approval, only these two paths were
restored to their committed contents. The final
`git diff --check` exited 0 with no whitespace errors.

## Lead Developer Disposition (2026-12-28)

Following Sprint 161's isolated triage, the Lead Developer directed Sprint
160 and V0.28 feature implementation to close. The six failures remain
unresolved attention residuals: the full UI suite is not green, and there is
no complete pre-S160 baseline to call them pre-existing. No code/test changes
or additional test runs were authorized by this disposition. Release,
deployment, and platform readiness remain separate.
