# Sprint 0166 Requirements: V0.28.1 Preview Image Regression Follow-up

## Goal

Diagnose and resolve the embedded-preview narrative-image failure exposed
after Sprint 0165's chart-table correction, then make the existing focused
chart-security test pass without weakening its assertions.

## Inputs

- Sprint 0165 requirements, blueprint, acceptance, handoff, and
  `builder-evidence.md`.
- `desktop-app/tests/ui/html-chart-security.pw.ts`.
- The S165 failure context under
  `desktop-app/test-results/sprint0165-chart-contract/`.
- Read-only trace candidates:
  `src/renderer/renderHtml.ts`,
  `src/renderer/narrativeModel.ts`, and
  `desktop-app/src/mainview/App.vue`.
- `planning/plan-openamxV28.1MasterSprintPlan.md`,
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.

## In Scope

- Establish whether the generated preview HTML contains the narrative image
  and whether the embedded preview frame still contains/renders it at the
  failing assertion.
- Diagnose the direct cause without presuming a renderer, desktop preview,
  or test-harness defect.
- After a fresh, explicit file-by-file Builder code gate, make the smallest
  correction to the directly evidenced cause. Preserve all existing
  chart-table, security, navigation, preview, zoom, print, and isolation
  assertions.
- Run the focused chart-security UI test with one worker for diagnosis and
  final acceptance, each using its own unique output directory.
- Record exact commands, output-path preconditions, outcomes, and changed
  files in `builder-evidence.md`; update only Sprint 0166 planning closeout
  entries and report Sprint 0165 acceptance accurately.

## Out of Scope

- Any S164 symptom other than this newly exposed preview-image failure.
- Changes to the shared kitchen-sink fixture, language specification,
  unrelated UI tests, or protected/prior-sprint artifacts.
- Weakening/removing assertions, broad test suites, version/release work, or
  reopening V0.28.

## Constraints

- Do not overwrite or clean
  `desktop-app/test-results/sprint0165-chart-contract/`.
- Before running the diagnostic command, verify that
  `desktop-app/test-results/sprint0166-preview-image-diagnosis/` is absent.
  Before final acceptance, verify that
  `desktop-app/test-results/sprint0166-preview-image-acceptance/` is absent.
  If either exists, stop and request a new authorized path.
- Use one worker and only the focused chart-security UI test.
- Before any source or test edit, present the exact file-by-file Builder code
  gate and wait for explicit approval. Diagnosis must identify whether the
  HTML string or embedded frame loses the image first.
- Restrict a repair to the focused test and at most one directly implicated
  preview-path implementation file. If evidence points elsewhere or requires
  product decisions, stop and request a replan.
- Sprint 0165 remains incomplete until the focused test passes 1/0/0.
