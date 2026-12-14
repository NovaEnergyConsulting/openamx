  including explicit names, visibility, declaration/source order, forward
# Sprint 149 Acceptance Criteria

Sprint 149 is complete when Langium/Typir owns the approved shared semantic
analysis path, while existing OpenAMX checker/module/type/diagnostic contracts
and module security behavior remain intact. S150/S151 must be able to consume
the documented service contract without guessing.

## Indexing, Scopes, and Linking

- Langium indexes only modules supplied by the existing approved loader or
  project-analysis boundary; it does not scan/index outside-root, symlinked,
  private, or otherwise unadmitted files.
- Cross-document references resolve under existing import/re-export rules,
  including explicit names, visibility, declaration/source order, forward
  references, local shadowing, and entry-module behavior.
- Duplicate/conflicting declarations, unresolved names/imports, invalid
  exports, cycles, module errors, and unrelated-module isolation retain
  existing behavior and diagnostic identity/location.
- Module canonical identity, containment, symlink policy, cycle handling,
  traversal/analysis bounds, and failure behavior remain owned by and
  compatible with `src/runtime/moduleLoader.ts`.

## Typir and Validation

- Typir-Langium services register and infer the current AMX type universe,
  including primitive/named, list, nullable, record, enum, dimension/unit,
  measurement, and built-in types relevant to the existing checker.
- Assignability and AMX validation rules preserve current type compatibility,
  function signatures/arguments, annotations, inference, and domain rules;
  no AMX syntax/runtime-semantic change is introduced.
- Typir/Langium results adapt to existing `CheckedType`,
  `ModuleCheckContext`, `ModuleCheckResult`, binding/type maps, and
  `checkDocumentWithRuntimePlan` structures without exposing framework types
  through the existing public API.
- Diagnostics map to existing AMX codes, messages, file identities, and
  original-document locations for both entry and imported modules.
- `checkDocument`, `checkingActivated`, and related public contracts remain
  compatible. Evaluation still uses the S148-compatible/current path; no
  evaluator visitor migration is claimed.

## Verification and Inherited Baselines

- Focused existing parser/module/type/measurement/input/TypeScript-block
  suites pass or each failure is classified with direct evidence. Test files
  remain byte-for-byte unedited; no new tests are added.
- Root `bun test` and `bun run build` results are recorded against S148's
  834-pass/9-fail baseline. Preserve the nine inherited documentation/example
  failures; identify any new regressions separately.
- Desktop typecheck/test/build and VS Code compile/test checks are reported
  at their actual scope. Preserve the inherited desktop `AMX3002` RPC failure,
  Windows UI server-start failure, and VS Code 31/1 EBUSY cleanup result; do
  not convert these into passes or repair them outside scope.
- The S148 `esbuild-tests.mjs` provider-test bundle and pinned VS Code runner
  remain in use unchanged. Report the actual host/runtime used.
- `builder-evidence.md` records exact commands/CWDs, runtime/dependency
  versions, scope/results, first failures/retries, symbol/type compatibility
  matrices, residuals, and the S150/S151 service contract. `git diff --check`
  passes.

## Exit Contract

- S150 can traverse Langium AST through the documented service/facade without
  depending on private Typir implementation details.
- S151 can request diagnostics, symbols, and inferred type facts through a
  documented shared-service API while preserving existing VS Code and desktop
  transport boundaries.
- No test-file changes, release activity, or platform-certification claims
  are included.