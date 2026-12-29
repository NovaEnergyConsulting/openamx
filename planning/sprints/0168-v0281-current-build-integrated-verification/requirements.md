# Sprint 0168 Requirements: V0.28.1 Current-Build Integrated Verification

## Original Goal (Historical)

Run the complete current-build verification matrix for V0.28.1, including the
native WebView2 Graph path, and record the historical Graph incident's then
unresolved status. This was the original sprint scope and has been superseded
by the final Lead Developer closeout disposition below.

## Final Closeout Disposition (2026-12-29)

The Lead Developer personally verified that all V0.28.1 fixes work as
expected and accepted closure of Sprint 0168 and V0.28.1. The remaining
integrated matrix and historical Graph reproduction/attribution requirements
were explicitly waived for this cycle. Unrun checks are not reported as
passing; no release or distribution approval follows.

## Inputs

- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md` and Sprint 0167
  `builder-evidence.md`
- Sprint 0164 `issue-ledger.md`, with its historical observations preserved
- The Lead Developer's 2026-12-28 closeout decision is superseded by the
  explicit 2026-12-29 acceptance and waiver.
- Lead Developer has only a current desktop-app instance available. The
  historical executable/build, source revision, sanitized project,
  timestamped app/WebView logs, and triggering action are unavailable.
- A disposable current-build desktop instance with a test-only WebView2/CDP
  endpoint bound to localhost. It must be identifiable by its exact build
  folder, package version, and source revision.

## In Scope

- Build the current checkout into a unique Sprint 0168 native test-build
  folder.
- Run the complete repository verification matrix from the working
  directories and with the commands in `blueprint.md`.
- Run the native Graph test through the disposable current-build instance.
  Record the package identity, revision, graph operation results/timings, and
  saved-state UI evidence.
- Run the full desktop UI suite with the CDP endpoint set so native-gated
  tests execute; zero skips are required for a green matrix.
- Record before/after hashes for the protected Sprint 112 outputs and use
  unique Sprint 0168 test output directories.
- Append current dispositions to the S164 issue ledger without rewriting its
  historical observations.
- Record test failures, skips, unavailable prerequisites, or additional
  defects explicitly. Any confirmed product defect requires a separate,
  evidence-based repair sprint.

## Out of Scope

- Reproducing, attributing, or claiming a fix for the historical Graph
  timeout without its exact affected executable/build, revision, project,
  logs, and triggering action.
- Product, test, fixture, harness, or assertion changes.
- Release preparation, version changes, or distribution/readiness claims.
- Reopening the chart-table correction or any Sprint 0167 contract decision.
- Cleaning, restoring, or overwriting pre-existing outputs or artifacts.

## Constraints

- A current-build Graph pass is current-build evidence only. It does not
  satisfy the historical incident gate and cannot be presented as its
  reproduction, root cause, or repair.
- Use a dedicated test package and isolated profile. Bind the WebView2/CDP
  endpoint to loopback only; do not attach the test harness to the Lead
  Developer's normal working profile.
- If the test endpoint, matching package, or any required suite is unavailable,
  record the exact blocker and do not count a skipped or unstarted test as a
  pass.
- Do not edit source or test files. If verification identifies a defect,
  preserve evidence and request a separate Architect scope and Builder code
  gate.
- The original matrix and historical incident conditions are waived for this
  cycle; preserve the evidence boundary and do not claim unrun checks passed.
