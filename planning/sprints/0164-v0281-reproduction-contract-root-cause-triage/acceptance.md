# Sprint 0164 Acceptance Criteria

Sprint 0164 is complete when:

## Baseline and Reproduction

- The Builder records the actual starting revision, worktree state, and relevant runtime/browser/tool versions.
- Each of the six UI symptoms has either a focused S164 run with exact command, environment, outcome, assertion reachability, and output inventory, or a precise blocker. No skipped, blocked, or non-starting test is represented as a pass.
- Before every UI command, both protected Sprint 112 outputs have existence/status/hash recorded. Their post-run state is compared and any unexpected change is reported without restoration or cleanup.
- The S160-S163 historical outcomes remain unchanged and distinguishable from S164 results.

## Contract and Root-Cause Classification

- The issue ledger contains all seven symptoms and, for each, the prior result, S164 observation or blocker, authoritative intended-contract evidence, classification, evidence confidence, supported owner/test boundary, dependencies, and next action.
- Each of the six UI outcomes is classified only when direct behavior and contract evidence support it. Any ambiguity, stale-contract question, or harness/environment uncertainty remains explicitly unresolved and identifies the decision/evidence needed.
- The Graph row either records one separately authorized, safe native reproduction with attributable target/fixture/action and operation-level evidence, or records the exact blocker and the minimum evidence still required.
- Static inspection and mock/service checks are clearly labeled and never claimed as proof of a native desktop RPC round trip. No timed-out Graph operation is named without direct evidence.
- Sprint 165 recommendations are limited to confirmed causes with a supported owner and focused test boundary. No repair or residual disposition is made in S164.

## Scope and Closeout

- No application, source, test, dependency, generated, release, prior-sprint, or protected-output file is changed. No assertion is weakened or removed.
- V0.28 remains closed; no release, deployment, distribution, certification, or platform-readiness claim is made.
- `issue-ledger.md` and `builder-evidence.md` record the evidence, exact commands/results, blockers, and next gates; only S164-specific planning ledger/briefing entries are updated.
- From the repository root, `git diff --check` passes. Final revision and full worktree status are recorded, and any unexpected changes are reported rather than cleaned up.
