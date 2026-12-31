# OpenAMX V0.29.0 Project Explorer Enhancements Master Sprint Plan

## Problem and Proposed Approach

V0.29.0 expands the desktop workbench's `ProjectExplorer.vue` from a searchable
tree with file-only actions into a project-item manager. Users will select and
reorganize files and folders, rename, copy, cut, paste, and delete them with
recovery, reveal selected items in the host file manager, and copy absolute
paths. The tree, active-document behavior, project scoping, AMX import
integrity, and existing generated-output open behavior must remain coherent.

The feature brief is the Product Owner's request in this planning session; no
separate V0.29.0 brief file was supplied. Planning authority is the latest
[V0.28.1 master plan](plan-openamxV28.1MasterSprintPlan.md), current
[planning state](state.md), [decisions](decisions.md), and
[STATUS.json](STATUS.json). Sprint 0168 and V0.28.1 development were explicitly
closed by Lead Developer acceptance; the integrated matrix and historical
Graph reproduction were waived and are not claimed as passing. The accepted
V0.28.1 residuals are not active blockers or carry-forward work. Sprint 0168
is the latest recorded sprint, so Sprint 0169 is the next available sprint.
See the [S0168 closeout](sprints/0168-v0281-current-build-integrated-verification/acceptance.md).

## Confirmed Product Decisions

- **Project-item selection:** Support Ctrl/Cmd-click toggling and Shift-click
  range selection. Applicable context and keyboard commands operate on the
  whole selection. A context click on an unselected item selects that item;
  clicking an item already in the selection keeps the group selected.
- **Selection edge cases (Lead Developer confirmed 2026-12-31):** Batch
  filesystem operations reduce a selection containing both a folder and its
  descendant to the top-level selected subtree. Selection survives folder
  collapse; changing search clears items filtered out of the selection.
- **Drag and drop:** Move selected files and folders within the current
  project. Folder moves reorganize the actual project directory structure.
- **Clipboard:** Cut, copy, and paste use an internal, same-project item
  clipboard, available through context menus and Ctrl/Cmd+X, Ctrl/Cmd+C, and
  Ctrl/Cmd+V. This is not an OS file-object clipboard or cross-project
  transfer.
- **Paste destination:** Paste into the selected folder; if a file is
  selected, paste into its parent; with no selection, paste into the project
  root. With a multi-item selection, the focused/primary selected item
  determines the destination: a focused folder is the destination, while a
  focused file's parent is the destination.
- **Batch behavior:** If a multi-item copy or move contains an invalid or
  colliding destination, reject the batch without partial changes.
- **Rename:** Rename inline in the tree and edit the basename only; preserve
  the file extension. Use drag and drop for moves.
- **Delete:** Before every delete operation, show one in-app confirmation for
  the selected operation. Confirming moves the selected files or folders to
  recoverable project Trash; deleting a folder includes its full subtree.
  Restoring a trashed folder restores that subtree together.
- **Item coverage:** Mutating commands apply to all visible file kinds,
  including generated HTML, PDF, and DOCX outputs, and to folders. Existing
  behavior for opening generated outputs externally remains.
- **Folder contents:** Recursive folder copy, move, and delete-to-Trash include
  the complete on-disk subtree, including hidden and unsupported files.
  Symlink entries remain links; operations must never follow them.
- **AMX imports:** Moving folders preserves relative AMX imports by safely
  rewriting affected imports, including references from outside the moved
  subtree. Copying folders rewrites imports in the copies to keep them
  resolving to the same project files; originals remain unchanged. Reject an
  operation if safe rewriting cannot be completed.
- **Conflicts:** Never overwrite an existing destination. Report the conflict
  and leave the project unchanged.
- **Reveal and Copy Path:** These commands operate on every selected item.
  Reveal invokes the native reveal action for each item. Copy Path puts each
  selected item's absolute filesystem path on the OS clipboard, one path per
  line.
- **Release boundary:** This plan covers implementation and verification only.
  Packaging, publication, deployment, distribution, and certification remain
  separately controlled.

## Recommended Architecture

- Keep the tree and selection presentation in the existing
  [ProjectExplorer.vue](../desktop-app/src/mainview/components/ProjectExplorer.vue)
  and orchestrate project state through
  [App.vue](../desktop-app/src/mainview/App.vue). Preserve current search,
  counts, tree expansion, active-file indication, project menus, context-menu
  keyboard behavior, Graph actions, and minimize/restore behavior.
- Define a typed project-item operation boundary in
  [shared/rpc.ts](../desktop-app/src/shared/rpc.ts) and implement filesystem
  work in [desktopService.ts](../desktop-app/src/bun/desktopService.ts).
  Accept only relative paths contained by the open project. Validate the full
  requested batch before mutation; stage and roll back changes as needed so
  collisions or unsafe entries cannot leave a partial batch.
- Generalize current file-specific move, duplicate, and Trash flows to
  support folders and all visible file kinds. Preserve dirty-buffer and disk
  conflict protections for open documents, update active tabs/workbench state
  after moves, and keep generated outputs externally openable.
- Extend Trash metadata and restoration to represent folders and restore a
  complete subtree while continuing to read and restore existing file Trash
  entries. Keep the project-root `.openamx` metadata outside user operations.
  Do not follow symlinks during recursive work; retain symlink nodes as links.
- Preserve current AMX dependency safeguards. Reject destructive operations
  when they would invalidate inbound project imports; combine any required
  outbound-import warning with the new delete confirmation instead of
  presenting a second confirmation. Folder moves and copies must preflight
  affected AMX imports and commit source rewrites atomically with the
  filesystem operation.
- Track the internal clipboard as typed project-relative item identities,
  scoped to the open project. Keep cut state until a paste succeeds, and
  surface RPC and clipboard failures in the workbench status rather than
  silently falling back.
- Use the browser clipboard API for absolute Copy Path values if available in
  the desktop renderer. If it is unavailable, use the smallest typed native
  clipboard bridge at the existing desktop boundary; do not add a dependency.
- Implement selection against stable tree item keys and the currently visible
  tree order for Shift ranges. Keep keyboard shortcuts scoped to Explorer
  focus so editor text and other workbench commands are not intercepted.
- Update only the current Project Explorer Help Center entry. Preserve
  historical version-specific Help content as historical documentation.

## Confirmed Scope

### Desktop Project Explorer

- Select multiple files and folders with Ctrl/Cmd-click and Shift-click, and
  drag the selected group to another folder or the project root.
- Move files and folders by drag and drop; support folder moves as well as
  the existing eligible-file move workflow.
- Rename any visible file or folder inline; preserve file extensions.
- Cut, copy, and paste one or more files or folders with context-menu commands
  and standard keyboard shortcuts. Use the confirmed paste-destination rules.
- Delete files or folders only after the in-app confirmation, to recoverable
  Trash. Folder Trash and restore operate on the complete subtree.
- Reveal all selected files/folders in the system file manager and copy their
  absolute paths to the OS clipboard, one per line.
- Keep operations project-contained, reject collisions, and preserve the
  confirmed AMX import behavior and generated-output opening behavior.

### Desktop Service, Tests, and Help

- Extend the desktop RPC/service boundary and Trash representation for
  directory-aware, batch project-item operations.
- Add service regressions for recursive operations, rollback/no-partial-change
  behavior, collision rejection, Trash restoration, supported file kinds,
  and AMX import preservation.
- Extend the Project Explorer Playwright workflow fixture for selection,
  command routing, confirmations, path-copy output, reveal requests, and
  folder/file drag-and-drop.
- Update the current Help Center Project Explorer instructions for the new
  multi-selection, folder operations, clipboard, Trash, reveal, and path-copy
  behavior.

## Explicit Exclusions

- Changes to VS Code, the AMX language/runtime, project serialization,
  project discovery rules, or unrelated workbench panes.
- Cross-project or cross-application file-object clipboard transfers.
- Changing which generated outputs open externally or changing their file
  contents as part of rename/copy.
- Moving, renaming, or deleting the project root or the root `.openamx`
  application metadata.
- Following symlinks or operating on arbitrary paths outside the selected
  project's directory.
- New platform targets, dependencies, broad UI redesign, or unrelated
  Playwright/harness repairs.
- Release version metadata changes, packaging, publication, deployment,
  distribution, certification, or platform-readiness claims.

## Sprint Sequence

### Sprint 0169: Project-Item Filesystem and RPC Foundation

- Finalize the typed file/folder and batch-operation request/result contract
  before Explorer integration.
- Implement safe, project-contained rename, copy, move, and delete-to-Trash
  operations for files and folders. Support complete folder subtrees,
  preserve symlink entries without following them, and keep `.openamx`
  metadata protected.
- Preflight every selected item and target. Reject collisions and invalid
  batches without partial changes. Reject self/descendant folder moves and
  protect the project root.
- Extend Trash metadata/list/restore for directories while retaining
  compatibility with existing file Trash entries. Confirm a folder restore
  returns its entire subtree.
- Preserve open-document dirty/conflict protections and AMX import
  references. For folder moves, atomically rewrite affected internal and
  external relative imports; for copies, rewrite only copied AMX files to
  resolve to their original project targets.
- Add focused temporary-project service tests for all visible file kinds,
  recursive content including hidden/unsupported entries, move/copy/import
  handling, collision and unsafe-path rejection, batch rollback, and
  file/folder Trash restoration.

Depends on no V0.29 sprint. Sprint 0170 depends on this RPC and filesystem
contract. Do not start the Explorer operation wiring against provisional
service semantics.

### Sprint 0170: Explorer Selection, Clipboard, and Item Actions

- Add accessible multi-selection and Ctrl/Cmd/Shift selection behavior,
  preserving tree keyboard navigation and context-menu focus behavior.
- Wire multi-file/folder drag and drop, inline basename-only rename, and
  internal cut/copy/paste using the confirmed destination and batch rules.
- Add a confirmation dialog for every delete operation; include the selected
  file/folder names and make recursive folder deletion clear. Keep existing
  AMX dependency protections and integrate any outbound-import warning into
  that confirmation.
- Extend Reveal to all selected items and add Copy Path for one or more
  selected items. Verify absolute host paths reach the OS clipboard and
  report permission/host failures explicitly.
- Preserve existing file/folder context menu operations and generated-output
  open/reveal behavior. Update the current Help Center topic.
- Extend [project-explorer-workflows.pw.ts](../desktop-app/tests/ui/project-explorer-workflows.pw.ts)
  and its [workflow mock RPC](../desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts)
  with focused success, cancel, failure, and no-partial-mutation cases.

Depends on Sprint 0169's accepted service/RPC contract.
The Sprint 0170 pack may be prepared in advance, but implementation must not
start until Sprint 0169's accepted contract and evidence are recorded. If the
accepted service/RPC contract differs from this plan, stop for an Architect
replan rather than adapting the UI to provisional semantics.

### Sprint 0171: Integrated Desktop Acceptance and V0.29.0 Closeout

- Run the focused project-item service and Playwright regressions, then the
  desktop verification commands below. Record actual outcomes, counts,
  environment, and any blocked or unrun check; do not infer acceptance from a
  build alone.
- Directly review the real desktop Explorer at standard and narrow supported
  workbench widths, including keyboard selection, context menus, rename,
  drag/drop, confirmation, and restored folder contents.
- Smoke-test native Reveal and OS clipboard behavior in the desktop host.
  Keep native-host evidence distinct from browser-harness assertions and do
  not claim untested operating systems passed.
- Close V0.29.0 only after known regressions are repaired or explicitly
  dispositioned by the Product Owner. This closeout does not authorize a
  release.

Depends on Sprints 0169 and 0170. If integrated acceptance finds a defect,
assign the next available sprint after 0171 rather than silently waiving it.

## Relevant Files and Surfaces

- Planning baseline: [V0.28.1 master plan](plan-openamxV28.1MasterSprintPlan.md),
  [planning state](state.md), [decisions](decisions.md),
  [status](STATUS.json), and
  [S0168 acceptance](sprints/0168-v0281-current-build-integrated-verification/acceptance.md).
- Explorer UI and event orchestration:
  [ProjectExplorer.vue](../desktop-app/src/mainview/components/ProjectExplorer.vue),
  [App.vue](../desktop-app/src/mainview/App.vue), and
  [app.css](../desktop-app/src/mainview/app.css).
- Desktop operation boundary:
  [rpc.ts](../desktop-app/src/shared/rpc.ts) and
  [desktopService.ts](../desktop-app/src/bun/desktopService.ts).
- Service regression home:
  [desktopCssEditor.test.ts](../desktop-app/src/bun/desktopCssEditor.test.ts)
  or a focused sibling desktop-service test file if the new directory
  operations warrant separation.
- UI regression and harness:
  [project-explorer-workflows.pw.ts](../desktop-app/tests/ui/project-explorer-workflows.pw.ts),
  [mockRpc.ts](../desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts),
  and [playwright.config.ts](../desktop-app/playwright.config.ts).
- Current user documentation:
  [help-content.json](../desktop-app/src/mainview/components/help-content.json).
- Existing repository commands:
  [desktop package.json](../desktop-app/package.json).

## Verification

Run desktop commands from `desktop-app`:

- `bun run typecheck`
- `bun run test`
- `bun run build:web`
- `bun run test:ui`
- `bun run test:theme`

Run the focused filesystem test file directly with Bun during development
(currently `bun test src/bun/desktopCssEditor.test.ts`); add or select the
focused service test file as appropriate. The existing UI workflow file is
covered by `bun run test:ui`.

Acceptance cases:

1. Ctrl/Cmd-click toggles items and Shift-click selects the visible range.
   Context-clicking an unselected row targets only it; context-clicking an
   already-selected row preserves the selected group. Keyboard navigation,
   accessible selection state, and focus restoration remain usable.
2. Dragging one or many files/folders into a folder or project root changes
   their real project paths. Self/descendant drops, invalid destinations, and
   collisions are rejected without partial changes.
3. Inline rename changes only the basename, retains the file extension, and
   updates the tree, active document/tab identity, and project listing.
4. Cut/copy/paste works for files and entire folders, applies to the full
   selection, and pastes into the selected folder, selected file's parent, or
   project root as specified. A failed paste leaves both the project and cut
   clipboard state intact; a successful cut moves items.
5. Batch copy/move conflicts or unsafe paths leave every selected source and
   destination unchanged. Existing AMX import protections remain effective;
   moved folders and their affected imports remain valid, and copied AMX files
   resolve to the same project dependencies without changing originals.
6. Every delete presents an in-app confirmation. Cancel leaves the project
   unchanged; confirm moves the file or full folder subtree to Trash. Folder
   restore reconstructs its subtree, and existing file Trash restore still
   works. Inbound AMX dependencies remain protected.
7. Recursive folder operations include hidden and unsupported descendants,
   preserve symlink entries without following them, and never mutate the
   project root's `.openamx` metadata or paths outside the project.
8. All visible file kinds, including generated HTML/PDF/DOCX, support the
   confirmed item operations; generated outputs still open externally.
9. Reveal invokes the native reveal action for each selected item. Copy Path
   writes one absolute host path per selected item, separated by newlines;
   clipboard errors are reported rather than silently ignored.
10. Search, counts, folder expansion, Graph actions, minimize/restore, and
    existing project menus remain unchanged. The current Help topic accurately
    documents the new behaviors.
11. Direct visual review confirms selected/focused/drag-target states,
    confirmation clarity, and tree readability at standard and narrow
    workbench widths. Record host-native Reveal/clipboard evidence separately
    from automated Playwright results.

## Decisions and Assumptions

- Confirmed: the user's V0.29.0 request is the feature brief; no separate
  versioned brief file was supplied.
- Confirmed: selection modifiers, batch command scope, internal same-project
  clipboard, paste target, rename mode/extension, collision policy, recursive
  Trash behavior, full-subtree semantics, AMX import rewriting for folder
  moves and copies, multi-item Reveal/Copy Path output, and release boundary
  are as stated above.
- Assumption: the project-root tree item can receive a drop and be a paste
  destination, but cannot itself be renamed, moved, or deleted.
- Confirmed by the Lead Developer on 2026-12-31: batch filesystem operations
  collapse selected ancestor/descendant overlaps to top-level subtrees;
  selection remains through collapse and filtered-out items are cleared when
  search changes.
- Assumption: the internal clipboard is transient and cleared when the active
  project changes; it is not persisted across app restarts.
- Assumption: existing desktop platform support is retained without adding
  platform targets. Native clipboard integration must be verified on the
  current host; untested platforms must not be reported as verified.

## Further Considerations

- `desktopService.ts` currently limits Trash operations to editable files,
  infers Trash item kind from a supported file extension, and restores only
  regular files. Sprint 0169 must extend this representation carefully and
  maintain compatibility with existing Trash metadata.
- The current file move implementation rewrites AMX references and protects
  dirty/conflicted documents. Folder operations span more files and may
  include large ignored subdirectories; S0169 should establish safe staging,
  resource/error limits, and responsive execution without silently truncating
  the full-subtree contract.
- No clipboard abstraction was found in the desktop renderer. Confirm
  `navigator.clipboard.writeText()` availability in the actual native renderer
  before choosing a minimal native bridge.
- Test the confirmed ancestor/descendant batch normalization and selection
  behavior across collapse and search filtering. The project-root drop target
  and transient, project-scoped internal clipboard remain the assumptions
  already marked above; do not extend them without Lead Developer direction.
