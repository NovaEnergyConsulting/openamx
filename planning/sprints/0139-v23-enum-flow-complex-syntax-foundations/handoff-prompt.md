# Sprint 139 Handoff Prompt

You are the Builder for OpenAMX Sprint 139: V0.23 Enum Flow and Complex
Syntax Foundations.

## Read First

- `planning/state.md` and `planning/decisions.md`.
- `planning/plan-openamxV23MasterSprintPlan.md` and
  `planning/ideas/features-V23.md`.
- All Sprint 139 packet documents, especially `requirements.md`,
  `foundation-contract.md`, `acceptance.md`, and `verification-plan.md`.
- The enum inference/type-flow paths, expression AST/parser, checker and
  runtime built-in environments, plus the nearest focused tests.
- Sprint 138 closeout evidence when interpreting V0.22 residuals. Preserve
  the recorded residuals; do not edit prior sprint records.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before source edits or verification. Record the initial
worktree state and preserve all unrelated changes. Confirm the authorized
path allowlist, test commands, artifact destinations, retry policy, and
disposition process before execution.

No release, version bump, publication, deployment, distribution, public
network operation, or platform certification is authorized.

## Builder Task After Authorization

- Implement enum static identity through every required value-flow context
  without changing runtime enum representation or membership behavior.
- Add `DateTimeUnit` to the checker/runtime environment contract with the six
  specified members and primitive string runtime values. Do not implement the
  DateTime functions assigned to Sprint 140.
- Add the `Complex` static type and contextual lowercase `im` numeric suffix
  parsing. Preserve spans and precedence, implement only the agreed static
  operator checks, and keep Complex evaluation out of scope.
- Add focused parser/typechecker and enum regression tests, run the authorized
  focused checks, and preserve the first failure plus every retry.
- Complete `builder-evidence.md` with commands/CWDs, tool versions, changed
  paths, raw results, limitations, and a criterion-by-criterion disposition
  recommendation.
- Submit the recommendation for separate Product Owner disposition. Do not
  mark Sprint 139 or V0.23 accepted based on Builder evidence alone.

## Stop Conditions

Stop and request an amendment if the implementation requires runtime enum
tagging, changes to accepted DateTime offset rules, Complex evaluation or
serialization, unapproved syntax/coercion, modifications to V0.22
dispositions, unrelated source changes, or work beyond the authorized
allowlist. Preserve all user changes and historical evidence.