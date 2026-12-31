# Sprint 0172 Acceptance: V0.29.0 Acceptance Residual Investigation and Repair

Sprint 0172 is complete when all of the following are true:

1. The starting revision, worktree state, runtime versions, and desktop
   build identity are recorded. Direct-host results are tied to the current
   checkout, not an unidentified or stale app.
2. The four Sprint 0171 UI assertion/timeout failures have individual
   reproduction results and evidence-based cause classifications. No failure
   is omitted, hidden, or called pre-existing without evidence.
3. The native Graph test's endpoint and build-folder prerequisites are
   checked. If available, the test is run against the approved current native
   host. If unavailable, the result is explicitly blocked, not passed or
   converted to a skip.
4. Nested-item Reveal is reproduced or its non-reproduction is explained.
   The investigation compares the requested path with the listed path and
   verifies both root and nested Reveal on Windows. Any confirmed defect has
   a focused regression test and an approved repair; path containment and
   symlink protections remain intact.
5. No source or test edit occurs before the Builder presents a concrete
   file-by-file plan with cause, acceptance criteria, and scope guards and
   receives explicit Lead Developer approval. Any changed files are within
   that approved plan.
6. A confirmed in-scope defect is repaired and its focused regression passes.
   A stale test is changed only when it contradicts accepted behavior, with
   the behavior itself preserved. Unrelated or unproven findings are
   recorded and routed for separate disposition; no unrelated fix is bundled.
7. Direct Windows evidence records attempts and results for supported
   narrow width, keyboard selection, and the same-dialog outbound-import
   warning/re-confirmation flow. Checks that cannot be completed remain
   explicitly unverified with the reason.
8. The focused commands and final desktop verification in the blueprint are
   recorded with exact commands, output locations, exit statuses, counts,
   warnings, and skips. The full UI suite has no undispositioned failures;
   native checks are not represented as passing without native evidence.
9. `builder-evidence.md`, `planning/state.md`, `planning/decisions.md`,
   `planning/questions.md`, `planning/STATUS.json`, and
   `planning/ARCHITECT_BRIEFING.md` agree on the results and remaining
   blockers. Root `git diff --check` passes.
10. V0.29.0 is recommended for development closeout only if the required
    acceptance evidence is complete and every known regression is repaired
    or explicitly dispositioned by the Product Owner. Otherwise it remains
    open. No release, packaging, distribution, or certification authority
    follows from this sprint.

Sprint 0172 may close with an honest blocked-evidence report; that does not
close V0.29.0 or waive the blocked acceptance items.
