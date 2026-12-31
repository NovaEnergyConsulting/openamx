# Sprint 0170 Blueprint: V0.29.0 Explorer Selection, Clipboard, and Item Actions

## Approach

1. **Honor the dependency gate.** Read the accepted Sprint 0169 contract and
   evidence before implementation. Map each UI action to the exact accepted
   operation and response. If Sprint 0169 is incomplete or has different
   semantics, stop for an Architect replan.
2. **Build selection around stable tree item identities.** Use the visible
   flattened tree order for Shift ranges. Keep selections when folders
   collapse; on search changes, remove items no longer visible. Before batch
   filesystem operations, reduce ancestor/descendant overlaps to selected
   top-level subtrees. For paste, use the focused/primary selected item as
   destination context (folder itself or file's parent); no focused selection
   means project root. Preserve normal tree navigation and context-menu focus.
3. **Wire Explorer actions through the existing workbench boundary.** Route
   drag/drop, inline rename, cut/copy/paste, delete, Reveal, and Copy Path
   through typed component events and `App.vue`. Keep file access and native
   actions in the desktop main process. Before new project-item mutation RPCs,
   normalize host-native relative paths to `/` separators and translate the
   Explorer's root marker `.` to the contract's empty-string destination.
   Scope shortcuts to Explorer focus.
4. **Make multi-item state and failure behavior explicit.** Keep the internal
   clipboard scoped to the current project and clear it on project change.
   Keep cut entries after a failed paste and clear them only after success.
   Surface RPC/host errors and successful-operation warnings in the existing
   workbench status rather than silently falling back.
5. **Confirm deletes once.** Build a single in-app confirmation that names the
   affected top-level items and makes folder recursion clear. Include the
   accepted service's outbound-import warning in that same confirmation while
   retaining inbound dependency protection.
6. **Implement Reveal and Copy Path.** Invoke native Reveal for each selected
   item. Copy absolute host paths, one per line, through the browser clipboard
   when available, resolving paths against the active project root. If
   unavailable, add the smallest typed native clipboard bridge at the current
   RPC boundary, without a dependency; surface failures.
7. **Add focused regressions and user guidance.** Extend the existing Explorer
   workflow test and mock RPC for selection, operations, confirmation,
   clipboard, Reveal, cancel/failure, and no-partial-mutation cases. Update
   only the current Explorer Help entry. Assert Windows-style input paths are
   normalized for mutation RPCs, root destinations use the empty-string
   contract value, focused-item paste targeting is honored, and operation
   warnings are visible.
8. **Pause for the visual/native checkpoint.** Review standard and narrow
   workbench widths. Keep native Reveal and clipboard evidence distinct from
   mock-backed Playwright evidence. Record commands, counts, direct
   observations, and residuals in `builder-evidence.md`.

## Files to Update

### Expected UI, Help, and Test Files

- `desktop-app/src/mainview/components/ProjectExplorer.vue`
- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/app.css`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`

### Conditional Native Clipboard Bridge

Only if `navigator.clipboard.writeText()` is unavailable in the actual desktop
renderer, and only after a separate code gate:

- `desktop-app/src/shared/rpc.ts`
- `desktop-app/src/bun/desktopService.ts`
- `desktop-app/src/bun/desktopProjectClipboard.test.ts`

No other service or filesystem files are in scope. If the bridge requires a
different file, stop for a new file-by-file approval.

### Sprint Records

- `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/builder-evidence.md`
- Sprint 0170-specific entries in `planning/state.md`,
  `planning/decisions.md`, and `planning/questions.md`
- `planning/STATUS.json`

Do not edit prior-sprint evidence or unrelated planning history.

## Verification Commands

Run from `desktop-app`. First confirm that
`test-results\sprint0170-project-explorer` does not exist; if it does, stop and
choose a new unique path rather than overwriting it.

```powershell
bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0170-project-explorer
bun run typecheck
bun run test
bun run build:web
```

If the conditional native clipboard bridge is added, also run from
`desktop-app`:

```powershell
bun test src/bun/desktopProjectClipboard.test.ts
```

Run from the repository root:

```powershell
git diff --check
```

Automated harness results do not prove native Reveal or OS clipboard
operation. Record a separate direct desktop-host check for each, and record
the standard/narrow-width visual review. Do not claim other operating systems
passed unless they were actually tested.

## Notes

- Sprint 0169 owns directory-aware file operations and their atomicity,
  containment, Trash, and AMX import semantics. Sprint 0170 consumes that
  accepted behavior; it does not redefine it.
- The current UI exposes mostly file-specific operations. Extend the existing
  Explorer/workbench flow without changing unrelated Graph, search, count,
  expansion, project-menu, minimize/restore, or generated-output behavior.
- If the browser clipboard API exists but denies or fails a write, report that
  failure explicitly. Do not silently claim that the path was copied.
