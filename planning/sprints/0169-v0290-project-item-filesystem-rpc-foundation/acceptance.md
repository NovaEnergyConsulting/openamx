# Sprint 0169 Acceptance: V0.29.0 Project-Item Filesystem and RPC Foundation

Sprint 0169 is complete when all of the following are true:

1. `service-rpc-contract.md` records the final accepted RPC operations,
   request/result types, relative-path rules, operation errors, compatibility
   behavior, recursive-item semantics, Trash metadata, and batch guarantees
   precisely enough for Sprint 0170 to integrate without guessing.
2. Existing Explorer RPC callers continue to work with their existing
   behavior. The new operations support rename, batch copy/move, Trash,
   directory-aware list/restore, and all currently visible file kinds,
   including generated outputs.
3. Folder copy, move, Trash, and restore include the complete subtree,
   including hidden and unsupported descendants. Nested symlink entries are
   preserved as links and are never followed; a symlink itself is not
   accepted as a visible source.
4. Project-root and `.openamx` metadata operations, traversal/out-of-project
   paths, invalid batches, existing-target collisions, and self/descendant
   folder moves are rejected without overwriting or partial mutation.
   Overlapping source selections are reduced to the top-level selected
   subtree before execution.
5. Batch operations preflight and stage every selected item and affected
   import. Validation failures leave all affected sources and destinations
   unchanged; a commit failure rolls back prior commit steps or reports any
   rollback failure explicitly.
6. Moving AMX files or folders keeps affected internal and external relative
   imports resolving. Copying AMX files or folders rewrites copies to retain
   their original project targets and leaves originals unchanged. Unsafe
   rewrites, dirty buffers, and disk conflicts prevent the operation without
   partial changes.
7. Inbound AMX dependencies remain protected for Trash operations, and
   outbound imports produce a confirmation-required response. Trashed folders
   restore with their entire subtree; existing file Trash metadata remains
   listable and restorable. Failed restore/collision leaves the Trash payload
   intact.
8. Renames, moves, and Trash operations keep open-document, tab, and
   workbench state coherent. Generated-output opening remains unchanged.
9. Focused temporary-project tests cover the requirements above, and the new
   service regression file is included in `bun run test`.
10. From `desktop-app`, `bun test src/bun/projectItemOperations.test.ts`,
    `bun run test`, `bun run typecheck`, and `bun run build:web` pass. From
    the repository root, `git diff --check` passes. Exact results and counts
    are recorded in `builder-evidence.md`.
11. `builder-evidence.md` records the exact changed-file list, revision,
    environment, code-gate approvals, verification outcomes, and residuals.
    The Lead Developer accepts the implementation and the contract for use by
    Sprint 0170.

No Explorer UI completion, release, packaging, distribution, or platform
certification is implied.
