# Sprint 141 Handoff Prompt

You are the Builder for OpenAMX Sprint 141: V0.23 Complex Evaluation and
Serialization.

## Read First

- `planning/state.md` and `planning/decisions.md`.
- `planning/plan-openamxV23MasterSprintPlan.md`.
- Accepted S139 `foundation-contract.md` and `builder-evidence.md`.
- Accepted S140 `datetime-contract.md` and `builder-evidence.md`, including
  its DST, generated-build, and post-recovery audit limitations.
- All S141 packet documents, especially `requirements.md`,
  `complex-contract.md`, `acceptance.md`, and `verification-plan.md`.
- The current evaluator and transpiler Complex refusal paths, checker
  overload registration, standard-library dispatch, runtime serializers,
  output validation, and focused tests.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before source changes or dependency installation. Record the
initial worktree state and preserve all unrelated changes. Confirm the
authorized path/dependency allowlists, focused commands, artifact roots,
retry policy, and disposition process before execution.

No release, version bump, publication, deployment, distribution, public
network operation, or platform certification is authorized.

## Builder Task After Authorization

- Qualify the complex arithmetic dependency before adding it. Record exact
  version/license, numerical and principal-branch behavior, adapter
  compatibility, and root Bun/desktop/generated-runtime availability. Stop
  for Product Owner direction if no candidate qualifies.
- Implement the explicit finite Complex runtime value and a narrow adapter.
  Replace the S139 interpreter/emitter refusals without changing the
  accepted `im` syntax or static operator contract.
- Add real promotion, unary signs, `+`, `-`, `*`, `/`, exact equality,
  inequality, and real-exponent powers with principal branches.
- Add `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos`
  under `complex-contract.md`. Preserve existing Number overloads and
  base-10 `log(Number)`; implement principal base-10 `log(Complex)`.
- Implement finite/domain errors with source locations and identical
  interpreter/generated behavior.
- Implement canonical display/CSV text and `{real, imaginary}` JSON output
  without leaking the internal runtime discriminant. Preserve existing
  quoting and output-shape rules.
- Add focused tests for operators, functions, branch/domain behavior,
  normalization, JSON/CSV/report output, and generated parity. Run only
  authorized checks and preserve the first failure plus all retries.
- Complete `builder-evidence.md` with commands/CWDs, versions, library
  qualification, artifacts, raw results, changed paths, limitations, and a
  criterion-by-criterion recommendation.
- Submit the recommendation for separate Product Owner disposition. Do not
  mark S141 or V0.23 accepted based on Builder evidence alone.

## Stop Conditions

Stop and request an amendment if the implementation requires new syntax,
Complex exponents/order comparisons, changed Number math semantics, an
unqualified dependency, undocumented string coercion, changes to accepted
S139/S140/V0.22 dispositions, or unrelated source changes. Preserve
historical artifacts and user changes.