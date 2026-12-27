# Sprint 0159 Handoff Prompt: V0.27 Optional-Tolerance Runtime Correction

You are the Builder for OpenAMX Sprint 0159. Correct the interpreter runtime
failure for omitted optional tolerance arguments in `an.allclose` and
`an.isclose`. Keep the change within the accepted scope and stop if the fix
requires a broader change.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`
- `planning/ARCHITECT_BRIEFING.md`, especially the current Executive summary,
  Readiness signals, Plan corrections, and Do/Owner/Decision lines
- `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- `planning/plan-openamxV27MasterSprintPlan.md`
- All four files in
  `planning/sprints/0159-v27-optional-tolerance-runtime-fix/`
- `src/runtime/nativeApiRuntime.ts` and
  `tests/nativeApiRuntime.test.ts`
- The S155-S158 records referenced by the current briefing; use them as
  historical evidence, not permission to reopen their residuals

## Task Contract

- **objective**: Make interpreter calls to `an.allclose` and `an.isclose`
  work when optional tolerance arguments are omitted, preserving package
  defaults and existing Measurement rules.
- **owns**: After the Builder code gate, `src/runtime/nativeApiRuntime.ts`,
  `tests/nativeApiRuntime.test.ts`, this sprint's `builder-evidence.md`, and
  S159-specific entries in `planning/state.md` and
  `planning/decisions.md`.
- **must_not**: Do not change package/catalog files, the transpiler, language
  contract, docs/examples, generated outputs, desktop/VS Code code, or prior
  sprint records. Do not alter tolerance defaults or Measurement semantics,
  install dependencies, access the network, run unrelated host/UI suites, or
  clean outputs/caches/temp data.
- **acceptance**: Meet every criterion in `acceptance.md`, including two- and
  three-argument regressions for both calls, retained provided-tolerance
  validation, passing focused/full checks, and unchanged protected surfaces.
- **verification**: From repository root, run exactly:
  `bun run tsc --noEmit`; `bun test tests/nativeApiRuntime.test.ts`;
  `bun test`; and `git diff --check`. Do not run `bun run build`; it
  regenerates protected diagram output.

## Builder Code Gate

Before editing any source or test file, present the exact file-by-file plan,
scope guards, and acceptance criteria, then wait for explicit human approval
of that plan. The approval to prepare or accept this sprint pack is not
approval to write code. Run the listed validation commands only after code
gate approval. Do not retry a failed command to force a green result; record
the first result and request direction if a repair would exceed the narrow
scope.

## Required Closeout

- Record the exact changed files, command/CWD/result rows, test-count
  arithmetic, and any deviation or residual in `builder-evidence.md`.
- Update only S159 entries in `planning/state.md` and
  `planning/decisions.md`; do not edit S155-S158 records.
- Leave S158 acceptance and its separate host/UI/release boundaries intact.
  Sprint 159 completion grants no release, deployment, or platform authority.
