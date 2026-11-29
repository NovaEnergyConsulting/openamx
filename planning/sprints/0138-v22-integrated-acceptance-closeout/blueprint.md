# Sprint 138 Blueprint: V0.22 Integrated Acceptance and Closeout

## Approach

1. Confirm S133-S137 Product Owner dispositions and their exact accepted
   contracts. Obtain separate S138 authorization for baselines, commands,
   artifact roots, package targets, test hosts, source-change policy,
   preservation and closeout procedure.
2. Record current branch/commit and complete dirty state before testing. Create
   a unique S138 evidence root and set `OPENAMX_S123_ARTIFACT_ROOT` to an
   isolated child for every transpiler test invocation. Assert S123/S127
   protected paths remain unchanged afterward.
3. Reconcile all source contracts into `integrated-matrix.md`. Treat S137's
   `adjusted` editor diagnostic, invalid/cast generated-runtime parity, and
   incomplete TS coverage as explicit probes; do not assume them resolved.
4. Run the focused parser/checker/runtime sequence. Prove exact fence and
   source mapping, supported types/mutability, full static-before-execution,
   runtime validation, stop-on-failure, and no rollback of earlier effects.
5. Run core/CLI tests for `run`, HTML/report/data exports with shared local
   fixtures. Compare values and diagnostics to the core oracle and ensure a
   later static failure does not execute an earlier side-effect sentinel.
6. Exercise desktop job-worker operations on the generated bundle. If the
   Product Owner separately authorizes an isolated outer Electrobun build/run,
   record it as a different evidence lane. Do not touch existing accepted
   desktop outputs by default.
7. Run focused Extension Development Host tests for diagnostics on example
   17, imported/multi-file diagnostics, cleanup/ownership, inert fence
   variants, and a valid TS side-effect sentinel. Confirm no extension-side
   evaluation or Bun transpiler import. Keep the known six full-suite
   Windows cleanup/path-case failures as historical residuals unless the
   authorized focused/full rerun directly changes that evidence.
8. Strict-compile generated mixed graphs and run generated/core parity in an
   isolated harness. Include the S137 valid parity fixture, example 17, and
   invalid/cast-value validator probes. Assert transpile leaves sentinel
   unchanged before explicitly running generated code.
9. Verify the V0.22 specification/example statements match the implemented
   contracts. Test no-TS AMX compatibility and inspect historical V0.20 files
   and goldens for unintended change.
10. Verify toolchain/package routes at the authorized scope: root production
    CLI with TypeScript 5.9.3, Bun 1.4.5, Hutch-managed Bun 1.4.4, worker
    compiler presence, and isolated VSIX contents. Build/run the outer app or
    other targets only if separately authorized and safely isolated.
11. Run the root build/typecheck and focused parser, checker, runtime, CLI,
    desktop, extension and transpiler tests. Record exact CWD/commands,
    environment variables, versions, raw failures/retries, hashes, host
    matrix, protected-path audit and residuals.
12. Submit a Builder recommendation with each acceptance criterion marked
    PASS/FAIL/BLOCKED/NOT RUN and a proposed closeout with residuals. Obtain a
    separate Product Owner disposition; do not mark V0.22 closed on Builder
    recommendation alone.

## Closeout Rules

- A criterion with no direct evidence is not passed. A residual may be
  accepted only when explicitly named and dispositioned by the Product Owner.
- Distinguish source-level tests, Extension Host tests, worker bundle tests,
  outer desktop app tests, isolated package inspection and platform runs.
- Preserve every first failure and retry in chronological order. No retry cap
  applies while attempts stay in the authorized scope.
- No release, publication, distribution, or platform certification claim is
  made by a passing S138 test matrix.
