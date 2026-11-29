# Sprint 134 Verification Plan

## Status and Authorization

S133 was ACCEPTED/CLOSED WITH RECORDED RESIDUALS by the Product Owner on
2026-11-29. S134 was separately authorized on 2026-11-29 against baseline
`797d94a3a7408ced64612d15c65e8e18f3aa0796` on `feat/create-V0.22.0`; see
`builder-evidence.md` for the worktree, allowlist, commands, preservation,
retry, and disposition details. TypeScript `^5.9.3` is approved as a root
production dependency in S134; S135 retains Bun/runtime and packaged-worker
compatibility verification.

## Baseline and Preservation

- Record baseline commit, branch/worktree, `git status --short`, and current
  package/lockfile state. Preserve all user changes and S133 raw evidence.
- Keep product edits within the approved checker, diagnostic, evaluator-guard,
  dependency (if approved), and focused test files.
- Do not alter release outputs, S132/V0.21 closeout records, extension,
  transpiler, documentation examples, or generated artifacts.
- Preserve S133's raw parser attempts, including the first failure and retries.

## Focused Scenario Matrix

1. AMX binding then TS read: scalar and supported named types resolve.
2. TS output then AMX read: explicitly annotated output resolves only after
   the TS node; a preceding AMX reference fails.
3. Future AMX/TS declarations: references fail at the earlier source point.
4. Inputs/imports: visible values are readable; assignments are rejected;
   imported type/value visibility matches existing module context.
5. Mutability: TS `let` output can be assigned by later AMX/TS analysis;
   TS `const`, AMX inputs, and imported bindings cannot.
6. Collisions: duplicate TS outputs, AMX/TS duplicate bindings, and collisions
   with AMX types/enums/functions/inputs report stable source locations.
7. Type map: valid Number/String/Boolean, nullable, array, approved record,
   enum, and DateTime cases map exactly; wrong/incompatible/unsupported types
   fail without implicit coercion.
8. Compiler diagnostics: syntax and semantic failures preserve TS diagnostic
   code/message and map line/column correctly for front matter, CRLF, multiple
   blocks, and body lines after generated declarations.
9. Restrictions: static imports, import type/call, async functions,
   top-level await, unsupported declarations, and invalid AMX/TS assignments
   are rejected.
10. Preflight: a later static diagnostic is surfaced before a deliberately
    runtime-failing earlier AMX block; a valid TS block is explicitly blocked
    before any AMX evaluation until S135.
11. Compatibility: no-TS documents, ordinary `ts`/`typescript` Markdown
    fences, existing modules/imports, and AMX-only checker/evaluator behavior
    pass their focused regression suites.

## Candidate Commands

Run only after authorization, from the repository root:

```powershell
bun test tests/typescriptBlocks.test.ts
bun test tests/parser.test.ts tests/evaluator.test.ts tests/modules.test.ts
bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json
git diff --check
git status --short --untracked-files=all
```

If the test runner does not accept multiple paths in one invocation, run the
existing suites individually and preserve each raw command/output. If package
metadata changes are approved, also verify lockfile consistency and a
production install/CLI smoke in the explicitly authorized environment; do
not mutate release outputs. S135 owns packaged Bun worker compatibility.

## Stop Rules

- Stop before runtime dependency or evaluator integration if the sequencing
  decision in `requirements.md` is unresolved.
- Stop if supporting a type requires a bridge behavior not covered by the
  approved contract, or if a proposed fragment-based checker duplicates AMX
  declaration/import semantics.
- Stop if generated declarations expose future names, project ambient
  globals, packages, or host APIs unintentionally.
- Preserve initial failures and every in-scope retry; no retry cap. Stop and
  request amendment for unrelated failures or out-of-allowlist changes.
- Record unavailable checks as `BLOCKED/UNAVAILABLE` or `NOT RUN`.
