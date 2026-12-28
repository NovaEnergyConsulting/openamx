# Sprint 0167 Requirements: V0.28.1 Residual UI and Graph Repair

## Goal

Resolve the five still-open UI symptoms from the Sprint 0164 issue ledger
against the Lead Developer's confirmed behavior decisions, and directly
exercise the current desktop build's Graph requests over native RPC. Fix
demonstrated defects with focused regressions. Do not reopen the chart-table
test-contract correction completed in Sprints 0165-0166.

## Inputs

- V0.28.1 scope and sequence: `planning/plan-openamxV28.1MasterSprintPlan.md`
- Historical issue classifications and test evidence:
  `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
  and `builder-evidence.md`
- Chart correction and preview test-frame outcome:
  `planning/sprints/0165-v0281-chart-table-test-contract-correction/builder-evidence.md`
  and `planning/sprints/0166-v0281-preview-image-regression-followup/builder-evidence.md`
- Current status and handoff:
  `planning/ARCHITECT_BRIEFING.md`, `planning/state.md`,
  `planning/decisions.md`, and `planning/questions.md`
- Relevant UI tests:
  `desktop-app/tests/ui/diagram-playback.pw.ts`,
  `desktop-app/tests/ui/help-center.pw.ts`,
  `desktop-app/tests/ui/shell-components.pw.ts`,
  `desktop-app/tests/ui/v13-language-editor.pw.ts`, and
  `desktop-app/tests/ui/v27-native-api-editor.pw.ts`
- Signature-help UI test harness:
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- Graph service/UI path:
  `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/index.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/bun/projectGraph.ts`,
  `desktop-app/src/mainview/components/ProjectGraphView.vue`, and
  `desktop-app/tests/ui/document-graph-view.pw.ts`
- Native WebView2/CDP test precedent:
  `planning/sprints/0080-v13-interactive-html-desktop-preview/builder-evidence.md`
  and the packaged-app test in `diagram-playback.pw.ts`
- Current authoritative chart-table contract, retained for regression context:
  `docs/language-spec-v0.19.md`

## Confirmed Behavior Decisions

- Help Center retains all 18 topics, including `language-v0.27`.
- Opening Export selects HTML. PDF, DOCX, JSON, and CSV remain selectable
  where supported.
- After focusing the outline toggle and pressing Tab, focus moves to the
  source editor.
- Signature help is shown for `an.add` at its second argument in an
  executable AMX block.
- The Vite workflow harness used by the signature-help UI test must return a
  `TextAnalysis.signatureHelp` response consistent with the existing native
  signature-help contract; this test-fixture response verifies CodeEditor
  presentation and does not replace native service coverage.
- The diagram test may route all generated outputs to a unique Sprint 0167
  location and run once for diagnosis. Existing artifacts are not to be
  overwritten or restored.
- The original Graph incident fixture, logs, and executable are unavailable.
  Do not wait for them: create a synthetic, non-sensitive project in the OS
  temporary directory and verify the current checkout through a real native
  WebView2/RPC session. Report that build's identity and do not attribute
  current-build results to the unknown historical executable.

## In Scope

- Reproduce the diagram runtime-status symptom safely. Route every test-owned
  write in `diagram-playback.pw.ts` to the Playwright test's unique output
  directory; preserve its read-only legacy fixture inputs and all assertions.
  Correct a product defect only if the run demonstrates one.
- Align `help-center.pw.ts` with the 18-topic catalog, explicitly including
  `language-v0.27`. Do not remove or hide a topic.
- Set the initial export selection and filename to HTML, preserve all other
  formats, and update Help Center copy to say HTML is the initial default.
- Make the confirmed outline/Tab sequence focus the source editor, with a
  focused UI regression.
- Complete the signature-help UI verification boundary. The paused run
  established that the Vite workflow mock's `analyzeBufferText` omits
  `signatureHelp`, while the native desktop service constructs that field.
  Add a narrowly scoped mock response for the tested second `an.add`
  argument, conforming to the existing `TextAnalysis.signatureHelp`
  contract. Preserve the UI assertions and native service implementation.
  If the focused UI test still fails after the mock change, collect the
  cursor/response evidence and stop for a fresh code gate before expanding
  scope.
- Add a native Graph UI/RPC regression that uses a synthetic temporary
  project and the current Sprint 0167 build. Cover graph load, saved-state
  load, state save, and persistence/reload; record operation-level timing and
  result/error evidence. The paused run records `1743908273c495159550efd02d452705b923170d`
  as `HEAD`, but its build used the in-progress Sprint 0167 working tree;
  rebuild and rerun the Graph regression from the current committed `HEAD`
  using new, absent build and test-output paths so the final result is
  attributable to an exact revision. Fix a native defect only after its
  cause is demonstrated.
- Run the focused affected UI tests, relevant desktop type/build checks, and
  desktop unit/RPC tests. Record evidence and update only Sprint 0167 closeout
  entries plus the V0.28.1 master plan.

## Out of Scope

- Reopening the chart-table/preview-image issue; the focused chart-security
  test already passes 1/0/0 without a renderer change.
- Changing the Help catalog to 17 entries, changing Export's confirmed HTML
  default, or changing the confirmed editor focus/signature-help behavior.
- Changing the native signature-help service or CodeEditor behavior solely
  to address the proven omission in the Vite test mock.
- Inferring a Graph timeout cause from the old screenshot, mock harness,
  service-only tests, or current source inspection.
- Claiming a fix to an unidentified historical executable. A passing native
  test proves only the exact Sprint 0167 build and test fixture.
- New product features, unrelated UI defects, broad audits, version metadata,
  packaging for distribution, release, publication, deployment,
  certification, or platform-readiness claims.
- Running a full repository/UI/theme/VS Code matrix as a substitute for the
  final integrated acceptance sprint.

## Constraints

- Before every source or test edit, present a fresh file-by-file Builder code
  gate with scope guards and acceptance criteria, then wait for explicit
  approval. Sprint-pack approval is not code-edit approval.
- Keep output directories unique and absent before each test run. Never
  overwrite, clean, restore, or relocate pre-existing outputs.
- For the diagram test, route screenshots, HTML/JSON artifacts, and any other
  generated files away from all prior sprint directories. Snapshot and
  compare the two protected Sprint 112 outputs before/after the run; stop and
  report unexpected changes.
- Build the native test target with
  `OPENAMX_ELECTROBUN_BUILD_FOLDER=build\sprint0167-native-final`, after
  confirming that path is absent, so this sprint does not replace the prior
  package. Use a test-only WebView2 CDP endpoint and a project created by the
  test under the OS temporary directory. The native Graph test must fail
  clearly if the endpoint is unavailable; it must not silently skip. Use a
  new absent Playwright output path for this current-revision run.
- Test the UI files serially with one worker. Keep App/editor-integrated
  changes serial; do not parallelize files sharing those surfaces.
- Preserve unrelated worktree changes. Do not restore or clean test output.
- Do not close V0.28.1 or make a release/readiness claim in this sprint.

## Plan Corrections Applied

- Sprint 0166 fixed only the test-frame boundary; it did not establish a
  renderer/application defect. Keep its 1/0/0 outcome and preserve its
  historical failed diagnostic runs.
- Sprint 0164's diagram command conflicted with its protected-output rule.
  Sprint 0167 resolves that planning conflict explicitly by routing all
  generated outputs to a unique test-owned location, while preserving the
  protected and prior-sprint files.
- Sprint 0164 did not inventory the shared Playwright results directory.
  Sprint 0167 uses a new output directory per focused test invocation and
  stops if a requested path already exists.
- The signature-help UI regression runs through the Vite workflow harness.
  The harness omitted the `signatureHelp` field even though the native
  service implements it; Sprint 0167 now owns only the test-mock response
  needed to verify the existing editor presentation contract. The UI test
  remains paired with native service tests.
- The previous Graph pass was built while `HEAD` still named the Sprint 0167
  pack commit and the implementation existed in the working tree. Rebuild
  and rerun against the current committed revision with fresh output paths
  before using it as final Sprint 0167 Graph evidence.
