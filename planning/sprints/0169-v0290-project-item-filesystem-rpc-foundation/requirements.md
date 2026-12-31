# Sprint 0169 Requirements: V0.29.0 Project-Item Filesystem and RPC Foundation

## Document Status and Dependency

This is the first implementation sprint in the V0.29.0 sequence and has no
V0.29 sprint dependency. Sprint 0168 and V0.28.1 are closed; their waived
verification residuals are not carried into this work.

Sprint 0170 has already been planned, but its implementation is hard-gated on
this sprint's accepted service/RPC contract and Builder evidence. Do not start
Sprint 0170 against provisional service semantics.

## Objective

Establish a safe, typed desktop service/RPC contract and implementation for
project-contained file and folder operations that Sprint 0170 can use for
Explorer integration without changing the current Explorer UI in this sprint.

## Inputs

- Product and architecture authority:
  `planning/plan-openamxV29MasterSprintPlan.md`.
- Current project record: `planning/ARCHITECT_BRIEFING.md`,
  `planning/STATUS.json`, `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md`.
- Existing boundary and service:
  `desktop-app/src/shared/rpc.ts` and
  `desktop-app/src/bun/desktopService.ts`.
- Existing service regression patterns:
  `desktop-app/tests/rpc-contract-check.ts`,
  `desktop-app/src/bun/desktopCssEditor.test.ts`, and
  `desktop-app/package.json`.
- Sprint 0170's planned consumer and dependency gate:
  `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/`.

## In Scope

### Typed Project-Item Service Contract

- Define and implement typed service/RPC operations for renaming, copying,
  moving, and moving items to recoverable Trash, including batch requests where
  applicable; extend Trash listing and restore to support directories.
- Keep operation paths project-relative, bounded, and normalized. Validate
  the complete request against the active project before changing files.
- Record the final accepted request/result types, operation names, path
  conventions, error behavior, compatibility rules, and filesystem guarantees
  in `service-rpc-contract.md` in this sprint folder. Sprint 0170 must be able
  to use that document without inferring service behavior from implementation.
- Preserve existing RPC method signatures and behavior needed by the current
  Explorer until Sprint 0170 integrates the new contract. New batch behavior
  must not require UI changes in this sprint.

### File and Folder Operations

- Support visible files of every currently listed kind, including generated
  HTML, PDF, and DOCX outputs, and visible folders. Rename changes only a
  file's basename and preserves its extension; a folder may be renamed.
- Copy and move one or more selected items into a project folder, retaining
  their basenames. The service must handle duplicate and overlapping source
  paths safely; normalize selected ancestor/descendant overlaps to the
  top-level selected subtree before applying a batch.
- Folder copy, move, and Trash include the complete on-disk subtree, including
  hidden and unsupported descendants. Preserve symlink entries as links and
  never follow them. A symlink itself is not an eligible visible source.
- Reject attempts to operate on the project root, `.openamx` metadata,
  unsupported root-level hidden items, paths outside the project, invalid
  paths, and folder moves into the folder itself or one of its descendants.
- Never overwrite a destination. Reject invalid or colliding batches before
  mutation. A failed validation or operation must not silently leave a partial
  batch; stage changes and roll back committed changes when a later commit
  step fails, reporting rollback failures explicitly.
- Do not silently truncate recursive work. If a documented resource or
  execution limit is necessary, reject the operation before mutation, report
  the limit explicitly, and record and test the limit in
  `service-rpc-contract.md`.

### AMX Imports, Open Documents, and Trash

- For moves, preserve relative AMX imports for moved modules and affected
  internal or external importers. For copies, rewrite AMX imports in the
  copies to continue resolving to their original project targets; do not alter
  the source files.
- Preflight import changes and filesystem changes together. Reject an
  operation if a required rewrite cannot be completed safely. Preserve
  existing dirty-buffer and disk-conflict protections for every affected
  open document.
- Preserve inbound-import protection for Trash operations. Surface outbound
  import confirmation requirements through the service response so Sprint
  0170 can show a single user confirmation.
- Store enough metadata to list and restore a trashed file or directory.
  Restoring a directory restores its full subtree. Continue to read and
  restore existing file Trash entries without destructive migration.
- Keep active document, tab, and workbench state coherent after renames,
  moves, and Trash operations. Preserve existing generated-output external
  open behavior.

### Regression Coverage

- Add focused temporary-project service tests for file and folder operations,
  full-subtree behavior, symlinks, AMX import handling, conflicts, collision
  and unsafe-path rejection, batch failure atomicity, and file/folder Trash
  restoration.
- Include the focused service test file in the desktop `bun run test` script.
- Keep test fixtures isolated in temporary directories; do not read or mutate
  user project content.

## Out of Scope

- Explorer selection, drag-and-drop, inline rename UI, clipboard state or
  shortcuts, delete dialogs, Reveal, Copy Path, and workbench visual changes;
  Sprint 0170 owns these.
- Changes to Project Explorer Help, Playwright workflow UI tests or mocks,
  VS Code, the AMX language/runtime, project serialization/discovery, or
  unrelated desktop services.
- New dependencies, broad refactors, packaging, release metadata, publication,
  deployment, distribution, certification, or platform-readiness claims.
- Reopening Sprint 0168 or V0.28.1's explicitly waived residuals.

## Constraints

- Keep filesystem authority in the Bun desktop service; do not add filesystem
  access to the webview.
- Keep the current UI's existing RPC callers working until Sprint 0170
  replaces or extends them.
- Before any source, test, or package-script edit, present a file-by-file
  implementation plan, scope guards, and acceptance criteria, then wait for
  explicit Lead Developer approval. Approval of this pack is not code
  approval.
- Report filesystem, import, and rollback failures explicitly. Do not convert
  failed or incomplete operations into success-shaped responses.
- Sprint 0169 acceptance does not authorize release or distribution.
