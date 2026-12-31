# Architect Briefing — Sprint 0172 Builder Handoff

## Where things stand

Windows could reveal root files but not a file inside a folder; the path mismatch is now fixed in code and its service test passes. Several old UI checks expected labels or Help text the app no longer shows, and those focused checks now pass. One rename check still fails after two repair attempts, so work stopped for a replan and V0.29.0 remains open.

## Executive summary

**Business outcome**: The nested Reveal defect has an approved, narrowly scoped fix and passing RPC regression coverage; native retest is still pending.

**Current focus**: Replan the active-document rename regression, which remains failing after two focused attempts.

**What is proven**: The desktop unit/RPC suite and typecheck pass. The command-palette and corrected Help tests pass. On the current Windows host, root Reveal and AMXD011 runtime reporting worked; nested Reveal failed before the code change.

**What is not live**: Sprint 0172 is not closed. V0.29.0 integrated acceptance, native Graph, narrow-width review, keyboard selection, and the direct outbound-import warning/re-confirmation flow remain open or blocked. No release, distribution, packaging, or certification is authorized.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Desktop unit and RPC checks | passed | `bun run test`: 14 passing, 0 failing; 219 expectations, including nested Reveal regression. |
| Corrected command palette and Help checks | passed | Four command-palette tests and the focused Help Center test passed. |
| Active-document rename and diagram harness checks | attention | Active-document rename remains failing after two repairs; the diagram harness test fails although native AMXD011 status was observed. |
| Integrated/direct-host acceptance | attention | No final full UI run; native Graph prerequisites are absent; nested Reveal has not been retested after rebuilding; narrow width, keyboard, and outbound-warning checks remain incomplete. |

## Current status

`planning/STATUS.json` remains at `phase: building`, `sprint: 172`. The approved code changes and partial verification are recorded, but the Builder stopped after the second focused active-document rename repair did not resolve the failure. No commit was created. Sprint 0172 and V0.29.0 remain open pending Architect replan and remaining acceptance evidence.

## Since last sprint

Sprint 0171 recorded four UI failures, a blocked native Graph test, and a nested Reveal failure on Windows. Sprint 0172 reproduced the four UI failures, established stale label/search expectations for three, traced nested Reveal to Windows path separators, and added a focused RPC regression. Direct native preview correctly reported AMXD011; the Vite-harness diagnostic test still fails.

## Architecture / file map

- `desktop-app/src/bun/desktopService.ts`: `openProjectItem` listing comparison now normalizes Windows separators for lookup, preserving existing containment and symlink validation.
- `desktop-app/tests/rpc-contract-check.ts`: nested slash-form Reveal regression in the native project-item service checks.
- `desktop-app/tests/ui/command-palette.pw.ts` and `desktop-app/tests/ui/initial-active-document.pw.ts`: current command label and rename workflow expectations.
- `desktop-app/tests/ui/help-center.pw.ts`: current substring-search phrase and current Project Explorer topic wording.
- `desktop-app/src/mainview/components/ProjectExplorer.vue`: existing inline rename, selection, Reveal, and Trash interactions; it was not changed.
- `desktop-app/tests/ui/diagram-playback.pw.ts`: untouched; the Vite-harness failure remains unresolved despite a passing native AMXD011 observation.

## Decisions

- Preserve Sprint 0169's accepted service/RPC contract and Sprint 0170 behavior.
- Keep the Windows path normalization fix and regression; do not loosen containment or symlink protections.
- Stop after two focused active-document rename repair attempts. Do not attempt a third repair without a replan.
- Do not alter the diagram test, bypass the native Graph test, or represent blocked evidence as passing.
- Keep V0.29.0 open; no release or distribution approval follows.

## Risks / watch-items

- The active-document rename test still sees `duplicate.amx` after filling the inline rename field and pressing Enter. The test and harness need a focused replan.
- The diagram harness test expects AMXD011 in the Runtime status but remains failing. The native workbench reported `Diagram openamx-diagram-0 frame failed: AMXD011.`; this does not make the harness test pass.
- Native Graph verification is blocked because both `OPENAMX_NATIVE_CDP_URL` and `OPENAMX_ELECTROBUN_BUILD_FOLDER` are absent.
- The Windows nested Reveal fix has not been retested in a rebuilt native app. Narrow-width and keyboard checks remain unverified.
- The correct outbound-import warning test was not performed after the Lead Developer declined the required destructive-test approval. The attempted source-file case was correctly blocked as an inbound dependency.
- The disposable host fixture was removed after explicit approval. The dev app and watcher were stopped.
- No release, packaging, distribution, certification, or cross-platform readiness claim is made.

## Open questions for the Architect

- How should the active-document test be replanned after two focused attempts still leave the active path unchanged?
- Should the Vite-harness diagram failure be treated as a harness lifecycle issue or receive a separate disposition, given the native AMXD011 result?
- Who can provide a verified current native Graph CDP endpoint/build?
- Can the remaining direct Windows checks be completed with an approved narrow-width/keyboard procedure and explicit approval for the outbound-import Trash flow?

## Validation / test status

**Tests:** 20 passing, 2 failing.

This is the non-duplicated total from the latest focused runs: 14 desktop tests, 4 command-palette tests, 1 Help Center test, 1 Reveal harness test, 1 diagram-harness failure, and 1 active-document failure. The focused service command's 5 tests are included in the 14-test desktop suite and are not counted twice. The final full UI suite, web build, and theme suite were not run after the two-attempt stop. Root `git diff --check` passed after the planning-record updates.

## Evidence

From `desktop-app`:

- Initial serial reproductions: `bun run test:ui --workers=1 tests/ui/command-palette.pw.ts --output test-results\sprint0172-command-palette` — exit 1, 1 failed/3 passed; `bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts --grep "desktop preview bridge reports frame diagnostics in the active token-bound lifecycle" --output test-results\sprint0172-diagram-playback` — exit 1, 1 failed; `bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center` — exit 1, Project Explorer topic not found; `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and move operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document` — exit 1, timed out; `bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --grep "Reveal handles every selection and Copy Path reports clipboard outcomes" --output test-results\sprint0172-reveal-workflow` — exit 0, 1 passing.
- `bun test src/bun/projectItemOperations.test.ts` — exit 0; 5 passing, 103 expectations.
- `bun run test` — exit 0; 14 passing, 219 expectations; RPC/service/workflow contract script passed.
- `bun run typecheck` — exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` passed.
- `bun run test:ui --workers=1 tests/ui/command-palette.pw.ts --output test-results\sprint0172-command-palette-r1` — exit 0; 4 passing.
- `bun run test:ui --workers=1 tests/ui/help-center.pw.ts --grep "bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions" --output test-results\sprint0172-help-center-r2` — exit 0; 1 passing.
- `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document-r1` — exit 1; active path stayed `duplicate.amx` after the test still expected a native prompt while the UI opened inline rename.
- `bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0172-active-document-r2` — exit 1; filling the inline textbox and pressing Enter still left the active path at `duplicate.amx`. No third attempt was made.
- `bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts --grep "desktop preview bridge reports frame diagnostics in the active token-bound lifecycle" --output test-results\sprint0172-diagram-playback` — exit 1; 1 failing; Runtime status remained “Preview reflects the current buffer.”
- `bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --grep "Reveal handles every selection and Copy Path reports clipboard outcomes" --output test-results\sprint0172-reveal-workflow` — exit 0; 1 passing.

From the repository root, `git diff --check` — exit 0 after planning updates. `bun run build:web`, the full UI suite, and the theme suite were not run after the two-attempt stop. The native Graph test was not run because `OPENAMX_NATIVE_CDP_URL` and `OPENAMX_ELECTROBUN_BUILD_FOLDER` were absent. Exact earlier reproductions, direct Windows observations, and native prerequisite/skip identities are in [Sprint 0172 builder evidence](sprints/0172-v0290-acceptance-residual-investigation-and-repair/builder-evidence.md). Sprint 0171's separate baseline was 89 passing, 5 failing, and 1 skipped; it was not rerun here.

## Plan corrections

The plan did not identify that Windows `listProjectFiles` entries use native backslashes while the Reveal request is slash-normalized; this caused the nested-only failure. Several UI test expectations also retained an old command label, non-contiguous Help search phrase, and obsolete Help wording. The active-document test additionally assumed a native prompt although the app uses inline rename. No product contract or sprint scope was changed.

## Recommended next Architect action

**Do**: Replan the active-document rename failure; decide disposition for the diagram harness mismatch; arrange a verified native Graph host and remaining Windows checks.

**Owner**: Architect and Lead Developer.

**Decision**: Keep Sprint 0172 and V0.29.0 open. Do not imply release, distribution, or certification approval.
