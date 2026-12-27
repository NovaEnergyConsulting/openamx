# Sprint 0162 Acceptance Criteria

Sprint 0162 is complete when:

## Graph Timeout Diagnosis

- The Builder records the actual desktop executable/build identity, package
  version, repository revision, OS, test/runtime versions, reproduction
  project fixture, and the exact action that enters Graph view.
- The graph timeout is reproduced once on the current target build and
  traced to a specific request/layer with supporting timing or log evidence;
  or the evidence clearly records why live reproduction is blocked and the
  exact sanitized project/log input requested from the Lead Developer.
- The report distinguishes `getProjectGraph`, `getProjectGraphState`,
  graph rendering, and later `setProjectGraphState` behavior where evidence
  permits. It does not guess which call timed out from the screenshot.
- Results from the mock-harness UI test and service-level test are labeled
  as such and are not presented as proof of a native desktop RPC round trip.

## Six Existing UI Residuals

- Each Sprint 161 residual test is run at most once in this sprint, serially
  with one worker, after an explicit command/output gate.
- A seven-row matrix records the graph issue and all six residuals, each
  current outcome, exact assertion/request, supported causal evidence,
  owner, proposed focused correction boundary, and any blocker.
- Sprint 161 results remain intact. The six failures are not relabeled
  pre-existing, passing, or caused by S160 without new evidence.
- The two protected S112 outputs are inventoried before UI tests. Any
  change to either is reported and preserved; neither is restored or cleaned
  without separate approval.

## Follow-Up and Scope

- The evidence identifies candidate source areas and exact focused tests for
  each justified repair, or records why more input/observability is needed.
- The Builder recommends the smallest evidence-backed follow-up sprint
  grouping. No implementation sprint is pre-scoped around an unverified
  cause.
- V0.28 remains closed; S160/S161 acceptance and evidence are not rewritten.
- No source, test, dependency, generated, or release files are changed.
- `git diff --check` passes, and the final worktree/status and exact command
  results are recorded in `builder-evidence.md`.
- No full UI suite, release, platform-readiness, or “all functionality
  restored” claim is made.
