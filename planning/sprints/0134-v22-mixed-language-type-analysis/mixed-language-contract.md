# Sprint 134 Mixed-Language Contract

## Status

Ratified by the Product Owner on 2026-11-29. This is the normative analysis
contract for S134 and the type/validation handoff to S135.

## Source-Ordered Visibility

- Analyze `OpenAmxDocument.nodes` in source order. Narrative nodes have no
  binding effect.
- At each AMX or TypeScript block, only names already declared or imported at
  that position are visible. Later declarations must not be added to an
  earlier synthetic TypeScript scope.
- A TypeScript block can see earlier AMX data bindings, inputs and imported
  data bindings, earlier supported TypeScript outputs, and visible AMX record
  and enum types. Inputs and imports retain their existing immutable status.
- AMX bindings declared with mutable AMX semantics are assignable from a
  TypeScript block. Inputs, imported bindings, and TypeScript `const` outputs
  are read-only to later blocks. TypeScript `let` outputs remain mutable.
- Array mutability follows binding mutability in later blocks: mutable AMX/TS
  `let` bindings expose mutable arrays, while inputs/imports and TS `const`
  outputs expose recursively read-only arrays.
- A block's local functions, classes, aliases, and other helpers are not
  exported to later blocks. Only supported top-level data outputs cross the
  document boundary.
- A supported TypeScript `const`/`let` output becomes visible to subsequent
  AMX and TypeScript analysis only after its declaring block. A collision
  with any visible AMX value/type/declaration or prior TypeScript output is a
  source-located error; no shadowing or implicit overwrite is allowed.

## TypeScript Block Rules

- Type-check the raw body using TypeScript's compiler API. Preserve the body
  exactly; do not execute or transpile it in S134.
- A top-level `const` or `let` crosses into AMX only when it has an explicit
  annotation that maps to a supported AMX type. Unannotated top-level
  declarations remain local to the block and are never visible to later
  blocks. Destructuring and `var` are not supported as outputs; a top-level
  annotated `const`/`let` whose annotation is unsupported produces a
  diagnostic rather than crossing as `any`. Block-local helpers may remain
  local but cannot be exposed as AMX values.
- Reject static import/export declarations, import-type/import-call syntax,
  package resolution, async functions, and top-level `await`. These are
  language restrictions, not a security boundary; TypeScript remains trusted
  executable code once S135 adds execution.
- Check the complete TypeScript body, not only its output declarations.
  Preserve TypeScript diagnostic codes/messages and map spans to the original
  `.amx` source. The raw body begins at S133 `contentSource`; generated
  declaration files must not shift user diagnostic coordinates.
- Synthetic declaration files represent only the visible bindings at that
  point. Inputs/imports and AMX immutable bindings are declared read-only;
  mutable AMX values use mutable declarations. Do not expose future names,
  Bun/Node globals, package types, or ambient project declarations by
  accident.

## Ratified Type Map

The initial subset is intentionally closed. Unsupported types diagnose
instead of being widened to `any` or implicitly coerced. AMX record and enum
identity is retained in the synthetic TypeScript view; no structural coercion
between distinct named AMX records or enums is allowed.

| TypeScript annotation | AMX type | Conditions and S135 validation obligation |
| --- | --- | --- |
| `number` | `Number` | Runtime value must be finite; no coercion from strings/booleans |
| `string` | `String` | `DateTime` is never inferred from ordinary strings |
| `boolean` | `Boolean` | Exact boolean value |
| `T[]` / `Array<T>` | `T[]` | Mutable arrays only; recursively supported element type |
| `T \| null` | Nullable `T` | Exactly one supported base type plus `null`; reject `undefined` |
| Visible AMX record name | Named AMX record | Use effective inherited fields, reject optional/unsupported fields, and retain nominal identity; S135 validates record fields and values |
| Visible AMX enum name | Named AMX enum | Use declared member names and resolved literal values in a nominal enum; S135 validates enum identity/member value |
| AMX `DateTime` binding | Branded TypeScript string | Visible for reads/assignments without widening to `string`; S135 validates reassignment against the AMX RFC 3339 rule. DateTime outputs are rejected in S134. |

The implementation must not map anonymous object types to records by shape,
map ordinary `string` to `DateTime`, map numeric values to measurements, or
expose functions/classes/symbols/opaque values. Measurements and records
containing unsupported fields are not exposed to TypeScript. DateTime outputs,
including record outputs containing DateTime fields, are rejected in S134.
Tuples, readonly arrays, `any`, `unknown`, `undefined`, unsupported
unions/intersections, optional record fields, and unresolved names are
rejected for outputs. A local helper may use additional TypeScript constructs
if compiler diagnostics succeed and it does not cross the bridge; module
syntax and asynchronous constructs remain rejected.

Product Owner decisions: optional record fields are unsupported; inherited
fields use the effective AMX declaration fields; enums preserve named identity
and resolved member values; existing AMX DateTime bindings use a branded
string representation, while DateTime outputs are rejected. Only explicitly
annotated supported top-level `const`/`let` outputs cross into AMX; unannotated
top-level declarations and local helpers remain local to the TS block.

Synthetic record declarations use a unique-symbol brand per AMX record name
and expose fields as read-only; constructing a record output in TypeScript
requires an explicit assertion to its named AMX type. Synthetic enum
declarations preserve the AMX member names and resolved literal values. S135
must provide the corresponding immutable enum value object at runtime and
validate output enum identity/member values. Record output validation remains
recursive and checks the declared AMX shape; DateTime-bearing record outputs
are excluded until the DateTime bridge is accepted.

## Diagnostic and Preflight Behavior

- AMX contract errors use structured OpenAMX diagnostics with original file,
  line, and column. TypeScript compiler errors retain their TS diagnostic
  code and message and are surfaced with the original `.amx` location.
- Collect TypeScript compiler diagnostics for the body being checked. If a
  block has errors, do not publish its outputs into the analysis state.
- The whole document must pass static checks before any AMX statement runs.
  A later TypeScript error must prevent earlier AMX evaluation.
- Until S135 implements the bridge, a document with a statically valid `ts`
  block must fail explicitly before any AMX evaluation. It must never appear
  to succeed by silently ignoring the TypeScript node.

## Dependency and Runtime Boundary

The TypeScript compiler is currently a root development dependency, while
`evaluateDocument` invokes `checkDocument` as a preflight. If S134 integrates
the compiler into that preflight, production evaluation requires TypeScript
at runtime. Recommended resolution: make it a production dependency in S134
after Product Owner approval and update the master-plan ownership; S135 then
verifies the selected compiler/Bun versions and packaged runtime availability.
No package change or master-plan amendment is authorized by this proposal.
