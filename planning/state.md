# Planning State

## Sprint 0173 Builder Closeout (2027-01-01)

- On branch `feat/create-v0.29` at HEAD
  `9e0016c33d9e496da0940024cf1bb3ca0659fd98`, the focused browser regression
  reproduced the stale active path before changes. The ordinary harness fixture
  also supplied absolute paths, contrary to the project-item RPC contract.
- With separate Lead Developer approval, the ordinary fixture now lists
  project-relative paths and resolves them to its absolute document identities.
  Successful rename moves the created-file entry and updates the active path
  when the renamed document is active. The workflow fixture's existing
  subtree, collision, and rejection behavior remains intact.
- The strengthened test verifies the exact relative rename request, old/new
  Explorer listing, renamed active URI, one analysis and one preview, and no
  automatic Run. The focused test, all seven active-document tests, all
  thirteen Explorer workflow tests, desktop typecheck, and desktop unit/RPC
  tests pass; exact commands and results are in Sprint 0173 `builder-evidence.md`.
- Sprint 0173 is closed for this focused harness repair. Sprint 0172 and
  V0.29.0 remain open for their separate acceptance residuals. No release,
  packaging, distribution, or certification is authorized.

## Sprint 0172 Builder Stop Outcome (Open, 2027-01-01)

- Validation used HEAD `bd09eec6b257de7ae088eb03cf60e4c89040ab3c` on Windows
  with Bun 1.4.5 and Node v24.13.1. The desktop host identified as
  `OpenAMX - V0.28.1`; its embedded Bun was 1.4.4.
- The approved service change normalizes listed Windows separators during
  `openProjectItem` lookup. The nested Reveal RPC regression passes as part of
  `bun run test`; root Reveal, unsafe-path, and symlink checks remain.
- The command-palette and Help focused tests pass after aligning their
  expectations with current labels/content. The active-document rename test
  still fails after two focused repair attempts; implementation stopped for
  Architect replan per the Builder stop rule.
- The native host confirmed root Reveal and AMXD011 reporting; nested Reveal
  failed before the patch and has not been retested on a rebuilt app. Narrow
  width and keyboard selection remain unverified. The outbound-warning test
  was not completed after the Lead Developer declined the required
  destructive-test approval. Native Graph prerequisites were absent.
- Sprint 0172 remains open pending replan and remaining evidence. V0.29.0
  remains open; no release, distribution, packaging, or certification is
  authorized.

## Sprint 0172 Architect Pack Prepared (2026-12-31)

- Prepared a follow-up to investigate and repair only evidenced Sprint 0171
  acceptance residuals: four UI assertion/timeout failures, the native Graph
  test's missing host prerequisite, nested-item Reveal, and three incomplete
  direct Windows checks.
- The pack requires individual reproduction and a separate, explicit
  file-by-file Builder code gate before any source or test edits. It preserves
  the accepted Sprint 0169/0170 contract and keeps V0.29.0 open unless its
  acceptance evidence is complete or each remaining regression is explicitly
  dispositioned. No release or distribution approval follows.

## Sprint 0171 Builder Verification Outcome (2026-12-31)

- Validation used current HEAD `bb0e1bc8e1709edc08ce00a4ae9ab7c8ae19ade1`
  on Windows with Bun 1.4.5 and Node v24.13.1. The focused service and
  Explorer suites, desktop Bun tests, typecheck, web build, and theme suite
  passed; exact commands and results are in Sprint 0171's `builder-evidence.md`.
- The full UI suite reported 89 passing, 5 failing, and 1 skipped. Four UI
  tests failed; the native Graph test could not run without
  `OPENAMX_NATIVE_CDP_URL`.
- Direct Windows checks confirmed folder rename, drag/move, recoverable Trash
  and restore, root-file Reveal, and the OS clipboard path. Reveal of a
  listed nested file failed with “Project item is no longer listed.”
- Narrow-width review, real-host keyboard selection, and native
  outbound-import warning/re-confirmation remain unverified. No
  application/test files were changed. Sprint 0171 and V0.29.0 remain open
  pending disposition/follow-up; no release or distribution approval follows.

## Sprint 0171 Architect Pack Prepared (2026-12-31)

- Prepared the integrated desktop acceptance and V0.29.0 development-cycle
  closeout pack. Sprint 0169's accepted service/RPC contract and Sprint 0170's
  Explorer implementation are the baselines; Sprint 0171 authorizes
  verification and records, not application or test changes.
- The pack makes Sprint 0170's outbound-import warning resolution an explicit
  acceptance check: one dialog remains open, the exact service warning is
  shown, and a second explicit confirmation is required only when returned.
- Do not close V0.29.0 with an undispositioned regression. No release,
  distribution, packaging, or platform-certification approval follows.

## Sprint 0170 Builder Closeout (2026-12-31)

- Implemented the approved Explorer selection, rename, batch move/copy, cut,
  paste, Trash, Reveal, and Copy Path workflows using Sprint 0169's accepted
  service/RPC contract. The contract and filesystem service were unchanged.
- The focused Explorer workflow suite reports 13 passing, 0 failing; desktop
  unit/RPC tests report 14 passing, 0 failing; typecheck and web build pass.
  The Lead Developer also reported that standard/narrow visual review, native
  Reveal, and OS clipboard Copy Path worked on Windows.
- The browser clipboard API worked in the reported desktop check, so no
  native clipboard bridge was needed. Exact commands, outputs, and residuals
  are in Sprint 0170's `builder-evidence.md`.
- The outbound-import warning timing was resolved by keeping the same delete
  dialog open and requiring a second explicit confirmation only if the
  accepted service returns `DESKTOP_CONFIRMATION_REQUIRED`.
- Sprint 0170 is closed for Builder implementation. The accepted Sprint 0169
  commit-failure injection residual remains visible; no release or
  distribution approval follows.

## Sprint 0169 Builder Closeout (2026-12-31)

- The Lead Developer approved the file-by-file Builder code gate in this
  session. Sprint 0169 now has additive project-item service/RPC operations,
  focused temporary-project regressions, and a Builder-drafted
  `service-rpc-contract.md`; the current Explorer UI was not changed.
- Focused tests, the desktop unit/RPC suite, typecheck, and desktop web build
  pass. Exact commands, counts, environment, and the resolved legacy Trash
  compatibility regression are in this sprint's `builder-evidence.md`.
- On 2026-12-31, the Lead Developer accepted the contract and implementation,
  with the unverified commit-failure injection residual recorded in the
  evidence. Sprint 0169 is closed; Sprint 0170 may begin against the accepted
  contract after its own Builder code gate. No release or distribution
  approval follows.

## Sprint 0169 Architect Pack Prepared (2026-12-31)

- Prepared the V0.29.0 project-item filesystem and RPC foundation pack. Sprint
  0169 is the first sprint in this version sequence; Sprint 0168/V0.28.1's
  waived residuals remain closed and are not carried forward.
- Sprint 0169 is service/RPC and focused regression work only; the current
  Explorer UI remains unchanged. Its accepted service/RPC contract and
  Builder evidence are hard prerequisites for Sprint 0170 implementation.

## Sprint 0170 Architect Pack Prepared (2026-12-31)

- Prepared the V0.29.0 Explorer selection, clipboard, and item-actions pack.
  Sprint 0168/V0.28.1 remains closed; its waived verification residuals are
  not reopened or carried into this work.
- Sprint 0170 implementation is hard-gated on Sprint 0169's accepted
  filesystem/RPC contract and recorded evidence. The pack is not approval to
  edit source or tests.
- The Lead Developer confirmed that overlapping ancestor/descendant
  selections normalize to top-level subtrees for batch filesystem operations,
  selections survive folder collapse, and search-filtered items are removed
  from the selection.
- Pre-implementation review clarified paste targeting for multi-selection:
  the focused/primary item determines the destination, while the complete
  applicable selection remains the clipboard source. The pack also specifies
  canonical `/`-separated mutation RPC paths, the empty-string root encoding,
  and visible operation warnings.

## V0.28.1 Development Cycle Closeout (2026-12-29)

- The Lead Developer personally verified that all V0.28.1 fixes work as
  expected and closed the development cycle.
- The Lead Developer explicitly waived Sprint 0168's full integrated matrix
  and historical Graph reproduction/attribution as closeout conditions.
  Unrun suites and the unattributed historical cause remain unverified; they
  are accepted residuals, not active blockers or future-version carry-forwards.
- Recorded automated evidence remains 11 passing / 0 failing for the focused
  Graph UI and desktop unit/RPC tests; desktop typecheck and web build passed.
  No full-matrix pass is claimed. No release or distribution approval follows.
- The dated Sprint 0167/0168 entries below are historical and do not represent
  current blockers or future-version carry-forward work.

## Sprint 0168 Historical Build Identification (2026-12-29)

- The Lead Developer confirmed that the archived
  `releases/0.27.0/windows-x64` stable Windows package is the affected
  historical build. Its manifest records source commit
  `e5bbf78d6622f040e200aae37c815f6a896103eb`; its installer SHA-256 matches
  the manifest.
- The release evidence records manual install/launch as not performed. The
  sanitized incident project, timestamped app/WebView logs, and triggering
  action remain unavailable; do not claim historical reproduction or
  attribution until they are supplied.
- `bun run run:app` launches the dev build, not the stable package. Prior
  evidence showed it did not provide an isolated profile or CDP on
  `127.0.0.1:9239`, so the integrated matrix remains blocked.

## Sprint 0168 Lead Developer Repair Authorization (2026-12-28)

- After the current dev app visibly timed out on Graph RPC for the opened
  project, the Lead Developer approved a separate, bounded code repair beyond
  Sprint 0168's original no-code restriction.
- Approved code scope: add request-option typing for `getProjectGraph`, pass
  a 15,000 ms per-request timeout only for graph generation, and add a
  focused harness regression that observes that request option. The first
  live retry loaded Graph but left a Runtime timeout.
- The Lead Developer then separately approved the matching 15,000 ms budget
  for `invalidatePreviewTargets` during Graph transition and a harness
  regression for that call. Source/test edits are limited to the approved
  five-file union. The global RPC default and other request budgets are
  unchanged.

## Sprint 0168 Graph Timeout Repair Outcome (2026-12-28)

- Focused harness tests passed 2/0/0; desktop typecheck passed; desktop
  unit/RPC tests passed 9/0 with 116 expectations; desktop web build passed.
- The Lead Developer relaunched the default dev app and reopened the project.
  The Graph canvas rendered and Runtime reported `SUCCESS` /
  `Analysis completed for the current buffer.` No RPC-timeout text remained.
- At that time this verified the current dev app only and the integrated
  matrix/historical gate remained open; both were later waived at closeout.

## Sprint 0168 Builder Blocker (Historical; superseded 2026-12-29)

- Built the current committed revision into the unique stable Windows test
  package. The package build passed, but its app launcher returned
  “The installer package is incomplete” on two attempts, including after
  staging the matching installer metadata and archive into `.installer`.
- The localhost CDP endpoint was never made available. No UI, theme, desktop
  unit/RPC, root, or VS Code test suite ran; Sprint 0168 is blocked and
  incomplete. No source or test file was changed.
- At Builder stop, the historical project/log/action evidence remained
  unavailable. The Lead Developer later waived reproduction/attribution as a
  closeout condition.
- The Lead Developer authorized `bun run run:app` for exploration only. It
  launched a dev build from the current checkout in
  `build\\sprint0168-dev-exploration` and opened the Welcome screen at
  V0.27.0. A recent-project list was visible; no project was opened. Port
  `127.0.0.1:9239` was not listening, so this did not satisfy Sprint 0168.
- The dev launch rebuilt the disposable root `dist`; a subsequent root
  `bun run build` passed and restored the root package build output. The stable
  package launch and integrated matrix remain blocked.
- After the Lead Developer relaunched the dev app and opened
  `D:\\Programming\\ptdt`, the Graph pane and Runtime drawer visibly showed
  `RPC request timed out.` The explorer showed 16 folders and 38 files. The
  bundled RPC default is 1,000 ms and the Graph request uses that default,
  making latency a plausible but unproven cause.
- Two attempts to run the read-only graph handler timing command failed at
  PowerShell/Bun argument parsing before the handler or project files were
  accessed. Per the two-attempt stop rule, do not retry in this Builder run;
  request a bounded diagnostic replan. The UI observation is not a native
  Graph test or acceptance pass.

## Sprint 0168 Architect Pack (2026-12-28)

- Assigned Sprint 0168 to current-build integrated verification across root,
  desktop, and VS Code, including the native WebView2/CDP Graph path.
- At pack time, historical Graph reproduction/attribution and the integrated
  matrix were required. The Lead Developer waived both conditions and closed
  V0.28.1 on 2026-12-29.

## Sprint 0167 Builder Closeout (2026-12-28)

- Closed Sprint 0167 after the Vite mock returned signature help using the
  shared helper and the focused editor test dismissed autocomplete before
  moving the cursor to `an.add`'s second argument. The UI regression passed
  1/0/0; no native service or CodeEditor signature logic changed.
- Focused outcomes: diagram 1/0/0, Help 2/0/0, Export 1/0/0, editor focus
  1/0/0, signature help 1/0/0, and current-revision native Graph 1/0/0.
  Desktop typecheck, desktop unit/RPC tests, desktop web build, root build,
  and root tests all passed.
- The native Graph result is for committed HEAD
  `05324d988e3ae6398240ad27fd1fa87f44652f7d` and
  `build\\sprint0167-native-final` only. The unknown historical incident
  remained unattributed at that point. The Lead Developer later waived
  further attribution and closed V0.28.1.

## Sprint 0167 Architect Replan (2026-12-28)

- Reviewed the Builder's pause evidence. The focused signature-help UI test
  runs through the Vite workflow harness, whose `analyzeBufferText` omits
  `TextAnalysis.signatureHelp`; the native desktop service already constructs
  this response. Sprint 0167 now explicitly owns the test-only mock response
  for the existing `an.add` second-argument UI contract.
- The earlier native Graph result recorded pack commit
  `1743908273c495159550efd02d452705b923170d` as `HEAD` while implementation
  changes were in the working tree. The current committed revision is
  `cdbec3d15707a5c7bb5fcdd7b493a44a1956825b`; rebuild and rerun native Graph
  on that exact revision into new, absent build/test-output paths.
- Preserve the prior passing focused UI outcomes and all diagnostic outputs.
  Signature-help acceptance and deferred desktop/root validation remain
  incomplete at that point; V0.28.1 was later closed by Lead Developer
  acceptance.

## Sprint 0167 Builder Pause (2026-12-28)

- Implemented the approved diagram output isolation, Help/Export behavior,
  outline focus correction, and native Graph regression. Focused tests for
  those rows pass; the current-build native Graph RPC/UI round trip also
  passed with a saved node position restored after re-entering Graph view.
- The signature-help UI test fails because its Vite workflow mock does not
  return `signatureHelp`. The real desktop service contract covers the
  expected result, but the implicated mock is outside Sprint 0167's
  Builder-Owned Areas and remains unchanged.
- The Lead Developer requested an Architect replan. Sprint 0167 is paused,
  not closed; broad desktop/root validation remains deferred and V0.28.1
  remains open.

## Sprint 0167 Architect Pack (2026-12-28)

- Prepared Sprint 0167 to resolve the five remaining UI rows from the S164
  issue ledger and verify the current native Graph path. The completed S165/
  S166 chart-security test correction remains closed at 1/0/0.
- The Lead Developer confirmed the Help Center should keep 18 topics,
  Export should initially select HTML, Tab from the outline toggle should
  focus the source editor, and signature help should appear at the second
  `an.add` argument in an executable block.
- The Lead Developer approved routing diagram-test writes to a unique
  Sprint 0167 output location for one diagnostic run. The pack also directs
  the Builder to create a synthetic project in OS temp and exercise native
  Graph RPC against the current build; no incident files are available.
- The historical Graph executable remains unidentified. Sprint 0167 must
  report the exact current build and avoid claiming an older executable was
  fixed. The Lead Developer later waived historical attribution for V0.28.1.

## Sprint 0166 Builder Closeout (2026-12-28)

- The S166 diagnostic showed both generated preview HTML and iframe `srcdoc`
  contained narrative-image markup, while the queried app-owned frame DOM
  showed different preview content and no image. The approved test-only
  correction keeps checking the app iframe's sandbox and loads generated
  preview content into a dedicated sandboxed iframe.
- The final focused chart-security run passed 1/0/0. This also satisfies
  Sprint 0165's focused acceptance; preserve its initial failed run and the
  S166 diagnostic failure as historical evidence.
- No product source, shared fixture, or unrelated test changed. S166 is
  closed; other S164 residuals remain unresolved/blocked and V0.28 remains
  closed. See the S166 `builder-evidence.md`.

## Sprint 0166 Builder Diagnosis (2026-12-28)

- The approved diagnostic run reported that both `previewHtml` and the
  embedded iframe's current `srcdoc` contain
  `class="openamx-narrative-image"`, while the iframe DOM locator still
  finds zero image elements. The retained accessibility snapshot shows the
  app-owned frame as “Current preview” with paragraph `3`.
- This narrows the failure to which embedded document the test observes; it
  does not establish a renderer defect. The proposed bounded correction is to
  check the app-owned iframe's sandbox separately and load the generated
  preview into a test-owned sandboxed iframe for its content assertions.
- No repair has been made. A fresh code gate for that one test file is
  pending; the S166 acceptance output path remains unused.

## Sprint 0166 Architect Pack (2026-12-28)

- Prepared a bounded successor pack for the preview narrative-image assertion
  failure first exposed after Sprint 0165's chart-table correction. Scope is
  limited to diagnosing and fixing that failure and proving the focused
  chart-security test passes; other S164 residuals remain untouched.
- Diagnosis must distinguish generated preview HTML from the embedded
  preview-frame lifecycle before assigning a cause. Any source/test edit
  requires a fresh, explicit file-by-file Builder code gate.
- At pack preparation, HEAD is
  `b884428f12a4345f24af5388c3a1a98b15c78c6e`, containing the S165 test
  correction and evidence; S166 planning edits remain uncommitted.
- Sprint 0165 remains incomplete until the focused test meets 1/0/0. The
  existing S165 Playwright output is preserved; S166 has distinct
  diagnosis/acceptance output paths. V0.28 remains closed.

## Sprint 0165 Builder Outcome (2026-12-28)

- Implemented the approved test-local `showTable true` setup in
  `desktop-app/tests/ui/html-chart-security.pw.ts`. The focused run reported
  10 charts, 10 canvases, no browser errors, and passed the chart-row and
  embedded-preview chart-table assertions.
- The one-test run failed later at the embedded preview narrative-image
  assertion (`html-chart-security.pw.ts:165`): expected 1 image, received 0.
  Sprint 0165's required 1/0/0 acceptance is not met; no cause or repair is
  assigned to this separate observation.
- The run's isolated output directory now exists and must not be overwritten.
  No rerun or unrelated repair was attempted. Keep Sprint 0165 in building
  status pending an Architect scope/verification decision; V0.28 remains
  closed and the other S164 residuals remain unresolved or blocked.

## Sprint 0165 Architect Pack (2026-12-28)

- Prepared Sprint 0165 as a bounded V0.28.1 test-contract correction for the
  chart table assertion. The test will explicitly enable `showTable` in its
  generated AMX input so its existing visible-table/security coverage matches
  the V0.19 default-false contract; no product behavior change is planned.
- The Builder scope is one focused UI test file plus sprint-specific evidence
  and closeout records. The shared kitchen-sink fixture remains unchanged.
- The Sprint 0164 diagram output conflict remains blocked and is not run in
  S165. Help inventory, export default, editor focus, signature help, and
  Graph remain unresolved/blocked. V0.28 remains closed.
- The pack is in
  `planning/sprints/0165-v0281-chart-table-test-contract-correction/`.

## Sprint 164 Builder Closeout (2026-12-28)

- Ran five of the six gated focused UI files serially. Aggregate: 1 passing,
  5 failing. The Help Center viewport case passed; the other five test cases
  failed at their recorded assertions. The chart data-table assertion
  conflicts with the V0.19 `showTable` default-false contract and is the only
  supported S165 test-contract correction candidate.
- Did not run the diagram file because its hard-coded writes include both
  protected S112 outputs and other prior-sprint artifacts, forbidden by the
  S164 scope. The Graph timeout remains blocked; no attributable fixture,
  timestamped app/webview logs, or verified executable/build revision was
  supplied.
- Protected S112 hashes remained unchanged through all authorized runs.
  No application/source/test changes were made; tracked changes are limited
  to the authorized S164 planning records. See the S164 `issue-ledger.md`
  and `builder-evidence.md`.

## Sprint 164 Architect Pack (2026-12-28)

- Prepared Sprint 0164 as a diagnosis-only V0.28.1 triage of the six recorded
  UI failures and the Graph RPC timeout. The pack requires focused, serial UI
  runs behind per-command output gates and a protected Sprint 112 artifact
  inventory; no source or test edits are in scope.
- The Graph row remains gated on attributable sanitized project data,
  timestamped app/webview logs, and the exact executable/build identity plus
  source revision. Do not infer a cause or use mock/service results as native
  RPC proof.
- Preserve S160-S163 history and the Lead Developer's residual-disposition
  ownership. V0.28 remains closed. See
  `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/`.

## Sprint 163 Builder Closeout (2026-12-28)

- Closed Sprint 0163 as a read-only diagnosis with the live Graph timeout
  blocked. The local development log has no Graph/RPC/timeout markers, and
  the available build candidates do not establish incident provenance or a
  repository revision.
- No incident-attributed sanitized fixture or timestamped app/webview logs
  were identified. No executable, installer, or test was run; no local
  artifact or source/test file was changed.
- The timed-out Graph request remains unknown. Preserve all six S162 residual
  outcomes and the Lead Developer's disposition ownership; V0.28 remains
  closed. See the S163 `builder-evidence.md`.

## Sprint 163 Architect Pack (2026-12-28)

- Sprint 0163 is planned as a read-only, local-evidence diagnosis of the
  reported desktop Graph RPC timeout. The Lead Developer confirmed relevant
  files are in the project directory, including untracked/ignored files;
  their association with the incident and target build remain to be verified.
- The sprint pack is in
  `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/`. It permits one
  live reproduction only after a separate command/output authorization;
  otherwise the Builder records the precise blocker.
- The six UI residual results remain as recorded in S162. The Lead Developer
  owns their decisions; no per-residual disposition or repair scope has been
  selected. V0.28 remains closed.

## Sprint 162 Builder Closeout (2026-12-28)

- The authorized graph UI harness test passed 9/9 and the graph service test
  passed 8/8. All six S161 residual files were run once with one worker:
  5 passed, 6 failed, and 1 skipped. Each failure matches the S161
  assertion observation; no underlying repair cause was established.
- The diagram test changed the two inventoried Sprint 112 protected outputs.
  After the Builder stopped, the Lead Developer separately authorized
  restoring only those paths. Both hashes match their pre-run baselines.
  Each of the other five UI commands had its own command/output authorization.
- Live graph timeout reproduction is blocked because the sanitized fixture,
  relevant app/webview logs, and verified executable/build revision were not
  available. The mock UI and service tests do not prove a native desktop RPC
  round trip. No source/test correction or repair scope is authorized.
- Sprint 162 diagnostic checks are closed with the live graph reproduction
  recorded as blocked and residual failures retained as attention. V0.28 and
  S160/S161 evidence remain unchanged. See the S162 `builder-evidence.md`.

## Post-V0.28 Desktop Follow-Up — Sprint 162 Pack (2026-12-28)

- The Lead Developer confirmed that V0.28 remains closed. The graph timeout
  and all six Sprint 161 UI residuals are successor follow-up scope, not a
  reopening or rewrite of the V0.28 disposition.
- At pack preparation, Sprint 162 was a read-only diagnosis pack covering
  the reported Graph RPC timeout and one-worker rechecks of the six residual
  UI tests. Builder results and the current stop are recorded above.
- Sprint 161 remains the historical evidence baseline: six isolated failures
  were not attributed to S160, and no complete pre-S160 UI baseline exists.
- Prepare repair sprint(s) only after S162 identifies supported causes,
  candidate files, focused tests, and any required repro inputs.

## V0.28 Sprint 160 Lead Developer Disposition (2026-12-28)

- Following Sprint 161's isolated triage, the Lead Developer directed
  finalization of Sprint 160 and the V0.28 feature implementation.
- Close S160 with the six unresolved UI failures recorded as attention. The
  full suite remains 78 passed, 6 failed, and 1 skipped; do not label the
  failures pre-existing or imply a green full-suite result.
- This disposition grants no release, deployment, or platform-readiness
  authority. Residual ownership remains for future planning.

## V0.28 Sprint 161 Builder Closeout (2026-12-28)

- Completed the six authorized one-worker UI runs and recorded isolated
  assertion outcomes and S160 causality comparisons in Sprint 161 evidence.
- The six failures are unrelated to S160 changes; none is labeled
  pre-existing because S158 did not reach UI assertions. No source/test
  edits were made. The isolated aggregate is 5 passed, 6 failed, and 1
  skipped; S160's 78/6/1 full-suite result remains unchanged.
- The diagram test rewrote two protected S112 outputs. After separate
  explicit approval, only those two files were restored to baseline hashes.
- Sprint 161 Builder triage is complete. At that point Sprint 160 awaited
  separate disposition; the Lead Developer later closed S160 with the six
  residuals recorded as attention. No release or platform-readiness claim
  follows.

## V0.28 Sprint 161 Architect Pack (2026-12-28)

- Prepared the integrated acceptance follow-up pack after S160's final UI
  suite reported 78 passed, 6 failed, and 1 skipped.
- The six failures have no established causal link to S160. Sprint 161
  requires one-worker, per-file triage and permits corrections only for
  regressions demonstrated to originate in S160, after fresh code gates.
- S160 remains open pending an evidence-based residual disposition and
  separate Product Owner acceptance. No Sprint 161 test or implementation
  work has started.
- Before UI tests, the Builder must inventory the two known S112 tracked
  outputs and obtain explicit command/output authorization. No restoration
  or cleanup is implied.

## V0.28 Sprint 160 Architect Pack (2026-12-27)

- Prepared the four-file implementation pack for the Project Explorer tree
  and toolbar, plus the minimized-Explorer workbench splitter correction.
- The Product Owner approved the numbering correction: V0.28 implementation
  is Sprint 160 and integrated acceptance/closeout is Sprint 161. The
  V0.28 master plan was amended visibly; product scope is unchanged.
- Sprint 159's V0.27 runtime correction Builder closeout is accepted by the
  Product Owner, without release, deployment, or platform-readiness authority.
- No S160 implementation has started. Separate staged Builder code gates
  and operator visual checkpoints are required.

## V0.28 Sprint 160 Stage 1 Builder Checkpoint (2026-12-27)

- Implemented the Project Explorer tree, toolbar, help update, responsive
  collapsed rail, and focused workflow regressions under the approved Stage 1
  gate. Reused the installed Reka UI tree primitives without adding a
  dependency.
- Desktop typecheck passed and the focused Playwright workflow suite passed
  6/0 after the separately approved Windows startup correction. The first UI
  attempt remains recorded as a pre-assertion startup failure.
- Direct review covered expanded and minimized Explorer states at 1280px and
  700px. The Stage 1 evidence records a panel-normalization warning seen on
  minimize for the later splitter investigation; no splitter code has been
  changed.
- The operator accepted the Stage 1 visual checkpoint. Read-only Stage 2
  reproduction confirmed the splitter handle-index failure; at that
  checkpoint no Stage 2 source/test edits had been made and a fresh code gate
  was pending.
- Sprint 161 remains integrated acceptance and closeout.

## V0.28 Sprint 160 Stage 2 Builder Checkpoint (2026-12-27)

- The approved three-file splitter correction keeps Reka UI's panel/handle
  indices aligned when the Explorer is minimized, computes valid collapsed
  defaults, and preserves the expanded Explorer width through collapsed
  resizing.
- Desktop typecheck passed and the focused resizable-runtime suite passed
  3/0. Direct visual review covered expanded and minimized states at 1280px
  and 700px; the Stage 2 evidence records geometry and the accepted warning
  fix.
- The operator accepted the Stage 2 visual checkpoint. Integrated verification
  and the remaining UI-test disposition are recorded below. Sprint 161 remains
  integrated V0.28 acceptance and closeout.

## V0.28 Sprint 160 Integrated Verification Checkpoint (2026-12-27)

- Desktop typecheck, desktop service/RPC tests (9/0; 116 expectations), and
  `build:web` passed. The full UI suite reached assertions but exited 1 with
  70 passed, 14 failed, and 1 skipped.
- Eight failures across `css-editor.pw.ts`, `document-graph-view.pw.ts`,
  `initial-active-document.pw.ts`, `project-explorer-paths.pw.ts`, and
  `workbench-comfort.pw.ts` are due to tests using the old CSS creation
  entry point, grouped Explorer/buttons, or former Help text. No repair has
  started at that point; the Lead Developer approved a five-file,
  test-only adaptation.
- Six other failures have no identified connection to this sprint and are
  preserved for separate disposition. Final whitespace validation is pending.

## V0.28 Sprint 160 Dependent UI Test Checkpoint (2026-12-27)

- The approved five-file test adaptation passed 20/22 focused UI tests
  serially. The remaining two `initial-active-document.pw.ts` failures show
  the harness serving report content (`3`) after opening `second.amx`
  (expected `5`).
- Read-only trace located the cause in `spikes/sprint042-workflow-harness/src/mockRpc.ts`:
  `openDocument` changed `activePath` before resolving the new source. The
  approved one-file fixture correction now resolves changed-path content
  before updating the active path; all seven `initial-active-document`
  tests pass.

## V0.28 Sprint 160 Builder Stop / Architect Handoff (2026-12-27)

- The approved dependent-test and fixture corrections cleared the scoped
  Explorer/splitter tests. The single permitted full-suite rerun reached all
  assertions and reported 78 passed, 6 failed, and 1 skipped.
- The six remaining failures are in diagram playback, help-topic count,
  chart rows, export status, V0.13 editor focus, and V0.27 signature help.
  No causal connection to this sprint has been identified; no third full
  UI run or unrelated repair was attempted.
- The Lead Developer chose Architect follow-up; Sprint 160 remains open for
  a separately scoped disposition.
- The full UI command regenerated two tracked Sprint 112 evidence files that
  were clean before testing. With explicit approval, only those two files
  were restored; final `git diff --check` passed.
- Sprint 160 is not closed against its full UI acceptance criterion. Hand the
  six residuals to the Architect/Lead Developer for separate disposition.

## V0.27 Sprint 159 Product Owner Acceptance (2026-12-27)

- The Product Owner accepted the S159 implementation and verification
  closeout for the `an.allclose`/`an.isclose` omitted-tolerance correction.
  This acceptance is limited to that sprint's implementation and checks; it
  does not authorize release, deployment, publication, or platform claims.

## V0.27 Sprint 159 Builder Closeout (2026-12-27)

- Implemented the approved omitted-tolerance runtime correction for both
  `an.allclose` and `an.isclose`. Measurement argument discovery now follows
  supplied positional arguments and available source nodes; provided values
  retain existing validation and omitted tolerances remain omitted.
- `bun run tsc --noEmit` passed. The focused runtime suite passed 9/0 with
  107 expectations after correcting an initial test-only source-line
  expectation; the full root suite passed 876/0 across 59 files with 6,976
  expectations. `git diff --check` passed.
- S159 implementation and Builder verification are complete. Sprint 158's
  acceptance and all S155-S158 residuals remain unchanged. This is not
  Product Owner acceptance, a release, deployment, or platform-readiness
  claim.

## V0.27 Sprint 159 Architect Pack (2026-12-27)

- Prepared the four-file pack for the optional-tolerance runtime correction
  assigned separately after S155 and carried through S157-S158.
- Product Owner scope: cover both `an.allclose` and `an.isclose`, which share
  the Measurement comparison argument path. Limit implementation to runtime
  argument/source-node handling and focused regression tests.
- No Builder implementation or validation has started. A fresh, explicit
  file-by-file code-gate approval is required.
- S158 remains accepted and closed. Its host/UI residuals, the S157 CLI
  disposition, and all prior sprint evidence remain unchanged.

## V0.27 Sprint 158 Product Owner Acceptance (2026-12-22)

- The Product Owner confirmed: “I have now performed checks and tests. The
  sprint can be accepted and closed. This completes the implementation of
  features for version 0.27.0.”
- Sprint 158 is ACCEPTED/CLOSED. V0.27.0 feature implementation is complete.
  The Builder's recorded evidence and host/UI residuals remain unchanged;
  acceptance does not add a release, deployment, or platform-readiness claim.

## V0.27 Sprint 158 Builder Closeout (2026-12-22)

- The approved integrated verification matrix completed on branch
  `feat/create-v0.27` at starting commit
  `c52716e034edcc367f1e1698cbe83f214f0ac490`. The initial worktree was clean;
  no source, test, application, package, lockfile, or generated source changes
  were made.
- Root catalog, generation, build, focused tests, and full tests passed.
  The full root suite was 875/0 with 6,958 expectations. Bun and existing
  Node 22.23.2 native smokes, S153 package/worker probes, desktop checks,
  VS Code compile, and the current Node 22 LSP handshake passed.
- The one desktop UI run was blocked before tests started by the Windows
  Playwright web-server command. The one VS Code host run was 32/1 with an
  EBUSY temporary-directory cleanup failure. Neither was retried or repaired.
- S155 `an.allclose` omitted-tolerance correction remains NOT RUN/ATTENTION:
  no separate completed correction evidence was found. Preserve S152-S157
  runs distinctly and retain S157's CLI AMX6001/no-new-artifact disposition.
- Builder recommends closeout with recorded residuals for separate Product
  Owner disposition. This is not Product Owner acceptance, release, or
  platform-readiness certification.

## V0.27 Sprint 158 Architect Pack (2026-12-22)

- The four-file S158 pack is prepared for integrated V0.27 acceptance and
  closeout. Builder verification has not started; no Product Owner
  disposition, release, or platform-readiness claim is made.
- Sprint 158 will compare current evidence with S152 and S157 while retaining
  their distinct test counts and residuals. The S155 `an.allclose` correction
  remains conditional on separate completion evidence.
- Per Lead Developer direction, S158 preserves the S157 VS Code EBUSY result
  without diagnosis, retry, or repair. The existing CLI target remains
  untouched; no fresh CLI output is required.

## V0.27 Sprint 157 Builder Closeout (2026-12-22)

- Builder implementation, documentation, and example work is complete.
  Root tests passed 875/0; focused transpiler tests passed 75/0; desktop
  typecheck, desktop tests (9/0), desktop web build, and VS Code compilation
  passed.
- Closeout retains explicit validation residuals: the authorized CLI
  transpilation command was safely blocked because its output target already
  existed, and the one VS Code host run ended 31/2 with Windows EBUSY cleanup
  errors. The target was not overwritten and the VS Code test was not retried.
  The Lead Developer confirmed no fresh CLI output artifact is needed; no
  alternate destination is authorized.
- The S155 `an.allclose` omitted-tolerance runtime defect remains separately
  assigned and unmodified. Preserve S156's historical VS Code 32/1 EBUSY and
  desktop Playwright pre-start residuals; Sprint 157 did not run the desktop
  UI suite or claim visual acceptance.
- The protected diagram runtime remains 83,556 bytes, blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.
- Builder closeout is recorded with residuals. This is not a release,
  deployment, or separate Product Owner acceptance claim.

## V0.27 Sprint 157 Stage 3A Builder Checkpoint (2026-12-22)

- Added the numerical-computing example and TOC reference. The interpreter
  and strict-compiled generated example test passed 25/0 (389 expectations),
  including exports, views, deterministic seeded output, the method wrapper,
  and Complex FFT helper parity.
- Stage 3B specification and README/help edits are paused for the operator
  checkpoint. The separate S155 `an.allclose` runtime defect remains
  unmodified and disclosed.
- Sprint 157 remains open; final root/CLI/desktop/VS Code validation and
  closeout have not run.

## V0.27 Sprint 157 allclose Runtime Residual (2026-12-22)

- Stage 2 transpiler parity passed 74/0 but exposed a separate S155 runtime
  defect: `an.allclose` with omitted optional tolerance arguments throws
  `TypeError` while processing absent argument metadata.
- The Lead Developer assigned that defect to a separate S155 runtime replan.
  S157 must not modify `nativeApiRuntime.ts` or claim the defect is fixed.
  Use `an.array_equal` or another verified predicate in examples/parity tests;
  disclose the limitation if `allclose` is documented.
- S157 remains open. Stage 3 docs/example work must preserve this boundary;
  S158 must verify the separate correction or retain an attention residual.

## V0.27 Sprint 157 Stage 2 Builder Halt (2026-12-22)

- Transpiler/runtime parity work is implemented through the focused Stage 2
  suite: 74 passing, 0 failing, 1,168 expectations. Generated modules
  strict-compiled and executed; run-scoped state, imported/local calls,
  values, and diagnostics were checked.
- During interpreter parity setup, `an.allclose` with omitted optional
  tolerances exposed an S155 `nativeApiRuntime.ts` failure while looking up
  source metadata for absent arguments. The Builder did not change the
  out-of-scope runtime adapter and paused before documentation/example work.
- The protected diagram runtime remains at the accepted hash. Sprint 157 is
  open and unaccepted; Architect direction is required before Stage 3.
- The Lead Developer selected a separately scoped S155 runtime replan for
  the `an.allclose` defect. Stage 3 remains paused until that separate work
  and any resulting S157 acceptance changes are planned and gated.

## V0.27 Sprint 157 Stage 1 Builder Checkpoint (2026-12-22)

- The revised catalog/result-shape scope is implemented in the shared
  catalog-generation and checker path. Scalar-preserving Number calls and
  seeded random calls with omitted versus numeric `size` now infer the
  specified types without changing public `CheckedType`.
- Catalog generation/check, root build, protected diagram hash, and
  `tests/nativeApi.test.ts` passed: 16 tests, 0 failures, 522 expectations.
- Builder is paused at the approved operator checkpoint before continuing
  into transpiler parity. Sprint 157 remains open; documentation/example and
  closeout work are not complete.

## V0.27 Sprint 157 Architect Replan (2026-12-22)

- The Lead Developer directed a narrowly scoped checker/result-typing replan
  after transpilation was blocked before code emission: scalar
  `an.abs(value)`/`an.multiply(value, 3)` were inferred as Number[], and a
  seeded random call with explicit `size` remained
  `NativeResult<array|number>`.
- The amended packet assigns result-shape metadata to the shared native
  catalog and corresponding inference to `checkDocument.ts`: scalar-
  preserving elementwise operations and explicit random `size` overloads
  become concrete where proven; unresolved cases remain private
  `NativeResult`. Public `CheckedType` and S155 runtime semantics stay
  unchanged.
- Existing Builder work in `emit.ts`, `transpilerRuntime.ts`, and focused
  tests is partial and unaccepted; preserve it. The initial code gate did not
  cover checker/catalog changes, so a fresh file-by-file code gate is required.
- Build must precede strict transpiler tests so generated declarations in
  `dist` are current. S156 host/UI residuals remain unchanged.

## V0.27 Sprint 157 Builder Halt (2026-12-22)

- Builder stopped during the transpiler/runtime stage before the V0.27
  specification, numerical example, and documentation updates. The root build
  passed and the protected diagram runtime retained its accepted hash.
- Focused tests remain blocked at 69 passing / 1 failing. In a function
  annotated to return `Number`, the checker reports scalar native calls such
  as `an.abs(value)` as `Number[]`; a seeded random wrapper also produced a
  private `NativeResult<array|number>` incompatibility with `Number[]`.
- The Builder recorded the initial failure, two focused repair attempts, and
  the repeated scalar result mismatch in the current Architect briefing.
  No further implementation or validation was attempted after the halt.
- The Lead Developer selected an Architect replan that includes narrowly
  scoped checker/result typing. The revised packet below records that scope;
  it is not Builder code-gate approval.
- No Sprint 157 closeout, release, or acceptance claim is made. Architect
  replan and a fresh code gate are required before resuming.

## V0.27 Sprint 157 Architect Pack (2026-12-22)

- S156 was accepted and closed with recorded residuals: final VS Code host
  suite 32/1 at Windows EBUSY cleanup, and desktop Playwright failed before
  startup. No visual acceptance is claimed.
- S157 plans transpiler lowering through the existing
  `openamx/transpiler-runtime`, strict TypeScript compilation, and
  interpreter/transpiler parity, plus the V0.27 spec/example/root/desktop/
  VS Code documentation updates.
- Carry forward S155's private `NativeResult` and Generator handling,
  complete catalog result categories, one run-scoped runtime context shared
  across imports, and the package-free diagram evaluator. Preserve S156
  runner residuals; do not fix or reclassify them.

## V0.27 Sprint 156 Product Owner Closeout (2026-12-22)

- The Product Owner accepted and closed S156 with recorded residuals. The
  final VS Code host suite was 32/1 at Windows EBUSY cleanup; desktop
  `test:ui` failed before Playwright startup. No visual pass or clean-host
  claim follows.
- Root, desktop typecheck/RPC/tests/web build, and the new VS Code native
  feature test passed at recorded scope. Full per-command evidence is in
  [S156 Builder evidence](./sprints/0156-v27-editor-desktop-vscode-integration/builder-evidence.md).

## V0.27 Sprint 156 Builder Closeout (2026-12-22)

- The approved VS Code LSP and desktop typed-RPC/CodeMirror implementation is
  in place. Root catalog, focused/full tests, root build, desktop typecheck,
  desktop RPC/service tests, and desktop web build passed.
- The final VS Code Extension Development Host run reported 32 passing and
  one inherited Windows EBUSY temp-directory cleanup failure. The desktop
  Playwright runner failed before tests started because its configured
  Windows webServer command could not launch. Neither runner was repaired.
- On 2026-12-22, the Product Owner accepted Sprint 156 as **CLOSED WITH
  RECORDED RESIDUALS**. This does not claim a clean VS Code suite, a desktop
  UI pass, visual acceptance, or release readiness.
- The protected diagram runtime remains 83,556 bytes at the accepted S155
  hash and its build graph remains free of `numpy-ts`.
- Full commands, retries, inventories, and file list are in
  [S156 Builder evidence](./sprints/0156-v27-editor-desktop-vscode-integration/builder-evidence.md).

## V0.27 Sprint 156 Architect Pack (2026-12-22)

- S155 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The native runtime,
  catalog, and diagram isolation checks passed; two authorized VS Code host
  runs reported 31/1 on Windows EBUSY during temporary workspace cleanup.
- S156 plans catalog-backed diagnostics, completion, and overload-aware
  signature help through VS Code's LSP and desktop CodeMirror's existing
  typed RPC. It preserves all overloads at both surface boundaries and does
  not add a desktop LSP.
- Carry forward S155's private result types, diagram bundle exclusion,
  EBUSY evidence, and the desktop `test:ui` startup history. Inventory host
  temp roots and generated diagram output before tests/builds; no cleanup or
  runner repair is authorized by this planning packet.

## V0.27 Sprint 155 Stage 2B Runtime Completion (2026-12-22)

- The approved adapter now dispatches the accepted 406-path catalog, converts
  scalar/list values, restores physical Measurement results to their selected
  units, enforces the amended FFT boundary, and keeps seeded Generators
  evaluation-scoped. Private `NativeResult<...>` values are validated against
  actual scalar/list results without adding a public `CheckedType` union.
- Catalog verification passed; the focused native/runtime/Measurement/list
  suite passed 54/0 (910 expectations); diagram tests passed 28/0; the root
  build proved 11 diagram inputs and no `numpy-ts`; and the full root suite
  passed 869 tests across 59 files (6,861 expectations). Portable Node 22.23.2
  smoke and desktop typecheck, tests/RPC, and web build passed.
- Two authorized VS Code host runs each reported 31 passing and 1 failing on
  `EBUSY` while removing a temporary workspace directory. S153 recorded the
  same 31/1 failure, while S154 recorded 32/0. One final revalidation
  reproduced the failure; Builder did not repair the unrelated host-test
  cleanup issue. The Product Owner accepted Sprint 155 as **CLOSED WITH
  RECORDED RESIDUALS** on 2026-12-22. No release or visual-acceptance claim
  follows.
- The root build regenerated the diagram runtime to 83,556 bytes (Git blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`).
  Its bundle check passed with 11 inputs and no `numpy-ts`.
- Exact command output, approved scope amendments, first failures/retries,
  package metadata, and pre/post inventories are recorded in
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Stage 2A Isolation Checkpoint (2026-12-22)

- The single diagram revalidation under the amended diagnostic criterion
  passed 28/0. The previous native/Measurement/list regressions were 45/0.
- `bun run build` passed and the bundle graph reported 11 inputs with no
  `numpy-ts`. The authorized build regenerated the diagram runtime to 82,384
  bytes (Git blob `7616107ae4db92ccaeb663bd060e7381af390680`, SHA-256
  `BB6C96142E4A784C6B43BFFE5209BB8D81BEBD0C9B704911BCB9D1232DAC6206`).
- Stage 2A awaits operator review. Full runtime completion, runtime tests,
  Node smoke, full suite, and host validation remain Stage 2B and require a
  separate code gate. Detailed validation and inventories are in
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Stage 2A Diagnostic Acceptance Amendment (2026-12-22)

- Under the revised diagram-isolation packet and approved Stage 2A gate,
  normal document evaluation receives the native executor while the shared
  evaluator remains package-free. Diagram models scan direct and transitive
  frame calls for native operations.
- After two focused repairs, the remaining `an.size` transitive-call
  diagnostic points to the containing function declaration start (line 2,
  column 1), not the inner token (column 44). The Lead Developer accepts this
  as sufficient source context. The S155 acceptance and test expectation are
  amended; no third repair was made.
- The two historical attempts remain recorded and are not reset. The Builder
  may revalidate once under the changed acceptance after a revised code gate;
  any distinct new failure remains subject to the standard two-attempt limit.
  The 8,782,086-byte generated diagram output remains unaccepted and
  untouched. Evidence is in
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Diagram Bundle Isolation Amendment (2026-12-22)

- The Stage 2 build revealed that importing `nativeApiRuntime` from the shared
  evaluator pulled `numpy-ts` into `diagramBrowserRuntime`, growing the
  generated file from 80,283 bytes to 8,782,086 bytes. The output remains
  untouched and unaccepted; do not restore it manually.
- The Lead Developer chose isolation: install the native executor only in
  normal document evaluation, remove the static adapter dependency from the
  shared evaluator, and keep the generated diagram bundle free of
  `numpy-ts`. The Product Owner chose to preserve animated frames and ordinary
  user-defined `fn` execution; native results must be precomputed by the main
  runtime and passed to diagrams as AMX values. Direct/transitive native
  calls in frame-evaluated diagram expressions are rejected before rendering.
- S155 packet now owns regenerating `diagramBrowserRuntime.ts` through the
  build script, with bundle-graph proof that `numpy-ts` is absent. This is not
  approval to resume code: Builder needs a revised code gate.

## V0.27 Sprint 155 Stage 2 Build Stop (2026-12-22)

- The Stage 2 code gate was approved and Builder changed
  `src/runtime/environment.ts`, `src/runtime/evaluateExpression.ts`, and
  added `src/runtime/nativeApiRuntime.ts`.
- The first authorized `bun run build` exited 2 with TS2322 and TS2345 in the
  new runtime adapter. Before `tsc` failed, the build changed the protected
  generated diagram runtime from 80,283 bytes (blob
  `7bf9b08ff6b24b2333985afbc7b44a2da86f9158`) to 8,782,086 bytes (blob
  `1406b1f622133e1072c5457af9e31f09f4f9088b`). Builder made no retry and did
  not edit, restore, or clean the generated file.
- The Lead Developer chose **replan isolation**: do not accept or restore the
  generated output. It remains changed and untouched. The Architect
  subsequently revised the runtime boundary to keep `numpy-ts` out of the
  regenerated diagram bundle. Builder work still requires a revised code
  gate. Evidence:
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Builder Stage 1 Checkpoint (2026-12-22)

- Stage 1 added shared per-path Measurement rule metadata for all 406 proposed
  catalog paths, catalog completeness validation, and rule-based static
  Measurement checks. The amended FFT boundary is enforced: every
  `an.fft.*` path rejects Measurement except `fftshift`/`ifftshift`, which
  retain the input Measurement type.
- Catalog validation passed; the focused native API, existing Measurement,
  and list-semantics suites passed 45/0 (816 assertions); root build passed;
  `git diff --check` passed. No runtime adapter changes have begun.
- Builder is paused for the Stage 1 operator review. Stage 2 needs a separate
  explicit code-gate approval. Detailed commands, initial build failure and
  repair, and inventories are in
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 FFT Policy Amendment (2026-12-22)

- The Lead Developer decided that Measurement inputs are rejected for every
  FFT-namespace operation except `an.fft.fftshift` and
  `an.fft.ifftshift`. Those two operations may only permute AMX list values
  and must preserve each Measurement's numeric value and display unit exactly.
  Complex FFT results remain Complex and cannot be represented as Measurements.
- The S155 requirements, blueprint, acceptance, and handoff now record this
  explicit exception. S153's original qualification contract and evidence are
  retained unchanged; its FFT Measurement row is superseded only for S155
  implementation. No source or test edits were made.
- The Builder remains stopped pending a revised code gate. `STATUS.json` is
  set to `apply-pack` for the Architect amendment; that is not code approval.

## V0.27 Sprint 155 Builder Gate Blocker (Pre-Amendment Snapshot, 2026-12-22)

- The Lead Developer directed that Measurement inputs be rejected for all FFT
  transforms, retaining only value-preserving `an.fft.fftshift` and
  `an.fft.ifftshift` handling. At the time of this Builder stop, the S155
  acceptance packet still required unit-preserving Measurement FFT results,
  which is not representable when a transform returns Complex.
- Builder stopped before source/test edits. Bun registry verification passed
  for the exact accepted `numpy-ts@1.8.0`; the catalog baseline passed
  (406 paths, 1,203 proposed rows, 844 exclusions, 700 package files), and
  `tests/nativeApi.test.ts` passed 10/0.
- This blocker was resolved at the planning level by the Architect amendment
  above. Builder implementation remains stopped until a revised code gate.
  Current evidence is in
  [S155 Builder gate evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Architect Pack (2026-12-22)

- S154 was accepted and closed with residuals. The Product Owner accepted the
  private `NativeResult<...>` static category and assigned the remaining
  S153-defined Measurement rules to S155. The S155 pack preserves that type
  boundary while implementing runtime scalar/list normalization from actual
  backend results.
- S155 is scoped to the root `numpy-ts@1.8.0` runtime adapter, safe
  AMX/backend conversion, complete per-operation Measurement rules shared by
  static checking and runtime validation, and evaluation-scoped explicit
  generators. Transpiler and editor surfaces remain later sprints.
- Carried forward S154 plan corrections: use Bun-native package metadata,
  inventory OS temporary roots and the tracked
  `src/renderer/diagramBrowserRuntime.ts` before write-capable validation, and
  stop for approval if that generated file changes. No cache cleanup or
  restoration is authorized.

## V0.27 Sprint 154 Product Owner Closeout (2026-12-22)

- The Product Owner accepted and closed Sprint 154 with recorded residuals.
  Keep the root `numpy-ts@1.8.0` pin and static `an` catalog as implemented;
  no release, publication, deployment, or certification authority follows.
- The Product Owner accepted the private `NativeResult<...>` treatment for
  scalar/array result alternatives and deferred the remaining S153 Measurement
  static rules to S155. Both remain visible in Builder evidence.
- The initial npm-cache pre-query delta cannot be reconstructed. The Product
  Owner accepted the post-query baseline and the later unattributed cache
  delta as evidence residuals; nothing was cleaned or restored.
- Final automated results: root 855/0, desktop 9/0 plus RPC contract, VS Code
  32/0; root build, desktop typecheck/web build, VS Code compile stages, and
  `git diff --check` passed. No visual UI or release claim is made.
- `planning/STATUS.json` remains unchanged under the S154 requirement.
  Details are in [S154 Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).

## V0.27 Sprint 154 Builder Submission (2026-12-22)

- Builder implemented the root-only `numpy-ts@1.8.0` pin, qualified `an`
  grammar/AST, static catalog/checker, source-located errors, core editor
  completion/signature facts, and explicit evaluator/transpiler rejection.
  Numerical execution, runtime conversion, transpilation support, desktop/VS
  Code surface wiring, and release work remain deferred.
- Final evidence: root build passed; root suite 855/0; desktop typecheck,
  9/0 tests plus RPC contract, and web build passed; VS Code compile stages
  passed and its host suite reported 32/0. `git diff --check` passed.
- At submission, Builder status was **SUBMITTED WITH ATTENTION**. The
  subsequent Product Owner closeout above accepted these residuals and closed
  the sprint; carry both into S155 planning.
- The exact candidate's registry integrity matches S153. No numerical package
  callable was invoked. `planning/STATUS.json` was left unchanged as required
  by the S154 packet; no release or platform claim follows.
- Full changed-file, validation-attempt, inventory, and residual records are
  in [S154 Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).

## V0.27 Sprint 154 Architect Pack (2026-12-22)

- The Product Owner accepted Sprint 153's GO recommendation for exact
  `numpy-ts@1.8.0` when asked whether to accept it for Sprint 154 planning.
  This unlocks planning the pinned root dependency and static API catalog;
  Builder source/manifest/test changes remain subject to the separate code
  gate. No release, deployment, publication, or distribution authority is
  granted.
- Sprint 154 pack is prepared for qualified `an` calls and a catalog derived
  from the accepted S153 inventory. Numerical runtime execution is reserved
  for S155; editor-surface wiring and transpilation remain later sprints.
- Carried forward the S153 plan correction: inventory resolved OS temp roots,
  including the actual VS Code runner roots, before any host-test run. S153's
  missing historical temp-root delta cannot be reconstructed.

## V0.27 Sprint 153 Product Owner Decision (2026-12-22)

- Product Owner accepted the Builder's GO recommendation for exact
  `numpy-ts@1.8.0` for Sprint 154 planning. The package was qualified on the
  five S153 hosts, but remains absent from production manifests until the
  approved S154 Builder code gate and implementation.
- Preserve S153's root 845/0, desktop 9/0 and build/typecheck results, desktop
  Windows `test:ui` startup failure, and VS Code 31/1 EBUSY result. S152 and
  S151 histories remain separately recorded.

## V0.27 Sprint 153 Builder Closeout (2026-12-21)

- Builder recommendation: GO for exact candidate `numpy-ts@1.8.0`, based on
  registry/package provenance, a complete runtime-cross-checked callable
  inventory, an explicit shape/dtype/Measurement/random/mutation contract,
  and direct PASS results on all five required hosts. This is not Product
  Owner approval to add a production dependency; that decision remains
  separate.
- S153 root `bun test` passed 845/0 (6,254 assertions) and root build passed.
  Desktop typecheck, 9/0 package tests plus RPC contract, and `build:web`
  passed. Preserve the desktop Windows `test:ui` startup failure and VS Code
  31/1 EBUSY cleanup result. No repair or retry was made for either inherited
  baseline failure.
- Preserve S152's initial root 834/9 and later authorized 844/0 outcomes,
  desktop initial AMX3002/UI startup failures and later test/RPC pass, VS Code
  31/1 EBUSY, S151's separate 32/0, S152 Node 22.23.2 handshake PASS, and
  Builder UI rows NOT RUN/BLOCKED separate from the Product Owner report.
- Pre/post output/cache inventories are in S153 evidence; nothing was cleaned
  or restored. OS temporary roots used by the VS Code test were not
  pre-inventoried, so their full delta is unavailable; the exact EBUSY path
  was observed empty after the run. No release or platform claim follows.

## V0.26 Sprint 152 Product Owner Closeout (2026-12-14)

- The Product Owner stated: "This sprint is accepted and can now be closed."
  Record S152 as ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The Builder's
  BLOCKED/OPEN recommendation remains the historical recommendation at
  submission time.
- After the initial S152 submission, the authorized README/test and enum
  checker follow-ups cleared the nine documentation/example failures and the
  desktop V0.12 RPC assertion. Final root `bun test` reports 844/0 across
  844 tests and 6,252 assertions. Desktop `bun run test` reports 9/0 and its
  RPC contract completes; standalone `rpc-contract-check` exits 0.
- Preserve the original S152 results in the Builder evidence. The VS Code
  host run remains 31/1 at the inherited Windows EBUSY cleanup assertion;
  S151's separate 32/0 run remains distinct. No VS Code rerun or Builder-
  observed visual session is claimed after the follow-up checker change.
- Node 22.23.2 server handshake remains PASS. The Product Owner reports
  completing and accepting every listed manual row; the Builder's direct
  evidence statuses remain BLOCKED/NOT RUN because per-row session details
  and artifacts were not supplied.
- Follow-up inventory compared with S152's original post-run baseline records
  585 added, 14 content-changed, 81 metadata-only, 25 missing, and 7,515
  unchanged files. All outputs/caches remain in place; no cleanup or restore.
  `planning/STATUS.json` is unchanged. No release or platform claim follows.

## V0.26 Sprint 152 Builder Submission (2026-12-14)

- The authorized unchanged root, desktop, and VS Code command matrix is
  recorded in S152 `builder-evidence.md`. Root `bun test` remains 834/9;
  desktop retains `AMX3002` and its Windows UI startup failure; VS Code
  reports 31/1 at inherited EBUSY, with S151's separate 32/0 result retained.
- The VS Code server bundle completed a direct Node 22.23.2 LSP
  initialize/shutdown/exit handshake. This closes that runtime evidence gap;
  it does not qualify visual behavior.
- Direct VS Code and desktop visual rows remain BLOCKED/NOT RUN because no
  native-window interaction/capture path was available. No row is inferred
  from builds, protocol/RPC probes, automated host tests, or prior user
  reports.
- S152 inventories record 7,553 files / 1,983,783,894 bytes before runs and
  7,635 / 1,983,978,928 after; 107 added, 17 content-changed, 434
  metadata-only, 25 missing, and 7,077 unchanged. Preserve all S150/S151
  cache deltas; nothing was cleaned or restored.
- Builder recommendation is BLOCKED/OPEN pending direct client-by-client
  visual evidence. Product Owner disposition remains separate and pending.
  `planning/STATUS.json` is unchanged; no release or platform claim follows.

## V0.26 Sprint 152 Preparation (2026-12-14)

- S151 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S152 owns integrated
  V0.26 parity and closeout; it does not add feature scope or infer release
  readiness from prior sprint acceptance.
- Preserve S151 root `bun test` at 834/9; desktop RPC `AMX3002`, Windows UI
  server-start failure; VS Code 31/1 EBUSY and the separate 32/0 run; direct
  protocol/RPC probe scope; and the untouched output/cache inventory with 238
  missing `.vscode-test` entries.
- S152 must directly run the Node 22.23.2 server bundle or classify that row
  BLOCKED, and complete client-by-client visual acceptance for existing and
  new editor capabilities or record exact NOT RUN/BLOCKED rows. Protocol/RPC
  probes and user-reported builds are not visual acceptance.
- Do not add, modify, or remove test files. Preparation authorizes no
  implementation, destructive cache/output action, release, or platform
  certification. `planning/STATUS.json` remains untouched.

## V0.26 Sprint 151 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S151 with recorded residuals. The
  Product Owner reports that the CLI, desktop app, and VS Code extension build
  correctly and that desktop functionality appears correct. This is recorded
  as user-reported acceptance, not as a substitute for the raw automated
  outcomes or row-level manual observations in the Builder evidence.
- Preserve root `bun test` at 834 pass / 9 inherited documentation/example
  failures; desktop `bun run test` at the inherited V0.12
  `AMX3002: Expected Number, got Status`; desktop `test:ui` at the inherited
  Windows web-server startup failure; and VS Code's final 31/1 Windows EBUSY
  result (with a separate 32/0 run). No residual was repaired or
  reclassified.
- Direct LSP and desktop RPC feature probes passed. Product Owner visual
  confirmation is recorded separately from probe evidence; direct Node
  22.23.2 server execution and the earliest historical VS Code runtime floor
  remain unproven. Preserve the S150 23 missing host-cache entries and S151
  output/cache deltas. `planning/STATUS.json` is unchanged. No release or
  platform-certification authority follows.

## V0.26 Sprint 151 Builder Submission (2026-12-14)

- Sprint 151 implementation is submitted for Product Owner disposition. VS Code
  now uses a real LSP client/server path; desktop exposes matching shared
  editor facts through the existing RPC and CodeMirror surfaces.
- Root `bun test` returned 834 pass / 9 fail, matching S150's inherited
  documentation/example group. VS Code's final pinned-host run returned 31/1
  at the inherited Windows EBUSY cleanup assertion; a separate run returned
  32/0, so no EBUSY fix or resolution is claimed. Desktop retains its V0.12
  RPC `AMX3002` failure and Windows UI server-start failure.
- Direct LSP and desktop RPC probes passed for the new service facts and
  workspace containment. Visual editor acceptance and direct Node 22.23.2
  execution of the new server bundle remain unverified; see S151
  `builder-evidence.md`.
- Preserve S150's 23 missing host-cache entries and all S151 post-run deltas.
  No test file, `planning/STATUS.json`, release, or platform claim changed.

## V0.26 Sprint 151 Preparation (2026-12-14)

- Sprint 150 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S151 consumes only
  public editor/parser/checker/evaluator contracts and S149's documented
  language services; S150's private runtime-model registry and generated
  Langium types are not editor APIs.
- S151 owns VS Code Langium LSP integration and equivalent desktop editor
  capabilities through existing RPC/CodeMirror. Preserve open-buffer freshness,
  project/document revisions, original source offsets, workspace/project
  containment, and host Markdown/TypeScript behavior.
- Preserve S150's root 834 pass / 9 inherited failures, desktop V0.12 RPC
  `AMX3002` and Windows UI server-start failures, VS Code 31/1 EBUSY cleanup
  result, and recorded 23 missing host-cache entries. No residual is reopened
  by S151 preparation.
- No test files may be added, modified, or removed. New LSP capabilities
  require a documented manual acceptance matrix in both clients. Preparation
  authorizes no implementation, tests, release, or platform certification.

## V0.26 Sprint 150 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S150 with recorded residuals at the
  implementation and verification scope in the Builder evidence.
- Runtime evaluation now consumes S149-linked memory-only Langium models
  through a private compatibility adapter. Public AST/checker/evaluator
  shapes and module-loader filesystem/import/security policy remain unchanged;
  no test files, manifests, locks, or desktop/VS Code editor sources changed.
- The first focused run reported 413 pass / 11 fail: the nine inherited
  documentation/example failures plus two enum runtime metadata regressions.
  The adapter now carries checker-derived enum values and inherited fields;
  later focused runs report 415 pass / 9 inherited failures. Full root
  `bun test` matches S149 at 834 pass / 9 fail.
- Root build and desktop typecheck/web build pass. Desktop retains its RPC
  `AMX3002` failure and Windows UI startup failure; VS Code retains 31 pass /
  1 Windows EBUSY cleanup failure. Fresh S150 output/cache inventories and
  exact deltas are recorded in the S150 Builder evidence.
- See [S150 Builder evidence](sprints/0150-v26-runtime-migration-core-consumer-cutover/builder-evidence.md).
  Preserve the inherited root, desktop, and VS Code failures. S151 remains
  separate; no release or platform claim is implied.

## V0.26 Sprint 150 Preparation (2026-12-14)

- Sprint 149 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Its in-memory
  Langium document, linking, Typir, and checker-adapter contracts are the
  accepted semantic input for S150.
- S150 owns evaluator traversal over generated Langium AST and core consumer
  cutover. Preserve all runtime behavior and public parser/checker/evaluator
  contracts; keep `moduleLoader.ts` as the sole filesystem/import/security
  authority. S151 remains the editor/provider and desktop-service sprint.
- Carry forward root `bun test` at 834 pass / 9 fail, desktop V0.12 RPC
  `AMX3002`, Windows desktop UI server startup, and VS Code 31/1 EBUSY as
  inherited residuals. S149's pre-run output/cache inventory was not captured;
  S150 must establish its own baseline before verification writes.
- No test files may be added, modified, or removed. Preparation authorizes no
  implementation, verification, release, or platform certification.

## V0.26 Sprint 149 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S149 with recorded residuals.
  Langium indexing/scopes/linking and Typir
  inference/assignability/annotated-binding validation are adapted behind
  existing checker/module contracts.
- The final root suite matches S148 at 834 passing / 9 failing; all nine are
  inherited documentation/example failures. Desktop retains its V0.12 RPC
  `AMX3002` failure; VS Code retains its 31/1 Windows EBUSY cleanup failure.
- `moduleLoader.ts` security/containment, public AST/checker/evaluator APIs,
  and test sources remain unchanged. `planning/STATUS.json` remains
  untouched. No release or platform claim is implied.

## V0.26 Sprint 149 Preparation (2026-12-14)

- Sprint 148 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S149 follows the
  V0.26 master-plan scope: migrate module indexing/scopes/linking and
  applicable validation/type inference to Langium/Typir while preserving
  public checker/module contracts.
- Keep `src/runtime/moduleLoader.ts` as the owner of filesystem canonicalization,
  containment, symlink rejection, cycle handling, and analysis limits. S149
  consumes only approved module text and must not weaken those policies.
- Preserve the S148 baseline: root 834 pass / 9 fail (inherited
  documentation/example checks); desktop RPC `AMX3002` and Windows UI server
  startup failures; VS Code 31 pass / 1 EBUSY cleanup failure. These are not
  authorization to fix unrelated areas.
- No test files may be added, modified, or removed. S149 planning does not
  authorize implementation, release, or platform certification.

## V0.26 Sprint 148 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S148 with recorded residuals.
- The supported-runtime entry gate passed: the aligned Langium candidate
  executed directly on Node 22.23.2, and the pinned VS Code 1.143.1
  Extension Development Host used Node 24.21.0.
- The generated Langium grammar, public-AST adapter, and complete-document
  facade are implemented within the S148-owned language/parser surfaces.
  Existing parser/evaluator/checker APIs and tests were not changed.
- The full unchanged root suite reports 834 passing / 9 failing, compared with
  S147's 833 / 10. The nine failures remain inherited documentation/example
  checks.
- The bundled VS Code host suite reports 31 passing / 1 failing due to the
  inherited Windows EBUSY temporary-workspace cleanup issue. Desktop
  `test:ui` could not start its configured web server on Windows, and the
  desktop RPC contract retains its earlier V0.12 `Expected Number, got
  Status` failure. See S148 `builder-evidence.md` for exact outputs and
  preservation deltas.
- Preserve the root, desktop, and VS Code residuals. `planning/STATUS.json`
  remains untouched. No release or platform claim is implied.

## V0.26 Sprint 148 Preparation (2026-12-14)

- The Product Owner resolved S147's production runtime question by choosing
  to raise the VS Code runtime floor to the S147-compatible package range
  `^22.23.2 || ^24.15.0 || >=26` (Langium 4.4.2, CLI 4.4.1,
  Typir-Langium 0.3.4).
- Sprint 148 is prepared as the Langium AST and complete-document
  compatibility-facade sprint. S147 directly proved Langium parsing of
  executable blocks after existing OpenAMX framing; it did not prove a
  Langium grammar replacing YAML/Markdown/fence handling. Keep that framing
  boundary in S148.
- Production dependency/source changes are gated on direct Node 22.23.2
  probe execution and evidence that the minimum supported VS Code host
  satisfies the approved range. If unavailable, stop before adoption and
  report the gate as BLOCKED.
- Preserve the S147 root test baseline (833 pass, 10 fail), supported-Node
  runtime gap, and Hutch cache pre-inventory limitation. No release or
  platform-certification authority follows from this preparation.

## V0.26 Sprint 147 Product Owner Closeout (2026-12-14)

- The Product Owner stated: “This sprint is finished and can be closed.”
  Record S147 as ACCEPTED/CLOSED WITH RECORDED RESIDUALS at the evidence
  scope in `planning/sprints/0147-v26-langium-typir-feasibility/builder-evidence.md`.
- The isolated package set is range-aligned at Langium 4.4.2, CLI 4.4.1,
  and Typir-Langium 0.3.4; its Node engine range is
  `^22.23.2 || ^24.15.0 || >=26`. No production manifests or source changed.
- Preserve the root test result (833 pass, 10 fail), the unsupported/unrun
  supported-Node runtime probe, the unchanged V0.26 VS Code Node 18 target,
  and the Hutch cache pre-inventory gap. S148 remains BLOCKED pending plan
  resolution and supported-Node evidence. No release/platform authority follows.

## V0.26 Sprint 147 Builder Submission (2026-12-14)

- The final isolated candidate is Langium 4.4.2, Langium CLI 4.4.1, and
  Typir-Langium 0.3.4. It satisfies Typir's `langium: ~4.4.0` range, and
  the final lock has a single Langium version. The spike package declares
  the supported Node engine intersection `^22.23.2 || ^24.15.0 || >=26`.
- Langium generation, the direct Typir additional-services/inference/
  assignability probe, LF/CRLF framing and AST parity, Bun bundle/runtime,
  and Node 18-targeted CJS compilation pass at their recorded scope. The
  CJS runtime was not run: Node v24.13.1 is outside the package engine range,
  and no supported Node runtime was installed or substituted.
- The V0.26 plan's existing VS Code Node 18 target remains unchanged and
  is not compatible with this candidate. S147 recommends BLOCKED for S148
  entry until the Architect/Product Owner resolves the production Node
  target and obtains direct runtime evidence on a supported Node version.
- The root baseline records 833 passing and 10 failing tests; root build,
  desktop typecheck/web build, and VS Code compile passed at their recorded
  scope. Preserve the desktop chunk warning, raw root test output, test-cache
  additions, and pre-run output snapshots in S147 `builder-evidence.md` and
  `spike/pre-run-artifacts/`.
- Root `.gitignore` now ignores directories named exactly `spike/`; durable
  prototype findings are summarized in S147 `builder-evidence.md`. Existing
  tracked plural `desktop-app/spikes/` fixtures remain unchanged because
  current browser tests and prior evidence reference them.
- The probe is feasibility evidence only; no production migration, release,
  or platform claim follows.

## V0.25 Sprint 146 Product Owner Closeout (2026-12-06)

- The Product Owner stated: “this sprint is accepted and can be closed.”
  Record Sprint 146 as ACCEPTED/CLOSED WITH RECORDED RESIDUALS at the amended
  file-only graph scope.
- The final focused graph/configuration/workflow/session suite passed 15/0
  with 79 assertions; typecheck passed; the selected Windows Chromium suite
  passed 22/0; and `build:web` passed with the existing chunk-size warning.
- Preserve the RPC-contract runner failure at the earlier V0.12
  `Expected Number, got Status` assertion before graph assertions, along
  with all unrun acceptance/platform rows in the Builder evidence.
- No release, publication, deployment, distribution, or platform-
  certification authority follows from this closeout.

## V0.25 Sprint 146 Amended Graph Builder Submission (2026-12-06)

- Implemented the Product Owner-approved file-only graph behavior after the
  separate code gate: only listed project files are graph nodes; validated
  project-mapped CSV/JSON inputs use one ordinary file node and a
  project-relative data-input edge; endpoint-only and outside-root nodes are
  omitted.
- Focused graph/configuration/workflow/session tests passed 15/0 with 79
  assertions; desktop typecheck passed; the selected Windows Chromium UI
  suite passed 22/0; `build:web` passed with the existing chunk-size warning.
- The RPC-contract runner still fails at the pre-graph V0.12 assertion
  `Expected Number, got Status`; graph assertions remain unreached.
- Preserve the unverified S146 acceptance and platform rows recorded in
  `planning/sprints/0146-v25-integrated-acceptance-closeout/builder-evidence.md`.
  Product Owner disposition remains pending; S146 is not recorded as closed.

## V0.25 Sprint 146 Product Owner Amendment (2026-12-06)

- The Product Owner confirmed a strict file-only Graph View for the pending
  S146 acceptance: listed project files only; file-to-file import and
  validated project-mapped CSV/JSON input edges only. Each mapped data file
  remains one ordinary project-file node with a project-relative path; no
  duplicate input placeholder or endpoint-only input/output/export nodes or
  edges. Exported declarations are implicit in import relationships;
  outside-root mappings are omitted.
- The amendment is recorded in the current V0.25 master plan and S146 packet.
  S144/S145 historical packets and Builder evidence remain unchanged.
- The previous S146 verification does not establish the amended file-only
  behavior. This is planning only; separate file-by-file code-gate approval
  and exact verification authorization are required before implementation.

## V0.25 Sprint 146 Builder Submission (2026-12-06)

- The Product Owner authorized the S146 integrated baseline, focused desktop
  tests, typecheck, RPC-contract check, selected Playwright suites, and
  `build:web` within the recorded output/cache/network boundaries.
- Focused graph/configuration/workflow/session tests passed 15/0 with 78
  assertions; desktop typecheck and the Windows Vite web build passed; the
  selected Chromium UI suite passed 21/0.
- The RPC-contract runner still fails at the earlier V0.12 editor assertion
  `Expected Number, got Status` before reaching graph assertions. Preserve
  this as a failure, not a graph-contract pass.
- Several integrated matrix rows remain NOT RUN because the selected
  automation did not directly exercise them. See
  `planning/sprints/0146-v25-integrated-acceptance-closeout/builder-evidence.md`.
- Builder recommendation submitted; Product Owner disposition is pending.
  Sprint 146 is not recorded as accepted or closed. No source fixes,
  release, or platform-certification work was performed.

## V0.25 Sprint 146 Preparation (2026-12-06)

- Architect-prepared Sprint 146 integrated acceptance/closeout packet:
  `planning/sprints/0146-v25-integrated-acceptance-closeout/`.
- S144 and S145 are ACCEPTED/CLOSED WITH RECORDED RESIDUALS. S145's focused
  service/UI tests, typecheck, and Windows Vite bundle passed at their
  recorded scope.
- Carry the S144 RPC-contract runner failure at the earlier V0.12 editor
  assertion. Preserve the Vue Flow archive watch-item, Vite bundle warning,
  and unverified native/installed-app, release, and non-Windows/platform
  scope. Do not rewrite earlier Builder evidence or infer broader support.
- Preparation is planning only. It authorizes no S146 verification, build,
  network/cache action, source fix, or closeout disposition; separate exact
  Product Owner authorization is required.

## V0.25 Sprint 145 Builder Submission (2026-12-06)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
  On 2026-12-06 the Product Owner stated: “Sprint is accepted and can be
  closed.” This accepts the Builder submission at its recorded scope.
- The desktop workbench now includes the graph view, accessible node
  navigation, graph-state UI, per-project explorer minimize/restore state,
  and Help Center guidance.
- Focused evidence: 15 service tests and 19 UI tests passed; desktop
  typecheck and the authorized Vite web bundle passed. Native/installed-app
  behavior was not run.
- Preserve the S144 RPC-contract failure at the earlier V0.12 editor
  assertion. S145 did not rerun or alter that unrelated assertion.
- Native/installed-app behavior, release packaging, and platform certification
  remain unverified and unauthorized.
- Builder evidence and residuals:
  `planning/sprints/0145-v25-vue-flow-workbench-integration/builder-evidence.md`.
- No release, publication, deployment, distribution, or platform-
  certification authority follows.

## V0.25 Sprint 145 Preparation (2026-12-06)

- Architect-prepared Sprint 145 Vue Flow workbench integration packet:
  `planning/sprints/0145-v25-vue-flow-workbench-integration/`.
- S144 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-12-05. Preserve
  the failed desktop RPC-contract runner at its earlier V0.12 editor
  assertion and the unrun Vite/Electrobun bundle qualification for
  `@vue-flow/core@1.48.2`; neither is upgraded by this preparation.
- Product Owner-confirmed S145 UI details: use deterministic project-path/
  folder grouping without a layout dependency; use the retained candidate's
  keyboard/ARIA affordances and require Enter/Space activation for a focused
  editable document node; generated-output nodes use existing external-open
  behavior and leave graph mode active, while endpoint nodes do not navigate.
- Packet preparation authorizes no implementation, dependency changes/
  installation, tests/builds, network/cache actions, or S145 disposition.
  The archived candidate remains subject to a separately authorized bundle
  and interaction gate; no alternate is selected.

## V0.25 Sprint 144 Product-Owner Closeout (2026-12-05)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
  On 2026-12-05 the Product Owner stated: “Sprint 144 is accepted and can be
  closed.”
- Implemented the approved S144 graph DTO/RPC, bounded static discovery,
  project graph settings persistence, and compatibility with existing
  project input settings. Builder evidence:
  `planning/sprints/0144-v25-project-graph-foundation/builder-evidence.md`.
- Focused graph/configuration/workflow tests pass 14/0 with 69 assertions;
  desktop typecheck passes. The desktop RPC-contract runner remains FAIL at
  its earlier V0.12 editor assertion (`Expected Number, got Status`) before
  reaching the added graph assertions.
- The Product Owner retained `@vue-flow/core@1.48.2` as the candidate.
  Its repository is archived; no dependency was installed or changed, and
  Vite/Electrobun bundle qualification remains NOT RUN.
- Retain the RPC-contract runner FAIL at its earlier V0.12 editor assertion
  and the Vue Flow bundle qualification NOT RUN as recorded residuals. The
  Product Owner disposition does not upgrade either result.
- No release, publication, deployment, distribution, or certification
  authority follows.
- `planning/STATUS.json` remains untouched as required by the S144 packet.
  Sprint 143 records and residuals remain unchanged.

## V0.25 Sprint 144 Preparation (2026-12-05)

- Architect-prepared Sprint 144 project-graph foundation packet:
  `planning/sprints/0144-v25-project-graph-foundation/`.
- The packet follows the V0.25 master plan and the accepted V0.23 Sprint 143
  baseline. It covers the graph DTO/RPC, bounded static discovery, input and
  output relationship endpoints, project graph settings, Vue Flow
  qualification, and focused verification.
- Product Owner-confirmed packet details: 240 Unicode-code-point snippet
  source cap; preserve existing 5,000-file/folder and 101-module bounds;
  project-wide inventory overflow fails explicitly while per-document
  module-limit issues remain local; only project-scope mappings target
  project file nodes, with local/private and per-run inputs represented as
  endpoints without path disclosure.
- Preparation is planning only. It authorizes no source changes, dependency
  installation, tests/builds, network/cache actions, or Sprint 144 closeout.
  Sprint 143 history/residuals remain unchanged; `planning/STATUS.json`
  remains non-authoritative.

## V0.23 Sprint 143 Product-Owner Closeout (2026-12-02)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS for Sprint 143.**
  The Product Owner stated: “The current sprint is accepted and can be
  closed.” Accept the Builder recommendation and evidence recorded in
  `planning/sprints/0143-v23-integrated-acceptance-closeout/builder-evidence.md`.
- At the recorded Windows AMD64 scope, the focused root suite passed 388/0,
  the isolated root build exited 0, the full root suite passed 829/0, the
  VS Code provider/TextMate suite passed 32/0, desktop typecheck exited 0,
  and the desktop language-editor UI suite passed 4/0. Examples 04/10 and
  the isolated built-runtime DateTime/Complex parity probe passed. See the
  Builder evidence and preserved `artifacts/run-01/raw/` transcripts.
- Accept the contract-aligned S143 test/fixture corrections only; no AMX
  product semantics or accepted S139-S142 contracts were changed. Protected
  primary build outputs and audited Hutch/Vite caches were unchanged.
- Preserve limitations: complete TypeScript compatibility is not claimed;
  Bun versions below 1.4.4, non-Windows targets, and outer/installed desktop
  behavior remain unverified. The S142 initial-cache and network provenance
  gaps and the S143 VS Code node-compile-cache pre-inventory gap remain
  recorded. No public-request outcome is inferred from AgentHost logs.
- Preserve the historical S140 post-recovery audit gap and all prior raw
  evidence. S143's deterministic DST probe and built-runtime parity are
  direct evidence only for the tested Windows/Bun/zone scope; they do not
  rewrite S140/S141 history or certify other hosts.
- Preserve all V0.22 residuals: incomplete TypeScript coverage, Bun below
  1.4.4 and non-Windows/outer-app limits, the inferred-project `get_errors`
  mismatch, and the six historical S136 Extension Host failures. The four
  S137 artifact-incident directories remain untouched. Direct S143 passes
  do not retroactively erase those records.
- This disposition closes Sprint 143 only. It does not authorize or imply
  release, version publication, deployment, distribution, or platform
  certification.

## V0.23 Sprint 143 Preparation (2026-12-02)

This planning-only preparation snapshot is superseded by the accepted
Product-Owner closeout above; its historical authorization boundary remains
unchanged.

- Architect-prepared integrated acceptance/closeout packet:
  `planning/sprints/0143-v23-integrated-acceptance-closeout/`.
- S139-S142 are ACCEPTED/CLOSED at their recorded scopes. S143 owns
  integrated verification of enum flow, DateTime APIs/arithmetic, Complex
  runtime/serialization, both editor surfaces, the V0.23 specification,
  examples, guide navigation, root build, and full root tests. Preparation is
  planning only; separate exact Product Owner authorization is required.
- Preserve S140 DST/build/post-recovery audit residuals, S141 Windows
  x64/focused-suite/source-runtime limits, and S142 Hutch/Vite/cache/network
  provenance limitations. Do not treat missing historical baseline data as
  evidence of a clean or offline run.
- Preserve every V0.22 residual and release-authority boundary. S143
  Builder recommendation and Product Owner disposition remain separate.

## V0.23 Sprint 142 Product-Owner Closeout (2026-12-02)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED ENVIRONMENT LIMITATIONS for
  Sprint 142.** The Product Owner stated: “Accept and close this sprint.”
  Accept the Builder implementation and focused evidence recorded in
  `planning/sprints/0142-v23-editor-spec-examples/builder-evidence.md`.
- The final focused gates pass at the recorded scope: root editor/guide tests
  35/0, VS Code Extension Host provider suite 32/0, desktop language-editor UI
  4/0, and desktop typecheck exit 0. Changed examples were run through the
  current source CLI. No root build or `dist` refresh was performed.
- Preserve the environment limitations: the first Hutch bootstrap announced a
  download, but the captured evidence cannot establish whether a public
  endpoint was contacted. The later Hutch devkit inventory was dated
  2026-11-28; the Vite dependency cache showed a 2026-12-02 timestamp. Their
  exact pre-run contents were not captured; both paths were left untouched.
  Extension Host logs reported GitHub API resource resolution; they do not
  establish whether requests were sent. Network access for the VS Code test
  runs was explicitly authorized.
- This disposition accepts Sprint 142 only, not V0.23 as a whole. Preserve the
  accepted S139-S141 dispositions, all V0.22/S140/S141 residuals, and the
  separate S143 integrated acceptance and closeout.
- No release, version bump, publication, deployment, distribution, or platform
  certification authority follows from this closeout.

## V0.23 Sprint 142 Preparation (2026-12-02)

- Architect-prepared Sprint 142 editor/specification/examples packet:
  `planning/sprints/0142-v23-editor-spec-examples/`.
- S139, S140, and S141 are ACCEPTED/CLOSED. S142 integrates their accepted
  contracts into desktop parser-derived highlighting, VS Code TextMate,
  `docs/language-spec-v0.23.md`, and focused examples 04/10. This packet
  authorizes planning only; S143 owns integrated V0.23 acceptance.
- Preserve S141 evidence limits: Windows x64 only; focused root tests,
  no-emit typecheck, and isolated desktop worker bundle passed, but full root
  suite/build, desktop UI, editor suites, and refreshed `dist` were not run;
  generated parity used source runtime.
- Preserve S140 residuals unchanged: DST gap/ambiguity behavior was not
  exercised; generated parity did not use a refreshed `dist`; and
  post-recovery status/tests were not rerun. Preserve all V0.22 residuals and
  release-authority boundaries.

## V0.23 Sprint 141 Product-Owner Closeout (2026-12-02)

- **Disposition: ACCEPTED/CLOSED for Sprint 141.** The Product Owner stated:
  “This sprint is complete, accepted and can be closed.” Accept the Builder
  implementation and focused evidence at the scope recorded in
  `planning/sprints/0141-v23-complex-evaluation-serialization/builder-evidence.md`.
- Preserve the evidence limits: Windows x64 only; the focused root suite,
  root no-emit typecheck, and isolated desktop job-worker bundle passed, but
  the full root suite/build, desktop UI, editor suites, and released-package
  `dist` refresh were not run. Generated parity used the source runtime.
- Preserve S140 residuals unchanged: DST gap/ambiguity behavior was not
  exercised; generated parity used source runtime without a build or `dist`
  refresh; and no post-recovery status/tests were run. These remain S140
  evidence limits, not resolved S141 findings.
- This disposition accepts S141 only, not V0.23 as a whole. S142 editor,
  specification, examples, and guide work, and S143 integrated acceptance
  remain separate. Preserve all V0.22 residuals and accepted S139/S140
  dispositions unchanged.
- No release, version bump, publication, deployment, distribution, public
  network operation, or platform certification authority follows from this
  closeout.

## V0.23 Sprint 141 Preparation (2026-12-02)

- Architect-prepared Sprint 141 Complex runtime/serialization packet:
  `planning/sprints/0141-v23-complex-evaluation-serialization/`.
- S139 and S140 were ACCEPTED/CLOSED on 2026-12-02. S141 implements the
  accepted Complex syntax/type foundation and owns runtime values, operations,
  approved math functions, canonical formatting, JSON/CSV serialization, and
  interpreter/generated parity. This packet authorizes planning only.
- Preserve S140 residuals: DST gap/ambiguity behavior was not exercised;
  generated parity used source runtime without a build or `dist` refresh; and
  post-recovery status/tests were not rerun. They remain S140 evidence limits,
  not S141 findings or resolved items.
- S141 must qualify any complex-math dependency for license, numerical
  behavior, and root Bun/desktop/generated-runtime availability before
  adoption. S142 owns editor integration, V0.23 specification, examples, and
  guide navigation. Preserve all V0.22 residuals and release-authority
  boundaries.

## V0.23 Sprint 140 Product-Owner Closeout (2026-12-02)

- **Disposition: ACCEPTED/CLOSED for Sprint 140.** The Product Owner stated:
  “This sprint is accepted and can be closed.” Accept the implementation at
  the scope recorded in
  `planning/sprints/0140-v23-datetime-api-arithmetic/builder-evidence.md`.
- Preserve the Builder limitations: host DST gap/ambiguity behavior was not
  exercised; generated parity used the current source runtime without a build
  or `dist` refresh; and no post-recovery `git status` or tests were run after
  the separately authorized removal of 11 test-created temporary paths.
- This disposition accepts S140 only, not V0.23 as a whole. Preserve the S139
  TypeScript-block visibility boundary and all S138/V0.22 residuals unchanged.
- No release, version bump, publication, deployment, distribution, public
  network operation, or platform certification authority follows from this
  closeout.

## V0.23 Sprint 140 Preparation (2026-12-02)

- Architect-prepared Sprint 140 DateTime API/arithmetic packet:
  `planning/sprints/0140-v23-datetime-api-arithmetic/`.
- Sprint 139 was ACCEPTED/CLOSED on 2026-12-02. Sprint 140 depends on its
  accepted `DateTimeUnit` and typechecker foundations; the S139 limitation
  excluding these AMX built-ins from TypeScript blocks remains in force.
- S140 owns `now`, `createDateTime`, `dateDiff`, `addToDateTime`, and
  `subtractFromDateTime`, shared offset-bearing DateTime handling, arithmetic,
  and interpreter/generated parity. Complex runtime work remains assigned
  to Sprint 141. This packet authorizes planning only.
- Preserve the existing DateTime offset contract and all V0.22 residuals.
  No release, publication, deployment, distribution, or platform
  certification authority follows from preparation.

## V0.23 Sprint 139 Product-Owner Closeout (2026-12-02)

- **Disposition: ACCEPTED/CLOSED for Sprint 139.** The Product Owner stated:
  “This sprint is complete and it can be accepted and closed.”
- Accept the Builder implementation and focused evidence recorded in
  `planning/sprints/0139-v23-enum-flow-complex-syntax-foundations/builder-evidence.md`.
  The disposition is limited to Sprint 139; it does not accept V0.23 as a
  whole.
- Preserve the recorded limits: no DateTime APIs, Complex evaluation or
  serialization, editor work, V0.23 specification, examples, full suite, or
  build were included in S139. Product Owner disposition does not expand the
  authorized release, publication, deployment, distribution, or platform
  certification scope.
- The Product Owner confirms `run-*` evidence directories are ignored and
  removed from repository tracking, but remain in the local branch. They may
  be regenerated later if needed. The S139 raw evidence remains available
  locally under its `artifacts/run-01/` directory.
- Sprint 138 and V0.22 remain ACCEPTED/CLOSED WITH RECORDED RESIDUALS as
  previously recorded; no historical disposition or residual was changed.

## V0.23 Sprint 139 Preparation (2026-12-02)

- Architect-prepared Sprint 139 packet:
  `planning/sprints/0139-v23-enum-flow-complex-syntax-foundations/`.
- S139 defines the enum static-flow, `DateTimeUnit` environment, and Complex
  parser/typechecker foundation scope from the V0.23 master plan. This is
  planning only; separate exact Product Owner authorization is required
  before implementation or verification.
- Sprint 138 and V0.22 remain ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
  2026-11-30. Their disposition and all recorded residuals remain unchanged.
- S140 owns DateTime APIs and arithmetic. S141 owns Complex runtime,
  operations, and serialization; it may proceed in parallel with S140 after
  S139. No release, publication, deployment, distribution, or platform
  certification authority follows from packet preparation.

## V0.22 Sprint 138 Product-Owner Closeout (2026-11-30)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS for S138 and V0.22.**
  The Product Owner stated: “I have checked this implementation. This sprint
  and the new version can be accepted and closed.”
- Accept generated/core runtime-validation parity for the seven cases exercised
  in S138 run-02, test artifact isolation, and the declared Bun minimum
  `>=1.4.4` at the Builder evidence scope in
  `planning/sprints/0138-v22-integrated-acceptance-closeout/builder-evidence.md`.
- Preserve limitations: complete TypeScript compatibility is not claimed;
  Bun versions below 1.4.4, the outer Electrobun app, installed-app behavior,
  and non-Windows targets remain unverified. The six unrelated S136 full
  Extension Host Windows cleanup/path-case failures remain recorded.
- S123, S127, and S137 run-01 historical artifacts match the S138 run-02
  before/after audits. The four committed S137 directories from the run-01
  incident were preserved unchanged.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this closeout.

## V0.22 Sprint 138 Preparation (2026-11-30)

- Architect-prepared integrated acceptance packet:
  `planning/sprints/0138-v22-integrated-acceptance-closeout/`.
- S137 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-30. Its
  source-ordered generated emission, focused generated/core parity, additive
  V0.22 specification, and example 17 are accepted at the recorded scope.
- S138 is the V0.22 integrated acceptance and closeout gate across parser,
  checker, runtime, core/CLI, desktop, extension, generated TypeScript,
  packaging/toolchain evidence, and user-facing docs/example.
- Carry S137 residuals: extension language-service `get_errors` reports
  `adjusted` unknown in example 17 despite core/generated parity; invalid or
  cast-output runtime validation parity was not exercised; full TS feature
  coverage is not claimed. S135/S136 Windows x64, Bun floor, outer desktop
  package and Extension Host suite residuals remain unless directly resolved.
- Use a unique S138 artifact root and set
  `OPENAMX_S123_ARTIFACT_ROOT` when running transpiler regressions; S137's
  initial unisolated test run touched S123/S127 artifact paths, which were
  restored/removed under explicit authorization. Do not write to those
  historical paths during S138.
- Packet preparation is planning only. No corrective source change, release,
  publication, distribution, or platform certification is authorized here.
- Follow-up on 2026-11-30: root `package.json` and the generated CLI package
  manifest now declare Bun `>=1.4.4`, aligned with the oldest directly
  exercised runtime. This does not resolve the outer Electrobun,
  installed-app, non-Windows, or complete-TypeScript-coverage residuals.

## V0.22 Sprint 137 Product-Owner Closeout (2026-11-30)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-11-30,
  the Product Owner stated, “This sprint is accepted and can be closed.” The
  Builder implementation and verification are recorded in
  `planning/sprints/0137-v22-generated-typescript-spec-example/builder-evidence.md`
  and its `artifacts/run-01/` directory.
- Accept generated TypeScript graph emission, the additive V0.22 specification
  and example, and focused generated/core parity at the scope recorded in the
  Builder evidence. The checked runtime plan remains internal; public module
  check/transpiler result contracts and explicit AMX export boundaries are
  unchanged. Graph transpilation remains code generation only.
- Preserve the evidence residual that VS Code `get_errors` reports `adjusted`
  as unknown in example 17 although core and generated compile/parity checks
  pass. Invalid/cast output runtime-validation parity and complete TypeScript
  feature coverage were not established; S138 owns integrated acceptance.
- S135's Bun-version/engine, outer Electrobun, and non-Windows residuals and
  S136's six unrelated Extension Host Windows cleanup/path-case failures and
  package/platform residuals remain unchanged.
- Historical V0.20 specification/example files and accepted S133-S136
  evidence remain unchanged. The S123/S127 artifact paths touched by an
  initial unisolated test run were restored/removed under explicit
  authorization; the final focused suite used an isolated S137 artifact root.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this disposition.

## V0.22 Sprint 137 Preparation (2026-11-29)

This preparation snapshot is superseded by the accepted S137 closeout above.

- Architect-prepared planning packet:
  `planning/sprints/0137-v22-generated-typescript-spec-example/`.
- S136 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-29. Its focused
  core/CLI, desktop-worker, Extension Host and isolated VSIX evidence is
  accepted at the recorded scope. Preserve the six unrelated full Extension
  Host Windows cleanup/path-case failures and the unverified outer Electrobun
  app/non-Windows residuals.
- S137 depends on accepted S134/S135 and owns graph emitter support for exact
  `ts` blocks, generated/core parity, `docs/language-spec-v0.22.md`, and
  `examples/17_TypeScript_Blocks.amx`. It remains independent of S136 in the
  master sequence; S136 is now closed.
- At preparation time, the packet did not authorize implementation.
  Historical V0.20 specification and behavior remain unchanged; no release,
  publication, distribution, or platform certification authority follows.
- S136 Builder evidence noted an unrelated final-status modification to
  `src/renderer/diagramBrowserRuntime.ts` that was left untouched. Preserve
  any such user-owned change if it remains present; it is outside S137 scope.

## V0.22 Sprint 136 Product-Owner Closeout (2026-11-29)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On 2026-11-29,
  the Product Owner stated, “This sprint is accepted and can be closed.” The
  Builder implementation and raw verification evidence are recorded in
  `planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/builder-evidence.md`
  and `artifacts/run-01/`.
- Accept shared S135 behavior across core/CLI and desktop worker evaluation,
  including mixed-language values, report outputs, full static preflight,
  source-located diagnostics, and stop-on-runtime-error. No S134/S135 type or
  runtime semantics changed.
- Accept static-only VS Code diagnostics: all `AmxError.diagnostics` entries
  are grouped by file URI; stale multi-file results and shared entry ownership
  are covered; exact `ts` diagnostics do not execute TypeScript. The isolated
  VSIX includes the TypeScript compiler bundle.
- Focused root, desktop-worker, and Extension Host S136 tests pass. The full
  Extension Host suite remains 26 passed / 6 failed due recorded Windows
  path-case and temporary-directory cleanup failures outside S136.
- Residuals: the outer Electrobun app and desktop app typecheck were not run;
  only Windows x64 was exercised; Bun versions below 1.4.4 and non-Windows
  targets remain unverified. S135's root engine declaration remains
  `>=1.0.0`.
- Final worktree status also lists `src/renderer/diagramBrowserRuntime.ts`
  modified, although it was absent from the initial clean status and was left
  untouched by S136. Preserve it for owner review.
- S137 generated-TypeScript/specification/example work and S138 integrated
  V0.22 acceptance remain open. No release, publication, deployment,
  distribution, or platform certification authority follows from this
  disposition.

## V0.22 Sprint 136 Preparation (2026-11-29)

- This section preserves the preparation snapshot; the accepted closeout above
  supersedes its planning-only status.

- Architect-prepared planning packet:
  `planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/`.
- S135 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-29. Its
  synchronous Bun bridge, runtime validation, Windows x64 root CLI and
  desktop-worker evidence are accepted at the recorded scope.
- S136 focuses on shared evaluation behavior across core/CLI and desktop
  preview/render/jobs, plus Node-hosted VS Code diagnostics without extension
  execution. The existing VS Code publisher currently receives an
  `AmxError` that may contain multiple diagnostics but publishes only one;
  S136 plans to surface the complete diagnostic set across affected files.
- Residuals carried forward: S135 did not rebuild the outer Electrobun app,
  verify non-Windows targets, or establish a historical minimum Bun version.
  S136 must record its actual package/host evidence without claiming broader
  certification. S137 owns generated TypeScript/specification/examples;
  S138 owns integrated acceptance and V0.22 closeout.
- Packet preparation is not S136 implementation authorization. No release,
  publication, deployment, distribution, or platform certification authority
  follows.

## V0.22 Sprint 135 Product-Owner Closeout (2026-11-29)

- The Product Owner ACCEPTED/CLOSED S135 WITH RECORDED RESIDUALS on
  2026-11-29. Implementation, verification, raw first failures/retries, and
  package evidence are recorded in
  `planning/sprints/0135-v22-bun-typescript-runtime-bridge/builder-evidence.md`
  and its `artifacts/run-01/` directory.
- The synchronous Bun TypeScript bridge, source-ordered value transfer,
  recursive runtime validation, enum value objects, and runtime failure
  locations are implemented. The `AMX3022` pre-execution rejection is no
  longer used for prepared TS blocks. Root `typescript ^5.9.3` and package
  metadata were preserved.
- Focused runtime tests passed 21/0 on Bun 1.4.4 and 1.4.5; parser/evaluator/
  module regressions passed 235/0; root no-emit typecheck and diff check passed.
  Root CLI smoke passed on both Bun versions. The generated desktop job worker
  bundle included TypeScript and passed a local mixed-language request on
  Windows x64.
- Residuals: Bun 1.4.4 is the oldest locally available tested version, not a
  historically established minimum; root `engines.bun` remains `>=1.0.0` and
  earlier versions are unverified. The outer Electrobun application package
  and non-Windows targets were not built or verified. S136 owns editor
  integration; S137 owns generated TypeScript/specification/examples; S138
  owns integrated V0.22 acceptance and closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S135.

## V0.22 Sprint 134 Product-Owner Closeout (2026-11-29)

- The Product Owner ACCEPTED/CLOSED S134 WITH RECORDED RESIDUALS on
  2026-11-29. Builder implementation and verification are recorded in
  `planning/sprints/0134-v22-mixed-language-type-analysis/builder-evidence.md`;
  raw first failures and retries remain preserved under `artifacts/run-01/`.
- Source-ordered static analysis, TS compiler diagnostics with original source
  locations, supported output mapping/mutability, collision/restriction checks,
  and the pre-S135 no-execution guard are complete. TypeScript `^5.9.3` is a
  root production dependency per the approved sequencing decision.
- Residuals: S135 owns TypeScript execution, runtime value validation, minimum
  Bun API selection, and packaged CLI/desktop worker compatibility. S136 owns
  editor integration; S137 owns generated TypeScript, specification, and
  examples. S138 retains integrated acceptance and V0.22 closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S134.

## V0.22 Sprint 133 Builder Implementation (2026-11-29)

- Builder evidence records the dedicated `typescriptCodeBlock` AST node,
  exact fence matching, raw-body/source-coordinate preservation, and
  source-located unclosed-fence errors as implemented on the authorized
  branch. Focused parser tests passed 70/0 on the final run; root no-emit
  typecheck, editor diagnostics, and diff check passed.
- Preserve parser attempt 1 (69 passed, 1 failed) and both retries in
  `planning/sprints/0133-v22-typescript-fence-and-ast-contract/artifacts/run-01/`.
  The first failure was a test expectation for adjacent nodes; it was corrected
  without changing parser behavior.
- The Product Owner ACCEPTED/CLOSED S133 WITH RECORDED RESIDUALS on
  2026-11-29. The parser/fence scope is accepted; mixed-language analysis and
  runtime behavior were handed to S134/S135. No release or platform authority
  follows.

## V0.21 Sprint 131 Product-Owner Closeout (2026-11-28)

- The Product Owner ACCEPTED/CLOSED S131 WITH RECORDED RESIDUALS on
  2026-11-28. Builder evidence remains the raw-results record.
- The V0.21 release/update contract is documented in `docs/releasing.md`.
  Focused release fixtures passed 65/0 with 256 expectations after the
  separately authorized frozen dependency install; `release:check` and final
  `git diff --check` passed.
- The 4,042-path preservation audit found only the authorized changes to
  `docs/releasing.md` and `tests/release.test.ts`. Existing release outputs,
  release scripts, and S121-S130 evidence remain unchanged.
- Windows x64 is the only S128 native updater-artifact inspection evidence.
  Installed-app update behavior, live-host behavior, public asset availability,
  release assembly/publication, and other native targets remain unverified.
  S132 owns installed-app update acceptance and integrated closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S131.
- S132 planning documentation is prepared in
  `planning/sprints/0132-v21-integrated-acceptance-closeout/`. S131
  closeout remains accepted with residuals. On 2026-11-28 the user instructed
  the Builder to proceed with the suggested Windows x64 validation envelope,
  then clarified that Hutch setup was a one-time install. Baselines were
  confirmed as V0.20 pre-updater
  `c05f608f86c2366358e9533a126464dc11fff416` and accepted S131 V0.21
  `f2bddb1205b2e9213c8fe56ec75112e13e0e1355`. Four detached validation
  worktrees and an isolated `HUTCH_HOME` were created and remain retained.
- Preserve the initial Hutch output that printed
  `hutch: downloading hutch 0.30.0 for windows-x64`, the initial missing-Bun
  prepare failure, and subsequent local-cache retries in S132 Builder evidence.
  The one-time install subsequently appeared under the isolated
  `HUTCH_HOME`; its launcher and engine reported Hutch `0.30.0`. Bun `1.4.4`
  and Electrobun `2.0.7` were staged from local caches; direct-engine prepare
  succeeded. No public GitHub/update-host request was made.
- Windows x64 V0.20, production-config V0.21, loopback V0.21, and loopback
  V0.21.1 packages were built and inspected. Production bundle host isolation,
  loopback bundle host isolation, full-bundle/no-patch output, focused desktop
  updater/apply/RPC/UI checks, root release tests, and `release:check` passed.
  Local available/no-update hosts served only exact manifests and checksum
  sidecars to requests from `127.0.0.1`; no payload was requested. Details,
  raw failures/retries, package hashes, and logs are in S132 `artifacts/run-01/`.
- The Product Owner ACCEPTED/CLOSED S132 AND V0.21.0 WITH RECORDED RESIDUALS
  on 2026-11-28, stating they completed the outstanding verification steps and
  all functionality worked as expected. The Builder's own raw `NOT RUN` rows
  remain unchanged; Product Owner verification was performed separately and
  its raw logs/target inventory were not added to this workspace.
- Preserve residuals: other native targets, public GitHub reachability/assets,
  release assembly/verification, publication, distribution, and platform
  certification are not evidenced or authorized by this disposition. No
  release or publication authority follows from S132.
- S132 also reproduced a `run:app` startup defect in a detached worktree at
  the current commit. The Bun worker attempts to read
  `Resources/app/bun/package.json`, which the Electrobun bundle does not
  contain. On 2026-11-28 the user authorized the fix plan. The primary
  `desktop-app/app-metadata.ts` now statically imports package metadata, with a
  regression test proving the bundled module works without a sibling manifest.
  The root `bun run run:app` chain was rerun in a byte-identical detached
  diagnostic worktree and remained alive after launcher startup; a fixed
  stable package passed artifact inspection. This resolves the startup
  failure, but does not close S132's native installed-app acceptance gates.

## V0.21 Sprint 130 Product-Owner Closeout (2026-11-28)

- The Product Owner ACCEPTED/CLOSED S130 WITH RECORDED RESIDUALS on
  2026-11-28 for the separately authorized update prompt and quit-safe apply
  scope. Builder evidence remains the raw-results record.
- The searchable manual update command, delayed startup-result observation,
  consent-only preparation, accessible offer, persistent ready-state restart,
  typed apply RPC, and preflighted one-shot quit handoff are implemented.
- Focused updater/apply tests, RPC contract, desktop typecheck, configured
  desktop suite, and focused UI workflow passed. Preserve the initial
  typecheck and Playwright failures/retries in S130 `artifacts/run-01/`; later
  passes do not rewrite those raw outcomes.
- The 4,385-path preservation audit found no protected-path differences; the
  final transfer hash index matched all 57 indexed files. S128/S129 evidence
  and generated outputs remain preserved. The detached validation worktree,
  isolated Hutch home, and generated outputs are retained.
- Installed-app update behavior, live-host behavior, native apply/relaunch,
  other platforms, release assembly/publication, and platform certification
  remain unverified or out of scope. S131 owns release documentation/pipeline
  follow-up; S132 owns installed-app update acceptance and integrated closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S130.
- S131 planning documentation is prepared in
  `planning/sprints/0131-v21-release-pipeline-and-documentation/`. S130
  disposition does not authorize S131 execution; separate exact authorization
  is required.

## V0.21 Sprint 129 Product-Owner Closeout (2026-11-27)

- S129 execution was separately authorized against clean baseline
  `c2a3a0da259dec93f413a81a8f999bb11f1e2657` on `feat/create-V0.21.0`, using
  the detached validation worktree recorded in S129 Builder evidence.
- The Bun-main-process updater coordinator, typed RPC contract, and injected
  state-machine tests are complete. Focused updater tests passed 9/0 with 33
  assertions; RPC contract check, desktop typecheck, configured desktop test,
  and `git diff --check` passed.
- Preserve the initial focused updater fixture failure, initial RPC export
  status timing failure, and initial typecheck contract failure with their
  retries in `planning/sprints/0129-v21-main-process-updater-integration/artifacts/run-01/`.
- The Product Owner ACCEPTED/CLOSED S129 WITH RECORDED RESIDUALS on
  2026-11-27 for the authorized main-process integration scope.
- Installed-app update behavior, live-host behavior, other platforms,
  release assembly/publication, and platform certification remain unverified
  or out of scope. S130 retains Help/prompt/consent UI, apply/restart, and
  quit-safe staged-update retry. No release or publication authority follows.
- S130 planning documentation is prepared in
  `planning/sprints/0130-v21-update-prompt-and-quit-safe-apply/`. S129
  disposition satisfies its dependency only; S130 execution requires separate
  exact authorization.

## V0.21 Sprint 128 Product-Owner Closeout (2026-11-27)

- The Product Owner ACCEPTED/CLOSED S128 WITH RECORDED RESIDUALS on
  2026-11-27. The exact Hutch 0.30.0 / Electrobun 2.0.7 pair, stable GitHub
  latest-download host, and explicit full-bundle policy are recorded in the
  S128 compatibility note.
- Native Windows x64 artifact generation and verification passed. The
  publisher basename collision was fixed under a narrow approved amendment;
  the injected duplicate-name test rejects before client/network activity.
- Other native targets, installed-app updater behavior, production release
  assembly/publication, GitHub asset availability, and platform certification
  remain unverified or out of scope. No release was created or published.
- S129 planning documentation is prepared in
  `planning/sprints/0129-v21-main-process-updater-integration/`. S128
  disposition satisfies its dependency only; S129 execution requires separate
  exact authorization.

## V0.20 Sprint 127 Product-Owner Closeout (2026-11-27)

- The Product Owner ACCEPTED/CLOSED S127 WITH RECORDED RESIDUALS on
  2026-11-27. The approved graph-wide Measurement type-identity correction
  strictly compiles and matches the separate AMX oracle for the retained
  imported `averageSpeed` graph and adjacent identity cases.
- S127 changed only `src/transpiler/emit.ts`, internal
  `src/transpiler/index.ts` wiring, `tests/transpiler.test.ts`, and S127
  evidence/artifacts. The public S122 helper contract, checker semantics,
  CLI, desktop, package, docs, and examples are unchanged.
- Preserve the S125 Measurement probe raw FAIL (TS2339/TS2322) and the S126
  Measurement compile raw FAIL (TS2345), including their original artifacts.
  These outcomes remain historical failures; the S127 pass is new evidence.
- Preserve all incomplete G123 rows, G124 cancellation/crash NOT RUN,
  S125 desktop aggregate FAIL, Hutch/native/platform residuals, D122-15, and
  D121-18. S127 does not close the full V0.20 acceptance matrix. S126's
  separate Product Owner disposition remains pending.
- Root `dist` and `src/renderer/diagramBrowserRuntime.ts` were restored
  hash-identically after builds. Desktop outputs and S121-S126 artifacts
  remain untouched. No release, package/version, publication, deployment,
  distribution, or platform certification authority follows.

## V0.20 Sprint 126 Integrated Acceptance (2026-11-27)

- The Product Owner authorized the narrow lifecycle reconciliation and S126
  verification on 2026-11-27. S124 and S125 are ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS as recorded in their Builder evidence; no historical raw evidence
  or artifact is rewritten.
- S126 is verification/closeout only. The approved baseline is clean
  `feat/create-V0.20.0` at
  `08fbfa3592bc815e1a6617d3c003a468bd8da9a0`. Mutating checks use the detached
  worktree `C:\Users\gamez\Programming\openamx-s126-validation-08fbfa3` with
  the existing root `node_modules` junction; the primary worktree's product
  and generated outputs remain untouched.
- S126 verification stopped after the retained Measurement probe reproduced a
  generated type-identity compile failure, TS2345. The Builder recommends
  BLOCKED/OPEN and requests a separately authorized corrective scope and fresh
  acceptance cycle. Product Owner disposition remains pending; no S126 fix was
  made.
- New evidence is confined to
  `planning/sprints/0126-v20-integrated-acceptance-closeout/artifacts/run-01/`.
  Preserve root `dist`, `src/renderer/diagramBrowserRuntime.ts`,
  `desktop-app/dist`, `desktop-app/artifacts`, `desktop-app/test-results`, and
  all S121-S125 artifacts. Do not clean pre-existing paths.
- Authorized command groups are root full suite/typecheck/build/diff check;
  Example 16 AMX/CLI/generated compile-and-oracle plus CLI/desktop graph
  comparison; the retained S125 Measurement probe; documentation and
  preservation audit; and the desktop Vite UI harness on port 4183 only.
  The separate focused-root selection, desktop worker/RPC checks, configured
  and direct desktop typechecks, full desktop suite, and native/platform
  routes were not selected and remain NOT RUN or carried at their prior raw
  status. Vite evidence is harness-only.
- The retry limit is five retries per gate after its first attempt. Stop
  immediately on a confirmed product defect, preserve every first failure and
  retry, and obtain a replan before any cap extension. No source, test,
  helper, CLI, desktop behavior, documentation, or example fix is authorized.
- S126 records raw statuses separately from Builder interpretation, residual
  owners, and Product Owner disposition. The Builder submits a recommendation;
  the separate S126 Product Owner disposition remains pending. No release,
  package/version, publication, deployment, distribution, or platform
  certification authority is granted.

## V0.20 Sprint 123 Product-Owner Closeout (2026-11-26)

- The Product Owner accepted and closed S123 with recorded residuals on
  2026-11-26. The implementation commit and accepted S123 scope remain
  unchanged; the disposition does not turn incomplete G123 rows into PASS.
- The approved run-03 tranche passed the six-file focused suite (267/0,
  1,302 assertions), root typecheck, build, strict generated-fixture compile,
  AMX oracle, `git diff --check`, and `dist`/renderer preservation. The
  generated build was archived; root `dist` and the renderer were restored to
  the run-03 baseline with zero differences.
- Remaining G123 rows, two run-03 compile failures, the accepted
  `S123-RETRY-STOP-01` process `FAIL`, D122-15 enum-default no-parity, and
  D121-18 best-effort/non-crash-atomic rollback remain visible in sprint
  evidence. No S124/S125/release or package/platform authority follows.

## V0.20 Sprint 123 Closeout Replan Authorized (2026-11-26)

- S123 implementation is committed at `257cf3f4d9395b8820a9e4e63e5f2abd310fd481`
  on `feat/create-V0.20.0`; the worktree was clean when inspected. S121
  closeout, S122 acceptance, and D123-01 through D123-13 are recorded.
- The approved S123 retry cap was exceeded while repairing the chart-label
  fixture: the initial line-chart attempt and retries 1 and 2 (record-backed
  column and scatter) failed; retry 3 (scalar-list column) passed. The Builder
  continued beyond the stop condition. This raw S123 process `FAIL` is not
  covered by S122's accepted retry/stop residual.
- The Product Owner accepted `S123-RETRY-STOP-01` as a named process residual
  and approved the closeout-only `run-02` verification plan on 2026-11-26.
  Authorization excludes source/test implementation edits and every expanded
  product, release, CLI, desktop, renderer, or publication scope.
- Preserve the generated-build and baseline artifacts under S123
  `artifacts/run-01/`; root `dist` and renderer were restored hash-identically.
  D121-18 and D122-15 remain unchanged.
- Run-02 closeout verification completed: focused suite 265/0, root typecheck,
  build, strict generated compile, oracle parity and preservation passed; one
  pre-build strict compile failed because root `dist` had been restored before
  the helper subpath was rebuilt and is preserved as a sequencing failure.
  Run-03 was subsequently approved and completed; its scope, results, closeout
  disposition and remaining G123 residuals are recorded above and in the S123
  evidence files.

## V0.20 Sprint 121 Final Feasibility Closeout (2026-11-25)

- The Product Owner separately ACCEPTED/CLOSED WITH RECORDED RESIDUALS the
  S121 final feasibility closeout on 2026-11-25, based on the recorded
  helper-boundary probe and accepted S122 public helper evidence. No raw S121
  results or artifacts were changed.
- D121-18 remains best-effort/non-crash-atomic and belongs to S124/S125.
  D122-15 and the accepted S122 retry/stop-protocol residual remain unchanged.
- At the time of this S121 disposition, S123 remained separately gated. D123
  decisions and an exact implementation plan were subsequently approved on
  2026-11-26; current S123 closeout status is recorded above as replan required.

## V0.20 Sprint 122 Product-Owner Closeout (2026-11-25)

- The product owner authorized exact S122 paths, commands, fixture/oracle,
  isolated build and artifact roots, retry policy, root `dist` preservation,
  and cleanup on 2026-11-25. Baseline was clean on `feat/create-V0.20.0` at
  `70f7e52aca9b82407183ec3ebf9e51fabb54d8da`; Bun 1.4.5, TypeScript 5.9.3,
  Git 2.56.1.windows.1; package version `0.19.0`; lockfile `bun.lock`.
- S121 disposition wording was reconciled only in S121 `acceptance.md` and
  `builder-evidence.md`; all raw S121 probe/test results and artifacts remain
  unchanged. Root `dist/` remains identical at 196 files / 1,661,955 bytes.
- After S122 validation, a user-authored commit `2a8f3b0a25a64c92f06850644f88232fdbaa69d1`
  (parent `70f7e52aca9b82407183ec3ebf9e51fabb54d8da`) recorded the tested
  helper implementation, tests, fixtures, and oracle artifacts. The Builder
  did not create or amend that commit; remaining worktree changes are the
  approved lifecycle/closeout documents.
- S122 implements the approved public helper/type surface, including the
  source-compatible S121 `AMXDiagramView` and structured diagram DTOs.
  Focused tests passed 206/0 with 1,107 assertions; root no-emit typecheck,
  isolated build, strict built-package consumer, AMX oracle, package-boundary
  audit, and `git diff --check` passed.
- The product owner accepted D122-15: helper enum default factories remain
  covered, but no AMX parity claim is required for enum-valued record defaults
  because current AMX cannot express them. Preserve this as a no-parity
  residual; no AMX checker/runtime semantics changed.
- The product owner ACCEPTED/CLOSED S122 WITH RECORDED RESIDUALS on
  2026-11-25. The retry-cap/stop-protocol deviation is also accepted as a
  recorded process residual; raw failure/retry history remains unchanged.
- S121 final feasibility closeout and S123 remain separately gated. D121-18
  multi-file rollback remains best-effort and not crash-atomic. No release,
  package-version, deployment, distribution, installer, registry, or
  certification authority follows this closeout.

## V0.20 Sprint 121 Contract and Feasibility Closeout (2026-11-25)

- Sprint 120 was separately ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
  2026-11-21. Preserve its raw VS Code aggregate 21 pass/8 fail, passing
  V0.19-specific rows, and native/platform `BLOCKED/UNAVAILABLE` status.
- The product owner ACCEPTED/CLOSED WITH RECORDED RESIDUALS Sprint 121 on
  2026-11-25. The approved helper-boundary probe passed against the public
  subpath; focused enum-input validation passed. The full emitter, CLI/desktop,
  rendered reports, native/platform, and graph-publication failure gates were
  not run and remain assigned to later scopes.
- The accepted D121-18 residual remains: multi-file rollback is best-effort
  and not crash-atomic. S122 helper completion and S123 emitter implementation
  each remain independently gated and require separate authorization.
- No release, package/version change, deployment, distribution, or platform
  certification authority follows the S121 disposition.

## V0.18 Sprint 114 Product-Owner Closeout (2026-11-01)

- The product owner ACCEPTED/CLOSED Sprint 114 and V0.18 as complete, WITH
  RECORDED RESIDUALS. S114 raw results remain distinct: original root-focused
  345/1, VS Code 21/7, Vite UI 7/1/1, Hutch no-result, native unavailable, and
  cross-platform not run. The later full primary root suite passed 629/0 with
  4,574 expectations; it does not rewrite the original S114 matrix.
- All three package manifests are 0.18.0. GitHub release-page copy is
  prepared in the S114 artifact outputs; no release was created or published.
  Installer distribution and platform certification remain separately
  unauthorized.

## Post-S114 Root Test Follow-up (2026-11-01)

- The user requested diagnosis of root `bun test` failures after S114 Builder
  submission. The Help-index note is now in HEAD `e29422f`; `bun run build`
  refreshed stale primary `dist` modules; two test-only waits were made
  robust under full-suite load (mapped-data polling 100 to 1000 attempts and
  the expensive report-preparation image case timeout 5s to 15s).
- Focused follow-up checks passed: examples 19/19, numbered guide 2/2, mapped
  data editor 8/8, and report preparation 11/11. Final root `bun test`
  passed 629 tests, 0 failures, and 4,574 expectations across 46 files.
- Preserve the initial failure logs and follow-up retries in the S114
  `artifacts/logs/` directory. The S114 matrix records the original approved
  scope: its root-focused 345/1 result is unchanged and its broader root row
  remains NOT RUN for S114. At the time of this follow-up the separate
  product-owner disposition was pending; it was subsequently recorded
  ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-01.

## V0.18 Sprint 114 Entry Reconciliation (2026-10-31)

- The product owner confirmed S112 ACCEPTED WITH RECORDED RESIDUALS and S113
  ACCEPTED WITH RECORDED RESIDUALS on 2026-10-31. This resolves the lifecycle
  discrepancy recorded during S114 preparation; it does not revise either
  sprint's historical Builder evidence or raw test outcomes.
- Canonical lifecycle records reconciled under explicit user authorization:
  `planning/decisions.md`, `planning/state.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`. S114 entry evidence is recorded in its
  matrix and Builder evidence.
- S112 raw residuals remain: final Vite Playwright attempt 4 passed, 1 failed,
  1 skipped; native WebView2 was skipped and cross-platform checks were not
  run. The separate standalone browser case passed. S113 raw residuals remain:
  root focused suite 70 passed/1 failed, VS Code host 21 passed/7 failed,
  Hutch typecheck produced no result, and desktop Vite-harness UI passed 3/3;
  the Help-index failure, analyzer disagreement, native-unavailable, and
  cross-platform-not-run statuses are not upgraded.
- S114 execution was separately authorized on 2026-10-31 at baseline
  `a4839348d112b11ca20858a9554cbb2b5b03b1b6` in the detached validation
  worktree `C:\Users\gamez\Programming\openamx-s114-validation-a4839348`.
  The broader root suite was excluded; all S114 output remained under the
  approved S114 artifact roots.

## V0.18 Sprint 114 Builder Submission (2026-10-31)

- The approved 11-file root focused selection recorded 345 passed, 1 failed,
  and 2,134 assertions. The failure is the unchanged V0.14 desktop Help-index
  expectation. Root build and no-emit typecheck passed.
- The actual VS Code 1.143.1 Extension Development Host recorded 21 passed,
  7 failed; the nested V0.18 tokenization case passed. Windows path/import and
  EBUSY cleanup failures remain raw.
- Desktop Vite UI recorded 7 passed, 1 failed, 1 skipped. The preview-bridge
  diagnostic failure remains; native WebView2 was skipped. Hutch typecheck
  produced no `vue-tsc` result and the wrapper exited 255.
- Example 08 CLI HTML/PDF/DOCX output and direct browser/static checks passed.
  The actual generated HTML retained three ordered points across lower,
  interior, upper, and repeated frames with no browser errors or network
  requests. Production-composition browser playback matched 1,520 elements.
- Builder recommendation: ACCEPT WITH RECORDED RESIDUALS for the approved
  integrated feature scope. Separate product-owner S114 closeout disposition
  is PENDING. Raw failures, unavailable checks, and excluded broader tests
  remain separately recorded in the complete S114 matrix and artifacts.
- No product/test/spec/example/runtime/editor files changed. No release,
  publication, package/version change, installer, or certification work was
  performed or authorized.

## V0.18 Sprint 112 Builder Submission (2026-10-31)

- Sprint 112 execution was separately authorized on 2026-10-31 against the
  exact approved source, test, generated-output, command, and artifact plan.
  D112-01 through D112-04 are resolved in `planning/decisions.md` and the
  S112 blueprint.
- Version 2 scene serialization now preserves ordered expanded instances,
  source paths, model-local identities, loop bindings, and captured context.
  Version 1 no-control models remain readable; incomplete/unsupported payloads
  fail closed. The 64 cap, `AMXD6004`, `AMXD013`, and D111-02 are unchanged.
- Root focused selection passed 46 tests, 0 failures, and 564 expectations;
  root no-emit typecheck passed. The browser bundle was generated with the
  approved script. The production standalone browser case matched all 1,520
  elements at three times; PDF and DOCX lower-bound regressions passed.
- The measured valid production composition is 16 diagrams, 512 authored
  primitive declarations, 64 generated emissions per diagram, and 1,520
  frame elements. One-host measurements and the S109 synthetic comparison
  are recorded in S112 artifacts without changing resource policy.
- The desktop Vite preview bridge was intermittent in the Playwright harness;
  the final full-file run had 4 passed, 1 failed, and 1 skipped. The generated
  standalone browser case passed separately. Native package evidence was
  skipped because no WebView2 CDP endpoint was supplied; cross-platform
  evidence is unavailable.
- Builder recommendation: ACCEPT WITH RECORDED RESIDUALS for approved scope.
  The separate product-owner disposition was PENDING at submission time and
  was later confirmed as ACCEPTED WITH RECORDED RESIDUALS on 2026-10-31.
  Sprint 113 and release work remained separately gated at submission.

## V0.18 Sprint 111 Builder Closeout (2026-10-31)

- Sprint 111 execution and the exact implementation/test/evidence plan were
  separately approved by the user on 2026-10-31. The baseline was clean on
  `feat/create-v0.18` at `2852c05be8ea0476c889500b66dc5d01cdd74218`.
- Entry decisions are recorded in `planning/decisions.md`: overflow is
  `AMXD6004` at the 65th primitive declaration during model creation;
  D111-01 rejects iterator/time-name collisions with `AMXD6001`; D111-02 is
  accepted as an unbounded-work residual with no boundedness claim; D111-03
  keeps control-bearing serialization fail-closed until S112.
- The approved runtime expansion, frame-binding, cap, collision-check, and
  serialization gate work is complete. Focused verification passed 131 tests
  with 0 failures and 687 expectations; root no-emit typecheck and
  `git diff --check` passed.
- Builder recommendation: ACCEPT for the approved S111 scope, with D111-02
  retained as an explicit unbounded-work residual. The one-host probe does
  not establish bounded evaluation or peak-memory behavior.
- The Lead Developer/product owner separately ACCEPTED/CLOSED Sprint 111
  WITH RECORDED RESIDUALS on 2026-10-31. D111-02 remains an explicit
  unbounded-work residual; no bounded-evaluation claim is made. S112 browser
  playback/export parity, generated artifacts, release, publication, version
  changes, and certification remain unauthorized.

## V0.18 Sprint 110 Builder Submission (2026-10-31)

- Sprint 110 implementation was separately authorized at
  `c0fbb9f3d0f8d25de12037c6b5fa9dcd77b5f1e1`, with the exact source/test/
  evidence plan and a narrow direct-consumer amendment approved before those
  additional edits.
- Recursive diagram AST, parsing, static checking, formatting, authored
  element accounting, direct consumer compatibility, and the fail-closed
  runtime staging boundary are implemented. The focused five-file selection
  passed 141 tests with 0 failures; root and extension no-emit typechecks and
  `git diff --check` passed.
- Builder recommendation: ACCEPT for S110 scope. The user separately
  ACCEPTED/CLOSED Sprint 110 on 2026-10-31. At S110 closeout, Sprint 111 was
  not authorized and its overflow diagnostic was unallocated. S111 has since
  been separately authorized; its disposition and evidence are recorded
  above. S112 and release-related work remain separate gates.

## V0.16 Sprint 099 Builder Closeout (2026-10-24)

- Sprint 099 execution was separately authorized with the exact
  shared/editor/parser-anchor, VS Code grammar/host-test, desktop UI-test, and
  evidence paths approved before edits.
- Final focused verification passed: shared parser/formatter/editor suites
  109/109 with 615 assertions; root TypeScript and desktop typecheck passed;
  VS Code Extension Development Host passed 26/26 on installed VS Code
  1.143.1, including actual TextMate tokenization; focused desktop Playwright
  passed 1/1; `git diff --check` was clean.
- The default VS Code runner's 1.85.0 pin, Linux Playwright fallback build,
  and stale VS Code editor diagnostics remain recorded in Sprint 099 evidence.
- User separately ACCEPTED/CLOSED Sprint 099 with recorded residuals on
  2026-10-24. Sprint 100/101, integrated V0.16 acceptance, release,
  publication, version changes, and platform certification remain separate
  gates and are not authorized.

## V0.16 Sprint 098 Builder Closeout (2026-10-24)

- Sprint 098 execution and the initial checker/test/evidence file plan were
  separately authorized before implementation. After the module regression
  exposed a parser boundary defect, the user separately approved the exact
  parser source/test follow-up before those edits.
- The approved checker work registers and emits static
  `AMXF4001: Missing return value from function`, validates every explicit
  statement-body return, and tracks reachable fallthrough while preserving
  expression-body and expression-local return behavior. Runtime `AMXF4002`
  remains distinct and unchanged.
- The parser follow-up fixes function-end detection when a complete one-line
  expression body is followed by a record constructor. Its regression and the
  module integration case pass. No parser/runtime behavior beyond this
  separately approved boundary fix was changed.
- Final focused checker/type-check/evaluator/parser gate passed 193 tests,
  0 failures. Parser plus module suites passed 100 tests, 0 failures.
  `bunx tsc --noEmit`, changed-file diagnostics, and `git diff --check` passed.
- User separately ACCEPTED/CLOSED Sprint 098 on 2026-10-24. Sprint 099-101,
  V0.16 integrated acceptance, release, publication, version changes, and
  platform certification remain separate gates and are not authorized.

## V0.14 Sprint 089 Builder Execution (2026-10-16)

- The user separately authorized Sprint 089 execution and approved the exact
  verification/file/output plan on 2026-10-16, before any integrated
  workflow or evidence edit.
- The starting environment was Windows_NT / PowerShell 5.1.26100.9711 on
  `feat/create-v0.14`, with a clean worktree; Bun 1.4.2, Node.js v24.13.1,
  and Git 2.56.0.windows.2. The exact repository path and preservation
  snapshot plan are recorded in Sprint 089 `builder-evidence.md`.
- Sprint 084-088 remain accepted baselines. Sprint 089 verification is
  complete: focused root selection 66/0 with 875 expectations, core build
  and three example CLI runs passed, and the full root suite recorded 534/1
  across 535 tests after one release-packaging test timed out at 5 seconds.
  VS Code host aggregate was 17/8; desktop typecheck/web build passed, RPC
  contract failed, and desktop Vite-harness UI retry passed 3/0. Direct
  native/package acceptance is BLOCKED/UNAVAILABLE.
- The full suite left the untracked root artifact
  `openamx-output-test-1792123310870-lr0lt7n6mz/.keep`. The user approved
  preserving this exact path unchanged and continuing the already-approved
  host workflows; no cleanup or full-suite retry is authorized.
- The desktop UI retry passed 3/3 through the Vite harness but its approved
  `--output` path resolved outside the repository at
  `C:\Users\gamez\Programming\planning\sprints\0089-v14-integrated-acceptance-closeout\artifacts\desktop-ui\`.
  The user approved preserving those external originals and copying the
  exact four Playwright outputs to the Sprint 089 artifact directory. The
  historical `desktop-app/test-results/` files were not overwritten.
- Builder recommendation: BLOCKED/OPEN due the full-suite, VS Code aggregate,
  desktop RPC, and native acceptance residuals. The separate V0.14
  Lead Developer/product-owner separately ACCEPTED/CLOSED Sprint 089 on
  2026-10-16 with named residual owners recorded in Sprint 089 evidence.
  The raw failures and native BLOCKED/UNAVAILABLE status remain unchanged;
  no release authority follows.
- After that disposition, the user reported a Windows `git worktree add`
  filename-too-long failure during `bun run release:desktop` at `b874fe7`.
  The three formerly tracked Sprint 089 screenshots were renamed in the
  worktree to short `artifacts/ui/` paths; their hashes are unchanged, and
  the future UI output instruction uses the correct one-parent path. The
  external screenshot originals were preserved. The reported release
  staging directory was absent on read-only inspection; this follow-up did
  not clean it. These path changes must be committed before a release
  worktree can see them; the release command was not rerun.
- No product, test, fixture, dependency, package, release, or version logic
  was changed. Builder recommendation remains BLOCKED/OPEN; the separate
  V0.14 disposition is ACCEPTED/CLOSED with residuals. Release/publication/
  version/platform certification authority is not granted.

## V0.14 Sprint 088 Builder Execution (2026-10-16)

- The user separately authorized Sprint 088 and approved the exact
  file-by-file implementation/evidence plan on 2026-10-16 before any
  implementation edits. The starting worktree was clean on
  `feat/create-v0.14`.
- The approved source, test, documentation, example, evidence, lifecycle,
  and generated-output scope is recorded in
  `planning/sprints/0088-v14-editor-examples-documentation/builder-evidence.md`.
- Work is limited to existing shared editor authoring services, VS Code
  grammar/host tests, desktop Help/UI tests, the additive specification,
  three examples, related tests, and the listed evidence/lifecycle files.
  Parser, AST, type-checker, evaluator, standard-library, diagnostics, and
  runtime behavior are excluded.
- The desktop Playwright configuration uses the Vite workflow harness; no
  native desktop CDP/launch path was supplied. Harness evidence must be
  labeled accurately, and native-host verification must not be inferred.
- Implementation and focused verification are complete: the approved root
  suite passed 66 tests/0 failures with 875 expectations across five files;
  the core build, desktop typecheck/web build, desktop UI/Help harness tests
  (3/0), and `git diff --check` passed. All three examples ran directly
  through the built CLI.
- The V0.14-specific VS Code host tests passed. The full Extension
  Development Host suite retained Windows cleanup/path failures (17 passed,
  8 failed on the final retry); see the Sprint 088 evidence for first
  attempts and baseline comparison.
- Builder recommendation: ACCEPT. The user separately ACCEPTED and CLOSED
  Sprint 088 on 2026-10-16 after reporting local build/deployment testing of
  the VS Code Extension and desktop app. The former E-02 FAIL and E-14
  BLOCKED/UNAVAILABLE dispositions are closed as PASS; their earlier
  automated/harness results remain recorded as historical evidence.
  Sprint 089 integrated acceptance, V0.14 closeout, release, publication,
  version changes, and platform certification remain separate.

## V0.14 Sprint 087 Builder Execution (2026-10-16)

- The user separately authorized Sprint 087 and approved the exact
  file-by-file implementation/evidence plan on 2026-10-16 before production
  source or test edits. The starting worktree was clean on `feat/create-v0.14`.
- Approved production files are `src/runtime/standardLibrary.ts`,
  `src/runtime/evaluateExpression.ts`, and
  `src/typechecker/checkDocument.ts`; focused tests are limited to the new
  `tests/v14TextFormatting.test.ts`. Existing math, evaluator, formatter,
  Measurement, and dimensions tests are approved as compatibility runs only.
- The approved scope includes verification of the existing Sprint 084
  direct-call amendments in `grammar-examples.md`, `diagnostic-matrix.md`,
  and `builder-evidence.md`; those artifacts currently match the approved
  source/ranges. The core build may regenerate
  `src/renderer/diagramBrowserRuntime.ts`, which is approved only as an
  inspected generated output.
- Approved evidence/lifecycle files are the Sprint 087 `builder-evidence.md`,
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
  `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. Any other
  source, test, generated, documentation, editor, example, package, or
  release file requires a separate scope amendment before editing.
- Implementation and focused verification are complete: 141 tests passed,
  0 failed, with 1,024 expectations across six files; the core build and
  `git diff --check` passed. The approved generated browser runtime was
  inspected and retained.
- The Builder recommended ACCEPT, and the user separately ACCEPTED Sprint
  087 on 2026-10-16. The full root suite remains assigned to Sprint 089.
  Sprint 088 and all release/publication/version/certification authority
  remain separate.

## V0.14 Sprint 086 Builder Execution (2026-10-16)

- The user separately authorized Sprint 086 and approved the exact
  file-by-file implementation/evidence plan on 2026-10-16 before source or
  test edits. The starting worktree was clean on `feat/create-v0.14`.
- Approved production files are `src/runtime/standardLibrary.ts`,
  `src/runtime/evaluateExpression.ts`, and
  `src/typechecker/checkDocument.ts`; focused tests are limited to the new
  `tests/v14MathLibrary.test.ts`. The core build may regenerate
  `src/renderer/diagramBrowserRuntime.ts`, which is approved only as an
  inspected generated output.
- Approved evidence/lifecycle files are the Sprint 086 `builder-evidence.md`,
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
  `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. No other
  source, test, generated, documentation, editor, example, package, or
  release file is approved; an additional necessary file requires a separate
  scope amendment before editing it.
- A compatibility conflict in `MATH-NONFINITE-INPUT-01` was resolved by the
  user's separate 2026-10-16 product decision: preserve existing finite
  Number-binding behavior and amend the fixture to call `sin(1 / 0)`
  directly. The user approved adding only Sprint 084
  `grammar-examples.md`, `diagnostic-matrix.md`, and `builder-evidence.md`
  to the file plan to update the fixture/range and record that decision;
  the amended call range is line 5, columns 14–24.
- The user approved a contract amendment preserving finite Number bindings:
  `MATH-NONFINITE-INPUT-01` now evaluates `sin(1 / 0)` directly, retaining
  its fixture ID and `AMXSL001` expectation. The amendment and source span
  are recorded in the Sprint 084 grammar, diagnostic matrix, and evidence.
- The focused direct Bun run passed 123 tests with 0 failures across five
  files; `bun run build` and `git diff --check` passed. The generated
  `src/renderer/diagramBrowserRuntime.ts` was inspected and retained. The
  full root suite remains assigned to Sprint 089.
- Sprint 086 implementation/evidence is complete; the Builder recommended
  ACCEPT and the user separately ACCEPTED Sprint 086 on 2026-10-16. The full
  root suite remains assigned to Sprint 089. Sprint 087 and all release,
  publication, version-change, and platform-certification authority remain
  separate.

## V0.14 Sprint 085 Builder Execution (2026-10-16)

- The user explicitly authorized Sprint 085 execution and approved the exact
  file-by-file implementation/evidence plan before any source or test edits.
- The approved implementation scope is `src/ast/types.ts`,
  `src/parser/parseExpression.ts`, `src/typechecker/checkDocument.ts`, and
  `src/runtime/evaluateExpression.ts`, amended with
  `src/runtime/environment.ts` after explicit approval. Focused tests are
  limited to the new `tests/isTypeChecking.test.ts`. The full file list,
  exclusions, amendments, and verification target are recorded in the Sprint
  085 `builder-evidence.md`.
- Source inspection showed that enum targets need an `is`-specific resolution
  path, the runtime environment already exposes local/imported record, enum,
  and dimension metadata, and omitted optional nullable record fields are
  materialized as null. These findings were recorded in the approved plan;
  existing annotation and record-object behavior will be preserved.
- A further approved amendment copied enum metadata into function call frames.
  The core build generated `src/renderer/diagramBrowserRuntime.ts`; the user
  separately approved retaining that bundle after the build.
- Implementation is complete. The focused Bun run passed 241 tests across
  eight files, `bun run build` passed, and `git diff --check` passed. Exact
  results and the initial failure/retry are recorded in the Sprint 085
  `builder-evidence.md`.
- Builder recommendation: ACCEPT. The user separately recorded the Sprint
  085 Lead Developer/product-owner disposition as ACCEPT on 2026-10-16.
  Sprint 086 and all release, publication, version, and platform-certification
  authority remain separate.

## V0.14 Sprint 084 Builder Execution (2026-10-15)

- The user explicitly authorized Sprint 084 execution and approved the
  file-by-file planning-artifact/evidence plan on 2026-10-15. The starting
  worktree was clean on `feat/create-v0.14`.
- Builder work is limited to `grammar-examples.md`, `diagnostic-matrix.md`,
  `requirement-test-matrix.md`, `builder-evidence.md`, and the Sprint 084
  entries in this ledger, `decisions.md`, and `questions.md`. Production
  source, tests, user-facing specifications, examples outside the planning
  pack, version/release files, and `STATUS.json` are not in scope.
- The master-plan requirements and V0.9 Measurement compatibility rules
  remain authoritative. The user separately approved the detailed `is`, math,
  Measurement, text, formatter, and diagnostic decisions on 2026-10-15;
  exact selected behavior/messages are recorded in the Sprint 084 artifacts.
- Added 44 complete fixture envelopes and traced all 44 matrix IDs with no
  missing or untraced source. Thirty-eight diagnostic source spans (including
  UTF-16/non-BMP and LF/CRLF variants) matched; two existing focused editor/
  parser location tests passed. `AMXSL001`–`AMXSL006` collision search found
  no prior use in source, tests, editor apps, docs, or examples.
- V0.14 runtime/build/feature tests are NOT RUN, intentionally. The user
  ACCEPTED the separate Sprint 084 contract disposition on 2026-10-15.
  Sprint 085 is READY FOR SEPARATE EXECUTION AUTHORIZATION; it is not
  authorized to start. No implementation, release, publication,
  package/version change, or platform certification is claimed.

## V0.13 Sprint 083 Architect Preparation (2026-10-13)

- Prepared Sprint 083 integrated acceptance/closeout requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0083-v13-integrated-acceptance-closeout/`.
- Sprint 082 is reported implemented with focused root checks/build, V0.13-specific VS Code/desktop editor checks, specification/help, and example HTML/PDF/DOCX artifacts. Its aggregate VS Code run retained seven Windows path/cleanup failures; desktop RPC retained the sandbox-occurrence mismatch; the full root suite was not run; native packaged preview of the two examples was unavailable.
- Sprint 081 Builder evidence includes actual CLI PDF/DOCX artifacts, focused checks, desktop export tests, and atomic invalid-frame checks. PDF tagging/accessibility, formal accessibility, platform qualification, and full-suite checks remain unproven.
- Sprint 080 packaged WebView2 evidence and resource measurements cover the tested workload only; minimum-host/cross-platform, screen-reader and exhaustive evaluator coverage remain residuals. Sprint 079 broader evaluator parity/performance is likewise not exhaustive.
- Sprint 083 is verification and closeout only. Its execution requires separate explicit authorization and approval of the concrete file-by-file verification/evidence plan. No V0.13 milestone acceptance, release, or publication is recorded by this preparation.

## V0.13 Sprint 083 Builder Execution (2026-10-13)

- The Lead Developer explicitly authorized execution and approved the concrete file-by-file verification/evidence plan before evidence or ledger edits. Production source, tests, examples, specifications, sandbox policy, and package versions were not changed.
- Root build passed. The combined focused core/editor/renderer/export/example run passed **312 tests, 0 failures, 1,890 expectations across 17 files**. The full root suite passed **502 tests, 0 failures, 3,111 expectations across 40 files**.
- Both examples passed shared editor analysis, CLI run, HTML render, PDF export, and DOCX export. The generated HTMLs were directly opened from local files and scrubbed; PDF text/page order and the crank figure page were inspected; DOCX OOXML/alt metadata and embedded PNGs were inspected. Battery PDF figure-page visual inspection and actual Word page-flow inspection remain BLOCKED/UNAVAILABLE.
- VS Code Development Host 1.85.0: **17 passed / 7 failed**, matching the Sprint 082 Windows residual family (five EBUSY temporary-directory cleanup failures and two drive-letter case assertions); both V0.13-specific host tests passed. Desktop typecheck, `build:web`, and local stable package build passed. Desktop RPC failed at the inherited `rpc-contract-check.ts:152` sandbox-occurrence assertion (`2` expected, `1` actual).
- Focused desktop Playwright/Vite UI retry passed **9 tests / 1 native-package skip** after the configured Unix Vite launcher failed on Windows and the same harness was started through Bun (HTTP 200). The 17/544 resource measurements are standalone/headless Chromium evidence, not native-package qualification.
- Native packaged preview/UAT remains BLOCKED/UNAVAILABLE because `OPENAMX_NATIVE_CDP_URL` was not set. PDF tagging/accessibility, Word-rendered DOCX page flow, screen-reader review, minimum-host/cross-platform qualification, and exhaustive AMX AST/value coverage remain unverified.
- Existing build/test outputs and the three Sprint 080 screenshots overwritten by the focused UI test were restored and hash-verified. The root generated browser-runtime file retained its original hash. One preservation gap remains: the pre-build state of ignored `desktop-app\build\stable-win-x64` was not captured before the local package build; the current seven-file output was preserved after the build. This is recorded for Lead Developer review, not represented as a release artifact.
- Full commands, fixture/surface matrix, hashes, screenshots, retries, owners, and statuses are in [Sprint 083 Builder evidence](sprints/0083-v13-integrated-acceptance-closeout/builder-evidence.md). Builder recommendation was **BLOCKED / OPEN**. **Lead Developer disposition (user selection, 2026-10-13): V0.13 ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** Individual failures and BLOCKED/UNAVAILABLE/NOT RUN statuses remain unchanged; no release, publication, package release, version change, or platform certification is claimed.

## V0.13 Sprint 082 Builder Execution (2026-10-13)

- The Lead Developer explicitly authorized execution and approved the concrete
  file-by-file plan, including a collapsible outline inside the existing
  desktop CodeMirror editor.
- A narrow test-plan amendment was approved to add the existing desktop Vite
  harness `mockRpc.ts` format response so the visible Format button can be
  tested without changing production RPC behavior.
- Preparation began on clean branch `feat/create-v0.13`; no pre-existing
  worktree changes or artifacts were present. Execution is now in progress.
- Implemented the shared diagram editor facts, VS Code grammar/navigation,
  desktop CodeMirror outline, searchable Help, V0.13 specification, and both
  approved runnable examples. No parser/runtime/model/renderer/security
  behavior or release files changed.
- Root focused tests passed: 66 tests, 0 failures, 679 expectations across 5
  files; `bun run build` passed. The V0.13 Development Host/desktop editor
  UI checks pass. The full VS Code suite retains 7 Windows path/cleanup
  failures; the full desktop RPC script retains its inherited sandbox-count
  mismatch. See Sprint 082 `builder-evidence.md`.
- Both examples passed analysis and CLI run/render/PDF/DOCX. HTML, PDF, DOCX,
  Word-rendered pages, embedded DOCX PNG/alt metadata, and initial frames were
  inspected and retained under Sprint 082 `artifacts/`.
- The native packaged desktop preview was unavailable because no
  `OPENAMX_NATIVE_CDP_URL` endpoint was configured. Screen-reader review,
  PDF/UA, minimum-host/cross-platform qualification, and the full root suite
  remain NOT RUN or unsupported as documented.
- Sprint 082 evidence is recorded, but V0.13 integrated acceptance, release,
  publication, platform certification, and Sprint 083 closeout are not
  claimed.

## V0.13 Sprint 082 Architect Preparation (2026-10-13)

- Prepared Sprint 082 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0082-v13-editor-examples-documentation/`.
- Sprint 079-081 Builder evidence reports implementation in each sprint's scope. Sprint 081's focused root suites/build and desktop export checks passed; actual PDF/DOCX artifacts were inspected, and invalid lower-bound exports preserved existing destinations. The inspected PDF has no tagged structure tree or `/Alt`; formal accessibility remains unclaimed.
- Sprint 082 integrates shared editor services with VS Code and desktop authoring surfaces, publishes the V0.13 language specification/help, and adds the two approved runnable examples validated through HTML/PDF/DOCX paths.
- Existing Sprint 079-081 residuals (broader evaluator parity/performance, full test/RPC failures or omissions, screen-reader/PDF accessibility, minimum-host/cross-platform qualification) remain visible and are not inferred as passes.
- Sprint 082 production work has not begun under this preparation and requires separate explicit execution authorization and approval of the concrete file-by-file plan.

## V0.13 Sprint 081 Builder Execution (2026-10-13)

- Implemented static diagram integration in the production PDF and DOCX adapters under the approved file plan. Both adapters merge ordered `PreparedReport.diagrams` at `beforeItemIndex`/`order` and evaluate the same frame at `model.timeline.from`; PDF uses inline SVG and DOCX embeds PNG rasterized from that SVG with visible title/description and image alt metadata.
- Root focused command `bun test tests\reportSequence.test.ts tests\reportPreparation.test.ts tests\reportPdf.test.ts tests\reportDocx.test.ts tests\reportPresentation.test.ts tests\pdfCli.test.ts tests\docxCli.test.ts` passed: 45 tests, 0 failed, 495 expectations across 7 files. `bun run build` passed.
- Desktop focused command `bun test src\bun\desktopPdfExport.test.ts src\bun\desktopDocxExport.test.ts` from `desktop-app` passed: 3 tests, 0 failed, 29 expectations. `bun run typecheck` and `bun run build:web` passed; the Vite >500 kB chunk advisory remained non-failing.
- Production CLI exports generated the Sprint 081 fixture artifacts. PDF.js reported 5 PDF pages; Microsoft Word Print Layout reported 2 DOCX pages. Visual captures and artifact-level text/order/dimension/alt metadata inspection are recorded in `planning/sprints/0081-v13-static-pdf-docx-diagrams/builder-evidence.md`.
- CLI invalid-lower-bound tests returned AMXD008 for both formats and preserved existing destinations byte-for-byte with no temporary files. Destination validation/atomic writers and offline resource restrictions were not weakened.
- PDF.js inspection of the actual PDF found no `/StructTreeRoot` or `/Alt`; `getStructTree()` returned null. Diagram title/description are visible and searchable as ordered text and the source SVG includes title/description metadata. No PDF/UA or screen-reader claim is made.
- The DOCX was directly inspected in Word Print Layout. Automated Word PDF export did not produce a separate PDF; the direct Word screenshot satisfies the visual inspection path. Formal accessibility review, full root suite, full desktop RPC contract, platform qualification, and end-to-end V0.13 acceptance/release remain unperformed. See Sprint 081 `builder-evidence.md` for commands, artifacts, and residuals.

## V0.13 Sprint 081 Architect Preparation (2026-10-13)

- Prepared Sprint 081 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0081-v13-static-pdf-docx-diagrams/`.
- Sprint 079 supplies the shared immutable model and ordered `PreparedReport.diagrams`; its Builder evidence reports focused tests and build passing but retains broader AMX parity/performance residuals.
- Sprint 080 Builder evidence reports standalone HTML and actual packaged WebView2 preview implementation, resource measurements within approved bounds for the tested 17/544-emission case, and passing focused checks/package build. The desktop RPC contract script retains a pre-existing sandbox-occurrence assertion mismatch; screen-reader and minimum-host/cross-platform reviews remain unavailable/untested.
- Sprint 081 is limited to static PDF/DOCX rendering at the interval lower bound using approved inline SVG and embedded PNG representations. It does not inherit interactive HTML/desktop evidence as export acceptance.
- Sprint 081 production work has not begun under this preparation and still requires separate explicit execution authorization and an approved file-by-file plan.

## V0.13 Sprint 080 Builder Execution (2026-10-13)

- The Lead Developer approved the concrete Sprint 080 file plan and explicitly authorized execution. A separate amendment approved the root Bun-built browser runtime asset rather than Vite/esbuild, and a resource disposition approved fail-fast rejection above 1 MiB through the existing desktop job error path.
- Implemented standalone HTML and the desktop preview with the shared immutable diagram model, the bundled application-owned AMX evaluator, gzip/base64 inert context data, SVG-in-DOM, independent playback controls, and token-bound per-diagram errors. No grammar, evaluator semantics, authored caps, desktop sandbox policy, or chart/PDF/DOCX behavior was changed.
- The repeated-emission workload (17 diagrams/544 elements from one authored declaration with 32 elements) passed in the stable packaged WebView2 preview: 185,065 UTF-8 HTML bytes, 1,149 combined page/iframe DOM nodes, 2.5 ms p95 synchronous multi-diagram frame work, and 2,577,456 incremental JS heap bytes. A separate headless Chromium run also passed its measured thresholds.
- Root focused diagram/renderer tests passed (43 tests, 382 expectations); desktop worker tests passed (7 tests, 39 expectations); desktop typecheck, web build, and stable package build passed. Focused Playwright security/freshness/diagram tests passed. The actual stable package payload was run in WebView2 and exercised through its packaged worker. The desktop RPC contract script still has a pre-existing sandbox-occurrence assertion mismatch on this worktree.
- Evidence, screenshots, retries, limitations, and exact outcomes are in `planning/sprints/0080-v13-interactive-html-desktop-preview/builder-evidence.md`. Manual screen-reader review, minimum-host/cross-platform qualification, and exhaustive existing-AMX evaluator parity remain unavailable/untested. Sprint 080 completion does not accept or release V0.13 end to end.

## V0.13 Sprint 080 Architect Preparation (2026-10-13)

- Prepared Sprint 080 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0080-v13-interactive-html-desktop-preview/`.
- Sprint 079 Builder evidence reports the language/model increment implemented; focused verification passed (206 tests, 922 expectations across five files) and the root build passed. Broader AMX AST/value combinations, high-rate performance, and rendering/platform integration remain residuals; no full root suite or final Lead Developer closeout is claimed in that evidence.
- Sprint 080 integrates standalone HTML and actual desktop preview using the shared diagram model. It must preserve the approved controls/diagnostics/security contract and measure the accepted resource limits.
- Sprint 079's authored-declaration caps do not bound the number of runtime model instances emitted by nested loop/conditional execution. This is recorded as a resource-policy question for Sprint 080; no truncation or new cap is authorized by this preparation.
- At preparation time Sprint 080 production work had not begun. The Lead Developer subsequently approved the file-by-file plan and explicitly authorized execution, as recorded in the Builder Execution section above.

## V0.13 Sprint 079 Architect Preparation (2026-10-13)

- Prepared Sprint 079 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0079-v13-diagram-language-shared-scene-model/`.
- Sprint 078 is recorded GO/CLOSED with implementation residuals. Its approved grammar, AMXD001-AMXD011 and AMX3001/AMX3002 mappings, source-location/formatter conventions, fixtures, and resource bounds are the Sprint 079 contract.
- Sprint 079 covers core AST/parser/type checking/runtime/formatter and the immutable shared diagram model only. HTML/desktop playback, PDF/DOCX integration, and editor/documentation work remain assigned to Sprints 080-082.
- Production implementation has not begun under this preparation. Sprint 079 still requires separate explicit execution authorization and approval of the concrete file-by-file plan.
- The diagnostic identity/message for exceeding the approved 16-diagram/512-element limits is unallocated and recorded as an implementation entry item; no code or message is inferred.

## V0.13 Sprint 079 Builder Authorization (2026-10-13)

- The Lead Developer explicitly authorized Sprint 079 execution and approved the concrete file-by-file plan before source or test edits. A narrow amendment was approved to include the canvas-height diagnostic AMXD014 in the same approved files.
- Resource limits remain 16 diagrams and 512 semantic primitive elements total per report. The Lead Developer allocated AMXD012 `A single report can have up to 16 diagrams maximum.`, AMXD013 `A single report can have up to 512 elements maximum.`, and AMXD014 `Canvas height is invalid`.
- Scope remains the core AST, parser, type checker, runtime/shared immutable model, formatter, focused tests, approved diagnostic-matrix additions, planning ledgers, and Builder evidence. Rendering surfaces, editors, exports, examples/specification, release/versioning, and certification remain excluded.

## V0.13 Sprint 079 Builder Execution (2026-10-13)

- Implemented the approved diagram AST, parser, type checker, immutable shared scene model, arbitrary-time runtime evaluation, source-located failures, canonical formatter, and imported-module emission aggregation. Added complete fixture-driven coverage for D-CRANK-01, D-BATTERY-01, D-NEG-01–24, limits, source ranges, typed context, nested execution, immutability, formatting, and module aggregation.
- Lead Developer allocations AMXD012–AMXD015 and the D-NEG-18 source correction to `10:15` are recorded in the Sprint 078 diagnostic matrix and decisions ledger. Empty diagrams follow the approved EBNF. Nested `if`/`for` diagrams emit per execution; structural limits count authored declarations only.
- Focused verification: 206 tests passed, 0 failed, 922 expectations across 5 files. Root `bun run build` passed. A `functions.runTests` invocation timed out without returning; direct Bun execution completed successfully. No full root suite or renderer/platform integration was run.
- Residual: broader AMX AST/value combinations and high-rate/performance limits remain unexhausted. Authored-declaration caps do not bound repeated emitted model instances; this is the Lead Developer-approved behavior and must remain visible to later surface integrations.
- Sprint 079 delivers the language/model increment only. HTML/desktop, PDF/DOCX, editor, native UAT, publication, release, and platform certification remain unaccepted/out of scope.

## V0.13 Sprint 078 Architect Preparation (2026-10-11)

- Prepared the Sprint 078 contract/feasibility-gate pack in `planning/sprints/0078-v13-diagram-contract-feasibility-gate/`: requirements, blueprint, acceptance criteria, and Builder handoff.
- The pack requires stable valid/invalid diagram fixtures, a source-located diagnostic matrix, requirement-to-test traceability, and an evidence report covering the shared model through HTML, actual desktop preview, PDF, and DOCX.
- Sprint 078 is contract and isolated feasibility work only. Production implementation, feature documentation/examples, release, and publication remain out of scope; execution still requires explicit authorization and approval of the concrete file plan.
- Current documented AMX standard functions do not include trigonometric functions. The crank-slider feasibility probe must establish whether its required formula can be expressed within existing AMX semantics; otherwise it must request a product decision rather than add functions or reduce the example scope.
- No Sprint 078 execution, probe, production change, or feasibility result is claimed by this preparation entry.

## V0.13 Sprint 078 Builder Execution (2026-10-11)

- The Lead Developer explicitly authorized Sprint 078 and approved the concrete contract, ledger, probe-source, and artifact paths before any file changes. The work remained limited to those paths; production parser, runtime, formatter, renderers, editors, desktop behavior, dependencies, and manifests were not changed.
- Added candidate grammar/examples for 23 stable invalid fixture IDs and the two exact valid probe documents; added a source-positioned diagnostic matrix with all diagram-specific identities/messages explicitly UNALLOCATED, plus a requirement/evidence map and detailed feasibility report.
- The isolated candidate model exercised the existing Number/String expression interpreter, pure AMX functions, and direct arbitrary-time geometry/label evaluation. A statically bundled application-owned interpreter with serialized AST/data (not compiled authored expressions or authored JavaScript) matched the host evaluator on the tested Number subset; complete existing-value/function semantics remain unproved, especially runtime measurement capture/JSON transport.
- Both examples render through the same typed probe model to standalone offline HTML, the `App.vue` live-preview iframe inside the Sprint 042 Vite workflow harness, PDF SVG and static DOCX PNGs. Standalone Chromium, sandbox preview, PDF.js and Word-visible output were inspected. This is candidate adapter evidence, not production pipeline acceptance; actual native Electrobun package/host remains unverified.
- Evidence includes explicit initial and later invalid-frame failures, output bytes, render/update timings, HTML/DOM/resource sweeps, preview heap deltas, screenshots and Word/PDF visible artifacts in `planning/sprints/0078-v13-diagram-contract-feasibility-gate/probe/artifacts/`.
- Two required-example meanings remain unresolved: the crank traces a complete circle with non-uniform angular velocity; the battery example's current magnitude is constant while its direction arrow moves. The safe browser evaluator is proven only for the Number-based cases; source-span ends, grammar/formatter, diagnostics, full value transport, DOCX accessibility disposition and native preview error channel remain open.
- The initial Builder recommendation was **BLOCKED / NO-GO for Sprint 079 readiness** while decisions and evidence were pending. **Superseded by the Sprint 078 closeout below:** the Lead Developer disposition is GO for Sprint 079 readiness, with implementation residuals. No release, publication, versioning, or platform-certification operation was performed. No production build/full test suite was claimed.

## V0.13 Sprint 078 Lead Developer Clarification (2026-10-12)

- The Lead Developer accepted both required example interpretations: the crank-slider's non-uniform angular progress is correct for its authored equations, and the constant 0.6 A battery example's moving current-direction arrow meets scope. No trigonometric standard-library change is authorized.
- The proposed V0.13 grammar is approved as adequate for this version, with future expansion deferred to a later version. The DOCX PNG representation is accepted. The six measured resource bounds proposed by the Builder are accepted. These decisions freeze the contract direction but do not implement it.
- Actual desktop-app UAT is deferred until the diagram feature has been implemented; the Lead Developer will perform that UAT then. Sprint 078's Vite component-harness preview is not native packaged-app acceptance. Production acceptance tests remain pending implementation.
- `probe/diagram-model.ts` and `probe/run-probe.ts` were extended on 2026-10-12 to JSON-serialize/reconstruct the existing evaluator context. In a sandboxed local Chromium page, an imported AMX pure function over a 2-kilometer measurement and typed record/enum value matched the host evaluator at `t=0`, `0.25`, and `1` (results `6`, `7.5`, `12`); the serialized context was 6,155 bytes and generated no external requests. This closes the original Number/String-only evidence gap for that typed case, but not the full AMX AST/value inventory or evaluation-budget tests. See the updated feasibility report and `probe/artifacts/measurements.json`.
- The user requested allocation for 14 diagnostic categories listed in the updated `diagnostic-matrix.md`. A later 2026-10-13 allocation is recorded below. D-NEG labels are fixture IDs, not diagnostic identities. Exact source-range end conventions and the production frame-error channel remain open.
- Lead Developer example, grammar, DOCX PNG and resource-bound decisions are recorded above and in `planning/decisions.md`. Native desktop UAT is deferred until after implementation; no native/package pass or production acceptance test is claimed. Acceptance tests remain pending implementation.
- Sprint 079 readiness still has no explicit GO / NO-GO / BLOCKED Lead Developer disposition. Builder recommendation remains BLOCKED / NO-GO until the open contract/evaluator/diagnostic items are resolved and the Lead Developer records a separate disposition.

## V0.13 Sprint 078 Evaluator Follow-up (2026-10-12)

- Extended the approved probe source to exercise a JSON typed-context serializer/hydrator with an imported AMX function, `Length` measurement value, `meter`/`kilometer` unit registry, `Profile` record, and enum-valued field. The static application-owned browser interpreter matched the document host at `t=0`, `0.25`, and `1` (Number results 6, 7.5, 12) with zero browser resource requests; context payload was 6,155 bytes.
- This adds positive evidence beyond the Number-only examples but does not exhaust the full existing AMX AST/value inventory, list/nullable cases, larger import graphs, or high-rate evaluation bounds. No expression contract narrowing is proposed.
- One exploratory imported function that directly referenced its enum identifier raised existing AMX1004 in a function call frame. The successful parity case passes the enum value as a record field and compares it with a literal, preserving current host behavior; no production runtime change was made.
- The Lead Developer's request for diagnostic identities is answered by the 14-category allocation/reuse checklist in `diagnostic-matrix.md`. Numeric codes/exact new messages and overall Sprint 079 disposition remain unrecorded.

## V0.13 Sprint 078 Lead Developer Diagnostic Allocation (2026-10-13)

- Allocated AMXD001–AMXD009 with exact messages in `diagnostic-matrix.md`, and approved AMX3002 reuse for D-NEG-03/07 and AMX3001 reuse for D-NEG-16. AMX3006 parser-code reuse was not selected.
- AMXD009's `<base amx error>` remains ambiguous when later geometry becomes non-finite without a thrown AMX error (D-NEG-22). Do not invent a substitute.
- Numeric diagnostic allocation is recorded; exact source-range end convention, AMXD009 non-finite wording, remaining evaluator acceptance coverage, and overall Sprint 079 disposition remain open.

## V0.13 Sprint 078 AMXD010 Allocation (2026-10-13)

- **Superseding diagnostic allocation:** the Lead Developer assigned D-NEG-22 to AMXD010 with exact message `Infinity value calculated for time upper bound`. AMXD009 remains for a later frame failure that includes a thrown base AMX error.
- This resolves the earlier AMXD009 `<base amx error>` question for upper-bound `Infinity`. The diagnostic matrix records all mappings. Exact source-range end conventions, production error delivery, remaining AMX expression coverage, and the separate overall Sprint 079 readiness disposition remain open.

## V0.13 Sprint 078 Closeout and Readiness (2026-10-13)

- The Lead Developer allocated AMXD011 for D-NEG-24 with exact message `Expression produces an infinite result`; the diagnostic matrix now covers AMXD001–AMXD011 and approved AMX3001/AMX3002 reuse.
- The source-location contract uses 1-based original-document line/UTF-16 columns, exclusive diagnostic ends, and the existing zero-based half-open `EditorRange` conversion. V0.13 grammar, declaration/property/time/style behavior, formatter order/indentation, examples, DOCX PNG, and resource bounds are recorded as approved.
- **Lead Developer direction/disposition: GO for Sprint 079 readiness and close Sprint 078 with recorded implementation residuals.** The Builder recommends GO for readiness. This does not authorize Sprint 079 code changes; Sprint 079 still needs its own explicit execution authorization and approved file-by-file plan.
- Native desktop UAT and production acceptance tests remain pending until implementation. The probe does not claim exhaustive AST/value parity, production error delivery, release, publication, versioning, or platform certification.

## V0.13 Sprint 078 Closeout (2026-10-13)

- **Sprint 078 disposition: GO / CLOSED WITH RECORDED IMPLEMENTATION RESIDUALS.** The Lead Developer directed closeout and transition toward Sprint 079. Builder recommendation is GO for Sprint 079 readiness.
- The diagnostic contract now includes AMXD001–AMXD011 plus the approved AMX3001/AMX3002 reuse. The approved line/column source locations are 1-based against the original document, UTF-16 columns; UI spans reuse zero-based half-open `EditorRange` offsets.
- The probe passed typed browser parity for the required examples and an imported measurement/record/enum/function context. It does not claim production implementation, exhaustive AST/value coverage, actual native desktop UAT, or platform certification.
- Native desktop UAT and production acceptance tests are deferred until implementation. Sprint 079 code changes still require a separate execution authorization and file-by-file plan. No release, publication or version operation was performed.

## V0.12 Sprint 077 Architect Preparation (2026-10-11)

- Prepared Sprint 077 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0077-v12-integrated-acceptance-closeout/`.
- The pack requires direct evidence across core language, formatter/docs/examples, VS Code, and desktop editor; a requirement-to-evidence matrix with explicit PASS/FAIL/BLOCKED/NOT RUN statuses; and a separate Lead Developer disposition.
- Sprint 076 evidence records root retry at 460 passed / 1 failed (imported dimension/unit symbol identity), VS Code Development Host at 16 passed / 7 failed (Windows EBUSY/path-case residuals), and desktop RPC stopping at the inherited sandbox-count assertion. These remain explicit baselines, not passes.
- Sprint 076 tested shared desktop editor facts through RPC but did not claim direct V0.12 CodeMirror UI acceptance. Sprint 077 requires direct user-visible editor verification or a BLOCKED/UNAVAILABLE status.
- Preparation does not authorize Builder execution, V0.12 acceptance/closeout, software release, or publication.

## V0.12 Sprint 077 Builder Execution (2026-10-11)

- The Lead Developer explicitly authorized Sprint 077 and approved the concrete file-by-file verification/evidence plan before test or planning-ledger edits.
- Added direct Playwright coverage through the existing browser workflow harness. User-visible CodeMirror highlighting, the representative AMX3016 diagnostic mark/location, and enum-member completion pass; definition navigation remains FAIL after a repeated attempt despite valid symbol facts.
- Root focused suites: 222 passed / 1 failed / 1,051 expectations; root build passed. Full root suite: 460 passed / 1 failed / 2,630 expectations over 461 tests / 35 files. The only failure is the Sprint 076 imported dimension/unit symbol identity assertion at `tests/editor.test.ts:73`.
- VS Code Development Host first run: 16 passed / 7 failed; retry: 17 passed / 6 failed. Both runs retain the known Windows EBUSY/path-case failure family. The V0.12 host test passed.
- Desktop typecheck/web build and focused Help UI passed. RPC assertions for V0.12 completed before the inherited sandbox-count failure at `desktop-app/tests/rpc-contract-check.ts:152` (expected 2, found 1).
- Sprint 077 evidence and matrix are in `planning/sprints/0077-v12-integrated-acceptance-closeout/builder-evidence.md`. Builder recommendation is BLOCKED/OPEN; Lead Developer disposition remains separate and unrecorded.
- **Lead Developer disposition (2026-10-11): BLOCKED / OPEN pending follow-up.** V0.12 is not accepted or closed. This disposition does not authorize product remediation, release, or publication.
- **Superseding Lead Developer disposition (2026-10-11, 10:00 +08): ACCEPTED / CLOSED.** After the test fixture path correction, the full root suite passed (461 passed, 0 failed). The Lead Developer confirmed follow-up behavior checks worked as expected, accepted the named VS Code, desktop RPC, and automated desktop navigation residuals for closeout, and stated V0.12 is ready for release. No release or publication operation was performed.

## V0.12 Sprint 076 Architect Preparation (2026-10-11)

- Prepared Sprint 076 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0076-v12-editor-language-documentation-integration/`.
- Sprints 073-075 are recorded implemented. Sprint 075 evidence includes AMX3021 approval and reports focused parser/evaluator/formatter/module suites and the root build passing; its full root suite retains the two known failures from the prior baseline.
- Sprint 076 integrates both editor clients, the existing shared editor/formatter services, searchable desktop language Help, runnable V0.12 examples, README links, and `docs/language-spec-v0.12.md`.
- At preparation time, Builder execution still required explicit authorization and an approved file-by-file plan; that gate was subsequently satisfied as recorded below. Sprint 077 remains the integrated V0.12 acceptance/closeout gate.

## V0.12 Sprint 076 Builder Execution (2026-10-11)

- The Lead Developer explicitly authorized execution and approved the concrete file-by-file plan before implementation, test, example, README, Help, or language-specification changes.
- Added the additive V0.12 language specification, two runnable examples, README links, and a searchable desktop Help topic while retaining V0.9 documentation and behavior as historical references.
- Extended existing shared editor analysis/highlighting/completion/symbol/range/refactoring services and VS Code TextMate/navigation integration for inheritance, enums, and braced `if`; added no parallel service and changed no parser/runtime semantics.
- Verified formatter meaning-preservation/idempotence for inherited records, enums, braced expressions/statements, nested blocks, and the legacy conditional through the existing generic formatter; no formatter implementation change was required.
- Focused new V0.12 tests pass, root build passes, VS Code V0.12 host tests pass within a Development Host run that retains Windows-only/inherited test failures, desktop Help UI passes, and desktop typecheck/web build pass. Full root and RPC suite results retain documented baseline/environment residuals; see Sprint 076 `builder-evidence.md` for exact commands, counts, retries, and scope.
- Sprint 076 does not claim V0.12 closeout; Sprint 077 remains the integrated acceptance gate.

## V0.12 Sprint 075 Architect Preparation (2026-10-10)

- Prepared Sprint 075 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0075-v12-braced-if-expressions-statements/`.
- Sprint 072's `if` fixtures are the acceptance contract. Sprint 073 and Sprint 074 execution records report their focused suites/build passing; Sprint 074's full-suite retry matches the two Sprint 073 baseline failures.
- At preparation time, IF-I02's missing-return diagnostic was unallocated. Sprint 075 execution later obtained approval for AMX3021 and implemented fixture-derived coverage; see the execution record above and `planning/decisions.md`.
- This is Architect preparation only; it does not authorize Builder execution, publication, or release.

## V0.12 Sprint 075 Builder Execution (2026-10-10)

- The Lead Developer authorized execution, approved the file-by-file plan, and allocated IF-I02 as AMX3021 with `Every possible path in an if expression must return a value`; see `planning/decisions.md`.
- Implemented separate braced expression/statement AST forms, parsing, Boolean/type/path checking, lexical branch scopes, and expression-local runtime returns. Added fixture-derived parser/evaluator coverage plus the legacy formatter regression.
- Focused parser/evaluator/formatter/module suites pass (194 tests, 719 expectations) and the root build passes. The final root suite reports 454 passed / 2 failed (456 tests, 2,489 expectations); both failures match the Sprint 073–074 baseline. The initial parser/evaluator regression from misidentifying a legacy `if ... then match ... else ...` expression was corrected and documented with its retry. See Sprint 075 `builder-evidence.md` for exact commands and outcomes.

## V0.12 Sprint 074 Builder Execution (2026-10-10)

- The Lead Developer explicitly authorized execution, approved the concrete file-by-file plan, and allocated AMX3015-AMX3020 with exact messages; see `planning/decisions.md`.
- Implemented enum declaration parsing, source locations, validation, implicit numeric numbering, primitive member access/evaluation, and exported/imported enum visibility under the existing module flow.
- Added fixture-derived parser, evaluator, and module tests, including duplicate rejection for Number and String enum values.
- Focused `bun test tests\parser.test.ts tests\evaluator.test.ts tests\modules.test.ts`: 170 passed, 0 failed, 627 expectations across 3 files. `bun run build`: passed.
- Full root `bun test` first run: 446 passed, 3 failed, 2,436 expectations across 449 tests / 35 files. The additional failure was an intermittent desktop DOCX test (`committing` instead of `succeeded`); its isolated retry passed (2 tests, 18 expectations).
- Full root `bun test` retry: 447 passed, 2 failed, 2,441 expectations across 449 tests / 35 files. Both failures match the Sprint 073 baseline: `tests/editor.test.ts:73` imported dimension/unit symbol identity and `tests/examples.test.ts:43` README/specification/help assertion. Sprint 073 recorded 439 passed, 2 failed, 2,415 expectations across 441 tests / 35 files.
- All EN-V01-EN-V04 and EN-I01-EN-I09 fixture categories, plus duplicate String values, are covered. See `planning/sprints/0074-v12-enumerations/builder-evidence.md`.

## V0.12 Sprint 074 Architect Preparation (2026-10-10)

- Prepared Sprint 074 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0074-v12-enumerations/`.
- Sprint 072's enum fixtures are the contract; the empty-enum rejection is the explicit Lead Developer clarification already recorded in `planning/decisions.md`.
- Sprint 073 implementation evidence records focused parser/evaluator/module/input/output/dimension tests and build passing; the full root suite retains two failures reported as inherited in Sprint 073 evidence.
- At preparation time, enum-specific diagnostics for EN-I01–EN-I06 were unallocated. Sprint 074 execution later obtained approval for AMX3015–AMX3020 and implemented fixture-derived assertions; see the execution record above and `planning/decisions.md`.
- This is Architect preparation only; it does not authorize Builder execution, release, or publication.

## V0.12 Sprint 073 Builder Execution (2026-10-10)

- The Lead Developer explicitly authorized execution and approved the file-by-file plan, then allocated RI-I01/AMX3011, RI-I02/AMX3012, RI-I03/AMX3013, and RI-I07/AMX3014 with exact messages. The allocation is recorded in `planning/decisions.md`.
- Implemented record parent/override parsing, source locations, source-order parent resolution, cycle detection, strict collision/override validation, effective-field composition and ordering, complete valid override replacement, and effective fields in record construction/validation and input/output consumers.
- Preserved declaration-origin dimension/unit context per field, including imported parent annotations/defaults. Added fixture-focused tests to the existing parser, evaluator, modules, input-data, output-data, and dimensions suites.
- Focused command `bun test tests\parser.test.ts tests\evaluator.test.ts tests\modules.test.ts tests\inputData.test.ts tests\outputData.test.ts tests\dimensions.test.ts`: 190 passed, 0 failed, 849 expectations. `bun run build`: passed.
- Full root `bun test`: 439 passed, 2 failed, 2,415 expectations across 441 tests / 35 files. The failures are the previously recorded `tests/editor.test.ts:73` imported dimension/unit symbol failure and `tests/examples.test.ts:43` README/specification link assertion.
- All RI-I01–RI-I10 categories now have fixture-derived assertions; see `planning/sprints/0073-v12-record-inheritance/builder-evidence.md`. The full-suite failures remain recorded and are not represented as passes.

## V0.12 Sprint 073 Architect Preparation (2026-10-10)

- Prepared Sprint 073 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0073-v12-record-inheritance/`.
- Sprint 072 Builder execution is recorded complete; Sprint 073 uses its grammar examples, source-located diagnostic matrix, and requirement-to-test map as the acceptance contract.
- The Lead Developer clarified effective-field ordering: parents are visited in declaration order using each parent's effective-field order; first occurrence fixes position, an override replaces in place, and child-only fields follow in declaration order.
- At preparation time, inheritance diagnostics RI-I01, RI-I02, RI-I03, and RI-I07 were unallocated. Sprint 073 execution later obtained approval for AMX3011–AMX3014 and implemented fixture-derived assertions; see the execution record above and `planning/decisions.md`.
- This is Architect preparation only; it does not authorize Builder execution, release, or publication.

## V0.12 Sprint 072 Builder Execution (2026-10-10)

- The Lead Developer explicitly authorized Sprint 072 and approved the file-by-file documentation plan before edits.
- Created `grammar-examples.md`, `diagnostic-matrix.md`, and `requirement-test-matrix.md` in `planning/sprints/0072-v12-language-contract-acceptance-fixtures/`. The fixtures cover record inheritance, enums, braced `if`, modules, source-order behavior, source locations, formatting, and legacy conditional-expression preservation.
- Contract status: complete for the approved language semantics. Existing diagnostic identities are pinned only where their catalog categories apply; new inheritance, enum, and `if` diagnostic identities/messages remain explicitly unallocated and require Lead Developer approval before the affected diagnostics or exact-code tests are implemented in Sprints 073-075.
- The Lead Developer clarified that empty enums are rejected; the clarification is recorded in `planning/decisions.md`. No unresolved language-semantic question remains, so `planning/questions.md` was not changed.
- No production code, language specification, examples, editor clients, or executable feature tests were changed. These fixtures record expectations only; no V0.12 behavior is claimed implemented or verified, and no release/publication is authorized.

## V0.12 Sprint 072 Architect Preparation (2026-10-10)

- Prepared Sprint 072 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0072-v12-language-contract-acceptance-fixtures/`.
- The V0.12 master plan is the confirmed scope authority. Sprint 072 is a contract/acceptance-fixture gate for Sprints 073-075; it does not implement language behavior or authorize release/publication.
- The sprint pack requires canonical grammar examples, a source-located diagnostic matrix, and a requirement-to-test fixture map covering records, enums, braced `if`, modules, formatting, and preservation of the legacy conditional expression.
- Builder execution remains separate from this Architect preparation; no feature implementation, executable feature tests, language-specification update, or V0.12 behavior verification is authorized by this preparation.

## V0.11 Sprint 071 Builder Execution (2026-10-10)

- The user explicitly authorized Sprint 071 and approved the file-by-file documentation/evidence plan before its closeout edits. The separately authorized chart-width follow-up is recorded below; dependencies, language specifications, security boundaries, and the supplied PDF were not changed.
- After reviewing the initial chart-width FAIL, the user separately approved and authorized a DOCX chart-width follow-up. `src/renderer/reportDocx.ts` now constrains DOCX chart frames; regression coverage was added in `tests/reportDocx.test.ts` and `desktop-app/src/bun/desktopDocxExport.test.ts`. Shared chart semantics and non-DOCX renderers remain unchanged.
- Updated stale DOCX chart guidance in `README.md`, desktop Help, and `examples/kitchen-sink.amx`. Created the cross-surface matrix and recorded evidence in `planning/sprints/0071-v11-integrated-acceptance-closeout/builder-evidence.md`.
- Generated CLI PDF/DOCX/HTML and desktop-service PDF/DOCX/preview from the same finalized kitchen-sink source. CLI and desktop PDF text matched page-by-page; CLI and desktop DOCX document text matched exactly. Browser inspection found 10 charts, 199 visible breaks, and no remote requests in each HTML rendering.
- Root focused reporting tests: 65 passed / 0 failed / 513 expectations; post-fix DOCX/presentation tests: 12 passed / 0 failed / 196 expectations. Root build passed. Full root suite after the sizing fix: 429 passed / 2 failed / 2,374 expectations; only inherited `tests/editor.test.ts:73` and `tests/examples.test.ts:43` failures. The focused example run retains only the inherited help-term failure.
- Desktop focused worker/export/navigation tests: 10 passed / 0 failed / 87 expectations. Typecheck and web build passed. The desktop RPC contract suite retains its inherited sandbox-count failure (`expected 2, found 1`). All four required Playwright tests passed after starting the same Vite harness with `bun run vite` because its configured Unix launcher is not recognized on Windows.
- Acrobat 26.2.21931.0 visually inspected CLI PDF narrative/table and numeric-X chart pages plus desktop-service PDF narrative and bar chart/table pages. A safe relative TXT probe opened in Acrobat without a trust prompt. Word desktop 16.0.20430.20146 opened the generated DOCX and preserved edits to representative native charts across save/close/reopen.
- The initial Word desktop inspection found 540 pt chart frames against a 451.3 pt text area. After the separate fix, all 9 charts measured 450 pt and the numeric-X chart rendered through the final axis tick. Word Web was unavailable without sign-in; the formal screen-reader review was not performed. The actual Electrobun app restored an unrelated project and was stopped without modification, so its native confirmation dialog and OS opener remain BLOCKED.
- On 2026-10-10, the Lead Developer explicitly accepted and closed Sprint 071 and declared V0.11 finished. The evidence matrix retains the actual PASS/FAIL/BLOCKED/NOT RUN statuses; this disposition does not retroactively relabel unpassed checks. No release, publication, or platform certification is inferred.
- The user first requested additional evidence or remediation, then separately authorized the chart-width fix plan before implementation. The subsequent Lead Developer disposition recorded above closes Sprint 071 and declares V0.11 finished; other BLOCKED/NOT RUN evidence statuses remain unchanged.

## V0.11 Sprint 071 Architect Preparation (2026-10-10)

- Prepared Sprint 071 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0071-v11-integrated-acceptance-closeout/`.
- Sprint 071 is the master-plan no-feature integrated acceptance and closeout, formally dependent on Sprints 067, 069, and 070. All are closed with recorded residuals; none authorizes Sprint 071.
- The pack requires a per-surface evidence matrix; PDF visual/search/link checks; DOCX package and actual Word edit/save/reopen and Web preservation checks; HTML/preview security and offline checks; documentation/example corrections; and integrated root/desktop validation.
- It explicitly carries forward Sprint 067's missing PDF raster/viewer evidence, Sprint 069's Word Web null-gap visual and formal screen-reader review, Sprint 070's untested native dialog/OS opener, and inherited root/desktop/timeouts. Mandatory evidence gaps remain blocked unless separately dispositioned.
- Explicit Sprint 071 implementation authorization and repository code-gate approval remain prerequisites. This preparation does not change product behavior or authorize V0.11 completion, release, or publication.

## V0.11 Sprint 070 Builder Implementation (2026-10-10)

- Before source/test edits, the user explicitly authorized Sprint 070 and approved the concrete file-by-file plan, including a per-preview 256-bit token, per-target 128-bit IDs, a parent-bound `MessageChannel`, current document/project/revision identity checks, service-owned target mappings, native Open/Cancel confirmation, and dedicated `Utils.openExternal` / `Utils.openPath` actions. The user later approved regenerating `examples/typed-asset-analysis.html` after the CLI golden-file test exposed an intentional rendering change.
- Standalone CLI/desktop HTML now consumes `PreparedReportItem.markdown`, emits shared heading IDs and supported AST structures, embeds sanitized images offline, and materializes local links from the source directory relative to the final output directory. Desktop preview uses a distinct renderer mode with opaque link IDs only; its target map remains private to the trusted service.
- The host action verifies the exact typed RPC shape and active preview/token/identity, resolves only a mapped target, and revalidates HTTP(S) credentials/scheme or decoded local path containment, symlink components, regular-file status, and extension before confirmation. A second local revalidation occurs after approval. Cancel performs no native open. `sandbox="allow-scripts"` remains unchanged without `allow-same-origin`; restrictive CSP, output limits, charts, report order, and freshness behavior are preserved.
- Updated the typed-asset standalone HTML fixture to the new prepared-AST output. `bun test tests\examples.test.ts` now passes the CLI/golden comparison; only the inherited help assertion at `tests/examples.test.ts:43` fails.
- Root focused verification: `bun test tests\renderer.test.ts tests\reportPresentation.test.ts` — 23 passed, 0 failed, 150 expectations. `bun run build` — passed.
- Root full `bun test` under Bun's default parallelism — 425 passed, 6 failed across 431 tests / 35 files. Two are the recorded inherited `tests/editor.test.ts:73` and `tests/examples.test.ts:43` failures. Four are parallel-load timeouts in shared image preparation and three Sprint 041 mapped-data worker tests; those exact files pass in isolation (9/9 report-preparation tests; 8/8 desktop data-editor tests). The Sprint-caused `tests/examples.test.ts:165` golden mismatch was resolved with the user-approved HTML fixture refresh.
- Root serial full-suite runs were timing-sensitive: the first reported 429 passed / 2 failed (only the inherited editor/help assertions); a later run after the final CSP change reported 427 passed / 4 failed, with the same two inherited assertions plus two desktop DOCX export jobs still `committing` at their short poll limit. The DOCX export file passes 2/2 tests when isolated. These additional full-suite failures are recorded, not reported as passes or repaired.
- Desktop `bun run typecheck` and `bun run build:web` passed. The web build reported only its existing large-chunk advisory; the worker bundled 915 modules (8.74 MB), and Sharp/PDF fonts copied successfully. `bun test src\bun\desktopPreviewNavigation.test.ts` — 2 passed, 0 failed, 38 expectations. Final combined host/worker test run — 7 passed, 0 failed, 68 expectations.
- Desktop `bun run test` remains failed at the inherited `desktop-app/tests/rpc-contract-check.ts:70` sandbox-count assertion (expected 2, found 1); the preview iframe and assertion were not relaxed or repaired.
- UI verification: after the configured `./node_modules/.bin/vite` launcher failed under Windows `cmd.exe`, the same Vite harness was started with `bun run vite`; HTTP returned 200. The requested `bun run test:ui -- tests/ui/preview-navigation.pw.ts tests/ui/html-chart-security.pw.ts tests/ui/preview-freshness.pw.ts` then passed all 3 tests in headless Chromium 153.0.8010.12 (Playwright 1.63.0). Coverage includes trusted preview clicks, synthetic/forged and internal-anchor behavior, no outbound requests, offline image rendering in standalone and preview modes, sandbox isolation, charts, and freshness/pause/resume.
- The generated no-chart iframe browser test found that `script-src 'none'` blocked the newly required preview navigation bootstrap when no charts were present. Preview mode now permits only its per-document nonce-bearing generated handler; standalone script policy remains `'none'`, with no remote sources or bridge capability. The strengthened Chromium test exercises the actual generated no-chart HTML over a MessageChannel, including internal/local/external activation and hostile messages; the rerun passed.
- After implementation evidence was ready, the user reported the attached Explorer screenshot and explicitly authorized a separate narrow fix. The cause was pre-existing Windows `\` paths being grouped/displayed only with `/` in `ProjectExplorer.vue`; the component now normalizes separators for display/grouping while preserving the original RPC path. The opt-in Windows-style fixture/UI regression test passes; no desktop service path or RPC schema changed.
- Host tests used injected confirmation/opener callbacks: confirmed HTTPS and local opens occurred after confirmation; cancel made no opener call; replacement/stale/unknown/raw-target requests and local deletion during confirmation were rejected. The actual Electrobun native message box and OS browser/file opener were not manually exercised; retain this as an evidence residual, not a pass.
- Environment: Windows x64 `10.0.26300.0`; Bun 1.4.2; Node.js 24.13.1; Playwright 1.63.0; Chromium 153.0.8010.12. Word/chart residuals from Sprint 069 and Sprint 067 remain open. No chart, shared-model, PDF/DOCX, cap, dependency, release, publication, Sprint 071, or V0.11-completion work is authorized.
- **User-provided separate Lead Developer disposition (2026-10-10): ACCEPTED WITH RECORDED RESIDUALS.** This closes Sprint 070 only. The native message box/OS opener remains unverified; inherited test residuals remain recorded. No Sprint 071, V0.11 completion, release, or publication is authorized.

## V0.11 Sprint 070 Architect Preparation (2026-10-10)

- Prepared Sprint 070 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0070-v11-html-alignment-controlled-preview-links/`.
- Sprint 066, Sprint 067, Sprint 068, and Sprint 069 are closed. The master plan's formal dependency for Sprint 070 is Sprint 066; none of these closeouts independently authorizes Sprint 070.
- The pack aligns standalone HTML/desktop preview with the shared narrative model and specifies offline sanitized images, final-output-relative standalone links, and opaque-ID-only desktop preview links.
- The user selected a dedicated host navigation action that resolves/revalidates an opaque target ID, confirms with the user, and only then opens the mapped destination. Message schema, target-map lifetime, and confirmation details must be approved in the Builder's code plan.
- Explicit Sprint 070 implementation authorization and repository code-gate approval remain prerequisites. Preserve the sandbox, host allowlist/confirmation, Sprint 069 chart residuals, Sprint 067 PDF visual residual, and inherited test failures. No source changes, Sprint 071, V0.11 completion, release, or publication are authorized by this preparation.

## V0.11 Sprint 069 Architect Preparation (2026-10-10)

- Prepared the Sprint 069 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0069-v11-native-word-charts/`.
- Sprints 065, 066, and 068 are closed; the roadmap's formal dependencies are satisfied. Sprint 068 was ACCEPTED / CLOSED WITH RECORDED RESIDUALS on 2026-10-10, but its closeout explicitly does not authorize Sprint 069.
- Sprint 065's category-based numeric-line encoding and >2-axis candidate were incompatible. The user-approved XY-scatter line representation and no-chart/table deferrals, including the mixed-group scatter case, are recorded.
- The user amended numeric-x line representation to permit native XY scatter-with-straight-lines and approved truthful no-chart/table deferrals for unsupported axes, zero-point charts, and mixed-group scatter. The authorized DOCX adapter and tests are implemented. Word desktop verified generated charts, unit axes, tables/deferrals, data edit/save/reopen, and reopening the Word Web download. A direct Word Web screenshot of the freshly generated report confirmed continuous numeric-axis spacing and source-order connections; a direct Web screenshot of the separate numeric-X null-gap representation was not captured.
- A mixed-group scatter with an empty null-only group and other plottable groups is explicitly deferred: omit the whole chart and show a clear unsupported-group notice plus the complete table. This does not change shared chart semantics.
- For numeric-X multi-series lines, the Lead Developer approved omitting an all-null series only from the native chart when other series plot, while retaining its full table data and disclosing the omission accessibly. The whole-chart zero-point policy still applies if no series plots.
- The Lead Developer extended that numeric-X line exception to any series with no plottable XY coordinates (including values paired only with null X), when other series plot; disclose the omission and preserve the table. If no series has plottable coordinates, omit the chart.
- The Lead Developer approved the concrete file-by-file implementation plan, its `tests/reportPresentation.test.ts` DOCX-only amendment, and explicitly authorized Sprint 069 on 2026-10-10.
- Sprint 069 implementation and code-plan gates are satisfied. Final focused tests/build pass; the root full suite has only the two inherited editor/help failures, and the desktop full suite retains the inherited sandbox-count failure. The Lead Developer accepted the DOCX-only representation of numeric-X null gaps as multiple physical editable series on 2026-10-10. Sprint 069 was ACCEPTED / CLOSED WITH RECORDED RESIDUALS by separate Lead Developer disposition on 2026-10-10; the Word Web null-gap visual capture and formal screen-reader review remain residuals. No downstream sprint, V0.11 completion, release, or publication is authorized.
- Sprint 067/068 root and desktop test residuals and Word web local-link behavior remain recorded and out of scope unless directly affected.

## V0.11 Sprint 068 Builder Execution (2026-10-10)

- Before source or test edits, the user explicitly authorized Sprint 068 and approved the concrete file-by-file code plan presented in the handoff. A separate Lead Developer disposition remains pending.
- Replaced the line-based DOCX narrative adapter with traversal of the accepted Sprint 066 `PreparedReportItem.markdown` AST. DOCX now emits native editable paragraphs/runs, heading bookmarks, hyperlinks, lists, Markdown tables, images, rules, page breaks, and monospaced code. Shared parsing/preparation, report order/identity, emitted tables, chart output, and atomic writers were left unchanged.
- CLI passes the input document and validated final `.docx` path. Desktop passes only the host-validated destination to the DOCX worker; worker request validation requires an absolute DOCX path only for DOCX jobs. Final-relative local links use the validated source-relative path and preserve query/fragment without serializing an absolute path, using the atomic temporary path, or copying companions.
- Focused root DOCX/CLI/presentation tests: 10 passed, 0 failed, 102 assertions. Root build passed. Root `bun test`: 419 passed, 2 failed across 421 tests / 34 files (2,220 expectations); the only failures are the known `tests/editor.test.ts:73` and `tests/examples.test.ts:43` residuals from Sprint 067.
- Desktop focused worker/DOCX tests: 5 passed, 0 failed (25 expectations). Desktop `bun run typecheck` passed. Desktop `bun run test` retains the known `desktop-app/tests/rpc-contract-check.ts:74` sandbox-count failure (expected 2, found 1). An initial concurrent root-suite run also observed the existing PDF export test during `committing`; the isolated test and a subsequent non-concurrent full root run passed it.
- Word desktop 16.0.20430.20146 opened the generated kitchen-sink DOCX; the Builder edited the title, saved, closed, and reopened it successfully. The Word object model reported 18 tables, 9 images, and 23 bookmarks. A separate local-link probe retained its relative target across save/reopen; its target was not clicked.
- A 101-row Markdown table opened in Word desktop as one table across 7 pages; the 101 rows were present and Word reported the header row as repeating.
- Word for the Web opened the representative DOCX and a disposable local-link probe. The probe's relative OOXML target `sprint068-companion.txt` was exposed by the viewer as `https://sprint068-companion.txt`; it was not clicked and is not claimed to be a valid local link. Both test uploads were moved to the OneDrive Recycle Bin after review. No viewer restriction was bypassed.
- `examples/kitchen-sink.pdf` remained read-only; SHA-256 is unchanged at `9ADD5C76030F9D6248A8126EFA0D96F2E1FC2168A654DA1F07E2B6953E3BE778`.
- Exact commands, package observations, Word application details, and residual owners are recorded in [Sprint 068 Builder evidence](sprints/0068-v11-docx-narrative-tables-code/builder-evidence.md). The separate Lead Developer disposition was recorded as **ACCEPTED / CLOSED WITH RECORDED RESIDUALS** on 2026-10-10. This closes Sprint 068 only; no Sprint 069-071, V0.11 completion, release, or publication is authorized or implied.

## V0.11 Sprint 068 Architect Preparation (2026-10-09)

- Prepared the Sprint 068 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0068-v11-docx-narrative-tables-code/`.
- Sprint 068 follows the master-plan dependency on Sprint 066, which is ACCEPTED / CLOSED. Sprint 067 is also ACCEPTED / CLOSED WITH RECORDED RESIDUALS but explicitly does not authorize downstream work.
- Scope is native DOCX rendering of the shared narrative model, including editable tables/code and relative link materialization from the validated final `.docx` destination through CLI and desktop exports. Existing charts remain unchanged for Sprint 069.
- Sprint 067's root `editor.test.ts` / `examples.test.ts` failures, desktop sandbox-count contract failure, and missing PDF visual/viewer evidence remain recorded residuals. Sprint 068 must not repair unrelated failures or imply those checks passed.
- Explicit Sprint 068 implementation authorization and the repository code-gate approval remain prerequisites. This preparation does not authorize source changes, Sprint 069, V0.11 completion, release, or publication.

## V0.11 Sprint 067 Architect Preparation (2026-10-09)

- Prepared the Sprint 067 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0067-v11-pdf-markdown-fidelity/`.
- Sprint 067 implements the PDF Markdown adapter over Sprint 066's accepted shared narrative model. Its only upstream sprint dependency is Sprint 066, which was ACCEPTED / CLOSED on 2026-10-09.
- The pack requires final-output-relative PDF link annotations and validated final destination context through both CLI and desktop export paths. It preserves chart output, emitted values, report order/identity, and atomic writes.
- Sprint 066 closure did not authorize downstream implementation. Sprint 067 implementation authorization and the repository's code-gate approval remain separate prerequisites; no source changes are authorized by this preparation.
- No release, publication, V0.11 completion, or authorization of Sprints 068-071 is implied.

## V0.11 Sprint 067 Builder Execution and Disposition (2026-10-09)

- The Lead Developer explicitly authorized Sprint 067 and approved the concrete file-by-file code plan before source/test edits. **Lead Developer disposition (2026-10-09): ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** This closes Sprint 067 only; downstream authorization remains a separate decision.
- Replaced line-based PDF narrative conversion with an adapter over the accepted `PreparedReportItem.markdown` AST. PDF local links are materialized relative to the validated final destination for CLI and desktop exports; desktop carries the host-validated destination through its worker request. Source/view emissions, chart rendering, destination validation, and atomic commit remain on their existing paths.
- Focused PDF/CLI/presentation tests cover AST structure, safe relative annotations, sanitized image embedding/fitting, searchable content, pages/tables, and compatibility. PDF.js inspection found relative local targets under `unsafeUrl`; this is annotation evidence only, not proof a viewer opens the companion.
- `bun run build` passed. The required focused command ran 20 tests: 20 passed, 1 failed in the unrelated V0.9 help-term assertion at `tests/examples.test.ts:43`. The full root suite ran 417 tests: 415 passed, 2 failed; the other failure is the imported dimension identity assertion at `tests/editor.test.ts:73`. Both failures reproduced when those files ran in isolation and were not changed.
- Desktop worker/service PDF tests passed (5 tests); desktop `bun run typecheck` passed. Desktop `bun run test` remains red at `desktop-app/tests/rpc-contract-check.ts:74` because it expects two `sandbox="allow-scripts"` occurrences while `App.vue` currently has one. Neither the test nor `App.vue` was changed.
- Generated PDF structure, searchable text, links, page flow, image dimensions, and chart/table retention were verified through pdfmake structures and PDF.js. No visual screenshot or actual viewer-open test was performed. Sprint 065's recorded Chromium untrusted-folder refusal remains in force; no trust restriction was bypassed.
- `examples/kitchen-sink.pdf` remained read-only; SHA-256 before and after is `9ADD5C76030F9D6248A8126EFA0D96F2E1FC2168A654DA1F07E2B6953E3BE778`.
- Residual owners: Lead Developer / relevant maintainers for the unrelated root and desktop contract failures; Lead Developer / reviewer for any permitted visual and actual-viewer evidence. No release, publication, V0.11 completion, or authorization of Sprints 068-071 is implied.

## V0.11 Sprint 065 Disposition and Sprint 066 Entry (2026-10-09)

- Prepared the Sprint 065 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0065-v11-rendering-contract-feasibility-gate/` from the V0.11 master plan.
- Sprint 065 has no sprint dependency and owns the rendering contract/feasibility gate only: shared Markdown/newline/anchor behavior, contained local assets and portable links, native editable DOCX chart feasibility, and a host-validated desktop preview navigation protocol proposal.
- No production behavior, dependency, manifest, lockfile, output limit, renderer, RPC, or iframe permission was changed or authorized during Builder evidence collection.
- **Lead Developer disposition (2026-10-09): COMPLETE / APPROVED WITH RECORDED RESIDUALS. Sprint 066 is authorized** for the shared Markdown/assets/link model in the master plan.
- Builder evidence and disposition are recorded in `planning/sprints/0065-v11-rendering-contract-feasibility-gate/builder-evidence.md`. Native package/worker probes and Word web save/download were observed; Word desktop chart editing and downloaded-copy confirmation remain for the Windows Sprint 066 host.
- Word charts must match existing OpenAMX and HTML/PDF semantics. Numeric-line, multi-axis, null and empty mapping residuals are not waived; escalate any mismatch that cannot be resolved faithfully before Sprint 069 implementation. No coercion or static-image fallback is authorized.
- The 4 MiB image input/output byte bounds are accepted. The 4,000,000-pixel proposal remains unconfirmed before image decoding/embedding. Reassess local viewer restrictions on Windows without bypassing prompts. Preview protocol is approved as design direction for Sprint 070; iframe/RPC behavior remains unchanged in Sprint 066.
- No release, publication, platform certification, or V0.11 completion is implied.

## V0.11 Sprint 065 Builder Evidence (2026-10-09)
- The Lead Developer disposition above closes Sprint 065 with residuals and authorizes Sprint 066 only within its assigned scope.

## V0.11 Sprint 066 Architect Preparation (2026-10-09)

- Sprint 065 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS**. Sprint 066 is authorized for the shared Markdown/assets/link model in `planning/sprints/0066-v11-shared-markdown-assets-links/`.
- Sprint 066 is a shared model/preparation sprint only. PDF/DOCX/HTML renderer integrations remain Sprints 067/068/070; preview RPC/event behavior remains Sprint 070; native chart integration remains Sprint 069.
- Execute on the designated Windows host with Word desktop/web available and record exact app/OS versions, reviewer, actions, and prompts. Reassess local-link restrictions without bypassing trust policies.
- The 4 MiB input and 4 MiB sanitized image-byte bounds are accepted. The 4,000,000 decoded-pixel bound is unresolved and blocks image decoding/embedding until the Lead Developer confirms it. Existing aggregate worker caps remain unchanged.
- Preserve the Sprint 065 chart residuals. If Windows Word cannot match existing OpenAMX and HTML/PDF chart meaning, stop and request a specific decision before Sprint 069; no coercion or static-image fallback is approved.
- Sprint 066 requires its own Builder evidence and separate Lead Developer disposition before dependent destination sprints are treated as authorized. No release, publication, or V0.11 completion is implied.

- A destination behavior matrix and pending contract proposal are in the Sprint 065 `blueprint.md`. Current PDF/DOCX narrative adapters are line-based; the HTML fixture exposed inert-HTML/interpolation/page-break mismatches. LF/CRLF output matched in the tested HTML fixture.
- Disposable `docx@9.8.1` probes serialized all four chart kinds with embedded workbooks. Numeric line x values became equally spaced categories in OOXML and actual Word web; Word web autosaved/downloaded a document retaining six chart parts and workbooks. Word desktop is not installed, so edit/save/reopen and desktop confirmation of the web download remain blocked.
- Relative URI package/annotation and companion-layout probes passed; Chromium refused the relocated local PDF because its folder was not trusted. Generated image probes established path/content rejection examples and proposed bounds; no production cap or renderer changed. The supplied kitchen-sink PDF was preserved, checksummed, captured, and page 1 inspected.
- The Lead Developer disposition above closes Sprint 065 with recorded residuals and authorizes Sprint 066 only within its assigned scope.

## V0.11 Sprint 066 Builder Execution (2026-10-09)

- Implemented the immutable destination-neutral Markdown model in `src/renderer/narrativeModel.ts` and wired it into shared report preparation without changing renderer adapters. It preserves ordered narrative/source/view items and legacy narrative text for current consumers.
- Added Markdown structure, text-only interpolation, inert raw HTML, LF/CRLF normalization, visible prose breaks, whitespace-preserving code, the standalone page-break directive, document-wide stable heading IDs, valid/missing internal anchors, typed HTTP/HTTPS/local links, canonical source-relative target checks, PNG/JPEG sanitization, and no-upscale image sizing.
- The user selected a 4,000,000-pixel limit and the proposed local target extension allowlist during Builder execution. The Lead Developer accepted and closed Sprint 066 on 2026-10-09; aggregate worker caps remain unchanged.
- Windows evidence is recorded in Sprint 066 Builder evidence: Windows 11 Home 10.0.26300 x64; Word desktop 16.0.20430.20092 and Click-to-Run channel ID `492350f6-3a01-4f97-b9c0-c7c6ddf67d60`; the user reviewed a disposable relative-TXT link in desktop Word. Word for the Web opened the probe but did not expose a formal app build/channel and mapped the relative link to `https://./sprint066-companion.txt`; it was not clicked.
- Focused renderer, preparation, presentation, PDF, and DOCX tests passed: 36 tests; root `bun run build` passed. Exact commands and environment are in `planning/sprints/0066-v11-shared-markdown-assets-links/builder-evidence.md`.
- No PDF/DOCX/HTML renderer, CLI/destination, desktop worker/service, chart model, preview/RPC, iframe permission, dependency/lockfile, aggregate cap, supplied PDF, or unrelated feature was changed. Sprint 065 chart residuals remain; later renderer work is not authorized by Builder completion.
- **Lead Developer disposition (2026-10-09): ACCEPTED / CLOSED.** This closes Sprint 066 only. No V0.11 completion, release, publication, or additional downstream authorization is implied.

## V0.10 Final Implementation Disposition (2026-10-08)

- **ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** The Lead Developer accepts the V0.10 implementation and closes its implementation work.
- Preserve Sprint 064's measured cross-surface SSIM miss, unmeasured 2 CSS px bounds, data-editor polling timeouts, and native/platform/formal-accessibility boundaries at their recorded statuses. Acceptance does not promote them to passes.
- No release readiness, publication, or broader platform/accessibility certification is authorized or claimed.

## V0.10 Sprint 064 Lead Developer Disposition (2026-10-08)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer accepted Sprint 064 closeout and confirmed testing of the new features.
- Retain the raster SSIM result below target, unmeasured <=2 CSS px chart-bound check, parallel/isolated desktop data-editor polling timeouts, and platform/accessibility boundaries at their recorded statuses. None is promoted to passing.
- Final V0.10 implementation acceptance is recorded above; no release or publication authorization is recorded.

## V0.10 Sprint 064 Builder Evidence (2026-10-08)

- Integrated CLI HTML/PDF, Chromium local-file and hostile-content preview, desktop RPC/worker/UI, Linux package-resource/native-window, PDF raster/text/font, accessibility/print, and a 5,201-point workload were exercised. Detailed commands, artifacts, test totals, host scope, and failures are in [Sprint 064 Builder evidence](sprints/0064-v10-cross-surface-acceptance-closeout/builder-evidence.md).
- Root build and focused regressions pass. Parallel full root suite: 400 passed, 2 skipped, 1 existing desktop data-editor timeout at 543.40 ms. Serial root suite: 401 passed, 2 skipped. Isolated data-editor tests reproduce two 500 ms polling timeouts; no unrelated fix was made.
- Cross-surface record-bar plot SSIM is 0.244895 against the proposed >=0.97 target; 2 CSS px bounds were not established. This remains an open acceptance finding for Lead Developer disposition, not a waived criterion.
- Current-facing README/help/example guidance was updated. A Linux stable native window launched and was captured; other hosts/browsers and formal accessibility audit remain unverified. Sprint 064 and V0.10 implementation are accepted with residuals; no publication or release authorization is recorded.

## V0.10 Sprint 064 Architect Preparation (2026-10-08)

- Prepared the four Sprint 064 artifacts in `planning/sprints/0064-v10-cross-surface-acceptance-closeout/` for integrated HTML/desktop/PDF acceptance, current reporting documentation/help/examples, and final evidence submission.
- Sprint 062 and Sprint 063 are each **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by separate Lead Developer dispositions, satisfying Sprint 064's entry gate. Sprint 064 adds no product feature scope and does not authorize publication.
- Preserve Sprint 063's unpassed full-suite desktop data-editor polling timeout (parallel 2 timeouts; serial 1 timeout at 532 ms against 500 ms) and the exact native/platform/formal accessibility residuals from Sprints 062/063. Do not represent focused PDF success as a green full suite.
- Acceptance requires integrated cross-surface visual/security/offline/accessibility/print/package/data-bound evidence and a separate final Lead Developer V0.10 disposition. This preparation claims no new verification or final acceptance.

## V0.10 Sprint 063 Closeout (2026-10-08)

- Replaced the PDF custom chart graphics/row adapter with static ECharts `6.1.0` Bun SSR SVG from Sprint 061 `createChartViewModel`. Preserved callback-bearing in-memory options, searchable full tables, A4 report flow, fonts, identity/footer, and atomic destinations. Added PDF-only axis/title/tooltip settings and chart heading/graphic grouping based on actual raster findings; HTML/desktop preview, DOCX source, chart semantics, limits, dependencies, and output worker behavior remain unchanged.
- Focused PDF/CLI/presentation/model/DOCX/desktop-worker set passes (28 tests, 169 expectations); root build, desktop typecheck, and desktop RPC contract check pass. Actual kitchen-sink CLI PDF (all chart kinds, 20 A4 pages) and measurement-report PDF (2 A4 pages) were rasterized and visually inspected. Roboto-Regular/Medium are embedded. Repeated chart page raster comparison reported zero differing pixels; raw PDF/SVG bytes are not asserted.
- Full root suite direct parallel run: 399 passed, 2 Windows-only skips, 2 desktop data-editor polling timeouts. Serial run: 400 passed, 2 skips, 1 same-area polling timeout at 532 ms against its 500 ms window. This unrelated failure remains explicitly unpassed; no desktop data-editor changes were made.
- Detailed commands, artifacts, SVG subset, PDF metadata/fonts, evidence boundaries, warnings, and residuals are in [Sprint 063 Builder evidence](sprints/0063-v10-static-echarts-pdf-charts/builder-evidence.md). **Lead Developer disposition (2026-10-08): COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer accepted Sprint 063 and authorized closeout. The desktop data-editor timeout remains unpassed; native desktop launch, platform certification, Sprint 064/V0.10 integrated acceptance, release readiness, and publication are not claimed.

## V0.10 Sprint 063 Architect Preparation (2026-10-08)

- Prepared the four Sprint 063 artifacts in `planning/sprints/0063-v10-static-echarts-pdf-charts/` for static ECharts SVG integration in the existing pdfmake report pipeline.
- Sprint 061 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS** and satisfies Sprint 063's dependency. Sprint 062 is separately **COMPLETE / APPROVED WITH RECORDED RESIDUALS**; its HTML/desktop implementation and remaining native/accessibility/visual/performance residuals are not PDF evidence.
- Sprint 063 consumes `createChartViewModel` and exact root ECharts `6.1.0`, replaces only PDF's custom chart graphics, and preserves searchable tables, report structure and atomic writes. DOCX and Sprint 062 source remain out of scope.
- Sprint 060's ECharts SVG ID byte variability and tested SVG-subset boundary remain explicit. This preparation claims no PDF integration, raster verification, test/build result, or V0.10 acceptance.

## V0.10 Sprint 062 Closeout (2026-10-08)

- Implemented shared HTML chart rendering from Sprint 061 `createChartViewModel`, with embedded ECharts `6.1.0`, a fail-closed JSON projection/fixed trusted formatter bootstrap, full independent table/accessibility/print output, interaction controls, resize/disposal, and a shared `sanitize-html@2.17.0` Markdown allow-list. No chart meaning, measurement normalization, PDF implementation, DOCX code, output caps, or release scope changed.
- Proved current external Markdown link navigation before the fix, then passed the hostile-content request/navigation suite in standalone local-file HTML, empty-sandbox preview before permission change, test-only opaque `allow-scripts` probe, and both actual App.vue preview declarations. After the gate passed, both declared frames use exactly `allow-scripts`; opaque origin remains.
- Root build and tests pass (398 passed, 2 existing Windows-only skips); focused renderer/model/presentation/CLI tests pass (33); desktop typecheck/RPC/full Playwright UI pass (13); Hutch stable Linux x64 build and actual packaged worker/resource chart-preview smoke pass. No native Electrobun window/install/launch or cross-platform result is claimed. Exact commands, host versions, screenshots, request logs, warnings, package paths, and residuals are in `planning/sprints/0062-v10-offline-interactive-html-desktop-preview/builder-evidence.md`.
- **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by separate Lead Developer disposition (2026-10-08). Accepted Sprint 062 Builder evidence and closed this sprint. Native launch/platform certification, non-Chromium testing, formal accessibility, cross-surface tolerance, >5,000-point end-to-end bounds, and valid chart-render failure injection remain residuals as recorded; none is promoted to a pass. This is not PDF chart integration, Sprint 063/064 completion, V0.10 integrated acceptance, release readiness, or publication.

## V0.10 Sprint 062 Architect Preparation (2026-10-07)

- Prepared the four Sprint 062 artifacts in `planning/sprints/0062-v10-offline-interactive-html-desktop-preview/` for offline interactive HTML charts and desktop live-preview integration.
- Sprint 061 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by separate Lead Developer disposition. Sprint 062 consumes `echarts@6.1.0` and `createChartViewModel` with captured immutable unit descriptors; the shared model is implemented but no destination renderer has yet been wired.
- Sprint 062 owns standalone HTML runtime embedding, chart interactions/lifecycle, report-content sanitization, and both desktop preview iframes. The Sprint 060 external-link/meta-refresh navigation escape remains a failed security finding: keep scripts disabled until adversarial tests prove containment, then add only `allow-scripts` while retaining opaque origin.
- Actual Electrobun package/resource validation and other Sprint 060 evidence residuals remain unpassed unless directly verified in Sprint 062. Preparation claims no implementation or test result.

## V0.10 Sprint 061 Closeout (2026-10-07)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by Lead Developer disposition on 2026-10-07. The Lead Developer accepted Builder evidence and authorized closeout. The narrowly scoped additive immutable chart-emission unit/dimension metadata field and runtime snapshot tests were authorized and implemented.
- Added root `echarts@6.1.0`, immutable measurement descriptors, and one pure shared chart model. Root build passes; full suite passes (397 tests, 2 existing Windows-only skips); required scoped regressions pass (52 tests). No destination renderer was wired.
- Sprint 060 residuals remain unchanged and unpassed. Sprint 061 closeout does not claim V0.10 completion, destination integration, package/security/visual parity, platform certification, legal clearance, or release readiness.

## V0.10 Sprint 061 Architect Preparation (2026-10-07)

- Prepared the four Sprint 061 artifacts in `planning/sprints/0061-v10-shared-chart-model-openamx-theme/` for the approved shared ECharts chart model and OpenAMX theme implementation.
- Sprint 060 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by separate Lead Developer disposition and explicitly authorizes Sprint 061. Sprint 061 uses exact ECharts `6.1.0` and the shared root dependency placement as its implementation baseline.
- Sprint 061 owns the pure emission-to-options/model adapter, theme defaults, truthful accessibility/empty-state metadata, dependency addition, and focused model tests only. HTML/PDF/desktop integration remains in Sprints 062/063; production iframe scripts remain disabled while the Sprint 060 navigation escape is unresolved.
- Named Sprint 060 security, actual Electrobun packaging, generated ARIA, SVG ID stability, visual tolerance, size/performance, input-method, and render-failure residuals remain unpassed. This preparation claims no implementation or test results.

## V0.10 Sprint 060 Lead Developer Disposition (2026-10-07)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer approved the Sprint 060 contract and architecture proposals and authorized Sprint 061.
- Named residuals remain exactly as evidenced: untrusted external-link/meta-refresh navigation attempts from the opaque sandbox; ECharts generated ARIA reports null as `NaN` and DateTime as epoch values; actual Electrobun packaged-resource resolution was unavailable; raw SVG bytes vary due to generated IDs; cross-surface visual tolerance, larger end-to-end bounds, pointer/keyboard/touch behavior, and public chart-render failure diagnostics remain unverified.
- These residuals are not reclassified as passing or as cross-platform certification. Sprint 061 is authorized but has not started. No production dependency, renderer, iframe permission, limit, or report behavior changed in Sprint 060.

## V0.10 Sprint 060 Builder Evidence Submission (2026-10-07)

- Builder evidence and the completed proposal matrix are in `planning/sprints/0060-v10-echarts-rendering-contract-technical-gate/builder-evidence.md` and `blueprint.md`. Exact ECharts `6.1.0` probes passed on named Bun/Chromium/pdfmake fixtures; they do not approve a version or implementation.
- Security gate is failed: an external link and meta refresh initiated network navigation from an opaque `allow-scripts` frame despite CSP; built-in ARIA describes null as `NaN` and DateTime as epoch milliseconds. Actual Electrobun packaged-resource resolution remains blocked/unavailable.
- No production renderer, sandbox permission, dependency, lockfile, worker limit, chart semantics, or export behavior changed. Existing focused renderer/PDF/presentation tests passed (26 tests); DOCX is unchanged baseline only.
- Historical Builder status at submission: Lead Developer disposition pending; Builder recommended keeping the gate blocked. This was superseded by the separate disposition above.

## V0.10 Sprint 060 Architect Preparation (2026-10-07)

- Prepared the four Sprint 060 artifacts in `planning/sprints/0060-v10-echarts-rendering-contract-technical-gate/` from the V0.10 master plan for the ECharts rendering contract and technical feasibility gate.
- Sprint 060 has no sprint dependency and can proceed independently of the separate final V0.9 disposition. It does not implement production rendering, change iframe permissions, add runtime dependencies, or authorize an architecture alternative.
- The pack requires executable chart/null/unit/interaction/accessibility/print/security contracts and isolated offline browser, Bun SVG, pdfmake/PDF, and desktop packaged-resource evidence. Results and residuals remain pending Builder work and explicit Lead Developer gate disposition.
- Sprint 061 remains blocked until that disposition explicitly approves the contract and architecture. No V0.10 implementation or feasibility result is claimed by this preparation.

## V0.9 Sprint 059 Builder Verification (2026-10-07)

- Added test-only `vscode-textmate`/`vscode-oniguruma` dependencies and a host regression that executes the actual grammar. Corrected TextMate recovery for unterminated single/double strings, string interpolation, and nested expression braces at end-of-line; narrative interpolation retains its exact `}}` boundary. The real tokenizer confirms executable/inert fence separation and valid fence-length handling.
- Root build passed; root tests passed (377, 2 Windows-only skips, 1,875 expectations). VS Code compile and Linux host suite passed (22 tests); desktop RPC, 28 desktop unit tests, 2 Help UI tests, and the representative run/export/HTML example checks passed.
- One bounded Hutch wrapper attempt stopped in `hutch electrobun prepare` at 510 seconds (exit 124/SIGTERM), before `vue-tsc`; `build:web` wrapper was not run. Direct Vue typecheck, Vite build, worker bundle, Sharp runtime copy, and PDF font copy passed separately and do not imply wrapper success.
- Historical Sprint 053/054/057 Windows residuals remain separately unpassed. No native/platform certification or release readiness is claimed.
- Builder evidence is in [Sprint 059 Builder evidence](sprints/0059-v09-final-acceptance-verification-closeout/builder-evidence.md). Sprint 059 closeout and final V0.9 acceptance remain pending a separate Lead Developer disposition; no platform certification or release readiness is claimed.

## V0.9 Sprint 059 Architect Preparation (2026-10-07)

- Prepared the four Sprint 059 artifacts in `planning/sprints/0059-v09-final-acceptance-verification-closeout/` as a verification-only final V0.9 acceptance gate after Sprint 058.
- Sprint 058 is **COMPLETE / APPROVED**. Its two accepted but unpassed verification residuals are actual TextMate tokenization and the stalled Hutch desktop wrapper checks. The pack requires real tokenization evidence and a bounded wrapper retry, with direct desktop checks reported separately.
- Updated the V0.9 master plan with a final closeout sprint. Sprint 059 adds no language or product feature scope; historical Sprint 053/054/057 Windows RPC/host failures remain distinct unpassed residuals and are not implementation targets.
- Builder evidence must request an explicit Lead Developer V0.9 disposition. Sprint 058 approval and Sprint 059 Builder completion do not imply final V0.9 acceptance, platform certification, or release readiness.

## V0.9 Sprint 058 Builder Implementation (2026-10-07)

- Corrected the demonstrated V0.9 editor gaps: shared completion now offers `dimension` and `unit`; the VS Code TextMate grammar recognizes those declaration keywords; and rename validation reserves both keywords. Added shared/VS Code coverage for imported dimension/unit identity, source ranges, references, hover, and unit rename.
- Updated the root README and V0.9 spec cross-links, added `docs/migrating-to-v0.9.md` for only the three approved compatibility changes, added an executable imported-measurement JSON/report example, and added bundled searchable V0.9 Help with UI and JSON-contract coverage.
- Focused regression suite passed (154 tests); `bun run build` passed; final `bun test` passed (377 tests, 2 Windows-only skips, 1,875 expectations). VS Code compile/test compile passed and Linux Extension Development Host passed 22 tests. Desktop RPC, direct Vue typecheck, direct Vite/worker/resource build steps, and Help UI (2 tests) passed.
- Desktop's Hutch wrapper stalled in `hutch electrobun prepare` for 7m47s before typecheck/build; the idle process was stopped. The wrapper gates are not called passing; their available local steps were run directly. The workspace has no TextMate tokenizer dependency, so grammar structure was inspected in a host regression but actual TextMate tokenization remains unverified.
- Sprint 053, 054, and 057 historical Windows failures remain separately recorded and unpassed. Exact changed files, host/results, capability matrix, and residuals are in [Sprint 058 Builder evidence](sprints/0058-v09-editor-parity-documentation-acceptance/builder-evidence.md).
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED**, with the Hutch wrapper stall and unavailable TextMate-tokenizer run accepted as recorded, unpassed verification residuals. This closes Sprint 058 only; it does not claim final V0.9 acceptance, release readiness, native/platform certification, or publication.

## V0.9 Sprint 058 Architect Preparation (2026-10-07)

- Prepared the four Sprint 058 artifacts in `planning/sprints/0058-v09-editor-parity-documentation-acceptance/` for final cross-feature editor parity, user-facing specification/migration guidance, representative examples, bundled Help Center content, and integrated V0.9 verification.
- Required dependencies Sprint 053, Sprint 054, and Sprint 057 are **COMPLETE / APPROVED** by separate Lead Developer dispositions. Sprint 052 remains **ACCEPTED WITH RECORDED RESIDUALS**; Sprint 055 and Sprint 056 are **COMPLETE / APPROVED**. Consume their approved behavior without changing semantics.
- Sprint 053's Windows VS Code host result (13 pass/6 fail), Sprint 054's Windows desktop RPC path-separator failure and extension-host result (15 pass/5 fail), and Sprint 057's separate Windows desktop RPC path-separator failure and extension-host result (15 pass/5 fail) remain unpassed residuals. Preserve each sprint's own evidence; none is reported as a pass or silently treated as a new functional defect.
- The approved V0.9 language contract and Sprint 051 technical appendix remain authoritative. No new language/business-rule question is open for this preparation. Builder must record a reproducible conflict and request Lead Developer direction before any semantic change.
- Sprint 058 is prepared for Builder handoff only. Preparation does not claim implementation, integrated verification, final V0.9 acceptance, or release/platform certification.

## V0.9 Sprint 057 Architect Preparation (2026-10-06)

- Prepared the four Sprint 057 artifacts in `planning/sprints/0057-v09-measurement-data-reporting-integration/` for external JSON/CSV measurement input/output, restricted unit-expression validation, schema and desktop data-editor integration, unit-aware tables/charts, and HTML/PDF/DOCX reports.
- Sprint 056 is **COMPLETE / APPROVED** by Lead Developer disposition dated 2026-10-06. Reuse its measurement value/runtime descriptor and Sprint 055 registry; do not redefine arithmetic or unit identity.
- Sprint 056's Windows Extension Development Host result (15 pass/5 fail: four `EBUSY` cleanup failures and one drive-letter casing assertion) remains unpassed. The full-worktree whitespace finding is in unrelated `writing/2026-10-03_Computable_Documents.md`; Sprint 056-owned paths passed. Do not alter that unrelated file or report these residuals as passing.
- Sprint 057 depends on Sprint 056. Sprint 058 owns broad editor parity, migration documentation/help/examples, and integrated V0.9 acceptance; none is claimed by this preparation.

## V0.9 Sprint 057 Builder Implementation (2026-10-06)

- Implemented JSON/CSV measurement input and output, restricted visible-unit expressions, measurement input/output schemas, desktop in-memory data-editor inspection, and unit-aware table/chart/report snapshots. Sprint 055/056 runtime identities and values remain authoritative.
- JSON and CSV input/output follow the approved measurement object/text forms. Input diagnostics preserve JSON pointers or CSV record/field/row/column context, and schema metadata presents human-readable dimensions and visible units.
- Root build passed. Full root tests passed (373 tests, 1,829 expectations). Desktop typecheck and web build passed; focused desktop data-editor coverage passed (8 tests, 47 expectations). Desktop's broader RPC contract check failed one Windows path-separator assertion (`nested\\module.amx` versus `nested/module.amx`) in `desktop-app/tests/rpc-contract-check.ts:432`.
- The extension compile and test compilation passed, but its Windows Extension Development Host suite did not pass (14 passed/6 failed: five `EBUSY` temporary-directory cleanup failures and one drive-letter casing assertion). Sprint 056's separate 15/5 host residual remains unpassed.
- Sprint 057-owned and full-worktree `git diff --check` passed in this run. The prior Sprint 056 unrelated whitespace finding was not edited.
- Changed files, exact transport/schema shape, verification results, residuals, and the separate Lead Developer disposition request are recorded in [Sprint 057 Builder evidence](sprints/0057-v09-measurement-data-reporting-integration/builder-evidence.md). **Lead Developer disposition requested; the Builder does not self-accept Sprint 057.** No Sprint 058 or integrated V0.9 completion is claimed.

## V0.9 Sprint 057 Acceptance-Finding Fix (2026-10-07)

- Lead Developer acceptance testing found that a CSV input typed by an imported record with a dimension field (`NameplateData.PowerRating_MVA: ApparentPower`, cell `75 MVA`) failed with `AMX4003`. The master plan does not defer this, so it was fixed in Sprint 057. Per Lead Developer direction, record and function annotations, and their external unit text, resolve in the declaring module.
- Also fixed: narrative `{{measurement}}` rendered `[object Object]`, and imported dimension-typed functions failed with `AMX3001` (Sprint 056-owned; fixed with Lead Developer approval).
- Root build passed; full root tests passed (374 tests, 1,840 expectations). Desktop typecheck and the focused data-editor tests (8 tests, 47 expectations) passed. The extension compiled; its Windows host suite remained unpassed (15 passed/5 failed: four `EBUSY`, one drive-letter casing). Full-worktree `git diff --check` passed. **Lead Developer re-test and disposition requested; Sprint 057 is not self-accepted.**
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED.** The Lead Developer re-ran the acceptance scenario, confirmed that everything works as expected, and approved Sprint 057. The desktop RPC Windows path-separator assertion and the Windows Extension Development Host result (15 pass/5 fail) remain unpassed residuals; they are not reported as passing. Sprint 058 (editor parity, documentation, and integrated V0.9 acceptance) may proceed; no Sprint 058 or integrated V0.9 completion is claimed.

## V0.9 Sprint 056 Architect Preparation (2026-10-06)

- Prepared the four Sprint 056 artifacts in `planning/sprints/0056-v09-measurement-expressions-arithmetic-conversion/` for measurement attachment, typing, arithmetic/comparison, dimensional powers/roots, conversion, unit-aware functions, metadata preservation, and Sprint 053 interpolation integration.
- Sprint 055 is COMPLETE / APPROVED. Its dimension/unit metadata, exact SI library, identity rules, and metadata-only registry are the authoritative dependency input for Sprint 056.
- Sprints 053 and 054 are not direct dependencies. Sprint 053's measurement-to-string verification was deferred to Sprint 056; its Windows VS Code host suite remains unpassed (13 pass/6 fail). Sprint 054 is COMPLETE / APPROVED with Windows desktop RPC and VS Code host residuals still unpassed.
- Sprint 056 implementation and Builder evidence are recorded below. External data/report integration remains Sprint 057; broad editor parity and integrated acceptance remain Sprint 058.

## V0.9 Sprint 056 Builder Implementation (2026-10-06)

- Added measurement attachment/conversion parsing with approved precedence and original operator/unit source locations; static measurement vectors resolve through Sprint 055's visible dimension/unit metadata and runtime values retain physical scale plus display-unit factors/text.
- Implemented measurement-aware assignments, annotations, function/record/list/nullable preservation, comparisons, addition/subtraction, scaled multiplication/division and cancellation, signed literal powers, dimensional roots, aggregates/math functions, typed-empty measurement sum, and Sprint 053 interpolation text.
- Focused measurement/parser/evaluator/dimension/module/editor tests pass: 188 tests, 892 expectations across 6 files (the measurement file itself has 9 passing tests). Root build passes. Full root tests pass: 364 tests, 1,752 expectations. Desktop tests pass: 27 tests, 143 expectations; desktop typecheck passes.
- Extension compilation and test compilation pass. The Windows Extension Development Host reports 15 pass / 5 fail (four `EBUSY` cleanup failures and one drive-letter casing assertion); it remains unpassed. This matches the Sprint 055 residual and is not described as green.
- Full-worktree `git diff --check` reports an extra blank line at EOF in unrelated, concurrently modified `writing/2026-10-03_Computable_Documents.md`; that file was not changed by this Builder. `git diff --check` on Sprint 056-owned paths passes. No unrelated edits were reverted.
- Exact implementation details, commands, residuals, and unimplemented Sprint 057/058 scope are in [Sprint 056 Builder evidence](sprints/0056-v09-measurement-expressions-arithmetic-conversion/builder-evidence.md). **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The Lead Developer accepted Sprint 056 as complete. The Windows Extension Development Host and unrelated full-worktree diff-check residuals remain recorded and unpassed; no Sprint 057/058 or integrated V0.9 completion is claimed.

## V0.9 Sprint 055 Builder Implementation (2026-10-06)

- Implemented ordered dimension/unit parsing and checking, canonical base identity, normalized sparse vectors, finite positive unit scales, explicit imports/exports and `export { Name }` re-exports, and metadata-only registry construction in the existing module graph.
- Added the exact approved project-local `libraries/si.amx` inventory. Its test reads the authoritative Sprint 051 inventory table and checks declaration lines, exported counts, resolved scales/vectors, aliases, and exclusions.
- Root build passes; focused declaration/parser/module/editor tests pass (105 tests, 504 expectations across 4 files); full root tests pass (355 tests, 1,650 expectations); desktop tests pass (27 tests, 143 expectations) and desktop typecheck passes.
- Extension compile and test compilation pass. The Windows Extension Development Host result is 15 pass / 5 fail (four `EBUSY` cleanup failures and one drive-letter casing assertion); it remains explicitly unpassed. The known Sprint 053/054 Windows residuals remain separate and unchanged.
- Builder evidence is in `planning/sprints/0055-v09-dimension-unit-declarations-module-identity/builder-evidence.md`. **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The Lead Developer verified the evidence and approved Sprint 055. The Windows Extension Development Host failures remain documented as unpassed residuals; no Sprint 056/057 behavior or V0.9 completion is claimed.

## V0.9 Sprint 054 Architect Preparation (2026-10-06)

- Prepared the four Sprint 054 artifacts in `planning/sprints/0054-v09-one-based-list-access-safe-mutation/` for 1-based list reads, typed element access, statement-form append/insert/removal, safe atomic mutation, import/alias protection, loop snapshots, view isolation, and focused editor handling.
- Sprint 054 depends on Sprint 052, accepted with recorded residuals. Sprint 053 is accepted but is not a dependency; its Windows VS Code host result (13 pass, 6 fail) remains explicitly unpassed.
- Implemented the approved list contract across parser, checker, runtime, editor, formatter, and documentation. Builder test evidence and Windows-only desktop/extension residuals are recorded in `planning/sprints/0054-v09-one-based-list-access-safe-mutation/builder-evidence.md`.
- Root build and tests pass (345 tests); desktop typecheck/web build pass. Desktop RPC and VS Code host checks retain documented Windows path/cleanup failures.
- **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The user verified the implemented functionality and approved Sprint 054 closeout. Keep the documented platform test failures visible as residuals; they are not reported as passing checks.

## V0.9 Sprint 053 Architect Preparation (2026-10-06)

- Prepared the four Sprint 053 artifacts in `planning/sprints/0053-v09-string-escapes-expression-interpolation/` for approved string escape decoding and double-quoted AMX expression interpolation.
- Sprint 052 is ACCEPTED WITH RECORDED RESIDUALS. Its unconditional-checking/record implementation is the dependency baseline; five Windows VS Code Development Host failures remain explicitly unpassed and do not block Sprint 053.
- Sprint 053 owns string syntax, evaluation, diagnostics/source mapping, formatter/direct editor integration, and focused migration/tests. Measurement-to-string coverage is coordinated with Sprint 056; list and unit work remain out of scope.
- At preparation time Sprint 053 had not been implemented or tested. The Builder implementation evidence and separate Lead Developer disposition are recorded below.

## V0.9 Sprint 053 Builder Evidence (2026-10-06)

- Implemented approved string escapes and double-quoted AMX expression interpolation through the shared AST, parser, static checker, evaluator, formatter, editor analysis, and VS Code grammar. Single-quoted strings remain non-interpolating; invalid escapes/syntax use `AMX3006`, and invalid interpolation types use `AMX3007`.
- Added focused regression coverage for both-quote escape decoding, nested expression delimiters and strings, source mapping, static checks, scalar formatting, collection rejection, formatter stability, editor references/highlighting, and narrative/inert-fence isolation. Migrated only the positive `examples/kitchen-sink.amx` path literal to preserve its intended backslash.
- Root build passes; focused tests pass (140 tests/517 expectations); full root tests pass (333/1,388); desktop tests pass (24/126) and desktop typecheck passes. The extension compiles and its tests compile, but the Windows Development Host suite reports 13 passes and 6 failures (five `EBUSY` cleanup errors and one drive-letter case assertion). Do not describe the host suite as green; retain Sprint 052's original five-failure accepted residual separately.
- Exact commands, changed files, migration rationale, residuals, and Lead Developer disposition are recorded in [Sprint 053 Builder evidence](sprints/0053-v09-string-escapes-expression-interpolation/builder-evidence.md). The Lead Developer accepted and approved closing Sprint 053 on 2026-10-06. The Windows VS Code Development Host result remains unpassed; no downstream V0.9 completion is claimed.

## V0.9 Sprint 052 Builder Evidence (2026-10-06)

- Implemented unconditional static checking for direct evaluation, file-backed module graphs, shared editor analysis/completion, CLI paths routed through the module loader, and desktop worker/service paths. The only remaining `checkingActivated`-gated caller is a non-product Sprint 035 feasibility spike; the helper itself always returns `true`.
- Added canonical multiline `field = value` record constructors, balanced nested-expression collection, syntax rejection of constructor colons as `AMX3006`, formatter support/refusal behavior, and source-path preservation for editor parser diagnostics. Migrated only the affected positive examples, generated snapshot, and test fixtures; negative coverage remains.
- Focused tests pass (194 tests/730 expectations), root tests pass (322/1,345), root build passes, desktop tests pass (24/126), desktop typecheck passes, isolated release timeout test passes, and final `git diff --check` passes.
- VS Code extension compilation and test compilation pass, but its Windows Extension Development Host suite has 14 passes and 5 failures (four `EBUSY` temp cleanup failures and one drive-letter case assertion). Exact commands, full changed-file list, migrations, call-site audit, and residuals are recorded in [Sprint 052 Builder evidence](sprints/0052-v09-strict-checking-multiline-records-migration/builder-evidence.md).
- Separate Lead Developer disposition: **ACCEPTED WITH RECORDED RESIDUALS** (2026-10-06). The Windows VS Code host-suite failures remain visible as an accepted residual; they are not counted as a pass. No downstream V0.9 completion is claimed.

## V0.9 Sprint 051 Architect Preparation (2026-10-06)

- Prepared the Sprint 051 requirements, blueprint, acceptance criteria, and Builder handoff in `planning/sprints/0051-v09-language-contract-cross-surface-design/`.
- Sprint 051 is a documentation/design gate with no sprint dependency. It is responsible for converting the approved V0.9 contract into exact grammar/precedence, unit identity and canonicalization, finite SI inventory, aggregate/view edge cases, static-check boundaries, diagnostics, migration cases, and cross-surface ownership.
- At preparation time, the V0.9 scope and compatibility choices were approved in `docs/language-spec-v0.9.md`, while implementation-level contract details remained to be completed and reviewed. This entry is historical; the later Lead Developer approval is recorded below.

## V0.9 Sprint 051 Builder Contract Draft (2026-10-06)

- Added the reviewable contract proposal, exact conformance/migration cases, diagnostic proposal, empty/null presentation analysis, cross-surface audit, and Sprint 052–058 dependency handoff to the Sprint 051 `blueprint.md` appendix.
- Updated Sprint 051 requirements, acceptance, and handoff records to identify that appendix as the contract artifact; updated planning decisions/questions to distinguish Builder proposals from approved rules and retain named Lead Developer review gates.
- This entry records the Builder draft submitted before Lead Developer review; the approval below supersedes its pending-review and blocked-gate status.
- No production source, examples, tests, language documentation, or bundled help were edited. No V0.9 feature was implemented or prototyped, and no tests/builds were run or claimed.

## V0.9 Sprint 051 Lead Developer Approval (2026-10-06)

- The Lead Developer explicitly approved the Builder Contract Proposal in `planning/sprints/0051-v09-language-contract-cross-surface-design/blueprint.md`, including precedence, identity/canonicalization, SI inventory, aggregate/view rules, static/runtime boundary, diagnostic allocations, conformance/migration cases, and cross-surface/sprint handoff.
- The Sprint 051 technical contract gate is **CLOSED / APPROVED**. The approved blueprint appendix is the implementation design subordinate to the V0.9 language spec and master sprint plan; it does not change their approved scope.
- Sprint 051 completed its documentation/design deliverables only. No feature implementation, prototype, fixture migration, tests, or builds were performed or are claimed.
- Sprint 052–058 may proceed only according to their dependencies and approved scopes in the master plan. Sprint 051 approval does not assert that implementation has started or that V0.9 behavior exists.
- `planning/questions.md` records the resolved gate topics; any future scope change requires a new Lead Developer decision.

## V0.9 Sprint 052 Architect Preparation (2026-10-06)

- Prepared the four Sprint 052 artifacts in `planning/sprints/0052-v09-strict-checking-multiline-records-migration/` for unconditional static checking, multiline `=` record literals, focused migration of affected positive fixtures, and regression evidence.
- Sprint 051 is CLOSED / APPROVED. Sprint 052 is the first implementation sprint and owns strict checking and record syntax/migration only; Sprints 053 and 054 depend on its disposition, while Sprint 055 also depends on Sprint 052 as specified in the master plan.
- The approved V0.9 contract, Sprint 051 diagnostics and conformance matrix remain authoritative. Sprint 052 has not been implemented or tested by this preparation; Builder evidence and Lead Developer disposition remain pending.

## Windows Build and Deployment Test (2026-10-05)

- The project owner reports having tested building and deploying OpenAMX on a Windows machine.
- The Windows version, architecture, toolchain, source revision, artifact, exact deployment steps, and observed outcome were not provided. Record these details before using this report as target-specific release evidence.
- This report does not by itself establish a Windows x64/arm64 release bundle, installer inspection, or completion of the documented native install/launch acceptance checks. The release target matrix and other release-readiness gates remain unchanged.

## V0.8 Sprint 050 Architect Preparation (2026-10-04)

- Prepared the four Sprint 050 artifacts in `planning/sprints/0050-v08-repeat-release-acceptance-runbook/` for integrated available-host release acceptance, two-version/same-version repeatability fixtures, adversarial failure/recovery cases, and the consolidated `docs/releasing.md` operator runbook.
- At Sprint 050 preparation, Sprint 049's Lead Developer disposition was pending. That gate is resolved by the closeout disposition below; Sprint 048 remains COMPLETE / APPROVED with its remote-target/self-containment residuals visible.
- The retained Sprint 048 0.8.0 Linux x64 bundle records commit `1a9585a24b5ec3c69afbccab0501e46752cbd104`; Sprint 049's dirty extension/source candidate is from different commit `b92f6021284a58213641287043989267ebf387a5`. The real bundle was deliberately not collected. Sprint 050 must preserve both records, use matching clean committed artifacts for real collection, and use disposable fixtures for multi-version tests.
- Full AGPLv3 terms are now in root `LICENSE.md` and are present in the 8-file VSIX. License-owner confirmation of Marketplace metadata for the dual-license offer and required third-party notices remains unresolved; production verify/publication readiness stays blocked until resolved. No real GitHub release or Marketplace upload has occurred.

## V0.8 Sprint 050 Builder Evidence (2026-10-04)

- Added the single operator runbook at [docs/releasing.md](../docs/releasing.md) and disposable two-version/same-version repeatability, stale-version, incomplete-bundle, and no-credentials tests. Exact commands, outcomes, hashes, warnings, host details, and residuals are in [Sprint 050 Builder evidence](sprints/0050-v08-repeat-release-acceptance-runbook/builder-evidence.md).
- Builder verification: release tests pass (41 tests, 141 expectations); root build passes; repository-owned root tests pass (260 tests across 18 files); desktop RPC/typecheck/web build/UI checks pass; extension Development Host passes 19 tests; release adapters type-check; retained 0.8.0 bundle checksums pass; all three package manifests match `HEAD` hashes.
- No fresh production build/collection/native install was performed: the worktree is dirty, the retained `0.8.0/linux-x64` destination exists and records commit `1a9585a24b5ec3c69afbccab0501e46752cbd104`, no other stable version is authorized, and license/notices readiness remains blocked. No retained output was modified. Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified.
- The Builder's pending recommendation at the evidence checkpoint is superseded by the Lead Developer disposition below.

## V0.8 Sprint 049-050 Lead Developer Closeout (2026-10-04)

- By explicit Lead Developer direction, Sprint 049 is **COMPLETE WITH RECORDED RESIDUALS** and Sprint 050 is **COMPLETE WITH RECORDED RESIDUALS**. Sprint 050's Sprint 049 entry gate is satisfied; criterion-by-criterion closeout is recorded in the Sprint 050 acceptance file.
- The Lead Developer reports all features were tested and results are satisfactory. This user-reported acceptance does not add missing host/session details or convert packaging/native/legal/publication checks not performed by the Builder into passes.
- Accepted sprint-closeout residuals include no fresh matching production assembly or newly authorized version/destination, no independent Sprint 050 native install matrix, no injected local assembly-staging failure, unresolved license-owner Marketplace/notice confirmation, no public GitHub/Marketplace publication, and five unverified desktop targets. Production release verification/publication remains blocked by license/notices.
- The follow-up PDF resource fix is committed at `366efcc560e65b36de0877e7e0e16742bd8d6c9e`; its build, resource-path inspection, PDF worker smoke tests, and updated test totals are recorded in Sprint 050 Builder evidence. The retained `releases/0.8.0/linux-x64` bundle remains unchanged.

## V0.8 Sprint 049 Builder Outcome (2026-10-04)

- Implemented `release:extension`, `release:collect`, `release:verify`, and explicit draft-only `release:publish`, with safe package/bundle inspection, full source provenance, checksums, immutable staging/promotion, and mocked GitHub retry/conflict coverage. Detailed evidence and exact results are in [Sprint 049 Builder evidence](sprints/0049-v08-extension-packaging-release-assembly/builder-evidence.md).
- Focused release tests pass (38 tests, 124 expectations); root build/full tests pass (283 tests across 26 files); repository-owned root tests pass (257 tests across 18 files); extension Development Host passes 19 tests; desktop RPC/workflow and typecheck pass. Release adapters type-check; `git diff --check` passes.
- The user supplied complete AGPLv3 terms in `LICENSE.md` during the sprint. Extension metadata uses vsce's supported `SEE LICENSE IN LICENSE.md`, and the local/package staging helpers include that file unchanged. The final package contains 8 files and vsce no longer emits the missing-license warning. The license owner has not confirmed the custom AGPL reference is the intended Marketplace metadata for the dual-license offer or whether bundled dependency notices are required. Verify/publication readiness remains blocked; Marketplace upload remains manual.
- The active tree is dirty at full commit `b92f6021284a58213641287043989267ebf387a5`; the existing Sprint 048 Linux x64 bundle records `1a9585a24b5ec3c69afbccab0501e46752cbd104`. It was not collected or modified. Fixture tests prove mixed provenance rejection and accepted-output preservation. The accepted extension release bundle must be built after the source changes are committed.
- Linux x64 remains the only packaged target; other requested native targets remain unverified. The Lead Developer-reported Sprint 048 install/launch disposition remains separate from the bundle's Builder-time `not_performed` record. No real GitHub release or Marketplace submission occurred. Sprint 050 repeat-release/runbook scope remains deferred.

## V0.8 Sprint 049 Architect Preparation (2026-10-04)

- Prepared the four Sprint 049 artifacts in `planning/sprints/0049-v08-extension-packaging-release-assembly/` for VSIX build/inspection, license/notices readiness, safe collection and verification of transferred bundles, explicit GitHub Release publication, retry/conflict handling, and focused evidence.
- **Status: ACTIVE; dependency dispositions satisfied.** Sprint 047 is COMPLETE WITH RECORDED RESIDUALS and Sprint 048 is COMPLETE / APPROVED by Lead Developer direction. Sprint 048's 0.8.0 Linux x64 bundle records source commit `1a9585a24b5ec3c69afbccab0501e46752cbd104`; collection must still verify matching version and full commit before accepting it.
- The repository currently contains `LICENSE.md` and `COMMERCIAL-LICENSE.md`, but `LICENSE.md` points to a separate full `LICENSE` file that is absent from the workspace inventory. The extension package lacks a license field and its README contains stale 0.6.0/no-license statements despite current 0.8.0 package metadata. Sprint 049 may use fixtures and proceed with packaging/collector implementation, but must not claim production verification/publication readiness until actual license and notice requirements are resolved.
- Extension packaging may proceed independently; collection/publication integration consumes only valid Sprint 048 bundles. Marketplace submission remains manual. Sprint 050 retains integrated repeat-release acceptance and the consolidated runbook.

## V0.8 Sprint 048 Architect Preparation (2026-10-03)

- Prepared the four Sprint 048 artifacts in `planning/sprints/0048-v08-desktop-packaging-target-evidence/` for evidence-backed native installer selection, `release:desktop`, clean-build provenance, fresh staging, artifact/resource inspection, transfer-ready target bundles, and available-host installation evidence.
- **Status: COMPLETE; approved by Lead Developer direction (2026-10-04), with remote target residuals.** Sprint 047 was dispositioned COMPLETE WITH RECORDED RESIDUALS and Sprint 048 implementation was authorized before proceeding. The Lead Developer now reports that the latest correct installer launches and the application works correctly.
- Builder evidence confirms the committed 0.8.0 Linux x64 `.tar.gz` bundle at `releases/0.8.0/linux-x64`; all bundle checksums pass. The earlier 0.6.0 installer failure was fixed by commit `0c05a42`, which removes the USTAR-incompatible unused header path and rejects overlong payload paths. The retained failed 0.6.0 target was not overwritten.
- The successful install/launch/functionality observation is Lead Developer-reported; exact OS/session, sample-preview actions, close/uninstall, and user-data observations were not supplied. The 0.8.0 build evidence JSON remains an accurate Builder record with `manualInstallLaunch: not_performed`; this disposition does not rewrite that evidence. Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified; no target is confirmed unsupported.
- Sprint 048 owns desktop installer packaging and target evidence. VSIX packaging, license/notices validation, multi-target collection, verification, and explicit publication remain Sprint 049; integrated repeat-release acceptance/runbook remains Sprint 050.

## V0.8 Sprint 048 Builder Progress (2026-10-03 to 2026-10-04)

- Implemented the root `release:desktop` command with clean committed source enforcement, stable-version/identity/host/prerequisite checks, a detached source worktree, unique per-target staging, accepted-output conflict/lock protection, Hutch installer and sidecar inspection, package resource validation, checksummed target bundles, and failure evidence that is not collectable.
- Current-host feasibility confirms Hutch `0.27.1` + pinned Electrobun `2.0.1` builds a native Linux x64 `.tar.gz` Setup installer and update artifacts from fresh source. Official Electrobun docs describe Windows Setup `.zip` and macOS `.dmg`, built on native hosts; those targets remain `unverified` here. Linux arm64, Windows x64/arm64, and macOS x64/arm64 are `unverified`.
- Fresh package inspection found and corrected a missing runtime resource: shared report preparation uses `sharp`, whose host-specific `@img/sharp-*` binding and libvips were omitted from the original desktop package. `build:web` now copies only the selected host-native packages into packaged resources, and release inspection rejects omissions.
- Native residuals at Builder verification: the initial stable install attempted before the `sharp` resource correction exited because the native binding was absent. The post-sharp 0.6.0 installer failed with `TarUnsupportedFileType`; commit `0c05a42` fixes the PAX long-path cause. A current-source dev package starts embedded Bun `1.4.0` without developer tools. Native preview/window/user-data checks were not performed by the Builder. The Lead Developer's subsequent report that the correct 0.8.0 installer launches and works is recorded separately as the acceptance disposition below. An earlier conservative uninstall preserved an unrelated user document and left a WebKit cookie DB.

## V0.8 Sprint 048 Release Version Authorization (2026-10-04)

- By explicit Lead Developer direction, version `0.8.0` is authorized for the next desktop build. `bun run release:prepare 0.8.0` synchronized root, desktop, and extension package versions; `bun run release:check` passes with Linux x64 host/packaging available and five other targets unverified.
- `bun run release:desktop` was attempted and correctly refused before the 0.8.0 manifests were committed; the Lead Developer then built/used the latest correct installer and reported that the app launches and works. The successful 0.8.0 bundle and acceptance disposition are recorded below. The failed `0.6.0/linux-x64` target remains retained and unmodified.

## V0.8 Sprint 047 Builder Outcome (2026-10-03)

- **Builder implementation and verification complete; Lead Developer disposition pending.**
- Implemented `bun run release:prepare <version>` and read-only `bun run release:check`. Preparation accepts stable semantic versions only, validates all three expected manifest identities/versions before writes, uses root `package.json` as authority, stages coordinated replacements, detects concurrent source changes, rolls back injected write failures, and is idempotent. Electrobun app version now derives from desktop package metadata; fixed name `OpenAMX Desktop` and identifier `dev.openamx.desktop` are preserved. VS Code local installation derives its VSIX filename from extension package metadata.
- Focused release tests pass: `bun test ./tests/release.test.ts` (13 tests, 48 expectations). Coverage includes invalid-input/source no-write, CLI synchronization from a path containing spaces, divergent manifest synchronization, idempotence, rollback, app-version derivation, six native OS/architecture mappings, unavailable prerequisites vs unsupported host, consistency reporting, Windows path joining and Windows command quoting.
- Source audit: root/desktop/extension manifests were all `0.6.0`. All three Bun lockfiles encode workspace identity and resolved dependencies, not package version; none required edits and no dependency was added/upgraded. Desktop packaging configuration copies `dist/index.html`, `dist/assets`, and `dist/jobWorker.js` to Electrobun's main-view/Bun resource destinations; Hutch selects frozen Bun install. `bundleCEF: false` is configured for Linux/Windows/macOS, but this does not establish self-contained runtime or installer support.
- Host observed: Linux x86_64, kernel `7.2.5-3-omarchy`; Bun `1.4.2`, Node `v24.14.1`, Hutch `0.27.1`. Bun, Hutch, Node and extension-local `vsce` are checked as prerequisites. No installer format is selected. Remote Windows/macOS and Linux arm64 targets remain `unverified`; no native installer, VSIX, installation, signing/notarization, or publication acceptance is claimed. Exact verification outcomes are in [Sprint 047 Builder evidence](sprints/0047-v08-release-contract-preflight-version-synchronization/builder-evidence.md).
- Sprint 048 native packaging/installer selection, Sprint 049 VSIX production/release assembly/publication, target certification, license/notices packaging validation and runtime self-containment remain open.

## V0.8 Sprint 047 Lead Developer Disposition (2026-10-03)

- **Disposition: COMPLETE WITH RECORDED RESIDUALS.** By explicit Lead Developer direction, Sprint 047 Builder implementation and verification are accepted for sprint closeout, and Sprint 048 is authorized to proceed.
- This disposition does not claim or certify an installer format, native package capability, runtime self-containment, native install/launch behavior, or any untested remote target. Linux x64 remains preflight-available only; Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified pending Sprint 048 evidence or native-host checks.
- Sprint 048 owns the recorded desktop packaging and target-evidence work; Sprint 049/050 boundaries remain unchanged.

## V0.8 Sprint 047 Architect Preparation (2026-10-03)

- Prepared the four Sprint 047 artifacts in `planning/sprints/0047-v08-release-contract-preflight-version-synchronization/` for the release command/manifest contract, root-authoritative version preparation, native target/prerequisite preflight, and focused evidence.
- **At handoff: ACTIVE; architect preparation complete and Builder handoff ready.** Sprint 047 has no sprint dependency. Sprint 046's Lead Developer disposition remains separate and is not inferred or changed by this preparation.
- At handoff, root `package.json` was designated the only version authority; desktop config duplicated `0.6.0` and extension `install-local` embedded a version-specific VSIX filename. Builder implementation below removes these maintenance points and records the lockfile audit.
- Sprint 047 owns only release contract/preflight/version synchronization. Native installers, VSIX packaging, collection, verification, and explicit GitHub publication are later-sprint work. Remote OS/architecture targets remain unverified unless actual native evidence or bounded official-toolchain evidence establishes otherwise.

## V0.7 Sprint 046 Architect Preparation (2026-10-03)

- Prepared the four Sprint 046 artifacts in `planning/sprints/0046-v07-help-center-integrated-acceptance/` for bundled Help Center JSON, preserved Vue interactions/command-registry shortcut ownership, viewport-bounded fixed-chrome dialog layout, focused UI coverage, and integrated V0.7 acceptance.
- **Status: ACTIVE; dependency gate satisfied by Lead Developer direction (2026-10-03).** Sprint 044 is dispositioned COMPLETE WITH RESIDUALS. Sprint 045 is explicitly authorized as a sequencing dependency for Sprint 046 with its documented residuals; this is not Sprint 045 acceptance. Native Electrobun/window behavior, actual app restart, and formal accessibility remain unverified and are not inferred.
- Sprint 045 browser evidence includes the requested layout/editor/runtime checks and screenshots, but native Electrobun window behavior, actual app restart, and formal accessibility were not verified. These remain evidence boundaries unless separately dispositioned.
- Help topic content/search data will move to a bundled offline JSON resource. Vue retains rendering, filtering, navigation, starter/diagnostic actions; shortcut metadata remains sourced from the command registry. The Help Center target is approximately 80% of the current viewport with fixed header/search/footer and independently scrolling content.

## V0.7 Sprint 046 Builder Outcome (2026-10-03)

- Implementation and integrated browser acceptance are complete; exact commands, artifacts, hashes, and residuals are in [Sprint 046 Builder evidence](sprints/0046-v07-help-center-integrated-acceptance/builder-evidence.md). Static Help topics, all previous search terms, and component-owned labels/release copy now import from bundled JSON. The UI suite verifies all nine IDs and terms, valid/unknown initial-section routing, local/offline content, command-registry shortcuts, and application-owned starter/diagnostic actions.
- Help dialog is 80vw by 80vh within viewport bounds. Header, search, and footer remain fixed; the body scrolls independently. At 1024x720 the measured frame is 819x576; the 1440x900 frame is 1152x720. Search/filter count changes do not alter frame or chrome geometry.
- Integrated Playwright: 6 tests passed across Sprint 044-046, including preview autosave freshness/pause/manual/resume, Sprint 045 pane/editor/runtime behavior, and Sprint 046 help behavior. Desktop RPC contracts, Vue typecheck, focused Playwright spec typecheck, production web build, and `git diff --check` passed. Production bundle contains the Help copy; Vite retains its existing >500 kB warning.
- Evidence host: Omarchy Linux x86_64, kernel 7.2.5-3-omarchy; Bun 1.4.2; Node 24.14.1; Playwright 1.63.0 / Chromium 153.0.8010.12. The fixture mounts production `App.vue`; no native Electrobun interaction, actual app restart, cross-platform check, or formal accessibility certification was performed. Sprint 045's sequencing authorization does not change its pending acceptance disposition.

## V0.7 Sprint 045 Architect Preparation (2026-10-03)

- Prepared the four Sprint 045 artifacts in `planning/sprints/0045-v07-workbench-viewport-editor-comfort/` for viewport-bounded workbench layout, independently scrolling panes, default-on persistent editor wrapping, editor-focused Tab/Shift+Tab indentation, runtime-drawer contrast, and focused browser evidence.
- **Status: ACTIVE; architect preparation complete and Builder handoff ready.** Sprint 044 established the delayed-preview regression and the Playwright/Vite UI test approach. Its Builder verification is complete; Lead Developer disposition remains pending. Sprint 045 may use the evidenced test foundation without treating browser evidence as native acceptance.
- Sprint 045 must preserve a user-resizable native window while constraining app content to the available viewport. Explorer, editor, and preview own their scrolling in desktop and adaptive layouts.
- Wrapping defaults on and uses a persistent device-local global preference. Tab/Shift+Tab indent/unindent only while CodeMirror has focus; normal focus navigation remains unchanged elsewhere.
- Runtime-drawer foregrounds must cover status, stage, diagnostics, links, muted text, and code across light/dark themes. Browser visuals supplement but do not imply native-platform or formal accessibility certification.

## V0.7 Sprint 045 Builder Outcome (2026-10-03)

- **Builder implementation and verification complete; Lead Developer disposition pending.** The adaptive page-growth defect was reproduced at 820x720 with `scrollHeight=3053` and corrected with a viewport-bounded shell, shrinkable tracks, and pane-owned scrolling. The final Playwright matrix passed at 1024x720, 1440x900, and adaptive 820x720, including independent explorer/editor/preview/runtime scrolling and bounded page dimensions.
- CodeMirror wrapping defaults on, persists as a global device-local preference, applies across two AMX documents, and survives browser reload. Tab/Shift+Tab use CodeMirror indentation only while focused; outside-editor Tab still traverses focus and the preference does not alter source text. Runtime drawer text/state foregrounds passed the automated 4.5:1 browser contrast check in light/dark palettes.
- Combined Sprint 044/045 Playwright suite passed **4 tests**; desktop RPC contracts passed with `Final active resources: []`; frozen lockfile, desktop typecheck, and production web build passed. Vite retains its >500 kB chunk warning. Five browser screenshots and SHA-256 values are recorded in [Sprint 045 Builder evidence](sprints/0045-v07-workbench-viewport-editor-comfort/builder-evidence.md).
- Evidence host: Omarchy Linux x86_64, kernel 7.2.5-3-omarchy; Playwright 1.63.0 / Chromium 153.0.8010.12; Bun 1.4.2; Node 24.14.1. No native Electrobun UI/window-resize or actual app-restart check was performed. Browser evidence does not claim native, cross-platform, or formal accessibility acceptance. Sprint 046 and unrelated backlog remain untouched.

## V0.7 Sprint 044 Builder Outcome (2026-10-03)

## V0.7 Sprint 044 Builder Outcome (2026-10-03)

- **Builder verification complete; Lead Developer disposition pending.** Sprint 044 has no sprint dependency. Detailed reproduction, code path, test results, browser proof, and limitations are in [Sprint 044 Builder evidence](sprints/0044-v07-preview-freshness-ui-test-foundation/builder-evidence.md).
- A deterministic delayed-worker regression confirmed the autosave/disk-hash race: autosave changed the active AMX file on disk while the current preview result was held, and the old freshness comparison marked it `superseded` despite unchanged active request identity/revision. The service now uses the trusted current disk hash only for a clean, open AMX source; dirty overlays and non-AMX inputs retain captured-hash checks. Project/document/input/settings/job/cancellation guards remain.
- The corrected delayed-worker service regression passes and proves source-derived output succeeds after autosave. Existing RPC cases continue to reject superseded document, input/settings, project-generation, tab-switch, and cancelled jobs. The browser UI test verifies iframe publication, invalid last-good retention, pause/resume/manual refresh, and a measured automatic debounce in the 400 ms contract window.
- The default preview debounce remains 400 ms (maximum contract remains 500 ms). Pause suppresses automatic work; manual refresh works while paused.
- The Sprint 042 Vite workflow harness mounts production `App.vue`; its original fake RPC was insufficient for repeatable freshness tests. Added `@playwright/test` 1.63.0 as a desktop dev dependency, with a pinned Playwright Chromium 153.0.8010.12 regression. Browser evidence is not native-platform or accessibility certification. The installer selected its Ubuntu 24.04 fallback on this Omarchy host.
- Native Electrobun IPC/window checks were not run. Builder service and browser-harness tests exercise trusted service and UI boundaries separately, not a native integrated host.

## V0.6 Sprint 043 Architect Preparation (2026-10-03)

- Prepared the four Sprint 043 artifacts in `planning/sprints/0043-v06-onboarding-ux-acceptance-release-record/` for onboarding/help, V0.5 session migration, integrated end-to-end acceptance, visual review, documentation alignment, and separate feature/release dispositions.
- Sprint 042 is COMPLETE by explicit Lead Developer direction (2026-10-03). Native window interaction and target-platform/Hutch/Office/license/accessibility certification remain separate residuals; acceptance direction does not invent host details.
- **100k data-editor performance policy adjusted by explicit user direction (2026-10-03):** the prior 3-second first-viewport and 100-ms grid-task numbers are no longer hard pass/fail limits for supported 100,000-row CSV/JSON table loading/editing. Sprint 043 still records measured timings, memory, long tasks, scrolling, editing/history, cancellation, and bounded fallback, and obtains explicit Lead Developer acceptance that the lossless experience is usable. Sprint 041's historical measurements remain unchanged and are not relabeled as having passed the superseded threshold.
- This adjustment applies only to the supported 100k data-editor interaction. Project listing, preview debounce, cancellation acknowledgement, and background analysis/validation/export budgets remain unchanged. No data-integrity, full-range access, cancellation, privacy, native, or release criterion is waived.

## V0.6 Sprint 043 Lead Developer Closeout (2026-10-03)

- **Disposition: Sprint 043 COMPLETE; V0.6 COMPLETE and approved for release with accepted exceptions.** The Lead Developer reports completing end-to-end testing of the integrated desktop app, accepts all residuals/gaps recorded for Sprint 043 as closed for V0.6, and directs that further work be captured as V0.7 requirements rather than extending Sprint 043 or the V0.6 plan.
- This explicit disposition accepts the missing repeatable fixture artifacts, mounted-grid cancellation and background-task measurements, remaining visual/keyboard/focus matrix, and qualitative 100k usability evidence gap. It does not recast unperformed checks as verified passes or infer host/session details not recorded in the evidence.
- Native macOS/Windows/native Ubuntu, Hutch packaging/launch, Office compatibility, licensing/Marketplace, formal accessibility, V0.5 report-mobile overflow, and VS Code apply-time action safety are accepted release exceptions, not certifications or publication claims. Follow-up requirements are in [V0.7 requirements](requirements-openamxV07.md).
- Root, desktop/Electrobun, and extension package versions are aligned to `0.6.0`. Release approval is recorded; publication and native certification are not claimed. See [Sprint 043 evidence and disposition](sprints/0043-v06-onboarding-ux-acceptance-release-record/builder-evidence.md).

## V0.6 Sprint 043 Builder Evidence (2026-10-03; historical Builder disposition)

- The Builder reported partial implementation pending Lead Developer closeout; the final disposition above supersedes that pending status. Added searchable bundled Help (project/workflow, AMX essentials, shortcuts, release notes, diagnostic privacy), two runnable offline starter sources, Preferences (theme/drawer/autosave), a capped diagnostic summary download, V0.5 session migration, desktop documentation/product-name alignment, and a responsive light/dark/system Help Center. Detailed outcomes and screenshot/hash record are in [Sprint 043 Builder evidence](sprints/0043-v06-onboarding-ux-acceptance-release-record/builder-evidence.md).
- Migration preserves only a validated safe `active` path and panel sizes, discards legacy `entry`, never auto-runs or overwrites source, and rewrites normalized state during restore. Direct RPC regression confirms zero worker creations, no opened tab for entry-only sessions, source-byte preservation, and `Final active resources: []`.
- Verification: root `bun run build` passed; root `bun test` passed **245 tests, 0 failures, 1,104 expectations across 25 files**; desktop-owned tests passed **23 tests, 0 failures, 126 expectations across 6 files**; direct desktop RPC contracts passed; pinned Vue typecheck, Vite production build, frozen-lock install, and `git diff --check` passed. Vite 6.4.3 reports JS `2,688.15 kB` / `835.84 kB gzip`, CSS `639.21 kB` / `108.91 kB gzip`, and its existing `>500 kB` chunk warning.
- Fresh performance sample: 100 project files listed in **0.53 ms** (Linux x86_64, Core Ultra 9 285H, 16 logical CPUs, 66,977,034,240 bytes RAM, Bun 1.4.2; performance script's Node compatibility version 26.3.0). Initial desktop component samples: CSV viewport/complete `476.4/479.0 ms` with a 290 ms task; JSON `365.7/369.7 ms` with 80/328 ms tasks; both rendered 11 rows. A clean JSON history sample measured `546.2/551.3 ms`; last-row edit, Undo, and Redo returned `777` -> `29.9` -> `777`. CSV virtual scrolling reached rows 99,990-100,000 across 4,800,012 px. A 100,001-row CSV fallback preserved exactly 2,469,882 bytes, 100,001 rows, and the last record. These timings are descriptive under the accepted policy; heap methodology and repeated-load stress samples are detailed in the evidence.
- The Lead Developer accepted the remaining evidence gaps for V0.6; available-browser captures remain VS Code integrated Chromium (VS Code 1.139.1, Chrome 150.0.7871.250, Electron 43.6.0), not Electrobun/native evidence. No native, Office, licensing/Marketplace, or formal accessibility pass is inferred.
- Desktop package/app display metadata no longer says “spike”; root, desktop/Electrobun, and extension package metadata now use `0.6.0`.

## V0.6 Sprint 041 Builder Outcome (2026-10-02)

- **Disposition: COMPLETE WITH RECORDED EXCEPTIONS by explicit user direction (2026-10-02); Sprint 042 is unblocked.** Production integration and focused behavior checks are complete. This does not claim the 100 ms responsiveness goal passed. See [Sprint 041 builder evidence](sprints/0041-v06-structured-csv-json-data-editor/builder-evidence.md).
- Browser checks confirmed 100k CSV/JSON virtual viewports, scrolling to CSV row 100,000, CSV/JSON grid cell edit/undo/redo, JSON tree edit/history, source-safe search/sort, row/field reorder, malformed JSON raw preservation, exact 100001-row CSV fallback, English visible labels, and no Han characters. Latest stable-row-key measurements: CSV viewport/complete `681/686 ms`, longest task `434 ms`; JSON `631/639 ms`, longest task `572 ms`, heap estimate `109.8 MB`; one JSON edit `1,205 ms` with an `862 ms` task. No native host or native IME acceptance is inferred.
- Verification: desktop `vue-tsc`, Vite production build, 7 focused data-editor tests (43 assertions), and RPC contracts passed; root build passed; full root suite passed **238 tests, 0 failures, 1,039 assertions across 23 files**; focused root input/output tests passed (15 tests, 68 assertions).
- New service regressions cover stale owner revisions, path/content-free diagnostics, and external close/autosave. The Lead Developer's manual checklist remains user-reported; exact OS/session, input method and per-check timings are unavailable. The browser was VS Code integrated Chromium, not the Electrobun app host.
- Sprint 042 may proceed using the Sprint 041 production contracts. Sprint 043 must revisit the measured 100k responsiveness exception; native, cross-platform and formal accessibility residuals remain separate.

## V0.6 Sprint 042 Builder Outcome (2026-10-02)

- **Builder implementation complete with recorded exceptions; Lead Developer acceptance pending.** Active-document live preview/Run, last-good stale state, pause/resume/manual refresh, runtime drawer progress/diagnostics, unified HTML/PDF/DOCX/JSON/CSV Export, path-free one-use native destination selection, atomic replacement, output IDs with Open/Reveal, and focused failure/cancellation coverage are implemented. Detailed commands, measurements, artifacts, hashes, and residual owners are in [Sprint 042 builder evidence](sprints/0042-v06-live-preview-runtime-drawer-export-parity/builder-evidence.md).
- Root build and full suite passed (**240 tests, 0 failures, 1,044 expectations across 23 files**); focused root input/output/report/module suites passed (**73 tests**). Desktop direct RPC contracts passed with `Final active resources: []`; package-pinned Vue typecheck and Vite build passed. Final Vite output after the package-free picker correction: JS `2,670.96 kB` / `831.08 kB gzip`, CSS `635.00 kB` / `108.12 kB gzip`, with the existing `>500 kB` warning. `git diff --check` passed before this planning update; rerun at close.
- Direct service evidence covers unsaved imported source and mapped inputs across all five formats, two explicit named outputs, invalid source/input/settings no-write, overwrite cancellation/races, private-path-free output state, worker cleanup, and injected pre-rename failure preservation for each writer. PDF serialization cancellation acknowledged in `0.29 ms` with worker close observed and preserved its existing destination. Browser/component harness verified stale-last-good, recovery, pause/resume, export/Open/Reveal presentation, and 1024x720 layout; preview success followed the stale transition in `401 ms` after the configured 400 ms debounce.
- **Native exception:** no direct Electrobun window/host interaction was performed. Save picker/overwrite and Open/Reveal are covered through injected service callbacks; native Save/Open/Reveal, real OS overwrite consent, focus restoration, and populated explorer refresh remain with Lead Developer/native acceptance. No Hutch/package, target-platform, Office, license/Marketplace, or formal accessibility claim is made.
- Sprint 041's measured 100k CSV/JSON/edit tasks over 100 ms remain assigned to Sprint 043. This sprint did not measure that workflow or change its target. Sprint 043 must integrate-test the five-format workflow and native destination/actions, remeasure the 100k editor workflow, and explicitly disposition that exception.
- **Lead Developer bug follow-up (2026-10-03):** replaced the export save adapter's `zenity`/AppleScript/PowerShell subprocess calls with Electrobun's built-in native directory picker plus an editable basename in the Export modal. Bun still validates the basename and composed destination, keeps the full path private, confirms overwrite, and atomically commits only after preparation. No separately installed OS dialog executable/package is required. Desktop RPC, pinned typecheck, Vite build, `bun run build:web`, and `hutch electrobun build --env=dev` pass; the rebuilt Bun entry contains no `zenity` adapter. Direct native host interaction remains unverified.
- **Worker-close race follow-up (2026-10-03):** export commit is asynchronous after the worker posts its result; a subsequent `close` event was intermittently misreported as premature worker exit while the main process staged the atomic write. Jobs now record result receipt before export commit, and `close` is fatal only when no terminal result arrived. A deterministic worker-posts-result-then-closes RPC regression passes; desktop tests/typecheck and the development resource rebuild pass.

## V0.6 Sprint 042 Architect Preparation (2026-10-02)

- Prepared the four Sprint 042 artifacts in `planning/sprints/0042-v06-live-preview-runtime-drawer-export-parity/` for active-document debounced preview/Run, stale-last-good and cancellation states, contextual runtime details, unified HTML/PDF/DOCX/JSON/CSV export, safe destination selection, atomic writes, and Open/Reveal success actions.
- At Sprint 042 preparation, Sprint 041's measured 100,000-row JSON setup/edit long tasks exceeded the 100 ms target and were assigned to Sprint 043 for remeasurement/disposition. Sprint 043 later accepted the remaining evidence/usability gaps as V0.6 release exceptions; the historical timings are not marked as passes.
- Sprint 042 must consume the Sprint 036-041 identity, worker, project, settings, editor, and data contracts. Main-process-only destination checks and atomic commits, redacted private paths, and stale/cancelled no-write guarantees remain mandatory.
- Native Save/Open/Reveal and native window acceptance remain subject to direct host evidence; browser, mock, service, or WSL2 checks cannot close native platform/release gates. Sprint 043 may begin after format parity, cancellation/no-write, current active-document, and evidence records are complete.

## V0.6 Sprint 042 Lead Developer Acceptance (2026-10-03)

- **Disposition: COMPLETE by explicit Lead Developer direction.** The Lead Developer reports testing all functionality built in Sprint 042 and confirms every Sprint 042 requirement is met. This supersedes the Builder's pending-acceptance disposition above. See [Sprint 042 builder evidence](sprints/0042-v06-live-preview-runtime-drawer-export-parity/builder-evidence.md).
- The acceptance direction did not include OS/session details or a per-check result matrix; those remain unavailable and are not inferred. Sprint closure is not a claim of cross-platform native release certification, Hutch packaging acceptance, Office compatibility, or formal accessibility certification.
- At Sprint 042 acceptance, Sprint 041's measured 100k CSV/JSON/edit responsiveness exception remained assigned to Sprint 043. The final Sprint 043 closeout later accepted the remaining evidence/usability gaps as V0.6 release exceptions without changing the historical measurements.

## V0.6 Sprint 041 Builder Candidate Gate (2026-10-02)

- **Disposition: PRODUCTION INTEGRATION AUTHORIZED; SPRINT 041 IN PROGRESS.** By Lead Developer direction, select `vxe-table@4.22.3` for CSV and `json-editor-vue@0.19.2`/`vanilla-jsoneditor@3.13.0` for JSON. The isolated proof demonstrated Vue/Vite compatibility, virtual scrolling at 100,000 flat records, cell editing/history, JSON tree edits, invalid-raw preservation in a wrapper, and bounded worker termination. Production integration and remaining acceptance checks are now Sprint 041 work. See [Sprint 041 builder evidence](sprints/0041-v06-structured-csv-json-data-editor/builder-evidence.md).
- The 100,000-row browser sample reached the last rows with 10 rendered rows and a 1.13-1.49 second first-viewport measurement on this host. This is candidate/browser evidence, not production data-editor evidence. After enabling the English locale, the combined proof bundle measured 2,364.63 kB JavaScript / 724.48 kB gzip and 584.76 kB CSS / 99.46 kB gzip, with a Vite >500 kB warning; candidate-specific production deltas were not isolated.
- Verification: root `bun run build` passed; focused root JSON/CSV input/output tests passed (14 tests, 61 assertions); desktop direct RPC, Vue typecheck, and production Vite build passed. The full root suite reported **228 passed, 2 failed, 966 assertions across 22 files** while shared-worktree example edits were in progress. The hello-world source had its import/input declarations and ordinary-fence marker changed; the typed render captured an additional paragraph that the concurrent final source edit removes. No example or fixture files were changed by this task. `git diff --check` passed for tracked changes; untracked proof/evidence whitespace was checked separately.
- Lead Developer confirms the required tests were completed and behavior works as intended. No exact command, count, or output accompanied this confirmation; it is recorded as user-reported disposition and does not replace or alter the exact Builder results above.
- The Builder's initial browser IME probe was synthetic. The Lead Developer reports completing the manual host checklist successfully, with CSV and JSON editors working as expected. Exact OS/session, input method, and per-check timing details are **unavailable** and are not inferred; the report is not cross-platform or formal accessibility certification. No virtualization was hand-written. Production integration is authorized; the current production data-file shell and explicitly blocked private external-input route still require implementation.
- The isolated Electrobun 2.0.1 proof host is under `desktop-app/spikes/sprint041-data-editor-proof` with a separate app identity. Its locale now registers VXE's `en-US` dictionary before mounting. The browser-rendered empty grid says “No data yet” and a visible-text scan found no Han characters. The shipped `en-US` dictionary still contains untranslated strings in unrelated controls, so production integration must audit all user-visible grid labels and override any remaining non-English text.
- Remaining acceptance gates: measure production bundle impact, prove JSON array-of-record 100k behavior and exact raw-source-preserving larger fallback/trusted saves, and complete schema/privacy/autosave/conflict/stale-job tests. Keep the established strict parser and trusted autosave/conflict/job boundaries unchanged. Manual test steps are in [the test checklist](../desktop-app/spikes/sprint041-data-editor-proof/MANUAL-TEST.md); the Lead Developer reports these passed, with environment/timing details unavailable.

## V0.6 Sprint 039 Builder Outcome (2026-10-02)

- **Builder disposition: IMPLEMENTATION COMPLETE WITH RECORDED EXCEPTIONS; Lead Developer acceptance pending.** Sprint 038's final-acceptance dependency is resolved by the explicit Lead Developer closeout above. The final Sprint 038 manual matrix was not supplied, so its native/UI evidence is not independently claimed here.
- Added the active-document Inputs context with declared type/source/status, declaration and validation-diagnostic navigation, aggregate/fail-fast selection, native-picker Browse, Clear, contained-only explicit promotion, and a mapped-data open route. Session/per-run > local > project precedence is unchanged. Local selections remain absolute and machine-local with owner-only file mode; project promotion stores only a relative path after containment and symlink checks.
- Added revision-bound local/project configuration reads and structured writes. Writes preserve the other recognized config section, validate candidate mappings/report defaults, compare SHA-256 disk revisions, stage in the same directory, fsync, and atomically rename. Current-document report settings update only the YAML frontmatter report node through the YAML document API and existing buffer/autosave path; V0.5 identity fields, precedence, source-visible default, logo sanitation and accent fallback are reused.
- Focused verification: `bun test desktop-app/src/bun/configuration.test.ts desktop-app/src/bun/desktopSettings.test.ts tests/inputData.test.ts tests/reportPreparation.test.ts tests/reportIdentityCli.test.ts` passed (**27 tests, 0 failures, 146 expectations across 5 files**). Root `bun run build && bun test && git diff --check` passed (**220 tests, 0 failures, 953 expectations across 21 files**). Desktop `bun run test` passed all RPC groups and ended `Final active resources: []`; `bunx vue-tsc --noEmit` passed; `bunx vite build` passed (Vite 6.4.3, 1,916 modules, JS 736.95 kB / 253.62 kB gzip; existing >500 kB warning). VS Code `bun run compile && bun run test` passed **18 host tests**.
- **Recorded exceptions:** no direct native OS picker/logo interaction or populated workbench visual pass was performed; picker validation is service-tested with injected results only. Private mapped files outside the project are not opened in the data editor yet and return a path-free unavailable response; Sprint 041 owns the external structured-data editor route. Service/RPC tests cover picker cancel/supersession, config conflicts/no-write, private path/content redaction on mapping responses, current-buffer frontmatter and stale identities, but do not substitute for native UI acceptance. Native platform/package release and formal accessibility remain separate residuals.
- Sprint 040/041/042 may consume the typed settings snapshot and trusted mutation boundary. Sprint 041 must complete the explicitly mapped external-input data-editor flow without exposing private paths in general RPC state; Lead Developer/native acceptance must directly exercise the native picker before claiming that acceptance item passed.

## V0.6 Sprint 040 Architect Preparation (2026-10-02)

- Prepared the four Sprint 040 artifacts in `planning/sprints/0040-v06-amx-language-intelligence-refactoring/` for the shared pure editor-analysis boundary, exact executable-fence highlighting, completion, diagnostics, navigation, safe refactoring, CodeMirror integration, VS Code adapter parity, and focused evidence.
- Sprint 039 delivered typed settings snapshots and trusted mutation boundaries; Sprint 040 may proceed from the stable Sprint 036 overlay/job and Sprint 037 editor/shell foundations. Native picker and populated visual exceptions remain separate and do not authorize changes to editor authority.
- Sprint 040 must preserve the existing parser/checker/source-location authority, VS Code behavior, original UTF-16/CRLF/non-BMP locations, and no-evaluator/no-input-loading static-analysis rule. Unsupported or unlocated facts must be withheld rather than guessed.
- Sprint 041/042 may consume Sprint 040 only after shared-fact parity, exact fence highlighting, stale-safe navigation/refactoring, and the documented VS Code apply-time limitation are recorded. Structured data editing and final live preview/export remain outside Sprint 040.

## V0.6 Sprint 040 Builder Outcome (2026-10-02)

- **Sprint status: COMPLETE WITH RECORDED EXCEPTIONS by explicit Lead Developer direction (2026-10-02).** The Lead Developer verified the CodeEditor cursor-reset issue is resolved and directs Sprint 040 to be marked complete. Shared parser/checker-derived editor facts now live in `src/editor/`; VS Code and desktop consume those facts through host adapters. No grammar, evaluator path, input-value read, CLI semantics, or AMX language behavior was added.
- The desktop analysis RPC uses a contained reachable-module resolver with current open-buffer overlays, rejects stale active-path/revision requests, and returns bounded diagnostics, completion labels, exact AST-derived decorations, symbol identities, and deterministic actions. Trusted Bun rename preflights identity, reserved names, all affected disk hashes/conflicts and the rewritten static graph, then stages/backups and commits all changed modules or rolls back. CodeMirror maps original UTF-16/CRLF offsets to its normalized offsets at the component boundary; formatting and actions are undoable document transactions.
- VS Code range, completion-preparation, module analysis, navigation/reference, code-action, and rename adapters now use shared facts. The host suite passes 19 tests. Its new rename provider still returns a multi-file `WorkspaceEdit` without an apply-time document-version precondition; the VS Code 1.85 API limitation remains an explicit residual, not a stale-proof guarantee.
- Verification details, performance sample, browser/component observations, bundle delta, compatibility, unsupported spans, and residual owners are in [Sprint 040 Builder Evidence](sprints/0040-v06-amx-language-intelligence-refactoring/builder-evidence.md).
- Sprint 041 may consume the bounded graph/symbol/range/rename RPC contracts after reviewing the evidence. Sprint 042 may consume static diagnostic/completion/highlight identity and active-revision behavior. Neither may assume native Electrobun acceptance, complete nested-loop/function-body symbol locations, or VS Code apply-time safety. Structured data editing and live preview/export remain unclaimed.
- Lead Developer verification follow-up (2026-10-02): fixed CodeEditor caret reset during asynchronous buffer acknowledgements. The editor now keeps unacknowledged CodeMirror edits authoritative, ignores differing stale text props until the current text is acknowledged, and explicitly maps selection through legitimate external diff transactions. The delayed stale-echo browser regression typed `import` on a new AMX line and retained both the text and source cursor offset after an older acknowledgement.

## V0.6 Sprint 041 Architect Preparation (2026-10-02)

- Prepared the four Sprint 041 artifacts in `planning/sprints/0041-v06-structured-csv-json-data-editor/` for candidate proof/selection, virtualized CSV editing, JSON tree/array editing, raw/structured fidelity, schema diagnostics, explicit external-input editing, autosave/conflicts, cancellation, and measured 100,000-row behavior.
- Sprint 040 delivered the shared editor facts and overlay-aware static-analysis boundary. Sprint 041 may consume Sprint 036-040 contracts, but no grid/tree candidate is selected yet; the candidate proof is a hard gate and hand-rolled virtualization is prohibited.
- Sprint 039's external mapping route remains private and path-redacted. Sprint 041 owns the explicitly mapped external data-editor route and must not broaden it into general filesystem browsing or leak private paths/content.
- Sprint 042 may begin only after raw-invalid preservation, strict JSON/CSV compatibility, candidate/license/build evidence, 100,000-row viewport/edit/cancellation/memory measurements, external conflict handling, and stale-job/no-write behavior are recorded. Native release and formal accessibility residuals remain separate.

## V0.6 Sprint 038 Builder Interim Evidence (2026-10-01)

- **Disposition: IN PROGRESS.** The first lifecycle slice is implemented and directly verified: trusted picker-backed creation in an existing empty real directory, version-1 project/report scaffold rollback, configurable delayed autosave through the existing conflict-aware atomic writer, and ignored project-local trash/restore/empty operations. Evidence is in [Sprint 038 builder evidence](sprints/0038-v06-project-lifecycle-autosave-trash-recovery/builder-evidence.md).
- Direct desktop RPC tests pass the new creation, invalid-text autosave, and trash scenarios alongside the established authority, job, conflict, transition, and no-write suite. Vue typecheck and Vite production build pass; Vite reports the existing >500 kB chunk warning (713.15 kB JS / 247.12 kB gzip).
- Sprint 038 remains incomplete: safe external-input records/opening, complete enumeration policy, create/duplicate/folder/reveal operations, transactional AMX rename/move/import rewrites, nested trash/open-reference handling, recovery snapshots/startup flow, external-file autosave, conflict-resolution UI, and complete lifecycle shell routing are outstanding. Root `bun run build` and `bun test` pass (210 tests, 0 failures across 19 files, 895 assertions); direct native-host checks have not been run for this interim slice.
- Native menus/dialogs/window behavior, Hutch/package, target-platform, Office, license/Marketplace and formal accessibility remain unavailable or separate; no mock/browser/service result is claimed as native evidence.

## V0.6 Sprint 038 Builder Remediation Pass (2026-10-02)

- Fixed the generated starter report to declare `String` rather than unsupported `Text`, and added a static-analysis regression asserting the generated report has no diagnostics.
- Added artifact-based worker selection (`jobWorker.ts` when present, otherwise bundled `jobWorker.js`). The existing user worktree build/copy setup was preserved. The generated Electrobun development app contains `Resources/app/bun/jobWorker.js`, and a direct smoke request to that packaged worker completed a valid AMX `run` and returned its summary.
- Project listings now include bounded visible folder paths so empty folders appear in the explorer. Added an active-file Move / rename action and command-palette route, backed by a trusted Bun move operation that preserves file extensions, rewrites parser-located relative AMX imports for the moved source and contained dependents, checks disk revisions, stages replacements, rolls back failed commits, and invalidates project generation/jobs. Direct regressions cover nested imports, unsaved source/dependent buffers, symlink rejection, destination collision, stale-disk no-write, and successful execution after the move.
- Focused desktop RPC contracts pass; Vue typecheck and direct Vite build pass; root build and regression suite pass (**210 tests, 0 failures, 895 assertions across 19 files**). Vite retains its >500 kB chunk warning. Exact command/artifact evidence and remaining acceptance gaps are recorded in the Sprint 038 builder evidence.
- **Historical remediation disposition: IN PROGRESS.** At that checkpoint, external-input records/opening, Reveal/Open, generated-output actions, folder/nested trash and references, external autosave, complete conflict-resolution UI, move failure-injection/cancellation/drag verification, and direct manual/native UI retest remained open. This checkpoint is superseded by the final acceptance below.

## V0.6 Sprint 038 Final Acceptance (2026-10-02)

- **Disposition: COMPLETE by Lead Developer direction.** The Lead Developer reports that all Sprint 038 acceptance tests have been successfully completed and directs the sprint to be marked done. This supersedes the interim and remediation checkpoint dispositions above.
- The final manual acceptance matrix and exact per-test results were not added to the repository with that direction. Builder-run command results remain in the Sprint 038 evidence; this closeout does not claim independent native release/platform certification.
- Sprint 039's final-Sprint-038-acceptance dependency is satisfied. Sprint 039 retains its own implementation and acceptance gates.

## V0.6 Sprint 039 Architect Preparation (2026-10-01)

- Prepared the four Sprint 039 artifacts in `planning/sprints/0039-v06-input-mapping-report-settings-ux/` for the contextual Inputs panel, private/local/project mapping precedence, explicit contained promotion, conflict-safe configuration writes, scoped Report Settings modal, logo validation, frontmatter/config preservation, and revision-bound invalidation.
- The latest recorded Sprint 038 entry is interim and marked IN PROGRESS, despite the Builder handoff request stating completion. Sprint 039 documentation is prepared, but final Sprint 038 acceptance evidence remains a hard prerequisite for Sprint 039 implementation acceptance; it must not be silently inferred from the interim slice.
- Sprint 039 must consume Sprint 036 active-document/input-settings/job identity and Sprint 038 atomic/conflict/recovery boundaries. It must not implement general filesystem browsing, project lifecycle, AMX intelligence, structured data editing, final export, or onboarding.
- Native picker/window evidence remains unavailable from prior host records. Browser, mock, service, WSL2, or source-inspection evidence may support behavior but cannot close native acceptance or release residuals.

## V0.6 Sprint 039 Builder Gate (2026-10-02)

- **Historical disposition: BLOCKED BEFORE IMPLEMENTATION; superseded 2026-10-02.** At this checkpoint Sprint 038 had only interim evidence, so Sprint 039 correctly remained blocked pending the final acceptance gate.
- The local baseline has no trusted configuration-mutation/report-settings RPC: `resolveDesktopInputs` reads project/local files, while `setInputSettings` only updates in-memory run settings. The current direct contract tests do not establish conflict-safe project/local configuration writes, settings scopes, frontmatter preservation, or logo-picker behavior. No business-rule or authority change is approved by this blocked disposition.
- Baseline verification on 2026-10-02: focused root input/report tests passed (**16 passed, 0 failed**) for `tests/inputData.test.ts`, `tests/reportPreparation.test.ts`, and `tests/reportIdentityCli.test.ts`; `cd desktop-app && bun run tests/rpc-contract-check.ts` passed the existing typed RPC/webview boundary, Sprint 036/038, precedence/validation/current-buffer, conflict, privacy, and no-write contract groups, ending with `Final active resources: []`. These are baseline checks only, not Sprint 039 acceptance.
- Additional user-run desktop observations are recorded under `Testing Results` in [Sprint 038 builder evidence](sprints/0038-v06-project-lifecycle-autosave-trash-recovery/builder-evidence.md). They confirm that the Sprint 038 UI is not accepted: the generated starter fails static checking (`Text` is not a supported primitive), Run cannot resolve the worker in the built app, empty folders are not shown, rename/move controls are absent, preview does not follow the selected file, and autosave was not observed. The repository inspection confirms the invalid starter type, file-only enumeration, and a likely `.ts`/`.js` worker entry mismatch. The settings UI observation is a Sprint 039 limitation, not evidence that Sprint 039 has passed.
- The Lead Developer's final Sprint 038 acceptance direction resolves this entry blocker. Sprint 039 may proceed, beginning with focused precedence, promotion/containment, config merge/conflict/no-write, logo validation, frontmatter preservation, and revision-invalidation tests before UI wiring.

## V0.6 Master Plan and Product/UX Contract Ratified (2026-10-01)

- Added `planning/plan-openamxV06MasterSprintPlan.md` and `planning/openamxV06ProductUXContract.md` from the completed V0.6 product-discovery interview. The proposal contains nine sprints, 035-043, with no fixed date or sprint cap.
- V0.6 is a desktop UX-quality milestone: active-document live preview, complete project lifecycle, input/report settings, AMX intelligence, structured CSV/JSON editing, export parity, and onboarding/help. It preserves V0.2-V0.5 language and CLI semantics and does not claim native packaging or public-release readiness.
- The Lead Developer ratified the product/UX contract on 2026-10-01. No product-scope amendment was requested. The master sprint plan remains the approved roadmap.
- Sprint 035 is accepted with recorded exceptions and Sprint 036 is authorized. Native release, licensing, Office, deferred V0.5, and accessibility residuals remain as below.
- Separate residuals remain OPEN: native macOS/Windows/native Ubuntu and Hutch packaging/launch, broad Office, project license/Marketplace, V0.5 mobile report overflow, VS Code apply-time code-action remediation, and formal accessibility certification.

## V0.6 Sprint 035 Architect Preparation (2026-10-01)

- Prepared the four Sprint 035 artifacts in `planning/sprints/0035-v06-product-ux-contract-feasibility/` for V0.6 contract ratification, reviewable low-fidelity frames, feasibility proofs, candidate decisions, performance budgets, and the component/browser evidence harness.
- Sprint 035 is a gate and evidence sprint only. It must not implement the V0.6 workbench, project lifecycle, editor intelligence, structured data editor, settings, preview, export, onboarding, or recovery features. Production work begins only after the documented proofs and Lead Developer decisions are recorded.
- Required gate outputs are compatibility/state/flow/menu/token documentation; source-overlay and cancellation/worker proofs; native API, editor-analysis, CodeMirror, virtual-grid/JSON-tree, and test-harness comparisons; required viewport/theme frames; and host-relative performance evidence.
- Sprint 036 remains blocked until the active-document request identity, contained source-overlay boundary, and cancellable-job approach are accepted. Unavailable native/platform/viewer/formal-accessibility/release checks remain explicitly outside this sprint's acceptance.

## V0.6 Sprint 035 Builder Outcome and Lead Developer Acceptance (2026-10-01)

- **Disposition: ACCEPTED WITH RECORDED EXCEPTIONS by explicit Lead Developer direction (2026-10-01).** The Lead Developer ratified `planning/openamxV06ProductUXContract.md`, accepted the active-document request identity, contained source-overlay approach, and cancellable-job approach, and authorized Sprint 036. Builder evidence is in [Sprint 035 builder evidence](sprints/0035-v06-product-ux-contract-feasibility/builder-evidence.md), the contract traceability package in [contract evidence](sprints/0035-v06-product-ux-contract-feasibility/contract-evidence.md), and 36 low-fidelity frames in [the frame index](sprints/0035-v06-product-ux-contract-feasibility/frames/README.md). No design references were present in `planning/v06-design-inputs/`.
- Added an optional canonical/contained source overlay to `loadEntryModule` and focused tests; `bun test tests/modules.test.ts` passed (33 tests, 108 assertions). Existing CLI behavior remains on the no-overlay path. Bun Worker termination, VS Code-free local analysis, and frame harness interactions each have isolated evidence; their limitations are recorded and no technical approach is Lead Developer-accepted yet.
- Available-host perf sample: 100-file listing 0.462 ms; 100,000-row CSV parse/type-validation 79.345 ms, 1,388,899-byte fixture, 42,944,841-byte process heap delta. This is not a virtual-grid first-viewport measurement. First-viewport, debounce, end-to-end cancellation, and webview background-task budgets remain unmeasured.
- Native menus/Open/Reveal/save/focus/window lifecycle remain **UNAVAILABLE**. Owner: Lead Developer, to provide an SDK-enabled host. Impact: native behavior in Sprints 037-039 and 042 cannot be accepted from source inspection/browser evidence. Fallback: keep each native gate blocked until direct host evidence; this exception does not block Sprint 036.
- Historical Sprint 035 data-editor gate, superseded by the Sprint 041 production integration and completion-with-exceptions disposition above: the candidate is selected and integrated. The 100k responsiveness gap remains an explicit Sprint 043 follow-up; no hand-rolled virtualization.
- Full production worker cleanup/cancellation and end-to-end responsiveness remain unmeasured. Owner: Sprint 036 Builder, then Sprint 042 Builder. Impact: final live-preview/export performance acceptance remains open. Fallback: use accepted worker/job boundary and record any phase that cannot be terminated; do not report unverified latency as a pass.
- Desktop direct Vue typecheck and production Vite checks were blocked by the absent generated `.hutch/devkit`; no native packaging claim is made. The prior full root suite result was 196/205 before the Lead Developer corrected the CLI test working directories; the rerun result is recorded in the Sprint 035 evidence after verification.
- Native/release/accessibility/Office/license/Marketplace residuals remain separate and unverified. Sprint 036 is authorized only for its documented foundation scope; Sprint 041 and native-dependent acceptance retain their listed gates.

## V0.6 Sprint 036 Architect Preparation (2026-10-01)

- Prepared the four Sprint 036 artifacts in `planning/sprints/0036-v06-active-document-project-model-cancellable-jobs/` for the active-document operation model, request identity, contained source overlay, trusted cancellable jobs, in-memory data APIs, typed RPC contracts, and focused stale/no-write evidence.
- Sprint 035 authorized Sprint 036 after accepting the active-document identity, source-overlay boundary, and worker/job approach. Sprint 036 must now validate those boundaries against real preview/input/report pipeline work; the synthetic worker proof is not end-to-end cancellation acceptance.
- Native Electrobun behavior remains unavailable and is not Sprint 036 scope. Virtual-grid/JSON-tree selection and 100,000-row viewport proof remain blocked for Sprint 041. Missing generated `.hutch/devkit` continues to block direct Vue/Vite host checks when absent.
- Sprint 037 may begin only after Sprint 036 records a stable typed operation/RPC boundary, overlay regressions, real job cancellation/supersession/cleanup evidence, in-memory data API compatibility, and no stale response or output-write path.

## V0.6 Sprint 036 Builder Outcome (2026-10-01)

- **Disposition: COMPLETE WITH RECORDED EXCEPTIONS.** Implemented the active-document request identity/job operation path, production contained unsaved-module overlay use, trusted worker jobs, in-memory strict input inspection and schema/export metadata, and direct stale/cancel/no-write coverage. Sprint 037 may use the typed identity and job/RPC contracts recorded in [Sprint 036 builder evidence](sprints/0036-v06-active-document-project-model-cancellable-jobs/builder-evidence.md).
- The loader inspection mode uses the existing canonical module graph and overlay without evaluating AMX or writing data. `validate-data` returns bounded schema, export eligibility, validity, and diagnostics; parsed input values remain in the worker. Output destinations and atomic commits remain main-process-only. No AMX, CLI, or VS Code behavior changed.
- Verification on Omarchy Linux x86_64, Bun 1.4.2, Node 24.14.1, Electrobun devkit 2.0.1: root build passed; full root suite passed (**210 tests, 0 failures across 19 files**); focused root module/input/output suites passed (**48 tests, 172 assertions**); desktop direct RPC contract, Vue typecheck and Vite build passed (650 modules; 745.79 kB JS / 257.12 kB gzip); VS Code Extension Development Host passed (**18 tests**). Real preview/HTML/PDF/DOCX and large JSON cancellation measurements, process RSS caveat, command details, versions and artifacts are in the evidence record.
- A 3,250,001-character, 250,000-row JSON validation job acknowledged cancellation in 0.72 ms after being observed running; worker `close` was observed and no active resources remained. Repeated process RSS deltas varied from -17,141,760 to +22,085,632 bytes and are not isolated worker heap measurements. Worker termination is experimental and non-cooperative; cancellation does not interrupt an atomic rename already started. See evidence for phases and limits.
- **Recorded exceptions:** no native Electrobun menus/dialog/window checks or native release-host checks were available or attempted; native behavior remains with the Lead Developer/native acceptance owners. No grid/JSON editor candidate or 100,000-row viewport was selected or proved; that remains Sprint 041's gate. Hutch package/launch, Office, license/Marketplace and formal accessibility claims remain separate and open. Existing Vite >500 kB chunk warning remains.

## V0.6 Sprint 037 Architect Preparation (2026-10-01)

- Prepared the four Sprint 037 artifacts in `planning/sprints/0037-v06-workbench-shell-themes-menus-welcome/` for the focused workbench shell, explorer/tabs/content panes, runtime drawer, command registry, themes, responsive layout, welcome view, file-kind shells, and component/browser evidence.
- Sprint 036 delivered the active-document/job/RPC foundation and is complete with recorded exceptions. Sprint 037 must consume those typed contracts without reintroducing designated-entry state or duplicating trusted main-process authority.
- Sprint 037 does not implement project lifecycle/autosave/trash/recovery, Inputs/report settings, AMX intelligence, structured data editing, final preview/export UX, or onboarding completion. Those remain in Sprints 038-043.
- Native menus/dialogs/window lifecycle remain unavailable from the Sprint 035 host evidence and must remain explicitly blocked until direct SDK-enabled host proof. Sprint 038 may begin after shell interaction/state evidence is recorded and project-lifecycle boundaries are stable.

## V0.6 Sprint 037 Builder Outcome (2026-10-01)

- **Disposition: COMPLETE WITH RECORDED EXCEPTIONS.** The desktop shell now composes focused welcome, command-palette, explorer, tabs, AMX/non-AMX content, contextual preview, and runtime-drawer components through typed shell models while retaining the accepted Sprint 036 RPC/job authority boundary. Direct dividers, focus mode, bottom/right drawer docking, and machine-local theme/layout preferences are implemented; the legacy workflow strip and visible format-action buttons are removed.
- Desktop `bun run test` and `bunx vue-tsc --noEmit` passed. Direct Vite build passed with 47 modules and a 712.73 kB / 247.04 kB gzip JS bundle; the pre-existing >500 kB warning remains. Exact evidence is in `planning/sprints/0037-v06-workbench-shell-themes-menus-welcome/builder-evidence.md`.
- Browser-only Vite could not mount the production entry because the Electrobun bridge is unavailable; no screenshot or native-host behavior is claimed. Native menus/dialogs/window behavior remains **UNAVAILABLE**. Create/lifecycle/autosave/trash/recovery and complete browser acceptance harness remain Sprint 038/043 work. Sprint 038 is unblocked by the stable shell boundary.

## V0.6 Sprint 038 Architect Preparation (2026-10-01)

- Prepared the four Sprint 038 artifacts in `planning/sprints/0038-v06-project-lifecycle-autosave-trash-recovery/` for safe project enumeration, creation and file operations, transactional import rewrites, trash/restore, autosave, conflicts, crash recovery, guarded project/window transitions, and authority evidence.
- Sprint 037 delivered the typed shell boundary and unblocked Sprint 038. Sprint 038 must preserve Sprint 036 active-document/job identity and Sprint 037 command/state ownership while moving all project and persistence authority through trusted Bun services.
- Native menus/dialogs/window lifecycle remain unavailable from prior host evidence. Sprint 038 may implement and unit-test the native boundary, but direct native acceptance must remain unavailable or blocked unless an SDK-enabled host provides actual observations.
- Sprint 039 may begin only after project generation transitions, contained enumeration, atomic lifecycle operations, autosave/conflict rules, trash/restore, recovery, and no-stale-job/no-partial-write evidence are recorded. Inputs/report-settings work is not part of Sprint 038.

## Sprint 034 Builder Outcome (2026-10-01)

- Added the runnable typed example `examples/v05-asset-screening.amx`, tested project identity sample `examples/v05-project.json`, focused production CLI coverage, CLI version alignment, and CLI diagnostic path redaction. Report preparation now rejects decoded logo formats that do not match `.png`/`.jpg`; a regression found PNG bytes under `.jpg` were previously accepted.
- Verification: root build passed; full root suite passed (**200 tests, 857 assertions, 0 failures across 16 files**). Desktop direct RPC contract, Vue typecheck and Vite build passed (650 modules; existing 745.66 kB / 256.73 kB gzip warning). Extension compile and VS Code 1.85 host tests passed (**18 tests**); local VSIX package/install and installed-artifact host tests passed (**18 tests**). Exact environment, commands, artifact hashes and warnings are recorded in [Sprint 034 builder evidence](sprints/0034-v05-cli-docs-examples-acceptance-release-record/builder-evidence.md).
- F0-F6 fixture projects and representative reports were generated outside the repository under `/tmp/openamx-sprint034-review-PHuQ7n`; the documented end-to-end run/render/PDF/DOCX workflow succeeded. F4 invalid logos and F5 invalid metadata returned `AMX6001` and preserved pre-existing HTML sentinels. Generated files remain temporary and are not repository examples.
- **Sprint 034: COMPLETE. V0.5 feature milestone: COMPLETE/ACCEPTED WITH RECORDED EXCEPTIONS (2026-10-01).** The Lead Developer accepts the V0.5 feature set and defers the known pending items to V0.6. F1/F3 source-visible mobile overflow, unavailable named DOCX/native desktop review, Sprint 029 native/accessibility work, Sprint 030 editor/analysis/accessibility exceptions and the Sprint 033 apply-time guard limitation are not marked as passed. Accountable owner: Lead Developer / V0.6 backlog. Next action: plan and remediate/review these items in V0.6; recheck at V0.6 acceptance (calendar date TBD).
- **Release status remains OPEN independently:** native macOS/Windows/native Ubuntu, Hutch package/native launch, broad Office, project license and Marketplace publication remain unverified. V0.5 is accepted as a feature milestone, not released, release-ready or published.

## V0.5 Sprint 034 Architect Preparation (2026-10-01)

- Prepared the four Sprint 034 artifacts in `planning/sprints/0034-v05-cli-docs-examples-acceptance-release-record/` for V0.5 examples, CLI/docs/version alignment, full automated acceptance, Lead Developer visual review and final disposition. No Sprint 034 fixture, documentation, test or visual review has been performed by this preparation.
- Sprint 031 remediation/Sprint 032 automated exports and Sprint 033 direct-provider host/package checks are recorded as implementation evidence. Sprint 034 must independently generate F0-F6 review artifacts, record hashes/viewers/hosts and obtain the signed visual decision; automation, WSL2 direct builds and OOXML inspection do not substitute for unavailable visual/native checks.
- **Product gates identified at Architect preparation:** Sprint 029 native project/save/close and populated accessibility; Sprint 030 editor/analysis/accessibility exceptions; named PDF/DOCX viewer evidence; and Sprint 033's resolve-time-only WorkspaceEdit guard. The subsequent Lead Developer acceptance defers these as documented V0.6 work; they are not claims of passed evidence.
- **Separate release-engineering gates remain OPEN:** macOS 14+, Windows 11+, native Ubuntu 24.04+, Hutch package/native launch, broad Office/LibreOffice compatibility, project license and Marketplace publication. V0.5 feature status must be recorded separately; no release-ready/published claim is authorized by the Sprint 034 handoff.

## Sprint 033 Builder Outcome (2026-10-01)

- Implemented direct Node-host hover, definition, document symbols (including located record fields), identity-based references and a uniquely visible `show`-name quick fix. The read-only analyzer exposes validated contained import edges; providers use current open dependency buffers, exact parsed-token checks and original UTF-16 coordinates. Failed links and in-root symlinks withhold imported targets; duplicate declarations and shadowed loop uses do not acquire guessed targets. Existing formatting/completion/diagnostic lifecycle remains intact. No core, evaluator, input loader, desktop or dependency files were changed.
- Extension `bun run compile` passed; `bun run test` passed **18 tests, 0 failures** on VS Code Extension Development Host 1.85.0. Final `bun run compile && vsce package --no-dependencies --skip-license` produced `vscode-extension/openamx-vscode-0.4.0.vsix` (6 files, 77.75 KB; bundled JS 376.36 KB). `code --install-extension ... --force` succeeded and the installed artifact passed the same **18 host tests, 0 failures**. Tool versions: Bun 1.4.2, Node 24.20.0, local `code` CLI 1.139.1, installed vsce 3.9.2; host is Ubuntu 24.04 under WSL2 x64, not native Ubuntu. Host emitted a portal Settings interface warning and an unrelated ms-python proposal warning; neither failed tests. Local package is not Marketplace publication. Root build/tests were not rerun because shared core was not touched. `git diff --check` passed before this planning update; rerun at close.
- **Residual for acceptance review:** quick-fix results check current diagnostic, exact token and document version again at `resolveCodeAction`, but VS Code 1.85 `WorkspaceEdit` does not expose an apply-time document-version precondition; a resolved edit retained across a subsequent edit cannot be guaranteed stale-proof. The test checks refreshed requests after edits, not an already resolved edit applied after a later change. Nested loop and function-body uses with non-proven parser spans intentionally have no navigation. Sprint 034 should decide whether resolve-time guarding satisfies the action criterion or assign an apply-time guarded command/preview design; do not claim stronger safety. Project licensing and Marketplace remain OPEN.
- Sprint 029 native project/save/quit and populated accessibility acceptance stays OPEN, Sprint 030 is CLOSED with editor exceptions requiring separate remediation, Sprint 032 still needs named viewer/Lead Developer visual review, and native macOS/Windows/Ubuntu, Hutch, broad Office and license/Marketplace remain separate open tracks. No extension host result closes those gates.

## V0.5 Sprint 033 Architect Preparation (2026-10-01)

- Prepared the four Sprint 033 artifacts in `planning/sprints/0033-vscode-productivity-tooling-presentation/` against the approved Sprint 028 direct-provider contract. The Builder may implement hover, definition, document symbols, references and safe code actions through the existing Node extension host, preserving pure analysis and original UTF-16 locations. No Sprint 033 feature or acceptance is claimed by this documentation handoff.
- The Sprint 031 remediation and Sprint 032 PDF/DOCX integration below passed their recorded automated shared-preparation/export checks. Named viewer inspection and Lead Developer desktop/HTML/PDF/DOCX visual sign-off are still Sprint 034 gates; no broad Office or native platform proof is inferred. Sprint 033 depends on Sprint 028 only and does not have to wait for unrelated desktop verification.
- Sprint 029 native project/save/quit and populated accessibility acceptance remains OPEN; Sprint 030 is CLOSED with editor exceptions requiring a separately approved remediation follow-up before full V0.5 feature acceptance. Hutch/native target-platform, broad Office and license/Marketplace remain separate release-engineering residuals.

## Sprint 031 Remediation and Sprint 032 Builder Outcome (2026-10-01)

- The Lead Developer selected Option 1: remediate Sprint 031 before continuing Sprint 032. Added `src/renderer/reportPreparation.ts` as the sole trusted report identity/content preparation boundary. It validates selected project/frontmatter report fields, resolves field precedence and source visibility, resolves final narrative once against the evaluated environment, retains immutable source/view order, and is the only report-logo filesystem reader. `sharp@0.35.5` (Apache-2.0) verifies dimensions/frame limits and re-encodes a contained regular PNG/JPEG as bounded PNG bytes; data URIs, traversal, symlinks, malformed/missing/oversized assets and invalid config fail `AMX6001` before writes. White/low-contrast accent text falls back deterministically to neutral `#146C94`.
- HTML now serializes the prepared model through `renderPreparedHtml`; CLI and desktop main-process preview/save/export call preparation after their existing evaluated loader boundary. PDF/DOCX adapters accept only `PreparedReport`, so they cannot read config/assets/frontmatter or re-evaluate narrative. They render prepared organization/author/status/classification/footer, bounded local logo, ordered narrative/source/views, searchable PDF text and editable DOCX content/media. Existing V0.2 fixture output was preserved; the stale asset-fleet HTML fixture was synchronized with its source narrative.
- Focused proof passed: 13 tests / 80 assertions across shared preparation, PDF/DOCX structure, identity CLI no-write and existing CLI tests. Root `bun run build` and `bun test` passed (193 tests across 16 files); desktop `bun run test`, `bunx vue-tsc --noEmit`, and direct `bunx vite build` passed (650 modules; existing 745.66 kB / 256.73 kB gzip chunk warning); `git diff --check` passed. No Hutch command was run.
- Sprint 032 implementation is complete for the automated prepared-model and local export boundary. This is not a claim of tagged PDF/PDF-A, pixel parity, broad Office/LibreOffice compatibility, native macOS/Windows/native-Ubuntu or Hutch package/launch verification. No named PDF/DOCX viewer or Lead Developer Sprint 034 visual review was available here; hand representative prepared-identity outputs and these engine limitations to Sprint 034 for separate sign-off. Sprint 029/030 exceptions and native/Hutch, Office, license/Marketplace residuals remain OPEN.

## Sprint 032 Builder Gate Review (2026-10-01)

- **Disposition: BLOCKED before implementation.** Reviewed the required Sprint 028/031/032 contract and acceptance artifacts plus `renderHtml.ts`, `reportPdf.ts`, `reportDocx.ts`, `cli.ts`, and the desktop export service. No Sprint 031 Builder outcome or Lead Developer acceptance is recorded, and the controlling code falsifies the required shared-preparation boundary: HTML reads project config/assets itself, accepts raw `data:` logos, catch-to-empty suppresses invalid project JSON and silently omits invalid local logos; PDF/DOCX independently read raw frontmatter and each re-evaluate narrative interpolation. Desktop preview/export calls those separate functions directly.
- No Sprint 032 production code, dependencies, tests or export assertions were changed. Do not present PDF/DOCX branding as implemented or accepted, and do not copy the current raw-logo behavior into either adapter. The required next step is a recorded Sprint 031 remediation and acceptance that proves one immutable resolved identity/content model, strict diagnostics and contained sanitized PNG bytes, or an explicit Lead Developer dependency disposition naming the prerequisite remediation owner. The existing no-write/atomic export boundaries remain unchanged but have not been accepted as a substitute for this gate.
- Sprint 029/030 exceptions, native-platform/Hutch, broad Office, license/Marketplace and Sprint 034 visual-review residuals remain independently OPEN. This review ran no build/test suite because the Sprint 032 entry gate fails before implementation; `git diff --check` will validate this planning-only update.

## V0.5 Sprint 032 Architect Preparation and Sprint 031 Gate (2026-10-01)

- Prepared the four Sprint 032 artifacts in `planning/sprints/0032-branded-pdf-docx-export-presentation/` for format-native branded PDF/DOCX based on the approved V0.5 shared report boundary. This is documentation preparation only; no Sprint 032 export changes or acceptance are claimed.
- Sprint 031 code is present (HTML `report` header/source toggle, CLI `--project-root`, independent PDF/DOCX frontmatter source toggles), but the planning record has no Sprint 031 Builder outcome or Lead Developer acceptance. A local read found no shared immutable resolved report model: `renderHtml.ts` resolves config/logo itself, permits `data:` logos, falls back silently for missing/bad files and reads project JSON with a catch-to-empty fallback; PDF/DOCX separately read raw frontmatter. These are gaps against the Sprint 028/031 validation and shared-identity contract, not a safe input for branded PDF/DOCX. Sprint 032 implementation is gated on recorded Sprint 031 remediation/acceptance or an explicit Lead Developer dependency disposition with prerequisite owner; no completed feature acceptance is inferred from the Builder completion report.
- Sprint 029 native project/save/close and Sprint 030 editor exceptions remain open under their existing owners. Native macOS/Windows/Ubuntu, Hutch package/launch, broad Office compatibility and license/Marketplace residuals remain separate release tracks; Sprint 034 retains actual manual visual sign-off.

## V0.5 Sprint 031 Architect Preparation and Prior-Item Disposition (2026-09-30)

- Prepared the four Sprint 031 documents in `planning/sprints/0031-shared-report-identity-html-presentation/` against the approved Sprint 028 report contract. Sprint 031 Builder work is next: shared resolved identity/content model, portable config/overrides, safe local logo and branded offline HTML; Sprint 032 applies the model to PDF/DOCX. Sprint 031 has no Sprint 029/030 entry dependency and no report identity feature is claimed implemented by this preparation.
- **Resolved decision items (no longer blocking Sprint 031):** Sprint 028 identity/visual contract was approved; the Lead Developer explicitly dispositioned the Sprint 029 dependency for Sprint 030, approved CodeMirror and closed Sprint 030 with exceptions. These are decisions, not proof that Sprint 029 acceptance or every Sprint 030 criterion passed.
- **OPEN product acceptance:** Sprint 029 native Open Project/save-destination/window-close/quit and populated workbench/accessibility verification remain owned by the Sprint 029 desktop follow-up and Lead Developer native review. Sprint 030 AMX token highlighting, import-aware static analysis/completion, UI/RPC state coverage, revision-labelled export feedback and native IME/screen-reader/200% zoom proof remain exceptions requiring a separately approved desktop remediation owner before Sprint 034 can assert full V0.5 feature acceptance. Sprint 031 does not inherit or silently close these items.
- **OPEN separate release-engineering tracks:** native macOS 14+, Windows 11+ and native Ubuntu 24.04+ checks, Hutch package/native-launch reliability, broad Office compatibility, and project license/Marketplace remain unverified. Sprint 034 records their actual dispositions separately from V0.5 feature acceptance; no WSL2 or direct build substitutes for native evidence.

## Sprint 030 Lead Developer Closeout (2026-09-30)

- **Disposition: CLOSED by explicit Lead Developer direction, with acceptance exceptions.** The Lead Developer manually checked the integrated UI and reported that the CodeMirror editor works as expected. This approves the delivered editor experience on the available WSL2 host; it is not evidence that every item of the original Sprint 030 acceptance checklist passed. The delivered integration, pinned MIT packages, 745.66 kB / 256.73 kB gzip Vite bundle, focused desktop checks, root build and 188-test regression are recorded below. No Hutch verification is claimed, as directed.
- **Unfinished Sprint 030 criteria, not passed or waived by test evidence:** AMX-token highlighting inside exact executable fences (Markdown fencing alone is present); source-order/import-aware completion and pure local-link diagnostics; full UI/RPC tests of tab selection/undo/navigation, import and request ordering; explicit revision-labelled export state; and documented IME, screen-reader, true 200% zoom and target-native host proof. These need a separately assigned follow-up before claiming full V0.5 feature acceptance; Sprint 034 retains its own final manual visual review and cannot infer these checks passed. This closeout records the Lead Developer's decision to end the sprint with exceptions, not a change to the V0.5 contract.
- Sprint 029 stays **OPEN**: the native Open Project selection failure under WSL2 and unverified new-destination save picker/window-close/quit remain pending. The Sprint 030 dependency disposition allowed editor work; it did not close Sprint 029 or inherited V0.4 native/Hutch, Office, license and Marketplace residuals.

## Sprint 030 CodeMirror Integration (2026-09-30)

- Lead Developer approved the CodeMirror proof and selected it for desktop integration. Added the pinned editor/Markdown/search packages, replaced only the source textarea, retained the typed `updateBuffer` boundary, per-tab undo/selection/scroll states and an undoable minimal canonical-format edit, and exposed built-in find/replace. Active unsaved-buffer static diagnostics now refresh with revision/request guards separately from runtime feedback and can navigate to an opened contained file's original UTF-16 position without replacing dirty text.
- Focused desktop `bun run test` and direct `bunx vue-tsc --noEmit` passed after editor integration. Direct `bunx vite build` passed (650 modules; 745.66 kB JS / 256.73 kB gzip, compared with 130.73 kB / 46.02 kB before CodeMirror; >500 kB chunk warning). Root `bun run build` and `bun test` passed (188 tests, 778 assertions, 0 failures across 13 files); `git diff --check` passed. Actual workbench keyboard/IME/undo/navigation/native-host verification is pending. No Hutch command was run.
- **Sprint 030 remains OPEN:** Markdown fence coloring is not AMX token syntax highlighting; static completion/import-linking, source-navigation UI tests, full cross-format request-state tests, true native IME/screen-reader/zoom checks and 800x600 populated workbench inspection remain pending. Approval to use CodeMirror is not certification of those outcomes. Sprint 029 native Open Project, save and close residuals remain OPEN under the approved dependency disposition, and Sprint 034 owns final visual review.

## Sprint 030 Builder Partial Implementation and Editor Proof Gate (2026-09-30)

- Under the Lead Developer's explicit Sprint 029 dependency disposition, preserved original parser line/column on unsaved desktop diagnostics and added a direct file/line regression. The workbench now uses a shared request sequence across HTML/PDF/DOCX destination selection and export, clears old preview when a new preview/run begins, and rejects late cross-format export feedback. This is a focused feedback slice, **not** full Sprint 030 diagnostics/navigation/editor acceptance; UI transition tests, static import-linking and typed editor RPC remain pending.
- An isolated proof under `desktop-app/spikes/editor-proof/` uses `codemirror@6.0.2` and `@codemirror/lang-markdown@6.5.2` (npm metadata MIT for both; `@codemirror/view@6.43.13` MIT). The textarea and production desktop dependencies were not changed. Bun 1.4.2 installed 23 packages in the spike; Vite 6.4.3 built 27 modules, 612.01 kB JS (209.97 kB gzip), with a >500 kB chunk warning. Integrated browser proof: labeled textbox and line numbers rendered; focus, typing and undo worked; 6,001 lines stayed visible at 800x600 under reduced motion without horizontal page overflow. The spike is a Markdown-fence probe, **not** AMX language highlighting or complete native-editor proof.
- **Component adoption blocked pending proof:** Lead Developer/manual checks of IME composition, multiline selection/undo, keyboard shortcuts/find/replace, screen-reader label/navigation, true 200% zoom, resize/scroll and large-file ergonomics, plus actual Bun/Electrobun host rendering; record tool, OS, and results. If these fail, select a different maintained component before replacing the textarea. WSL2 browser evidence does not prove native release-host or formal accessibility certification. No Hutch command was run.
- Focused `cd desktop-app && bun run test` passed, including an unsaved CRLF/non-BMP diagnostic-location case; `bunx vue-tsc --noEmit`, direct `bunx vite build` (625 modules), root `bun run build`, root `bun test` (188 tests, 778 assertions, 0 failures across 13 files), and `git diff --check` passed. UI state-transition tests, complete Sprint 030 editor proof and native verification remain pending, as does Sprint 034 visual review. Sprint 029 remains OPEN independently.

## Sprint 030 Lead Developer Dependency Disposition (2026-09-30)

- The Lead Developer explicitly authorized Sprint 030 implementation while Sprint 029 remains OPEN. WSL2 manual retesting still finds native Open Project selection does not load the project, although Recent projects can restore it. This is a dependency disposition, **not** acceptance or a waiver of Sprint 029's create-new save picker, native window close/quit, Open Project workflow, or remaining accessibility/layout verification. These items must return for direct review before Sprint 034 acceptance; Recent projects is only a documented WSL2 editor-test workaround.
- Stop Builder Hutch checks as directed. Sprint 030 still needs its own editor component proof, typed current-buffer diagnostics/feedback, focused desktop checks and available direct builds before acceptance. WSL2/manual browser results cannot certify native release platforms or Sprint 029 functionality.

## Sprint 029 Native Project Selection Restoration (2026-09-30)

- Follow-up to the Open Project vs Recent observation below: selecting a known root through the native picker now reopens its validated saved entry/active tabs (without restoring unsaved text), and Vue displays the active document. Selecting a new root still lists contained `.amx` files without silently choosing an entry; the always-visible toolbar shows the discovered-file count or listing error. Re-selecting the current root refreshes the explorer without clearing dirty tabs.
- Direct desktop `bun run test` passed with a focused known-project pick/restore assertion; `bunx vue-tsc --noEmit`, `bunx vite build` (625 modules), and `git diff --check` passed. Await Lead Developer WSL2 retest of native Open Project and the original native save/close gates; no Hutch check was run. Sprint 029 remains OPEN and Sprint 030 implementation has not begun.

## Sprint 029 Open Project vs Recent Observation (2026-09-30)

- Lead Developer reports that selecting the project from Recent projects opens its files, while choosing it in the native Open Project dialog does not appear to load them. The two existing workflows differ: restore reopens the saved active tab, but a newly picked project lists `.amx` files without opening a tab. Added an explicit discovered-file count and next-file action to the always-visible toolbar status after a successful pick; listing failures remain visible. Direct desktop `bun run test`, `bunx vue-tsc --noEmit`, `bunx vite build` (625 modules), and `git diff --check` pass; no Hutch check was run.
- Manual gate still pending: after selecting a folder, confirm whether the toolbar shows `Project ready: N .amx file(s)`, whether explorer files appear and Open file becomes enabled, or instead report the toolbar error and Bun console selection count. Do not interpret the observed Recent-project restore as proof that native folder selection and project listing passed. Sprint 029 stays OPEN; Sprint 030 is not started.

## Sprint 029 WSL2 Folder Selection Follow-Up (2026-09-30)

- Lead Developer retest: Open Project displays the native dialog, but selecting a folder closes it without loading the project/files; the Sprint 029 manual acceptance workflow remains blocked. The SDK returns decoded string paths to the Bun picker; direct service tests alone do not establish what the WSL2 native dialog returned.
- Added a Bun-side selection-count message (no chosen path logged) and always-visible workbench status, including previously hidden project-listing errors. Direct desktop `bun run test`, `bunx vue-tsc --noEmit`, `bunx vite build` (625 modules), and `git diff --check` pass. Await the Lead Developer's next manual result: console `Project folder dialog returned N selection(s).`, toolbar project label and toolbar status after selection. Zero means native selection was reported as cancel; a positive count plus an error points to service/listing. No Hutch check was run and no Sprint 029 acceptance or Sprint 030 implementation is claimed.

## Sprint 029 WSL2 Manual Gate Observation (2026-09-30)

- Lead Developer launched the desktop app under WSL2: clicking Open Project displayed no folder picker; Open File stayed disabled, so none of the requested native/export/close checks could be performed. This is a failed first-workflow gate, not a cancel or pass.
- Corrected the first-project picker call to pass `homedir()` when there is no project root. The generated Electrobun 2.0.1 FFI calls `toCString(startingFolder)`, which dereferences `.endsWith()`; the previous explicit `undefined` option threw before opening a dialog. Direct `bunx vue-tsc --noEmit` and desktop `bun run test` pass after the correction. Native behavior is pending Lead Developer retest after restarting the rebuilt app; no Hutch command was run.
- Sprint 029 stays OPEN and Sprint 030 implementation remains gated until the project picker works and the remaining native acceptance checks are observed or the Lead Developer explicitly dispositions the dependency while keeping unresolved Sprint 029 items open.

## Sprint 029 Lead Developer Manual Check Gate (2026-09-30)

- Lead Developer will run the desktop app manually and provide observed results; do not run further Hutch checks as a Builder verification step. Hutch prepare/package reliability stays an inherited release residual and is not by itself a reason to hold Sprint 029 feature acceptance open. This does not turn an unrun native check into a pass.
- **CHECK GATE PENDING, Sprint 029 OPEN:** on each available target host, record OS/architecture, app launch path and pass/fail for: native export save panel selecting a new and an existing HTML/PDF/DOCX destination, Cancel, rejected invalid/outside/symlink destination and preservation of an existing file on invalid analysis; native window-close and app quit with dirty tabs through Save All, Discard All, Cancel, conflicting later tab, failed save and retry. On a populated two-tab project, check active vs entry, dirty dependency save-first, palette/shortcuts/focus, and reachable unclipped panels at 1280x720 and 800x600, including keyboard/zoom/screen-reader observations where available. Mark unavailable hosts and checks explicitly; do not substitute WSL2 for native Ubuntu.
- Once those observations are recorded, the Lead Developer may accept Sprint 029 against its criteria or explicitly authorize Sprint 030 with any remaining Sprint 029 blockers kept OPEN. No Sprint 030 editor implementation or completion is inferred from this manual-check request. Sprint 034 retains its separate final visual-review sign-off.

## Sprint 029 Option 1 Builder Follow-Up (2026-09-30)

- The Lead Developer selected option 1: finish Sprint 029's native picker and close/quit acceptance before Sprint 030 implementation. Added Bun-side OS-native save-panel commands (Linux `zenity`, macOS `osascript` `choose file name`, Windows PowerShell STA `SaveFileDialog`) for HTML/PDF/DOCX, retaining main-process destination validation and atomic writers; no addon was installed. The generated Electrobun 2.0.1 `will-close` event now vetoes native window close into the same Save All / Discard All / Cancel confirmation path as `before-quit`. Selection of new files, invalid suffix, cancellation and subprocess errors have direct contract coverage, not native UI proof.
- On Ubuntu 24.04.4 under Microsoft WSL2, Bun 1.4.2, Node 24.20.0, Electrobun SDK 2.0.1, Vite 6.4.3: desktop `bun run test` passed (direct RPC/adapter contract), `bunx vue-tsc --noEmit` passed, `bunx vite build` passed (625 modules); root `bun run build` passed, `bun test` passed (188 tests, 778 assertions, 0 failures across 13 files). A bounded `timeout 30s bun run build` stopped in `hutch electrobun prepare` (SIGTERM). No `zenity`, `yad` or Xvfb is available here, so the actual Linux save panel and native close/quit cannot be exercised. WSL2 is not native Ubuntu evidence.
- **Sprint 029 remains OPEN; Sprint 030 implementation remains gated.** Native release-owner checks must exercise new/existing path and cancel/invalid destination/no-write on macOS 14+ (arm64 and x64), Windows 11+ and native Ubuntu 24.04+ (with `zenity` available), then native window close and app quit with Save All / Discard All / Cancel, conflict, failed save and retry. Also resolve the Hutch package/native-launch blocker and the remaining Sprint 029 layout/accessibility acceptance. Do not infer Lead Developer acceptance from this implementation. Sprint 034 visual sign-off and V0.4 Office/license/Marketplace tracks stay separate.

## Sprint 030 Builder Gate Check (2026-09-30)

- **BLOCKED before implementation.** Sprint 029 remains OPEN: its approved changes do not constitute acceptance, and no Lead Developer disposition authorizing Sprint 030 with the remaining blockers was found. The create-new native save picker and actual native close/quit verification remain Sprint 029 work; the textarea, editor RPC, dependencies and tests were not changed for Sprint 030.
- Preparation only: reviewed the Sprint 030 contract and current workbench/RPC/service/test boundary. Registry metadata reports `@codemirror/view@6.43.13` as MIT, but it is not installed or selected. Bundle impact, Bun/Electrobun host behavior, keyboard/IME, selection/undo, screen reader, zoom, reduced motion, resize and large-file behavior have **not** been proven.
- Next decision belongs to the Lead Developer: either accept Sprint 029 after its native picker and close/quit evidence, or explicitly authorize Sprint 030 to proceed while retaining those Sprint 029 blockers OPEN. After that decision, run the full editor proof before installing or replacing the textarea. Sprint 034 still owns final visual review; V0.4 native/Hutch, Office and license/Marketplace tracks remain separate.

## V0.5 Sprint 030 Architect Preparation (2026-09-30)

- Prepared the four Sprint 030 documents under `planning/sprints/0030-desktop-code-editor-diagnostics-analysis-ergonomics/` for editor-component proof, source-aware diagnostics/formatting, current-buffer feedback and focused desktop tests. This is documentation preparation only; no editor implementation or Sprint 030 acceptance is claimed.
- Dependency gate remains OPEN: Sprint 029's changes were approved, but its acceptance remains open pending a compliant create-new native save picker and actual native close/quit verification. Before Sprint 030 implementation, the Lead Developer must record Sprint 029 acceptance or an explicit dependency disposition that preserves those blockers. Candidate feasibility research alone is not acceptance or authorization to relax the contract.
- Preserve Sprint 029's main-process tab/entry/RPC boundary, the Sprint 028 approved editor/accessibility rules and V0.2-V0.4 behavior. Sprint 034 retains final desktop/report visual review; V0.4 native platform/Hutch, broad Office and project license/Marketplace tracks remain independent open release residuals.

## V0.5 Sprint 029 Approved Follow-Up (2026-09-30)

- The Lead Developer explicitly approved an audited cross-platform native save picker in the Bun process and confirmed Save All / Discard All / Cancel for dirty project switch and quit, including implementation of a vetoable native close/quit hook. This authorizes implementation, not a webview path-field fallback or acceptance waiver.
- Typed Save All / Discard All / Cancel preflight now covers new/recent project switches and quit; a native message box handles the choice, and a generated-SDK `before-quit` veto holds programmatic quit until successful confirmation. Known later-tab conflicts block Save All before earlier writes; cancel, conflict and failed saves keep tabs and buffers open. Direct tests cover cancel, save-conflict, successful save, discard, stale project selection and restore. Native OS/window-close behavior has **not** been proven.
- The save-picker implementation remains blocked: generated Electrobun 2.0.1 has no save panel; `tinyfiledialogs-node@1.1.8` publishes no macOS x64 prebuild and its npm tarball has binary addons but no native source, so it was not accepted as an audited cross-platform option. Do not call existing-file export a create-new dialog. Sprint 029 acceptance remains OPEN pending a compliant picker and native verification.
- Follow-up verification on Ubuntu 24.04.4 under WSL2: Bun 1.4.2, Node 24.20.0, Hutch 0.27.1, Electrobun SDK 2.0.1. Desktop `bun run test` passed (188 assertion statements), `bunx vue-tsc --noEmit` passed, direct `bunx vite build` passed (Vite 6.4.3, 625 modules); root `bun run build` passed and `bun test` passed (188 tests, 778 assertions, 0 failures across 13 files). These checks do not establish native launcher/dialog/close behavior or Hutch packaging.

## V0.5 Sprint 029 Lead Developer Review (2026-09-30)

- The Lead Developer approved the changes made in Sprint 029. This approves the delivered implementation for review; it does not state that the open acceptance blockers below are waived or that Sprint 029's full acceptance criteria have passed. The native save-dialog, dirty project-switch/quit, and platform/visual verification items remain open pending separate disposition.

## V0.5 Sprint 029 Initial Builder Outcome (2026-09-30) — Superseded in Part by Approved Follow-Up Above

- Implemented typed Bun-side picker intents, canonical project tabs with independent active/entry, revision/dirty/conflict state, guarded save/reload/close, reachable dirty-import barrier, bounded/ordered explorer exclusions, private ten-root session restore/clear, and project-generation/edit-sequence guards. The basic Vue shell now offers explorer search/hierarchy, tabs/entry designation, named-command palette/shortcuts, bounded layout panels and focus modes. Sprint 030's full editor is **not** delivered. Existing direct report execution uses the designated unsaved entry buffer and saved dependencies; no webview disk/evaluator authority was added.
- **Acceptance remains OPEN.** The generated Electrobun 2.0.1 SDK provides `Utils.openFileDialog` for existing files/folders but no native save-file dialog. UI export can choose an existing validated output but cannot create a new report destination via native picker. Dirty project switch currently refuses the transition until tabs are handled individually; native quit lacks the contract's Save/Discard/Cancel flow. Native window/dialog/quit tests, fully populated multi-tab browser interaction, high-contrast/screen-reader/zoom review, and final Sprint 034 Lead Developer visual sign-off have not run. Do not hand this incomplete workflow to Sprint 030 as accepted; only the typed shell/tab boundary is available for parallel review.
- Direct verification on Ubuntu 24.04.4 LTS **under Microsoft WSL2** (`6.18.40.1-microsoft-standard-WSL2`, x86_64): Bun 1.4.2, Node 24.20.0, Hutch 0.27.1, generated Electrobun SDK 2.0.1. `cd desktop-app && bun run test` passed (155 assertion statements in the direct RPC script, including Sprint 029 picker/cancel, containment, dirty dependency, atomic save/conflict, session privacy/substitution and stale request checks); `bunx vue-tsc --noEmit` passed; `bunx vite build` passed (Vite 6.4.3, 625 modules). Root `bun run build` passed; root `bun test` passed (188 tests, 778 assertions, 0 failures across 13 files). Final `git diff --check` passed.
- Browser-only Vite preview with an injected Electrobun bridge shim showed the empty shell at 1280x720 (scroll width 1265, content height 774) and 800x600 (scroll width 785; narrow Export panel content height 873). A separate fake-RPC populated probe displayed two tabs with separate active/entry labels at 1280x720 (scroll width 1265, height 784); at 800x600 (scroll width 785, height 938), search no-match, filtered `Next tab` command, focus editor/exit and visible preview were observed. Escape returned focus to the mode invoker on a subsequent 800x600 empty-state check. Screenshots were captured in the VS Code browser tool, not persisted as release artifacts. Fake RPC is layout/command-rendering evidence only; it does not establish actual project/native picker behavior. `cd desktop-app && timeout 25s bun run build` terminated during `hutch electrobun prepare` (SIGTERM); no package/native launch result. Native macOS 14+, Windows 11+, and native Ubuntu 24.04+, Office round trips, license/Marketplace and Hutch package/launch gates remain open independently of the WSL2 results.

## V0.5 Sprint 029 Architect Preparation (2026-09-30)

- Prepared the four Sprint 029 artifacts in `planning/sprints/0029-desktop-workbench-shell-project-workflow/` against the Lead Developer-approved Sprint 028 V0.5 contract and visual-review manifest. Sprint 029 Builder implementation is next; no Sprint 029 feature or acceptance check is claimed by this documentation handoff.
- Scope: typed main-process native dialogs, contained searchable explorer, independent multi-file tab/entry/dirty/conflict handling, safe local recent/session restoration, resizable/focused workbench panels, command palette/shortcuts and focused desktop regression evidence. The full editor/component proof and richer analysis/feedback remain Sprint 030, which depends on Sprint 029.
- Sprint 031 report identity/HTML and Sprint 033 direct VS Code provider work remain separately eligible after the accepted Sprint 028 contract. The official V0.4 native platform/Hutch release checks, broad Office compatibility and license/Marketplace publication remain open residuals; Sprint 029 direct/WSL2 checks will not close them.

## Sprint 028 Accepted by Lead Developer (2026-09-30)

- The Lead Developer explicitly approved both the [V0.5 contract](../docs/language-spec-v0.5.md) and [visual-review checklist/fixture manifest](sprints/0028-v05-product-ux-branding-compatibility-contract/visual-review.md) on 2026-09-30. Sprint 028 is accepted as contract-only work, not implemented features. The contract covers all nine Sprint 028 acceptance items: additive version-1 identity and metadata; bounded offline logo/contrast; V0.2-V0.4 visible-source/default and one resolved report order; visual/accessibility tokens and format-native limits; desktop states/typed main-process authority; direct Node providers and CLI scope; manual fixtures/evidence; planning/residual gates; documentation-only verification.
- Approved identity choice: optional version-1 `report` object and report frontmatter mapping with exact fields/validation, CLI report/export `--project-root` opt-in without changing CLI inputs, explicit logo root and alt, fail-before-write invalid assets, visible source by default. The Sprint 028 gate is satisfied for Sprints 029, 031 and 033; their own acceptance remains required. Sprint 030 requires 029, Sprint 032 requires 031, and Sprint 034 requires 029-033 plus its own automated/visual sign-off. Sprint 030 editor component is selected only after its bounded accessibility/compatibility proof.
- Sprint 034 owns actual fixture construction and Lead Developer visual review across desktop/HTML/PDF/DOCX; Sprint 028 defines the evidence form and expected outcomes only. No V0.5 production behavior or platform/release evidence is claimed by this delivery. The native macOS 14+, Windows 11+, native Ubuntu 24.04+ matrix, Hutch package/native-launch reliability, broad Office compatibility, and license/Marketplace publication remain separate open release-engineering tracks.
- Verification: checked version-1 config and precedence against `desktopWorkflow.ts`, visible formatted source/order against the HTML/PDF/DOCX adapters and V0.4 specification, typed desktop RPC and direct Node-host provider boundaries against their owners, and historical V0.2/V0.3 source-location/input contracts. Cross-checked all nine Sprint 028 acceptance criteria and F0-F6 states against the contract and checklist. Documentation audit of five changed/new docs found zero broken relative links or unresolved placeholders; editor Markdown diagnostics for the two new files and new planning sections are clear (three pre-existing historical `questions.md` diagnostics remain). `git diff --check` passed. No production files, historical specs, builds or tests were changed/run because this is a documentation-only sprint.

## V0.5 Sprint 028 Architect Preparation (2026-09-30)

- Selected `planning/plan-openamxV05MasterSprintPlan.md` as the proposed V0.5 roadmap for this handoff. Customized the four Sprint 028 template artifacts under `planning/sprints/0028-v05-product-ux-branding-compatibility-contract/`. Sprint 028 Builder contract work is next; the authoritative V0.5 contract and visual-review checklist have not yet been written or approved.
- Sprint 028 is documentation-only: specify additive identity/project config, source visibility, local logo safety, accessibility and visual system, desktop/editor/VS Code/CLI behavior, compatibility and representative visual-review fixtures. No V0.5 production features are claimed. Sprints 029 and 033 may proceed in parallel only after Sprint 028 contract acceptance; Sprint 031 also depends on 028.
- V0.4 core functionality remains accepted for the current Linux/WSL2 host only, with the official native macOS 14+, Windows 11+, and native Ubuntu 24.04+ release-owner matrix OPEN. Hutch package/native-launch reliability, broad Office compatibility, and project license/Marketplace publication remain separate residuals; Sprint 028 does not close or weaken them.

## Sprint 027 Builder Outcome (2026-09-30)

- **Disposition: OPEN release status.** The V0.4 example and acceptance work are complete for the current Linux/WSL2 host, but the official native platform matrix remains unverified. The project is not claiming a final V0.4 release until direct native acceptance has been obtained for macOS 14+, Windows 11+, and native Ubuntu 24.04+; this repository records the verified current state and the residual release-owner gaps without overclaiming.
- Added the V0.4 example, documentation alignment, version metadata updates, and exact evidence capture for the audited acceptance state. The root package, extension package, and README are aligned to V0.4 metadata while preserving the truthful release wording: local verification is green, official release-owner approval remains open.
- Verification on this host: Ubuntu 24.04.4 LTS under Microsoft WSL2, x86_64; Bun 1.4.2; Node 24.20.0; Hutch 0.27.1; Electrobun 2.0.1. Root `bun run build` passed; full `bun test` passed with 188 tests, 778 assertions, 0 failures across 13 files. VS Code extension compile and host tests passed (12 tests). Desktop direct RPC check, Vue typecheck, and Vite build passed. These are valid Linux/WSL2 proofs only; they do not satisfy native Windows/macOS/Ubuntu release acceptance.
- Residuals retained: native platform acceptance remains open; Hutch package/native launch proof is still unavailable; office compatibility for DOCX remains a stretch risk; no license file or Marketplace publication has been added. These conditions remain explicitly recorded in the project status and are not waived.
- Final disposition: V0.4 core functionality is accepted for the current environment, but the official release remains OPEN until the release-owner matrix is directly validated on the actual target platforms.

## Sprint 026 Builder Outcome (2026-09-30)

- **Disposition: delivered stretch.** The Lead Developer explicitly approved the optional DOCX stretch on 2026-09-30 and confirmed that time was available to bring it into scope. The open Sprint 025 native platform matrix and Hutch package/launch residual remain recorded as core-release residuals and were not waived or weakened.
- Added shared local/offline `docx@9.8.1` report generation using the evaluated document and immutable view emissions. The adapter preserves narrative/source/view order and emits editable headings, paragraphs, bullet lists, declaration-order tables, captions, null/empty text, and static SVG chart images with a local PNG fallback. It never re-evaluates AMX or rereads inputs/modules.
- Added additive `openamx export docx <input> --out <path>` and desktop `exportDocx` main-process RPC/workbench action. DOCX destinations require exact lowercase `.docx`, existing parents, containment/conflict/symlink checks, complete preparation before writing, same-directory temporary files, atomic rename, cleanup, and existing-destination preservation on pre-rename failure.
- Dependency/license evidence: `docx@9.8.1` is MIT; test-only `jszip@3.10.1` is MIT. No remote content, macros, templates, fonts, or unverified assets are shipped. Embedded charts use generated local SVG and the library-required local 1x1 PNG fallback.
- Verification on this host: Ubuntu 24.04.4 LTS under Microsoft WSL2, x86_64; Bun 1.4.2; Node 24.20.0; Hutch 0.27.1; Electrobun 2.0.1. Root `bun run build` passed; full `bun test` passed with 188 tests, 778 assertions, 0 failures across 13 files; focused DOCX tests passed with 4 tests and 24 assertions; desktop RPC, direct Vue typecheck, Vite build, and `git diff --check` passed.
- Package inspection verified editable OOXML headings/paragraphs/lists/tables, report order, table content, relationships, SVG media, and PNG fallback. Native Microsoft Office/LibreOffice round trips, macOS/Windows/native Ubuntu checks, visual parity, and broad cross-platform Office compatibility remain unverified. DOCX remains non-blocking for V0.4 core acceptance.

## Sprint 022 Completion (2026-09-30)

- Sprint 022 is complete for its owned renderer, formatter, and direct VS Code authoring scope. `renderHtml` consumes immutable `Environment.viewEmissions`, places each shown view after its owning escaped AMX source at the original document position, and never re-evaluates the document or reads final bindings for view data.
- Added self-contained offline HTML tables with captions, scoped headers, typed stable sorting/null-last behavior, filtering, pagination, live states, safe payloads, and print-only original-order tables. Added accessible bar/column/line/scatter view figures with deterministic local SVG/data alternatives and print representations. No remote assets or PDF/export command was added.
- Extended direct provider completion/link visibility for V0.4 view names and contextual keywords/options. Added Extension Development Host coverage for source-visible view completion, static visualization diagnostics, and unsaved-edit clearing. Formatter behavior remains parser-valid and idempotent for V0.4 declarations and `show`.
- Focused verification: root renderer/formatter suites passed (20 tests, 63 assertions); focused view/runtime/CLI checks passed (7 tests, 34 assertions); browser report check passed for typed numeric sorting, filter no-match state, accessibility structure, and print markup; Extension Development Host passed 12 tests on VS Code 1.85.0.
- Required gates passed: root `bun run build`; root `bun test` (179 tests, 727 assertions, 0 failures across 9 files); extension `bun run compile`; extension `bun run test` (12 host tests); and `git diff --check`.
- Limitations recorded: browser verification used the integrated Linux browser and a temporary local report; cross-platform browser/print metrics remain unverified. Sprint 020 Hutch scripted command reliability and persistent WSL window checks remain residuals and are not claimed here. PDF generation, desktop workflows, DOCX, and Marketplace publication remain out of scope.
- Sprint 023 handoff: consume the stable HTML/static view presentation boundary and captured `ViewEmission` data for the shared offline PDF adapter. Verify approved font licensing or replace bundled fonts before embedding; do not add a second evaluation path.
- Sprint 023: Report-Ready PDF Export — Architect preparation complete; Builder execution is next. Sprint 022 is complete and its static view/data boundary is ready for PDF integration.
- Sprint folder: planning/sprints/0023-report-ready-pdf-export/

## Sprint 023 Builder Completion (2026-09-30)

- Delivered the shared offline pdfmake report adapter, additive PDF CLI command, safe destination validation, atomic same-directory writes, focused report/CLI tests, and planning evidence. The adapter consumes the existing evaluated environment and immutable V0.4 view emissions without a second analysis/evaluation/input/module read.
- Verification: root `bun run build` passed; focused PDF adapter/CLI checks passed (5 tests, 23 assertions); full `bun test` passed with 184 tests, 754 assertions, 0 failures across 11 files; `git diff --check` passed. Valid CLI smoke output was 15,889 bytes. Exact PDF byte identity is not claimed because engine metadata identifiers vary; searchable text, page count, page break, repeated headers, page numbers, row order, and repeated preparation content were inspected.
- Evidence limitations: Linux x64 under WSL2 only; permission failures, native Ubuntu/macOS/Windows, PDF/A, tagged accessibility, and pixel parity remain unverified. Roboto Apache 2.0 source-license evidence and the required notice disposition are recorded; pdfmake package metadata is MIT. No desktop UI/RPC, DOCX, Chrome fallback, HTML interaction, or VS Code provider changes were made.
- Sprint 024/025 integration boundary: invoke the exported typed report adapter from the desktop main process after the shared loader/evaluation barrier, passing a file-backed entry/current-buffer context and validated input mappings; keep path checks, filesystem authority, and RPC validation in the main process.
- Sprint 025: Desktop Analysis Workflow and Platform Acceptance — Builder implementation delivered; official release-owner platform acceptance remains open. Sprint 024's typed desktop foundation remains the implementation boundary.
- Sprint folder: planning/sprints/0025-desktop-analysis-platform-acceptance/
- Sprint 026: Editable DOCX Export (stretch) — Architect documentation prepared conditionally. Do not start implementation until the Lead Developer confirms core V0.4 must-haves are on track and explicitly approves the stretch; DOCX remains non-blocking.
- Sprint folder: planning/sprints/0026-editable-docx-export/
- Sprint 024: Desktop Application Foundation — Architect preparation complete; Builder execution is next. Sprint 023 is complete and its typed PDF adapter is available for later desktop integration.
- Sprint folder: planning/sprints/0024-desktop-application-foundation/

## Sprint 024 Builder Completion (2026-09-30)

- Delivered the isolated desktop authoring foundation: typed main-process RPC for project/file open, safe local `.amx` listing, read/update/save, conflict-aware dirty state, formatting, static analysis, and current-buffer HTML preview. The Vue workbench provides module navigation, editor/status/diagnostics controls, and a sandboxed split preview. Sprint 025 input/run/result/export workflows remain unimplemented.
- Focused desktop contract passed: `bun run tests/rpc-contract-check.ts` (13 assertions including payload, containment, symlink-safe listing, dirty state, current-buffer preview, save conflict, and parser diagnostics). Direct `bunx tsc --noEmit --skipLibCheck` passed. Direct `bunx vite build` passed with 625 modules. Shared renderer/module regression passed (46 tests, 151 assertions).
- Root verification passed: `bun run build`; `bun test` (184 tests, 754 assertions, 0 failures across 11 files); `git diff --check`. Extension verification passed: `bun run compile` and `bun run test` (12 host tests on VS Code 1.85.0). Desktop `bun run test` passed.
- Hutch-backed `desktop-app` `bun run typecheck`, `bun run build:web`, and `bun run build` each timed out after the bounded 20-second attempt and were terminated with SIGTERM during `hutch electrobun prepare`. This preserves the Sprint 020 Hutch residual; no package-command success is inferred. No updated native/host launch proof was available after the package build timeout, and no macOS, Windows, or native Ubuntu release acceptance is claimed. Existing Sprint 020 direct Linux native RPC evidence remains residual reference only.
- Sprint 025 handoff: add validated input configuration precedence, current-buffer run/result state, HTML/PDF actions, and desktop export behind this main-process boundary. Do not grant the webview filesystem, evaluator, module-loader, input-loader, shell, or PDF authority.

## Sprint 025 Builder Outcome (2026-09-30)

- Added typed main-process configuration/run/preview/HTML-save/PDF-export RPC. The app resolves `.openamx/project.json`, ignored `.openamx/local.json`, and per-run mappings with per-run > local > project precedence. The exact unsaved entry text is passed to `loadEntryModule`; modules, inputs, checking, evaluation, rendering, and PDF preparation stay in shared core APIs and the Bun process. No webview filesystem, process, evaluator, loader, or PDF capability was added.
- The workbench now exposes input mappings and validation mode, configuration source status, run/preview state, bounded result summaries, diagnostics, HTML/PDF destinations and export feedback. Output paths are root-contained and use safe atomic writes. Focused tests cover current-buffer local import with JSON and CSV inputs (saved entry unchanged), precedence, invalid config/permissions, aggregate/fail-fast validation, path redaction, HTML/PDF success, symlinks, and no-write/preserve-existing failures.
- Desktop verification: `cd desktop-app && bun install --frozen-lockfile` passed (550 checked, no changes); desktop `bun run test` passed; `bunx vue-tsc --noEmit` passed; `bunx vite build` passed (625 modules). Root `bun run build` passed; root `bun test` passed (184 tests, 754 assertions, 0 failures across 11 files). Extension `bun run test` passed (12 Extension Development Host tests on VS Code 1.85.0). `git diff --check` passed; `git check-ignore -v .openamx/local.json` matched the root ignore rule.
- Package-command residual: desktop `bun run typecheck` stalled in `hutch electrobun prepare` beyond 25 seconds and was terminated. `timeout 20s bun run build:web`, `timeout 20s bun run build`, and `timeout 20s bun run run` each ended with SIGTERM while still in `hutch electrobun prepare`; no package web/native/host success is inferred. Direct web/type checks passing do not substitute for a native launch.
- Environment: Ubuntu 24.04.4 LTS, x86_64, Microsoft WSL2 kernel `6.18.40.1-microsoft-standard-WSL2`, Bun 1.4.2, Node 24.20.0, Hutch 0.27.1, Electrobun 2.0.1, GTK 3.24.41. `pkg-config` could not locate WebKitGTK 4.1 development metadata in this environment. Official macOS 14+, Windows 11+, and native Ubuntu 24.04+ release-owner build/launch checks were unavailable and remain open; WSL2 is not native Ubuntu evidence.
- Release-owner matrix: macOS 14+ not run (no macOS host); Windows 11+ not run (no Windows host); native Ubuntu 24.04+ not run (the available Ubuntu is WSL2). No current Sprint 025 native window or RPC-launch observation is claimed. This does not replace the previously recorded Sprint 020 direct WSL2 bundle evidence.
- Sprint 027 readiness: the desktop workflow/configuration/RPC test boundary is ready for integration into the end-to-end example and release acceptance. Sprint 027 must retain the open native platform matrix and Hutch package/launch residual, verify cross-platform file/permission behavior, and run the actual workflow in release-owner hosts.
- DOCX was not implemented or separately approved and remains a non-blocking stretch. No project license decision or Marketplace publication occurred. Preserve the Roboto Apache 2.0 notice with redistributed font assets. The platform and Hutch residuals prevent claiming full Sprint 025 acceptance complete.
- Sprint 027: V0.4 Examples, Documentation, and Acceptance — Architect preparation complete; Builder execution is next. Sprint 025's official native platform matrix remains open; Sprint 026 DOCX was delivered as a non-blocking stretch.
- Sprint folder: planning/sprints/0027-v04-examples-documentation-acceptance/

## Current Status

- Master plan approved (plan-openamxV03MasterSprintPlan.md); Sprint 013: V0.3 Language and Data Contract — COMPLETE.
- Sprint folder: planning/sprints/0013-v03-language-data-contract/
- Sprint 014: Structure AST, Runtime Values, and Static Type Checker — COMPLETE.
- Sprint folder: planning/sprints/0014-structure-ast-runtime-values-static-type-checker/
- Sprint 015: Pure Functions, Modules, and Asset Management Library — COMPLETE.
- Sprint folder: planning/sprints/0015-pure-functions-modules-asset-management-library/
- Sprint 016: CSV/JSON Input and Runtime Validation — COMPLETE; logical inputs, CLI mappings, JSON/CSV conversion, and deterministic runtime validation delivered.
- Sprint folder: planning/sprints/0016-csv-json-input-runtime-validation/
- Sprint 017: CSV/JSON Output — COMPLETE; repeated named exports, deterministic typed JSON/CSV serialization, and ordered safe writes delivered.
- Sprint folder: planning/sprints/0017-csv-json-output/
- Sprint 018: VS Code V0.3 Authoring Support — COMPLETE; V0.3 formatting, scoped completion, static diagnostics, host verification, and local VSIX installation delivered.
- Sprint folder: planning/sprints/0018-v03-vscode-authoring-support/
- Sprint 019: V0.3 Examples, Documentation, and Acceptance — COMPLETE; examples, docs, root/CLI acceptance, extension host tests, local VSIX package/install, and installed-artifact checks passed. The license decision and Marketplace publication remain deferred.
- Sprint folder: planning/sprints/0019-v03-examples-documentation-acceptance/
- Master plan selected for V0.4: `planning/plan-openamxV04MasterSprintPlan.md`.
- Sprint 020: V0.4 Product/Language Contract and Architecture Spikes — CLOSED by explicit Lead Developer approval of Option 2 (2026-09-29). The direct native Bun RPC launch proof and source-owned webview checks are accepted for Sprint 020 closure; Hutch prepare/build/dev scripts and persistent WSL window verification remain unverified residuals. This disposition does not remove the desktop must-have or claim those checks passed.
- Sprint folder: planning/sprints/0020-v04-product-language-contract-architecture-spikes/
- Sprint 020 verification (2026-09-29): root `bun run build` passed; root `bun test` passed (162 tests, 642 assertions, 0 failures across 9 files); `git diff --check` passed. Desktop frozen install, RPC payload test, direct `bunx vue-tsc --noEmit`, and direct `bunx vite build` passed. Direct launch of the dev bundle with software rendering showed the 720x520 window and typed Bun RPC requests; it later exited cleanly. Hutch package prepare/build/dev commands still time out after config serialization, so the package command path and persistent window are not accepted as verified.
- Sprint 020 residual disposition (2026-09-29): Lead Developer selected Option 2 and approved closure while deferring Hutch scripted prepare/build/dev reliability and persistent WSL window verification. The desktop must-have remains in V0.4 scope; no platform or package-command result is inferred.
- Sprint 021: Visualization Constructs and Parser Conformance — COMPLETE (2026-09-29); Lead Developer approved proceeding after the explicit Sprint 020 Option 2 disposition.
- Sprint folder: planning/sprints/0021-visualization-constructs-parser-conformance/
- Sprint 021 verification (2026-09-29): `bun run build` passed; `bun test` passed (176 tests, 710 assertions, 0 failures across 9 files); `git diff --check` passed. Focused typed table/show parsing, direct record-constructor-in-match parser/checker, chart shape/diagnostic, cross-fence snapshot, module emission, and CLI no-write/pre-input-barrier checks passed.
- Focused command results: `bun test tests/parser.test.ts -t 'parses a typed table and later show'` (1 passed); `bun test tests/parser.test.ts tests/evaluator.test.ts -t 'record constructors directly in match|direct record constructor in a match arm'` (2 passed); `bun test tests/evaluator.test.ts -t 'invalid visualization shapes'` (1 passed, 20 assertions); `bun test tests/evaluator.test.ts tests/modules.test.ts -t 'ordered immutable show snapshots|scalar chart snapshot|entry view emissions'` (3 passed); `bun test tests/outputCli.test.ts -t 'show-time chart validation fails'` (1 passed, no HTML or named-output writes); `bun test tests/modules.test.ts -t 'entry view emissions|view declarations in imported modules'` (2 passed).
- Sprint 021 delivered source-located table/chart/show AST and parsing, activated V0.4 static checks for supported typed shapes and source-order/namespace/module restrictions, and immutable ordered runtime snapshots. Lead Developer approved `AMX4003` for scalar chart label/value length mismatch; the clarification is recorded in the V0.4 spec and planning logs.
- Sprint 022 boundary: `ViewEmission` is a discriminated table/chart model containing the checked declaration/options, recursively typed immutable data, optional scalar labels, original `documentNodeIndex`, statement index, and show location. No visualization markup, HTML interaction, print representation, or provider changes were added.
- Sprint 022: HTML Tables, Charts, and VS Code V0.4 Authoring Support — Architect preparation complete; Builder execution is next. Sprint 021 is complete and Sprint 020's residuals were explicitly dispositioned without dropping desktop acceptance.
- Sprint folder: planning/sprints/0022-html-visuals-vscode-authoring-support/
- Master plan approved (plan-openamxV02MasterSprintPlan.md); V0.2 acceptance complete.
- Sprint 007: V0.2 Language Contract, AST & Fenced Parsing — COMPLETE.
- Sprint folder: planning/sprints/0007-v02-language-contract-ast-fenced-parsing/
- Sprint 008: Mutable Bindings, Ranges & Loops — COMPLETE.
- Sprint folder: planning/sprints/0008-mutable-bindings-ranges-loops/
- Sprint 009: Match Expressions — COMPLETE; Sprint 010 is next.
- Sprint folder: planning/sprints/0009-match-expressions/
- Sprint 010: Canonical Formatter & Renderer Integration — COMPLETE; canonical formatting, shared block evaluation, and final-context rendering verified.
- Sprint folder: planning/sprints/0010-canonical-formatter-renderer-integration/
- Sprint 011: VS Code Extension — COMPLETE; direct providers tested in VS Code 1.85.0 and VSIX locally installed.
- Sprint folder: planning/sprints/0011-vscode-extension/
- Sprint 012: V0.2 Examples, Documentation & Acceptance — COMPLETE; examples, documentation, end-to-end assertions and all required gates verified.
- Sprint folder: planning/sprints/0012-v02-examples-documentation-acceptance/
- Project status: v0.1 and V0.2 complete; Marketplace publication deferred pending an explicit license decision/file.
- Sprint 007 acceptance passed: V0.2 spec established; only exact executable `amx` fences produce code-block AST nodes; declarations outside those fences remain narrative; original-document locations and Markdown preservation are covered by parser tests.
- Master plan approved (plan-openamxV01MasterSprintPlan.md).
- Sprint 001: Project scaffolding, tooling, and planning artifacts COMPLETE.
- Sprint folder: planning/sprints/0001-project-scaffolding/
- Sprint 002: AST, Front Matter, Narrative Splitting — COMPLETE.
- Sprint folder: planning/sprints/0002-ast-frontmatter-narrative-splitting/
- Sprint 003: Variable Declarations + Basic Expressions + Evaluator — COMPLETE.
- Sprint folder: planning/sprints/0003-variable-declarations-basic-expressions-evaluator/
- Sprint 004: Comparisons, Logical, Conditionals, Stdlib, Lists — COMPLETE.
- Sprint folder: planning/sprints/0004-comparisons-logicals-conditionals-stdlib-lists/
- Sprint 005: Renderer + Inline {{ }} + HTML — COMPLETE.
- Sprint folder: planning/sprints/0005-renderer-inline-html/
- Sprint 006: CLI, Examples, Full Tests, Docs, Acceptance — COMPLETE.
- Project status: v0.1 complete.
- Project root contains: package.json, tsconfig.json, .gitignore, src/ with parser + AST + runtime implementation, examples/ with canonical v0.1 documents, tests/ with parser + evaluator + renderer coverage.
- Core modules implemented:
  - Full expression parser in src/parser/parseExpression.ts (arithmetic + comparisons == != > >= < <=, logicals and/or/not, single-line if/then/else conditionals, list literals [], function calls, full precedence table, right-associative ^).
  - src/parser/parseStatements.ts delegates to parseExpression for let RHS (all new expression forms supported).
  - src/runtime/environment.ts: Environment with set/get (AMX1004 on undefined).
  - src/runtime/evaluateExpression.ts: recursive evaluation for all expression node types (Binary with comparisons/logicals, Unary not, ConditionalExpressionNode, ListLiteralNode, FunctionCallNode); delegates stdlib; toBoolean coercion for logicals/conditionals.
  - src/runtime/standardLibrary.ts: full implementation of sum/min/max/mean/round/abs/sqrt/pow with list/scalar handling and AMX200x errors.
  - src/runtime/evaluateDocument.ts: source-order evaluation unchanged.
  - src/diagnostics/errors.ts: AmxError + AMX1004 (undefined) + AMX2000-2005 (stdlib type/arg/empty/negative).
  - src/cli.ts: functional `render` and `run` commands backed by the existing parse/evaluate/render pipeline.
- Parser tests (tests/parser.test.ts) continue to pass (front matter, narrative, lets, order).
- Evaluator tests in tests/evaluator.test.ts: all v0.1 expressions supported and passing.
- Renderer tests in tests/renderer.test.ts: explicit assertions for headings, paragraphs, let omission, substitution, title, stability, and pipeline smoke tests.
- Verification commands succeed cleanly: `bun install && bun run build && bun test` and the CLI verification sequence for both examples, including an undefined-variable failure check.
- Renderer implemented: src/renderer/renderHtml.ts (inline {{ }} substitution for full expression grammar, marked post-substitution, standalone HTML5, let omission, title from frontmatter).
- All modules remain general-purpose; no Asset Management domain concepts.
- Chained else-if conditionals explicitly not implemented (single-line if/then/else only; documented limitation).

## Sprint History

- Sprint 001: Artifacts prepared (requirements.md, blueprint.md, acceptance.md, handoff-prompt.md). Builder executed scaffolding. Sprint 001 complete.
- Sprint 002: Requirements, blueprint, acceptance criteria, and handoff prompt created per master plan. Builder implemented AST definitions, front matter parsing (YAML via `yaml` package), statement/narrative splitter (let stripping + order preservation), document orchestration (Bun file read), and comprehensive parser tests. All acceptance criteria met. Sprint 002 complete.
- Sprint 003: Requirements, blueprint, acceptance criteria, and handoff prompt created per master plan. Full implementation of arithmetic expression parsing, Environment, evaluators, AMX1004 diagnostics, and 16 new evaluator tests completed. All acceptance criteria met; 30 tests pass cleanly. Sprint 003 COMPLETE.
- Sprint 004: Requirements, blueprint, acceptance criteria, and handoff prompt created per master plan (Architect phase). Builder executed full scope: tokenizer + parser extensions for comparisons/logicals/conditionals/lists/calls, evaluator dispatch + toBoolean, complete standardLibrary.ts (8 functions + validation), exhaustive evaluator.test.ts additions (comparisons, logicals, conditionals, lists, stdlib, errors, precedence, integration). Parser bugs (lone > < tokenizer; leading 'if' before primary) discovered via new tests and fixed with two targeted edits. All 54 tests pass; build clean. Sprint 004 COMPLETE.
- Sprint 005: Requirements, blueprint, acceptance criteria, and handoff prompt created per master plan. Builder implemented full renderer layer: src/renderer/renderHtml.ts (inline {{ }} substitution for the complete v0.1 expression grammar using parseExpression + evaluateExpression, post-substitution marked rendering, standalone HTML5 document assembly, frontmatter title, deterministic value stringification, let omission). Replaced tests/renderer.test.ts skeleton with 10 real test suites (headings/paragraphs/bullets, let omission, simple+complex {{ }} substitution including all expression forms, multiple subs, AMX1004 surfacing, title handling, stability, full-pipeline in-memory smoke test using parseStatements + renderHtml). All 64 tests pass; build clean. No CLI or example work started. Sprint 005 COMPLETE.
- Sprint 007: Added `docs/language-spec-v0.2.md` as the authoritative V0.2 contract; extended AST with executable code blocks and V0.2 statement/expression scaffolding; changed document parsing to recognize exact case-sensitive `amx` fences only, preserve ordinary Markdown and bare declarations as narrative, and attach original-document locations. Added fence, migration, source-order, front-matter, interpolation, CRLF, and error-boundary coverage. `bun run build` passes; `bun test` passes (68 tests). Existing evaluator/renderer test-only fixture helpers were updated to construct lower-level AST fixtures directly after their former use of `parseStatements` as a mixed-document splitter failed; production runtime and renderer were not changed. Sprint 007 COMPLETE.
- Sprint 008: Implemented mutable/redeclared bindings, assignment and `+=`, inclusive finite-integer ranges, statement and expression loops, contextual return validation, shared-environment evaluation, and iterator shadow restoration. Added parser/evaluator acceptance coverage while preserving the Sprint 007 fenced-code boundary. `bun run build` passes; focused parser/evaluator tests pass (70 tests); `bun test` passes (81 tests). Sprint 008 COMPLETE with no deviations; match remains Sprint 009 and document orchestration remains Sprint 010.
- Sprint 009 Architect preparation: customized the four sprint artifacts for match-expression parsing/evaluation and aligned the V0.2 spec on literal equality, default cardinality/placement, first-match ordering, and lazy branch evaluation. No Sprint 009 implementation has started.
- Sprint 009 Builder completion: Added braced match expression parsing and strict, lazy evaluation with case order, mandatory default, nested composition, and original-document match/arm locations. Focused parser/evaluator tests passed (78 tests); `bun run build` passed; full `bun test` passed (89 tests). A strengthened once-only scrutinee assertion subsequently passed in the focused evaluator suite (55 tests). No renderer or document-wide execution changes; no contract deviations.
- Sprint 010 Architect preparation: customized the four sprint artifacts for canonical code-block layout formatting, shared source-order document execution, visible escaped code blocks, and final-environment interpolation. Updated the V0.2 language spec with formatting/output behavior. No Sprint 010 implementation has started.
- Sprint 010 Builder completion: Added an idempotent layout formatter; document evaluation now executes executable-block statements once in source order through one shared environment while preserving the plain-object API. Rendering formats and escapes visible code blocks and resolves narrative interpolation after execution. Formatter tests passed (3 tests); focused evaluator/renderer tests passed (70 tests); `bun run build` passed; final full `bun test` passed (96 tests, 261 assertions). Bare declarations and ordinary fences remain non-executable. No contract deviations.
- Sprint 011 Architect preparation: customized the four sprint artifacts for the direct-provider VS Code extension, pure buffer parsing, Node-host bundling, Extension Development Host tests, and local VSIX packaging/installation. Added the optional editor-support contract to the V0.2 spec. No Sprint 011 implementation has started.
- Sprint 011 Builder completion: Added `parseDocumentText` and preserved `parseDocument(path)` through delegation. Added the Node-host `vscode-extension/` package with block-only canonical formatting, scoped completions, parser diagnostics that exclude front matter/narrative, Extension Development Host tests, and local VSIX packaging. Root verification passed (`bun run build && bun test`: 97 tests, 265 assertions); extension host tests passed (3 tests) on VS Code 1.85.0 both from the source package and the installed VSIX. `openamx-vscode-0.2.0.vsix` packaged (6 files, 61.67 KB) and installed with the WSL VS Code CLI; the installed extension opened a real `.amx` test document and all provider tests passed. No language-contract or runtime deviations. `vsce` warned that the repository has no license file; local packaging continued, and a license decision/file is needed before publication.
- Sprint 012 Architect preparation: customized the four sprint artifacts for transformer FMEA and asset-fleet Risk Analysis examples, V0.2 README/spec completion, end-to-end expected-value checks, and full root/extension verification. Recorded the ordered V0.3 candidate list and the unresolved license prerequisite for Marketplace publication. No Sprint 012 implementation has started.
- Sprint 012 Builder completion: Reworked Hello and transformer examples and added asset-fleet Risk Analysis; regenerated all three HTML files using the production CLI. Actual-file tests assert complete final contexts, rendered values, inert narrative/ordinary fences, formatted/escaped code, and byte-for-byte parity with generated HTML. Transformer modes [24, 18, 27] sum to 69 and finish at 60; fleet scores [5, 10, 15] sum to 30 and finish at 35. Acceptance exposed raw HTML injection via interpolated values; the renderer now escapes evaluated values before Markdown parsing, covered by the transformer test. No other implementation behavior changed.
- Sprint 012 verification (2026-09-29): root `bun install` (8 installs checked, no changes), `bun run build` (passed), `bun test` (100 tests, 294 assertions, 0 failures); `bun run render:hello`, `bun run render:transformer`, `bun run render:fleet` (passed); both `bun run dist/cli.js run examples/transformer-strategy.amx` and `bun run dist/cli.js run examples/asset-fleet-risk-analysis.amx` printed expected final JSON contexts. Generated HTML inspection confirmed standalone structure, Markdown headings/list/strong text, final-environment values, escaped executable source and interpolation, and inert ordinary fences/bare declarations. Extension `bun install` (382 installs checked, no changes), `bun run compile`, `bun run test` (3 host tests on VS Code 1.85.0), `CI=1 bun run package` (6-file 61.74 KB `openamx-vscode-0.2.0.vsix`), `bun run install-local`, and `code --list-extensions --show-versions` (reported `engineerstools.openamx-vscode@0.2.0`) all passed. `OPENAMX_EXTENSION_PATH=/home/cgamez/.vscode-server/extensions/engineerstools.openamx-vscode-0.2.0 bun run test` passed the same 3 host tests against the installed extension and a real `.amx` document.
- Sprint 012 residuals: `vsce` required confirmation despite `CI=1` because no license file exists; local packaging continued after answering yes. It also noted an available newer vsce version and a 297.03 KB bundle. VS Code host emitted DBus portal and unrelated installed Python extension API-proposal warnings, but tests passed. Marketplace publication/upload was not attempted; a project license decision/file is a prerequisite. Remaining language/editor limitations are documented in the README. No V0.3 work was implemented.
- Sprint 013 Builder completion: authored the authoritative V0.3 typed-data contract and finalized requirements, blueprint, acceptance, and handoff artifacts. The contract specifies additive V0.2 compatibility and checker activation, records/types, static rules, pure functions, local module loading/exports/cycles, logical inputs, JSON/CSV conversion and validation, named output, deterministic diagnostics, and six provisional opt-in Asset Management schemas. No implementation or non-owned files changed. `bun run build` passed; `bun test` passed (100 tests, 294 assertions, 0 failures); `git diff --check` passed. Markdown diagnostics were clean for the V0.3 spec and four Sprint 013 artifacts. The edited `planning/questions.md` retains three pre-existing lint findings in its older V0.1 section (two MD009 trailing-space findings and one MD038 code-span-spacing finding); the new Sprint 013 section has no reported diagnostic. Sprint 013 is delivered pending Lead Developer review/acceptance; Sprint 014 has not started.
- Sprint 014 Builder completion (2026-09-29): Removed only the obsolete leading V0.3 draft. Added located record/type AST and fenced parsing, closed nominal record construction with copied defaults, nullable omissions and access, and an activated source-order checker for V0.2 expressions/statements plus records, nullability, DateTime, and standard-library signatures. Activated static failures prevent document evaluation/rendering; V0.2-only programs still bypass checking. Focused parser probe: `bun test tests/parser.test.ts -t 'parses source-located types'` (1 passed); focused checker probe: `bun test tests/evaluator.test.ts -t 'Sprint 014 activated checking and records'` (5 passed, 101 assertions); combined parser/evaluator run: `bun test tests/parser.test.ts tests/evaluator.test.ts` (86 passed, 316 assertions before final added cases). Final `bun run build` passed; `bun test` passed (106 tests, 403 assertions, 0 failures); `git diff --check` passed. Markdown diagnostics for the corrected spec and four Sprint 014 artifacts reported no errors. No approved contract change or scope deviation.
- Sprint 015 Builder completion (2026-09-29): Added typed pure functions (`fn`, unique parameters, expression body, purity-checked: no document/import capture, no recursion/forward calls, no `for` expressions, no standard-library shadowing), source-located `import { ... } from "./path.amx"` and `export`-prefixed `type`/`fn`/`let` declarations, and a new `src/runtime/moduleLoader.ts` that is the sole filesystem-access boundary for modules: canonicalizes and entry-root-contains import paths, resolves the dependency graph depth-first in import source order, evaluates each module exactly once in an isolated environment before its importer, and detects cycles (`AMX5003`) alongside path (`AMX5001`) and export/collision/mutation (`AMX5002`) diagnostics. Added `libraries/asset-management.amx` exporting exactly the six approved schemas with no core registration. `cli.ts` `run`/`render` now route through the loader; documents without imports follow the identical prior V0.2/Sprint-014 path, confirmed by regenerating all three example HTML files byte-identical to the committed versions. Final `bun run build` passed; `bun test` passed (128 tests, 462 assertions, 0 failures) including 17 new module-loader tests and 5 new parser tests; `git diff --check` passed. Sprint 016 (inputs/validation) and Sprint 017 (output/serialization) were not started.

## V0.3 Sprint 016 Builder Completion

- Added source-located, entry-only immutable `input` declarations and static ordering/collision checks. The loader validates all mappings and data before evaluating any module, then seeds validated values only into the entry environment. Imported modules remain input-free; AMX expressions/functions receive no paths.
- Added recursive UTF-8 JSON conversion with duplicate-key rejection, exact scalar/list/record/null/default/DateTime validation, and declaration-order materialization. Added RFC CSV parsing with BOM, CRLF/LF, quoted commas/newlines, quote-aware empty-cell semantics, scalar record-list constraints, and deterministic row/header/conversion diagnostics. Computed typed bindings, assignments, function arguments/returns, and record constructions receive AMX4003 runtime validation.
- Added only `csv-parse@7.0.3`; JSON duplicate-key detection uses the focused strict parser in `src/runtime/inputData.ts`, so no JSON dependency was added. No output selection, serialization, or file-export work was implemented.
- Verification on 2026-09-29: `bun run build` passed; `bun test` passed (147 tests, 549 assertions, 0 failures); `git diff --check` passed. Focused parser, JSON/CSV, checker, loader, and CLI tests passed, including repeated mappings, first-`=` paths, aggregate/fail-fast ordering, render no-write on invalid input, and V0.2 no-option `run` compatibility. No contract deviation.

## Next Steps

- Sprint 020 is closed by the Lead Developer's Option 2 disposition. Keep Hutch scripted prepare/build/dev reliability and persistent WSL window verification visible as desktop acceptance residuals; do not infer those checks passed or remove the desktop must-have. Sprint 021 implementation is authorized and active.
- Sprint 006 COMPLETE (see Sprint History). CLI, examples, full tests, documentation, and V0.1 acceptance are complete.
- Sprint 007 COMPLETE (V0.2 Language Contract, AST & Fenced Parsing).
- Sprint 008–012 COMPLETE. Keep V0.3 candidates in this order: (1) tables/charts; (2) units/currency; (3) reusable/imported `.amx`; (4) Asset Management domain libraries; (5) data imports; (6) Word/PDF export; (7) multi-file workflows; (8) richer validation; (9) AI-assisted authoring. None is implemented; decide a project license before Marketplace publication.
- Continue to follow 120x process: only documented scope per active sprint.
- Keep build and test green: `bun install && bun run build && bun test`.
- Record any future clarifications in planning/decisions.md or planning/questions.md.

## V0.3 Sprint 017 Builder Completion

- Added repeated `--output name=path` support for `run` and `render`. Selection is limited to explicitly exported entry-module `let` values; mappings and canonical destinations are checked before input loading/evaluation, and checked declared types remain available through serialization.
- Added deterministic JSON serialization for finite typed scalars, nulls, records, and lists, preserving declaration-order fields and DateTime strings. Added shallow typed-record-list CSV serialization with declaration-order headers, RFC 4180 quoting, LF/final LF, null/empty-string distinction, and valid empty-list headers.
- All exports serialize before writes. Render prepares HTML and exports before writing HTML first and exports in CLI order; filesystem failures report AMX6002 and may leave earlier files, with no transaction guarantee. Existing run context JSON and render HTML behavior remain intact when outputs are absent.
- Focused verification: `bun test tests/outputData.test.ts tests/outputCli.test.ts` passed (9 tests); integrated loader/regression verification `bun test tests/outputCli.test.ts tests/modules.test.ts tests/outputData.test.ts` passed (35 tests). Final `bun run build` passed; full `bun test` passed (156 tests across 9 files, 0 failures). `git diff --check` recorded after final planning edits.
- One contract clarification is recorded in `planning/questions.md`: the acceptance text associates non-finite numbers with AMX6001, but the authoritative specification assigns serialization failures to AMX6002. Unsupported shapes remain AMX6001; non-finite serialization values use AMX6002.

## V0.3 Sprint 018 Builder Completion

- Extended direct providers for V0.3 layout formatting, source-order-scoped completion, visible local/imported symbols and known record fields, parser/static/link diagnostics, and diagnostic refresh/close cleanup. Formatting remains limited to exact executable `amx` bodies; V0.2 candidates and parser-only diagnostics remain covered.
- Added a Node-compatible read-only local module analyzer. It parses the active unsaved entry buffer, reads only local `.amx` dependencies, enforces entry-root containment and explicit exports, and calls only the pure checker. It does not call the runtime loader/evaluator or read CSV/JSON inputs. Unavailable imports and cycles produce AMX5001/2/3 diagnostics and withhold imported completions.
- Verification on 2026-09-29: `bun run build && bun test` passed (157 tests, 607 assertions); `bun test tests/formatter.test.ts` passed (4 tests, 11 assertions); extension `bun run compile` passed; extension `bun run test` passed (11 Extension Development Host tests on VS Code 1.85.0); `git diff --check` passed after planning updates.
- Packaging/install verification: `CI=1 bun run package` produced `vscode-extension/openamx-vscode-0.2.0.vsix` (6 files, 71.28 KB); `bun run install-local` succeeded; `code --list-extensions --show-versions` reported `engineerstools.openamx-vscode@0.2.0`; `OPENAMX_EXTENSION_PATH=/home/cgamez/.vscode-server/extensions/engineerstools.openamx-vscode-0.2.0 bun run test` passed all 11 tests against the installed artifact.
- Environment notes: VSIX packaging warned that no `LICENSE`, `LICENSE.md`, or `LICENSE.txt` exists and required confirmation to continue; local packaging proceeded without choosing a license. `vsce` warned that the 345.3 KB bundled JS is large and that 4.0.0 is available (installed 3.9.2). Host logs included the DBus portal method error and an unrelated Python extension API-proposal warning; tests passed. Installed-host verification was supported and passed. No upload/publication occurred.
- Remaining authoring limitation: imported analysis requires a file-backed entry URI and readable dependencies inside the entry directory tree. Untitled documents with imports report unavailable resolution and provide no fabricated imported symbols. The checker publishes its first static diagnostic; runtime/data validation is not part of editor diagnostics.
- Existing core-parser limitation found during formatter probing: a record constructor used directly as a `match` arm expression is rejected by the current match-brace scanner, so the formatter returns no edits for that composition. Sprint 018 did not alter parser/grammar scope or add an editor-only workaround; nested constructors, composed constructor fields, and braced matches are covered separately. Track this as a core conformance follow-up.

## V0.3 Sprint 019 Builder Completion

- Added `examples/typed-asset-analysis.amx` with fixture-local copies of the opt-in Asset Management and screening schemas, nested JSON Asset input, scalar CSV screening input, DateTime input, typed pure-function scores, illustrative computed total 38, named summary JSON export, named result CSV export, invalid CSV/JSON fixtures, and production-generated `typed-asset-analysis.html`.
- Added real-file CLI acceptance coverage in `tests/examples.test.ts`: exact final values, JSON/CSV bytes, render parity, temporary input path overrides, aggregate diagnostic ordering, fail-fast first-error behavior, and absence of output files after invalid input. Added parser coverage explicitly recording the unsupported direct record-constructor-in-`match`-arm limitation.
- Updated V0.3 README/editor guidance, CLI `render:typed` script, root/CLI/extension versions to 0.3.0, and local VSIX install script. Historical V0.2 specification was preserved.
- Root verification on 2026-09-29: `bun install` (9 installs, no changes), `bun run build`, `bun test` (159 tests, 631 assertions, 0 failures), all four render scripts, V0.2 no-option `run` for transformer/fleet, `bun run dist/cli.js --version` (`openamx/0.3.0 linux-x64 node-v26.3.0`), and `git diff --check` passed. Checked-in HTML matched independently rendered HTML through the acceptance test.
- Extension verification: `bun install` (382 installs, no changes), `bun run compile`, source `bun run test` (11 host tests, VS Code 1.85.0), `CI=1 bun run package` produced `openamx-vscode-0.3.0.vsix` (6 files, 71.38 KB), `bun run install-local`, installed listing `engineerstools.openamx-vscode@0.3.0`, and installed-artifact host test (11 tests) all passed.
- Release notes: VSIX packaging warned that no license file exists and continued only after confirmation; `vsce` 3.9.2 noted 4.0.0 is available and the 345.3 KB bundle is large. Host logs included the DBus portal warning and unrelated Python API-proposal warning; OpenAMX tests passed. No license was selected, no Marketplace upload occurred, and the provisional Asset Management schemas remain un-certified.
- Sprint 019 acceptance is complete; the documented parser limitation remains a release residual and is not claimed as supported.
