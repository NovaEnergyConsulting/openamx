# OpenAMX V0.22 TypeScript Blocks

V0.22 adds synchronous inline TypeScript blocks to the source-ordered AMX
document model and emits those blocks in generated TypeScript module graphs.
This specification extends the established AMX language and the additive
[V0.20 transpilation specification](language-spec-v0.20.md). It does not
replace historical specifications. Documents without an exact executable
`ts` fence retain their existing AMX behavior and V0.20 generated output.

## Executable Fences

A TypeScript block opens with a backtick fence containing at least three
backticks, zero to three leading ASCII spaces, and an info string whose
trimmed value is exactly lowercase `ts`. Matching is case-sensitive. Extra
info tokens, `TS`, `typescript`, `tsx`, and tilde fences are ordinary inert
narrative. A closing fence has at least as many backticks as the opener, zero
to three leading spaces, and only whitespace after the marker. An unclosed
recognized fence is a parse error.

The TypeScript block body is preserved verbatim: it is not trimmed, dedented,
line-ending-normalized, or parsed as AMX. Diagnostics refer to original AMX
document coordinates. The parser-level details are recorded in the accepted
[fence and AST contract](../planning/sprints/0133-v22-typescript-fence-and-ast-contract/fence-contract.md).

## Visibility and Outputs

AMX and TypeScript blocks are analyzed in document order. A block can read
only earlier values and types. Later declarations are not visible early.
TypeScript can read earlier AMX values, inputs, imports, and supported outputs
from prior TypeScript blocks. The supported top-level data outputs are
explicitly annotated `const` and `let` declarations. Unannotated top-level
declarations and block-local helpers stay local to that block; functions,
classes, and opaque values do not cross into AMX.

The supported output mappings are:

| TypeScript annotation | AMX value type |
| --- | --- |
| `number` | `Number`; runtime values must be finite |
| `string` | `String`; ordinary strings are not inferred as `DateTime` |
| `boolean` | `Boolean` |
| `T[]` or `Array<T>` | `T[]`, with recursively supported element types |
| `T \| null` | Nullable `T`, with exactly one supported base type |
| A visible AMX record name | The same nominal AMX record with supported required fields |
| A visible AMX enum name | The same named enum and its declared member values |

Existing AMX `DateTime` values are visible to TypeScript as branded strings
for reads and permitted reassignment. TypeScript outputs cannot be `DateTime`,
measurements, records with unsupported fields, or anonymous object shapes.
`any`, `unknown`, `undefined` unions, tuples, readonly-array output
annotations, unsupported unions/intersections, and unresolved output names
are rejected. No implicit coercion occurs.

Visible AMX mutable bindings and TypeScript `let` outputs may be reassigned.
Inputs, imports, and TypeScript `const` outputs are immutable in later blocks;
their arrays are recursively readonly to TypeScript. Names cannot shadow or
overwrite visible declarations. Destructuring and `var` are not supported as
outputs.

## Checking and Evaluation

The complete document is statically checked before any block executes. The
TypeScript compiler checks each raw block against only the names visible at
that position. Compiler diagnostic codes and messages are retained and spans
map to the original `.amx` source. A later static error prevents earlier AMX
or TypeScript side effects.

TypeScript blocks execute synchronously in the existing Bun-owned evaluation
path. Supported values cross the bridge only after runtime validation. A
runtime error stops later blocks and reports the originating document and
block location. Earlier mutations, I/O, and host side effects are not rolled
back.

TypeScript blocks are trusted executable code, not a security sandbox. They
may access JavaScript and Bun capabilities available to the host. V0.22 does
not promise import resolution, package loading, async functions, top-level
`await`, cancellation, hard CPU or memory limits, rollback, or safe execution
of untrusted documents. Unsupported module syntax and asynchronous constructs
are diagnosed before execution.

Core APIs, CLI evaluation/rendering, and desktop evaluation jobs use the
shared mixed-language evaluator. The Node-hosted VS Code extension provides
static diagnostics only and does not execute TypeScript blocks.

## Generated TypeScript

The AMX-to-TypeScript graph transpiler emits exact TypeScript block bodies in
source order, with only the values visible at each position bridged to the
block. Supported outputs and permitted mutations affect subsequent generated
blocks. Block-local helpers remain scoped. Only explicitly exported AMX
declarations cross an AMX module boundary; TypeScript locals are never
implicitly exported.

When a generated module is explicitly executed, TypeScript outputs and mutable
writebacks are validated against their supported AMX types before becoming
visible to later generated blocks. A validation failure stops that module run;
earlier mutations and host side effects are not rolled back.

Graph collection, checking, lowering, and output writing are code generation
only. They do not execute AMX or TypeScript source, lower TypeScript through
Bun, or run generated JavaScript. Consumers may separately compile and run the
generated trusted module. The documented strict-compile baseline is TypeScript
5.9.3, ES2022, ESNext modules, and bundler module resolution, including
`.ts` relative import extensions.

## Compatibility and Limits

The V0.20 specification and examples remain unchanged. For documents without
an exact `ts` fence, the V0.20 AMX-only generated graph behavior remains in
force. Mixed-module parity is established only for the supported fixtures
actually compiled and executed; this does not imply complete TypeScript
feature coverage.

Runtime bridge verification has directly exercised Bun 1.4.4 and 1.4.5 on
Windows x64. Bun versions below 1.4.4, non-Windows platforms, and the outer
Electrobun application package remain unverified. The declared Bun engine
range is not evidence that every version in that range is supported.