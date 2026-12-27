# Sprint 0161 Acceptance Criteria

Sprint 0161 is complete when:

## Residual Disposition

- All six S160 full-UI failures have a disposition row recording the
  isolated result, failing assertion, relevant S160 change (or evidence that
  none is involved), classification, and next owner.
- The Builder does not label a failure pre-existing or unrelated without
  evidence. The lack of a complete S158 UI baseline is stated.
- Every failure demonstrated to be caused by an S160 change is corrected
  under an explicit, file-specific S161 code gate and its affected test
  passes afterward.
- No unrelated diagram, chart, export, V0.13 editor, V0.27 signature-help,
  or baseline maintenance is included. Unrelated/unresolved failures are
  reported as attention residuals with a Product Owner disposition request.
- No test is weakened or removed to make the suite green.

## Verification and Evidence

- Each residual is run once in isolation with one worker after explicit
  command/output authorization. Exact commands, CWDs, outcomes, assertion
  reachability, and any test-written output deltas are recorded.
- If approved code/test changes occur, desktop typecheck, desktop service/RPC
  tests, web build, affected tests, and one full UI suite pass; any remaining
  failures are reported without being represented as passes.
- If there are no code/test changes, the existing S160 final full-suite
  result remains the integrated result. The Builder does not rerun the full
  suite solely in search of a different outcome.
- The two known S112 test-written outputs are inventoried before UI commands.
  Neither is restored, cleaned, or overwritten manually without separate
  explicit approval.
- `git diff --check` passes. S160's exact 78 passed, 6 failed, 1 skipped
  full-suite result and earlier outcomes remain immutable in its evidence.
- `builder-evidence.md` records the six-row disposition, exact changed-file
  list, all commands/CWDs, test counts, tools/versions, approved gates,
  output deltas, visual review if production UI changed, deviations, and
  residual owners.

## Product and Closeout Boundary

- Sprint 160 remains open until the Product Owner separately accepts its
  closeout recommendation or returns it for more work. Sprint 161's Builder
  evidence is not Product Owner acceptance.
- Do not claim full V0.28 UI acceptance while any S160-caused regression
  remains unresolved. If only unrelated residuals remain, present them
  honestly for separate Product Owner disposition.
- No release, publication, deployment, distribution, certification, or
  platform-readiness claim is made.
