# Sprint 0166 Acceptance Criteria

Sprint 0166 is complete when:

## Diagnosis and Correction

- Evidence distinguishes whether the generated preview HTML contains the
  narrative image and whether the embedded frame retains it at the failing
  assertion.
- The direct cause is established before assigning an owner or changing
  behavior.
- Any source/test edit was preceded by an explicit code gate naming each
  changed file.
- The correction addresses only the directly evidenced cause. No existing
  chart-table, security, navigation, preview, zoom, print, or isolation
  assertion is weakened or removed.
- If the cause needs more than the focused test and one directly implicated
  preview-path implementation file, the sprint stops for replan rather than
  expanding scope.

## Verification and Scope

- The diagnosis test ran only with one worker and the absent
  `test-results/sprint0166-preview-image-diagnosis` path.
- Final `html-chart-security.pw.ts` result is 1 passed, 0 failed, 0 skipped,
  using the separately absent
  `test-results/sprint0166-preview-image-acceptance` path.
- `git diff --check` passes, and final status shows no unrelated changes.
- No broad suite, other S164 residual, shared fixture, specification, or
  protected Sprint 112 output was changed or run.
- `builder-evidence.md` records the exact cause evidence, commands, exit
  codes, counts, output-path preconditions, revision/worktree observations,
  and changed-file list.

## Planning Closeout

- Sprint 0166-specific state, decision, question, status, and briefing entries
  are updated without rewriting prior sprint evidence.
- Sprint 0165's acceptance is marked complete only if the full focused test
  now passes; preserve its original failure as historical evidence.
- Other S164 residuals remain unresolved or blocked, V0.28 remains closed,
  and no release or readiness claim is made.
