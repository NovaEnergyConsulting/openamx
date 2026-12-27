# Sprint 0159 Acceptance Criteria

Sprint 0159 is complete when:

- `an.allclose(a, b)` and `an.isclose(a, b)` execute through the interpreter
  without a missing-source-metadata `TypeError`.
- Both calls work with two positional arguments and with a third positional
  `rtol` argument while `atol` remains omitted. Tests cover ordinary numeric
  operands and Measurement operands for the affected path.
- Omitted tolerance values remain omitted at the backend boundary, preserving
  package defaults. No new hard-coded tolerance behavior is introduced.
- Existing fully supplied tolerance behavior remains covered. Supplied
  Measurement tolerances remain dimensionless and non-affine; unsupported
  tolerance units still fail with the established source-located AMX error.
- Compared Measurement values retain existing compatible-unit validation;
  no Measurement or comparison semantics outside omitted-argument handling
  change.
- The focused runtime tests pass, `bun run tsc --noEmit` passes, the full root
  test suite passes, and `git diff --check` passes.
- Only the approved runtime/test files and S159 evidence/planning-ledger
  entries change. Package files, generated diagram runtime, transpiler,
  docs/examples, desktop/VS Code sources, and prior sprint records remain
  untouched.
- S158 remains accepted and closed. Its browser/host residuals and the S157
  CLI disposition remain distinct and unchanged; no release, deployment, or
  platform-readiness claim is made.
- `builder-evidence.md` reports the exact file list, commands/CWDs, test
  arithmetic, results, and any divergence or remaining limitation.
