# Sprint 0165 Requirements: V0.28.1 Chart Table Test Contract Correction

## Goal

Correct the chart data-table UI test setup so it explicitly requests visible chart tables. The current test expects table rows from charts whose fixture omits `showTable`; V0.19 specifies that omission resolves to false and table markup is omitted. Preserve the test's existing visible-table security and interaction coverage without changing product behavior.

## Inputs

- V0.28.1 scope and repair sequence: `planning/plan-openamxV28.1MasterSprintPlan.md`
- Sprint 0164 classification and candidate boundary: `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
- Sprint 0164 execution and output-directory correction: `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/builder-evidence.md`
- Authoritative chart visibility contract: `docs/language-spec-v0.19.md`, sections 1-2 and 10
- Focused regression: `desktop-app/tests/ui/html-chart-security.pw.ts`
- Existing example input used by the test: `tests/fixtures/examples/kitchen-sink.amx`
- Current project status and decisions: `planning/ARCHITECT_BRIEFING.md`, `planning/state.md`, and `planning/decisions.md`

## In Scope

- Amend only the test-local AMX source created by `html-chart-security.pw.ts` so every emitted chart covered by its visible-table assertions explicitly sets `showTable true`.
- Preserve the existing assertions for chart count, table rows, standalone and preview output, offline behavior, authored-content sanitization, zoom, print, and preview isolation.
- Keep the change confined to the existing focused test; do not change the shared kitchen-sink fixture.
- Record the exact focused test result and changed-file list in `builder-evidence.md`.
- At sprint close, update only Sprint 0165 entries in `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. Preserve all prior sprint evidence and decisions.
- Leave V0.28 closed and preserve the unresolved S164 residuals without assigning causes or dispositions.

## Out of Scope

- Any change to renderer, runtime, application, specification, shared fixture, or other test behavior.
- Changing or removing table-row, table-visibility, security, preview, or interaction assertions to make the test pass.
- Running the diagram test or changing its protected/prior-sprint output strategy in this sprint.
- Repairing or deciding the Help Center inventory, export default, editor focus, signature-help, or Graph timeout residuals.
- Full UI/theme suites, unrelated tests, version changes, release work, or reopening V0.28.

## Constraints

- Before editing the test, present the required file-by-file Builder code gate and wait for explicit approval. The only proposed test-file edit is `desktop-app/tests/ui/html-chart-security.pw.ts`.
- The test must opt into visible tables in its generated in-memory AMX source, not by changing `tests/fixtures/examples/kitchen-sink.amx`.
- From `desktop-app`, use the sprint-specific Playwright output directory `test-results/sprint0165-chart-contract`. Verify that it does not exist before the run; if it already exists, stop and request authorization rather than overwrite it. Do not replace or clean the shared `desktop-app/test-results/` directory.
- Run only the focused chart-security UI file, with one worker. Do not run the diagram UI test or touch Sprint 112 protected artifacts.
- Preserve unrelated worktree changes. Do not restore, clean, or overwrite user or prior-sprint files.
- This is a test-contract correction only; it establishes no release, deployment, distribution, certification, or platform-readiness authority.
