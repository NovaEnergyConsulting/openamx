# Sprint 0160 Handoff Prompt: V0.28 Project Explorer and Splitter UX

You are the Builder for OpenAMX Sprint 0160. Implement the V0.28 Project
Explorer tree/toolbar and fix the verified workbench splitter freeze when
the Explorer is minimized. Preserve current project workflows and stop at
the defined stage gates.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`
- `planning/ARCHITECT_BRIEFING.md`, including its current Executive
  summary, Readiness signals, Plan corrections, and Do/Owner/Decision lines
- `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- `planning/plan-openamxV28MasterSprintPlan.md` and all four S160 sprint
  documents
- `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/App.vue`, and `desktop-app/src/mainview/app.css`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`,
  `desktop-app/tests/ui/resizable-runtime.pw.ts`,
  `desktop-app/playwright.config.ts`, and the existing real-App harness

## Task Contract

- **objective**: Deliver the V0.28 hierarchical Project Explorer and compact
  toolbar, and restore reliable editor/context-preview splitter operation
  while the Explorer is minimized, preserving existing workbench workflows.
- **owns**: Stage 1, after its separate code gate:
  `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/app.css`,
  `desktop-app/src/mainview/components/help-content.json`, and
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`. Stage 2, after
  Stage 1 visual review and a fresh code gate:
  `desktop-app/src/mainview/App.vue`,
  `desktop-app/src/mainview/app.css` only if required, and
  `desktop-app/tests/ui/resizable-runtime.pw.ts`. Conditional startup
  correction, only after its own code gate and only if the first UI run
  fails before assertions: `desktop-app/playwright.config.ts`.
  Also own this sprint's `builder-evidence.md` and S160-specific entries in
  `planning/state.md` and `planning/decisions.md`.
- **must_not**: Do not alter project RPC/event or filesystem contracts,
  persistence schemas, file operation eligibility/effects, dependencies,
  unrelated panes/navigation, or S158/S159 records. Do not persist tree
  expansion state. Do not make broad Playwright changes, and do not modify
  the Playwright config unless the scoped UI suite fails before assertions.
  No release or platform authority is included.
- **acceptance**: Meet all criteria in `acceptance.md`, including preserved
  tree/search/menu/drag-drop workflows, diagnosed and fixed minimized-state
  splitter behavior, passing desktop checks, UI assertions reached, and
  direct visual review recorded at standard and narrow widths.
- **verification**: From `desktop-app`, run exactly `bun run typecheck`,
  `bun run test`, `bun run build:web`, and `bun run test:ui`; from repository
  root, run `git diff --check`. Record each command's CWD, result, test
  count, and whether UI assertions ran. Do not report a blocked UI startup
  as passing.

## Builder Code Gate and Stage Gates

Before any source/test edit, present a concrete file-by-file plan, scope
guards, and acceptance criteria and wait for explicit approval.

1. **Stage 1 - Explorer:** Gate only the Explorer component, CSS, Help
   Center entry, and Explorer workflow test. Implement the tree, search,
   toolbar, and preserved actions. Pause with the exact changed-file list,
   focused results, and direct visual evidence at standard/narrow widths.
   Wait for the operator's visual checkpoint and explicit approval before
   Stage 2.
2. **Stage 2 - Splitter:** Reproduce the failure in the real-App harness
   first. Present the observed cause and a fresh exact file-by-file gate
   covering the workbench and splitter regression test. Implement only the
   narrow correction, then pause for a visual review with the Explorer
   minimized and restored.
3. **Conditional harness gate:** If the first V0.28 `test:ui` run fails
   before any assertions because of the known Windows startup issue, preserve
   that first result. Propose a separate one-file plan for
   `desktop-app/playwright.config.ts` and wait for explicit approval. Make
   only the minimum startup correction and rerun the scoped UI suite once.
   If another file or general runner changes are required, stop for a replan.
4. **Integrated verification:** After both stages, run the commands in the
   task contract. Report test counts separately by command; do not double
   count overlapping UI runs. Preserve failures and identify whether the UI
   suite reached its assertions.

## Closeout

Record the exact changed files, commands/CWDs, test counts, runtime/tool
versions, assertion reachability, direct visual observations, first failures,
approved startup correction (if any), deviations, and residuals in
`builder-evidence.md`. Update only S160 planning entries. Sprint 161 owns
integrated acceptance and V0.28 closeout. Do not claim release, deployment,
certification, or platform readiness.
