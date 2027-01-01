# Planning Questions (Sprint 002)

## Sprint 0173 Builder Closeout (Resolved, 2027-01-01)

- The ordinary fixture had returned absolute item paths, causing the inline
  rename request to differ from the accepted project-relative RPC contract.
  The harness fixture and regression now use the contract-shaped path, and
  the active-document transition is verified.
- No Sprint 0173 question remains open. Sprint 0172's diagram, native Graph,
  nested Reveal retest, narrow-width, keyboard, and outbound-warning items
  remain open below; this closeout does not disposition them.

## Sprint 0172 Builder Handoff (Open, 2027-01-01)

- The active-document rename test still observes `duplicate.amx` after the
  inline rename attempt. What should the Architect investigate next in the
  harness or test interaction? The Builder stopped after two focused attempts.
- The Vite-harness diagram test does not surface AMXD011, while the native
  Windows preview does. Should this be replanned as a harness lifecycle issue
  or separately dispositioned?
- A current approved native Graph CDP endpoint/build is unavailable. Who can
  provide that host, or should the native evidence remain blocked?
- Narrow-width and keyboard checks remain unverified. The direct outbound
  warning/re-confirmation test was not performed after the destructive test
  approval was declined.

## Sprint 0172 Architect Pack (Open, 2026-12-31)

- The causes of the four UI assertion/timeout failures and nested-item Reveal
  have not yet been established. Reproduce each and compare it with the
  applicable product behavior before proposing a repair.
- The native Graph test requires both a current approved WebView2 CDP endpoint
  and native build folder; availability is unknown. If either is unavailable,
  preserve the test as blocked.
- Narrow-width, real-host keyboard selection, and native
  outbound-warning/re-confirmation checks remain open until directly
  observed on the current Windows build.
- If a UI failure proves unrelated to V0.29.0 or requires a behavior change,
  obtain separate Product Owner disposition rather than expanding this
  sprint's scope.

## Sprint 0171 Builder Outcome (Open, 2026-12-31)

- The full UI suite has four failing UI assertions/timeouts plus one native
  Graph test blocked by missing `OPENAMX_NATIVE_CDP_URL`; one test was
  skipped. No Product Owner disposition is recorded.
- Native Windows Reveal failed for the listed nested item
  `acceptance-folder\source.amx` with “Project item is no longer listed,”
  while root-file Reveal succeeded. Decide follow-up after Sprint 0171 or
  explicitly disposition this finding.
- Real-host narrow-width review, keyboard selection, and the
  outbound-import-warning flow remain unverified. The import fixture could
  not be entered through the available editor automation. Complete these
  checks before a future cycle-closeout decision.

## Sprint 0171 Architect Pack (Resolved 2026-12-31)

- No new product-behavior decision blocks Sprint 0171. Sprint 0169's contract
  and Sprint 0170's behavior are accepted inputs; this sprint verifies them
  without changing them.
- The outbound-import warning timing was resolved in Sprint 0170. Sprint 0171
  must verify the same-dialog, second-explicit-confirmation flow rather than
  treating the earlier implementation report as integrated evidence.
- If a regression or missing evidence prevents closeout, record it and leave
  the development-cycle closeout open; follow-up work belongs after Sprint
  0171 unless the Product Owner explicitly dispositions the finding.

## Sprint 0170 Builder Closeout (Resolved 2026-12-31)

- No product-behavior question remains open. The Lead Developer resolved the
  outbound-warning interaction as one persistent in-app dialog with a second
  explicit confirmation only when the accepted service returns the warning.
- The Lead Developer reported the Windows standard/narrow visual review,
  native Reveal, and absolute-path OS clipboard check as passing. No native
  clipboard bridge was required.
- Sprint 0171 remains the planned integrated desktop acceptance and V0.29.0
  closeout. Sprint 0170 does not authorize release or distribution.

## Sprint 0169 Builder Handoff (Resolved 2026-12-31)

- The Lead Developer accepted the final service/RPC contract and Builder
  evidence; Sprint 0169 is closed and Sprint 0170's contract dependency is
  satisfied.
- No additional product-behavior decision arose during implementation. If
  Sprint 0170 implementation requires changing the accepted contract, stop
  and return it for Architect review rather than adapting the UI silently.

## Sprint 0169 Architect Pack (2026-12-31)

- No product decision blocks Sprint 0169 preparation. If implementation needs
  an operational limit for recursive work, document its exact behavior and
  reject before mutation; never silently omit subtree contents.
- Sprint 0170 remains gated on Lead Developer acceptance of Sprint 0169's
  final service/RPC contract and Builder evidence.

## Sprint 0170 Architect Pack (2026-12-31)

- No additional selection-behavior decision remains open: the Lead Developer
  confirmed ancestor/descendant normalization for batch filesystem operations,
  selection retention across collapse, and clearing filtered-out selections
  when search changes.
- **Resolved 2026-12-31:** For paste with multiple selected items, use the
  focused/primary selected item as destination context: a folder targets
  itself and a file targets its parent. The complete applicable selection
  remains the clipboard source.
- Sprint 0170 cannot start until Sprint 0169's accepted filesystem/RPC
  contract and evidence exist. If they are unavailable or conflict with this
  pack, stop and request an Architect replan.
- The project-root drop target and transient, project-scoped internal
  clipboard are explicitly carried as assumptions from the V0.29.0 master
  plan; do not broaden or silently change them.

## V0.28.1 Closeout (Resolved 2026-12-29)

- No open Architect questions remain for V0.28.1. The Lead Developer
  personally verified all fixes and closed the development cycle.
- The full integrated matrix and historical Graph reproduction/attribution
  were explicitly waived. Their non-execution is recorded honestly; these
  are not active blockers or carry-forward requirements.
- No release or distribution decision is implied by this closeout.

## Sprint 0168 Graph Repair Gate (2026-12-28)

- **Resolved by Lead Developer:** Proceed with a separate bounded repair.
  Apply a 15,000 ms per-request limit to `getProjectGraph` only; preserve the
  global default and all other RPC timeouts. Add a focused harness regression
  and inspect the current dev app after the rebuild. Do not attribute this to
  the historical incident.

## Sprint 0168 Graph Timeout Repair Outcome (2026-12-28)

- **Resolved for current dev app:** after targeted 15,000 ms budgets for
  graph generation and preview-target invalidation, the reopened project
  shows the Graph canvas and Runtime `SUCCESS`, with no RPC-timeout text.
- **Closeout:** the Lead Developer later waived the remaining stable-package
  matrix and historical attribution gates for V0.28.1 on 2026-12-29.

## Sprint 0168 Closeout Disposition (2026-12-29)

Sprint 0168 and V0.28.1 are closed by the Lead Developer's explicit
acceptance. The stable-package matrix and historical incident reproduction
were waived; their earlier investigation remains historical evidence only.
Do not reopen these questions or carry them into future-version planning.

## Sprint 0167 Builder Closeout (2026-12-28)

- All Sprint 0167 questions are resolved by the amended mock boundary and
  the current-HEAD native Graph evidence. No S167-specific Architect
  decision remains open.
- At that point the separate final integrated acceptance remained planned;
  the Lead Developer later waived that matrix and closed V0.28.1 on
  2026-12-29.

## Sprint 0167 Architect Replan (2026-12-28)

- **Resolved:** Include the Vite workflow mock in the Builder-owned area for
  a focused `signatureHelp` response matching the existing native contract.
  The mock-backed UI test verifies editor presentation only; native service
  verification remains required.
- **Remaining execution gates:** Rerun the signature-help UI case into a new
  absent output directory; rebuild and rerun native Graph against current
  committed `HEAD` with fresh outputs; then finish the deferred desktop/root
  validation. If the UI case still fails after the mock correction, preserve
  cursor/response evidence and request a new scope gate rather than guessing.

## Sprint 0167 Builder Pause (2026-12-28)

- Architect: should the next Sprint 0167 plan amendment include
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` so the Vite
  editor harness can return the existing signature-help contract, or should
  the UI expectation be verified through a different explicitly scoped
  native boundary? The Builder did not change this out-of-pack file.
- After replanning, rerun the focused signature-help test with a new,
  previously absent output path, then resume the remaining desktop/root
  verification before any sprint closeout.

## Sprint 0167 Architect Pack (2026-12-28)

- No product-behavior decision is open for the five UI residuals: the Lead
  Developer confirmed the Help inventory, HTML export default, editor focus
  target, and signature-help expectation.
- The reported Graph incident fixture/logs/build are unavailable. Sprint
  0167 is not blocked on receiving them; it must produce a native current-
  build test with an internally generated temporary project. The historical
  incident remains unattributed unless that exact failure is reproduced.
- Native test execution requires a test-only WebView2 CDP endpoint for the
  package built from the Sprint 0167 checkout. A missing endpoint is a
  verification failure, not a skip or successful disposition.

## Sprint 0166 Builder Closeout (2026-12-28)

- The preview-image mismatch is resolved for the focused regression by
  testing generated preview HTML in a test-owned sandboxed iframe; no product
  behavior decision or source change was needed. S165 focused acceptance is
  satisfied by the final 1/0/0 run.
- The remaining Help inventory, export default, editor focus,
  signature-help, diagram output, and Graph evidence questions remain open
  as previously recorded. No new decision is assigned to them.

## Sprint 0166 Builder Diagnosis (2026-12-28)

- **Repair code gate pending:** Approve or decline the proposed one-file
  adjustment in `desktop-app/tests/ui/html-chart-security.pw.ts`: keep the
  real app-owned iframe sandbox check, but evaluate injected preview HTML in
  a test-owned sandboxed iframe. This targets the observed document mismatch
  without changing product behavior or weakening assertions.
- If approved, run the focused test once using the unused
  `test-results/sprint0166-preview-image-acceptance` path. Any additional
  product code requirement returns for replan.

## Sprint 0166 Architect Pack (2026-12-28)

- No additional product behavior decision is currently known to be required.
  The Builder must establish whether the generated preview HTML contains the
  narrative image and whether the embedded frame still has that markup at the
  failing assertion. The root cause and code owner remain unassigned until
  that evidence exists.
- A new code gate is required after diagnosis and before any repair. If the
  cause is outside the focused test and one directly implicated preview-path
  file, return for a narrower or broader replan rather than improvising.

## Sprint 0165 Builder Handoff (2026-12-28)

- The approved chart-table correction passes the chart-row and embedded
  preview chart-table assertions, but the focused file fails later because
  its embedded preview contains zero `.openamx-narrative-image` elements
  where one is expected. Should the Architect plan a separate diagnosis or
  repair before S165 can meet its full-file acceptance? Any follow-up run
  needs a new, explicitly authorized output path; the S165 output directory
  already exists.

## Sprint 0165 Architect Pack (2026-12-28)

- No additional Product Owner decision is needed for the bounded chart
  test-contract correction. The other S164 residuals and Graph evidence
  questions remain open as recorded below.

## Sprint 164 Builder Closeout (2026-12-28)

- **Diagram command safety:** The focused file writes the protected S112
  outputs and other prior-sprint artifacts. What safe test-output plan should
  the Architect use, or should this symptom remain blocked?
- **Help Center inventory:** Should the stable topic list include the current
  `language-v0.27` topic (18 total), or is the expected 17-item test list the
  intended product contract?
- **Export default:** Should opening Export select PDF (current behavior) or
  HTML (the test's expectation)? The test does not select a format.
- **Editor focus:** Is the intended keyboard sequence from the outline toggle
  to the source editor on Tab?
- **Signature help:** For the tested `an.add` call in an executable block,
  should signature help appear at the second argument? If so, what analysis
  response/context is required?
- **Graph evidence:** Which sanitized fixture, timestamped app/webview logs,
  executable/build identity and repository revision, and preceding action
  correspond to the reported timeout?
- **Sprint 165:** Include a focused test-contract correction for the chart
  table assertion, preserving coverage for the chosen `showTable` behavior.

## Sprint 164 Architect Pack (2026-12-28)

- **Graph evidence still required:** Which sanitized minimal project,
  timestamped main-process/webview logs, and exact executable/build identity
  plus source revision correspond to the reported timeout? What action
  immediately preceded it?
- **Contract adjudication:** For each of the six UI residuals, what
  authoritative current product contract explains the expected behavior?
  Where no approved contract exists or sources conflict, which Product Owner
  decision is needed before repair planning?
- **Repair planning gate:** Which issues, if any, have a demonstrated cause,
  confirmed owner, and focused regression boundary sufficient for Sprint 165?
  Do not assume a repair from the historical test assertion alone.

## Sprint 163 Builder Closeout (2026-12-28)

- **Live Graph diagnosis blocked:** Which sanitized minimal project, app and
  webview logs, and exact executable/build revision correspond to the
  reported timeout? The inspected local log contains no Graph/RPC/timeout
  markers, and the available build metadata does not identify a source
  revision.
- **Next gate:** Once those inputs are attributable, what exact action and
  command/output should be separately authorized for one live reproduction?
- **Residual decisions pending:** The Lead Developer retains disposition
  ownership of all six UI residuals; no individual decisions were made in
  S163.

## Desktop Graph Follow-Up — Sprint 163 (2026-12-28)

- **Open for S163 evidence review:** Which project-local fixture, app/webview
  logs, and executable/build files correspond to the reported Graph timeout?
  The Lead Developer confirmed relevant files are present locally, but their
  paths and incident provenance have not yet been established.
- **Open for live reproduction:** Does a safe, identifiable local executable
  and fixture reproduce the timeout, and which request/layer emits it? Do not
  launch until the exact target, fixture, command, and possible writes have
  passed a separate command/output gate.
- **Pending Lead Developer decisions:** The Lead Developer owns disposition
  of each of the six residual UI behaviors. No individual decision was
  supplied for this pack; preserve the S162 outcomes and do not infer fixes.

## Post-V0.28 Desktop Follow-Up — Sprint 162 (2026-12-28)

- **Resolved by Lead Developer:** Keep V0.28 closed; include the graph RPC
  timeout and all six Sprint 161 UI residuals in a successor diagnosis; plan
  implementation only after that evidence.
- **Open for S162 reproduction:** Which exact desktop executable/build and
  repository revision produced the graph timeout? The screenshot title says
  V0.27.0 and does not identify whether `getProjectGraph`,
  `getProjectGraphState`, or another layer timed out.
- **Open for S162 reproduction:** Is a sanitized minimal project and the
  relevant app/webview log available? If not, the Builder must request them
  from the Lead Developer and record live reproduction as blocked.
- The six residual test files and prior results are recorded in S161
  evidence. Recheck them only under S162's explicit per-command output gate.
- **Open for live Graph diagnosis:** The user reported that the sanitized
  fixture, relevant runtime logs, and actual build identity are unavailable.
  Request those inputs before any live reproduction; do not access the
  unrelated project path in the screenshot.
- **Resolved for S162 test continuation:** After the diagram test changed
  the two protected S112 outputs, the Lead Developer separately authorized
  restoring only those two paths. They match their baseline hashes. All six
  residual files now have one current S162 result under separate command
  gates. No additional test run is authorized by this closeout.

## V0.28 Sprint 161 Builder Closeout Questions (2026-12-28)

- **Resolved by Lead Developer:** Close Sprint 160 and V0.28 feature
  implementation with the six full-UI failures recorded as attention. This
  does not reclassify them as pre-existing or passing and does not authorize
  release.
- **Open for Architect/Product Owner:** assign or defer each residual in its
  owning area; release and platform-readiness decisions remain separate.
- The six isolated failures are unrelated to S160 changes, but remain
  unresolved product/test behavior: diagram runtime status, Help Center
  topic inventory, chart data rows, export format, V0.13 editor focus, and
  V0.27 signature help.
- No residual has been labeled pre-existing because there is no complete
  pre-S160 UI baseline.
- The two S112 outputs modified by the diagram test were restored after
  separate approval; no source/test edits or release claims were made.

## V0.28 Sprint 160 UI Residual Disposition (2026-12-28)

- Six failures remain from the final full UI run: diagram playback, Help
  Center topic count, chart data rows, export status, V0.13 editor focus, and
  V0.27 signature help.
- No causal connection to S160 has been established. S158 did not reach UI
  assertions, so the failures cannot yet be labeled pre-existing.
- Sprint 161 will classify each failure in isolation. Any unrelated or
  unresolved issue remains an attention residual for separate Product Owner
  disposition; it is not authorized for broad repair in S161.

## V0.28 Sprint 161 Planning (2026-12-28)

- The Architect bounded S161 to per-file causal triage, narrowly gated
  repairs of proven S160 regressions, and an honest V0.28 closeout
  recommendation.
- Before UI commands, inventory the two S112 artifacts previously rewritten
  by the full suite and obtain explicit command/output authorization.

## V0.28 Sprint 160 Planning (2026-12-27)

- **Resolved by Product Owner:** Sprint 160 implements the Project Explorer
  tree/toolbar and minimized-Explorer splitter correction; Sprint 161 is
  integrated V0.28 acceptance and closeout. The V0.28 master plan was
  amended to reflect the repository's actual sprint numbering.
- No new product-semantic question remains for this pack. Preserve the
  conditional, narrowly gated Playwright startup fix and separate visual
  acceptance evidence.

## V0.27 Sprint 159 Product Owner Disposition (2026-12-27)

- **Resolved by Product Owner:** Accept the S159 Builder implementation and
  test closeout for the omitted-tolerance correction. This is not a release
  or platform-readiness decision.

## V0.27 Sprint 158 Product Owner Disposition (2026-12-22)

- **Resolved:** The Product Owner accepted and closed Sprint 158 and confirmed
  completion of V0.27.0 feature implementation.
- No additional S158 scope question remains. Keep the recorded validation
  residuals visible; any release or publication decision is separate.

## V0.27 Sprint 158 Builder Closeout (2026-12-22)

- No new S158 product-semantic question was raised. The integrated matrix is
  complete with the recorded desktop UI and VS Code host residuals.
- Product Owner disposition of the Builder's closeout recommendation remains
  separate. The S155 `an.allclose` correction remains on its separately
  assigned path and was not verified in this sprint.

## V0.27 Sprint 158 Planning (2026-12-22)

- **Resolved by Lead Developer:** Do not investigate, retry, or repair the
  S157 VS Code EBUSY result in S158. Preserve it as an inherited residual.
- No fresh CLI output artifact or alternate destination is needed.
- The `an.allclose` correction remains conditional: inspect separate S155
  authorization/completion evidence; if absent, keep the residual as
  ATTENTION/NOT RUN. No new S158 product-semantic question is open.

## V0.27 Sprint 157 CLI Output Disposition (2026-12-22)

- **Resolved by Lead Developer:** No fresh CLI output artifact is needed.
  Preserve the recorded AMX6001 refusal as a residual because the configured
  target already existed; it was not overwritten.
- No alternate destination is authorized. Do not rerun the CLI file-writing
  command or treat generated-code tests as proof of CLI file emission.

## V0.27 Sprint 157 allclose Runtime Replan (2026-12-22)

- **Disposition:** The Lead Developer assigned the `an.allclose` omitted-
  optional-tolerance TypeError to a separate S155 runtime replan. S157 must
  not modify `nativeApiRuntime.ts` or catalog classification.
- S157 may proceed with verified parity predicates such as `an.array_equal`.
  If `allclose` is documented, mark the affected call form as a known
  implementation limitation. S158 must verify the separate correction or
  retain an attention residual.
- No new S157 product-semantic question is open. A revised S157 code gate is
  required before the remaining docs/example stage.

## V0.27 Sprint 157 Planning (2026-12-22)

- **Resolved by Lead Developer replan:** add narrow checker/result-shape
  typing for scalar-preserving calls and seeded random overloads with an
  optional `size`. Keep unresolved alternatives as private
  `NativeResult<...>` and preserve public `CheckedType` and S155 runtime
  semantics.
- Use S153's accepted inventory and S155 runtime semantics for interpreter/
  transpiler parity, specification, and numerical example.
- Preserve S156's final VS Code 32/1 EBUSY and desktop Playwright startup
  block as accepted residuals. No runner repair, clean-host claim, or visual
  acceptance is authorized by S157.
- The Builder needs a fresh file-by-file code gate covering
  `checkDocument.ts`, catalog shape metadata/generation, and focused tests in
  addition to the existing partial transpiler work. Keep Generator/session
  state per generated `run()` and shared only across that run's imported
  modules/functions.

## V0.27 Sprint 156 Planning (2026-12-22)

- No new product-semantic decision is open for the master-plan scope:
  integrate native diagnostics, nested completions, and overload-aware
  signature help through existing VS Code LSP and desktop typed RPC.
- Preserve S155's accepted EBUSY residual and the separate historical host
  outcomes. If VS Code or desktop UI runners fail before assertions, classify
  the exact surface BLOCKED/NOT RUN and do not infer feature acceptance.
- Obtain the Builder's separate staged code-gate approval and command/host
  authorization before implementation. Do not add a desktop LSP, fix
  unrelated runner issues, or claim visual acceptance from RPC/service tests.

## V0.27 Sprint 155 Stage 2B Closeout (2026-12-22)

- **Resolved by Product Owner:** Sprint 155 is accepted and closed with
  recorded residuals. Two authorized VS Code host runs each passed 31 tests
  and failed 1 with Windows `EBUSY` while removing an
  `openamx-workspace-import-*` temporary directory. S153 has the same 31/1
  result; S154's separate baseline is 32/0. The failure remains unmodified
  and is not represented as a pass.
- All scoped runtime, catalog, root, Node, and desktop checks passed. No
  product-semantic question is open. See
  [S155 Builder evidence](./sprints/0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md).

## V0.27 Sprint 155 Stage 2A Source-Location Decision (2026-12-22)

- **Resolved by Lead Developer:** a diagnostic at the containing function
  declaration start (line 2, column 1) is sufficient source context for a
  transitive native call; the exact inner-token column (44 in the old fixture)
  is not required. Direct-call location requirements remain unchanged.
- Architect amended the S155 acceptance/test expectation. The two prior
  attempts remain historical. The authorized revalidation passed 28/0;
  Stage 2A build and diagram bundle proof also passed.
- **Next action:** operator review Stage 2A and issue a separate Stage 2B code
  gate for runtime completion.

## V0.27 Sprint 155 Stage 2 Protected Output Stop (2026-12-22)

- The first Stage 2 root build changed the protected generated
  `src/renderer/diagramBrowserRuntime.ts` from 80,283 bytes to 8,782,086 bytes
  and failed type-checking with TS2322/TS2345 in the new runtime adapter.
- Builder stopped without retry, editing, or restoring the generated file.
- **Resolved by Lead Developer:** do not accept or restore the generated
  output; the Architect has amended Stage 2 to isolate the native adapter
  from the diagram bundle. Preserve dynamic frame evaluation and ordinary
  `fn` calls; precompute numerical values in the main runtime and pass them
  into diagrams, rejecting native calls in frame-evaluated expressions.
  Builder must obtain a revised code gate. The changed file remains untouched
  until an approved build regenerates it without `numpy-ts`. Builder made no
  retry.

## V0.27 Sprint 155 Builder Stage 1 Checkpoint (2026-12-22)

- **Resolved by Lead Developer decision:** reject Measurement inputs for all
  `an.fft.*` operations except value-preserving `an.fft.fftshift` and
  `an.fft.ifftshift`; the shifts preserve each value and display unit, and
  Complex FFT results remain Complex.
- **Disposition:** Architect amended S155 requirements, blueprint,
  acceptance, and handoff; the revised Stage 1 code gate and command scope
  were approved. Stage 1 passed its catalog, focused Measurement/list tests,
  root build, and whitespace check.
- **Next action:** Wait for explicit operator review and Stage 2 code-gate
  approval before implementing the native runtime adapter.

## V0.27 Sprint 155 Planning (2026-12-22)

- No new Product Owner decision is required to plan S155: S154 explicitly
  accepted carrying `NativeResult<...>` forward and deferred the remaining
  S153-defined Measurement families to this runtime sprint.
- If a proposed API path has no deterministic S153 Measurement rule or safe
  runtime binding, stop and request a scoped decision instead of silently
  omitting it or stripping units.
- Before Builder work, obtain the separate code-gate approval and command/
  network authorization. Use Bun-native registry checks; inventory OS temp
  roots and `src/renderer/diagramBrowserRuntime.ts`; do not clean or restore
  caches.

## V0.27 Sprint 154 Builder Follow-up (2026-12-22)

- **Disposition:** resolved by the Product Owner on 2026-12-22. S154 is
  ACCEPTED/CLOSED WITH RECORDED RESIDUALS.
- Accept the private `NativeResult<...>` behavior for scalar/array result
  alternatives; carry the limitation into S155 rather than adding an S154
  union-type follow-up.
- Defer Measurement static rules beyond dimensionless calls, basic arithmetic,
  `sqrt`, and `sum`/`mean`/`min`/`max` to S155.
- Accept the irrecoverable npm-cache baseline gap and later unattributed
  delta. Use Bun-only metadata checks in future packets and do not clean or
  restore the recorded caches.

## V0.27 Sprint 153 Product Owner Decision (2026-12-22)

- **Disposition:** resolved. The Product Owner accepted the S153 GO
  recommendation for exact `numpy-ts@1.8.0` for Sprint 154 planning. Do not
  silently adopt a newer version if registry latest changes; request a new
  candidate decision.
- **Builder authority:** the candidate decision does not approve code edits.
  Sprint 154 Builder must present a file-by-file code-gate plan and wait for
  explicit approval before changing source, tests, manifests, lockfiles, or
  generated files.
- **Evidence-process correction:** before Sprint 154 host tests, resolve and
  inventory `%TEMP%`, `%TMP%`, and all actual runner temp roots, including
  the prior observed roots when present. No cleanup/restoration is authorized.

## V0.27 Sprint 153 Builder Recommendation (2026-12-21)

- **Product Owner decision required:** accept or reject the Builder's GO
  recommendation for exact `numpy-ts@1.8.0` before any S154 production
  dependency adoption. Sprint 153 itself does not authorize adoption.
- No unresolved operation-level numerical or Measurement decision remains
  within the proposed API contract; unsupported package surfaces and
  Measurement combinations are explicitly excluded or rejected.
- The Builder did not pre-inventory the OS temporary roots later used by the
  VS Code suite. The current EBUSY workspace directory is empty and left
  untouched; a complete pre/post temp-root delta cannot be reconstructed.

## V0.26 Sprint 152 Product Owner Closeout (2026-12-14)

- **Disposition:** resolved. The Product Owner accepted and closed S152 with
  recorded residuals. The Builder's BLOCKED/OPEN recommendation remains the
  historical recommendation at submission time.
- **Visual evidence:** the Product Owner reports completing and accepting all
  listed rows. Per-row host/runtime, workspace, exact action/result, and
  screenshot/transcript details were not supplied. Keep this PO report separate
  from Builder evidence, whose direct UI classifications remain BLOCKED/NOT
  RUN; the accepted closeout does not assert Builder-observed visual passes.
- **Automated residuals:** the authorized follow-up now passes root `bun test`
  at 844/0, desktop `bun run test` at 9/0 plus RPC contract, and standalone
  `rpc-contract-check`. Preserve the original S152 834/9 and desktop AMX3002
  first results as historical evidence. VS Code remains at its S152 31/1
  EBUSY result; retain S151's separate 32/0 run.
- Direct Node 22.23.2 handshake passed. No release or platform-certification
  authority follows; `planning/STATUS.json` remains untouched.

## V0.26 Sprint 152 Builder Submission (2026-12-14)

- **Disposition:** Product Owner closeout disposition is pending. Builder
  recommendation is BLOCKED/OPEN; the S152 evidence is not a release or
  platform-readiness claim.
- **Visual acceptance prerequisite:** Provide an available native VS Code
  and desktop interaction/capture path, then complete every row in the S152
  manual matrix. Builds, the Node LSP handshake, S151 protocol/RPC probes,
  and automated host results do not close these rows.
- **Preserve residuals:** Root 834/9, desktop `AMX3002` and Windows UI
  startup, VS Code 31/1 EBUSY plus the distinct S151 32/0 run, and all
  S150/S151/S152 cache deltas. No cleanup or repair is authorized here.
- No new AMX product-semantic question is open. `planning/STATUS.json` and
  prior sprint evidence remain unchanged.

## V0.26 Sprint 152 Preparation (2026-12-14)

- No new AMX product-semantic decision is open. S152's unresolved work is
  evidence classification: direct Node 22.23.2 execution of the server bundle
  and client-by-client visual acceptance of the existing/new editor features.
- Preserve S151's accepted residuals: root 834/9; desktop RPC `AMX3002` and
  Windows UI server-start failure; VS Code 31/1 EBUSY with a separate 32/0
  run; direct probes passed only at protocol/RPC scope; visual new-feature
  rows remain NOT RUN/BLOCKED; Node 22.23.2 server execution is unverified.
- Preserve the S151 output/cache deltas, including 238 missing
  `.vscode-test` entries, and S150's earlier cache entries. No cleanup or
  reclassification follows from planning. `planning/STATUS.json` remains
  untouched.

## V0.26 Sprint 151 Product Owner Closeout (2026-12-14)

- **Disposition:** resolved. The Product Owner accepted and closed S151 with
  recorded residuals. They report the CLI, desktop app, and VS Code extension
  build correctly and desktop functionality appears correct. No exact host
  versions, command transcripts, or row-specific desktop observations were
  supplied; retain the raw automated results and matrix statuses separately.
- Preserve root 834/9 inherited failures, desktop V0.12 `AMX3002`, Windows UI
  startup failure, and VS Code 31/1 EBUSY result (plus the separate 32/0 run).
- Direct Node 22.23.2 server execution and earliest historical VS Code host
  compatibility remain unverified. No release/platform authority follows.
  `planning/STATUS.json` remains untouched.

## V0.26 Sprint 151 Builder Submission (2026-12-14)

- No new product-semantic decision was discovered. Builder implementation and
  verification results are submitted; Product Owner disposition is pending.
- Direct visual acceptance of the new VS Code and CodeMirror UI was not
  available in this session. The LSP protocol and desktop RPC/service probes
  passed, but they do not prove rendered interaction. Review the NOT RUN and
  BLOCKED manual rows in S151 `builder-evidence.md` before disposition.
- Direct execution of the new server bundle on Node 22.23.2 was not available;
  the pinned VS Code 1.143.1 host ran it on Node 24.21.0. Do not infer direct
  Node 22 runtime evidence from the `node22` esbuild target.
- Preserve the root 834/9 baseline, desktop `AMX3002`, Windows UI startup
  failure, VS Code EBUSY observation, S150's 23 missing host-cache entries,
  and every S151 cache delta without repair or reclassification.
- `planning/STATUS.json` remains untouched. S152 and release/platform work
  remain separate.

## V0.26 Sprint 151 Preparation (2026-12-14)

- No new product-semantic decision is open for the confirmed S151 feature set.
  Use the directly tested VS Code `^1.143.1` floor; the earliest historical
  compatible release remains an evidence limitation, not a reason to block
  this sprint.
- Carry forward S150's root 834/9 result, desktop RPC `AMX3002`, Windows UI
  server-start failure, VS Code 31/1 EBUSY failure, and 23 missing
  host-cache entries without reclassification. Keep the existing desktop UI
  runner issue separate from the S151 feature acceptance.
- No automated test-file changes are permitted. New feature verification is
  through the documented manual acceptance matrix in VS Code and desktop.
  `planning/STATUS.json` remains untouched.

## V0.26 Sprint 150 Product Owner Closeout (2026-12-14)

- No new AMX product-semantic decision was required. The implementation and
  exact verification gates were authorized; the handoff's uncapped retry rule
  was selected explicitly.
- The Product Owner accepted and closed S150 with recorded residuals. Keep
  the root 834/9 result,
  desktop RPC/UI failures, VS Code 31/1 cleanup failure, and S150 output/cache
  deltas visible for review. S151 editor/provider authorization remains
  separate; `planning/STATUS.json` remains untouched.

## V0.26 Sprint 150 Preparation (2026-12-14)

- No new product decision is open for the accepted S150 runtime scope.
- Preserve the S149 834/9 root result, desktop RPC and Windows UI startup
  failures, VS Code 31/1 EBUSY result, and missing pre-run cache inventory.
  S150 should directly classify its own outcomes against these baselines;
  the missing S149 inventory cannot be retroactively reconstructed.
- S151 editor/provider implementation and verification authorization remains
  separate. `planning/STATUS.json` remains untouched.

## V0.26 Sprint 149 Product Owner Closeout (2026-12-14)

- The Product Owner accepted and closed S149 with recorded residuals. No
  unresolved product decision was discovered within S149's accepted
  semantics and public contracts; S150/S151 authorization remains separate.
- Carry the inherited root documentation/example, desktop RPC, desktop UI
  startup, and VS Code EBUSY residuals forward without reclassification.

## V0.26 Sprint 148 Product Owner Closeout (2026-12-14)

- **Disposition:** The Product Owner accepted and closed S148 with recorded
  residuals on 2026-12-14. This closeout retains the root documentation/
  example failures, desktop V0.12 RPC assertion, Windows UI web-server startup
  failure, and one VS Code EBUSY cleanup failure.
- **Minimum VS Code floor:** Is the directly tested 1.143.1 release acceptable
  as the conservative declared floor, or is further official evidence
  required to establish the earliest compatible VS Code release? The direct
  1.143.1 Extension Host reports Node 24.21.0; the official 1.141-1.143 notes
  reviewed do not specify the runtime transition.
- **Desktop UI runner:** The unchanged `desktop-app bun run test:ui` command
  fails before test execution because its configured web-server command is
  not recognized by Windows. This remains a recorded residual unless a
  separate runner-config scope amendment is approved.
- Sprint 148 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Keep
  `planning/STATUS.json` unchanged. The earliest historical VS Code runtime
  floor and Windows desktop UI runner remain evidence questions; neither
  changes S148's accepted directly tested floor or authorizes unrelated fixes.

## V0.26 Sprint 147 Closeout and S148 Blocker (2026-12-14)

- **Sprint disposition:** resolved. The Product Owner stated: “This sprint
  is finished and can be closed.” S147 is ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS; this does not resolve or authorize S148.

- **Production Node target:** The S147 spike now uses Langium 4.4.2 and
  Typir-Langium 0.3.4 with engine range `^22.23.2 || ^24.15.0 || >=26`.
  The initial V0.26 Node 18 VS Code bundle target conflicted with this
  package range. The Product Owner resolved the choice on 2026-12-14 by
  selecting the raised runtime floor; see the Sprint 148 decision and plan
  amendment. Runtime proof remains an S148 entry gate.
- **Supported-runtime evidence:** The host has Node v24.13.1, which is not
  in the selected Langium engine range. The CJS bundle compiles, but no
  supported Node runtime is available here; none was installed or
  substituted. `node dist/probe.cjs` was not run.
- **Historical spike directories:** The root ignore rule targets singular
  `spike/` directories. Existing tracked plural `desktop-app/spikes/`
  fixtures are referenced by current Playwright configuration and prior
  sprint evidence, so they were not untracked or removed in S147.

## V0.14 Sprint 089 Builder Execution (2026-10-16)

- **Execution authorization and exact verification/evidence plan:** resolved.
  The user separately authorized execution and approved the file/output plan
  on 2026-10-16 before verification began; see Sprint 089 `builder-evidence.md`.
- **Product contract questions:** none open. The accepted Sprint 084 contract
  remains authoritative; Sprints 085-088 are baselines, not Sprint 089
  integrated acceptance.
- **Native desktop/package evidence:** no supported direct UAT route was
  available in the approved scope. Record `BLOCKED/UNAVAILABLE`; the Vite
  harness, package/build result, and prior user report are not new native
  direct evidence.
- **Residuals and disposition:** preserve every first failure and retry.
  Builder recommendation remains BLOCKED/OPEN; the user separately
  ACCEPTED/CLOSED Sprint 089 with named residual owners. No
  release/publication/version/platform certification authority is granted.
- **Approved output-path amendment:** the root suite left
  `openamx-output-test-1792123310870-lr0lt7n6mz/.keep` after the
  5-second release-packaging test timeout. The user approved preserving this
  exact artifact and continuing the already-approved host checks; no root
  suite retry or artifact cleanup is authorized.
- **Initial root workflow status:** focused root tests 66/0, core build and three
  example CLI runs PASS; full root suite FAIL (534/1, 3,580 expectations,
  535 tests/43 files). At that point the remaining VS Code/desktop commands
  were pending; their final results are recorded below.
- **Playwright output amendment:** UI retry passed 3/3 using the Vite
  harness, but its output landed outside the repo due to the approved
  relative-path error. The user approved preserving the exact external
  originals and copying the metadata plus three screenshots into the Sprint
  089 artifact directory; no further test retry is authorized.
- **Updated test status:** VS Code aggregate 17 passed/8 failed; desktop
  typecheck and web build pass, RPC contract fails on the observed sandbox
  occurrence assertion, and UI harness retry passes 3/3. Direct native
  desktop/package acceptance remains `BLOCKED/UNAVAILABLE`, accepted as a
  named residual in the separate closeout disposition.
- **Builder recommendation:** `BLOCKED/OPEN` because the root, VS Code, and
  RPC aggregates have unresolved failures and direct native acceptance is
  unavailable.
- **Separate disposition:** the user separately ACCEPTED/CLOSED Sprint 089
  on 2026-10-16 with named follow-up owners. The raw FAIL/BLOCKED statuses
  remain unchanged; release/publication/version/platform authority is not
  granted.
- **Post-closeout Windows path fix:** the user reported Git worktree checkout
  failure for three long tracked screenshot paths during `release:desktop`.
  Their content is retained under short Sprint 089 `artifacts/ui/` paths and
  the future Playwright output instruction is corrected. The command
  reported staging output retained, but the exact directory was absent on
  read-only inspection; this follow-up did not clean it. Release was not
  rerun. Commit these path changes before a release worktree can see them;
  no release authorization follows.

## V0.14 Sprint 089 Architect Preparation (2026-10-16)

- **Execution authorization and exact verification/evidence plan:** pending.
  Obtain separate explicit authorization and approval of the file-by-file
  plan before running integrated workflows or updating closeout ledgers.
- **Product scope/contract questions:** none open. Sprint 084 remains the
  behavior authority; Sprints 085-088 are accepted but do not substitute for
  new integrated evidence.
- **VS Code aggregate baseline:** Sprint 088's final host retry recorded
  17 passed/8 failed on Windows; V0.14-specific tests passed, while six
  cleanup `EBUSY` errors and two drive-letter case comparisons remained.
  The user separately accepted Sprint 088 after local deployment testing.
  Sprint 089 must rerun the host workflow and record raw output and any
  separate disposition distinctly.
- **Desktop native evidence:** Sprint 088's automated UI used a Vite
  workflow harness; the user separately confirmed local deployment without
  supplying a CDP artifact/transcript. Run a supported native path if
  available; otherwise record the Sprint 089 native check as
  BLOCKED/UNAVAILABLE with the missing prerequisite and retain the prior
  user disposition separately.
- **Desktop RPC:** the historical sandbox-occurrence mismatch was not rerun
  in Sprint 088. Re-run the approved workflow if authorized; do not weaken
  the assertion or sandbox policy.
- **Full-suite gap:** Sprints 085-088 did not run full root/extension/desktop
  integrated acceptance. Sprint 089 must run and report the existing
  workflows; do not infer success from focused suites/builds.
- No release, publication, version change, package release, or platform
  certification is authorized by this preparation.

## V0.14 Sprint 088 Builder Execution (2026-10-16)

- **Execution authorization and exact file plan:** resolved by the user's
  separate approval on 2026-10-16; the approved plan is recorded in Sprint
  088 `builder-evidence.md` before implementation edits.
- **Product contract questions:** none open. Use the accepted Sprint 084
  contract and Sprints 085-087 implementations without semantic changes.
- **Desktop native host path:** no native CDP URL or launch/test instructions
  were supplied to the Builder; the Vite UI harness is reported distinctly.
  The user later confirmed local build/deployment testing of the desktop app
  and closed E-14 BLOCKED/UNAVAILABLE as PASS.
- **Cross-surface evidence:** shared-service, VS Code Extension Development
  Host, and desktop UI evidence remain separate. Full root/extension/desktop
  integrated acceptance is Sprint 089.
- **Automated-test outputs:** preserve the Windows VS Code path/cleanup
  failures and desktop RPC baseline as recorded; do not weaken path handling,
  assertions, or sandbox policy. The user later closed the E-02 aggregate
  disposition as PASS based on local deployment testing; the desktop RPC
  contract was not rerun.
- **Verification status:** the final focused root suite passed 66/0 with
  875 expectations; core build and desktop typecheck/web build passed. The
  V0.14-specific VS Code host checks and desktop Vite UI/Help tests passed.
  The final VS Code run recorded 8 Windows failures; this remains historical
  test output and its Sprint 088 disposition was closed as PASS by the user's
  local deployment confirmation.
- **Native desktop:** no CDP/launch path was supplied to the Builder, so the
  automated UI evidence is labeled as a Vite harness. The user subsequently
  reported local desktop build/deployment testing and confirmed functionality;
  the former native-host BLOCKED/UNAVAILABLE disposition is closed as PASS.
- **Builder recommendation/disposition:** ACCEPT; the user separately
  ACCEPTED and CLOSED Sprint 088 on 2026-10-16 after local build/deployment
  testing of both clients. The former E-02 FAIL and E-14
  BLOCKED/UNAVAILABLE dispositions are closed as PASS. Their prior automated
  results remain in the evidence log.
- Sprint 088 does not authorize Sprint 089, release, publication, version
  changes, or platform certification.

## V0.14 Sprint 088 Architect Preparation (2026-10-16)

- **Execution authorization and exact file plan:** pending. Obtain separate
  user authorization and approve the exact shared-service, VS Code, desktop,
  documentation/help, example, test, and evidence files before editing.
- **Product contract questions:** none open for Sprint 088. Use the accepted
  Sprint 084 contract and implemented Sprints 085-087 as behavior authority.
- **Cross-surface evidence:** each host must be tested directly. Shared
  service tests do not establish VS Code or desktop behavior. Full
  root/extension/desktop integrated acceptance remains Sprint 089.
- **Residual baselines:** retain any Windows VS Code path/cleanup or desktop
  RPC sandbox-occurrence failures against their latest evidence; do not
  weaken path handling, assertions, or security behavior.
- Sprint 087 was accepted with 141/0 focused tests and a passing core build.
  Sprint 088 does not authorize Sprint 089, release, publication, version
  change, or platform certification.

## V0.14 Sprint 087 Architect Preparation (2026-10-16)

- **Execution authorization and exact implementation plan:** resolved by
  separate user approval on 2026-10-16. The exact source, test, Sprint 084
  fixture-artifact, generated-output, and evidence plan was recorded before
  implementation edits in the Sprint 087 `builder-evidence.md`.
- **Finite-argument fixture compatibility:** resolved by the user's explicit
  selections on 2026-10-16. `TEXT-COUNT-NONFINITE-01` now passes
  `1 / 0` directly to `right` and retains `AMXSL003`;
  `FORMAT-FINITE-01` passes `1 / 0` directly to `format` and retains
  `AMXSL006`. Existing Number-binding behavior is unchanged.
- **Product contract questions:** none otherwise open for Sprint 087.
  Preserve the accepted Unicode 15.1 whitespace set, code-point semantics,
  numeric pattern grammar, locale allowlist/separators, rounding, Measurement
  display suffix, and exact diagnostics.
- **Internal non-finite Measurement guard:** a malformed internal Measurement
  cannot be produced from valid source under the V0.9 finite-value invariant.
  Test only through a safe runtime harness that does not weaken source
  validation; otherwise record NOT RUN and retain the residual.
- Sprint 086 was accepted with 123/0 focused tests and a successful core
  build; the full root suite remains assigned to Sprint 089. No Sprint 088,
  release, publication, version, or platform-certification authority follows.
- Sprint 087 implementation and focused verification are complete: 141
  passed, 0 failed, 1,024 expectations across six files; the core build and
  `git diff --check` passed. The user separately ACCEPTED Sprint 087 on
  2026-10-16. The full root suite remains assigned to Sprint 089.

## V0.14 Sprint 086 Builder Execution (2026-10-16)

- **Execution authorization and exact file plan:** resolved by the user's
  explicit approval on 2026-10-16; the approved plan is recorded in the
  Sprint 086 `builder-evidence.md` before implementation edits.
- **Product contract questions:** none open for the approved scope. Preserve
  Sprint 084's exact math domains, tolerance, diagnostics, Measurement
  semantics and the 2026-10-16 dimensionless-scale decision.
- **Non-finite input compatibility conflict:** resolved by the user's
  2026-10-16 decision to preserve finite Number bindings and amend
  `MATH-NONFINITE-INPUT-01` to call `sin(1 / 0)` directly. The fixture keeps
  its `AMXSL001` expectation; the source span becomes line 5, columns 14–24.
  The user approved the corresponding narrow amendment to the Sprint 086
  file plan before the Sprint 084 contract artifact edits.
- **Implementation evidence and residuals:** complete. The approved focused
  Bun run passed 123/0 across five files; build and `git diff --check`
  passed. The generated runtime was inspected and retained. The full root
  suite remains assigned to Sprint 089; all first-run failures and their
  corrections are recorded in Sprint 086 `builder-evidence.md`.
- **Builder recommendation:** ACCEPT.
- **Separate Sprint 086 disposition:** resolved as ACCEPT by the user on
  2026-10-16. Sprint 087 and release, publication, version change, or
  platform certification still require separate authorization.

## V0.14 Sprint 086 Architect Preparation (2026-10-16)

- **Dimensionless Measurement scale:** resolved by the user's explicit
  selection on 2026-10-16. Math functions normalize the input as
  `measurement.value * measurement.unit.scale`, then return an ordinary
  unitless Number. Include a non-unit-scale dimensionless fixture.
- **Product contract questions:** none otherwise open for the scoped math
  and Measurement library work; Sprint 084's approved math domains,
  tolerance, diagnostics, Measurement result-unit rules, and V0.9 regressions
  remain authoritative.
- **Execution authorization and exact implementation plan:** pending. Obtain
  separate user authorization and approval of the file-by-file source,
  tests, generated artifacts, and evidence plan before edits.
- Sprint 085 was accepted with focused tests/build; the full root suite
  remains for Sprint 089 and the `runTests`/direct Bun aggregate discrepancy
  remains recorded in Sprint 085 evidence. Do not recast these as Sprint
  086 results.
- Sprint 087 and subsequent work are not authorized by this preparation.
  No release, publication, version change, or platform certification is
  implied.

## V0.14 Sprint 085 Architect Preparation (2026-10-16)

- **Execution authorization and implementation file plan:** resolved. The
  user explicitly authorized Sprint 085 and approved the exact file-by-file
  implementation/evidence plan on 2026-10-16 before source/test edits. The
  approved plan and source-inspection amendments are recorded in
  `planning/sprints/0085-v14-runtime-is-type-checking/builder-evidence.md`.
- **Product contract questions:** none currently open for the `is` feature;
  use the approved Sprint 084 grammar, fixture outcomes, and diagnostics.
  If implementation reveals a genuine contract conflict, stop and request a
  separate product decision rather than changing behavior.
- **Implementation evidence:** recorded in the Sprint 085
  `builder-evidence.md`. The final focused Bun run passed 241 tests across
  eight files; the core build and `git diff --check` passed. The `runTests`
  wrapper reported a lower aggregate count, documented alongside the direct
  Bun result.
- **Separate Sprint 085 disposition:** resolved as ACCEPT by the user on
  2026-10-16. Sprint 086 remains unauthorized until its own separate decision
  and gate.
- Sprint 086 remains dependent on Sprint 085 completion and a separate
  disposition; no downstream sprint, release, publication, version change,
  or platform certification is authorized here.

## V0.14 Sprint 084 Builder Questions and Disposition Request (2026-10-15)

- **Execution gate:** resolved by the user's explicit authorization and
  approval of the file-by-file artifact/evidence plan on 2026-10-15. This is
  not, by itself, product approval.
- **Product decisions:** resolved by the user's separate selections on
  2026-10-15. These include the `is` type-reference grammar, precedence,
  associativity and chain rule; Number versus dimensionless Measurement;
  math domains, tangent behavior and tolerance; the ratio-unit fixture;
  Unicode 15.1 trim set and slice boundaries; formatter grammar, locales,
  rounding, currency/negative-zero behavior, and Measurement formatting.
- **Diagnostic allocation:** the user supplied exact `AMXSL001`–`AMXSL006`
  identities/messages. Existing code meanings and the absence of these IDs
  from source/tests/editor/docs/examples were checked; no production registry
  was modified.
- **Evidence:** 44 fixture IDs map one-to-one to 44 complete source
  envelopes; 38 diagnostic spans and the LF/CRLF/UTF-16 variants passed the
  scoped coordinate check. Two existing focused editor/parser location
  tests passed. No V0.14 implementation/build/runtime test was run.
- **Separate disposition:** ACCEPTED by user on 2026-10-15. This closes the
  Sprint 084 contract gate only. Sprint 085 is READY FOR SEPARATE EXECUTION
  AUTHORIZATION and is not authorized to start; no release or implementation
  authority follows from the contract disposition.

## V0.13 Sprint 083 Architect Preparation (2026-10-13)

- Sprint 082 reports the native packaged preview of its two examples as UNAVAILABLE because `OPENAMX_NATIVE_CDP_URL` was not configured. Sprint 083 must directly provide/verify the approved host path or retain BLOCKED/UNAVAILABLE with the missing prerequisite; mocked RPC and Vite harness results are not substitutes.
- The VS Code Development Host aggregate has seven Windows path/temporary-directory failures despite passing V0.13-specific tests; desktop `bun run test` retains the sandbox-occurrence mismatch; the full root suite was not run. Sprint 083 must rerun and disposition these against the current baseline without weakening platform or security behavior.
- PDF `/StructTreeRoot` and `/Alt` are absent in the inspected artifact; formal PDF/UA and screen-reader acceptance are unsupported by current evidence. Manual assistive-technology review, minimum-host/cross-platform qualification, and broader AMX AST/value/performance coverage also remain open unless directly completed during Sprint 083.
- Sprint 083 must request a separate Lead Developer closeout disposition based on the completed matrix. No V0.13 acceptance, release, publication, or platform certification is inferred in advance.

## V0.13 Sprint 083 Builder Follow-up Questions (2026-10-13)

- **Resolved by separate Lead Developer disposition (user selection, 2026-10-13): V0.13 ACCEPTED / CLOSED WITH RECORDED RESIDUALS.** The Builder recommendation remains BLOCKED/OPEN; individual evidence statuses are unchanged. No release, publication, version change, or platform certification is implied.
- **Native desktop UAT — owner: Lead Developer / Windows desktop reviewer.** Provide/configure the approved `OPENAMX_NATIVE_CDP_URL` test-only WebView2 endpoint, then run the actual packaged preview for both examples, playback/errors, stale-message lifecycle, and the repeated-emission workload. The Vite/RPC harness and local package build are not native preview evidence.
- **DOCX visible page flow — owner: Lead Developer / Word reviewer.** Inspect both generated documents read-only in Word Print Layout and record page count, figure placement and screenshots. Word COM `ExportAsFixedFormat` did not complete within the bounded attempt; OOXML and embedded-PNG inspection do not close the visible Word-view criterion.
- **Battery PDF figure page — owner: Lead Developer / PDF reviewer.** Inspect and retain the actual battery PDF page 3 visual in an approved viewer. PDF.js page count/text extraction passed, but the browser capture remained on pages 1–2.
- **Accessibility — owner: Product/accessibility reviewer.** The inspected PDFs have no `/StructTreeRoot` or `/Alt`; no PDF/UA, tagged-PDF, or screen-reader claim is supported. Manual screen-reader review remains NOT RUN.
- **Windows suites — owner: extension and desktop test maintainers.** Retain the VS Code 17/24 outcome (five EBUSY cleanup failures, two drive-letter case assertions) and desktop sandbox-occurrence assertion (`expected 2`, `found 1`) without changing path, sandbox, or test assertions. Both match recorded Sprint 082 residuals.
- **Package-artifact preservation — owner: Lead Developer.** The pre-build contents of ignored `desktop-app\build\stable-win-x64` were not captured before the authorized local build. The current seven-file package is preserved in the worktree/session snapshot, but whether the build replaced pre-existing ignored bytes is unknown; decide whether recovery/additional review is required.
- **Broader qualification — owner: core/platform owners.** Minimum-host/low-memory, cross-platform, exhaustive AMX AST/value/function parity and high-rate evaluation remain NOT RUN or unqualified.
- These are residual follow-ups accepted for Sprint 083 closeout, not passed or waived tests. The Lead Developer may request or authorize separately scoped follow-up without changing the statuses recorded in Sprint 083 evidence.

## V0.13 Sprint 082 Builder Execution (2026-10-13)

- **Resolved by Lead Developer direction:** Sprint 082 adds a collapsible
  desktop outline for AMX symbols, including diagram-local time and elements,
  within the CodeMirror editor. It does not redesign the workbench shell.
- **Resolved by Lead Developer approval:** the Vite harness mock may implement
  its missing `formatBuffer` response using the canonical formatter, solely to
  exercise the existing desktop Format button in a host-level test.
- No language, diagnostic, source-range, renderer, accessibility, or platform
  contract question is reopened. Existing Sprint 079-081 residuals remain
  unchanged and must be reported in Sprint 082 evidence.
- The Sprint 082 native packaged-preview example check remains UNAVAILABLE
  because the test-only WebView2 CDP endpoint is not configured. Native
  screen-reader review, PDF/UA/tagged-PDF support, minimum-host/cross-platform
  qualification, and the full root suite remain NOT RUN or unsupported.
  Sprint 083 owns integrated acceptance and residual disposition; no Sprint
  082 change masks these limits or the inherited Windows suite failures.

## V0.13 Sprint 082 Architect Preparation (2026-10-13)

- Sprint 081's production PDF inspection found no tagged structure tree or `/Alt`; visible searchable title/description and SVG `<title>`/`<desc>` are documented but do not establish PDF/UA or screen-reader compliance. Sprint 082 specification/help must state this accurately; any request to expand PDF accessibility remains a separate product decision.
- Sprint 079 broader AMX value/AST parity and high-rate performance, Sprint 080 minimum-host/cross-platform and screen-reader review, Sprint 081 formal accessibility/full-suite/platform checks, and the pre-existing desktop RPC sandbox-occurrence assertion remain recorded residuals. Sprint 082 must neither hide nor silently remediate them.
- No semantic decision is reopened. If editor integration or either required example appears to require a contract change or an unallocated diagnostic, stop and request a specific Lead Developer decision rather than changing the approved V0.13 behavior.

## V0.13 Sprint 081 Builder Execution (2026-10-13)

- **PDF accessibility metadata limitation recorded:** direct PDF.js/binary inspection of the production artifact found no `/StructTreeRoot`, `/Alt`, or page structure tree. The PDF still exposes the title and description as visible, searchable text in reading order and the source SVG has `<title>`/`<desc>`. This is not formal PDF/UA or screen-reader evidence.
- The actual DOCX was visually inspected in Microsoft Word Print Layout; OOXML image alt title/description, internal PNG relationships, visible titles/descriptions, page order, and extents were verified. Word's automated PDF conversion did not complete, so no Word-rendered PDF was retained; the direct Word screenshot is the rendered-DOCX evidence.
- Screen-reader/assistive-technology review, minimum-host/cross-platform qualification, full root test suite, and end-to-end V0.13 acceptance remain unavailable or unperformed. The existing Sprint 080 RPC assertion mismatch remains unrelated and was not rerun or changed.

## V0.13 Sprint 081 Architect Preparation (2026-10-13)

- Sprint 078 approved static SVG in PDF and embedded PNG in DOCX; Sprint 081 must verify actual artifact behavior, title/description, proportions, reading order, and DOCX image alt metadata. If the PDF library cannot retain SVG accessibility metadata, preserve the description as accessible text in logical reading order and record any limitation; do not claim formal PDF/UA or screen-reader compliance without direct evidence.
- Sprint 080's manual screen-reader review and minimum-host/cross-platform qualification remain unavailable/untested. They do not establish or block static export behavior by inference; Sprint 081 must report its own artifact and accessibility metadata evidence.
- The Sprint 080 desktop RPC sandbox-occurrence assertion remains a recorded pre-existing failure. Do not alter sandbox policy or classify it as a PDF/DOCX result.
- No static output representation change or scope expansion is proposed. If actual PDF/DOCX artifacts cannot meet the approved visual/accessibility contract or atomic failure behavior, stop and request a specific Lead Developer disposition rather than substituting a fallback.

## V0.13 Sprint 080 Architect Preparation (2026-10-13)

- **Resolved by Lead Developer (2026-10-13):** fail fast when diagram-enabled HTML exceeds 1,048,576 UTF-8 bytes using the existing desktop job error path (`DESKTOP_JOB`). Do not truncate output, add an emitted-instance cap, or change the approved authored-declaration semantics.
- **Residual resource question:** authored counts do not bound nested/loop emissions. The measured 17-diagram/544-element workload is within all accepted limits, but higher valid emission counts, especially those that could exceed DOM/frame-work/heap limits while remaining below 1 MiB HTML, were not exhaustively measured. Do not add another runtime rejection threshold or weaken a bound without explicit product disposition.
- Sprint 080 must define and test the narrow trusted desktop frame-error channel needed to surface AMXD009/AMXD010/AMXD011 while retaining iframe sandboxing, preview-token freshness, and stale-message rejection. No message protocol may trust or render report-authored HTML.
- Sprint 079's broader AMX AST/value parity and high-rate performance residuals remain test work. Builder evidence now includes the actual stable package's WebView2 preview path; manual screen-reader/assistive-technology review remains **UNAVAILABLE** and must not be inferred from DOM assertions.
- Sprint 078 approved the output representation, controls, error behavior, security constraints, and numeric resource bounds. This preparation does not reopen those decisions; the repeated-emission question concerns reconciling those approved bounds with Sprint 079's authored-declaration behavior.

## V0.13 Sprint 079 Architect Preparation (2026-10-13)

- **Resolved by Lead Developer (2026-10-13):** AMXD012 reports more than 16 diagrams per report with `A single report can have up to 16 diagrams maximum.`; AMXD013 reports more than 512 semantic primitive elements total per report with `A single report can have up to 512 elements maximum.` The 512 limit is report-wide, not per diagram.
- **Resolved by Lead Developer (2026-10-13):** AMXD014 reports non-positive or non-finite canvas height with `Canvas height is invalid`; AMXD003 remains for canvas width.
- **Resolved by Lead Developer (2026-10-13):** AMXD015 reports invalid stroke/fill literals and non-positive or non-finite `lineWidth` with `Invalid diagram style specified`.
- **Resolved by Lead Developer (2026-10-13):** D-NEG-18's primary location is `10:15`, the actual first character of the non-finite `from` expression.
- **Resolved by Lead Developer (2026-10-13):** diagrams nested in `if`/`for` bodies emit per execution. AMXD012/AMXD013 count authored declarations only, not repeated runtime emissions.
- **Resolved by Lead Developer (2026-10-13):** follow the approved EBNF `Element*`; empty diagrams are valid. The Sprint 079 acceptance wording was corrected to match.
- Sprint 079 must preserve full existing expression/function semantics and expand typed-context acceptance beyond the Sprint 078 probe. The probe's imported function that directly referenced an enum identifier raised existing AMX1004; preserve and document that current behavior unless the Lead Developer separately authorizes a runtime change.
- Native desktop UAT and production per-frame error delivery are not Sprint 079 blockers: they remain deferred to post-implementation UAT and Sprint 080's preview integration, respectively. Do not mark them as passed based on Sprint 078's isolated harness.
- The V0.13 grammar, diagnostic mapping for D-NEG-01–24, source-location convention, formatter contract, and resource limits were resolved in Sprint 078 and are not reopened by this preparation.
- **Implementation coverage residual:** full combinations of the existing AMX AST/value/function inventory and high-rate evaluation/resource budgets remain BLOCKED/untested; the Sprint 079 fixture suite does not claim exhaustive semantic parity.
- **Resolved by Lead Developer (2026-10-13):** aggregate diagram emissions from each distinct resolved imported module and the entry report in dependency/source order. The report-wide authored declaration caps include that module graph; no diagram export/placement mechanism is added.
- The approved structural caps count authored declarations; repeated `if`/`for` execution can produce more than 16 emitted models or 512 emitted element instances. This consequence is explicitly approved and remains a resource-boundary risk for later rendering integrations.

## V0.13 Sprint 078 Contract and Feasibility Questions (2026-10-11)

- **Open product decision if the feasibility probe confirms the gap:** How should the required crank-slider express circular motion while preserving existing AMX expression/function semantics? The currently documented standard functions do not include `sin` or `cos`. Do not add them or replace the crank-slider with a reduced example without Lead Developer approval.
- Sprint 078 must recommend and obtain disposition for the exact diagram declaration/property grammar and any new diagnostic identities/messages not already allocated. These are gate outputs, not assumptions made by this preparation.
- Sprint 078 must establish whether a safe offline evaluator can preserve the confirmed AMX expression/function contract at arbitrary selected times without generated executable source or report-authored JavaScript. If not, request a specific product decision and leave the dependent scope blocked.
- Sprint 078 must empirically select the interactive/static rendering representation and DOCX accessibility handling across actual output paths, then propose measurable resource bounds from representative evidence. Do not pre-approve SVG, a fallback, or a numeric limit.

## V0.13 Sprint 078 Builder Decision Request (2026-10-11)

- **Required example interpretation:** Does a crank-slider that traces one full circle with non-uniform angular velocity satisfy the master-plan requirement, and does a battery-resistor circuit with constant 0.6 A and a moving conventional-current direction arrow satisfy “time-varying current indicator”? If either is inadequate, what specific mathematical input/behavior should be used while retaining existing AMX expression/function semantics? Do not add `sin`/`cos` or weaken either example without the Lead Developer decision.
- **Safe expression contract:** Which complete existing AMX runtime value/function forms must survive capture and JSON/browser transport at arbitrary selected time? The interpreter probe passes existing Number expressions/pure functions, but does not define transport for measurement values/units, imported functions, or other non-JSON runtime objects. Preserve the confirmed scope unless an explicit product decision changes it.
- **Grammar and formatter:** Approve/revise/freeze the proposed declaration, property spellings/order, allowed static color/arrow literals, required fields, local-time shadowing/scope, positive dimensions and canonical formatting order. The current parser and formatter do not accept the candidate `diagram` syntax.
- **Diagnostic allocation and source spans:** Allocate unique codes and exact messages for missing/unknown/wrong-type fields, invalid bounds/style/geometry, out-of-interval frames and later playback errors. Approve start/end range conventions; current `SourceLocation` has only start line/column. Probe-only messages are not allocations.
- **DOCX representation/accessibility:** Is a static PNG embedded image, with an OOXML image alt description plus visible title/description, acceptable? Name the required accessibility reviewer and any fallback/contrast/screen-reader criterion.
- **Native preview error channel:** Decide how a runtime frame failure is reported in the actual desktop iframe/worker protocol, stopped, cleared, and associated with its source range. The Vite harness exercised the sandbox component but not a native Electrobun package.
- **Resource bounds:** Review or revise the evidence-based provisional proposals in the feasibility report (16 diagrams, 512 total elements, 1 MiB output, 16.7 ms p95 frame work, 8 MiB incremental heap and 2,000 page DOM nodes). They need validation on the minimum supported packaged host; no bound is approved.
- **Disposition:** Lead Developer must separately record GO / NO-GO / BLOCKED for Sprint 079 after resolving the required decisions and residuals. Builder recommendation is BLOCKED / NO-GO; Sprint 079 readiness is not claimed.

## V0.13 Sprint 078 Lead Developer Responses (2026-10-12)

- **Resolved: example interpretations.** Both probe examples satisfy scope. The crank-slider's non-uniform angular motion is produced by its equations; model correctness is the diagram author's responsibility, with correctly mapped model time and consistent animation step spacing. The battery's constant 0.6 A and moving current-direction arrow are acceptable. No new trigonometric standard-library functions are authorized.
- **Resolved: current-version grammar.** The proposed grammar is adequate for V0.13; future expansion is deferred to a later version. This is not implementation authorization.
- **Resolved: DOCX representation.** The static PNG representation is adequate for DOCX.
- **Resolved: proposed resource bounds.** The Lead Developer accepts 16 diagrams/report, 512 total elements, 1 MiB HTML, 16.7 ms p95 frame work, 8 MiB incremental preview heap, and 2,000 whole-page DOM nodes.
- **Deferred: native desktop UAT.** The Lead Developer will perform UAT after the feature is implemented. Sprint 078's Vite harness does not count as native app/package acceptance; integration acceptance tests remain pending implementation.
- **Diagnostic identities/messages allocated (2026-10-13):** AMXD001–AMXD010 cover the diagram validation/frame groups in `diagnostic-matrix.md`; AMX3001 is reused for the out-of-scope `t` reference; AMX3002 is reused for type mismatch. D-NEG-22's non-finite upper-bound result is AMXD010 with `Infinity value calculated for time upper bound`; AMXD009 remains for failures carrying an underlying AMX error.
- **Clarification provided; feasibility proof extended.** The evaluator gap concerns transporting the existing interpreter's checked context (unit/dimension registries, record/enum/type metadata and imported functions) as inert data to a browser. Raw JSON drops Map entries and formatting a measurement as text would not preserve measurement arithmetic. A typed serializer/hydrator probe now passed an imported function over a measurement, record, enum-valued field and registry; host and browser produced identical values at three selected times. The product-scope default remains full existing semantics; lists/nullability and broader AST combinations remain implementation acceptance tests. No scope narrowing is proposed.
- **Still open: source ranges and frame-error reporting.** Confirm end-boundary/range expectations and the production live-preview channel/stop/clear behavior for a failed selected frame.
- **Status at this response checkpoint (superseded by the closeout below):** Sprint 079 readiness had not yet been dispositioned; the Builder recommendation was BLOCKED / NO-GO pending resolution of the remaining gate decisions.

### Typed-context and diagnostic allocation follow-up (2026-10-13)

- The serialized context contained three bindings, one imported function, one record type, one enum, one dimension, two units, and one base unit (6,155 JSON bytes). The tested function returned the same host/browser results (`6`, `7.5`, `12`) at `t=0`, `0.25`, and `1`; the browser made zero resource requests. This is additional evidence, not proof of every AMX AST/type combination or a production transport.
- At this allocation checkpoint, the mapped diagnostics were AMXD001–AMXD010 and AMX3001/AMX3002 reuse. The subsequent closeout adds AMXD011 for D-NEG-24; AMXD010 remains upper-bound `Infinity`, and AMXD009 applies to a thrown base AMX error.
- An exploratory imported function that directly referenced an enum identifier raised existing AMX1004 in the current function call frame. The parity probe passes the enum value into a record field instead, matching current host behavior. This existing runtime edge was not changed.

## V0.13 Sprint 078 Closeout and Readiness (2026-10-13)

- **Resolved: interior-time non-finite diagnostic.** The Lead Developer assigned D-NEG-24 to AMXD011 with exact message `Expression produces an infinite result`; AMXD010 remains the upper-bound-specific message and AMXD009 requires a base AMX error.
- **Resolved: source-location and formatter conventions.** Source positions are 1-based against the complete document with UTF-16 columns and exclusive ends; UI ranges use the existing zero-based half-open `EditorRange` conversion. The approved grammar records canonical property order and two-space indentation.
- **Disposition: GO for Sprint 079 readiness; close Sprint 078 with recorded implementation residuals.** Native desktop UAT and production acceptance are deferred until implementation. Broader evaluator coverage and production error delivery remain implementation work, not Sprint 078 passes.
- This disposition does not authorize Sprint 079 implementation. Obtain its separate explicit execution authorization and approved file-by-file plan before production edits.

## V0.13 Sprint 078 Closeout and Sprint 079 Readiness (2026-10-13)

- **Resolved: AMXD009/AMXD010 boundary.** AMXD009 wraps an error carrying a base AMX diagnostic. AMXD010 handles `Infinity` at the declared upper bound. D-NEG-24's interior selected-time `Infinity` receives AMXD011, `Expression produces an infinite result`.
- Diagnostic mappings are complete for D-NEG-01–24: AMXD001–AMXD011, plus AMX3002 reuse for type mismatch and AMX3001 reuse for an out-of-scope local time identifier.
- **Lead Developer disposition: GO for Sprint 079 readiness; Sprint 078 CLOSED WITH RECORDED IMPLEMENTATION RESIDUALS.** The remaining acceptance tests and native desktop UAT are deferred until the diagram feature is implemented. Sprint 079 implementation still needs its own explicit authorization and file-by-file plan.
- Broader AMX expression/value combinations and production frame-error delivery remain implementation test work. No scope narrowing, release or platform-certification claim is authorized.

## V0.12 Sprint 077 Builder Disposition Request (2026-10-11)

- **Superseded by explicit Lead Developer disposition (2026-10-11, 10:00 +08): ACCEPTED / CLOSED.** The Lead Developer reports follow-up checks work as expected and states V0.12 is ready for release, accepting the named VS Code Windows EBUSY/path-case, desktop RPC sandbox-count, and automated desktop definition-navigation residuals for closeout.
- The imported dimension/unit identity failure was resolved by correcting the test fixture's platform-dependent paths; the subsequent full root run passed all 461 tests.
- No software release or publication was performed by Sprint 077; those operations remain separate.
- No product semantic question is reopened. Any desktop navigation remediation requires separate authorization; Sprint 077 made no production change.

## V0.12 Sprint 075 Builder Execution (2026-10-10)

- **Resolved by Lead Developer approval:** IF-I02's missing-return diagnostic is AMX3021, `Every possible path in an if expression must return a value`; recorded in `planning/decisions.md`.
- No additional Sprint 075 product-semantic question is open. Any acceptance residual discovered during implementation or verification must be recorded with its owner and disposition.

## V0.11 Sprint 071 Builder Disposition Request (2026-10-10)

- **Resolved by explicit Lead Developer disposition (user, 2026-10-10): ACCEPTED / CLOSED; V0.11 FINISHED.** The named residuals below remain recorded as unpassed evidence, not inferred passes; the Lead Developer accepts them for this closeout.
- **User-selected next action (2026-10-10): request additional evidence or remediation before disposition.** At that point it was not an acceptance decision. The separately authorized DOCX chart-width fix and desktop-PDF raster review have since been completed; the later Lead Developer disposition accepts the remaining named evidence residuals for closeout.
- **Separate chart-width follow-up authorized and implemented (2026-10-10):** the user approved the file-by-file code plan before edits. All nine chart frames now fit the tested Word desktop content width, with root and desktop regression coverage; see the follow-up evidence. This resolves the chart-width failure only.
- **Resolved by separate authorized follow-up - Word desktop chart layout:** the pre-fix build had 540 pt chart frames against a 451.3 pt text area. The post-fix Word desktop build measured all nine at 450 pt, and the numeric-X chart's full axis rendered. The original screenshot/failure remains as historical evidence.
- **BLOCKED - Word for the Web:** direct sign-in was unavailable. The numeric-X null-gap visual, save/download, and reopened-copy checks remain unverified. Owner: Lead Developer / Word reviewer. Do not claim local companion-file support there.
- **BLOCKED - accessibility:** no formal screen-reader review was performed. Owner: Lead Developer / accessibility reviewer.
- **BLOCKED - native desktop preview host:** the app restored an unrelated existing project, so the Builder stopped without interacting with it. `Utils.showMessageBox`, `Utils.openExternal`, `Utils.openPath`, native Open/Cancel ordering, and same-input preview in the actual app remain unverified. Owner: Lead Developer / Windows desktop reviewer.
- **Resolved - desktop PDF raster:** Acrobat 26.2.21931.0 directly inspected the desktop-service PDF narrative page and bar chart/table page; see the Sprint 071 evidence artifacts.
- Current verification retains inherited root `tests/editor.test.ts:73` and `tests/examples.test.ts:43` failures and the desktop RPC sandbox-count assertion (`expected 2, found 1`). A Word `ExportAsFixedFormat` attempt timed out without producing a PDF; direct Word UI and chart edit/save/reopen checks are separately recorded.
- No unpassed criterion is relabeled as passed. The Lead Developer explicitly declared V0.11 finished; this does not imply release, publication, or platform certification.

## V0.11 Sprint 071 Preparation (2026-10-10)

- **Resolved for planning:** Sprint 071 is the master-plan integrated acceptance/V0.11 closeout with formal dependencies on Sprints 067, 069, and 070. Those sprints are closed with recorded residuals, but do not authorize Sprint 071.
- **Implementation gate remains open:** obtain explicit Sprint 071 authorization and approval of the file-by-file doc/example/test plan before edits. Owner: Lead Developer.
- **PDF evidence residual:** Sprint 067 produced no raster-page review or actual local-link viewer-open evidence. Sprint 071 must inspect generated PDF pages and report any viewer trust restriction without bypass; otherwise keep the affected criterion blocked. Owner: Sprint 071 Builder / Lead Developer.
- **Word chart evidence residuals:** Sprint 069's numeric-X null-gap chart lacks direct Word Web visual capture; no formal screen-reader review has been performed. Sprint 071 must collect and record these or keep the criteria blocked. Owner: Sprint 071 Builder / Word reviewer.
- **Native preview evidence residual:** Sprint 070 verified injected confirmation/opener callbacks and a browser harness, not the actual Electrobun `Utils.showMessageBox` or OS `Utils.openExternal` / `Utils.openPath`. Exercise native Open/Cancel with safe disposable targets where available; otherwise leave native integration blocked. Owner: Sprint 071 Builder / desktop reviewer.
- **Inherited test residuals:** root `tests/editor.test.ts:73`, `tests/examples.test.ts:43`, desktop `rpc-contract-check.ts` sandbox-count assertion, plus timing-sensitive root parallel/serial timeouts remain recorded. Rerun and compare; do not fix unrelated failures. Owners: Lead Developer / respective maintainers.
- **Word Web local links:** relative DOCX links were rewritten to HTTPS-like targets in Sprint 066/068 evidence and were not successfully opened. Do not claim Word Web local companion-file support without valid new evidence and explicit Lead Developer disposition.
- **Closeout decision:** if any mandatory application, visual, or accessibility evidence remains unavailable or failed, mark its criterion BLOCKED/FAILED and request explicit Lead Developer direction; do not claim V0.11 acceptance or release based on the remaining checks.

## V0.11 Sprint 070 Builder Execution (2026-10-10)

- **Resolved before source/test edits:** the user explicitly authorized Sprint 070 and approved the concrete file-by-file plan, including message schema, token/ID lifecycle, channel/frame binding, confirmation UI, cancel behavior, target revalidation, and native opener. The user separately approved regenerating `examples/typed-asset-analysis.html` after a Sprint-caused golden mismatch.
- **User-approved follow-up scope amendment:** the user supplied a screenshot showing nested Windows files grouped at the project root and authorized a focused explorer fix plus test. `ProjectExplorer.vue` now normalizes both path separators for display/grouping but emits the original RPC path unchanged. An opt-in Windows-path UI regression passes. The underlying separator assumption predated Sprint 070 and was not caused by its HTML/preview changes.
- **Renderer and host status:** standalone HTML and preview consume the prepared shared AST. Standalone local links are final-output-relative; preview DOM/messages contain IDs only. The host uses a private job/revision-bound map and revalidates before and after confirmation. `allow-scripts` remains without `allow-same-origin`; charts, order, freshness, CSP restrictions, and caps are preserved. Preview mode permits only the generated navigation handler's nonce; standalone no-chart output remains `script-src 'none'`.
- **Focused results:** root renderer/presentation 23 passed / 0 failed / 150 expectations; root build passed; desktop host navigation 2 passed / 0 failed / 38 expectations; desktop web build and typecheck passed; the three requested Playwright tests passed in Chromium 153.0.8010.12. See Sprint 070 Builder evidence for exact commands and cases.
- **Full root suite:** required parallel `bun test` produced 425 passed / 6 failed across 431 tests. The two stable failures are inherited `tests/editor.test.ts:73` and `tests/examples.test.ts:43`. The other four were timeouts (report-preparation image case and three mapped-data worker cases); all owning files passed in isolation. Serial `bun test --parallel=1 --max-concurrency=1` runs were timing-sensitive: one reported 429 passed / 2 inherited failures; a later run reported 427 passed / 4 failed, adding two DOCX jobs still `committing` at their short poll limit. `desktop-app/src/bun/desktopDocxExport.test.ts` passes 2/2 alone. The Sprint-caused `tests/examples.test.ts:165` mismatch passes after fixture regeneration.
- **Desktop contract residual:** `bun run test` still fails at `desktop-app/tests/rpc-contract-check.ts:70` because it expects two `sandbox="allow-scripts"` matches but finds one. This is the recorded inherited sandbox-count failure; iframe and assertion were not relaxed or repaired.
- **Native confirmation evidence boundary:** desktop host tests verify confirm-then-open, cancel-with-no-open, stale/forged/unknown rejection, local revalidation, and opener ordering with injected callbacks. Browser tests use the Vite RPC harness. The actual Electrobun native message box and OS browser/file opener were not manually exercised. Owner: Lead Developer / desktop reviewer; do not claim native dialog acceptance.
- **CSP edge case resolved:** the production-rendered no-chart preview initially had `script-src 'none'`, preventing its nonce-bearing navigation handler from running. Preview mode now permits only that generated nonce script; standalone CSP is unchanged. The Chromium test validates the actual rendered no-chart iframe and MessageChannel requests.
- **Explorer follow-up verification:** `project-explorer-paths.pw.ts` passes against Windows-style nested paths, verifies the basename appears only in the `libraries` group, and confirms the original backslash path is sent to the mock RPC.
- **Carry-forward residuals:** Sprint 067 PDF visual/viewer evidence and Sprint 069 Word Web null-gap visual/screen-reader evidence remain open for Sprint 071 closeout. No chart, shared model, PDF/DOCX, release, publication, V0.11 closeout, or Sprint 071 work is authorized.
- **Disposition recorded:** the user provided the separate Lead Developer selection **ACCEPT Sprint 070 with recorded residuals** on 2026-10-10. This closes Sprint 070 only; it does not authorize Sprint 071, V0.11 completion, release, or publication.

## V0.11 Sprint 070 Preparation (2026-10-10)

- **Resolved for planning:** Sprint 070 is the master-plan HTML Alignment and Controlled Preview Links sprint. Its formal dependency on Sprint 066 is closed; Sprints 067-069 are also closed but did not authorize Sprint 070.
- **Resolved design selection (user, 2026-10-10):** use a dedicated host navigation action that accepts an opaque target ID, resolves and revalidates the host-held target, confirms with the user, and opens it only after confirmation. Do not reuse a generic raw-path `openPath` RPC as the preview API. This is not implementation authorization.
- **Implementation gate was open at preparation and is now satisfied:** the user explicitly authorized Sprint 070 and approved the file-by-file implementation plan before source/test edits. Execution details and remaining evidence residuals are recorded in the Builder Execution section above.
- **Resolved constraints:** preview iframe stays `allow-scripts` without `allow-same-origin`; only HTTP/HTTPS and the Sprint 066 local extension allowlist are permitted; standalone local links use final-output-relative paths; preview messages carry opaque identifiers only.
- **Carry-forward chart evidence:** Sprint 069 is ACCEPTED / CLOSED WITH RECORDED RESIDUALS. Word Web visual evidence for the numeric-X null-gap encoding and a formal screen-reader review remain open for integrated closeout. Sprint 070 must not change charts. Owner: Sprint 071 reviewer / Lead Developer.
- **Carry-forward root/desktop test residuals:** root `tests/editor.test.ts:73`, root `tests/examples.test.ts:43`, and desktop `desktop-app/tests/rpc-contract-check.ts:74` remain as recorded in Sprint 068/069 evidence. Recheck for new regressions; do not make unrelated repairs. Owners: Lead Developer / respective maintainers.
- **Other evidence residuals:** Sprint 067 has no PDF raster review or actual viewer-open evidence. Sprint 069 has no formal screen-reader review. Sprint 070 does not close either item. Owner: Sprint 071 reviewer / Lead Developer.

## V0.11 Sprint 069 Preparation (2026-10-10)

- **Resolved for planning:** Sprint 069 is the roadmap's Editable Native Word Charts sprint and its formal dependencies (Sprints 065, 066, and 068) are closed. Sprint 068's disposition explicitly does not authorize Sprint 069.
- **Implementation gate resolved (2026-10-10):** Lead Developer approved the concrete file-by-file plan, including the DOCX-only presentation-test amendment, and explicitly authorized Sprint 069 before source/test edits.
- **Test-plan amendment approved (2026-10-10):** add `tests/reportPresentation.test.ts` for DOCX-only assertions made obsolete by native charts and the approved no-chart notice policy. Preserve its HTML and PDF assertions.
- **Numeric-X null-gap chart-data representation resolved:** Lead Developer accepted the DOCX-only split into multiple physical Word series on 2026-10-10. Word desktop showed the expected disconnected plot and editable workbook columns; the complete accessible table retains the original rows. No shared chart semantics change.
- **Generated-report numeric-X Web visual check passed:** Word Web showed the freshly generated report as `Saved` / `Autosaved online to Documents`; direct screenshot showed continuous X ticks 0 through 30 and source-order points `[10,30,30,11]` / `[1,9,8,2]`. Its downloaded copy reopened with seven native charts in Word desktop. The earlier blank capture limitation is superseded.
- **Generated numeric-X null-gap Web visual residual:** Word desktop confirmed that the split-series native chart does not bridge the null row. Word Web was directly checked for the generated numeric-X line without a gap, but not for this split-series gap case. Owner: Sprint 069 reviewer / Lead Developer disposition.
- **Axis capacity scope implemented:** charts exceeding representable unit axes produce no chart and a clear notice plus the complete table. Generated DOCX tests and Word desktop/Web checks confirmed a two-axis chart keeps distinct units and a three-axis chart is deferred without merging units.
- **Zero-point behavior implemented for DOCX:** empty, all-null, and no-coordinate charts emit no chart plus a no-data notice and complete table. Generated package tests and Word desktop/Web evidence verified the policy.
- **Mixed-group scatter scope implemented:** a null-only group alongside plotted groups produces no chart and an unsupported-group notice plus the complete table. Generated package tests and Word desktop/Web evidence verified the policy without dropping rows.
- **Numeric-X line no-coordinate series resolved for DOCX:** if other series have plotted points, omit a series with no plottable XY coordinates (all-null Y or values only at null X) from the native XY chart, preserve every row/series column in the full table, and disclose the omission accessibly. If the whole chart has no plotted coordinates, emit no chart. Test both paths after implementation.
- **No-chart deferrals verified:** generated DOCX emitted no chart for zero-point, >2-axis, and mixed-group cases and retained complete tables; Word desktop and Web showed the notices/table alternatives. No shared/PDF/HTML semantics changed.
- **Accessibility residual:** chart alternative text and native data tables are packaged and exposed in Word Web's accessibility snapshot; no formal screen-reader audit or human sign-off has been performed.
- **Remaining root test residuals:** final `bun test` had 425 pass and only the inherited `tests/editor.test.ts:73` and `tests/examples.test.ts:43` failures. An earlier full run also saw `tests/reportPreparation.test.ts` image-timeout and desktop PDF `committing` race; both passed in isolation and did not recur in the final run. Do not repair unrelated issues.
- **Remaining desktop suite residual:** `desktop-app/tests/rpc-contract-check.ts:74` sandbox-count assertion expected two matches and found one. Focused worker/DOCX tests and typecheck pass; production worker files were not changed.
- **Sprint 069 disposition resolved:** ACCEPTED / CLOSED WITH RECORDED RESIDUALS by the Lead Developer on 2026-10-10. The Web null-gap visual and formal screen-reader review remain recorded residuals; no Sprint 071, release, publication, or V0.11 completion is implied.

## V0.11 Sprint 068 Preparation (2026-10-09)

- **Resolved for planning:** Sprint 068 is the master-plan Native DOCX Narrative, Tables, and Code sprint. Its formal upstream sprint dependency is Sprint 066, ACCEPTED / CLOSED. Sprint 067 is now also ACCEPTED / CLOSED WITH RECORDED RESIDUALS, but its closeout expressly withholds downstream authorization.
- **Implementation gate resolved before edits:** the user explicitly authorized Sprint 068 and approved the concrete file-by-file code plan before source/test edits. The separate Lead Developer disposition is **ACCEPTED / CLOSED WITH RECORDED RESIDUALS (2026-10-10)**; this does not authorize Sprints 069-071.
- **Carried root-suite residuals:** Sprint 067's `tests/editor.test.ts:73` imported `Length` declaration fact and `tests/examples.test.ts:43` V0.9 help-topic terms assertion failed, including isolated reproductions. Do not repair unless Sprint 068 changes cause a regression. Owners: Lead Developer / editor and help test maintainers.
- **Carried desktop residual:** Sprint 067's `desktop-app/tests/rpc-contract-check.ts:74` sandbox-count assertion expected two `allow-scripts` occurrences and found one. Do not alter the preview or contract test in this sprint unless a DOCX change demonstrably causes the failure. Owner: desktop contract-test maintainer.
- **DOCX link evidence:** Sprint 066 recorded that Word desktop opened one relative TXT target without a prompt, while Word for the Web exposed `https://./sprint066-companion.txt` and it was not clicked. Sprint 068 package and desktop save/reopen checks confirmed relative targets. In the Web review, Word exposed `sprint068-companion.txt` as `https://sprint068-companion.txt`; the link was not clicked. Neither web target is treated as valid local-link support. Owner: Sprint 068 Builder / Lead Developer; a separate disposition is needed before claiming web support.
- **Builder verification:** the focused root DOCX command (10 passed), root build, focused desktop worker/DOCX command, and desktop typecheck passed. The full root suite reproduced only the two recorded failures; the desktop contract suite reproduced its known sandbox-count failure. Details and actual Word observations are in Sprint 068 `builder-evidence.md`.
- **Carry forward:** Sprint 067 did not perform PDF raster review or actual local-link opening in a viewer. This remains a closeout evidence residual, not a Sprint 068 feature. Owner: Lead Developer / Sprint 071 reviewer.
- **Chart gate:** Sprint 069 remains blocked on faithful Word chart semantics/application evidence or a specific Lead Developer decision. Sprint 068 must not make chart changes or treat its completion as chart authorization.

## V0.11 Sprint 067 Preparation (2026-10-09)

- **Resolved for planning:** Sprint 067 is the V0.11 PDF Markdown Fidelity sprint from the master plan and depends on Sprint 066, which was ACCEPTED / CLOSED on 2026-10-09.
- **Resolved (2026-10-09):** the Lead Developer explicitly authorized Sprint 067 and approved the concrete file-by-file code plan before source/test edits. The separate disposition is recorded below.
- **Resolved (2026-10-09):** the Lead Developer accepted and closed Sprint 067 with the recorded verification and viewer residuals. This does not authorize Sprints 068-071; downstream authorization remains a separate Lead Developer decision.
- **Carried evidence caution:** Sprint 065's Chromium PDF viewer refused a relocated local PDF because its directory was not trusted. Sprint 067 may verify relative URI annotations and bundle relocation without bypassing viewer policy; actual link opening must be reported only if directly observed in an allowed viewer. Owner: Sprint 067 Builder / Lead Developer disposition.
- No new product-scope decision is required to prepare this pack. Keep the Sprint 065 native Word chart residuals with Sprint 069; do not reinterpret or resolve them in the PDF adapter.

## V0.11 Sprint 067 Builder Closeout Residuals (2026-10-09)

- **Root test residuals:** `tests/editor.test.ts:73` fails because the imported `Length` declaration fact is absent; `tests/examples.test.ts:43` fails while checking V0.9 help-topic terms. Both reproduce in isolated runs, are outside the changed files, and were not repaired. Owner: Lead Developer / the respective editor and help test maintainers.
- **Desktop contract residual:** `desktop-app/tests/rpc-contract-check.ts:74` expects two `sandbox="allow-scripts"` occurrences but finds one in `desktop-app/src/mainview/App.vue`. This was not changed. Owner: Lead Developer / desktop contract-test maintainer.
- **Visual/viewer evidence:** no raster screenshot or actual viewer-open test was performed. PDF.js reports relative local annotations as `unsafeUrl`; it does not establish successful local-file opening. The previously observed Chromium untrusted-folder restriction was not bypassed. Owner: Lead Developer / reviewer on an approved viewer.
- **Disposition:** Sprint 067 is ACCEPTED / CLOSED WITH RECORDED RESIDUALS. Any downstream authorization remains separate. Owner: Lead Developer.

## V0.11 Sprint 065 Disposition and Sprint 066 Entry (2026-10-09)
- Kitchen-sink PDF baseline is preserved and recorded in Sprint 065 Builder evidence. No release, publication, platform certification, or V0.11 completion is implied.

## V0.11 Sprint 066 Entry Questions (2026-10-09)

- **Resolved:** Sprint 065 is COMPLETE / APPROVED WITH RECORDED RESIDUALS; Sprint 066 is authorized for the master-plan shared Markdown/assets/link model.
- **Resolved for Sprint 066 (2026-10-09):** the user selected a 4,000,000 decoded-pixel per-image limit, alongside the accepted 4 MiB input and 4 MiB sanitized-output bounds; the Lead Developer subsequently accepted and closed Sprint 066. Existing aggregate worker caps remain unchanged.
- **Resolved for Sprint 066 (2026-10-09):** the user selected the proposed local-file hyperlink extension allowlist `.pdf`, `.png`, `.jpg`, `.jpeg`, `.txt`, `.csv`, and `.json`; the Lead Developer subsequently accepted and closed Sprint 066. This does not claim that viewer prompts or restrictions are absent.
- **Windows viewer evidence (2026-10-09):** Windows 11 Home 10.0.26300 x64; Word desktop 16.0.20430.20092, Click-to-Run channel ID `492350f6-3a01-4f97-b9c0-c7c6ddf67d60`. The reviewer confirmed a disposable relative TXT hyperlink opened without a desktop repair or link prompt. Word for the Web loaded the probe but exposed its relative target as `https://./sprint066-companion.txt`; the target was not clicked. The web app did not expose a formal version/channel. Reviewer: the user, self-identified; display name not recorded. Other local target types and Word web link opening remain unverified.
- **Chart residual carried forward:** preserve existing OpenAMX semantics and HTML/PDF meaning. The numeric-line category-spacing mismatch, more than two unit axes, null/empty cases, and Word persistence remain unresolved until direct Windows Word testing. If still irreconcilable, obtain a specific Lead Developer decision before Sprint 069; no silent coercion or image fallback.
- **Preview design resolved for Sprint 070 only:** opaque target ID plus active frame/revision binding, host mapping/revalidation, allowlist, confirmation, and stale/forged/raw-path rejection are approved as design direction. No Sprint 066 RPC/iframe change.
- **Resolved:** the Lead Developer accepted and closed Sprint 066 on 2026-10-09. This closes Sprint 066 only; no release, publication, platform certification, V0.11 completion, or additional downstream authorization is implied.

- No new product-scope question is opened by preparation. Follow `planning/plan-openamxV11MasterSprintPlan.md`; implementation-facing details and feasibility evidence are owned by Sprint 065.
- **Resolved:** Sprint 065 is COMPLETE / APPROVED WITH RECORDED RESIDUALS by Lead Developer disposition (2026-10-09). Sprint 066 is authorized for the master-plan shared Markdown/assets/link model.
- **Windows evidence recorded for Sprint 066:** the Windows host and Word desktop versions, channel ID, reviewer role, date, and relative-TXT probe actions are in `planning/sprints/0066-v11-shared-markdown-assets-links/builder-evidence.md`. Sprint 065's chart edit/save/reopen and desktop confirmation of its Word web chart download remain blocked and are not retroactively counted as passed.
- **Cross-surface chart residual:** Native chart behavior must match established OpenAMX semantics and HTML/PDF meaning. Recheck on Windows. If numeric axes, multiple unit axes, null/empty data, order, or grouping cannot be represented faithfully, stop and return a concrete case for Lead Developer decision before Sprint 069 implementation. No coercion or static-image fallback is approved.
- **Resolved image bounds:** 4 MiB source, 4,000,000 decoded pixels, and 4 MiB sanitized output per image. No worker-cap change. Sprint 066 was accepted and closed by the Lead Developer on 2026-10-09.
- **Windows local-link follow-up:** Word desktop opened the relative TXT probe without a prompt; Word for the Web exposed its relative target as `https://./sprint066-companion.txt` and it was not clicked. Final-output-relative materialization and other target types remain for destination sprints. Do not generalize or bypass viewer restrictions. Owner: Lead Developer / destination sprint reviewer.
- **Resolved preview design:** The opaque target ID/current frame+revision/host validation/allowlist/confirmation protocol is approved as design direction for Sprint 070. Sprint 066 must not change RPC, preview behavior, or iframe permissions.
- Kitchen-sink PDF baseline is preserved and recorded in Sprint 065 Builder evidence. No release, publication, platform certification, or V0.11 completion is implied.

## V0.10 Sprint 064 Closeout (2026-10-08)

- **Resolved for Sprint 064 by Lead Developer disposition:** COMPLETE / APPROVED WITH RECORDED RESIDUALS. The measured SSIM miss remains below target, the 2 CSS px bounds remain unmeasured, and the data-editor polling timeouts remain unpassed; approval records these as residuals and does not waive or reclassify them.
- Final V0.10 implementation acceptance is resolved by the separate disposition below; no release or publication authorization is recorded.

## V0.10 Sprint 064 Lead Developer Disposition (2026-10-08)

- **Resolved for Sprint 064, not for the version:** the Lead Developer approved Sprint closeout with the SSIM miss and unmeasured 2 CSS px chart bounds retained as named residuals. The threshold was not changed or waived.
- **Resolved: final V0.10 implementation status.** The Lead Developer accepted and closed the implementation with recorded residuals. The data-editor full-suite timeout remains unpassed in its parallel and isolated reproductions; serial root pass does not erase those results.
- Native stable Linux x64 window startup passed once; other OS/architectures/browser engines and formal accessibility audit remain unverified. No publication/release readiness claim is made.

## V0.10 Sprint 064 Preparation (2026-10-08)

- **Resolved by separate Lead Developer dispositions:** Sprint 062 and Sprint 063 are each COMPLETE / APPROVED WITH RECORDED RESIDUALS; Sprint 064's dependency gate is satisfied. These do not imply integrated V0.10 acceptance.
- **Unpassed full-suite residual:** Sprint 063's parallel root suite had two desktop data-editor polling timeouts; serial retry had one mapped-data diagnostic test timeout at 532 ms against the 500 ms polling window. Re-run and preserve the exact outcome; owner remains the existing test/runtime boundary unless a V0.10 reproduction proves otherwise. No unrelated fix is authorized.
- Re-measure approved cross-surface visual tolerance across HTML/desktop/PDF using matched crops and the proposed SSIM >= 0.97 / plot-label bounds <= 2 CSS px where meaningful. If inapplicable or missed, submit raw evidence and an alternative/tolerance decision for Lead Developer review.
- Carry explicit evidence gaps: no native Electrobun window/install/launch; other operating systems/architectures and browser engines not certified; no formal accessibility audit; no >5,000-point end-to-end bound; raw generated SVG IDs vary; product caps remain unchanged; no publication/release readiness.
- Sprint 064 must test standalone/offline and actual preview security, accessible data/print, PDF raster/text/fonts/page flow, package worker scope, and bounded end-to-end output. Record each target/status separately; no cross-surface result is inferred from an adjacent surface's pass.
- Current reporting docs, representative examples/output and bundled Help should describe only verified interactive HTML/desktop and static PDF behavior. Do not add language syntax, DOCX improvement claims, or platform guarantees.
- Request a separate Lead Developer final V0.10 disposition after evidence review. Sprint 064 Builder completion does not self-accept or authorize publication.

## V0.10 Sprint 063 Lead Developer Closeout (2026-10-08)

- **Resolved by Lead Developer disposition: COMPLETE / APPROVED WITH RECORDED RESIDUALS.** Sprint 063 is accepted and closed. Production static ECharts SSR, actual CLI PDF raster/font inspection, valid-chart failure/atomic preservation, desktop worker/RPC path, root build, and focused regressions are recorded in `planning/sprints/0063-v10-static-echarts-pdf-charts/builder-evidence.md`.
- Preserve one unpassed full-suite residual: the desktop data-editor mapped-data diagnostic test exceeded its fixed 500 ms job-poll window (532 ms) in the serial suite; the parallel run had two similar timeout failures. Focused PDF/CLI/presentation/model/DOCX/worker regressions pass. This is unrelated and unchanged.
- No new chart semantics, public diagnostic, engine, runtime dependency, or limit decision was made. Native desktop launch, other platforms, cross-surface tolerance, >5,000-point end-to-end behavior, and Sprint 064 integrated acceptance remain separate/unverified.

## V0.10 Sprint 063 Preparation (2026-10-08)

- **Resolved by prior Lead Developer dispositions:** Sprint 061 and Sprint 062 are COMPLETE / APPROVED WITH RECORDED RESIDUALS. Sprint 063 depends on Sprint 061 only and may proceed independently of Sprint 062; Sprint 064 still requires both integration sprints.
- **Resolved by approved architecture:** use ECharts `6.1.0` Bun SSR SVG and the shared `createChartViewModel` in the existing pdfmake pipeline. Keep PDF static, searchable, offline, and atomic; no browser-PDF architecture or DOCX chart work.
- Sprint 060's actual PDF feasibility was limited to five isolated SVG fixtures, pdfmake `0.3.11`, and Linux. Sprint 063 must inspect production model SVG and real rasterized reports, preserve the tested SVG-feature boundary, and record any unsupported construct rather than silently expanding renderer architecture.
- ECharts-generated SVG IDs differ by render. Establish semantic and raster appearance stability; do not assert PDF byte identity or normalize XML with regex. If deterministic identifiers are required beyond this evidence, document a structural solution and obtain direction before broad serialization changes.
- Sprint 060 did not expose a valid public chart-render failure seam/diagnostic. Sprint 063 should test a narrow failure path and atomic preservation; if a new public diagnostic contract is needed, record a minimal proposal and request Lead Developer direction instead of inventing a code.
- Carry Sprint 062 residuals unchanged: no native Electrobun window/install/launch or other OS/browser certification, no formal accessibility audit, no cross-surface visual tolerance, no >5,000-point end-to-end bound, and valid chart-render failure injection remains unavailable unless Sprint 063 directly resolves its PDF-specific path.

## V0.10 Sprint 062 Preparation (2026-10-07)

- **Resolved by Lead Developer disposition (2026-10-07):** Sprint 061 is COMPLETE / APPROVED WITH RECORDED RESIDUALS and closed. Sprint 062 may consume the shared `createChartViewModel` implementation and exact root ECharts `6.1.0` dependency. This is not browser, desktop, PDF, or V0.10 acceptance.
- **Open security gate carried from Sprint 060:** external link and meta-refresh content initiated navigations from an opaque script-enabled iframe despite CSP and `navigate-to 'none'`. Sprint 062 must eliminate the active navigation/resource paths and prove zero attempted requests in the actual HTML and both desktop preview frames before adding `allow-scripts`. Owner: Sprint 062 Builder; Lead Developer disposition required if containment needs scope/security changes.
- The report content policy must explicitly handle raw HTML, anchors/URL protocols, meta/base/form/frame/object/embed, remote images/styles/fonts/media, CSS/SVG references, chart labels/tooltips, and safely encoded script payloads. Preserve visible text without active external navigation; use a maintained allow-list sanitizer or request direction if no suitable solution fits Bun.
- Actual Electrobun package/resource resolution remains unavailable; a source bundle or dev preview is not package evidence. Verify the real packaged worker/resource path on available host(s), or record it blocked/unavailable.
- Carry Sprint 060 residuals accurately: inaccurate default ARIA (use Sprint 061 metadata instead), generated SVG ID variation, cross-surface tolerance and >5,000-point end-to-end envelope unmeasured, pointer/keyboard/touch behavior unverified, and public chart-render failure injection unavailable. Sprint 062 may add evidence only for its own tested behavior; Sprint 063/064 retain their ownership.

## V0.10 Sprint 062 Builder Closeout (2026-10-08)

- **Resolved by current-output reproduction and adversarial browser checks:** an authored external Markdown link generated a real request before remediation. Maintained `sanitize-html@2.17.0` allow-list removes dangerous/resource markup and makes links inert while preserving visible text. Sprint 060's meta-refresh case was a `srcdoc` injection; final checks cover refresh markup and observe request attempts in standalone and desktop preview contexts.
- **Resolved for the script permission gate:** actual standalone and sandbox-empty preview tests passed first; then an opaque test-only `allow-scripts` frame rendered generated charts, denied parent/bridge/application/storage access, and produced zero attempted requests. Only after these checks did both App.vue iframe call sites receive exactly `allow-scripts`. The actual app preview tests continue to prove zero external attempts and opaque-origin denial.
- **Resolved for destination evidence:** local `file://` Chromium rendered all four model kinds and 10 charts with networking disabled. The actual stable Electrobun archive contains the mapped Bun worker, sharp native resources and fonts; an extracted archive worker previewed an executable chart within the existing HTML cap. This is not a native Electrobun window/install/launch result.
- **Resolved for interaction/lifecycle checks:** focused browser evidence covers tooltip payload escaping, legend/table independence, numeric line wheel and drag pan, keyboard zoom/reset, touch zoom, wide/narrow rendering, print table/plot visibility, and ECharts disposal after chart removal. Formal accessibility audit, other browser engines, >5,000-point end-to-end bound, visual comparison tolerance, and valid-render failure injection remain residuals.
- **Resolved by Lead Developer disposition (2026-10-08): COMPLETE / APPROVED WITH RECORDED RESIDUALS.** Sprint 062 is closed. Its native launch/platform, non-Chromium, formal accessibility, visual-tolerance, >5,000-point, and valid render-failure gaps remain residuals in Builder evidence; they are not reported as passing. PDF chart work remains Sprint 063; cross-surface/integrated acceptance remains Sprint 064.

## V0.10 Sprint 061 Preparation (2026-10-07)

- **Resolved by Lead Developer authorization (2026-10-07):** add a narrowly scoped immutable unit/dimension metadata field to chart emissions; Sprint 061 may edit the runtime snapshot boundary and focused tests. Preserve existing normalized values and do not redo normalization. Implementation evidence is in `planning/sprints/0061-v10-shared-chart-model-openamx-theme/builder-evidence.md`.
- **Resolved by Lead Developer disposition (2026-10-07):** Sprint 061 is COMPLETE / APPROVED WITH RECORDED RESIDUALS and closed. The Sprint 060 residuals remain unpassed and retain their existing owners; this does not imply HTML/PDF/desktop integration or V0.10 acceptance.
- **Resolved by Lead Developer disposition (2026-10-07):** Sprint 060 is COMPLETE / APPROVED WITH RECORDED RESIDUALS and Sprint 061 is explicitly authorized. Use ECharts `6.1.0` at the proposed shared root dependency placement. The approval is not evidence of production integration, packaged desktop resolution, legal clearance, or final V0.10 acceptance.
- Sprint 060's approved contract resolves chart-kind orientation/order, numeric/DateTime/measurement behavior, unit axes, null/empty/group semantics, interactions, palette/accent direction, dimensions, and accessibility requirements. Implement those decisions; do not reopen semantics absent a concrete contradiction.
- Keep the Sprint 060 external-link/meta-refresh network-navigation failure open for the later script-enabled preview integration gate. Production iframe scripts remain disabled; CSP plus opaque origin alone did not prevent navigation.
- Preserve the other named residuals: actual Electrobun package/resource resolution unavailable; inaccurate default ECharts ARIA for null/DateTime; generated SVG IDs vary; cross-surface tolerance and >5,000-point end-to-end behavior unmeasured; pointer/keyboard/touch and public render-failure injection unavailable. Record any direct Sprint 061 evidence separately without retroactively promoting earlier statuses.
- If code reveals the captured `ChartViewEmission` or measurement representation cannot satisfy an approved rule without changing runtime semantics or scope, record a minimal repro and request Lead Developer direction. Otherwise proceed with a typed, pure model and deterministic theme.

## V0.10 Sprint 060 Gate Disposition and Residuals (2026-10-07)

- **Resolved by Lead Developer disposition (2026-10-07):** all Sprint 060 contract and architecture proposals are approved; Sprint 060 is COMPLETE / APPROVED WITH RECORDED RESIDUALS; Sprint 061 is explicitly authorized but has not started.
- Follow-up residuals remain: untrusted link/meta-refresh navigation attempts; inaccurate default ECharts ARIA for null/DateTime; actual Electrobun packaged-resource test unavailable; raw SVG ID churn; no cross-surface visual metric; only a 5,000-point evidence envelope; pointer/keyboard/touch behavior not tested; no public valid-render failure injection/diagnostic. Retain these exact statuses. Production iframe scripts must not be enabled until untrusted navigation is prevented and tested.
- Product limits, legal conclusions, cross-platform support, release readiness, and V0.10 implementation completion are not approved or claimed by this disposition.

## V0.10 Sprint 060 Preparation (2026-10-07)

- The V0.10 master plan resolves product scope but leaves implementation-facing chart, interaction, visual, packaging, and security detail to Sprint 060. Complete the Sprint 060 decision register with evidence-backed proposals; do not treat this preparation as approval.
- Which exact ECharts release and package placement can satisfy Bun SVG, browser-local standalone HTML, pdfmake, and desktop packaged-runtime needs while meeting license/notice and size constraints? Owner: Sprint 060 Builder; disposition: Lead Developer.
- Can ECharts SVG render reliably in the existing pdfmake pipeline and packaged desktop environments, including required fonts, labels, null states, and offline resources? If not, document alternatives and request explicit architecture/scope direction before implementation.
- What exact behavior is correct for all existing chart kinds, DateTime/measurement axes, independently normalized units, null/empty/grouped data, and per-kind interactions while preserving existing AMX semantics? Owner: Sprint 060 Builder proposal; Lead Developer approval required for any unresolved semantic choice.
- What isolated iframe/bootstrap/resource policy supports required interactions while denying report-authored execution, parent/application/bridge access, and unapproved network? Require adversarial evidence before enabling any script permission.
- What representative data/output bounds and measurable HTML/PDF comparison tolerances are justified by current limits and evidence? Propose values in the contract; no product-limit change is authorized here.
- Sprint 060 has no sprint dependency. Its gate remains open until the Lead Developer explicitly approves or keeps it blocked; Sprint 061 is not authorized by Builder completion alone.

## V0.9 Sprint 059 Builder Closeout (2026-10-07)

- **Resolved by tokenizer regression:** unterminated AMX strings/interpolations previously kept TextMate rules active across Markdown fences. End-of-line recovery now unwinds those rules; malformed strings, nested braces, exact fence lengths, following inert fences, and narrative interpolation boundaries pass actual tokenization tests. No language/runtime semantics changed.
- The Hutch wrapper retry stalled at 510 seconds; direct typecheck/build/resource equivalents passed independently. The wrapper and direct statuses are kept separate in Builder evidence.
- Request a separate final V0.9 disposition, including the repeated Hutch wrapper stall and historical Windows residuals. Sprint 059 Builder evidence is not self-acceptance.

## V0.9 Sprint 059 Preparation (2026-10-07)

- **Resolved by Sprint 058 disposition:** Sprint 059 follows Sprint 058 **COMPLETE / APPROVED** and owns only final verification/acceptance closeout. Sprint 058's actual TextMate tokenization and Hutch wrapper checks remain accepted, unpassed verification residuals.
- No new language/business-rule question is open. Keep the approved V0.9 contract and Sprint 051 technical appendix authoritative; do not introduce feature work under the closeout sprint.
- Builder should use an available TextMate-compatible tokenizer or justify a minimal test-only dependency; it must exercise the actual grammar. Make one bounded Hutch wrapper attempt and report wrapper and direct command outcomes distinctly.
- Preserve the Sprint 053/054/057 Windows results separately. If a new concrete functional defect or a blocker to required verification appears, record the exact reproduction and request Lead Developer direction. Final V0.9 acceptance remains a separate explicit Lead Developer disposition.

## V0.9 Sprint 058 Builder Closeout (2026-10-07)

- **Resolved by focused editor evidence:** shared completion lacked the V0.9 `dimension` and `unit` keywords; the VS Code TextMate keyword rule also omitted them. Both are corrected and covered. Rename now rejects those keywords. Shared and Extension Host checks prove imported dimension/unit declarations resolve to declaring-module ranges, references, hover, and unit rename.
- **Resolved by example execution:** the positive V0.9 report fixture uses a module-owned measurement type/function, JSON `{value, unit}` input, conversion and explicit rounding, JSON output, narrative display, a measurement table, and a chart. CLI run/render and its example regression pass.
- **Accepted verification residual:** a TextMate grammar tokenizer was not installed/available in this workspace. The host test inspects the actual grammar rule and executable/inert fence definitions, but does not execute TextMate tokenization; this remains unpassed.
- **Accepted verification residual:** `bun run --cwd desktop-app typecheck` and `build:web` did not get past `hutch electrobun prepare`, which waited idle for 7m47s and was stopped. Direct `vue-tsc`, Vite production build, Bun worker build, and runtime-resource copy scripts passed; the wrapped checks remain unpassed.
- Final root build passed; root suite passed 377 tests with 2 Windows-only skips and 0 failures; Linux VS Code host passed 22 tests. Keep the Sprint 053/054/057 Windows results as separate, unpassed historical findings; this Linux run did not rerun those hosts. Full results are in [Sprint 058 Builder evidence](sprints/0058-v09-editor-parity-documentation-acceptance/builder-evidence.md).
- **Lead Developer disposition (2026-10-07): COMPLETE / APPROVED.** The Lead Developer accepts Sprint 058 as complete with the above verification residuals recorded. The Builder's root/available-host results and historical Windows findings retain their exact pass/fail status. This does not claim final V0.9 acceptance or native/platform certification.

## V0.9 Sprint 058 Preparation (2026-10-07)

- **Resolved by prior Lead Developer dispositions:** Sprint 053, Sprint 054, and Sprint 057 satisfy Sprint 058's dependency gate. Their Windows VS Code host/desktop RPC findings remain separate, unpassed residuals in their respective evidence; Sprint 058 does not presume those checks passed.
- No new V0.9 business-rule decision is open for Sprint 058 preparation. Follow the approved `docs/language-spec-v0.9.md`, Sprint 051 technical appendix, and master plan. Editor differences are handled by verifying/fixing only capabilities each client already supports.
- If the Builder finds a concrete implementation/specification conflict or a platform residual blocks a required behavior check, record the minimal reproduction, expected contract, actual result, and affected surface here. Obtain Lead Developer direction before changing approved semantics; otherwise proceed with the bounded scope and report the residual.
- Builder evidence and a separate Lead Developer disposition remain required. Sprint preparation does not claim integrated acceptance or V0.9 completion.

## V0.9 Sprint 057 Preparation (2026-10-06)

- **Resolved by Sprint 056 disposition:** Sprint 057 may proceed using the approved measurement runtime values and Sprint 055 registry. Sprint 056 is COMPLETE / APPROVED; its Windows Extension Development Host run (15 pass/5 fail) and unrelated full-worktree whitespace finding remain unpassed residuals.
- The approved Sprint 051 contract resolves JSON/CSV shapes, restricted external unit syntax, diagnostics/locations, schema inspection, chart normalization/labels, and renderer-specific empty/null behavior. No other new business-rule decision is open for Sprint 057.
- If implementation exposes an actual conflict in the approved data/report contract, record a minimal reproducible case here and request Lead Developer direction before changing behavior. The Builder must separately record actual results and request disposition.
- **Resolved by Lead Developer direction (2026-10-06):** for the record-backed empty-chart case below, align PDF table widths with the existing heading count so the approved output (no chart SVG plus a header-only data table) is produced. The Builder applied the narrow width fix and verified the empty/all-null report cases; this decision is not a Sprint 057 disposition. Focused reproduction: an empty `bar(rows)` where `rows: Row[]` and `Row` has a category plus one series field, then `preparePdfReport` and `serializePdfReport`. Before the fix, pdfmake threw in `DocMeasure.measureTable` because `c._minWidth` was undefined.
- **Lead Developer acceptance finding (2026-10-07), resolved by Lead Developer direction:** `types/nameplate.amx` exports `dimension ApparentPower`, `unit MVA: ApparentPower`, and `type NameplateData { PowerRating_MVA: ApparentPower, ... }`. The report imports only `{NameplateData}` and declares `input nameplateData: NameplateData[]` from CSV cells such as `75 MVA`. Loading failed with `AMX4003 CSV records may contain only scalar fields`, because record field annotations were resolved against the entry module's dimensions. This is not scheduled for a later sprint (Sprint 057 owns JSON/CSV contracts and unit validation), so it was fixed in Sprint 057. Direction: imported record fields resolve their dimension, and external unit text, against the units visible in the module that **declares the record type**; the report needs no extra import.
- The same acceptance run exposed two coupled defects, now also fixed in Sprint 057:
  - Narrative `{{transformer.PowerRating_MVA}}` rendered `[object Object]` instead of `value unit`.
  - An imported function with a dimension-typed parameter or return failed with `AMX3001 Unknown type` when called from a module that does not import the dimension. This one is Sprint 056-owned; the Lead Developer approved fixing it in Sprint 057 with a regression test.
- **Resolved by Lead Developer disposition (2026-10-07): COMPLETE / APPROVED.** The Lead Developer re-tested the acceptance scenario and accepted Sprint 057 as complete. The desktop RPC Windows path-separator assertion and the Windows extension-host result (15 pass/5 fail) remain unpassed residuals, documented in [Sprint 057 Builder evidence](sprints/0057-v09-measurement-data-reporting-integration/builder-evidence.md).

## V0.9 Sprint 056 Preparation (2026-10-06)

- **Resolved by Sprint 055 disposition:** Sprint 056 may proceed using its approved metadata registry. Sprint 055 is COMPLETE / APPROVED; its Windows Extension Development Host result (15 pass/5 fail) remains unpassed.
- **Resolved by Sprint 053 disposition:** Sprint 053 measurement-to-string behavior was deferred to Sprint 056. The approved text form is displayed numeric value followed by the selected unit text; existing scalar conversion and narrative interpolation remain unchanged.
- No new business-rule decision is open for Sprint 056 preparation. Follow the approved Sprint 051 measurement precedence, arithmetic, scale/canonicalization, aggregate, domain, and diagnostic rules. If implementation uncovers a conflict, record a minimal case and request Lead Developer direction before changing behavior.

## V0.9 Sprint 056 Builder Closeout (2026-10-06)

- Builder implementation followed the approved Sprint 051 semantics and Sprint 055 registry without identifying a contract conflict requiring changed behavior. No new semantic question is being proposed.
- **Resolved by Lead Developer disposition (2026-10-06): COMPLETE / APPROVED.** The Lead Developer accepted Sprint 056 as complete. The Windows extension-host result remains unpassed (isolated run 15 pass/5 fail), and the unrelated full-worktree diff-check residual remains documented in [Sprint 056 Builder evidence](sprints/0056-v09-measurement-expressions-arithmetic-conversion/builder-evidence.md).

## V0.9 Sprint 055 Builder Closeout (2026-10-06)

- **Resolved by Sprint 052 disposition:** Sprint 055 may proceed. Sprint 052 is ACCEPTED WITH RECORDED RESIDUALS. Sprint 053 is accepted and Sprint 054 is COMPLETE / APPROVED; neither is a dependency. Existing Windows extension/desktop test failures remain unpassed.
- The approved Sprint 051 blueprint resolves identity, vectors, unit scales, source order, explicit imports/exports, the exact SI inventory, diagnostics, and registry constraints. No new business-rule decision is open for Sprint 055 preparation.
- **Resolved by Lead Developer direction (2026-10-06):** implement explicit dimension/unit re-exports as `export { Name, ... }`, preserving imported declaration identity.
- Builder found no remaining contract conflict; metadata-only registry construction and canonical identity are implemented and verified. **Resolved by Lead Developer disposition (2026-10-06): Sprint 055 is COMPLETE / APPROVED.** The Lead Developer verified the evidence; the Windows extension-host failures remain recorded as unpassed residuals.

## V0.9 Sprint 054 Preparation (2026-10-06)

- **Resolved by prior disposition:** Sprint 052 is ACCEPTED WITH RECORDED RESIDUALS; Sprint 054 may proceed. Sprint 053 is ACCEPTED but is not a dependency; its Windows Extension Development Host result remains unpassed (13 pass, 6 fail).
- The approved Sprint 051 list contract resolves indexing, insertion/removal semantics, diagnostics, static/runtime checks, alias/import protection, loop snapshots, and view isolation. No additional business-rule decision is open for Sprint 054 preparation.
- Builder implementation found no conflict or gap requiring a semantic decision. Validation residuals are environmental Windows host/path failures, recorded without changing the approved contract; see `planning/sprints/0054-v09-one-based-list-access-safe-mutation/builder-evidence.md`.
- **Resolved by Lead Developer disposition (2026-10-06):** Sprint 054 is COMPLETE / APPROVED. The Windows desktop RPC and VS Code host failures remain documented, unpassed platform residuals.
- If implementation exposes a conflict or gap in the approved list contract, record the exact source/operation and expected alternatives here and obtain Lead Developer direction before changing behavior.

## V0.9 Sprint 053 Preparation (2026-10-06)

- **Resolved by Lead Developer disposition:** Sprint 052 is ACCEPTED WITH RECORDED RESIDUALS; Sprint 053 may proceed. Its five Windows VS Code Development Host failures are preserved as unpassed residuals, not silently waived as passes.
- No new business-rule decision is required for Sprint 053 preparation. The approved string contract and Sprint 051 precedence/diagnostic decisions govern escapes, interpolation, conversion, and source mapping.
- Coordinate measurement-to-string verification with Sprint 056, when measurement values exist. If interpolation integration reveals a scope ambiguity or requires a semantic change, add the precise case here and request Lead Developer direction before proceeding with that change.

## V0.9 Sprint 053 Builder Closeout (2026-10-06)

- No new semantic question remained after implementation; the approved finite escapes, double-quote-only interpolation, scalar conversion, diagnostics, and narrative isolation rules were applied as written.
- Measurement-to-string output remains deferred to Sprint 056; Sprint 053 did not invent measurement runtime semantics.
- The extension host rerun is still not green on Windows (13 pass, 6 fail: five `EBUSY` cleanup failures and one path-case assertion). Sprint 052's accepted five-failure residual remains intact; the current result is reported separately in [Sprint 053 Builder evidence](sprints/0053-v09-string-escapes-expression-interpolation/builder-evidence.md).
- **Resolved by Lead Developer disposition (2026-10-06): Sprint 053 ACCEPTED and approved for closure.** The Windows VS Code Development Host result remains an unpassed residual; measurement-to-string verification remains with Sprint 056. No unresolved behavior question remains for Sprint 053.

## V0.9 Sprint 052 Lead Developer Disposition (2026-10-06)

- **Resolved by explicit Lead Developer disposition (2026-10-06): ACCEPTED WITH RECORDED RESIDUALS.** Accept Sprint 052 with the Builder evidence and the Windows VS Code Development Host residual below. This disposition does not claim the host suite passed or accept downstream V0.9 work.
- The extension script compiles the extension and host tests successfully, but its Windows Development Host run reports 14 passing tests and five failures: four `EBUSY` temp-directory cleanup errors and one path-case assertion. Keep those failures visible in `builder-evidence.md`.
- No ambiguity in the approved language contract was found. Any future behavior or scope change still requires a new Lead Developer decision.

## V0.9 Sprint 052 Preparation (2026-10-06)

- **Resolved by Sprint 051 approval:** Sprint 052 may begin; the contract gate is CLOSED / APPROVED. Strict checking, valid unannotated inference, constructor `=`/colon rejection, multiline nesting, diagnostics, and compatibility boundaries are specified by the approved language contract and Sprint 051 blueprint.
- No new business-rule decision is required for Sprint 052 preparation. If implementation reveals an ambiguity or a behavior change beyond the approved contract, record the concrete case here and request Lead Developer direction before changing the contract.
- Builder to report any supported checking entry point that cannot be made unconditional within this sprint's scope as a blocker; do not silently leave a bypass or defer it without disposition.

## V0.9 Sprint 051 Technical Contract Gate (2026-10-06)

- **Resolved by explicit Lead Developer approval (2026-10-06): precedence.** The exact grouping, precedence/associativity table, attachment/conversion/indexing examples, malformed cases, and loop `in` distinction in the Sprint 051 blueprint are approved.
- **Resolved by explicit Lead Developer approval (2026-10-06): dimension identity and canonicalization.** Qualified module/declaration identity, structural vectors, scale/conversion/cancellation behavior, canonical compound serialization, and external-unit round trips in the blueprint are approved.
- **Resolved by explicit Lead Developer approval (2026-10-06): SI library.** The complete enumerated inventory, exact names/definitions/aliases, project-local `./libraries/si.amx` placement and imports, export syntax, and stated exclusions in the blueprint are approved.
- **Resolved by explicit Lead Developer approval (2026-10-06): aggregates and views.** The aggregate/math examples, display-unit rules, typed empty sum, empty `min`/`max`/`mean` errors, chart labels, and existing HTML/PDF/DOCX empty/all-null behavior documented in the blueprint are approved.
- **Resolved by explicit Lead Developer approval (2026-10-06): static/runtime boundary.** The syntax-directed safe constant subset and runtime ownership of dynamic values/lengths, with no arbitrary execution during analysis, are approved.
- **Resolved by explicit Lead Developer approval (2026-10-06): diagnostics.** The proposed `AMX3006`–`AMX3010`, `AMX1008`–`AMX1009`, and `AMX4004`–`AMX4005` allocations, messages/categories and location payload expectations in the blueprint are approved; existing code meanings remain unchanged.
- **Resolved by explicit Lead Developer approval (2026-10-06): compatibility and handoff.** The conformance/migration cases, cross-surface ownership/test seams, and Sprint 052–058 dependency sequence in the blueprint are approved. Existing requirements in the V0.9 contract/master plan remain authoritative.
- **Disposition:** The Lead Developer approved the Builder Contract Proposal in the Sprint 051 `blueprint.md` on 2026-10-06. The Sprint 051 technical contract gate is closed. This approval authorizes the approved design as the implementation contract, not implementation completion; subsequent sprints remain subject to their documented dependencies and scope.
- No unresolved Sprint 051 technical gate question remains. Any later request that would change the approved V0.9 scope must be raised as a new Lead Developer decision before implementation.

## V0.8 Sprint 050 Builder Closeout (2026-10-04)

- **Resolved by fixture evidence:** disposable versions `0.6.1` and `0.6.2` collect independently at distinct full fixture commits. Identical and conflicting same-version collection attempts are refused; accepted assembly bytes and source manifests remain unchanged. Stale-version, mixed-commit, incomplete transfer, unsafe/corrupt/duplicate inputs, mocked publication retries, and the no-credentials path are covered by `tests/release.test.ts`.
- **Resolved by Lead Developer disposition:** Sprint 049 is COMPLETE WITH RECORDED RESIDUALS and Sprint 050 is COMPLETE WITH RECORDED RESIDUALS. The user reports all features tested and satisfactory; this satisfies the sprint closeout gate without upgrading Builder work to acceptance retroactively.
- **Accepted residual for sprint closure:** no fresh matching production release build/collection or separately authorized unused version/destination was available. Preserve the existing 0.8.0 output and do not combine mismatched commits. This is not a release artifact or publication-readiness claim.
- **Accepted residual for sprint closure:** Marketplace metadata for the dual-license offer and third-party notice requirements remain unconfirmed by the license owner. Production verification/publication remains blocked until confirmed.
- **Accepted residual for sprint closure:** no injected filesystem failure after local assembly staging began. Incomplete transferred bundles are rejected before output mutation; remote interrupted-upload/retry behavior is mock-tested.
- **Accepted native-evidence residual:** the Lead Developer reports feature testing satisfactory, but no new Sprint 050 installer/host/step matrix was recorded. Sprint 048's report remains separately attributed and the other five requested targets remain unverified.

## V0.8 Sprint 050 Closeout Resolution (2026-10-04)

- Sprint 049's required Lead Developer disposition is recorded as COMPLETE WITH RECORDED RESIDUALS in its Builder evidence; the Sprint 050 dependency gate is closed.
- The current production release exercise is accepted as a named residual because a fresh matching commit/version and absent accepted destination were unavailable. The retained 0.8.0 target is preserved byte-for-byte; fixture results are not represented as matching production artifacts.
- License and notice readiness is accepted as a Sprint 050 closeout residual only. The extension metadata/notices require owner confirmation before `release:verify` or publication readiness can pass.
- No real GitHub release was selected; tests remained mocked. Marketplace upload remains manual and was not attempted.
- The Lead Developer's feature acceptance is recorded without inferring exact host/session steps, a new native install/launch result, or target support beyond existing evidence.
- The un-injected local assembly staging-failure path is accepted as a residual for this sprint; no follow-up test is required for Sprint 050 closeout.
- Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified as native targets and are accepted residuals for this sprint.

## V0.8 Sprint 049 Accepted Residuals (2026-10-04)

- **Verified package evidence:** the supplied AGPLv3 file is included in the 8-file VSIX and the archive is platform-neutral by contents. This does not establish Marketplace acceptance for the dual-license offer.
- **Accepted license/notices residual:** owner confirmation of Marketplace metadata and whether third-party notices are required remains unresolved. No legal terms/notices were authored. Production `release:verify` and publication readiness remain blocked until resolved.
- **Verified fixture behavior:** collection validates versions, full commits, exact files, hashes, sidecars, and safe archive paths; mock-only publication coverage includes tags, partial acknowledgement, authentication, conflict, interrupted upload, retries, and additions.
- **Accepted production-assembly residual:** the retained desktop target and extension candidate have different source provenance; no real matching extension bundle/assembly was produced. Preserve the 0.8.0 desktop bundle unchanged; never force the mismatch.
- **Accepted publication/target residual:** no public GitHub release or Marketplace upload occurred. Marketplace remains manual; five desktop targets remain unverified, not unsupported.

## V0.8 Sprint 048 Desktop Packaging Questions (2026-10-03)

- **Resolved for installer feasibility:** Hutch `0.27.1` with exact Electrobun `2.0.1` and `hutch electrobun build --env=stable` produced a fresh Linux x64 `.tar.gz` Setup installer plus update metadata/archive. No extra installer tool or format substitution was required. Build evidence is from detached clean commit `91682f150a491aee7ff3c0c8320555b6c594d449`; it is feasibility evidence, not a publishable artifact for the active source changes.
- **Resolved for Sprint 048 approval by Lead Developer direction (2026-10-04):** the Lead Developer reports using the latest correct installer and confirms that the application launches and works correctly. Record this as Lead Developer-reported native-host acceptance. Exact OS/session, sample-preview actions, close/uninstall, and user-data behavior were not supplied; the Builder did not independently repeat those checks. Linux arm64, Windows x64/arm64, and macOS x64/arm64 remain unverified.
- **Packaging failure/correction retained:** the 0.6.0 Setup installer failed because Electrobun's bundled USTAR parser rejected a PAX LongLink for a long GLib development header. Commit `0c05a42` omits that unused header and adds a long-path guard. The 0.6.0 target remains retained and unchanged; 0.8.0 is the approved built target.
- **Partially resolved for tested Linux only:** host is Omarchy Linux x86_64, kernel `7.2.5-3-omarchy`. The installed native wrapper requires system WebKitGTK 4.1, GTK/GLib, and related graphics/media libraries. This establishes neither minimum OS nor universal Linux support. Other Linux distributions and unsigned-warning behavior remain unverified.
- Can the existing stable packaging chain produce the approved native installer formats for each other requested target, and which architectures are known supported, unavailable, or confirmed unsupported? Owner: Sprint 048 Builder / Lead Developer with access to native hosts. Remote targets remain `unverified` without direct/toolchain evidence; any format/toolchain substitution needs explicit approval.
- What actual native install/launch/uninstall behavior can be evidenced on this host, including whether application data and user documents survive uninstall? Owner: Sprint 048 Builder. Browser or mock checks are not substitutes.
- **Historical sequencing resolution (2026-10-03):** Sprint 047 was dispositioned COMPLETE WITH RECORDED RESIDUALS and Sprint 048 was authorized to proceed. At that checkpoint, remote target builds and native install/launch were unverified. The later 2026-10-04 Sprint 048 COMPLETE / APPROVED disposition records the Lead Developer's successful latest-installer report for the tested host; remote target status remains unverified.

## V0.8 Sprint 047 Builder Findings and Open Items (2026-10-03)

- **Resolved by source audit:** the root, desktop, and extension Bun lockfiles contain workspace names and dependency resolutions but no `0.6.0` package-version field. They are unchanged; no frozen-lock validation is applicable to Sprint 047. No dependency churn was introduced.
- **Observed, not certified:** this host is Linux x86_64 with Bun `1.4.2`, Node `v24.14.1`, Hutch `0.27.1`, and an extension-local `vsce` executable. Preflight checks executable availability and `--version`; the existence of those tools does not establish any installer format or native installation behavior.
- **Resolved mapping, open capability:** project/native OS mappings are Linux/Linux, Windows/Win, macOS/Mac; x64 and arm64 map directly. Current Linux x64 can be reported available only when consistency, identity and prerequisites pass. Remote targets remain unverified; no official installer/toolchain evidence was used to mark any target unsupported.
- Which installer formats can Hutch/Electrobun produce on Linux x64/arm64, Windows x64/arm64 and macOS x64/arm64, and what exact native libraries/webview runtime must an installed app provide? Owner: Sprint 048; obtain official toolchain evidence and native artifact/install observations. Request approval before any required migration or contract expansion.
- Does the supplied `LICENSE.md` require package metadata or dependency notices beyond later-sprint inspection? Owner: Sprint 049; interpret actual supplied terms and Marketplace/package requirements there. Sprint 047 makes no legal or publication-readiness claim.

## V0.8 Sprint 047 Contract and Preflight Questions (2026-10-03)

- Which native installer formats and exact host prerequisites can the existing Hutch/Electrobun chain produce on each available host/architecture? Sprint 047 should document only evidence-backed feasibility; Sprint 048 selects formats and implements packaging. Unavailable native hosts remain `unverified`, not assumed unsupported.
- Which fields in the three Bun lockfiles are truly tied to package versions, and can version preparation leave them untouched? Inspect before deciding; update only metadata required to preserve frozen installs.
- What exact native-tool conventions map from project targets (`linux`, `windows`, `macos` + `x64`/`arm64`), and which are available or confirmed unsupported on this host? Record source/documentation or experiment for each conclusion.
- Which desktop runtime/resource requirements are carried into a packaged app by the current worker and web asset configuration, and which remain to be proven by Sprint 048 artifact inspection and native install/launch checks?
- The repository contains `LICENSE.md`; what actual metadata, dependency-notice, and packaging requirements follow from its supplied terms? Sprint 047 does not interpret or modify legal terms. Sprint 049 must inspect actual packaging/Marketplace requirements and report readiness accurately.

## V0.7 Sprint 046 Entry and Implementation Questions (2026-10-03)

- **Resolved for Sprint 046 sequencing by Lead Developer direction (2026-10-03):** Sprint 044 is COMPLETE WITH RESIDUALS; Sprint 046 is explicitly authorized to proceed with Sprint 045's residuals. Sprint 045's Lead Developer acceptance disposition remains pending. Native Electrobun/window behavior, actual app restart, and formal accessibility remain unverified and are not upgraded by this authorization.
- **Resolved by build and browser evidence:** the production Vite bundle contains Help topic/search/footer strings from the statically imported JSON module; the browser observes no external-origin requests while using the Help Center. No runtime filesystem/network loader was added.
- **Resolved by browser regression:** all nine stable IDs and each original search-term string remain present/effective; default `getting-started`, valid `language`, command-routed `release-notes`, and unknown-ID fallback are verified.
- **Resolved by browser geometry checks:** the frame remains 80% at 1024x720 and 1440x900, bounded within the viewport, with fixed header/search/footer and independently scrolling body; filtering to different result counts does not change bounds or chrome positions.
- **Evidence boundary recorded:** integrated Sprint 044-046 acceptance is browser automation against production `App.vue` mounted in the Vite fixture. Native Electrobun, native resize/restart, cross-platform, and formal accessibility observations were unavailable/not performed; do not claim them as passed. See [Sprint 046 Builder evidence](sprints/0046-v07-help-center-integrated-acceptance/builder-evidence.md).

## V0.7 Sprint 045 Implementation Questions (2026-10-03)

- **Resolved by Builder browser evidence:** at 820x720, intrinsic adaptive pane minimums under the min-height-only shell expanded the document to 3,053 px. The viewport-bound shell and shrinkable tracks keep the document bounded at 1024x720, 1440x900, and adaptive 820x720; explorer, CodeMirror, preview iframe content, and runtime drawer scroll independently.
- **Resolved by Builder browser evidence:** global wrapping defaults on when the local value is absent, applies across two AMX documents, toggles without editor recreation, persists through browser reload, and does not change source text. Actual native app restart was not tested; no project/source setting is used.
- **Resolved by Builder browser evidence:** all listed runtime text categories and idle/running/success/failure/stale/cancelled state samples pass the 4.5:1 computed contrast threshold against both explicit light and dark drawer surfaces. This is not formal accessibility certification.
- Can direct native Electrobun visual evidence be obtained for this sprint? Owner: Lead Developer/native acceptance. Browser screenshots are required supporting evidence but must not be described as native proof if the host is unavailable.

## V0.7 Sprint 044 Investigation Questions (2026-10-03)

- **Resolved: autosave/disk-hash hypothesis confirmed.** A deterministic source-dependent preview result held until autosave completed was rejected as `superseded` before the fix despite unchanged request identity/revision. The trusted current hash for a clean open AMX source is now used; captured hashes remain for dirty overlays and non-AMX sources. See [Sprint 044 Builder evidence](sprints/0044-v07-preview-freshness-ui-test-foundation/builder-evidence.md).
- **Resolved: controlling condition identified.** `jobIsCurrent()` compared all captured source disk hashes unconditionally; conflict-safe autosave changed the active AMX file's hash after the request had captured it. UI scheduling remained at 400 ms, and the browser test confirms current iframe publication and stale-last-good presentation.
- **Resolved: harness is compatible but required a maintained runner.** The existing fixture mounts production `App.vue`; its original synchronous constant-output mock could not represent the required delayed autosave race. Added test-only Playwright coverage using the Vite fixture and pinned Chromium; frozen-lock install and focused UI test pass.
- **Residual / open evidence boundary:** no direct Electrobun IPC/native-window run was performed. The service delayed-worker case and browser UI harness validate adjacent boundaries independently; they do not certify native integrated timing or platform behavior. Owner: Lead Developer/native acceptance; close only with actual supported-host observation if required.
- Preserved constraints: 400 ms default debounce (500 ms maximum), pause suppresses automatic refresh, manual refresh remains available, obsolete identities remain rejected, and invalid/stale input retains the last-good preview.

## V0.6 Sprint 043 Closeout (2026-10-03)

- **Resolved by Lead Developer direction:** the Lead Developer reports completing end-to-end testing of the integrated desktop app, accepts all listed Sprint 043 residuals/gaps as closed for V0.6, marks Sprint 043 and V0.6 complete, and approves V0.6 for release with accepted exceptions. No additional Sprint 043 work remains.
- Repeatable integrated fixture artifacts, mounted-grid cancellation/supersession, background-task long-task measurement, complete visual/keyboard/focus-state evidence, native platform/Hutch, broad Office, license/Marketplace, report-mobile overflow, VS Code apply-time safety, and formal accessibility remain unverified where noted. The disposition accepts these as exceptions; it does not report them as passed. Further work belongs in [V0.7 requirements](requirements-openamxV07.md).
- Root, desktop/Electrobun, and VS Code extension package metadata are aligned to `0.6.0`. Release approval is not publication or native certification.

## V0.6 Sprint 043 Performance Decision (2026-10-03)

- **Resolved by explicit user direction:** current 100,000-row table performance is acceptable. The 3-second first-viewport and 100-ms grid-task criteria are qualitative evidence, not hard acceptance thresholds for supported 100k CSV/JSON grid loading/editing. Sprint 043 must still record actual results, prove complete/lossless access and usable scroll/edit/history/cancellation/fallback, and obtain explicit Lead Developer acceptance.
- Other performance budgets are unchanged: 100-file listing, preview debounce, cancellation acknowledgement, and background analysis/validation/export responsiveness remain independently testable.
- Sprint 041's original timings remain historical evidence; they are not changed to passes. Sprint 043 records the new integrated measurements and closes the explicitly relaxed data-editor timing disposition.

## V0.6 Sprint 042 Builder Residuals (2026-10-02)

- **Resolved for Sprint 042 feature acceptance (2026-10-03):** the Lead Developer states all Sprint 042 functionality and requirements were tested and met, including native destination and output-action behavior. Exact OS/session and per-check results were not supplied; they remain unavailable and are not inferred. This supersedes the Builder's earlier native-host question for Sprint 042 closure, not separate platform-release certification.
- **Resolved at Sprint 043 closeout:** the remaining 100,000-row evidence/usability gaps are accepted for V0.6 by the Lead Developer, with unmeasured mounted-grid cancellation and background-task performance retained as V0.7 follow-up requirements. The 2026-10-03 timing adjustment remains descriptive; no numeric target is recorded as passed.
- **Separate release residuals:** native macOS/Windows/Ubuntu release certification, Hutch packaging, broad Office, licensing/Marketplace, and formal accessibility remain outside Sprint 042 feature closure.

## V0.6 Sprint 041 Builder Residuals (2026-10-02)

- **Resolved by Lead Developer direction:** select and integrate `vxe-table@4.22.3` for CSV and `json-editor-vue@0.19.2`/`vanilla-jsoneditor@3.13.0` for JSON in the production desktop app. The Lead Developer reports the isolated-host manual checklist passed and both editors worked as intended.
- **Unavailable details, not failed checks:** OS/session type, input method, and per-check timing were not recorded. Record these as unavailable; do not infer other platform or formal accessibility results. The reported manual checklist itself is complete/successful for the tested host.
- **Disposition:** Sprint 041 was `COMPLETE WITH RECORDED EXCEPTIONS` by explicit user direction so Sprint 042 could proceed. Its historical 100k measurements (CSV viewport/longest task `681/434 ms`; JSON `631/572 ms`; one JSON edit `1,205 ms` with an `862 ms` task) did not meet the former 100 ms target. Sprint 043 recorded new descriptive measurements and the Lead Developer accepted remaining performance evidence/usability gaps as V0.6 release exceptions. Follow-up is tracked in `planning/requirements-openamxV07.md`; do not relabel historical results as passes.
- Implemented and verified: production build/typecheck, 100k CSV and JSON grids, tail scrolling, view-only search/sort, cell/tree edit history, row/field operations, exact 100001-row fallback, malformed JSON preservation, external autosave/conflict/close, stale owner validation and path/content-free diagnostics. Exact evidence is in the Sprint 041 builder evidence.
- Native evidence remains unavailable: the Lead Developer reports the standalone candidate-host checklist passed, but OS/session, input method and timings were not recorded. The Builder browser was VS Code integrated Chromium; no formal accessibility or cross-platform pass is inferred.
- Builder verification completed: production build/typecheck, 100k CSV/JSON array grids, raw fallback, schema-aware service validation, external autosave/conflict/close, stale owner supersession, path-free diagnostics and enabled visible English labels. Sprint 043 later dispositioned the responsiveness exception as accepted for V0.6; see the evidence record.

## V0.8 Sprint 049-050 Lead Developer Closeout (2026-10-04)

- **Disposition: COMPLETE WITH RECORDED RESIDUALS for both sprints.** By explicit Lead Developer direction, Sprint 049's prerequisite disposition is accepted and Sprint 050 is closed. The Lead Developer reports all features tested and satisfactory.
- **Verified fixtures:** versions `0.6.1` and `0.6.2` collect independently at distinct fixture commits; identical and conflicting same-version attempts are refused with accepted outputs/source manifests unchanged. Mixed/stale/incomplete/unsafe/corrupt/duplicate inputs, mocked retry/tag/partial/auth cases, and safe additions are tested.
- **Accepted release-workflow residual:** a fresh matching production release was not built/collected because there is no newly authorized version and the retained 0.8.0 target is immutable. Do not combine its recorded commit with other provenance or treat fixtures as production artifacts.
- **Accepted license/publication residual:** Marketplace representation of the AGPL/commercial offer and third-party notice requirements remain unconfirmed. `release:verify` and publication readiness remain blocked until license-owner confirmation. No GitHub release or Marketplace upload occurred; Marketplace submission remains manual.
- **Accepted native/staging residuals:** the Lead Developer's feature acceptance does not supply exact host/session/step evidence or upgrade five other targets from `unverified`. No fresh Sprint 050 installer matrix was recorded, and local filesystem failure after assembly staging was not injected. These items are accepted for sprint closure, not marked as executed passes.
- **Preserved evidence:** Sprint 048's user-reported launch disposition remains separate from its Builder-time `not_performed` record. The retained 0.8.0 Linux x64 bundle is unchanged and its checksums remain valid. The follow-up PDF resource fix and packaged-worker PDF smoke are in Sprint 050 Builder evidence.
- How will external mapped input records be derived and exposed privately without returning raw paths broadly or enabling general external browsing? Owner: Sprint 038 Builder / Sprint 039 integration.
- Which recovery snapshot retention/cleanup behavior safely covers explicitly opened external files, completed Save All/Discard All/close paths, and bounded machine-local preferences without retaining input contents or stale private paths? Owner: Sprint 038 Builder.

## V0.6 Sprint 035 Lead Developer Disposition (2026-10-01)

- Resolved: the Lead Developer ratified the V0.6 contract without amendment and accepted the active-document identity, source-overlay, and cancellable-job approaches. Sprint 036 is authorized.
- Still OPEN for dependent work: native API/host evidence (Lead Developer; required before native acceptance in Sprints 037-039/042); selected data-editor component and 100k viewport proof (Lead Developer / Sprint 041 Builder; required before Sprint 041 selection/implementation); full worker cleanup/latency and preview/webview performance (Sprint 036/042 Builder). See recorded owners, impacts and fallbacks in `planning/state.md`.
- Sprint 035 disposition: **ACCEPTED WITH RECORDED EXCEPTIONS**. These exceptions are not passed tests or scope waivers for their dependent sprints.

## V0.6 Sprint 036 Builder Resolutions and Residuals (2026-10-01)

- Resolved: active-document identity and worker lifecycle remain on the Lead Developer-accepted Sprint 035 boundary. Direct jobs bind canonical URI, project generation, document revision, input/settings revision and assigned job ID; tests cover edits, tab changes, project changes, cancellation and stale no-write behavior.
- Resolved: the optional source-overlay production path remains in the existing loader and preserves no-overlay CLI behavior. A trusted `validate-data` job now reuses that module graph for schema-aware in-memory JSON/CSV validation and serializer-derived explicit-export metadata.
- Resolved: cancellation acknowledgement and worker cleanup are separate observable states. On this host a real 250,000-row JSON validation acknowledged cancellation in 0.72 ms and emitted worker close; repeated process RSS deltas were noisy (-17,141,760 to +22,085,632 bytes). Bun termination remains experimental/non-cooperative, and an atomic rename already underway cannot be interrupted.
- OPEN with existing owners: native Electrobun menus/dialogs/window lifecycle and native target platforms remain unavailable; no grid candidate or first 100,000-row viewport proof was selected; Hutch packaging/launch, Office, license/Marketplace and formal accessibility remain separate residuals. Do not treat this Builder evidence as closing them.
- Sprint 037 handoff is unblocked for the typed operation/RPC foundation. It must retain identity guards, use `cleanupPending` only as close-state evidence, keep parsed data values/private paths out of webview results, and keep output validation/commit authority in Bun.

## V0.6 Sprint 037 Residuals (2026-10-01)

- Which direct SDK-enabled host can exercise native File/Edit/View/Help menus, native dialogs/window lifecycle, and host focus restoration against the shared command registry? Owner: Lead Developer/native acceptance.
- Which bridge-backed component/browser harness can mount the production Vue entry with deterministic fake RPC state for populated/empty, 1024x720/larger, reduced-motion, focus restoration, theme, divider, and drawer evidence? Owner: Sprint 043 acceptance harness. The plain Vite page cannot construct `Electroview`.
- Create Project, starter installation, recovery restoration, lifecycle operations, autosave, and trash are deliberately unavailable pending Sprint 038; do not reinterpret disabled welcome routing as implemented behavior.

## V0.6 Sprint 035 Feasibility and Contract Questions (2026-10-01)

- Which bounded contained source-provider shape lets `loadEntryModule` prefer every relevant open unsaved AMX buffer while preserving canonical imports, cycles, diagnostics, evaluation order, and unchanged CLI behavior?
- Does cooperative abort, Bun worker termination, or a combined job boundary provide prompt cancellation and cleanup for preview/run, data validation, and report preparation while keeping final filesystem writes in the main process?
- Which Electrobun 2.0.1 and available-host APIs support native menus, Open/Reveal, focus restoration, save selection, and window lifecycle without adding webview filesystem/process authority?
- What smallest VS Code-independent editor-analysis API can preserve current provider behavior while supplying CodeMirror symbols, ranges, completion, diagnostics, navigation, rename, and actions over unsaved module overlays?
- Which maintained Vue-compatible virtual CSV grid and JSON tree/editor meet the 100,000-row, raw/structured, keyboard, undo, license, bundle, and memory requirements on the actual Bun/Vite host?
- Which structured JSON/YAML editing approach preserves unrelated `.openamx/project.json` keys and AMX frontmatter content while applying validated input/report settings with conflict-safe atomic writes?
- What measured available-host budgets replace or confirm the initial targets for project listing, first usable 100,000-row viewport, preview debounce, cancellation acknowledgement, and webview main-thread responsiveness?
- Which component/browser harness can exercise populated RPC states, keyboard/focus, light/dark themes, drawer/split behavior, and deterministic 1024x720/larger screenshots without presenting browser-shim evidence as native release proof?

Resolve these in Sprint 035 through bounded evidence and record the selected approaches before their dependent implementation sprints. They are technical proof gates, not permission to reduce the approved V0.6 product scope silently.

## Sprint 034 Final Disposition Questions (2026-10-01)

- After reviewing the generated F0-F6 desktop/HTML/PDF/DOCX evidence, does the Lead Developer sign `Approved`, `Approved with recorded exceptions`, or `Rejected`? Record reviewer/date/environment/viewer/artifact hashes and an owner/date for every exception; unavailable observation is `Blocked`, not pass.
- Does the Sprint 033 resolve-time document/token/live-diagnostic recheck provide an acceptable bounded safeguard for the current VS Code 1.85 quick fix, or must a guarded command/preview flow be scoped before that provider criterion can close?
- What is the explicit product disposition for the still-open Sprint 029 native picker/project/quit/accessibility and Sprint 030 editor/analysis/accessibility exceptions? Assign remediation or approved exception; Sprint 034 cannot erase them by documentation.
- Which native target hosts, named PDF/DOCX viewer/OOXML checks and package/Office tools are actually available for final verification, and which native/Hutch/Office/license/Marketplace checks remain separate release-owner blockers after Sprint 034?

These were the Sprint 034 decision questions. The Lead Developer's V0.5 feature acceptance and V0.6 deferral are recorded under Builder Evidence Status below; the separate release-engineering gates remain OPEN.

### Builder Evidence Status (2026-10-01)

- Root/desktop/extension automated checks and temporary F0-F6 report generation are recorded in [Sprint 034 builder evidence](sprints/0034-v05-cli-docs-examples-acceptance-release-record/builder-evidence.md). The Lead Developer accepted V0.5 with known product/visual exceptions deferred to V0.6 on 2026-10-01; this does not constitute release approval.
- Builder browser observations found source-visible F1/F3 horizontal overflow at 360 px. F2 hidden source measured 345 px content width and 345 px document width with its table and chart retained. Preserve these as V0.6 remediation/review work, not V0.5 passes.
- The PDF artifact was opened in Chrome's built-in viewer; no standalone PDF/Office application, DOCX viewer, or native desktop review was available. OOXML and automated checks are not substitutes for those observations.
- Sprint 033 apply-time safety, Sprint 029 native/accessibility work, Sprint 030 editor exceptions, F1/F3 overflow and unavailable named viewer/native desktop observations are accepted exceptions deferred to V0.6. Accountable owner: Lead Developer/project maintainers; recheck at V0.6 acceptance (calendar date TBD).
- Native platforms, Hutch, broad Office, project license and Marketplace remain independent OPEN release-engineering gates. V0.5 acceptance does not close or waive them.

## Sprint 033 Builder Answers and Residual (2026-10-01)

- Parser locations are one-based UTF-16; declaration statements start at their keyword and imports/fields/selected expression uses carry token locations. Original-buffer token validation supports CRLF and non-BMP prefixes; unsupported function-body/iterator spans are withheld. Checked graph exports/explicit import edges use canonical contained files, reject symlinked path segments and prefer open unsaved VS Code dependencies; reanalysis on every request plus existing diagnostic refresh handles edits/close without a global index. Duplicate declarations and cycle/outside/unknown imports do not get fabricated targets.
- The only safe proposed fix is a unique prior view for the exact unknown `show` diagnostic. Its edit is constructed during resolution after checking version/token/live diagnostic, with no automatic application or dependency write. **Open acceptance question for Sprint 034/Lead Developer:** does resolve-time guarding meet the sprint's revision-safety intent, given a stale already-resolved `WorkspaceEdit` cannot be made atomically conditional on document version by VS Code 1.85? If strict apply-time protection is required, authorize an alternative guarded command/preview UX before marking that criterion accepted. Additional function/loop scope references require proven parser locations before expansion; no speculative text matching is approved.
- Local packaging/install and installed-host tests passed; the missing project license was bypassed only for local packaging and Marketplace publication remains unapproved. Sprint 029/030 desktop, Sprint 032 manual visual/Office, native/Hutch and project-license residuals retain their prior owners.

## V0.5 Sprint 033 Provider Proof Questions (2026-10-01)

- Which existing AST/checker source spans prove declaration-token ranges and identity across local scopes, shadowed names and explicit exported imports? Where a token/range is not provable, which provider must return no result instead of relying on raw text matching?
- How will read-only module analysis prefer each open unsaved dependency buffer over disk, invalidate after edits/close, and still reject symlinks, cycles and files outside the canonical entry root without scanning unrelated workspace files?
- Which parser/static diagnostics permit a unique, version-checked deterministic code action, and how will Extension Development Host tests prove no stale range or speculative edit is offered after unsaved changes?
- Which local VSIX package/install/installed-host checks are available in the current environment, and what exact evidence keeps local installation distinct from the open project-license/Marketplace publication decision?

Answer these within the Sprint 033 direct-provider contract or record a concrete blocker. Sprint 032's outstanding viewer/visual review, Sprint 029/030 desktop exceptions and release-engineering residuals retain their existing owners.

## Sprint 031/Sprint 032 Gate Resolution (2026-10-01)

- **Resolved by Lead Developer Option 1 and Builder evidence:** Sprint 031 remediation is implemented through the shared `PreparedReport` boundary and Sprint 032 adapters consume it without independent identity/assets/evaluation reads. Focused preparation, PDF/DOCX structure and CLI no-write tests plus root/desktop checks are recorded in `planning/state.md`. Sprint 034 retains the separate manual PDF/DOCX viewer and visual-review evidence.

## Sprint 032 Builder Gate Follow-Up (2026-10-01)

- Lead Developer: record one of the following before Sprint 032 resumes: (1) Sprint 031 acceptance with focused evidence for the immutable shared identity/content preparer, strict project/frontmatter diagnostics, sanitized bounded PNG bytes and HTML consumption without raw asset/config reads; or (2) an explicit dependency disposition naming the Sprint 031 remediation owner and stating that no branded PDF/DOCX implementation is authorized until that remediation completes. Which disposition applies?

## Sprint 032 Entry and Report Identity Evidence (2026-10-01)

- Who owns Sprint 031 remediation and who will record its Builder outcome/Lead Developer acceptance? Before Sprint 032 implementation, verify one immutable evaluated-content/identity model shared by HTML/PDF/DOCX, strict project/frontmatter diagnostics, and fail-before-write logo behavior against Sprint 031 acceptance. If the Lead Developer explicitly dispositions the dependency instead, name the prerequisite owner and do not ship unsafe PDF/DOCX exports in the interim.
- Does the accepted preparer reject data URIs, absolute/outside-root/symlink paths, unsupported/missing/malformed/oversize assets and invalid project JSON with approved source locations, while embedding only bounded sanitized PNG and preserving existing destinations? Current `renderHtml.ts` allows `data:` and silent fallback; tests or a Builder-complete label alone do not resolve that security/compatibility gap.
- Which engine-native PDF/DOCX mappings support header/footer/metadata/logo alt, table header repetition, source visibility, static chart data and page breaks with the resolved model, and which viewer/font/OOXML properties can actually be verified on this host? Record unsupported behavior rather than claiming pixel parity, tagged PDF or broad Office compatibility.

The prior open-item ledger remains in force: Sprint 029 native workflow, Sprint 030 editor exceptions and V0.4 release-engineering residuals do not transfer to Sprint 032. Sprint 034 visual approval remains separate.

## V0.5 Open-Item Ledger for Sprint 031 Handoff (2026-09-30)

| Item | Status and decision | Owner / closure evidence |
| --- | --- | --- |
| Sprint 028 contract and visual-checklist approval | Resolved by explicit Lead Developer approval; no new report-policy question | Sprint 031 implements approved rules; Sprint 034 reviews actual outputs |
| Sprint 029 dependency decision for editor work | Resolved: Lead Developer authorized Sprint 030 while Sprint 029 stayed OPEN | Decision recorded in `planning/decisions.md`; not Sprint 029 acceptance |
| Sprint 030 editor selection and sprint close | Resolved: CodeMirror approved, sprint CLOSED with exceptions | Lead Developer closeout in `planning/state.md`; do not call outstanding criteria passed |
| Sprint 029 native project/save/close and populated accessibility checks | OPEN; not a Sprint 031 dependency | Sprint 029 desktop follow-up and Lead Developer native review; real new/existing save/cancel/no-write, Open Project, close/quit and populated viewport/focus evidence on supported hosts, or explicit exception disposition |
| Sprint 030 AMX token coloring, static import completion/linking, UI/RPC/request/export state and IME/screen-reader/zoom proof | OPEN; not a Sprint 031 dependency | Separate Lead Developer-approved desktop remediation owner before full Sprint 034 feature acceptance; focused implemented behavior/tests plus available native/a11y evidence or explicit documented exceptions |
| Native V0.4 platform/Hutch, broad Office, project license/Marketplace | OPEN separate release-engineering tracks | Release owners; direct target-host/package/Office and license/publication decisions, not report/desktop unit tests |

Do not convert OPEN items into passes by transferring them into Sprint 031 or by running only WSL2/direct tests. The earlier question lists below are historical; this ledger is the current disposition and identifies which decisions are closed versus which evidence/implementation remains outstanding.

## Sprint 030 Closed-Sprint Follow-Up Ownership (2026-09-30; assigned to V0.6)

- Lead Developer closed Sprint 030 after an integrated UI check with recorded exceptions. On 2026-10-01, those product exceptions were accepted for V0.5 and deferred to the V0.6 backlog: AMX-specific fence/token coloring, source-order/import-aware completion and linking, desktop UI/feedback tests, revision-labelled export state, and native IME/screen-reader/200%-zoom evidence. Accountable owner: Lead Developer/project maintainers; plan and verify in V0.6, recheck at V0.6 acceptance (calendar date TBD). This assignment is not evidence that the criteria passed.

## Sprint 030 Isolated Editor Proof Gate (2026-09-30)

- Lead Developer: using the isolated editor proof, record OS/browser/screen-reader and pass/fail for native keyboard focus and shortcuts, IME composition, multi-line selection/undo, find/replace, 200% zoom, reduced motion, resize/scroll and a 6,001-line buffer. The integrated browser covered only focus/type/undo and large-buffer visibility, not these manual items. A separate actual Electrobun-host proof is still required before component adoption; if unavailable, keep Sprint 030 editor selection OPEN rather than treating browser evidence as host proof.
- The Markdown-language probe does not yet highlight AMX expressions inside exact executable fences. Which parser-fact-driven decoration strategy supplies that without a second AMX grammar or treating ordinary fences/narrative as executable? Validate the strategy before replacing the textarea.

## Sprint 029 Option 1 Native Evidence Pending (2026-09-30)

- On macOS 14+ arm64/x64, Windows 11+, and native Ubuntu 24.04+ with `zenity` installed, does the packaged Bun process display a real save panel and return new/existing paths and cancel correctly? Verify extension/containment/conflict rejection and output preservation after invalid analysis or cancelled selection; PowerShell/AppleScript/zenity command tests under WSL2 are not substitutes.
- Does each target's native window-close event reach the `will-close` veto before disposal, and does native app quit reach `before-quit`? Exercise Save All, Discard All, Cancel, later-tab conflict, failed save and retry on each host. Resolve the Hutch prepare/package blocker before claiming packaged-native evidence. Keep Sprint 030 gated until the Lead Developer records acceptance.

## V0.5 Sprint 030 Entry Gate and Proof Questions (2026-09-30)

- Will the Lead Developer record Sprint 029 acceptance after the create-new native save picker and actual native close/quit verification, or explicitly disposition Sprint 030's dependency while keeping those Sprint 029 blockers open? Approval of Sprint 029 changes alone is not this decision.
- Which maintained Vue-compatible editor passes the approved license/bundle, keyboard, IME, undo/selection, screen-reader, 200% zoom, reduced-motion, large-file and actual Bun/Electrobun host proof? If no candidate passes, request a Lead Developer decision before integrating one.
- Which existing parser/checker/local-link facts provide reliable original UTF-16 source locations and completion candidates for unsaved entry/imports, and where must editor analysis withhold results rather than invent symbols or evaluate inputs?
- How will per-tab/project/input request identities and selection restoration prevent late editor, diagnostic, preview and export responses from overwriting a newer tab or presenting failed/stale success? Which focused UI/native checks can prove this beyond direct RPC tests?

These are Sprint 030 implementation/proof questions subject to the Sprint 029 entry gate, not approval to weaken the V0.5 contract or absorb Sprint 029's open native workflow into editor acceptance.

## V0.5 Sprint 029 Follow-Up Residuals (2026-09-30)

- **Save picker direction approved, implementation still blocked:** obtain an auditable native save-panel API or maintained source-backed package with Bun, macOS 14+ (arm64 and x64), Windows 11+, native Ubuntu 24.04+ coverage. Electrobun 2.0.1 has no save API; `tinyfiledialogs-node@1.1.8` is not an acceptable published cross-platform artifact. Validate cancellation, selected new/existing destination, exact extension, containment, conflicts and no-write/atomic guarantees on the resulting adapter. Do not infer an approval to use a webview path input.
- **Native quit verification pending:** direct service tests cover approved Save All / Discard All / Cancel and a generated-SDK `before-quit` veto is wired, but verify actual native window-close, application quit, conflict/retry and cancelled save on each supported host. A post-close event is not a substitute for a veto; if OS window close bypasses `before-quit`, the hook remains a blocker, not a pass.

## V0.5 Sprint 029 Initial Options (2026-09-30; Policy Resolved Above)

- **Native export save dialog:** Generated Electrobun 2.0.1 `Utils.openFileDialog` selects only existing files; no save-file dialog is exposed. Option A: add/upgrade an audited cross-platform native save picker in the Bun main process and validate its untrusted result before the existing atomic export calls. Option B: keep Sprint 029 acceptance open until a supported native picker exists. Do **not** adopt a webview-typed destination or an implicit overwrite as a policy exception without explicit Lead Developer approval.
- **Project switch and quit:** Currently the service blocks a switch with dirty/conflicted tabs, and tab close offers Save/Discard/Cancel; neither project switch nor native quit offers the complete transactional confirmation sequence. Option A: implement a typed multi-tab preflight/confirmation operation and test a vetoable native close/quit hook on all supported hosts (failed save retains every dirty tab); Option B: leave Sprint 029 open pending that integration. The generated SDK's `before-quit` approval alone is not native window-close proof.
- **Verification outstanding:** Native dialog cancel/selection, multi-tab UI with live RPC, 1280x720 and 800x600 populated layouts, keyboard/zoom/screen-reader focus, Hutch package/native launch and target-OS tests cannot be certified by this WSL2 direct build or browser bridge shim. Sprint 034 owns final visual sign-off after the blockers are resolved; Sprint 030 can review the tab/RPC boundary but must not assume this sprint accepted.

## V0.5 Sprint 029 Builder Execution Questions (2026-09-30)

- Which available Electrobun native dialog and application close/quit hooks satisfy the approved main-process typed RPC lifecycle on this host? Record the actual API/version and tested cancel/validation behavior; report a blocker if the package/native boundary cannot be verified.
- Which service response/revision shape makes active-versus-entry requests unambiguous when projects or tabs change during an asynchronous preview/run/export, without dropping an existing safe write or presenting a stale success?
- Where can recent/session metadata be stored locally on each supported host using the existing stack, with bounded contents, safe restore/clear behavior and no project-file or version-control leakage?
- Which current desktop UI test/harness can demonstrate dialog, tab, keyboard, focus and 800x600/1280x720 layout states, and which native observations remain unavailable under WSL2/Hutch?

These are implementation/proof questions within the approved Sprint 028 contract, not permission to change authority, privacy, dirty-dependency or conflict rules. Record concrete answers and evidence in the Sprint 029 outcome; escalate any contract-affecting blocker for Lead Developer review.

## Sprint 028 Review and Blocking Decisions (2026-09-30)

- **Resolved 2026-09-30**: The Lead Developer explicitly approved [the V0.5 contract](../docs/language-spec-v0.5.md), resolving the six Sprint 028 contract-question groups below, including visible-source default, exact `report` keys, CLI `--project-root`, strict missing-logo no-write policy, contrast fallback and desktop authority. Sprint 028 no longer blocks Sprints 029, 031 or 033; any later change to an approved policy requires a separately recorded decision.
- **Resolved 2026-09-30**: The Lead Developer explicitly approved [the visual-review checklist, fixture manifest and evidence policy](sprints/0028-v05-product-ux-branding-compatibility-contract/visual-review.md). This approves the review procedure, not the yet-to-be-generated reports or workbench; actual Lead Developer visual sign-off remains a separate Sprint 034 decision.
- **Later gated proof, not an undecided product policy**: Sprint 030 must demonstrate a named editor component's keyboard, IME, screen reader, selection, bundle and license compatibility with the isolated desktop stack; failure blocks the editor integration pending Lead Developer selection. Actual native platform/Hutch package/launch, Office round trips, license and Marketplace decisions remain independent open tracks, not approvals implied by this review.

## V0.5 Sprint 028 Contract Questions (2026-09-30)

- Which exact additive version-1 project config keys and report metadata keys/types carry portable identity and source visibility, and what are the precedence, unknown-key, error/fallback, and migration rules? Preserve existing `inputs` semantics and visible source by default unless explicitly approved otherwise.
- Which offline logo formats, byte/dimension/path bounds, canonical containment/symlink rules, missing-asset diagnostics, alt text and format-specific embed limits are safe for all three adapters and CLI/desktop callers?
- What measurable accent contrast/fallback and font licensing/offline rules constitute the shared visual/accessibility baseline in desktop, HTML, PDF, and DOCX without claiming formal certification?
- What is the exact desktop multi-tab entry/current-buffer, session privacy, native-dialog, command/shortcut and stale-result state contract, including unsaved close/reload and conflict handling across tabs?
- Which parser/checker/link facts can support each VS Code hover/definition/symbol/reference/action with original UTF-16 locations and unsaved module context, and which cases must return no result rather than speculative symbols?
- Which fixture sources, safe assets, screen sizes, PDF/DOCX viewers, review evidence fields and pass/exception criteria will the Lead Developer use at the Sprint 034 manual visual sign-off?

Sprint 028 must resolve these in the authoritative contract or record a blocking Lead Developer decision for the affected later sprint; none is approval to start implementation or close the inherited V0.4 release residuals.

## V0.4 Sprint 027 Questions To Resolve

- Which one auditable V0.4 example and fixture layout best covers typed data, local imports, CSV/JSON inputs, tables, charts, HTML, PDF, desktop workflow, and delivered DOCX without creating unsupported domain claims?
- Which exact HTML/PDF/DOCX properties are deterministic or structurally inspectable, and which engine metadata, visual parity, accessibility, Office round-trip, and cross-platform limitations must be documented?
- Which root/extension/desktop version metadata and command documentation should be aligned with the verified artifacts without claiming package commands or platforms that remain unverified?
- Can the release owner run the required Electrobun build/launch checks on macOS 14+, Windows 11+, and native Ubuntu 24.04+, and what exact residual status follows if any target is unavailable or fails?
- What is the final V0.4 status (`COMPLETE` or `OPEN`) after all core gates, DOCX disposition, license/publication status, and known limitations are reviewed?

Resolve these with actual acceptance evidence. Do not close V0.4 or claim a platform/release gate based on WSL2/Linux substitution.

## V0.4 Sprint 026 Approval Resolution (2026-09-30)

- The Lead Developer approved implementation and confirmed sufficient schedule for the stretch. The native platform/Hutch residual remains open but is not silently waived.
- The selected feasibility direction is a maintained semantic DOCX generator. Verify its exact package/runtime compatibility, license, semantic OOXML structure, local SVG/PNG chart behavior, and available office/parser round trip during implementation.
- Sprint 027 must report the final DOCX disposition and all unavailable native-office/cross-platform checks; it must not claim interactive charts, pixel parity, or broad office compatibility without evidence.

## V0.4 Sprint 026 Delivered Resolution (2026-09-30)

- The selected approach is `docx@9.8.1` with MIT licensing; package inspection and focused semantic tests passed on Bun 1.4.2 under Ubuntu 24.04.4 WSL2.
- Supported entry points are the root CLI `export docx` command and the desktop main-process `exportDocx` RPC/workbench action. Both preserve the shared analysis boundary and safe-write guarantees.
- Remaining evidence gaps are native Office/LibreOffice round trips, official macOS/Windows/native Ubuntu verification, and cross-platform Office compatibility. Sprint 027 must record these as limitations rather than treating WSL2/package inspection as release-owner proof.

## V0.4 Sprint 026 Questions To Resolve

- Has the Lead Developer explicitly approved the optional DOCX stretch after reviewing the open Sprint 025 native platform matrix and remaining core release risk?
- Which local/offline DOCX approach best supports editable headings, paragraphs, lists, tables, static chart images, Bun compatibility, round-trip inspection, deterministic ordering, maintenance, and licensing?
- Which document structure and style mapping preserves report/source/view order without duplicating HTML/PDF semantics, and how are page breaks, captions, null/empty values, and long tables represented?
- Which CLI and/or desktop entry point is justified by the selected adapter, and how will explicit `.docx` destination validation and no-write behavior be shared?
- What exact office/parser tool, OS, runtime, package versions, and license evidence are available for verification, and what compatibility remains unverified?

Resolve these only after the stretch entry gate is approved. If evidence or schedule risk is unfavorable, record a concrete deferral and do not add production dependencies.

## V0.4 Sprint 025 Questions To Resolve

- What exact configuration schema/version and validation behavior should `.openamx/project.json` and ignored `.openamx/local.json` expose, including unknown keys, missing files, permissions, and private-path redaction?
- Which typed RPC response/status model prevents stale successful results from being shown after a newer run fails or is superseded, and how are cancellation/request ordering handled?
- What bounded result summary can the UI show without exposing unrestricted evaluated objects or input file contents through the webview?
- How should desktop destination selection and conflict handling coordinate HTML/PDF safe writes with existing JSON/CSV output semantics and project-root-relative paths?
- Which native build/launch prerequisites and exact owner checks are available on macOS 14+, Windows 11+, and Ubuntu 24.04+, and what remains open if Hutch/package commands continue to fail?

Resolve these during Sprint 025 or record explicit Lead Developer decisions before implementation; do not infer official platform acceptance from WSL2/Linux evidence.

## V0.4 Sprint 025 Builder Resolutions and Residuals

- Implemented strict version-1 JSON configuration with only `version` and `inputs` keys. Missing files are empty configuration; malformed JSON, unknown keys, invalid mappings, and project paths outside the canonical root are diagnostics. Project values must be relative. Local values may be absolute or root-relative and are never returned to the webview; POSIX local config must not grant group/other access. Per-run mappings override local, then project. Core validation remains aggregate by default or fail-fast when selected.
- RPC results use bounded structured diagnostics and a summary capped at 100 bindings. Declared input names are excluded; strings are capped at 500 characters, lists become item counts, and records become a kind label. The UI invalidates run/preview state when buffer or input settings change and ignores late replies; no execution cancellation is claimed.
- HTML/PDF destinations are confined to the canonical project root, require existing parents and exact lowercase extensions, reject symlinks and entry/input conflicts, and preserve prior files on analysis/preparation failure. HTML uses atomic replacement; PDF reuses the shared adapter and atomic writer.
- Official owner verification remains unresolved/unavailable: this workspace reports Ubuntu 24.04.4 LTS on Microsoft WSL2, not native Ubuntu. macOS 14+, Windows 11+, and native Ubuntu 24.04+ remain open release gates; WSL2 evidence is not substituted.
- The available result summary and configuration schema are implementation choices for Sprint 025 acceptance, not changes to the language contract. DOCX remains optional/unimplemented. License selection and Marketplace publication remain deferred.

## V0.4 Sprint 024 Resolutions

- RPC payloads use discriminated `{ ok: true, ... }` / `{ ok: false, error }` responses. Document text is bounded at 2,000,000 characters and preview HTML at 8,000,000 characters; diagnostics are source-located and completions are bounded display strings.
- Session state stores a canonical project root, file-backed entry path, current text, disk SHA-256 revision, dirty flag, and conflict flag. Save compares the current disk revision with the revision observed at open and refuses silent replacement.
- Project listing recursively returns only contained regular `.amx` files, skips dot/local/generated paths and symlinks, and all open/save candidates are canonicalized through the main-process containment check. Relative UI paths resolve from the selected project root.
- The lightest editor surface is a source-owned Vue textarea with AMX-aware formatting, static diagnostics, scoped keyword completion, dirty/save controls, and a sandboxed HTML `srcdoc` preview. Core parser, formatter, checker, loader, and renderer APIs remain shared; no VS Code provider replacement or duplicated evaluator was added.
- Verification uses direct desktop checks where Hutch is blocked. Hutch package preparation/build/dev behavior and persistent native window evidence remain Sprint 020 residuals; WSL2/Linux evidence does not claim macOS, Windows, or native Ubuntu release acceptance.

## V0.4 Sprint 024 Questions To Resolve

- Which typed RPC payload limits and structured error/status forms are sufficient for document text, HTML preview, diagnostics, project listings, and save conflicts without exposing arbitrary file handles or evaluation hooks?
- Which editor surface provides reliable AMX syntax highlighting and completion in the isolated Vue app without duplicating the core parser or importing the VS Code host?
- How should project/session state represent canonical root, current entry URI, dirty text, disk revision, save conflict, and an untitled/import-requiring limitation across open/save/reload transitions?
- Which safe file listing rules should cover ignored files, `.openamx/local.json`, generated outputs, symlinks, local modules, and user-selected save-as destinations while preserving V0.3 entry-root containment?
- Which direct desktop typecheck/web/native/host checks are available after the Sprint 020 Hutch residual, and how will Sprint 024 record the exact boundary between verified Linux evidence and unverified official targets?

Resolve these during Sprint 024 or record explicit decisions before implementation; do not widen webview capabilities or infer cross-platform acceptance.

## V0.4 Sprint 023 Builder Resolution

- pdfmake 0.3.11 runs in the root Bun pipeline without a browser runtime. The adapter uses the package-resolved local Roboto files and denies URL access; no remote assets or telemetry are used.
- Roboto redistribution evidence is now recorded: the authoritative Google Fonts Roboto repository license is Apache 2.0. The installed pdfmake package contains only its MIT package license beside the fonts, so a shipped artifact must carry the Apache notice; this repository does not claim Marketplace/legal approval.
- The shared adapter boundary is independent of CLI orchestration: Sprint 024/025 can pass an evaluated document/environment or main-process prepared request to `preparePdfReport` and `serializePdfReport` without re-reading or re-evaluating.
- Remaining unverified checks are explicitly non-blocking limitations for this Linux/WSL2 Builder environment: permission-denial simulation, native Ubuntu/macOS/Windows acceptance, PDF/A/tagged accessibility, exact byte identity, and pixel parity.

## V0.4 Sprint 023 Questions To Resolve

- Are pdfmake 0.3.11's production Bun API and required local font assets compatible with the repository's root and future Electrobun main-process packaging without adding a browser runtime?
- Can redistribution terms for the proof's bundled Roboto fonts be verified from authoritative package/font sources? If not, which approved local fonts replace them, and how are their licenses recorded?
- Which report-model representation best preserves narrative/source/view placement, explicit page breaks, repeated table headers, static charts, and textual chart data without duplicating renderer semantics?
- Which deterministic PDF properties can be asserted reliably with the selected engine, and which visual/layout/accessibility limitations must remain explicit?
- How can destination canonicalization, symlink rejection, input/module conflict checks, same-directory temporary writes, atomic rename, and cleanup be tested portably in the current Linux environment?

Resolve these during Sprint 023 or record a concrete Lead Developer decision; do not silently ship unverified fonts, a hidden browser fallback, or weaker no-write behavior.

## V0.4 Sprint 022 Builder Completion

- No blocking contract questions arose. The existing V0.4 specification was sufficient for source placement, captured snapshots, table interaction, chart alternatives, escaping, and editor scope.
- No new dependency was selected. Inline assets keep reports offline and deterministic; Sprint 023 may consume the static presentation/data boundary without inheriting browser interaction state.
- Browser interaction was verified on the available Linux integrated browser only. Cross-platform print rendering and visual metrics remain open for later release-owner checks, not silently passed by this sprint.
- Sprint 020 desktop residuals remain explicit: Hutch scripted prepare/build/dev reliability and persistent WSL window verification were not rerun or claimed as passed.

## V0.4 Sprint 020 Questions To Resolve

- What exact declaration and view-expression syntax will represent tables and charts, and how will declarations be visible across executable blocks while emitted views retain source-order placement?
- Which typed scalar-list and record-list forms are supported? How are columns, field bindings, chart series, labels, axis roles, ordering, and invalid/missing values expressed and checked?
- What are the deterministic table/chart semantics for empty values, sorting, filtering, pagination, accessibility labels, escaping, and static print fallbacks? Which chart types share a common data contract, and what role/type restrictions apply to scatter and line charts?
- How do visualization declarations participate in static-check activation, source-order evaluation, final-environment interpolation, diagnostics, and the existing visible AMX source listing without changing V0.3-only documents?
- What exact PDF CLI and desktop entry points, format constraints, destination conflict/path rules, write guarantees, pagination defaults, and actionable failure diagnostics are required? Which local/offline engine best satisfies them, and what guarantees/limitations does its proof demonstrate?
- Does the required Electrobun + Vue + shadcn-vue stack build and run with Bun-backed main-process integration in this environment? Which exact versions and native prerequisites are proven, and what evidence would justify an alternative?
- Can current-buffer execution reuse the core pipeline while resolving local imports and configured CSV/JSON mappings without stale-file execution or weakening path containment and validation? If not, does a bounded main-process CLI invocation preserve the required behavior?
- What typed RPC operations and payload boundaries are necessary for editor text, diagnostics, preview/run, input mapping, and exports while keeping filesystem and evaluation authority in the main process?
- What project-default format, local override location, per-run override precedence, path base/canonicalization rules, and safe-write behavior satisfy portability without leaking machine-private paths?
- Does the export spike justify Sprint 026 DOCX, and what concrete editable-content acceptance is feasible without threatening PDF and desktop must-haves?
- Which platform/runtime/build dependencies can be verified now, and what exact checks must the release owner perform later on macOS 14+, Windows 11+, and Ubuntu 24.04+?

These are Sprint 020 contract/evidence questions, not permission to defer decisions into feature implementation. Resolve each in the V0.4 spec or record a concrete Lead Developer scope decision. Do not downgrade a must-have without approval.

## V0.4 Sprint 020 Clarifications

- **Syntax and declaration visibility:** `table name = table(binding) { ... }`, `chart name = kind(binding) { ... }`, and top-level `show name` are specified in `docs/language-spec-v0.4.md`. Declarations are entry-module-only, become visible in source order across executable blocks, and do not emit until shown. Each `show` snapshots the current binding and emits at that fence position.
- **Supported shapes and bindings:** Tables require typed record lists with scalar/nullable-scalar columns. Bar/column and line charts support typed record lists or scalar number lists with the required field roles and optional matching labels. Scatter is typed record-list-only with numeric x/y and optional string grouping. Unsupported types/options and nullable record elements fail static checking.
- **Ordering, invalid values, and empty states:** Table input order is initial and stable-sort ties preserve source order; nulls sort last. Chart categories, points, and series preserve specified input/declaration order. Numeric nulls create gaps or omit scatter points; other invalid values fail validation. Accessible empty/no-match states and static text/value representations are required.
- **Activation, execution, placement, and compatibility:** V0.4 syntax activates complete-graph parse/link/check before input loading/evaluation/output. V0.2/V0.3-only documents remain unchanged. Views emit after the existing escaped source listing at each `show` fence; narrative order and final-environment interpolation remain intact. V0.3 module/input/output semantics are preserved.
- **PDF entry points and paths:** CLI is `openamx export pdf <input> --out <path>`; desktop uses a typed main-process export request. PDF uses A4 portrait, 18 mm margins, page numbers, explicit breaks, text headings/tables, and static charts. Destination must be explicit `.pdf`; paths resolve from CLI cwd or desktop project root, parents must exist, input/module conflicts and symlinks are rejected, and temp-file-plus-atomic-rename preserves an existing destination on failure.
- **PDF engine:** pdfmake 0.3.11 is selected for Sprint 023 based on offline Bun/Linux evidence. Chrome 152.0.7977.82 was exercised but adds an independently versioned browser and produced different pagination. Neither proof claims exact visual parity; limitations are recorded in the spike report.
- **PDF font licensing follow-up:** pdfmake package metadata declares MIT, but its installed package does not include a separate license file with the bundled Roboto fonts. Sprint 023 must verify redistribution terms or use approved fonts before production embedding.
- **Electrobun/shadcn ownership correction:** Electrobun SDK aliases remain generated under `.hutch/devkit`; shadcn component/helper aliases use `@/` and source-owned files under `src/mainview`. The direct typecheck and Vite build pass after this correction. Hutch prepare's traced config loading does not access shadcn components and stalls after serializing the valid Electrobun config, so the command-path issue is separate.
- **tsconfig ownership:** The app tsconfig now explicitly maps only the Electrobun SDK API entrypoints into `.hutch/devkit`, maps `@/*` to `src/mainview/*`, and does not inherit Hutch's generated tsconfig/baseUrl. Direct TypeScript validation passes, but Hutch prepare still stalls, so tsconfig inheritance is not the remaining cause.
- **Electrobun native proof:** Ubuntu runtime libraries now resolve. Direct launch of the Electrobun dev bundle under Bun 1.4.0 produced a 720x520 X11 window and logged typed webview-to-main RPC requests with `LIBGL_ALWAYS_SOFTWARE=1 WEBKIT_DISABLE_DMABUF_RENDERER=1`. The app exited cleanly later; screenshot/persistent-session proof is unavailable. Hutch prepare/build/dev package commands still time out, so keep the Sprint 020 gate open for review; no framework change or must-have reduction is adopted.
- **Unsaved buffers and RPC:** A file-backed entry path plus in-memory entry text reuses `parseDocumentText` and the existing loader. Local imports retain canonical entry-root containment; configured CSV/JSON mappings retain validation and original source locations. Webview RPC is typed and payload-only; future open/save/module/input/evaluation/export operations stay in the main process. Untitled execution with relative resources must first receive a project location.
- **Project config and precedence:** Portable defaults are `.openamx/project.json`; machine-local paths go in ignored `.openamx/local.json`; precedence is per-run override, local override, then project default. Relative desktop paths use project root; CLI V0.3 path bases remain unchanged. Local data paths are main-process-only and no secrets or private overrides enter shared config.
- **DOCX:** The export spike did not test editable DOCX. Keep it a non-blocking stretch with semantic editable text/tables and permitted chart images; no DOCX work is authorized by this sprint.
- **Platforms and prerequisites:** The available host is Ubuntu 24.04.4 under WSL2, not a native release-owner runner. GTK 3.24.41 and the WebKitGTK 4.1, JavaScriptCoreGTK 4.1, Ayatana AppIndicator, and librsvg runtime packages are now present. Native Ubuntu 24.04+, macOS 14+, and Windows 11+ build/launch checks remain explicitly unverified.

All contract questions have an adopted specification rule. The Electrobun must-have remains in scope. Lead Developer's Sprint 020 Option 2 disposition closes that sprint's gate for Sprint 021 while preserving Hutch scripted-command and persistent-window verification as explicit residuals.

## V0.4 Sprint 021 Contract Clarification (Resolved)

- Lead Developer selected `AMX4003` for a runtime mismatch between scalar chart values and their `String[]` labels. Validate at `show`, before rendering or output writes, and identify the view and labels option location. This is a runtime typed-data validation diagnostic, not a static type error.

## V0.4 Sprint 021 Builder Completion

- No blocking contract questions remain. The approved `AMX4003` clarification is reflected in `docs/language-spec-v0.4.md`.
- Root verification on 2026-09-29: `bun run build` passed; `bun test` passed (176 tests, 710 assertions, 0 failures); `git diff --check` passed. Focused parser/checker/runtime/module/CLI no-write checks also passed.
- Sprint 022 receives only typed ordered emission snapshots; interactive/static HTML and editor work remain deferred. Sprint 020's Hutch package-command and persistent-window residuals remain explicit and do not become passed by this Sprint 021 completion.

## Assumptions Made (clearly marked per builder rules)

- **Expression placeholder for lets in Sprint 002**: The requirements state "capture identifier name and the raw expression text (or a minimal ExpressionNode placeholder)". Full expression parsing is explicitly out of scope (Sprint 003). 
  - Assumption: We will implement minimal scaffolding in `parseExpression.ts` supporting only atomic cases (number literals, string literals, boolean literals, simple identifiers). 
  - For any RHS that is not a simple atomic (e.g. contains operators like `a + b`), during Sprint 002 the splitter will produce an `IdentifierNode` whose `name` holds the raw RHS text as a placeholder. This satisfies the `expression: ExpressionNode` type contract on `VariableDeclarationNode` without implementing any operator/Pratt logic.
  - This placeholder approach will be replaced in Sprint 003; no tests in this sprint rely on complex expressions being correctly structured.
  - Recorded here so future sprints know this was temporary scaffolding.

- **Malformed let lines**: If a line starts with `let ` but does not match `let <valid-id> = <expr>`, the statement splitter will throw a descriptive Error (e.g. "Malformed let declaration..."). This fulfills "do not silently ignore". Full AMX error codes + diagnostics objects are out of scope for this sprint (only basic error handling for front matter is called out in acceptance). Tests for this sprint focus on happy paths + front matter errors.

- **SourceLocation granularity**: Per blueprint, "Column precision can be basic." We set `column: 1` for all nodes in this sprint. Line numbers are accurate.

- **parseDocument API**: It reads from disk (per requirements) so it is `async`. Lower level `parseFrontMatter(content: string)` and `parseStatements(body: string)` are pure and used directly by tests to avoid temp files for most cases.

- **Narrative whitespace**: Empty lines and paragraph structure inside narrative are preserved exactly (by collecting original lines). Only `let ...` lines are omitted.

- **Front matter edge cases**: We handle absent, empty `---\n---`, simple key/values. Complex YAML (anchors, tags) not required for v0.1. Malformed YAML throws Error with message (tests expect clear indication).

- **Identifier rules**: Strictly case-sensitive. Regex: starts with letter, followed by letter/digit/_ . Matches spec examples.

No other ambiguities found in the sprint artifacts. If new questions arise during implementation they will be appended here before proceeding.

## Open Questions (none currently blocking)

## V0.2 Sprint 007 Clarifications

- Resolved the master-plan question about newline/semicolon behavior: newlines are the only statement and match-arm separators; semicolons do not separate either construct.
- Resolved match-arm syntax and placement: `case <literal> => <expression>` and exactly one `default => <expression>`; default is fallback and may appear at any position; cases are evaluated in source order.
- Resolved fence and source-location rules in `planning/decisions.md` and Sprint 007 requirements. No blocking language-contract questions remain for the Builder handoff.
- The remaining implementation details belong to their assigned later sprints; do not treat them as open requirements for Sprint 007.
- Sprint 007 input check: `.agents/main.md` and all requested planning/sprint inputs were present. `docs/language-spec-v0.2.md` was created as the requested sprint deliverable; there were no missing referenced inputs to carry forward.
- Verification deviation: existing evaluator and renderer test helpers used `parseStatements` as a mixed bare-let/narrative document splitter. Once it became the declaration-only code-block parser, those helpers failed. Their test-only fixture construction now builds the same lower-level AST directly; production parsing remains fenced-only, and runtime/renderer code is unchanged.

## V0.2 Sprint 008 Clarifications

- The authoritative V0.2 grammar had `for` only as a statement despite defining expression-form loops in prose. Resolved by adding `ForExpression` to the grammar: expression-context loops require exactly one `return expression`; statement-context loops contain none.
- The return may appear among ordinary loop-body statements; statements after it still execute. It records this iteration's result and never exits the loop early.
- Only the iterator is loop-scoped. It shadows and restores an outer binding, including on evaluation failure; other declarations and mutations use and persist in the caller-provided shared environment.
- No blocking questions remain for the Sprint 008 Builder handoff. `match` remains reserved for Sprint 009; whole-document multi-block evaluation/rendering remains Sprint 010.

## V0.2 Sprint 008 Builder Completion

- No blocking ambiguities or contract deviations arose during implementation. The grammar clarification for expression-form loops remains consistent with the approved Sprint 008 requirements and decisions.
- Acceptance coverage includes both undefined assignment operators, ascending/descending/equal and invalid ranges, list/range statement loops, nested expression-loop use, exactly-one-return validation, empty expression loops, continued side effects after return, iterator restoration after success and failure, shared loop-body declarations/mutations, invalid iterables, and the Sprint 007 executable-fence boundary.
- Verification: focused `bun test tests/parser.test.ts tests/evaluator.test.ts` passed (70 tests); `bun run build` passed; full `bun test` passed (81 tests, 198 assertions). No implementation deviation to carry forward.
- `match` remains Sprint 009, and document-wide multi-block execution/rendering remains Sprint 010.

## V0.2 Sprint 009 Clarifications

- Resolved match cardinality: exactly one default is required; case arms are optional, making a default-only match valid. The default may occur at any arm position.
- Match selection uses strict type-and-value equality, evaluates the scrutinee once, checks cases in source order, selects the first match (including duplicate literal cases), and evaluates only the selected branch.
- Negative numeric literal patterns are accepted; guards, destructuring, non-literal patterns, and match statements remain deferred/out of scope.
- No blocking questions remain for the Sprint 009 Builder handoff. Sprint 010 still owns document-wide execution, rendering, and final-environment interpolation integration.

## V0.2 Sprint 009 Builder Completion

- No blocking ambiguities or deviations arose. Default-only, default placement, strict typing, duplicate first-match selection, non-selected branch laziness, nested expression/loop composition, malformed arms, and original-document match/arm coordinates are covered.
- Verification: initial case/fallback/strict/location probe passed; focused parser/evaluator suites passed (78 tests); `bun run build` passed; final full `bun test` passed (89 tests, 244 assertions), including the strengthened scrutinee-once assertion. Sprint 010 remains responsible for rendering and document-wide execution.

## V0.2 Sprint 010 Clarifications

- Formatter scope is explicitly layout-only because the parser AST does not retain original token spans/string quoting. It canonicalizes line endings, indentation, blank-line edges, and trailing whitespace while preserving intra-line expression/source text; this keeps formatting semantics-preserving and avoids introducing a second expression printer.
- Document execution is a first pass over executable blocks only, sharing one environment. Rendering is a second pass in document order; all narrative interpolation observes final state, including later mutations.
- Executable source is rendered as HTML-escaped formatted code without fence delimiters, Markdown parsing, or inline interpolation. Ordinary Markdown fences and bare declarations remain non-executable.
- No blocking questions remain for the Sprint 010 Builder handoff. Sprint 011 extension work remains out of scope.

## V0.2 Sprint 010 Builder Completion

- No blocking ambiguities or contract deviations arose. Formatter idempotence, parser-valid formatted output, nested indentation, and quoted brace handling passed focused tests.
- Verification: focused evaluator/renderer tests passed (70 tests); `bun run build` passed; final `bun test` passed (96 tests, 261 assertions). Output determinism, final-environment interpolation, once-only execution, and escaped executable code are covered.
- Sprint 010 is complete. Sprint 011 extension work remains out of scope for this handoff.

## V0.2 Sprint 011 Clarifications

- Use `vscode-extension/` as the focused package; leave the root project layout and root TypeScript build configuration intact.
- Providers must parse unsaved buffers through a pure core text API. Path-based `parseDocument` remains compatible and delegates to the shared text parser; extension runtime code is Node-based and must not call Bun APIs.
- Completion scope means variables declared in preceding executable blocks or before the cursor in the current block, plus the active loop iterator. Later-only and narrative-only names are excluded.
- Publisher is `EngineersTools`. Package and locally install a VSIX, but do not publish it. Provider checks run in an Extension Development Host.
- No blocking questions remain for the Sprint 011 Builder handoff. Marketplace publication and LSP remain explicitly out of scope.

## V0.2 Sprint 011 Builder Completion

- No blocking language or provider ambiguities arose. Formatting, completion scope, parser-only diagnostics, diagnostic clearing, pure text parsing, host behavior, packaging, and local installation were verified.
- The Extension Development Host ran on VS Code 1.85.0. `xvfb-run` was unavailable, but the active `DISPLAY=:0` allowed the host to run. The host emitted environment/built-in extension DBus/API warnings; all OpenAMX tests passed.
- `vsce` warned that the repository has no license file. This did not prevent a local VSIX from being built and installed; choosing and adding the project license remains necessary before any Marketplace publication.
- Exact verification: root `bun run build && bun test` passed (97 tests, 265 assertions); extension `bun run test` passed (3 tests); installed-artifact run with `OPENAMX_EXTENSION_PATH=/home/cgamez/.vscode-server/extensions/engineerstools.openamx-vscode-0.2.0 bun run test` passed (3 tests); `CI=1 bun run package` produced the 6-file `vscode-extension/openamx-vscode-0.2.0.vsix` (61.67 KB); `bun run install-local` succeeded; `code --list-extensions --show-versions` reported `engineerstools.openamx-vscode@0.2.0`. Nothing was published or uploaded.

## V0.2 Sprint 012 Clarifications

- The transformer-strategy example will become the Power Transformer Failure Mode Analysis, and `examples/asset-fleet-risk-analysis.amx` will be the second end-to-end Risk Analysis document. Both examples collectively cover the V0.2 acceptance surface without adding domain-specific core features.
- Expected computed values must be stated in tests and checked against parsing/evaluation of the real example source; checked-in HTML is regenerated through the CLI.
- The ordered V0.3 roadmap is recorded in `planning/decisions.md` and remains explicitly unimplemented.
- The repository has no license file. Do not select or add one during Sprint 012; record that Marketplace publication remains deferred until the project makes an explicit license decision. Local VSIX packaging/install is still a Sprint 012 verification requirement.
- No blocking questions remain for the Sprint 012 Builder handoff. V0.2 must not be marked complete if a required core, example, extension-host, packaging, or local-install check is blocked or unverified.

## V0.2 Sprint 012 Builder Completion

- No blocking questions arose. The actual-file tests exposed one concrete renderer defect: interpolated markup-significant characters were not escaped before Markdown conversion. The narrow fix and regression are recorded in decisions and the V0.2 spec; no other language/extension change was needed.
- Root build and full test suite passed (100 tests, 294 assertions), all example renders and both domain CLI run outputs passed, and checked-in HTML matches renderer output. Extension host tests passed on VS Code 1.85.0 (3 from source, 3 from installed VSIX). Packaging yielded `openamx-vscode-0.2.0.vsix` (6 files, 61.74 KB); local install and installed extension listing succeeded.
- Nonblocking environmental warnings: VS Code host DBus portal/built-in Python extension API warnings; `vsce` reports a newer version and a 297.03 KB bundled JS file. `vsce` prompted to continue without a license file despite `CI=1`; local packaging required and received confirmation. The project license selection/file remains an unresolved publication prerequisite for the Lead Developer, not a Sprint 012 language or acceptance blocker. Marketplace publication was not attempted.
- Ordered V0.3 candidates, unimplemented: (1) tables/charts; (2) units/currency; (3) reusable/imported `.amx`; (4) Asset Management domain libraries; (5) data imports; (6) Word/PDF export; (7) multi-file workflows; (8) richer validation; (9) AI-assisted authoring.

## V0.3 Sprint 013 Clarifications

- **Blocking ambiguity recorded before contract revision**: The V0.3 master plan requires initial field contracts for six Asset Management records, while its further considerations say their exact fields and meanings need domain review before the library is stable. It is unclear whether Sprint 013 is expected to approve normative domain semantics or only publish initial schemas. For this contract, the conservative disposition is initial structural schemas only: fields are data shape, not endorsed domain rules, calculations, or constraints. Domain approval remains a gate before treating the library as stable; this does not block Sprint 013 or the general-purpose type system.
- Resolved absence/null/default behavior: optional field presence and nullable type are separate; constructors materialize every field, and an optional no-default field is nullable and becomes `null`.
- Resolved nested CSV policy: CSV supports scalar-field record lists only; nested records/lists and JSON-in-cell encoding are rejected.
- Resolved purity: functions are non-recursive expression bodies without document captures or expression loops, making shared-state mutation impossible.
- Resolved module boundary: named local relative imports stay within the entry directory tree; DFS source-order loading evaluates each dependency once and rejects cycles.
- Resolved validation/output: aggregate validation is default with deterministic fail-fast option; only exported entry-module values are eligible for `--output name=path`.
- No blocking Sprint 014 language/type-system contract questions remain. The six Asset Management schemas are initial structural contracts only; domain review is required before they are treated as stable. The project license decision remains unrelated and non-blocking for this sprint.

## V0.3 Sprint 013 Builder Verification

- On 2026-09-29, `bun run build` passed; `bun test` passed (100 tests, 294 assertions, 0 failures); and `git diff --check` passed from the repository root. These checks confirm the documentation-only sprint did not alter the V0.2 implementation baseline.
- Markdown diagnostics reported no errors in `docs/language-spec-v0.3.md` or the four Sprint 013 artifacts. `planning/questions.md` reports three existing diagnostics in its pre-Sprint-013 V0.1 section: MD009 trailing spaces at its historical lines 5 and 6, and MD038 spacing in an existing code span at historical line 11. The new Sprint 013 question/clarification text has no reported diagnostic. Historical text was left unchanged.
- The V0.3 contract and four sprint artifacts are delivered pending Lead Developer review. Sprint 014 implementation must wait for acceptance. No changes were made to `src/`, `tests/`, `examples/`, `vscode-extension/`, manifests, generated HTML, or the V0.2 specification.

## V0.3 Sprint 014 Clarifications

- Sprint 013 is accepted for Sprint 014 planning. The V0.3 specification accidentally contains an obsolete preliminary draft before the later complete contract; Sprint 014 removes the duplicate without altering approved semantics before implementation.
- No blocking language/type-system question remains. The checker activates only for V0.3 documents/options, so strict V0.3 typing does not retroactively reject V0.2-only programs.

## V0.3 Sprint 015 Clarifications

- No blocking function/module question remains. Function call frames contain parameters and permitted callable symbols only; they do not capture module or document bindings.
- Module resolution and canonical containment are loader responsibilities. Sprint 015 exposes exports only to imports; CLI input/output behavior remains deferred.
- The initial Asset Management library remains structural and opt-in. Domain review is still required before calling its schemas stable standards.

## V0.3 Sprint 016 Clarifications

- No blocking input/validation question remains. Input declarations are entry-only and mappings always originate at the CLI boundary; imported modules remain input-free.
- CSV is deliberately shallow. Nested JSON remains supported, but nested/list CSV fields and JSON-in-cell encoding are rejected.
- Duplicate JSON keys must be rejected rather than silently overwritten. Aggregate and fail-fast diagnostics use the same deterministic input/data traversal.

## V0.3 Sprint 017 Clarifications

- No blocking output question remains. Output names select only explicit entry-module exported bindings; imports never implicitly become CLI outputs.
- Serialization completes before writes, but individual filesystem write failures may leave earlier destinations present. This is deterministic ordering, not a transaction guarantee.
- CSV stays limited to typed scalar-field record lists. Empty record lists still emit their declared headers; nested/list/scalar CSV exports are rejected.
- The Sprint 017 acceptance text groups non-finite numbers with `AMX6001`, while authoritative V0.3 spec section 11 assigns `AMX6002` to serialization failures and section 12 rejects non-finite JSON numbers. Following the handoff's spec-authoritative rule, unsupported export shapes use `AMX6001`; non-finite values discovered during serialization use `AMX6002`.

## V0.3 Sprint 017 Builder Completion

- No blocking ambiguity arose. The only acceptance/spec mismatch and its conservative, spec-authoritative disposition are recorded above; no language or serialization rule was otherwise invented.
- Final verification on 2026-09-29: `bun run build` passed; focused serializer/CLI tests passed (9 tests); integrated output/loader/regression tests passed (35 tests); `bun test` passed (156 tests across 9 files, 0 failures); `git diff --check` passed. Output ordering, no-option compatibility, explicit entry-export selection, declared-type JSON/CSV round trips, and AMX6002 write failure behavior are covered.

## V0.3 Sprint 018 Clarifications

- No blocking authoring-contract question is known. Editor checks use the current unsaved buffer for the entry document and may read local `.amx` dependencies only for explicit import visibility; they never evaluate AMX or load CSV/JSON data files.
- If a dependency cannot be resolved accurately, report the localized issue or withhold that completion; do not invent symbols. The implemented resolver requires a file-backed entry URI and confines dependencies to its canonical directory tree; untitled entry documents with imports therefore receive an unavailable-import diagnostic and no imported completions.
- Release-wide extension documentation/version metadata and Marketplace publication remain outside Sprint 018. Packaging and local VSIX installation remain required despite the unresolved license decision.

## V0.3 Sprint 018 Builder Completion

- No blocking ambiguity or contract deviation arose. The host tests prove unsaved entry-buffer checking, explicit import visibility, missing-export/cycle reporting, original-coordinate AMX3002 diagnostics, edit clearing, V0.2 behavior, and no input mapping/runtime validation in the editor.
- Verification on 2026-09-29: root `bun run build && bun test` passed (157 tests, 607 assertions); focused formatter tests passed (4 tests, 11 assertions); extension compile passed; source and installed-VSIX host suites each passed (11 tests on VS Code 1.85.0); local package/install and installed-extension listing passed. Exact artifact, commands, warnings, and limitations are recorded in `planning/state.md`.
- Local packaging continued only after confirmation of the missing-license warning. No license was selected or added, and no Marketplace upload was attempted. DBus/Python API-proposal host warnings were unrelated and did not affect tests.
- Formatter probing found an existing core parser limitation for record constructors directly in `match` arms; the formatter cannot format that composition until the parser brace scanner is corrected. No language rule was changed and no editor-only parser workaround was added in Sprint 018.

## V0.3 Sprint 019 Clarifications

- No blocking acceptance-scope question is known. The typed-data example must import opt-in schemas from a valid local module path inside its entry root; a fixture-local library copy is permissible, but a core built-in or relaxed path rule is not.
- Sprint 018's record-constructor-in-`match`-arm parser limitation needs a direct contract conformance test and explicit disposition in the V0.3 release record. Do not claim full support if that test remains failing.
- The six Asset Management shapes are initial schemas without domain validation or certified scoring rules. A project license decision/file remains a separate prerequisite for Marketplace publication; do not infer or add one during Sprint 019.

## V0.3 Sprint 019 Builder Completion

- No blocking questions arose. The typed example, exact CLI assertions, root gates, extension host gates, VSIX packaging/install, and installed-artifact host rerun passed.
- The known constructor-in-`match` limitation is a recorded residual conformance issue, not a silently accepted feature. The V0.3 release record and README identify it as unsupported.
- No license was selected or added. Marketplace publication/upload remains outside the completed local acceptance scope.

## V0.3 Sprint 014 Builder Completion

- No genuinely blocking type-system ambiguity arose; no unapproved language rule was introduced. The obsolete draft was removed without altering the later complete contract. Sprint 014 does not provide V0.3 CLI options, modules, inputs, or outputs; their activation paths belong to Sprints 015-017.
- Final verification on 2026-09-29: `bun run build` passed; `bun test` passed (106 tests, 403 assertions, 0 failures); `git diff --check` passed. Focused parser probe passed (1 test); focused checker/evaluator probe passed (5 tests, 101 assertions); combined parser/evaluator suites passed (86 tests, 316 assertions before the final cases). Markdown diagnostics were clean for the corrected specification and all four Sprint 014 artifacts. No contract deviations or blockers remain for this sprint.

## V0.3 Sprint 015 Builder Clarifications

- **Non-blocking ambiguity resolved before implementation**: Section 8 states "Imports and inputs may not appear in an imported module" immediately after describing depth-first, cycle-aware module resolution, which is only meaningful for graphs deeper than one level. Read literally, that sentence would make transitive imports and any cycle other than direct self-import impossible, contradicting the DFS/cycle-detection language in the same section. The conservative, contract-consistent disposition adopted here: only `input` is entry-module-only; `import` may appear in any module (entry or dependency), enabling genuine transitive graphs and multi-module cycles. This is recorded here rather than left silently assumed; it does not relax any other module rule (containment, explicit exports only, no re-export, isolated environments, evaluate-once).
- Imported-value mutation and redeclaration are diagnosed as `AMX5002` (not `AMX3005`), matching the acceptance criteria's explicit listing of "imported-value mutation" alongside missing/duplicate exports and collisions under the `AMX5002` family.
- No other blocking function/module/library ambiguity arose. The six Asset Management schemas were packaged verbatim from the V0.3 contract with no calculations or constraints added.

## V0.3 Sprint 015 Builder Completion

- Implemented typed pure functions (unique parameters, required return type, single-expression body, purity enforcement: no document/import capture, no recursion, no forward calls, no `for` expressions, no standard-library name shadowing), local module imports/exports (`fn`, `import { ... } from "..."`, `export` prefixing `type`/`fn`/top-level `let`), and a dedicated module loader (`src/runtime/moduleLoader.ts`) that canonicalizes paths, enforces entry-directory containment, performs source-order depth-first resolution, evaluates each module once before its importer in isolated environments, and detects cycles. Added `libraries/asset-management.amx` exporting exactly the six approved schemas with no core registration. CLI `run`/`render` now go through the loader; a document with no imports follows the identical checked/unchecked V0.2 path as before.
- Verification on 2026-09-29: `bun run build` passed; full `bun test` passed (128 tests, 462 assertions, 0 failures), including 17 new focused module-loader tests (function purity/calls, import/export visibility, diamond dependency evaluate-once-by-reference, immutable-import protection, missing/duplicate/colliding names, invalid/outside-root paths, cycle detection, and real `libraries/asset-management.amx` usage) and 5 new focused parser tests for `fn`/`import`/`export` syntax and placement. All three example renders and both example `run` commands were regenerated and are byte-identical to the committed HTML (`git status --porcelain` reported no example diffs); `git diff --check` passed. No input/output/validation/serialization/extension feature was implemented; Sprint 016/017 scope was not started.

## V0.3 Sprint 016 Builder Completion

- No blocking ambiguity or contract deviation arose. UTF-8 failures are malformed-data diagnostics; duplicate JSON keys are rejected with data-path/location context; CSV uses the specified shallow record-list mapping. Output selection and serialization remain deferred to Sprint 017.
- Final verification on 2026-09-29: `bun run build` passed; `bun test` passed (147 tests, 549 assertions, 0 failures); `git diff --check` passed. Focused parser, JSON/CSV, checker, loader, and CLI checks passed, including aggregate/fail-fast ordering, prevention of evaluation/HTML writes after invalid input, and V0.2 no-option `run` compatibility.
