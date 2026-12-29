# OpenAMX V0.28.1 Bug-Fix Master Sprint Plan

## Problem and Proposed Approach

V0.28.1 is a bug-finding and repair round for unresolved user-interface
symptoms carried forward from V0.28. The latest evidence closes the chart
table assertion as a test-contract correction: Sprint 0165 explicitly enables
tables in its test-generated source, and Sprint 0166 corrected the test-owned
preview frame boundary; the focused test now passes 1/0/0 without product
renderer changes. Five UI symptoms remain: diagram playback status, Help topic
inventory, export default, editor focus, and signature help were the S164
baseline. Sprint 0167's focused UI checks now pass for all five, and the
current dev Graph path works after the targeted timeout repair. The Lead
Developer personally verified that all V0.28.1 fixes work as expected and
closed the development cycle on 2026-12-29.

Use an evidence-first sequence: reproduce and classify every recorded
symptom, confirm the intended product behavior, repair the demonstrated
causes with focused regressions, and continue through as many repair sprints
as necessary. The original full-matrix and historical Graph reproduction
gates were explicitly waived by the Lead Developer for this cycle. Their
non-execution remains accurately recorded; the waiver does not claim those
checks passed or authorize release activities.

The user's request in this planning session is the V0.28.1 feature brief. No
separate V0.28.1 brief was found in the planning directory. The V0.28 plan,
the current planning ledgers, and the S160-S163 records establish historical
context, but V0.28 remains closed and its evidence is not rewritten.

## Confirmed Product Decisions

- **Version and scope:** Target V0.28.1. Cover all seven recorded symptoms
  below and any additional reproducible UI defects found while investigating
  those symptoms and running the required test matrix.
- **Original test target:** Run all repository test scripts, including the
  root, desktop unit/RPC, desktop UI and theme, and VS Code suites. The Lead
  Developer waived the remaining integrated matrix as a V0.28.1 closeout
  condition on 2026-12-29; unrun suites are not represented as passing.
- **Test integrity:** Keep tests strong. Fix implementation behavior to the
  confirmed contract. Change an assertion only when independent evidence
  establishes that the product contract changed; do not weaken or remove
  coverage to make a suite green.
- **Lead Developer decisions for Sprint 167:** Keep all 18 Help topics,
  including `language-v0.27`; open Export with HTML selected; Tab from the
  outline toggle focuses the source editor; and signature help appears for
  `an.add` at its second argument in an executable block. The diagram test
  may be changed to route generated artifacts to a unique Sprint 167 output
  location before one diagnostic run.
- **Graph closeout:** The Lead Developer waived historical timeout
  reproduction/attribution as a V0.28.1 closeout condition on 2026-12-29.
  The historical cause remains unattributed and is not carried forward as an
  active V0.28.1 item.
- **Release boundary:** This plan covers bug fixes and verification only.
  Version metadata changes, packaging, publication, deployment, distribution,
  certification, and platform-readiness claims remain separately controlled.
- **Superseded Lead Developer closeout decision (2026-12-28):** The earlier
  requirement to reproduce and attribute the historical Graph timeout was
  superseded by the Lead Developer's explicit closeout decision on
  2026-12-29.

## Current Evidence Baseline

The latest symptom evidence is [S164 issue ledger](sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md),
with the S165 and S166 chart-test outcomes recorded in their respective
Builder evidence. The following rows preserve historical outcomes while
showing the current disposition:

| Symptom | Latest recorded result | Planning treatment |
| --- | --- | --- |
| Diagram playback error | S162 observed the preview-current status instead of `AMXD011`; S164 did not run the test because it wrote to protected/prior-sprint outputs. | S167's safely isolated current-source test passed 1/0/0; both protected S112 hashes are unchanged. No product defect was reproduced, and no historical cause is claimed. |
| Help topic inventory | S164 observed 18 current topics versus 17 expected. | S167 aligns the test to all 18 topics, including `language-v0.27`; focused Help tests passed 2/0/0. |
| Chart data table | S165/166 focused chart-security test passes 1/0/0 after the test explicitly enables `showTable` and uses a dedicated sandboxed frame. | Resolved as a test-contract/test-frame correction; no renderer change. Preserve as history and do not reopen. |
| Export format | S164 observed PDF because the workflow reset its initial selection to PDF. | S167 now opens Export with HTML and `.html`; the focused test confirmed `Saved report.html` and passed 1/0/0. Other formats remain supported. |
| V0.13 editor focus | S164 observed the editor was not focused after the outline-toggle/Tab sequence. | S167 routes forward Tab from the outline toggle to the source editor; the focused UI test passed 1/0/0. |
| V0.27 signature help | S164 observed `.editor-signature-help` absent for the second `an.add` argument. The Vite workflow mock omitted `TextAnalysis.signatureHelp`; the native desktop service constructs it. | S167 adds a test-only response through the shared signature helper and dismisses autocomplete before cursor placement. The UI test passed 1/0/0; native service code was unchanged. |
| Graph RPC timeout | S162/S163 could not identify the operation or incident build; the Lead Developer has no incident fixture/log bundle available. | S167's native WebView2/RPC test passed on HEAD `05324d988e3ae6398240ad27fd1fa87f44652f7d`: graph load 80.9 ms, initial saved-state load 24.0 ms, state save 7.5 ms, and reload 6.9 ms. This verifies only the current package; the historical timeout remains unattributed. |

The V0.28 full UI run reported 78 passed, 6 failed, and 1 skipped. Preserve
that historical result; it is not the V0.28.1 baseline or a passing result.
S162's one-worker residual recheck reported 5 passed, 6 failed, and 1
skipped across the six files. Neither result is overwritten by this plan.

## Recommended Architecture

- Maintain one version-specific issue ledger from Sprint 164 through final
  acceptance. For every symptom, record the reproduction, intended behavior,
  observed behavior, root-cause evidence, owner/surface, correction, focused
  regression, and final verification. Keep test-contract corrections
  distinguishable from product-code fixes.
- Begin with the existing assertions and implementation owners. Do not
  pre-assign causes based on an assertion mismatch or static source tracing.
  For the Graph symptom, distinguish `getProjectGraph`,
  `getProjectGraphState`, rendering, and `setProjectGraphState` using
  native runtime evidence.
- Add the narrowest regression at the existing test home for a confirmed
  defect. The signature-help UI check uses a Vite workflow mock, so its
  fixture response verifies editor presentation only; retain native service
  contract coverage and do not represent the mock-backed UI result as native
  service proof.
- Group repair work by demonstrated ownership and shared files. Help Center
  and export work may be independent if their confirmed changes do not
  overlap. The V0.13 focus and signature-help tracks both touch the editor
  integration and should be coordinated if they share implementation files.
  Keep Graph transport changes separate from UI repairs and make them only
  after the current native request boundary is evidenced.
- Inventory test-written outputs before UI runs. S160/S162 diagram tests
  changed two tracked S112 artifacts, later restored under separate
  approval. Sprint 167 must route every diagram-test write to its own unique
  Playwright output path and confirm the protected paths remain byte-identical.
  Use a new output directory per test run; do not restore, clean, or overwrite
  pre-existing outputs without separate approval.

## Confirmed Scope

### Seven Recorded Symptoms

- Diagnose and resolve each of the six UI test failures in the evidence
  baseline.
- Diagnose the reported Graph RPC timeout against a verified executable and
  repository revision, then correct the supported cause and prove the native
  request succeeds.
- Resolve any additional reproducible UI defect directly encountered in
  these flows or discovered by the full test matrix. Do not limit completion
  to making the seven named assertions pass if the same investigation
  demonstrates an additional in-scope defect.
- If evidence establishes that a failing assertion is stale, preserve
  equivalent or stronger coverage for the confirmed current contract and
  record why the expectation changed.

### Integrated Verification

- Run all root, desktop, and VS Code test scripts listed under Verification.
- Run relevant typecheck/build gates and the full desktop UI and theme suites.
- Enable the native WebView2/CDP-gated test so the final UI suite has zero
  skips. Use a test-only executable and endpoint if needed; this does not
  authorize distribution or release packaging.
- Keep test-run outcomes, test counts, skipped tests, environment, and
  generated-file deltas in the sprint evidence. A suite is not green if a
  test did not start, did not reach its assertions, or was skipped.

## Explicit Exclusions

- New product features, redesigns, or unrelated behavior changes.
- Weakening, removing, or bypassing assertions merely to obtain a passing
  result.
- Version metadata bumps or release preparation. The current package
  manifests report `0.27.0`; this plan does not change them.
- Packaging for distribution, publication, deployment, certification, or
  claims of platform readiness.
- Rewriting V0.28 or S160-S163 history, outcomes, or ownership decisions.
- Unbounded audits of unrelated product surfaces. Additional work is limited
  to confirmed defects discovered in the scoped investigations or required
  repository test matrix.

## Sprint Sequence

Sprints 0166-0168 and the V0.28.1 development cycle are closed. Sprint 0168's
original full-matrix plan was not completed; the Lead Developer accepted the
fixes and waived the remaining matrix and historical incident gates. No
further V0.28.1 execution is planned.

### Sprint 164: Reproduction, Product Contract, and Root-Cause Triage

- Establish the current revision, worktree state, runtime/browser versions,
  and a reproducible baseline for each of the seven symptoms. Preserve the
  S160-S163 outcomes as historical evidence.
- For each red assertion, inspect the user-visible behavior and relevant
  product contract before selecting a correction. Record whether the
  implementation, test expectation, harness, or environment is at fault.
- For Graph, obtain a sanitized minimal project, timestamped app/main-process
  and webview logs, the exact executable/build identity and source revision,
  and the action preceding the timeout. S163 found no attributable fixture,
  useful logs, or matching build locally. Keep this row blocked and continue
  independent triage until the missing evidence is available; do not claim a
  fix or close the version while it remains unresolved.
- Produce the issue ledger with confirmed owners, source/test boundaries,
  reproduction steps, and repair dependencies. No implementation sprint
  should inherit an assumed cause.

### Sprint 165: First Evidence-Based Repair Sprint

- Implement the first set of independently actionable, confirmed fixes from
  S164. Add or adapt focused regressions at their existing test homes.
- Parallelize only tracks with distinct confirmed causes and non-overlapping
  source/test ownership. Coordinate changes that share `App.vue`,
  `CodeEditor.vue`, renderer, or test-harness files.
- Run each affected focused test and its relevant typecheck/build gates. Any
  failure returns to a repair sprint; it is not deferred as an attention
  residual.

### Sprint 166 and Subsequent Repair Sprints: Complete the Issue Ledger

- Sprint 166 diagnosed the preview narrative-image assertion failure
  exposed by Sprint 0165. Generated HTML and iframe `srcdoc` contained the
  image while the app-owned frame showed different content; the test now
  checks generated preview content in a test-owned sandboxed iframe. The
  focused chart-security test passes 1/0/0, satisfying S165's focused
  acceptance without changing product behavior.
- Continue sequentially numbered, evidence-based repair sprints for every
  remaining confirmed issue and every new in-scope defect found by the
  required verification matrix.
- Update the issue ledger as each fix lands. No known issue may be reclassified
  as unrelated, accepted, or out of scope without a recorded product decision.
- Preserve focused test results and rerun impacted tests after each correction.
  Do not declare an intermediate sprint or the version complete while any
  issue is unresolved or any required test is failing or skipped.

### Sprint 167: Remaining UI Residuals and Native Graph Verification

- Resolve the five open S164 UI rows against the Lead Developer's confirmed
  contracts. Align the Help topic assertion to all 18 catalog entries; make
  HTML the Export default and document it in the Help Center; make the
  outline/Tab sequence focus the source editor; and make signature help
  appear for the tested second `an.add` argument. Diagnose the diagram
  playback-status mismatch after safely routing every test-generated output
  to a unique Sprint 167 directory.
- The paused signature-help test exercises the Vite workflow harness. Its
  `analyzeBufferText` omits the `signatureHelp` field, while the native
  service supplies that field. Sprint 0167 owns a narrowly scoped mock
  response for the tested second argument; preserve all UI assertions and
  native service coverage. Do not change product code solely to address the
  mock omission.
- Build the current checkout into a Sprint 167-specific Electrobun build
  folder and exercise the actual native WebView2 RPC bridge with a synthetic
  project created in the OS temporary directory. Capture the executable
  identity, repository revision, and elapsed/result evidence separately for
  `getProjectGraph`, `getProjectGraphState`, and `setProjectGraphState`;
  exercise graph rendering, state save, and reload through the native UI.
- If native execution reproduces a failure or timeout, establish the failing
  boundary before a fresh file-by-file Builder code gate and correct only
  that cause. If it does not reproduce, record the current-build native pass
  and its exact limits; do not claim to have repaired or identified the
  unknown historical executable.
- The recorded native Graph pass ran with `HEAD` at the S0167 pack commit
  while Sprint 0167 changes were in the working tree. Rebuild and rerun the
  native Graph test from the current committed `HEAD` into fresh, previously
  absent `build\sprint0167-native-final` and
  `test-results\sprint0167-graph-native-current` paths. Record the exact
  revision and package identity; retain rather than overwrite the earlier
  outputs.
- Keep the related App/editor changes serial because they share integration
  files. Use one-worker focused tests and a distinct, previously absent
  Playwright output directory for each new run. Use title filters without a
  Windows file selector; the first diagram invocation with a backslash file
  selector was not discovered. Preserve all S112 and prior-sprint artifacts.
- At Sprint 0167 closeout, final integrated acceptance was still pending;
  the Lead Developer later waived that matrix and closed V0.28.1.
- **Sprint 0167 Builder closeout (2026-12-28):** all five focused UI rows
  passed, the native Graph UI/RPC round trip passed on current HEAD, desktop
  typecheck/unit/RPC/build checks passed, and root build/tests passed
  (876/0). The final integrated UI/theme/VS Code matrix was not run here.
  `builder-evidence.md` records exact commands, output folders, protected
  hashes, current package hash, and Graph operation timings. V0.28.1 remained
  open at that point; later closure does not claim a historical Graph cause.

### Sprint 0168: Current-Build Integrated Verification

The following records the original verification scope and its evidence. Its
open-gate language is superseded by the final Lead Developer disposition
below; the sprint and version are closed.

- Run the full root, desktop, and VS Code verification matrix, including the
  native WebView2/CDP-gated tests, with zero failures and zero skips.
- Record operation-level Graph evidence from a dedicated current-build
  desktop instance and preserve the exact build identity and revision.
- Append current issue dispositions without rewriting S160-S167 history.
- At the time of sprint execution, historical project/log/action evidence
  was unavailable; the incident cause remains unattributed. This is now an
  accepted residual, not an active gate.
- The Lead Developer closed Sprint 0168 and V0.28.1 by explicit acceptance
  on 2026-12-29, waiving the remaining matrix and historical reproduction
  conditions. Unrun checks are not claimed as passing.

#### Sprint 0168 Builder status at stop (historical, 2026-12-28)

The current stable Windows package build passed, but the exact package could
not be launched in the required isolated setup. Two launch attempts returned
the installer-incomplete message, including one after staging the matching
metadata and archive under `.installer`. The CDP endpoint and full verification
matrix remained unrun at Builder stop. The Lead Developer later waived the
remaining matrix conditions for closeout.

The Lead Developer later authorized root `bun run run:app` for exploration
only. It built and opened the current V0.27.0 dev app, but the profile was not
isolated and `127.0.0.1:9239` was not listening. No project or test suite was
opened; this does not satisfy Sprint 0168 acceptance.

After the Lead Developer relaunched it and opened `D:\Programming\ptdt`, the
Graph pane and Runtime drawer both displayed `RPC request timed out.` The
project explorer showed 16 folders and 38 files. The bundled RPC default is
1,000 ms and Graph calls use that default, which suggests a latency-budget
hypothesis but does not establish whether the delay is in graph computation
or transport. Two read-only handler-measurement commands failed before
execution due to PowerShell/Bun argument quoting; no project contents were
read. The Builder stopped under the two-attempt rule. This observation is
exploratory only, not the Sprint 0168 native test or evidence about the
historical executable.

On 2026-12-28 the Lead Developer explicitly authorized a bounded dev-app
repair beyond Sprint 0168's original no-code scope: pass a 15,000 ms
per-request budget only to `getProjectGraph`, preserve the global default and
other RPC budgets, and add a focused workflow-harness assertion. At that
time, the current dev timeout remained distinct from the historical incident;
the later closeout decision accepted the fixes without historical attribution.

The first rebuilt dev app rendered Graph but still showed a Runtime timeout.
Source tracing found preview-target invalidation also used the shared
one-second default and surfaced its failure in Runtime. With a fresh explicit
code gate, that cleanup request received the same targeted 15,000 ms budget.
The Lead Developer relaunched the default dev app; the project graph canvas
is visible and Runtime reports `SUCCESS`. Focused UI (2/0/0), desktop
typecheck, desktop unit/RPC tests (9/0, 116 expectations), and web build all
pass. The remaining stable-package/full-matrix and historical incident gates
were later waived by the final closeout decision.

#### Architect follow-up (2026-12-29)

A read-only inspection of the Sprint 0168 stable output found the Setup
bootstrap and its payload, but no verified direct application launch path
that avoids installation into the normal profile. The project's
`chromiumFlags` documentation applies to CEF; the Windows app uses the native
renderer, and no verified WebView2 CDP/isolated-user-data launch path was
found in the project configuration. This remains historical package
investigation, not an active V0.28.1 task.

The Lead Developer confirmed that the archived
`releases/0.27.0/windows-x64` stable Windows package is the affected
historical build. Its manifest records source commit
`e5bbf78d6622f040e200aae37c815f6a896103eb`; the installer SHA-256 matches
the manifest. The Lead Developer later waived the historical reproduction
and current full-matrix gates as conditions for closing this cycle.

### Historical Graph Incident and V0.28.1 Closeout

The Lead Developer's final disposition (2026-12-29) is to close V0.28.1 based
on personal verification that all fixes work as expected. The historical
Graph cause remains unattributed and the full integrated matrix was not run;
both were explicitly waived and are not active carry-forward items. This
development-cycle closure does not approve a release or distribution.

## Relevant Files and Surfaces

- Planning authority and residual history:
  [V0.28 master plan](plan-openamxV28MasterSprintPlan.md),
  [planning state](state.md), [decisions](decisions.md),
  [questions](questions.md), and
  [S160-S166 sprint records](sprints).
- Diagram runtime/status:
  [diagram-playback.pw.ts](../desktop-app/tests/ui/diagram-playback.pw.ts),
  [App.vue](../desktop-app/src/mainview/App.vue), and
  [RuntimePanel.vue](../desktop-app/src/mainview/components/RuntimePanel.vue).
- Help Center:
  [help-center.pw.ts](../desktop-app/tests/ui/help-center.pw.ts),
  [HelpCenterDialog.vue](../desktop-app/src/mainview/components/HelpCenterDialog.vue),
  and [help-content.json](../desktop-app/src/mainview/components/help-content.json).
- Chart rendering:
  [html-chart-security.pw.ts](../desktop-app/tests/ui/html-chart-security.pw.ts),
  [renderHtml.ts](../src/renderer/renderHtml.ts),
  [chartModel.ts](../src/renderer/chartModel.ts), and
  [renderer.test.ts](../tests/renderer.test.ts).
- Export:
  [shell-components.pw.ts](../desktop-app/tests/ui/shell-components.pw.ts),
  [App.vue](../desktop-app/src/mainview/App.vue),
  [ExportDialog.vue](../desktop-app/src/mainview/components/ExportDialog.vue),
  and [RuntimePanel.vue](../desktop-app/src/mainview/components/RuntimePanel.vue).
- Editor focus and signature help:
  [v13-language-editor.pw.ts](../desktop-app/tests/ui/v13-language-editor.pw.ts),
  [v27-native-api-editor.pw.ts](../desktop-app/tests/ui/v27-native-api-editor.pw.ts),
  [workflow mockRpc.ts](../desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts),
  [CodeEditor.vue](../desktop-app/src/mainview/CodeEditor.vue), and
  [App.vue](../desktop-app/src/mainview/App.vue).
- Graph RPC:
  [document-graph-view.pw.ts](../desktop-app/tests/ui/document-graph-view.pw.ts),
  [project-graph-native.pw.ts](../desktop-app/tests/ui/project-graph-native.pw.ts)
  (Sprint 167),
  [projectGraph.test.ts](../desktop-app/src/bun/projectGraph.test.ts),
  [ProjectGraphView.vue](../desktop-app/src/mainview/components/ProjectGraphView.vue),
  [rpc.ts](../desktop-app/src/shared/rpc.ts),
  [desktopService.ts](../desktop-app/src/bun/desktopService.ts), and
  [projectGraph.ts](../desktop-app/src/bun/projectGraph.ts).
- Test execution:
  [root package scripts](../package.json),
  [desktop package scripts](../desktop-app/package.json),
  [VS Code package scripts](../vscode-extension/package.json),
  [Playwright config](../desktop-app/playwright.config.ts), and the
  [workflow harness](../desktop-app/spikes/sprint042-workflow-harness/src/main.ts).

## Verification

Run each command from the named working directory. These scripts are present
in the current package manifests.

| Working directory | Command | Acceptance purpose |
| --- | --- | --- |
| Repository root | `bun run test` | Full core/unit test suite. |
| Repository root | `bun run build` | Core build/type validation for renderer/runtime changes. |
| `desktop-app` | `bun run typecheck` | Desktop Vue/TypeScript typecheck. |
| `desktop-app` | `bun run test` | Desktop unit tests and RPC contract check. |
| `desktop-app` | `bun run build:web` | Desktop web bundle/build validation. |
| `desktop-app` | `bun run test:ui` | Full desktop Playwright UI suite, with native CDP test enabled. |
| `desktop-app` | `bun run test:theme` | Desktop theme UI suite. |
| `vscode-extension` | `bun run test` | VS Code extension compile and integration tests. |
| Repository root | `git diff --check` | Whitespace validation for implementation and evidence changes. |

Focused tests should also be run from their owning package during repair sprints;
The full matrix above was the original integrated-acceptance target and was
waived by the Lead Developer for V0.28.1 closeout. Preserve actual run
results; do not treat an unavailable endpoint, skipped test, or unrun suite
as a pass.

Before UI runs, inventory the two known S112 test-written paths:

- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`

Record before/after state and hashes. If a test changes a protected or
pre-existing output, stop and report the delta; do not restore or clean it
without separate approval.

## Decisions and Assumptions

- **Confirmed:** V0.28.1 covers all seven recorded symptoms plus additional
  reproducible UI defects found during the scoped investigation/test sweep.
- **Superseded for V0.28.1 closeout:** The original target required all
  repository test scripts to pass with zero failures and zero skips. The
  Lead Developer explicitly waived the remaining matrix on 2026-12-29;
  unrun tests remain recorded as unrun.
- **Confirmed:** Tests are not weakened. An assertion may change only when
  independent evidence confirms the intended contract and equivalent or
  stronger coverage remains.
- **Confirmed:** This plan covers fixes and verification only; version
  metadata and release actions are separate.
- **Assumption:** “Additional defects” means defects demonstrated in the
  scoped investigations or required full test matrix, not a general
  open-ended audit of unrelated product areas.
- **Superseded closeout condition:** Historical Graph reproduction and
  attribution were waived by the Lead Developer for V0.28.1 on 2026-12-29.
- **Assumption:** No new feature or persistence/RPC contract is intended;
  change existing behavior only where evidence confirms a defect.

## Further Considerations

- The full native WebView2/CDP matrix was not run in Sprint 0168 and was
  explicitly waived for V0.28.1 closeout. Preserve that distinction in
  evidence; it is not a future-version prerequisite.
- Some current failures may be stale expectations rather than product defects;
  the Help topic inventory is one example requiring contract adjudication.
  Preserve that distinction in the issue ledger and never infer correctness
  from a green test alone.
- Historical Graph attribution is not a carry-forward requirement for this
  closed cycle; any new investigation requires a separate approved scope.
