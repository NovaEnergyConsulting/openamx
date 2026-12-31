# Sprint 0171 Blueprint: Integrated Desktop Acceptance and V0.29.0 Closeout

## Approach

1. **Establish the baseline.** Read the accepted Sprint 0169 contract and
   evidence, Sprint 0170 acceptance and evidence, current briefing, and
   package scripts. Confirm the checkout being tested and use the current
   repository state; do not rely on the historical revisions in prior
   evidence.
2. **Run focused regressions first.** Run the project-item service test and
   focused Explorer workflow. Use new, absent output directories. Confirm the
   delete-warning regression exercises the accepted sequence: the first
   request returns `DESKTOP_CONFIRMATION_REQUIRED`, the same dialog displays
   the exact warning, and only a second explicit confirmation retries with
   `confirmOutboundImports: true`.
3. **Run desktop verification.** Run typecheck, the Bun unit/RPC suite, web
   build, full UI suite, and theme suite. Record each command's working
   directory, exit status, test counts, and any warnings or skipped checks.
4. **Perform direct host acceptance.** Launch the current desktop worktree
   with `bun run dev` from `desktop-app`. On the available Windows host, review
   the Explorer at standard and narrow supported widths. Use a safe test
   project to exercise keyboard selection, context menus, rename, drag/drop,
   confirmation, folder restore, and the warning/re-confirmation flow. Then
   separately smoke-test native Reveal and OS clipboard Copy Path. Record
   observations and tested host; do not treat harness results as native
   evidence or generalize Windows results to other platforms.
5. **Disposition findings honestly.** Compare actual evidence with Sprint
   0170's baseline and Sprint 0171's acceptance criteria. If a regression is
   found, or a required check is blocked or unrun, preserve the evidence and
   do not claim a clean closeout. Follow-up defects belong to a sprint after
   0171 unless the Product Owner explicitly dispositions them.
6. **Close planning records.** Write `builder-evidence.md` with the exact
   file list, revision, environment, commands, counts, direct observations,
   limitations, and acceptance result. Update planning status and the
   briefing consistently. Do not claim release, distribution, or certification.

## Files to Update

Builder-owned closeout records:

- `planning/sprints/0171-v0290-integrated-desktop-acceptance-closeout/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

Do not modify source, tests, harness, Help, package scripts, Sprint 0169/0170
evidence, or the V0.29.0 master plan during this acceptance sprint. If
verification exposes a need for those changes, record the evidence and
request a later sprint.

## Verification Commands

Run from `desktop-app`; confirm each output directory is absent before use:

```powershell
bun test src/bun/projectItemOperations.test.ts
bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0171-project-explorer
bun run typecheck
bun run test
bun run build:web
bun run test:ui --output test-results\sprint0171-ui-full
bun run test:theme --output test-results\sprint0171-theme
```

For direct desktop-host checks, run from `desktop-app`:

```powershell
bun run dev
```

Run from the repository root:

```powershell
git diff --check
```

Record the focused-suite and full-suite test counts separately. The Sprint
0170 reference results were 13 passing focused Explorer tests and 14 passing
desktop tests; explain any changed counts. A non-fatal build advisory is not
a test failure, but must be recorded. Do not overwrite existing Playwright
artifacts.

## Plan Correction Carried Forward

The outbound-import warning timing was underspecified in the Sprint 0170
pack and resolved by the Lead Developer during implementation. Sprint 0171
must explicitly verify the resolved same-dialog, second-confirmation flow
described above. No service or product behavior is being redefined.
