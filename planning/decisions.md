# Planning Decisions

## Sprint 0173 Builder Closeout (2027-01-01)

- Keep the ordinary browser fixture's project-item listing project-relative,
  matching the accepted RPC contract. The mock resolves those paths to its
  absolute document identity for document operations.
- A successful ordinary-fixture rename moves the created-file entry to the
  destination and changes `activePath` only when that item is active. Preserve
  the Project Explorer workflow fixture's subtree, collision, and rejection
  behavior.
- Keep changes limited to the approved harness mock and active-document test.
  Sprint 0172 and V0.29.0 remain open; no release, packaging, distribution, or
  certification is authorized.

## Sprint 0172 Builder Stop Outcome (2027-01-01)

- Preserve the nested Reveal service fix and its passing RPC regression; it
  changes only path comparison and leaves containment/symlink checks intact.
- Stop after two focused attempts failed to make the active-document rename
  regression pass. Do not make a third attempt without an Architect replan.
- Keep the diagram Vite-harness failure and native Graph check visible. The
  native app reported AMXD011, but that does not convert the harness failure
  into a pass; the Graph test remains blocked by absent endpoint/build
  configuration.
- Keep V0.29.0 open. Narrow width, keyboard selection, and native outbound
  import warning/re-confirmation have no completed evidence; the outbound
  destructive test was declined.

## Sprint 0172 Architect Pack (2026-12-31)

- Investigate all five full-UI failure rows individually, including the
  missing native Graph endpoint/build prerequisite; do not treat environment
  failure as a pass or modify the native test to bypass it.
- Trace nested Reveal from the current Explorer request to the native service
  and compare listed/requested path forms before assigning root cause.
- Repair only demonstrated causes after separate Lead Developer approval of
  the Builder's exact file-by-file code plan. Preserve Sprint 0169/0170
  behavior and do not expand into unrelated residuals.
- Complete remaining Windows checks when possible. Any blocked or
  undispositioned acceptance item keeps V0.29.0 open; no release,
  distribution, or certification is authorized.

## Sprint 0171 Builder Verification Outcome (2026-12-31)

- Keep Sprint 0171 and the V0.29.0 development-cycle closeout open. Do not
  waive the full UI failures or the direct nested-item Reveal failure without
  explicit Product Owner disposition.
- Do not repair application or test code in this verification-only sprint.
  Record the nested Reveal regression and route repairs/follow-up after Sprint
  0171; complete the unverified narrow-width, keyboard, and native warning
  checks before a future closeout decision.
- The Windows OS clipboard Copy Path check passed. Root-file Reveal passed,
  but nested-item Reveal did not. Neither result generalizes beyond Windows.
- No release, packaging, distribution, or certification is authorized.

## Sprint 0171 Architect Pack (2026-12-31)

- Keep Sprint 0171 limited to integrated acceptance, evidence, and conditional
  development-cycle closeout; defects requiring implementation go to a later
  sprint unless the Product Owner explicitly changes scope.
- Carry Sprint 0170's accepted delete-warning behavior into an observable
  acceptance gate: use the same dialog, show the returned warning, and require
  a second explicit confirmation before retrying only when the service asks.
- Do not close V0.29.0 with known regressions lacking explicit Product Owner
  disposition. This sprint does not authorize a release or distribution.

## Sprint 0170 Builder Implementation (2026-12-31)

- Keep Sprint 0169's accepted project-item service/RPC contract unchanged.
  All mutation item paths are canonical project-relative `/` paths, and the
  project-root destination is the empty string.
- For delete, show one in-app dialog before the first Trash request. If the
  service returns `DESKTOP_CONFIRMATION_REQUIRED`, keep that same dialog open
  with its exact warning and require a second explicit confirmation before
  retrying; do not open a second dialog or bypass the service warning.
- Keep the internal cut/copy clipboard same-project and transient. Failed
  cut/paste retains cut state; successful cut/paste clears it; project
  changes clear the clipboard.
- The actual Windows desktop renderer successfully used the browser clipboard
  API for Copy Path, so no native clipboard bridge was added.

## Sprint 0169 Builder Contract Acceptance (2026-12-31)

- The additive RPCs are `renameProjectItem`, `copyProjectItems`,
  `moveProjectItems`, and `trashProjectItems`; existing single-file RPC
  signatures remain available. An empty `destinationFolder` denotes the
  project root. The full request/result and legacy Trash compatibility rules
  are recorded in `service-rpc-contract.md`.
- Project-item batches accept at most 100 input paths, normalize duplicate
  and ancestor/descendant selections, and reject collisions before mutation.
  Recursive snapshots and the move/trash AMX import scan each reject above
  10,000 entries rather than truncating.
- The Lead Developer accepted the implementation and contract on 2026-12-31.
  Sprint 0170 may use the contract but still requires its own file-by-file
  Builder code gate before source, test, or package-script edits.

## Sprint 0169 Architect Pack (2026-12-31)

- Keep current Explorer RPC callers compatible while adding the typed
  project-item service foundation; defer UI integration to Sprint 0170.
- Recursive operations cover complete folder subtrees and preserve symlinks
  without following them. Any necessary operational limit must be explicit,
  fail before mutation, and never silently truncate a subtree.
- Require a durable `service-rpc-contract.md` and Builder evidence, accepted
  by the Lead Developer, before Sprint 0170 implementation can begin.

## Sprint 0170 Architect Pack (2026-12-31)

- Prepare Sprint 0170 before Sprint 0169 is closed, but do not begin
  implementation until Sprint 0169's accepted filesystem/RPC contract and
  evidence are recorded. If that contract differs from the V0.29.0 plan,
  stop for an Architect replan.
- For paste with multiple selected items, the focused/primary selected item
  determines the destination: a folder targets itself and a file targets its
  parent. Keep the full applicable selection as the clipboard source.
- For batch filesystem operations, reduce a selection containing both a
  folder and its descendant to the top-level selected subtree.
- Preserve selection when folders collapse. When search changes, clear
  selected items filtered out of the visible results.
- Preserve the V0.29.0 master-plan assumptions that the project-root row is
  a drop/paste target but is not mutable, and the internal clipboard is
  project-scoped, cleared on project switch, and not persisted across app
  restarts.
- Before calling project-item mutation RPCs, normalize listed relative paths
  to `/` separators and map the Explorer root marker `.` to the contract's
  empty-string destination. Surface successful-operation warnings.

## V0.28.1 Development Cycle Closeout (2026-12-29)

- The Lead Developer's statement, “I have personnaly verified that all the
  fixes work as expected,” is the final acceptance for this development cycle.
- Close V0.28.1 and Sprint 0168 by explicit Lead Developer disposition. This
  supersedes the 2026-12-28 decisions requiring the full integrated matrix
  and historical Graph reproduction/attribution before closeout.
- Those checks were not run and are not claimed as passed. Treat them as
  accepted residuals, not active V0.28.1 blockers or carry-forward work.
- This closes development only; it does not authorize release or
  distribution.
- Dated Sprint 0167/0168 directives below preserve decisions as of their
  dates; any earlier instruction to keep V0.28.1 open is superseded.

## Sprint 0168 Historical Build Identification (2026-12-29)

- Treat `releases/0.27.0/windows-x64` as the affected historical stable
  Windows package, per the Lead Developer's confirmation. Its manifest
  identifies source commit `e5bbf78d6622f040e200aae37c815f6a896103eb`; the
  installer hash matches the manifest.
- The sanitized project, timestamped app/WebView logs, and triggering action
  remain unavailable, and the historical cause is not inferred. These
  unverified items were waived as V0.28.1 closeout conditions.
- `bun run run:app` is a development launch and cannot substitute for the
  exact stable-package matrix or demonstrate isolated-profile/CDP acceptance.

## Sprint 0168 Lead Developer Repair Authorization (2026-12-28)

- Apply a 15,000 ms timeout only to the `getProjectGraph` request, which
  performs project enumeration and graph construction. Do not raise the
  shared 1,000 ms RPC default or change other Graph state requests.
- Add a focused workflow-harness assertion for the passed per-request budget.
  The observed timeout made the default budget a likely lead, but the exact
  server/transport duration remains unmeasured.
- Treat this as a separately authorized repair beyond Sprint 0168's original
  no-code scope. It does not resolve or reproduce the historical Graph
  timeout; the Lead Developer later accepted the fixes and closed V0.28.1.

## Sprint 0168 Preview Invalidation Follow-up (2026-12-28)

- The Graph canvas loaded after its targeted timeout increase, but Runtime
  still showed a timeout. Source tracing identified preview-target
  invalidation during preview-frame removal as another call whose catch
  surfaces its timeout in Runtime.
- The Lead Developer approved extending only `invalidatePreviewTargets` to
  the same 15,000 ms budget. The reopened dev app now shows the graph canvas
  and Runtime `SUCCESS`. Keep the global default and all other RPCs unchanged.

## Sprint 0168 Graph Timeout Repair Verification (2026-12-28)

- The graph-load and preview-invalidation per-request budget regressions pass.
  The Lead Developer relaunched the default dev app; the open project shows
  its Graph canvas and Runtime `SUCCESS`, without RPC-timeout text.
- Keep the shared 1,000 ms default unchanged. This verifies only the current
  dev app; it neither attributes the historical Graph timeout nor completes
  Sprint 0168's full integrated matrix. Both gaps were later waived for
  V0.28.1 closeout.

## Sprint 0168 Builder Blocker (Historical; superseded 2026-12-29)

- Do not substitute the root `run:app` script for Sprint 0168's stable
  package: it delegates to the desktop `run` script, which builds and launches
  the development environment. It does not validate the exact stable package
  with an isolated profile and CDP.
- The Lead Developer authorized `run:app` only as an exploratory dev launch.
  Keep its successful startup separate from Sprint 0168 acceptance; the
  current dev run had no CDP listener at `127.0.0.1:9239`.
- Treat the visible timeout in the reopened dev app as current-build
  exploratory evidence only. The 1,000 ms RPC default and Graph handler work
  make a latency-budget issue plausible, but the handler duration was not
  measured. At this stage, no timeout change was authorized; the later,
  explicit Lead Developer code gates and their bounded exceptions are
  recorded in the repair sections above.
- Stop after two failed PowerShell/Bun invocations of the read-only handler
  timing diagnostic. They failed before execution and did not access project
  contents; the Architect must provide a reliable bounded diagnostic method.
- At Builder stop, the stable-package launch path was unresolved. The Lead
  Developer later waived the remaining matrix and closed Sprint 0168 and
  V0.28.1.

## Sprint 0168 Architect Pack (Historical; superseded 2026-12-29)

- The original pack required historical Graph reproduction and attribution
  using the affected build and incident materials. The Lead Developer later
  waived that condition for V0.28.1 closeout.
- A current desktop-app instance and Sprint 0167's current-build Graph pass
  can support current integrated verification only; neither satisfies the
  historical incident gate.
- The original pack did not authorize a version close or release claim. The
  later explicit Lead Developer decision closed development only; it still
  does not authorize release or distribution.

## Sprint 0167 Builder Closeout (2026-12-28)

- Supply the Vite workflow harness's `TextAnalysis.signatureHelp` using the
  shared `editorSignatureHelpFacts` contract. Dismiss the completion popup
  before the V0.27 test clicks its second argument so the editor emits the
  cursor-position request. No native signature-help service or CodeEditor
  change was needed.
- Accept the current native Graph run only for committed revision
  `05324d988e3ae6398240ad27fd1fa87f44652f7d` and its isolated
  `build\\sprint0167-native-final` package. Do not attribute it to the
  unidentified historical executable.
- Sprint 0167 closed while V0.28.1's separate matrix remained planned; that
  matrix was later waived by the Lead Developer for final closeout.

## Sprint 0167 Architect Replan (2026-12-28)

- Include `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` in
  Sprint 0167 ownership only to supply the established `signatureHelp`
  response for the focused `an.add` second-argument UI case. Treat this as a
  test-fixture boundary correction; do not modify the native signature-help
  service or CodeEditor solely to resolve the mock omission.
- Preserve the earlier Graph run but do not use its recorded base revision as
  final exact-current-revision evidence. Rebuild and rerun the native Graph
  regression from current committed `HEAD` in new, absent output locations.
- Use Playwright title filters without Windows file selectors for new focused
  runs; retain every earlier test result and output directory.
- At that replan point those runs remained pending; the later V0.28.1
  closeout waived the remaining integrated matrix.

## Sprint 0167 Builder Pause (2026-12-28)

- Keep the Vite workflow harness's signature-help omission unresolved until
  the Architect updates Sprint 0167 scope or chooses another verification
  boundary. Do not edit the out-of-pack `mockRpc.ts` from this Builder session.
- Treat the passing native Graph test as evidence only for revision
  `1743908273c495159550efd02d452705b923170d` and the isolated
  `build\sprint0167-native` package. Do not attribute it to the unidentified
  historical Graph executable.
- Keep Sprint 0167 and V0.28.1 open; preserve S160-S166 evidence and all
  isolated test outputs.

## Sprint 0167 Architect Pack (2026-12-28)

- Keep all 18 Help Center topics, including `language-v0.27`.
- Set HTML as the initial Export format; retain other supported formats and
  state the default in Help Center content.
- The outline-toggle/Tab sequence must focus the source editor.
- Signature help must appear for `an.add` at the second argument inside an
  executable AMX block.
- Permit a test-only diagram output-path change to a unique Sprint 0167
  location and one diagnostic run; preserve all existing/protected outputs.
- Do not wait for unavailable Graph incident materials. Validate the current
  checkout with a test-created project through the real native WebView2/RPC
  bridge. Report current-build evidence only; do not assert a cause or fix
  for an unknown historical executable unless reproduced.

## Sprint 0166 Builder Closeout (2026-12-28)

- Resolve the preview-image mismatch as a test-frame boundary correction:
  do not use the app-owned, state-bound iframe as the host for generated
  preview HTML. Retain its sandbox assertion and test the generated HTML in a
  dedicated sandboxed iframe.
- The focused test now passes 1/0/0. Mark Sprint 0165's test acceptance
  satisfied by this final run while preserving the original S165 and S166
  diagnostic failures as historical evidence.
- No renderer/application change or unrelated residual disposition is
  authorized or implied. Keep V0.28 closed.

## Sprint 0166 Builder Diagnosis (2026-12-28)

- Treat the image mismatch as a test-frame selection/lifecycle problem for
  now: the generated preview string and iframe `srcdoc` both contain the
  image markup, but the queried frame DOM does not, and the failure snapshot
  shows the app's “Current preview” content. The exact lifecycle mechanism
  remains unproven; do not modify renderer or application code on this
  evidence.
- Proposed repair is test-only: keep checking the actual app-owned iframe's
  sandbox attribute, but load generated preview content into a dedicated,
  test-owned sandboxed iframe for the content/security assertions. Preserve
  every assertion and obtain a new explicit code gate before editing.

## Sprint 0166 Architect Pack (2026-12-28)

- Bound Sprint 0166 to the preview narrative-image failure at the end of the
  focused chart-security UI test. Diagnose whether the generated preview
  markup or the embedded preview frame loses the image; do not presume a
  renderer, application, or test-harness cause.
- Preserve every existing assertion and the S165 chart-table setup. Repair
  only the directly evidenced cause after a fresh code gate naming exact
  files. If the cause requires wider ownership or behavior decisions, stop
  and replan.
- Keep separate, previously absent S166 output directories for diagnosis and
  final acceptance. Do not clean or overwrite the S165 output or either S166
  output.
- Do not close S165 until its focused test passes 1/0/0. Keep other S164
  residuals unresolved/blocked and V0.28 closed.

## Sprint 0165 Builder Outcome (2026-12-28)

- Keep the test-local chart-table correction and preserve all existing
  assertions. The chart-row and preview chart-table assertions were reached;
  the focused file later failed on its preview narrative-image assertion.
- Do not repair or reclassify that later failure within S165: the approved
  scope excludes unrelated behavior and no cause was established. Do not
  rerun into the now-existing `test-results/sprint0165-chart-contract`
  directory; any further run requires a separately authorized safe output
  path and scope.
- Record S165 acceptance as incomplete, not green. Preserve the other S164
  residuals and V0.28's closed status.

## Sprint 0165 Architect Pack (2026-12-28)

- Correct the S164 chart table test-contract mismatch by explicitly setting
  `showTable true` for emitted charts in the test-generated source. This
  preserves the existing visible-table security assertions and does not change
  product behavior or the shared fixture.
- Bound S165 to
  `desktop-app/tests/ui/html-chart-security.pw.ts` and a unique
  `test-results/sprint0165-chart-contract` output path. If that path already
  exists, stop rather than overwrite it.
- Keep the diagram test blocked; do not resolve its prior-sprint output
  conflict by improvisation. Do not assign repairs or dispositions to other
  unresolved S164 rows.

## Sprint 164 Builder Closeout (2026-12-28)

- Keep the diagram residual blocked until the Architect resolves the focused
  test's hard-coded writes to protected/prior-sprint outputs without
  weakening Sprint 0164's preservation constraint.
- Treat the chart data-table assertion as a test-contract mismatch: the
  focused fixture omits `showTable`, and V0.19 requires false-by-default
  chart-table markup omission. Any test correction belongs to a separately
  approved repair sprint; no S164 test or source edit is authorized.
- Leave Help topic inventory, export default, editor focus, signature-help
  cause, and Graph timeout unresolved. Preserve historical S160-S163 results
  and keep V0.28 closed.

## Sprint 164 Architect Pack (2026-12-28)

- S164 is read-only diagnosis and planning-record work. Do not implement
  repairs, weaken tests, alter historical results, or reopen V0.28.
- Reproduce the six named UI residuals only through their focused test files,
  one command at a time and one worker, after recording the two protected
  Sprint 112 outputs and receiving each command/output authorization.
- A native Graph run requires attributable fixture/build evidence and a
  separate exact command/output authorization. If unavailable, preserve the
  Graph row as blocked and name the minimum missing evidence.
- Classify an assertion mismatch only against an authoritative product
  contract and direct observation. Unknown or contested behavior remains
  unresolved; repairs are eligible for Sprint 165 only when cause, owner,
  and focused test boundary are supported.

## Sprint 163 Builder Closeout (2026-12-28)

- Do not launch the available installer or development payload: neither is
  attributable to the reported timeout, and no safe incident fixture or
  relevant runtime logs were identified.
- Keep the live Graph diagnosis blocked until a sanitized fixture,
  timestamped app/webview logs with operation/request identifiers, and the
  exact executable/build revision are supplied. Static source and the S162
  mock/service checks do not identify the timed-out operation.
- Preserve all six S162 UI outcomes unchanged and leave their dispositions
  with the Lead Developer. No source/test corrections or residual decisions
  are authorized; V0.28 remains closed.

## Sprint 163 Architect Pack (2026-12-28)

- Use only project-local evidence clearly associated with the Graph timeout,
  including relevant files that are not tracked by Git. Keep local artifacts
  unmodified and out of commits; do not expose private contents or paths in
  tracked evidence.
- Verify executable/build provenance before any reproduction. A screenshot
  title or the current package version is not sufficient evidence of the
  target build.
- Sprint 163 is diagnosis only. Do not rerun S162 Graph/residual tests,
  assign residual causes, or make source/test corrections.
- The Lead Developer owns the six residual dispositions. Preserve their
  S162 outcomes until the Lead Developer makes individual decisions.

## Sprint 162 Builder Closeout (2026-12-28)

- Do not infer the timed-out graph operation from the screenshot, graph
  harness test, or service-level test. Live diagnosis requires the sanitized
  project fixture, relevant app/webview logs, and actual executable/build
  identity.
- The diagram test's two changed Sprint 112 outputs were restored only after
  separate explicit approval; their hashes match the pre-run baselines. The
  other five residual UI files ran once after their own command/output gates.
- All six residual assertions match the S161 observed failures, but the
  current rechecks do not establish their underlying causes or change S161's
  S160 causality conclusions.
- Do not infer a Graph RPC layer or define repair scope until the missing
  reproduction evidence exists. S162 made no source or test edits; V0.28
  remains closed.

## Post-V0.28 Desktop Follow-Up — Sprint 162 Pack (2026-12-28)

- Keep V0.28 closed with the existing S160/S161 results and attention
  residuals unchanged.
- Include the newly reported Graph RPC timeout and all six S161 residuals in
  successor diagnosis. Do not assume the screenshot identifies the timed-out
  operation; its window title reports V0.27.0, so verify the actual build and
  revision used for any reproduction.
- Sprint 162 is diagnosis only. Do not pre-authorize or pre-scope code/test
  corrections; prepare follow-up sprint(s) from S162 evidence.
- Preserve S161's conclusion that its six failures were not attributed to
  S160. New evidence may update current outcomes but must not erase the
  historical conclusion or label the failures pre-existing.

## V0.28 Sprint 160 Lead Developer Closeout (2026-12-28)

- Following S161's isolated triage, the Lead Developer directed S160 and
  V0.28 feature implementation to close.
- Record the six unresolved UI failures as attention; retain the exact full
  UI result of 78 passed, 6 failed, and 1 skipped. Do not label them
  pre-existing or passing.
- No release, publication, deployment, distribution, certification, or
  platform-readiness authority follows.

## V0.28 Sprint 161 Builder Causality Findings (2026-12-28)

- Serial isolated evidence found no demonstrated S160 cause for any of the
  six residual UI failures. Keep each as unrelated behavior for separate
  Product Owner disposition; do not call them pre-existing without a
  complete pre-S160 UI baseline.
- Make no code/test changes. Preserve S160's final 78 passed, 6 failed,
  1 skipped result and do not repeat the full suite.
- The diagram test changed the two known tracked S112 outputs. Restore only
  those files after separate explicit approval; their final hashes match the
  pre-run inventory.
- At the time of S161 triage, S160 awaited disposition. The later Lead
  Developer closeout is recorded above.

## V0.28 Sprint 161 Residual Scope (2026-12-28)

- Bound S161 to evidence-based triage of the six remaining S160 UI failures.
  Do not presume they are pre-existing because S158's UI suite never reached
  tests.
- Repair only a failure proven to result from an S160-owned change, after a
  fresh file-specific Builder code gate. Do not repair unrelated product or
  test behavior under S161; report it for separate Product Owner disposition.
- Preserve S160's 78/6/1 result and evidence. If S161 makes no changes, do not
  repeat the full UI suite just to seek a different result. If approved
  changes are made, run one integrated full suite after focused verification.
- Before any UI command, inventory the two tracked S112 outputs known to be
  written by diagram playback tests and obtain explicit command/output
  approval. Do not restore them without separate approval.

## V0.28 Sprint 160 Scope and Sequence (2026-12-27)

- By Product Owner decision, use Sprint 160 for the V0.28 Project Explorer
  tree/toolbar and minimized-Explorer splitter implementation. Reserve Sprint
  161 for integrated desktop UX acceptance and V0.28 closeout.
- Keep the V0.28 product scope unchanged. Update the master plan visibly to
  explain that Sprint 159 was consumed by the separate V0.27 runtime
  correction.
- Require staged Builder code gates and direct visual checkpoints between
  Explorer and splitter implementation. A Playwright startup fix is
  conditional on a new S160 failure before assertions and requires its own
  narrow code gate.

## V0.28 Sprint 160 Stage 1 Builder Decisions (2026-12-27)

- Use the already-installed Reka UI `TreeRoot`/`TreeItem` primitives for
  accessible tree navigation and keyboard expansion; do not add a dependency.
- Keep folder expansion local. While filtering, expand the matching tree
  branch without replacing the saved local expansion state; clearing search
  returns to that state.
- In the responsive stacked workbench, lay the minimized Explorer actions
  horizontally so all three controls fit its 44px rail.
- The initial Windows Playwright startup error occurred before assertions.
  The Lead Developer separately approved changing only the web-server
  command to `bun run vite` and one scoped rerun; preserve the original
  failure.

## V0.28 Sprint 160 Stage 2 Read-only Diagnosis (2026-12-27)

- With the Explorer minimized, App.vue removes the first resize handle but
  keeps all three panels. Reka UI pairs resize handles with adjacent panels
  by DOM index; the remaining editor/context handle is therefore bound to
  the fixed-size Explorer/editor pair, making both pointer and keyboard
  resizing ineffective.
- The harness reproduced unchanged panel widths after keyboard and pointer
  input and showed the surviving handle controlling `explorer-panel`.
  Collapsed default percentages also total less than 100 because the editor
  default still subtracts the expanded Explorer width.
- Preserve the expanded Explorer width when context resizing occurs in the
  collapsed layout. At the time of diagnosis, the Stage 2 correction and
  regression test still required a separate code gate.

## V0.28 Sprint 160 Stage 2 Builder Implementation (2026-12-27)

- Keep a hidden, disabled Explorer handle in the panel group while collapsed
  so the visible editor/context handle retains the correct panel index.
- Calculate editor and Graph panel defaults from the active Explorer
  percentage, and do not overwrite the expanded Explorer width from a
  collapsed layout event.
- Add minimized/restored pointer and keyboard coverage in the existing
  resizable-runtime UI test. No RPC, persistence schema, or dependency change.

## V0.28 Sprint 160 Full UI Stop (2026-12-27)

- After separately approved test-callsite and harness-fixture corrections,
  the one permitted full UI rerun completed with 78 passed, 6 failed, and
  1 skipped. Preserve the six failures and do not exceed the two-attempt
  limit or broaden into unrelated repairs.
- Keep Sprint 160 unclosed until the Architect/Lead Developer decides whether
  to plan follow-up work or handle these residuals separately.

## V0.28 Sprint 160 Residual Disposition (2026-12-27)

- The Lead Developer chose to keep Sprint 160 open and hand the six remaining
  full-UI failures to the Architect for separate follow-up planning.
- No third full UI run or unrelated repair is authorized in this Builder
  session. Sprint 161 remains integrated V0.28 acceptance and closeout.
- This 2026-12-27 disposition was superseded by the Lead Developer's
  2026-12-28 direction to close S160 with the six failures retained as
  attention residuals.

## V0.27 Sprint 159 Product Owner Disposition (2026-12-27)

- The Product Owner accepted the S159 Builder implementation and verification
  closeout. This does not authorize release, publication, deployment,
  distribution, certification, or platform readiness.

## V0.27 Sprint 159 Builder Closeout (2026-12-27)

- Restrict Measurement argument discovery for `an.allclose` and `an.isclose`
  to supplied positional arguments with corresponding source nodes. Keep the
  backend arguments unchanged so omitted tolerance defaults remain owned by
  the package.
- Focused interpreter tests cover both calls with two arguments and with only
  `rtol` supplied, using numeric and Measurement operands. Existing fully
  supplied tolerance behavior remains covered; dimensioned Measurement
  tolerances still produce the established source-located AMX error.
- The exact commands and first focused-test assertion correction are recorded
  in the S159 `builder-evidence.md`. No scope expansion or prior sprint
  residual change was needed.

## V0.27 Sprint 159 Scope (2026-12-27)

- The Product Owner selected both `an.allclose` and `an.isclose` for the
  omitted-optional-tolerance runtime correction because they share the
  affected Measurement comparison path.
- Restrict the follow-up to supplied-argument/source-node handling and
  focused runtime tests. Preserve package defaults, existing Measurement
  checks, S158 acceptance, and all separate S155-S158 residuals.
- Preparing this pack does not approve Builder source/test edits; the
  Builder must pass a fresh explicit code gate before implementation.

## V0.27 Sprint 158 Product Owner Disposition (2026-12-22)

- The Product Owner accepted and closed Sprint 158 after performing checks
  and tests, and confirmed that V0.27.0 feature implementation is complete.
- Preserve the Builder's recorded EBUSY, desktop UI startup, S155
  `an.allclose`, and S157 CLI residuals as evidence; acceptance does not
  reclassify them or imply release/publication.

## V0.27 Sprint 158 Builder Closeout (2026-12-22)

- The Lead Developer authorized the exact S158 command matrix and listed
  inventory roots. Execute those commands once; do not retry the S157 EBUSY
  or the S158 UI startup failure, and do not clean or restore outputs.
- Preserve S158's VS Code 32/1 EBUSY result and desktop `test:ui` pre-start
  block as separate residuals. Do not merge them with S152, S156, or S157
  history.
- No separately authorized/completed S155 `an.allclose` correction evidence
  was present; retain the known omitted-tolerance limitation as ATTENTION.
- Keep S157's existing-target CLI AMX6001 refusal; no fresh output path or
  artifact is required. Builder closeout remains subject to separate Product
  Owner disposition; no release or platform claim follows.

## V0.27 Sprint 158 Architect Scope (2026-12-22)

- Keep S158 within the V0.27 master plan's integrated evidence and closeout
  scope. No production/source/test changes, release action, or platform
  certification is authorized.
- Per Lead Developer direction, preserve the S157 EBUSY result as a residual;
  do not investigate, retry, or repair the runner in S158.
- Preserve S157's CLI AMX6001 refusal and existing target. No new CLI output
  path or artifact is required.
- Verify the separately assigned S155 `an.allclose` correction only if
  separately authorized and completed with evidence; otherwise retain the
  issue as attention.
- Submit the Builder's closeout recommendation for separate Product Owner
  disposition.

## V0.27 Sprint 157 Builder Closeout (2026-12-22)

- Record Sprint 157 Builder implementation as complete with validation
  residuals, not as a clean host/UI result or release. The full root suite
  passed 875/0, focused transpiler tests passed 75/0, desktop tests passed
  9/0, and VS Code compilation passed.
- Do not overwrite the pre-existing CLI output target. The transpilation
  command safely returned AMX6001; the existing 26,397-byte file retained
  SHA-256 `03CAFE04E91119DAA33E746E3FBF4F8CE550B4C4F9E5F1E0FF11C1596454520F`.
  The Lead Developer confirmed a fresh CLI artifact is not needed. Retain
  this as a residual; do not select another destination or claim CLI file
  emission was validated.
- Record the S157 VS Code host run separately from S156: S157 was 31 passing,
  2 failing, both EBUSY temporary-directory cleanup errors. Do not retry only
  to force a green result. Preserve S156's 32/1 result and the desktop
  Playwright pre-start failure; the desktop UI suite was not run for S157.
- Keep the omitted-tolerance `an.allclose` defect with its separate S155
  runtime replan; no runtime adapter change or repair is part of this closeout.
- The approved desktop starter-bundle adjustment includes the new numbered
  example in the offline guide resource list and tests that inclusion.
- No `planning/ROADMAP.md` exists, so no roadmap row was changed. The
  Architect-authored sprint plan and scope files remain separate from Builder
  implementation ownership.

## V0.27 Sprint 157 Stage 3A Builder Findings (2026-12-22)

- The input-free numerical example and generated/interpreter example test
  pass at the recorded scope. The example uses only catalogued calls, explicit
  seeding, and `an.array_equal`; it does not invoke the failing omitted-
  tolerance `an.allclose` form.
- The Lead Developer's separate S155 runtime replan remains the owner of
  the `an.allclose` defect. No S155 runtime code was changed.
- Stage 3B documentation/help edits await the operator checkpoint; this does
  not close or accept Sprint 157.

## V0.27 Sprint 157 allclose Residual (2026-12-22)

- Treat the optional-tolerance `an.allclose` TypeError as a separate S155
  runtime defect, not a S157 transpiler implementation change. The Lead
  Developer directed a separate runtime replan; S157 keeps
  `nativeApiRuntime.ts` unchanged.
- Use `an.array_equal` or another verified predicate in S157 parity
  fixtures/examples. If `allclose` appears in the V0.27 specification,
  disclose the current limitation without removing it from the accepted
  catalog or claiming the omitted-tolerance form works.
- S158 verifies the separate correction if authorized/completed; otherwise
  it records the remaining case as attention.

## V0.27 Sprint 157 Lead Developer Replan Direction (2026-12-22)

- The Lead Developer selected an Architect replan that includes narrowly
  scoped checker/result typing for the observed native-call return mismatch.
- Scalar-preserving elementwise calls infer scalar versus list from input
  shape; seeded random calls infer scalar when optional `size` is omitted and
  a list when a numeric `size` is supplied. Apply these rules from shared
  catalog metadata, including `an.abs`, `an.multiply`, and
  `an.random.random`.
- Retain private `NativeResult<...>` for genuinely ambiguous shapes/categories.
  Do not widen public `CheckedType` or change S155 runtime semantics.
- This replan extends S157 to `checkDocument.ts`, `nativeApi.ts`, the catalog
  check/generator, and focused tests. The initial code gate did not approve
  these additions; a fresh code-gate approval is required.

## V0.27 Sprint 157 Stage 1 Builder Findings (2026-12-22)

- The catalog now supplies result-shape rules for the approved scalar-
  preserving operations and seeded Generator methods with optional `size`.
  Checker inference uses the rule only where the input shape/category is
  proven and retains conservative private results otherwise.
- Catalog generation/check, root build, and focused checker/catalog tests
  passed. Public `CheckedType`, catalog inclusion/exclusion scope, and S155
  runtime semantics were not changed.
- Stage 1 is pending the operator checkpoint; this is not Sprint 157
  acceptance or closeout.

## V0.27 Sprint 157 Stage 2 Builder Halt (2026-12-22)

- Focused transpiler parity validation passed 74/0 (1,168 expectations),
  including strict generated compilation/execution and source diagnostic
  identity. The Builder stopped before documentation/example work after the
  interpreter path exposed an `an.allclose` optional-argument failure in
  `src/runtime/nativeApiRuntime.ts`.
- The S155 runtime adapter is outside S157 ownership. It was not changed;
  the test fixture uses `an.array_equal` instead and makes no claim about
  `an.allclose`. Architect direction is required before continuing.
- No Sprint 157 closeout or release claim is made.

## V0.27 Sprint 157 Runtime Defect Direction (2026-12-22)

- The Lead Developer directed a separately scoped S155 runtime replan for
  the `an.allclose` omitted-optional-argument source lookup failure.
- Sprint 157 remains paused before documentation/example work until the
  Architect defines the separate runtime scope and any needed S157
  acceptance update. No change to `src/runtime/nativeApiRuntime.ts` was
  authorized or made.

## V0.27 Sprint 157 Builder Findings (2026-12-22)

- No product-semantic decision was made. The approved transpiler/runtime
  implementation is partial and unaccepted; the V0.27 spec, example, and
  documentation scope has not started.
- Focused validation ended 69 passing / 1 failing after the root build. The
  remaining checker error reports scalar `an.abs(value)` as `Number[]` in a
  function declared to return `Number`. A random-call wrapper also exposed a
  `NativeResult<array|number>` versus `Number[]` mismatch. The Builder stopped
  rather than modifying the out-of-scope checker/catalog.
- The Product Owner approved the narrow `tests/nativeApi.test.ts` change that
  replaces the old expected-transpiler-failure assertion with the new
  runtime-helper lowering expectation. Do not treat this approval as approval
  to change checker or catalog semantics.
- The protected diagram bundle remains 83,556 bytes, blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.
  Sprint 157 is not closed; Architect replan and a fresh code gate are needed.

## V0.27 Sprint 156 Product Owner Closeout (2026-12-22)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** The Product Owner
  chose to close Sprint 156 while retaining both the final VS Code 32/1
  EBUSY result and the desktop Playwright webServer startup block.
- This closeout does not assert a clean host suite, desktop UI/visual pass,
  release readiness, or platform certification. Neither runner was repaired.

## V0.27 Sprint 156 Builder Findings (2026-12-22)

- No product-semantic decision was made. The desktop editor payload now uses
  a signature list with active signature/parameter indices; legacy
  single-signature help is represented as a one-entry list.
- The final VS Code host suite retains one Windows EBUSY temp-cleanup failure
  (32 passing, 1 failing). The desktop Playwright webServer failed before
  test startup with the inherited Windows command issue. Do not repair either
  runner under S156.
- Root, desktop RPC/service, typecheck, and web-build checks passed; the
  generated diagram runtime hash is unchanged. Product Owner disposition of
  the residuals is required before sprint closeout.

## V0.27 Sprint 156 Architect Decisions (2026-12-22)

- Reuse S154/S155 shared catalog and editor facts as the only source of
  native names/signatures. VS Code maps all applicable overloads into LSP
  signature help; desktop RPC carries a signature list, active signature,
  and active parameter to CodeMirror.
- Keep desktop on its existing typed RPC; do not add an LSP transport.
  Preserve path/revision, active request identity, unsaved-buffer overlays,
  stale-response rejection, workspace bounds, and Markdown/TypeScript
  boundaries.
- Keep S155's two VS Code 31/1 EBUSY results as an accepted residual; retain
  S153's 31/1 and S154's separate 32/0. Do not repair the unrelated runner
  under S156. Preserve the generated S155 diagram bundle hash and verify it
  remains free of `numpy-ts`.

## V0.27 Sprint 155 Product Owner Closeout (2026-12-22)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** The Product Owner
  directed: "Flag this sprint as completed and accepted."
- Accept the VS Code host EBUSY cleanup failure as a recorded residual:
  two authorized runs reported 31/1; S153 recorded the same result and S154
  separately recorded 32/0. The test was not repaired, and this acceptance
  does not assert a clean VS Code run.
- Root, catalog, diagram, Node 22.23.2, and desktop checks passed. No release,
  publication, deployment, visual UI acceptance, or platform certification
  authority follows.

## V0.27 Sprint 155 Builder Findings (2026-12-22)

- No new product-semantic decision was made during Stage 2B. The Builder
  completed the approved runtime adapter and the code-gate amendments needed
  to validate private `NativeResult<...>` alternatives and dtype-union
  results; these remain private implementation details.
- Root, focused, diagram, Node 22.23.2, and desktop checks passed. The
  generated diagram bundle remains free of `numpy-ts`.
- Two authorized VS Code host runs each ended 31/1 on Windows `EBUSY` during
  temp directory removal. Preserve this as a test-runner residual; do not
  infer visual acceptance or repair unrelated runner behavior. The Product
  Owner accepted S155 with this recorded residual.

## V0.27 Sprint 155 Product-Owner Decision (2026-12-22)

- Reject Measurement inputs to all `an.fft.*` operations except value-
  preserving `an.fft.fftshift` and `an.fft.ifftshift`. This includes Fourier
  transforms and frequency constructors. The two shifts may reorder
  Measurements but preserve each value and display unit exactly. Do not
  discard an imaginary component or unit; Complex results remain Complex.
- The S155 packet must be amended to reflect this narrower rule before
  implementation. The Architect amended all four S155 sprint documents on
  2026-12-22. This decision does not approve code changes; obtain a revised
  Builder code gate before implementation resumes.

## V0.27 Sprint 155 Diagram Runtime Boundary (2026-12-22)

- Keep the generated `diagramBrowserRuntime` free of `numpy-ts`. The Stage 2
  build exposed a static dependency from the shared expression evaluator to
  the numerical adapter. Inject the native executor only into the normal
  document-evaluation environment.
- Preserve dynamic diagram frames and ordinary user-defined `fn` calls:
  the existing shared AMX evaluator resolves and runs those functions before
  each frame is drawn. Numerical values needed in a diagram are computed
  during normal document evaluation and passed as AMX bindings. Direct or
  transitive native calls in frame-evaluated diagram expressions fail with a
  source-located diagnostic before browser rendering.
- The Lead Developer selected this boundary after reviewing the Builder's
  Stage 2 finding: diagrams do not bundle or invoke `numpy-ts` directly, while
  ordinary `fn` expressions remain executable through the current evaluator.
- The existing 8,782,086-byte generated output remains untouched and
  unaccepted. The isolated build may generate a replacement; it must use the
  build script and prove the `numpy-ts` module is absent. No manual restore or
  code-gate approval is implied.

## V0.27 Sprint 155 Transitive Diagnostic Location (2026-12-22)

- The Lead Developer accepts a source-located diagnostic at the function
  declaration start when a native call is discovered transitively in that
  function body. This is sufficient source context for the diagram-frame
  rejection.
- The Architect amended the S155 acceptance and test expectation: direct
  calls retain call/path or argument locations, while transitive calls may
  report the containing function declaration start if the inner token source
  is unavailable.
- The two prior repair attempts remain historical and are not reset. After a
  revised code gate, the test may be run once as revalidation under the
  changed criterion. Any distinct failure remains subject to the standard
  two-attempt limit.

## V0.27 Sprint 155 Architect Decisions (2026-12-22)

- Keep S154's private `NativeResult<...>` static category and avoid broadening
  the public `CheckedType` union. The runtime adapter determines scalar,
  array, and multi-result AMX values from actual results and catalog metadata.
- Complete all S153-approved Measurement operation rules in S155. Every
  catalog path must state either its machine-readable accepted rule or
  explicit Measurement rejection; static checking and runtime consume the
  same rule.
- Keep `NativeGenerator` evaluation-scoped and unavailable through exports,
  `Environment.toObject()`, CLI result maps, diagrams, and serialization.
- Preserve exact `numpy-ts@1.8.0`. Use Bun-native metadata checks only; a
  changed latest candidate or integrity requires a new Product Owner
  decision. Do not modify or restore the generated diagram runtime without
  separate approval.

## V0.27 Sprint 154 Product Owner Closeout (2026-12-22)

- **Disposition:** ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The Product Owner
  accepted the S154 implementation at the reported automated/evidence scope.
  This is not release or platform certification authority.
- Accept the private, non-exportable `NativeResult<...>` treatment for
  scalar/array result alternatives in S154; carry the limitation into S155
  planning rather than expanding the current checker in this closeout.
- Defer the S153 Measurement families not statically covered by S154 to S155.
  S154's current checked families remain dimensionless calls, basic
  arithmetic, `sqrt`, and `sum`/`mean`/`min`/`max`.
- Accept the npm-cache baseline gap as an irrecoverable, recorded evidence
  residual. Metadata lookups preceded the fresh inventory; the user required
  Bun-only commands thereafter. Do not clean or restore cache data.
- Retain the build-generated `src/renderer/diagramBrowserRuntime.ts` output
  after the Product Owner approved using the then-current file as the
  baseline. Hash and validation details are in
  [S154 Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).

## V0.27 Sprint 154 Builder Findings (2026-12-22)

- `numpy-ts@1.8.0` remains the exact root dependency selected for S154; the
  Bun lock integrity and all 700 installed package files match the S153
  accepted evidence. No child package copy was added.
- Qualified native calls are represented by a dedicated AST node and resolved
  only through the versioned catalog. The reserved namespace is `an`; there
  is no `np` alias, arbitrary property lookup, numerical invocation, or
  transpiler emission in this sprint.
- At Builder submission, the existing `CheckedType` consumers could not
  safely accept a new broad union kind without expanding the approved scope.
  The Product Owner subsequently accepted the private `NativeResult<...>`
  category for S154; it cannot be used in an AMX annotation or exported.
- Static Measurement checks cover dimensionless calls, basic arithmetic,
  `sqrt`, and `sum`/`mean`/`min`/`max`. The Product Owner accepted deferring
  the other S153 Measurement families to S155.
- The root build regenerated `src/renderer/diagramBrowserRuntime.ts`; the
  Product Owner directed the Builder to retain the current generated output.
  It was not manually edited. The user also directed Bun-only commands after
  two initial metadata queries; the accepted fresh baseline and remaining
  npm-cache delta are recorded in S154 evidence.
- Validation results, output/cache inventories, and first failures/retries
  are in [S154 Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).

## V0.27 Sprint 153 Product Owner Candidate Acceptance (2026-12-22)

- The Product Owner accepted Sprint 153's GO recommendation for the exact
  `numpy-ts@1.8.0` candidate for Sprint 154 planning. Keep this exact version
  pinned; if the latest stable candidate or integrity changes before
  implementation, stop and obtain a new Product Owner decision.
- Sprint 154 may add the package at the repository root and build the static
  catalog from the accepted S153 inventory. This is product candidate
  acceptance, not Builder code-gate approval and not release authority.
- S153's plan correction is incorporated: inventory resolved OS temporary
  roots before host tests and record their deltas without cleanup/restoration.

## V0.27 Sprint 153 Builder Findings and Recommendation (2026-12-21)

- The registry's latest stable release was `numpy-ts@1.8.0` (MIT, Node
  `>=22`); pin, package integrity, all 700 published-file hashes, and package
  sizes are recorded in S153 evidence. Do not float the version.
- The version-specific API inventory contains 2,047 callable rows across
  `.`, `./node`, and `./core`: 1,203 proposed and 844 explicitly excluded,
  with no missing or undeclared runtime callables. The proposed AMX mapping
  uses reserved root `an`, no `np` alias, and no receiver-call syntax.
- The Builder recommends GO for the candidate: root Bun, direct Node 22.23.2,
  VS Code-style CommonJS Node 22, desktop Bun worker, and actual Chromium/Vite
  probes all passed. The operation-level numerical/Measurement contract,
  including explicit unsupported cases, is in S153 `numerical-contract.md`.
- This is a Builder recommendation, not a Product Owner decision or
  production dependency approval. The Product Owner must accept/reject the
  candidate before S154 integration. No production source, manifest,
  lockfile, generated bundle, or test changed in S153.
- Preserve current baselines separately: root 845/0 and build pass; desktop
  typecheck, test/RPC, and web build pass; desktop `test:ui` fails before tests
  on the inherited Windows command; VS Code remains 31/1 at inherited EBUSY.
  S152's earlier and follow-up outcomes remain time-scoped and unchanged.
- The Builder did not clean or restore outputs/caches. S153's pre/post
  inventory evidence records all inventoried roots; OS temp roots were not
  pre-inventoried, so their exact delta is unknown. A targeted post-run
  observation records the remaining empty EBUSY directory.

## V0.26 Sprint 152 Product Owner Closeout (2026-12-14)

- **Disposition:** ACCEPTED/CLOSED WITH RECORDED RESIDUALS. The Product
  Owner stated, "This sprint is accepted and can now be closed."
- Preserve the Builder's BLOCKED/OPEN recommendation as the original
  evidence-based recommendation. The Product Owner reports completing and
  accepting every manual row; record this separately from Builder observation.
  Builder direct statuses remain BLOCKED/NOT RUN because row-level host,
  action, result, and artifact details were not supplied.
- Authorized follow-up resolved the README-link failures and the V0.12
  enum-to-primitive checker mismatch while preserving distinct enum identity.
  Final root suite is 844/0; the desktop package test and standalone RPC
  contract both pass. No package or lockfile dependency changes were needed.
- Keep the S152 VS Code 31/1 EBUSY result and S151's distinct 32/0 result
  visible. No VS Code rerun after the checker follow-up or Builder-observed
  visual acceptance is claimed. `planning/STATUS.json` remains unchanged;
  no release or platform-certification authority follows.

## V0.26 Sprint 152 Builder Findings (2026-12-14)

- Direct execution of `vscode-extension/dist/server.js` on the existing Node
  22.23.2 runtime passed a bounded LSP initialize/shutdown/exit handshake;
  the server hash and full transcript are in S152 artifacts.
- Preserve root 834/9, desktop `AMX3002`, Windows desktop UI startup failure,
  VS Code 31/1 EBUSY, and S151's separate 32/0 run. No residual was repaired
  or reclassified. S152 output/cache deltas remain in place.
- S152 visual UI rows are BLOCKED/NOT RUN: available interaction tools did
  not control native VS Code or Electrobun windows. Historical protocol/RPC
  probes and automated host tests remain separate evidence classes.
- No AMX product-semantic decision was discovered. Builder recommendation is
  BLOCKED/OPEN; Product Owner disposition is pending. `planning/STATUS.json`
  remains unchanged and no release/platform authority follows.

## V0.26 Sprint 152 Preparation (2026-12-14)

- S152 is integrated parity and V0.26 closeout only. Treat S151's
  ACCEPTED/CLOSED WITH RECORDED RESIDUALS as acceptance at its recorded
  scope, not as evidence that unobserved UI rows passed.
- Direct Node 22.23.2 execution of the VS Code server bundle is a required
  S152 evidence row; `node22` compile, Bun probe execution, and VS Code host
  Node 24.21.0 do not establish it. If the runtime is unavailable, record
  BLOCKED without downloading/substituting a runtime unless separately
  authorized.
- Complete the VS Code and desktop manual parity matrix for all existing
  capabilities and the five new features. Keep protocol/RPC probes,
  automated host tests, and visual application observations as separate
  evidence classes.
- Preserve S151's root/desktop/VS Code failures, the intermittent 31/1 and
  32/0 VS Code results, S150/S151 output-cache deltas, and test-file freeze.
  No release, publication, deployment, distribution, or platform claim.
## V0.26 Sprint 151 Product Owner Closeout (2026-12-14)

- The Product Owner stated that Sprint 151 is accepted and can be closed.
  Record ACCEPTED/CLOSED WITH RECORDED RESIDUALS at the evidence and
  user-reported verification scope in S151 `builder-evidence.md`.
- Preserve all automated failures and evidence classifications. The Product
  Owner's report that desktop functionality looks correct is separate from
  the unobserved row-by-row manual matrix and from the desktop automated
  `AMX3002`/Windows UI runner outcomes.
- Keep direct Node 22.23.2 execution and earliest historical VS Code runtime
  compatibility unproven. S152, release, and platform certification remain
  separate; `planning/STATUS.json` is unchanged.

## V0.26 Sprint 151 Builder Findings (2026-12-14)

- The approved VS Code client dependency is pinned at
  `vscode-languageclient@12.0.0` (MIT; VS Code engine `^1.91.0`). Reuse the
  Langium root dependency's `vscode-languageserver@10.1.2` (MIT); do not add a
  second desktop LSP transport.
- The new VS Code server uses the shared parser/editor contracts and standard
  LSP protocol. Desktop workspace-symbol requests use the existing typed RPC,
  are bounded to the active project, and carry `projectGeneration` and
  `requestId`; open unsaved text takes precedence.
- No AMX product-semantic decision was needed. No generated Langium/Typir API,
  S150 private runtime registry, test file, or module-loader policy changed.
- The user-approved uncapped retry policy was followed. Preserve all first
  failures and retries in the S151 Builder evidence.

## V0.26 Sprint 151 Preparation (2026-12-14)

- Use a real Langium LSP server/client path in VS Code for existing and new
  language features. Keep the directly tested VS Code floor at `^1.143.1`
  and selected Node 22 build target; earliest historical runtime compatibility
  remains unproven and must not be claimed.
- Expose the same shared language/editor services to desktop through the
  existing typed RPC and CodeMirror surfaces; do not add a second desktop LSP
  transport. RPC payloads remain framework-neutral and preserve document
  revision/request identity, unsaved-buffer freshness, and source offsets.
- Implement signature help, AMX-only semantic tokens, inferred-type hints for
  unannotated `let` bindings, project/workspace-scoped symbols, and AMX
  declaration/nested-block folding in both clients. Preserve existing
  providers/capabilities and Markdown/TypeScript behavior.
- S151 must not import S150's private runtime-model registry or generated
  Langium/Typir types, or modify any test file. Verify the new features with
  the manual matrix required by the master plan.
## V0.26 Sprint 150 Product Owner Closeout (2026-12-14)

- Reuse only the Langium documents already created and linked by the S149
  checker path. Retain them in a private WeakMap keyed by the specific
  checker invocation; do not change public checker/runtime-plan results.
- Generated models are the executable-block source for runtime preparation;
  a private compatibility adapter retains the existing runtime visitor and
  semantic helpers. Carry checker-derived enum `resolvedValues` and effective
  inherited record fields into adapted declarations. Fallback to compatibility
  statements only for Langium parse errors or an explicitly unsupported node.
- `moduleLoader.ts` remains the only filesystem/import/security authority.
  Formatter and report inline expressions enter through the Langium-backed
  parser adapter. S151 must not import generated AST, Typir, or S150 private
  runtime-context APIs.
- The Product Owner selected the handoff's uncapped retry policy over the
  `/build` prompt's two-repair limit. Preserve every first failure and retry.
- The Product Owner accepted and closed S150 with recorded residuals.
  Preserve the S149 root, desktop, and VS Code residuals; do not alter
  `planning/STATUS.json` or infer release/platform readiness.

## V0.26 Sprint 150 Preparation (2026-12-14)

- Consume the S149 memory-only Langium documents and services only for AMX
  blocks and module text admitted by `moduleLoader`. Reuse private module,
  block, and original-source metadata; do not create file-backed Langium
  workspaces or expose generated AST nodes through public AST/checker APIs.
- Move evaluator traversal and runtime expression/statement dispatch to
  generated Langium AST while preserving OpenAMX runtime semantics, source
  ordering, diagnostics, and public compatibility adapters.
- Keep `moduleLoader.ts` as the filesystem/security authority, and retain the
  existing TypeScript bridge, report/view/diagram emissions, data validation,
  and serialization behavior. Do not start S151 editor/provider migration.
- Preserve the S148/S149 provider-test bundling and Typir test declaration
  mappings; no test files may change. Record a fresh output/cache baseline
  before S150 verification writes.
## V0.26 Sprint 149 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S149 with recorded residuals at the
  evidence scope in the Sprint 149 `builder-evidence.md`.
- Implemented Langium declaration indexing, scopes, and identifier linking
  over only explicitly supplied in-memory block documents, combining local
  declarations with symbols admitted through existing checker context.
- Added an AMX Typir custom type adapter for existing `CheckedType` values,
  source-order inference context, Typir assignability, and AMX-coded
  annotation validation. Existing AMX checker diagnostics remain the public
  compatibility authority where specialized rules apply.
- Each synthetic Langium document carries private module identity, block
  index, and original source start metadata. `moduleLoader.ts` remains the
  canonical filesystem/security authority.
- User explicitly approved adding only Typir declaration mappings to
  `vscode-extension/tsconfig.test.json` after the unchanged test workflow
  could not resolve package exports. S148 provider bundling and pinned runner
  remain unchanged.
- Preserve the final 834/9 root result,
  desktop RPC failure, VS Code EBUSY failure, and missing pre-run cache
  inventory. No tests, dependencies, `planning/STATUS.json`, or runtime/
  editor integrations changed. No release or platform-certification claim
  follows.

## V0.26 Sprint 149 Preparation (2026-12-14)

- Follow the approved V0.26 master-plan S149 scope: use Langium indexing,
  scopes/linking and validation plus Typir-Langium inference/assignability
  for AMX semantics, adapting results to existing `CheckedType`,
  `ModuleCheckContext`, `ModuleCheckResult`, and diagnostic contracts.
- Keep the public parser/checker/evaluator APIs stable. Preserve import and
  re-export visibility/order, declaration conflicts, entry-module behavior,
  module cycles/containment, and analysis limits.
- `moduleLoader.ts` remains the filesystem/security authority. S149 may add
  semantic module/document services but must not replace canonical path,
  containment, symlink, cycle, or size policies with generic Langium
  workspace behavior.
- S149 does not migrate evaluation traversal or editor providers; those stay
  in S150 and S151. Existing test files remain unchanged.

## V0.26 Sprint 148 Product Owner Runtime Decision (2026-12-14)

- The Product Owner selected raising the VS Code runtime floor rather than
  retaining Node 18 or changing to the older framework line. Use the S147
  range-aligned candidate: Langium 4.4.2, Langium CLI 4.4.1, and
  Typir-Langium 0.3.4, whose supported Node intersection is
  `^22.23.2 || ^24.15.0 || >=26`.
- S148 must prove direct execution on Node 22.23.2 and verify the actual Node
  runtime of the minimum supported VS Code Extension Host before production
  adoption. Only then may the bundle target and `engines.vscode` be aligned to
  the evidenced host floor. A successful Node 18-targeted compile is not
  runtime evidence.
- S148 retains OpenAMX's existing YAML/front-matter, Markdown, and exact
  fence-framing boundary; Langium parses executable AMX blocks behind the
  complete-document facade. The S147 spike did not qualify replacing outer
  document framing with a Langium grammar.
- Keep the existing public parser/checker/evaluator contracts. Type analysis,
  linking, evaluator traversal, and editor-provider/LSP migration remain in
  S149-S151. No test files may be changed.

## V0.26 Sprint 148 Builder Findings (2026-12-14)

- Direct runtime evidence passes for Node 22.23.2 and for the pinned VS Code
  1.143.1 Extension Development Host on Node 24.21.0. The root lock resolves
  one Langium 4.4.2 with Langium CLI 4.4.1 and Typir-Langium 0.3.4.
- The production VS Code manifest and bundle now declare `^1.143.1` and
  `node22`, respectively. 1.143.1 is the minimum directly tested host; the
  official 1.141-1.143 release notes reviewed do not identify the earliest
  VS Code release to ship a compatible Extension Host Node runtime. Do not
  claim that historical earliest floor without more evidence.
- The complete root suite returns 834 passing / 9 failing after two local
  parser regressions were repaired. All remaining failures are the inherited
  documentation/example group. Desktop and VS Code residuals are recorded in
  the Builder evidence and are not reclassified as passes.
- The approved `vscode-extension/tsconfig.test.json` mapping and
  `esbuild-tests.mjs` bundle the provider test graph for Node 22 CJS. The
  complete pinned VS Code 1.143.1 host suite now runs and reports 31 passing /
  1 failing at the inherited Windows EBUSY cleanup assertion. Test source and
  the pinned runner remain unchanged.
- The Product Owner accepted and closed S148 with recorded residuals on
  2026-12-14. Preserve the root documentation/example failures and desktop
  RPC/UI-runner residuals. No new AMX semantic decision was made; S149-S151
  remain the owners of their respective migrations. No release or
  platform-certification authority follows from this closeout.

## V0.26 Sprint 147 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S147, stating: “This sprint is
  finished and can be closed.” Record ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS at the exact scope in S147 `builder-evidence.md`.
- The final isolated candidate uses Langium 4.4.2, CLI 4.4.1, and
  Typir-Langium 0.3.4, with the package Node engine intersection
  `^22.23.2 || ^24.15.0 || >=26`. This resolves the package range split
  without changing production dependencies.
- The V0.26 VS Code Node 18 target remains unchanged and is not qualified
  with this package set. Keep S148 blocked until the Architect/Product Owner
  updates the target/plan and supported-runtime evidence is obtained. No
  release, publication, deployment, distribution, or certification follows.
- Root `.gitignore` excludes singular local `spike/` directories; existing
  tracked plural desktop test-harness spikes remain unchanged.

## V0.26 Sprint 147 Product Owner Direction and Builder Findings (2026-12-14)

- The Product Owner directed S147 to reconcile Langium with Typir's
  dependency range and raise the Node minimum as needed. The isolated spike
  now pins Langium 4.4.2, CLI 4.4.1, and Typir-Langium 0.3.4; both consumers
  accept `langium: ~4.4.0`. The spike engine is
  `^22.23.2 || ^24.15.0 || >=26`. No production manifest or lockfile changed.
- The requested latest Langium 4.5.0 was directly probed first, but it
  produced a duplicate 4.4.2 Langium copy under Typir-Langium 0.3.4 and was
  replaced by the latest range-compatible 4.4.x release. The final direct
  probe and generated API checks pass on Bun 1.4.5.
- The V0.26 plan's VS Code Node 18 target remains unchanged and does not
  meet the new package engine range. Keep S148 blocked pending an Architect/
  Product Owner plan decision and direct testing on a supported Node runtime.
- Root `.gitignore` now ignores singular local `spike/` directories. The
  existing tracked plural `desktop-app/spikes/` test fixtures remain because
  current workflows reference them. No AMX behavior or release/platform
  state changed.
- Preserve the root test baseline failure (833 pass, 10 fail), all build
  outcomes and warnings, and artifact-provenance limits in S147 Builder
  evidence. No unrelated test or source fixes were made.

## V0.25 Sprint 146 Product Owner Closeout (2026-12-06)

- The Product Owner stated: “this sprint is accepted and can be closed.”
  Accept Sprint 146 at the amended file-only graph contract with recorded
  residuals.
- Keep the pre-graph V0.12 RPC-contract failure and unverified S146
  acceptance/platform rows visible; do not infer graph assertions or broader
  platform support from the passing focused tests and web bundle.
- S144/S145 historical evidence remains unchanged. No release, publication,
  deployment, distribution, or certification authority follows.

## V0.25 Sprint 146 Amended Graph Builder Submission (2026-12-06)

- Implemented the approved file-only graph contract: only listed project
  files are nodes; imports and validated project-mapped CSV/JSON inputs are
  file-to-file edges; the actual mapped data file is shown once with a
  project-relative path; endpoint-only nodes/edges and outside-root nodes
  are omitted.
- Exported-name analysis remains for import validation, but exports no
  longer create graph nodes or edges. S144/S145 historical records remain
  unchanged.
- Verification passed at the recorded Windows scope except for the inherited
  RPC-contract failure at the pre-graph V0.12 assertion. Keep all unrun
  acceptance/platform residuals visible; Product Owner disposition is
  pending.

## V0.25 Sprint 146 Product Owner Amendment (2026-12-06)

- Confirmed the amended graph contract for pending S146: only listed project
  files are nodes; keep file-to-file import and validated project-mapped
  CSV/JSON input edges. Each mapped data file appears once as a normal
  project-file node with a project-relative path. Omit duplicate mapping
  placeholders and endpoint-only input/output/export nodes and edges;
  exported names are implicit through importing files; outside-root mappings
  are omitted.
- This supersedes the prior endpoint representation prospectively for S146
  acceptance. Do not rewrite S144/S145 historical evidence or dispositions.
- The planning amendment does not authorize implementation, tests, builds,
  or closeout. Obtain a separate exact Builder code gate and Product Owner
  verification authorization.

## V0.25 Sprint 146 Builder Submission (2026-12-06)

- S146 verification ran only after separate Product Owner authorization.
  Preserve the approved Windows test/build boundaries and the RPC-contract
  failure at the pre-graph V0.12 editor assertion.
- No source/test/dependency repairs were authorized or made. The generated
  diagram runtime source remained unchanged; no package or lockfile changed.
- Record unexercised integrated acceptance rows as NOT RUN; do not infer
  filesystem-policy, 2 MiB graph-section, all viewport-boundary, or
  loading/rendering-failure evidence from related tests.
- Builder evidence and recommendation are submitted separately from Product
  Owner disposition. No sprint closeout or release/platform claim follows.

## V0.25 Sprint 146 Architect Preparation (2026-12-06)

- Architect-prepared S146 integrated acceptance/closeout packet is recorded
  in `planning/sprints/0146-v25-integrated-acceptance-closeout/`. S146
  verifies the accepted S144 graph service/settings and S145 workbench/UI
  together; it does not authorize new feature scope or release activity.
- Preserve the S144 RPC-contract runner failure at the prior V0.12 editor
  assertion. Preserve S145's Windows Vite/Chromium evidence boundaries, the
  Vue Flow archive watch-item, the Vite chunk-size warning, and all
  native/installed-app, release, non-Windows, and certification gaps.
- Separate exact Product Owner authorization is required before S146 tests,
  builds, network/cache actions, source changes, or disposition. Builder
  recommendation and Product Owner closeout remain separate.
- No release, publication, deployment, distribution, or platform-
  certification authority follows from preparation.

## V0.25 Sprint 145 Builder Submission (2026-12-06)

- Implemented the graph UI using the Product Owner-retained
  `@vue-flow/core@1.48.2`. The authorized Windows Vite bundle and UI keyboard/
  accessibility checks passed; the package's archived status remains a
  watch-item. No alternate package or companion control dependency was added.
- `RecentProject.explorerCollapsed` is persisted in the existing desktop
  session store through the optional `setPanelSizes` field. Explorer collapse
  state remains separate from `.openamx/project.json` graph state.
- The Product Owner stated: “Sprint is accepted and can be closed.” Record
  Sprint 145 as ACCEPTED/CLOSED WITH RECORDED RESIDUALS at the documented
  scope; do not upgrade any unrun or carried verification.
- Carry the S144 RPC-contract failure at its earlier V0.12 editor assertion.
  S145 did not rerun or change that unrelated behavior.
- No release, publication, deployment, distribution, or certification
  authority follows.

## V0.25 Sprint 145 Architect Preparation (2026-12-06)

- Architect-prepared S145 UI integration packet is recorded in
  `planning/sprints/0145-v25-vue-flow-workbench-integration/`. It follows
  the accepted S144 graph service/state contracts and scopes workbench,
  graph navigation/layout, explorer minimization, Help Center, and focused
  UI acceptance.
- Product Owner-confirmed details: deterministic project-path/folder initial
  layout with no extra layout dependency; rely on the selected candidate's
  keyboard/ARIA affordances with Enter/Space activation for focused editable
  document nodes; generated HTML/PDF/DOCX nodes open externally and leave
  graph mode active, while endpoint nodes are non-navigable.
- Preserve the S144 residuals: the RPC-contract runner fails before reaching
  graph assertions, and `@vue-flow/core@1.48.2` bundle/accessibility
  qualification remains NOT RUN. The candidate is retained but its repository
  is archived; no package substitution or dependency adoption is authorized
  by packet preparation.
- Separate exact Product Owner authorization is required before S145
  implementation, dependency/lockfile changes, installation, verification/
  builds, network/cache actions, or disposition. No release, publication,
  deployment, distribution, certification, or platform-wide claim follows.

## V0.25 Sprint 144 Product-Owner Closeout (2026-12-05)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
  On 2026-12-05 the Product Owner stated: “Sprint 144 is accepted and can be
  closed.” This disposition is limited to S144's recorded implementation
  scope and does not upgrade the retained verification residuals.
- The Product Owner authorized the staged S144 graph RPC/discovery and
  graph-state persistence work, focused checks, and read-only Vue Flow
  research. The owner approved persisted graph bounds of at most 10,000
  positions, coordinates/viewport offsets within +/-1,000,000, zoom 0.1
  through 4, and a 2 MiB graph section.
- The Product Owner explicitly retained `@vue-flow/core@1.48.2` as the Vue
  Flow candidate despite its repository archive. Do not substitute
  `@xyflow/vue` without a new decision. No package installation or dependency
  change was authorized; bundle qualification remains NOT RUN.
- Carry the desktop RPC-contract runner failure at the earlier V0.12 editor
  assertion (`Expected Number, got Status`); do not broaden S144 to modify
  unrelated editor behavior. Direct graph RPC and graph-state behavior have
  focused passing tests.
- The archived Vue Flow candidate's Vite/Electrobun bundle qualification
  remains NOT RUN. S145 UI and dependency adoption still require their own
  scope and verification authorization.
- No release, publication, deployment, distribution, or platform-
  certification authority follows from S144 acceptance.
- `planning/STATUS.json` remains untouched because the S144 packet identifies
  it as stale and not numbering authority.

## V0.25 Sprint 144 Architect Preparation (2026-12-05)

- Architect-prepared S144 foundation packet is recorded in
  `planning/sprints/0144-v25-project-graph-foundation/`. It translates the
  confirmed V0.25 project graph requirements into a typed RPC/static
  discovery/settings contract and acceptance gates; preparation authorizes
  planning only.
- Confirmed for this packet: cap AMX snippets at 240 Unicode code points and
  append `...` only when truncated; reuse current project listing bounds
  (5,000 files/folders) and 101 reachable-module analysis bound; fail
  project-wide overflow explicitly, while keeping per-document module-limit
  issues local; only validated project mappings target file nodes; local,
  private, and per-run mappings use endpoints without exposing paths.
- S144 requires separate exact Product Owner authorization before
  implementation, dependency changes/installation, verification/builds,
  network/cache actions, or disposition. Vue Flow remains a candidate pending
  qualification; no alternate is selected without approval.
- S143 remains accepted/closed only at its recorded scope. No historical
  residual is reclassified, and no V0.25 release/publication/deployment/
  distribution/platform-certification authority follows.

## V0.23 Sprint 143 Product-Owner Closeout (2026-12-02)

- The Product Owner ACCEPTED/CLOSED Sprint 143, stating: “The current sprint
  is accepted and can be closed.” Accept the Builder recommendation and
  evidence at the exact scope recorded in S143 `builder-evidence.md`.
- Accept the isolated Windows AMD64 focused/full root suites and build,
  VS Code provider/TextMate suite, desktop typecheck/UI suite, source examples,
  and built-runtime parity probe at their recorded scopes. The Product Owner
  disposition does not expand those host/package boundaries.
- Preserve S140/S141 historical evidence, the S140 post-recovery audit gap,
  S142 Hutch/Vite and AgentHost provenance uncertainty, and the S143 missing
  pre-run VS Code node-compile-cache inventory. Preserve every first failure
  and retry in S143 raw artifacts.
- Preserve all V0.22 residuals and prior dispositions, including incomplete
  TypeScript coverage, Bun below 1.4.4/non-Windows/outer-app limits, the
  inferred-project `get_errors` mismatch, six historical S136 Extension Host
  failures, and the four S137 artifact-incident directories.
- This closes S143 only. No release, version bump, publication, deployment,
  distribution, or platform-certification authority follows.

## V0.23 Sprint 143 Planning (2026-12-02)

This planning-only entry records the original packet authority and is
superseded by the accepted closeout above.

- Architect-prepared S143 integrated acceptance packet is recorded in
  `planning/sprints/0143-v23-integrated-acceptance-closeout/`. Preparation
  authorizes planning only; verification, builds, network/cache-affecting
  actions, source changes, and disposition require separate exact Product
  Owner authorization.
- Treat accepted S139-S142 contracts as normative and run the cross-surface
  matrix in `integrated-matrix.md`. S143 does not absorb feature fixes or
  rewrite prior evidence.
- Preserve S140 DST/build/post-recovery limitations, S141 Windows
  x64/focused/source-runtime evidence limits, S142 Hutch/Vite/cache and
  AgentHost network-provenance uncertainty, and all V0.22 residuals.
  Reclassification requires direct evidence and separate Product Owner
  disposition.
- The master-plan root build/full-suite and VS Code/desktop gates must be
  reported at their actual authorized output/host scope. Passing Windows
  checks do not certify other platforms, outer/installed desktop behavior,
  or release readiness.
- No release, version bump, publication, deployment, distribution, public
  network operation, or platform certification authority follows from S143
  planning.

## V0.23 Sprint 142 Product-Owner Closeout (2026-12-02)

- The Product Owner ACCEPTED/CLOSED Sprint 142, stating: “Accept and close
  this sprint.” Accept the implementation and Builder evidence at the scope
  recorded in S142 `builder-evidence.md`.
- Preserve the recorded environment limitations: Hutch bootstrap network
  provenance and exact initial generated-cache contents are unknown; the final
  read-only inventory found the Hutch devkit dated 2026-11-28 and Vite's deps
  cache dated 2026-12-02. VS Code AgentHost logged GitHub API resource
  resolution, but the output cannot prove whether requests were sent. The
  Product Owner explicitly authorized network access for the VS Code test
  runs. No cache cleanup was performed.
- Final focused root, VS Code, desktop UI, and desktop typecheck gates pass at
  the Builder evidence scope. This is S142 closeout only. S143 remains the
  separate integrated V0.23 acceptance/closeout sprint; preserve S139-S141
  dispositions and all V0.22 residuals.
- No release, version bump, publication, deployment, distribution, public
  network operation beyond the test authorization, or platform-certification
  authority follows from this disposition.

## V0.23 Sprint 142 Planning (2026-12-02)

- Architect-prepared S142 packet is recorded in
  `planning/sprints/0142-v23-editor-spec-examples/`. Preparation authorizes
  planning only; implementation, verification, and disposition require
  separate exact Product Owner authorization.
- Use the accepted S139-S141 contracts as normative inputs. S142 owns both
  editor integrations, the additive V0.23 language specification, focused
  enum/math examples, and guide-navigation verification; S143 remains the
  integrated acceptance and closeout sprint.
- Preserve S141's Windows x64/focused-evidence/source-runtime limitations,
  S140's DST/build/post-recovery audit residuals, and all V0.22 residuals.
  Do not rewrite historical specifications or infer release readiness.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S142 planning.

## V0.23 Sprint 141 Product-Owner Closeout (2026-12-02)

- The Product Owner ACCEPTED/CLOSED Sprint 141, stating: “This sprint is
  complete, accepted and can be closed.” Accept the implementation and
  Builder evidence at the scope recorded in S141 `builder-evidence.md`.
- Preserve the recorded limits: evidence is Windows x64; the full root suite,
  root build, desktop UI, editor suites, and refreshed `dist` were not run.
  Generated parity used the source runtime. The dependency qualification
  covers root Bun, generated source, and the isolated desktop worker bundle
  only.
- This is S141 closeout only, not V0.23-wide acceptance. Preserve S140's DST,
  generated-build, and post-recovery audit residuals, plus all V0.22 residuals
  and accepted S139/S140 dispositions unchanged.
- No release, version bump, publication, deployment, distribution, public
  network operation, or platform-certification authority follows.

## V0.23 Sprint 141 Planning (2026-12-02)

- Architect-prepared S141 Complex packet is recorded in
  `planning/sprints/0141-v23-complex-evaluation-serialization/`.
  Preparation authorizes planning only; implementation, dependency
  installation, verification, and disposition require separate exact
  Product Owner authorization.
- Preserve the S139 syntax/type matrix and existing Number behavior. The
  packet defines an explicit finite runtime value, approved functions,
  principal branches, exact equality, domain diagnostics, canonical text,
  and `{real, imaginary}` JSON output.
- Preserve existing `log(Number)` base-10 behavior; the Complex overload is
  documented as principal base-10 logarithm. Any alternative requires an
  explicit Product Owner decision before implementation.
- Do not adopt a numerical dependency until its license, numerical/branch
  behavior, and root Bun/desktop/generated-runtime availability are
  evidenced. Preserve S140 residuals and all V0.22 residuals unchanged.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S141 planning.

## V0.23 Sprint 140 Product-Owner Closeout (2026-12-02)

- The Product Owner ACCEPTED/CLOSED Sprint 140, stating: “This sprint is
  accepted and can be closed.” Accept the Builder implementation and evidence
  at the recorded scope in S140 `builder-evidence.md`.
- Retain the recorded limitations: host DST gap/ambiguity behavior was not
  exercised; generated parity used source runtime without building or
  refreshing `dist`; and the post-recovery worktree status was not rechecked.
  The separately authorized cleanup removed only the 11 listed output-test
  temporary directories.
- This is S140 closeout only, not V0.23-wide acceptance. Preserve accepted
  S139 boundaries and all S138/V0.22 residuals unchanged. No release, version
  bump, publication, deployment, distribution, public network operation, or
  platform-certification authority follows.

## V0.23 Sprint 140 Planning (2026-12-02)

- Architect-prepared S140 DateTime packet is recorded in
  `planning/sprints/0140-v23-datetime-api-arithmetic/`. Preparation
  authorizes planning only; implementation, verification, and disposition
  require separate exact Product Owner authorization.
- Follow the V0.23 master plan and S139 foundation: use the existing
  `DateTimeUnit` enum with its six primitive string values, while keeping
  the AMX DateTime built-ins and enum outside TypeScript-block visibility.
- Preserve explicit-offset DateTime strings and their accepted fractional
  precision. The packet defines local construction, signed completed
  calendar anniversaries, elapsed-duration differences, month-end/leap-day
  clamping, input-offset preservation, and core/generated parity.
- Keep Complex runtime work for S141 and preserve all V0.22 residuals.
  No release, publication, deployment, distribution, or platform
  certification authority follows from S140 planning.

## V0.23 Sprint 139 Product-Owner Closeout (2026-12-02)

- The Product Owner ACCEPTED/CLOSED Sprint 139 on 2026-12-02, stating:
  “This sprint is complete and it can be accepted and closed.” Accept the
  Builder evidence at the scope and limitations recorded in the S139
  `builder-evidence.md`. This is not V0.23-wide acceptance.
- The Product Owner confirms `run-*` directories are excluded by `.gitignore`
  and removed from repository tracking while retained locally; regenerate
  them only if future verification requires the raw artifacts.
- Preserve all V0.22/Sprint 138 residuals and closeout records unchanged. No
  release, version bump, publication, deployment, distribution, or platform
  certification authority follows from S139 acceptance.

## V0.23 Sprint 139 Planning (2026-12-02)

- Architect-prepared S139 packet is recorded in
  `planning/sprints/0139-v23-enum-flow-complex-syntax-foundations/`.
  Preparation authorizes planning only; implementation and verification
  require separate exact Product Owner authorization.
- Follow the V0.23 master plan: enum identity is preserved statically while
  runtime enum values and overlap membership behavior remain primitive and
  unchanged. `DateTimeUnit` has six string-valued primitive members and a
  retained static enum type.
- The S139 Complex syntax/type rules and explicit deferrals are recorded in
  the packet's `foundation-contract.md`. In particular, runtime evaluation,
  math functions, serialization, editor work, and the language specification
  remain assigned to later sprints.
- Keep the existing offset-bearing DateTime contract and all V0.22 residuals
  unchanged. No release, publication, deployment, distribution, or platform
  certification authority follows from planning.

## V0.22 Sprint 138 Product-Owner Closeout (2026-11-30)

- **Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS for S138 and V0.22.**
  The Product Owner stated: “I have checked this implementation. This sprint
  and the new version can be accepted and closed.”
- Accept the run-02 generated/core validation parity cases, transpiler artifact
  isolation correction, and Bun `>=1.4.4` engine floor at the direct Builder
  evidence scope. See S138 `builder-evidence.md` for exact commands, hashes,
  and preservation audit.
- Preserve residuals: complete TypeScript compatibility is not claimed; Bun
  versions below 1.4.4, outer/installed desktop application behavior, and
  non-Windows targets remain unverified. Retain the six unrelated S136 full
  Extension Host Windows cleanup/path-case failures.
- This disposition does not authorize release, publication, deployment,
  distribution, or platform certification.

## V0.22 Sprint 138 Planning (2026-11-30)

- Architect-prepared S138 integrated acceptance/closeout documentation is
  recorded in `planning/sprints/0138-v22-integrated-acceptance-closeout/`.
- S137 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Preserve the reported
  `adjusted` VS Code diagnostic mismatch in example 17, missing invalid/cast
  output parity coverage, and the explicit limit on TypeScript feature
  coverage. S138 must verify or disposition each; packet preparation does not
  silently resolve them.
- S135/S136 residuals remain: Windows x64-only runtime/package evidence,
  Bun versions below 1.4.4 remain unverified; the root engine floor was raised
  to `>=1.4.4` in the S138 follow-up. The outer Electrobun package remains
  unverified, non-Windows targets remain unverified, and six unrelated S136
  full Extension Host Windows cleanup/path-case failures remain recorded.
- S138 planning requires an isolated artifact root and preservation of
  historical S123/S127 paths after the S137 recovery. No release, publication,
  deployment, distribution, or platform-certification authority follows.

## V0.22 Sprint 137 Product-Owner Closeout (2026-11-30)

- The Product Owner ACCEPTED/CLOSED S137 WITH RECORDED RESIDUALS on
  2026-11-30. Accept source-ordered generated graph emission, the additive
  V0.22 specification/example, and valid-fixture core/generated parity at the
  exact scope in S137 Builder evidence.
- Preserve raw attempts and the isolated final 138/0 focused suite. The first
  combined run touched S123/S127 artifact paths; those paths were restored/
  removed under explicit amendment. S138 must direct all transpiler test
  outputs to a unique artifact root.
- Residuals: the editor `get_errors` view reports `adjusted` unknown in
  example 17; invalid/cast TS output runtime-validation parity is untested;
  no complete TypeScript coverage claim. S135/S136 runtime, package, host and
  test residuals remain unchanged. No release or platform authority follows.

## V0.22 Sprint 137 Product-Owner Closeout (2026-11-30)

- The Product Owner ACCEPTED/CLOSED S137 WITH RECORDED RESIDUALS on
  2026-11-30, stating, “This sprint is accepted and can be closed.” Accept
  the implementation and Builder evidence in
  `planning/sprints/0137-v22-generated-typescript-spec-example/builder-evidence.md`
  at its recorded scope.
- Accept source-ordered mixed-block graph emission, internal checked runtime
  plan handoff, scoped visibility/mutation bridges, generated strict compile
  and parity for covered fixtures, and the additive V0.22 spec/example. Public
  checker/transpiler results and explicit AMX export boundaries are unchanged;
  transpilation remains code generation only.
- Preserve the VS Code `get_errors` diagnostic mismatch for `adjusted` in
  example 17, uncovered invalid/cast-output runtime parity, and incomplete
  TypeScript coverage as S138 residuals. S135/S136 package, Bun-version,
  Windows test, and platform residuals remain unchanged.
- Preserve the restored S123 fixture baseline and removed S127 generated
  outputs after the explicitly authorized artifact recovery. The final focused
  test run used the isolated S137 artifact root. Historical V0.20 files and
  accepted S133-S136 evidence remain unchanged.
- S138 integrated V0.22 acceptance remains open. No release, publication,
  deployment, distribution, or platform certification authority follows.

## V0.22 Sprint 137 Planning (2026-11-29)

This planning-only snapshot is superseded by the accepted S137 closeout above.

- Architect-prepared S137 documentation is recorded in
  `planning/sprints/0137-v22-generated-typescript-spec-example/`.
- S136 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Preserve the six unrelated
  full Extension Host Windows cleanup/path-case failures and the outer
  Electrobun/non-Windows residuals; do not convert worker/VSIX evidence into
  broader platform claims.
- S137 follows accepted S134/S135 contracts and owns mixed-block graph
  emission, generated/core parity, the additive V0.22 specification, and
  example 17. Generated source remains code generation only and is never
  evaluated by the transpiler.
- At preparation time, implementation was not authorized. The later S137
  authorization and closeout do not authorize release activity or platform
  claims.

## V0.22 Sprint 136 Product-Owner Closeout (2026-11-29)

- The Product Owner ACCEPTED/CLOSED S136 WITH RECORDED RESIDUALS on
  2026-11-29. Accept mixed-language parity on core/CLI and desktop worker,
  and complete multi-file static-only VS Code diagnostics at the evidence
  scope in `planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/builder-evidence.md`.
- Preserve the full Extension Host suite's six Windows cleanup/path-case
  failures; all focused S136 tests pass. The outer Electrobun package and
  desktop app typecheck were not run; evidence is Windows x64 only. The
  unrelated final-status modification to `src/renderer/diagramBrowserRuntime.ts`
  was left untouched.
- S137 generated-TypeScript/specification/example work and S138 integrated
  acceptance remain outstanding. No release, publication, deployment,
  distribution, or platform certification authority follows.

## V0.22 Sprint 136 Product-Owner Closeout (2026-11-29)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** On
  2026-11-29, the Product Owner stated, “This sprint is accepted and can be
  closed.” Accept the implementation and Builder evidence recorded in
  `planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/builder-evidence.md`.
- Accept core/CLI and desktop-worker evaluation parity using the S135 shared
  loader, plus editor publication of all static diagnostics grouped by file
  URI. The extension remains Node-hosted and static-only. No S134/S135
  language/runtime semantics or root TypeScript dependency decisions changed.
- Preserve raw attempts, focused test results, worker/VSIX artifacts, and
  hashes under S136 `artifacts/run-01/`. The focused S136 checks passed; the
  full Extension Host suite retains 6 Windows cleanup/path-case failures.
- Residuals: outer Electrobun app build and desktop app typecheck were not
  run; evidence is Windows x64 only; other platforms and Bun versions below
  1.4.4 remain unverified. The unrelated final worktree modification to
  `src/renderer/diagramBrowserRuntime.ts` was not changed by S136 and remains
  for owner review.
- S137 and S138 remain open. No release, publication, deployment,
  distribution, or platform certification authority follows.

## V0.22 Sprint 136 Planning (2026-11-29)

- This section preserves the original planning-only packet authority; the
  accepted closeout above records the subsequent authorization and disposition.

- Architect-prepared S136 documentation is recorded in
  `planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/`.
- S135 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Its source-ordered runtime
  bridge and Windows x64 root CLI/desktop-worker evidence define S136's input;
  the unbuilt outer Electrobun package, non-Windows hosts, and earlier Bun
  versions remain unverified.
- S136 will test shared core/CLI and desktop job evaluation, and extend
  Node-hosted VS Code diagnostics to publish all mixed-language diagnostics
  without executing TypeScript. The packet does not move S137 transpiler/spec
  work or S138 integrated closeout into S136.
- Preparation authorizes planning only; it does not authorize implementation,
  release activity, or platform claims.

## V0.22 Sprint 135 Product-Owner Closeout (2026-11-29)

- The Product Owner ACCEPTED/CLOSED S135 WITH RECORDED RESIDUALS on
  2026-11-29. The synchronous Bun bridge, source-order value transfer,
  recursive validation, enum objects, and runtime failure locations are
  accepted at the recorded Builder evidence scope.
- Windows x64 evidence covers root Bun 1.4.5, Hutch-managed Bun 1.4.4, root
  TypeScript 5.9.3, the local root CLI, and a generated desktop job-worker
  bundle. The outer Electrobun container and other OS/architecture targets
  remain unverified; Bun versions older than 1.4.4 remain unverified and the
  root engine declaration remains `>=1.0.0`.
- Preserve raw S135 failures/retries under
  `planning/sprints/0135-v22-bun-typescript-runtime-bridge/artifacts/run-01/`.
  S136 owns editor integration and evaluation-surface follow-through; S137
  owns generated TypeScript/specification/examples; S138 owns integrated
  acceptance. No release or platform authority follows.

## V0.22 Sprint 135 Product-Owner Closeout (2026-11-29)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
  Accept the Builder's S135 implementation and verification recorded in
  `planning/sprints/0135-v22-bun-typescript-runtime-bridge/builder-evidence.md`.
- Accept synchronous source-ordered TypeScript execution through the Bun
  runtime bridge, full static/transpilation preflight, supported-value
  transfer, recursive runtime validation, enum objects, and stop-on-first
  runtime failure without rollback claims. The public module check result and
  S134's AMX value representations remain unchanged.
- Preserve root production TypeScript `^5.9.3`; package and engine metadata
  were not changed. Bun 1.4.4 and 1.4.5 were exercised, but 1.4.4 is only the
  oldest locally available tested version. The historical API minimum and
  compatibility below 1.4.4 remain unverified. The outer Electrobun container
  and non-Windows targets were not built.
- S136 editor integration, S137 generated-TypeScript/specification/examples,
  and S138 integrated V0.22 acceptance remain open. No release, publication,
  deployment, distribution, or platform certification authority follows.

## V0.22 Sprint 134 Product-Owner Closeout (2026-11-29)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
  S134 is closed for its authorized source-ordered static analysis and
  diagnostics scope. The Builder evidence and raw attempts remain preserved in
  `planning/sprints/0134-v22-mixed-language-type-analysis/`.
- Accept the ratified AMX/TypeScript visibility and type map, original-source
  compiler diagnostics, binding mutability/collision checks, rejection of
  unsupported constructs, and pre-S135 evaluator guard. TypeScript `^5.9.3`
  is promoted to a root production dependency; S135 verifies Bun/runtime and
  packaged CLI/desktop availability.
- Residuals remain assigned to S135 runtime execution/validation, S136 editor
  integration, S137 generated-TypeScript/specification/examples, and S138
  integrated acceptance. No release, publication, deployment, distribution,
  or platform certification authority follows.

## V0.22 Sprint 133 Builder Implementation (2026-11-29)

- The S133 Builder evidence records the implementation as complete and the
  final focused parser (70/0), root no-emit typecheck, editor diagnostics, and
  diff check as passing. The initial parser-test failure and retries remain
  preserved in S133 raw artifacts.
- The Product Owner ACCEPTED/CLOSED S133 WITH RECORDED RESIDUALS on
  2026-11-29. S133 parser/fence behavior satisfies S134's dependency gate;
  preserve its raw attempts and retain its out-of-scope TypeScript analysis
  and runtime work as the S134/S135 handoff.

## V0.22 Sprint 133 Planning Packet (2026-11-29)

- Architect-prepared Sprint 133 documentation is recorded in
  `planning/sprints/0133-v22-typescript-fence-and-ast-contract/`.
- The packet follows the V0.22 master plan: an exact, trimmed, case-sensitive
  lowercase `ts` info string on backtick fences, a dedicated raw-source AST
  node with original locations, and no AMX statement parsing of TypeScript.
  The detailed opener/closer, body-preservation, and source-location contract
  is in the sprint's `fence-contract.md`.
- S132/V0.21 closeout is accepted with recorded residuals. This packet is
  planning only; implementation and verification require separate exact
  Product Owner authorization. No release or platform authority follows.

## V0.21 Sprint 132 Product-Owner Closeout (2026-11-28)

- **Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** The
  user states they completed the outstanding verification steps, all
  functionality worked as expected, and Sprint 132 plus V0.21.0 may be closed.
- Preserve S132 Builder evidence as the Builder's own raw record: it does not
  contain the Product Owner's native installation/update logs, request traces,
  or target inventory, and its execution rows remain `NOT RUN` where the
  Builder did not perform those steps. The closeout relies on the Product
  Owner's explicit verification/disposition, not retroactive changes to those
  raw rows.
- The `run:app` package-metadata fix and its bundled-entry regression are in
  the primary checkout and the reproduced startup failure is resolved.
- Close S132 and V0.21.0 with the residuals already recorded: other native
  targets, public GitHub reachability/assets, release assembly/verification,
  publication, distribution, and platform certification are not authorized
  or evidenced by this disposition. No release or publication authority
  follows.

## V0.21 Sprint 132 Local Artifact Continuation (2026-11-28)

- After the initial Hutch self-version output indicated a one-time download,
  the user clarified that Hutch installation takes time and is then available
  on its installed path. The Builder resumed using the verified Hutch
  `0.30.0` launcher/engine in isolated `HUTCH_HOME`, with locally cached Bun
  `1.4.4` and Electrobun `2.0.7`.
- Windows x64 V0.20 pre-updater (`c05f608f86c2366358e9533a126464dc11fff416`),
  production-config V0.21 and loopback V0.21 (`f2bddb1205b2e9213c8fe56ec75112e13e0e1355`),
  and loopback V0.21.1 packages were built in detached validation worktrees.
  Package inventory, checksum/payload integrity, no-patch policy, and embedded
  host isolation passed. S132 focused updater/apply/RPC/UI/release checks and
  `release:check` passed at the recorded scopes.
- Loopback host smoke tests fetched only the exact manifest and checksum for
  V0.21.0/V0.21.1, from `127.0.0.1`; no full payload was requested. The host
  was stopped. No public GitHub/update-host request, release assembly,
  `release:verify`, publication, or release-output mutation occurred.
- No disposable VM/profile facility was available. Installer installation,
  V0.20-to-V0.21 bootstrap, consented update download/preparation, native
  apply/relaunch, and real quit-guard workflows remain NOT RUN. S132 is
  **BLOCKED / NOT READY FOR CLOSEOUT** pending an authorized isolated native
  install environment and separate Product Owner disposition.
- Validation-only source/config/version changes and generated artifacts stay
  in the named detached worktrees and `artifacts/run-01/`; none were
  transferred to primary product source. A Vite cache appeared under the
  primary desktop dependency junction; its prior state was not captured and
  it was left untouched. No release or platform authority follows.

## V0.21 `run:app` Startup Defect (2026-11-28)

- Reproduced root `bun run run:app` in a detached worktree at current commit
  `2a0a11cae21776d6c770545871ec6d74ac72fc3c`. Web build, dev package build,
  and launcher startup succeeded; the Bun app worker then exited with ENOENT
  for `Resources/app/bun/package.json`.
- Root cause is `desktop-app/app-metadata.ts` reading `./package.json` from
  `import.meta.url` at runtime. The bundled entrypoint is under
  `Resources/app/bun/`, and `desktop-app/electrobun.config.ts` does not copy
  `package.json` there. This affects the shared main-process entry, not only
  `run:app`.
- The user explicitly authorized execution of the fix plan on 2026-11-28.
  `desktop-app/app-metadata.ts` now statically imports the desktop package
  metadata, preserving package version authority without a runtime sibling
  manifest. `desktop-app/src/bun/appMetadata.test.ts` bundles and imports the
  metadata with no package.json beside the bundle; the focused test passes.
- The exact `bun run run:app` chain now completes web/dev packaging and keeps
  the launcher/Bun process alive in an isolated worktree with byte-identical
  primary source/test files. A fixed stable package also passed the S128
  artifact inspector. The fatal ENOENT is resolved; the earlier failure remains
  historical evidence.
- S132 closeout remains BLOCKED on disposable native install/update acceptance
  and its other recorded residuals. The startup fix alone does not close S132.

## V0.21 Sprint 132 Initial Builder Preflight Stop (Historical, 2026-11-28)

- The user instructed the Builder to proceed with the suggested Windows x64
  validation envelope. Candidate source baselines were V0.20 pre-updater
  `c05f608` and accepted S131 V0.21 `f2bddb1`; detached worktrees were created
  for those lanes, a production-config audit, and the loopback test build.
- The production-config host rejection regression was changed only in its
  audit worktree to use `http://127.0.0.1:4184/updates`; it passed with the
  focused updater suite (9/0). The loopback-test worktree changed only its
  updater URL, Electrobun URL, and synchronized temporary package versions;
  its focused updater suite passed (9/0).
- Isolated `HUTCH_HOME` status confirmed the project Hutch pragma `0.30.0`.
  The subsequent `hutch self version` output included
  `hutch: downloading hutch 0.30.0 for windows-x64`. Whether that command made
  an external request and its destination are not evidenced. The Builder
  stopped immediately; do not infer permission for public-host access from
  the preceding instruction.
- Electrobun prepare, stable package builds, installer/profile operations,
  loopback server tests, release assembly/verification, and public GitHub
  calls were NOT RUN. The validation edits and isolated Hutch home remain in
  the detached worktrees; no source/config change was transferred to the
  primary checkout. S132 continuation requires a replan resolving offline
  toolchain verification and providing a disposable native profile.

## V0.21 Sprint 131 Product-Owner Closeout (2026-11-28)

- **Product Owner disposition (2026-11-28): ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS.** This closes only the S131 runbook and fixture-test scope; it
  does not authorize or imply release publication or platform certification.
- Accept the documented stable GitHub latest-download contract, manifest/full
  payload/checksum asset retention, explicit `release.generatePatch: false`
  policy, V0.20 installer bridge, consent and quit-safe apply behavior, and
  human publication workflow.
- Accept the focused local release-test results: update metadata/checksum
  validation, assembly byte/name retention, and duplicate-basename rejection
  before injected client calls. Preserve the initial missing-`jszip` failure
  and separately authorized frozen-install retry in S131 evidence.
- `release:check` was a preflight only. S128 native updater-artifact
  inspection remains Windows x64 only; installed-app behavior, live-host
  behavior, public asset availability, production assembly/publication, and
  other platforms remain unverified. S132 owns installed-app acceptance and
  integrated closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S131.
- S132 planning is recorded in
  `planning/sprints/0132-v21-integrated-acceptance-closeout/`. Execution
  remains gated on separate approval, including a safe test-only loopback
  mechanism that leaves production host restrictions intact.

## V0.21 Sprint 130 Product-Owner Closeout (2026-11-28)

- **Product Owner disposition (2026-11-28): ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS.** This closes only the separately authorized S130 update prompt
  and quit-safe apply scope; S131/S132 and release work remain separate.
- Accept the searchable explicit check, startup-state observation without a
  second host check, version offer with consent-only download, truthful
  preparation state, persistent ready retry, typed Bun apply operation, and
  asynchronous save/conflict preflight before the synchronous Electrobun quit
  handoff.
- Preserve the initial TS2339 typecheck failure, configured Playwright
  launcher failure, overlay-interception UI failures, and command-wrapper
  failures with their retries in S130 `artifacts/run-01/`. The final typecheck,
  10/10 UI pass, and hash audits do not rewrite earlier raw outcomes.
- Accept the mock/injected test evidence only. Installed-app updater behavior,
  live-host behavior, native apply/relaunch, other platforms, release
  assembly/publication, and platform certification remain unverified or out
  of scope. S132 owns installed-app acceptance and integrated closeout.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S130.
- S131 planning is recorded in
  `planning/sprints/0131-v21-release-pipeline-and-documentation/`. This
  preparation does not authorize implementation or verification.

## V0.21 Sprint 129 Product-Owner Closeout (2026-11-27)

- **Product Owner disposition (2026-11-27): ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS.** This closes the authorized main-process updater integration
  only; it does not close V0.21 or authorize S130/release work.
- Accept the Bun-main-process updater coordinator, typed state/RPC operations,
  packaged stable/direct-host gating, one startup check, shared explicit
  checks, explicit download/preparation, and injected state-machine evidence.
  The existing quit guard is unchanged; no apply/restart RPC or renderer/UI
  behavior was added.
- Preserve the initial focused updater fixture failure, RPC export status
  timing failure, and typecheck contract failure with their retries in the
  S129 `artifacts/run-01/` evidence. Later passes do not rewrite those raw
  outcomes.
- Installed-app update behavior, live-host behavior, native preparation,
  other platforms, release assembly/publication, GitHub asset availability,
  and platform certification remain unverified or out of scope. S130 retains
  Help/prompt/consent UI, apply/restart, and quit-safe staged-update retry.
- No release, publication, deployment, distribution, or platform
  certification authority follows from S129.
- S130 planning is recorded in
  `planning/sprints/0130-v21-update-prompt-and-quit-safe-apply/`. This
  preparation does not authorize implementation or verification.

## V0.21 Sprint 128 Product-Owner Closeout (2026-11-27)

- **Product Owner disposition (2026-11-27): ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS.** This closes the S128 toolchain and update-host contract only;
  it does not authorize S129 execution or a release.
- Accept Hutch `0.30.0` and Electrobun `2.0.7` as the exact S128 project
  pins, with the stable GitHub `releases/latest/download` base URL and
  `release.generatePatch: false`. Preserve the existing app name, identifier,
  version authority, and stable channel.
- Accept the Windows x64 generated artifact contract and focused bundle /
  publisher fixture evidence. Other native hosts, installed-app updater
  behavior, production release assembly/publication, and public GitHub asset
  availability remain unverified or out of scope.
- The approved S128 amendment added publisher basename preflight before
  client creation or network operations; retain the duplicate-name regression
  and all S128 raw failures/retries in their original evidence.
- S129's separate handoff and execution authorization remain required. No
  publication, deployment, app identity/version change, or platform
  certification authority follows S128.

## V0.20 Sprint 127 Product-Owner Closeout (2026-11-27)

- **Product Owner disposition (2026-11-27): ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS.** This closes S127's authorized Measurement type-identity
  correction only; it does not close the V0.20 integrated acceptance matrix.
- The retained three-module S125 `averageSpeed` graph strictly compiles and
  matches the AMX oracle for explicit exports, asset name, Measurement value
  `45`, and display unit `kilometer_per_hour`. Adjacent derived-dimension,
  equal-vector dimension alias, unit alias, distinct-vector, output-root, and
  traversal-order cases passed their approved checks.
- The S127 Builder recommendation and raw command evidence remain recorded in
  `planning/sprints/0127-v20-measurement-type-identity-correction/builder-evidence.md`.
  S125 TS2339/TS2322 and S126 TS2345 remain raw historical FAILs; no prior
  artifacts or outcomes are rewritten.
- Remaining G123/G124 rows, S125 desktop/native residuals, D122-15, and
  D121-18 are unchanged. No release, package/version, publication,
  deployment, distribution, native, or platform certification authority is
  granted. S126's separate Product Owner disposition remains pending.

## V0.20 Sprint 126 Entry Reconciliation and Authorization (2026-11-27)

- The Product Owner authorized reconciliation of the canonical lifecycle
  ledgers on 2026-11-27. S124 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
  2026-11-26; S125 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-27.
  These dispositions are recorded in the original Builder evidence and do
  not promote or rewrite any raw result.
- S126 is authorized for the exact command groups and preservation boundaries
  recorded in `planning/state.md` and the S126 verification plan. The exact
  baseline is `08fbfa3592bc815e1a6617d3c003a468bd8da9a0` on
  `feat/create-V0.20.0`; execution is isolated in the named detached
  validation worktree. New evidence is limited to the S126 `artifacts/run-01/`
  root.
- Five retries per gate are authorized after the initial attempt. A confirmed
  product defect is a stop condition; no source fix or cap extension is
  authorized. Every raw failure, retry, unavailable route, and residual
  remains distinct from the Builder recommendation and separate Product
  Owner disposition.
- Preserve S122/S123/S124 process FAILs, every incomplete G123 row, G124
  publish cancellation/crash NOT RUN, S125 Measurement probe FAIL, S125 full
  desktop suite FAIL, Hutch wrapper no-result, native/platform
  BLOCKED/UNAVAILABLE, D122-15, and D121-18. No acceptance or disposition
  upgrades those raw statuses.
- No release, package/version, publication, deployment, distribution,
  installer, Marketplace/registry, native certification, or
  cross-platform certification workflow is authorized.

## V0.20 Sprint 123 Product-Owner Closeout (2026-11-26)

- The Product Owner accepted and closed S123 with recorded residuals on
  2026-11-26. This disposition accepts the sprint at the verified scope; it
  does not convert incomplete G123 coverage into PASS.
- Run-03 completed the approved follow-up tranche. The focused six-file suite
  passed 267/0 with 1,302 assertions; root typecheck, build, strict generated
  compile, AMX oracle, `git diff --check`, and `dist`/renderer preservation
  passed. The full row-level disposition is in the S123 parity matrix and
  Builder evidence.
- Preserve every remaining `BLOCKED/UNAVAILABLE` or `NOT RUN` G123 status,
  the two archived run-03 compile failures, and the accepted
  `S123-RETRY-STOP-01` process `FAIL`. Do not claim complete AST/builtin/
  affine/input/view/error coverage based on this closeout.
- D121-18, D122-15, package/version boundaries, and the S124/S125/release
  exclusions remain unchanged. This closeout grants no release, publication,
  deployment, package/version, or platform authority.

## V0.20 Sprint 123 Replan Disposition and Closeout Authorization (2026-11-26)

- The Product Owner accepted `S123-RETRY-STOP-01` as a named S123 process
  residual. The raw sequence remains unchanged: initial line-chart labels
  failure, retry 1 record-backed column labels failure, retry 2 scatter labels
  failure, and retry 3 scalar-list column labels pass. The third retry exceeded
  the approved cap by one; this is not merged with S122's accepted residual.
- The Product Owner approved the closeout-only verification plan recorded in
  S123 `verification-plan.md` against implementation baseline
  `257cf3f4d9395b8820a9e4e63e5f2abd310fd481` on `feat/create-V0.20.0`.
- Authorization covers only the exact S123 focused suite, root typecheck,
  strict generated-fixture compile, AMX oracle, build and diff check listed in
  that plan; output under the fresh S123 `artifacts/run-02/`; and backup/hash/
  restore verification for root `dist` and the generated renderer source.
- No further source or test implementation edits are authorized by this
  replan. Any required product change, new test path, retry-cap extension, or
  expanded command/surface requires separate Product Owner approval.
- D121-18 remains best-effort/non-crash-atomic and is not changed or tested.
  D122-15 no-parity, package-root/version boundaries, and S124/S125/release
  exclusions remain unchanged.
- The Product Owner also approved changing the existing focused test's
  `OPENAMX_S123_ARTIFACT_ROOT` override and PowerShell command to direct all new
  generated fixtures to `artifacts/run-02/fixtures`, preserving `run-01`.
  This approved test-harness change does not alter product behavior.

## V0.20 Sprint 123 Product-Owner Decisions (2026-11-26)

- D123-01: accept the typed `transpileDocument` facade over a complete
  pre-resolved in-memory graph carrying module identity, source identity,
  output-relative path, original source text, and exact resolved-import
  mappings. Public signatures expose no AST/checker internals.
- D123-02: validate graph identity, mappings, reachability, and cycles in
  memory; perform no filesystem discovery, containment check, or publication.
  S124 owns those operations.
- D123-03: expose the source API through `src/index.ts` only. Do not add a
  package-root `.` export, alter package exports, or change the version.
- D123-04/05: preserve each original source envelope, including raw
  frontmatter, and keep checker adaptation internal.
- D123-06/07: preserve eager left-to-right AMX operation evaluation through
  S122 helpers; emit table/chart snapshots on `show` and structured-v2 diagram
  DTOs at declaration time through S122 constructors.
- D123-08: use deterministic, injective module/name mangling and reserve
  generated wrapper/helper names; preserve original AMX export keys.
- D123-09: preserve D122-15 no-parity for enum-valued record defaults that
  current AMX cannot express.
- D123-10/11: preserve parser/checker diagnostics and allocate no new
  diagnostic codes; return no generated graph for parse, check, or lowering
  failures. This is per API call, not filesystem publication atomicity.
- D123-12/13: output is deterministic and independent of absolute roots; each
  module initializes once per `run(inputs)` using shared per-run state in
  dependency-first order, with fresh state on subsequent calls.
- Approval grants no S124/S125, renderer, release, package-root, package
  version, publication, deployment, or platform scope. D121-18 remains
  best-effort/non-crash-atomic and is not modified or retested by S123.

## V0.20 Sprint 121 Final Feasibility Closeout (2026-11-25)

- The Product Owner separately ACCEPTED/CLOSED WITH RECORDED RESIDUALS the
  S121 final feasibility closeout on 2026-11-25. The approved S121 four-case
  helper-boundary probe evidence and accepted S122 public helper package
  evidence support the closeout; raw run results are unchanged.
- Preserve D121-18: multi-file publication rollback remains best-effort and
  not crash-atomic, owned by S124/S125. S122 D122-15 and the accepted
  retry/stop-protocol process residual remain unchanged.
- This disposition satisfied the S121 prerequisite. D123-01 through D123-13
  and the original S123 implementation plan were subsequently approved on
  2026-11-26. S123 closeout is now paused pending separate disposition of its
  retry/stop-protocol breach and approval of the revised closeout plan.

## V0.20 Sprint 122 Product-Owner Authorization and Contract Decisions (2026-11-25)

- The product owner authorized S122 execution against clean baseline
  `70f7e52aca9b82407183ec3ebf9e51fabb54d8da` on
  `feat/create-V0.20.0`, with the exact source/test/planning paths, commands,
  fixture/oracle sources, isolated build worktree, artifact root, retry limit,
  root `dist` preservation, and cleanup boundary recorded in the S122
  `verification-plan.md`.
- D122-01 through D122-13 are accepted as recorded in the S122 blueprint.
  Public helpers use closed `amxBinary`/`amxUnary` and `amxBuiltin` dispatchers,
  the named 1-based list/range helpers, recursive `AMXInputDescriptor<T>` and
  `validateAMXValue<T>`, and the generic result/value/view types.
- Direct input failures use `AMX4003`; nested paths append zero-based,
  escaped JSON Pointer segments to the root input name. Defaults are supplied
  as generated value factories; missing optional fields materialize as null.
- Diagram DTO compatibility is amended to preserve the S121 constructor as
  `schema: 'legacy-v1'` and introduce the closed structured primitive DTO as
  `schema: 'structured-v2'`. Both retain `kind: 'diagram'`; consumers narrow
  by `schema`. The legacy shape does not weaken the structured element type.
- No new AMX error code/message or AMX semantic change is authorized. A
  mismatch or need for a new code blocks the affected case for separate
  disposition. S121's helper boundary passed its approved probe; full helper
  coverage and direct string/numeric enum parity remain S122 work.
- D121-18 remains best-effort/non-crash-atomic; no graph publication or
  rollback test is in S122. S123 and S121 final feasibility closeout remain
  separately gated. No release, version, publication, deployment, installer,
  distribution, registry, or certification authority follows.
- D122-14, separately approved on 2026-11-25, adds public
  `amxFormatValue(value, context?)` for AMX String/Number/Boolean/Measurement/
  null interpolation formatting and AMX3007 unsupported-value errors.
- Product-owner disposition on 2026-11-25: keep current AMX semantics and
  record the enum-valued record-default parity subcase of
  `RT122-IN-RECURSE-01` as `BLOCKED/UNAVAILABLE`, owned by the Product Owner.
  The AMX checker rejects `Status.READY` defaults as non-literals (`AMX3005`)
  and rejects the equivalent string literal as a String/Status type mismatch
  (`AMX3002`). Do not change checker/runtime semantics in S122; other helper,
  enum-member, and non-enum default cases continue within approved scope.
- D122-15, accepted by the product owner on 2026-11-25, narrows AMX parity
  acceptance to enum defaults that current AMX can express. The helper's
  generated enum default-factory behavior remains tested, but no AMX parity
  claim is made for enum-valued record defaults. The product owner
  ACCEPTED/CLOSED S122 WITH RECORDED RESIDUALS on 2026-11-25, including this
  parity limitation and the documented retry/stop-protocol deviation. This
  closes only the approved S122 helper scope; it authorizes no AMX semantic
  change, S123, S121 final feasibility closeout, or release/platform work.

## V0.20 Sprint 121 Product-Owner Contract Decisions (2026-11-25)

- D121-01 through D121-12 and D121-14 are accepted as recorded in the S121
  blueprint. D121-13 accepts a per-module original-source envelope and inert
  frontmatter comments using normalized line encoding.
- D121-15 places shown table/chart snapshots and distinct declaration-time
  diagram DTOs in `result.views`, ordered by module and source/evaluation
  order. It does not add `show` support for diagrams.
- D121-16 was amended on 2026-11-25 to include enum names as named type
  references plus exact resolved-member validation in recursive JSON and CSV
  record inputs. The checker/runtime prerequisite was implemented under the
  separately approved helper slice and its focused tests pass.
- D121-17 approved the helper-first sequence. The approved minimal public
  helper slice and run-01 S121 probe are complete; the probe matched exports
  and ordered chart/diagram views against the reference AMX runtime.
- D121-18 accepts best-effort graph rollback with per-path reporting and an
  explicit residual that multi-file publication is not crash-atomic.
- The product owner ACCEPTED/CLOSED WITH RECORDED RESIDUALS Sprint 121 on
  2026-11-25. This closes only the S121 contract/feasibility scope. Full S122
  helper completion, S123 emitter work, release, and package/platform actions
  remain separately gated and unauthorized.

## V0.18 Sprint 114 and Version Closeout (2026-11-01)

- The product owner ACCEPTED/CLOSED Sprint 114 and V0.18 as complete on
  2026-11-01, WITH RECORDED RESIDUALS. This closes the integrated acceptance
  sprint only; the raw S114 root-focused, VS Code, desktop Vite, Hutch,
  native, and cross-platform outcomes remain as recorded in its matrix.
- The post-S114 primary root suite passed 629 tests with 0 failures and 4,574
  expectations after the Help-index correction, fresh `dist` build, and
  bounded test-wait adjustments. This later run does not rewrite S114's
  original 345/1 root-focused result or the S114 `ROOT-ALL: NOT RUN` scope.
- The three package manifests are synchronized at 0.18.0. GitHub release-page
  copy is prepared as a draft; no GitHub release was created or published.
  Installer distribution and platform certification remain separately
  unauthorized.

## V0.18 Sprint 114 Builder Submission (2026-10-31)

- S114 verification was authorized against baseline
  `a4839348d112b11ca20858a9554cbb2b5b03b1b6` in the isolated detached
  worktree. The broader root suite was excluded by the approved plan.
- Builder recommendation: ACCEPT WITH RECORDED RESIDUALS for integrated
  V0.18 feature behavior. The root focused aggregate remains 345 passed / 1
  failed (2,134 assertions), with the unchanged V0.14 Help-index expectation
  failing. The VS Code host remains 21 passed / 7 failed; the Vite UI remains
  7 passed / 1 failed / 1 skipped. Hutch produced no typecheck result and
  native/cross-platform evidence remains unavailable/not run.
- Direct parser/runtime/serialization, Example 08 playback, PDF/DOCX, and
  build/typecheck checks passed as detailed in the S114 matrix. These do not
  upgrade aggregate FAIL or BLOCKED/UNAVAILABLE statuses.
- Separate product-owner S114 closeout disposition was PENDING at Builder
  submission and was later recorded ACCEPTED/CLOSED WITH RECORDED RESIDUALS
  on 2026-11-01. The Builder recommendation itself authorizes no release,
  publication, installer distribution, or platform certification.

## V0.18 Sprint 112/113 Product-Owner Dispositions (2026-10-31)

- S112 is ACCEPTED WITH RECORDED RESIDUALS, confirmed by the product owner
  during S114 preparation on 2026-10-31. Preserve its raw final Vite-harness
  result (4 passed, 1 failed, 1 skipped), the intermittent bridge retry,
  standalone-browser pass, skipped native WebView2 check, and unrun
  cross-platform checks. These outcomes are not reclassified as PASS.
- S113 is ACCEPTED WITH RECORDED RESIDUALS, confirmed by the product owner
  during S114 preparation on 2026-10-31. Preserve the root focused result
  (70 passed, 1 failed), VS Code host result (21 passed, 7 failed), Hutch
  typecheck no-result, Vite-harness UI result (3 passed), unresolved
  `get_errors` disagreement, and native/cross-platform gaps as recorded.
- These dispositions close only S112 and S113 within their approved scopes.
  They authorize neither S114 execution nor release, publication, version
  changes, or platform certification. D111-02 and the HTML size-policy
  discrepancy remain unchanged.

## V0.18 Sprint 112 Serialization Decisions (2026-10-31)

- D112-01: all new scene-model writes use envelope version 2. Version 1
  no-control models remain readable; version 1 control-bearing models and
  unknown versions fail deterministically. Version 2 requires an instance
  list and an `instanceCount` matching its length.
- D112-02: version 2 stores an ordered instance list for direct and
  control-originating elements. Each entry has a sequential model-local
  identity, a validated path through recursive content/conditional branches,
  and ordered loop-name/value bindings. The declaration AST remains the
  source of primitive nodes and source locations; serialized membership is
  restored without evaluating controls.
- D112-03: iterator bindings support AMX scalar values, arrays/lists, plain
  record objects, enum primitive values, and measurement data objects using
  the tagged value representation. Maps, sets, non-data objects, and cyclic
  values are rejected as bindings; map/set context values remain supported by
  the existing captured-context serializer.
- D112-04: there is no distinct static HTML diagram renderer. Standalone HTML
  remains interactive and opens at the lower time bound; PDF inline SVG and
  DOCX embedded PNG are the static lower-bound outputs. A separate static HTML
  path is out of scope.
- These decisions do not change `AMXD6004`, the 64 control-only cap,
  `AMXD013`, D111-02, HTML size policy, or release/platform authority.
  Sprint 112 execution was separately approved on 2026-10-31; its disposition
  was pending at submission and was later confirmed ACCEPTED WITH RECORDED
  RESIDUALS during S114 entry reconciliation.

## V0.18 Sprint 111 Runtime Expansion Decisions (2026-10-31)

- The Lead Developer allocated `AMXD6004` for generated-cap overflow with
  exact message `Number of elements in this diagram exceed the maximum (64)`.
  It is emitted during diagram model creation before the 65th primitive is
  appended or evaluated, anchored at that authored primitive declaration.
- D111-01: reject a loop iterator that matches the diagram timeline variable
  at the iterator identifier, using the existing `AMXD6001` message.
- D111-02: accept potentially unbounded iteration as a named residual. Do not
  add a new work limit or claim bounded evaluation; the one-host probe is
  evidence only.
- D111-03: reject control-bearing models in `serializeDiagramSceneModel`
  until S112 preserves per-instance bindings. In-process frame evaluation is
  allowed; static diagrams remain unchanged.
- R111-CAP-MIX-01: preserve S110's authored accounting and correct the S111
  mixed-boundary expectation to 575 frame elements: 511 direct authored
  primitives plus one loop-authored primitive emitted 64 times. A 576-frame
  composition with 512 direct declarations would require 513 authored
  declarations and must continue to fail `AMXD013`.
- S111 execution was separately authorized on 2026-10-31 against the
  approved file/command/evidence plan. S112 serialization/browser support and
  generated artifacts remain out of scope.
- The Lead Developer/product owner separately ACCEPTED/CLOSED Sprint 111
  WITH RECORDED RESIDUALS on 2026-10-31. D111-02 remains an explicit
  unbounded-work residual; this disposition does not authorize S112.

## V0.18 Sprint 110 Diagnostic and AST Disposition (2026-10-31)

- The Lead Developer allocated `AMXD6001` for the diagram timeline variable
  in loop iterables and conditional controls. Its message is
  `Variable [<time-name>] is already used to control the diagrams timeline.
  Use a different variable name.`; the primary source is the identifier.
- Nested diagram loops retain the existing `AMX3006` family with message
  `No nested loops are allowed inside a diagram`, anchored at the inner
  `for`. Malformed controls and unsupported diagram body content use
  `AMX3006: Malformed for or if declaration`, anchored at the first offending
  token. The initially suggested `AMXD6002` and `AMXD6003` identities were
  explicitly declined.
- D110-01 uses canonical ordered recursive `DiagramDeclarationNode.content`
  with no duplicate flat AST representation. Current runtime evaluation
  fails closed on control-bearing content until S111 implements expansion.
- The S110-only AST consumer amendment adds compatibility adaptations to
  shared highlighting, shared symbols, and VS Code navigation; nested-control
  editor behavior remains in S113 scope. Existing extension output roots were
  preserved; only the no-emit extension typecheck was authorized and run.
- The 64 control-block-originating cap is not enforced in S110. The distinct
  overflow diagnostic remains a prerequisite for S111; `AMXD013` remains the
  authored 512-per-report diagnostic.
- The user ACCEPTED/CLOSED Sprint 110 on 2026-10-31 after the approved focused
  verification passed. Sprint 111 remains separately gated on its overflow
  diagnostic allocation and execution authorization. No release, publication,
  version change, or certification authority follows.

## V0.18 Sprint 110 Execution Submission (2026-10-31)

- The user authorized execution at `c0fbb9f3d0f8d25de12037c6b5fa9dcd77b5f1e1`
  and approved the exact S110 files, focused tests, no-emit checks, and
  evidence/lifecycle paths. A separate amendment approved the three direct
  editor/navigation consumers and extension no-emit typecheck.
- Focused parser/checker/formatter/module/editor selection passed 141/0;
  root and extension no-emit TypeScript checks and `git diff --check` passed.
- The separate product-owner disposition is ACCEPTED/CLOSED as recorded
  above. Sprint 111 and all release/publication/version/certification work
  remain gated.

## V0.17 Sprint 105 Scope Amendment and Disposition (2026-10-25)

- The user dispositioned Sprint 105 as a file-scoped V0.17 implementation:
  project explorer menus, accessible file/folder actions, independent counts,
  safe file workflows, project-scoped native open/reveal, and file drop onto
  folders. This does not accept the broader V0.17 explorer master-plan scope.
- Folder duplicate, folder rename/move, folder-tree drag/drop, folder trash,
  and folder restore are deferred from V0.17 to the product-owner backlog;
  no target version is committed. Empty-folder creation and file-to-folder
  drop remain in the accepted slice. No folder mutation API or implementation
  is authorized by this disposition.
- The user ACCEPTED/CLOSED Sprint 105 on 2026-10-25 against the amended
  file-only scope after the approved UI follow-up passed 6/6. The original
  full master-plan scope and S105-FOLDER-01/02 remain unaccepted/deferred.
- A restore failure is surfaced, and the trashed item remains recoverable,
  but the current Trash dialog hides its item list while showing the error;
  reopening Trash displays the retained item. Follow-up UX ownership is
  assigned to Sprint 106, with no Sprint 106 execution authority implied.
- No release, publication, package/version change, certification, or later
  sprint execution is authorized by this disposition.

## V0.16 Sprint 099 Disposition (2026-10-24)

- The user separately ACCEPTED/CLOSED Sprint 099 with recorded residuals on
  2026-10-24 after reviewing the builder evidence.
- Shared formatter/editor behavior, parser-grounded signature anchors, the
  actual VS Code TextMate/provider host, and focused desktop CodeMirror
  acceptance are recorded in
  `planning/sprints/0099-v16-formatter-editor-integration/builder-evidence.md`.
- The VS Code default test runner's 1.85.0 pin and Linux Playwright fallback
  remain recorded residuals; focused VS Code tests passed on installed 1.143.1
  and the desktop harness Playwright test passed.
- Sprint 100/101, integrated V0.16 acceptance, release, publication, version
  changes, and platform certification remain separately gated and are not
  authorized by this disposition.

## V0.16 Sprint 098 Parser Boundary Resolution and Disposition (2026-10-24)

- The module compatibility failure was traced to `findFunctionEnd` scanning
  beyond a valid one-line expression-bodied function and treating a later
  record-constructor brace as part of that function.
- The user separately approved the exact follow-up paths
  `src/parser/parseStatements.ts` and `tests/parser.test.ts` before edits.
  The parser now stops at a successfully parsed one-line expression body and
  retains the existing brace scan for multiline braced expressions. The
  regression test and imported-module compatibility case pass.
- This is a parser-boundary correction, not a change to the accepted Sprint
  095 function contract. Sprint 095-097 historical artifacts remain unchanged.
- Sprint 098 Builder recommendation: ACCEPT. The user separately
  ACCEPTED/CLOSED Sprint 098 on 2026-10-24 after all approved focused gates
  passed. No V0.16 integrated acceptance or release authority follows.

## V0.14 Sprint 089 Builder Authorization (2026-10-16)

- The user explicitly authorized Sprint 089 integrated verification and
  approved the exact file/output plan on 2026-10-16. Approval was obtained
  before tests ran or evidence/ledger files changed.
- The approved existing files are Sprint 089 `builder-evidence.md`,
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
  `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. New logs and
  UI artifacts are confined to Sprint 089 `artifacts/`.
- Starting environment: Windows_NT / PowerShell 5.1.26100.9711, branch
  `feat/create-v0.14`, clean worktree, Bun 1.4.2, Node.js v24.13.1, Git
  2.56.0.windows.2. Existing mutable generated output trees are snapshotted
  outside the repository before commands that may regenerate them; existing
  test output and historical artifacts are not cleaned.
- Verification is limited to the approved core, example, VS Code host,
  desktop typecheck/web/RPC/UI workflows. Native/package acceptance remains
  conditional on an existing supported direct-test route; release workflows
  are excluded.
- Sprint 089 is verification/closeout only. Any product defect requires
  separate corrective authorization. Builder recommendation and V0.14
  disposition remain pending; no release, publication, version change, or
  platform certification is authorized.

## V0.14 Sprint 089 Output-Path Amendment (2026-10-16)

- The first authorized full root `bun test` run failed with 534 passed and
  1 failed (3,580 expectations; 535 tests/43 files). One desktop release
  packaging test timed out after 5,000 ms and the runner reported one
  dangling process.
- That run left
  `openamx-output-test-1792123310870-lr0lt7n6mz/.keep` untracked at the
  repository root. On 2026-10-16, the user approved preserving that exact
  path unchanged and continuing the already-approved VS Code/desktop checks.
  A root-suite retry was not authorized. No test or product code is changed.
- The Sprint 089 evidence records the exact test failure, log, new output
  path, and user-approved amendment. All remaining Sprint 089 statuses and
  disposition are still pending.

## V0.14 Sprint 089 Playwright Output Amendment (2026-10-16)

- The focused UI retry passed 3/3 through the Vite harness, but the approved
  Playwright `--output` argument resolved to
  `C:\Users\gamez\Programming\planning\sprints\0089-v14-integrated-acceptance-closeout\artifacts\desktop-ui\`,
  outside the repository. This was a path-planning error; the historical
  `desktop-app/test-results/` artifacts were not overwritten.
- The user approved preserving the external originals unchanged and copying
  their `.last-run.json` and three screenshots into the approved Sprint 089
  artifact directory. This amendment authorizes evidence reconciliation and
  `git diff --check` only; it authorizes no further test retry.

## V0.14 Sprint 089 Builder Evidence Submission (2026-10-16)

- All 30 Sprint 084 requirement IDs and 44 canonical fixture IDs are
  represented in Sprint 089 evidence. A source audit found 44/44 canonical
  fixture IDs in the focused test sources; the focused selection passed
  66/0 with 875 expectations.
- Core build, three example CLI runs, shared editor/docs/examples checks,
  desktop typecheck/web build, and desktop Vite-harness UI retry passed.
- Full root suite failed 534/1 (3,580 expectations; 535 tests/43 files) on
  a 5-second desktop release-packaging test timeout. The VS Code Extension
  Development Host aggregate failed 17/8, with both V0.14-specific tests
  passing and the known Windows cleanup/path failures remaining. Desktop
  RPC failed the sandbox-occurrence assertion (expected 2, actual 1).
  Native/package acceptance is BLOCKED/UNAVAILABLE because no supported
  direct UAT route was available in the approved scope.
- Both unexpected output-path events and user-approved amendments are
  preserved in Sprint 089 evidence; no test/source/security/release behavior
  was changed and no artifact was deleted.
- **Builder recommendation: BLOCKED/OPEN.** Separate Lead Developer/product-
  owner disposition: the user separately ACCEPTED/CLOSED Sprint 089 on
  2026-10-16 with named residuals/owners recorded in Sprint 089 evidence.
  The Builder recommendation and raw FAIL/BLOCKED statuses remain unchanged.
  No release, publication, version change, or platform certification is
  authorized.

## V0.14 Sprint 089 Windows Worktree Path Correction (2026-10-16)

- After Sprint 089 was ACCEPTED/CLOSED with residuals, the user reported
  `bun run release:desktop` failing at commit `b874fe7` because Git could
  not check out three long Sprint 089 screenshot paths in its Windows
  staging worktree.
- The former long screenshot paths were renamed in the worktree to short
  paths under
  `planning/sprints/0089-v14-integrated-acceptance-closeout/artifacts/ui/`:
  `help/help-1024.png`, `help/help-1440.png`, and `editor/v14-editor.png`.
  `.last-run.json` moved under `ui/`. SHA-256 checks confirm contents are
  unchanged. The Playwright output instruction was corrected to use one
  parent traversal from `desktop-app/` and the short `artifacts/ui/` path.
- The command reported
  `releases/.staging/0.14.0/windows-x64/b874fe7eb749-QqdVzM/` retained, but
  a later read-only check found that exact directory and its `windows-x64`
  parent absent. This follow-up did not clean staging files; external
  screenshot originals remain untouched. The release command was not rerun.

## V0.14 Sprint 089 Architect Preparation (2026-10-16)

- Sprint 088 was separately ACCEPTED and CLOSED by the user on 2026-10-16.
  Its root focused tests passed 66/0 across five files; core build, desktop
  typecheck/web build, focused desktop Vite UI/Help (3/0), example execution,
  and `git diff --check` passed.
- Sprint 088's raw VS Code aggregate remains 17 passed/8 failed on its final
  retry (six Windows `EBUSY` cleanup errors and two drive-letter case
  comparisons). The user separately closed the sprint's acceptance
  disposition as PASS after local deployment testing; preserve the automated
  output and the separate user disposition.
- Sprint 088 desktop Playwright ran through the Vite workflow harness; the
  user separately confirmed local desktop build/deployment functionality
  without a native CDP artifact or transcript. Desktop RPC was not rerun;
  its prior sandbox-occurrence mismatch remains a distinct residual.
- Sprint 089 owns requirement-traceable integrated acceptance of all V0.14
  fixtures across core, VS Code, desktop, docs/help, and examples. Prior
  Sprint 084-088 evidence is baseline only.
- Sprint 089 is READY FOR SEPARATE EXECUTION AUTHORIZATION, not authorized
  to start by this preparation. Approval of a concrete file-by-file
  verification/evidence plan is required before execution.
- Closeout does not authorize product changes, release, publication,
  package/version changes, or platform certification. `planning/STATUS.json`
  remains unchanged by this preparation.

## V0.14 Sprint 088 Builder Execution (2026-10-16)

- **Separate authorization and exact plan:** the user authorized Sprint 088
  execution and approved the concrete file-by-file implementation/evidence
  plan on 2026-10-16. The approved plan was recorded in
  `planning/sprints/0088-v14-editor-examples-documentation/builder-evidence.md`
  before implementation edits.
- The worktree was clean on `feat/create-v0.14` at the gate. The approved
  scope covers shared editor services/tests, VS Code grammar/Extension
  Development Host tests/guidance, desktop Help/UI tests, an additive V0.14
  specification, three examples, related root tests, and the named sprint
  evidence/lifecycle files.
- Sprint 084 and accepted Sprints 085-087 remain the immutable behavior
  authority. No parser, AST, type-checker, evaluator, standard-library,
  diagnostic, or runtime behavior changes are authorized. Any required
  out-of-plan file or behavior discrepancy requires a separate decision and
  plan amendment before editing.
- The Builder's desktop Playwright suite used the Vite workflow harness; no
  native CDP/launch path was supplied to the Builder. Later, the user
  reported local build/deployment testing of the desktop app and closed the
  native-host BLOCKED/UNAVAILABLE disposition as PASS. The automated VS Code
  test failures remain preserved as run output; their acceptance disposition
  was separately closed by the user's local deployment confirmation.
- Sprint 088 implementation and focused evidence are complete within the
  approved list. Root tests passed 66/0 (875 expectations) across five files;
  core build, desktop typecheck/web build, focused desktop UI/Help harness
  tests (3/0), direct CLI execution of all examples, and `git diff --check`
  passed.
- V0.14-specific VS Code Extension Development Host checks passed. The full
  host command's historical output remains 17 passed/8 failed on the final
  retry from Windows temporary-directory cleanup and drive-letter case
  failures; the user closed its E-02 FAIL disposition after local deployment
  testing. No full Sprint 089 acceptance is inferred.
- Builder recommendation was ACCEPT. On 2026-10-16, after reporting local
  build/deployment testing of the VS Code Extension and desktop app, the user
  separately ACCEPTED and CLOSED Sprint 088. The former E-02 FAIL and E-14
  BLOCKED/UNAVAILABLE dispositions are closed as PASS; automated run outputs
  remain preserved as historical evidence. No release, publication, version
  change, platform certification, or Sprint 089 authorization follows.
- No V0.14 integrated acceptance, release, publication, version change, or
  platform certification follows from this execution authorization.

## V0.14 Sprint 088 Architect Preparation (2026-10-16)

- Sprint 087 was separately accepted by the user on 2026-10-16. Its focused
  direct Bun run passed 141 tests with 0 failures across six files; the core
  build and generated browser runtime inspection passed. Full integrated
  root/extension/desktop acceptance remains assigned to Sprint 089.
- Sprint 088 owns authoring integration for shared editor services, VS Code,
  and desktop; the additive V0.14 specification, README/extension links,
  searchable desktop Help, and runnable examples for the accepted features.
- No language/runtime contract is reopened. Sprints 084-087 remain the
  behavior authority; any implementation/diagnostic discrepancy requires a
  separate decision and approved scope amendment.
- Sprint 088 is READY FOR SEPARATE EXECUTION AUTHORIZATION, not authorized
  to start by this preparation. A concrete file-by-file implementation and
  evidence plan must be separately approved before edits.
- No release, publication, version change, or platform certification is
  authorized. `planning/STATUS.json` remains unchanged by this preparation.

## V0.14 Sprint 087 Builder Execution (2026-10-16)

- The user separately authorized Sprint 087 and approved the exact
  file-by-file implementation/evidence plan on 2026-10-16 before source or
  test edits. The complete approved list and verification commands are in
  `planning/sprints/0087-v14-text-and-numeric-formatting/builder-evidence.md`.
- The plan limits production changes to `src/runtime/standardLibrary.ts`,
  `src/runtime/evaluateExpression.ts`, and
  `src/typechecker/checkDocument.ts`, with one new focused test file
  `tests/v14TextFormatting.test.ts`. Five existing focused suites are
  compatibility runs only.
- The user approved retaining `src/renderer/diagramBrowserRuntime.ts` only
  if the approved core build regenerates it and inspection confirms the
  intended changes. No other generated output is approved.
- Sprint 084's accepted direct-call fixture amendments are in the approved
  plan for consistency verification and currently match their source/ranges:
  `right("A", 1 / 0)` retains `AMXSL003`; `format(1 / 0, "0")` retains
  `AMXSL006`. Existing finite Number-binding behavior remains unchanged.
- The approved implementation and focused checks are complete: 141 passed,
  0 failed, 1,024 expectations across six files; the core build and
  `git diff --check` passed. The generated runtime was inspected and
  retained. The Builder recommended ACCEPT, and the user separately
  ACCEPTED Sprint 087 on 2026-10-16.
- No other product decision, release, publication, version change, platform
  certification, or Sprint 088 work is authorized.

## V0.14 Sprint 087 Architect Preparation (2026-10-16)

- Sprint 086 was separately accepted by the user on 2026-10-16. Its focused
  direct Bun run passed 123 tests with 0 failures across five files; the
  core build, generated browser runtime inspection, and `git diff --check`
  passed. The full root suite remains assigned to Sprint 089.
- Sprint 087 is scoped to the approved `len`, `trim`, `left`, `right`, and
  bounded numeric `format` contracts. Sprint 088 retains editor, user-facing
  specification/help, and example integration.
- **Non-finite argument fixture amendments:** the user approved direct
  function arguments on 2026-10-16 for `TEXT-COUNT-NONFINITE-01`
  (`right("A", 1 / 0)`, preserving `AMXSL003`) and `FORMAT-FINITE-01`
  (`format(1 / 0, "0")`, preserving `AMXSL006`). These preserve the existing
  finite Number-binding behavior. Sprint 084 grammar, diagnostic, and
  evidence artifacts record the source/range updates.
- At preparation time, Sprint 087 was READY FOR SEPARATE EXECUTION
  AUTHORIZATION. The user has since separately authorized execution and
  approved the concrete plan recorded above before code or test edits.
- No release, publication, version change, or platform certification is
  authorized. `planning/STATUS.json` remains unchanged by this preparation.

## V0.14 Sprint 086 Builder Execution (2026-10-16)

- The user explicitly authorized Sprint 086 and approved the exact
  file-by-file implementation/evidence plan recorded in
  `planning/sprints/0086-v14-mathematical-standard-library/builder-evidence.md`
  before source or test edits.
- Approved production files: `src/runtime/standardLibrary.ts`,
  `src/runtime/evaluateExpression.ts`, and
  `src/typechecker/checkDocument.ts`. The new focused test file is
  `tests/v14MathLibrary.test.ts`; the core build's
  `src/renderer/diagramBrowserRuntime.ts` output may be retained only after
  inspection. Planning/evidence files and exact focused checks are listed in
  the approved Sprint 086 evidence plan.
- Existing math domains, tolerance, tangent behavior, dimensionless
  Measurement scaling, diagnostics, V0.9 Measurement behavior, and sprint
  boundaries remain unchanged. Any necessary file outside the approved plan
  requires a narrow user-approved amendment before editing.
- **Approved contract amendment (2026-10-16):** the accepted
  `MATH-NONFINITE-INPUT-01` stored `1 / 0` in a local Number binding, which
  existing runtime validation rejects as non-finite before the math call.
  The user decided to preserve that Number behavior and approved changing
  the fixture to `let result = sin(1 / 0)` directly. The expected
  `AMXSL001` diagnostic and fixture ID are unchanged; the exact call span is
  line 5, columns 14–24. The Sprint 086 file plan was amended before editing
  the three affected Sprint 084 planning artifacts.
- The focused direct Bun run passed 123 tests with 0 failures across five
  files; the core build and `git diff --check` passed. The approved generated
  browser runtime was inspected and retained. Full root-suite acceptance
  remains with Sprint 089.
- Builder recommendation is ACCEPT; the user separately ACCEPTED Sprint 086
  on 2026-10-16. The full root suite remains assigned to Sprint 089. Sprint
  087, release, publication, version change, and platform certification
  require separate authorization.

## V0.14 Sprint 086 Architect Preparation (2026-10-16)

- Sprint 085 was separately accepted by the user on 2026-10-16. Its focused
  direct Bun run passed 241 tests with 0 failures across eight files; the
  core build and `git diff --check` passed. The full root suite was not run
  and remains assigned to Sprint 089. The test-wrapper count discrepancy is
  retained in Sprint 085 evidence.
- Sprint 086 is scoped to the approved mathematical constants/functions and
  Measurement-aware existing standard-library operations. Text/format work
  and editor/specification/example integration remain owned by Sprints 087
  and 088.
- **Dimensionless Measurement math inputs:** the user selected normalization
  by the unit scale on 2026-10-16. Evaluate `measurement.value *
  measurement.unit.scale` before the mathematical function and return an
  ordinary unitless Number. Sprint 086 acceptance must include a
  non-unit-scale dimensionless Measurement fixture in addition to the
  accepted scale-1 ratio fixture.
- Sprint 086 is READY FOR SEPARATE EXECUTION AUTHORIZATION, not authorized
  to start by this preparation. A concrete file-by-file implementation and
  evidence plan must be separately approved before code or test edits.
- No release, publication, version change, or platform certification is
  authorized. `planning/STATUS.json` remains unchanged.

## V0.14 Sprint 085 Builder Execution (2026-10-16)

- **Execution authorization and exact file plan:** APPROVED by the user on
  2026-10-16 before implementation. The approved production files are
  `src/ast/types.ts`, `src/parser/parseExpression.ts`,
  `src/typechecker/checkDocument.ts`, and
  `src/runtime/evaluateExpression.ts`; the focused test file is
  `tests/isTypeChecking.test.ts`. Planning/evidence files and exact
  verification commands are listed in the Sprint 085 `builder-evidence.md`.
- **Source-inspection amendments:** use an `is`-specific enum resolver rather
  than altering general annotation resolution; use runtime metadata already
  present in `Environment`; preserve record object shape for omitted optional
  nullable fields; parse the target locally to avoid a parser import cycle.
- **Approved follow-up amendments:** add enum declaration/value copying in
  `src/runtime/environment.ts` so function frames can evaluate enum targets.
  The approved core build regenerated `src/renderer/diagramBrowserRuntime.ts`;
  the user approved retaining that generated bundle after inspecting that it
  includes the new evaluator.
- **Scope guards:** editor services remain Sprint 088; no standard-library,
  documentation, example, package, release, or version changes are approved.
- **Validation:** focused direct Bun run passed 241 tests across eight files;
  `bun run build` and `git diff --check` passed. See the Sprint 085 evidence
  artifact for the initial parser failure, retry, and tool-summary count
  discrepancy.
- **Separate Lead Developer/product-owner disposition:** ACCEPTED by user on
  2026-10-16. This accepts Sprint 085 only; Sprint 086 remains unauthorized
  pending its own separate gate.

## V0.14 Sprint 085 Architect Preparation (2026-10-16)

- Sprint 084's contract disposition was ACCEPTED by the user on 2026-10-15.
  Its 44 fixture IDs and 38 checked diagnostic ranges are planning/contract
  evidence; V0.14 parser, type-checker, and runtime implementation remained
  NOT RUN.
- Sprint 085 is scoped to implementing the accepted `value is TargetType`
  contract across AST, parser, type checker, and runtime, with focused tests.
  Math/library work, text/formatting, and editor/docs/examples integration
  remain owned by Sprints 086, 087, and 088.
- Sprint 085 is READY FOR SEPARATE EXECUTION AUTHORIZATION, not authorized
  to start by this preparation. A concrete file-by-file implementation and
  evidence plan must be separately approved before code or test edits.
- No implementation, release, publication, version change, or platform
  certification is authorized by this preparation. `planning/STATUS.json`
  remains unchanged.

## V0.14 Sprint 084 Builder Execution (2026-10-15)

- **Execution authorization and artifact/evidence plan:** APPROVED by user on
  2026-10-15. Approval is limited to the seven listed planning artifacts and
  does not grant implementation, release, publication, version, or platform
  certification authority.
- **Product decisions:** the user approved the detailed `is`, math,
  Measurement, text, formatter, and diagnostic choices recorded in
  `grammar-examples.md` and `diagnostic-matrix.md` on 2026-10-15. This is not
  the separate final contract disposition.
- **Diagnostic allocation:** the user allocated `AMXSL001`–`AMXSL006` with
  exact messages on 2026-10-15. A read-only search found no existing use in
  source, tests, editor apps, documentation, or examples; no production code
  was changed.
- **Builder recommendation:** ACCEPTED by user as the final Sprint 084
  contract disposition. 44
  fixture IDs trace to complete source envelopes; 38 source spans
  (including the UTF-16/non-BMP and LF/CRLF cases) passed the scoped
  coordinate check; two focused location tests passed; and the source code
  collision search passed.
- **Final contract disposition:** ACCEPTED by user on 2026-10-15. V0.14
  implementation tests were not run because Sprint 084 is a
  planning/contract gate. Sprint 085 is READY FOR SEPARATE EXECUTION
  AUTHORIZATION and is not authorized to start. No implementation, release,
  publication, version change, or platform certification is authorized.

## V0.14 Sprint 084 Architect Preparation (2026-10-15)

- Sprint 084 is the V0.14 contract and acceptance-fixture gate defined by
  `planning/plan-openamxV14MasterSprintPlan.md`; its scope is planning and
  contract work, not feature implementation.
- The Sprint 084 folder contains Architect-prepared requirements, blueprint,
  acceptance criteria, handoff, and candidate grammar/diagnostic/traceability
  artifacts. Candidate syntax and behavior remain drafts until Sprint 084
  review and the required product disposition.
- No V0.14 behavior, diagnostic code, or locale/pattern detail is approved by
  this preparation. No execution authorization or file-by-file execution
  plan is recorded here.
- `planning/STATUS.json` remains unchanged as directed by the V0.14 master
  plan. Sprint 085 must not begin until Sprint 084 is completed and its
  contract disposition is recorded.

## V0.13 Sprint 083 Architect Preparation (2026-10-13)

- Sprint 083 follows the master plan and approved Sprint 078 contract; it owns integrated evidence and the V0.13 closeout request, not feature changes.
- Sprints 079-082 Builder evidence reports their respective increments implemented but records residuals. Sprint 082's full VS Code aggregate remains 17 passed/7 Windows failures, desktop RPC retains its inherited sandbox-occurrence assertion mismatch, the full root suite was not run, and native packaged example preview was unavailable.
- Preserve separate statuses for every surface and residual. No failure is accepted, waived, or converted to PASS by this preparation.
- A Builder recommendation is not the Lead Developer disposition. Any V0.13 acceptance/closeout decision must be separately recorded; release/publication remains separate.

## V0.13 Sprint 083 Builder Evidence and Disposition Request (2026-10-13)

- The Lead Developer authorized Sprint 083 and approved its concrete verification/evidence file plan before repository changes. No product semantics, diagnostics, tests, security policy, dependencies, or versions changed.
- Root full suite and focused suite both pass (502/0 and 312/0 respectively). The VS Code Development Host remains 17 passed / 7 failed with the Sprint 082 Windows EBUSY/path-case family. Desktop RPC retains the inherited sandbox-occurrence failure; desktop typecheck, web build, package build, and focused Vite UI tests passed as separately recorded.
- Standalone HTML controls/security/resource evidence and production PDF/DOCX generation/OOXML evidence are independent. Native packaged preview is BLOCKED/UNAVAILABLE, Word page-flow and the battery PDF figure-page visual are BLOCKED/UNAVAILABLE, and PDF tagging/PDF/UA/screen-reader support is not established.
- The user authorized continuation while explicitly recording the unverified preservation state of the ignored `desktop-app\build\stable-win-x64` directory that the package build wrote. The current post-build package is preserved; no claim is made that prior ignored bytes were preserved.
- Builder recommendation: **BLOCKED / OPEN**.
- **Lead Developer disposition (user selection, 2026-10-13): V0.13 ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** The disposition accepts the closeout with, and does not relabel, these residuals: VS Code 17/24 Windows suite failures; desktop RPC sandbox-occurrence failure; native packaged preview unavailable; Word-rendered DOCX page flow unavailable; battery PDF figure-page visual unavailable; missing tagged-PDF structure and unrun assistive-technology, minimum-host, cross-platform, exhaustive evaluator/performance checks; and uncertainty about pre-build ignored stable-package bytes.
- No product semantics, test assertion, renderer, sandbox, or package version changed. This is not release, publication, package release, or platform certification authorization.

## V0.13 Sprint 082 Builder Execution (2026-10-13)

- The Lead Developer explicitly authorized Sprint 082 execution and approved
  the Builder's concrete file-by-file plan before any production or test edits.
- The approved scope includes a collapsible desktop CodeMirror outline for
  AMX symbols, with diagram declarations containing their time variable and
  elements; the outline is implemented inside the existing editor component,
  without a workbench-shell redesign.
- Approved shared-service files: `src/editor/highlighting.ts`,
  `src/editor/completion.ts`, `src/editor/sourceRanges.ts`,
  `src/editor/symbols.ts`, `src/editor/refactoring.ts`, and
  `tests/editor.test.ts`.
- Approved VS Code files: `vscode-extension/amx.tmGrammar.json`,
  `vscode-extension/src/providers/navigation.ts`,
  `vscode-extension/src/test/providers.host.ts`, and
  `vscode-extension/README.md`.
- Approved desktop files: `desktop-app/src/mainview/CodeEditor.vue`,
  `desktop-app/src/shared/rpc.ts`,
  `desktop-app/tests/ui/v13-language-editor.pw.ts`,
  `desktop-app/src/mainview/components/help-content.json`, and
  `desktop-app/tests/ui/help-center.pw.ts`.
- Approved test-plan amendment (2026-10-13): add
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` solely to
  implement the existing `formatBuffer` mock by delegating to the canonical
  formatter, enabling a direct visible desktop Format-button test. No
  production RPC or formatter behavior changes.
- Approved documentation/example files: `README.md`, new
  `docs/language-spec-v0.13.md`, new
  `examples/v0.13-crank-slider.amx`, new
  `examples/v0.13-battery-resistor.amx`, and `tests/examples.test.ts`.
- Approved evidence/ledger outputs: Sprint 082 `builder-evidence.md` and
  owned `artifacts/`, plus updates to `planning/state.md`,
  `planning/decisions.md`, and `planning/questions.md`.
- The plan excludes changes to parser/runtime/model/formatter semantics,
  renderers/exports, preview security/sandbox, package manifests, release
  files, publication, and Sprint 083 closeout. Any necessary scope change
  requires a separately approved amendment.
- Implemented the approved plan and the narrowly approved mock-formatting
  amendment. `desktop-app/src/mainview/CodeEditor.vue` renders the outline
  inside the existing CodeMirror pane; its symbol facts preserve parent and
  local-time identities. The test mock delegates only to the canonical
  formatter and does not replace production RPC behavior.
- Both examples were confirmed as written in the approved grammar; the
  battery narrative avoids a renderer-visible escaped-apostrophe artifact
  while preserving the approved constant-current/moving-arrow interpretation.
- Static PDF/DOCX frames use the lower-bound time. Word inspection confirmed
  one DOCX page and one embedded PNG per example with the approved accessible
  description in image alt metadata. Current PDFs still have no tagged
  structure tree or `/Alt`; no PDF/UA or screen-reader claim is made.
- Sprint 079-081 semantics, desktop iframe sandbox, preview limits, and
  static/interactive rendering behavior were preserved. No V0.13 milestone
  acceptance or release decision was made.

## V0.13 Sprint 082 Architect Preparation (2026-10-13)

- Sprint 082 follows the approved V0.13 diagram contract and owns editor-service/VS Code/desktop-authoring integration, language specification/help, and the two runnable examples. It does not alter parser/runtime/model/rendering semantics.
- Validate examples against the implemented output paths from Sprints 080-081, while keeping their residuals distinct from Sprint 082's direct evidence.
- Preserve the Sprint 081 PDF accessibility finding: visible, searchable title/description and SVG metadata are present, but the inspected PDF has no tagged structure tree or `/Alt`; formal PDF/UA or screen-reader support is not claimed.
- Sprint 079-081 Builder evidence does not itself record a V0.13 end-to-end acceptance. Sprint 083 remains the integrated closeout gate. Sprint 082 execution requires separate explicit authorization and a concrete approved file plan.

## V0.13 Sprint 081 Builder Execution (2026-10-13)

- Static rendering reuses `evaluateDiagramFrame(model, model.timeline.from)` and one static SVG serializer for both formats. The PDF adapter embeds that SVG inline; the DOCX adapter rasterizes the same SVG to an embedded PNG. No interactive HTML/desktop behavior, grammar, model semantics, or approved representation changed.
- A shared ordered-report sequence consumes `PreparedReport.items` with diagrams by `beforeItemIndex` and `order`; invalid positions/orders fail explicitly instead of silently dropping diagrams.
- DOCX preparation is asynchronous because rasterization uses the existing Sharp dependency. The CLI and desktop worker await it; existing atomic destination commits still occur only after complete serialization.
- PDFMake emitted no tagged structure tree or `/Alt` metadata in the inspected artifact. The approved fallback is visible, searchable title/description text in logical report order plus title/description metadata in the input SVG; formal PDF/UA and screen-reader compliance are not claimed. No new product-semantic decision was made.

## V0.13 Sprint 081 Architect Preparation (2026-10-13)

- Sprint 081 uses the approved PDF inline-SVG and DOCX embedded-PNG static representations from Sprint 078. Static frames use each diagram's lower-bound time; DOCX diagrams remain non-editable graphics.
- Consume Sprint 079's ordered `PreparedReport.diagrams` entries and preserve `beforeItemIndex`/`order` relative to narrative, source, tables, charts, and imported-module diagrams.
- Sprint 080 is reported implemented with packaged desktop evidence and residuals. Its HTML/desktop implementation, resource results, and limitations do not establish PDF/DOCX acceptance; no Sprint 080 Lead Developer closeout or V0.13 end-to-end acceptance is inferred here.
- PDF/DOCX integration must preserve existing destination validation, offline resource policies, and atomic export behavior. No product scope or representation change is approved by this preparation.

## V0.13 Sprint 080 Builder Decisions (2026-10-13)

- The Lead Developer approved Sprint 080 execution and the file-by-file plan. The runtime bundle is generated by the root Bun browser bundler and embedded as an application-owned TypeScript string asset so the standalone renderer and packaged desktop worker use identical offline evaluator code without a runtime filesystem dependency.
- Browser model/context payloads are tagged inert data, gzip-compressed and base64-encoded separately from the static runtime. Runtime frames use the existing evaluator and SVG DOM APIs; labels use text nodes. The preview frame-error channel uses the existing `MessagePort` associated with the preview token and active frame. The iframe remains `sandbox="allow-scripts"` without `allow-same-origin`.
- On 2026-10-13, the Lead Developer approved rejecting diagram-enabled HTML above 1,048,576 UTF-8 bytes through the existing desktop job error handling (`DESKTOP_JOB`). The renderer fails explicitly; it does not truncate output, change authored declaration counts, add an emitted-instance cap, or allocate a new AMX diagnostic.
- The approved diagram emissions from imported modules are rendered in deterministic dependency-before-entry order, before the entry module's emitted diagrams at its first executable block. Entry-module diagrams and table/chart emissions remain ordered by statement index.
- Resource methodology/results and residuals are recorded in Sprint 080 `builder-evidence.md`. The 17-emission workload passes the HTML, DOM, p95, and heap limits on the measured Windows host; this is not minimum-host, cross-platform, or exhaustive high-emission qualification.

## V0.13 Sprint 080 Architect Preparation (2026-10-13)

- Sprint 080 follows the master plan and approved Sprint 078/079 contracts. It owns interactive HTML and desktop live-preview integration; PDF/DOCX and editor/documentation integration remain Sprints 081 and 082.
- Reuse the Sprint 079 immutable model and existing evaluator. The approved interactive representation is SVG-in-DOM; the offline runtime is application-owned code with inert serialized data, not generated author code.
- Preserve the exact playback defaults/endpoints, AMXD009-AMXD011 frame-error distinctions, desktop sandbox/lifecycle behavior, and approved resource limits from Sprint 078.
- Sprint 079 caps count authored declarations, while repeated control-flow execution can emit more model instances. No output-instance cap or truncation policy is approved; Sprint 080 must surface evidence and request a product decision if necessary to reconcile resource limits.
- Sprint 079's Builder reports implementation complete with residuals; this evidence does not establish full V0.13 acceptance or authorize Sprint 080 execution.

## V0.13 Sprint 079 Architect Preparation (2026-10-13)

- Sprint 079 inherits the approved V0.13 grammar, formatter contract, source-location convention, fixture suite, and diagnostic allocations recorded by Sprint 078. This preparation makes no new product-semantic decision.
- The approved limits are 16 diagrams/report and 512 semantic primitive elements/report. The Lead Developer-approved output/runtime limits (1 MiB HTML, 16.7 ms p95 frame work, 8 MiB incremental preview heap, and 2,000 whole-page DOM nodes) belong to the interactive HTML/desktop-preview implementation and acceptance in Sprint 080.
- Sprint 079 owns parsing, type checking, existing-runtime frame evaluation, formatting, and the immutable destination-neutral scene model. It does not integrate destination renderers or editor clients.
- Sprint 078's GO is readiness only. Sprint 079 production edits require separate explicit execution authorization and an approved file-by-file plan.

## V0.13 Sprint 079 Lead Developer Authorization and Diagnostic Allocation (2026-10-13)

- The Lead Developer explicitly authorized Sprint 079 execution and approved the file-by-file plan, including the approved amendment for the canvas-height diagnostic. This authorization does not extend to Sprints 080-083, release, publication, or certification.
- The approved report-wide limits are 16 diagrams and 512 semantic primitive elements total. AMXD012 is allocated with exact message `A single report can have up to 16 diagrams maximum.`; AMXD013 is allocated with exact message `A single report can have up to 512 elements maximum.` The 512-element count is across the report, not per diagram.
- AMXD014 is allocated with exact message `Canvas height is invalid` for non-positive or non-finite canvas height. AMXD003 remains reserved for width failures with its existing exact message.
- AMXD015 is allocated with exact message `Invalid diagram style specified` for invalid stroke/fill literals and non-positive or non-finite `lineWidth`. AMXD006 and AMXD007 retain their separate time-dependent-style and arrow-literal meanings.
- Add these allocations to the Sprint 078 diagnostic matrix without changing existing D-NEG-01–24 mappings. Above-limit diagnostics identify the first over-limit declaration in original-document coordinates.
- The Lead Developer resolved the EBNF/acceptance discrepancy in favor of the approved `Element*` grammar: diagrams may contain zero elements. The Sprint 079 acceptance criterion was amended accordingly; no new diagnostic is needed.
- The Lead Developer corrected D-NEG-18's allocated source location from `10:16` to `10:15`; column 15 is the first character of `1 / 0` in the fixture, consistent with the original-document source contract.
- Diagrams nested in existing `if`/`for` bodies emit once per execution using that execution's context. The 16-diagram and 512-element caps count authored declarations only; repeated executions do not increase the structural counts.
- The Lead Developer approved aggregating emissions from each distinct resolved imported module into the entry report in dependency/source order. The authored 16/512 caps apply across that module graph; existing `viewEmissions` behavior is unchanged.

## V0.13 Sprint 079 Builder Execution (2026-10-13)

- Implemented the language/model increment through the core AST, parser, type checker, runtime, and formatter. The shared model captures a cloned AMX context and validated AST, evaluates each requested frame from a fresh environment, and is deeply frozen.
- Focused command `bun test tests\parser.test.ts tests\evaluator.test.ts tests\formatter.test.ts tests\modules.test.ts tests\diagram.test.ts`: 205 passed, 0 failed, 910 expectations across 5 files. `bun run build`: passed. The initial `functions.runTests` request timed out without a result; no Bun test process remained, and direct Bun runs produced the reported results.
- Lead Developer decisions are honored: AMXD012–AMXD015, D-NEG-18 at `10:15`, empty diagrams valid per `Element*`, and nested diagrams emit per execution while caps count authored declarations. A 17-execution loop therefore emits 17 models from one authored declaration and does not trigger AMXD012; this does not establish an output-instance/resource bound.
- The increment does not claim full AMX AST/value parity, imported-module diagram aggregation, high-rate performance limits, renderer integration, native UAT, editor or export acceptance.

## V0.13 Sprint 078 Architect Preparation (2026-10-11)

- The V0.13 master plan is the scope authority for Sprint 078. Its exact diagram grammar, diagnostic allocations, safe arbitrary-time browser evaluation approach, rendering representation, and evidence-based resource bounds remain to be established by the gate; this preparation approves none of those product decisions.
- Sprint 078 is limited to contract artifacts and isolated feasibility probes. Production implementation and any change to existing AMX semantics or desktop-preview security require separate authorization.
- The current documented AMX standard-function set omits trigonometric functions, while a crank-slider normally requires circular-motion formulas. Sprint 078 must prove a compatible existing-expression approach or request an explicit scope decision; it must not silently add math functions or substitute a different example.

## V0.13 Sprint 078 Builder Evidence (2026-10-11)

- The Lead Developer authorized only the approved Sprint 078 contract files, three planning ledgers, and isolated probe/evidence paths. No production-language, rendering, formatter, editor, dependency, or desktop-preview behavior was changed.
- `grammar-examples.md` records a candidate diagram/property/time/style grammar; it is not approved or implemented grammar. Candidate formatter indentation/property order likewise awaits explicit disposition.
- Existing AMX `abs`, `if`, `sqrt`, arithmetic, pure-function ASTs, and `evaluateExpression` were sufficient for the two exact Number-only fixtures without new standard-library functions. The crank has non-uniform angular speed and the battery current remains constant; adequacy against the master-plan examples is unresolved.
- A static application-owned interpreter bundle evaluated serialized expression AST/data at arbitrary browser-selected time. This does not compile authored expressions to executable source or run report-authored JavaScript. It proves feasibility for the tested Number/String subset only. A compatibility/capture/serialization decision is required for the complete existing expression/value/function contract, especially measurements and imported functions.
- The same candidate typed model yielded visible standalone HTML, sandboxed `App.vue` harness preview, PDF SVG and DOCX raster images with candidate alt descriptions. The sandbox remained `allow-scripts` without `allow-same-origin`; no remote requests were observed. The native Electrobun host/package and production report pipelines remain unverified.
- Resource proposals (16 diagrams/report, 512 primitives/report, 1 MiB HTML, 16.7 ms p95 frame work, 8 MiB incremental heap, 2,000 page DOM nodes) are measured-on-one-host provisional recommendations only. They are not approved feature bounds.
- No new diagnostic identity or message was allocated. Candidate frame-error text is probe UI only; diagram diagnostic identities, exact messages, range endpoints and actual preview/export error channels remain unallocated/open.
- Builder recommendation: **BLOCKED / NO-GO for Sprint 079 readiness**. This is separate from and does not pre-empt the Lead Developer's pending GO/NO-GO/BLOCKED disposition. No product contract, DOCX representation, release, or publication approval is inferred.

## V0.13 Sprint 078 Lead Developer Clarification (2026-10-12)

- **Required examples approved as authored:** the crank-slider's non-uniform angular progress results from its equations; the diagram author is responsible for correctly relating the model variables. Its animation must map time correctly and provide consistent spacing between steps. The battery-resistor example's constant 0.6 A with a moving conventional-current direction arrow is within scope. These decisions do not add `sin`/`cos` or change standard-library semantics.
- **Grammar approved for V0.13:** the proposal in `grammar-examples.md` is adequate for the current version and may be expanded in a future version. This freezes the contract direction; production parser/AST/type checker/runtime/formatter/editor/renderers remain unimplemented and require their own Sprint 079–082 authorization.
- **DOCX representation approved:** the probe's static PNG embedded-image representation is correct and adequate for DOCX. The PNG/alt-text evidence remains a probe, not production integration.
- **Resource bounds approved:** 16 diagrams/report, 512 total elements, 1 MiB HTML, 16.7 ms p95 frame work, 8 MiB incremental preview heap, and 2,000 whole-page DOM nodes are accepted as the proposed V0.13 resource bounds. The recorded measurements remain single-host feasibility evidence; implementation tests must measure and enforce the approved bounds.
- **Native desktop UAT deferred:** the Lead Developer cannot test the feature in the desktop app before it exists and will perform desktop UAT after implementation. The Sprint 078 Vite harness remains component/security-isolation evidence only, not native packaged-app acceptance. Production acceptance tests are pending implementation.
- The Lead Developer requested the specific unallocated diagram diagnostic identities and clarification of the evaluator gap. No numeric diagnostic code or exact message has yet been allocated. Overall Sprint 079 GO / NO-GO / BLOCKED disposition remains unrecorded.

## V0.13 Sprint 078 Typed-Context Probe Follow-up (2026-10-12)

- Extended only the already approved isolated probe source/artifact paths; no production parser, runtime, renderer, preview, standard-library or security behavior changed.
- Serialized and hydrated the existing interpreter context as JSON data: an imported pure-function AST, a record declaration/value, an enum-valued field, a measurement value, binding types, and dimension/unit/base-unit registries. The browser used the statically bundled existing interpreter with a nonce-protected script, CSP `connect-src 'none'`, and no report-authored code or network resources.
- The imported function computed `(distance / 1 meter) * profile.factor` for `2 kilometer` and factor `3`; `scale(distance, profile) * (1 + t) / 1000` matched host/browser at `t=0`, `0.25`, and `1` (`6`, `7.5`, `12`). Serialized context was 6,155 bytes. Full AST/value combinations and execution-budget coverage remain implementation acceptance work, not a product-scope reduction.
- An initial exploratory imported function referenced `Surface.Rough` directly in its body and the existing function call frame raised AMX1004; a second fixture omitted the `meter` import and raised AMX3008. The successful retry passed the already resolved enum value in a record field and imported `meter`. Neither existing runtime behavior was changed; preserve current semantics and track the enum-in-function edge separately.
- The Lead Developer's 14 category-level diagnostic allocations are listed in `diagnostic-matrix.md`. Actual AMX code numbers/exact messages remain unallocated; Sprint 079 readiness remains separately undecided.

## V0.13 Sprint 078 Lead Developer Diagnostic Allocation (2026-10-13)

- Assigned AMXD001–AMXD009 with the exact messages shown in `diagnostic-matrix.md`; approved reuse of AMX3002 for D-NEG-03/07 and AMX3001 for D-NEG-16. AMX3006 syntax reuse was not selected.
- AMXD009's exact template is approved as `Frame evaluation leads to invalid results. The underlying error is: <base amx error>`. At this allocation checkpoint, D-NEG-22 still needed a no-underlying-error identity; subsequent allocations resolve that case with AMXD010 and D-NEG-24 with AMXD011 (see closeout below).
- Existing AMX2005 remains the underlying error for negative `sqrt` where it is thrown; AMXD009 is the selected-frame wrapper identity. No source-range end convention or production per-frame error channel is approved by this allocation.
- Overall Sprint 079 readiness disposition remains separate and unrecorded.

## V0.13 Sprint 078 Closeout and Readiness (2026-10-13)

- **Diagnostic allocation complete:** AMXD011 is assigned to D-NEG-24 with exact message `Expression produces an infinite result`. AMXD010 remains specific to upper-bound infinity; AMXD009 wraps failures carrying an underlying AMX error. The complete fixture mapping is in `diagnostic-matrix.md`.
- **Source-location convention:** 1-based original-document line/UTF-16 columns, exclusive diagnostic ends, converted to existing zero-based half-open `EditorRange` offsets using `sourceOffset`/`sourceTokenRange` in `src/editor/sourceRanges.ts`. Formatter order and indentation are the approved conventions in `grammar-examples.md`.
- **Lead Developer disposition (2026-10-13): GO for Sprint 079 readiness; close Sprint 078 with recorded residuals.** Native desktop UAT, production acceptance, broader AST/value coverage, and production frame-error delivery remain implementation work.
- This readiness disposition does not authorize Sprint 079 execution. That sprint requires its own explicit authorization and approved file-by-file plan; no release, publication, or platform-certification claim is made.

## V0.13 Sprint 078 Closeout (2026-10-13)

- **Lead Developer disposition: GO / Sprint 078 CLOSED WITH RECORDED IMPLEMENTATION RESIDUALS; Sprint 079 readiness GO.** The user's direction to finalize Sprint 078 and move to Sprint 079 is recorded as the separate readiness disposition. It does not authorize Sprint 079 production edits; Sprint 079 needs its own execution authorization and approved file plan.
- AMXD001–AMXD011 are allocated with exact messages in `planning/sprints/0078-v13-diagram-contract-feasibility-gate/diagnostic-matrix.md`; AMX3002 is reused for type mismatch and AMX3001 for the out-of-scope time identifier. The source-range convention follows 1-based original-document `SourceLocation` and the existing half-open `EditorRange` helper.
- Native desktop UAT and production acceptance tests will occur after implementation. Broader AST/value acceptance, production frame-error delivery, native package/resource checks and release/publication remain unperformed and are not promoted to passes.

## V0.12 Sprint 077 Architect Preparation (2026-10-11)

- Sprint 077 is integrated verification and closeout only. No feature/diagnostic/editor contract changes are proposed; Sprints 072-076 and approved decisions remain authoritative.
- Sprint 076's root, VS Code, and desktop residuals remain recorded failures/partial suite outcomes for Sprint 077 comparison. Direct desktop shared-fact RPC evidence does not substitute for user-visible CodeMirror UI acceptance.
- Sprint 077 must request a separate Lead Developer closeout disposition. It does not authorize release, publication, or platform certification.

## V0.12 Sprint 077 Builder Evidence (2026-10-11)

- No language, diagnostic, formatter, production-editor, filesystem, or security-boundary decision was made or changed during Sprint 077.
- Direct desktop CodeMirror coverage is distinct from shared RPC: highlighting, a representative diagnostic, and enum completion passed, while definition navigation remained failed on retry. Treat the navigation outcome as a desktop UI residual, not as a pass inferred from symbol facts or VS Code behavior.
- Root, VS Code, and desktop RPC aggregate residuals match the named Sprint 076 failure families. They remain failures pending separate Lead Developer disposition; retries do not erase first-run outcomes.
- Builder recommendation is BLOCKED/OPEN. No V0.12 acceptance/closure, release, publication, or platform-certification decision is recorded.
- **Lead Developer disposition (2026-10-11): BLOCKED / OPEN pending follow-up.** No remediation, release, publication, or platform-certification authorization follows from this decision.
- **Superseding Lead Developer disposition (2026-10-11, 10:00 +08): ACCEPTED / CLOSED for V0.12.** The Lead Developer reports that follow-up checks work as expected and assesses V0.12 as ready for release, accepting the named VS Code, desktop RPC, and automated desktop UI residuals for sprint closeout. Sprint 077 did not perform or authorize release/publication or platform certification.

## V0.12 Sprint 076 Architect Preparation (2026-10-11)

- Sprint 076 follows the confirmed V0.12 master plan and the implemented Sprint 072-075 contracts. No language-semantic, diagnostic, or compatibility change is proposed.
- The V0.12 language specification, two runnable feature examples, README links, desktop Help, formatter integration, and both existing editor clients are in scope. Use existing shared/editor/test infrastructure; do not add a parallel service.
- Sprint 075 approved IF-I02 as AMX3021 with the exact message `Every possible path in an if expression must return a value`, reported at the closing brace of the branch with fallthrough. This supersedes the earlier preparation note that its identity was unallocated.
- Sprint 076 is not V0.12 closeout or release authorization; Sprint 077 retains the integrated acceptance gate.

## V0.12 Sprint 075 Architect Preparation (2026-10-10)

- Sprint 075 follows the V0.12 master plan and Sprint 072 `if` fixtures. Expression-block returns remain local value-producing exits; this preparation adds no new loop or function-return semantics.
- At preparation time, IF-I02's missing-return diagnostic was unallocated. Sprint 075 execution later obtained approval for AMX3021; see the execution record above.
- Sprint 075 preserves the completed Sprint 073 inheritance and Sprint 074 enum contracts; editor/formatter integration and language-specification publication remain Sprint 076 scope.

## V0.12 Sprint 075 Builder Execution (2026-10-10)

- The Lead Developer explicitly authorized Sprint 075 and approved the concrete file-by-file plan before source or test edits.
- **IF-I02 diagnostic allocation (Lead Developer, 2026-10-10):** use AMX3021 with the exact message `Every possible path in an if expression must return a value`. Report at the closing brace of the value branch containing a fallthrough path.
- Braced-expression returns provide only the current conditional expression's value. Branch declarations remain local; assignments to bindings that already exist outside the branch persist. No new loop or function-return behavior is authorized.
- Sprint 075 retains Sprint 072's legacy conditional, Boolean condition, branch compatibility, and selected-branch semantics; formatter/editor integration remains Sprint 076 scope.

## V0.12 Sprint 074 Builder Execution (2026-10-10)

- The Lead Developer explicitly authorized Sprint 074 and approved the concrete file-by-file plan before implementation.
- **Enum diagnostic allocation (Lead Developer, 2026-10-10):** EN-I01 uses AMX3015, `Enums need at least one value`; EN-I02 uses AMX3016, `Enum members names have to be unique`; EN-I03 uses AMX3017, `All enum members must have unique values`; EN-I04 uses AMX3018, `Enum members should all have the same value types, all Number or String`; EN-I05 uses AMX3019, `All members should have explicitly assigned values`; EN-I06 uses AMX3020, `Only constant values can be assigned to enum members`. The AMX3017 uniqueness diagnostic also applies to the supplemental duplicate String-value case. Primary locations remain as listed in the Sprint 072 diagnostic matrix.
- Enum values remain primitive Number or String values. Sprint 074 adds no nominal enum type, aliases, flags, mixed values, partial assignments, expression-valued members, editor/formatter integration, specification publication, or release work.

## V0.12 Sprint 074 Architect Preparation (2026-10-10)

- Sprint 074 follows the V0.12 master plan and the approved Sprint 072 enum fixtures, including the Lead Developer clarification that empty enums are invalid. This preparation adds no enum-semantic decision.
- At preparation time, enum diagnostics EN-I01–EN-I06 were unallocated. Sprint 074 execution later obtained approval for AMX3015–AMX3020; see the execution record above.
- Sprint 074 preserves the Sprint 073 record-inheritance behavior and does not authorize editor/formatter integration, publication, or release.

## V0.12 Sprint 073 Architect Preparation (2026-10-10)

- **Effective inherited-field ordering (Lead Developer, 2026-10-10):** visit parents in declaration order and each parent's effective fields in their established order; the first occurrence of a field fixes its position; a valid child override replaces the field in place; child-only fields append in child declaration order. This applies consistently anywhere the effective record field list is observed.
- Sprint 072's diagnostic matrix initially left inheritance-specific identities/messages for RI-I01, RI-I02, RI-I03, and RI-I07 unallocated; the explicit Lead Developer allocation below resolves that gate.
- **Inheritance diagnostic allocation (Lead Developer, 2026-10-10):** RI-I01 uses AMX3011 with `Parent {parentX} and Parent {parentY} have the same property: '{property_name}'`; RI-I02 uses AMX3012 with `This type declared '{property name}' which is also declared by "{parent type}", use the override keyword to declare this property.`; RI-I03 uses AMX3013 with `No inherited type includes "{property name}", override is not necessary`; RI-I07 uses AMX3014 with `The inherited type causes a circular dependency`. Placeholder values are replaced with the actual field/parent names. The approved primary and secondary locations remain those in the Sprint 072 diagnostic matrix.
- Sprint 073 follows the V0.12 master plan and Sprint 072 fixture contract. Preparation adds no subtyping or other language-semantic change.

## V0.12 Sprint 072 Lead Developer Clarification (2026-10-10)

- The Lead Developer explicitly decided that an enum with an empty body is invalid and must contain at least one member. This resolves the omission in the master plan for Sprint 072's required emptiness coverage and is recorded by fixture EN-I01; it does not change any other V0.12 contract.
- New diagnostic identities/messages for inheritance, enum validation, and braced-`if` return-path failures were not allocated by this clarification; their feature sprints must obtain approval before implementation and exact-code assertions.

## V0.12 Sprint 072 Architect Preparation (2026-10-10)

- The V0.12 master plan is the sole scope authority for Sprint 072. Its confirmed contracts are to be translated into grammar examples, diagnostics with pinned source ranges, and a traceable test-fixture map; this preparation makes no additional language-semantic decision.
- Reuse the existing source-location convention: positions are 1-based in the original document, including front matter and fence delimiters, and columns count UTF-16 code units.
- Sprint 072 is documentation/contract preparation only. It does not authorize production feature implementation, editor or language-specification changes, release, or publication.

## V0.11 Sprint 071 Builder Execution (2026-10-10)

- The user authorized Sprint 071 and approved its concrete file-by-file documentation/evidence plan before edits. Sprint 071 itself added no product feature.
- After the initial Word width failure, the user separately approved and authorized a narrow DOCX chart-sizing follow-up covering `src/renderer/reportDocx.ts`, `tests/reportDocx.test.ts`, and `desktop-app/src/bun/desktopDocxExport.test.ts`. It scales only DOCX chart extents to the existing content width; shared chart semantics and PDF/HTML/preview behavior are unchanged.
- The follow-up verifies all nine Word chart frames at 450 pt inside the 451.3 pt usable width, preserves the 2:1 ratio, and retains native chart edit/save/close/reopen behavior for five representative kinds. The pre-fix FAIL remains in evidence as historical context; the current tested layout passes.
- Documentation describes native editable DOCX charts with embedded data for representable cases and the approved no-chart/table deferrals. The temporary chart-width warning has been removed after direct post-fix Word verification.
- Direct matched-source evidence covers CLI PDF/DOCX/HTML and desktop-service PDF/DOCX/preview. Output text and chart/workbook package evidence are recorded in the Sprint 071 matrix. Acrobat opened one safe relative TXT target without bypassing trust restrictions.
- The Word desktop chart-width overflow was separately remediated and visually rechecked. Word Web null-gap visual/save/download, formal screen-reader review, desktop-PDF raster, and actual Electrobun native dialog/OS opener remain BLOCKED/NOT RUN. Builder must not reclassify these residuals as passed.
- The user explicitly authorized the separate DOCX chart-width follow-up after approving its file-by-file plan (2026-10-10). This does not change the separate Lead Developer disposition gate for Sprint 071/V0.11.
- **Lead Developer disposition (user, 2026-10-10): ACCEPTED / CLOSED; V0.11 FINISHED.** This explicitly closes Sprint 071 and accepts the milestone despite the named evidence residuals. The evidence matrix retains its actual PASS/FAIL/BLOCKED/NOT RUN statuses; no check is retroactively relabeled. This disposition does not authorize release, publication, or compatibility certification.

## V0.11 Sprint 071 Architect Preparation (2026-10-10)

- The master plan remains the scope authority. Sprint 071 adds no product feature; it owns integrated evidence, narrowly scoped reporting documentation/example corrections, and closeout.
- Each output surface is evaluated independently using the requirement-to-evidence matrix. Package/XML or browser-harness evidence does not substitute for actual PDF visual, Word application, screen-reader, or native host evidence.
- Sprint 067 PDF raster/local-viewer evidence, Sprint 069 Word Web null-gap visual/screen-reader review, and Sprint 070 native confirmation/OS opener remain named residuals until direct evidence closes them. No prior disposition promotes them to passes.
- Documentation may describe only verified features and platform behavior. Update obsolete DOCX chart claims to reflect native editable charts/embedded data and approved no-chart/table deferrals; preserve relative companion-file, safe-link, offline image, and viewer-specific caveats. Do not imply an AMX syntax/version change.
- Sprint 070 disposition does not authorize Sprint 071. Explicit Sprint 071 authorization and repository code-gate approval are required before any doc/example/test changes.
- Release, publication, platform certification, and V0.11 completion are not authorized by this preparation.

## V0.11 Sprint 070 Builder Authorization and Implementation (2026-10-10)

- The user explicitly authorized Sprint 070 and approved its concrete file-by-file implementation plan before source/test edits. The code gate covers prepared-AST HTML output, final-output-relative standalone links, private worker-to-service preview target maps, typed opaque-ID navigation, current identity/frame binding, host revalidation, trusted native confirmation, cancel behavior, and focused tests.
- **Wire protocol:** a sandboxed frame can send only `{ version: 1, type: "navigate", previewToken, targetId }` over the transferred `MessagePort`. The parent accepts a message only on the channel bound to the current iframe/token and verifies the exact field set, active user activation from the generated trusted handler, and current document/project/settings identity before RPC.
- **Identity and lifecycle:** each preview gets a cryptographically random 256-bit token; each external/local target gets a random 128-bit ID. The worker returns HTML/token/target map internally; the service stores the map bound to the preview job and source revisions. Public job/preview responses expose HTML and token, never map entries. New previews, stale identities, preview teardown, or explicit invalidation clear the private mapping.
- **Host action:** the dedicated `openPreviewTarget` RPC carries only target ID, token, and exact current document identity. The service resolves its private map, accepts only credential-free HTTP/HTTPS or contained regular local files with the Sprint 066 extension allowlist, checks canonical containment and symlink components, and revalidates local targets after approval. Native confirmation is `Utils.showMessageBox` with explicit Open and default/cancel Cancel; only approval calls `Utils.openExternal` or the existing native `Utils.openPath`. Generic raw-path RPC is not used as the preview API.
- **Standalone output:** the CLI and desktop HTML export pass source document, project root, and final validated output path to standalone rendering. Local URIs are encoded relative to the final output directory; standalone links are not replaced by preview IDs.
- Preserve `sandbox="allow-scripts"` without `allow-same-origin`, restrictive CSP, no remote images or unsupported schemes, unchanged chart/render behavior, shared narrative semantics, report order, preview lifecycle, and all output caps.
- Preview mode permits only the per-document nonce-bearing generated navigation handler, including when there are no charts; standalone output without charts remains `script-src 'none'`. Chromium verification showed the no-chart preview otherwise blocks the required handler. No other script source, connection, or resource permission is added.
- **Fixture amendment (user-approved 2026-10-10):** regenerate `examples/typed-asset-analysis.html` with the new standalone renderer after `tests/examples.test.ts:165` demonstrated the intentional heading-ID and prose-break output change. Keep the exact generated-output comparison; the isolated CLI comparison now passes. The unrelated inherited help assertion at `tests/examples.test.ts:43` remains untouched.
- **Windows Explorer follow-up (user-approved 2026-10-10):** the attached screenshot exposed a pre-existing separator mismatch: desktop file-list paths use Windows `\`, while `ProjectExplorer.vue` grouped/extracted basenames using `/` only. Normalize separators only for Explorer grouping/display; preserve the original path for click/RPC behavior. Add an opt-in Windows-style fixture and focused Playwright regression. No desktop service, file-list, or RPC semantics change.
- **User-provided Lead Developer disposition (2026-10-10): ACCEPTED WITH RECORDED RESIDUALS.** This closes Sprint 070 only. The native confirmation/OS opener evidence gap and inherited test residuals remain open; Sprint 071, V0.11 closeout, release, and publication are not authorized.

## V0.11 Sprint 070 Architect Preparation (2026-10-10)

- The V0.11 master plan remains the scope authority. Sprint 070 owns standalone HTML/desktop-preview alignment for images, visible line breaks, and safe links; no chart, PDF, or DOCX behavior change is approved.
- The opaque target-ID, active-frame/revision, host-map/revalidation, allowlist, and confirmation protocol is approved as design direction. The user selected a dedicated host navigation action that accepts only opaque target IDs, revalidates the mapped target, confirms, and then opens it. This does not authorize source edits.
- Standalone HTML local targets must be materialized relative to the validated final output directory. Desktop preview never receives raw target URLs or filesystem paths; the target map remains host-owned and current-revision-bound.
- Preserve local target allowlist `.pdf`, `.png`, `.jpg`, `.jpeg`, `.txt`, `.csv`, and `.json`, HTTP/HTTPS-only external links, sanitized offline PNG/JPEG images, and `sandbox="allow-scripts"` without `allow-same-origin`.
- The exact wire schema, target-map lifecycle, and confirmation UI/action must be stated in the Builder's concrete file-by-file plan and approved before implementation. Sprint 069's Word Web null-gap visual and screen-reader residuals and inherited test failures remain unchanged.
- Sprint 069 disposition does not authorize Sprint 070. Explicit Lead Developer authorization and repository code-gate approval are required before source/test edits.

## V0.11 Sprint 069 Architect Preparation (2026-10-10)

- The V0.11 master plan remains the scope authority. Sprint 069 owns native DOCX chart adaptation for the existing four chart kinds using embedded workbooks and the shared `ChartViewModel`; no changes to shared chart semantics or PDF/HTML charts are approved.
- Preserve kind/orientation, series/grouping/order, axes and units, values, labels, DateTime meaning, duplicates, null gaps, and truthful empty/all-null behavior. Preserve a complete accessible table alternative and all source rows.
- Sprint 065's categorical numeric-line mapping and >2-axis feasibility limitation are not used as silent semantic substitutions; their narrow user-approved representation/deferral decisions are listed below. Mixed-group scatter charts with an empty series use the specifically approved whole-chart deferral below.
- Embedded data must remain local and editable; external workbooks, macros, remote resources, semantic coercion, fabricated points, and static image fallback are prohibited.
- Sprint 068 is ACCEPTED / CLOSED WITH RECORDED RESIDUALS but did not authorize Sprint 069. Explicit Sprint 069 authorization and code-gate approval are required before source/test edits.
- **Numeric-x line scope amendment (user-selected 2026-10-10):** for OpenAMX `line` charts with numeric X only, permit a native XY scatter chart with straight-line connections as the Word OOXML representation, preserving continuous X coordinates, source order, duplicates, and line appearance. This does not change the shared OpenAMX model or authorize category substitution, static-image fallback, or changes to other line charts. Synthetic Word desktop and Word Web checks preserved the numeric coordinates; the Web-saved/downloaded document retained its native chart and embedded workbook when reopened in desktop Word. Sprint 069 implementation authorization and file-by-file code-plan approval are still required. See [Sprint 069 Builder evidence](sprints/0069-v11-native-word-charts/builder-evidence.md).
- **Multi-axis feasibility direction (user-selected 2026-10-10):** a bounded disposable OOXML probe for more than two independent axes was authorized. The tested three-axis package was ZIP-CRC-valid and XML-well-formed, but Word desktop refused to open it; a second chart-group variant also failed. This does not establish that every native OOXML design is impossible and does not authorize merging or relabeling units.
- **Multi-axis scope amendment (user-selected 2026-10-10):** when the selected native representation cannot preserve a chart's independent measurement axes, do not emit a chart; show a clear unsupported-axis notice and the complete table instead. This includes charts requiring more than two independent axes and numeric-X line charts whose XY scatter representation cannot retain distinct Y-axis units. Never merge or relabel units. This amendment does not authorize Sprint 069 implementation; the code gate remains separate.
- **Zero-plottable-data policy (user-selected 2026-10-10):** for every chart kind with zero plottable points (empty input, all-null series, or no finite scatter coordinates), DOCX emits no chart object and instead displays a clear “no plottable data” notice followed by the complete table. Never fabricate points. This is a narrow DOCX policy and does not alter shared model, PDF, HTML, or preview chart behavior. Sprint 069 code-gate approval remains separate.
- **Initial mixed-group scatter blocker (user-selected 2026-10-10; superseded below):** for a scatter chart with plottable points in at least one group and a different group whose coordinates are all null, preserve every group and keep Sprint 069 blocked until a native representation can retain the empty group. Do not omit only that series/group, or suppress the whole chart under the zero-point policy. The installed `ChartRun` rejects the empty series (`Series "Group A (all coordinates null)" has no points`); no workaround or implementation was authorized at that point.
- **Mixed-group scatter scope amendment (user-selected 2026-10-10):** when a scatter chart has a null-only group alongside one or more plottable groups, DOCX emits no chart object; it shows a clear unsupported-scatter-group notice and the complete table, including every group's rows. Do not omit only the empty group, fabricate points, or change shared/PDF/HTML semantics. This decision resolves the semantic stop gate but does not authorize implementation.
- **Numeric-X line no-coordinate series scope amendment (user-selected 2026-10-10):** when a multi-series numeric-X OpenAMX line has at least one plottable series and another series with no plottable XY pairs (all-null Y or values paired only with null X), omit only the unplottable series from the native XY chart; retain all rows and series headings in the complete table and disclose the omission in the chart description. If the whole chart has zero plotted coordinates, use the approved no-chart notice/table policy. This exception applies only to numeric-X OpenAMX lines and does not change shared, PDF, or HTML semantics.
- **Implementation authorization and code gate (Lead Developer, 2026-10-10):** the Lead Developer approved the concrete file-by-file plan for `src/renderer/reportDocx.ts`, `tests/reportDocx.test.ts`, `tests/reportPresentation.test.ts` (DOCX assertions only), `desktop-app/src/bun/desktopDocxExport.test.ts`, and the Sprint 069 planning ledgers/evidence, then explicitly authorized implementation before source/test edits. No shared chart-model, AMX, PDF/HTML behavior, production desktop worker, dependency, cap, or supplied-example changes are authorized.
- **Numeric-X null-gap editable representation (Lead Developer, 2026-10-10):** accept representing one logical numeric-X line split by null rows as multiple physical native XY series in Word's ChartData workbook. Continuation series use explicit names and separate X/Y columns; the chart retains the intended disconnected path and source order, and the accessible table retains every original row. This is a DOCX encoding decision only and does not change shared chart semantics.
- **Sprint 069 disposition (Lead Developer, 2026-10-10): ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** The evidence and implementation are accepted. Residuals remain for a direct Word Web visual capture of the numeric-X null-gap encoding and a formal screen-reader review; the root editor/help tests and desktop RPC sandbox-count test retain their inherited failures. This closes Sprint 069 only and does not authorize Sprint 071, V0.11 completion, release, or publication.

## V0.11 Sprint 068 Architect Preparation (2026-10-09)

- The V0.11 master plan remains the scope authority. Sprint 068 owns native DOCX narrative integration only; native charts remain Sprint 069, PDF remains Sprint 067, and HTML/preview remains Sprint 070.
- DOCX local links must be materialized relative to the final validated `.docx` destination using the shared model's validated source-relative target. The CLI and desktop worker must use the final path, never an atomic temporary path; desktop context comes from the host-validated request.
- Preserve the Sprint 066 local-link allowlist and sanitized image model. Do not copy companions, emit absolute paths, or convert local links to remote schemes. Record the known Word for the Web relative-link rewrite without treating it as successful support.
- Preserve the existing chart image/table adapter, emissions, source visibility, metadata/footer, report order, and atomic writer. No chart semantic decision or new author behavior is made in this preparation.
- Sprint 067's known suite failures and missing visual/viewer evidence remain residuals. This preparation does not authorize their repair or imply downstream implementation approval.
- Sprint 067 disposition did not authorize Sprint 068. Explicit Lead Developer authorization and the repository code-gate approval are required before source/test edits.

## V0.11 Sprint 068 Builder Decisions (2026-10-10)

- **Authorization and code gate:** the user explicitly authorized Sprint 068 and approved the concrete file-by-file code plan before any source/test edits. The separate Lead Developer disposition was recorded as **ACCEPTED / CLOSED WITH RECORDED RESIDUALS (2026-10-10)**.
- DOCX consumes only the prepared Sprint 066 narrative AST. Native Word bookmarks use safe, deterministic unique names while internal links retain the shared target IDs. Ordered/unordered lists use Word numbering, Markdown tables use editable cells with repeating header rows and 100% page width, and narrative images use only sanitized shared-model bytes and `fitNarrativeImage`.
- CLI supplies `destination.path` from `prepareDocxDestination`; desktop supplies `job.destination` only after host-side destination validation. The DOCX worker accepts that absolute final path only for DOCX jobs. Existing conflict/overwrite checks, caps, and atomic commits remain unchanged.
- Local hyperlink targets are encoded relative to the validated final DOCX directory from the prepared document-relative path. The `.pdf`, `.png`, `.jpg`, `.jpeg`, `.txt`, `.csv`, and `.json` allowlist is unchanged; no companion copy, absolute path, `file:` URL, HTTP conversion, or atomic temporary path is introduced.
- Package tests and Word application observations are separate evidence. Word desktop saved/reopened the generated output; Word for the Web showed a relative `sprint068-companion.txt` relationship as `https://sprint068-companion.txt`. The target was not clicked. Do not claim web local-link support; obtain Lead Developer disposition before resolving that residual.
- The existing chart adapter/meaning, report metadata/footer/order, source visibility, emitted values, null/measurement semantics, shared model, preparation, PDF, HTML/preview, dependencies, fonts, caps, and supplied baseline are unchanged.
- Sprint 067's two root failures and desktop contract-test failure remain unchanged residuals. Sprint 068 is ACCEPTED / CLOSED WITH RECORDED RESIDUALS; this does not authorize Sprints 069-071.

## V0.11 Sprint 067 Architect Preparation (2026-10-09)

- The V0.11 master plan remains the scope authority. Sprint 067 owns PDF integration of the Sprint 066 shared narrative model; DOCX, HTML/preview, and native chart work remain assigned to Sprints 068, 070, and 069.
- PDF local-link annotations must be materialized relative to the final validated PDF destination, not the source document base or an atomic temporary path. The desktop path must carry only host-validated destination context into PDF serialization.
- Preserve the shared model's link/image validation, current chart and emission semantics, report identity/order, and atomic destination handling. No new product behavior or viewer-policy exception is approved here.
- This preparation is not implementation authorization. Sprint 066's accepted closeout did not grant downstream authority; separate Sprint 067 authorization and the repository code gate are required before source/test edits.

## V0.11 Sprint 067 Builder Decisions and Disposition (2026-10-09)

- **Lead Developer authorization and code-gate approval:** explicitly received before source/test edits for the file-by-file plan recorded in the Builder handoff conversation.
- **Lead Developer disposition (2026-10-09): ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** Acceptance closes Sprint 067 only; authorization of Sprints 068-071 remains separate.
- PDF now consumes only the prepared narrative AST. Source-document context resolves its already-validated relative local targets; the validated final destination determines the serialized relative URI. Absolute paths and atomic temporary paths are not serialized, and companion files are not copied.
- CLI uses `preparePdfDestination(...).path`; the desktop worker receives only the destination already validated by the host service. Existing overwrite snapshots, commit checks, and atomic output writers remain unchanged.
- Images are embedded only from the shared model's sanitized data URI. `pdfmake` URL access remains disabled and local file access remains font-root-only. No remote resources are fetched.
- The desktop and root suite failures documented in Sprint 067 evidence are outside this sprint's touched files; they are retained as residuals, not waived or fixed here. PDF.js `unsafeUrl` observations are annotation evidence, not viewer-open evidence.
- No changes to the shared model, DOCX, HTML/preview, chart semantics/rendering, emissions, output caps, dependencies, lockfiles, fonts, or supplied PDF are approved or implied.

## V0.11 Sprint 065 Architect Preparation (2026-10-09)

- The V0.11 master plan is the scope authority. Sprint 065 was a no-dependency contract/feasibility gate. **Lead Developer disposition (2026-10-09): COMPLETE / APPROVED WITH RECORDED RESIDUALS; Sprint 066 is authorized** for its assigned shared Markdown/assets/link model.
- Preserve all existing language/evaluation, report identity/order, interpolation, show-time snapshot, measurement, emitted-table, working PDF, and atomic export behavior. No production code, dependency/lockfile, cap, iframe, or UX changes are authorized during Sprint 065.
- Required outcomes include destination-neutral Markdown behavior; visible authored prose newlines and whitespace-preserving code; inert raw HTML; stable headings; canonical local image containment; final-output-relative file links; and faithful editable native Word charts for all four existing chart kinds.
- Word desktop editing/save/reopen and Word web save/download preservation are application-level gates. OOXML/API success is not a substitute. If actual application access is unavailable, the gate remains blocked rather than passing by inference.
- A required chart case that cannot be represented faithfully as an editable native chart requires an explicit Lead Developer product decision. No coercion, axis-semantic change, chart-kind substitution, or static-image fallback is approved.
- The desktop preview protocol remains a proposal: click-only opaque target IDs, active frame/revision binding, host mapping/revalidation, allowlists and confirmation, retaining opaque-origin isolation and denying raw URLs/paths and privileged access. No protocol implementation or permission change is authorized yet.
- Builder proposals are not approved product decisions except where explicitly accepted in the disposition below. Sprint 066 authorization does not imply V0.11 acceptance, release readiness, or publication.

## V0.11 Sprint 065 Lead Developer Disposition (2026-10-09)
- No release, publication, platform certification, or V0.11 completion is implied.

## V0.11 Sprint 066 Architect Preparation (2026-10-09)

- Sprint 065 is COMPLETE / APPROVED WITH RECORDED RESIDUALS; Sprint 066 is explicitly authorized for the shared Markdown/assets/link model only.
- Run Sprint 066 on the Windows development host with Word desktop and web available. Record exact OS/app versions and viewer prompts. Local-link trust restrictions must be observed, not bypassed.
- The Lead Developer accepts 4 MiB source and 4 MiB sanitized-output image bounds per image. The 4,000,000-pixel image bound is unresolved; do not decode/embed image data until it is explicitly confirmed. Do not alter aggregate worker caps.
- Implement shared narrative and source-relative validated target models without wiring destination renderers. Keep final-output-relative URI materialization for Sprints 067/068/070. Do not copy linked companion files.
- Sprint 069 remains gated on Word evidence and a specific decision if native charts cannot preserve existing cross-surface meaning. Sprint 066 approval does not authorize chart coercion or a static-image fallback.
- The preview navigation protocol is approved as Sprint 070 design direction only. No Sprint 066 RPC, preview behavior, or iframe permission change is approved.

- `docx@9.8.1` `ChartRun` probes emitted native bar, column, line, and scatter parts with embedded workbooks. This package result is not Word desktop compatibility evidence.
- A required numeric `line` with x values `10, 30, 30, 11` emitted a category axis and Word web displayed equally spaced points. The accepted continuous numeric meaning is not preserved. Do not authorize implementation by silently treating numeric x as categories, sorting/reordering, changing chart kind, or using a static image. Lead Developer must decide scope/architecture before Sprint 066.
- The chart API provides primary/secondary value-axis assignment only; faithful mapping beyond two independent value axes is not established. `ChartRun` rejects empty scatter series and null-coordinate points; the tested separate source table retained a null point omitted from the plot. All-null line data serialized without fabricated values. Disposition is requested for these cases.
- Word web was authenticated and directly used to display, autosave, and download the generated pilot. Its downloaded package retained chart parts/workbooks. Its formal release/channel was not exposed by the UI; the observed client resource path contained `1.0.2610.6002`. No Microsoft Word desktop app was installed. LibreOffice was not substituted. Desktop edit/save/close/reopen and desktop confirmation of the web download remain blocked.
- Provisional image bounds are 4 MiB source, 4,000,000 decoded pixels, and 4 MiB sanitized output per image. A 4 MP high-entropy JPEG measured 11,677,897 bytes, so the source-byte proposal rejects some valid large photographs; approve/revise this tradeoff. Existing worker caps remain unchanged.
- Relative PDF/DOCX URIs survived atomic output creation and copying into a second bundle with companions. Chromium's actual local PDF viewer returned `Forbidden. File does not reside within a trusted folder.` This viewer restriction was not bypassed; Word local-link behavior is untested. Output-relative worker context and final-dir URI construction require an implementation design decision.
- Preview navigation remains a proposal only. Current `allow-scripts` without `allow-same-origin` is unchanged. Exact target allowlist, confirmation, frame/revision proof, and approved native external-open action require review; no preview/RPC code was changed.
- Word chart outputs must preserve existing OpenAMX semantics and match HTML/PDF meaning. If native Word behavior cannot do so for numeric axes, multiple units/axes, nulls, or empty data, the Builder must stop and request a specific decision. The Sprint 065 numeric category-axis result is not accepted as a semantic change; verify again on Windows before Sprint 069 implementation.
- Sprint 066 must run on a Windows host where the Builder has Word desktop and Word web access. Record exact app/channel/OS, reviewer, date, actions and prompts. Word desktop chart edit/save/reopen and desktop confirmation of the web download remain residual evidence, not passed in Sprint 065.
- The 4 MiB source-image and 4 MiB sanitized-output bounds are accepted; the proposed 4,000,000 decoded-pixel limit is not explicitly resolved and must be confirmed before implementation relies on it. Existing worker caps remain unchanged.
- Reassess local-file viewer restrictions on Windows. Do not bypass prompts or trust restrictions. Preserve source-relative resolution and final-output-relative export links, with no absolute path leakage or companion copying.
- The opaque target-ID, active-frame/revision, host revalidation, allowlist and confirmation protocol is approved as design direction for Sprint 070. No RPC, preview, or iframe permission change is approved for Sprint 066.
- No release, publication, platform certification, or V0.11 completion is implied.

## V0.11 Sprint 066 Builder Decisions (2026-10-09)

- The user selected the 4,000,000 decoded-pixel per-image limit and the proposed local-file hyperlink allowlist: `.pdf`, `.png`, `.jpg`, `.jpeg`, `.txt`, `.csv`, and `.json`. The Lead Developer subsequently accepted and closed Sprint 066 on 2026-10-09 with these implementation choices recorded. The previously accepted 4 MiB input and sanitized-output bounds remain in force; aggregate worker caps are unchanged.
- Heading IDs use visible heading text after text-only interpolation and inline formatting flattening; normalize with Unicode NFKD, remove combining marks, lowercase, replace runs of non-letter/digit characters with `-`, and trim hyphens. Empty headings use `section`; duplicate IDs receive `-2`, `-3`, and the next unused suffix. Only generated IDs are valid internal targets; unresolved fragments become non-links.
- The shared model recognizes Markdown with GFM tables and visible soft/hard line breaks. It normalizes CRLF to LF in the model, preserves fenced and inline code whitespace, treats raw HTML as literal text, and recognizes only a standalone exact `<!-- page-break -->` block outside code.
- Interpolation values are tokenized through opaque markers and restored only into text and alt-text nodes after Markdown lexing. Code and link/image destinations retain their authored interpolation syntax; values are never recursively parsed as Markdown or HTML. Legacy `PreparedReportItem.text` remains available unchanged to current destination consumers.
- Source-relative local targets are canonicalized and contained for validation; the serializable model keeps only a relative path and a `document-directory` base marker. Final-output-relative URI generation remains destination work; invalid or disallowed links are non-links with a structured preparation diagnostic.
- Narrative PNG/JPEG inputs are limited to 4 MiB and 4,000,000 decoded pixels; re-encoded output is limited to 4 MiB. JPEG assets are re-encoded at quality 90, metadata is stripped, and output dimensions account for EXIF rotation. No renderer embeds these assets in Sprint 066.
- Word desktop evidence covers only a disposable relative-TXT probe. Word for the Web did not expose a formal app build/channel, and its probe hyperlink resolved to `https://./sprint066-companion.txt`; it was not clicked. Do not generalize these observations to other target types or destinations.
- **Lead Developer disposition (2026-10-09): ACCEPTED / CLOSED.** Sprint 066 is closed. This decision does not imply V0.11 completion, release, publication, or authorization beyond the master-plan dependencies.

## V0.10 Final Implementation Disposition (2026-10-08)

- **ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** The Lead Developer accepts the V0.10 implementation and closes its implementation work.
- Sprint 064's SSIM miss, unmeasured 2 CSS px bounds, data-editor polling timeouts, and platform/accessibility limits remain recorded residuals. The acceptance does not change their pass/fail/unmeasured status.
- No release readiness, publication, or broader platform/accessibility certification is authorized or implied.

## V0.10 Sprint 064 Lead Developer Disposition (2026-10-08)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer accepts the Sprint 064 closeout and confirms testing of the new features.
- Accept the cross-surface SSIM miss and unmeasured 2 CSS px chart bounds as named Sprint residuals, without changing or waiving the target. Preserve the parallel and isolated desktop data-editor poll timeouts as unpassed.
- At the Sprint 064 disposition point, final V0.10 status remained separate. It is now resolved by the final implementation disposition above; release readiness and publication remain unapproved.

## V0.10 Sprint 064 Builder Evidence (2026-10-08)

- Preserve Sprint 064's matched-crop record-bar SSIM result (0.244895) as **below** the proposed >=0.97 target. The plot/label <=2 CSS px bounds were not measured. Do not waive or redefine either target; Lead Developer must disposition the evidence or approve an alternative measure.
- Preserve the parallel root full-suite result (400 passed, 2 Windows-only skips, 1 desktop data-editor polling timeout at 543.40 ms), the serial root result (401 passed, 2 skips, 0 failed), and isolated data-editor timeouts at 539.47 ms and 534.01 ms as separate runs. No data-editor change is authorized or made.
- The Linux x64 stable archive worker/resources and one mapped native Linux window were directly checked. These results do not imply native installer acceptance on other systems, cross-platform/browser support, or formal accessibility certification.
- Builder evidence is submitted; final V0.10 acceptance remains a separate Lead Developer decision. No release, publication, or self-acceptance.

## V0.10 Sprint 064 Architect Preparation (2026-10-08)

- Sprint 062 and Sprint 063 satisfy Sprint 064's dependencies with separate **COMPLETE / APPROVED WITH RECORDED RESIDUALS** dispositions. Sprint 064 owns integrated acceptance and closeout only; it adds no product feature scope.
- Preserve Sprint 063's desktop data-editor polling timeout as unpassed (parallel full suite: two timeouts; serial: one timeout at 532 ms versus a 500 ms poll). Do not alter unrelated data-editor code to force a pass absent a reproduced V0.10 defect and explicit direction.
- Reconcile every chart result across the shared Sprint 061 model, Sprint 062 HTML/desktop path, and Sprint 063 static PDF path. Measure visual parity against the approved proposal (SSIM >= 0.97; plot/label bounds within 2 CSS px where meaningful), or submit an evidence-backed alternative for approval.
- Retain the no-network HTML security result at its tested Chromium/Linux scope; verify the actual zero-request behavior in integrated output. Retain exact limits for native app launch, other hosts/browsers, formal accessibility, larger end-to-end data, and release/publication.
- Update only current reporting docs, representative existing examples/output, and bundled Help to accurately describe verified behavior. Historical specs and DOCX behavior remain unchanged unless a specific approved correction is required.
- Final V0.10 acceptance is a separate Lead Developer disposition after Builder evidence. Neither Sprint 064 completion nor prior sprint approvals imply V0.10 acceptance or publication authorization.

## V0.10 Sprint 063 Lead Developer Disposition (2026-10-08)

- Production PDF rendering consumes only Sprint 061 `createChartViewModel(emission, report.identity)` and exact root ECharts `6.1.0`. The PDF destination option is a non-mutating shallow derivation retaining formatter callbacks; only static tooltip/title/axis presentation is adjusted. Full shared table rows/headings remain searchable. Each SSR chart instance is disposed in `finally`.
- Empirical production output uses the Sprint 060 tested subset plus `<g>`. The `<g>` output was serialized by pdfmake `0.3.11` and visually inspected in actual CLI PDF rasters; no gradients, filters, patterns, or images appeared. The runtime rejects element tags outside the measured accepted set. Generated IDs remain variable; semantic and raster comparison is used instead of byte equality or regex normalization.
- A valid-render fault seam proves surfaced failure before atomic write, preserving an existing file with no temp residue. No public diagnostic code was added. Chart captions/descriptions/graphics are a chart-only unbreakable stack; actual report-width measurement exposed and corrected clipped unit axis names and empty-state axes. These do not alter chart data/meaning.
- DOCX and Sprint 062 source remain unchanged. Focused root/worker tests, desktop RPC, root build, desktop typecheck, actual PDF raster/font checks, and exact unpassed full-suite timing residuals are recorded in Sprint 063 Builder evidence.
- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer accepted Sprint 063 and closed the sprint. Preserve the desktop data-editor polling timeout as unpassed. This disposition does not claim native desktop launch, platform certification, Sprint 064 integrated acceptance, V0.10 completion, release readiness, or publication.

## V0.10 Sprint 063 Architect Preparation (2026-10-08)

- Sprint 063 depends on Sprint 061 only and may proceed independently of Sprint 062 per the master plan. Both Sprint 061 and Sprint 062 are **COMPLETE / APPROVED WITH RECORDED RESIDUALS** by separate Lead Developer dispositions.
- Use the approved exact root `echarts@6.1.0` and `createChartViewModel` as the sole PDF chart meaning/theme/data source. Static Bun SSR SVG replaces only the custom chart graphic path in `reportPdf.ts`; existing pdfmake structure and CLI/worker destinations remain.
- Preserve full searchable captured table data, report order/identity/page breaks, existing A4/page-flow constraints, Roboto/local-only resource policy, and atomic destination handling. PDF is static and never consumes HTML legend/zoom state.
- Sprint 060 directly proved only a named ECharts SVG subset in pdfmake `0.3.11`. Inspect actual production SSR output and rasterized PDFs; do not infer appearance from successful serialization. SVG generated IDs cause raw byte variation; prefer semantic/raster stability evidence and avoid ad-hoc XML rewriting.
- Keep Sprint 062 HTML/desktop/security implementation and DOCX renderer unchanged. Native desktop launch, other platforms, formal accessibility, cross-surface tolerance, larger end-to-end data limits, and valid chart-render failure injection remain separate residuals unless directly tested in scope.

## V0.10 Sprint 062 Lead Developer Disposition (2026-10-08)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer accepts the Sprint 062 Builder evidence and closes the sprint.
- Accept the verified sanitizer/navigation containment and `allow-scripts`-only opaque preview gate, shared-model interactive HTML, offline standalone output, tested chart interactions/print/lifecycle, root and desktop regressions, and available Linux packaged-worker/resource evidence as recorded.
- Retain exact unverified boundaries: native Electrobun window/install/launch and non-Linux platforms; browser engines other than Chromium; formal accessibility audit; cross-surface visual tolerance; >5,000-point end-to-end bounds; valid chart-render failure injection. Sprint 060's generated SVG ID variability remains relevant to static output.
- This disposition does not close Sprint 063 PDF chart integration or Sprint 064 integrated acceptance and does not imply V0.10 completion, release readiness, platform certification, or publication. DOCX remains unchanged.

## V0.10 Sprint 062 Architect Preparation (2026-10-07)

- Sprint 061 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS**. Consume its exact `echarts@6.1.0` root dependency, pure `createChartViewModel` API, immutable captured measurement descriptors, complete ordered table data, tooltip/accessibility inputs, and shared theme. Do not duplicate the model or re-normalize units.
- Sprint 062 owns only interactive HTML/desktop preview integration. CLI HTML, desktop preview and desktop HTML export use the shared rendering path; static PDF remains Sprint 063 and DOCX remains unchanged.
- The Sprint 060 link/meta-refresh escape is a failed security gate. Report-authored content needs an allow-list policy and zero attempted external navigations/requests. A blocked response/DNS error, CSP `navigate-to`, or opaque origin alone does not prove containment.
- Keep both preview sandbox attributes empty until hostile-content tests pass. Then permit only `allow-scripts`; never combine with `allow-same-origin` or grant navigation, forms, popups, downloads, or bridge/application privileges.
- Preserve Sprint 061 chart semantics and all named Sprint 060 residual statuses, including unavailable actual Electrobun packaging, generated SVG ID variance, unmeasured visual tolerance/large-data behavior, untested input methods, and render-failure diagnostics. No cap increase or architecture substitution is authorized.

## V0.10 Sprint 062 Builder Decisions (2026-10-08)

- Use exact root `sanitize-html@2.17.0` (MIT; notice at `node_modules/sanitize-html/LICENSE`) with one explicit Markdown allow-list shared by direct and prepared HTML rendering. Preserve visible link text as inert spans; no authored URL/resource attributes or styles survive. This is implementation evidence, not a request to expand authoring capabilities.
- Serialize only JSON chart option data and approved Sprint 061 metadata. Record known formatter paths and reattach fixed trusted tooltip/category/UTC callbacks from bootstrap. Reject unexpected functions and non-finite numeric values. ECharts browser runtime is embedded from exact root `echarts@6.1.0`; no `unsafe-eval` CSP permission.
- Use nonce-only runtime/script/style policy, with a dedicated `style-src-attr 'unsafe-inline'` directive for trusted ECharts-generated style attributes. Keep default/network/frame/form/object/base/worker/media restrictions. Text-only HTML uses deterministic `script-src 'none'; style-src 'none'` because it has no runtime.
- The no-navigation gate passed in local-file standalone output, actual sandbox-empty app preview, and a real test-only opaque `allow-scripts` frame before changing preview permission. Therefore both declared `App.vue` iframe sites now use exactly `allow-scripts`, retaining opaque origins and granting no other sandbox capability.
- Browser interactions are destination presentation only. Full table rows remain independent of legend/zoom state. Chart resize uses ResizeObserver; removal/pagehide disconnects observers and disposes instances. Print hides transient controls and keeps the chart plot and complete table.
- Sprint 062 Builder evidence reports exact Linux package worker/resource preview success, but does not claim native Electrobun application launch or other platform results. The separate disposition request is in `planning/sprints/0062-v10-offline-interactive-html-desktop-preview/builder-evidence.md`; Sprint 063 PDF and Sprint 064 integrated acceptance remain distinct.

## V0.10 Sprint 061 Builder Finding (2026-10-07)

- The approved requirement to preserve normalized measurement values and dimensional metadata cannot currently be met by a downstream-only adapter: `normalizeChartMeasurements` turns each measurement into a number and writes only `unit.text` into headings; `ChartViewEmission` exposes only those values/headings, not unit identity or dimension vectors.
- Before authorization, do not infer dimensional metadata from heading strings or change runtime/evaluator semantics without direction. The 2026-10-07 Lead Developer authorization below resolves the additive metadata boundary only; other AMX/runtime semantics remain unchanged.
- Sprint 060 remains COMPLETE / APPROVED WITH RECORDED RESIDUALS. Its residual evidence is unchanged.
- **Lead Developer authorization (2026-10-07):** add a narrowly scoped immutable unit/dimension metadata field to captured chart emissions; Sprint 061 may edit the runtime snapshot boundary and add focused tests. The field records the already-chosen display unit and does not redo normalization.
- Builder implementation captures the selected unit text, scale, factors, and dimension vector for normalized chart series and scatter x/y fields, while retaining existing normalized data and line-x snapshot values. The shared adapter remains downstream and is not wired into HTML/PDF/desktop.
- Verification: focused chart/model + renderer/PDF/presentation/measurement regressions pass (52 tests); root build passes; final root suite passes (397 tests, 2 existing Windows-only skips). Exact commands, dependency graph, notice inventory, and residuals are recorded in Sprint 061 evidence.
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED WITH RECORDED RESIDUALS.** Sprint 061 is accepted as completed and closed. Sprint 060's residual statuses and Sprint 062/063 ownership remain unchanged.

## V0.10 Sprint 061 Architect Preparation (2026-10-07)

- Sprint 060 is **COMPLETE / APPROVED WITH RECORDED RESIDUALS**; Sprint 061 is explicitly authorized. Implement the approved ECharts `6.1.0` exact root dependency baseline and shared model contract; no duplicate desktop-only dependency.
- The adapter consumes immutable captured `ChartViewEmission` data downstream of existing evaluation/normalization. Preserve source order, duplicates, null semantics, measurement unit/dimension metadata, complete table data, and report snapshot behavior. Do not change AMX/runtime semantics.
- Apply Sprint 060's approved chart behavior: horizontal first-row-top bars, vertical columns, source-order numeric/DateTime lines with UTC ISO presentation and null gaps, distinct named axes for independently normalized units, and first-seen scatter groups with null-coordinate points omitted only from plot data.
- Establish a deterministic theme using the existing renderer palette and restrained resolved report accent. Keep the complete data table independent of ECharts interaction state and provide truthful accessibility metadata rather than library-generated null/DateTime ARIA.
- Keep production HTML/PDF/desktop integration in Sprints 062/063. The Sprint 060 external-link/meta-refresh navigation finding is still failed; do not enable iframe scripts or treat CSP/opaque-origin evidence as a fix.
- Actual Electrobun packaging, SVG generated-ID byte stability, cross-surface visual tolerance, greater-than-5,000-point envelope, pointer/keyboard/touch interaction, and public chart failure diagnostics remain evidence residuals. Sprint 061 does not claim or silently close them.

## V0.10 Sprint 060 Lead Developer Disposition (2026-10-07)

- **COMPLETE / APPROVED WITH RECORDED RESIDUALS.** The Lead Developer approved all contract and architecture proposals in the Sprint 060 blueprint and authorized Sprint 061. The exact ECharts `6.1.0` candidate and proposed shared root dependency placement are approved as the implementation baseline; this does not claim that application integration or packaged-resource verification has occurred.
- The navigation escape, inaccurate default ARIA for null/DateTime, unavailable actual Electrobun package run, generated SVG ID churn, unmeasured cross-surface visual tolerance, 5,000-point-only performance envelope, untested pointer/keyboard/touch cases, and unavailable public chart-render failure injection remain named residuals with their original evidence statuses.
- Sprint 061 may implement the shared model/theme within the approved scope. Do not enable production iframe scripts or claim the no-network gate closed until the untrusted-navigation path is remediated and adversarially verified in its owning sprint. Residuals do not become passes by disposition.
- Sprint 061 is authorized but has not started. Sprint 060 approval is not V0.10 implementation completion, release readiness, native/platform certification, or a legal conclusion about distribution notices.

## V0.10 Sprint 060 Builder Findings (2026-10-07)

- Direct isolated evidence is recorded in `planning/sprints/0060-v10-echarts-rendering-contract-technical-gate/builder-evidence.md`; proposals and per-case status are in the Sprint 060 `blueprint.md`. These are Builder findings, not accepted product decisions.
- Candidate `echarts@6.1.0` passed isolated Bun 1.4.2 SVG SSR, Chromium 152.0.7977.82 local-file rendering, and pdfmake 0.3.11 serialization plus visual PDF inspection for the tested subset. Raw SSR SVG bytes differ across runs due to generated zrender IDs; normalized structure was stable.
- The opaque sandbox denied parent reads and bridge visibility, and nonce CSP blocked inline event handlers. External link and meta-refresh navigation still escaped to the network; no-unapproved-network is **not satisfied**. ECharts built-in accessible summaries used `NaN` for null and epoch milliseconds for DateTime.
- A temporary Bun worker bundle resolved ECharts, but no actual Electrobun app package/native runtime was tested. The subsequent Lead Developer disposition approves the candidate implementation baseline but does not upgrade this unavailable check or approve limit changes.
- Historical Builder closeout recommendation was to keep Sprint 061 blocked. It was superseded by the separate Lead Developer disposition above.

## V0.10 Sprint 060 Architect Preparation (2026-10-07)

- Sprint 060 consumes the scope and recommended shared-adapter direction in `planning/plan-openamxV10MasterSprintPlan.md`; it may specify implementation-facing contracts but may not redefine AMX chart/data semantics or broaden product scope.
- Treat the ECharts version, package placement, browser bootstrap, security configuration, option/data model details, visual tolerances, limits, and PDF/desktop compatibility as gate questions until supported by direct evidence and explicit Lead Developer disposition.
- The proposed shared chart model must preserve captured emission order, existing normalization/dimensional metadata, null semantics, immutable snapshots, and report pipeline behavior. Interactive browser state must not alter static exports or captured AMX data.
- Feasibility experiments are isolated and disposable. No production renderer changes, iframe permission changes, or runtime dependency changes are authorized. If SVG/pdfmake or packaged desktop resolution fails, report alternatives and request approval before changing architecture.
- Sprint 061 is gated on explicit approval of Sprint 060's contract and architecture; Builder completion or a passing subset of probes does not close the gate.

## V0.9 Sprint 059 Builder Findings (2026-10-07)

- Add `vscode-textmate` and `vscode-oniguruma` as extension-only development dependencies because no compatible tokenizer was available in the workspace. The actual grammar now has tokenizer-backed scope coverage; the dependencies are not in production/runtime dependencies.
- Real tokenization revealed that an unterminated interpolated string in an executable AMX fence absorbed subsequent Markdown, causing `let` inside a later inert fence to receive `keyword.control.amx`. Following the user's direction to fix it, AMX double/single string, interpolation, and nested expression-brace rules now recover at end-of-line, consistent with single-line strings. The exact `}}` narrative interpolation delimiter is preserved. Actual tokenization and the full 22-test Linux Extension Development Host suite pass; no parser/runtime semantics changed.
- The single bounded Hutch `typecheck` wrapper attempt stalled at `hutch electrobun prepare` for 510 seconds and was stopped by TERM (exit 124). Direct Vue/Vite/worker/resource checks passed independently. `build:web` wrapper remains not run; no direct command upgrades a wrapper result.
- Full evidence and preserved Sprint 053/054/057 Windows residuals are in [Sprint 059 Builder evidence](sprints/0059-v09-final-acceptance-verification-closeout/builder-evidence.md). Final V0.9 disposition remains an explicit Lead Developer decision.

## V0.9 Sprint 059 Architect Preparation (2026-10-07)

- Sprint 059 is a final verification/acceptance closeout only, following Sprint 058 **COMPLETE / APPROVED**. It does not add product or language behavior and cannot reopen approved Sprint 052-058 semantics without a separate Lead Developer decision.
- Close Sprint 058's tokenizer evidence gap by executing the actual TextMate grammar with a compatible tokenizer. Any needed tokenizer dependency must be test-only, minimal, and documented; grammar JSON inspection alone is insufficient.
- Retry the Hutch desktop wrapper checks once with a bounded execution window. Record wrapper status independently from direct Vue/Vite/worker/resource checks; direct success does not convert a wrapper stall into a pass.
- Preserve historical Sprint 053/054/057 Windows host/RPC outcomes as their own unpassed residuals. Sprint 059's available-host run cannot reclassify those results or claim native/platform certification.
- Final V0.9 acceptance is the Lead Developer's explicit decision after reviewing Sprint 059 evidence; the Builder must only request that disposition.

## V0.9 Sprint 058 Builder Decisions (2026-10-07)

- The concrete parity fixes are limited to existing capabilities: add `dimension`/`unit` to shared completion, VS Code declaration coloring, and reserved rename identifiers. Imported dimension/unit navigation uses the existing shared symbol identities and declaring-module source ranges; no language behavior changed.
- The migration guide documents only constructor `:` to `=`, finite string escape decoding, and strict checking. It explicitly preserves type/annotation colons and promises neither auto-migration nor formatter repair.
- The representative workflow imports a local measurement model, reads approved JSON measurement objects, converts/rounds displayed values, and exercises JSON output plus HTML narrative/table/chart paths. It remains an example, not a new measurement or reporting rule.
- Available-host verification passed the root build/tests and Linux VS Code host. Hutch preparation stalled before wrapper typecheck/build; equivalent local typecheck and web/worker/resource build steps passed directly. Actual TextMate tokenization was not available, so the grammar regression verifies the grammar definitions, not token output. Keep both as explicit evidence boundaries pending Lead Developer disposition.
- Preserve all Sprint 053/054/057 Windows host/RPC findings as separate unpassed historical residuals. No Windows rerun or native desktop certification is claimed.
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED.** Accept Sprint 058 closeout with the Hutch wrapper stall and unavailable TextMate-tokenizer run recorded as unpassed verification residuals. Do not recast those checks or the separate Sprint 053/054/057 Windows findings as passes; this is not final V0.9 acceptance or platform certification.

## V0.9 Sprint 058 Architect Preparation (2026-10-07)

- Sprint 058 consumes approved behavior from Sprints 052-057 and owns final editor parity, user-facing docs/migration guidance, representative examples, bundled help, and integrated available-host acceptance only. The V0.9 spec and approved Sprint 051 appendix remain authoritative; this preparation changes no language semantics.
- Audit shared editor facts, formatter, VS Code providers/TextMate grammar, and desktop analysis separately. Fix only demonstrated feature gaps; do not add new editor capabilities to force superficial parity. Incomplete drafts must remain safe to analyze, and inert fences/narrative remain outside executable-language behavior.
- Migration guidance must cover only the approved constructor-colon to `=` change, finite string escape decoding, and strict checking; annotation/type declaration colons remain valid. No automatic migration or formatter repair is promised.
- Preserve the separate unpassed Sprint 053, 054, and 057 Windows host/RPC residuals. Acceptance on available hosts does not certify other platforms or reclassify historical failures.

## V0.9 Sprint 057 Architect Preparation (2026-10-06)

- Sprint 057 consumes Sprint 056's immutable measurement values and Sprint 055's checked, entry-visible unit registry. External unit strings use only visible units with multiplication/division, parentheses, and signed integer powers; never execute AMX text from data.
- JSON measurement objects retain exactly `{ "value": finiteNumber, "unit": "visible-unit-or-restricted-expression" }`; CSV cells use equivalent measurement text. Bare numbers do not gain units implicitly. Compound output preserves declared factors where lossless and otherwise follows the approved canonical base-unit representation.
- Tables preserve each cell's chosen unit. Charts normalize per relevant axis/series to the first non-null display unit, label it, reject incompatible dimensions, preserve data order, and do not invent units for empty/all-null values.
- Preserve the Sprint 051 HTML/PDF/DOCX-specific empty/null behavior, report identity/source ordering, show-time snapshots, and export atomicity. Extend desktop non-file-backed schema/data-editor inspection as well as file-backed input paths.
- Keep Sprint 058 documentation/help/broad editor parity and the existing unpassed platform/whitespace residuals outside Sprint 057 implementation scope.

## V0.9 Sprint 057 Builder Decisions (2026-10-06)

- Use the exact approved external JSON `{value, unit}` measurement shape and CSV `number unit-expression` text form. Resolve unit identifiers only from the entry-visible Sprint 055 registry; parse the restricted unit grammar without evaluating external text.
- Present human-readable dimension names and visible-unit lists in schemas rather than leaking canonical module identities. Preserve each table cell's display unit and normalize each chart series/axis to its first non-null unit.
- Follow the existing HTML/PDF/DOCX-specific null/empty policies. Per Lead Developer direction, corrected PDF empty-chart table widths to match the approved header-only data table; this resolved implementation mismatch is not a broader renderer-policy change.
- Implementation evidence records exact checks/results and the desktop RPC/Windows extension residuals. Sprint 057 remains pending separate Lead Developer disposition; no Sprint 058 or integrated V0.9 acceptance is asserted.

## V0.9 Sprint 057 Acceptance-Finding Decisions (2026-10-07)

- Per Lead Developer direction, dimensions, units, and external unit text for record fields and function signatures resolve in the module that declares the record type or function, not in the importing or entry module. `src/typechecker/declarationRegistry.ts` records each declaration's module registry when `checkDocument` checks the declaring module. The checker (field access, record construction, defaults, view fields, function calls) and the runtime (JSON/CSV input, schemas, output serialization, computed-record and function validation, function-body unit literals) all consult it. Base identities remain the global Sprint 055 identities, so values compare correctly across modules.
- Record measurement defaults (for example `Spare: ApparentPower? = 1 MVA`) are evaluated with the declaring registry and accepted as already-materialized measurements after a dimension check; external data still requires the exact `{value, unit}` or CSV text forms.
- Narrative `{{...}}` interpolation formats measurements as displayed value plus unit text, matching the Sprint 056 string-interpolation form, in the shared report preparation used by HTML, PDF, and DOCX.
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED.** The Lead Developer re-ran the acceptance scenario and approved Sprint 057. The desktop RPC Windows path-separator assertion and the Windows Extension Development Host failures remain unpassed platform residuals.

## V0.9 Sprint 056 Architect Preparation (2026-10-06)

- Sprint 056 consumes Sprint 055's approved dimension/unit identities, vectors, scales, explicit visibility, SI library, and registry; do not fork declaration metadata.
- Implement measurements with both physical arithmetic meaning and chosen display-unit identity. Preserve display behavior per operation: left unit for addition/subtraction, selected element for min/max, first element for sum/mean, current unit for abs/round, and requested target unit for conversion.
- Complete the measurement interpolation integration deferred by Sprint 053, using displayed value plus unit text; retain existing scalar and narrative behavior and continue rejecting implicit list/record stringification.
- Keep external measurement serialization/schema, tables/charts/reports in Sprint 057 and broad editor parity/docs in Sprint 058.

## V0.9 Sprint 056 Builder Decisions (2026-10-06)

- Measurement runtime values are immutable snapshots containing the displayed numeric value and an immutable unit descriptor with positive finite scale, Sprint 055 dimension vector, original declared/compound unit factors, and deterministic unit text. Physical value is derived as `value * unit.scale`; conversion changes displayed value and declared display unit, not physical meaning.
- The checker represents measurement types as normalized sparse vectors keyed by Sprint 055 base identity, rather than declared dimension names. This preserves equivalence of structurally matching derived dimensions and incompatibility of independently declared bases. Unit targets are resolved only from the current module's checked visible registry.
- Binary operators retain explicit operator source locations. Measurement addition/subtraction use the left display unit; multiplication/division compose scales and vectors and return Number on vector cancellation; comparison normalizes physical values. Powers require signed integer-literal exponents for measurement values, and runtime measurement domain errors use `AMX1009`.
- Aggregate display policies follow Sprint 051: sum/mean use the first measurement unit, min/max return the selected item unchanged, and abs/round retain the current unit. Typed empty measurement sum uses Sprint 055's base-unit registry; empty min/max/mean preserve `AMX2004`.
- Sprint 053 interpolation now accepts measurement values and formats displayed value plus unit text. Existing scalar interpolation and narrative interpolation were left unchanged. External data/output serialization and visualization support remain out of scope.
- Full-worktree `git diff --check` is blocked by an extra blank line at EOF in an unrelated `writing/2026-10-03_Computable_Documents.md` change that appeared during validation. The Builder left that change untouched and checked owned paths separately.
- Validation evidence and the unpassed Windows host residual are recorded in the Sprint 056 evidence file. **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The Lead Developer accepted Sprint 056. The recorded host and unrelated full-worktree diff-check residuals remain unpassed.

## V0.9 Sprint 055 Decisions and Builder Closeout (2026-10-06)

- Sprint 055 depends on Sprint 052 only. Sprint 052's ACCEPTED WITH RECORDED RESIDUALS disposition satisfies the dependency; Sprints 053/054 are not dependencies, and their Windows host residuals remain unpassed context.
- Implement dimensions/units according to Sprint 051: base identity is canonical module identity plus declaration name; derived dimensions are normalized vectors over those identities; exactly one independent base unit per base identity; all scales are finite and positive.
- Implement the exact approved finite SI inventory in project-local `libraries/si.amx` with explicit imports/exports and no implicit global names or abbreviations.
- Registry construction must provide declaration metadata before later schema inspection without executing document statements or evaluating modules more than once. Sprint 055 does not implement measurements or external data/reporting.
- Re-export syntax is `export { Name, ... }` for explicitly imported dimensions/units; the re-export carries the original declaration metadata and base identity. This syntax was selected by the Lead Developer for Sprint 055 because the approved contract required re-exports but did not otherwise specify their spelling.
- Builder implementation constructs the registry from the same parsed/checker module graph used by normal loading. Base-unit uniqueness is tracked by canonical base identity across that graph; inspection returns the checked entry-visible metadata without running source statements.
- Sprint 055 verification results and Windows host residual are recorded in `planning/sprints/0055-v09-dimension-unit-declarations-module-identity/builder-evidence.md`. **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The Lead Developer verified the evidence and approved Sprint 055; the Windows host failures remain unpassed residuals and are not represented as passing checks.

## V0.9 Sprint 054 Architect Preparation (2026-10-06)

- Sprint 054 depends on Sprint 052 only; it does not require Sprint 053. Sprint 052's ACCEPTED WITH RECORDED RESIDUALS disposition satisfies the dependency; Sprint 053 is ACCEPTED with an unpassed Windows host-suite residual and is documented for context only.
- Follow the approved 1-based list contract exactly, including typed reads, statement-only named-list mutation, `length + 1` insertion, full prevalidation, imported/nested alias immutability, local alias visibility, original-element loop snapshots, and emitted-view isolation.
- No-`at` removal validates a positive integer count but removes exactly one final element. `at` removal removes the full requested interval. Do not normalize these behaviors.
- Use `AMX3009` for statically provable invalid bounds/intervals and `AMX1008` for dynamic list-operation errors/immutable mutation. Do not execute code to predict dynamic values.
- Builder implementation followed these approved rules without changing their semantics. Validation outcomes and known platform-specific residuals are recorded in `planning/sprints/0054-v09-one-based-list-access-safe-mutation/builder-evidence.md`.
- **Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The user verified that the implemented functionality works as expected and approved Sprint 054 closeout. This approval retains the documented Windows desktop RPC and VS Code host failures as unpassed platform residuals.

## V0.9 Sprint 053 Architect Preparation (2026-10-06)

- Proceed with Sprint 053 on the basis of Sprint 052's **ACCEPTED WITH RECORDED RESIDUALS** disposition. Preserve the five Windows VS Code Development Host failures as unpassed; do not treat them as blockers absent a demonstrated Sprint 053 regression.
- Implement only the approved string contract: both quote styles decode the finite escape set; interpolation is full AMX `${...}` in double quotes only; unknown/incomplete syntax fails; source remains single-line; collections are not implicitly stringified.
- Keep narrative interpolation separate and unchanged. Coordinate measurement-to-string display assertions with Sprint 056; do not implement measurement values in Sprint 053.
- Limit integration to directly affected parser/checker/evaluator/formatter/editor behavior. Sprint 058 owns broad editor parity and user-facing docs/help.

## V0.9 Sprint 053 Builder Decisions (2026-10-06)

- Represent interpolated strings as ordered decoded text and AMX expression parts, preserving the existing string-literal node for strings without interpolation. Parse embedded expressions with the existing AMX parser and pass their original source locations into normal static checking and evaluation.
- Share string-boundary scanning across parser structural collection, formatter indentation, and editor source traversal so nested expression quotes/braces do not alter enclosing syntax boundaries.
- Use locale-independent `String(number)` conversion and explicit lowercase Boolean/null conversion. Allow nullable scalar types because their runtime values are either an approved scalar or null; reject records, lists, DateTime, and other values statically with `AMX3007`.
- Migrate only the positive kitchen-sink path literal from `"C:\demo"` to `"C:\\demo"` so it continues to evaluate as `C:\demo`. Measurement conversion remains unimplemented until Sprint 056.
- **Lead Developer disposition (2026-10-06): ACCEPTED; Sprint 053 approved for closure.** Retain the Windows VS Code Development Host failures as unpassed residuals and measurement-to-string verification as deferred to Sprint 056; this does not claim the host suite passed or other V0.9 feature groups completed.

## V0.9 Sprint 052 Builder Decisions (2026-10-06)

- Enforce checking at the shared document/module boundaries rather than introducing a new CLI/UI mode. Keep `checkingActivated` only as an always-true compatibility helper; the sole remaining gated caller is the non-product Sprint 035 feasibility spike.
- Use canonical constructor `field = value` syntax with commas and optional trailing commas. Reject constructor-colon syntax as `AMX3006`; preserve colons for type declaration fields and annotations. Do not auto-repair invalid syntax in the formatter.
- Keep migrated negative examples invalid for their intended field/type reasons by changing only their record delimiters. Keep historical V0.3 documentation and explicitly negative examples unchanged.
- Builder verification is recorded in `planning/sprints/0052-v09-strict-checking-multiline-records-migration/builder-evidence.md`. Core/root/desktop checks pass; the VS Code Development Host test has a Windows observed residual (14 pass, 5 fail).
- **Lead Developer disposition (2026-10-06): ACCEPTED WITH RECORDED RESIDUALS.** Accept Sprint 052 with the five VS Code host-test failures explicitly retained as residuals; do not represent the host suite as passing. This does not accept downstream V0.9 work.

## V0.9 Sprint 051 Architect Preparation (2026-10-06)

- Sprint 051 owns the V0.9 technical contract and cross-surface design gate only; it has no sprint dependency and must not implement features or migrate production fixtures.
- `docs/language-spec-v0.9.md` and `planning/plan-openamxV09MasterSprintPlan.md` are authoritative for settled business scope and compatibility. Sprint 051 may specify implementation-facing contracts but may not silently weaken or reopen those requirements.
- Require explicit review before implementation begins for precedence/conformance examples, dimension identity/canonicalization, the exact finite SI inventory, aggregate and empty/null presentation, safe static-check boundaries, diagnostic codes/locations, and migration cases. Pending review remains a blocker, not an assumed approval.
- Keep planning proposals, approved decisions, and unresolved owner questions explicitly distinguished. Planning completion is not evidence of implementation or verification.

## V0.9 Sprint 051 Builder Contract Proposal (2026-10-06)

- The **Builder Contract Proposal** appendix in `planning/sprints/0051-v09-language-contract-cross-surface-design/blueprint.md` records the requested exact tables/examples, cross-surface audit, and Sprint 052–058 handoff.
- At preparation time, the precedence additions, canonical identity/serialization details, finite SI inventory and alias spellings, surface-specific empty/all-null view presentation, safe constant subset, and diagnostic allocations were Builder proposals. The later explicit Lead Developer disposition is recorded below.

## V0.9 Sprint 051 Lead Developer Approval (2026-10-06)

- The Lead Developer explicitly approved the Builder Contract Proposal in the Sprint 051 `blueprint.md`. Approval includes the exact precedence/grouping examples; qualified dimension identity and canonicalization; complete finite SI inventory, export names and exclusions; aggregates, math functions and empty/null view policy; static/runtime boundary; diagnostic codes and locations; conformance/migration matrix; cross-surface ownership; and Sprint 052–058 dependency handoff.
- These are approved Sprint 051 implementation-design decisions subordinate to `docs/language-spec-v0.9.md` and `planning/plan-openamxV09MasterSprintPlan.md`; they do not amend or expand the approved V0.9 scope.
- Sprint 051's technical contract gate is **CLOSED / APPROVED**. Subsequent implementation may proceed only in the master plan's dependency order and assigned sprint scope.
- Approval is not evidence of implementation, tests, builds, or runtime behavior. None is claimed by the Sprint 051 design work.
- The Lead Developer may reopen or revise a design decision explicitly; any scope-changing revision must be recorded before implementation relies on it.

## V0.9 Sprint 052 Architect Preparation (2026-10-06)

- Sprint 052 implements unconditional checking before document/module execution and analysis, canonical multiline record constructors with `=`, and focused migration of affected positive examples/tests.
- Preserve inference for valid unannotated programs. Keep intentionally invalid cases as rejection tests and do not weaken checking to produce a green suite.
- Reject constructor `field: value` as syntax (`AMX3006`) without deprecation or formatter repair. Type declaration fields and variable/parameter/return annotations retain `:`.
- Sprint 052 does not implement strings, list indexing/mutation, dimensions/units, or the integrated editor/documentation work assigned to later sprints.

## V0.8 Sprint 050 Architect Preparation (2026-10-04)

- Sprint 050 owns integrated repeat-release acceptance, adversarial failure/recovery validation, available-host evidence, and one consolidated operator runbook. It does not expand into new packaging features, signing, CI, native certification, or automated Marketplace publication.
- Sprint 048 is COMPLETE / APPROVED. At Sprint 050 preparation, Sprint 049 Builder implementation was complete with release-readiness blockers and its Lead Developer disposition was pending; the closeout disposition below resolves that entry gate with named residuals.
- Run two-version/same-version-repeat tests only in disposable fixtures. Real artifacts must share a clean committed full source revision and stable version; preserve the existing 0.8.0 Linux x64 bundle and reject its mismatch with Sprint 049's active source rather than rewriting either record.
- A current available-host end-to-end build requires an explicitly authorized version and absent target destination. If the current target/version collides with retained output, stop and request an authorized version or rely on fixtures; never overwrite to satisfy acceptance.
- Full AGPLv3 text is supplied and packaged, but the owner still must confirm dual-license Marketplace metadata and dependency-notice requirements. Fixture tests may cover these cases; `release:verify` and publication readiness remain blocked until confirmed.
- Automated publication verification remains mock-only. Any real GitHub release requires a separately selected real assembly and explicit operator authorization; Marketplace upload remains manual. No six-target or self-containment certification is implied.
- `docs/releasing.md` is the single operator runbook for prerequisites, per-host builds, unsigned/runtime warnings, version review/commit, transfer, collect/verify/publish, manual Marketplace submission, blockers, retries/recovery, retention, and next-version steps.

## V0.8 Sprint 050 Builder Decisions (2026-10-04)

- Exercise multi-version and repeat/conflict behavior only in temporary Git fixtures; versions `0.6.1` and `0.6.2` were never written to production package manifests. An identical same-version collection rerun is refused rather than treated as an overwrite/idempotent promotion; tests prove the accepted assembly and source manifests remain byte-identical.
- Do not build or collect a production release from the current dirty tree. Preserve the accepted 0.8.0 Linux x64 bundle and its distinct full source commit; no replacement version/destination is authorized. Do not interpret Sprint 048's historical authorization of 0.8.0 as authorization to overwrite its accepted target.
- License readiness remains blocked pending owner confirmation of Marketplace representation for the dual-license offer and required third-party notices. Keep all automated GitHub operations mocked and Marketplace submission manual.
- The Builder's pending recommendation was the status at the evidence checkpoint. Local assembly staging failure was not fault-injected and is listed as an accepted Sprint 050 residual below.

## V0.8 Sprint 049-050 Lead Developer Closeout (2026-10-04)

- By explicit Lead Developer direction, disposition Sprint 049 **COMPLETE WITH RECORDED RESIDUALS** and close Sprint 050 **COMPLETE WITH RECORDED RESIDUALS**. The Lead Developer reports all features tested and satisfactory; exact unrecorded host/session details are not inferred.
- Accept for sprint closure the absence of a fresh matching production release assembly/build, an unused explicitly authorized version/destination, a separate Sprint 050 native install matrix, and injected local post-staging failure coverage. These remain limitations in Builder evidence, not claimed passes.
- Accept unresolved license-owner confirmation and lack of real GitHub/Marketplace publication as Sprint 049/050 residuals only. Production `release:verify`/publication remains blocked until license/notices readiness is confirmed; publication remains a separate operator action.
- Preserve the retained 0.8.0 bundle and its provenance/checksums. Keep Linux arm64, Windows x64/arm64, and macOS x64/arm64 unverified. This closeout does not authorize a version change, stable-output overwrite, public release, or Marketplace upload.

## V0.8 Sprint 049 Builder Decisions (2026-10-04)

- Keep `EngineersTools` unchanged and build through existing esbuild/vsce tooling. VSIX inspection requires the stable root-authoritative version, publisher, `./dist/extension.js`, AMX grammar, language configuration and exact allowed archive entries. The actual package contains only JavaScript/JSON and no native binary, supporting one platform-neutral VSIX package without implying native desktop certification.
- Exclude `install-local.mjs` from the VSIX because it is a development/operator helper, not extension runtime. Preserve manual local install and manual-only Marketplace submission documentation.
- Preserve the user's supplied full AGPLv3 text in root `LICENSE.md` unchanged. The installed vsce 3.9.2 source supports `SEE LICENSE IN <file>`; the extension declares `SEE LICENSE IN LICENSE.md`, and package staging copies that file byte-for-byte beside the extension manifest. Do not claim that this resolves how the separate commercial option should be represented in Marketplace metadata or whether third-party notices are required. Keep readiness `blocked` until the license owner confirms both questions; do not suppress warnings.
- Keep the real output layout at `releases/<version>/assembled/` for release-wide assembly, rather than occupying/replacing `releases/<version>/linux-x64` or the extension bundle input. Collection stages only declared artifact bytes, validates all source bundle files first, and refuses an existing assembly.
- Publish only drafts; verify existing/created `v<version>` resolves to the recorded full commit before uploading. Never edit published releases, move tags, or replace remote asset bytes. Inject the GitHub client in tests; no public endpoint is part of automated verification.
- Current VSIX package evidence indicates platform-neutral package contents. This does not alter the Linux x64-only desktop package evidence or unverified remote native target status.

## V0.8 Sprint 049 Architect Preparation (2026-10-04)

- Sprint 047 is COMPLETE WITH RECORDED RESIDUALS and Sprint 048 is COMPLETE / APPROVED by explicit Lead Developer direction. Sprint 049 may proceed; these dispositions do not certify remote native targets or make Builder-time/manual-install evidence interchangeable.
- Preserve VS Code publisher `EngineersTools`. Build/package/inspect one VSIX through existing esbuild/vsce tooling; Marketplace upload remains manual. Claim platform neutrality only if actual VSIX metadata and contents support it.
- Integrate only accurate supplied license metadata and actual required notices. The current `LICENSE.md` is an overview that references a separate full `LICENSE` file not present in the workspace; do not draft terms or declare production licensing ready. Fixture tests and development may proceed, while verify/publish must report unresolved license/notices readiness.
- `release:collect` accepts only complete matching-version/full-source-commit bundles and VSIX; validates schema, completion, sizes, hashes, safe paths, and duplicates before staging. It preserves Electrobun sidecars, rejects corrupt/mixed/unsafe/conflicting inputs, promotes only to an absent destination, and never removes/overwrites prior releases.
- `release:verify` is read-only and includes provenance, integrity, identity, target status, build/package versus manual install evidence, and licensing readiness. It must not equate a built artifact with an installed/launch-tested package.
- `release:publish` is a separate explicit operation, defaults to `NovaEnergyConsulting/openamx`, permits an explicit repository override, and uses supported authentication without credential disclosure. Prefer draft creation; require acknowledgement for partial release; verify tag points to recorded revision; never move a tag or silently replace an asset. Retries may accept identical remote assets or add nonconflicting assets for the same version/revision only.
- All automated remote-operation tests are mocked and must never create public releases. Marketplace publication, real GitHub publication, legal interpretation, and Sprint 050 integrated acceptance/runbook remain separate.

## V0.8 Sprint 048 Architect Preparation (2026-10-03)

- Sprint 047 is **COMPLETE WITH RECORDED RESIDUALS** by explicit Lead Developer direction (2026-10-03); Sprint 048 is authorized to proceed with those residuals. The disposition accepts Builder completion for sprint closeout but does not upgrade native packaging, runtime self-containment, installation/launch behavior, or remote target status to verified.
- Sprint 048 is prepared for the native desktop packaging and target evidence scope in the approved V0.8 master plan. Preserve all remaining evidence boundaries and do not infer native support from configuration or preflight availability.
- Reuse Bun/Vite/Hutch/Electrobun and preserve the separate Bun job worker, web assets, application identity, version authority, and finalized Sprint 047 command/manifest/bundle contract. The desktop build validates source/version/provenance; it does not repair or increment versions.
- Installer format/tooling must be selected from bounded official-toolchain and available-host evidence. No archive/AppImage substitution or incompatible toolchain migration is authorized without explicit approval.
- Build only clean committed source into fresh per-target staging; inspect actual output contents and embedded identity/version/architecture; hash accepted artifacts; preserve prior outputs; and refuse silent overwrites. Staging/build checks are not proof of native installation/launch.
- The installed app must not require Bun, Node, or developer tooling. Record actual system webview/library requirements. `bundleCEF: false` and a successful packaging command are not evidence of runtime self-containment.
- Sprint 047's current Linux x64 preflight is available, but installer format, native installation and runtime requirements remain unverified. Other requested OS/architecture combinations remain unverified absent evidence. No broad platform or six-target certification claim is authorized.
- Keep Sprint 048 limited to desktop packaging and its target evidence. Sprint 049 owns VSIX, license/notices packaging, bundle collection, release verification and explicit publishing; Sprint 050 owns integrated repeat-release acceptance and the consolidated runbook.
- Evidence-backed installer selection: use the existing Hutch/Electrobun native stable outputs without additional installer tooling or format substitution. Current Linux x64 build produced Electrobun's `.tar.gz` Setup installer; documented Windows Setup `.zip` and macOS `.dmg` remain unverified until built on native hosts. Build only the current host target.
- Release builds use a clean detached worktree at the recorded commit, install both root and desktop frozen lockfiles, build web/worker/native resources, and collect only fresh Hutch artifacts and sidecars. Stage in `releases/.staging`; atomically promote only a complete checksummed bundle with a completion marker. Never reuse source-checkout build/artifact/spike outputs.
- `sharp` is required through shared report preparation. Copy only the current host's locked `@img/sharp-*` binding and matching `@img/sharp-libvips-*` package into app resources. Linux packages still depend on the system WebKitGTK 4.1/GTK/GLib and related graphics/media stack; do not claim self-containment.
- Current-source dev launch reaches embedded Bun `1.4.0` with system-only PATH after adding sharp native resources. The first stable installer tested before that correction failed at sharp loading. The post-sharp 0.6.0 installer then failed with `TarUnsupportedFileType` on a GNU LongLink/PAX record. Native preview acceptance remains unverified.
- The emitted `0.6.0/linux-x64` bundle is retained and immutable. Its installer rejects a GNU LongLink/PAX record for a 108-character `glibconfig.h` development-header path; the embedded Electrobun extractor reports USTAR support only. Commit `0c05a42` omits the unused `sharp-libvips` GLib header directory and rejects over-100-character app-payload paths before bundle completion. Validate on the authorized 0.8.0 build; replacing the retained 0.6.0 target requires explicit approval.
- Lead Developer authorized `0.8.0` as the next desktop build version on 2026-10-04. `release:prepare 0.8.0` synchronized all three manifests; the USTAR compatibility fix is committed as `0c05a42`. The build remains blocked until the three manifest edits and associated evidence updates are committed.
- **Lead Developer disposition (2026-10-04): Sprint 048 COMPLETE / APPROVED.** The Lead Developer reports that the latest correct installer was used and the application launches and works correctly. Accept this as the Lead Developer's native-host acceptance report; exact environment, test steps, close/uninstall, and user-data details were not supplied and are not inferred. Preserve `releases/0.8.0/linux-x64` and its manifest/checksums. Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified; the disposition does not certify them or claim runtime self-containment.

## V0.8 Sprint 047 Builder Decisions (2026-10-03)

- Preserve manifest formatting by validating package JSON structurally and changing only the top-level `version` field. The three Bun lockfiles have no package-version metadata to synchronize, so leave all lockfiles untouched; frozen-lock validation is not needed for unchanged lockfiles.
- `release:check` maps Node platforms `linux`/`win32`/`darwin` to project targets `linux`/`windows`/`macos`, and Electrobun target conventions `linux`/`win`/`mac`; `x64` and `arm64` map directly. A declared matrix row is `available` only for the current host when tool probes pass and manifest versions/identity are consistent. Other rows remain `unverified`; no unsupported target is asserted without evidence.
- `hutch --version` reports `0.27.1`; current config invokes Electrobun through Hutch and explicitly disables bundled CEF on all three operating systems. This is configuration evidence only. Installer format, complete runtime requirements, and installed-app self-containment remain Sprint 048 questions; no migration or format was selected.
- Extension local install invokes `code` with an argv path built from package name/version; Windows uses an explicit `cmd.exe` wrapper and Windows path/quoting rules. The produced VSIX must already exist; local install does not build or rename it.

## V0.8 Sprint 047 Architect Preparation (2026-10-03)

- Sprint 047 is authorized as the first V0.8 implementation sprint and has no sprint dependency. This does not change Sprint 046's separate pending Lead Developer disposition.
- Use root `package.json` as the sole version authority. Preparation accepts an explicit stable semantic version, updates root/desktop/extension package metadata as required, derives Electrobun's app version instead of duplicating it, and leaves reviewable changes without committing or tagging.
- Implement only `release:prepare <version>` and read-only `release:check` in Sprint 047. Document contracts for desktop build, extension package, collection, verification, and publication for later sprints; those commands are not Sprint 047 implementation scope.
- Use project-facing targets `linux`, `windows`, and `macos`, each with `x64` or `arm64`, and explicit native-tool mappings. `available`, `unverified`, and `unsupported` describe target evidence; `missing` describes an absent requested release artifact.
- Retain `releases/<version>/` as the planned accepted-output layout with incomplete staging separated, checksummed manifests, provenance checks, retained prior releases, and no silent overwrite. Final manifest details and artifact naming are to be completed in Sprint 047 without weakening the master plan's integrity/provenance rules.
- Do not claim remote native support, installer formats, or installation behavior from source configuration, mocked tests, or browser evidence. Do not expand into toolchain migration, signing/notarization, license authoring, CI, or publication automation without approval.

## V0.7 Sprint 046 Architect Preparation (2026-10-03)

- Sprint 046 owns only the current Help Center static-content extraction/layout and integrated acceptance observations documented in the V0.7 master plan.
- Preserve stable Help topic IDs, search terms, default section, and initial-section routing. Bundle static topic/search/release copy as JSON for offline use; keep rendering, filtering, navigation, and starter/diagnostic actions in Vue/application code.
- The shared app command registry remains the only source for shortcut labels and values. Do not duplicate shortcut metadata or executable action definitions in the JSON resource.
- Bound the dialog to approximately 80% of the available app viewport. Header, search, and footer remain fixed while the body content scrolls; search result count must not resize the dialog.
- **Lead Developer sequencing direction (2026-10-03):** Sprint 044 is COMPLETE WITH RESIDUALS; retain unavailable native Electrobun evidence as a residual. Sprint 046 is explicitly authorized to proceed with Sprint 045's documented residuals. This sequencing authorization does not disposition Sprint 045 as accepted or complete; native window resizing, actual app restart, and formal accessibility remain unverified. Browser evidence is not native or formal accessibility acceptance.
- Builder implementation: statically import `components/help-content.json` through Vite; keep only declarative `topics`/`copy` values in the resource. Keep starter sources imported from `starterExamples`, diagnostic download in `App.vue`, and shortcut labels/values passed from `commands`.
- Dialog uses an 80vw/80vh flex frame bounded by viewport padding; `.help-layout` is the independently scrolling body, leaving title/header, search, and footer outside the scroll container. The layout changes to one column on narrow screens without changing the fixed frame model.
- Integrated browser evidence passes, but remains fixture/browser evidence only. Sprint 045 acceptance, native host/restart, cross-platform, and formal accessibility dispositions remain separate.
- No changes to unrelated V0.7 backlog, AMX/CLI/VS Code behavior, native certification, formal accessibility certification, or release engineering are authorized.

## V0.7 Sprint 045 Architect Preparation (2026-10-03)

- Sprint 045 is authorized for the workbench viewport/scrolling, CodeMirror wrapping and indentation behavior, persistent global wrap preference, and runtime-drawer foreground corrections specified in its requirements.
- Preserve a user-resizable native window; constrain the app page to the current viewport and give explorer, editor, and preview independent scrolling in both desktop and adaptive layouts. Do not solve long content by clipping or page scrolling.
- Editor wrapping defaults on and is a persistent global device-local preference. Tab and Shift+Tab are editor indentation commands only while CodeMirror is focused; ordinary focus navigation outside the editor remains unchanged.
- Runtime drawer status, stage, diagnostics, links, muted text, and code use theme-aware foreground tokens in light and dark themes.
- Reuse the Sprint 044 Playwright/Vite fixture for repeatable UI checks. Sprint 044 Builder verification is recorded, but Lead Developer disposition remains pending; browser results do not close native-platform or formal accessibility gates.
- Sprint 045 does not include Help Center changes, further preview freshness work, unrelated V0.7 backlog, language/CLI/VS Code behavior, native certification, or release engineering.

## V0.7 Sprint 045 Builder Decisions (2026-10-03)

- The 820x720 baseline failure was page growth (`documentElement.scrollHeight=3053`) caused by intrinsic adaptive pane minimums under a min-height-only shell. Use a dynamic-viewport-bounded app shell and shrinkable workbench tracks; explorer, CodeMirror, preview iframe document, and runtime drawer each retain their own scrolling. Long runtime diagnostic tokens wrap instead of widening the page.
- Keep wrapping in a CodeMirror `Compartment` so preference changes reconfigure the current editor without discarding editor state. Missing `openamx.editor-wrap` means enabled; only the local device stores it. Reuse CodeMirror's `indentWithTab` key binding so Tab/Shift+Tab stay scoped to the editor.
- Runtime foreground tokens were extended for link, code, success, warning, and danger colors in explicit and resolved system light/dark themes. Browser checks calculate at least 4.5:1 against the drawer surface; this is not a formal accessibility claim.
- Sprint 045 Builder evidence is complete; Lead Developer disposition remains pending. Browser screenshots/reload checks do not establish native Electrobun, actual app-restart, cross-platform, or formal accessibility acceptance.

## V0.7 Sprint 044 Architect Preparation (2026-10-03)

- Sprint 044 is authorized to investigate and correct the reported preview freshness behavior within the existing active-document contract. The proposed autosave/disk-hash race remains a hypothesis; do not select a production fix until a deterministic delayed-worker regression confirms or falsifies it.
- Preserve all project/document/input/settings/job/cancellation freshness checks and last-good preview behavior. Automatic refresh pauses and resumes with the existing controls; manual refresh remains available while paused.
- Retain the 400 ms default preview debounce unless evidence supports a change, and preserve the 500 ms maximum.
- Reuse the Sprint 042 workflow harness if a bounded browser-automation compatibility proof supports it. Add a maintained browser dependency only if needed, and scope it to desktop test tooling.
- Sprint 044 scope is limited to the preview investigation/regression and UI-test feasibility in its requirements. Sprint 045/046 features, unrelated V0.7 backlog, native certification, accessibility certification, and release engineering are not authorized by this sprint.

## V0.7 Sprint 044 Builder Decisions (2026-10-03)

- Deterministic delayed-worker evidence confirmed the disk-hash/autosave cause before the production correction: the active request identity and document revision remained current, autosave committed the current AMX buffer and advanced the open tab's trusted disk hash, but the running job still held the pre-save hash and was rejected.
- For an open, clean AMX source only, job freshness now compares disk bytes against the document's current trusted disk hash while continuing to compare the captured document revision. Dirty AMX overlays retain the job-captured disk hash; closed sources and CSV/JSON inputs continue to use captured hashes. External changes remain rejected. No identity, job, cancellation, input/settings, or last-good guard was removed.
- Keep the product debounce at 400 ms; a Playwright UI assertion measured automatic job start within 380-600 ms of the edit and confirmed autosave preceded result publication. The UI spec also proves automatic pause suppression, resume, manual refresh while paused, iframe current output, and stale last-good retention.
- Reuse `spikes/sprint042-workflow-harness` as the production-App component fixture, but add `@playwright/test` 1.63.0 only to desktop devDependencies because the existing harness had no maintained runner and its RPC mock did not model delayed/source-dependent/autosaved output. Playwright's Chromium is test infrastructure only. Native Electrobun/browser certification is not inferred.

## V0.6 Sprint 043 Lead Developer Closeout and Release Decision (2026-10-03)

- The Lead Developer reports completing end-to-end testing of the integrated desktop app and explicitly accepts all open or partial residuals in the Sprint 043 Builder evidence as closed for V0.6. Sprint 043 and V0.6 are **COMPLETE**; V0.6 is approved for release with accepted exceptions.
- This acceptance does not turn missing measurements, matrix entries, or native/platform checks into verified passes. Native macOS/Windows/native Ubuntu, Hutch packaging/launch, broad Office, project licensing/Marketplace, formal accessibility, V0.5 report-mobile overflow, and VS Code apply-time action safety remain unverified accepted exceptions. No publication or certification claim is made.
- Do not extend Sprint 043 or the V0.6 plan for these residuals. Carry forward further work as V0.7 requirements in `planning/requirements-openamxV07.md`.
- Align root, desktop/Electrobun, and VS Code extension version metadata to `0.6.0`. Release approval is distinct from publication.

## V0.6 Sprint 043 Builder Decisions (2026-10-03)

- Implemented the V0.5 desktop session migration narrowly: accept the old `active` field only after existing root/containment validation, ignore the obsolete `entry` field, preserve bounded panel sizes, and persist normalized recents on normal restore. Migration does not invoke a worker or mutate project source. Corrupt/unsafe active paths remain omitted.
- Keep the new diagnostic artifact a local bounded summary rather than exporting raw process logs (none are retained by this workbench). It contains validated timestamps/codes and coarse tab counts only; paths, messages, source, data, recovery text, and credentials are not representable in its schema.
- Rename package/app presentation metadata from “OpenAMX Desktop Spike” to “OpenAMX Desktop” after verifying the current onboarding/workbench behaviors. At Builder evidence time, version alignment was deferred; the Lead Developer closeout above supersedes that deferral. The identifier change does not alter the hard-coded `~/.config/openamx/desktop-session.json` session path.
- No AMX, CLI, report, data, or VS Code semantics changed. No new 100k timing threshold was introduced; measured 100k timings remain descriptive under the 2026-10-03 product decision.

## V0.6 Sprint 043 Data-Editor Performance Disposition (2026-10-03)

- By explicit user direction, the current 100,000-row CSV/JSON table experience is acceptable; the prior strict timing objective does not materially affect the desired UX. Update the authoritative V0.6 contract: the 3-second first-viewport and 100-ms grid-task targets are no longer hard pass/fail limits for 100k data-editor load/edit.
- Sprint 043 must still record reproducible viewport, scroll, edit/history, cancellation, memory, and longest-task results. Acceptance requires complete/lossless access, practical editing/history/cancellation, bounded fallback, and explicit Lead Developer usability acceptance. Do not describe the superseded numeric target as passed.
- This adjustment is limited to the supported 100k CSV/JSON data-editor interaction. Project listing, preview debounce, cancellation acknowledgement, and background analysis/validation/export performance criteria remain unchanged.
- Sprint 041's historical measured results and `COMPLETE WITH RECORDED EXCEPTIONS` record remain intact; Sprint 043 closes the performance-policy disposition with new evidence. The subsequent Lead Developer closeout accepts the remaining V0.6 evidence gaps as release exceptions without relabeling them as passed or inferring native/accessibility certification.

## V0.6 Sprint 042 Lead Developer Acceptance (2026-10-03)

- The Lead Developer reports testing all Sprint 042 functionality and confirms every acceptance requirement is met. Sprint 042 is **COMPLETE** by explicit direction; this supersedes the Builder's pending-acceptance disposition.
- The direction did not include OS/session details or per-check observations, so no host matrix or additional measurements are inferred. Feature-sprint acceptance does not certify native release platforms, Hutch packaging, broad Office, licensing/Marketplace, or formal accessibility.
- At Sprint 042 acceptance, Sprint 041's measured 100k responsiveness exception remained assigned to Sprint 043; the final Sprint 043 closeout later accepted its remaining evidence/usability gaps as V0.6 release exceptions without recording the former 100 ms target as passed.

## V0.6 Sprint 042 Builder Implementation (2026-10-02)

- No Lead Developer product-policy amendment was made. Active-document identity, current unsaved import overlays, input/settings revision identity, eligibility through the existing explicit-export/core serializer contract, and main-process atomic commit authority remain unchanged.
- Added opt-in `outputInspection` to `loadEntryModule`; it returns existing JSON/CSV eligibility metadata without evaluator/input loading. Normal loader/CLI calls retain their prior return shape and behavior. Named data export passes one selected `{name, format}` through the trusted worker and `serializeOutputs`; the worker never writes a destination.
- Webview export now uses a one-use opaque native selection ID. Bun retains the canonical path, active identity, and selected destination byte snapshot; the RPC exposes only the ID and basename. Existing files receive a trusted Replace confirmation, and the selected file's streamed SHA-256 is rechecked immediately before commit. Only native-selected destinations may be outside the project; direct caller paths remain unsupported by the desktop export RPC.
- Lead Developer bug remediation (2026-10-03): replace the `zenity`/AppleScript/PowerShell subprocess Save adapter with Electrobun's built-in `Utils.openFileDialog` directory picker. The Export modal shows an editable basename (not a path); Bun combines it with the selected directory and validates extension, basename, symlinks, conflicts, and project containment/explicit outside selection. This uses no separately installed OS package/executable.
- Bun issues one native Replace/Cancel prompt containing only the basename. Direct target-host folder dialog/overwrite behavior remains unverified and requires native acceptance.
- Worker-close race correction (2026-10-03): mark a result as received before dispatching asynchronous main-process export commit. A worker `close`/`error` after that result is cleanup, not a missing-result failure; pre-result exit remains an error. The atomic rename remains non-interruptible.
- Export workers remain cancellable through complete serialization and same-directory staging. The job enters `committing` only in the final pre-rename guard; the atomic rename itself is non-interruptible. This corrects phase reporting to the accepted contract and preserves no-write behavior for pre-commit cancellation/staleness.
- No output eligibility, format semantics, privacy boundary, or AMX/CLI/report behavior is broadened. At the time of this Sprint 042 decision, Sprint 041's 100k responsiveness exception remained assigned to Sprint 043; final disposition is recorded in the Sprint 043 closeout above.

## V0.6 Sprint 041 Candidate Gate (2026-10-02)

- Lead Developer direction (2026-10-02): select `vxe-table@4.22.3` for the production CSV grid and `json-editor-vue@0.19.2` backed by `vanilla-jsoneditor@3.13.0` for the production JSON editor. Integrate and use both in `desktop-app`; the proof-only status is superseded. Pin dependencies and carry the audited production bundle, scale, fidelity, and service-boundary checks into implementation acceptance.
- The Lead Developer reports all listed manual checks completed successfully and both editors working as expected. OS/session, input method, and individual timing details were not recorded and must be marked unavailable, not inferred. This closes the reported manual checklist as successful on that host only; it is not cross-platform or formal accessibility certification.
- Do not hand-roll virtualization or claim Sprint 041 editing acceptance before production behavior and remaining acceptance evidence pass. Preserve Sprint 036 request identity/jobs, Sprint 038 atomic autosave/conflicts, Sprint 039 mapping privacy, Sprint 040 shared facts, and existing core JSON/CSV semantics.
- Available-browser results are supporting candidate evidence only. Synthetic `CompositionEvent` dispatch is not native IME evidence; measured parsing, candidate viewport, and synthetic worker cancellation are separate results and cannot substitute for one another.
- The isolated proof host remains supporting evidence, not the production workbench. For VXE integration, register its official `en-US` dictionary before mounting the grid and audit all enabled controls for untranslated strings; the proof confirms “No data yet” and no Han characters in the visible page, while unrelated dictionary entries remain untranslated.
- Builder implementation: use Vite ES-module worker output to preserve Buffer-before-parser dynamic loading; bind VXE rows reactively, classify JSON record arrays before mounting the JSON tree, transfer parsed JSON through structured clone, and expose accessible sort buttons because custom editable header slots bypass VXE's default sort renderer. Keep `keep-source` disabled due large-grid overhead. These are implementation choices, not product-contract changes.
- Use each row's existing `__editorRowId` through VXE's native `rowConfig.keyField`/`useKey` settings rather than generating a second key. This reduced measured 100k load tasks but did not meet the responsiveness target.
- Builder measurements do not meet the responsiveness goal. VXE one-shot virtual scrolling reaches the 100k tail with 11 rendered rows, but load/edit tasks exceed the 100 ms target. Do not hand-roll virtualization.
- Automated tests and integrated-browser behavior pass as recorded in Sprint 041 evidence. Service privacy, conflict/no-write, autosave, close, stale owner revisions and diagnostic redaction remain in trusted boundaries. Browser/service checks do not close native Electrobun, IME, screen-reader, or cross-platform gates.
- **Disposition by explicit user direction (2026-10-02): COMPLETE WITH RECORDED EXCEPTIONS; Sprint 042 may proceed.** This is a sequencing decision, not a performance pass or a change to the 100 ms target. Sprint 043 owns remeasurement and remediation/exception review using the recorded 100k CSV/JSON/edit traces.

## V0.6 Sprint 040 Builder Implementation (2026-10-02)

- Keep semantic authority in `src/parser`, `src/typechecker`, and the existing module-import contract. Add `src/editor/` as a host-neutral fact layer that accepts a host-supplied module resolver; it imports neither VS Code nor desktop APIs and does not evaluate AMX or read mapped input values.
- Bound static graph traversal to 101 modules (the active entry plus the accepted 100-module overlay budget). Trusted host resolvers retain canonicalization, project containment, symlink checks, disk access, and open-buffer preference. Unsupported identity/ranges are withheld.
- Convert parser UTF-16/CRLF offsets only at CodeMirror's normalized-document boundary. Preserve source bytes on emitted edits by restoring the active document's line ending; source/checker locations and VS Code host ranges remain unchanged.
- Desktop multi-file symbol rename is a trusted Bun transaction: recompute current graph facts, reject reserved identifiers/collisions/stale revisions/conflicts, statically validate the candidate graph, stage each changed file, install with backups, and roll back any partial commit. The webview submits only offset/name/revision intent and verifies its buffer snapshot before applying its local undoable transaction.
- Keep the diagnostic quick fix restricted to the exact unknown-view diagnostic and exactly one prior visible view. VS Code resolve-time guards are retained, but the known VS Code 1.85 apply-time `WorkspaceEdit` limitation remains open for explicit Lead Developer disposition.
- No product-policy change is made. Native host certification, language semantics, CLI behavior, evaluator/input access, and unrestricted indexing remain outside this sprint.
- Follow-up to Lead Developer verification (2026-10-02): treat local CodeMirror document edits as authoritative until `props.text` acknowledges the exact editor document. Ignore differing asynchronous/stale text props while a local edit is pending; explicitly map the selection through legitimate external diff transactions. This fixes the observed cursor-to-line-start regression without changing the trusted Bun update/sequence authority.

## V0.6 Sprint 039 Builder Implementation (2026-10-02)

- No Lead Developer product-policy decision was required or made. Preserve session/per-run > local > project precedence, local-by-default persistence, explicit contained promotion, the existing version-1 config schema, report field scope/precedence, source-visible default, logo security, and webview authority.
- Implement mapping/report writes in the trusted Bun service using SHA-256 expected revisions and same-directory atomic replacement. Validate the complete candidate input map and project report object before commit; malformed, stale, cancelled, insecure-local, outside-root, network, symlink, or invalid-logo cases do not replace the selected configuration.
- The Inputs panel receives only logical names, declared types, source/status, bounded diagnostics/locations, and non-path revision hashes. Picker selections are consumed in Bun; local absolute paths and file bytes do not enter mapping/configuration responses or diagnostics. Explicit Open remains limited to contained project data; private external data opening is deferred to the Sprint 041 data-editor boundary and fails without returning its path or contents.
- Project-default settings update `.openamx/project.json`; current-document overrides update only the active buffer's YAML frontmatter through the YAML AST/document API and the existing autosave/conflict flow. Report value validation, logo decoding/sanitization, and contrast fallback are shared with `reportPreparation.ts`.
- The final Sprint 038 dependency is satisfied by the recorded Lead Developer direction. That direction does not supply the final native/manual matrix; Sprint 039 records its own native-picker and UI evidence gaps rather than inferring passes.

## V0.6 Sprint 038 Final Acceptance (2026-10-02)

- By explicit Lead Developer direction, Sprint 038 is **COMPLETE**; the Lead Developer reports all acceptance tests passed. This supersedes the earlier interim/remediation status. The final manual test matrix and exact per-test outputs were not supplied with this disposition, so none are fabricated here.
- Feature-sprint completion does not imply native release/platform, Hutch release packaging, Office, license/Marketplace, or formal accessibility certification.

## V0.6 Sprint 038 Remediation Decisions (2026-10-02)

- Keep worker resolution independent of the Bun main-module URL suffix: select the source TypeScript worker when that sibling exists, otherwise select the bundled JavaScript worker. Build the worker separately and copy it into the app's Bun resources; verify the packaged worker itself rather than relying only on source-mode worker tests.
- Implement file move/rename only through trusted Bun service logic. Parse exact AMX import path locations, prepare rewrites from current open buffers or disk, reject unsafe source imports, preflight source/dependent disk hashes, stage same-directory files, and invalidate active jobs after success. The webview submits only a bounded relative destination intent; it does not gain filesystem or import-rewrite authority.
- Show directories as a separate bounded list in the project listing response. Folder records are presentation-only and do not become openable documents.
- No exception or acceptance waiver is made for remaining Sprint 038 criteria. This remediation does not resolve preview/settings work owned by later sprints or certify manual/native behavior.

## V0.6 Sprint 039 Builder Gate (2026-10-02)

- **Historical Builder disposition: BLOCKED BEFORE IMPLEMENTATION; superseded by the final Sprint 038 acceptance above.** At the time, Sprint 038 had only interim evidence and no recorded Lead Developer disposition.
- No Sprint 039 product-policy decision is made or changed: session/per-run > local > project precedence, local-by-default persistence, explicit contained promotion, report field scope/precedence, frontmatter preservation, logo security, and webview authority remain governed by the ratified contract. The Sprint 038 entry gate is now resolved; existing read-only service behavior is not an accepted config-write boundary and Sprint 039 must implement and test its own trusted write path.

## V0.6 Sprint 038 Interim Lifecycle Decisions (2026-10-01)

- Create Project is a trusted Bun operation. The webview invokes only `pickCreateProject`; the native picker returns an untrusted directory that the service requires to be an existing, real, empty directory. The service stages `.openamx/project.json` (`version: 1`, empty `inputs`) and `report.amx`, removes created artifacts on failure, and only changes project generation/current document after the scaffold succeeds.
- Autosave defaults to enabled but remains configurable with a bounded 100-10,000 ms delay. It reuses the established disk-hash conflict detection and same-directory atomic write path, saving exact invalid text. An unresolved conflict suppresses autosave rather than overwriting disk. Preference persistence and explicitly opened external files remain Sprint 038 work, not implemented policy.
- Delete is recoverable only for currently supported contained regular project files. The Bun service relocates the file into ignored `.openamx/trash/<uuid>/payload` with relative-path metadata, validates restore metadata/paths/symlinks/collisions, and invalidates the active project generation on delete/restore. Folder deletion and import/reference resolution require later decisions/evidence before being claimed.
- Create/duplicate paths are explicit bounded project-relative intents, validated solely by Bun against visible contained existing parents. New AMX/CSV/JSON files and duplicates use same-directory temporary files and atomic rename; no webview filesystem capability was introduced. Transactional rename/move with import rewrites remains a separate decision/implementation gate.
- Recovery snapshots contain only dirty contained AMX/CSV/JSON buffers and relative paths in private machine-local storage adjacent to desktop session metadata. Restore repopulates in-memory tabs only and preserves disk files; discard is explicit. External buffers, settings/preferences persistence, and size/retention policy beyond the implemented ten-document/five-million-character bound remain Sprint 038 follow-up work.

## V0.6 Sprint 035 Lead Developer Ratification (2026-10-01)

- The Lead Developer ratified `planning/openamxV06ProductUXContract.md` without amendment and authorized Sprint 036.
- Accepted active-document operation identity: `{ canonicalActiveUri, projectGeneration, documentRevision, inputSettingsRevision, jobId }`; only the matching current identity may publish results. Active AMX document replaces desktop designated-entry state.
- Accepted source-overlay approach: keep the existing loader/parser/checker/evaluator, add an optional map of open unsaved module source keyed by existing canonical contained file paths, prefer it for reachable imports, and preserve no-overlay CLI behavior. The Sprint 035 proof implementation is in `src/runtime/moduleLoader.ts`.
- Accepted cancellable-job approach: trusted Bun workers perform cancellable/supersedable preview/run, input-validation, and report-preparation/serialization work; the main process owns identity checks, path/destination validation, and final atomic writes. Workers and typed progress/results are bounded, local paths are redacted, and stale/cancelled work cannot commit. Bun Worker termination remains experimental; Sprint 036 must validate real job cleanup and limitations rather than claim unsupported cancellation guarantees.
- Sprint 035 is **ACCEPTED WITH RECORDED EXCEPTIONS**, not a claim that native APIs or a grid candidate passed. Native behavior is assigned to Lead Developer host evidence before the dependent native acceptance in Sprints 037-039/042. Data-editor candidate/100k viewport proof is assigned to Lead Developer / Sprint 041 Builder before Sprint 041 selection or implementation. Production worker cleanup/performance is assigned to Sprint 036/042 evidence. Each residual includes impact and fallback in `planning/state.md` and Sprint 035 acceptance.

## V0.6 Sprint 036 Builder Decisions (2026-10-01)

- Preserve the Lead Developer-accepted identity, overlay and worker boundaries. Add `inputInspection` as an opt-in `loadEntryModule` mode that shares canonical import resolution and unsaved source overlays, validates supplied JSON/CSV in memory, returns schema/diagnostics/export metadata, and skips AMX evaluation. Default loader and CLI behavior remain unchanged.
- Add `validate-data` to the existing typed worker job protocol. The Bun service validates the active identity and bounded request before worker creation; the worker never returns parsed data values or external mapped-data paths. The result advertises only schemas for explicitly exported values and formats supported by the existing serializers.
- Keep cancellation truthful by retaining a worker handle until its `close` event and exposing `cleanupPending` separately from cancelled/superseded acknowledgement. Bun Worker termination remains experimental; final destination validation and atomic writes stay in the main process, and an atomic rename already underway is not interruptible.
- No Lead Developer decision gate was crossed or changed. These are additive foundation APIs; no new product rule, AMX syntax, CLI semantic or VS Code behavior was introduced.

## V0.6 Sprint 037 Builder Decisions (2026-10-01)

- Keep shell presentation state typed in the webview and retain all project, document, job, destination, and filesystem authority in the existing Bun RPC service. `App.vue` composes focused shell components but does not add a second document or job model.
- Use stable command IDs with enabled predicates and disabled reasons as the shared webview registry for palette and shortcuts. Native menu integration remains intentionally unavailable rather than inferred from registry source.
- Persist only theme and drawer docking preferences locally in the webview plus the existing bounded service panel sizes. Do not persist document text, mappings, private paths, recovery content, or project lifecycle state.

## V0.6 Sprint 035 Builder Evidence (2026-10-01)

- Superseded by `V0.6 Sprint 035 Lead Developer Ratification` above. The prior Builder record is retained as an accurate pre-decision snapshot; the Lead Developer subsequently ratified the contract and accepted the three Sprint 036 entry approaches.
- The optional `ModuleLoadOptions.sourceOverlay` proof accepts only existing canonical paths, limits the map to 100 modules, requires every key below the canonical entry root, and takes precedence for reachable imported dependencies while retaining `entryText` for the entry. No existing caller was changed. Focused module/CLI regressions pass; Lead Developer acceptance remains required before Sprint 036.
- Cancellation evidence supports only this proposal: combine worker termination for non-yielding CPU phases with request identity/supersession checks; keep destination validation and final atomic writes in the main process. Bun 1.4.2 documents Worker termination as experimental, and the current test uses a synthetic busy loop rather than the parser/input/report pipeline. Do not treat this as an accepted cancellable-job architecture.
- `vxe-table@4.22.3` is the leading candidate for a bounded next proof because public metadata/docs indicate MIT, Vue 3, virtual scroll, keyboard/edit support, and undo/redo; this is not a selection. Its Bun/Vite host build, bundle impact, memory, actual 100k-row viewport, and pinned dependency graph remain untested. RevoGrid Community lacks demonstrated built-in history because documentation assigns it to Pro. JSON editor options do not yet prove exact invalid-text preservation plus large-data behavior. Lead Developer acceptance is pending any future selected component.
- The review harness uses the contract token intent with measured higher-contrast neutral divider fallbacks in the prototype only. No change to the authoritative V0.6 or V0.5 token contract is approved by this proof.

## V0.6 Product Discovery Decisions (2026-10-01)

- V0.6 is a desktop UX-quality milestone, not a packaging/release milestone. All selected desktop tracks are must-haves and there is no fixed sprint/date budget. No AMX language semantics change.
- The active AMX tab replaces designated-entry desktop state and owns analysis, preview, power Run, and export. Live preview uses all relevant open unsaved module buffers, is debounced by default, supports pause/cancel, and retains a clearly stale last-good preview after an invalid edit.
- Desktop remains the only changed product surface. Narrow backward-compatible shared loader/data/editor APIs and internal VS Code-provider extraction are approved only to prevent duplicated semantics; CLI and VS Code behavior must remain compatible.
- The workbench uses a contained relevant-file explorer, adjustable source/context split, bottom/right runtime drawer, native menus, command palette, contextual icons, system/light/dark themes, and a 1024x720 minimum. Remove the crowded workflow strip, dead wide-window selectors, entry controls, separate format buttons, and plus/minus resizing.
- Project scope includes create, duplicate, drag/move, rename, delete, reveal/open, project-local trash, delayed autosave for every explicitly editable file, disk-conflict checks, and local crash recovery. Rename/move updates relative AMX imports transactionally; delete remains recoverable until Empty Trash.
- AMX authoring requires exact fence-aware highlighting, completion, inline diagnostics, hover, definition, references, rename, and deterministic code actions through shared parser/checker/link facts. CSV/JSON requires virtualized structured and raw editing with mapped AMX schema validation, targeting supported 100,000-row data and 100 relevant project files.
- Declared inputs use picker-backed contextual slots and persist privately by default, with explicit portable-default promotion. Report settings edit effective project defaults and current-document overrides. One Export workflow owns HTML, PDF, DOCX, and explicitly exported JSON/CSV values and may use an explicitly selected validated destination outside the project.
- Local/offline operation, no telemetry, typed main-process/worker authority, bounded/redacted payloads, atomic writes, practical keyboard/focus/contrast quality, and available-host UX acceptance remain required. Native platform release certification, Hutch, Office, license/Marketplace, report-mobile overflow, VS Code apply-time remediation, and formal WCAG certification stay separate.

## Sprint 034 Builder Findings (2026-10-01)

- CLI `--version` had drifted to `0.3.0` while root/extension package metadata remained `0.4.0`; it now reports `0.4.0`. Package metadata remains `0.4.0` because V0.5 has not been released.
- CLI diagnostics now present workspace-relative locations or an external basename, omit raw configured data paths, and redact quoted absolute paths embedded in messages. Focused tests cover external input and output paths without weakening diagnostic codes or no-write behavior.
- F4 acceptance exposed a real asset-validation gap: Sharp accepted PNG bytes under a `.jpg` suffix. `prepareReport` now rejects a decoded-format/extension mismatch as `AMX6001`; focused asset and metadata tests cover this with other missing/malformed/oversize and invalid-field cases.
- These are verified acceptance corrections, not a change to the approved V0.5 contract. The Lead Developer's subsequent direction accepts V0.5 with the listed product/visual exceptions deferred to the V0.6 backlog; this does not close the separate release-engineering gates.

## Sprint 034 Lead Developer Acceptance (2026-10-01)

- On 2026-10-01 the Lead Developer directed that V0.5 be marked completed and accepted, with pending features/fixes carried into V0.6; the product is not being released yet. This supersedes the Builder's earlier OPEN/BLOCKED recommendation.
- Record as accepted with exceptions, not as every criterion passed: F1/F3 mobile source overflow; named DOCX/native desktop visual observations; Sprint 029 native/accessibility gaps; Sprint 030 editor/analysis/accessibility gaps; and Sprint 033's resolve-time-only `WorkspaceEdit` guard. V0.6 backlog owner is the Lead Developer/project maintainers; recheck at V0.6 acceptance, calendar date TBD.
- Keep native target platforms, Hutch package/native launch, broad Office compatibility, project licensing and Marketplace publication OPEN as separate release-engineering gates. No release-ready or published claim is authorized.

## V0.5 Sprint 034 Final Acceptance Handoff (2026-10-01)

- Sprint 034 is an evidence and disposition sprint, not permission to normalize existing gaps. Use the approved F0-F6 manifest, root/desktop/extension acceptance matrix and signed Lead Developer review form. Update public docs/version metadata only after the claimed behavior has focused evidence; historical specifications remain historical.
- Require a Lead Developer decision on Sprint 033's `WorkspaceEdit` limitation: VS Code 1.85 offers resolve-time document/token/diagnostic guarding but no apply-time version precondition. Either accept it as a bounded documented exception or authorize a separate guarded command/preview remediation; do not call that criterion fully satisfied without the decision.
- Treat Sprint 029 native workflow, Sprint 030 editor proof/functionality exceptions and Sprint 032 named viewer/visual evidence as distinct V0.5 product gates. An `Approved with recorded exceptions` result requires named owners/dates/rechecks for each; otherwise state V0.5 feature acceptance is OPEN/BLOCKED.
- Maintain an independent release-engineering disposition for native targets, Hutch, Office compatibility, project license and Marketplace. Local VSIX installation and WSL2 checks remain supporting evidence only and cannot become publication or native release proof in docs.

## Sprint 033 Direct Provider Implementation (2026-10-01)

- Share the extension's existing canonical, explicit-export import traversal with read-only navigation, locating declarations by checked keyword/name tokens in the original buffer. Recompute from current open documents rather than persisting a workspace index. Match references by resolved URI and declaration-token range; withhold nested uses whose scope/location the parser cannot establish. Hover uses escaped plain text and checker-confirmed binding types only where available.
- Restrict the initial quick fix to the checker's exact `AMX3001` unknown-visualization diagnostic and one preceding visible view, with same-document-only `WorkspaceEdit` assembled after a document-version/token/live-diagnostic recheck in `resolveCodeAction`. The VS Code 1.85 edit API has no apply-time version precondition; retain this as an explicit acceptance-review limitation rather than promising stale-proof application. Local VSIX verification used `--skip-license` only after the Lead Developer approved proceeding past the known missing-license warning; no project license or Marketplace decision was made.

## V0.5 Sprint 033 Architect Handoff (2026-10-01)

- Sprint 033 owns the direct Node-host extension providers described in the approved V0.5 contract; it depends on Sprint 028, not on the Sprint 029/030 desktop acceptance or Sprint 032 viewer review. Reuse parser/checker/read-only contained module facts and extend them for unsaved dependency buffers and exact symbol identity; withhold uncertain results rather than returning guessed locations or edits.
- Limit code actions to deterministic diagnostic/range/version-checked `WorkspaceEdit` results with no auto-apply, evaluator, input load, LSP process or arbitrary filesystem writes. Extend the existing formatting/completion/diagnostic host suite, and only describe/package functionality supported by actual Extension Development Host evidence.
- The Sprint 031 shared-preparation remediation and Sprint 032 automated report work are recorded as implemented below, not as Sprint 034 Lead Developer visual approval or broad Office compatibility. Keep Sprint 029/030 product exceptions, native/Hutch release checks and unresolved license/Marketplace publication independent of Sprint 033 acceptance.

## Sprint 031 Remediation Authorization and Sprint 032 Continuation (2026-10-01)

- The Lead Developer selected Option 1: complete the Sprint 031 remediation before Sprint 032 presentation work. The accepted implementation boundary is `PreparedReport`: trusted callers prepare validated project/frontmatter identity, bounded sanitized logo bytes, final narrative substitutions and immutable ordered source/view emissions once; HTML/PDF/DOCX serialize only that value.
- `sharp@0.35.5` is selected as the local decoder/re-encoder for PNG/JPEG logo validation and metadata stripping; installed package metadata declares Apache-2.0. PDF/DOCX receive prepared PNG bytes/data only, never raw paths, `data:` values, project config, frontmatter or evaluator access. The legacy direct PDF/DOCX adapter overloads were removed to make this boundary compile-time enforced.
- Automated remediation and export checks are sufficient to continue Sprint 032 implementation under the Lead Developer authorization. Final visual review, named PDF/DOCX viewer inspection, tagged-PDF/PDF-A, broad Office compatibility, native platform/Hutch and license/Marketplace release gates are not implied and remain under their existing owners/Sprint 034 process.

## Sprint 032 Builder Gate Disposition (2026-10-01)

- Do not authorize Sprint 032 implementation from a reported Sprint 031 completion alone. The gate review verified that the current adapters lack the contract-required shared prepared model: `renderHtml.ts` directly resolves raw identity/config/assets and permits `data:` logos with silent configuration/asset fallbacks, while `reportPdf.ts` and `reportDocx.ts` separately read frontmatter and interpolate narrative.
- The remediation decision remains with the Lead Developer: assign/accept Sprint 031 work that introduces one trusted immutable identity/content preparation boundary with strict source-located validation and sanitized contained PNG bytes, then rerun the Sprint 031 acceptance; alternatively record an explicit dependency disposition naming the prerequisite owner and remediation. Until then, PDF/DOCX must not consume raw logo/report values or claim branded presentation.
- This is a dependency decision only. It does not waive Sprint 029/030 exceptions, native platform/Hutch, Office, license/Marketplace or Sprint 034 visual-review gates.

## V0.5 Sprint 032 Conditional Handoff (2026-10-01)

- Prepare Sprint 032 documentation, not unconditional implementation authorization. Sprint 031 depends only on Sprint 028 but Sprint 032 depends on accepted Sprint 031; no Builder outcome/Lead Developer acceptance has been recorded. The current direct HTML resolver and independent PDF/DOCX metadata paths cannot be treated as the approved shared validated model.
- Require a named Sprint 031 remediation/acceptance owner or explicit Lead Developer dependency disposition before Sprint 032 export work consumes identity. In particular, reject unchecked `data:`/absolute/remote logos, missing-file silent fallback and catch-to-empty invalid project config; enforce source-located strict diagnostics, sanitized contained PNG and a single prepared identity/content sequence before any export write. Do not copy present HTML behavior into PDF/DOCX or silently change the approved V0.5 contract.
- After the gate, apply resolved values through format-native pdfmake/DOCX layout with existing searchable/editable content and destination safety. Sprint 034 owns final visual review; Sprint 029/030 desktop exceptions and inherited native/Hutch, Office and license/Marketplace gates stay independently open.

## V0.5 Sprint 031 Handoff and Residual Ownership (2026-09-30)

- Sprint 031 depends on the accepted Sprint 028 contract only; the Lead Developer's Sprint 030 closeout does not impose desktop residuals on report identity/HTML. Preserve a trusted shared preparation model with one evaluated document, final narrative context, immutable view emissions and validated portable identity. PDF/DOCX presentation remains Sprint 032, CLI/docs integration acceptance remains Sprint 034.
- Close the decision questions already explicitly answered: Sprint 029-to-030 dependency was authorized without accepting Sprint 029, CodeMirror selection was approved, and Sprint 030 was closed with documented exceptions. Historical pending-question text remains as an audit trail, not a reopened decision.
- Assign unresolved Sprint 029 native picker/project/quit and populated accessibility checks to the Sprint 029 desktop follow-up and Lead Developer native review. Assign Sprint 030's unfinished AMX token coloring, static import completion/linking, revision/export UI and accessibility/test proof to a separately authorized desktop remediation follow-up before full Sprint 034 V0.5 feature acceptance; the Lead Developer must approve scope/owner before declaring those criteria resolved. Neither is made Sprint 031 scope nor silently waived by a closed sprint label.
- Keep inherited V0.4 target-native/Hutch, Office round-trip/broad compatibility, and license/Marketplace issues as separate release-owner tracks. Sprint 034 must report them independently and never call unavailable evidence passed.

## Sprint 030 Closed With Recorded Exceptions (2026-09-30)

- Lead Developer tested the integrated UI, reported the CodeMirror editor works as expected, and directed Sprint 030 to close. Record **CLOSED with acceptance exceptions**, not "all criteria passed": AMX-token coloring, pure import-aware completion/linking, full editor/UI/request-state coverage, revision-labelled export feedback and native IME/screen-reader/200%-zoom proof remain unverified or unfinished. Do not reinterpret this direction as a Sprint 029 acceptance, native release-platform approval, or Sprint 034 visual sign-off. Assign and verify these exceptions separately before a full V0.5 feature-acceptance claim.

## Sprint 030 Editor Adoption Approved (2026-09-30)

- Lead Developer reviewed the isolated CodeMirror proof, reported it worked well, and explicitly approved using it. Pin `codemirror@6.0.2`, `@codemirror/lang-markdown@6.5.2` and `@codemirror/search@6.7.2` (npm metadata MIT) in the desktop package. Replace only the workbench source textarea; keep Bun main-process analysis/filesystem/export authority and per-tab editor states. Browser proof and Lead Developer approval authorize integration, but do not certify native screen-reader/IME/platform behavior or complete Sprint 030 acceptance.

## Sprint 030 Editor Candidate Research (2026-09-30; Superseded by Approval Above)

- Keep the production textarea while proving CodeMirror in an isolated Bun/Vite spike. npm registry metadata reports MIT for the pinned core and Markdown packages, but a 612.01 kB minified / 209.97 kB gzip proof JS bundle and browser keyboard smoke check do not satisfy the required IME, screen-reader, 200% zoom, AMX-fence highlighting or Electrobun-host proof. Do not install the candidate in the desktop package or label Sprint 030 complete until those checks pass; the authorized Sprint 029 dependency disposition remains separate.

## Sprint 030 Dependency Authorized (2026-09-30)

- Lead Developer explicitly authorized Sprint 030 with Sprint 029 still OPEN despite persistent native Open Project selection failure under WSL2. Preserve the Sprint 029 picker/save/close and UX residuals for follow-up before Sprint 034 acceptance; Recent projects may support bounded WSL2 Sprint 030 authoring checks but does not prove native project selection. This disposition does not select an editor or waive its accessibility/host proof, nor does it close any V0.4 release gates. Do not run Hutch checks as a Builder verification step.

## Sprint 029 Manual Verification Direction (2026-09-30)

- Lead Developer requested no further Builder Hutch checks and will verify the desktop app manually. Treat Hutch timeout as a separate inherited release residual, not the only Sprint 029 acceptance gate; native save/close behavior and populated workbench acceptance still require evidence. Ask for the recorded manual check outcome or explicit dependency disposition before Sprint 030 implementation; do not silently close Sprint 029 or waive its unverified criteria.

## Sprint 029 Option 1 Follow-Up (2026-09-30)

- Lead Developer chose option 1, not a waiver for Sprint 030: implement and verify the native save picker and native close/quit before asking for Sprint 029 acceptance. Electrobun 2.0.1 exposes no save panel but does expose a vetoable `will-close`; route export save selection through Bun-launched OS dialogs, then validate the returned path in the existing service. Linux `zenity` is a runtime prerequisite; no new native addon or webview authority is introduced. Direct command tests do not authorize acceptance without target-host dialog and close evidence.

## V0.5 Sprint 030 Conditional Handoff (2026-09-30)

- Prepare the Sprint 030 contract and Builder artifacts now, but do not interpret the Lead Developer's Sprint 029 change approval as Sprint 029 acceptance. Sprint 029's create-new native save picker and native close/quit proof remain open; obtain an explicit Sprint 029 acceptance or dependency disposition before editor implementation. No waiver is inferred from this preparation.
- Sprint 030 must select a maintained editor only after a bounded license, bundle, keyboard/IME, selection/undo, screen-reader, zoom, reduced-motion, large-file and Bun/Vue/available-native-host proof. Reuse the existing main-process tab/revision and pure formatter/parser/checker/local-link boundary; no second AMX grammar, data loading or webview filesystem/evaluator capability.
- Run/preview/export feedback must be tied to the designated entry's unsaved buffer, project/tab/input revisions and typed RPC; late/failing responses cannot appear as current success. Continue to record Sprint 029 native workflow and V0.4 release-engineering residuals separately from Sprint 030 editor outcomes.

## V0.5 Sprint 029 Follow-Up Authorization (2026-09-30)

- The Lead Developer approved using an audited cross-platform native save picker in Bun and confirmed Save All / Discard All / Cancel on dirty project switch and quit, with a vetoable native close/quit hook. This is authorization of the existing Sprint 028 policy, not approval of an alternate typed-path fallback or relaxed acceptance criteria.
- The Bun service now preflights all known tab conflicts before Save All; the project is committed only after confirmation and successful saves. The generated Electrobun `before-quit` veto has been wired for a native prompt and guarded retry. This is direct-test evidence, not proof that all native window-close paths invoke `before-quit` on release hosts.
- The proposed `tinyfiledialogs-node@1.1.8` dependency was rejected pending cross-platform/source audit: npm publishes linux x64/arm64, Windows x64, macOS arm64 prebuilds but no macOS x64, and its package tarball has binary addons but no native source. No new dependency, platform waiver, or save-picker implementation is approved from that candidate.

## V0.5 Sprint 029 Lead Developer Approval (2026-09-30)

- The Lead Developer approved the changes made on Sprint 029. No explicit exception to the Sprint 028 contract or closure of Sprint 029's previously recorded acceptance blockers was given; retain those items as open until separately resolved or explicitly decided.

## V0.5 Sprint 029 Initial Builder Disposition (2026-09-30; See Follow-Up Above)

- No deviation from the approved Sprint 028 policy is proposed or approved. The current native picker is limited to existing paths; explicit existing-output export retains destination validation and atomic writes, but is **not** accepted as the required create-new save dialog. Preserve the existing main-process report operations for direct callers while leaving the new UI workflow blocked pending a Lead Developer-approved implementation path.
- Use the project's generated Electrobun 2.0.1 SDK for API capability checks, not the unrelated cached Electrobun 1.16.0 copy. Its `openFileDialog` decodes structured paths; it has no `saveFileDialog`. The SDK exposes a `before-quit` approval API, but its window-close/quit behavior has not been integrated or verified on a native host. Do not infer native acceptance from the WSL2 Vite/browser shim.
- The workbench retains the existing textarea as Sprint 029's basic editing surface. Main-process tabs and relative session metadata are a candidate boundary for Sprint 030, contingent on resolving Sprint 029 workflow blockers; no editor-component selection or report identity redesign was made.

## V0.5 Sprint 029 Architect Handoff (2026-09-30)

- Sprint 028's approved `docs/language-spec-v0.5.md` section 5 is normative for the desktop shell; Sprint 029 preparation is not approval to change those product rules. Extend the existing typed main-process service from one current document to per-tab state with separate active and explicitly designated entry. Run/preview/export use the entry's unsaved text, and dirty dependencies must be saved before use.
- Native dialogs return untrusted path intents. All containment, symlink, extension, conflict and atomic destination validation remains in main-process operations. Explorer listings and project/session restore must reject ignored or substituted paths. Persist local session metadata only, never text or input secrets in project files.
- The workbench shell may retain the existing basic editor surface for Sprint 029. The named full editor and its keyboard/IME/screen-reader/bundle/license proof are Sprint 030's gated choice; Sprint 031 branding, Sprint 033 VS Code tooling and Sprint 034 visual sign-off are separate.
- Preserve open native macOS 14+, Windows 11+, native Ubuntu 24.04+, Hutch package/launch, broad Office and project license/Marketplace tracks. Do not infer release acceptance from a successful direct desktop test or WSL2 evidence.

## V0.5 Sprint 028 Approved Contract Choices (2026-09-30)

- The Lead Developer explicitly approved the [V0.5 contract](../docs/language-spec-v0.5.md) and [review manifest](sprints/0028-v05-product-ux-branding-compatibility-contract/visual-review.md) on 2026-09-30. The Sprint 028 gate is satisfied for Sprints 029, 031 and 033; their own criteria remain in force. Retain version-1 `inputs`, local/per-run mapping precedence and CLI working-directory paths; add only optional portable project `report` and frontmatter `report`, with field-by-field overrides and visible source by default. CLI report commands opt in via explicit `--project-root`; no implicit discovery.
- Use strict identity validation with source JSON pointers/original YAML coordinates, fail-before-write invalid brand assets, local PNG/JPEG input with re-encoded bounded PNG embedding and canonical symlink-free project containment; effective accent fails over to neutral contrast for text/controls, not chart series. Preserve final-environment narrative, show-time snapshots, source/view order and format-native accessibility rather than pixel parity or tagged-PDF/Office claims.
- Desktop ownership: native dialogs validated after selection in main process, contained explorer and per-tab hash/dirty/conflict revisions, explicit entry for current-buffer run, no dirty dependency substitution, local-only session metadata and stale-request rejection. Direct extension providers use source-located pure facts and withhold uncertain results. Sprint 030 must prove the chosen editor rather than adopting one by name without accessibility/compatibility evidence.
- Sprint 034 runs the manifest and records Lead Developer visual approval or exceptions separately from automated tests and the inherited V0.4 native/Hutch, Office, license/Marketplace residuals. No production files or historical specs were changed in Sprint 028.

## V0.5 Sprint 028 Architect Handoff (2026-09-30)

- Prepare Sprint 028 as a contract-only Builder handoff. The master V0.5 roadmap supplies scope and compatibility defaults; its implementation-specific schema, security bounds, UI states, and review fixtures still require an authoritative reviewed contract and explicit Lead Developer acceptance. No implementation sprint is authorized by preparation alone.
- Preserve `.openamx/project.json` version-1 input mapping semantics while specifying the smallest additive portable identity schema. Report-level overrides, source locations, strict validation, safe local logo behavior, and visible-source default are normative decisions for Sprint 028 to document; unresolved policy choices must be raised before dependent implementation.
- The desktop remains main-process-authoritative through typed RPC. HTML/PDF/DOCX share evaluated report identity/content order with format-native layouts. VS Code remains pure direct Node-host providers. Do not reopen V0.2-V0.4 language semantics or infer release-engineering approval from V0.5 feature work.
- The Lead Developer visual review in Sprint 034 uses the Sprint 028 checklist and fixtures; it supplements automated checks. V0.4 native platform/Hutch, broad Office, and project license/Marketplace residuals remain separate OPEN tracks.

## V0.4 Sprint 027 Preparation

- Sprint 027 owns the final V0.4 example, documentation/version alignment, compatibility proof, CLI/extension/desktop acceptance, release-owner platform checks, and truthful final disposition. It must not add new product features or weaken a required gate.
- Sprint 026 DOCX was delivered as an approved stretch using `docx@9.8.1`; semantic OOXML inspection passed, but native Office/LibreOffice round trips and broad cross-platform compatibility remain unverified. Report this disposition without making DOCX a core gate.
- Sprint 025 implementation and tests passed, but official macOS 14+, Windows 11+, and native Ubuntu 24.04+ build/launch checks remain open, as do Hutch package/launch residuals. WSL2/Linux evidence cannot substitute for those release-owner checks.
- V0.4 may be marked `COMPLETE` only after every required core gate is directly verified. Otherwise leave release status `OPEN`, record the blocker/options and residual limitations, and do not imply a release claim.
- Preserve historical V0.2/V0.3 specifications, no-option compatibility, dependency/license notices, the unresolved project license/Marketplace status, and all exact verification evidence.

## V0.4 Sprint 026 Approval Decision (2026-09-30)

- The Lead Developer explicitly approved Sprint 026 implementation and confirmed sufficient time to bring the optional stretch into scope. The approval does not waive Sprint 025's open native platform matrix or Hutch residual and does not make DOCX a V0.4 core gate.
- The bounded comparison selects a maintained semantic DOCX generator over hand-authored OOXML for lower maintenance risk. The selected candidate must now prove Bun compatibility, local/offline generation, semantic editability, static chart-image insertion, package licensing, and inspectable OOXML structure before final acceptance.
- The adapter will consume the evaluated document and immutable `Environment.viewEmissions` through a shared report traversal. CLI and desktop entry points will reuse their existing main-process/CLI analysis and safe atomic-write boundaries.
- Final delivery must record exact dependency/runtime/OS/tool versions, license evidence, semantic package inspection, no-write behavior, supported entry points, and unverified cross-platform office compatibility.

## V0.4 Sprint 026 Delivered Outcome (2026-09-30)

- Selected and shipped `docx@9.8.1` (MIT) for semantic OOXML generation. The test-only package inspector uses `jszip@3.10.1` (MIT). The package runs in the Bun 1.4.2 root and desktop main-process pipelines on this Linux/WSL2 host.
- `src/renderer/reportDocx.ts` consumes the evaluated `OpenAmxDocument` and `Environment.viewEmissions` directly. Its output is editable WordprocessingML for headings, narrative paragraphs, bullet lists, tables, captions, and chart data; charts are static local SVG images with a required local PNG fallback. No second evaluation path or remote resource is used.
- CLI and desktop both use explicit `.docx` destination validation and atomic same-directory writes. Focused tests inspect OOXML content/order/media and verify invalid destinations, analysis failures, and existing-destination preservation.
- Exact byte identity and visual parity are not guaranteed. Native Office/LibreOffice round-trip checks and official macOS 14+, Windows 11+, and native Ubuntu 24.04+ checks were unavailable; no cross-platform compatibility claim is made. DOCX remains outside the V0.4 core gate.

## V0.4 Sprint 024 Builder Outcome

- Added the isolated typed desktop session/RPC boundary in `desktop-app/`. Main-process handlers own project root canonicalization, symlink-aware containment, safe local `.amx` listing, open/read/update/save, conflict detection, formatting, static analysis, and current-buffer HTML preview.
- Preview passes `entryText` to the existing `loadEntryModule` and renders the returned document/environment through `renderHtml`; the webview never receives filesystem or evaluation authority and never runs stale saved text.
- The workbench is a split source editor/live preview with local module navigation, dirty/conflict indicators, diagnostics, formatting, save, bounded status, and a sandboxed iframe. Sprint 025 remains responsible for input/run/result/export workflows.
- Focused verification passed: desktop payload/session contract (13 assertions), direct `bunx tsc --noEmit --skipLibCheck`, direct `bunx vite build` (625 modules), and shared renderer/module regressions (46 tests, 151 assertions). Hutch and full package/root/extension verification remain to be recorded below after execution.

## V0.4 Sprint 025 Preparation

- Sprint 025 owns current-buffer analysis/run, configuration precedence, diagnostics/status, HTML/PDF actions, safe desktop outputs, and official platform acceptance. Sprint 024's typed main-process RPC/session foundation remains the boundary; no webview authority is added.
- Desktop input precedence is per-run override, then ignored machine-local `.openamx/local.json`, then portable `.openamx/project.json`. Desktop-relative paths use the canonical project root; CLI path semantics remain unchanged. Private local paths never enter shared configuration or unbounded diagnostics.
- Current-buffer execution passes the supplied entry text plus file-backed URI through the existing loader/checker/input/evaluator path. The desktop calls the shared renderer and Sprint 023 PDF adapter after that barrier; it must not duplicate or re-evaluate core semantics.
- Run/preview/export responses are typed, bounded, and stateful. The webview remains incapable of direct filesystem, module/input loading, evaluation, shell, or PDF access. Invalid analysis and pre-rename export failures preserve no-write guarantees.
- Official acceptance targets remain macOS 14+, Windows 11+, and Ubuntu 24.04+. The WSL2/Hutch timeout residual is recorded but cannot substitute for owner checks or be silently claimed as passed.

## V0.4 Sprint 026 Preparation

- Sprint 026 is an optional stretch only. Sprint 025's native macOS 14+, Windows 11+, and Ubuntu 24.04+ acceptance remains open, so no DOCX implementation may begin without explicit Lead Developer confirmation that core V0.4 must-haves are on track and approval to spend stretch scope.
- The sprint may end successfully as `deferred` after a bounded feasibility comparison. It must not delay PDF, desktop, platform, example, or release acceptance, and DOCX must never become a V0.4 core gate.
- If delivered, DOCX reuses the shared evaluated report model and produces semantic editable headings, paragraphs, lists, tables, and static chart images locally/offline. It does not promise interactive charts, pixel parity, PDF conversion, or cross-platform office compatibility without evidence.
- Any approved entry point uses explicit `.docx` destination validation, complete pre-write preparation, same-directory temporary output, atomic rename, and existing-destination preservation on pre-rename failure. Dependencies/assets require recorded licenses and no remote content.

## V0.4 Sprint 025 Builder Outcome

- The desktop config shape is `{ "version": 1, "inputs": { "logicalName": "path" } }`; missing files mean no defaults, unknown keys and invalid values fail without modifying files. Project defaults must be relative and canonicalize inside the root. Local overrides may use absolute or project-relative paths and, on POSIX, must be owned by the current user with group/other access disabled. Per-run `name=path` values override local, then project defaults. This is a narrow desktop config contract; core/CLI semantics are unchanged.
- The workbench runs and previews the captured current buffer through `loadEntryModule` with the existing module, input, checker, evaluator, renderer, and PDF paths. It reports bounded diagnostics, omits declared inputs from the result summary, caps primitive strings and summary count, and represents collections/records only by count/kind. Late UI responses are ignored after a buffer or newer request revision.
- HTML/PDF output destinations are explicit project-root paths with existing parents, exact lowercase suffixes, symlink/conflict checks, and same-directory atomic writes. PDF calls `preparePdfReport`/`serializePdfReport` and the shared atomic PDF writer; no report/evaluator logic is duplicated.
- Configuration precedence, malformed config, POSIX local permissions, JSON/CSV data validation, aggregate/fail-fast errors, private-path redaction, current-buffer/import behavior, HTML/PDF success, symlink/path rejection, and existing-output preservation are covered by `desktop-app/tests/rpc-contract-check.ts`.
- DOCX was not implemented or authorized; it remains a non-blocking stretch for separate approval. No project license was selected and no Marketplace publication was attempted. Roboto's Apache 2.0 notice remains required for redistribution of bundled fonts.
- The official platform matrix remains open. Ubuntu 24.04.4 under WSL2 is supporting evidence only; package-script Hutch stalls and this environment do not verify native Ubuntu, macOS 14+, or Windows 11+.

## V0.4 Sprint 024 Preparation

- Sprint 024 evolves the isolated Electrobun 2.0.1 + Bun + Vue + shadcn-vue spike into a desktop foundation. It owns file/project open, safe navigation, dirty/save/conflict state, editor services, split live preview, and typed main-process RPC; Sprint 025 owns input/run/result/export workflows.
- The current buffer is authoritative for formatting, diagnostics, and preview. File-backed entry URIs remain required for local imports and containment-sensitive operations; untitled buffers may be edited/diagnosed but must receive an explicit limitation for project operations.
- All filesystem, canonical path/containment, module analysis, rendering, and future PDF adapter calls remain in the Bun main process. The webview receives bounded typed payloads only and cannot evaluate AMX or access files directly.
- Reuse Sprint 023's exported PDF adapter later, but do not add PDF export UI or run/input mapping workflows in Sprint 024. Preserve root and extension independence.
- Sprint 020 Option 2 remains the accepted desktop spike disposition: Hutch scripted prepare/build/dev reliability and persistent WSL window verification are residuals, not passed platform evidence or permission to change frameworks.

## V0.4 Sprint 023 Builder Outcome

- Added the shared typed `preparePdfReport`/`serializePdfReport` adapter in `src/renderer/reportPdf.ts`. It consumes the already evaluated `OpenAmxDocument` and `Environment.viewEmissions`, preserves document/source/show order, renders final-environment narrative interpolation, visible formatted AMX source, tables, static SVG charts, textual chart data, repeated table headers, A4/18 mm layout, page numbers, and the explicit `<!-- page-break -->` report marker. It never reads modules/inputs or evaluates AMX.
- Added `export pdf <input> --out <path>` through the existing loader path. Destination validation rejects non-lowercase extensions, missing parents, entry/input conflicts, symlinks, and non-regular destinations before analysis. PDF bytes are fully serialized before a same-directory temporary write, `sync`, close, and atomic rename; temporary files are removed on failure and existing destinations are preserved before rename.
- Dependency evidence: root `pdfmake@0.3.11`, `pdfjs-dist@6.3.289`; runtime evidence Bun 1.4.2, Node 24.20.0, Linux x64 under WSL2. pdfmake package `LICENSE` is MIT. Bundled Roboto files are `Roboto-Regular.ttf`, `Roboto-Medium.ttf`, `Roboto-Italic.ttf`, and `Roboto-MediumItalic.ttf`; authoritative Roboto source license evidence is Apache License 2.0 at `https://github.com/googlefonts/roboto/blob/main/LICENSE`. The package does not include a separate font license file; redistribution requires retaining the Apache notice with any shipped font assets.
- Focused evidence: `bun test tests/reportPdf.test.ts tests/pdfCli.test.ts` passed (5 tests, 23 assertions); the production fixture inspected a 2-page table with repeated `Asset` headers, 55 rows, searchable chart title/description/data, an explicit page break, page number `1 / 2`, and stable extracted page/text content across repeated preparation. A valid CLI smoke export produced 15,889 bytes. Full `bun run build && bun test` passed with 184 tests, 754 assertions, 0 failures; `git diff --check` passed.
- Limitations and boundary: exact PDF bytes are not claimed deterministic because pdfmake metadata identifiers vary; deterministic extracted content/layout properties are asserted. PDF/A, tagged accessibility, pixel parity, cross-platform font metrics, native Ubuntu, macOS, and Windows acceptance remain unverified; evidence is Linux/WSL2 only. Permission-denial tests were not claimed because the available test environment does not provide a portable permission failure boundary. Sprint 024/025 should call the typed adapter from main-process RPC with a file-backed entry path/current text and validated mappings; no desktop UI/RPC code belongs here.

## V0.4 Sprint 023 Preparation

- Sprint 023 owns the shared offline PDF adapter, additive `openamx export pdf` command, destination safety, report layout, and PDF evidence. Desktop UI/RPC integration remains Sprints 024–025; the adapter must be independently callable by the future main process.
- Use pdfmake 0.3.11 as the lead engine selected by Sprint 020. Chrome remains comparison evidence only, not a hidden runtime fallback. Verify production Bun compatibility and font redistribution terms before embedding fonts; replace bundled Roboto files if their terms cannot be established.
- Consume Sprint 022's ordered static view/data representation and `ViewEmission` snapshots. Do not re-evaluate AMX or read modules/inputs again during report generation. Interactive HTML state does not enter PDF output.
- PDF writes use complete preflight/preparation, a same-directory temporary file, close/flush, and atomic rename. Invalid destinations use AMX6001; layout, serialization, engine, and filesystem failures use AMX6002; existing destinations survive pre-rename failures.
- Preserve existing `run`, `render`, named JSON/CSV output, and V0.2/V0.3 behavior. DOCX remains optional and non-blocking; no desktop or platform acceptance is part of Sprint 023.

## V0.4 Sprint 022 Builder Outcome

- Rendered views from the loader-provided immutable emissions grouped by `documentNodeIndex`; source listings remain the first content at each executable fence, followed by emissions in statement order. Reports without emissions preserve the historical HTML bytes.
- Kept the browser layer dependency-free and offline: inline CSS/JavaScript, JSON payloads escaped for script context, semantic tables, local SVG chart graphics, and textual data alternatives. Interactive table state only changes DOM presentation; print markup is a separate original-order representation.
- Typed table sorting compares captured values directly, keeps nulls last in both directions, and uses source indices for stable ties. Labels, values, titles, descriptions, SVG text, source, and script payloads are escaped. No new chart kind or AMX checker rule was introduced.
- Direct providers remain the existing architecture. V0.4 completion adds source-visible view names and view keywords/options; module analysis treats view declarations as namespace occupants. Runtime/input evaluation remains outside editor analysis.
- Verification: root `bun test` passed with 179 tests and 727 assertions; extension host passed 12 tests on VS Code 1.85.0; browser interaction verified numeric sort and filter state in the integrated browser. The only implementation correction found by full regression was removal of an extra no-view HTML newline; the later browser check found and fixed DOM row reordering.

This file records key technology choices, architecture decisions, scope limitations, and other material decisions made during the project. Updated by every sprint.

## V0.4 Sprint 022 Preparation

- Sprint 022 consumes Sprint 021's immutable `ViewEmission` snapshots by document node/statement position, appending views after the owning fence's existing visible formatted source; the renderer must not evaluate the CLI's already-loaded environment again. Narrative interpolation remains final-environment based.
- Provide browser-interactive, accessible offline HTML and original-order static print content now; PDF composition/command and production font approval remain Sprint 023. Table sorting/filtering/pagination must not change the captured snapshot or the print content.
- Extend the existing direct VS Code providers for pure-buffer formatting/completion/static diagnostics. Runtime input-validation failures, including `AMX4003` label-length mismatches, remain outside editor diagnostics.
- Sprint 020 Option 2 closure is recorded. The deferred Hutch command reliability and persistent WSL window proof stay desktop residuals, not a change to Sprint 022 or platform acceptance claims.

## V0.4 Sprint 021 Preparation

- Lead Developer approved Sprint 020 closure under Option 2 on 2026-09-29 and authorized Sprint 021 implementation. Accept the direct native Bun RPC launch proof for this gate while explicitly retaining Hutch scripted prepare/build/dev reliability and persistent WSL window verification as unverified residuals. This does not remove the desktop must-have or claim full desktop acceptance.
- Lead Developer selected `AMX4003` for runtime scalar chart label/value length mismatches. The check occurs at `show` and reports the view and labels-option location before rendering, serialization, or any output write.
- Sprint 021 owns the typed visualization AST, parser, checker, runtime snapshots, and the direct record-constructor-in-`match` conformance fix. Interactive/static HTML and editor support remain Sprint 022; PDF and desktop production workflows remain later sprints.
- Keep `show` emissions separate from final-environment narrative interpolation and existing V0.3 plain-object evaluation output. Type and source-order validation precedes input loading; runtime-only list-length validation precedes rendering and writes.
- Sprint 021 implementation outcome (2026-09-29): added source-located table/chart/show AST and parsing, static typed-shape/field/option/name/placement checks, entry-only view enforcement, and frozen show snapshots ordered by original document node and statement. Fixed match-brace scanning so direct record constructors in arms parse and typecheck without changing first-match/lazy evaluation. `evaluateDocument` retains its plain-object shape; the loader exposes `viewEmissions` separately. No HTML, PDF, editor, or desktop production workflow was added.
- Verification passed: focused table/show parser (1 test); match parser/checker regression (2 tests); focused checker, cross-fence runtime snapshot, module-boundary, and CLI no-write/pre-input-barrier tests; root `bun run build`; full `bun test` (176 tests, 710 assertions); and `git diff --check`. No further contract deviation beyond the approved AMX4003 runtime diagnostic clarification.

## V0.4 Sprint 020 Preparation Decisions

- Sprint 020 owns the authoritative V0.4 language/export contract and bounded feasibility evidence. Production visualization work remains in Sprints 021–022, production PDF export in Sprint 023, desktop workflows in Sprints 024–025, and release acceptance in Sprint 027.
- Preserve V0.3 document, CLI, module, input/output, HTML, and VS Code behavior by default. Any compatibility exception requires explicit Lead Developer approval and migration guidance.
- The core stays general-purpose. The desktop prototype is isolated under `desktop-app/` and must reuse core APIs. The desktop webview receives only narrow typed RPC; filesystem access, module/input resolution, execution, and export stay in the main process.
- The V0.4 plan selects Electrobun + Vue + shadcn-vue for the prototype and requires local/offline PDF generation. Sprint 020 must prove and pin tested versions; no PDF engine or charting library is preselected.
- DOCX remains an optional stretch, not a V0.4 core gate. Its exact disposition follows export-spike evidence and core schedule risk.
- Do not reduce tables/charts, report-ready PDF, or the working desktop prototype based on a feasibility result alone. A concrete blocker and options go to the Lead Developer for approval before scope changes.
- The active environment is Linux. macOS 14+, Windows 11+, and Ubuntu 24.04+ release-owner build/launch checks remain required later and must not be inferred from this sprint's Linux evidence.

## V0.4 Sprint 020 Builder Outcomes

- Adopt the V0.4 contract in `docs/language-spec-v0.4.md`: entry-only named table/chart declarations, top-level `show` snapshots at source position, the specified typed-list shapes, deterministic accessible HTML behavior, static print views, and additive activation that preserves V0.2/V0.3-only documents.
- Select pdfmake 0.3.11 (package metadata MIT) as the Sprint 023 lead after its Bun/Linux offline proof generated a searchable two-page PDF with headings, all 24 table rows, an inline SVG chart, and a forced appendix page break. Keep Chrome 152.0.7977.82 as a comparison only. The pdfmake package has no separate license file beside its bundled Roboto fonts, so verify redistribution rights or replace those fonts before production. Proof versions, commands, limitations, and output measurements are in `planning/sprints/0020-v04-product-language-contract-architecture-spikes/spike-results.md`.
- Direct core reuse is selected for file-backed unsaved entry text: the loader parses an optional in-memory entry override while keeping canonical filesystem modules, containment, inputs, checking, and evaluation on the existing main-process path. The focused tests passed without changing the saved entry.
- The isolated prototype uses Electrobun 2.0.1 with Bun, Vue 3.5.41, and shadcn-vue 2.8.2. shadcn aliases now resolve source-owned `src/mainview/components` and `src/mainview/lib`; `.hutch/devkit` is only for the Electrobun SDK. Direct typecheck and Vite webview build pass. A generated native bundle launched with the WSL software-rendering workaround, showed a 720x520 window, and logged typed RPC requests to Bun 1.4.0. Hutch prepare/build/dev package tasks still time out after config serialization, and the app later exited cleanly; keep the desktop acceptance gate open for review.
- The app tsconfig no longer extends the generated `.hutch/devkit/tsconfig.json`; it defines explicit relative SDK API aliases plus an app-source `@/*` alias and omits deprecated `baseUrl`. Direct typechecking passes. Hutch prepare still times out with this change, so the stall is independent of the shadcn/.hutch alias mismatch.
- This is a must-have verification blocker, not approval to reduce desktop scope or change frameworks. Keep Sprint 020 blocked for Lead Developer review; options and platform matrix are recorded in the spike results. No production visualization, PDF export, or desktop workflows were started.
- DOCX is not justified by the PDF proof: editable document generation was not tested. Keep it optional and non-blocking; do not start Sprint 026 without a separate approval after the core must-haves are on track.

## v0.1 Core Decisions (from Master Plan)

- **Package manager**: bun is the primary and required package manager for v0.1. All scripts and instructions use bun. "npm install" wording in the language spec is treated as illustrative only. Cross-package-manager support (npm, pnpm, yarn) is not tested or guaranteed in v0.1.
- **Language / runtime**: Plain TypeScript (no Langium in v0.1). Langium is deferred to Phase 10 (full mono-repo language work).
- **Parser approach**: Hand-written recursive descent for statements + Pratt parser for expressions. No parser combinators or external parsing libraries for the core language in v0.1.
- **Lists + aggregates**: Included in v0.1 scope. `sum`, `min`, `max`, `mean` must work with list literals `[1, 2, 3]`.
- **Conditionals**: Only single-line `if E then E else E` is required in v0.1. Chained `else if` is a documented limitation.
- **Power operator associativity**: `^` is right-associative.
- **Renderer output**: Full standalone HTML document for `openamx render`. Document title comes from frontmatter `title`.
- **Markdown handling**: Use `marked` (or equivalent) only for narrative blocks. `let` declarations must never appear in rendered output.
- **Diagnostics**: Basic but clear. Use AMXxxxx error codes + file/line/column for undefined variables and similar errors. Source locations should be present on AST nodes from the beginning.
- **Project layout for v0.1**: Single package at the repository root (matches language-spec-v0.1.md section 5). Full mono-repo structure is planned for Phase 10+.
- **Architecture principles**:
  - Simple, modular, general-purpose core.
  - No Asset Management domain concepts inside the parser, AST, runtime, or renderer.
  - Explicit AST.
  - Source order is preserved.
  - Parser / runtime / renderer are cleanly separated.
- **Template fixes**: The 0000-sprint-template/handoff-prompt.md contained outdated references (".continue/rules", "e-lang"). These are corrected in the Sprint 001 handoff-prompt.md.
- **Scope discipline**: Strictly limited to language-spec-v0.1.md sections 1-18. Section 4 items remain explicitly out of scope for v0.1.
- **Style**: Simple, readable, maintainable code. No premature optimization.

## CLI Library Choice

- Confirmed: `cac` is the CLI library for the v0.1 prototype.
- It is used to provide a simple, Bun-friendly command surface for `render` and `run` with built-in help and version support.
- The CLI remains a thin orchestration layer over the existing parser, evaluator, and renderer outputs.

## Language Spec Location

- Authoritative copy currently lives in `.agents/language-spec-v0.1.md`.
- Per spec suggestion it "wants" to live at `docs/language-spec-v0.1.md`.
- Decision: keep authoritative copy in `.agents/` for now (planning/controlled). A copy or symlink decision can be made later if needed. Record any move here.

## Renderer Testing Strategy

- For Sprint 005 and v0.1: renderer tests use explicit expected HTML string matches (or strong contains + structure assertions) for core cases: headings, paragraphs, bullets, let omission, {{var}} and {{expr}} substitution, and stable document shape. This choice keeps tests self-documenting, reviewable in the same file, and avoids snapshot maintenance for the small v0.1 surface.
- "Stable output" means deterministic rendering: source order preserved, no non-determinism from marked or substitution, consistent formatting for primitives.
- marked is used for narrative MD blocks after {{ }} substitution; tests assert on the final combined HTML (title, body content) rather than internal marked details.
- If the rendered surface grows substantially after v0.1, snapshot testing may be re-evaluated.

## Source Locations

- Implement `SourceLocation` on all AST nodes from the start (supports diagnostics and future IDE features).

## Future Phases (Documented for Visibility, Explicitly Excluded from v0.1)

- Full Langium-based language implementation (Phase 10)
- Mono-repo package structure
- Imports (CSV, JSON, .amx)
- Units, currency, formatting, charts, tables
- Asset-management domain libraries and ISO 55001 schemas
- Visual editor, VS Code extension
- Multi-file packs, package manager, approval workflows, knowledge graph, AI-assisted authoring

All of the above are recorded here so that Builders and future sprints do not accidentally expand v0.1 scope.

## V0.2 Language Decisions (Sprint 007)

- **Breaking migration**: Only declarations inside executable `amx` fenced blocks are code. Bare V0.1 `let` lines outside those blocks are narrative; no compatibility execution mode is provided.
- **Executable fence recognition**: The info string is case-sensitive and, after trimming whitespace, must equal exactly `amx`. Openers use a backtick run of at least three characters with zero to three leading spaces. A matching closer uses at least the opener's number of backticks and has no trailing non-whitespace text. Other Markdown fences and their contents stay non-executable narrative.
- **Statement and match-arm separators**: Newlines separate statements and match arms. Semicolons are not separators. A braced construct may span lines; expressions do not implicitly continue across a newline outside a braced construct.
- **Match syntax**: `match <expression> {` followed by one arm per line in the form `case <number|string|boolean literal> => <expression>` and exactly one `default => <expression>`, then `}`. Cases are tested in source order and the first match wins; `default` is the fallback if no case matches. The `default` arm may appear anywhere among the arms.
- **Source locations**: Lines and columns are 1-based positions in the original document, including front matter and fence delimiters. Columns count UTF-16 code units to align with TypeScript and VS Code editor positions.
- **Sprint 007 parser representation**: Document nodes preserve narrative and represent each executable fence as an `executableCodeBlock` containing raw source and statement nodes. Sprint 007 parses declarations only and does not execute blocks.
- **Sprint boundaries**: Sprint 007 establishes the complete V0.2 contract and parses fenced declarations only. Assignment, `+=`, ranges, loops, and `match` implementation are deferred to Sprints 008–009; execution, formatting, rendering, and final-environment interpolation are deferred to Sprint 010.

## V0.2 Sprint 008 Decisions

- **Mutable declaration and assignment semantics**: First `let` introduces a binding; repeated `let` updates it. `=` and `+=` require an existing binding. `+=` uses the existing V0.1 `+` semantics. Undefined reads and writes use AMX1004.
- **Ranges**: `[start to end]` evaluates finite integer bounds and yields an inclusive sequence with step one, ascending or descending; equal bounds yield one value. Explicit list literals remain unchanged. No explicit step syntax is added.
- **Loop context and returns**: `for` in statement position is a side-effecting loop with no `return`. `for` in expression position requires exactly one `return expression`, collects its value once per iteration, continues later body statements, and evaluates to `[]` for empty input. `return` is invalid elsewhere and is not an early exit.
- **Loop scope**: The iteration variable shadows an existing binding while the loop runs and is restored when the loop exits, including error exit; it is rebound on each iteration. Other declarations and mutations use the caller's shared environment and persist after the loop.
- **Loop limits**: Only lists and ranges are iterable. Nested loops, `break`, `continue`, and range steps remain unsupported. The evaluator can run a statement list with a supplied `Environment`; Sprint 010 still owns document-wide code-block order and final-context rendering/interpolation.
- **Sprint 008 boundaries**: `match` remains Sprint 009. No renderer, CLI, extension, or domain-specific changes are included.

## V0.2 Sprint 008 Implementation Outcomes

- The statement-list evaluator accepts a caller-supplied `Environment`; declarations and ordinary assignments in loop bodies mutate that environment, while `for` temporarily shadows and restores only its iterator in a `finally` path.
- Expression-form `for` is parsed as a normal expression atom, including within other expression positions such as function arguments. Its single `return` value is collected per iteration and does not stop later body statements.
- Runtime diagnostics use AMX1005 for invalid range bounds, AMX1006 for non-list loop values, and AMX1007 for a return reaching runtime outside a valid expression-loop context. Undefined reads and writes continue to use AMX1004.
- Sprint 008 did not add document-wide block evaluation, rendering changes, `match`, dependencies, or other deferred language features.

## V0.2 Sprint 009 Decisions

- **Match placement and syntax**: `match expression { ... }` is a value expression. Each arm occupies one line and uses `case <number|string|boolean literal> => <expression>` or `default => <expression>`. Negative numeric literals are accepted; non-literal patterns are not.
- **Default cardinality**: Exactly one `default` arm is required and may appear anywhere. Zero or more case arms are allowed; a default-only match is valid.
- **Selection semantics**: Evaluate the scrutinee once; compare literal cases by strict type-and-value equality without coercion; evaluate cases in source order and select the first match. Duplicate literal cases are legal and the first wins. Evaluate only the selected branch, or default if there is no match.
- **Deferred features**: Guards, destructuring/richer patterns, fallthrough, match statements, and document-wide execution/rendering remain out of scope. Match is available to the expression parser/evaluator for later Sprint 010 interpolation integration.

## V0.2 Sprint 009 Implementation Outcomes

- Match nodes retain case arms in source order and store the sole default expression and its arm location separately. Parsing rejects absent/duplicate defaults and non-literal cases at original-document locations.
- The runtime evaluates the scrutinee once, compares primitive literal values with strict equality, and evaluates only the selected branch. Sprint 010 still owns document-wide orchestration, interpolation, and rendering.

## V0.2 Sprint 010 Decisions

- **Canonical formatter scope**: Format executable block layout only. Normalize line endings to LF; trim boundary blank lines and trailing horizontal whitespace; preserve interior blank lines and all intra-line expression/source text; use zero top-level indent and two spaces per braced `for`/`match` body; keep open braces on headers and dedent closing braces; nonempty output ends with one LF, empty output remains empty.
- **Formatter contract**: Formatting is deterministic, idempotent, and must produce parser-valid V0.2 source. Do not rewrite operators, precedence, string quoting, or match-arm ordering.
- **Document execution**: Only executable code-block statements run, in source order, once each, using one shared `Environment`. Keep the `evaluateDocument` plain-object result compatible and expose/reuse one evaluator path for the renderer's final environment.
- **Render ordering**: Execute all code blocks before rendering narratives. Then assemble rendered nodes in source order; narrative placeholders use final environment state, while code blocks display their formatted source at their original position.
- **Code display**: Render block content (without fence delimiters) as an escaped `language-amx` code element. Never run Markdown, HTML interpretation, or interpolation on executable source.
- **Legacy test fixtures**: Update test helpers that turn bare V0.1 `let` lines into executable top-level nodes. Do not add compatibility behavior for bare declarations outside `amx` fences.
- **Sprint boundary**: No CLI, example, VS Code extension, or V0.3 work; extension work is Sprint 011.

## V0.2 Sprint 010 Implementation Outcomes

- `evaluateDocumentEnvironment` evaluates each executable block's parsed statements once in source order with one shared `Environment`; `evaluateDocument` still returns the plain-object bindings API.
- `renderHtml` executes the document before rendering, resolves narrative interpolation against the final environment, and emits formatted executable source as HTML-escaped `language-amx` code at its document position.
- Evaluator and renderer fixture helpers now construct executable code-block AST nodes. Bare declaration narrative and ordinary Markdown fences remain non-executable; no production compatibility path was added.
- No language/runtime contract deviations were needed.
- Verification: formatter suite passed (3 tests); focused evaluator/renderer suites passed (70 tests); `bun run build` passed; final full `bun test` passed (96 tests, 261 assertions). Repeated renders remain deterministic, and executable source is escaped before HTML assembly.

## V0.2 Sprint 011 Decisions

- **Extension architecture**: Add a focused `vscode-extension/` package; keep the root TypeScript/Bun project layout. Use direct VS Code providers, not a separate LSP server.
- **Extension runtime**: The extension runs in the supported Node-based VS Code extension host and bundles the pure core parser/formatter APIs. Bun remains the main project's package manager/runtime; extension runtime code must not call Bun APIs.
- **Editor buffer parsing**: Add a pure text-buffer parser shared with `parseDocument(path)` so providers can analyze unsaved content without disk I/O or duplicated fence recognition.
- **Provider scope**: Format only `amx` fence contents; complete keywords, standard-library functions, source-order-visible document variables, and the active loop iterator; publish parser diagnostics with document-relative source positions. Runtime diagnostics and richer language features are excluded.
- **Packaging**: Use publisher identifier `EngineersTools`; build and locally install a Marketplace-ready VSIX. Do not publish/upload during V0.2.
- **Verification**: Define extension-local install/build/test/package commands, exercise providers in an Extension Development Host, and verify local VSIX installation.

## V0.2 Sprint 011 Implementation Outcomes

- `parseDocumentText(content)` now shares front-matter and fenced-document parsing with `parseDocument(path)`; the path API still reads through Bun and delegates after reading.
- The extension bundle targets Node 18 and imports the shared parser/formatter. Bundle inspection found no Bun runtime reference. The extension engine range is `^1.85.0`, and the host suite ran on VS Code 1.85.0.
- Completion uses parsed statement order and active loop-body ranges; parser diagnostics map original 1-based UTF-16 locations to VS Code positions. Formatting adapts canonical block output to the document EOL so CRLF documents remain idempotent without touching surrounding text.
- Host-only test files use a non-Bun discovery suffix so the unchanged root `bun test` remains isolated from VS Code API tests.
- Verification passed: `bun run build && bun test` (97 tests, 265 assertions); extension `bun install`; `bun run test` (3 Extension Development Host tests); `CI=1 bun run package` (6 VSIX files, 61.67 KB); `bun run install-local`; CLI listing confirmed `engineerstools.openamx-vscode@0.2.0`. The final installed VSIX also passed all 3 host tests against a real `.amx` file; malformed front matter, bare declarations, and ordinary fences produce no extension diagnostics.
- `vsce` reported no repository license file and required confirmation to package. The local artifact was produced and installed; no license was inferred or added, and publication remains deferred pending the project license decision.

## V0.2 Sprint 012 Decisions

- **Acceptance examples**: Use `examples/transformer-strategy.amx` for the Power Transformer Failure Mode Analysis and add `examples/asset-fleet-risk-analysis.amx` for the asset-fleet Risk Analysis. Keep all domain concepts in prose and ordinary values; the core remains general-purpose.
- **Acceptance proof**: Tests parse the actual example files and assert named final values plus rendered outputs. Checked-in `.html` artifacts are regenerated by the production CLI. The examples collectively prove mutation, loops/ranges, match, visible formatted source, and final-environment interpolation after a later block mutation.
- **Documentation**: Replace stale V0.1-only README content with the V0.2 install/build/test/CLI/migration/examples/limitations/extension guide. Keep `docs/language-spec-v0.2.md` authoritative and align extension commands with the verified package scripts.
- **Ordered V0.3 roadmap**: (1) tables/charts; (2) units/currency; (3) reusable/imported `.amx`; (4) Asset Management domain libraries; (5) data imports; (6) Word/PDF export; (7) multi-file workflows; (8) richer validation; (9) AI-assisted authoring. None is in Sprint 012 scope.
- **License and publication**: No license file exists; `vsce` required confirmation for local packaging. Do not infer or add a license without project authorization. Marketplace publication is outside V0.2 and requires an explicit license decision/file.
- **Closure gate**: Mark V0.2 acceptance complete only after root build/tests, both examples' end-to-end render/run checks, extension host tests, VSIX packaging, and local installation pass; accurately record any unavailable check or deviation.

## V0.2 Sprint 012 Implementation Outcomes

- The transformer FMEA uses severity [8, 6, 9] times occurrence 3 to produce [24, 18, 27], aggregate 69 and post-inspection score 60. The fleet uses inclusive levels [1 to 3] times five to produce [5, 10, 15], aggregate 30 and post-adjustment score 35. Its unmatched literal case selects the default decision. Both documents use final-environment interpolation before the later mutation block. Checked-in HTML is generated by the production CLI and compared exactly with renderer output in tests.
- Acceptance found that interpolated string values containing `<north>` were sent to Markdown unescaped, allowing computed values to inject raw HTML even though executable source was already escaped. The only runtime deviation in Sprint 012 is a one-line renderer fix escaping the substituted value before Markdown parsing. A real-file regression asserts escaped narrative/source and absence of raw `<north>`; the V0.2 spec records this clarified output contract. Core syntax, evaluation and extension behavior are unchanged.
- Root verification passed: `bun install`, `bun run build`, `bun test` (100 tests, 294 assertions), all three render scripts, and both domain example `run` commands. Extension verification passed: `bun install`, `bun run compile`, `bun run test` (3 host tests, VS Code 1.85.0), `CI=1 bun run package` (6 files, 61.74 KB), `bun run install-local`, installed extension listing (`engineerstools.openamx-vscode@0.2.0`), and an installed-VSIX host rerun (3 tests). No license was selected or added; `vsce` required a yes confirmation even with `CI=1`. Marketplace publication remains blocked on an explicit project license decision/file and was not attempted.

## V0.3 Sprint 013 Contract Decisions

- **Compatibility**: V0.3 is additive to V0.2. Existing fenced documents and no-option `run`/`render` calls retain behavior; V0.1 bare declarations remain narrative.
- **Type model**: Use primitives, named records, lists, and nullable `T?`; omit `any`, general unions, implicit nullability, and uninitialized declarations.
- **Records**: `field?: T` controls construction presence and `T?` controls nullability. Optional fields without defaults must be nullable and materialize as `null`; defaults are literal, checked, and copied per instance.
- **Purity**: Functions are typed, expression-bodied, non-recursive, and limited to parameter, earlier/imported-function, and standard-library references. They cannot capture document values or mutate shared state.
- **Modules**: Imports are explicit names from relative `.amx` paths inside the entry directory tree. Dependencies use source-order DFS, evaluate once, and reject cycles.
- **Data boundary**: Entry-only logical inputs map through repeated CLI `--input name=path`; AMX has no filesystem API. JSON is recursive; CSV is scalar-field record lists only, with no JSON-in-cell convention.
- **Validation/output**: Aggregate validation is deterministic by default; `--validation fail-fast` stops at the first ordered failure. Exported entry-module values are selected by `--output name=path`; JSON is recursive and CSV is shallow record-list only.
- **Asset library**: The six initial Asset Management records live in opt-in `./libraries/asset-management.amx`, never as core defaults.

### V0.3 Sprint 013 Contract Details

- **Checker activation**: A V0.3 declaration/construct, V0.3 module-graph feature, or V0.3 CLI option activates parse/link/type checking for the complete reachable program before evaluation. A V0.2-only document with no V0.3 options bypasses the new checker, preserving its V0.2 behavior.
- **Type compatibility**: Types are nominal for records, exact otherwise, with only non-null-to-nullable and corresponding list-element widening. Checked V0.3 operators do not use V0.2 runtime truthiness or scalar-to-number coercion. DateTime literals are contextually accepted only when valid RFC 3339 wire strings; equality preserves exact wire-string semantics.
- **Construction**: Omission is accepted for optional or defaulted fields. Defaults win when present; otherwise an omitted optional field materializes as null and therefore must be nullable. Unmarked fields without defaults are required. Literal list/record defaults are copied per construction.
- **Computed validation**: Inputs aggregate/fail-fast in deterministic declaration/data order. A computed record reports all invalid fields in declaration order in aggregate mode or its first invalid field in fail-fast mode; evaluation stops at that invalid construction in either mode rather than propagating an invalid value.
- **Static operations**: V0.2 operators/statements receive explicit types; V0.3 matching is restricted to non-null scalar cases, and standard-library signatures are fixed. Loops retain V0.2 runtime behavior; new bindings introduced only inside a loop are not definitely available afterward.
- **Module/data/output contract**: Relative slash-separated `.amx` paths are canonicalized and constrained to the entry directory tree. Inputs are entry-only. JSON rejects duplicate keys and maps recursively; CSV supports scalar record lists, with unquoted empty as nullable null and quoted empty as empty String. Output mappings select only exported entry `let` values; deterministic serialization precedes writes.
- **Diagnostics**: Stable AMX3001-3005, AMX4001-4003, AMX5001-5003, and AMX6001-6002 assignments, ordering, phase barriers, and source/data context are part of the contract.
- **Asset Management**: The six schemas are initial shape contracts only. They express no severity/likelihood scale, score formula, or other domain validation; domain review is required before the library is treated as stable.

### V0.3 Sprint 013 Builder Outcome

- Verification on 2026-09-29: `bun run build` passed; `bun test` passed (100 tests, 294 assertions, 0 failures); `git diff --check` passed. No product implementation files were changed.

## V0.3 Sprint 014 Preparation Decisions

- **Implementation slice**: Sprint 014 owns records, typed bindings, null, record access, runtime record values, and full static checking of activated programs. Functions/modules/library, inputs/validation, and outputs remain in Sprints 015-017.
- **Checker integration**: The checker is a pure document-level phase run before existing evaluation. It activates only under the V0.3 activation rule, preserving V0.2-only truthiness and mixed-list behavior.
- **Runtime boundary**: Runtime work materializes and accesses valid record values; it does not implement file-input validation, module values, serialization, or domain constraints.
- **Contract consolidation**: The completed V0.3 specification contains a duplicated obsolete leading draft. Sprint 014 may remove that duplicate only, retaining the later complete contract text without a semantic rewrite.

## V0.3 Sprint 015 Preparation Decisions

- **Function runtime**: User functions are callable definitions evaluated through parameter-only call frames, not closures over a mutable `Environment`; this enforces the contract's capture and mutation prohibition.
- **Module boundary**: A focused loader owns all local-path filesystem access. It resolves the complete graph before evaluation, uses source-order DFS, and exposes only explicit exports to isolated importers.
- **Export scope**: Exports are needed for module visibility now; CLI output selection and serialization remain exclusively Sprint 017.
- **Asset library**: Create `libraries/asset-management.amx` as a local opt-in module containing exactly the six approved structural schemas, with no calculations or domain constraints.

## V0.3 Sprint 016 Preparation Decisions

- **Data boundary**: Input paths are parsed by the CLI and data files are read only by focused loader/validator support. Validated values enter the entry environment before evaluation; imported modules cannot declare inputs.
- **CSV implementation**: Use a proven RFC 4180 CSV parser rather than split-based parsing. Nested records/lists and JSON-in-cell remain explicitly unsupported.
- **Diagnostic behavior**: Input mapping/read failures are AMX4001, malformed JSON/CSV is AMX4002, and shape/nullability/conversion failures are AMX4003. Aggregate and fail-fast share one deterministic traversal order.
- **JSON duplicate keys**: Reject duplicates rather than accepting JavaScript parser last-key-wins semantics; retain data-path/location context whenever the parser exposes it.

## V0.3 Sprint 017 Preparation Decisions

- **Output visibility**: Only explicit entry-module exported `let` values are output-selectable. Module exports enable reuse but do not make imported/private names CLI outputs.
- **Serialization boundary**: Typed values are serialized completely in memory before destination writes. JSON/CSV formats preserve declaration-order type metadata; arbitrary object keys do not establish a CSV shape.
- **Write ordering**: `render` produces/serializes HTML and exports before writing any destination, writes HTML first, then exports in option order. Filesystem failures use AMX6002 and may leave prior writes intact.
- **CSV scope**: CSV output is limited to typed scalar-field record lists, including empty lists. Null and empty-string cells remain distinct per the V0.3 contract.

## V0.3 Sprint 019 Preparation Decisions

- **Example architecture**: Use one auditable typed-data analysis with custom and explicitly imported opt-in records, CSV/JSON fixtures, typed pure function, named JSON/CSV exports, and aggregate/fail-fast invalid fixtures. Keep imports inside the entry directory tree without weakening path containment.
- **Acceptance evidence**: Assert actual values, stable rendered HTML, exact exported file bytes, ordered error context, absent writes on failure, and V0.2 no-option compatibility through production APIs/CLI. Avoid exit-code-only tests and generated-output churn.
- **Release documentation**: Update root/editor guidance, migration notes, limitations, and package/CLI/VSIX version metadata to match observed commands. Preserve the historical V0.2 contract and keep Asset Management shapes provisional.
- **Known conformance issue**: Check Sprint 018's record constructor directly in a `match` arm against the language contract. Repair only if required for acceptance, with a focused regression; otherwise disclose the tested limitation and its release disposition. Do not assert support without proof.
- **Closure gate**: Root and extension builds/tests, example renders, real CLI validation/import/export checks, local VSIX packaging/install, installed-host check where supported, and recorded license/publication status are required before marking V0.3 complete. Marketplace publication remains deferred.

## V0.3 Sprint 018 Preparation Decisions

- **Provider architecture**: Extend the existing direct VS Code providers; reuse pure buffer parsing, canonical formatting, and static checking. Do not add an LSP or call Bun APIs in the Node host.
- **Editor import boundary**: Use read-only local dependency resolution for imported completion/checker symbols. The evaluating CLI module loader is not suitable for editor diagnostics because it can read data inputs and execute modules.
- **Editor diagnostics**: Preserve parser-only V0.2 behavior and report V0.3 type diagnostics at original-document source coordinates for activated buffers. Do not claim CLI input or computed-value validation in the extension.
- **Acceptance gate**: Exercise providers in the Extension Development Host, package and locally install a VSIX, and document the unresolved license prerequisite; defer release-wide documentation/version changes to Sprint 019.

## V0.3 Sprint 014 Builder Outcome

- The document checker is a pure, first-error, source-order pass over executable blocks; it activates for parsed V0.3 forms and runs before the shared evaluation environment is created. Independent errors may be aggregated in later work, but no runtime block runs after a static error.
- Record field declarations retain source order; constructed values evaluate supplied expressions then materialize in declaration order, creating fresh nested/list default values per instance. Direct access to nullable records is rejected; a null comparison narrows the appropriate `if` branch.
- The historical V0.2 path, executable fences, CLI, formatter, and renderer remain unchanged. The later complete V0.3 contract is retained without semantic modification; deferred function/module/input/output work was not started.
- Verification on 2026-09-29: final `bun run build` passed; `bun test` passed (106 tests, 403 assertions, 0 failures); `git diff --check` passed. No contract deviation.

## V0.3 Sprint 015 Builder Outcome

- **Functions**: implemented as typed callable definitions (`FunctionDeclarationNode`), not JavaScript closures over `Environment`. Calls execute in a fresh `Environment.createCallFrame` containing only bound parameters plus the module's shared (immutable during the call) `recordTypes`/`functions` maps. The checker verifies purity by checking each function body in an isolated `bindings` scope containing only its parameters (module/import bindings are invisible), rejecting any body containing a `for` expression, and only registering the function into the callable table after its body is checked (this single ordering rule simultaneously blocks self-recursion and forward references without special-casing either).
- **Modules**: `src/runtime/moduleLoader.ts` is the sole filesystem-access boundary. It resolves each import relative to the importing module, requires `./`/`../`-prefixed, `/`-separated, lowercase-`.amx`-suffixed paths, canonicalizes via `fs.realpathSync`, and rejects any target outside the entry file's directory (computed once from the entry's canonical path). Depth-first resolution follows import source order; a module already on the current DFS stack is a cycle (`AMX5003`, reporting the ordered path list); a module already fully resolved is reused (evaluate-once). Each module's own statements are flattened across its executable blocks preserving source order for placement/collision checks even though blocks still evaluate independently in document order during actual evaluation.
- **Exports/imports**: `checkDocument` now accepts an optional `ModuleCheckContext` (imported types/functions/bindings) and returns a `ModuleCheckResult` of only the `export`-marked declarations. The loader pre-populates each module's own `types`/`functions`/`bindings` maps with its imports before checking, which lets the pre-existing duplicate-declaration checks catch import/local collisions for free; a dedicated `immutableNames` set additionally blocks assignment to or redeclaration of an imported binding. Both are diagnosed as `AMX5002` per the acceptance criteria's explicit listing of "imported-value mutation" under that family, not `AMX3005`.
- **Evaluation order**: the loader evaluates modules in dependency-first (post-order DFS) order into per-module isolated `Environment`s; an importer's environment is seeded only with the specific exported types/functions/values it named, with value bindings pulled from the exact dependency environment that produced them (not a name-based scan), so two different import paths to the same dependency observe the identical value by reference (diamond graphs evaluate the shared dependency exactly once).
- **CLI/compatibility**: `cli.ts` `run`/`render` now call `loadEntryModule`, which for a document with no imports performs the same `checkingActivated` gate, `Environment`, and per-block `evaluateStatements` sequence as the prior direct `evaluateDocumentEnvironment` path, so V0.2-only and Sprint-014-only documents are unaffected. All three checked-in example HTML files regenerated byte-identical to the committed versions, confirming no behavior change for non-module documents.
- **Library**: `libraries/asset-management.amx` exports exactly the six schemas from V0.3 section 13, verbatim, with no calculations/constraints and no core registration; it is a normal opt-in module resolved like any other local import.
- A parser bug was found and fixed during implementation: the `export` keyword was blanked to spaces on a locally scoped `rawLine` copy without writing the change back into the shared `lines` array used by the multi-line `fn`/type collectors, causing multi-statement files to merge an exported declaration's tail with unrelated following lines. Fixed by writing the blanked line back into `lines[i]`. A second bug in the brace-balance scanner for function bodies (`findFunctionEnd`) advanced past the declaration line even when the body had no braces at all; fixed to return immediately for brace-free (single-line) bodies.
- Verification on 2026-09-29: `bun run build` passed; `bun test` passed (128 tests, 462 assertions, 0 failures), including 17 new module-loader tests and 5 new parser tests. All three example renders/`run` commands were regenerated and reported no `git status` diff against committed output; `git diff --check` passed. No input/output/validation/serialization/extension work was started.

## V0.3 Sprint 016 Implementation Outcomes

- `csv-parse@7.0.3` is the sole new dependency and provides RFC CSV parsing with quote metadata. A focused strict JSON parser detects duplicate keys and preserves JSON Pointer/data coordinates without adding a JSON dependency.
- Entry inputs are converted and validated after full graph checking but before any module evaluation. Input declaration order and data traversal determine aggregate/fail-fast diagnostics; validated values are immutable and seeded only into the entry environment. Computed typed boundaries use the same aggregate/fail-fast policy.
- Verification on 2026-09-29: `bun run build` passed; `bun test` passed (147 tests, 549 assertions, 0 failures); `git diff --check` passed. No output selection, serialization, writes, or other Sprint 017 work was started.

## V0.3 Sprint 017 Implementation Outcomes

- Output mappings are validated against the entry check result's explicit exported bindings and retained `CheckedType` metadata. `run` continues printing its final context; `render` continues producing its standalone HTML. Both serialize every requested export before writes. Render then writes HTML followed by exports in option order. Writes are ordered, not transactional.
- JSON recursively serializes finite declared values and rebuilds records in field declaration order. CSV accepts only a list of one declared record type with scalar/nullable-scalar fields; cell escaping preserves commas, quotes, newlines, boundary spaces, nulls, and quoted empty strings. Empty record lists use declared headers.
- No dependency was added. No input validation, module/function/library behavior, renderer output, editor, or release-example work changed. CAC's absent repeated options are normalized at the CLI boundary using actual argv presence so output support does not turn absent `--input`/`--output` options into mappings.
- Verification on 2026-09-29: focused output tests passed (9 tests); integrated output/loader/regression tests passed (35 tests); `bun run build` passed; full `bun test` passed (156 tests across 9 files, 0 failures); `git diff --check` passed. See `planning/questions.md` for the acceptance/spec AMX6001/AMX6002 diagnostic-code clarification.

## V0.3 Sprint 018 Implementation Outcomes

- The existing layout-only `formatAmx` handles V0.3 type/function/import/input/export declarations, nested record constructors, composed constructor fields, and braced expressions; Sprint 018 added focused core and real-host coverage without changing language syntax or formatting semantics. A constructor directly inside a match arm remains blocked by an existing core parser brace-scanner limitation, recorded in `planning/state.md`.
- Editor module analysis is a separate read-only Node path rather than reuse of `loadEntryModule`. It uses unsaved text for the entry, canonical local `.amx` reads for dependencies, explicit export maps, and `checkDocument`; it never evaluates declarations, loads input files, or writes files.
- V0.3 completions are limited to preceding/in-scope declarations and successfully resolved explicit imports. Record fields are offered only for known record receivers. V0.2 standard completions remain available and V0.2-only diagnostics remain parser-only.
- Static/link diagnostics use core AMX codes and original source positions, including dependency source documents; stale results clear on entry edits/close. The core checker is first-error, so each analysis currently publishes one static/link failure at a time.

## V0.3 Sprint 019 Builder Outcome

- The acceptance example keeps the entry-directory containment rule intact by placing fixture-local schema modules under `examples/libraries/`. Inputs appear immediately after imports and use imported record types, matching the loader's enforced input-placement and type-visibility rules.
- The example formula `severity * occurrence` is explicitly illustrative. It is not introduced as an Asset Management standard; the six library schemas remain structural and provisional pending domain review.
- Direct record constructors in `match` arms were checked against the V0.3 grammar and still fail with `Unclosed match expression`. A focused parser regression records this residual limitation; no parser workaround or contract redefinition was made in Sprint 019.
- Release metadata is aligned at 0.3.0 across root package, CLI, extension manifest, VSIX artifact, installed listing, and documented install command. Marketplace publication remains deferred because the project has no license decision/file.
