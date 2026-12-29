# Sprint 0164 Issue Ledger

Sprint 0164 is diagnosis only. The S160-S163 results below remain historical;
this ledger adds S164 observations without changing those records. V0.28
remains closed.

| Symptom and prior evidence | S164 reproduction and direct observation | Contract assessment and classification | Owner, dependency, next action, and Product Owner decision |
| --- | --- | --- | --- |
| **Diagram playback runtime status.** S162: 4 passed, 1 failed, 1 skipped; exit 1. The last `.runtime-status` was expected to contain `AMXD011`; it showed `Preview reflects the current buffer.` S161 reported the same assertion observation; neither sprint established a cause. | Not run. `diagram-playback.pw.ts` has hard-coded writes to the protected S112 `artifacts/raw/production-browser-measurements-v2.json` and `artifacts/ui/standalone-diagram-frame-error.png`, as well as other prior-sprint artifact paths. Sprint 0164 prohibits modifying or restoring these outputs, so there is no safe command/output gate for this test as currently written. | `docs/language-spec-v0.13.md`, §7, says a frame evaluation failure clears that diagram and reports a source-located error. S162's observed UI status conflicts with that behavior, but S164 could not reproduce it and the prior test did not establish whether the issue is the preview bridge, the test harness, or another layer. **Unresolved; high confidence in the historical assertion observation, low confidence in cause.** | Lead Developer owns residual disposition; diagram preview/runtime boundary is not yet supported as a repair owner. Focused test: `desktop-app/tests/ui/diagram-playback.pw.ts`. Architect must resolve the hard-coded output conflict before another run; do not redirect or restore files in this sprint. Product decision on residual disposition remains with the Lead Developer. |
| **Help topic inventory.** S162: 1 passed, 1 failed; exit 1. The assertion expected 17 topic IDs and observed 18. | Ran `bun run test:ui --workers=1 tests/ui/help-center.pw.ts` from `desktop-app`; exit 1, 1 passed and 1 failed. The first test stopped at `help-center.pw.ts:52`: expected 17, received 18. The separate viewport-bounds test passed. | `help-content.json` currently contains 18 topics, including `language-v0.27`; the test's 17-item expected list does not include that topic. The Help Center renders the content catalog, but no approved topic-inventory contract was found to decide whether the catalog or the expected list is authoritative. **Unresolved; high confidence in the count mismatch, no supported cause classification.** | Help Center content/test boundary; focused test: `desktop-app/tests/ui/help-center.pw.ts`. Product Owner must confirm the intended stable topic inventory before test or content changes. No repair recommendation yet. |
| **Chart data table.** S162: 0 passed, 1 failed; exit 1. Expected more than 100 `.openamx-chart-data tbody tr` rows and observed 0; the browser reported 10 chart nodes and no errors. | Ran `bun run test:ui --workers=1 tests/ui/html-chart-security.pw.ts` from `desktop-app`; exit 1, 0 passed and 1 failed. The browser reported no errors, 10 chart nodes, and 10 canvases; the row-count assertion at line 71 observed 0. | This is a **test-contract mismatch**, not a demonstrated renderer defect. The V0.19 specification says omitted `showTable` resolves to false and false visibility omits chart table markup. The fixture used by this test (`tests/fixtures/examples/kitchen-sink.amx`, chart declarations in §12) omits `showTable`; the Help Center repeats the false-by-default rule. Thus zero rows match the written contract. **High confidence.** | Focused test boundary: `desktop-app/tests/ui/html-chart-security.pw.ts`; no source owner or product-behavior repair is indicated. Sprint 165 may align this assertion with the intended case: explicitly enable `showTable` if testing visible tables, or assert omission for the default. Preserve coverage for the chosen contract. No Product Owner decision on product behavior is required; the Architect should include any test correction in the next approved sprint. |
| **Export format.** S162: 0 passed, 1 failed; exit 1. Expected `Saved report.html`; observed `Saved report.pdf (256 bytes)`. | Ran `bun run test:ui --workers=1 tests/ui/shell-components.pw.ts` from `desktop-app`; exit 1, 0 passed and 1 failed. The assertion at line 54 observed `Saved report.pdf (256 bytes)`. The test opens Export and chooses a destination without selecting a format. | The current handler initializes the export dialog to PDF (`App.vue`, `openExportWorkflow`); the Help Center says HTML, PDF, DOCX, JSON, and CSV are supported but does not specify the default. The test's HTML expectation and the current PDF default conflict, but no authoritative default-format decision was found. **Unresolved contract gap; high confidence in the observed selection/result.** | Product Owner must decide the intended default format. Owner boundary: export dialog/default selection and `shell-components.pw.ts`. Do not alter the test or export behavior until the default is confirmed. |
| **V0.13 editor focus.** S162: 0 passed, 1 failed; exit 1. The source editor was inactive after focusing the outline toggle and pressing Tab. | Ran `bun run test:ui --workers=1 tests/ui/v13-language-editor.pw.ts` from `desktop-app`; exit 1, 0 passed and 1 failed. At line 122, the source editor was not focused after the outline-toggle/Tab sequence. | The test states the expected focus sequence, but no approved user-facing focus-order contract for this sequence was located. The observation alone does not establish whether the focus behavior or test expectation is wrong. **Unresolved; high confidence in the observed focus mismatch, low confidence in cause.** | Product Owner must confirm the keyboard-focus contract. Focused test: `desktop-app/tests/ui/v13-language-editor.pw.ts`; investigate the outline/editor integration only after the expected sequence is confirmed. |
| **V0.27 signature help.** S162: 0 passed, 1 failed; exit 1. `.editor-signature-help` was absent. | Ran `bun run test:ui --workers=1 tests/ui/v27-native-api-editor.pw.ts` from `desktop-app`; exit 1, 0 passed and 1 failed. At line 60, `.editor-signature-help` was not found after the test placed the cursor in the second argument of `an.add`. | The Help Center states that call signatures apply within executable AMX blocks, and the test uses such a block. `CodeEditor.vue` renders signature help only when its `signatureHelp` input is present. The failure proves that the expected UI was absent for this test action, but does not show whether cursor context, analysis output, or presentation caused it. **Unresolved cause; high confidence in observed absence.** | Editor/analysis integration is the candidate surface, not a confirmed repair owner. Focused test: `desktop-app/tests/ui/v27-native-api-editor.pw.ts`. Next diagnosis must capture whether analysis produced signature-help data for the exact cursor position. Product Owner retains residual disposition; no repair is scoped yet. |
| **Graph RPC timeout.** S162 and S163 could not reproduce the reported timeout; the timed-out operation remains unknown. S163 found no attributable fixture, relevant timestamped app/webview logs, or verified executable/build revision. | No native run in S164. No new incident-attributed fixture, logs, build identity/revision, or preceding action was supplied. A mock/service test would not establish native RPC behavior and was not run. | No timed-out operation or cause can be named. Keep distinct `getProjectGraph`, `getProjectGraphState`, rendering, and `setProjectGraphState` possibilities open until direct operation-level evidence exists. **Blocked; no causal confidence.** | Lead Developer must provide a sanitized minimal project, timestamped main-process and webview logs with operation/request identifiers, exact executable/build identity and source revision, and the action immediately preceding the timeout. Only then may the Architect define a separate exact command/output gate for at most one native reproduction. |

## Sprint 165 Candidate Boundary

Only the chart-data-table assertion has a supported S165 test-contract
correction boundary. The other six rows remain blocked or unresolved, and no
application or test implementation change is authorized by Sprint 0164.

## Current Dispositions After Sprint 0167

This addendum records later evidence without rewriting the S164 observations
above.

| Symptom | Current disposition |
| --- | --- |
| Diagram playback runtime status | Sprint 0167's isolated focused test passed 1/0/0. No current product defect was reproduced; this does not establish the cause of the earlier observation. |
| Help topic inventory | Sprint 0167 aligned the expected inventory to all 18 current topics; focused tests passed 2/0/0. |
| Chart data table | S165/S166 corrected the test contract/frame boundary; the focused test passed 1/0/0. No renderer change was made. |
| Export format | Sprint 0167 set HTML as the confirmed default; the focused UI test passed 1/0/0. |
| V0.13 editor focus | Sprint 0167 implemented the confirmed Tab-to-editor behavior; the focused UI test passed 1/0/0. |
| V0.27 signature help | Sprint 0167 supplied the existing signature-help response in the Vite test mock and dismissed autocomplete before cursor placement; the focused UI test passed 1/0/0. Native service code was unchanged. |
| Graph RPC timeout | Sprint 0167's native Graph test passed on current committed application revision `05324d988e3ae6398240ad27fd1fa87f44652f7d`. The historical timeout remains unattributed. The Lead Developer later waived historical reproduction and attribution as a V0.28.1 closeout condition on 2026-12-29. **Accepted residual; non-blocking for this closed cycle.** |

## Sprint 0168 Current Disposition (2026-12-28)

The current stable package was built, but its exact app launcher did not start
after two attempts; the second followed staging the matching installer
metadata/archive under `.installer`. The CDP endpoint was unavailable, so no
current-build Graph operation or integrated test suite ran. This is not
evidence about the historical timeout. Preserve the S164/S167 observations
above; the Lead Developer later waived these gaps for V0.28.1 closeout.

The later exploratory `run:app` dev launch opened the current app at V0.27.0,
but did not provide the required isolated profile or CDP endpoint. No Graph
operation ran; the historical disposition remains unchanged.

After the Lead Developer relaunched the dev app and opened
`D:\Programming\ptdt`, the Graph pane and Runtime drawer both displayed
`RPC request timed out.` The project explorer showed 16 folders and 38 files.
The generated Electrobun RPC client has a 1,000 ms default request timeout;
`ProjectGraphView` calls `getProjectGraph` without an override, and the
desktop handler enumerates the project and builds the graph. This makes
handler latency a plausible lead, not a demonstrated cause: the two
read-only timing invocations failed during PowerShell/Bun command parsing
before execution, and no project contents were read. This is current dev-app
evidence only; it neither attributes nor reproduces the historical incident.

After the separately authorized current-dev repair, the Lead Developer
reopened the default dev build on the same project. The Graph canvas loaded,
and the Runtime drawer reported `SUCCESS` with no timeout text. The fix gives
``getProjectGraph` and `invalidatePreviewTargets` targeted 15,000 ms request
budgets while preserving the 1,000 ms global default. This is a verified
current-dev outcome only; the historical incident remains unattributed and
was accepted as a non-blocking residual at V0.28.1 closeout.
