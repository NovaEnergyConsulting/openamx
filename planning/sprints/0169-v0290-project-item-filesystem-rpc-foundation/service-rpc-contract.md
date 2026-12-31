# Sprint 0169 Service/RPC Contract

**Status:** Accepted by the Lead Developer on 2026-12-31 with the implementation
and Builder evidence. Sprint 0170 may use this contract, subject to its own
Builder code gate.

## Compatibility

The existing `duplicateProjectFile`, `moveProjectFile`,
`deleteProjectFile`, `listTrash`, and `restoreTrash` RPCs remain available with
their existing parameters and behavior. The project-item operations below are
additive. `listTrash` now also identifies each entry's `itemType`; existing
file entries retain their `kind`, path, and restore behavior.

## Operations

The shared declarations are:

```ts
interface TrashItem {
  id: string;
  path: string;
  itemType: "file" | "folder";
  kind: ProjectFileKind | "folder";
}

interface ProjectItemBatchRequest {
  paths: string[];
  destinationFolder: string;
}

interface ProjectItemOperationResult {
  state: WorkbenchState;
  warnings?: string[];
}
```

RPCs:

| Operation | Request | Result and behavior |
| --- | --- | --- |
| `renameProjectItem` | `{ path, name }` | `{ state, warnings? }`. Renames one visible file or folder within its current parent. `name` is a basename, at most 255 characters. A file's extension must remain unchanged. Renaming an item to its current name is a successful no-op. |
| `copyProjectItems` | `ProjectItemBatchRequest` | `{ state, warnings? }`. Copies each selected item into `destinationFolder`, retaining basenames. |
| `moveProjectItems` | `ProjectItemBatchRequest` | `{ state, warnings? }`. Moves each selected item into `destinationFolder`, retaining basenames. |
| `trashProjectItems` | `{ paths, confirmOutboundImports? }` | `{ state }`. Moves the complete selected files/folders to recoverable Trash. Retry with `confirmOutboundImports: true` only after `DESKTOP_CONFIRMATION_REQUIRED`. |
| `listTrash` | no parameters | `{ items: TrashItem[] }`, including file/folder type. |
| `restoreTrash` | `{ id }` | `{ state }`. Restores the entire file or folder payload to its recorded project-relative path. |

## Path and Selection Rules

- Item paths use normalized project-relative paths with `/` separators. An
  item path is non-empty and at most 1,024 characters. Absolute paths,
  backslashes, traversal segments, empty segments, hidden segments, ignored
  segments, control characters, and `:` are rejected.
- `destinationFolder: ""` explicitly means the project root. A non-empty
  destination must identify an existing visible project folder. The project
  root is not a valid source item.
- Direct operations on `.openamx`, other hidden root items, ignored
  directories, and symlink entries are rejected. Visible files include AMX,
  CSV, JSON, CSS, HTML output, PDF output, and DOCX output.
- A request contains 1–100 input paths. Exact duplicate paths are deduplicated;
  if a selected folder contains another selected path, the descendant is
  removed from the operation. More than 100 raw paths is rejected before
  deduplication.
- Batch copy/move destinations are unique and must not already exist. A
  duplicate basename in one destination rejects the whole batch. A folder
  cannot be copied or moved into itself or a descendant.
- Invalid requests return an explicit error message and do not mutate files.
  They currently use the general `DESKTOP_PROJECT` code; collisions use
  `DESKTOP_ITEM_COLLISION`.

## Recursive Filesystem Semantics

- Every selected folder operation includes its complete on-disk subtree,
  including hidden and unsupported descendants. No descendants are silently
  skipped. Regular files/directories and symlink entries are supported;
  nested symlinks are copied as links and are never traversed. Unsupported
  special filesystem entries reject the operation during preflight.
- A batch may contain at most 10,000 filesystem entries across its selected
  subtrees. Exceeding the limit rejects the operation before mutation and
  reports the 10,000-entry limit.
- Copy/move stages each item and any AMX rewrites before commit. Validation
  and destination collisions reject the entire request without partial
  mutation. Move revalidates source snapshots and destinations before commit,
  installs through same-volume renames, and restores earlier committed steps
  if a later step fails. Rollback and temporary-file cleanup failures are
  reported as `DESKTOP_ROLLBACK_FAILED`, naming affected paths.
- Trash similarly prepares metadata before moving any item and rolls back
  earlier moves if a later commit fails. A failed or colliding restore leaves
  its Trash payload available.
- Temporary backup/staging cleanup after an otherwise successful transfer
  is reported in `warnings`; it does not silently disappear. Non-AMX file
  contents have no size cap and are copied/hashed without loading the entire
  file into memory.

## AMX Imports and Open Documents

- AMX source files being copied or moved must have resolvable, contained,
  non-symlink `.amx` import targets. Unsafe, missing, or external targets in
  an operated AMX source reject the operation before mutation.
- Copies rewrite AMX files in the new copies so their relative imports still
  refer to the original project targets. Sources and outside importers are
  unchanged.
- Moves and renames rewrite moved AMX files for their new locations and
  rewrite affected external importers to the moved targets. The import scan
  is capped at 10,000 filesystem entries; reaching the cap rejects the
  operation before mutation. It does not follow symlinks and excludes the
  root `.openamx`, `.git`, and root directories named `node_modules`, `build`,
  `dist`, `artifacts`, `generated`, or `out`.
- The existing 2,000,000-character AMX document limit applies to AMX files
  parsed during import preflight.
- Dirty or conflicted open documents inside operated items block copy, move,
  rename, and Trash. A dirty or conflicted external importer blocks a move
  when it needs rewriting. Successful moves update open tab paths and
  rewritten buffer contents; Trash removes affected tabs and chooses another
  active tab if needed. Copies do not open new tabs.
- Import conflicts use `DESKTOP_CONFLICT`. Inbound imports block Trash with
  `DESKTOP_IMPORT_DEPENDENCY`. Outbound imports return
  `DESKTOP_CONFIRMATION_REQUIRED` until the caller confirms; one response
  aggregates the paths found by the preflight.

## Trash Metadata and Legacy Entries

- New Trash entries store a project-relative `path`, `deletedAt`, `itemType`
  (`"file"` or `"folder"`), and the file `kind` or `"folder"`, alongside the
  payload. Folder payloads are moved and restored as complete subtrees,
  including nested symlinks.
- Older file entries without `itemType` are interpreted as files using their
  existing file extension. Their stored path separator and metadata are not
  migrated; the item remains listable and restorable.
- `TrashItem.kind` is the existing `ProjectFileKind` for files and `"folder"`
  for directories. `itemType` is always present in newly returned list items.
- Restore requires the recorded parent folder to exist and the destination
  not to collide. A collision or other restore failure leaves the Trash
  payload intact. Existing editable-file deletion through
  `deleteProjectFile` is unchanged; the new batch Trash RPC also supports
  generated outputs and folders.

## Errors

| Code | Meaning |
| --- | --- |
| `DESKTOP_ITEM_COLLISION` | Existing or duplicate destination; no overwrite is performed. |
| `DESKTOP_CONFLICT` | A source/importer changed or an affected open document has a disk conflict. |
| `DESKTOP_IMPORT_DEPENDENCY` | At least one outside AMX importer depends on an item selected for Trash. |
| `DESKTOP_CONFIRMATION_REQUIRED` | Outbound AMX imports require confirmation before Trash. |
| `DESKTOP_ROLLBACK_FAILED` | A failed operation could not fully roll back or clean temporary paths; the message lists affected paths. |
| `DESKTOP_PROJECT` | Other validation or filesystem errors, with an explicit message. |

The contract applies only to the desktop service/RPC boundary. It does not
change Explorer UI behavior or authorize release, packaging, or distribution.
