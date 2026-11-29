# Sprint 134 Blueprint: V0.22 Mixed-Language Type Analysis

## Approach

1. Obtain explicit Product Owner disposition for S133 and S134 execution
   authorization. Capture the baseline, dirty state, changed-file allowlist,
   evidence root, command matrix, and retry/stop policy.
2. Resolve the compiler dependency sequencing conflict in `requirements.md`.
   The checker is called before evaluation; do not import TypeScript from a
   production path while it is development-only. Record any master-plan
   amendment before changing package metadata.
3. Ratify `mixed-language-contract.md` decisions for output syntax, supported
   annotations, named record/enum declarations, optional/inherited fields,
   DateTime representation, collisions, and mutability before implementing
   the bridge-facing type metadata.
4. Refactor the existing AMX checker at its smallest useful boundary so one
   source-ordered pass processes AMX statements and TS nodes. Preserve the
   existing `checkDocument` API and its behavior for documents without `ts`.
   Prefer an internal analysis state/cursor over rechecking arbitrary
   document fragments with incomplete binding context.
5. At each TS node, generate a virtual declaration view from only current
   AMX/TS bindings, inputs/imports, and visible record/enums. Keep generated
   declarations in a separate virtual source from the raw body to simplify
   diagnostic mapping. Do not resolve user packages or execute generated or
   source TypeScript.
6. Run TypeScript compiler diagnostics with strict nullability and deterministic
   options. Reject module syntax, imports, async functions, top-level await,
   unsupported output shapes, and collisions. Map body diagnostics through
   `contentSource` and feed supported annotated outputs back into the AMX
   checker state with their mutability.
7. Integrate the static analysis before evaluation. Any static failure blocks
   all AMX execution. Until S135 is complete, reject statically valid TS
   documents with an explicit unsupported-execution diagnostic before running
   any AMX statements.
8. Add focused tests for visibility, type conversion, mutability, imports,
   collisions, compiler diagnostics/source maps, module/async restrictions,
   no-side-effect preflight, and legacy no-TS compatibility.
9. Run the focused new suite, existing checker/evaluator/parser regressions,
   root no-emit typecheck, and diff/path audit. Preserve all first failures
   and retries. Hand the approved type/validation contract to S135.

## Analysis State

At minimum, the internal per-document state must retain:

- Current AMX `CheckedType` bindings and named type/enum declarations.
- Binding mutability and origin (AMX mutable binding, input, imported,
  TypeScript `const`, or TypeScript `let`).
- Values/types visible at the current source position, without future
  declarations.
- Supported TypeScript outputs and their original declaration locations.
- Source-order node index and the original source location for diagnostics.

Do not add this metadata to public module exports unless required by existing
contracts. Existing AMX checking remains authoritative for AMX type rules.

## Evidence Matrix

| Area | Proof | Limitation |
| --- | --- | --- |
| Visibility | Prior names resolve, future names fail in both directions | Static only; no runtime bridge |
| Type map | Each supported scalar/container/named type maps; unsupported types diagnose | Runtime shape validation belongs to S135 |
| Mutability/collisions | AMX mutable bindings can be assigned; inputs/imports/const cannot; collisions fail | No actual TS mutation execution |
| Diagnostics | TypeScript code/message and original source span retained | Editor presentation belongs to S136 |
| Preflight | Later static error prevents earlier AMX evaluation; valid TS is explicitly blocked until S135 | No TS block execution |
| Compatibility | Existing no-TS parser/checker/evaluator tests remain unchanged | No generated-module parity |

## Risks and Stop Conditions

- The current AMX checker keeps its symbol maps inside `checkDocument`; a
  fragment-by-fragment wrapper may lose declarations, imports, exports,
  dimensions, or mutability. Stop and replan rather than duplicate checker
  semantics.
- Synthetic type declarations can shift diagnostics if concatenated into the
  TS body. Keep virtual declaration and body files distinct, or prove an exact
  mapping with tests.
- Structural TypeScript records and enum unions may not preserve AMX identity
  or runtime validation semantics. Do not silently widen the mapping; record
  a Product Owner-approved contract decision.
- Runtime TypeScript dependency placement conflicts with the current sprint
  sequence. Stop before package or evaluator integration if that decision is
  unresolved.
- Stop on any need for TypeScript execution, editor integration, transpiler
  output, sandboxing, broad AMX type changes, or work outside the allowlist.
