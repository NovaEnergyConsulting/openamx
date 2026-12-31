# Sprint 0171 Acceptance: Integrated Desktop Acceptance and V0.29.0 Closeout

Sprint 0171 is complete when all of the following are true:

1. Sprint 0169's accepted filesystem/RPC contract and Sprint 0170's completed
   Explorer integration are read as the baselines. Acceptance uses the
   current checkout and records its revision and environment.
2. `bun test src/bun/projectItemOperations.test.ts` passes from `desktop-app`.
   The focused project-item Playwright workflow passes using a unique,
   previously absent output directory. Exact commands and counts are recorded.
3. `bun run typecheck`, `bun run test`, `bun run build:web`, the full
   `bun run test:ui` suite, and `bun run test:theme` complete from
   `desktop-app`. The exact commands, exit statuses, test counts, warnings,
   and any blocked or unrun checks are recorded. Existing test artifacts are
   not overwritten.
4. The outbound-import warning behavior matches the Sprint 0170 resolution:
   `DESKTOP_CONFIRMATION_REQUIRED` keeps the same in-app dialog open, displays
   the exact service warning, and requires a second explicit confirmation
   before retrying with `confirmOutboundImports: true`. No second dialog or
   implicit confirmation occurs. Record the workflow regression evidence.
5. Direct review of the real desktop Explorer at standard and narrow
   supported workbench widths is recorded. It covers keyboard selection,
   context menus, rename, drag/drop, delete confirmation, and restored folder
   contents using a safe test project.
6. Native Reveal and OS clipboard Copy Path are smoke-tested in the desktop
   host and recorded separately from Playwright results. The evidence names
   the tested host OS; untested platforms are not reported as passing.
7. Any defects, blocked checks, unrun checks, and residuals are explicitly
   listed. A regression discovered during acceptance is not silently waived
   or repaired out of scope; it is routed to follow-up work after Sprint 0171
   unless the Product Owner explicitly dispositions it.
8. `builder-evidence.md`, `planning/state.md`, `planning/decisions.md`,
   `planning/questions.md`, `planning/STATUS.json`, and
   `planning/ARCHITECT_BRIEFING.md` consistently report the observed result.
   V0.29.0 development is marked closed only if no known regression remains
   or each remaining one has an explicit Product Owner disposition.
9. From the repository root, `git diff --check` passes.

Sprint 0171 closeout does not authorize packaging, publication, deployment,
distribution, certification, or release.
