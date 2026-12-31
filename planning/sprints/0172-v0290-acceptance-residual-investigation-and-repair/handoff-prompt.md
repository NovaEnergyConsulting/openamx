# Sprint 0172 Handoff Prompt: V0.29.0 Acceptance Residual Investigation and Repair

You are the Builder for Sprint 0172. Investigate and repair only supported
causes of the Sprint 0171 acceptance residuals. Do not begin implementation
until the separate Builder code gate below is satisfied.

Read first:

- `planning/plan-openamxV29MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/builder-evidence.md`
- `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/acceptance.md`
- `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/builder-evidence.md`
- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/requirements.md`
- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/blueprint.md`
- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/acceptance.md`
- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md`
- `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/requirements.md`
- `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/blueprint.md`
- `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/acceptance.md`

## Task Contract

- **objective**: Deliver an evidence-backed investigation and narrowly
  approved repair of Sprint 0171's UI failures and nested Reveal failure, plus
  the remaining direct Windows acceptance evidence.
- **owns**: This sprint's `builder-evidence.md` and Sprint 0172 entries in
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
  `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. After the
  separate code gate, only the relevant files from this bounded candidate
  list may be changed:
  `desktop-app/src/bun/desktopService.ts`;
  `desktop-app/src/mainview/App.vue`;
  `desktop-app/src/mainview/components/CommandPalette.vue`;
  `desktop-app/src/mainview/components/HelpCenterDialog.vue`;
  `desktop-app/src/mainview/components/ProjectExplorer.vue`;
  `desktop-app/src/mainview/components/help-content.json`;
  `desktop-app/tests/rpc-contract-check.ts`;
  `desktop-app/tests/ui/command-palette.pw.ts`;
  `desktop-app/tests/ui/diagram-playback.pw.ts`;
  `desktop-app/tests/ui/help-center.pw.ts`;
  `desktop-app/tests/ui/initial-active-document.pw.ts`;
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`;
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`.
- **must_not**: Edit source or tests before explicit approval of a concrete
  file-by-file plan. Do not weaken/remove assertions, silently skip failures,
  substitute Vite/mock results for native evidence, change accepted Sprint
  0169/0170 behavior, edit historical sprint evidence or the V0.29.0 master
  plan, fix unrelated causes, or claim release/distribution/certification.
  If the supported repair requires another file or product decision, stop
  and request an amended approval/replan.
- **acceptance**: Follow `acceptance.md`. Each of the five full-UI failure
  records and the nested Reveal result has an explicit evidence-backed
  disposition; approved in-scope defects have focused regression coverage;
  direct Windows results and blocked checks are honest and traceable.
  V0.29.0 remains open unless its acceptance gate is actually met.
- **verification**: From `desktop-app`, confirm all named
  `test-results\\sprint0172-*` directories are absent, then run the exact
  focused and final commands in `blueprint.md`. The native Graph command is
  valid only with a verified current native host/build and both
  `OPENAMX_NATIVE_CDP_URL` and `OPENAMX_ELECTROBUN_BUILD_FOLDER`. Run `bun run
  dev` for direct Windows checks and `git diff --check` from the repository
  root. Record actual results, never expected results.

## Mandatory Builder Code Gate

First reproduce and diagnose without editing source or tests. Then post:

1. The issue-by-issue reproduction and causal evidence.
2. The exact files proposed for change and why each is necessary.
3. Scope guards and observable acceptance criteria.
4. The focused and final verification commands.

Wait for the Lead Developer's explicit approval of that concrete plan before
making any source or test change. Approval of this handoff or Architect pack
is not code-gate approval.
