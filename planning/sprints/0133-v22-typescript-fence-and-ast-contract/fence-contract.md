# Sprint 133 Fence and AST Contract

Finalized in Sprint 133 on 2026-11-29 for handoff to Sprint 134. This document
defines recognition and source preservation only; it does not define
TypeScript validity, type checking, or execution.

## Recognition

- An executable TypeScript block opens only on a line with zero to three
  leading ASCII spaces, a run of at least three backticks, and an info string
  whose trimmed value is exactly lowercase `ts`.
- Matching is case-sensitive. Leading/trailing whitespace around the info
  string is ignored by trimming; any additional label or token makes the
  fence ordinary narrative.
- Tilde fences, `TS`, `typescript`, `ts` plus a label, and all other info
  strings are not TypeScript blocks.
- Opening-fence indentation and minimum marker length follow the current AMX
  parser: up to three leading spaces and at least three marker characters.
- The closing line must contain zero to three leading ASCII spaces, a run of
  backticks at least as long as the opening run, and only whitespace after
  the run. A shorter run, a tilde run, or trailing non-whitespace text does
  not close the block.
- An unclosed recognized `ts` opener is a parse error located at the opener;
  it must not silently become narrative. Use a message consistent with the
  existing unclosed-AMX-fence error, for example `Unclosed ts fence at L:C`.

## Raw Body and Locations

- The AST body begins immediately after the opening fence line ending and
  ends immediately before the closing delimiter line. Fence lines are not
  included.
- Preserve the body verbatim: do not trim it, dedent it, normalize CRLF to LF,
  or parse it as AMX statements. Empty bodies are valid parser input.
- The AST node's `source` is the 1-based original-document location of the
  opening fence marker (after any leading spaces).
- The AST node's `contentSource` is the 1-based original-document location
  where body content begins: the first position on the line after the opener.
  It remains defined for an empty body so later diagnostics have a stable
  mapping origin.
- Front matter offsets and CRLF documents must still report original document
  coordinates, not body-relative or normalized coordinates.

## AST and Traversal Invariants

- Use one dedicated document-node discriminant, `typescriptCodeBlock`, with
  raw `content`, `source`, and `contentSource` fields. Add the node to
  `DocumentNode` without widening or weakening the AMX block type.
- Preserve recognized nodes in source order among narrative and AMX nodes.
- Ordinary fences remain narrative, including their complete fenced source
  under existing parser behavior. Do not scan their contents recursively for
  AMX or TypeScript executable nodes.
- A TypeScript node has no AMX `statements` field. No parser or consumer may
  pass its content to `parseStatements`.
- Consumers that do not yet implement TypeScript behavior must preserve the
  node in generic document traversal or explicitly skip it. They must not
  reinterpret it as AMX or fail through an unchecked AMX-specific property
  access.

## Compatibility Boundary

- Existing documents without an exact `ts` fence retain their current parser
  node sequence and behavior.
- Ordinary Markdown fences, including ordinary TypeScript fences such as
  `ts`, `typescript`, and `tsx` variants that do not meet the exact rule,
  remain inert narrative.
- Parsing is not validation. This contract does not authorize or promise
  TypeScript syntax diagnostics, AMX/TypeScript binding visibility, runtime
  execution, transpilation, or editor support.
