# Sprint 0167 Builder Closeout (2026-12-28)

## Where things stand

Sprint 0167's focused UI checks now pass, including signature help after the
Vite test fixture and cursor-placement sequence were corrected. The native
Graph save/reload check passed on the current committed application revision,
and desktop/root validation succeeded. V0.28.1 remains open for its separate
final integrated acceptance; the old Graph incident remains unidentified.

## Executive summary

**Business outcome**: All Sprint 0167 UI residuals now pass focused checks,
and the current native Graph path has operation-level evidence. The
signature-help resolution changed only the test harness and test interaction.

**Current focus**: Sprint 0167 is closed. The remaining work is V0.28.1's
separate full integrated acceptance matrix.

**What is proven**: Diagram 1/0/0, Help 2/0/0, Export 1/0/0, editor focus
1/0/0, signature help 1/0/0, and current-revision native Graph 1/0/0. Desktop
typecheck/tests/build:web and root build/tests passed.

**What is not live**: The historical Graph timeout cause/executable remains
unknown. Full UI/theme/VS Code integrated acceptance and any release or
readiness claim remain out of scope.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Sprint 0167 focused UI rows | passed | Diagram 1/0/0; Help 2/0/0; Export 1/0/0; focus 1/0/0; signature help 1/0/0. |
| Current native Graph path | passed | Exact current committed revision; two nodes, no issues, saved position restored after re-entry. |
| Desktop and root validation | passed | Typecheck, desktop unit/RPC tests, web build, root build, and root tests all passed. |
| V0.28.1 final integrated acceptance | attention | Full UI/theme/VS Code matrix remains a later sprint; V0.28.1 stays open. |

## Current status

Sprint 0167 is closed with all scoped acceptance and deferred desktop/root
checks passing. `planning/STATUS.json` records `sprint-closed`, sprint 167.
No `planning/ROADMAP.md` exists; the V0.28.1 master sprint plan was updated.
V0.28.1 is not closed.

## Since last sprint

The Vite workflow mock now maps the shared signature helper into
`TextAnalysis.signatureHelp`. The V0.27 UI test dismisses its completion
popup before clicking the second `an.add` argument, ensuring the editor emits
the cursor-position request. The native Graph regression was rebuilt and
rerun on current HEAD with fresh build and test outputs.

## Architecture / file map

- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`: test-only
  signature-help result generated through `editorSignatureHelpFacts`.
- `desktop-app/tests/ui/v27-native-api-editor.pw.ts`: closes autocomplete
  before the existing signature-help presentation assertions.
- `desktop-app/tests/ui/project-graph-native.pw.ts`: native WebView2/RPC
  load, saved-state, drag/save, and reload verification.
- Existing Sprint 0167 UI changes are committed at the current HEAD:
  diagram output isolation, 18-topic Help expectation, HTML Export default,
  and forward-Tab editor focus.
- `planning/sprints/0167-v0281-residual-issue-repair/builder-evidence.md`:
  complete command, environment, timing, hash, and changed-file record.

## Decisions

- Keep signature help implemented in the native service; the Vite mock now
  uses its shared signature helper only for test analysis responses.
- Preserve all assertions, the focused cursor-at-second-argument behavior,
  and native service coverage. No signature-related product code changed.
- Treat Graph results as current-build evidence only for revision
  `05324d988e3ae6398240ad27fd1fa87f44652f7d`. Do not claim the historical
  executable was fixed or identified.
- Close Sprint 0167 only. Keep V0.28.1 open for final integrated acceptance.

## Risks / watch-items

- The historical Graph timeout is still unattributed; the native run proves
  only the current package and synthetic project.
- The full UI/theme/VS Code matrix was intentionally left to the final
  integrated acceptance sprint.
- The Electrobun package reports version `0.27.0`; no version/release change
  or readiness claim is authorized by Sprint 0167.

## Open questions for the Architect

No Sprint 0167 questions remain. Plan the separate V0.28.1 final integrated
acceptance matrix; do not treat this sprint's checks as version closeout.

## Validation / test status

**Tests:** 7 focused UI tests passing, 0 failing.

Help's two tests count as 2/0/0. Desktop `bun run test` passed 9/0 plus the
typed RPC/service contract checks. Root `bun run test` passed 876/0 across
59 files with 6,976 expectations. The full UI/theme/VS Code matrix remains
unrun.

## Evidence

- Current committed revision: `05324d988e3ae6398240ad27fd1fa87f44652f7d`;
  branch `feat/create-V0.28`. At native build time, the only uncommitted
  tracked edits were the Vite mock, V0.27 UI test, and planning status. The
  production build inputs matched committed HEAD; those test-only files are
  not included in the Electrobun application bundle.
- From `desktop-app`, exact signature-help command:

  ```powershell
  bun run test:ui --workers=1 --grep "desktop CodeMirror presents native completions and every active signature overload" --output test-results\sprint0167-signature-help-acceptance-retry1
  ```

  -> exit 0; 1 passed, 0 failed, 0 skipped. The active `x2` parameter
  assertion passed.
- From `desktop-app`, native build and Graph commands:

  ```powershell
  $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
  bun run build
  $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
  $env:OPENAMX_NATIVE_CDP_URL = 'http://127.0.0.1:9239'
  bun run test:ui --workers=1 --grep "native Graph RPC loads, saves, and restores graph state" --output test-results\sprint0167-graph-native-current
  ```

  Build -> exit 0; Graph test -> exit 0, 1 passed, 0 failed, 0 skipped.
  Package version `0.27.0`; archive SHA-256
  `9B86D8869A6C3E0D972E0E8330700F7BE41E84EB95569C0A5EFD6BEEFB3B4DAE`.
  Graph timings: `getProjectGraph` 80.9 ms; initial state load 24.0 ms;
  state polls 17.1, 4.7, and 13.7 ms; state save 7.5 ms; reloaded state
  6.9 ms. All returned success; no graph issues; `file:secondary.amx`
  restored at `(343, 42)`. Detailed JSON is retained under
  `test-results\sprint0167-graph-native-current`.
- From `desktop-app`: `bun run typecheck` -> exit 0; `bun run test` ->
  exit 0, 9 passed, 0 failed, 116 expectations, plus RPC/service contract
  checks; `bun run build:web` -> exit 0, 4,130 Vite modules and the existing
  non-fatal chunk advisory.
- From the repository root: `bun run build` -> exit 0, offline diagram
  runtime PASS for 11 inputs and TypeScript build complete; `bun run test`
  -> exit 0, 876 passed, 0 failed, 6,976 expectations across 59 files;
  `git diff --check` -> exit 0.
- Protected Sprint 112 hashes remain unchanged:
  `production-browser-measurements-v2.json` =
  `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14`;
  `standalone-diagram-frame-error.png` =
  `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF`.
- Earlier diagram, Help, Export, focus, and their historical diagnostic
  outputs remain recorded in `builder-evidence.md`; none was overwritten.

## Plan corrections

After the mock response was added, evidence showed the UI test left
autocomplete open: the DOM cursor remained at source offset 83 instead of
the second argument at offset 114, and no cursor-position RPC was issued.
Closing the completion popup before the click restored the intended test
interaction without changing product behavior. The earlier Windows file
selector issue remains recorded; title-filtered commands were used.

## Recommended next Architect action

**Do**: Plan V0.28.1's final integrated acceptance matrix.
**Owner**: Architect, with Lead Developer approval.
**Decision**: Keep V0.28.1 open until the full matrix completes with zero
failures and zero skips.

---

# ARCHITECT REPLAN — Sprint 0167 Signature-Help Harness and Current-Build Verification (2026-12-28)

## Where things stand

Sprint 0167 has focused passes for diagram status, Help, Export, editor
focus, and native Graph. Its signature-help UI failure is explained by a
missing `signatureHelp` field in the Vite workflow test mock, not by evidence
of a native service defect. The plan now gives the Builder narrow ownership
of that fixture response and requires a fresh native Graph run against the
current committed revision; the sprint and V0.28.1 remain open.

## Executive summary

**Business outcome**: Partial. The approved UI contracts and the prior
current-build Graph round trip passed, but the signature-help UI rerun and
deferred integrated checks remain outstanding.

**Current focus**: Resume Sprint 0167 with the Vite mock correction, repeat
native Graph verification on exact current `HEAD`, and complete desktop/root
validation.

**What is proven**: Diagram 1/0/0, Help 2/0/0, Export 1/0/0, editor focus
1/0/0, and the prior native Graph test 1/0/0 are documented in the Builder
evidence. The signature UI failure is traced to the Vite mock omitting the
response field that the native service already creates.

**What is not live**: The mock-backed signature-help UI test has not passed;
desktop unit/RPC tests and root build/tests remain deferred; the prior Graph
package result is not yet rerun from the exact committed `HEAD`; and the
historical Graph executable remains unidentified.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Diagram, Help, Export, and editor focus rows | passed | Focused Builder runs: 1/0/0, 2/0/0, 1/0/0, and 1/0/0. |
| Prior current-build Graph path | passed | Native WebView2/RPC load, save, and restore passed 1/0/0; a current-`HEAD` rerun is still required for final provenance. |
| Signature-help UI acceptance | attention | Vite workflow mock omitted `TextAnalysis.signatureHelp`; amended scope now includes a fixture response and a fresh focused rerun. |
| Integrated validation and Sprint 0167 closeout | attention | Desktop unit/RPC and root build/test commands remain unrun; V0.28.1 stays open. |

## Plan corrections

The original Sprint 0167 handoff omitted
`desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`, even though
the failing editor UI test receives analysis through that Vite mock. The
plan now scopes only the missing test response, keeps native service
verification, and prohibits product-code changes based solely on the mock
omission. The earlier native run recorded the pack commit as `HEAD` while
Sprint 0167 changes were in the working tree; the Builder must rerun Graph
against the current committed revision and use new, absent output folders.
The first diagram invocation also used a Windows backslash file selector
that Playwright did not discover, so remaining focused commands use title
filters without file selectors. Earlier outputs remain preserved.

## Recommended next Architect action

**Do**: Hand the amended Sprint 0167 pack to the Builder for a fresh code
gate on the single Vite mock file, then require the signature test, exact
current-revision native Graph run, and deferred desktop/root checks.
**Owner**: Builder, with Lead Developer approval at the code gate.
**Decision**: Include only the test-harness response needed to exercise the
existing signature-help contract. Keep Sprint 0167 and V0.28.1 open until
the remaining acceptance evidence is complete.

## Where things stand

The Help, Export, outline-focus, diagram-status, and current-build Graph
checks now pass in focused runs. The signature-help UI check still fails
because its Vite test harness does not provide signature-help data, and that
harness is outside the current sprint ownership. Work is paused for an
Architect replan; Sprint 0167 and V0.28.1 remain open.

## Executive summary

**Business outcome**: Partial. The confirmed Help/Export/focus behaviors and
the current native Graph state round trip are verified; signature-help UI
acceptance is blocked at the harness boundary.

**Current focus**: Await an Architect scope replan before touching the
out-of-pack Vite RPC mock. Resume remaining desktop/root validation afterward.

**What is proven**: The diagram lifecycle test passed 1/0/0 with protected
Sprint 112 outputs unchanged; Help passed 2/0/0; Export passed 1/0/0; focus
passed 1/0/0; and native Graph passed 1/0/0 on the exact Sprint 0167 build.

**What is not live**: The signature-help UI regression remains failing, the
broader desktop/root suites were deferred, and no result identifies or fixes
the unknown historical Graph executable. Sprint 0167 is not closed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Approved diagram, Help, Export, and focus rows | passed | Final focused runs: 1/0/0, 2/0/0, 1/0/0, and 1/0/0 respectively. |
| Current native Graph path | passed | Real WebView2/RPC test loaded two nodes, saved a drag, and restored it after re-entering Graph view. |
| Signature-help UI expectation | attention | The Vite mock's `analyzeBufferText` returns no `signatureHelp`; its source is outside the current Builder-Owned Areas. |
| Integrated validation and sprint closeout | attention | Desktop/root unit suites and root build/tests remain unrun pending the requested replan. |

## Current status

Sprint 0167 is paused at the Lead Developer's request, awaiting Architect
replanning of the signature-help test boundary. Approved edits and focused
evidence are retained; the out-of-pack mock is unchanged. V0.28.1 remains
open, and no roadmap/master-plan completion row was changed.

## Since last sprint

The diagram test now routes generated files to its per-test output folder.
Help expects all 18 topics, Export starts with HTML, and forward Tab from the
outline toggle focuses the source editor. A new native Graph test passes on
the current isolated package. Signature-help investigation traced the
failure to the Vite mock, not the native service response path.

## Architecture / file map

- `desktop-app/tests/ui/diagram-playback.pw.ts`: all generated test outputs
  are isolated under Playwright `testInfo.outputPath()`.
- `desktop-app/tests/ui/help-center.pw.ts` and
  `desktop-app/src/mainview/components/help-content.json`: 18-topic catalog
  contract and HTML-default Help copy.
- `desktop-app/src/mainview/App.vue` and
  `desktop-app/tests/ui/shell-components.pw.ts`: HTML export default,
  `.html` filename, and focused assertion.
- `desktop-app/src/mainview/CodeEditor.vue`: forward-Tab focus from outline
  toggle to CodeMirror.
- `desktop-app/tests/ui/project-graph-native.pw.ts`: native WebView2/RPC
  Graph load, save, and restore regression.
- `planning/sprints/0167-v0281-residual-issue-repair/builder-evidence.md`:
  partial evidence and pause boundary.

## Decisions

- Leave `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
  unchanged until the Architect updates sprint ownership or selects another
  explicit verification route.
- Treat Graph evidence as current-build-only for revision
  `1743908273c495159550efd02d452705b923170d`; do not attribute it to the
  unidentified historical executable.
- Preserve all S160-S166 records and outputs. Do not close Sprint 0167 or
  V0.28.1.

## Risks / watch-items

- Signature-help UI acceptance is not met; the actual numeric cursor offset
  was not logged during the failed Vite-harness run.
- The root and desktop unit/RPC suites have not been run in this paused
  session. The native build included `build:web`, but the standalone command
  remains deferred.
- The passing native Graph run proves only this checkout/package and its
  synthetic project; it does not identify the historical timeout cause.
- The first diagram invocation used a Windows backslash file selector that
  Playwright did not discover. The title-filtered retry passed; preserve both
  output directories.

## Open questions for the Architect

- Should the next sprint amendment include the Vite harness mock so it
  returns the established signature-help response, or move this UI check to
  a native verification boundary?
- What exact regression and acceptance command should be used after that
  boundary is replanned?

## Validation / test status

**Tests:** 6 passing, 1 failing.

The latest focused outcomes are diagram 1/0/0, Help 2/0/0, Export 1/0/0,
focus 1/0/0, native Graph 1/0/0, and signature help 0/1/0. An earlier focus
diagnosis failed before the approved correction; the final focus run passed.
The first diagram command discovered no tests and was retried with an exact
title filter. Broader desktop/root validation was deferred at the Lead
Developer's request.

## Evidence

- Initial revision and branch: `1743908273c495159550efd02d452705b923170d`,
  `feat/create-V0.28`; starting worktree was clean.
- From `desktop-app`, exact focused commands (one worker; each output path
  absent before the run):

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

- `bun run typecheck` -> exit 0. Native `bun run build` -> exit 0; Vite
  emitted its existing large-chunk advisory. Package version `0.27.0`;
  `OpenAMX Desktop-Setup.tar.zst` SHA-256
  `669492BB3980053FAB740CE0F73BA491C516BAE462DE1F21EE6D0867E1CE5AE1`.
- Diagram retry command, from `desktop-app`:
  `bun run test:ui --workers=1 --grep "AMXD009, AMXD010 and AMXD011 clear only the failed diagram and recover without stale geometry" --output test-results\sprint0167-diagram-diagnosis-retry1`
  -> exit 0; 1 passed, 0 failed, 0 skipped. The earlier
  `test-results\sprint0167-diagram-diagnosis` invocation exited 1 with
  `No tests found`; it is preserved and was not reused.
- Help command with `--grep "bundled help keeps stable topics|help frame stays viewport-bounded"` and output
  `test-results\sprint0167-help` -> exit 0; 2 passed, 0 failed, 0 skipped.
- Export command with `--grep "runtime panel preserves details, job, output and bottom-only layout"` and output
  `test-results\sprint0167-export` -> exit 0; 1 passed, 0 failed, 0 skipped.
- Focus diagnosis in `test-results\sprint0167-focus-diagnosis` -> exit 1;
  0 passed, 1 failed, 0 skipped at the source-editor focus assertion.
  After the approved correction, the same title-filtered test in
  `test-results\sprint0167-focus-acceptance` -> exit 0; 1 passed, 0 failed,
  0 skipped.
- Signature-help diagnosis command with
  `--grep "desktop CodeMirror presents native completions and every active signature overload"` and output
  `test-results\sprint0167-signature-diagnosis` -> exit 1; 0 passed,
  1 failed, 0 skipped because `.editor-signature-help` was absent.
- Native command from `desktop-app`, with
  `OPENAMX_ELECTROBUN_BUILD_FOLDER=build\sprint0167-native` and
  `OPENAMX_NATIVE_CDP_URL=http://127.0.0.1:9238`, using
  `--grep "native Graph RPC loads, saves, and restores graph state"` and
  output `test-results\sprint0167-graph-native` -> exit 0; 1 passed,
  0 failed, 0 skipped. `graph-rpc-evidence.json` records:
  `getProjectGraph` 66.7 ms; initial `getProjectGraphState` 6.4 ms;
  post-drag state polls 13.2, 12.9, and 4.5 ms; `setProjectGraphState`
  13.4 ms; reloaded state 9.4 ms. All returned `ok: true`; two nodes rendered,
  issues were empty, and `file:secondary.amx` restored at `(343, 42)`.
- Both protected Sprint 112 hashes were unchanged before/after diagram run:
  `production-browser-measurements-v2.json` =
  `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14`;
  `standalone-diagram-frame-error.png` =
  `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF`.
- `git diff --check` -> exit 0. The native package process was stopped;
  only the isolated test profile and the empty failed extraction directory
  were removed. Test-result directories and the unique build package remain.
- Not run: desktop `bun run test`, standalone `bun run build:web`, root
  `bun run build`, root `bun run test`, and the full remaining UI acceptance.

## Plan corrections

The handoff omitted the Vite workflow harness's `mockRpc.ts` from
Builder-Owned Areas. The existing UI test uses that mock, and its
`analyzeBufferText` does not return `signatureHelp` for cursor analysis, so
the accepted UI behavior cannot be demonstrated by the current harness.
The Architect must amend the boundary or choose another verification route;
the Builder did not add an out-of-pack edit. Also, Playwright did not discover
the diagram file when passed as a Windows backslash selector; an exact title
filter discovered and passed the intended test.

## Recommended next Architect action

**Do**: Replan Sprint 0167's signature-help verification boundary, then
provide a new Builder-ready scope and verification command.
**Owner**: Architect, with Lead Developer approval.
**Decision**: Keep the mock unchanged until the amendment is written; retain
the current evidence and leave Sprint 0167/V0.28.1 open.

---

## Sprint 0167 Architect Pack Snapshot (2026-12-28)

## Where things stand

The chart-security check is now green after correcting its test setup and
preview-frame boundary; no renderer change was needed. Five earlier UI
symptoms remain, and the reported Graph timeout has no incident files or
identified build. Sprint 0167 turns the confirmed UI choices into focused
regressions and tests Graph through the current native app build rather than
waiting on an unavailable old project.

## Executive summary

**Business outcome**: Sprint 0167 is planned to resolve the remaining
confirmed UI behaviors and verify Graph requests over the current native
desktop RPC path.

**Current focus**: Apply the Lead Developer's four behavior decisions, safely
reproduce diagram status, and gather operation-level native Graph evidence.

**What is proven**: S165/S166's chart-security test passes 1/0/0; the
`showTable` mismatch was a test-contract issue, and the preview image check
was reading the wrong frame.

**What is not live**: The five remaining UI symptoms have not yet been
repaired. No evidence identifies the executable or request that produced
the historical Graph timeout.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Chart-security test contract | passed | Final S166 focused test passed 1/0/0 without a product renderer change. |
| Remaining UI behavior decisions | passed | Lead Developer confirmed all 18 Help topics, HTML export default, source-editor focus, and signature help at `an.add`'s second argument. |
| Safe diagram retest | passed | Lead Developer authorized a test-only unique output path and one diagnostic run; the pack preserves prior artifacts. |
| Current-build native Graph verification | attention | No incident artifacts are available; S167 will build and test the current source through real native WebView2 RPC. |

## Plan corrections

Sprint 0166 established that generated preview HTML contained the image and
the app-owned iframe represented a different document. Its dedicated
sandboxed test iframe passes without a renderer/application change; preserve
that distinction. Sprint 0164 also found the diagram test writes to
protected/prior-sprint locations and that the shared Playwright output
directory was not inventoried. Sprint 0167 explicitly routes every generated
diagram artifact to a new per-test output path, inventories the protected
files, and uses distinct absent output directories. It does not infer a
diagram runtime cause before reproduction.

## Recommended next Architect action

**Do**: Hand the Sprint 0167 pack to the Builder for its mandatory
file-by-file code gates, focused UI repairs, and current-build native Graph
verification.
**Owner**: Builder / Lead Developer; Architect for scope and evidence review.
**Decision**: Preserve V0.28's closed status and all S160-S166 evidence. Do
not attribute a current-build pass or correction to the unidentified
historical Graph executable.

---

## Where things stand

The test now checks its generated preview in a dedicated sandboxed frame
instead of putting it into the app's own managed preview frame. The complete
focused chart-security test passes, so the chart-table correction and preview
image check are both verified. Other S164 issues remain unresolved, and
V0.28 stays closed.

## Executive summary

**Business outcome**: The focused chart-security regression is green with the
V0.19 chart-table contract explicit in its generated input; no product
behavior changed.

**Current focus**: Continue evidence-based follow-up for the remaining
unresolved S164 issue-ledger rows.

**What is proven**: The focused UI test passed 1/0/0 after moving generated
preview assertions to a test-owned sandboxed iframe. Existing security,
navigation, table, image, zoom, print, and isolation assertions remain
present and ran to completion.

**What is not live**: The other S164 residuals and Graph timeout remain
unresolved or blocked. No release or platform-readiness claim is made.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Chart-table test contract | passed | Generated charts explicitly enable tables; shared fixture is unchanged. |
| Focused chart-security test | passed | Final S166 run: 1 passed, 0 failed, 0 skipped. |
| Scope preservation | passed | Only the authorized UI test and S166 planning/evidence records changed; no product source changed. |
| Remaining S164 ledger | attention | Other symptoms and Graph remain unresolved/blocked. |

## Current status

Sprint 0166 is closed with its focused regression passing. Sprint 0165's
focused acceptance is satisfied by the final S166 run, while both earlier
failed runs remain recorded as historical evidence. V0.28 remains closed.

## Since last sprint

S166 confirmed the generated preview markup and iframe `srcdoc` contained the
image, but the app-owned frame DOM showed different content. The test now
checks generated preview content in a dedicated sandboxed iframe; no renderer
or application source change was needed.

## Architecture / file map

- `desktop-app/tests/ui/html-chart-security.pw.ts`: test-local `showTable`
  setup plus controlled sandboxed preview assertions.
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/builder-evidence.md`:
  original S165 test failure and its scope/evidence.
- `planning/sprints/0166-v0281-preview-image-regression-followup/builder-evidence.md`:
  diagnostic evidence, final passing test, and changed-file record.
- `planning/plan-openamxV28.1MasterSprintPlan.md`: S166 result recorded in
  the existing V0.28.1 sequence.
- Other S164 symptoms remain in their existing issue ledger; no disposition
  was changed.

## Decisions

- Keep the app-owned iframe sandbox check and load test-generated preview
  HTML in a separate test-owned sandboxed iframe.
- Accept S165's focused test criterion based on the final 1/0/0 run; retain
  the original S165 failure and S166 diagnostic failure without rewriting
  either result.
- Do not infer or change product renderer/application behavior from this
  test-frame mismatch.
- Preserve unrelated S164 outcomes and V0.28's closed status.

## Risks / watch-items

- Other S164 UI residuals still require the previously requested decisions,
  evidence, or safe test-output plan.
- The Graph timeout remains blocked pending attributable fixture, logs, and
  build/revision evidence.
- S165 and both S166 Playwright output directories contain retained evidence;
  none may be overwritten or cleaned.

## Open questions for the Architect

- Continue with evidence-based planning for the other unresolved S164
  symptoms. The S166 preview-image issue has no remaining open question.

## Validation / test status

**Tests:** 1 passing, 0 failing.

The final focused Playwright run used one worker and reported 0 skipped.
The S166 diagnosis run and initial S165 run each failed at the preview-image
assertion before the test-harness correction; those failures remain recorded.
No broad suite was run.

## Evidence

- Repository HEAD remained
  `b884428f12a4345f24af5388c3a1a98b15c78c6e`; S166 work is uncommitted.
- S165 focused run from `D:\Programming\openamx\desktop-app`:
  `bun run test:ui --workers=1 --output test-results/sprint0165-chart-contract tests/ui/html-chart-security.pw.ts`
  -> exit 1; 0 passed, 1 failed, 0 skipped. It passed the chart-row and
  preview chart-table checks before the later preview-image assertion failed.
- S166 diagnostic run from `desktop-app`:
  `bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-diagnosis tests/ui/html-chart-security.pw.ts`
  -> exit 1; 0 passed, 1 failed, 0 skipped. Diagnostic values were
  `generatedPreviewHasNarrativeImage=true` and
  `srcdocHasNarrativeImage=true`; the frame DOM had zero images and the
  retained snapshot showed the app's “Current preview” content.
- Final S166 run from `desktop-app`:
  `bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-acceptance tests/ui/html-chart-security.pw.ts`
  -> exit 0; 1 passed, 0 failed, 0 skipped. Browser output reported
  10 chart nodes, 10 canvases, and no browser errors.
- Both S166 output paths were absent before their respective runs. The S165
  output and S166 diagnosis output remain preserved; final acceptance output
  is isolated in its S166 directory.
- `git diff --check` -> exit 0, no output. `git status
  --short --untracked-files=all` after closeout is recorded in S166 evidence.
- `planning/STATUS.json` parsed successfully as `phase: sprint-closed`,
  `sprint: 166`. `planning/ROADMAP.md` is absent; the existing master sprint
  plan was updated instead.

## Plan corrections

S165 correctly fixed the table default but did not reach a later preview
assertion. S166's diagnostic showed the image present in generated HTML and
the assigned `srcdoc`, while the app-owned frame DOM showed its own preview
content. A dedicated test-owned sandboxed iframe made the full focused test
pass without a product code change or weakened assertion.

## Recommended next Architect action

**Do**: Plan the next evidence-based follow-up for the unresolved S164
issue-ledger rows.
**Owner**: Architect for scope and dependencies; Lead Developer for product
decisions and any new code/command gates.
**Decision**: Keep all unsupported causes unresolved, preserve V0.28 as
closed, and make no release/readiness claim.

Continue only with the next approved issue scope; do not expand S166 into
other residuals.

---

## Where things stand

The diagnostic confirmed the generated preview and the iframe's `srcdoc`
both contain the image markup, but the queried iframe document does not show
an image. Its saved snapshot shows the app's own “Current preview” content.
The likely test-boundary issue can be addressed without changing product
code, but that one-file repair still needs your explicit approval.

## Executive summary

**Business outcome**: The S165 chart-table setup remains implemented, and
S166 has narrowed the later preview-image failure to the embedded-frame
boundary.

**Current focus**: Gate a test-only change that evaluates generated preview
content in a dedicated sandboxed iframe while retaining the app iframe's
sandbox check.

**What is proven**: `previewHtml` and the app iframe's `srcdoc` both contain
the narrative-image markup. At the failing assertion, the frame DOM has zero
matching images; its saved snapshot shows the app's “Current preview” and
paragraph `3`.

**What is not live**: The exact frame lifecycle mechanism is not proven, no
repair has been made, and the full focused test still fails.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Image markup generation | passed | Diagnostic log reports image markup in `previewHtml` and iframe `srcdoc`. |
| Embedded preview DOM | attention | The queried document has zero image elements and shows app-owned preview content. |
| Cause-specific code gate | attention | One-file test-harness correction is proposed; explicit approval is pending. |
| S165 acceptance | attention | The focused file has not passed 1/0/0; S165 remains incomplete. |

## Current status

Sprint 0166 diagnosis is complete; the test-only repair gate is pending.
No product source was changed. S165 remains incomplete until the focused
chart-security test passes fully; the two S165/S166 diagnostic outputs remain
preserved and are not to be overwritten.

## Since last sprint

S166 added bounded diagnostics and ran the focused file once in its unique
diagnosis directory. Both generated HTML and the iframe's `srcdoc` contain
the expected image, but the app-owned iframe's queried DOM does not. The
failure is narrowed to the embedded test boundary, not assigned to a product
renderer.

## Architecture / file map

- `desktop-app/tests/ui/html-chart-security.pw.ts`: S165 chart-table setup
  plus S166 diagnostic output; the proposed repair remains unapproved.
- `desktop-app/test-results/sprint0165-chart-contract/` and
  `desktop-app/test-results/sprint0166-preview-image-diagnosis/`: preserved
  test evidence; do not overwrite.
- `planning/sprints/0166-v0281-preview-image-regression-followup/`:
  successor scope and handoff.
- `src/renderer/renderHtml.ts` and
  `desktop-app/src/mainview/App.vue`: inspected read-only; no product
  implementation change is authorized by the current gate.

## Decisions

- Keep the repair test-only unless new evidence and a new plan prove a
  product implementation owner.
- Retain the app-owned iframe sandbox assertion. Use a test-owned sandboxed
  iframe for the generated preview content assertions if the Lead Developer
  approves the one-file gate.
- Preserve all assertions, the S165 result, and existing test output
  directories. No unrelated S164 residual is in scope.

## Risks / watch-items

- The exact mechanism behind the stale/wrong iframe document remains
  unproven; do not infer application behavior from the test harness result.
- `desktop-app/test-results/sprint0166-preview-image-acceptance/` was absent
  at the last preflight and must be checked again before use.
- S165 and S166 diagnostic output paths already exist and must not be reused.
- Other S164 residuals remain unresolved/blocked; V0.28 remains closed.

## Open questions for the Architect

- None on behavior scope. The one-file repair code gate requires the Lead
  Developer's explicit approval before any edit.

## Validation / test status

**Tests:** 0 passing, 1 failing.

The S166 diagnostic run used one worker; it failed at the existing image
assertion after logging both markup checks as true. No final-acceptance or
broad test run has occurred.

## Evidence

- Repository revision remained
  `b884428f12a4345f24af5388c3a1a98b15c78c6e`.
- From `D:\Programming\openamx\desktop-app`, ran
  `bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-diagnosis tests/ui/html-chart-security.pw.ts`
  -> exit 1; 0 passed, 1 failed, 0 skipped. Browser output: 10 charts,
  10 canvases, no browser errors.
- Diagnostic output:
  `generatedPreviewHasNarrativeImage=true` and
  `srcdocHasNarrativeImage=true`; the preview DOM assertion still received
  zero images. The retained error context shows the app's “Current preview”
  content and paragraph `3`.
- S165's previous focused run remains exit 1, 0 passed, 1 failed, 0 skipped;
  it first exposed this later assertion after its chart-table checks passed.
- `git diff --check` -> exit 0 after the diagnostic gate. Current changes
  include only the approved diagnostic test edit and Sprint 0166 planning
  records. No product implementation change has been made.
- `desktop-app/test-results/sprint0166-preview-image-diagnosis/` exists;
  `desktop-app/test-results/sprint0166-preview-image-acceptance/` was absent
  at the last preflight.

## Plan corrections

The S166 diagnostic distinguishes generated markup from the selected frame:
both HTML and `srcdoc` contain the image, but the queried DOM shows the app's
own preview content. This supports a bounded test-harness correction, not a
renderer fix. The app-owned iframe's lifecycle mechanism remains unproven, so
the repair should avoid mutating that app-bound iframe and use a test-owned
sandboxed frame for generated-preview content assertions.

## Recommended next Architect action

**Do**: Approve or decline the single-file test-harness repair gate below.
**Owner**: Lead Developer for the code-gate decision; Builder for the
approved change and focused final run.
**Decision**: No product source edits; preserve S165 as incomplete until the
focused file passes 1/0/0.

If approved, move only the generated-preview content assertions to a
test-owned sandboxed iframe. Keep the actual app iframe sandbox check and all
existing assertions intact.

---

## Where things stand

The chart-table correction is in place, but its focused test exposed a later
preview-image failure, so Sprint 0165 is not accepted yet. A bounded follow-up
plan now asks the Builder to determine whether the image is missing from the
generated preview or lost by the embedded preview frame, then fix only the
confirmed cause. No cause or product change is assumed.

## Executive summary

**Business outcome**: The chart-table test setup now follows the written
contract; final focused acceptance remains blocked by a later image check.

**Current focus**: Prepare Sprint 0166 to diagnose and resolve only the
preview narrative-image mismatch.

**What is proven**: The S165 run reached and passed the chart-row and
embedded-preview chart-table checks, then observed zero narrative images where
one was expected.

**What is not live**: The cause and owner of the image mismatch are unknown.
No S166 code change or diagnosis run has started, and the full focused test
has not passed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S165 chart-table correction | passed | The chart-row and preview chart-table assertions were reached and passed. |
| S165 focused acceptance | attention | One test failed at the later preview-image assertion; required 1/0/0 is unmet. |
| S166 scope | passed | Successor scope is limited to diagnosis/fix of that preview-image failure. |
| Preview-image cause | attention | Generated markup versus embedded-frame state has not been distinguished. |

## Current status

Sprint 0165 remains incomplete. Sprint 0166's bounded pack is prepared for
diagnosis and a cause-specific repair, with separate output paths and a fresh
Builder code gate required before any source or test edit. V0.28 remains
closed; other S164 residuals retain their existing outcomes.

## Since last sprint

S165 explicitly enabled chart tables in the test-generated AMX source. The
focused file then passed its chart-row and preview chart-table checks but
failed later on an embedded preview narrative image. Sprint 0166 now owns only
that newly exposed issue.

## Architecture / file map

- `planning/sprints/0165-v0281-chart-table-test-contract-correction/`:
  implemented chart-table correction and incomplete acceptance evidence.
- `planning/sprints/0166-v0281-preview-image-regression-followup/`:
  bounded diagnosis/repair requirements, blueprint, acceptance, and handoff.
- `planning/architect-packs/0166-v0281-preview-image-regression-followup.md`:
  Sprint 0166 task contract and scope.
- `desktop-app/tests/ui/html-chart-security.pw.ts`: focused failing regression;
  no S166 edit has been approved or made.
- `src/renderer/renderHtml.ts` and `desktop-app/src/mainview/App.vue` are
  read-only investigation candidates, not assigned repair owners.

## Decisions

- Limit S166 to the preview narrative-image assertion exposed by the focused
  chart-security test. Do not reopen S164's other residuals.
- Determine whether generated HTML contains the image and whether the
  embedded frame retains it before assigning a cause.
- Require a new explicit file-by-file code gate before any source/test edit.
- Preserve the existing S165 output and use distinct S166 diagnosis and
  acceptance directories; never overwrite generated results.
- Keep S165 incomplete until the focused file passes 1/0/0.

## Risks / watch-items

- The S165 failure may be in test setup, embedded-preview lifecycle, or
  rendering; the available evidence does not establish which.
- Both new test-output paths must still be absent when the Builder is ready
  to run them.
- The S165 test output directory remains present and protected from reuse.
- Other S164 issues remain unresolved or blocked; no release/readiness
  authority is implied.

## Open questions for the Architect

- None blocking pack scope. If diagnosis shows the cause is outside the
  focused test and one directly implicated preview-path file, stop and
  replan rather than expanding ownership.

## Validation / test status

**Tests:** 0 passing, 1 failing.

S165's single focused test reached the chart-row and embedded-preview
chart-table checks, then failed on the preview narrative-image assertion.
Sprint 0166 has not run; no broad suite was run.

## Evidence

- Current HEAD at S166 pack preparation:
  `b884428f12a4345f24af5388c3a1a98b15c78c6e`, which contains the S165 test
  correction and evidence. Sprint 0166 planning edits are uncommitted.
- The S165 focused command, from `D:\Programming\openamx\desktop-app`,
  was `bun run test:ui --workers=1 --output test-results/sprint0165-chart-contract tests/ui/html-chart-security.pw.ts`.
  It exited 1 with 0 passing, 1 failing, 0 skipped; expected one
  `.openamx-narrative-image` in the embedded preview and received zero.
- The renderer has a shared narrative-image rendering path for standalone
  and preview modes (`src/renderer/renderHtml.ts`); this does not establish
  why the embedded preview lacked the image.
- `desktop-app/test-results/sprint0165-chart-contract/` exists and must not
  be reused. At pack preparation,
  `desktop-app/test-results/sprint0166-preview-image-diagnosis/` and
  `desktop-app/test-results/sprint0166-preview-image-acceptance/` were absent.
- Sprint 0166 pack validation: `git diff --check` -> exit 0; current status
  contains six modified planning files and five new pack/sprint files. No
  S166 test or source change has been made.
- `planning/ROADMAP.md` and the referenced pack-application script/template
  are absent; the existing V0.28.1 master sprint plan remains the sequencing
  record and now names the S166 follow-up.

## Plan corrections

S165's plan correctly identified the chart-table mismatch, but assumed that
correcting it would make the whole focused file pass. The later preview-image
failure was only exposed after the row assertion passed. S166 scopes that
evidence as a separate issue and requires diagnosis before repair; no cause
is inferred.

## Recommended next Architect action

**Do**: Hand the prepared S166 pack to the Builder for the diagnostic gate,
then require a fresh file-specific code gate after the cause is established.
**Owner**: Builder for bounded diagnosis; Lead Developer for each exact
command/output and code-gate approval.
**Decision**: Keep S165 incomplete until the focused test passes 1/0/0;
preserve all unrelated residuals and V0.28's closed status.

Apply only the approved S166 scope. If evidence requires broader ownership,
stop and replan.

---

## Where things stand

The chart-security test now explicitly asks its generated charts to show their
data tables, so it moved past the original zero-row failure. It then failed
later because the embedded preview had no narrative image where the test
expected one, so Sprint 0165 acceptance is not met and no pass is claimed.
The output directory is now present and must not be overwritten; the later
failure needs separate scope before further repair work.

## Executive summary

**Business outcome**: The test-local chart contract correction is implemented;
no product behavior or shared fixture changed.

**Current focus**: Decide how to scope the later embedded-preview
narrative-image failure and any authorized follow-up verification.

**What is proven**: The focused run rendered 10 charts and 10 canvases without
browser errors. The chart-row threshold and embedded-preview chart-table
visibility assertions passed before the test failed at the narrative-image
assertion.

**What is not live**: The focused file did not pass; later navigation-only
preview, scroll, and final assertions were not reached. No cause or repair is
established for the narrative-image failure, and no release or readiness
claim follows.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Test-local chart-table contract | passed | The run reached the next assertion after the greater-than-100 chart-row check; embedded-preview chart table was visible. |
| Focused UI acceptance | attention | 0 passed, 1 failed, 0 skipped; preview narrative-image assertion expected 1 and received 0. |
| Scope preservation | passed | Only the authorized UI test was changed; shared fixture and product source were untouched. |
| Remaining S164 residuals | attention | No new diagnosis or disposition; retain unresolved/blocked outcomes. |

## Current status

Sprint 0165 implementation is in place, but its required 1/0/0 focused-test
acceptance is incomplete. The output directory exists from the authorized
run, so it cannot be reused. Await an Architect decision on separate scope
and safe follow-up verification; V0.28 remains closed.

## Since last sprint

The generated test input now enables chart tables without changing the shared
kitchen-sink fixture. The focused run passed the chart-row and preview
chart-table checks, then exposed a later preview narrative-image failure.
No further test, source, or product repair was attempted.

## Architecture / file map

- `desktop-app/tests/ui/html-chart-security.pw.ts`: test-local generated AMX
  source explicitly enables chart tables.
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/builder-evidence.md`:
  approval, exact run result, output-path constraint, and changed-file record.
- `docs/language-spec-v0.19.md`: authoritative false-by-default chart-table
  contract.
- `tests/fixtures/examples/kitchen-sink.amx`: shared fixture remains unchanged.
- Sprint 0164's issue ledger and evidence retain the unresolved/blocked
  disposition for every other S164 residual.

## Decisions

- Keep the S165 correction limited to generated test input; preserve all
  assertions and do not change the product or shared fixture.
- Record the test as failed at the later preview narrative-image assertion.
  Do not infer a cause or expand S165 to repair it.
- Do not rerun into the existing S165 output directory. Any follow-up needs
  separate scope and an authorized output path.
- Preserve S160-S164 history, other residual outcomes, and V0.28's closed
  status.

## Risks / watch-items

- The focused test is not green; remaining assertions after line 165 were not
  reached.
- The narrative-image failure's cause and owner are unknown.
- `desktop-app/test-results/sprint0165-chart-contract/` now contains the
  authorized run's artifacts and must not be replaced or cleaned.
- Other S164 residuals remain unresolved or blocked; the diagram test remains
  unsafe to run under its existing output behavior.

## Open questions for the Architect

- Should the embedded-preview narrative-image mismatch receive a separate
  diagnosis or repair sprint before S165 can satisfy its full-file acceptance?
- What new, unique output path and exact command should be authorized for any
  follow-up run?
- Keep the other S164 product questions, diagram output conflict, and Graph
  evidence requirements unchanged.

## Validation / test status

**Tests:** 0 passing, 1 failing.

One focused Playwright test ran with one worker; 0 skipped. It passed the
chart-row threshold and embedded-preview chart-table visibility assertion,
then failed because the embedded preview contained 0 narrative images
(expected 1). No broad suite or second run was performed.

## Evidence

- Starting and final revision: `162d2b8f46b5dfc45ecc72bbd17730901914e51f`.
- Starting worktree was clean. Before the planning closeout edits, the
  post-run status showed only the authorized UI test modified.
- `desktop-app/test-results/sprint0165-chart-contract/` was absent before the
  run and exists afterward; its contents were not cleaned or overwritten.
- From `D:\Programming\openamx\desktop-app`, ran
  `bun run test:ui --workers=1 --output test-results/sprint0165-chart-contract tests/ui/html-chart-security.pw.ts`
  -> exit 1; 0 passed, 1 failed, 0 skipped. Browser output: 10 chart nodes,
  10 canvases, no browser errors. The greater-than-100 chart-row assertion
  and preview chart-table visibility assertion passed. Failure:
  `tests/ui/html-chart-security.pw.ts:165`, expected 1
  `.openamx-narrative-image`, received 0.
- From the repository root, `git diff --check` -> exit 0, no output.
- `git status --short --untracked-files=all` after closeout -> exit 0; six
  modified files (`desktop-app/tests/ui/html-chart-security.pw.ts`,
  `planning/ARCHITECT_BRIEFING.md`, `planning/STATUS.json`,
  `planning/decisions.md`, `planning/questions.md`, and `planning/state.md`)
  and one untracked file
  (`planning/sprints/0165-v0281-chart-table-test-contract-correction/builder-evidence.md`).
  The test output is ignored and isolated under the S165 directory.
- The required output-path precondition was true before the run. No rerun
  was attempted because the directory now exists and the handoff forbids
  overwriting it.

## Plan corrections

The plan correctly identified the chart-table contract mismatch, but its
assumption that this correction would make the entire focused file pass was
not borne out: the run reached a later embedded-preview narrative-image
assertion and failed there. This observation is not attributed to the chart
change, and the Builder did not expand scope or infer a cause. The Architect
should explicitly scope the remaining failure and authorize a safe, unique
output path before further verification.

## Recommended next Architect action

**Do**: Decide whether to plan a separate diagnosis/repair for the preview
narrative-image assertion and define its safe output-path gate.
**Owner**: Architect for scope; Lead Developer for any new implementation and
command/output authorization.
**Decision**: Keep S165 acceptance incomplete; do not overwrite the existing
output, alter unrelated assertions, or change other S164 dispositions.

Carry the test-contract correction forward as an implemented but
not-yet-accepted change. Preserve all prior sprint evidence and keep V0.28
closed.

---

## Where things stand

Five focused desktop checks were run, and each reproduced a failure; one
additional Help Center layout check passed. The chart failure's table
expectation conflicts with the written rule that charts hide their data table
unless requested. The diagram check could not safely run because it writes
protected older project files, and the Graph timeout still lacks attributable
project and build evidence. Next, the Architect needs to resolve the test
output conflict and get decisions on the remaining product behaviors before
repair work is assigned.

## Executive summary

**Business outcome**: Sprint 0164 produced current, serial evidence for five
UI files and identified one test-contract mismatch without changing product
code or tests.

**Current focus**: Resolve the diagram test's protected-output conflict,
confirm the Help Center inventory/export default/editor-focus contracts, and
obtain attributable evidence for the Graph timeout.

**What is proven**: Five authorized test files ran with one worker. The
chart-table assertion is inconsistent with the documented V0.19 behavior
because the fixture omits `showTable`; all five UI files had at least one
failed assertion, while the Help Center layout test passed.

**What is not live**: The diagram test was not run, and no native Graph
reproduction was attempted. No cause is assigned to the Graph timeout or
the unresolved Help Center, export, focus, or signature-help behaviors.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Focused UI evidence | attention | Five files ran; aggregate 1 passing, 5 failing. |
| Chart table contract | passed | V0.19 specifies omission when `showTable` is absent/false; the test fixture omits it. |
| Diagram output safety | attention | The test writes protected and other prior-sprint outputs forbidden by S164. |
| Graph timeout attribution | attention | No incident-attributed fixture, runtime logs, or verified target build/revision. |

## Current status

Sprint 0164 is closed as a diagnosis with explicit blockers and unresolved
product decisions. No source/test correction or residual disposition was
made. V0.28 remains closed.

## Since last sprint

Five focused UI files have fresh S164 results; the S162 historical outcomes
remain unchanged. The chart table mismatch is explained by the V0.19
`showTable` default, while the diagram file is blocked by protected writes.
The Graph timeout remains blocked as in S163.

## Architecture / file map

- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`:
  seven symptom rows, current evidence, contract assessment, and next gates.
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/builder-evidence.md`:
  exact commands, results, protected-output hashes, blockers, and closeout
  verification.
- `desktop-app/tests/ui/help-center.pw.ts`,
  `html-chart-security.pw.ts`, `shell-components.pw.ts`,
  `v13-language-editor.pw.ts`, and `v27-native-api-editor.pw.ts`: the five
  focused UI files run in S164.
- `docs/language-spec-v0.19.md` and
  `tests/fixtures/examples/kitchen-sink.amx`: authoritative chart visibility
  contract and the fixture that omits `showTable`.
- The diagram test's writes under S112 and the Graph incident evidence are
  detailed in the S164 ledger; prior sprint records remain unchanged.

## Decisions

- Do not alter source, tests, protected outputs, or prior-sprint artifacts in
  S164; no residual disposition or implementation repair was made.
- Treat the chart-table assertion as a test-contract mismatch under the
  V0.19 default-false rule. Consider a focused test correction only in an
  approved successor sprint.
- Keep Help topic inventory, export default, editor focus, signature-help
  cause, and Graph timeout unresolved. V0.28 remains closed.

## Risks / watch-items

- The diagram test writes protected S112 outputs and other prior-sprint
  artifacts; its required focused run conflicts with the no-write scope.
- `desktop-app/test-results/` was not inventoried before the first UI run;
  Playwright uses that shared output directory across serial commands.
- Five UI files still contain failing assertions; only the chart test
  contract mismatch is supported by current independent contract evidence.
- The Graph operation and target build remain unknown.

## Open questions for the Architect

- How should the diagram UI test be safely gated without changing protected
  or prior-sprint artifacts?
- Should the Help Center's 18-topic catalog, including `language-v0.27`, be
  the stable inventory? Should Export default to PDF or HTML?
- What keyboard focus sequence is intended from the outline toggle, and what
  evidence should establish the expected signature-help trigger?
- Can the Lead Developer provide the sanitized Graph project, timestamped
  app/webview logs with operation identifiers, exact executable/build and
  repository revision, and preceding action?

## Validation / test status

**Tests:** 1 passing, 5 failing.

Five focused UI files ran with one worker. The diagram file was blocked and
is not counted as a test result; no broad or unrelated suite was run.

## Evidence

- Starting/final revision: `824adcb66d50d69050108085b558aa3fcf8e55ff`.
- Environment: Windows 11 build `26300`; PowerShell `5.1.26100.10248`;
  Bun `1.4.5`; Node `v24.13.1`; Git `2.56.1.windows.2`; Playwright
  `1.64.1`; Chromium `156.0.8078.4`.
- `bun run test:ui --workers=1 tests/ui/help-center.pw.ts` (from
  `desktop-app`) -> exit 1; 1 passed, 1 failed; expected 17 topic IDs,
  received 18.
- `bun run test:ui --workers=1 tests/ui/html-chart-security.pw.ts` (from
  `desktop-app`) -> exit 1; 0 passed, 1 failed; 10 charts/canvases, no
  browser errors, 0 chart data rows (expected more than 100).
- `bun run test:ui --workers=1 tests/ui/shell-components.pw.ts` (from
  `desktop-app`) -> exit 1; 0 passed, 1 failed; expected `Saved report.html`,
  received `Saved report.pdf (256 bytes)`.
- `bun run test:ui --workers=1 tests/ui/v13-language-editor.pw.ts` (from
  `desktop-app`) -> exit 1; 0 passed, 1 failed; the source editor was
  inactive after the outline-toggle/Tab sequence.
- `bun run test:ui --workers=1 tests/ui/v27-native-api-editor.pw.ts` (from
  `desktop-app`) -> exit 1; 0 passed, 1 failed; `.editor-signature-help`
  was absent.
- Before and after each authorized run, both protected S112 outputs remained
  present, tracked-clean, and unchanged. Their SHA-256 values are recorded
  in the S164 `builder-evidence.md`.
- The diagram test command was not run because its hard-coded writes violate
  the protected/prior-sprint output constraint. No native Graph action,
  installer, executable, or mock/service test was run.
- `git status --short --untracked-files=all` was empty before and after each
  test run. Final `git diff --check` and final repository status are recorded
  in the S164 builder evidence.

## Plan corrections

The diagram test's hard-coded artifact writes make its focused run
incompatible with the S164 prohibition on changing protected/prior-sprint
outputs. Future planning must provide a safe output approach or keep that row
blocked; the Builder should not invent one. The shared Playwright results
directory also needs a pre-run inventory or explicit replacement authorization
when existing ignored test results must be preserved.

## Recommended next Architect action

**Do**: Plan only the supported chart test-contract correction, resolve the
diagram output conflict, and obtain the remaining product decisions and Graph
incident evidence before assigning implementation.
**Owner**: Architect for scope/test-output planning; Product Owner / Lead
Developer for user-behavior decisions and Graph evidence.
**Decision**: Keep unsupported causes unresolved, preserve S160-S163 history,
and do not reopen V0.28.

---

## Where things stand

Sprint 0163 found local desktop build artifacts, but none can be tied to the
reported Graph timeout. The only local runtime log has no Graph/RPC/timeout
markers, the available builds do not identify a source revision, and no
incident fixture was found. No app was launched and no tests were rerun; the
timeout remains blocked, all six UI residuals remain with the Lead Developer,
and V0.28 stays closed. The next step is to obtain the sanitized project,
timestamped app/webview logs, and exact executable/build revision.

## Executive summary

**Business outcome**: Sprint 0163 completed a bounded local-evidence review;
the reported Graph timeout remains unattributed and blocked.

**Current focus**: Obtain an incident-attributed sanitized fixture,
timestamped app/webview logs, and the exact target executable/build revision.

**What is proven**: The available development log contains no Graph/RPC or
timeout markers. Local development/stable package metadata does not establish
the source revision used for the screenshot; static source distinguishes
graph loading, saved-state loading, rendering, and later state saving.

**What is not live**: No native desktop reproduction was attempted. No
operation or layer is attributed to the timeout, and no cause or disposition
was assigned to any of the six UI residuals.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Bounded local candidate inventory | passed | Local log, build metadata, package candidates, and project manifests were inspected by metadata/whitelisted markers; artifacts were left untouched. |
| Graph timeout attribution | attention | No attributable fixture, relevant runtime log, or verified target build revision; no live run. |
| Six residual outcomes preserved | passed | S162 outcomes remain unchanged; no residual test was rerun and the Lead Developer retains disposition ownership. |

## Current status

S163 is closed as a read-only diagnosis with the live Graph timeout blocked.
The exact request remains unknown. No executable, installer, UI command, or
test was run, and no application/source/test or local incident artifact was
changed. V0.28 remains closed.

## Since last sprint

The S162 residual outcomes and graph harness/service results remain
historical and unchanged. S163 inspected local candidate metadata and
whitelisted log markers, but did not identify an incident fixture, useful
runtime trace, or target build revision.

## Architecture / file map

- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/builder-evidence.md`:
  candidate inventory, build provenance limits, static trace, preserved
  residual matrix, blocker, and final verification.
- `desktop-app/src/mainview/components/ProjectGraphView.vue`: separates graph
  loading, saved-state loading, rendering errors, and delayed state saving.
- `desktop-app/src/shared/rpc.ts` and `desktop-app/src/bun/index.ts`: typed
  RPC operations and Electrobun request-handler registration.
- `desktop-app/src/bun/desktopService.ts` and
  `desktop-app/src/bun/projectGraph.ts`: project graph enumeration/building
  and graph-state persistence.
- S162 evidence remains in
  `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/builder-evidence.md`;
  it was not modified.

## Decisions

- Do not launch the installer or development payload; neither is tied to the
  reported incident.
- Keep the live Graph diagnosis blocked until the sanitized fixture,
  timestamped app/webview logs, and exact target build revision are supplied.
- Preserve all six S162 residual outcomes. The Lead Developer owns their
  individual disposition; S163 assigns no causes or fixes.
- Keep V0.28 closed and make no release or platform-readiness claim.

## Risks / watch-items

- Available local build metadata has no verified source revision and cannot
  be matched to the screenshot's `V0.27.0` title.
- The only candidate runtime log is not incident-attributed and contains no
  Graph/RPC/timeout markers.
- The six residual behaviors remain unresolved; their S162 assertion
  outcomes do not establish causes.

## Open questions for the Architect

- Can the Lead Developer provide a sanitized minimal fixture, timestamped
  app/main-process and webview logs with operation/request identifiers, and
  the exact executable/build plus repository revision used for the timeout?
- After those inputs are verified, what exact action and command/output
  should be separately authorized for one live reproduction?
- Which individual dispositions should the Lead Developer make for the six
  residual UI behaviors?

## Validation / test status

**Tests:** 0 passing, 0 failing.

No tests were run in S163; rerunning the S162 Graph or residual tests was out
of scope. The S162 mock UI and service results remain historical and are not
native desktop RPC proof.

## Evidence

- `git rev-parse HEAD` -> exit 0;
  `929bc055f24c2acfc32c73e5d76be193e2fcba27`.
- `git status --short --untracked-files=all` -> exit 0; only the five
  authorized planning-record edits and the S163 evidence file are present;
  no application/source/test or local incident artifact is modified.
- `git diff --check` -> exit 0 with no output.
- Host: Windows 11 Home build 26300; PowerShell 5.1.26100.10248; Bun 1.4.5;
  Node v24.13.1. Desktop source package version is 0.27.0.
- Local development metadata says version 0.27.0/channel `dev`/hash `dev`,
  with no repository revision. The stable installer metadata says channel
  `stable`/hash `bi9aqzmp0kst`, also with no repository revision.
- The local development `app.log` has 10 lines and zero Graph operation,
  Graph, or timeout markers. It is not tied to the reported incident.
- No UI command, test, installer, or executable was run. Detailed candidate
  identifiers and hashes are recorded in the S163 builder evidence.

## Plan corrections

None — the plan held. The local inventory found candidates but did not
establish incident provenance, fixture safety, or target-build identity, so
the handoff's stop-before-launch rule was followed.

## Recommended next Architect action

**Do**: Obtain the sanitized fixture, timestamped app/webview logs, and exact
target executable/build revision; then define a separate command/output gate.
**Owner**: Lead Developer / Architect.
**Decision**: Keep the Graph diagnosis blocked until its inputs are
attributable; preserve residual decisions for the Lead Developer and keep
V0.28 closed.

---

# SPRINT 0162 BUILDER STATUS — Desktop Graph RPC and UI Residual Diagnosis

## Where things stand

The graph checks passed in the mock UI harness and desktop service, but neither proves the native desktop connection works. All six residual UI files were rechecked once; their assertion failures match the prior observations, and the diagram test's two protected outputs were restored after separate approval. The live timeout remains blocked until the sanitized project, app logs, and exact build identity are available.

## Executive summary

**Business outcome**: Sprint 0162 recorded current evidence for all six residual UI files and the graph service/harness checks; the live Graph timeout remains blocked.

**Current focus**: Obtain the missing live-reproduction inputs and plan owner-specific follow-up only after causes are supported.

**What is proven**: The graph UI harness passed 9/9, the graph service test passed 8/8, and the six residual tests total 5 passed, 6 failed, and 1 skipped. Each residual failure matches the S161 assertion observation. The two changed S112 outputs were restored to their recorded baseline hashes after separate approval.

**What is not live**: No native desktop reproduction was performed; the mock UI and service tests do not prove a native RPC round trip. The underlying causes of the six residual failures and the specific timed-out graph operation remain unidentified.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Graph view harness and service behavior | passed | Authorized graph UI test passed 9/9; `projectGraph.test.ts` passed 8/8. These checks are not native RPC evidence. |
| Six residual UI outcomes recorded | attention | Each file ran once with one worker; aggregate 5 passed, 6 failed, and 1 skipped. Failures match the S161 assertion observations. |
| Live Graph timeout diagnosis | attention | Sanitized fixture, runtime logs, and actual target-build identity remain unavailable; no RPC operation is attributed. |

## Current status

S162's authorized diagnostic checks are closed. The diagram UI test changed the two pre-inventoried S112 protected outputs; after separate approval, only those files were restored and their hashes match the pre-run baselines. All six residual UI files have one current result. No production or test source was changed, the live Graph issue remains blocked, and V0.28 remains closed.

## Since last sprint

S161's six residual outcomes and causality conclusions remain intact. S162 rechecked all six residual files once and added current graph harness/service results, but did not establish the cause of any residual or the live Graph timeout.

## Architecture / file map

- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/builder-evidence.md`: exact evidence, seven-row matrix, protected-output hashes, and blockers.
- `desktop-app/src/mainview/components/ProjectGraphView.vue`: distinguishes graph load, saved-state load, rendering, and later save paths.
- `desktop-app/src/bun/desktopService.ts` and `desktop-app/src/bun/projectGraph.ts`: service handler and graph construction.
- `desktop-app/src/bun/index.ts` and `desktop-app/src/shared/rpc.ts`: Electrobun request-handler registration and typed RPC contract.
- `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`: unchanged historical residual outcomes and S160 comparison.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and `planning/STATUS.json`: S162 closeout status and outstanding live-reproduction inputs.

## Decisions

- Do not infer the timed-out operation from the screenshot or from mock/service tests.
- Restore the two changed S112 outputs only after separate explicit approval; both now match their pre-run hashes.
- Each residual test file was run once. Do not rerun them as part of S162.
- Do not pre-scope repairs from assertions without supported causes; keep S160 causality findings unchanged.
- Keep V0.28 closed and preserve S160/S161 records.

## Risks / watch-items

- The actual executable/build and revision from the reported screenshot are unknown; the local package version is `0.27.0`, but no desktop process was running.
- All six residual behaviors remain unresolved; the one-worker rechecks confirm their assertions still fail but do not establish their underlying causes.
- The graph timeout's actual executable/build revision and runtime logs are unavailable.
- No live Graph request logs or approved sanitized fixture were available.

## Open questions for the Architect

- Can the Lead Developer provide a sanitized minimal project, app/main-process and webview logs, and the exact executable/build/revision used for the timeout?
- Can the Lead Developer provide a sanitized minimal project, app/main-process and webview logs, and the exact executable/build/revision used for the timeout?
- Which owners should receive the six residuals for cause investigation and future disposition?
- Who owns each residual for future follow-up? No repair sprint is proposed without supported causes.

## Validation / test status

**Tests:** 22 passing, 6 failing.

One additional test was skipped. This total is 9 graph harness passes + 8 graph service passes + 5 passes and 6 failures across the six residual files, plus 1 skipped native WebView2 test. The UI harness is mock-based, and no native desktop RPC claim is supported.

## Evidence

- From `desktop-app`, `bun test src/bun/projectGraph.test.ts`: exit 0; 8 passed, 0 failed, 45 expectations.
- From `desktop-app`, `bun run test:ui -- tests/ui/document-graph-view.pw.ts --workers=1`: user authorized; exit 0; 9 passed. This test uses the mock Vite harness.
- From `desktop-app`, `bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1`: user authorized; exit 1; 4 passed, 1 failed, 1 skipped. The last `.runtime-status` expected `AMXD011` but showed `Preview reflects the current buffer.` The test changed both protected S112 files; after a separate stop and approval, only those files were restored to their pre-run hashes.
- From `desktop-app`, `bun run test:ui -- tests/ui/help-center.pw.ts --workers=1`: user authorized; exit 1; 1 passed, 1 failed; expected 17 topic IDs, observed 18.
- From `desktop-app`, `bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1`: user authorized; exit 1; 0 passed, 1 failed; expected more than 100 chart data rows, observed 0.
- From `desktop-app`, `bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1`: user authorized; exit 1; 0 passed, 1 failed; expected `Saved report.html`, observed `Saved report.pdf (256 bytes)`.
- From `desktop-app`, `bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1`: user authorized; exit 1; 0 passed, 1 failed; expected the source editor to be focused, but it was inactive.
- From `desktop-app`, `bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1`: user authorized; exit 1; 0 passed, 1 failed; `.editor-signature-help` was absent.
- The separately authorized `git restore -- <path> <path>` command exited 0; both protected output hashes matched their pre-run baselines. Status and hashes were checked after each later UI command and remained clean.
- Before the authorized restoration, `git diff --check` exited 0 and warned that the changed S112 raw JSON would be converted from LF to CRLF on a future Git touch.
- Final verification after restoration and documentation updates: `git diff --check` exited 0 without warnings; `git status --short --untracked-files=all` exited 0 with the existing Architect pack and S162 planning/evidence changes, and no protected-output modifications; `git diff --cached --name-status` had no output; `planning/STATUS.json` parsed as valid JSON.
- From the repository root, `git rev-parse HEAD`: `6f60ac9fd005e50693a6ea115e263809a2efdea6`.
- Environment: Windows 11 Home build 26300, Bun 1.4.5, Node v24.13.1, Playwright 1.64.1, HeadlessChrome 156.0.8078.4. Desktop package version is 0.27.0; no desktop process was running.

## Plan corrections

None — the plan held. Its protected-output stop rule worked as intended; separate approval enabled restoration and the remaining five checks. Missing fixture/log/build identity blocks live graph diagnosis, and the residual assertions do not prove repair causes.

## Recommended next Architect action

**Do:** Obtain the sanitized reproducer, relevant logs, and exact target build identity for the Graph timeout; route the six residuals for evidence-based owner follow-up.
**Owner:** Lead Developer / Architect.
**Decision:** S162 checks are closed with the live Graph diagnosis blocked; do not infer repair causes or reopen V0.28.

---

# BUILDER CLOSEOUT — V0.28 Sprint 161 / Sprint 160 Disposition (2026-12-28)

## Where things stand

Sprint 161 isolated all six remaining UI failures and found none attributable
to Sprint 160. At the Lead Developer's direction, Sprint 160 and the V0.28
feature implementation are now closed with those failures retained as
attention residuals; the full UI suite is not represented as passing. No
release or platform-readiness decision is included.

## Executive summary

**Business outcome**: Sprint 161 completed residual triage; Sprint 160's
Explorer and splitter implementation is accepted with six unresolved UI
failures recorded as attention.

**Current focus**: Route the six unrelated UI residuals to their owning areas
for future disposition without reopening S160 implementation.

**What is proven**: All six named tests ran serially with one worker and
reached their failed assertions. The S160 code diff does not cause these
failures. The isolated result is 5 passed, 6 failed, and 1 skipped; the
existing S160 full-suite result remains 78/6/1.

**What is not live**: The six residual behaviors remain unresolved and are
not called pre-existing because there is no complete pre-S160 UI baseline.
The full UI suite is not green; no release or platform-readiness claim is
supported.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Six residuals isolated and compared with S160 changes | passed | One-worker results and a six-row causality matrix are recorded in S161 Builder evidence. |
| Full desktop UI acceptance | attention | The isolated tests total 5 passed, 6 failed, and 1 skipped; S160's final full run remains 78/6/1. |
| Sprint 160 implementation disposition | passed | Lead Developer directed S160/V0.28 feature closeout with six UI failures retained as attention. |

## Current status

No source or test edits were warranted during S161 triage. All six failures
were classified as unrelated to S160 changes, not as pre-existing. The
diagram test rewrote two protected S112 outputs; both were restored to their
pre-run hashes after separate explicit approval. Sprint 161 triage is
complete, and Sprint 160 is closed with residuals by Lead Developer direction.

## Since last sprint

Sprint 160's Explorer and minimized-splitter work remains implemented with
its focused checks and visual checkpoints recorded. Sprint 161 isolated the
six remaining UI failures without widening scope or repeating the full suite.

## Architecture / file map

- `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`:
  exact commands, outcomes, protected-output inventory, and six-row
  causality disposition.
- `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`:
  S161 triage and S160 closeout with residual ownership left open.
- `planning/STATUS.json`: S161 Builder closeout marker.
- `planning/ARCHITECT_BRIEFING.md`: this current-state handoff.
- No application or test files changed.

## Decisions

- Do not change source/tests: none of the six failures was shown to result
  from an S160-owned change.
- Retain S160's final 78/6/1 full-suite result; do not run another full suite
  solely to seek a different outcome.
- Preserve the absence of a complete pre-S160 baseline; do not describe
  these failures as pre-existing.
- Close Sprint 160 with the six failures recorded as attention; do not infer
  full UI success or release readiness.

## Risks / watch-items

- Six unrelated UI behaviors still fail their isolated tests.
- No complete S158 UI baseline exists, so chronology does not establish that
  any residual is pre-existing.
- No release, deployment, or platform-readiness claim follows from this
  Builder evidence.

## Open questions for the Architect

- Which owner/backlog should receive each of the six residuals, and should
  any be scheduled for follow-up?
- No further S160 implementation decision is open; the full UI result stays
  visible as attention.

## Validation / test status

**Tests:** 5 passing, 6 failing.

One additional test was skipped because the packaged WebView2 test requires
`OPENAMX_NATIVE_CDP_URL`. The six commands and individual counts are recorded in
`builder-evidence.md`. No source/test changes were made during S161 triage;
the approved S160 implementation remains unchanged. The full-suite result
remains 78 passed, 6 failed, and 1 skipped. `git diff --check` passed.

## Evidence

- `bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1`
  (`desktop-app`): exit 1; 4 passed, 1 failed, 1 skipped.
- `bun run test:ui -- tests/ui/help-center.pw.ts --workers=1`
  (`desktop-app`): exit 1; 1 passed, 1 failed.
- `bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1`
  (`desktop-app`): exit 1; 1 failed.
- `bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1`
  (`desktop-app`): exit 1; 1 failed.
- `bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1`
  (`desktop-app`): exit 1; 1 failed.
- `bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1`
  (`desktop-app`): exit 1; 1 failed.
- The diagram run changed both inventoried S112 outputs. After explicit
  restoration approval, `git restore --` was run for only those two paths
  (exit 0); both SHA-256 hashes returned to their baselines.
- `git diff --check` (repository root): exit 0.
- Environment: Bun 1.4.5, Node v24.13.1, Playwright 1.64.1, and
  HeadlessChrome 156.0.8078.4.

## Plan corrections

The S160 acceptance matrix required a green full UI suite, but the suite
retained six failures that S161 isolated as unrelated to S160; there is no
complete pre-S160 UI baseline to label them pre-existing. The Lead Developer
closed S160 with those failures explicitly recorded as attention, not as
passing. Their future owners remain a planning question.

## Recommended next Architect action

**Do:** Route each of the six attention residuals to its owning area or
backlog without reopening S160 implementation.
**Owner:** Architect.
**Decision:** S160 and V0.28 feature implementation are closed with six UI
failures retained as attention. No release or platform-readiness claim
follows.

---

# ARCHITECT UPDATE — V0.28 Sprint 161 Residual Triage Planning (2026-12-28)

## Where things stand

The Explorer tree and minimized-splitter fix passed their focused checks and
visual reviews. The final desktop UI run still has six failures, and the
Builder stopped without a third full run or unrelated fixes. Sprint 160
remains open; Sprint 161 is now scoped to determine which failures, if any,
were caused by Sprint 160.

## Executive summary

**Business outcome**: The Explorer redesign and splitter correction are
implemented, but the complete desktop UI result is not green.

**Current focus**: Isolate the six failures, fix only demonstrated Sprint
160 regressions under fresh code gates, and submit a closeout recommendation.

**What is proven**: Focused Explorer and splitter suites passed, both visual
checkpoints were accepted, desktop typecheck/service tests and web build
passed, and the final full UI suite reached assertions with 78 passed, 6
failed, and 1 skipped.

**What is not live**: The six failures are not causally classified, Sprint
160 is not closed, and no release or platform-readiness claim is supported.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Explorer and minimized/restored splitter behavior | passed | Focused suites passed 6/6 and 3/3; standard/narrow visual checkpoints were accepted. |
| Full desktop UI acceptance | attention | Final suite reached assertions but reported 78 passed, 6 failed, 1 skipped. |
| Residual causality and closeout | attention | No complete pre-S160 UI baseline exists; S161 triage and separate Product Owner disposition remain. |

## Plan corrections

S160's plan did not account for tests tied to the old Explorer markup and for
the mock-RPC source-resolution ordering bug; those were corrected under
separate narrow approvals. Six other failures remain without confirmed
causality. S161 now requires serial per-file classification before repairs,
limits fixes to demonstrated S160 regressions, preserves the S160 full-run
result, and adds explicit inventory/authorization for the two tracked S112
outputs written by diagram tests. Do not call failures pre-existing without
evidence or broaden into unrelated maintenance.

## Recommended next Architect action

**Do:** Hand Sprint 161 to the Builder for approved serial triage; require a
fresh file-by-file code gate for any S160-linked correction.
**Owner:** Builder / Lead Developer; Product Owner for residual disposition.
**Decision:** Keep Sprint 160 open until the six failures are classified and
the Product Owner accepts or returns its closeout recommendation. No release
or platform-readiness claim follows.

---

# BUILDER HANDOFF — V0.28 Sprint 160 Acceptance Hold (2026-12-27)

## Where things stand

The Explorer tree and compact toolbar are implemented, and the minimized
editor/context splitter now resizes in the focused regression. Both visual
checkpoints and the desktop build checks passed, but the full UI suite still
has six failures with no confirmed link to this sprint. Sprint 160 remains
open; the Lead Developer selected Architect follow-up for those failures. No
release authority follows.

## Executive summary

**Business outcome**: The desktop Project Explorer now has a searchable,
accessible tree and toolbar; the minimized Explorer no longer blocks editor/
context resizing.

**Current focus**: Decide how to handle six remaining failures in unrelated
UI areas before closing Sprint 160.

**What is proven**: Explorer workflows, minimized/restored pointer and
keyboard splitter behavior, desktop typecheck, service/RPC tests, and web
build passed. Direct visual checkpoints were accepted at standard and narrow
workbench widths.

**What is not live**: The complete Playwright UI suite is not green; Sprint
160 is not closed, and no release, deployment, or platform-readiness claim is
made.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Explorer tree, toolbar, and preserved workflows | passed | Focused Explorer UI suite passed 6/6; standard/narrow visual checkpoint accepted. |
| Minimized/restored editor-context splitter | passed | Focused resizable-runtime suite passed 3/3; pointer/keyboard and bounds assertions reached; visual checkpoint accepted. |
| Full desktop Playwright suite | attention | Final run: 78 passed, 6 failed, 1 skipped; six failures remain for separate disposition. |

## Current status

Stage 1 and Stage 2 implementation, approved direct visual checkpoints,
focused regressions, desktop typecheck, desktop service/RPC tests, and
`build:web` are complete. The full UI suite failed on its final approved run;
per the two-attempt limit no additional full run or unrelated repair was
attempted. Two tracked Sprint 112 evidence outputs were regenerated by the
UI suite and restored to their committed contents with explicit approval.
Final whitespace validation passed.

## Since last sprint

Sprint 159's omitted-tolerance correction remains Product Owner-accepted and
unchanged. Sprint 160 implements the V0.28 Explorer and splitter work; Sprint
161 remains the integrated V0.28 acceptance/closeout sprint.

## Architecture / file map

- [ProjectExplorer.vue](../desktop-app/src/mainview/components/ProjectExplorer.vue):
  nested tree, search expansion, toolbar, and existing operation events.
- [App.vue](../desktop-app/src/mainview/App.vue) and
  [app.css](../desktop-app/src/mainview/app.css): panel index preservation,
  collapsed sizing, and responsive rail/hidden-handle styles.
- [help-content.json](../desktop-app/src/mainview/components/help-content.json):
  updated tree, toolbar, and search guidance.
- `desktop-app/tests/ui/`: focused Explorer/splitter regressions and approved
  updates to existing tests for the new tree/toolbar semantics.
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`: approved
  source-order correction for opened test fixture documents.
- [builder-evidence.md](./sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md):
  code gates, initial failures, reruns, visual observations, and residuals.

## Decisions

- Reuse the installed Reka UI tree primitives; add no dependencies.
- Keep tree expansion local and restore its prior state when search clears.
- Keep a hidden disabled Explorer resize handle in the splitter group while
  collapsed so Reka UI continues mapping the visible editor/context handle
  to the correct panel pair.
- Keep all source/test edits within separately approved file gates. Do not
  infer full-suite acceptance or release authority from focused passes.

## Risks / watch-items

- Six full-suite failures remain: diagram frame status, expected help-topic
  count, chart data-row count, export-format status, V0.13 editor focus, and
  V0.27 signature help. Their detailed assertions are in the evidence file.
- `build:web` succeeded with Vite's non-fatal warning that the 3,029.81 kB
  main JavaScript chunk exceeds 500 kB.
- The initial Windows Playwright startup failure was preserved; the approved
  one-file `bun run vite` correction allowed the UI assertions to run.
- The full UI suite rewrote the tracked Sprint 112 measurement JSON and
  diagram-error screenshot. They were clean before testing and outside S160;
  only those two paths were restored with explicit approval.

## Open questions for the Architect

- The Lead Developer selected separate Architect follow-up. The Architect
  should decide whether the six failures receive a bounded investigation or
  existing baseline/test maintenance.
- Keep Sprint 160 unclosed until that disposition; Sprint 161 remains
  integrated acceptance and closeout.

## Validation / test status

**Tests:** 78 passing, 6 failing.

The final UI run had 85 outcomes: 78 passed, 6 failed, and 1 skipped. The
separate desktop service suite passed 9/0 with 116 expectations. Focused
Explorer and splitter suites passed 6/0 and 3/0 respectively; their tests are
not added to the full-suite count.

## Evidence

Windows environment: Bun 1.4.5, Vite 6.4.3, Node 24.13.1.

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run typecheck` | `desktop-app` | Exit 0; `vue-tsc --noEmit` passed. |
| `bun run test` | `desktop-app` | Exit 0; 9 passed, 0 failed, 116 expectations; RPC/service contract assertions passed. |
| `bun run build:web` | `desktop-app` | Exit 0; offline runtime, Vite, guide, worker, Sharp, and PDF-font steps passed; non-fatal chunk-size warning. |
| `bun run test:ui -- tests/ui/project-explorer-workflows.pw.ts` | `desktop-app` | Exit 0 after approved Windows startup fix; 6 passed, 0 failed. |
| `bun run test:ui -- tests/ui/resizable-runtime.pw.ts` | `desktop-app` | Exit 0; 3 passed, 0 failed. |
| `bun run test:ui` (first full run) | `desktop-app` | Exit 1; 70 passed, 14 failed, 1 skipped. |
| `bun run test:ui -- tests/ui/css-editor.pw.ts tests/ui/document-graph-view.pw.ts tests/ui/initial-active-document.pw.ts tests/ui/project-explorer-paths.pw.ts tests/ui/workbench-comfort.pw.ts --workers=1` | `desktop-app` | Exit 1 before harness fix; 20 passed, 2 failed. |
| `bun run test:ui -- tests/ui/initial-active-document.pw.ts --workers=1` | `desktop-app` | Exit 0 after harness fix; 7 passed, 0 failed. |
| `bun run test:ui` (approved final full rerun) | `desktop-app` | Exit 1; 78 passed, 6 failed, 1 skipped. Assertions ran; no third full run. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors after restoring the two approved test-generated artifacts. |

Both full UI runs covered the same suite; their pass counts are not added
together. Direct standard/narrow visual notes and the exact remaining failure
details are in
[builder-evidence.md](./sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md).

## Plan corrections

The plan did not account for existing UI tests that depended on the former
grouped-list/button markup, nor for a harness source-resolution ordering bug.
Those were corrected under separate narrow approvals. The remaining six
full-suite failures have no confirmed connection to the sprint; do not expand
the scope without a new Architect decision.

## Recommended next Architect action

**Do:** Plan a bounded follow-up or assign the six failures to existing
baseline/test maintenance.
**Owner:** Architect.
**Decision:** Keep Sprint 160 open; no release or platform-readiness claim is
supported.

---

# ARCHITECT UPDATE — V0.28 Sprint 160 Planning (historical pack-ready snapshot; 2026-12-27)

## Where things stand

The V0.27 omitted-tolerance runtime correction is implemented, verified, and
accepted by the Product Owner. V0.28 work has not started. The numbering now
matches the repository: Sprint 160 is the Explorer and splitter
implementation; Sprint 161 is integrated acceptance and closeout.

## Executive summary

**Business outcome**: The `an.allclose` and `an.isclose` runtime correction
is accepted; V0.28 implementation is now sequenced without reusing its sprint
number.

**Current focus**: Hand the staged Sprint 160 Project Explorer and splitter
implementation pack to the Builder for its separate code gates.

**What is proven**: S159 typecheck, focused runtime tests, full root tests,
and whitespace check passed; its Product Owner acceptance is recorded.

**What is not live**: The V0.28 Explorer redesign and splitter fix are not
implemented or visually accepted. No release, deployment, or platform
readiness is claimed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S159 runtime correction | passed | Product Owner accepted the verified S159 implementation and test closeout. |
| S160 V0.28 implementation readiness | passed | Scope and renumbering are agreed and recorded in the amended V0.28 plan and four-file pack. |
| V0.28 UI and visual acceptance | attention | Implementation has not started; S160 code gates and visual checkpoints remain. |

## Plan corrections

The V0.28 master plan assigned Project Explorer implementation to Sprint 159
and integrated acceptance to Sprint 160. The repository used Sprint 159 for
the distinct V0.27 runtime correction. By Product Owner decision, the master
plan now assigns the same V0.28 implementation to Sprint 160 and its
integrated acceptance/closeout to Sprint 161; product scope is unchanged.
Sprint 158's historical Playwright startup block remains separate from S160
results.

## Recommended next Architect action

**Do:** Hand Sprint 160 to the Builder for the Stage 1 code gate, then require
the documented visual checkpoint before any Stage 2 splitter edits.
**Owner:** Builder / Product Owner.
**Decision:** S159's implementation and test closeout is accepted only; no
release or platform authority follows. S160 implementation still requires
separate staged Builder approvals.

---

# BUILDER HANDOFF — V0.27 Sprint 159 Runtime Correction (2026-12-27)

## Where things stand
The interpreter now handles omitted tolerance arguments for both closeness checks without looking up missing source details. The runtime and focused checks passed, and the full project test suite passed. The Builder's work is complete; separate Product Owner acceptance and any release decision are still pending.

## Executive summary
**Business outcome**: Fixed the omitted-optional-tolerance runtime failure for `an.allclose` and `an.isclose`.

**Current focus**: Submit the verified Builder closeout for separate Product Owner disposition.

**What is proven**: Omitted two-argument and `rtol`-only calls execute for numeric and Measurement values; the no-emit typecheck, focused runtime suite, full root suite, and whitespace check passed.

**What is not live**: No release, deployment, publication, or platform-readiness claim is made. Desktop, browser, and VS Code suites were outside S159 scope; prior host/UI/CLI residuals remain unchanged.

## Current status
S159 implementation and Builder verification are complete. The full root suite passed 876 tests with 0 failures across 59 files; the focused runtime suite passed 9/0. This is Builder closeout only, not Product Owner acceptance or release authorization.

## Since last sprint
S158 remains accepted and closed with its recorded residuals. S159 fixes the separately tracked omitted-tolerance runtime behavior for both `an.allclose` and `an.isclose`; it does not reopen, retry, repair, or reclassify S155-S158 host/UI/CLI results.

## Architecture / file map
- `src/runtime/nativeApiRuntime.ts`: Measurement argument selection for comparison calls uses supplied positional arguments and available source nodes.
- `tests/nativeApiRuntime.test.ts`: interpreter regressions for both APIs, omitted tolerance shapes, numeric/Measurement operands, and unsupported Measurement tolerances.
- `planning/sprints/0159-v27-optional-tolerance-runtime-fix/builder-evidence.md`: commands, results, changed files, and test arithmetic.
- `planning/state.md`, `planning/decisions.md`, `planning/STATUS.json`, and this briefing: S159 closeout records.
- No `planning/ROADMAP.md` exists; no roadmap row was changed.

## Decisions
- Leave omitted tolerances out of runtime Measurement analysis and pass only caller-provided arguments to the package, preserving its defaults.
- Keep compared-Measurement unit checks and the dimensionless, non-affine rule for supplied Measurement tolerances.
- Keep all S155-S158 evidence and residuals separate and unchanged. Do not infer Product Owner acceptance, release, or platform readiness from passing S159 checks.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Omitted-tolerance interpreter behavior for both APIs | passed | Focused regression suite passed 9/0, including numeric and Measurement cases. |
| Root typecheck and tests | passed | No-emit typecheck passed; root suite passed 876/0 across 59 files. |
| Release/platform and inherited host/UI/CLI disposition | attention | S159 grants no release authority; prior residuals remain recorded and were not rerun. |

## Risks / watch-items
- Product Owner disposition of this Builder closeout is still separate.
- The scoped root checks do not constitute desktop, browser, VS Code, release, or platform-readiness validation.
- S158 acceptance and the historical S155-S158 residuals remain intact and must not be merged or reclassified.

## Open questions for the Architect
No implementation or product-semantic question remains within S159. Product Owner disposition is still required before describing the sprint as accepted.

## Validation / test status
**Tests:** 876 passing, 0 failing.

The full root suite includes the focused runtime test file; its 9 tests are not added a second time. Relative to S158's recorded 875-test root result, S159 adds one regression test, yielding 876 passing root tests. The focused suite reports 107 expectations; the full root run reports 6,976 expectations across 59 files.

## Evidence

All commands ran from the repository root on Windows with Bun 1.4.5.

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run tsc --noEmit` | Repository root | Exit 0; no-emit TypeScript check passed. |
| `bun test tests/nativeApiRuntime.test.ts` (first run) | Repository root | Exit 1; 8 passed, 1 failed, 103 expectations. The test expected source line 3 but the wrapped document correctly reported line 4. |
| `bun test tests/nativeApiRuntime.test.ts` (after correcting that assertion) | Repository root | Exit 0; 9 passed, 0 failed, 107 expectations. |
| `bun test` | Repository root | Exit 0; 876 passed, 0 failed, 6,976 expectations across 59 files. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. |

The test-only line expectation was corrected once within scope; no product-code repair was required beyond the approved runtime change.

## Plan corrections
None — the plan held.

## Recommended next Architect action
**Do:** Request separate Product Owner disposition of the verified S159 Builder closeout, then plan the next sprint without reopening prior residuals.
**Owner:** Architect to coordinate; Product Owner to accept or return the closeout.
**Decision:** Builder verification is complete; acceptance and any release/platform decision remain separate.

---

# BUILDER HANDOFF — V0.27 Sprint 158 Integrated Acceptance (2026-12-22)

## Where things stand
The Product Owner accepted and closed Sprint 158 after performing checks and tests, confirming that V0.27.0 feature implementation is complete. Root, desktop service/worker, and current Node 22 protocol checks passed; the recorded desktop browser startup block and VS Code cleanup failure remain visible. This closes the sprint, not a release or platform-readiness claim.

## Executive summary
**Business outcome**: Sprint 158 is accepted and closed, completing implementation of the V0.27.0 features with cross-surface evidence and recorded residuals.

**Current focus**: Carry the accepted V0.27.0 implementation baseline forward; keep the S155 `an.allclose` correction on its separate path.

**What is proven**: Catalog/build and root test results, Bun and Node 22.23.2 native smoke, S153 package and worker probes, desktop typecheck/tests/web build, VS Code compilation, and a current Node 22 LSP handshake.

**What is not live**: No release, deployment, certification, platform-readiness, or visual UI acceptance is claimed. The desktop browser suite did not start, VS Code host cleanup has an EBUSY residual, and the omitted-tolerance `an.allclose` correction is not verified.

## Current status
Sprint 158 is accepted and closed by the Product Owner, who confirmed that checks and tests were performed and V0.27.0 feature implementation is complete. The root suite passed 875/0 with 6,958 expectations; the separate VS Code host suite reported 32 passing and 1 failing on EBUSY. Desktop typecheck, service tests, worker tests, and web build passed; its single UI attempt was blocked before test startup. No source or generated-source changes were made.

## Since last sprint
S157 remains complete with its own residuals: 31/2 VS Code EBUSY, the CLI AMX6001 refusal because its target existed, and the separately assigned S155 `an.allclose` issue. S158's 32/1 VS Code run is a new distinct result. The S156 32/1 host and desktop Playwright pre-start failures remain historical and unchanged.

## Architecture / file map
- `planning/sprints/0158-v27-integrated-acceptance-closeout/builder-evidence.md`: full status matrix, exact commands, outcomes, inventories, and closeout recommendation.
- `planning/sprints/0158-v27-integrated-acceptance-closeout/artifacts/`: command transcripts and pre/post CSV inventories.
- `src/renderer/diagramBrowserRuntime.ts`: protected generated output; unchanged at 83,556 bytes and its accepted Git blob/SHA-256.
- No product source, test, application, package, lockfile, or generated source file changed. Builder-owned tracked changes are confined to S158 planning/closeout records.

## Decisions
- The Lead Developer authorized the exact command matrix and inventory roots. Commands ran once; no dependencies were installed, no network/runtime download was used, and no outputs were cleaned or restored.
- Preserve the desktop UI startup block, the S158 EBUSY failure, the S157 CLI disposition, and the separate S155 `an.allclose` limitation. Do not infer Product Owner acceptance or release authority.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Root catalog, build, tests, and Bun/Node runtime checks | passed | Catalog/build passed; root suite 875/0; direct Bun and Node 22.23.2 smokes passed. |
| Desktop service, worker, and web build | passed | Typecheck passed; desktop tests 9/0; worker tests 14/0; web build passed. |
| VS Code compilation and current Node 22 protocol | passed | Compile and bounded LSP initialize/shutdown/exit probe passed. |
| Browser/host and separate runtime residuals | attention | Desktop UI failed before startup; VS Code host was 32/1 at EBUSY; `an.allclose` correction was not run. |

## Risks / watch-items
- VS Code host cleanup: one test failed with EBUSY removing its temporary workspace. Preserve the first result; no retry or runner investigation is authorized.
- Desktop browser/UI: the configured `.` web-server command was not recognized on Windows, so no UI assertions ran. A successful web build is not browser acceptance.
- The S155 omitted-tolerance `an.allclose` behavior remains unverified; no separate completion evidence was found.
- S157 CLI file emission remains unverified because the approved target already existed; no new target is authorized.

## Open questions for the Architect
No new S158 product-scope question is open. Product Owner disposition is ACCEPTED/CLOSED; the S155 correction remains separately assigned.

## Validation / test status
**Tests:** 907 passing, 1 failing.

This arithmetic combines the full root suite (875/0) and the separate VS Code host suite (32/1). Desktop and worker test counts below are targeted/overlapping checks and are not added again. The browser suite was blocked before tests started.

## Evidence

All commands ran on Windows 11 build 26300 with Bun 1.4.5 unless noted. The PATH Node was v24.13.1; the existing portable Node was v22.23.2. Exact raw transcripts and inventory CSVs are under the S158 `artifacts/` folder.

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 pinned package files. |
| `bun run generate:language` | Repository root | Exit 0; Langium generated files; no tracked generated-source change. |
| `bun run build` | Repository root | Exit 0; diagram runtime had 11 inputs and excluded `numpy-ts`. |
| `bun test tests/nativeApi.test.ts tests/nativeApiRuntime.test.ts tests/transpiler.test.ts tests/examples.test.ts` | Repository root | Exit 0; 75/0, 1,197 expectations, 4 files. |
| `bun test tests/parser.test.ts tests/listSemantics.test.ts tests/measurements.test.ts tests/v14MathLibrary.test.ts tests/transpiler.test.ts tests/examples.test.ts` | Repository root | Exit 0; 162/0, 1,351 expectations, 6 files. |
| `bun test` | Repository root | Exit 0; 875/0, 6,958 expectations, 59 files. |
| `bun run scripts/smoke-native-api-node.mjs` | Repository root | Exit 0 under Bun 1.4.5; numeric, Measurement, Complex FFT, and seeded Generator smoke passed. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version` | Repository root | Exit 0; v22.23.2. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\scripts\smoke-native-api-node.mjs` | Repository root | Exit 0; native smoke passed. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs` | Repository root | Exit 0; direct `numpy-ts@1.8.0` package probe passed. |
| `bun .\\planning\\sprints\\0153-v27-numpy-ts-qualification\\artifacts\\desktop-worker\\probe.js` | Repository root | Exit 0; existing desktop-worker package probe passed. |
| `bun run typecheck` | `desktop-app/` | Exit 0. |
| `bun run test` | `desktop-app/` | Exit 0; 9/0, 116 expectations across 2 files. |
| `bun test src/bun/jobWorker.test.ts` | `desktop-app/` | Exit 0; 14/0, 86 expectations. |
| `bun run build:web` | `desktop-app/` | Exit 0; Vite transformed 4,130 modules and the worker bundle completed. |
| `bun run test:ui` | `desktop-app/` | Exit 1 before tests started; Windows did not recognize the configured `.` web-server command. BLOCKED, no retry. |
| `bun run compile` | `vscode-extension/` | Exit 0. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0152-v26-integrated-parity-closeout\artifacts\node22-lsp-probe.cjs vscode-extension/dist/server.js` | Repository root | Exit 0; current server completed initialize/shutdown/exit. |
| `bun run test` | `vscode-extension/` | Exit 1; 32 passed, 1 failed with EBUSY removing one temp workspace. Run once; no repair. |
| `git diff --check` | Repository root | Exit 0; no output after closeout records were written. |

Pre/post inventory totals and the protected diagram hash are in
`planning/sprints/0158-v27-integrated-acceptance-closeout/builder-evidence.md`.
The S155 correction was checked for separate completion evidence; none was
present, so its status is NOT RUN/ATTENTION.

## Plan corrections
None — the plan held. The first desktop UI and VS Code host outcomes matched the packet's defined failure classifications; no scope change or source repair was needed.

## Recommended next Architect action
**Do:** Carry the accepted S158 closeout and completed V0.27.0 feature implementation into future planning; keep the S155 runtime correction distinct.
**Owner:** Architect.
**Decision:** No further S158 disposition is pending. Any release or publication decision remains separate.

---

# Previous Builder Handoff — V0.27 Sprint 157 Closeout (2026-12-22)

## Where things stand
Sprint 157 implementation, documentation, and example work are complete with recorded residuals and no separate Product Owner acceptance. The Sprint 158 Architect pack is prepared; Builder verification has not started. The CLI target remains untouched, and the EBUSY result is preserved without further diagnosis.

## Executive summary
**Business outcome**: Native API transpilation parity, V0.27 documentation, and the numerical-computing example are implemented and validated at the recorded scope.

**Current focus**: Prepare the Builder for Sprint 158 integrated acceptance. Keep the S155 runtime replan separate, retain the CLI AMX6001 residual without a new artifact, and preserve the S157 EBUSY result without investigation, retry, or repair.

**What is proven**: Catalog generation/check, root build, full root suite (875/0), focused transpiler suite (75/0), example and numbered-guide tests, strict generated compilation/execution, interpreter value/view parity, desktop typecheck/tests/web build, VS Code compile, and protected diagram isolation.

**What remains unresolved**: The CLI file emission attempt was blocked by an existing output target and remains an explicit residual; no fresh destination is required or authorized. The single S157 VS Code host run ended 31/2 on EBUSY cleanup; `an.allclose` with omitted tolerances remains assigned to S155. S156's desktop Playwright startup residual is unchanged, and no desktop UI test or visual acceptance was claimed.

## Current status
Sprint 157 Builder implementation and closeout are complete with residuals. The full root suite passed 875 tests; desktop typecheck, 9 desktop tests, and web build passed; VS Code compilation passed. The CLI transpilation command returned AMX6001 because its authorized target already existed, and the single VS Code host test run had two EBUSY cleanup failures. This closeout is not release, deployment, visual acceptance, or a separate Product Owner acceptance.

## Since last sprint
S156 remains accepted with residuals: its VS Code host run ended 32/1 at Windows EBUSY cleanup, and desktop Playwright failed before startup. S157's separate VS Code host run ended 31/2 with EBUSY cleanup; it was not retried. The S157 desktop UI suite was not run.

## Architecture / file map
- `src/numeric/nativeApi.ts`, `scripts/check-native-api-catalog.ts`, and `src/typechecker/checkDocument.ts`: catalog-driven native result-shape inference.
- `src/transpiler/emit.ts` and `src/transpilerRuntime.ts`: helper-call lowering, run-scoped context, result representation, and function/import behavior.
- `tests/nativeApi.test.ts`, `tests/transpiler.test.ts`, `tests/examples.test.ts`, and `tests/numbered-guide.test.ts`: inference, strict generated-code parity, example execution, and numbered-guide indexing.
- `docs/language-spec-v0.27.md`, `README.md`, `desktop-app/README.md`, `desktop-app/src/mainview/components/help-content.json`, and `vscode-extension/README.md`: V0.27 feature documentation and the disclosed `allclose` limitation.
- `examples/18_Numerical_Computing_with_Native_API.amx` and `examples/00_Table_of_Contents.amx`: executable example and standalone guide index.
- `desktop-app/src/bun/guideResources.ts` and its test: include and verify the new example in the offline desktop starter bundle.
- `planning/sprints/0157-v27-transpiler-parity-docs-examples/builder-evidence.md`: exact closeout commands, outcomes, file ownership, and inventory.
- Not changed: package manifests/lockfiles, `src/runtime/nativeApiRuntime.ts`, `moduleLoader.ts`, the protected diagram runtime, VS Code implementation, renderers, and report formats.

## Decisions
- No AMX product-semantic decision or S155 runtime change was made.
- The approved catalog/checker replan keeps public `CheckedType` and S155 runtime semantics unchanged.
- The desktop offline guide resource list was amended with separate approval so the numbered example ships in the starter bundle.
- The CLI output target was not overwritten. The S157 VS Code host failure is reported as observed, not retried or claimed green.

## Readiness signals

These signals describe S157 closeout evidence; Sprint 158 has not run.

| Signal | Status | Evidence |
| --- | --- | --- |
| Catalog/checker and generated parity | passed | Catalog check passed; focused transpiler tests 75/0; generated TypeScript strict-compiled and executed. |
| V0.27 spec and example | passed | Example and numbered-guide tests passed; full root suite passed 875/0. |
| Desktop typecheck/tests/web build | passed | Typecheck and web build exited 0; desktop test suite passed 9/0; 28 guide resources staged. |
| VS Code compile | passed | `bun run compile` exited 0. |
| VS Code host test | attention | One run: 31 passed, 2 failed with EBUSY cleanup; no retry. |
| CLI transpile output | attention | Safe AMX6001 refusal because the output target existed; existing file unchanged. |
| S155 allclose / S156 host/UI residuals | attention | Separate runtime defect and historical host/UI failures remain; no S157 runtime or UI repair. |
| Protected diagram output | passed | 83,556 bytes; accepted Git blob and SHA-256 unchanged. |

## Risks / watch-items
- The `an.allclose` failure is in S155 runtime argument-source handling for omitted optional tolerance parameters. Do not modify it under this sprint.
- CLI output remains unverified as a fresh filesystem artifact because the authorized destination already existed. Its 26,397-byte file was not changed.
- S157's VS Code host test has two EBUSY cleanup failures; S156's 32/1 and desktop Playwright pre-start failures remain separate historical results.
- The desktop UI test was not run. Do not claim clean host/UI behavior or visual acceptance.
- The protected diagram runtime must remain at the accepted content hash.

## Open questions for the Architect
No open S158 scope decision remains. Per Lead Developer direction, the S157 EBUSY cleanup result remains a residual without investigation in S158. The CLI disposition is resolved with no fresh destination; the S155 `allclose` correction remains on its separate replan path.

## Validation / test status
**Tests:** 875 passing, 0 failing.

This is the full root suite only. The focused transpiler suite passed 75/0;
desktop tests passed 9/0. The VS Code host suite is a separate residual:
31 passing and 2 failing with EBUSY cleanup. No desktop UI suite was run.

## Evidence

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run scripts/check-native-api-catalog.ts --write-catalog` | Repository root | Exit 0; generated metadata from 2,047 accepted inventory rows. |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package files verified. |
| `bun run build` | Repository root | Exit 0; diagram builder reported 11 inputs and excluded `numpy-ts`. |
| `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts` | Repository root | Exit 0; 75 passing, 0 failing, 1,197 expectations across 4 files. Generated TypeScript strict-compiled and executed. |
| `bun test tests/examples.test.ts` | Repository root | Exit 0; 25 passing, 0 failing, 402 expectations. Example interpreter/transpiler exports and views, deterministic output, method wrapper, and Complex helper were checked. |
| `bun test tests/numbered-guide.test.ts tests/examples.test.ts` | Repository root | Exit 0; 27 passing, 0 failing, 860 expectations. |
| `bun test` | Repository root | Exit 0; 875 passing, 0 failing, 6,954 expectations across 59 files. |
| `bun run src/cli.ts transpile examples/18_Numerical_Computing_with_Native_API.amx --out-dir ./dist/v27-numerical-computing` | Repository root | Exit 1, safely blocked with AMX6001 because the output target already existed. No `--overwrite` was used. Existing file remained 26,397 bytes, SHA-256 `03CAFE04E91119DAA33E746E3FBF4F8CE550B4C4F9E5F1E0FF11C1596454520F`. |
| `bun run typecheck` | `desktop-app/` | Exit 0. |
| `bun run test` | `desktop-app/` | Exit 0; 9 passing, 0 failing; desktop starter resource and RPC contract checks passed. |
| `bun run build:web` | `desktop-app/` | Exit 0; Vite built 4,130 modules and staged 28 guide resources, including the new example. Vite emitted the existing large-chunk advisory. |
| `bun run compile` | `vscode-extension/` | Exit 0. |
| `bun run test` | `vscode-extension/` | Exit 1; 31 passing, 2 failing. Both failed during EBUSY cleanup of temporary workspaces (`openamx-workspace-import-3vjocN` and `openamx-mixed-diagnostics-Fh24BB`). Run once; no retry. |
| `git diff --check` | Repository root | Exit 0; Git warned that LF in `src/numeric/nativeApi.ts` will be converted to CRLF on a later Git write. |

**Runtime versions:** Windows `10.0.26300.0`; Bun `1.4.5`; Node `v24.13.1`;
TypeScript `5.9.3`; pinned `numpy-ts` `1.8.0`. The working directory was
`D:\Programming\openamx`.

**Protected diagram:** `src/renderer/diagramBrowserRuntime.ts` remained
83,556 bytes, Git blob `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
`2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.

**Pre/post inventories (files / bytes):**

| Root | Before final validation | After final validation |
| --- | ---: | ---: |
| Root `dist` | 300 / 8,352,897 | 301 / 8,379,294 |
| Root `node_modules/.cache` | 4,471 / 9,818,292 | 4,885 / 10,851,944 |
| Desktop `build` | 99 / 304,951,431 | 99 / 304,951,431 |
| Desktop `.hutch` | 267 / 2,967,194 | 267 / 2,967,194 |
| Desktop `dist` | 76 / 47,461,490 | 77 / 47,477,448 |
| Desktop `artifacts` | 4 / 120,153,605 | 4 / 120,153,605 |
| Desktop `test-results` | 1 / 45 | 1 / 45 |
| Desktop `node_modules/.vite` | 76 / 57,387,266 | 76 / 57,387,266 |
| VS Code `out` | 48 / 20,362,021 | 48 / 20,379,160 |
| VS Code `dist` | 2 / 16,498,014 | 2 / 16,505,346 |
| VS Code `.vscode-test` | 4,748 / 1,479,112,267 | 4,749 / 1,479,151,705 |
| Resolved OS temp | 1,933 / 707,822,279 | 2,204 / 708,732,224 |

No cleanup or restoration occurred. The CLI target hash/size above matched
after the blocked command. `planning/ROADMAP.md` is absent.

**Builder-owned implementation/documentation files:** `README.md`,
`desktop-app/README.md`, `desktop-app/src/bun/guideResources.test.ts`,
`desktop-app/src/bun/guideResources.ts`,
`desktop-app/src/mainview/components/help-content.json`,
`docs/language-spec-v0.27.md`, `examples/00_Table_of_Contents.amx`,
`examples/18_Numerical_Computing_with_Native_API.amx`,
`scripts/check-native-api-catalog.ts`, `src/numeric/nativeApi.ts`,
`src/transpiler/emit.ts`, `src/transpilerRuntime.ts`,
`src/typechecker/checkDocument.ts`, `tests/examples.test.ts`,
`tests/nativeApi.test.ts`, `tests/numbered-guide.test.ts`,
`tests/transpiler.test.ts`, and `vscode-extension/README.md`.

**Builder-owned closeout records:** `planning/STATUS.json`,
`planning/ARCHITECT_BRIEFING.md`, `planning/state.md`,
`planning/decisions.md`, and this evidence file. The Architect-authored
`planning/plan-openamxV27MasterSprintPlan.md`, `planning/questions.md`, and
Sprint 157 requirements/blueprint/acceptance/handoff files remain distinct;
they are not represented as Builder-authored implementation changes.

## Plan corrections
The core S157 plan held. The numbered-guide test had to include the new standalone example reference, and the desktop offline guide required an explicitly approved resource-list/test update so the example ships in the starter bundle. The CLI output target was pre-existing; its AMX6001 refusal is retained as a residual, and the Lead Developer confirmed that no fresh artifact or destination is needed. Do not overwrite the existing file or claim CLI file emission was validated. The S155 `an.allclose` runtime defect remains outside S157; the S157 VS Code host run adds two EBUSY cleanup failures without changing the S156 historical result. For S158, the Lead Developer chose to preserve the EBUSY result without diagnosis, retry, or repair.

## Recommended next Architect action
**Do:** Hand the S158 integrated acceptance pack to the Builder for its separate command/host authorization and evidence pass. Preserve the S155 `an.allclose` replan and all S152-S157 residuals.
**Owner:** Builder / Lead Developer.
**Decision:** Do not diagnose, retry, or repair the S157 EBUSY result in S158; no fresh CLI output is needed. Builder closeout remains separate from Product Owner acceptance and grants no release authority.

---

# ARCHITECT AMENDMENT — V0.27 Sprint 157 Native Result Typing (2026-12-22)

## Where things stand
The generated-call path is partially implemented, but type checking blocks
before emission: scalar native calls are being treated as arrays, and an
explicit random `size` remains a scalar/array private union. The Lead
Developer directed a narrow checker/result-shape replan; existing Builder
changes remain unaccepted and untouched.

## Executive summary
**Business outcome**: S157's static result model will describe scalar versus
list results when the catalog and arguments prove the shape, allowing
generated TypeScript parity without a public type-system expansion.

**Current focus**: Amend the Builder packet to include narrow catalog
result-shape metadata, checker inference, and focused regression tests.

**What is proven**: The root build passes and the protected diagram bundle
remains unchanged; focused tests reproduced the checker mismatch.

**What is not live**: Native transpiler parity, full focused/root suite,
example/spec/docs, CLI output verification, or S157 closeout.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Runtime and transpiler helper | passed | Root build passes; partial generated-call path uses `openamx/transpiler-runtime`. |
| Static native result typing | attention | `an.abs`/`an.multiply` scalar calls infer Number[]; size-dependent random calls retain `NativeResult<array|number>`. |
| Scope and approval | attention | Checker/catalog changes are now planned but require a fresh file-by-file code gate. |
| S156 residuals | attention | VS Code 32/1 EBUSY and desktop Playwright pre-start failure remain accepted. |

## Plan corrections
The initial S157 packet excluded `checkDocument.ts`, so the transpiler fixture
failed before code emission. The replan adds catalog-driven shape rules only
for scalar-preserving elementwise calls and seeded-random optional `size`
results. Truly ambiguous cases remain private `NativeResult<...>`; public
`CheckedType` and S155 runtime semantics stay unchanged. Build must run before
strict transpiler tests so they use current `dist` declarations.

## Recommended next Architect action
**Do:** Return the amended S157 packet for a fresh Builder code gate covering
the checker/catalog result-shape scope.
**Owner:** Builder / Lead Developer.
**Decision:** Preserve partial work and the private type boundary; do not
claim parity or reset the previous failed validation history.

---

# ARCHITECT AMENDMENT — V0.27 Sprint 157 allclose Runtime Residual (2026-12-22)

## Where things stand
S157's Stage 2 transpiler parity passed 74/0, then exposed a separate S155
runtime defect: `an.allclose` throws when optional tolerance arguments are
omitted. The Lead Developer assigned that fix to a separate S155 runtime
replan; S157 must not change the adapter.

## Executive summary
**Business outcome**: S157 retains the transpiler/docs/example scope while
keeping the newly found runtime defect visible and separately owned.

**Current focus**: Amend S157 to use verified parity calls, document the
known allclose limitation, and continue Stage 3 after its code gate.

**What is proven**: Stage 1 result-shape typing passed; Stage 2 generated
code strict-compiled and passed 74 focused tests. The protected diagram
bundle stayed unchanged.

**What is not live**: The separate allclose runtime correction, S157
specification/example/docs, full root suite, CLI output, desktop/VS Code
revalidation, and S157 closeout.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S157 checker/result-shape | passed | Stage 1 catalog/checker tests passed; scalar and seeded-size result shapes are covered. |
| S157 transpiler parity | passed | Stage 2 focused transpiler/native/example suite passed 74/0. |
| S155 allclose optional arguments | attention | Omitted tolerance arguments throw in `nativeApiRuntime`; separate runtime replan required. |
| S157 docs/example | attention | Not started; requires the amended packet and code gate. |

## Plan corrections
The Stage 2 parity fixture's `an.allclose` call exposed a pre-existing
S155 runtime error when optional tolerance arguments were omitted. The
Builder replaced that fixture with `an.array_equal`; the Lead Developer
assigned the defect to a separate S155 runtime replan. S157 must not patch
or reclassify it, and any documentation mention must state the limitation.

## Recommended next Architect action
**Do:** Return the amended S157 packet for a fresh code gate covering the
remaining docs/example work, with allclose tracked separately.
**Owner:** Builder / Architect.
**Decision:** Preserve the accepted S155 runtime contract and S156 residuals;
no S157 allclose fix, clean host/UI claim, or release authority follows.

---

# ARCHITECT AMENDMENT — V0.27 Sprint 157 allclose Residual (2026-12-22)

## Where things stand
S157 Stage 2 transpiler parity passed 74/0, then exposed a separate S155
runtime defect: `an.allclose` throws when optional tolerance arguments are
omitted. The Lead Developer assigned that fix to a separate S155 runtime
replan; S157 must not change the adapter.

## Executive summary
**Business outcome**: S157 retains the transpiler/docs/example scope while
keeping the newly found runtime defect visible and separately owned.

**Current focus**: Amend S157 to use verified parity calls, document the
known limitation, and continue Stage 3 after its code gate.

**What is proven**: Stage 1 result-shape typing passed; Stage 2 generated
code strict-compiled and passed 74 focused tests. The protected diagram
bundle stayed unchanged.

**What is not live**: The separate allclose runtime correction, S157
specification/example/docs, full root suite, CLI output, desktop/VS Code
revalidation, or S157 closeout.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S157 checker/result-shape | passed | Stage 1 catalog/checker tests passed; scalar and seeded-size result shapes are covered. |
| S157 transpiler parity | passed | Stage 2 focused transpiler/native/example suite passed 74/0. |
| S155 allclose optional arguments | attention | Omitted tolerance arguments throw in `nativeApiRuntime`; separate runtime replan required. |
| Stage 3 docs/example | attention | Not started; requires the amended packet and code gate. |

## Plan corrections
The Stage 2 parity fixture's `an.allclose` call exposed a pre-existing
S155 runtime error when optional tolerance arguments were omitted. The
Builder replaced that fixture with `an.array_equal`; the Lead Developer
assigned the defect to a separate S155 runtime replan. S157 must not patch
or reclassify it, and any documentation mention must state the limitation.

## Recommended next Architect action
**Do:** Return the amended S157 packet for a fresh code gate covering the
remaining docs/example work, with allclose tracked separately.
**Owner:** Builder / Architect.
**Decision:** No S157 runtime fix; preserve the S156 residuals and make no
clean host/UI or release claim.

---

# BUILDER HANDOFF — V0.27 Sprint 157 Validation Halt (2026-12-22)

## Where things stand
The transpiler and shared runtime now contain a path for generated `an` calls, and the root build passed without changing the protected diagram output. Focused tests still find a type-checking mismatch for native calls inside functions, so generated-code parity is not proven. The specification, example, and documentation updates have not started; Sprint 157 is paused for an Architect replan.

## Executive summary
**Business outcome**: No new author-facing numerical feature is accepted yet. The generated-call path is partially implemented but remains unverified.

**Current focus**: Replan the native result typing issue before more implementation or validation.

**What is proven**: Root build passed; the protected diagram runtime retained the accepted 83,556-byte file, Git blob, and SHA-256. Most focused tests passed.

**What is not live**: End-to-end generated native execution/parity, per-run Generator proof, V0.27 specification, numerical example, documentation/help updates, full root validation, desktop/VS Code validation, or sprint closeout.

## Current status
Sprint 157 remains open and blocked during its transpiler/runtime stage. Focused validation ended at 69 passing and 1 failing. The remaining failure occurs during document checking, before code emission: scalar `an.abs(value)` in a function declared to return `Number` is reported as `Number[]`. A prior random-call wrapper also returned a private `NativeResult<array|number>` where `Number[]` was required. No changes were made to the checker, catalog, or S155 runtime semantics.

## Since last sprint
S156 remains accepted with residuals: VS Code host tests ended 32/1 at Windows EBUSY cleanup, and desktop Playwright failed before startup. Sprint 157 did not run or repair either host/UI runner.

## Architecture / file map
- `src/transpiler/emit.ts`: partial qualified-native lowering, private generated safe result types, per-run native context, and generated function closures within module initialization.
- `src/transpilerRuntime.ts`: partial helper delegating to S155's native adapter.
- `tests/transpiler.test.ts`: strict-compile/parity fixture and updated imported-measurement expectation; the new fixture is blocked at type checking.
- `tests/nativeApi.test.ts`: the approved focused change now expects catalog calls to lower through the runtime helper.
- `planning/STATUS.json`, `planning/state.md`, `planning/decisions.md`, this briefing, and S157 Builder evidence record the halt.
- Not changed: package manifests/lockfiles, native catalog/checker/runtime adapter, diagrams, desktop/VS Code implementation, docs, examples, and release metadata.

## Decisions
- No AMX product-semantic decision was made.
- The Lead Developer approved the narrow `tests/nativeApi.test.ts` update because its former assertion required transpilation to reject the feature Sprint 157 implements.
- The Builder did not expand scope into `src/typechecker/checkDocument.ts` or catalog semantics. Any such change requires Architect replan and a fresh code gate.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Root package build | passed | `bun run build` exited 0; diagram bundler reported 11 inputs and excluded `numpy-ts`. |
| Native transpiler parity | attention | Focused suite ended 69/1; scalar native function return typing remains blocked. |
| Protected diagram output | passed | 83,556 bytes; accepted Git blob and SHA-256 unchanged after build and tests. |
| S156 host/UI residuals | attention | VS Code 32/1 EBUSY and desktop Playwright pre-start failure remain unchanged. |

## Risks / watch-items
- The type checker currently infers scalar native results as `Number[]` in the tested function-return context; the accepted random overload also retains an array/scalar private union. This may require a type-checking/catalog plan correction outside the current approved file list.
- The first focused run preceded a root build, so existing generated-code tests saw stale `dist/transpilerRuntime.d.ts` without `amxNativeCall`. Running the authorized build first resolved those TS2305 errors.
- No generated native module has yet passed the new strict-compile-and-execute parity fixture.

## Open questions for the Architect
- The Lead Developer selected a Sprint 157 replan that includes narrowly
  scoped checker/result typing. Define the exact owned files and acceptance
  cases in the amended packet; the direction itself is not code-gate approval.
- Which scalar and random overload result categories should be asserted for
  function return annotations without broadening author-visible types?

## Validation / test status
**Tests:** 69 passing, 1 failing.

The focused command was run from the repository root. The initial run reported 64 passing / 6 failing (1,064 expectations). After the root build and focused changes, the suite reported 69 passing / 1 failing (1,121 expectations). The remaining failure is `strict-compiles native calls and preserves per-run parity across imported functions`, where checking the fixture reports `AMX3002: Expected Number, got Number[]` for scalar `an.abs(value)`.

## Evidence

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run build` | Repository root | Exit 0. `Offline diagram runtime PASS: 11 inputs; numpy-ts excluded.` |
| `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts` | Repository root | Initial run: 64 passed / 6 failed, 1,064 expectations. Later runs: 69 passed / 1 failed, 1,121 expectations. The final failing diagnostic is recorded above. |
| `$ErrorActionPreference = 'Stop'; $file = 'src\renderer\diagramBrowserRuntime.ts'; Write-Output ('Bytes: ' + (Get-Item $file).Length); Write-Output ('SHA256: ' + (Get-FileHash $file -Algorithm SHA256).Hash); Write-Output ('Git blob: ' + (& git hash-object $file))` | Repository root | Before and after build: 83,556 bytes, SHA-256 `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`, Git blob `09126f86625592e71b025e88ad542e78195677cb`. |

Pre-run → post-run file counts / bytes: root `dist` 300 / 8,322,493 → 300 / 8,334,629; root `node_modules/.cache` 3,235 / 6,913,525 → 3,506 / 7,551,686; desktop build, Hutch, dist, artifacts, test-results, and Vite cache unchanged; VS Code out, dist, and `.vscode-test` unchanged; resolved OS temp 1,922 / 707,517,873 → 1,924 / 707,664,876. No cleanup or restoration was performed.

Runtime baseline: Windows `10.0.26300.0`, Bun `1.4.5`, Node `v24.13.1`; `%TEMP%` and `%TMP%` both resolved to `C:\Users\gamez\AppData\Local\Temp`. Starting branch `feat/create-v0.27`, HEAD `c07dc81491a4fa9a033d71b45e1225a6e0ef4254`, worktree clean.

Not run after the halt: `bun run check:native-api-catalog`, full `bun test`, CLI transpilation, desktop typecheck/tests/web build, VS Code compile/test, and `git diff --check`. They are not reported as passes. Historical S156 host/UI residuals remain as recorded.

## Plan corrections
- The plan did not include a path to resolve checker result typing for scalar catalog calls inside function return annotations. The checker blocked the fixture before generated code could be compiled or executed; the Builder stopped rather than changing the out-of-scope checker/catalog.
- The verification order should run `bun run build` before strict-compiling generated code that resolves `openamx/transpiler-runtime` through `dist` declarations.
- The first two focused repair attempts did not resolve the issue: the seeded random wrapper remained `NativeResult<array|number>` versus `Number[]`, then `an.multiply(value, 3)` was reported as `Number[]` versus `Number`. An additional probe replacing that operation with `an.abs(value)` reproduced the scalar mismatch. No more repair attempts were made.

## Recommended next Architect action
**Do:** Amend Sprint 157 to define the checker/result-typing scope and acceptance cases, then present a fresh file-by-file Builder gate.
**Owner:** Architect / Lead Developer.
**Decision:** Include narrowly scoped checker/result typing in the replan; keep the current partial implementation unaccepted and preserve the test/build evidence and S156 residuals.

---

# BUILDER HANDOFF — V0.27 Sprint 156 (2026-12-22)

## Where things stand
The shared native API is connected to VS Code and desktop CodeMirror's
existing typed RPC, including catalog overloads. Root and desktop service
checks passed, and the new VS Code feature test passed. The desktop browser
suite could not start on Windows, while VS Code retains its known temp-cleanup
failure. The Product Owner accepted Sprint 156 as closed with both residuals
recorded; no visual or release acceptance is implied.

## Executive summary
**Business outcome**: Native diagnostics, completions, and overload-aware
signature help are wired through the existing VS Code and desktop surfaces.

**Current focus**: Sprint 156 is closed with residuals recorded; the next
Architect session can plan Sprint 157 while carrying these validation limits.

**What is proven**: Root catalog/tests/build, desktop typecheck/RPC tests/web
build, and the new VS Code native integration test passed. The diagram runtime
hash is unchanged and its build graph excludes `numpy-ts`.

**What is not live**: A successful desktop Playwright UI run, visual
acceptance, a clean VS Code host-suite result, or release/platform readiness.

## Current status
Implementation and authorized validation are complete. On 2026-12-22, the
Product Owner accepted Sprint 156 as closed with recorded residuals: the
final VS Code host suite reported 32 passing / 1 failing on Windows EBUSY
cleanup, and desktop `test:ui` failed before Playwright startup. Neither
runner was repaired; no clean host/UI pass is claimed.

## Since last sprint
S155 is accepted with the native runtime and diagram isolation in place.
S156 reused its shared catalog and editor facts and delivered the approved
LSP and typed-RPC/CodeMirror overload forwarding.

## Architecture / file map
- VS Code overload forwarding and host coverage:
  [server.ts](../vscode-extension/src/lsp/server.ts) and
  [providers.host.ts](../vscode-extension/src/test/providers.host.ts).
- Desktop RPC DTO, overload mapping, and accessible CodeMirror presentation:
  [rpc.ts](../desktop-app/src/shared/rpc.ts),
  [desktopService.ts](../desktop-app/src/bun/desktopService.ts), and
  [CodeEditor.vue](../desktop-app/src/mainview/CodeEditor.vue).
- Desktop service and browser-harness regressions:
  [rpc-contract-check.ts](../desktop-app/tests/rpc-contract-check.ts) and
  [v27-native-api-editor.pw.ts](../desktop-app/tests/ui/v27-native-api-editor.pw.ts).
- Exact files, validation attempts, inventories, and residuals:
  [S156 Builder evidence](./sprints/0156-v27-editor-desktop-vscode-integration/builder-evidence.md).

## Decisions
- No product-semantic decision was made. Desktop signature help carries a
  `signatures` array and active indices; legacy help is a one-entry list.
- Keep desktop on typed RPC; do not add an LSP transport.
- Preserve both runner results as residuals; do not infer visual acceptance.

## Risks / watch-items
- VS Code: one inherited Windows EBUSY failure remains after 32 passing tests.
- Desktop UI: Playwright did not start, so the CodeMirror UI test and visual
  behavior remain unverified despite passing typecheck and web build.
- The diagram runtime remains at the accepted S155 hash; do not modify it.

## Open questions for the Architect
- Carry the VS Code EBUSY and desktop UI startup residuals into integrated
  acceptance planning; do not silently repair either runner.

## Validation / test status
**Tests:** 910 passing, 1 failing.

Root catalog, focused tests (47/0), root build, full root suite (869/0 across
59 files), desktop typecheck, desktop RPC/service tests (9/0, 112
expectations), and desktop web build passed. The final VS Code run was 32/1
on EBUSY; desktop `test:ui` failed before test startup. `git diff --check`
passed. No release or visual-acceptance claim follows.

## Evidence
- Repository root: `bun run check:native-api-catalog` passed (406 paths);
  `bun test tests/editor.test.ts tests/nativeApi.test.ts` passed 47/0;
  `bun run build` passed; `bun test` passed 869/0 across 59 files.
- `vscode-extension/`: `bun run test` final run reported 32 passing and one
  EBUSY temp-cleanup failure. Two earlier results and the focused test-order
  repairs are preserved in the Builder evidence.
- `desktop-app/`: `bun run typecheck`, `bun run test`, and `bun run build:web`
  passed. `bun run test:ui` failed before tests with
  `'.' is not recognized as an internal or external command, operable program or batch file.`
- Repository root: `git diff --check` passed. Pre/post output/cache/temp
  inventories and the unchanged diagram SHA-256/Git blob are in the Builder
  evidence.

## Plan corrections
None — the plan held. The packet anticipated both host-runner residuals; each
was preserved without repair or a retry to force green.

## Recommended next Architect action
**Do:** Proceed with Sprint 157 planning and carry both validation residuals
into later integrated acceptance.
**Owner:** Architect.
**Decision:** Sprint 156 is closed with residuals; keep runner code untouched
and make no visual or release claim.

---

---

# BUILDER HANDOFF — V0.27 Sprint 155 Stage 2B Runtime Completion (2026-12-22)

## Where things stand
Stage 2B is implemented: approved `an` operations now run through the runtime
adapter, preserve Measurement units, and keep seeded random state inside one
evaluation. Root, diagram, Node 22, and desktop checks passed, and the
regenerated diagram bundle contains no `numpy-ts`. Two VS Code runs each
passed 31 tests and failed one on a Windows EBUSY temporary-directory cleanup
issue. The Product Owner accepted and closed the sprint with that failure
recorded as a residual; no release or visual-acceptance claim is made.

## Executive summary
**Business outcome**: The interpreter now executes the approved catalog
through one runtime adapter with scalar/list conversion, Measurement rules,
Complex output preservation, and evaluation-scoped Generators.

**Current status**: Product Owner accepted Sprint 155 as closed with recorded
residuals. The VS Code EBUSY result remains visible and is not called a pass.

**What is proven**: Catalog consistency, focused tests 54/0 (910 expectations),
diagram tests 28/0, root tests 869 across 59 files (6,861 expectations), root
build, portable Node 22.23.2 smoke, and desktop typecheck/tests/RPC/web build
passed. The diagram bundle has 11 inputs and no `numpy-ts`.

**What is not claimed**: A clean VS Code host suite, visual UI acceptance,
release readiness, or platform certification.

## Current status
Stage 2B implementation and authorized checks are complete. The Product Owner
accepted and closed Sprint 155 with recorded residuals on 2026-12-22. Two
authorized VS Code runs each reported 31/1 on Windows `EBUSY` during temporary
workspace directory removal; the final revalidation reproduced the failure.
The Builder did not modify the unrelated runner behavior.

## Since last sprint
S154 remains accepted with its private `NativeResult<...>` category. S155 now
implements the shared native runtime and Measurement rules while retaining
the amended FFT boundary and diagram isolation.

## Architecture / file map
- Adapter and Measurement conversion: [nativeApiRuntime.ts](../src/runtime/nativeApiRuntime.ts),
  [measurement.ts](../src/runtime/measurement.ts), and
  [environment.ts](../src/runtime/environment.ts).
- Native executor boundary and actual-result validation:
  [evaluateDocument.ts](../src/runtime/evaluateDocument.ts),
  [evaluateExpression.ts](../src/runtime/evaluateExpression.ts), and
  [checkDocument.ts](../src/typechecker/checkDocument.ts).
- Shared catalog metadata and checks: [nativeApi.ts](../src/numeric/nativeApi.ts),
  [check-native-api-catalog.ts](../scripts/check-native-api-catalog.ts),
  [nativeApi.test.ts](../tests/nativeApi.test.ts), and
  [nativeApiRuntime.test.ts](../tests/nativeApiRuntime.test.ts).
- Node smoke: [smoke-native-api-node.mjs](../scripts/smoke-native-api-node.mjs).
- Diagram isolation and generated output:
  [diagramModel.ts](../src/runtime/diagramModel.ts),
  [build-diagram-runtime.ts](../scripts/build-diagram-runtime.ts), and
  [diagramBrowserRuntime.ts](../src/renderer/diagramBrowserRuntime.ts).

## Decisions
- Keep the exact `numpy-ts@1.8.0` pin and S154's private
  `NativeResult<...>` category.
- The Lead Developer's FFT Measurement exception remains: only
  `fftshift`/`ifftshift` accept Measurements, preserving the exact leaves.
- No new product-semantic decision was made in Stage 2B. Catalog result
  alternatives remain private; no public `CheckedType` union was added.
- The accepted transitive native-call source location remains the containing
  function declaration start when the inner token is unavailable.
- Product Owner disposition: Sprint 155 is accepted and closed with the
  VS Code EBUSY residual recorded. This is not a clean-host or release claim.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Catalog and Measurement rules | passed | 406 catalog paths verified; focused runtime/static tests passed. |
| Native runtime and Node smoke | passed | Root 869 tests/59 files; Node 22.23.2 smoke passed. |
| Diagram isolation | passed | Diagram tests 28/0; generated bundle has 11 inputs and no `numpy-ts`. |
| Desktop checks | passed | Typecheck, 9/0 tests plus RPC, and web build passed. |
| VS Code host suite | accepted residual | Two runs each 31 passing, 1 EBUSY temp cleanup failure; S153 had the same, S154 was 32/0. |

## Risks / watch-items
- Both VS Code runs reported `EBUSY` removing temporary
  `openamx-workspace-import-*` directories under the user temp folder.
  Preserve the S153 31/1 and S154 32/0 results separately; the single final
  revalidation did not change the outcome and no runner fix was made.
- The generated diagram runtime changed only through authorized build scripts
  and remains free of `numpy-ts`; current size is 83,556 bytes.
- The test runners changed cache/output/temp inventories. The Builder did not
  manually clean or restore them; full deltas are in S155 evidence.

## Open questions for the Architect
No open product-scope questions remain. Preserve the VS Code EBUSY as an
accepted, recorded residual; any future runner work requires its own scope.

## Validation / test status
**Tests:** focused 54/0 (910 expectations); diagram 28/0; root 869 tests
across 59 files with no failures (6,861 expectations); desktop 9/0 plus RPC.
VS Code 31/1 EBUSY on both authorized runs. Portable Node 22.23.2 smoke
passed.

## Evidence

| Exact command | Result |
| --- | --- |
| `bun run scripts/check-native-api-catalog.ts --write-catalog` | Exit 0; generated catalog from 2,047 accepted inventory rows. |
| `bun run check:native-api-catalog` | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files. |
| `bun test tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Exit 0; 54 passed, 0 failed, 910 expectations. |
| `bun test tests/diagram.test.ts` | Exit 0; 28 passed, 0 failed, 297 expectations. |
| `bun run build` | Exit 0; TypeScript passed; diagram bundle check: 11 inputs, no `numpy-ts`. |
| `bun test` | Final exit 0; 869 tests across 59 files, 6,861 expectations; no failing tests. |
| Portable Node 22.23.2 `--version` and `scripts/smoke-native-api-node.mjs` | Exit 0; Node `v22.23.2`; numeric, Measurement, Complex FFT, and seeded Generator smoke passed; handle excluded. |
| `desktop-app/`: `bun run typecheck`, `bun run test`, `bun run build:web` | All exit 0; typecheck passed, 9/0 plus RPC, 4,130 Vite modules; non-failing large chunk warning. |
| `vscode-extension/`: `bun run test` | Two authorized runs, both exit 1; 31 passing, 1 EBUSY temp-directory cleanup failure. |
| `git diff --check` | Exit 0; no whitespace errors. Git warned that `src/numeric/nativeApi.ts` and `src/renderer/diagramBrowserRuntime.ts` may be converted from LF to CRLF. |

## Plan corrections
The plan underestimated that runtime validation had to understand private
`NativeResult` categories inside inferred list results, and that the catalog
parser collapsed dtype unions containing Boolean. The implementation gate was
amended to cover those directly related boundaries without a public type
union. The Node smoke also needed a narrow ESM extension resolver for the
repository's compiled output. The final VS Code revalidation reproduced the
historical EBUSY cleanup issue; no unrelated runner repair or cleanup was
performed.

## Recommended next Architect action
**Do:** Carry the accepted S155 closeout and its VS Code EBUSY residual into
the next approved sprint.
**Owner:** Lead Developer / Architect.
**Decision:** Sprint 155 is closed; do not treat the host failure as a clean
pass or as release/platform certification.

---

# Previous Builder Handoff — V0.27 Sprint 155 Stage 2A Isolation Checkpoint (2026-12-22)

---

# Previous Architect Amendment — V0.27 Sprint 155 Transitive Diagnostic Source (2026-12-22)

## Where things stand
The transitive native-call guard reports the start of the containing `fn`
declaration because that is the source range retained by the function-body
AST. The Lead Developer accepts that location as sufficient; the packet no
longer requires the nested native token's exact column.

## Executive summary
**Business outcome**: S155 has a feasible diagnostic acceptance rule for
direct and transitive native calls without expanding the AST source model.

**Current focus**: Return the amended packet for a revised Builder code gate.
The two prior repair attempts remain historical and are not reset.

**What is proven**: The Builder reproduced the transitive diagnostic at line
2, column 1 after two focused repairs; the exact evidence is preserved.

**What is not live**: The amended test has not been rerun, and no build,
diagram bundle proof, runtime suite, Node smoke, or integrated validation is
claimed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Diagnostic policy | passed | Direct calls use path/argument source; transitive calls may use the containing function declaration start. |
| Packet alignment | passed | Requirements, blueprint, acceptance, handoff, and planning ledgers now state the accepted source-location boundary. |
| Builder continuation | attention | A revised code gate is required; the two prior attempts remain recorded. |

## Plan corrections
The AST for a user-defined function body may retain only the declaration
start when a qualified native call is discovered transitively. The Builder's
actual diagnostic at that location is now accepted; the S155 test no longer
requires column 44 for the nested token. This changes the acceptance
criterion, not the diagnostic implementation or retry history.

## Recommended next Architect action
**Do:** Return the amended S155 packet for a revised Builder code gate.
**Owner:** Builder / Product Owner.
**Decision:** Keep the declaration-start source location for transitive
calls; do not reset the two prior attempts or require a third repair for the
superseded column assertion.

---

# ARCHITECT AMENDMENT — V0.27 Sprint 155 Diagram Runtime Isolation (2026-12-22)

## Where things stand
The Stage 2 build pulled `numpy-ts` into the generated browser diagram runtime
through a static evaluator import. The generated output grew to 8.78 MB and
remains untouched and unaccepted. The S155 packet now isolates native
execution from the diagram frame evaluator.

## Executive summary
**Business outcome**: S155 can proceed with runtime integration while
preserving the existing diagram animation and ordinary `fn` behavior without
shipping `numpy-ts` in the diagram bundle.

**Current focus**: Builder must submit a revised code-gate plan covering the
evaluator boundary, diagram runtime dependency check, and regenerated output.

**What is proven**: Stage 1 catalog/Measurement tests and build passed; the
Stage 2 failure and generated-output delta are recorded in Builder evidence.

**What is not live**: Stage 2 runtime integration, isolated diagram bundle,
runtime tests, Node smoke, full suite, and desktop/VS Code validation.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Native adapter separation | passed | Packet installs the adapter only in normal document evaluation and rejects native calls in frame-evaluated diagram expressions. |
| Diagram behavior boundary | passed | Preserve dynamic frames and ordinary `fn` calls; native results are precomputed and passed as AMX values. |
| Generated output validation | attention | Current 8.78 MB output remains unaccepted; a revised code gate and regenerated bundle-graph proof are required. |

## Plan corrections
The Stage 2 static import from `evaluateExpression.ts` pulled `numpy-ts` into
`diagramBrowserRuntime`. The revised packet injects native execution only into
normal document evaluation, keeps the shared AMX frame evaluator browser-safe,
and requires a build-graph assertion excluding the package. User-defined
`fn` calls without native calls remain dynamically resolved/executed before
each diagram frame is drawn. Native calculations must be materialized in the
main runtime and passed to diagrams; direct/transitive native calls in
frame-evaluated expressions are rejected.

## Recommended next Architect action
**Do:** Return the amended S155 packet for a revised Builder code gate.
**Owner:** Builder / Product Owner.
**Decision:** Preserve dynamic diagrams and ordinary `fn` calls without
embedding `numpy-ts`; do not accept or manually restore the existing generated
output.

---

# BUILDER HANDOFF — V0.27 Sprint 155 Stage 2A Test Halt (2026-12-22)

## Where things stand
The revised Stage 2A isolation changes are in place, but the diagram suite
still has one source-location assertion failure after two focused repairs.
The required build has not been run; the old oversized generated diagram file
remains untouched and unaccepted.

## Executive summary
**Business outcome**: Stage 1 is proven; Stage 2A executor isolation is
partially implemented and paused for a source-location decision.

**Current focus**: Architect amendment of the test/acceptance wording to
reflect the accepted function-declaration source context.

**What is proven**: Stage 1 passed its catalog check, 45/0 focused tests, root
build, and whitespace check. Stage 2A direct/transitive native-call rejection
is implemented; one assertion remains failing.

**What is not live**: Isolated bundle proof, Stage 2A build completion,
runtime-suite completion, Node smoke, full root suite, desktop/VS Code checks,
or release readiness.

## Current status
**PAUSED AFTER TWO FOCUSED REPAIR ATTEMPTS.** The remaining test expects the
transitive `an.size` location at line 2, column 44, but the diagnostic points
to the function declaration start at line 2, column 1. No third repair or
build was attempted.

## Since last sprint
S154 remains accepted with its private `NativeResult<...>` static category.
The Architect amended S155 to reject Measurement inputs for all FFT calls
except value-preserving `fftshift`/`ifftshift`. Stage 1 also corrected
`ArrayInput` catalog classification and scalar/list Boolean inference.

## Architecture / file map
- Stage 1 changed [nativeApi.ts](../src/numeric/nativeApi.ts),
  [check-native-api-catalog.ts](../scripts/check-native-api-catalog.ts),
  [checkDocument.ts](../src/typechecker/checkDocument.ts), and
  [nativeApi.test.ts](../tests/nativeApi.test.ts).
- Stage 2A changed [environment.ts](../src/runtime/environment.ts),
  [evaluateExpression.ts](../src/runtime/evaluateExpression.ts),
  [evaluateDocument.ts](../src/runtime/evaluateDocument.ts),
  [diagramModel.ts](../src/runtime/diagramModel.ts),
  [build-diagram-runtime.ts](../scripts/build-diagram-runtime.ts),
  [diagram.test.ts](../tests/diagram.test.ts), and
  [nativeApiRuntime.ts](../src/runtime/nativeApiRuntime.ts).
- No Stage 2A build was run, so the unaccepted
  [diagramBrowserRuntime.ts](../src/renderer/diagramBrowserRuntime.ts) remains
  at 8,782,086 bytes.

## Decisions
- Keep the exact `numpy-ts@1.8.0` pin and private `NativeResult<...>` type.
- Keep native execution out of diagram frames; compute native results in the
  main runtime and pass AMX values to diagrams.
- Reject direct/transitive native calls in diagram-frame expressions before
  rendering, while preserving ordinary dynamic `fn` behavior.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Catalog and static Measurement rules | passed | All 406 paths have rules; catalog check passes; Stage 1 tests/build passed. |
| Executor isolation wiring | attention | Stage 2A changes are present, but the focused diagram suite has one remaining location assertion failure. |
| Diagram bundle proof | attention | No post-isolation build has run; the 8.78 MB pre-amendment output remains unaccepted. |

## Risks / watch-items
- Do not run another repair or build until the source-location issue is
  replanned; the two-attempt limit has been reached.
- The previous generated diagram output remains modified in the committed
  baseline; no manual restoration is authorized.
- No Stage 2A bundle proof, root build, runtime suite, Node smoke, desktop, or
  VS Code validation is claimed.

## Open questions for the Architect
- Amend the S155 test/acceptance wording to record the Lead Developer's
  decision that the function declaration start is sufficient source context
  for a transitive native call.
- Return the amended packet with a revised Builder gate before work resumes.

## Validation / test status
**Tests:** 72 passing, 1 failing.

Latest combined Stage 2A run: 72 passed, 1 failed. The remaining failure is
the expected-versus-actual source column for a transitive native call. Stage
1's separate 45/0 result remains proven. No Stage 2A build or bundle test ran.

## Evidence

| Exact command | Result |
| --- | --- |
| `bun run check:native-api-catalog` | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files. |
| `bun test tests/diagram.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | First exit 1: 71/2; after repair 1: 72/1; after repair 2: 72/1 (remaining expected column 44, actual column 1). |
| Stage 2A pre/post inventory | Bun cache +7 files / 355,331 bytes; temp +1 zero-byte file; root `dist`, `node_modules`, and generated diagram output unchanged. |

## Plan corrections
The Stage 2A scanner finds transitive calls through user-defined functions,
but the function-body AST's source location is the declaration start rather
than the inner native token. The Lead Developer accepts that source context;
the Architect must amend the S155 test/acceptance text before Builder work
resumes.

## Recommended next Architect action
**Do:** Amend the S155 test/acceptance wording and return a revised Builder
gate.
**Owner:** Lead Developer / Architect.
**Decision:** No further repair or build until the amended packet and revised
gate are in place.

---

# Previous Builder Handoff — V0.27 Sprint 155 Stage 2 Halt (2026-12-22)

## Where things stand
Stage 1 passed its focused checks, and Stage 2 runtime work began. The first
build changed a protected generated diagram file substantially and failed
type-checking. You directed me not to accept or restore that file and to stop
for an Architect replan that isolates the numerical adapter from the diagram
bundle.

## Executive summary
**Business outcome**: The shared catalog and static Measurement rules are
implemented; runtime integration is paused.

**Current focus**: Architect replan of runtime isolation.

**What is proven**: Stage 1 catalog check, 45/0 focused tests, root build, and
`git diff --check` passed before Stage 2. The first Stage 2 build reproduced
two TypeScript errors and changed the protected generated file.

**What is not live**: Native runtime dispatch validation, runtime tests, Node
smoke, full root suite, desktop/VS Code checks, or release readiness.

## Current status
**PAUSED FOR ARCHITECT REPLAN.** Stage 2 code was approved and three runtime
files were changed. The root build changed the protected
`diagramBrowserRuntime.ts` from 80,283 bytes to 8,782,086 bytes, then TypeScript
reported TS2322 and TS2345. I did not retry, edit, or restore that generated
file.

## Since last sprint
S154 remains accepted with its private `NativeResult<...>` static category.
The Architect amended S155 to reject Measurement inputs for all FFT calls
except value-preserving `fftshift`/`ifftshift`. Stage 1 also corrected
`ArrayInput` catalog classification and scalar/list Boolean inference.

## Architecture / file map
- Stage 1 changed [nativeApi.ts](../src/numeric/nativeApi.ts),
  [check-native-api-catalog.ts](../scripts/check-native-api-catalog.ts),
  [checkDocument.ts](../src/typechecker/checkDocument.ts), and
  [nativeApi.test.ts](../tests/nativeApi.test.ts).
- Stage 2 changed [environment.ts](../src/runtime/environment.ts),
  [evaluateExpression.ts](../src/runtime/evaluateExpression.ts), and added
  [nativeApiRuntime.ts](../src/runtime/nativeApiRuntime.ts).
- The first root build regenerated protected
  [diagramBrowserRuntime.ts](../src/renderer/diagramBrowserRuntime.ts) at
  8,782,086 bytes. Its original and current hashes are in S155 Builder
  evidence.

## Decisions
- Keep exact `numpy-ts@1.8.0` and S154's private `NativeResult<...>` category.
- Reject Measurement inputs for every `an.fft.*` operation except
  `fftshift`/`ifftshift`; those preserve value and unit exactly in AMX list
  space.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Catalog rule coverage | passed | All 406 proposed paths have a valid rule; catalog check confirms 1,203 proposed rows, 844 exclusions, and 700 package files. |
| Static Measurement/FFT checks | passed | Focused native API tests include compatible arithmetic/comparison/reduction cases and FFT rejection/shift cases. |
| Stage 1 build and regressions | passed | Root build passed; focused tests 45/0; `git diff --check` passed. |
| Stage 2 build/protected output | attention | First build failed TS2322/TS2345 and changed the protected generated file; no retry or restore. |

## Risks / watch-items
- Do not accept or restore the generated diagram output without separate
  approval. The change is large and appears coupled to the new runtime import
  from the shared evaluator.
- Stage 2 TypeScript errors remain. Runtime tests, Node smoke, full root suite,
  desktop, and VS Code checks have not been run.
- Root `dist` and `%TEMP%` grew during the build; no cleanup occurred.

## Open questions for the Architect
- Revise the runtime integration boundary so `numpy-ts` is isolated from the
  protected diagram bundle. Do not authorize another build until the plan
  prevents or explicitly scopes that generated output change.

## Validation / test status
**Tests:** 45 passing, 0 failing.

Stage 1 only: `tests/nativeApi.test.ts` (13/0),
`tests/measurements.test.ts` (20/0), and `tests/listSemantics.test.ts` (12/0)
= 45/0 with 816 assertions. Stage 2 runtime tests were not run.

## Evidence

| Exact command | Result |
| --- | --- |
| `bun run check:native-api-catalog` | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files verified. |
| `bun test tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Exit 0; 45 passed, 0 failed, 816 expectations. |
| `bun run build` | Stage 1: initial exit 2 with two TypeScript diagnostics; one focused repair, retry exit 0. Stage 2: first attempt exit 2 with TS2322/TS2345 and protected diagram-runtime change; stopped before retry. |
| `git diff --check` | Exit 0; no whitespace errors (Git reported the LF-to-CRLF warning for `nativeApi.ts`). |
| Stage 2 Bun metadata fetch | Exit 0; latest/pinned remain `1.8.0`, MIT, Node `>=22`, and matching S153 integrity. |
| Stage 2 pre/post inventory | Diagram blob changed from `7bf9b08ff6b24b2333985afbc7b44a2da86f9158` to `1406b1f622133e1072c5457af9e31f09f4f9088b`; file grew to 8,782,086 bytes. Root `dist` +4 files / 17,497,424 bytes; temp +4 files / 126,061 bytes. |

## Plan corrections
S153's FFT/Complex Measurement conflict was resolved in the amended packet.
Stage 1 corrected the `ArrayInput` catalog category and scalar comparison
shape inference. Stage 2's shared evaluator import caused the protected
diagram bundle to grow substantially; the Architect must amend runtime
isolation before work resumes. The Lead Developer chose replan isolation and
did not accept the generated output.

## Recommended next Architect action
**Do:** Replan Stage 2 so the numerical adapter does not change the protected
diagram runtime; do not restore the current generated file without approval.
**Owner:** Lead Developer / Architect.
**Decision:** Keep the changed generated output untouched while the Architect
amends the plan and obtains a separate disposition.

---

# Previous Builder Handoff — V0.27 Sprint 155 Stage 1 Review Checkpoint (2026-12-22)

## Where things stand
The shared catalog now assigns a Measurement rule to all 406 accepted native
calls, and the static checker uses those rules. Stage 1 passed its focused
tests and root build; runtime execution has not started, and Stage 2 awaits
the operator's review and separate approval.

## Executive summary
**Business outcome**: S155's catalog and static Measurement boundary are
implemented, including the amended FFT rule.

**Current focus**: Operator review of Stage 1 before runtime implementation.

**What is proven**: Catalog consistency, 45/0 focused native/Measurement/list
tests, root build, and `git diff --check` passed.

**What is not live**: Native runtime dispatch, conversions, seeded execution,
Node smoke, desktop/VS Code checks, and release readiness.

## Current status
Stage 1 is **COMPLETE; AWAITING OPERATOR REVIEW**. No Stage 2 runtime files
have been changed. The prior code gate approved only Stage 1; Stage 2 requires
separate explicit approval.

## Since last sprint
S154 remains accepted with its private `NativeResult<...>` static category.
The Architect amended S155 to reject Measurement inputs for all FFT calls
except value-preserving `fftshift`/`ifftshift`.

## Architecture / file map
- Stage 1 changed [nativeApi.ts](../src/numeric/nativeApi.ts),
  [check-native-api-catalog.ts](../scripts/check-native-api-catalog.ts),
  [checkDocument.ts](../src/typechecker/checkDocument.ts), and
  [nativeApi.test.ts](../tests/nativeApi.test.ts).
- The shared catalog carries one valid Measurement rule per proposed path;
  the checker rejects stale policy entries and validates rule references.
- Runtime adapter, evaluator integration, environment-scoped generators,
  runtime tests, and Node smoke remain Stage 2.

## Decisions
- Keep exact `numpy-ts@1.8.0` and S154's private `NativeResult<...>` category.
- Reject Measurement inputs for every `an.fft.*` operation except
  `fftshift`/`ifftshift`; those preserve value and unit exactly in AMX list
  space.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Catalog rule coverage | passed | All 406 proposed paths have a valid rule; catalog check confirms 1,203 proposed rows, 844 exclusions, and 700 package files. |
| Static Measurement/FFT checks | passed | Focused native API tests include compatible arithmetic/comparison/reduction cases and FFT rejection/shift cases. |
| Stage 1 build and regressions | passed | Root build passed; focused tests 45/0; `git diff --check` passed. |
| Stage 2 runtime readiness | attention | Awaiting operator review and separate Stage 2 code-gate approval. |

## Risks / watch-items
- The first root build failed on two TypeScript typing errors; one focused
  repair resolved them and the authorized retry passed. The protected diagram
  runtime hash stayed unchanged.
- Build/test caches and root `dist` changed; no output or cache was cleaned or
  restored. Deltas are recorded in S155 evidence.
- Desktop, VS Code, direct Node smoke, and full root test suite have not been
  run.

## Open questions for the Architect
- No unresolved FFT/Complex Measurement policy question remains.
- Review Stage 1 output and approve or revise the Stage 2 file-by-file plan
  before runtime changes begin.

## Validation / test status
**Tests:** 45 passing, 0 failing.

Arithmetic: `tests/nativeApi.test.ts` (13/0), `tests/measurements.test.ts`
(20/0), and `tests/listSemantics.test.ts` (12/0) = 45/0 with 816 assertions.
Root build and whitespace check passed. This is not full-sprint verification.

## Evidence

| Exact command | Result |
| --- | --- |
| `bun run check:native-api-catalog` | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 pinned package files verified. |
| `bun test tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Exit 0; 45 passed, 0 failed, 816 expectations. |
| `bun run build` | Initial exit 2 with two TypeScript diagnostics; after one focused repair, retry exit 0. |
| `git diff --check` | Exit 0; no whitespace errors (Git reported the existing LF-to-CRLF warning for `nativeApi.ts`). |
| Stage 1 pre/post inventory | Root `dist` grew by 35,311 bytes across the failed/successful builds; Bun cache grew by 9 files / 12,585,816 bytes; the test run added 3 temp files / 26,884 bytes. Diagram blob/hash unchanged. |

## Plan corrections
S154's signature parser treated package alias `ArrayInput` as an object
instead of an array. Stage 1 normalizes that type alias in the shared catalog
and checker so valid FFT list calls type-check. Scalar comparisons also needed
shape-aware Boolean result inference; both issues are covered by the new
focused tests.

## Recommended next Architect action
**Do:** Review Stage 1 results and approve or revise the Stage 2 implementation
plan before runtime work.
**Owner:** Lead Developer / Builder.
**Decision:** Do not begin Stage 2 without explicit approval.

---

# ARCHITECT AMENDMENT — V0.27 Sprint 155 FFT/Complex Measurement (2026-12-22)

## Where things stand
The S155 packet now rejects Measurements for all FFT-namespace operations
except `fftshift` and `ifftshift`, which preserve each Measurement value and
unit exactly. The Builder has not changed source or tests and remains paused
until a revised code gate.

## Executive summary
**Business outcome**: S155 has a representable FFT/Measurement boundary;
Complex FFT results stay Complex, and no unit or imaginary component is
silently discarded.

**Current focus**: Return the amended packet for a new Builder code gate.

**What is proven**: The authorized package metadata, catalog check, and
existing focused native API tests passed before the Builder stopped.

**What is not live**: No S155 runtime implementation, full-suite/build result,
direct Node smoke, desktop/VS Code validation, or release readiness is
claimed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| FFT/Complex product boundary | passed | Lead Developer decision is explicit: only value-preserving FFT shifts accept Measurements. |
| S155 packet alignment | passed | All four sprint documents amended; S153 evidence remains historical. |
| Builder implementation gate | attention | Builder must receive a revised code gate before source changes. |

## Plan corrections
S153's FFT matrix allows Complex results while assigning Measurement-unit
preservation to FFT operations, but the runtime Measurement representation
stores only numeric values. The S155 amendment explicitly rejects Measurement
for every FFT-namespace call except `fftshift`/`ifftshift`; these operate as
AMX value permutations and preserve exact Measurement leaves. S153 artifacts
are not rewritten.

## Recommended next Architect action
**Do:** Return the amended S155 packet for a revised Builder code gate.
**Owner:** Builder / Product Owner.
**Decision:** Do not permit FFT Measurement coercion or Complex Measurement values; implementation remains separately gated.

---

# BUILDER HANDOFF — V0.27 Sprint 155 Paused Before Code (Pre-Amendment Snapshot, 2026-12-22)

## Where things stand
The S155 Builder stopped before source changes because the plan asked FFT
results to keep Measurement units even when those results can be Complex.
The Lead Developer chose to reject Measurement inputs to all FFT transforms,
keeping only value-preserving `fftshift` and `ifftshift`; the Architect must
update the sprint packet before implementation continues.

## Executive summary
**Business outcome**: S154 remains accepted; S155 runtime work has not begun.

**Current focus**: Architect amendment and a revised Builder code gate.

**What is proven**: The authorized package metadata check, native catalog
check, and existing focused native API tests passed.

**What is not live**: Numerical evaluation, Measurement arrays, random
execution, transpiler support, editor-surface wiring, or release readiness.

## Current status
**BLOCKED BEFORE SOURCE CHANGES.** The initial Stage 1 code gate and command
scope were approved, but the S153 FFT Measurement contract conflicts with
OpenAMX's Number-only `MeasurementValue`. The Product Owner's narrowed FFT
rule is recorded in [planning decisions](./decisions.md); implementation
requires an Architect-amended packet and a new code gate.

## Since last sprint
S154 was accepted and closed with its private `NativeResult<...>` static
category. No S155 source or test file has changed.

## Architecture / file map
- S155 requirements, blueprint, acceptance, and handoff need the FFT
  Measurement rule amendment before Builder implementation.
- `MeasurementValue.value` is a number in [measurement.ts](../src/runtime/measurement.ts);
  the S155 baseline native catalog and checker are in
  [nativeApi.ts](../src/numeric/nativeApi.ts) and
  [checkDocument.ts](../src/typechecker/checkDocument.ts).
- Preflight inventory snapshots and detailed command evidence are in
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md)
  and its `evidence/` directory.

## Decisions
- Keep the exact root `numpy-ts@1.8.0` pin and S154's private
  `NativeResult<...>` category.
- Reject Measurement inputs to all FFT transforms; allow only value-preserving
  `an.fft.fftshift` and `an.fft.ifftshift` handling.
- This decision changes the S155 acceptance boundary; the Architect must amend
  the packet. It does not grant code-gate approval.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Accepted package pin | passed | Bun metadata reports latest and pinned `1.8.0` with the S153 integrity. |
| Existing catalog baseline | passed | 406 paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package files verified. |
| S155 implementation readiness | attention | FFT Measurement rule needs to be reflected in the sprint artifacts and a revised code gate. |

## Risks / watch-items
- Do not silently drop units or imaginary components from FFT results.
- No build, full root suite, direct Node smoke, desktop check, or VS Code test
  was run. The protected diagram runtime was not changed.
- Pre/post inventory found two new temp files (72,741 bytes); no cleanup or
  restoration was performed.

## Open questions for the Architect
- Amend S155 requirements, blueprint, acceptance, and handoff to reject
  Measurement inputs for all FFT transforms while retaining only
  `fftshift`/`ifftshift` as value-preserving transforms.
- Reissue the Builder code gate after the packet amendment.

## Validation / test status
**Tests:** 10 passing, 0 failing.

This is the existing focused `tests/nativeApi.test.ts` baseline only. It is
not S155 implementation validation; no post-change or full-suite result is
claimed.

## Evidence

| Exact command | Result |
| --- | --- |
| `bun -e "for (const request of ['latest','1.8.0']) { const response=await fetch('https://registry.npmjs.org/numpy-ts/'+request); if(!response.ok) throw new Error(request+' registry status '+response.status); const data=await response.json(); console.log(JSON.stringify({request,version:data.version,license:data.license,engines:data.engines,exports:request==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity})); }"` | Exit 0; latest and pinned are `1.8.0`, MIT, Node `>=22`, and matching S153 integrity. |
| `bun run check:native-api-catalog` | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files verified. |
| `bun test tests/nativeApi.test.ts` | Exit 0; 10 passed, 0 failed, 68 expectations. |
| Pre-run inventory capture | Saved CSV/root manifest and metadata under `planning/sprints/0155-v27-numerical-runtime-measurement-adapter/evidence/`. |
| Post-baseline inventory capture | Two added temp files / 72,741 bytes; all other inventoried roots unchanged. Diagram blob `7bf9b08ff6b24b2333985afbc7b44a2da86f9158`, SHA-256 `EFCA882D5477D7DDDC6BF8F6A0558F57412F90794A5B76BBAAF6FBC64AA3BECE`, unchanged. |

## Plan corrections
The S153 matrix requested unit-preserving Measurement outputs for FFT
operations but also allows Complex results, while OpenAMX has no Complex
Measurement value. The Lead Developer selected explicit rejection for
all Measurement FFT transforms, retaining only `fftshift`/`ifftshift`; the
Architect must amend the S155 packet before work resumes.

## Recommended next Architect action
**Do:** Amend all four S155 sprint documents with the FFT Measurement
rejection rule and return the packet for a new Builder code gate.
**Owner:** Architect / Product Owner.
**Decision:** Preserve Measurement units and Complex values without coercion;
do not implement against the superseded acceptance text.

---

# Previous Architect Update — V0.27 Sprint 155 Planning (2026-12-22)

## Where things stand
Sprint 154 is accepted and closed with a private `NativeResult<...>` static
type and remaining S153-defined Measurement rules assigned to S155. The
candidate remains pinned at `numpy-ts@1.8.0`; no numerical execution is live
yet.

## Executive summary
**Business outcome**: S155 is planned to implement the interpreter-side
numerical runtime and Measurement adapter while preserving S154's static
result boundary.

**Current focus**: Builder handoff for S155, after its separate code gate and
command authorization.

**What is proven**: S154 root tests/build, desktop checks, and VS Code host
tests passed at its recorded scope.

**What is not live**: Numerical evaluation and Measurement arrays, random
execution, transpiler support, editor-surface wiring, visual acceptance, or
release/platform readiness.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S154 syntax/catalog | passed | Product Owner accepted closeout; all 406 paths and exclusions retained. |
| S155 runtime contract | attention | `NativeResult<...>` remains private/conservative; S155 must complete the Measurement rule coverage. |
| Validation boundary | attention | Use Bun-native package metadata; inventory OS temp roots and generated diagram output before tests/builds. |

## Recommended next Architect action
**Do:** Hand off Sprint 155 for the Builder's file-by-file code gate and authorized runtime implementation.
**Owner:** Builder / Product Owner.
**Decision:** Preserve the exact `numpy-ts@1.8.0` pin and S154's accepted residual boundaries; no release authority follows.

---

# ARCHITECT BRIEFING — V0.27 Sprint 154 Builder Submission (2026-12-22)

## Where things stand
Sprint 154 added a safe way to write approved `an` calls and an approved call list used by the checker and editor. The root, desktop, and VS Code builds and test suites passed on this Windows machine. The Product Owner accepted and closed the sprint with recorded residuals; the Architect should carry those limitations into S155 planning.

## Executive summary
**Business outcome**: OpenAMX now has qualified `an` call syntax and one versioned static catalog derived from the accepted S153 inventory.

**Current focus**: S154 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS; this closeout is not release or platform-certification approval.

**What is proven**: `numpy-ts@1.8.0` is pinned at the repository root with the accepted integrity; all 406 proposed paths and 844 exclusions are catalogued; qualified calls receive source-located static checks; core completion/signature facts use the catalog; evaluation and transpilation reject native calls explicitly. Root tests/build, desktop validation, and the VS Code host suite passed.

**What is not live**: Numerical evaluation, Measurement/array conversion, random execution, transpiler output, desktop/VS Code UI wiring, visual acceptance, publication, deployment, and platform certification.

## Current status
S154 is **ACCEPTED/CLOSED WITH RECORDED RESIDUALS** by the Product Owner. The accepted limitations are a conservative private `NativeResult<...>` for scalar/array alternatives and static Measurement checks limited to the documented subset; both are carried forward for S155. See [Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md). `planning/STATUS.json` remains unchanged per the S154 packet.

## Since last sprint
S153 qualified `numpy-ts@1.8.0` and produced the 2,047-row inventory; the Product Owner accepted that exact candidate for S154 planning. Preserve S153's root 845/0, desktop 9/0 plus RPC, desktop Windows `test:ui` startup failure, and VS Code 31/1 EBUSY as historical results. S154's current root suite is 855/0, desktop tests are 9/0 plus RPC, and the VS Code host suite is 32/0; none implies visual UI acceptance.

## Architecture / file map
- [S154 requirements](./sprints/0154-v27-qualified-namespace-static-catalog/requirements.md), [blueprint](./sprints/0154-v27-qualified-namespace-static-catalog/blueprint.md), [acceptance](./sprints/0154-v27-qualified-namespace-static-catalog/acceptance.md), and [Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).
- [Typed native API catalog](../src/numeric/nativeApi.ts) and [consistency checker](../scripts/check-native-api-catalog.ts); source inventory and package hashes remain in [S153](./sprints/0153-v27-numpy-ts-qualification/).
- Qualified-call grammar/AST is in [amx.langium](../src/language/amx.langium), [AST types](../src/ast/types.ts), and [Langium adapter](../src/parser/langiumAdapter.ts); static checking is in [checkDocument.ts](../src/typechecker/checkDocument.ts).
- Shared editor facts are in [completion.ts](../src/editor/completion.ts), [signatureHelp.ts](../src/editor/signatureHelp.ts), [highlighting.ts](../src/editor/highlighting.ts), and [symbols.ts](../src/editor/symbols.ts).
- Only explicit not-yet-supported guards were added to [evaluateExpression.ts](../src/runtime/evaluateExpression.ts) and [emit.ts](../src/transpiler/emit.ts). No desktop or VS Code source/configuration files changed.

## Decisions
- Keep the root dependency at exact `numpy-ts@1.8.0` with S153's matching integrity; do not add child-package copies or float the version.
- `an` is reserved; `np`, arbitrary member traversal, receiver-call syntax, and runtime invocation are not supported.
- `NativeGenerator` and ambiguous `NativeResult<...>` categories are internal only and cannot be named in AMX annotations or exported.
- No numerical execution, transpiler support, UI/RPC/LSP wiring, or release work was added. The generated diagram runtime was retained only after the user approved the build output.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Exact package pin and catalog provenance | passed | Version and integrity match S153; 406 paths, 1,203 proposed rows, 844 exclusions, and 700 package-file hashes verified. |
| Qualified parsing, static resolution, and explicit deferral | passed | Focused parser/checker cases pass; unknown/excluded calls and pre-runtime evaluation/transpilation fail explicitly. |
| Catalog-backed core editor facts | passed | Root/nested completion, incomplete prefixes, overload labels, active parameters, and legacy signature help pass focused tests. |
| Static result/Measurement completeness | attention | Ambiguous scalar/array results use internal `NativeResult<...>`; only basic Measurement families are accepted. |
| Root, desktop, and VS Code automated validation | passed | Root 855/0; desktop 9/0 plus RPC; VS Code host suite 32/0. No visual acceptance is inferred. |

## Risks / watch-items
- Sixty-five proposed paths contain multiple result categories. The current internal `NativeResult<...>` prevents invalid typed assignments, but does not model each scalar/array alternative as an AMX union.
- Measurement static rules cover dimensionless calls, basic arithmetic, `sqrt`, and `sum`/`mean`/`min`/`max`; other S153-permitted Measurement families currently fail with `AMX3007`.
- The initial metadata query preceded the first S154 cache inventory. After the user directed Bun-only commands, a fresh baseline was accepted; the npm cache later changed by one net file and 2,106,128 bytes despite no further npm commands. The change is unattributed and untouched.
- `%TEMP%` and `%TMP%` resolved to the same `C:\Users\gamez\AppData\Local\Temp`; `D:\AppData\Local\Temp` was absent in pre/post snapshots. Those aliases are duplicated in per-root summary counts.
- The root build regenerates tracked `src/renderer/diagramBrowserRuntime.ts`; the final retained hash and user approval are recorded in Builder evidence.
- Desktop `test:ui` was not run; its inherited S153 Windows startup failure remains historical. No visual desktop/VS Code pass is claimed.

## Open questions for the Architect
- No S154 Product Owner closeout decisions remain open. S155 planning should decide whether to improve scalar/array result typing and how to implement the remaining accepted Measurement families.
- Future candidate verification should use Bun-only metadata checks and a clearly isolated or re-baselined cache scope.

## Validation / test status
**Tests:** 896 passing, 0 failing.

Arithmetic: root `bun test` 855/0 + desktop `bun run test` 9/0 + VS Code host suite 32/0. The desktop RPC contract is an additional PASS outside that test-count sum. Desktop `build:web` passed with a Vite chunk-size warning. No UI test or visual application observation is claimed.

## Evidence

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun -e "const paths=['latest','1.8.0']; const results=await Promise.all(paths.map(async p=>{const response=await fetch('https://registry.npmjs.org/numpy-ts/'+p); if(!response.ok) throw new Error(p+' registry status '+response.status); const data=await response.json(); return {request:p,version:data.version,license:data.license,engines:data.engines,exports:p==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity};})); console.log(JSON.stringify(results,null,2));"` | Repository root | Exit 0; latest and pinned are `1.8.0`, MIT, Node `>=22`, S153 integrity. |
| `bun add --exact numpy-ts@1.8.0` | Repository root | Exit 0; root dependency installed and lockfile saved. |
| `bun run generate:language` | Repository root | Exit 0; generated Langium files successfully. |
| `bun run scripts/check-native-api-catalog.ts --write-catalog` | Repository root | Exit 0; catalog generated from 2,047 inventory rows. |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files verified. |
| `bun run build` | Repository root | Final exit 0. Initial and later failed attempts and repairs are documented in Builder evidence. |
| `bun test tests/nativeApi.test.ts tests/parser.test.ts tests/editor.test.ts` | Repository root | Final exit 0; 114/0 and 749 assertions. |
| `bun test` | Repository root | Final exit 0; 855/0. |
| `bun run typecheck`; `bun run test`; `bun run build:web` | `desktop-app/` | All exit 0; test 9/0 plus RPC PASS; web build completed with chunk-size warning. |
| `bun run compile`; `bun run compile-tests`; `bun run bundle-tests`; `bun run test` | `vscode-extension/` | All exit 0; 32 host tests passed, 0 failed. Existing `vscode-oniguruma` externalization warning remained. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. |

Pre/post inventories and root deltas are in [S154 evidence](./sprints/0154-v27-qualified-namespace-static-catalog/evidence/). The baseline is post-metadata-query; no files or caches were manually cleaned or restored.

## Plan corrections
- The handoff's npm metadata commands conflict with the user's Bun-only command instruction. Future Builder packets should specify a Bun-native registry fetch; the two historical npm lookups are recorded only as a pre-correction event.
- The blueprint did not resolve scalar-or-array result unions in the existing checker. The first union design broke unrelated consumers, so the Builder kept the existing `CheckedType` shape and used a private conservative `NativeResult<...>`; the Architect should settle this before S155.
- The blueprint references Measurement rules but does not assign every path to a static rule. Only basic families were implemented; the Architect should decide whether to expand S154 or formally defer the remaining families.
- The build's generated `src/renderer/diagramBrowserRuntime.ts` side effect should be named in future file/output inventories.

## Recommended next Architect action
**Do:** Plan S155 while carrying forward the accepted `NativeResult<...>` and Measurement-coverage residuals.
**Owner:** Architect
**Decision:** Select the runtime/type behavior and verification cases needed to close those residuals in the planned sequence.

The Product Owner accepted S154 with recorded residuals. Keep numerical execution and transpiler implementation in their planned later sprints; do not infer release readiness from parser, static-analysis, build, or host-test results.

---

# ARCHITECT UPDATE — V0.27 Sprint 154 Planning (2026-12-22)

## Product Owner decision
The Product Owner accepted Sprint 153's GO recommendation for the exact
`numpy-ts@1.8.0` candidate for Sprint 154 planning. This updates the
recommendation's disposition; S153's original Builder evidence and residuals
remain unchanged. Sprint 154 implementation still requires the Builder code
gate, and no release or publication authority follows.

## Current Architect action
Sprint 154's pack plans qualified `an` syntax and the versioned static catalog
from the accepted S153 inventory. It carries forward S153's correction to
inventory OS temporary roots before host tests. Numerical execution remains
in Sprint 155.

---

# ARCHITECT BRIEFING — V0.27 Sprint 153 Builder Closeout (2026-12-21)

## Where things stand
The package passed sample calculations on all five required environments, and the proposed API behavior is written down. The next step is for the Product Owner to accept or reject the candidate. It has not been added to the product. Two existing test-runner issues remain visible in the evidence.

## Executive summary
**Business outcome**: OpenAMX has a version-specific callable inventory and numerical/Measurement contract for the V0.27 numerical API, plus direct runtime evidence for `numpy-ts@1.8.0`.

**Current focus**: Sprint 153 is closed by the Builder with a **GO recommendation**; Product Owner disposition and any production dependency adoption remain separate.

**What is proven**: The exact package release is MIT-licensed and declares Node `>=22`. Root Bun, direct Node 22.23.2, a VS Code-style CommonJS bundle, a desktop Bun worker, and an actual Chromium/Vite browser probe all passed. Nested-list conversion, `linalg.inv`, Measurement mean normalization, explicit seeded generators, a method-only ndarray operation, and one existing transpiler builtin boundary were exercised.

**What is not live**: No production dependency, `an` syntax, runtime adapter, editor support, or transpiler feature was implemented. The Product Owner has not yet accepted or rejected the candidate. No release or platform-certification claim is made.

## Current status
Builder closeout recommends GO for exact `numpy-ts@1.8.0`; the package remains isolated under the Sprint 153 spike. The inventory has 2,047 callable rows across `.`, `./node`, and `./core`: 1,203 proposed and 844 explicitly excluded, with no missing or undeclared runtime callables. See [Sprint 153 Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md).

## Since last sprint
S152 was accepted/closed with recorded residuals. Preserve its original root 834/9 result separately from the later authorized 844/0 follow-up; its initial desktop AMX3002/UI-runner failures separately from the later desktop 9/0 plus RPC pass; VS Code 31/1 EBUSY and S151's distinct 32/0; the direct Node 22.23.2 handshake PASS; and Builder UI rows NOT RUN/BLOCKED separate from the Product Owner's report.

## Architecture / file map
- [Sprint 153 Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md) — authorization, package provenance, five-host matrix, baseline commands, retries, cache inventories, recommendation, and residuals.
- [Callable inventory](./sprints/0153-v27-numpy-ts-qualification/api-inventory.csv) and [inventory rules](./sprints/0153-v27-numpy-ts-qualification/api-inventory-notes.md) — exact exports, overloads, source lines, proposed mappings, and exclusions.
- [Numerical contract](./sprints/0153-v27-numpy-ts-qualification/numerical-contract.md) — shape, dtype, Measurement, random-state, mutation, errors, and serialization behavior.
- [Isolated spike](./sprints/0153-v27-numpy-ts-qualification/spike/) — pinned package, reproducible inventory/contract/typecheck/probe/bundle scripts; no production installation.
- [S153 evidence](./sprints/0153-v27-numpy-ts-qualification/evidence/) — registry/package metadata, file hashes, raw commands, host results, and inventories.
- [V0.27 master plan](./plan-openamxV27MasterSprintPlan.md) — S153 candidate gate and subsequent syntax, runtime, and integration sequence.

## Decisions
- Latest stable package at execution is pinned to `numpy-ts@1.8.0` in the isolated spike. Registry integrity, MIT license, Node `>=22`, exports, package sizes, and 700 published-file hashes are recorded.
- The candidate root is `an`; no `np` alias or arbitrary JavaScript property access is proposed. AMX nested lists remain the public array representation and dtype is per call.
- BigInt-backed dtypes, global random state, path I/O, async-only functions, callbacks, unsupported backend objects, and mutators without an AMX-safe alias/error contract are excluded.
- The Builder recommends GO only for the candidate. A separate Product Owner decision is required before S154 adds a production dependency.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Package provenance and licensing | passed | Exact stable 1.8.0, MIT, Node `>=22`, registry integrity, package manifest, packed/unpacked sizes, and published-file hashes recorded. |
| Direct runtime matrix | passed | All five required host rows executed their probes directly; no host result was inferred from build output. |
| Callable inventory and numerical contract | passed | 2,047 version-specific callable rows, 406 distinct proposed AMX mappings, runtime cross-check clean, and explicit Measurement/default-rejection rules. |
| Existing suite and UI baselines | attention | Root 845/0, desktop 9/0 plus RPC pass; inherited VS Code 31/1 EBUSY and desktop Windows UI-runner startup failure remain. |

## Risks / watch-items
- Vite reports `node:fs` and `node:fs/promises` imports in the package browser bundle as externalized. The actual Chromium probe passed for the proposed in-memory numeric/random calls; file I/O remains excluded.
- The VS Code host test still fails one inherited EBUSY temp-workspace cleanup assertion. The desktop `test:ui` command still fails before tests start because its configured Windows webServer command is not recognized. Neither was repaired or retried.
- The OS temp roots used by the VS Code test were not pre-inventoried. The exact EBUSY directory was empty afterward and left untouched; no complete temp-root delta can be claimed.
- Bundle sizes are approximately 2.75–2.93 MB raw and 0.58–0.62 MB gzip for the qualified CJS/Bun/browser main bundles. No size threshold was specified by the sprint plan.
- The repository intentionally ignores `spike/` directories as local-only prototypes. S153 kept its isolated probe source/manifest/lock there without changing the ignore rule; durable inventories, contract, package hashes, transcripts, and host evidence remain in non-ignored sprint files.

## Open questions for the Architect
- The Product Owner must accept or reject the Builder's GO recommendation before any production dependency adoption. No unresolved operation-level numerical or Measurement semantics remain within the proposed API contract.
- Future host-test handoffs should explicitly inventory OS temporary roots in addition to repository build/test caches.

## Validation / test status
**Tests:** 885 passing, 1 failing.

The arithmetic is root 845/0 + desktop 9/0 + VS Code 31/1. Root `bun run build`, desktop typecheck and `build:web`, VS Code compile/compile-tests/bundle-tests, and the spike TypeScript typecheck passed. Desktop `test:ui` failed before running tests. Exact commands, CWDs, test counts, exits, first failures, and retry history are in the Builder evidence and its linked transcripts.

## Evidence
| Exact command | CWD | Result |
| --- | --- | --- |
| `npm view numpy-ts@latest version license engines exports repository dist.integrity dist.unpackedSize deprecated --json` | Repository root | Exit 0; latest stable 1.8.0, MIT, Node `>=22`. |
| `npm view numpy-ts@1.8.0 version time.1.8.0 license engines dependencies optionalDependencies peerDependencies exports dist --json` | Repository root | Exit 0; exact exports, integrity, repository, engine, and package metadata recorded. |
| `npm pack numpy-ts@1.8.0 --dry-run --json` | S153 `spike/` | Exit 0; 700 files, 1,597,656 packed bytes / 6,790,222 unpacked bytes. |
| `bun install`; `bun install --frozen-lockfile` | S153 `spike/` | Final frozen check passed: 23 installs across 74 packages, no changes. |
| `bun run typecheck`; `bun run inventory`; `bun run contract`; `bun run probe:bun` | S153 `spike/` | All passed. Inventory: 2,047 rows, 1,203 proposed, 844 excluded, 406 distinct mappings, zero missing/undeclared runtime callables. |
| `bun run bundle:vscode-node22` | S153 `spike/` | Passed; one `numpy-ts` package root in the module graph. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version`; `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs` | Repository root | `v22.23.2`; direct CJS probe passed. |
| `bun run bundle:desktop-worker` | S153 `spike/` | Passed; one `numpy-ts` package root. |
| `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js` | Repository root | Direct Bun `1.4.5` worker probe passed. |
| `bun run bundle:browser`; `bun run probe:browser` | S153 `spike/` | Vite build and actual Chromium `156.0.8078.4` probe passed, no page errors, one package root. Vite's package `node:fs` externalization warnings are recorded. |
| `bun test`; `bun run build` | Repository root | 845/0; build exit 0. |
| `bun run typecheck`; `bun run test`; `bun run test:ui`; `bun run build:web` | `desktop-app/` | Typecheck, 9/0 plus RPC, and web build passed; UI runner failed before tests on Windows. |
| `bun run compile`; `bun run compile-tests`; `bun run bundle-tests`; `bun run test` | `vscode-extension/` | First three passed; suite 31/1 at inherited EBUSY. |
| `git diff --check` | Repository root | PASS, exit 0, no output. |

Exact per-command transcripts, bundle sizes/hashes, and pre/post output/cache
inventories are in [Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md)
and its linked evidence files. No output or cache was cleaned or restored.

## Plan corrections
The plan held. Execution exposed an evidence-process gap: the OS temp roots used by the VS Code host suite were not pre-inventoried, so their exact before/after delta is unavailable. Future host-test handoffs should name those roots before suites run. No product-scope or sprint-order correction is proposed.

## Recommended next Architect action
**Do**: Ask the Product Owner to accept or reject the S153 GO recommendation; if accepted, plan S154 from the pinned inventory and numerical contract.
**Owner**: Product Owner / Architect.
**Decision**: Approve or decline `numpy-ts@1.8.0` for a separate production-integration sprint. No dependency adoption is authorized by S153.
