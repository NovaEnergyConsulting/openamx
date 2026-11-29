# Sprint 135 Runtime Bridge Contract

## Status and Authority

Architect-prepared runtime proposal based on the accepted S134 contract.
Ratify implementation details with the Product Owner before source changes.
This document defines intended trusted-code execution behavior, not a
sandbox or security boundary.

S134 promoted TypeScript `^5.9.3` to a root production dependency and amended
the V22 master-plan ownership. The S134 Builder evidence and amended master
plan are authoritative for this status. A stale dependency paragraph remains
in the historical S134 `mixed-language-contract.md`; do not revert the
accepted package decision or edit closed S134 evidence as part of S135.

## Preflight and Per-Block Plan

- Run complete S134 static analysis before evaluating any AMX or TS block.
  Any static error anywhere prevents all document execution.
- Static analysis supplies an internal runtime plan for each TS node in
  source order. The plan records source node/index, raw body origin, visible
  bindings with CheckedType and mutability, output declarations with
  CheckedType/mutability/source, and visible enum/record descriptors.
- Generate/compile every TS block before starting document execution. A
  transpilation failure in a later block must not occur after earlier AMX
  side effects. Do not mutate the public module import/export result shape
  merely to pass this internal execution plan.
- After preflight/transpilation succeeds, walk document nodes in order. Run
  AMX statements through the current evaluator and TS nodes through the Bun
  bridge. Values and permitted mutations from each completed node are visible
  to the next node.
- Until this path is active, preserve the current `AMX3022` pre-execution
  guard. Remove or replace it only as part of the complete validated bridge,
  never by simply skipping TypeScript nodes.

## Runtime Execution Model

- Use the tested synchronous `Bun.Transpiler` API to lower each raw body with
  TypeScript loading enabled. Do not resolve imports or use project ambient
  types at runtime; static analysis has already rejected module constructs.
- Execute the transformed JavaScript in the existing Bun process with an
  explicit per-block binding bridge. The implementation must preserve
  block-local declarations, allow reassignment only for statically mutable
  visible bindings, capture declared outputs, and synchronously propagate
  allowed state to the shared AMX `Environment`.
- Avoid constructing source from unchecked dynamic property names. Use
  validated identifier metadata or a generated bridge table; do not expose
  internal Environment methods as globals to the TS block.
- Preserve in-place mutation behavior for mutable arrays and enforce the
  immutable-input/import/TS-const rules for ordinary well-typed TS. Static
  compiler restrictions are not tamper-proof; casts or host-level actions
  remain trusted-code behavior, not a security guarantee.
- The bridge does not add import resolution, top-level await, async execution,
  workers, timeouts, rollback, or cancellation. Synchronous TS may block the
  Bun process and may perform irreversible host side effects.

## Value Validation

Validate values crossing into AMX or reassigned through TS against the
ratified S134 contract. Prefer reusing the existing AMX runtime validator or
extracting it once so TS and AMX do not drift.

| AMX type | Required runtime check |
| --- | --- |
| `Number` | JavaScript number and finite |
| `String` | Exact string |
| `Boolean` | Exact boolean |
| `T[]` / `Array<T>` | Array value; recursively validate every element; reject holes/unsupported elements |
| Nullable `T` | `null` or a recursively valid `T` |
| Named AMX record | Plain data object with exactly the effective inherited fields; recursively validate every field; reject missing/extra/unsupported fields |
| Named AMX enum | Value belongs to the accepted enum's resolved member values; provide a read-only runtime enum object with matching names/values |
| Existing `DateTime` binding | Exact string satisfying the existing AMX RFC 3339 validator on reassignment; DateTime output declarations remain unsupported |

Record and enum *nominal identity* is enforced by S134's static synthetic
types. Runtime values retain the existing AMX data representation (plain
records and primitive enum values); runtime validation confirms shape/field
types or enum membership, not cryptographic or unforgeable provenance. If
runtime nominal identity is required beyond this data contract, stop for a
separate design decision rather than introducing hidden tags that would
change AMX serialization or input/module compatibility.

Validate outputs before publishing them into the Environment. Apply
`Environment.markImmutable` (or its approved replacement) to TS `const`
object/array outputs so AMX list operations enforce existing const semantics.
Preserve `bindingTypes` for all visible and newly created values. Runtime
validation failures use structured diagnostics with value/output source,
document file, expected type, actual type, and field path where applicable.

## Failure and Source Mapping

- A TypeScript exception, transpiler failure, or runtime value-validation
  failure stops the document at the failing TS block. Later blocks do not run.
- Preserve original `.amx` file and source. Runtime stack/source-map locations
  should map into the raw TS body using S133 `contentSource`; where precise
  mapping is unavailable, report the TS block/body origin rather than a
  generated wrapper line.
- Do not mask the original exception with a bridge writeback/cleanup error.
  Preserve the original failure and attach any secondary bridge diagnostic
  without claiming that already-performed effects were undone.
- Prior AMX/TS mutations, in-place changes, I/O, and host side effects are not
  rolled back when a later runtime error occurs.

## Toolchain and Packaging Evidence

- Record the Bun CLI version and test the actual `Bun.Transpiler` API,
  including a mixed TS subset, source-map behavior, sync failure behavior, and
  that transpilation itself does not execute source.
- Determine and justify the minimum Bun version supporting the chosen API.
  Reconcile it with root `engines.bun` and the desktop Hutch-managed Bun
  version; do not assume the current `>=1.0.0` range is sufficient.
- Verify production TypeScript `5.9.3` resolution in a production install and
  root CLI evaluation.
- Build/inspect the actual desktop Bun job worker package and prove compiler
  availability in that worker. Verify the packaged worker can analyze and
  execute a local mixed-language fixture without relying on an undeclared
  root development dependency. Do not contact external hosts or mutate a
  release output.
- Report host/OS/architecture evidence individually. Local build success is
  not platform certification.
