# Architect Briefing — Sprint 0169

## Where things stand

The desktop now has a tested service for renaming, copying, moving, and safely recovering project files and folders. The Lead Developer accepted the service contract and implementation, and the automated checks pass. Sprint 0170 may use this contract after its own Builder approval gate; no release is authorized.

## Executive summary

**Business outcome**: A typed desktop service/RPC foundation is implemented for project-item operations, including complete folder handling, AMX import safeguards, and directory-aware Trash.

**Current focus**: Begin Sprint 0170 planning and implementation only after its own Builder code gate.

**What is proven**: Five focused project-item tests pass; the desktop suite reports 14 passing and 0 failing; typecheck and the desktop web build pass. Legacy file Trash entries remain listable and restorable.

**What is not live**: Explorer UI integration belongs to Sprint 0170 and has not started. The real desktop UI, native host behavior, packaging, release, and distribution were not verified or authorized.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Approved implementation code gate | passed | Lead Developer approved the file-by-file implementation plan before source/test/package-script edits. |
| Automated verification | passed | Focused service tests, desktop test/RPC suite, typecheck, and web build all pass. |
| Contract and implementation acceptance | passed | Lead Developer accepted the service/RPC contract and implementation on 2026-12-31. |
| Sprint 0170 contract dependency | passed | Sprint 0170 may use the accepted contract, subject to its own code gate. |
| UI/native/release verification | attention | Not in Sprint 0169 scope and not performed. |

## Current status

Sprint 0169 implementation and automated verification were accepted by the
Lead Developer on 2026-12-31. `planning/STATUS.json` records
`sprint-closed` for Sprint 0169. This closes development only; no release or
distribution approval follows.

## Since last sprint

V0.28.1 and Sprint 0168 remain closed with their accepted residuals unchanged.
Sprint 0169 adds the V0.29.0 filesystem/RPC foundation and focused temporary
project tests. Existing Explorer calls remain available, while UI integration
is deferred to Sprint 0170 and remains hard-gated on this contract.

## Architecture / file map

- `desktop-app/src/shared/rpc.ts`: additive project-item request/result and
  Trash item types.
- `desktop-app/src/bun/desktopService.ts`: validation, staging, filesystem
  operations, import rewriting, document-state updates, rollback reporting,
  and directory-aware Trash.
- `desktop-app/src/bun/projectItemOperations.test.ts`: focused temporary
  project regressions; registered in `desktop-app/package.json`.
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`:
  Builder draft for Sprint 0170; acceptance is pending.
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/builder-evidence.md`:
  code-gate, file list, validation outcomes, and residuals.

## Decisions

- Keep the current single-file RPC signatures; add `renameProjectItem`,
  `copyProjectItems`, `moveProjectItems`, and `trashProjectItems`.
- Use the empty string as the explicit project-root destination. Normalize
  duplicate and ancestor/descendant selections before batch execution.
- Reject over-limit operations before mutation: at most 100 input paths and
  10,000 entries per recursive operation or AMX import scan.
- Preserve legacy Trash metadata, including existing Windows-native path
  separators. New folder entries identify themselves as folders.
- The exact operation types and error contract are in the Builder draft and
  are not accepted until the Lead Developer records acceptance.

## Risks / watch-items

- A forced mid-commit filesystem failure was not injected. Tests verify that
  invalid and colliding batches make no partial changes; rollback and
  explicit rollback-error paths are implemented but remain unexercised by a
  commit-failure injection test. The Lead Developer accepted this visible
  residual.
- Sprint 0170 must preserve the accepted contract. If implementation
  evidence requires changing it, stop for Architect review.
- The production build reports a non-fatal large-chunk advisory. No UI,
  native-host, packaging, or platform-readiness claim is made.

## Open questions for the Architect

No open product-behavior question remains for Sprint 0169. If Sprint 0170
implementation evidence requires changing the accepted service contract, the
Architect should replan before the UI is adapted.

## Validation / test status

**Tests:** 14 passing, 0 failing.

- Focused project-item test file: 5 passing, 0 failing; 103 expectations.
- Desktop test command: 14 passing, 0 failing; 219 expectations across 3 Bun
  test files. The RPC contract-check script also completed successfully.
- Typecheck and desktop web build passed. The build's >500 kB chunk advisory
  was non-fatal.

## Evidence

The exact commands, working directories, exit/results, counts, environment,
resolved validation findings, and residuals are recorded in this sprint's
[`builder-evidence.md`](sprints/0169-v0290-project-item-filesystem-rpc-foundation/builder-evidence.md).
The evidence's root `git diff --check` command was rerun after the briefing
and evidence edits.

## Plan corrections

The plan required legacy Trash compatibility but did not name the existing
Windows-native path separators. The existing RPC regression exposed that
detail; the Builder preserved the stored path format without migration. No
scope or acceptance criterion changed.

## Recommended next Architect action

**Do**: Start Sprint 0170 using the accepted Sprint 0169 contract, and present
its own file-by-file Builder code gate before implementation.

**Owner**: Architect and Lead Developer.

**Decision**: Sprint 0169 is accepted and closed; Sprint 0170's service
contract dependency is satisfied. The Sprint 0170 code gate and release
boundary remain in force.
