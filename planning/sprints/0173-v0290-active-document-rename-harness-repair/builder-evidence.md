# Sprint 0173 Builder Evidence

**Status:** Sprint 0173's active-document rename harness repair is complete.
Sprint 0172 and V0.29.0 remain open; no release, packaging, distribution, or
certification is authorized.

## Code-Gate Approval and Scope

The Lead Developer explicitly approved the file-by-file plan before code
changes. Work was limited to:

- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`

No production UI/service file, accepted RPC contract, or historical Sprint
0172 evidence was changed.

## Implementation

- The ordinary mock fixture now returns project-relative file paths, matching
  the accepted project-item RPC contract. Its document-opening mock resolves
  relative paths back to the fixture's absolute document identity so existing
  analysis/preview behavior is preserved.
- Successful ordinary-fixture rename moves an existing created-file entry
  from its old key to the new key and updates `activePath` when that file is
  active. The Project Explorer workflow-fixture rename branch and its
  subtree/collision/rejection behavior are unchanged.
- The existing active-document regression now asserts the exact
  `renameProjectItem` call, old/new Explorer listing, renamed active path, one
  analysis and one preview for the renamed URI, and no automatic Run.

## Validation Evidence

Commands ran from `desktop-app` unless otherwise noted. Output directories
were confirmed absent before each Playwright run.

| Exact command | Result |
| --- | --- |
| `bun run test:ui --workers=1 tests\ui\initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename` | Exit 1 before test discovery: Playwright reported no tests found for the Windows-backslash file filter. The empty output directory was removed, and the test was rerun by basename. |
| `bun run test:ui --workers=1 initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename` | Exit 1 before changes; 1 failed. The request path remained `/sprint042-browser-fixture/duplicate.amx` after Enter. |
| `bun run test:ui --workers=1 initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename-r1` | Exit 0; 1 passed. |
| `bun run test:ui --workers=1 initial-active-document.pw.ts --output test-results\sprint0173-active-document-suite` | Exit 0; 7 passed, 0 failed. |
| `bun run test:ui --workers=1 project-explorer-workflows.pw.ts --output test-results\sprint0173-project-explorer-workflows` | Exit 0; 13 passed, 0 failed. |
| `bun run typecheck` | Exit 0; `hutch electrobun prepare` and `vue-tsc --noEmit` completed. |
| `bun run test` | Exit 0; 14 passed, 0 failed, 219 expectations. Typed RPC/webview boundary, service/workflow contracts, and desktop session contracts passed. |
| `git diff --check` (repository root) | Exit 0 after closeout record updates; no whitespace errors. |

The Playwright web server reported existing Vue compiler notices that
`defineEmits` and `defineProps` are compiler macros and need not be imported.
They did not fail the tests and were not changed. The final non-duplicated
test count is 34 passing, 0 failing: 7 active-document UI tests, 13
Project Explorer workflow UI tests, and 14 desktop tests. The focused rename
test is included in the seven-test active-document suite and is not counted
twice.

## Plan Corrections

The blueprint identified the missing ordinary-fixture rename state transition
but did not identify that the same fixture returned absolute item paths. The
UI passes listed paths through to project-item RPCs, while the accepted
contract requires project-relative paths; this would prevent the regression
from verifying the specified `duplicate.amx` request. The approved code plan
therefore also aligned the ordinary fixture's listing shape and its
relative-path document opening. This remained a harness-only change; no
product behavior changed.

The generated Sprint 0173 files were already present in the workspace. No
matching Sprint 0173 Architect Pack or pack-application script was available,
so implementation followed the generated sprint files as the source of truth.
