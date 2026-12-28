# Sprint 0166 Blueprint: V0.28.1 Preview Image Regression Follow-up

## Approach

### Stage 1: Diagnose the Exact Boundary

1. Confirm repository revision/worktree and inspect the retained S165 failure
   context without modifying it.
2. Verify the S166 diagnosis output path is absent.
3. Before adding any diagnostic assertion or logging, present a fresh
   file-by-file code gate. The initial diagnostic edit may touch only
   `desktop-app/tests/ui/html-chart-security.pw.ts`; it must report whether
   the generated `previewHtml` contains the narrative-image markup and
   whether the embedded iframe's current `srcdoc` retains that markup.
4. Run the focused file once with one worker and the diagnosis output path.
   Use the two observations to distinguish missing generated markup from a
   later embedded-frame/lifecycle loss. Do not claim a cause from the test
   result alone.

### Stage 2: Gate and Apply the Cause-Specific Correction

1. Present evidence and a new exact file-by-file code gate to the Lead
   Developer. The gate must name the source/test files, scope guards, and
   acceptance criteria for the demonstrated cause.
2. Wait for explicit approval before changing source or test behavior.
3. Make the smallest correction at the confirmed owner. Preserve the existing
   chart/security/preview/interaction assertions. If the direct owner is
   outside the focused test and one preview-path implementation file, stop
   and request a replan.

### Stage 3: Verify and Close

1. Verify the distinct S166 acceptance output path is absent.
2. Run only the focused chart-security UI test with one worker using the
   acceptance output path; require 1 passed, 0 failed, 0 skipped.
3. From the repository root, run `git diff --check` and
   `git status --short --untracked-files=all`.
4. Record diagnosis, commands, exact results, output locations, and changed
   files in `builder-evidence.md`. Keep Sprint 0165's first failed result as
   historical evidence and mark it accepted only if its full focused test
   criteria are now met. Preserve all other residuals.

## Files the Builder May Change

- `desktop-app/tests/ui/html-chart-security.pw.ts` — only after the
  diagnostic code gate; diagnostic observations and, if directly evidenced,
  the focused test correction.
- At most one directly implicated preview-path implementation file — only
  after the separate cause-specific code gate.
- `planning/sprints/0166-v0281-preview-image-regression-followup/builder-evidence.md`
  and Sprint 0166 closeout entries in `planning/state.md`,
  `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`,
  and `planning/ARCHITECT_BRIEFING.md`.
- The two unique S166 Playwright output directories when absent; do not
  overwrite or clean them.

No other source, test, fixture, product, protected, or prior-sprint file may
be changed.

## Verification Commands

From `desktop-app`, after checking each corresponding output directory is
absent:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-diagnosis tests/ui/html-chart-security.pw.ts
```

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-acceptance tests/ui/html-chart-security.pw.ts
```

From the repository root:

```powershell
git diff --check
git status --short --untracked-files=all
```

## Plan Corrections Applied

- S165 passed its chart-table checks but not the full focused test. S166
  isolates the later preview-image failure and makes direct evidence a
  prerequisite for repair.
- S165's existing output is preserved. S166 uses separate diagnosis and
  acceptance output paths so neither run replaces earlier evidence.
