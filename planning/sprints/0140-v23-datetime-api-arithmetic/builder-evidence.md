# Sprint 140 Builder Evidence

## Status

Implementation is complete at the focused evidence scope. The authorized focused output tests left 11 untracked temporary directories at the repository root, outside the approved S140 artifact destination. The Product Owner separately authorized removal of exactly those 11 paths; all 11 were removed. The final status capture predates recovery, and no post-recovery status or tests were run. The Product Owner subsequently ACCEPTED/CLOSED Sprint 140 with the recorded limitations. This is not V0.23-wide acceptance.

## Authorization and Baseline

- Product Owner authorization: on 2026-12-02, the Product Owner stated, "Authorized, proceed with implementation of this sprint," and separately approved the proposed S140 path allowlist, focused checks/artifact destinations, and packet retry/disposition policy.
- Initial worktree: clean; branch `feat/create-v0.23`; commit `dec86d33646410ce0be5f923bf08a2ffb377e926`; repository root `C:\Users\gamez\Programming\openamx`.
- Initial `git status --short --branch --untracked-files=all` contained only `## feat/create-v0.23`.
- Package version remained `0.22.0`; no package metadata or release files were changed.
- Host: Windows `10.0.26300.0`, AMD64; timezone `W. Australia Standard Time`, observed offset `+08:00`.
- Toolchain: Bun `1.4.5`; TypeScript `5.9.3`; Node `v24.13.1`.
- Retry policy: no cap within the authorized scope. Preserve the first failure and every retry chronologically.
- No release, build, full root suite, publication, deployment, distribution, public network operation, or platform certification was performed.

## Changed Paths

Implementation:

- `src/runtime/dateTime.ts` (new shared strict parser, nanosecond instant arithmetic, local construction, calendar arithmetic, and DateTimeUnit helpers)
- `src/typechecker/checkDocument.ts`
- `src/runtime/standardLibrary.ts`
- `src/runtime/evaluateExpression.ts`
- `src/runtime/inputData.ts`
- `src/runtime/outputData.ts`
- `src/transpiler/emit.ts`
- `src/transpilerRuntime.ts`

Tests:

- `tests/evaluator.test.ts`
- `tests/inputData.test.ts`
- `tests/outputData.test.ts`
- `tests/valueSerialization.test.ts`
- `tests/transpiler.test.ts`

Evidence and raw artifacts:

- `planning/sprints/0140-v23-datetime-api-arithmetic/builder-evidence.md`
- `planning/sprints/0140-v23-datetime-api-arithmetic/artifacts/run-01/raw/`
- `planning/sprints/0140-v23-datetime-api-arithmetic/artifacts/run-01/transpiler-tests/`

No accepted S139 or V0.22 record, specification, prior sprint artifact, package/build output, or unrelated source path was edited.

## Implementation Summary

- The checker, evaluator, JSON/CSV input, typed JSON/CSV output, and generated input descriptors use the shared DateTime parser. The accepted explicit-offset representation and 1-to-9 fractional digits are retained.
- Instant calculations use integer nanoseconds. Smaller-unit differences use elapsed durations and truncate toward zero; year/month differences use completed anniversaries in the `from` offset. Calendar arithmetic clamps month ends and leap days; elapsed additions preserve the input offset spelling and fraction.
- All five functions have static signatures and interpreted dispatch. Runtime checks enforce exact arities, DateTimeUnit members, finite integer fields/values, valid dates, and supported result range.
- Generated AMX expressions lower DateTimeUnit members to their primitive string values without declaring a value visible to TypeScript blocks. Generated builtin calls carry per-argument source context while retaining the existing three-argument `amxBuiltin` public call shape.
- Typed output validation rejects malformed DateTime values; valid values remain strings in JSON, CSV, and scalar serialization.
- The generated parity fixture redirects its runtime import to `src/transpilerRuntime.ts` because the repository's existing `dist` bundle is intentionally not rebuilt or modified. Generated TypeScript is strict-compiled and executed against that source runtime.

## Verification

All commands ran from `C:\Users\gamez\Programming\openamx`. The focused suite used `OPENAMX_S123_ARTIFACT_ROOT=planning/sprints/0140-v23-datetime-api-arithmetic/artifacts/run-01/transpiler-tests`. Raw transcripts are under the S140 `artifacts/run-01/raw/` directory.

Focused command:

```powershell
bun test [--timeout=15000] tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/v14MathLibrary.test.ts tests/transpiler.test.ts
```

The first attempt omitted the timeout option. Attempt 01 through attempt 11 are retained as `attempt-01-validation.log` through `attempt-11-acceptance-matrix.log` (with descriptive filenames for attempts 02-10). Results and material observations:

| Attempt | Result | Observation |
| --- | --- | --- |
| 01 | FAIL, 183 pass / 1 fail | Existing generated/core validation test exceeded Bun's default 5-second timeout at 5.18s. Raw: `attempt-01-validation.log`. |
| 02 | PASS, 184 / 0 | Same suite with `--timeout=15000`. Raw: `attempt-02-validation-timeout-15000.log`. |
| 03 | PASS, 188 / 0 | Shared arithmetic utility and direct boundary tests. Raw: `attempt-03-shared-dateTime-utility.log`. |
| 04 | PASS, 188 / 0 | Checker/runtime/generated registration and output validation. Raw: `attempt-04-api-registration.log`. |
| 05 | FAIL, 192 pass / 3 fail | Test issues: negative zero expectation, duplicate output name, and generated DateTimeUnit reference missing from emitted code. Raw: `attempt-05-acceptance-tests.log`. |
| 06 | FAIL, 193 pass / 2 fail | Follow-up exposed a second negative-zero assertion and stale `dist` runtime resolution in the generated runner. Raw: `attempt-06-corrected-parity.log`. |
| 07 | FAIL, 194 pass / 1 fail | Generated test supplied an object instead of a scalar Boolean input. Raw: `attempt-07-corrected-fixtures.log`. |
| 08 | FAIL, 194 pass / 1 fail | Core and generated runtime error columns differed because generated arguments shared the call-site location. Raw: `attempt-08-source-runtime-parity.log`. |
| 09 | FAIL, 194 pass / 1 fail | Per-argument locations fixed parity, but a fourth public bridge argument broke strict compilation against the unchanged `dist` declaration (TS2554). Raw: `attempt-09-argument-locations.log`. |
| 10 | PASS, 195 / 0 | Kept the public three-argument bridge and carried argument locations as internal context metadata. Raw: `attempt-10-internal-arg-context.log`. |
| 11 | PASS, 196 / 0 | Expanded all-unit, signed arithmetic, CSV, and invalid-runtime coverage. Raw: `attempt-11-acceptance-matrix.log`. |

- No-emit typecheck: `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`; PASS, exit 0. Raw: `attempt-01-noemit-typecheck.log`.
- Whitespace: `git diff --check`; PASS, exit 0. Raw: `final-diff-check.log`.
- Final status capture before the recovery amendment: `final-status.log`.
- VS Code diagnostic scans were also queried during editing; no diagnostics were reported for the touched source and test files. These scans were supplemental and are not an acceptance gate.
- The generated parity fixture covers deterministic `createDateTime`, `dateDiff`, `addToDateTime`, and `subtractFromDateTime` values, strict TypeScript compilation, and matching invalid-call code/line/column. `now()` local-offset behavior is covered in the interpreter suite; generated `now()` is not separately compared because consecutive calls are time-dependent.
- Host DST gap/ambiguity behavior was not exercised; the recorded Western Australia host does not observe DST. No named/IANA timezone behavior is claimed.

## Preservation Incident

The authorized output-data tests created the following untracked root-level paths, visible in the final `git status` capture. They were absent from the clean initial status. They are outside the approved S140 artifact destination; no cleanup or modification was attempted.

- `openamx-output-test-1796171334092-n08s82yzpmn/.keep`
- `openamx-output-test-1796171371522-pabu1z1tee8/.keep`
- `openamx-output-test-1796171454942-tqgmo067mrf/.keep`
- `openamx-output-test-1796171568838-1to2raumfp7/.keep`
- `openamx-output-test-1796171681108-hb8dnzw8vhj/.keep`
- `openamx-output-test-1796171772024-kom7vgrw0ki/.keep`
- `openamx-output-test-1796171810263-w0i8t8t2apb/.keep`
- `openamx-output-test-1796171852402-7myrp8i54p/.keep`
- `openamx-output-test-1796171903043-arad2equ81q/.keep`
- `openamx-output-test-1796171949322-orurb2jyiik/.keep`
- `openamx-output-test-1796172019342-tiadbsbk13r/.keep`

On 2026-12-02, the Product Owner separately authorized removal of only the 11 paths listed above. The cleanup command reported `REMOVED` for each exact directory. No other paths were changed. Per the amendment scope, no tests or final `git status` were rerun afterward; `final-status.log` is the pre-recovery audit.

## Criterion Recommendation

| Criterion | Evidence | Recommendation |
| --- | --- | --- |
| Five exact signatures and DateTimeUnit use | Static arities/types and runtime dispatch covered in evaluator tests; all six enum members remain primitive strings. | PASS |
| TypeScript-block visibility unchanged | Transpiler regression rejects DateTimeUnit and `now()` in a TypeScript block; generated AMX enum members are emitted as local primitive expressions. | PASS |
| Strict DateTime format and shared validation | Checker, runtime, JSON/CSV input, generated descriptors, and typed output use the shared parser; malformed, offset-free, invalid date/time/offset and excess fractional precision are rejected. | PASS |
| Local now/createDateTime | Interpreter tests cover host offset, explicit form, omitted defaults, calendar validation, and clock bounds. DST normalization remains untested. | PASS WITH HOST LIMITATION |
| Nanosecond precision and differences | 1-9 digit parsing, exact fractional elapsed differences, all six units in both directions, truncation, offset conversion, and month/year anniversaries are covered. | PASS |
| Addition/subtraction | All units, signed amounts, month-end/leap-day clamping, offset spelling/fraction preservation, elapsed duration, and overflow are covered. | PASS |
| JSON/CSV/report value boundaries | JSON/CSV DateTime strings retain nine digits and offset spelling; malformed typed output rejects; scalar formatting remains text. | PASS |
| Interpreter/generated parity | Strict generated compile, deterministic values, and invalid-call code/location parity pass against the source runtime. No package build or `dist` refresh was authorized. | PASS AT SOURCE-RUNTIME SCOPE |
| Preservation and evidence | Raw attempts/retries are retained under S140. Eleven output-test `.keep` paths escaped to the repository root; the Product Owner authorized exact cleanup and all eleven were removed. No post-recovery status audit was authorized or run. | PASS WITH RECORDED LIMITATION |
| Authority and historical records | No release work or S139/V0.22 disposition changes. | PASS |

**Builder recommendation: IMPLEMENTED; RECOMMEND CLOSEOUT WITH RECORDED LIMITATIONS.** The focused functional criteria pass at the recorded scope, and the preservation incident was recovered under a separate exact Product Owner amendment. The Product Owner stated on 2026-12-02: “This sprint is accepted and can be closed.” **Disposition: ACCEPTED/CLOSED for Sprint 140.** The post-recovery worktree status was not rechecked. This disposition does not accept V0.23 as a whole and does not authorize release activity.
