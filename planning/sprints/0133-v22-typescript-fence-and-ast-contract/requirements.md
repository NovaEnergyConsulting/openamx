# Sprint 133 Requirements: V0.22 TypeScript Fence and AST Contract

## Document Status

Architect-prepared sprint packet. Sprint 132 and V0.21.0 were accepted/closed
with recorded residuals on 2026-11-28. This packet authorizes planning only;
obtain separate exact Product Owner authorization before implementation or
verification.

## Goal

Recognize synchronous TypeScript source blocks in OpenAMX documents as
dedicated, source-located AST nodes while preserving their raw source. Finalize
the fence and AST contract needed by Sprint 134 without adding TypeScript
parsing, checking, execution, or cross-language behavior in this sprint.

## Inputs and Authority

- V0.22 scope and Sprint 133 sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- Current document parser and AST: `src/parser/parseDocument.ts` and
  `src/ast/types.ts`.
- Existing parser regression surface: `tests/parser.test.ts`.
- S132/V0.21 closeout state and residuals: `planning/state.md` and
  `planning/decisions.md`.
- Normative Sprint 133 fence/AST details:
  [`fence-contract.md`](fence-contract.md).

## In Scope

- Add one dedicated TypeScript block node to the document AST. It carries the
  raw body, an unambiguous node discriminator, the opening-fence source
  location, and the original source location at which the body begins.
- Recognize only a backtick fence whose trimmed, case-sensitive info string
  is exactly `ts`, using the opener/closer and indentation rules in
  `fence-contract.md`.
- Preserve raw TypeScript body text, including indentation and LF/CRLF line
  endings. Preserve document order and narrative before, between, and after
  recognized blocks.
- Produce a clear source-located parse error for an unclosed recognized `ts`
  fence. Keep all other fence forms inert narrative.
- Update document-node consumers/traversals affected by the new union member
  so they preserve the node or intentionally skip it; none may pass its raw
  body to the AMX statement parser.
- Add focused parser tests for exact matching, delimiters, indentation,
  source coordinates, raw body preservation, unclosed blocks, and ordinary
  fence preservation.
- Record the finalized contract and AST invariants for S134 in
  `fence-contract.md` and Builder evidence.

## Out of Scope

- TypeScript syntax parsing, compiler diagnostics, semantic or AMX type
  checking, binding visibility, supported type mappings, or source-map
  translation for compiler diagnostics.
- TypeScript evaluation, transpilation, runtime bridging, mutation, imports,
  async behavior, sandboxing, or resource limits.
- Changes to the AMX grammar or behavior for documents without recognized
  `ts` blocks.
- Documentation/specification or examples for the full V0.22 language
  feature; Sprint 137 owns those deliverables.
- Resolving or reopening V0.21 residuals, or release/publication work.

## Constraints

- Apply the explicit contract in `fence-contract.md`; do not broaden matching
  to tilde fences, aliases, labels, or case-insensitive strings.
- Keep a recognized TypeScript node structurally distinct from an AMX
  `executableCodeBlock`. Do not construct an empty AMX statement list as a
  substitute for the dedicated node.
- Preserve ordinary Markdown fences exactly as narrative according to the
  existing parser behavior. Do not recursively discover executable blocks
  inside an ordinary fenced region.
- Preserve the current source-order and line-ending behavior for AMX and
  narrative nodes. Avoid unrelated parser cleanup.
- Do not add a runtime TypeScript dependency or invoke a TypeScript compiler
  in this sprint.
- Preserve existing user changes and historical sprint evidence. Record any
  test failures and retries without replacing the initial results.

## Candidate Change Surface

- `src/ast/types.ts`
- `src/parser/parseDocument.ts`
- `tests/parser.test.ts`
- Any existing document-node traversal that fails type checking or otherwise
  mishandles the new node; keep any such compatibility edits minimal and
  limited to preserving/skipping the node.
- Sprint 133 planning and Builder evidence under this directory.
