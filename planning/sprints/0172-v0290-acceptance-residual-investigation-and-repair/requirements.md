# Sprint 0172 Requirements: V0.29.0 Acceptance Residual Investigation and Repair

## Goal

Investigate every Sprint 0171 full-UI failure, repair only causes supported by
reproduction and the accepted product contract, correct the nested-item Reveal
failure if confirmed, and complete the remaining direct Windows acceptance
checks. Produce an evidence-backed disposition for every residual. V0.29.0
development closeout remains conditional on the acceptance evidence; this
sprint does not authorize release or distribution.

## Inputs

- Current product scope and sprint sequence:
  `planning/plan-openamxV29MasterSprintPlan.md`
- Sprint 0171 failure and host evidence:
  `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md`
- Current briefing and status: `planning/ARCHITECT_BRIEFING.md`,
  `planning/STATUS.json`
- Accepted service/RPC behavior:
  `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`
- Completed Explorer behavior and acceptance:
  `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/acceptance.md`
  and `builder-evidence.md`
- Sprint 0171 requirements, blueprint, and acceptance:
  `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/`
- Current ledgers: `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`

## Residuals to Investigate

1. `tests/ui/command-palette.pw.ts`: command navigation did not select the
   expected “Move or rename active file” command after ArrowDown.
2. `tests/ui/diagram-playback.pw.ts`: the active token-bound diagnostic test
   expected `AMXD011` in the runtime status but observed
   “Preview reflects the current buffer.”
3. `tests/ui/help-center.pw.ts`: the Project Explorer topic did not appear for
   the test's expected search terms.
4. `tests/ui/initial-active-document.pw.ts`: the create/duplicate/move test
   timed out waiting for “Rename / Move active file.”
5. `tests/ui/project-graph-native.pw.ts`: the native Graph test failed to
   start because `OPENAMX_NATIVE_CDP_URL` was absent. Its documented native
   build-folder prerequisite must also be checked; do not substitute a mock
   or Vite run for native evidence.
6. Direct Windows Reveal of the listed nested item
   `acceptance-folder\source.amx` failed with “Project item is no longer
   listed,” although root-file Reveal succeeded.
7. Real-host narrow-width review, keyboard selection, and the outbound-import
   warning/re-confirmation flow remain unverified.

The recorded full UI result was 89 passing, 5 failing, and 1 skipped. Preserve
the identity and disposition of every failure and skip; do not treat the
missing Graph environment as a passing test.

## In Scope

- Record the current revision, worktree state, desktop build identity, and
  relevant runtime versions before reproducing failures.
- Reproduce the four UI assertion/timeout failures individually and
  serially. Compare each result with current user-visible behavior and the
  applicable accepted contract; classify the cause as a demonstrated product
  defect, stale test expectation, harness/environment issue, or unresolved.
- Check native Graph test prerequisites and identify a valid, current native
  test target before attempting it. If the endpoint/build is unavailable,
  preserve the result as blocked.
- Trace nested Reveal through the Explorer request, RPC/service path, listed
  item comparison, and native host operation. Test root and nested paths on
  Windows and preserve project containment and symlink protections.
- After the cause and ownership of a defect are supported by evidence, propose
  a concrete file-by-file code plan and wait for the Lead Developer's separate
  Builder code-gate approval before changing source or tests.
- Repair confirmed defects within the listed V0.29.0 acceptance scope and add
  focused regression coverage. Correct a test only when its expectation is
  demonstrably inconsistent with the accepted behavior; never weaken it to
  make the run green.
- Complete the available direct Windows checks using a disposable project:
  supported narrow width, keyboard selection, and the same-dialog
  outbound-import warning followed by explicit re-confirmation.
- Rerun focused regressions and desktop verification. Record all exact
  commands, output directories, test counts, failures, skips, host identity,
  observations, and any blocked evidence in this sprint's `builder-evidence.md`.
- Update Sprint 0172's entries in planning state, decisions, questions,
  status, and the Architect briefing. Recommend V0.29.0 closeout only if its
  acceptance gate is met or each remaining regression has explicit Product
  Owner disposition.

## Out of Scope

- Unrelated workbench, diagram, Help, or command-palette redesign or cleanup.
  If a failure is proven unrelated to V0.29.0 and cannot be fixed within the
  accepted behavior, record it and request a separate Product Owner
  disposition rather than broadening this sprint.
- Changing the accepted Sprint 0169 service/RPC contract or redefining Sprint
  0170 behavior.
- Removing, skipping, weakening, or disguising any assertion or failure;
  changing the native Graph test to use a mock/Vite harness; or claiming
  blocked evidence passed.
- Reopening the Sprint 0169 commit-failure-injection residual or unrelated
  Sprint 0168/V0.28.1 residuals.
- Packaging, publication, deployment, distribution, certification, or
  release-readiness claims.

## Constraints

- Preserve Sprint 0171 test outputs and evidence. Use new, absent
  `desktop-app/test-results/sprint0172-*` output directories.
- Run focused UI tests one at a time with one worker before the full UI suite.
- Do not run the native Graph test against an unverified or stale build. Its
  required `OPENAMX_NATIVE_CDP_URL` and
  `OPENAMX_ELECTROBUN_BUILD_FOLDER` must identify the approved current test
  host/build; redact endpoint details from tracked evidence as appropriate.
- Use a disposable project for rename, move, Trash, restore, or import-warning
  checks. Do not use or expose user project data.
- Source and test edits require a separate, explicit approval of the
  Builder's concrete file-by-file plan. Approval to prepare this pack is not
  code-gate approval.
- Distinguish Sprint 0172 completion from V0.29.0 closeout. Any unverified,
  blocked, or undispositioned acceptance item keeps V0.29.0 open.
