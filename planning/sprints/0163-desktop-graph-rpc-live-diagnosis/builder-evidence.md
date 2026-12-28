# Sprint 0163 Builder Evidence: Desktop Graph RPC Live Diagnosis

## Outcome

Sprint 0163 is closed as a read-only diagnosis with the live Graph timeout
blocked. The bounded workspace inventory found local build artifacts and a
development runtime log, but none can be attributed to the reported incident;
no sanitized incident fixture, relevant app/webview logs, or verified target
build revision was identified. The log contains no Graph/RPC/timeout markers.
No executable or installer was launched, no tests were rerun, and no local
artifact was modified.

The Graph request that timed out remains unknown. The six UI residual outcomes
and their unresolved Lead Developer disposition remain unchanged from S162.
V0.28 remains closed; this evidence does not authorize implementation,
release, or platform-readiness claims.

## Starting Identity and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-V0.28`
- Revision: `929bc055f24c2acfc32c73e5d76be193e2fcba27`
- Initial `git status --short --untracked-files=all`: no output; worktree clean.
- OS: Microsoft Windows 11 Home, version `10.0.26300`, build `26300`.
- PowerShell: `5.1.26100.10248`; Bun: `1.4.5`; Node: `v24.13.1`.
- `desktop-app/package.json` version: `0.27.0`. This is the current source
  package version, not proof of the executable used for the incident.
- `planning/ROADMAP.md` is absent, so there was no roadmap row to update.

## Bounded Local Artifact Inventory

The inventory used project-relative identifiers and metadata only. It
excluded dependency, Git, test-output, and cache trees. Candidate binaries
were not opened as applications, installers, or archives. All listed local
build artifacts are ignored by Git (`!!`) and were left untouched.

| Candidate | Metadata and hash | Relevance / disposition |
| --- | --- | --- |
| `desktop-app/build/dev-win-x64/OpenAMXDesktop-dev/bin/app.log` | 2,015 bytes; modified `2026-12-27T23:27:13.7781463Z`; SHA-256 `2D7BC9BF9D87E944B5046835EC62A5E393B2B15DE7E309CE702DB9299FE53E94`; ignored, not tracked. | Potential local runtime log. Ten lines; marker scan found zero occurrences of `getProjectGraph`, `getProjectGraphState`, `setProjectGraphState`, `RPC request timed out`, `timed out`, or `graph`. It is not attributable to the reported timeout. Raw log content was not copied into this record. |
| `desktop-app/build/dev-win-x64/OpenAMXDesktop-dev/Resources/version.json` | SHA-256 `F26D7E061762F19F3B74A13D7EDFA202EF1E418D61474F7FEA95549DBAD62C82`; ignored, not tracked. Fields identify version `0.27.0`, channel `dev`, hash `dev`, and identifier `dev.openamx.desktop`; no repository revision is present. | Candidate development payload identity only. It does not establish that this payload produced the reported screenshot or timeout. |
| `desktop-app/build/dev-win-x64/OpenAMXDesktop-dev/bin/launcher.exe` | 629,760 bytes; modified `2026-12-27T23:27:08.8900636Z`; SHA-256 `E526ED5BC6A5791E5E0E32FC95C66BAD99E7075A334F68E7B60FF065EAD0B60E`; PE file and product versions empty; ignored, not tracked. | Candidate launcher, not executed. No version/revision metadata ties it to the incident. Its bundled `bun.exe` reports version `1.4.4`; that is not a source revision. |
| `desktop-app/build/stable-win-x64/OpenAMX Desktop-Setup.exe` | 2,251,264 bytes; modified `2026-12-06T00:41:10.8291349Z`; SHA-256 `AC3DAC90915A645BBAFBB3CB10605B6DD55C6C4CF81F9B3FE3404B440B26A601`; PE file and product versions empty; ignored, not tracked. | Candidate installer, not executed. Its stable metadata identifies hash `bi9aqzmp0kst`, but does not provide a repository revision or prove incident provenance. |
| `desktop-app/artifacts/win-x64-OpenAMXDesktop-Setup.zip` | 60,519,978 bytes; modified `2026-12-06T00:41:13.8335305Z`; SHA-256 `BD048F20E3442825357A6ACF308CF2D3508A008CFA04D3CCF1752AF80E3B916F`; ignored, not tracked. | Candidate setup archive. Not extracted or run; no incident association or source revision established. |
| `desktop-app/artifacts/stable-win-x64-OpenAMXDesktop.tar.zst` | 59,633,301 bytes; modified `2026-12-06T00:41:13.6083167Z`; SHA-256 `764EBA5EAFE1DCFE82EE72B2150A1E41312654A4B3A89A9A7F7016B83AC455CE`; ignored, not tracked. | Candidate stable package archive. Not extracted or run; its date and stable metadata do not establish that it was used for the incident. |

A bounded filename and project-manifest scan found no incident-labeled
sanitized fixture or screenshot. The only `.openamx/project.json` candidates
were the repository's standard `examples` project, an older isolated Sprint
143 test run, and a historical `0.21.1` release-staging project; none is
identified as the incident fixture. The standard documentation screenshot
and graph illustration are not incident evidence. No unrelated project
contents were opened.

## Build Provenance and Reproduction Gate

The development payload reports version `0.27.0`, channel `dev`, and hash
`dev`; its launcher has no Windows version fields, and no repository revision
is embedded in the inspected version metadata. The available stable installer
is dated December 6, 2026, has no Windows version fields, and its metadata
contains only stable channel/hash identity. Neither candidate can be matched
to the screenshot's `V0.27.0` title or the reported timeout. The current
package version is not target-build provenance.

The app log is not attributable to the incident and contains no Graph,
RPC-operation, or timeout marker. No project fixture was identified as safe
and incident-related. Therefore no exact target/fixture/command combination
could be presented for the separate command/output gate. No live run was
authorized or attempted. The precise blocker is the absence of an attributable
sanitized fixture, relevant timestamped app/webview logs, and verified
executable/build identity plus repository revision.

The smallest evidence needed to proceed is:

- A sanitized minimal project that opens Graph view, with private project
  data and paths removed.
- Main-process and webview logs spanning project open, Graph-view entry, and
  the timeout, with timestamps and any RPC operation/request identifiers.
- The exact executable/build identity and repository revision used for the
  report, plus the action immediately preceding the timeout.

## Read-Only Graph Trace

`ProjectGraphView.vue` first requests `getProjectGraph()`. A failure is shown
as a graph-load error. Only after success does it request
`getProjectGraphState()`, whose failure has a separate saved-state message.
The view then constructs Vue Flow nodes and edges; rendering errors are
captured separately. Node movement or viewport changes schedule
`setProjectGraphState()` after a 250 ms debounce, with separate save-error
handling.

The typed RPC contract is in `desktop-app/src/shared/rpc.ts`; Electrobun
registers the service request handlers in `desktop-app/src/bun/index.ts`.
`getProjectGraph()` in `desktop-app/src/bun/desktopService.ts` enumerates
project files and calls `buildProjectGraph()` in
`desktop-app/src/bun/projectGraph.ts`; saved-state loading reads project
configuration, and saving updates it against a revision. This source trace
distinguishes the operations but does not show which one timed out. Neither
the local log nor other inspected local evidence provides operation-level
runtime proof.

The S162 mock UI harness result (9/9) and direct service test result (8/8)
remain historical only. They are not native desktop webview-to-Bun RPC
evidence and were not rerun.

## Seven-Row Evidence Matrix

| Case | S162 outcome preserved | Cause / confidence | Disposition owner |
| --- | --- | --- | --- |
| Graph RPC timeout | Live reproduction blocked; the timed-out operation remains unknown. | Static source distinguishes graph loading, saved-state loading, rendering, and saving. No incident fixture, relevant runtime logs, or verified target build. No cause attributed; confidence blocked/low. | Lead Developer; obtain the listed evidence before assigning a correction boundary. |
| Diagram playback | Rechecked in S162: 4 passed, 1 failed, 1 skipped; exit 1. Expected `AMXD011` in the last `.runtime-status`; observed `Preview reflects the current buffer.` | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |
| Help topic inventory | Rechecked in S162: 1 passed, 1 failed; exit 1. Expected 17 topic IDs, observed 18. | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |
| Chart data table | Rechecked in S162: 0 passed, 1 failed; exit 1. Expected more than 100 rows, observed 0; browser reported 10 chart nodes and no errors. | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |
| Export format | Rechecked in S162: 0 passed, 1 failed; exit 1. Expected `Saved report.html`, observed `Saved report.pdf (256 bytes)`. | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |
| V0.13 editor focus | Rechecked in S162: 0 passed, 1 failed; exit 1. Source editor was inactive after the outline-focus/Tab sequence. | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |
| V0.27 signature help | Rechecked in S162: 0 passed, 1 failed; exit 1. `.editor-signature-help` was absent. | Matches S161 observation; no root cause established. | Lead Developer; disposition pending. |

No residual test was rerun, no cause was assigned, and no individual
disposition was selected by the Builder.

## Exact Validation and Test Status

No tests, UI commands, installers, or desktop executables were run in S163.
No application, source, test, dependency, generated, release, prior-sprint,
or local incident artifact was changed.

Final repository verification from the repository root:

- `git rev-parse HEAD` -> exit 0; `929bc055f24c2acfc32c73e5d76be193e2fcba27`.
- `git status --short --untracked-files=all` -> exit 0; only the five
  authorized planning-record edits and this new evidence file are present;
  no local incident artifact or application/source/test file is modified.
- `git diff --check` -> exit 0; no output.

## Changed Files

- Added `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/builder-evidence.md`.
- Updated only the S163 entries in `planning/state.md`,
  `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`,
  and `planning/ARCHITECT_BRIEFING.md`.

No commits were created. The local ignored artifacts remain in place and
unstaged.

## Plan Corrections

None — the plan held. The bounded inventory found candidates but did not
establish incident provenance, fixture safety, or target-build identity; the
handoff correctly required stopping before a live run.

## Recommended Next Gate

The Architect/Lead Developer should obtain the sanitized fixture, timestamped
app/webview logs, and exact executable/build revision. Reopen live diagnosis
only after those inputs are attributable and a separate exact
command/output authorization is granted. Preserve the six residuals for
individual Lead Developer disposition; do not infer or implement fixes from
their recorded assertions.
