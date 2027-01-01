# Architect Briefing — Sprint 0173 Builder Closeout

## Where things stand

The browser rename check now follows the active file from its old name to its new one. The focused check, the Explorer workflow checks, and the desktop checks all pass. Sprint 0172 still has separate browser and Windows checks to finish, so V0.29.0 remains open and nothing is approved for release.

## Executive summary

**Business outcome**: The active-document rename regression is fixed in the browser harness and now proves the renamed file identity remains active.

**Current focus**: Replan and complete Sprint 0172's remaining acceptance evidence.

**What is proven**: The ordinary harness fixture sends the contract-shaped relative rename request, updates its listing and active path, and produces one analysis and one preview for the renamed identity. All focused harness, Explorer workflow, desktop typecheck, and unit/RPC checks pass.

**What is not live**: This is harness evidence, not native-host acceptance. The diagram mismatch, native Graph prerequisites, nested Reveal retest, narrow-width review, keyboard selection, and outbound-warning check remain open or blocked. No release, distribution, packaging, or certification is authorized.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Active-document rename harness | passed | Focused regression and all 7 active-document UI tests passed. |
| Project Explorer workflow harness | passed | 13 workflow UI tests passed; existing workflow-fixture rename behavior remains covered. |
| Desktop typecheck and unit/RPC checks | passed | Typecheck passed; 14 tests and 219 expectations passed; RPC/service checks passed. |
| Integrated V0.29.0 acceptance | attention | Sprint 0172's separate native and UI residuals remain open or blocked. |

## Current status

`planning/STATUS.json` is `phase: sprint-closed`, `sprint: 173`. Sprint 0173 is closed for its focused harness repair. No commit was created. Sprint 0172 and V0.29.0 remain open; this result does not authorize release or distribution.

## Since last sprint

Sprint 0172 corrected stale UI expectations and fixed the nested Reveal path comparison, but stopped after the active-document rename still remained at `duplicate.amx`. Sprint 0173 reproduced that result, traced the ordinary fixture's missing rename transition and absolute listing paths, and repaired the harness without changing product code.

## Architecture / file map

- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`: ordinary listing paths now match the project-relative RPC contract; relative opens resolve to the fixture's absolute document identity; successful active-file rename updates the created-file map and active path.
- `desktop-app/tests/ui/initial-active-document.pw.ts`: asserts the exact rename RPC, Explorer listing transition, active path, one analysis, one preview, and no automatic Run.
- `planning/sprints/0173-v0290-active-document-rename-harness-repair/builder-evidence.md`: exact commands, output paths, counts, and plan correction.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`: Sprint 0173 closeout record; Sprint 0172/V0.29.0 remain open.

## Decisions

- Keep the ordinary mock fixture project-relative, matching the accepted service/RPC contract.
- Preserve the Project Explorer workflow fixture's existing subtree, collision, and rejection behavior.
- Keep production UI/service code and the accepted contract unchanged.
- Do not infer Sprint 0172/V0.29.0 closeout or any release/distribution approval from this focused repair.

## Risks / watch-items

- The diagram harness mismatch remains unresolved although native Windows preview previously reported AMXD011.
- Native Graph verification still needs an approved current CDP endpoint and build folder.
- Nested Reveal has not been retested in a rebuilt native app; narrow-width and keyboard checks remain unverified.
- The outbound-import warning/re-confirmation check was not performed after destructive-test approval was declined.
- Playwright reported existing Vue compiler notices about `defineEmits` and `defineProps`; they did not fail validation and were not changed.

## Open questions for the Architect

- Should the Vite diagram mismatch be replanned as a harness lifecycle issue or separately dispositioned?
- Who can provide a verified native Graph CDP endpoint/build?
- How should the remaining native Reveal, narrow-width, keyboard, and outbound-warning checks be scheduled and approved?

## Validation / test status

**Tests:** 34 passing, 0 failing.

The non-duplicated total is 7 active-document UI tests, 13 Project Explorer workflow UI tests, and 14 desktop tests. The focused rename test is included in the 7-test active-document run and is not counted twice. Desktop typecheck and root `git diff --check` also passed. The earlier pre-change reproduction failed at the expected stale-path assertion.

## Evidence

From `desktop-app`:

- `bun run test:ui --workers=1 initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename` — exit 1 before changes; 1 failed because active path remained `/sprint042-browser-fixture/duplicate.amx`.
- `bun run test:ui --workers=1 initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename-r1` — exit 0; 1 passed.
- `bun run test:ui --workers=1 initial-active-document.pw.ts --output test-results\sprint0173-active-document-suite` — exit 0; 7 passed.
- `bun run test:ui --workers=1 project-explorer-workflows.pw.ts --output test-results\sprint0173-project-explorer-workflows` — exit 0; 13 passed.
- `bun run typecheck` — exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` completed.
- `bun run test` — exit 0; 14 passed, 219 expectations; typed RPC, service, workflow, and desktop session contracts passed.

From the repository root:

- `git diff --check` — exit 0 after closeout record updates.

The required Playwright output directories were checked absent before each
run. A first file-filter invocation using `tests\ui\...` reported no tests
found; its empty result directory was removed and the reproduction was rerun
using the file basename. The exact attempt and result are recorded in Sprint
0173 `builder-evidence.md`.

## Plan corrections

The plan identified the ordinary fixture's missing rename transition but missed that it also returned absolute file paths. Because the UI passes the listed paths to project-item RPCs, this would not satisfy the acceptance requirement to assert `duplicate.amx` as the relative source. The approved code plan also aligned the ordinary listing and relative-path document opening. This was a harness-only correction; product behavior and the accepted contract were unchanged.

## Recommended next Architect action

**Do**: Replan the remaining Sprint 0172 acceptance residuals, including the diagram harness mismatch and unavailable native Graph host; schedule the remaining direct Windows checks.

**Owner**: Architect and Lead Developer.

**Decision**: Keep Sprint 0172 and V0.29.0 open. Do not claim release, distribution, or certification readiness.
