# Sprint 0172 Blueprint: V0.29.0 Acceptance Residual Investigation and Repair

## Approach

1. **Establish provenance.** Record `git rev-parse HEAD`, worktree status,
   Bun/Node versions, and the identity shown by the current desktop build.
   Stop direct acceptance if the app is not demonstrably built from this
   checkout.
2. **Reproduce independently.** From `desktop-app`, run the four failing UI
   tests individually with one worker and unique output directories. Preserve
   each first result. For every failure, identify the failed assertion and
   inspect the relevant behavior before deciding whether the product, test,
   harness, or environment is at fault.
3. **Handle the native Graph prerequisite honestly.** Confirm that both
   `OPENAMX_NATIVE_CDP_URL` and `OPENAMX_ELECTROBUN_BUILD_FOLDER` point to an
   approved, current test target. Run the native test only when that target is
   available. Do not alter the test to turn missing infrastructure into a
   pass; record it as blocked if prerequisites cannot be obtained.
4. **Trace nested Reveal.** Follow the listed item from the Explorer selection
   through its RPC request to `openProjectItem` and the current project-file
   listing. Compare canonical project-relative paths on Windows, then check
   containment and native reveal behavior. Reproduce both root and nested
   Reveal on a disposable project. Do not assume the source of the
   “no longer listed” error before establishing it.
5. **Stop at the code gate.** Before any source or test edits, send the Lead
   Developer the reproduction evidence, causal explanation, exact proposed
   files, scope guards, and acceptance checks. Wait for explicit approval of
   that plan. If the cause requires files outside the bounded ownership list
   or changes accepted product behavior, stop and request a replan.
6. **Repair only proven causes.** Implement the approved minimal change and
   focused regression coverage. Keep accepted Explorer behavior, path safety,
   and existing assertions intact. Record unrelated or unproven failures
   without opportunistic fixes.
7. **Complete host checks.** On Windows, use a disposable project to verify
   Reveal for root and nested items, supported narrow width, keyboard
   selection, and the accepted same-dialog outbound-import warning with a
   second explicit confirmation. Record what was directly observed and what
   remains blocked.
8. **Verify and report.** Rerun focused tests, the full UI suite, desktop
   tests, typecheck, web build, and theme suite using new output locations.
   Record actual counts, skips, warnings, and any blockers. Update planning
   records consistently; recommend V0.29.0 closeout only when its gate is
   supported by evidence or explicit Product Owner dispositions.

## Files and Ownership

Builder closeout records:

- `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

Potential source/test files, subject to the separate code gate:

- `desktop-app/src/bun/desktopService.ts`
- `desktop-app/src/mainview/App.vue`
- `desktop-app/src/mainview/components/CommandPalette.vue`
- `desktop-app/src/mainview/components/HelpCenterDialog.vue`
- `desktop-app/src/mainview/components/ProjectExplorer.vue`
- `desktop-app/src/mainview/components/help-content.json`
- `desktop-app/tests/rpc-contract-check.ts`
- `desktop-app/tests/ui/command-palette.pw.ts`
- `desktop-app/tests/ui/diagram-playback.pw.ts`
- `desktop-app/tests/ui/help-center.pw.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`
- `desktop-app/tests/ui/project-explorer-workflows.pw.ts`
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`

The native Graph test is an investigation and verification input, not an
authorization to modify it or its configuration to bypass missing host
prerequisites. If a supported fix requires any other file, stop and request a
revised approval before editing it.

## Verification Commands

Run from `desktop-app`. Confirm each named output directory is absent first:

```powershell
bun run test:ui --workers=1 tests/ui/command-palette.pw.ts --output test-results\sprint0172-command-palette
bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts --grep "desktop preview bridge reports frame diagnostics in the active token-bound lifecycle" --output test-results\sprint0172-diagram-playback
bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center
bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and move operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document
bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --grep "Reveal handles every selection and Copy Path reports clipboard outcomes" --output test-results\sprint0172-reveal-workflow
bun run test:ui --workers=1 tests/ui/project-graph-native.pw.ts --output test-results\sprint0172-native-graph
bun test src/bun/projectItemOperations.test.ts
bun run test
bun run typecheck
bun run build:web
bun run test:ui --workers=1 --output test-results\sprint0172-ui-full
bun run test:theme --output test-results\sprint0172-theme
```

The native Graph command requires a verified current native test host/build and
both documented environment variables. Do not run it as a Vite-only test or
reuse an unverified historical package. If unavailable, record it as blocked.

For direct Windows acceptance, run from `desktop-app`:

```powershell
bun run dev
```

Record the exact revision/build identity, actual host dimensions, fixture
operations, and separate results for Reveal, keyboard selection, narrow
width, and the import-warning retry. From the repository root, run:

```powershell
git diff --check
```

## Plan Correction

Sprint 0171's briefing says “None — the plan held.” No amendment to the
V0.29.0 master plan or Sprint 0171 acceptance files is proposed. This pack
turns the recorded follow-up into an explicit, gated investigation and repair
sprint without changing the accepted service or product contract.
