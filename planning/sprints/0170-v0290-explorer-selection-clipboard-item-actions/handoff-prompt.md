# Sprint 0170 Builder Handoff: V0.29.0 Explorer Selection, Clipboard, and Item Actions

You are the Builder for OpenAMX Sprint 0170. Deliver accessible multi-item
file and folder workflows in the desktop Project Explorer, consuming only
Sprint 0169's accepted filesystem/RPC contract. This sprint pack does not
authorize a release or source/test edits without a fresh Builder code gate.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`
- `planning/STATUS.json`, `planning/ARCHITECT_BRIEFING.md`,
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- `planning/plan-openamxV29MasterSprintPlan.md`
- All four Sprint 0170 documents in this folder
- Sprint 0169 requirements, blueprint, acceptance, handoff, accepted
  filesystem/RPC contract, and `builder-evidence.md`
- `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/App.vue`, and `desktop-app/src/mainview/app.css`
- `desktop-app/src/shared/rpc.ts` and
  `desktop-app/src/bun/desktopService.ts` (read-only for the accepted
  filesystem/RPC contract; a clipboard-only extension is conditional)
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`,
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`,
  `desktop-app/src/mainview/components/help-content.json`, and
  `desktop-app/package.json`

## Task Contract

- **objective:** Deliver coherent, accessible multi-item Explorer workflows
  for files and folders using the accepted Sprint 0169 service/RPC contract.
- **owns:** Expected UI, Help, and workflow-test changes only in
  `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/App.vue`, `desktop-app/src/mainview/app.css`,
  `desktop-app/src/mainview/components/help-content.json`,
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`, and
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`. Only if
  the browser clipboard API is unavailable, and after a separate code gate,
  also own `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`, and
  `desktop-app/src/bun/desktopProjectClipboard.test.ts`. Own this sprint's
  `builder-evidence.md` and Sprint 0170-specific planning/status entries.
- **must_not:** Do not begin until Sprint 0169 acceptance and final
  service/RPC evidence exist. Do not change its accepted filesystem, Trash,
  safety, import-rewrite, or batch-atomicity contract. Do not change unrelated
  workbench surfaces, add dependencies, alter historical Help/evidence, or
  claim release/platform authority. Do not edit source, test, or Help files
  until the Lead Developer explicitly approves the exact file-by-file code
  plan, scope guards, and acceptance criteria.
- **acceptance:** Meet every item in this sprint's `acceptance.md`, including
  accessible multi-selection and actions, approved selection edge cases,
  accepted-operation failure behavior, updated current Help, passing
  verification, and separately recorded direct visual/native-host checks.
- **verification:** From `desktop-app`, first verify that
  `test-results\sprint0170-project-explorer` is absent, then run:

  ```powershell
  bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0170-project-explorer
  bun run typecheck
  bun run test
  bun run build:web
  ```

  If the conditional clipboard bridge is added, also run
  `bun test src/bun/desktopProjectClipboard.test.ts` from `desktop-app`.
  From the repository root, run `git diff --check`. Record each command's
  working directory, result, and test counts, plus standard/narrow visual
  review and separate native Reveal/clipboard outcomes, in
  `builder-evidence.md`.

## Mandatory Dependency Gate

Before any implementation, confirm that the accepted Sprint 0169 contract
and evidence exist and that they cover the operations Sprint 0170 needs. If
the Sprint 0169 folder/acceptance is missing, the operation contract is still
provisional, or the contract conflicts with this pack, stop and request an
Architect replan. This pack was prepared ahead of that dependency by explicit
Lead Developer direction; that does not waive the gate.

## Mandatory Builder Code Gate

Before editing any source, test, or Help file, stop and present the exact
file-by-file plan, scope guards, and acceptance criteria for the next stage.
Wait for explicit Lead Developer approval of that stage. Approval of this
pack or of the overall feature is not approval to edit code. If later
evidence requires a different file or broader behavior, present a new gate
before changing it.

## Execution Notes

- Use visible tree order for Shift ranges. Preserve selection when a folder
  collapses and clear items filtered out when search changes.
- For batch filesystem operations, reduce selected folder/descendant overlaps
  to the top-level selected subtree. Keep non-mutating Reveal and Copy Path
  behavior aligned with the requirement to process each selected item.
- The project-root row is a drop/paste target but cannot itself be renamed,
  moved, or deleted. The internal clipboard is project-scoped, cleared on
  project switch, and not persisted across restarts.
- With multiple selected items, the focused/primary selected item determines
  paste destination: a folder targets itself; a file targets its parent. Keep
  the whole applicable selection as the clipboard source.
- Normalize host-native relative paths to `/` before project-item mutation
  RPC calls. Translate the Explorer root marker `.` to the contract's empty
  destination string. For Copy Path, resolve against the active project root
  and copy absolute host paths.
- Surface successful-operation warnings in the workbench status.
- Keep shortcuts scoped to Explorer focus. Do not intercept editor input.
- Do not overwrite existing Playwright output. If the unique Sprint 0170
  output directory already exists, choose another new unique path and record
  it.
- Browser-harness assertions do not prove native host clipboard or Reveal.
  Record those observations separately and do not generalize them to
  untested operating systems.

## Closeout

Record the exact changed-file list, revision, environment, commands and test
counts, output path, approved code-gate stages, direct visual observations,
native Reveal/clipboard results, deviations, and residuals in this sprint's
`builder-evidence.md`. Update only Sprint 0170 planning entries and
`planning/STATUS.json`. Do not alter Sprint 0169 evidence or historical
Sprint 0168 records.
