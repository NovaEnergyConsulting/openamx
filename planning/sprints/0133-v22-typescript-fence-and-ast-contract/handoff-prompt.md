# Sprint 133 Handoff Prompt

You are the Builder for OpenAMX Sprint 133: V0.22 TypeScript Fence and AST
Contract.

## Read First

- `planning/state.md` and `planning/decisions.md`.
- `planning/plan-openamxV22MasterSprintPlan.md` and all Sprint 133 packet
  files, especially `requirements.md`, `acceptance.md`, and
  `fence-contract.md`.
- `src/parser/parseDocument.ts`, `src/ast/types.ts`,
  `tests/parser.test.ts`, and affected document-node traversals.
- The S132 closeout and residuals are historical authority; do not reopen or
  rewrite them as part of S133.

## Authority Gate

This packet is planning only. Before editing product source or running
verification, obtain separate exact Product Owner authorization for the
baseline, worktree, allowed files, commands, evidence/output roots,
preservation, retry/stop policy, and disposition.

Implement only the fence and AST contract. Do not add TypeScript parsing,
diagnostics, type checking, evaluation, transpilation, compiler dependencies,
runtime bridges, or broader Markdown/AMX behavior.

## Builder Task After Authorization

- Record baseline and dirty state; preserve all pre-existing work.
- Implement exact backtick `ts` matching, delimiter behavior, source-located
  unclosed-fence failure, raw body preservation, and dedicated AST node as
  stated in `fence-contract.md`.
- Update only the minimal affected traversals so the node is retained or
  intentionally skipped without AMX-specific property access.
- Add focused tests for matching/non-matching fences, delimiters, indentation,
  source coordinates, CRLF/LF, empty content, source order, and narrative
  preservation.
- Run the focused parser suite, the selected narrow typecheck/build, and
  `git diff --check`. Preserve raw first failures and every retry.
- Complete `builder-evidence.md` with exact commands/results and hand off the
  finalized `fence-contract.md` to S134.

## Stop Conditions

Stop and request an amendment if the work requires TypeScript syntax or
semantic analysis, execution/transpilation, runtime dependencies, changes to
AMX semantics, broad renderer behavior, or changes outside the authorized
allowlist. Do not modify release artifacts or V0.21 evidence. Sprint 133 does
not authorize a release, publication, deployment, distribution, or platform
certification.
