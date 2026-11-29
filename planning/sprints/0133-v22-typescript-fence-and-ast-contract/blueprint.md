# Sprint 133 Blueprint: V0.22 TypeScript Fence and AST Contract

## Approach

1. At separately authorized execution, record the exact source baseline,
   worktree, existing user changes, and focused parser/typecheck commands.
   Keep S132 closeout and its residuals unchanged.
2. Use `fence-contract.md` as the implementation contract. Match only a
   backtick opener with an exact trimmed `ts` info string; reuse the current
   document parser's established fence delimiter behavior where specified.
3. Add a dedicated TypeScript document node. Keep raw body content and source
   coordinates; do not call `parseStatements` for this node or represent it as
   an AMX block.
4. Update only the document-node visitors needed to make the new discriminant
   safe and preserved through the existing parse/traversal paths. Do not
   invent evaluation or rendering semantics for TypeScript.
5. Add table-driven parser coverage for accepted and inert fences, matching
   closers, indentation, empty/multiline bodies, LF/CRLF, source locations,
   and unclosed `ts` blocks. Assert node order and narrative preservation.
6. Run the focused parser test, the narrowest applicable typecheck/build, and
   `git diff --check`. Audit changed paths against the authorized allowlist.
7. Record exact commands, outputs, first failures/retries, final AST shape,
   and any remaining consumer assumptions in Builder evidence. Hand S134 the
   accepted `fence-contract.md`; do not begin S134 work under S133.

## AST Invariants

- A TypeScript fence has its own document-node discriminator and raw `content`;
  it is not an AMX `ExecutableCodeBlockNode`.
- `source` identifies the opening fence. `contentSource` identifies the first
  body position in the original document, including for an empty body.
- The body contains exactly the source between the opening line ending and
  closing delimiter line, retaining indentation and original line endings.
- Recognized block nodes remain in document order with narrative nodes around
  them. Ordinary fences remain narrative and are never recursively parsed.
- Parsing establishes no TypeScript syntax validity, bindings, types, or
  runtime behavior. S134 and later sprints own those contracts.

## Candidate Acceptance Evidence

| Area | Proof | Limitation |
| --- | --- | --- |
| Fence recognition | Exact `ts` accepted; tag variants and tilde form stay narrative | Parser behavior only |
| Delimiter rules | Valid equal-or-longer closing run accepted; invalid/short close is unclosed | No general Markdown conformance claim |
| Source preservation | Raw content, line endings, opener/body coordinates asserted | No TypeScript compiler source-map test |
| AST/traversals | Dedicated node remains ordered and no AMX statement parser receives it | No evaluation or rendering semantics |
| Regression | Existing parser suite and applicable typecheck pass | No V0.22 mixed-language behavior implied |

## Risks and Stop Conditions

- Existing consumers may assume that every non-narrative node is an AMX
  declaration or executable block. Fix only the minimal traversal assumption
  needed to preserve or skip the new node; stop for replan if a broader
  behavior change is required.
- Parser source coordinates can drift around front matter or CRLF input.
  Preserve and test original-document 1-based line/column positions.
- The shared fence scanner may have edge behavior not captured by its current
  tests. Do not silently change existing AMX or ordinary-fence semantics;
  record a needed contract amendment before broadening scope.
- Stop if the accepted `ts` contract requires TypeScript parsing/checking,
  execution, runtime dependencies, or unrelated language behavior in order to
  implement it.
