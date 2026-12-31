# Sprint 0170 Requirements: V0.29.0 Explorer Selection, Clipboard, and Item Actions

## Document Status and Dependency Gate

This pack is prepared on 2026-12-31 from the V0.29.0 master plan and the
Lead Developer's decisions recorded for Sprint 0170. It may be handed to a
Builder only after Sprint 0169 has completed and its accepted filesystem/RPC
contract and evidence are available. If the accepted contract is absent or
differs from the V0.29.0 plan, stop and request an Architect replan; do not
implement against provisional semantics.

Sprint 0168 and V0.28.1 remain closed. Their waived verification residuals
are not Sprint 0170 requirements or carry-forward work.

## Objective

Make the desktop Project Explorer a coherent multi-item file-and-folder
workflow: accessible selection, drag/move, rename, same-project cut/copy/paste,
confirmed deletion to recoverable Trash, Reveal, and Copy Path. Preserve
project containment, import integrity, active-document behavior, and the
existing Explorer experience through the accepted Sprint 0169 service
contract.

## Inputs

- Product and architecture authority:
  `planning/plan-openamxV29MasterSprintPlan.md`.
- Current project record:
  `planning/ARCHITECT_BRIEFING.md`, `planning/state.md`,
  `planning/decisions.md`, `planning/questions.md`, and
  `planning/STATUS.json`.
- Required prerequisite before implementation: Sprint 0169 requirements,
  blueprint, acceptance, handoff, accepted service/RPC contract, and
  `builder-evidence.md` in
  `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/`.
- Existing Explorer and orchestration:
  `desktop-app/src/mainview/components/ProjectExplorer.vue`,
  `desktop-app/src/mainview/App.vue`, and
  `desktop-app/src/mainview/app.css`.
- Existing project-item RPC/service and workflow harness:
  `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`.
- Existing UI regressions:
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`.
- Current Explorer help:
  `desktop-app/src/mainview/components/help-content.json`.
- Desktop verification commands:
  `desktop-app/package.json`.

## Confirmed Product Decisions

- Use Ctrl/Cmd-click to toggle selection and Shift-click for a range in the
  currently visible tree order. A context click on an unselected item selects
  only it; a context click on an item already in the selection preserves the
  group.
- The Lead Developer confirmed on 2026-12-31 that batch filesystem operations
  reduce a selection containing both a folder and its descendant to the
  top-level selected subtree. Selection survives folder collapse; search
  changes clear items filtered out of the visible results.
- Paste into the selected folder; if a file is selected, paste into its
  parent; with no selection, paste into the project root. With a multi-item
  selection, use the focused/primary selected item as the destination context:
  a focused folder is the destination, and a focused file's parent is the
  destination. The focused item is not substituted for the clipboard source
  selection.
- Rename inline and edit the basename only; preserve the file extension. Use
  drag and drop for moves.
- The internal clipboard is same-project only. Ctrl/Cmd+X, Ctrl/Cmd+C, and
  Ctrl/Cmd+V mirror the context-menu actions; this is not the OS file-object
  clipboard and does not support cross-project transfer.
- Reject an invalid or colliding multi-item copy/move as a batch without
  partial changes. A failed cut/paste keeps the cut state; a successful cut
  clears it.
- Before every delete, show one in-app confirmation for the selected operation,
  name the affected top-level items, and make recursive folder deletion clear.
  Combine any required outbound-import warning with this confirmation.
- Reveal and Copy Path operate on each selected item. Reveal requests the
  native reveal action for every selected item. Copy Path writes absolute host
  paths to the OS clipboard, one path per line.
- The Explorer tree uses `.` for its project-root row, and the file listing
  can contain host-native path separators. Before calling the new
  project-item mutation RPCs, convert item paths to normalized
  project-relative `/` paths and convert the root destination `.` to the
  contract's empty string. Copy Path must instead resolve selected paths
  against the active project's root and copy absolute host paths.
- Surface any warnings returned by a successful project-item operation in
  the workbench status; do not replace them with a success-only message.
- Existing project-root and internal-clipboard assumptions from the master
  plan remain explicit: the root row can be a drop/paste target but cannot be
  renamed, moved, or deleted; the internal clipboard is cleared when the
  active project changes and is not persisted across restarts.

## In Scope

### Explorer Interaction

- Add accessible multi-selection and Ctrl/Cmd/Shift selection behavior
  without breaking tree keyboard navigation, focus management, or context
  menus.
- Preserve selections when a folder is collapsed. When a search change filters
  selected items out of the visible results, remove those items from the
  selection; do not silently restore them when the query is cleared.
- For batch filesystem operations, normalize selected ancestor/descendant
  overlaps to their top-level selected subtree before dispatch.
- Support dragging the selected files and folders to another folder or the
  project root. Keep filesystem operation details, path safety, import
  rewriting, collision checks, and rollback within the accepted Sprint 0169
  contract.
- Add inline basename-only rename for visible files and folders. Preserve
  extensions and reconcile active tabs/workbench state after the accepted
  service operation.
- Add same-project cut/copy/paste for selected files and folders, including
  the confirmed paste-destination rules and keyboard shortcuts scoped so
  editor text and other workbench commands are not intercepted.
- Apply operations to all visible file kinds, including generated HTML, PDF,
  and DOCX outputs. Preserve existing generated-output external open behavior.

### Delete, Reveal, and Path Copy

- Add one in-app delete confirmation for every selected operation, with clear
  item names and recursive-folder scope. Cancel leaves the project unchanged.
- Retain Sprint 0169's inbound dependency protection and outbound import
  warning behavior. Present the warning within the single delete confirmation,
  not as a second confirmation dialog.
- Reveal every selected item through the native host action.
- Copy each selected item's absolute host path to the OS clipboard, separated
  by newline. Use the browser clipboard API when available; if it is
  unavailable, use only a minimal typed native bridge at the existing desktop
  boundary and add no dependency. Surface permission, host, RPC, and clipboard
  errors explicitly.

### Tests and Help

- Extend `desktop-app/tests/ui/project-explorer-workflows.pw.ts` and
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` for success,
  cancel, failure, selection edge cases, and no-partial-mutation UI behavior.
- Assert canonical RPC path encoding, root-destination encoding, focused-item
  paste targeting, and successful-operation warnings in the workflow tests.
- Add a focused host clipboard service test only if a native clipboard bridge
  is needed.
- Update only the current Project Explorer Help Center entry with the new
  selection, folder, clipboard, Trash, Reveal, and Copy Path behaviors.
- Review the actual desktop Explorer at standard and narrow supported
  workbench widths. Verify native Reveal and OS clipboard separately from
  browser-harness assertions.

## Out of Scope

- Reimplementing or changing filesystem, Trash, import-rewrite, path
  containment, collision, or batch-atomicity behavior owned by Sprint 0169.
- Changing the accepted Sprint 0169 operation/RPC contract. A narrow typed
  clipboard-write RPC is allowed only if the browser clipboard API is
  unavailable.
- Cross-project or cross-application file-object clipboard transfers,
  persistent clipboard state, or moving/renaming/deleting the project root or
  its `.openamx` metadata.
- Changes to the AMX language/runtime, project serialization/discovery,
  VS Code, unrelated workbench panes, or historical Help entries.
- New dependencies, broad UI redesign, unrelated test/harness repairs, release
  metadata, packaging, publication, deployment, distribution, or certification.

## Constraints

- Before source, test, or Help edits, the Builder must present a concrete
  file-by-file plan, scope guards, and acceptance criteria, then wait for
  explicit Lead Developer approval. Approval of this pack is not code approval.
- Do not begin until Sprint 0169's accepted contract and evidence are
  recorded. If the contract conflicts with this pack, stop for an Architect
  replan.
- Keep all item operations project-contained and use the accepted service/RPC
  contract. Do not add filesystem work to the webview.
- Keep the root-target and transient internal-clipboard assumptions explicit;
  ask for direction if implementation evidence requires changing either.
- Report errors explicitly. Do not silently retry or present a failed host
  operation as success.
- Do not overwrite or clean pre-existing test outputs. Use the unique Sprint
  0170 Playwright output directory and verify it is absent before the run.
