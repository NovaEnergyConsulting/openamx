# Architect Briefing — Sprint 0170

## Where things stand

The desktop Project Explorer now supports selecting and managing files and folders together, including rename, move, copy, recoverable deletion, Reveal, and path copying. Automated checks passed, and the Lead Developer reported that the real Windows Explorer looked good at standard and narrow widths and that native Reveal and OS clipboard copying worked. Sprint 0171 is the next planned step for integrated desktop acceptance; no release is authorized.

## Executive summary

**Business outcome**: Users can manage project items as a group from the desktop Explorer while preserving project containment, AMX import safeguards, open-document reconciliation, and recoverable Trash.

**Current focus**: Plan Sprint 0171 integrated desktop acceptance and V0.29.0 closeout against the V0.29 master plan.

**What is proven**: Thirteen focused Explorer workflow tests and fourteen desktop unit/RPC tests pass. Typecheck, web build, and `git diff --check` pass. The Lead Developer reported successful Windows standard/narrow visual review, native Reveal, and absolute-path Copy Path to the OS clipboard.

**What is not live**: No packaging, release, distribution, certification, or cross-platform readiness is authorized or claimed.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Focused Explorer workflows | passed | Playwright reports 13 passing, 0 failing, including failure, cancel, path encoding, and no-partial-mutation cases. |
| Desktop typecheck, unit/RPC suite, and web build | passed | Typecheck/build exit 0; desktop suite reports 14 passing, 0 failing, 219 expectations, and the RPC contract script succeeds. |
| Real Windows Explorer and native actions | passed | Lead Developer reported both-width visual review, native Reveal, and OS clipboard Copy Path succeeded. |
| Release and other-platform readiness | attention | Not in scope or verified by Sprint 0170. |

## Current status

Sprint 0170 Builder implementation and the required Windows visual/native
checks are complete. The accepted Sprint 0169 service/RPC contract was
consumed without changes. `planning/STATUS.json` records `sprint-closed` for
Sprint 0170; this is not release or distribution approval.

## Since last sprint

Sprint 0169 established the accepted project-item filesystem/RPC contract.
Sprint 0170 integrated that contract into the desktop Explorer, added
multi-selection and item actions, updated current Explorer Help, and extended
the focused workflow harness. Sprint 0168/V0.28.1 remains closed with its
previously accepted residuals unchanged.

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

## Decisions

- Keep Sprint 0169's accepted service/RPC contract unchanged. Mutation paths
  are normalized to project-relative `/` paths; the project root is the empty
  destination string.
- For outbound-import confirmation, keep one in-app delete dialog open. If
  the service returns `DESKTOP_CONFIRMATION_REQUIRED`, show its exact warning
  in that dialog and require a second explicit confirmation before retry.
- The internal clipboard remains same-project and transient. Failed cut/paste
  preserves cut state; successful cut/paste clears it; project changes clear
  the clipboard.
- The desktop renderer's browser clipboard API worked in the direct Windows
  check; no native clipboard bridge was needed.

## Risks / watch-items

- Sprint 0169's accepted residual remains: forced commit-stage filesystem
  failure injection was not performed. Sprint 0170 did not change or retest
  that service behavior.
- Native and visual checks were reported only for Windows. Do not generalize
  them to other operating systems.
- The web build retains its non-fatal advisory for a minified chunk over
  500 kB.
- No packaging, release, distribution, or certification authority follows
  from this closeout.

## Open questions for the Architect

No Sprint 0170 product-behavior question remains open. The V0.29.0 master plan
places integrated desktop acceptance and development-cycle closeout in Sprint
0171; plan that work next and keep any defects visible rather than waiving
them silently.

## Validation / test status

**Tests:** 27 passing, 0 failing.

- Focused Explorer Playwright suite: 13 passing, 0 failing.
- Desktop Bun suite: 14 passing, 0 failing; 219 expectations across 3 files.
  The typed RPC/service/workflow contract script also passed.
- Desktop typecheck and `build:web` passed. The build's >500 kB chunk
  advisory was non-fatal.
- Root `git diff --check` passed.

## Evidence

The exact commands, working directories, outcomes, test counts, environment,
initial focused-test findings and repairs, and direct Windows visual/native
results are recorded in
[`builder-evidence.md`](sprints/0170-v0290-explorer-selection-clipboard-item-actions/builder-evidence.md).
The final focused Playwright output is in
`desktop-app/test-results/sprint0170-project-explorer-final`.

## Plan corrections

The pack did not specify when the accepted service would return the
outbound-import warning relative to the required delete confirmation. The
Lead Developer chose to keep one dialog open and request a second explicit
confirmation only if that warning is returned. No service contract or sprint
scope change was needed; the rest of the plan held.

## Recommended next Architect action

**Do**: Prepare Sprint 0171 integrated desktop acceptance and V0.29.0
development-cycle closeout, reading this briefing and Sprint 0170 evidence.

**Owner**: Architect and Lead Developer.

**Decision**: Sprint 0170 Builder work and the requested Windows checks are
complete. Proceed with planned Sprint 0171 work; no release or distribution
approval is implied.
