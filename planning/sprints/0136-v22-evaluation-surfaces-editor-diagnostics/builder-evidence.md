# Sprint 136 Builder Evidence

## Status

Execution status: IMPLEMENTED; focused root, desktop-worker, and Extension
Development Host checks passed. The final full Extension Development Host
suite has 6 recorded Windows cleanup/path-case failures outside the S136
changes.
Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
2026-11-29 (“This sprint is accepted and can be closed”). S135 remains
ACCEPTED/CLOSED WITH RECORDED RESIDUALS. This evidence does not claim an outer
desktop package or non-Windows support.

## Authorization and Baseline

- Product Owner authorization: “Sprint implementation is authorised. Please
	proceed” on 2026-11-29. Follow-up authorization selected source/test edits,
	focused root verification, desktop worker verification, Extension
	Development Host tests, and isolated VSIX inspection. The current checkout
	and this sprint's `artifacts/run-01/` were confirmed as the baseline and
	evidence root. The outer Electrobun app build was not authorized.
- Baseline: commit `84a9abf7d1820ee109d6c5b74202e3f4ea5cc026`, branch
	`feat/create-V0.22.0`, worktree
	`C:\Users\gamez\Programming\openamx`. Initial
	`git status --short --untracked-files=all` was clean.
- Final inventory additionally lists `M src/renderer/diagramBrowserRuntime.ts`,
	which was not present in the initial status and is outside the S136 change
	surface. It was left untouched.
- Root Bun: `1.4.5` (`a7733435c`); root TypeScript package remains
	`^5.9.3`, resolved `5.9.3`. VS Code Extension Development Host:
	`1.143.1`, Windows x64. Packaging Node: `v24.13.1`; embedded host reported
	Node `v24.21.0`. No Hutch/Electrobun app build was run.
- Authorized changes: the VS Code diagnostic provider and focused root,
	desktop-worker, and Extension Host tests/fixtures. Package outputs were
	restricted to the S136 artifact root. Existing `vscode-extension/dist`,
	`vscode-extension/out`, prior VSIX files, `desktop-app/dist`, and desktop
	package outputs were not overwritten.
- Hosts exercised: Windows x64 only. No external network, marketplace,
	release, publication, distribution, or platform certification activity was
	performed. The Extension Host emitted “No signed-in session resolved” log
	messages for GitHub API resources; no request was initiated by the Builder.
- Retry policy: no retry cap; raw first failures and each retry are retained.
	Stop conditions remain those in the S136 packet, including no S134/S135
	semantic changes, no extension-side TypeScript execution, and no outer-app
	or cross-platform claims.
- Evidence/output root:
	`planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/artifacts/run-01/`.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| `vscode-extension/src/providers/diagnostics.ts` | Publish all `AmxError.diagnostics`, group by URI, retain shared-owner diagnostics, and clear stale targets | Yes |
| `vscode-extension/src/test/providers.host.ts` | Add mixed TS/output diagnostics, multi-file URI grouping, dependency refresh/ownership, inert-fence, and throw-sentinel cases | Yes |
| `tests/fixtures/s136-evaluation.amx` | Shared mixed-language result/report fixture | Yes |
| `tests/fixtures/s136-static-failure.amx` | Earlier throw sentinel followed by a static TS error | Yes |
| `tests/fixtures/s136-runtime-failure.amx` | First runtime throw followed by a distinct later throw | Yes |
| `tests/typescriptBlocks.test.ts` | Core values, static preflight, and runtime-stop assertions | Yes |
| `tests/outputCli.test.ts` | CLI run/data export/render and matching failure diagnostics | Yes |
| `tests/pdfCli.test.ts`, `tests/docxCli.test.ts` | Assert evaluated TypeScript value reaches CLI reports | Yes |
| `desktop-app/src/bun/jobWorker.test.ts` | Worker run/preview/HTML/data/discovery/PDF/DOCX parity and failures | Yes |
| S136 `builder-evidence.md` and `artifacts/run-01/` | Commands, raw attempts, generated worker/VSIX, hashes | Yes |

No evaluator, CLI, desktop service/worker, extension-analysis, or package
dependency implementation was changed. The inspected evaluation paths already
converged on `loadEntryModule`; the source change is limited to extension
diagnostic publication and ownership.

## Evaluation Surface Results

| Surface/operation | Exact command and CWD | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Core evaluator and CLI run/render | `bun test tests/typescriptBlocks.test.ts tests/outputCli.test.ts`; CWD repo root | PASS | 33 passed, 0 failed, 143 expectations. Direct core and CLI JSON values match: `prior=5`, `doubled=10`, `finalValue=15`, `parityValue=15`. HTML interpolation and named JSON export contain `15`. Static `TS2322` wins over the preceding throw sentinel; runtime `AMX3025` reports the first sentinel, not the later one. |
| CLI PDF/DOCX reports | `bun test tests/pdfCli.test.ts tests/docxCli.test.ts`; CWD repo root | PASS | 12 passed, 0 failed, 59 expectations. Extracted PDF/DOCX content includes the evaluated result `15`. |
| Desktop job worker source tests | `bun test desktop-app/src/bun/jobWorker.test.ts`; CWD repo root | PASS | 14 passed, 0 failed, 86 expectations. Run summary, preview, HTML, JSON data export, output discovery, PDF/DOCX reports, static preflight, and stop-on-runtime-error exercised against the shared fixtures. |
| Root typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`; CWD repo root | PASS | Exit 0, no output. |
| Built desktop worker | `bun build desktop-app/src/bun/jobWorker.ts --target=bun --outfile=planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/artifacts/run-01/desktop/jobWorker.js`; CWD repo root | PASS | 17.92 MB bundle, SHA-256 `389FD6F428377690E601FF3B92D48DAFE19B8242BA01D704677ED21B205EB881`. |
| Built worker smoke | `bun run planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/artifacts/run-01/desktop/worker-smoke.ts`; CWD repo root | PASS | Actual generated bundle completed a worker `run` request; bundled compiler marker `createProgram` present; values match core/CLI and diagnostics are empty. Script: `artifacts/run-01/desktop/worker-smoke.ts`. |
| Outer Electrobun app | Not run; not selected in authorization | NOT AUTHORIZED / NOT RUN | S135's outer-package residual remains. Worker-bundle evidence is not outer-app evidence. Existing desktop outputs were untouched. |

## Extension Diagnostic and Package Results

| Check | Exact command | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Extension test compilation | `node C:\Users\gamez\Programming\openamx\vscode-extension\node_modules\typescript\bin\tsc -p C:\Users\gamez\Programming\openamx\vscode-extension\tsconfig.test.json --outDir C:\Users\gamez\Programming\openamx\planning\sprints\0136-v22-evaluation-surfaces-editor-diagnostics\artifacts\run-01\extension-host\out`; CWD `vscode-extension` | PASS | Exit 0. Compiled output is isolated under `artifacts/run-01/extension-host/out`. |
| Focused Extension Development Host tests | `node -e` with `@vscode/test-electron.runTests({version:"1.143.1", extensionDevelopmentPath:<artifact>/extension, extensionTestsPath:<artifact>/out/focused-suite.js})`; CWD `vscode-extension`, `NODE_PATH=vscode-extension/node_modules` | PASS | 3 passed, 0 failed. Includes TS/output-contract diagnostics, two-file URI grouping, shared ownership, refresh, inert fences, and the valid throw sentinel. Final raw log: `artifacts/run-01/extension-host/attempt-15-focused.log`. |
| Complete Extension Development Host suite | `node <artifact>/out/vscode-extension/src/test/runTest.js`; CWD `vscode-extension`, extension path set to isolated artifact bundle | FAIL WITH RECORDED RESIDUALS | 26 passed, 6 failed. All S136 tests pass. Remaining failures are Windows path-case assertions and `EBUSY` cleanup in unrelated import/navigation tests. Final raw output: `artifacts/run-01/extension-host/full-suite-attempt-02.log`. |
| Diagnostic aggregation/URI refresh | Included in focused Extension Host cases | PASS | Publishes two `TS2322` and one `AMX3023` from an imported file, preserves codes/messages/ranges, and deduplicates identical diagnostics across owners. A synthetic `AmxError.diagnostics` spanning entry/dependency files verifies URI grouping and that clearing one entry preserves another owner's dependency result. |
| Static-only/no-execution sentinel and fence compatibility | Included in focused Extension Host case | PASS | Invalid `TS`, `typescript`, `tsx`, tilde `ts`, and extra-token `ts` fences remain inert. Exact `ts` throw sentinel is analyzed without execution; no runtime diagnostic appears. |
| VSIX package and compiler inspection | `node planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/artifacts/run-01/extension-host/package-vsix.mjs`; CWD repo root; VSCE runs from an OS-temp staging copy | PASS | Final VSIX `openamx-vscode-0.21.1-s136-final.vsix` contains 9 files; `extension/dist/extension.js` contains `createProgram`. VSIX: 1,941,329 bytes, SHA-256 `B77C2D84D3B539E361BA26C3197439E37F9B116832AEDB9AE231D9135A9C42A0`. Bundle: 10,517,090 bytes, SHA-256 `79d9440dd3a68d22e91fea65453d1a70029d143324e7feb7b030fb221fe69c7f`. Summary: `artifacts/run-01/extension-host/vsix-inspection-final.json`. The earlier package/hash remains preserved separately. |
| Package/dependency preservation | S135 root dependency and extension bundle inspected | PASS | Root `typescript ^5.9.3` and package metadata unchanged. Esbuild's existing strategy bundles compiler code; no dependency classification or bundler change was needed. Existing versioned VSIX and extension `dist/out` were not overwritten. |
| Diff check | `git diff --check`; CWD repo root | PASS | No whitespace errors; Git warned that LF in `src/renderer/diagramBrowserRuntime.ts` will convert to CRLF on a future write. The unrelated file is modified in final status but was left untouched. |

## First Failures and Retries

Preserve attempts chronologically. Never replace a first failure with a later
pass.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| Extension harness 1 | Isolated `bun run -` staging/test runner; CWD repo root | `ReferenceError: appendFileSync is not defined`; before tests started | Fixed only the runner import. Raw: `extension-host/attempt-01-harness-failure.txt`. |
| Extension compile 1 | `node <TypeScript>/tsc -p tsconfig.test.json --outDir <artifact>/out`; CWD extension | TypeScript syntax errors from a misplaced test insertion | Restored the existing cycle test and reinserted at the correct boundary. Raw: `extension-host/attempt-02.log`. |
| Extension host bootstrap 1-2 | Isolated host runner; CWD extension | First CommonJS output inherited repository ESM package type; second lacked Mocha resolution | Added artifact-local CommonJS metadata and a `node_modules` junction. Raw: `attempt-03.log`, `attempt-04.log`. |
| Extension suite 1 | Full host suite against staged bundle | 22 passed, 7 failed due Windows temp cleanup/path case | Kept unrelated failures unchanged. Raw: `attempt-05.log`; full post-change result is separately recorded above. |
| Diagnostic aggregation 1 | Focused Extension Host test | 6 diagnostics instead of 2 because shared dependency errors were repeated per owner | Merged duplicate entries across owners while preserving duplicate occurrences within one analysis. Raw: `attempt-06-focused.log`; retry passed in `attempt-07-focused.log`. |
| Output-contract assertion 1 | Focused Extension Host test | 3 diagnostics observed; owner-retention assertion expected 2 | Corrected the expected count; retry passed in `attempt-09-focused.log`. Raw first output: `attempt-08-focused.log`. |
| Sentinel assumption 1 | Focused Extension Host test | One `TS2304`: the analyzer has no ambient `Error` type | Replaced `throw new Error(...)` with a valid string throw. Raw: `attempt-10-focused.log`, `attempt-11-focused.log`; focused retry passed in `attempt-12-focused.log`. |
| Multi-file cleared-state assertion 1 | Focused Extension Host test | DiagnosticCollection returned `[]`, not `undefined`, after deletion | Asserted zero remaining diagnostics. Raw: `attempt-14-focused.log`; final focused pass is `attempt-15-focused.log`. |
| Root CLI combined case 1 | `bun test tests/typescriptBlocks.test.ts tests/outputCli.test.ts`; CWD repo root | Combined case exceeded Bun's 5-second timeout and killed a child; 31 passed, 1 failed, 1 error | Direct CLI probe returned expected `AMX3025` at line 4. Split run/render and failure tests; retry passed 33/0. Raw: `artifacts/run-01/root-cli-attempt-01.txt`. |
| VSIX package 1-2 | `node .../extension-host/package-vsix.mjs`; CWD repo root | First `.mjs` contained a TS-only cast; second passed `--no-git`, unsupported by installed VSCE | Fixed JS syntax/root path, then staged outside the Git worktree and removed unsupported flag. Raw: `vsix-attempt-01.txt`, `vsix-attempt-02.txt`; final package inspection passed. |
| Full Extension Host reruns | `node <artifact>/out/vscode-extension/src/test/runTest.js`; CWD extension | Earlier runs: 22/7 and 24/7; final: 26/6 | S136 tests passed in each run where present. Preserve all three raw suites: `attempt-05.log`, `full-suite-attempt-01.log`, and `full-suite-attempt-02.log`. |

## S138 Handoff and Residuals

- Cross-surface contract revision: none. Core/CLI and worker paths share the
	accepted S135 `loadEntryModule` behavior for values, static preflight,
	source locations, report rendering, and runtime stop. Extension analysis
	remains static-only.
- Diagnostic aggregation and stale-clear behavior: all `AmxError.diagnostics`
	entries are grouped by file URI; multi-file grouping, multi-entry ownership,
	refresh, and static-only behavior are covered. The language-service
	`get_errors` view does not load the extension test project's Node/Mocha type
	context and reports inferred-project errors; configured extension `tsc` and
	Extension Host compilation pass.
- Artifacts: worker SHA-256
	`389FD6F428377690E601FF3B92D48DAFE19B8242BA01D704677ED21B205EB881`;
	final VSIX SHA-256
	`B77C2D84D3B539E361BA26C3197439E37F9B116832AEDB9AE231D9135A9C42A0`;
	compiler-containing bundle SHA-256
	`79d9440dd3a68d22e91fea65453d1a70029d143324e7feb7b030fb221fe69c7f`.
- Hosts/architectures directly exercised: Windows x64 only; root Bun 1.4.5,
	VS Code host 1.143.1. No platform certification claim.
- Outer Electrobun app: NOT AUTHORIZED / NOT RUN. Preserve this separately
	from the generated worker-bundle smoke for S138.
- S135 residuals remain: Bun versions below 1.4.4 unverified, declared
	`engines.bun >=1.0.0` unchanged, non-Windows targets unverified.
- S137 generated-TypeScript/specification/example work and S138 integrated
	acceptance/closeout remain outstanding.
- Builder recommendation: IMPLEMENTED; focused S136 scope passed with the
	full Extension Host suite's 6 Windows cleanup/path-case failures recorded.
- Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-29, per explicit Product Owner instruction.
- Release/platform authority: None follows from this sprint.
