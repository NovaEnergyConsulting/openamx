# Sprint 0166 Architect Pack: V0.28.1 Preview Image Regression Follow-up

## Objective

Diagnose and resolve the embedded-preview narrative-image failure exposed
after Sprint 0165's chart-table correction, then prove the focused
chart-security test passes without weakening its assertions.

## Task Contract

- **objective:** Resolve the focused test's missing embedded-preview narrative
  image and obtain a complete 1-passed/0-failed/0-skipped result.
- **owns:** Read-only diagnosis of generated preview HTML and embedded-frame
  state; the focused UI regression; a cause-specific correction only after a
  fresh Builder code gate; one-worker focused verification using the unique
  S166 output directories; and S166 evidence/closeout records.
- **must_not:** Change or clean S165's output; change the shared fixture,
  language specification, or unrelated tests; weaken or remove existing
  security, navigation, table, zoom, print, or isolation assertions; touch
  other S164 residuals or protected Sprint 112 artifacts; run broad suites;
  reopen V0.28 or claim release/readiness authority.
- **acceptance:** Establish whether the generated preview markup contains
  the image and whether the embedded frame retains it, repair only the
  directly evidenced cause after explicit file-by-file approval, and pass
  the entire focused UI file with 1 passed, 0 failed, 0 skipped.
- **verification:** From `desktop-app`, after verifying each output directory
  is absent, run the exact diagnostic and final commands in the generated
  `handoff-prompt.md`. From the repository root, run `git diff --check` and
  `git status --short --untracked-files=all`.

## Inputs

- Sprint 0165 requirements, blueprint, acceptance, handoff, and
  `builder-evidence.md`.
- `desktop-app/tests/ui/html-chart-security.pw.ts` and the S165 Playwright
  error context under `desktop-app/test-results/sprint0165-chart-contract/`.
- `src/renderer/renderHtml.ts`, `src/renderer/narrativeModel.ts`, and
  `desktop-app/src/mainview/App.vue` as read-only trace candidates; they are
  not preassigned owners.
- `planning/plan-openamxV28.1MasterSprintPlan.md`, state, decisions, questions,
  and current Architect briefing.

## Scope and Guardrails

Sprint 0165 remains incomplete until its focused test passes. Sprint 0166
owns only the preview-image failure. First distinguish generated HTML from
the embedded frame's actual content. Any test or product edit requires a
fresh code gate naming the exact files and must preserve all current
assertions. If the confirmed cause falls outside the focused test and one
directly implicated preview-path file, stop and request a replan.

The diagnosis and final test output paths are
`desktop-app/test-results/sprint0166-preview-image-diagnosis/` and
`desktop-app/test-results/sprint0166-preview-image-acceptance/`. They must
each be absent before use; never overwrite or clean them.

## Plan Corrections

The initial S165 run passed the chart-table checks but exposed a later
preview-image failure. Its cause was not known when this pack was prepared.
S166 makes diagnosis a prerequisite to repair and keeps all other S164
outcomes unchanged.
