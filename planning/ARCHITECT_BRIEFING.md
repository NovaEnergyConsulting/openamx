# Architect Briefing — Sprint 0171

## Where things stand

V0.29.0 is not ready to close: the full UI run has five failures and one test
was skipped, and a direct Windows check found that Reveal fails for a nested
file. Several other real-host checks remain unverified, so Sprint 0171 stays
open while the findings are dispositioned. Nothing here authorizes a release
or distribution.

## Executive summary

**Business outcome**: The desktop Explorer's project-item workflows have been
checked against the accepted service contract; integrated acceptance has not
yet passed.

**Current focus**: Disposition the full UI failures and nested-item Reveal
regression, then complete the blocked direct-host evidence.

**What is proven**: Focused service and Explorer tests, the desktop Bun suite,
typecheck, web build, and theme suite pass. On Windows, folder rename,
drag/move, Trash/restore, root-file Reveal, and OS clipboard Copy Path worked.

**What is not live**: Sprint 0171 acceptance and V0.29.0 closeout are open.
No packaging, release, distribution, certification, or cross-platform
readiness is authorized or claimed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Focused service and Explorer tests | passed | 5 service tests and 13 focused Explorer workflows passed. |
| Desktop Bun tests, typecheck, build, and theme suite | passed | 14 Bun tests / 219 expectations; typecheck and web build passed; 6 theme tests passed. |
| Full UI suite | attention | 89 passed, 5 failed, 1 skipped. Four UI tests failed; the native Graph test lacked `OPENAMX_NATIVE_CDP_URL`. |
| Direct Windows host acceptance | attention | Root Reveal and OS clipboard Copy Path passed; nested Reveal failed. Narrow-width, keyboard-selection, and native warning-flow checks remain unverified. |

## Current status

Sprint 0171's automated checks and partial direct Windows checks are recorded,
but acceptance is incomplete. `planning/STATUS.json` remains at
`phase: building`, `sprint: 171`; no source or test files were changed.
V0.29.0 development is not closed.

## Since last sprint

Sprint 0169 established the accepted project-item filesystem/RPC contract;
Sprint 0170 integrated it into the Explorer. Sprint 0171 ran the integrated
automated checks and a Windows host review. The direct review exposed a
nested-item Reveal failure, while the full UI suite reported five failures.

## Architecture / file map

- `desktop-app/src/mainview/components/ProjectExplorer.vue`: accessible
  selection, inline rename, drag/drop, internal clipboard actions, delete
  confirmation, Reveal, and Copy Path.
- `desktop-app/src/mainview/App.vue`: typed project-item RPC orchestration,
  canonical paths, clipboard lifecycle, workbench reconciliation, and
  status/error reporting.
- `desktop-app/src/mainview/app.css`: Explorer selection, rename, and
  confirmation presentation.
- `desktop-app/src/mainview/components/help-content.json`: current Explorer
  Help Center topic.
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts` and
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`: focused
  interaction regressions and the batch-operation mock.
- `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/builder-evidence.md`:
  approval gates, exact validation evidence, visual/native results, and
  residuals.
- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md`:
  current automated results, direct Windows observations, blocked checks, and
  the open acceptance verdict.

## Decisions

- Keep Sprint 0169's accepted service/RPC contract and Sprint 0170's behavior
  unchanged during this verification sprint.
- Do not close Sprint 0171 or V0.29.0 while the full UI failures and direct
  nested Reveal failure lack explicit Product Owner disposition.
- Do not repair application or test code in this verification-only sprint;
  record follow-up for after Sprint 0171.
- The Windows OS clipboard Copy Path check passed. Root Reveal passed, but
  nested-item Reveal did not.

## Risks / watch-items

- The full UI suite has four UI assertion/timeout failures and a native Graph
  case blocked by missing `OPENAMX_NATIVE_CDP_URL`; details are in the
  evidence record.
- Windows Reveal failed for the listed nested file with “Project item is no
  longer listed,” although root-file Reveal succeeded.
- Real-host narrow-width review, keyboard selection, and the
  outbound-import warning flow remain unverified. Native observations apply
  only to Windows.
- The accepted Sprint 0169 commit-stage failure-injection residual remains
  untested. The web build still emits a non-fatal >500-kB chunk advisory.
- No release, packaging, distribution, or certification authority follows.

## Open questions for the Architect

The Lead Developer/Architect must disposition the full UI failures and the
nested Reveal regression, and decide the follow-up work after Sprint 0171.
The remaining real-host checks must be completed before a future closeout
decision. Do not waive findings silently.

## Validation / test status

**Tests:** 103 passing, 5 failing; 1 skipped.

- Focused service: 5 passing; focused Explorer Playwright: 13 passing.
- Desktop Bun suite: 14 passing, 0 failing; 219 expectations across 3 files.
  The typed RPC/service/workflow contract script passed.
- Typecheck and web build passed. The build's >500-kB chunk advisory was
  non-fatal. The theme suite passed 6 tests.
- Full UI suite: 89 passing, 5 failing, 1 skipped; exit 1.
- Direct host checks were partial; see the detailed Windows observations
  below and in the Builder evidence.

## Evidence

Exact commands, working directories, exit statuses, test counts, environment,
the five full-UI failures, and direct Windows observations are recorded in
[`builder-evidence.md`](sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md).
Playwright outputs are in the unique `desktop-app/test-results` folders named
`sprint0171-project-explorer`, `sprint0171-ui-full`, and `sprint0171-theme`.

## Plan corrections

None — the plan held. The required direct-host warning, narrow-width, and
keyboard checks remain unverified because the available editor automation
could not create an import fixture and the attempted resize did not change
the workbench width; no product behavior or sprint scope was changed.

## Recommended next Architect action

**Do**: Disposition the full UI failures and nested-item Reveal regression,
plan repair follow-up after Sprint 0171, and complete the unverified direct
host checks before deciding whether the development cycle can close.

**Owner**: Architect and Lead Developer.

**Decision**: Sprint 0171 and V0.29.0 remain open. Do not imply release,
distribution, or certification approval.
