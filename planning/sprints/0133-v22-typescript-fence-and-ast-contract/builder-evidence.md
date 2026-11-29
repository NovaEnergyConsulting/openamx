# Sprint 133 Builder Evidence

## Status

Execution status: IMPLEMENTED; focused parser, no-emit typecheck, and diff
checks passed. Product Owner closeout disposition is pending and separate.

## Authorization and Baseline

- Product Owner authorization reference/date: explicit authorization in this
	chat on 2026-11-29; work directly on the current branch, without a new
	validation worktree.
- Authorized baseline commit and branch: `937b08fb11d2f5976fc652f5cce25497b0ab9722`,
	`feat/create-V0.22.0`.
- Baseline capture command: `git rev-parse HEAD; git branch --show-current;
	git status --short; git worktree list`. The current worktree was listed at
	the authorized commit; no new worktree was created.
- Worktree path: `C:\Users\gamez\Programming\openamx`.
- Initial `git status --short`: clean (no output).
- Authorized source/evidence allowlist: `src/ast/types.ts`,
	`src/parser/parseDocument.ts`, `tests/parser.test.ts`, and this sprint's
	`fence-contract.md`, `builder-evidence.md`, and `artifacts/run-01/`.
- Preservation and output roots: preserve all pre-existing work and generated
	files; output evidence only under this sprint's `artifacts/run-01/`. No
	release outputs, S132 closeout/residuals, or V0.21 evidence were changed.
- Retry and stop policy: no retry cap; retain all attempts. Stop and request an
	amendment for any out-of-scope requirement, unrelated failure, or required
	generated-output cleanup.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| `src/ast/types.ts` | Dedicated raw-source TypeScript document node | Yes |
| `src/parser/parseDocument.ts` | Exact fence recognition, source coordinates, unclosed-fence error | Yes |
| `tests/parser.test.ts` | Focused TypeScript fence contract coverage | Yes |
| `fence-contract.md` | Mark finalized Sprint 134 handoff contract | Yes |
| `builder-evidence.md` | Sprint execution and verification record | Yes |
| `artifacts/run-01/parser-attempt-01.txt` | Raw initial parser-suite failure | Yes |
| `artifacts/run-01/parser-attempt-02.txt` | Raw parser-suite retry pass before final added assertions | Yes |
| `artifacts/run-01/parser-attempt-03.txt` | Raw final parser-suite pass | Yes |

## Contract Decisions

- Fence recognition and delimiter behavior: exact trimmed, case-sensitive
	lowercase `ts` on backtick openers; 0-3 leading spaces; same-marker closer
	at least the opener length and whitespace-only trailing content.
- AST discriminator and fields: `typescriptCodeBlock` with raw `content`,
	opener `source`, and body-origin `contentSource`.
- Opener/body source coordinate behavior: 1-based original-document
	coordinates, including front matter, indentation, CRLF, and empty bodies.
- Ordinary fence/narrative behavior: all non-matching fences remain inert
	narrative; recognized TS nodes retain source order and are not sent to
	`parseStatements`.
- Deviations from `fence-contract.md` and approval reference: none.

## Verification Results

| Check | Exact command | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Focused parser tests | `Set-Location 'C:\Users\gamez\Programming\openamx'; bun test tests/parser.test.ts` | Attempt 1 FAIL; attempts 2 and 3 PASS | Attempt 1: 69 pass, 1 fail, 288 expectations. The fixture incorrectly expected narrative between adjacent TS blocks; corrected test only. Attempt 2: 70 pass, 0 fail, 293 expectations. Attempt 3 after final coverage assertions: 70 pass, 0 fail, 294 expectations. Raw outputs: [`parser-attempt-01.txt`](artifacts/run-01/parser-attempt-01.txt), [`parser-attempt-02.txt`](artifacts/run-01/parser-attempt-02.txt), [`parser-attempt-03.txt`](artifacts/run-01/parser-attempt-03.txt). |
| Root typecheck/build | `Set-Location 'C:\Users\gamez\Programming\openamx'; bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | PASS | Exit 0; no output. No traversal changes were needed. |
| `git diff --check` | `Set-Location 'C:\Users\gamez\Programming\openamx'; git diff --check` | PASS | Exit 0; no output. |
| Changed-path audit | `Set-Location 'C:\Users\gamez\Programming\openamx'; git status --short --untracked-files=all` | PASS | Only the three authorized product/test paths, `fence-contract.md`, `builder-evidence.md`, and `parser-attempt-01.txt` through `parser-attempt-03.txt` under this S133 packet were listed. |
| Editor diagnostics | VS Code `get_errors` on the three product/test files | PASS | No errors found. |

## First Failures and Retries

Preserve each initial failure and subsequent retry in chronological order.
Do not replace an earlier raw result with a later pass.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| 1 | `Set-Location 'C:\Users\gamez\Programming\openamx'; bun test tests/parser.test.ts` | FAIL: 69 pass, 1 fail, 288 expectations. The test expected an empty narrative node between adjacent blocks; parser correctly emitted adjacent nodes. Full output in [`parser-attempt-01.txt`](artifacts/run-01/parser-attempt-01.txt). | Corrected the expected node sequence only. |
| 2 | `Set-Location 'C:\Users\gamez\Programming\openamx'; bun test tests/parser.test.ts` | PASS: 70 pass, 0 fail, 293 expectations. Full output in [`parser-attempt-02.txt`](artifacts/run-01/parser-attempt-02.txt). | Added the post-front-matter and padded-closer assertions afterward. |
| 3 | `Set-Location 'C:\Users\gamez\Programming\openamx'; bun test tests/parser.test.ts` | PASS: 70 pass, 0 fail, 294 expectations. Full output in [`parser-attempt-03.txt`](artifacts/run-01/parser-attempt-03.txt). | Final parser run passed. |

## S134 Handoff and Residuals

- Final `fence-contract.md` status/hash or revision: finalized 2026-11-29 in
	the current working tree; no commit/revision hash assigned.
- Confirmed parser/AST invariants: dedicated `typescriptCodeBlock` node,
	unmodified raw body, original opener/body coordinates, source order,
	source-located unclosed error, and no AMX statement parsing.
- Remaining consumer assumptions or blocked checks: none found by the root
	no-emit typecheck; render/evaluation behavior remains intentionally out of
	scope and does not process this node.
- Builder recommendation: Sprint 133 implementation and parser contract are
	complete; hand the finalized contract to S134.
- Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-29. Accepted scope is the fence/AST contract and its recorded
	verification; mixed-language analysis/runtime remain S134/S135 work. Raw
	parser attempts and Builder results above are unchanged.
- Release/platform authority: None follows from this sprint.
