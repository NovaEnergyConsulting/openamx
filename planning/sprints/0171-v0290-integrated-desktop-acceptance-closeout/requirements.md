# Sprint 0171 Requirements: Integrated Desktop Acceptance and V0.29.0 Closeout

## Document Status and Gates

Prepared on 2026-12-31 from the V0.29.0 master sprint plan and the accepted
Sprint 0169 and completed Sprint 0170 records. Both prerequisites are complete:
Sprint 0169's filesystem/RPC contract is accepted, and Sprint 0170's Explorer
integration and Windows checks are recorded as complete.

This is an integrated verification and development-cycle closeout sprint, not
an implementation sprint. Do not edit application, test, harness, or Help
files. If acceptance discovers a defect or requires code/test changes, record
it and assign follow-up work after Sprint 0171 rather than expanding this
sprint.

## Objective

Produce an evidence-backed integrated acceptance verdict for the V0.29.0
Project Explorer work and close the development cycle only if all known
regressions are repaired or explicitly dispositioned by the Product Owner.
This does not authorize a release or distribution.

## Inputs

- Product and scope authority: `planning/plan-openamxV29MasterSprintPlan.md`,
  especially Sprint 0171 and its Verification section.
- Accepted service behavior:
  `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`
  and its `builder-evidence.md`.
- Implemented Explorer behavior and latest evidence:
  `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/acceptance.md`
  and `builder-evidence.md`.
- Current handoff snapshot: `planning/ARCHITECT_BRIEFING.md`.
- Current status and decisions: `planning/state.md`,
  `planning/decisions.md`, `planning/questions.md`, and
  `planning/STATUS.json`.
- Current desktop commands and test targets: `desktop-app/package.json`,
  `desktop-app/playwright.config.ts`, and
  `desktop-app/playwright.theme.config.ts`.

## Starting Point and Readiness

- Sprint 0170 recorded 13 passing focused Explorer workflow tests and 14
  passing desktop tests, with typecheck, web build, and diff check passing.
- The Lead Developer reported standard/narrow Windows Explorer review, native
  Reveal, and OS clipboard Copy Path as passing. These are Windows-only
  observations and are not substitutes for Sprint 0171's integrated evidence.
- Sprint 0169's accepted residual remains: forced commit-stage filesystem
  failure injection was not performed. Sprint 0171 must not claim that it was
  tested or reopen unrelated Sprint 0168/V0.28.1 residuals.
- The web build's minified-chunk-over-500-kB advisory was non-fatal in Sprint
  0170; report its actual status if it recurs.
- Release, distribution, packaging, and other-platform readiness remain
  unverified and unauthorized.

## Plan Correction Applied

Sprint 0170's Builder reported that the pack had not specified how an
outbound-import warning relates to the required delete confirmation. The
Lead Developer resolved this without changing the service contract: keep the
same in-app dialog open, show the service's exact warning when
`DESKTOP_CONFIRMATION_REQUIRED` is returned, and require a second explicit
confirmation before retrying. Sprint 0171 must verify and record this
interaction as part of integrated acceptance; this makes the correction
visible without expanding the implementation scope.

## In Scope

- Run the focused project-item service regression and the focused Explorer
  Playwright workflow, followed by the desktop verification commands in the
  blueprint.
- Directly review the real desktop Explorer at standard and narrow supported
  workbench widths. Cover keyboard selection, context menus, rename,
  drag/drop, delete confirmation, restored folder contents, and the
  outbound-import warning/re-confirmation flow.
- Smoke-test native Reveal and OS clipboard Copy Path in the desktop host.
  Keep direct native-host observations separate from mock-backed Playwright
  results, and identify the tested operating system.
- Record the revision, environment, exact commands, outcomes and test counts,
  direct visual/native observations, and every blocked, unrun, or failing
  check in `builder-evidence.md`.
- Close V0.29.0 development only if no known regression remains, or the
  Product Owner has explicitly dispositioned each one. If a regression is
  found, record evidence and recommend a follow-up sprint after 0171; do not
  waive it silently.
- Update the Sprint 0171 closeout entries in planning state, decisions,
  questions, status, and the Architect briefing to reflect only the evidence
  actually obtained.

## Out of Scope

- Changes to application source, tests, Playwright harness, Help content, the
  accepted Sprint 0169 service/RPC contract, or package scripts.
- Repairing defects discovered during this acceptance sprint. Record each
  defect and route it to a later sprint for planning and authorization.
- Reopening the accepted Sprint 0169 commit-failure-injection residual or
  unrelated Sprint 0168/V0.28.1 residuals.
- Packaging, publication, deployment, distribution, certification, or
  release-readiness claims.
- Claims about platforms not directly tested.

## Constraints

- Use a disposable or otherwise explicitly safe project for operations that
  move, rename, trash, or restore files; do not risk user project data.
- Do not infer acceptance from a build alone. Record actual results and
  distinguish a failed, blocked, and unrun check.
- Use unique, absent Playwright output directories. Never overwrite prior
  test output; if a chosen output directory already exists, choose another
  unique name and record the exact command used.
- Keep the outbound-import warning in the existing single dialog. Do not
  introduce a second dialog or change confirmation semantics.
- A successful Sprint 0171 closeout is development-cycle acceptance only and
  does not grant release or distribution approval.
