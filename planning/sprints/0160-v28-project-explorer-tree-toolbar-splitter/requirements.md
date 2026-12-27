# Sprint 0160 Requirements: V0.28 Project Explorer and Splitter UX

## Document Status

Architect-prepared implementation pack. Product Owner-confirmed sequence:
Sprint 160 implements the V0.28 Project Explorer and splitter work; Sprint
161 performs integrated acceptance and V0.28 closeout. Sprint 159 is the
separate V0.27 runtime correction and is accepted. This pack does not grant
release, publication, deployment, distribution, certification, or platform
readiness authority.

## Plan Correction

The original V0.28 master plan assigned the Explorer implementation to
Sprint 159 and integrated acceptance to Sprint 160. The repository used
Sprint 159 for the separate V0.27 `an.allclose`/`an.isclose` runtime
correction. By Product Owner decision, the V0.28 sequence is visibly
re-numbered in `planning/plan-openamxV28MasterSprintPlan.md`: Sprint 160 is
implementation and Sprint 161 is integrated acceptance. The product scope
and acceptance expectations have not changed.

## Objective

Replace the desktop Project Explorer's folder-grouped file list with an
accessible hierarchical tree and compact toolbar, while preserving existing
project workflows. Reproduce and fix the editor/context-preview splitter
freeze that occurs when the explorer is minimized, preserving the existing
workbench layout and resize contracts.

## Inputs

- Product and architecture authority:
  `planning/plan-openamxV28MasterSprintPlan.md`.
- Current project record: `planning/ARCHITECT_BRIEFING.md`,
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`.
- Existing Explorer: `desktop-app/src/mainview/components/ProjectExplorer.vue`
  and `desktop-app/src/mainview/app.css`.
- Existing workbench panels and resize lifecycle:
  `desktop-app/src/mainview/App.vue`.
- User-facing Explorer guidance:
  `desktop-app/src/mainview/components/help-content.json`.
- Existing UI test coverage:
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts` and
  `desktop-app/tests/ui/resizable-runtime.pw.ts`.
- Existing test harness:
  `desktop-app/playwright.config.ts` and
  `desktop-app/spikes/sprint042-workflow-harness/`.

## Confirmed Product Decisions

- Build the hierarchy from the existing `files` and `folders` inputs. Show
  folders expanded on first load; allow each folder to be collapsed
  independently. Keep expansion state local to the open Explorer.
- Search remains case-insensitive substring matching over project paths.
  Search temporarily reveals matches and their ancestor folders; clearing the
  query restores the expansion state from before search.
- Keep the Explorer in its current workbench location. Use a compact,
  icon-led toolbar with accessible names, tooltips, visible keyboard focus,
  and room for future commands.
- Preserve counts, Graph view, search, project-wide commands, minimize and
  restore controls, and the collapsed rail's expand, Graph, and project
  actions.
- Preserve the active-file indication, all listed file kinds, empty folders,
  generated-output handling, and open-file behavior.
- Preserve existing file and folder context-menu operations, eligibility,
  keyboard access, focus/Escape behavior, and eligible-file drag-and-drop
  rules.
- Diagnose the minimized-explorer splitter freeze by reproducing it in the
  real-App harness. Do not assume its cause from the current panel code.
- Automated UI regression and direct visual review are both required.
- If the known Windows Playwright startup blocker recurs before assertions,
  only a minimal, separately code-gated harness startup fix needed for these
  scoped tests is allowed.

## In Scope

### Project Explorer

- Replace the folder-grouped list with an indented, expandable tree that
  retains root and nested folders, empty folders, and every currently listed
  file kind.
- Preserve active-file indication and generated outputs' external-open
  behavior.
- Implement temporary search expansion for matching file/folder paths and
  their ancestors, preserving the pre-search expansion state for restoration
  when the query clears.
- Organize existing project commands into the compact toolbar while
  preserving Graph view, counts, search, minimize/restore, and the collapsed
  rail's actions.
- Keep existing typed component events and handlers for creating/opening,
  duplicating, moving/renaming, deleting to Trash, revealing, and managing
  Trash. Do not change operation eligibility or effects.
- Retain file/folder right-click and keyboard context menus, menu focus and
  Escape behavior, and eligible-file drag-and-drop move rules.

### Workbench Splitter

- Reproduce and identify the cause of the editor/context-preview splitter
  becoming inoperable while the Explorer is minimized.
- Fix the observed lifecycle/layout cause while preserving pointer and
  keyboard resizing, current minimum/maximum bounds, responsive layouts,
  per-project panel-size persistence, and operation after Explorer restore.
- Do not redesign other workbench panes or change the current Explorer
  placement.

### Help and Evidence

- Update the Project Explorer Help Center entry to describe the tree,
  toolbar, and current search/expansion behavior.
- Add or adapt focused UI regressions for tree expansion, search, toolbar,
  existing context actions, and minimized/restored splitter operation.
- Verify standard and narrow workbench widths. Record direct visual review
  separately from automated test results in this sprint's
  `builder-evidence.md`.

## Out of Scope

- New project/file/folder RPCs, filesystem operations, serialization
  formats, project persistence schemas, or dependencies.
- New file operations or changes to current context-menu eligibility,
  collision handling, Trash behavior, or move semantics.
- Persisting individual folder expansion state across project reopen.
- Redesigning Graph view, the editor, document rendering, other workbench
  panes, or desktop navigation outside the Explorer.
- Broad Playwright/test-runner changes or unrelated desktop test repairs.
- Release packaging, publication, deployment, distribution, certification,
  or broader platform-support claims.
- V0.27 runtime changes or edits to the accepted S159/S158 closeout evidence.

## Constraints

- Before editing source or tests, the Builder must present a concrete
  file-by-file plan, scope guards, and acceptance criteria, then wait for
  explicit approval at the code gate.
- Use staged operator gates: Explorer tree/toolbar first, then a direct
  visual checkpoint before the separate splitter implementation gate.
- Keep the current `files`/`folders` inputs and RPC/event contracts. Do not
  add persistence or infer unapproved behavior.
- The Playwright startup exception is limited to
  `desktop-app/playwright.config.ts`, only if the first V0.28 run fails
  before reaching assertions, and only after a separate file-by-file code
  gate. If a minimal fix requires broader runner or harness changes, stop
  and request a replan.
- Preserve and report first test failures. Do not treat a test that did not
  reach its assertions as a pass or as UI acceptance.
- Preserve S158's Windows startup result as historical evidence; all S160
  test outcomes must be recorded as new, separate results.
