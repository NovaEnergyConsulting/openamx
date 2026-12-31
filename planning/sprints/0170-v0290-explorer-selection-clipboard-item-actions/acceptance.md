# Sprint 0170 Acceptance: V0.29.0 Explorer Selection, Clipboard, and Item Actions

Sprint 0170 is complete when the following are true:

1. Sprint 0169 is accepted and its final filesystem/RPC contract and evidence
   were read before implementation. If it is absent or conflicts with this
   pack, implementation stopped for an Architect replan.
2. Ctrl/Cmd-click toggles file and folder selection; Shift-click selects the
   range in visible tree order. Context-click on an unselected row targets
   only it, while context-click on a selected row preserves the group.
   Accessible selected/focused states and existing tree keyboard navigation
   remain usable.
3. Selection survives folder collapse. Search changes clear selected items
   filtered out of the visible result; clearing search does not resurrect
   those selections. Batch filesystem operations normalize selected
   ancestor/descendant overlaps to the top-level selected subtree.
4. Dragging selected files/folders to a folder or the project root invokes the
   accepted batch move contract. Invalid destinations, collisions, and
   rejected batches leave UI state and project state coherent without
   partial changes. Every project-item mutation RPC receives normalized
   project-relative paths with `/` separators, including when the Explorer
   listing contains Windows-native `\` separators; the Explorer root marker
   `.` is sent as the contract's empty-string destination, never as `.`.
5. Inline rename edits only the basename, retains the extension, and updates
   the tree and any affected active document/tab state. Moves remain
   drag-and-drop operations.
6. Cut/copy/paste operates on the full applicable selection, supports the
   confirmed folder/file/root destination rules, and works through both
   context-menu actions and Ctrl/Cmd+X/C/V while Explorer has focus. Failed
   paste preserves project contents and cut state; successful cut moves the
   items. Clipboard state is same-project, clears on project switch, and is
    not persisted across restarts. With multiple selected items, the
    focused/primary selected item determines the paste destination: a focused
    folder itself or the focused file's parent. The focused item does not
    replace the full clipboard source selection.
7. Any warnings returned by a successful project-item operation are surfaced
    in the workbench status rather than hidden by a success-only message.
8. Every delete presents one in-app confirmation naming the affected items
   and clearly identifying recursive folder deletion. Cancel leaves the
   project unchanged; confirm uses accepted Sprint 0169 Trash and import
   protections. Any outbound-import warning is part of that single
   confirmation.
9. Reveal requests the native reveal action for every selected item. Copy Path
   writes each selected item's absolute host path to the OS clipboard,
   separated by newlines. Clipboard or host failures are reported explicitly.
10. All visible file kinds, including generated HTML, PDF, and DOCX, support
   the confirmed project-item actions, and generated outputs still open
   externally. Existing search, counts, expansion, Graph actions, project
   menus, and minimize/restore behavior remain intact.
11. The current Project Explorer Help entry describes selection, folder
    operations, internal clipboard, Trash, Reveal, and Copy Path accurately;
    historical Help content is unchanged.
12. The focused workflow regressions cover successful operations, cancel and
    failure paths, search/collapse selection behavior, host/mock clipboard
    outcomes as applicable, canonical Windows/root RPC path encoding, focused
    paste targeting, successful-operation warnings, and absence of partial UI
    mutation. Desktop typecheck, unit/RPC tests, web build, and root
    `git diff --check` pass.
13. Direct visual review at standard and narrow supported workbench widths is
    recorded. Native Reveal and OS clipboard results are recorded separately
    from Playwright assertions; untested platforms are not reported as
    verified.

No release, distribution, packaging, or platform-certification approval
follows from this sprint.
