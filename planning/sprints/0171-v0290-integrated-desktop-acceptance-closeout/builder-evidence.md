# Sprint 0171 Builder Evidence

**Status:** Acceptance is incomplete. Sprint 0171 and the V0.29.0 development
closeout remain open; no release, distribution, packaging, or certification
approval follows.

## Revision and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-v0.29`
- HEAD for validation: `bb0e1bc8e1709edc08ce00a4ae9ab7c8ae19ade1`
- Automated test environment: Windows; Bun `1.4.5`; Node `v24.13.1`
- Direct host: Windows desktop launched from this checkout with `bun run dev`.
  The app identified itself as `OpenAMX - V0.28.1`; its embedded runtime
  reported Bun `1.4.4`.
- No commit was created. The worktree was clean before validation. No
  application, test, Playwright harness, Help, package-script, or Sprint
  0169/0170 file was changed.
- The direct-host fixture at
  `C:\Users\gamez\openamx-sprint0171-host-acceptance` was created for this
  acceptance run and removed after the Lead Developer authorized that exact
  cleanup path. Unique Playwright output folders remain under
  `desktop-app\test-results`.

## Builder-Owned Files

- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

## Automated Verification

All desktop commands ran from `desktop-app`. The three named Playwright output
directories were confirmed absent before the runs.

| Exact command | Result |
| --- | --- |
| `bun test src/bun/projectItemOperations.test.ts` | Exit 0; 5 passing, 0 failing; 103 expectations. |
| `bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0171-project-explorer` | Exit 0; 13 passing. The run emitted non-fatal Vue compiler notices that `defineEmits` and `defineProps` no longer need to be imported. |
| `bun run typecheck` | Exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` completed. |
| `bun run test` | Exit 0; 14 passing, 0 failing, 219 expectations across 3 files. The typed RPC/service/workflow contract script completed successfully. |
| `bun run build:web` | Exit 0; offline diagram runtime check passed 11 inputs; Vite transformed 4,130 modules. The existing minified-chunk-over-500-kB advisory recurred; the main JS bundle was 3,045.69 kB. The worker and desktop resources staged successfully. |
| `bun run test:ui --output test-results\sprint0171-ui-full` | Exit 1; 95 tests using 8 workers: 89 passed, 5 failed, 1 skipped. Details follow. |
| `bun run test:theme --output test-results\sprint0171-theme` | Exit 0; 6 passing. Its prerequisite web build also passed and emitted the same non-fatal >500-kB chunk advisory. |
| `bun run dev` | Started the current Windows desktop build and remained active during direct-host checks. The dev process was stopped afterward. |
| `git diff --check` (repository root) | Exit 0; no whitespace errors after planning-record edits. |

The full UI failures were not repaired or rerun:

1. `tests/ui/command-palette.pw.ts`: after ArrowDown, the expected
   `Move or rename active file` command was not found; the `aria-pressed`
   assertion timed out after 5 seconds.
2. `tests/ui/diagram-playback.pw.ts`: the active token-bound lifecycle test
   expected `AMXD011` in `.runtime-status`, but received
   `Preview reflects the current buffer.`; the assertion timed out after
   5 seconds.
3. `tests/ui/help-center.pw.ts`: the `project-explorer` topic was not found
   for the expected search terms; the visibility assertion timed out after
   5 seconds.
4. `tests/ui/initial-active-document.pw.ts`: the create/duplicate/move test
   timed out after 30 seconds waiting for the `Rename / Move active file`
   menu item.
5. `tests/ui/project-graph-native.pw.ts`: blocked because
   `OPENAMX_NATIVE_CDP_URL` was not set; the test explicitly exits with an
   error instead of using the Vite harness.

The full-suite result includes the theme and focused Explorer tests; the Bun
suite includes the focused project-item service test. Across non-duplicated
automated results this is 103 passing, 5 failing, and 1 skipped.

## Direct Windows Host Acceptance

The disposable project was created in the desktop app and removed after
explicit cleanup approval.

- **Standard-width appearance:** Visually inspected the running desktop
  workbench. Its accessibility root reported `2454x1530`; the Explorer,
  editor, preview, and runtime drawer were visible. A narrower-width review
  was not completed. Window-resize attempts did not change the workbench
  width; one attempted coordinate was rejected as outside the captured
  window.
- **Keyboard selection:** A targeted ArrowDown after selecting a tree row
  produced no observed tree-selection change. Keyboard selection is therefore
  unverified in the real host.
- **Context menus and rename:** Opened the Project Files and item context
  menus. Renamed the test folder from `host-folder` to `acceptance-folder`;
  the Explorer displayed the new name.
- **Drag/drop:** Dragged `source.amx` into `acceptance-folder`. The Explorer
  showed the file nested under the folder and reported `Moved 1 project item.`
- **Trash and folder restore:** The confirmation dialog named
  `acceptance-folder (folder and all contents)`. After explicit confirmation,
  the app reported `Moved 1 project item to Trash.` Manage Trash restored the
  folder and `source.amx`; the Explorer displayed the restored contents.
- **Outbound-import warning:** Not directly verified in the native host. The
  test fixture could not be given an import: two editor `selectText` attempts
  returned `dispatched_unverified` because the provider identity could not
  be retained. No warning response was triggered. The focused Playwright
  workflow did pass its mock-backed same-dialog warning/re-confirmation case
  (test 6); that is not native-host evidence.
- **Native Reveal:** Revealing root `report.amx` succeeded; the app reported
  `Revealed 1 project item.` and Windows File Explorer opened at the test
  project. Revealing the listed nested item `acceptance-folder\source.amx`
  failed with
  `acceptance-folder/source.amx: Project item is no longer listed.` The
  Explorer still displayed the nested item. This is a direct-host regression
  requiring disposition/follow-up.
- **OS clipboard Copy Path:** Copy Path reported
  `Copied 1 absolute project path to the OS clipboard.` Pasting into the
  project search field yielded
  `C:\Users\gamez\openamx-sprint0171-host-acceptance\acceptance-folder\source.amx`,
  confirming the native desktop host clipboard contained the expected path.
  The search field was cleared afterward.
- **Platform:** These native and visual observations are Windows-only.

## Acceptance Verdict

Sprint 0171 is not accepted or closed. The full UI suite has undispositioned
failures, the native host exposed a nested-item Reveal regression, and narrow
width, native keyboard selection, and the outbound-import warning flow remain
unverified. Do not close V0.29.0 until the findings are dispositioned and the
required evidence is completed. Do not repair the findings within this
verification-only sprint.

## Plan Corrections

The plan held and scope was not expanded. The direct-host import fixture could
not be created with the available editor automation, and the attempted
workbench resize did not produce a narrow-width view; these are recorded as
execution limitations, not as changes to product behavior or acceptance
scope.
