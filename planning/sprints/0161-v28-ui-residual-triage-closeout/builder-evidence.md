# Sprint 0161 Builder Evidence: V0.28 UI Residual Triage and Closeout

## Outcome

- Ran the six named UI test files serially with one worker after explicit
  command/output authorization.
- None of the six failures is attributable to an S160-owned change. No source
  or test files were changed; the six residuals are referred for separate
  Product Owner disposition.
- The isolated runs totaled 5 passed, 6 failed, and 1 skipped. Preserve
  S160's final full-suite result of 78 passed, 6 failed, and 1 skipped; no
  full-suite rerun was made.
- Do not call any residual pre-existing: S158 did not reach UI assertions,
  leaving no complete pre-S160 UI baseline. Sprint 160 remains open pending
  separate Product Owner disposition.

## Environment and Protected-Output Inventory

- Host: Windows; branch `feat/create-V0.28`; worktree was clean before testing.
- Bun 1.4.5; Node v24.13.1; Playwright 1.64.1; test browser user agent
  reported HeadlessChrome 156.0.8078.4.
- Each UI command used `--workers=1` from `desktop-app`. The Playwright config
  runs tests serially and starts the local Vite harness at
  `127.0.0.1:4183`.
- Before the first UI command, both known tracked S112 outputs were clean:

| Protected path | Baseline SHA-256 |
| --- | --- |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` |

The diagram test changed both protected outputs. Testing stopped while those
changes were preserved. After separate explicit approval, only those two
paths were restored with `git restore -- <path> <path>`. Both final hashes
equaled their baselines. No other tracked worktree changes were observed
after the isolated runs.

## Six-Row Causal Disposition

| Residual | Isolated result and failed assertion | S160 causal comparison | Disposition / next owner |
| --- | --- | --- | --- |
| `diagram-playback.pw.ts` | 4 passed, 1 failed, 1 skipped. The desktop preview bridge expected `AMXD011` at the runtime-status assertion; it received `Preview reflects the current buffer.` The failing test injected rendered fixture HTML into the preview iframe. | S160 changed Explorer/workbench layout and corrected mock `openDocument` source ordering. The failing bridge test injects its preview HTML directly; the changed `openDocument` path is not used. The preview diagnostic bridge was not changed by S160. | Unrelated behavior; Product Owner to assign diagram-runtime follow-up. |
| `help-center.pw.ts` | 1 passed, 1 failed. The stable-topic assertion expected 17 IDs but observed 18. | S160 changed the wording of the existing `project-explorer` topic only; the S160 diff adds no topic ID. | Unrelated behavior; Product Owner to assign Help Center topic-inventory disposition. |
| `html-chart-security.pw.ts` | 1 failed. The standalone chart page had 10 chart nodes/canvases and no browser errors, but the chart data table had 0 rows instead of more than 100. | S160 did not change chart rendering, chart data-table generation, or this test. The failing assertion is against standalone generated HTML, not Explorer/workbench UI. | Unrelated behavior; Product Owner to assign chart-rendering follow-up. |
| `shell-components.pw.ts` | 1 failed. The export assertion expected `Saved report.html`; the app reported `Saved report.pdf (256 bytes)`. | S160's `App.vue` changes concern panel sizing and resize-handle alignment; export selection/implementation was not changed. | Unrelated behavior; Product Owner to assign export-format disposition. |
| `v13-language-editor.pw.ts` | 1 failed. After focusing the outline toggle and pressing Tab, the OpenAMX source editor was inactive instead of focused. | S160 did not change CodeMirror or outline behavior. Its CSS changes are Explorer-specific; its App changes concern panel layout and resizing. | Unrelated behavior; Product Owner to assign editor-focus follow-up. |
| `v27-native-api-editor.pw.ts` | 1 failed. The `.editor-signature-help` element was absent after editing the active buffer and placing the cursor in `an.add`. | S160 did not change CodeEditor or signature-help logic. Its mock-RPC change concerns switching documents with `openDocument`; this test opens the project and edits the active buffer. | Unrelated behavior; Product Owner to assign signature-help follow-up. |

All six isolated failures reached their named failing assertions. The skipped
diagram test is the packaged WebView2 case, which requires
`OPENAMX_NATIVE_CDP_URL`; it is not counted as a pass.

## Exact UI Commands and Results

All commands below ran once, serially, from `desktop-app`:

| Exact command | Result |
| --- | --- |
| `bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1` | Exit 1; 6 tests: 4 passed, 1 failed, 1 skipped. |
| `bun run test:ui -- tests/ui/help-center.pw.ts --workers=1` | Exit 1; 2 tests: 1 passed, 1 failed. |
| `bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1` | Exit 1; 1 test: 0 passed, 1 failed. |
| `bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1` | Exit 1; 1 test: 0 passed, 1 failed. |
| `bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1` | Exit 1; 1 test: 0 passed, 1 failed. |
| `bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1` | Exit 1; 1 test: 0 passed, 1 failed. |

The aggregate is 12 tests: 5 passed, 6 failed, 1 skipped. The S112 artifact
restoration command, run from the repository root after approval, was:

```powershell
git restore -- planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png
```

It exited 0. The two final hashes matched the baselines above. After
documentation updates, `git diff --check` exited 0.

## Changed Files

Only planning/evidence files changed for Sprint 0161:

- `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

No source, test, application, dependency, or release files were changed.

## Closeout Boundary

The serial triage found no S160-caused regression and therefore required no
fresh source/test code gate. Retain the existing S160 full-suite result
without a third full run. Request separate Product Owner disposition of the
six unrelated failures before accepting Sprint 160. This evidence does not
claim V0.28 acceptance, release, or platform readiness.
