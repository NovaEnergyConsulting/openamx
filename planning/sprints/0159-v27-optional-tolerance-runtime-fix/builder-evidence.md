# Sprint 0159 Builder Evidence

## Outcome

Implemented the narrow omitted-optional-tolerance correction for interpreter
calls to `an.allclose` and `an.isclose`. Measurement argument discovery now
considers only supplied arguments with available source nodes; backend
arguments are not synthesized or changed. Regression coverage exercises
numeric and Measurement values, two-argument calls, `rtol`-only calls, and
rejection of dimensioned Measurement tolerances.

## Changed files

- `src/runtime/nativeApiRuntime.ts`
- `tests/nativeApiRuntime.test.ts`
- `planning/sprints/0159-v27-optional-tolerance-runtime-fix/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

No package, catalog, transpiler, generated output, docs/examples, desktop/VS
Code, or prior sprint evidence files changed. There is no `planning/ROADMAP.md`
to update.

## Validation

All commands ran from the repository root on Windows with Bun 1.4.5.

| Exact command | Result |
| --- | --- |
| `bun run tsc --noEmit` | Exit 0 before and after the test-only source-line expectation correction. |
| `bun test tests/nativeApiRuntime.test.ts` — first run | Exit 1; 8 passed, 1 failed, 103 expectations. The test expected source line 3; the wrapped document reported line 4. |
| `bun test tests/nativeApiRuntime.test.ts` — after correcting the test expectation | Exit 0; 9 passed, 0 failed, 107 expectations. |
| `bun test` | Exit 0; 876 passed, 0 failed, 6,976 expectations across 59 files. |
| `git diff --check` | Exit 0; no whitespace errors. |

The first focused-test failure was confined to its expected diagnostic line.
One in-scope assertion correction resolved it; no product-code repair or scope
change was needed.

## Test-count arithmetic

The accepted S158 root result was 875 tests. S159 adds one focused regression
test, so the root total is 876 passing tests; the focused suite is included in
the full root run and must not be added again. The focused file reports 9
passing tests and 107 expectations; the full run reports 6,976 expectations.

## Residuals and scope

Sprint 158 remains accepted and closed. S155-S158 host/UI/CLI residuals remain
separate and unchanged. No desktop, browser, VS Code, release, deployment, or
platform-readiness work was performed or claimed. Product Owner disposition
of this Builder closeout remains separate.
