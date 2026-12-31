# Sprint 0171 Handoff Prompt: Integrated Desktop Acceptance and V0.29.0 Closeout

You are the Builder for Sprint 0171. This is an evidence-only integrated
acceptance and development-cycle closeout sprint. Do not implement features.

Read these files first:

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

## Task contract

- **objective**: Produce an evidence-backed integrated acceptance verdict and,
  only when the acceptance gate permits, close V0.29.0 development.
- **owns**: This sprint's `builder-evidence.md` and the Sprint 0171 closeout
  entries in `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`.
- **must_not**: Edit application source, tests, Playwright harness, Help,
  package scripts, accepted Sprint 0169/0170 artifacts, or the master plan;
  repair a defect within this sprint; overwrite existing test artifacts;
  silently waive a regression; claim untested platforms passed; or imply
  release, distribution, or certification approval.
- **acceptance**: All automated checks and direct Windows desktop checks in
  `acceptance.md` are recorded with exact evidence. The warning/re-confirmation
  flow remains in one dialog. Every failure, blocked check, unrun check, and
  residual is visible. Closeout is conditional on no known regression or an
  explicit Product Owner disposition for each remaining regression.
- **verification**: From `desktop-app`, run the exact commands below after
  confirming all named Playwright output directories are absent. From the
  repository root, run `git diff --check`. Separately launch `bun run dev`
  from `desktop-app` for the direct host checks.

```powershell
# Run from desktop-app
bun test src/bun/projectItemOperations.test.ts
bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0171-project-explorer
bun run typecheck
bun run test
bun run build:web
bun run test:ui --output test-results\sprint0171-ui-full
bun run test:theme --output test-results\sprint0171-theme
bun run dev

# Run from the repository root
git diff --check
```

Record actual results; do not report expected results as observed facts. If
any required evidence is unavailable or a regression is found, keep the
closeout open, document the limitation, and recommend follow-up after Sprint
0171 rather than expanding scope.
