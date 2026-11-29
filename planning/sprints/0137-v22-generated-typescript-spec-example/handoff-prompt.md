# Sprint 137 Handoff Prompt

You are the Builder for OpenAMX Sprint 137: V0.22 Generated TypeScript,
Specification, and Example.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV22MasterSprintPlan.md`.
- All S137 packet files, especially `requirements.md`,
  `generation-contract.md`, `acceptance.md`, and `verification-plan.md`.
- S134 [`mixed-language-contract.md`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md)
  and Builder evidence; S135 [`runtime-bridge-contract.md`](../0135-v22-bun-typescript-runtime-bridge/runtime-bridge-contract.md)
  and Builder evidence; S136 closeout/evidence and its raw failures.
- `src/transpiler/graph.ts`, `src/transpiler/emit.ts`,
  `src/transpiler/index.ts`, `src/typechecker/checkDocument.ts`,
  `tests/transpiler.test.ts`, `tests/transpilerGolden.test.ts`,
  `tests/transpilerGraph.test.ts`, `docs/language-spec-v0.20.md`, and
  `examples/16_TypeScript_Transpilation.amx`.

## Authority Gate

S134, S135, and S136 are accepted/closed with recorded residuals. This packet
authorizes planning only. Obtain separate exact Product Owner authorization
before edits or generated module execution.

Keep the transpiler code-generation-only. Preserve the accepted S134/S135
mixed-language contract and explicit AMX export boundary. Do not rewrite
historical V0.20 specifications or infer S138 acceptance from S137 tests.

## Builder Task After Authorization

- Carry the S134 `CheckedDocumentWithRuntimePlan` or a narrow internal
  projection through graph preparation to the module emitter without
  changing public module-check/transpiler result contracts.
- Emit exact `ts` block bodies at source-order positions with a scoped bridge
  for visible mangled AMX bindings, supported outputs, and permitted
  mutations. Preserve block-local TS names and mutability.
- Keep graph parse/check/lowering pure. Add a side-effect sentinel that stays
  unchanged through transpilation; compile and execute generated modules only
  in an explicit isolated parity phase.
- Strict-compile mixed generated modules and compare covered outputs against
  core `loadEntryModule`, including an entry/dependency graph and explicit AMX
  export boundaries.
- Add `docs/language-spec-v0.22.md` and
  `examples/17_TypeScript_Blocks.amx`, plus narrowly needed transpiler docs.
  Preserve all V0.20 files and no-TS golden behavior.
- Run focused transpiler/parser/runtime tests, generated compile/parity, root
  typecheck, and changed-path/diff audits. Preserve all first failures/retries.
- Complete `builder-evidence.md` with commands, CWDs, compiler/runtime
  settings, raw attempts, parity evidence, and residuals for S138.

## Stop Conditions

Stop and request an amendment if the work changes S134/S135 semantics,
implicitly exports TS locals, evaluates code during transpilation, modifies
historical V0.20 contracts, requires an unapproved public API/helper change, or
overwrites accepted artifacts. Do not claim complete TypeScript coverage,
release authority, or platform certification.
