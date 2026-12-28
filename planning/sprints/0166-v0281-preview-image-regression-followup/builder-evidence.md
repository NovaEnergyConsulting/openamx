# Sprint 0166 Builder Evidence

## Outcome

Closed Sprint 0166 with the focused chart-security test passing 1 passed,
0 failed, 0 skipped. The test-generated preview is now loaded in a
test-owned sandboxed iframe; the actual app-owned preview iframe remains
checked for its sandbox attribute. No renderer/application code changed.

Sprint 0165's focused acceptance is satisfied by this final run. Preserve the
initial S165 failure and S166 diagnostic failure as historical evidence.
Other S164 residuals remain unresolved/blocked; V0.28 remains closed.

## Approval and Boundary

- The explicit S166 diagnostic gate was approved before diagnostic logging
  and its one-worker run.
- The cause-specific repair gate was approved before changing
  `desktop-app/tests/ui/html-chart-security.pw.ts`.
- The only source/test file changed in S166 is that focused UI test.
- No shared fixture, specification, renderer, application, unrelated test,
  protected output, or prior-sprint source/test file was changed.
- No broad suite was run. No commit was created in this session.

## Starting Identity and Output Gates

- Starting and final revision: `b884428f12a4345f24af5388c3a1a98b15c78c6e`.
- The S165 output path
  `desktop-app/test-results/sprint0165-chart-contract/` was preserved.
- `desktop-app/test-results/sprint0166-preview-image-diagnosis/` was absent
  before the diagnostic run and exists afterward.
- `desktop-app/test-results/sprint0166-preview-image-acceptance/` was absent
  before the final run and exists afterward.
- No output directory was reused, cleaned, or overwritten.

## Diagnosis Evidence

From `D:\Programming\openamx\desktop-app`, ran:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-diagnosis tests/ui/html-chart-security.pw.ts
```

- Exit code: `1`; 0 passed, 1 failed, 0 skipped.
- Browser output: 10 chart nodes, 10 canvases, no browser errors.
- Diagnostic output reported
  `generatedPreviewHasNarrativeImage=true` and
  `srcdocHasNarrativeImage=true`.
- The queried frame DOM contained zero matching images. The retained
  accessibility snapshot showed the app's “Current preview” content and
  paragraph `3`.
- This located the mismatch at the app-owned frame boundary; it did not
  establish a renderer defect.

## Final Focused UI Command and Result

From `D:\Programming\openamx\desktop-app`, ran:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-acceptance tests/ui/html-chart-security.pw.ts
```

- Exit code: `0`.
- Playwright result: 1 passed, 0 failed, 0 skipped.
- Browser output: 10 chart nodes, 10 canvases, no browser errors.
- The complete focused test reached and passed its chart-table, security,
  navigation, preview-image, zoom, print, and isolation assertions.

## Repository Verification

From the repository root:

- `git diff --check` -> exit 0, no output.
- `git rev-parse HEAD` -> exit 0;
  `b884428f12a4345f24af5388c3a1a98b15c78c6e`.
- Final `git status --short --untracked-files=all` -> exit 0; one modified
  source/test file, six modified planning files, and six new S166 pack,
  sprint, and evidence files. No unrelated worktree changes were present.
- `planning/STATUS.json` parsed successfully and reports
  `phase: sprint-closed`, `sprint: 166`.
- `planning/ROADMAP.md` is absent. The existing
  `planning/plan-openamxV28.1MasterSprintPlan.md` records the S166 outcome.

## Changed Files

- `desktop-app/tests/ui/html-chart-security.pw.ts`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/STATUS.json`
- `planning/decisions.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/questions.md`
- `planning/state.md`
- `planning/architect-packs/0166-v0281-preview-image-regression-followup.md`
- `planning/sprints/0166-v0281-preview-image-regression-followup/requirements.md`
- `planning/sprints/0166-v0281-preview-image-regression-followup/blueprint.md`
- `planning/sprints/0166-v0281-preview-image-regression-followup/acceptance.md`
- `planning/sprints/0166-v0281-preview-image-regression-followup/handoff-prompt.md`
- `planning/sprints/0166-v0281-preview-image-regression-followup/builder-evidence.md`

## Plan Corrections

S165's chart-table correction passed its intended assertions but exposed a
later test-frame mismatch. S166 established that the generated HTML and
assigned `srcdoc` contained the image while the app-owned frame DOM showed
different content. Moving generated-preview assertions to a test-owned
sandboxed iframe resolved the focused test without changing product behavior.

No other S164 issue was diagnosed or dispositioned.
