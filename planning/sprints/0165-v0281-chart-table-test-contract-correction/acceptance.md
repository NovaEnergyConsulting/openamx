# Sprint 0165 Acceptance Criteria

Sprint 0165 is complete when:

## Test Contract

- The test-local AMX source explicitly sets `showTable true` for every emitted chart whose visible table is exercised by the test.
- The shared `tests/fixtures/examples/kitchen-sink.amx`, product source, and specification are unchanged.
- Existing chart count, table row, security, navigation, standalone, preview, zoom, print, and isolation assertions remain present and meaningful; none is weakened or removed.

## Verification and Scope

- `desktop-app/test-results/sprint0165-chart-contract` was absent before the focused run, and the test ran only with one worker and that output directory.
- `html-chart-security.pw.ts` passes with 1 passed, 0 failed, and 0 skipped, including the visible-table assertions and all existing test assertions.
- `git diff --check` passes from the repository root.
- The only source/test file changed is `desktop-app/tests/ui/html-chart-security.pw.ts`; the generated Playwright results remain isolated to the sprint-specific output path.
- No diagram test, unrelated UI test, broad suite, or Sprint 112 protected output was run or changed.
- `builder-evidence.md` records the exact command, working directory, result counts, output-path precondition, revision/worktree observations, and final file list.

## Planning Closeout

- Sprint 0165-specific state, decision, question, status, and briefing entries are updated without rewriting prior sprint records.
- The chart row is recorded as an evidence-backed test-contract correction, not a renderer fix. All other S164 residuals and the Graph timeout remain unresolved or blocked; V0.28 remains closed.
- No release, distribution, deployment, certification, or platform-readiness claim is made.
