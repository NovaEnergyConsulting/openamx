# Sprint 135 Verification Plan

## Status and Authorization

Architect-prepared candidate. S134 was ACCEPTED/CLOSED WITH RECORDED
RESIDUALS on 2026-11-29. This packet does not authorize implementation,
package builds, or verification. Obtain separate exact Product Owner
authorization for baseline, worktree, allowlist, commands, package targets,
evidence roots, preservation, retry/stop policy, and disposition.

## Baseline and Preservation

- Record baseline commit/branch, initial `git status --short`, root and
  desktop package/lock state, Bun CLI version, Hutch-managed Bun version, and
  TypeScript version.
- Preserve S133/S134 accepted evidence and all S134 raw failures/retries.
- Keep edits within the runtime evaluator/environment, narrowly shared
  validator, internal analyzer runtime-plan surface, focused tests, and
  explicitly approved package/engine changes.
- Do not modify release outputs, update assets, V0.21 records, editor
  execution surfaces, or generated TypeScript output.
- Use local fixtures only. No external URL, network fetch, release assembly,
  publication, or production artifact mutation is authorized.

## Focused Runtime Scenarios

1. AMX binding/input -> TS read, then TS output -> later AMX read.
2. AMX mutable scalar assigned in TS and observed by later AMX; TS `let`
   reassigned in later TS/AMX; TS `const` assignment rejected statically.
3. Mutable AMX/TS lists support typed mutation; immutable input/import/TS
   const lists remain protected under ordinary well-typed TS.
4. Nullable, nested arrays, records with inherited effective fields, enums,
   and branded DateTime reads/assignments follow S134 mappings.
5. Runtime values produced with explicit unsafe TypeScript assertions are
   checked: NaN/Infinity, wrong scalar, null mismatch, array element error,
   missing/extra record field, invalid enum member, and invalid DateTime
   reassignment.
6. Function/class/symbol/opaque outputs cannot enter AMX; no implicit
   coercion occurs.
7. Static error in a later node prevents an earlier AMX block with a
   detectable side effect from executing.
8. Transpiler failure in a later block is discovered before any block
   executes; runtime exception in a later block stops at that point and
   earlier side effects remain observable.
9. Runtime syntax/exception/validation diagnostics map to the original file
   and TS block/body location; wrapper offsets do not leak to users.
10. No-TS AMX documents, module imports, inputs, reports, and evaluator
    behavior pass focused regressions.

## Candidate Commands

Run only after authorization, from repository root:

```powershell
bun test tests/typescriptBlocks.test.ts
bun test tests/parser.test.ts tests/evaluator.test.ts tests/modules.test.ts
bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json
bun install --frozen-lockfile --dry-run
git diff --check
git status --short --untracked-files=all
```

From `desktop-app/`, run the currently approved worker/package build and
focused worker tests. Candidate checks include the desktop typecheck, actual
`jobWorker.ts` bundle build, and a packaged/local-worker smoke using only local
fixtures. Record exact Hutch/Bun commands and package inspection. Do not
overwrite any existing accepted release output; use an authorized temporary
build/evidence root.

## Toolchain and Packaging Checks

- Record and run `Bun.Transpiler` API probes under each Bun version being
  considered. Test TS lowering, synchronous execution suitability, no module
  resolution, error behavior, and source-map/stack behavior.
- Verify the selected API exists in the candidate minimum Bun version; root
  `engines.bun >=1.0.0` is not proof. Amend engine/minimum metadata only with
  approval and matching CI/package evidence.
- Verify TypeScript `5.9.3` is installed as a production dependency and can
  be imported in the built root CLI runtime.
- Build and inspect the actual desktop Bun worker artifact. Confirm it embeds
  the TypeScript compiler or resolves the declared production package at
  runtime. Exercise compiler analysis and TS execution in that worker using
  controlled local fixture code.
- Record only the OS/architecture/runtime combinations actually exercised;
  all others remain unverified.

## Stop Rules

- Stop if static analysis is bypassed, any block executes before all static
  checks/transpilation complete, or a failure continues into later nodes.
- Stop if the runtime requires module loading, async functions, top-level
  await, a worker/security boundary, hidden record/enum tags, or changes to
  AMX input/module serialization beyond the accepted contract.
- Stop if the selected Bun API is unavailable in the desktop runtime or the
  compiler cannot be included/resolved in the actual worker package.
- Preserve first failures and every authorized retry; no retry cap. Stop for
  out-of-scope changes or external activity.
- Record unrun/unavailable checks explicitly; do not infer compatibility or
  platform support from source-level tests alone.
