# Sprint 133 Acceptance Criteria

Sprint 133 is complete when the parser recognizes the agreed exact TypeScript
fence, represents it as a dedicated raw-source AST node with original source
locations, preserves all other fences as narrative, and passes focused parser
and affected-consumer checks. It does not deliver TypeScript checking or
execution.

## Entry and Authorization

- S132 and V0.21.0 remain accepted/closed with their recorded residuals.
- Separate Product Owner authorization identifies the source baseline,
  worktree, file allowlist, verification commands, output/evidence roots,
  preservation rules, retry/stop policy, and disposition process.
- The authorized scope is limited to S133 requirements and candidate change
  surfaces. Any broader parser or language change requires amendment.

## Fence Recognition and Preservation

- A backtick fence with at least three opening ticks, zero to three leading
  spaces, and an info string that trims exactly to lowercase `ts` creates one
  TypeScript node.
- Case variants, aliases, extra labels, tilde fences, and unrelated info
  strings do not create TypeScript nodes and remain ordinary narrative.
- Opening and closing delimiter lengths, indentation, and closer trailing
  text obey `fence-contract.md`; a closer shorter than the opener or with
  trailing non-whitespace does not close the block.
- An unclosed recognized `ts` fence produces a clear error at the original
  opener line and column.
- Raw block content excludes both fence lines and preserves body whitespace,
  indentation, and LF/CRLF line endings without normalization.
- Narrative before/between/after executable blocks and all ordinary fenced
  source remains preserved in source order.

## AST and Consumer Safety

- `DocumentNode` includes a distinct `typescriptCodeBlock` variant with raw
  `content`, opener `source`, and body-origin `contentSource`.
- Coordinates are 1-based in the original document, including after front
  matter, for indented openers, CRLF input, and empty bodies.
- The TypeScript node is never represented as an AMX executable block and
  never sent to `parseStatements`.
- Affected generic traversals preserve or intentionally skip the new node;
  no affected consumer crashes or reads AMX-only fields from it.
- Documents without an exact `ts` fence retain their existing parser output.

## Verification and Handoff

- Focused parser tests cover recognition, inert variants, closer behavior,
  unclosed blocks, raw body, mixed-node order, original coordinates, LF/CRLF,
  and empty body.
- Existing parser tests and the narrowest applicable root typecheck/build
  pass. `git diff --check` passes.
- Builder evidence records exact commands, results, initial failures and
  retries, changed paths, and any blocked checks. No unrun result is reported
  as passed.
- `fence-contract.md` is finalized and explicitly handed to S134.
- No TypeScript type checking, execution, transpilation, runtime dependency,
  release, or platform-certification claim is included in acceptance.
