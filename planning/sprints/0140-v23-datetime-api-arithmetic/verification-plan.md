# Sprint 140 Verification Plan

## Status and Authorization

Architect-prepared candidate. Sprint 139 is ACCEPTED/CLOSED; this packet is
planning only and does not authorize implementation, package builds,
verification, or sprint disposition. Obtain separate exact Product Owner
authorization for baseline, changed-path allowlist, commands, artifact roots,
preservation, retry policy, and disposition process.

## Baseline and Preservation

- Record branch/commit, `git status --short --untracked-files=all`, Bun and
  TypeScript versions, package state, host timezone, OS, and architecture.
- Preserve all unrelated dirty files and accepted S139 evidence. Do not
  write into prior sprint artifact directories or existing package/build
  outputs.
- Use a unique S140 root such as
  `planning/sprints/0140-v23-datetime-api-arithmetic/artifacts/run-01/`
  after authorization. Direct generated/transpiler test outputs to an
  isolated child if the test harness supports an output override.
- Preserve the first failure and every retry chronologically. No retry cap
  applies while attempts stay in the separately authorized scope.
- No public network, release, publication, deployment, distribution, or
  platform-certification work is authorized.

## Focused Root Checks

Run only after authorization, from the repository root. Candidate focused
suite based on the V0.23 master plan and current test homes:

```powershell
bun test tests/evaluator.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/v14MathLibrary.test.ts tests/transpiler.test.ts
```

Add the nearest existing parser/typechecker/module test if signatures or
contextual DateTime literals require it. If a focused DateTime utility test
file is needed, include it and explain why existing test homes are unsuitable.
Inspect `package.json` and run the narrowest non-emitting typecheck available.
Run a build only if specifically authorized and its output is isolated.
Finish with:

```powershell
git diff --check
git status --short --untracked-files=all
```

Do not run the full root suite as a substitute for S143 integrated
acceptance.

## Scenario Matrix

1. Typecheck each function's exact argument order, required/optional count,
   return type, and wrong arities/types. Verify DateTime literals are
   contextually checked in `dateDiff` and arithmetic calls.
2. Verify all six `DateTimeUnit` members typecheck and evaluate to their
   expected strings. Confirm the APIs are not exposed to TypeScript blocks.
3. Verify `now()` and `createDateTime` local-offset output, omitted-field
   defaults, valid field combinations, fractional/non-finite fields, invalid
   calendar dates, hour/minute/second limits, and host DST behavior. Record
   the host timezone and distinguish normalized DST cases from invalid
   calendar fields.
4. Validate strings with `Z`, positive/negative offsets, zero offsets,
   year boundaries, and 1-to-9 fractional digits. Reject offset-free,
   malformed, impossible, out-of-range, leap-second, and invalid-offset
   values consistently in the checker, evaluator, input validation, and
   generated-runtime descriptor path.
5. Test `dateDiff` in both directions for every unit, exact and partial
   boundaries, truncation toward zero, differing source offsets, leap-day
   and month-end anniversaries, and sub-millisecond fractions.
6. Test add/sub for every unit, positive/negative values, leap-day and
   month-end clamping, exact input-offset preservation, fractional-second
   preservation, elapsed-day behavior, and range overflow.
7. Run each representative valid and invalid case through interpreter and
   generated execution. Compare result values and failure category/location;
   any mismatch is a blocker and must not be reported as parity.
8. Verify JSON/CSV/report output retains offset-bearing DateTime strings and
   existing output behavior. Confirm no epoch or object representation was
   introduced.

## Evidence and Stop Rules

- Mark every acceptance criterion PASS, FAIL, BLOCKED, or NOT RUN with direct
  evidence. Record commands, CWDs, environment/timezone, versions, artifact
  paths, changed files, raw failures/retries, and remaining limitations.
- Stop if existing offset-bearing strings change validity, if any path
  silently truncates fractional precision, if core/generated semantics
  differ, or if the implementation requires named timezone support or
  TypeScript-block exposure.
- Stop on writes outside the authorized paths or to historical artifacts;
  preserve and report the incident rather than restoring files without
  explicit authorization.
- Submit a Builder recommendation and wait for separate Product Owner
  disposition. Do not infer V0.23 completion or release authority.