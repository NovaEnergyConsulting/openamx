# Sprint 0169 Builder Handoff: V0.29.0 Project-Item Filesystem and RPC Foundation

You are the Builder for OpenAMX Sprint 0169. Establish the safe, typed
filesystem and RPC foundation required by Sprint 0170. Do not implement
Explorer UI integration in this sprint.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`
- `planning/STATUS.json`, `planning/ARCHITECT_BRIEFING.md`,
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- `planning/plan-openamxV29MasterSprintPlan.md`
- All four Sprint 0169 documents in this folder
- Sprint 0170's requirements, blueprint, acceptance, and handoff prompt
- `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/tests/rpc-contract-check.ts`,
  `desktop-app/src/bun/desktopCssEditor.test.ts`, and
  `desktop-app/package.json`

## Task Contract

- **objective:** Deliver an accepted typed desktop service/RPC contract and
  safe file/folder operations that Sprint 0170 can integrate without changing
  the current Explorer UI.
- **owns:** Only
  `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/bun/projectItemOperations.test.ts` (new), and
  `desktop-app/package.json` (register the new test; no dependency changes),
  plus this sprint's `service-rpc-contract.md`, `builder-evidence.md`, and
  Sprint 0169-specific planning/status entries.
- **must_not:** Do not edit Explorer/UI/Help/Playwright/harness files or
  Sprint 0170/0168 records. Do not follow symlinks, escape the active project,
  overwrite existing destinations, silently truncate subtrees, break current
  RPC callers, add dependencies, or claim release/platform approval. Do not
  edit any source, test, or package script before the code gate.
- **acceptance:** Meet every criterion in `acceptance.md`, including complete
  subtree semantics, atomic batch validation/rollback, AMX import and open
  document safeguards, Trash compatibility, passing verification, and
  Lead Developer acceptance of `service-rpc-contract.md`.
- **verification:** From `desktop-app`, run
  `bun test src/bun/projectItemOperations.test.ts`,
  `bun run test`, `bun run typecheck`, and `bun run build:web`. From the
  repository root, run `git diff --check`. Record exact results and test
  counts in `builder-evidence.md`.

## Mandatory Builder Code Gate

Before editing any source, test, or package-script file, present the exact
file-by-file implementation plan, scope guards, and acceptance criteria for
the proposed stage. Wait for explicit Lead Developer approval of that plan.
Approval of this sprint pack is not approval to edit code. If later evidence
requires a new file or broader behavior, stop and request a new gate first.

## Execution Notes

- Keep current single-item RPC behavior working until Sprint 0170 integrates
  the new contract.
- Normalize selected folder/descendant overlap to the top-level selected
  subtree. Process each folder's full on-disk subtree, including hidden and
  unsupported descendants; preserve nested symlinks without following them.
- Preflight the complete batch, imports, document state, and destinations
  before mutation. Preserve existing paths and data on validation failures;
  stage and roll back commit steps, reporting rollback failures explicitly.
- Keep folder-copy AMX imports resolving to their original project targets.
  Moving items must preserve affected internal and external relative imports.
- Preserve old file Trash entries; record folder/file metadata and prove
  complete folder restore. Do not add UI work to make this contract easier.
- Write the final operation types, result shapes, error codes, compatibility
  behavior, recursive semantics, limits (if any), and atomicity guarantees to
  `service-rpc-contract.md`. Do not mark the contract accepted on the Lead
  Developer's behalf.

## Closeout

Record the exact changed files, revision, environment, approved code-gate
stages, commands and counts, contract details, deviations, and residuals in
`builder-evidence.md`. Ask the Lead Developer to accept or reject the final
contract and implementation. Sprint 0170 remains blocked until that
acceptance and evidence exist. Leave `planning/STATUS.json` at the sprint's
appropriate gate; do not imply release or distribution authority.
