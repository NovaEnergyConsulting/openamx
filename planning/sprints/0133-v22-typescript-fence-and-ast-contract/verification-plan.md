# Sprint 133 Verification Plan

## Status and Authorization

Architect-prepared candidate. S132/V0.21.0 is accepted/closed with recorded
residuals. This packet does not authorize implementation or verification.
Before execution, obtain separate Product Owner authorization for the exact
baseline, worktree, source allowlist, commands, evidence root, preservation,
retry/stop policy, and disposition.

## Baseline and Preservation

- Record `git rev-parse HEAD`, branch/worktree, and `git status --short` before
  edits. Preserve pre-existing changes; do not clean generated/user files.
- Confirm the implementation allowlist is limited to the AST, document
  parser, parser tests, and minimal affected document-node consumers. Planning
  and evidence changes stay under the S133 directory and planning ledgers.
- Do not modify V0.21 records or artifacts, release output, dependency
  manifests, or generated docs/examples.

## Focused Parser Matrix

Use table-driven cases and assert full AST shape, not just node counts:

1. Exact `ts`, whitespace-trimmed `ts`, and opener indentation from zero to
   three spaces produce a dedicated node.
2. `TS`, `typescript`, extra info tokens, empty info, tilde fences, two-tick
   openers, and four-space-indented openers do not produce a TypeScript node.
3. Closing runs equal to and longer than the opening run close the block;
   shorter runs, wrong marker types, and trailing non-whitespace do not.
4. Unclosed recognized `ts` reports the opening location, including an
   indented opener and an opener after front matter.
5. Body content is byte-for-byte unchanged for leading indentation, blank
   lines, LF and CRLF. Opening/closing delimiters are excluded.
6. Empty body, multiple TypeScript blocks, and interleaved narrative/AMX/TS
   blocks retain source order and expected opener/body coordinates.
7. Ordinary fenced content, including content containing AMX/TS-looking
   lines and an unclosed ordinary fence, remains narrative under current
   parser semantics.
8. Existing AMX fence tests and documents without exact `ts` retain their
   current expected AST and source locations.

## Consumer and Regression Checks

- Run the focused parser suite (expected command: `bun test
  tests/parser.test.ts`) from the authorized repository root.
- Run the root typecheck/build command selected from the current package
  scripts for affected consumers. Record the exact script and output.
- Run `git diff --check` and inspect the changed-file list against the
  authorized allowlist.
- Search affected document-node traversal sites for assumptions that every
  non-narrative node has `statements` or AMX declaration fields. Add only
  narrow preservation/skip handling and a regression check where needed.

## Stop Rules

- Stop if a source change requires TypeScript parsing, compiler integration,
  evaluation, transpilation, new runtime dependencies, AMX grammar changes,
  or a broad consumer behavior change.
- Stop on unrelated failing tests or dirty generated outputs that would need
  cleanup; record and request a scoped decision instead.
- Preserve initial failure output and retry history. There is no retry cap;
  continue only while retries remain within the authorized scope.
- Record unavailable checks as `BLOCKED/UNAVAILABLE` or `NOT RUN`.
