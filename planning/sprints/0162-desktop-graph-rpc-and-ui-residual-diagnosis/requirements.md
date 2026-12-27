# Sprint 0162 Requirements: Desktop Graph RPC and UI Residual Diagnosis

## Document Status

Architect-prepared follow-up pack. V0.28 remains closed by Lead Developer
direction; this sprint does not reopen its feature acceptance or claim that
the remaining UI behavior is restored. Sprint 0162 is a bounded diagnosis
stage. Any code or test correction must be planned in a later sprint from
the evidence collected here.

## Objective

Produce a current, evidence-based disposition for the graph-view RPC timeout
shown in the supplied screenshot and the six unresolved UI failures recorded
by Sprint 161. Identify the failing graph RPC boundary and a supported owner
and correction scope for each reproducible issue, or record a concrete
reproduction blocker and the exact input needed to proceed.

## Plan Corrections Carried Forward

- Sprint 160 and V0.28 feature implementation remain closed with the full UI
  result of 78 passed, 6 failed, and 1 skipped. This follow-up does not alter
  that result or call the six failures pre-existing.
- Sprint 161 already ran the six failures once each with one worker and found
  none attributable to Sprint 160. S158 did not reach UI assertions, so there
  is no complete pre-S160 baseline. Preserve those findings as historical
  evidence; do not change their classification without new evidence.
- The new screenshot shows a blank graph view and `RPC request timed out`.
  It does not identify the timed-out operation or establish that the
  screenshot was captured from the current V0.28 worktree. Its title bar says
  V0.27.0; record the actual executable/build and repository revision used for
  any reproduction before attributing the symptom to a change.
- The Lead Developer selected a successor diagnosis sprint covering the
  graph timeout and all six Sprint 161 residuals while keeping V0.28 closed.
  Prepare repair sprint(s) only after this diagnosis provides evidence.

## Inputs

- `planning/plan-openamxV28MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/STATUS.json`, `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md`
- Sprint 161 requirements, acceptance, and
  `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`
- Supplied screenshot attached to the Architect request
- Graph UI coverage: `desktop-app/tests/ui/document-graph-view.pw.ts`
- Graph service coverage: `desktop-app/src/bun/projectGraph.test.ts`
- Graph UI/RPC surfaces for read-only trace: `desktop-app/src/mainview/components/ProjectGraphView.vue`,
  `desktop-app/src/mainview/App.vue`, `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`, and `desktop-app/src/bun/projectGraph.ts`
- Sprint 161 residual UI tests:
  `diagram-playback.pw.ts`, `help-center.pw.ts`,
  `html-chart-security.pw.ts`, `shell-components.pw.ts`,
  `v13-language-editor.pw.ts`, and `v27-native-api-editor.pw.ts`

## In Scope

- Record the current branch, commit, worktree status, desktop package version,
  actual executable/build identity, OS, and test/browser versions. Redact
  private project paths from evidence.
- Attempt one bounded reproduction of the reported timeout against the
  current desktop build using an explicitly supplied or approved sanitized
  project fixture. Record the exact action, elapsed time, visible result,
  available logs, and whether the test reached the relevant assertion.
- Trace the graph-load sequence far enough to distinguish failure or delay
  in `getProjectGraph`, `getProjectGraphState`, graph rendering, and any
  subsequent `setProjectGraphState` request. Identify which layer emitted
  the timeout; do not infer the operation from the screenshot alone.
- Run the existing graph UI and service tests once, separately. State
  explicitly that the UI test uses its test harness and is not proof of a
  successful native desktop RPC round trip.
- Recheck each of the six Sprint 161 residual tests once, serially, with one
  worker. Preserve Sprint 161's original results and compare the current
  outcomes; do not change a residual's historical S160 causality finding
  without new evidence.
- Produce a seven-row evidence matrix (graph timeout plus the six residuals)
  with current outcome, exact failing operation/assertion, supported causal
  evidence, confidence, owning area, and a proposed follow-up test/correction
  boundary.
- If the original project or necessary runtime logs are unavailable, ask the
  Lead Developer for a sanitized minimal reproducer and relevant logs.
  Continue only the independent checks that can be run without that input;
  mark the live graph diagnosis blocked rather than claiming it was fixed or
  disproved.
- Recommend one or more narrowly scoped follow-up repair sprints based on
  the evidence. Do not prepare implementation scope by guessing at causes.

## Out of Scope

- Any production, test, dependency, generated, or release-file changes.
- Reopening V0.28, changing Sprint 160/161 acceptance, or rewriting their
  evidence and historical outcomes.
- Broad UI repairs, assertion weakening, unrelated baseline maintenance, or
  a full UI-suite rerun.
- Restoring, cleaning, or overwriting test-generated output without separate
  explicit approval.
- Claims of complete functionality, release readiness, platform readiness,
  or a cause inferred solely from the screenshot or a mock-RPC test.

## Constraints

- Before every UI test command, obtain explicit command/output authorization
  for the exact test, worker count, and possible generated outputs. First
  inventory the two known Sprint 112 outputs:
  `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
  and
  `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`.
  The Sprint 161 diagram test changed these files. Do not restore or clean
  either file without separate explicit approval.
- Run each named UI file no more than once in this sprint. If a command
  writes outside its declared output roots or changes a protected file, stop
  and report the delta; do not retry.
- The existing `document-graph-view.pw.ts` UI test uses a mock harness.
  Separate that evidence from live desktop RPC reproduction and from the
  service-level graph tests.
- Do not add temporary logging or instrumentation. If existing logs and
  read-only inspection cannot identify the failing boundary, report the
  missing observability as a follow-up requirement.
- Do not access an external project directory merely because it appears in
  the screenshot. Use only a fixture the Lead Developer explicitly supplies
  or approves for this diagnosis.
- The Builder may update only this sprint's `builder-evidence.md` (created
  during execution) and the corresponding entries in planning state,
  decisions, questions, status, and briefing. No other files may be edited.
