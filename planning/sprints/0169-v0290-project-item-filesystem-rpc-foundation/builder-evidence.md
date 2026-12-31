# Sprint 0169 Builder Evidence

**Status:** Implementation and automated verification complete. The Lead
Developer accepted `service-rpc-contract.md` and the implementation on
2026-12-31. Sprint 0170 may use the accepted contract, subject to its own
Builder code gate.

## Revision and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-v0.29`
- HEAD at start and during verification: `88ade51f31b0e2f7ba368b6a6b0743e4832b2009`
- Environment: Windows; Bun `1.4.5`; Node `v24.13.1`
- No commit was created. The worktree already contained uncommitted Sprint
  0169 Architect Pack changes before Builder implementation. The original
  `requirements.md`, `blueprint.md`, `acceptance.md`, and `handoff-prompt.md`
  were left unchanged.

## Code-Gate Approval and Scope

On 2026-12-31, before editing source, test, or package-script files, the
Builder presented the file-by-file implementation plan, scope guards, and
acceptance target. The Lead Developer explicitly approved that exact plan in
this session. Only the approved RPC, desktop service, focused test, desktop
test script, Sprint 0169 contract/evidence, and Sprint 0169 planning/status
records were changed within the implementation scope. The required
`planning/ARCHITECT_BRIEFING.md` Builder snapshot was also refreshed; that
planning-only update did not expand the source/test/package scope.

No Explorer/UI, Help, Playwright, workflow-harness, VS Code, AMX runtime,
dependency, lockfile, packaging, release, Sprint 0170, or Sprint 0168 file was
changed. Tests used temporary project directories and did not access user
project contents.

## Builder-Owned File List

- `desktop-app/src/shared/rpc.ts`
- `desktop-app/src/bun/desktopService.ts`
- `desktop-app/src/bun/projectItemOperations.test.ts` (new)
- `desktop-app/package.json`
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md` (new; draft pending acceptance)
- `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/builder-evidence.md` (new)
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

The separately prepared four Sprint 0169 Architect Pack documents were
present before implementation and were not edited by the Builder.

## Implementation Summary

- Added typed, additive rename, batch copy, batch move, and batch Trash RPCs.
  Existing single-file RPC signatures remain available.
- Added visible-file and folder path validation, duplicate/ancestor selection
  normalization, non-overwriting destination checks, full-subtree staging,
  symlink-preserving traversal, AMX import rewriting, open-document conflict
  checks, rollback reporting, and directory-aware Trash list/restore.
- Kept legacy file Trash metadata readable/restorable, including its original
  Windows-native path separators.
- Added five temporary-project regressions and registered the focused file in
  `bun run test`. Covered visible file kinds, copied/moved folder contents,
  hidden and unsupported descendants, file/directory symlinks, AMX imports,
  dirty/conflicted tabs, invalid/colliding batches, resource limits, Trash
  confirmation/dependency protection, folder restore, and legacy file restore.
- Limits recorded and tested in the contract: 100 raw batch paths, 10,000
  entries per recursive item operation, 10,000 entries per AMX import scan,
  1,024-character item paths, 255-character rename basenames, and the existing
  2,000,000-character AMX text limit. Work is rejected before mutation when
  these operation limits are exceeded; recursive content is never silently
  truncated.

## Verification Evidence

Final successful commands:

| Working directory | Exact command | Result |
| --- | --- | --- |
| `desktop-app` | `bun test src/bun/projectItemOperations.test.ts` | Exit 0; 5 passing, 0 failing; 103 expectations. |
| `desktop-app` | `bun run test` | Exit 0; Bun reported 14 passing, 0 failing, 219 expectations across 3 files. The subsequent `tests/rpc-contract-check.ts` completed and printed its typed RPC, service, workflow, Trash, serialization, and pipeline success messages. |
| `desktop-app` | `bun run typecheck` | Exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` completed. |
| `desktop-app` | `bun run build:web` | Exit 0; offline diagram runtime check passed 11 inputs; Vite transformed 4,130 modules; guide resources, worker, Sharp runtime, and PDF fonts staged. Vite emitted its existing non-fatal advisory for a minified chunk over 500 kB. |
| repository root | `git --no-pager diff --check` | Exit 0; no whitespace errors. This command was rerun after the evidence and briefing edits. |

Resolved validation findings:

- The first focused run expected POSIX symlink separators; Windows returned
  the preserved native separator. The regression now compares against the
  platform-native link text. A subsequent run found the operation's own
  staging directory in its AMX inventory recheck; the recheck now excludes
  only that active staging directory. The final focused run passed.
- The first full desktop test run exposed that new Trash path validation
  filtered legacy Windows-native paths. Validation was adjusted to accept the
  historical separators without migrating stored metadata. The final full
  suite passed.
- The first typecheck found a test fixture's inferred `Map` value type was
  too narrow. The fixture now declares `Map<string, string | Buffer>`; the
  final typecheck passed.

## Residuals and Acceptance

- Commit-stage filesystem failure injection was not run. Focused tests prove
  invalid/colliding batch preflight leaves sources and destinations unchanged;
  the implementation also stages commits, rolls back earlier moves/import
  rewrites on later commit failure, and reports rollback failures as
  `DESKTOP_ROLLBACK_FAILED`. A forced mid-commit failure remains unverified;
  the Lead Developer accepted the implementation with this residual visible.
- No live Explorer/UI, native host, packaging, release, distribution, or
  platform-readiness verification was performed or implied.
- Sprint 0169 was accepted and closed by the Lead Developer on 2026-12-31.
  Sprint 0170 can proceed to its own Builder code gate using the accepted
  contract; acceptance does not authorize release or distribution.

## Plan Corrections

The plan's legacy Trash compatibility requirement did not explicitly call out
that existing Windows Trash metadata stores native backslashes. The existing
RPC regression caught the incompatibility; the Builder preserved the old
separator form without migrating entries. No acceptance criterion or sprint
scope changed.
