# Sprint 137 Blueprint: V0.22 Generated TypeScript, Specification, and Example

## Approach

1. Confirm S134/S135 acceptance and obtain exact S137 authorization. Record
   baseline, dirty state, allowed paths, artifact roots, test commands, and
   retry/stop policy. Keep S136 accepted residuals unchanged.
2. Read `generation-contract.md`, S134's `CheckedDocumentWithRuntimePlan`,
   and the existing V0.20 emitter/spec/example contracts. Establish a small
   mixed fixture and its core runtime result before modifying the emitter.
3. Extend `PreparedModule`/graph preparation internally to retain the checked
   TypeScript block plan needed by the emitter. Keep public transpiler results
   and AMX module export contracts unchanged unless separately approved.
4. Change `ModuleEmitter.emit()` to emit each TS node at its source-order
   position with an explicit lexical/value bridge to current generated AMX
   locals. Preserve block-local helpers, output scope, mutation writeback,
   const/read-only rules, and generated identifier hygiene.
5. Keep graph transpilation pure: parse, type-check, and generate only. Add a
   side-effect sentinel proving the API/CLI graph generation does not execute
   TS source. Ensure a late graph error returns diagnostics and no partial
   modules.
6. Strict-compile representative generated mixed modules using the supported
   TS 5.9.3/ES2022/ESNext configuration. Execute the compiled modules only in
   a separate isolated harness, then compare their observable outputs with
   `loadEntryModule` for the same AMX document.
7. Cover one entry module and a reachable AMX graph where a module contains a
   TS block; preserve existing import identity and explicit export behavior.
   TS local outputs must not become cross-module exports implicitly.
8. Add `docs/language-spec-v0.22.md` and
   `examples/17_TypeScript_Blocks.amx` from the ratified contracts. Test the
   exact example through parse/check/core evaluation and generated parity.
9. Update the V0.20 transpilation example/documentation navigation additively
   only if needed. Do not rewrite V0.20 specification or change no-TS
   generated output without a demonstrated defect and approved amendment.
10. Run focused emitter/golden/graph tests, generated strict compile/parity,
    root typecheck, docs/example checks, and diff/path audits. Preserve raw
    attempts and hand S138 the exact tested matrix and residuals.

## Core Implementation Questions

- Which internal representation carries per-node runtime plans through
  `prepareGraph` without public API churn?
- How does a generated TS wrapper pass visible values, return declared
  outputs, and write back assignments while preserving TS local scope?
- How are AMX identifiers that the emitter mangles exposed to source-level TS
  names without collisions or future-binding visibility?
- How are TS outputs represented as local generated bindings and later
  explicit AMX exports handled without changing existing module boundaries?

Resolve these with the smallest implementation and parity fixture that proves
the behavior. Do not introduce a second type checker or execute TS during
emission.

## Evidence Matrix

| Area | Proof | Limitation |
| --- | --- | --- |
| Source-order emitter | Interleaved AMX/TS/AMX generated output and runtime parity | Only covered language subset |
| Graph behavior | Mixed entry/dependency graph compiles and preserves explicit exports | No generated TS imports/modules from TS blocks |
| Non-execution | Side-effect sentinel remains unchanged through graph transpilation | Generated module is explicitly run later in a separate test |
| Specification/example | Example passes core and generated fixture tests | No whole-language completeness claim |
| Compatibility | V0.20 goldens/no-TS fixtures retain current output | No unrelated emitter refactor |

## Risks and Stop Conditions

- Raw TS text cannot directly reference mangled AMX locals. Stop if a small
  lexical bridge cannot preserve scope and mutable writeback without changing
  public helper/runtime contracts.
- Generated declaration placement can accidentally make future AMX names
  available earlier than allowed. Assert both output positions and runtime
  behavior, including a future-name static error.
- Generated module functions and AMX exports must not be shadowed by TS local
  outputs or helpers. Keep TS block scopes isolated.
- S137 is parallel to S136 by plan but both are now prepared against a shared
  runtime contract. Do not copy stale S136 residuals into generation
  semantics or widen into S138 closeout.
- Stop if the work requires a change to S134/S135 semantics, historical V0.20
  contracts, external package resolution, or runtime execution during emit.
