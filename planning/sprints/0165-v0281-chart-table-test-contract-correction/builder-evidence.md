# Sprint 0165 Builder Evidence

## Outcome

Implemented the approved test-local `showTable true` setup in
`desktop-app/tests/ui/html-chart-security.pw.ts`. The focused test rendered 10
charts and 10 canvases without browser errors, passed the greater-than-100
chart-row assertion and the embedded-preview chart-table visibility assertion,
then failed at the later preview narrative-image assertion. Result: 0 passed,
1 failed, 0 skipped; Sprint 0165's required 1/0/0 acceptance is not met.

No cause or repair is assigned to the preview image observation. It is outside
the approved correction scope, and no unrelated assertion or product behavior
was changed. The output directory now exists, so it was not reused for a
second run.

## Approval and Boundary

- The explicit Sprint 0165 code-gate plan was approved before editing.
- Only `desktop-app/tests/ui/html-chart-security.pw.ts` was changed as a
  source/test file. The shared kitchen-sink fixture, renderer, runtime,
  application, specification, and other tests were not changed.
- No diagram, unrelated UI, broad suite, or Sprint 112 protected output was
  run or modified.
- No further repair attempt was made: the test failed later than the chart
  contract being corrected, and resolving that separate behavior would
  require new scope. A second run cannot use the existing authorized output
  directory.

## Starting Identity and Output Gate

- Starting and final revision: `162d2b8f46b5dfc45ecc72bbd17730901914e51f`.
- Starting `git status --short --untracked-files=all`: no output.
- `desktop-app/test-results/sprint0165-chart-contract/` was absent before
  the focused run.
- The directory exists after the run and contains the Playwright result
  directory and `.last-run.json`; no cleanup or overwrite was attempted.

## Focused UI Command and Result

Working directory: `D:\Programming\openamx\desktop-app`

Exact command:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0165-chart-contract tests/ui/html-chart-security.pw.ts
```

- Exit code: `1`.
- Playwright result: 0 passed, 1 failed, 0 skipped.
- Browser output: 10 chart nodes, 10 canvases, and no browser errors.
- The test passed the chart-row assertion requiring more than 100 rows.
- The test passed the embedded-preview chart-table visibility assertion and
  preceding preview link/network checks.
- It failed at `tests/ui/html-chart-security.pw.ts:165`: expected one
  `.openamx-narrative-image` in the embedded preview, received zero.
- Assertions after that failure were not reached. No second run was made.

## Repository Verification

From the repository root:

- `git diff --check` -> exit 0, no output.
- `git rev-parse HEAD` -> exit 0;
  `162d2b8f46b5dfc45ecc72bbd17730901914e51f`.
- Immediately after the UI run and before closeout planning edits,
  `git status --short --untracked-files=all` reported only
  `M desktop-app/tests/ui/html-chart-security.pw.ts`.
- Final `git status --short --untracked-files=all` -> exit 0; six modified
  files (`desktop-app/tests/ui/html-chart-security.pw.ts`,
  `planning/ARCHITECT_BRIEFING.md`, `planning/STATUS.json`,
  `planning/decisions.md`, `planning/questions.md`, and `planning/state.md`)
  and this new evidence file. The Playwright output is ignored and isolated
  under the S165-specific path.
- `planning/ROADMAP.md` is absent; there is no roadmap row to update.

## Changed Files

- `desktop-app/tests/ui/html-chart-security.pw.ts`
- `planning/sprints/0165-v0281-chart-table-test-contract-correction/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

No commit was created. No release, deployment, distribution, certification,
or platform-readiness authority follows.

## Plan Corrections

The plan correctly identified the chart-table contract mismatch, but the
single correction did not produce a full-file pass: the test reached a later
embedded-preview narrative-image assertion and failed there. The cause and
owner are unknown. The next Architect plan should scope that observation
separately and authorize a safe, unique output path before further
verification.
