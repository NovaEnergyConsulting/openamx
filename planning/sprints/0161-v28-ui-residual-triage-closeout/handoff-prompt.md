# Sprint 0161 Handoff Prompt: V0.28 UI Residual Triage and Closeout

You are the Builder for OpenAMX Sprint 0161. Investigate Sprint 160's six
remaining UI failures, correct only failures shown to be caused by Sprint
160 changes, and prepare an evidence-based V0.28 closeout recommendation.
Sprint 160 remains open; do not infer acceptance or release authority.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`
- `planning/ARCHITECT_BRIEFING.md`, including the current Executive
  summary, Readiness signals, Plan corrections, and Do/Owner/Decision lines
- `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- `planning/plan-openamxV28MasterSprintPlan.md`
- All four files in
  `planning/sprints/0161-v28-ui-residual-triage-closeout/`
- All four S160 sprint files and
  `planning/sprints/0160-v28-project-explorer-tree-toolbar-splitter/builder-evidence.md`
- The six failing tests and S160-owned Explorer, workbench, Help Center,
  mock-RPC, and Playwright configuration changes listed in `requirements.md`

## Task Contract

- **objective**: Classify all six S160 UI failures using isolated evidence,
  fix only demonstrated S160-caused regressions under fresh code gates, and
  submit an honest V0.28 closeout recommendation.
- **owns**: Read-only triage of the six named UI test files and S160 diffs.
  Conditional edits, only after a fresh file-specific code gate, are limited
  to the S160-owned surfaces listed in `blueprint.md` and the directly
  affected test among `diagram-playback.pw.ts`, `help-center.pw.ts`,
  `html-chart-security.pw.ts`, `shell-components.pw.ts`,
  `v13-language-editor.pw.ts`, and `v27-native-api-editor.pw.ts`. Also own
  this sprint's `builder-evidence.md` and S161-specific entries in
  `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md`.
- **must_not**: Do not alter unrelated diagram/chart/export/language
  behavior, weaken tests, edit S160 evidence, discard dirty S160 work,
  restore/clean test outputs, or classify failures as baseline without
  evidence. Do not run UI commands until their exact output side effects,
  including the two S112 tracked files, are inventoried and explicitly
  approved.
- **acceptance**: Meet `acceptance.md`: disposition all six failures with
  evidence, correct any proven S160 regressions only after approval, preserve
  all test outcomes and output artifacts, and request separate Product Owner
  disposition of unresolved/unrelated residuals.
- **verification**: From `desktop-app`, run the six one-worker test commands
  in `blueprint.md` after command/output approval. If approved S161 changes
  are made, also run `bun run typecheck`, `bun run test`,
  `bun run build:web`, and one `bun run test:ui`; from repository root run
  `git diff --check`. If no changes are made, retain S160's final full-suite
  result rather than repeating it.

## Builder Gates and Run Safety

1. Before any test command, present the exact command/file list, CWD,
   worker setting, expected side effects, and baseline hashes/status for
   these two tracked paths:
   - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
   - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`
   Wait for explicit command/output approval.
2. Run each failed test once in isolation with one worker. Preserve the first
   result and produce the six-row causal disposition matrix before proposing
   edits.
3. Before any source/test edit, present the exact file-by-file code plan,
   scope guards, and acceptance criteria; wait for separate explicit
   approval. S160's approvals do not authorize S161 edits.
4. If a test writes either S112 artifact, preserve the changed output and
   stop for explicit restoration approval. Never clean or restore it yourself.
5. If a failure is unrelated or its cause remains uncertain, make no change
   to that area. Record the evidence and recommend a separate owner or
   follow-up.
6. After approved changes, run affected tests and at most one integrated full
   UI suite. Stop after the first failed repair attempt if the next attempt
   would exceed the two-attempt limit; report evidence instead of thrashing.

## Closeout

Record the exact file list, six dispositions, commands/CWDs, tool/runtime
versions, counts, artifact inventories/deltas, assertion reachability,
first failures, code gates, visual re-review if applicable, deviations, and
residual owners in `builder-evidence.md`. Keep Sprint 160 open until the
Product Owner separately accepts or returns its closeout recommendation.
Sprint 161 grants no release or platform authority.
