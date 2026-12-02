# Sprint 140 Handoff Prompt

You are the Builder for OpenAMX Sprint 140: V0.23 DateTime API and
Arithmetic.

## Read First

- `planning/state.md` and `planning/decisions.md`.
- `planning/plan-openamxV23MasterSprintPlan.md`.
- Accepted Sprint 139 `builder-evidence.md` and `foundation-contract.md`.
- All S140 packet documents, especially `requirements.md`,
  `datetime-contract.md`, `acceptance.md`, and `verification-plan.md`.
- Existing DateTime validation in the checker, evaluator, input path, and
  generated runtime; standard-library call dispatch; and focused evaluator,
  input/output, serializer, and transpiler tests.
- V0.22 closeout records and residuals. Preserve them unchanged.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before source edits or verification. Record the initial
worktree state and preserve all unrelated changes. Confirm the authorized
path allowlist, focused commands, artifact destinations, retry policy, and
disposition process before execution.

No release, version bump, publication, deployment, distribution, public
network operation, or platform certification is authorized.

## Builder Task After Authorization

- Implement and statically register the five exact DateTime functions in
  `datetime-contract.md`, using `DateTimeUnit` from S139.
- Centralize DateTime parsing, validation, offset handling, arithmetic, and
  formatting. Preserve existing explicit-offset values and all 1-to-9
  fractional-second precision in calculations.
- Implement host-local `now()` and `createDateTime()` with explicit local
  offsets, defaults, and validated calendar/clock fields.
- Implement signed completed anniversary differences for years/months and
  elapsed-duration differences for smaller units, truncating toward zero.
- Implement signed calendar year/month addition with month-end/leap-day
  clamping and elapsed-duration addition/subtraction for smaller units.
  Preserve the input offset and fractional value; reject unsupported range
  results.
- Integrate shared validation and behavior into interpreter, input/output,
  and generated-runtime paths. Keep TypeScript-block visibility unchanged.
- Add focused tests for every acceptance category and interpreter/generated
  parity. Run only authorized checks and preserve the first failure plus all
  retries.
- Complete `builder-evidence.md` with commands/CWDs, host timezone and
  versions, artifact roots, raw results, changed paths, limitations, and a
  criterion-by-criterion recommendation.
- Submit the recommendation for separate Product Owner disposition. Do not
  mark S140 or V0.23 accepted based on Builder evidence alone.

## Stop Conditions

Stop and request an amendment if the implementation changes the accepted
DateTime format, discards accepted fractional precision, adds named/IANA
timezone semantics, exposes built-ins through TypeScript blocks, changes
accepted S139/V0.22 dispositions, differs between interpreter and generated
execution, or requires unrelated source changes. Preserve historical
artifacts and user changes.