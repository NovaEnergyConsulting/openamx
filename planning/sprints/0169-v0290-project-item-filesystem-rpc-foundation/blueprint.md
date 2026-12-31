# Sprint 0169 Blueprint: V0.29.0 Project-Item Filesystem and RPC Foundation

## Approach

1. **Establish the current boundary.** Read the existing RPC schema and
   desktop service implementation, current Explorer callers, file-operation
   regressions, Trash metadata, import rewriting, path guards, and desktop
   test scripts. Preserve the current user-facing behavior while adding the
   backend capability.
2. **Define the consumer contract first.** Add precise typed operations and
   results for single-item rename and batch copy, move, and Trash, plus
   directory-aware Trash list/restore. Use project-relative item identities,
   an explicit destination-folder meaning, and errors the UI can distinguish
   (including collision, conflict, dependency protection, and confirmation
   required). Keep existing RPC methods compatible until Sprint 0170
   integrates the contract.
3. **Centralize safety checks.** Validate all source and destination paths
   against the active project; reject root/metadata operations, traversal,
   unsupported visible sources, invalid targets, collisions, self/descendant
   moves, and duplicate work. Normalize overlapping selected paths to their
   top-level selected subtrees. Use `lstat`-aware traversal so nested symlinks
   are preserved as links and never followed.
4. **Preflight and stage operations.** Resolve every source, target, affected
   AMX import, open-document dirty/conflict state, and Trash action before
   mutation. Stage copies and rewritten text before commit. Commit the
   filesystem and import rewrites as one batch; roll back committed steps if a
   later commit step fails. Keep errors explicit if recovery itself fails.
   Recursive work must include all descendants; any operational limit must
   reject explicitly before mutation and be recorded in the contract.
5. **Preserve import and tab integrity.** For moves, calculate changed
   relative imports for all affected AMX files, including importers outside
   moved subtrees. For copies, rewrite copied AMX files to resolve to their
   same original project targets and leave originals unchanged. Update or
   protect open tabs consistently with current dirty/conflict behavior.
6. **Extend Trash compatibly.** Add file/directory metadata without breaking
   old file Trash entries. Move complete folder payloads without traversing
   symlinks; restore the complete directory subtree and preserve the Trash
   item when restore collides or otherwise fails.
7. **Add focused service tests.** Use temporary projects covering visible
   file kinds, empty and populated folders, hidden/unsupported descendants,
   symlinks, imports, dirty/conflict guards, collisions, unsafe paths, batch
   failures, legacy Trash entries, and full folder restore. Add the test file
   to the desktop `test` script; add no dependency.
8. **Publish the handoff contract and evidence.** Write
   `service-rpc-contract.md` with final types and guarantees, and
   `builder-evidence.md` with exact changed files, approved code-gate stages,
   commands, outcomes, counts, and residuals. Sprint 0170 cannot begin until
   the Lead Developer accepts this contract and evidence.

## Files to Update

### Service, RPC, and Tests

- `desktop-app/src/shared/rpc.ts`
- `desktop-app/src/bun/desktopService.ts`
- `desktop-app/src/bun/projectItemOperations.test.ts` (new focused service
  regression file)
- `desktop-app/package.json` (include the new service test in `test`; no
  dependencies or lockfiles)

Do not edit Explorer components, `App.vue`, UI styles, Help content,
Playwright files, or the workflow harness in Sprint 0169. If an additional
source or test file proves necessary, stop and request a new code gate before
editing it.

### Sprint Records

- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/builder-evidence.md`
- Sprint 0169-specific entries in `planning/state.md`,
  `planning/decisions.md`, and `planning/questions.md`
- `planning/STATUS.json`

Do not edit Sprint 0170 artifacts, Sprint 0168 evidence, or unrelated
planning history.

## Verification Commands

Run from `desktop-app`:

```powershell
bun test src/bun/projectItemOperations.test.ts
bun run test
bun run typecheck
bun run build:web
```

Run from the repository root:

```powershell
git diff --check
```

Record working directory, exact command, result, and test counts for each
command in `builder-evidence.md`. Do not claim UI, native Reveal/clipboard,
packaging, or platform verification in this service-only sprint.

## Notes

- Sprint 0169 owns the service and filesystem guarantees; Sprint 0170 owns
  their Explorer integration. Keep the implementation and contract additive
  with respect to current UI calls.
- A folder's visible row may contain hidden or unsupported descendants.
  Recursive operations must process those descendants without displaying them
  as independent Explorer items.
- The accepted contract is a required Sprint 0170 input, not a provisional
  suggestion. If implementation evidence requires changing a product
  guarantee in `requirements.md`, stop for an Architect replan.
