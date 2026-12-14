# Sprint 148 Builder Evidence: Runtime Entry Gate

**Status: RUNTIME ENTRY GATE PASS; PRODUCTION IMPLEMENTATION NOT STARTED.** The selected package set executed directly on Node 22.23.2, and the pinned VS Code 1.143.1 Extension Development Host ran with Node 24.21.0. The unchanged VS Code suite reported 31 passing and one EBUSY cleanup failure. A separate production code-gate approval is still required.

## Scope and Baseline

- Date: 2026-12-14.
- Host: Windows AMD64; Bun 1.4.5.
- Initial branch/commit: `feat/create-V0.26`, `f6c7c60ed097cba9556b02cb345ec4aaac8713ff`.
- Initial tracked worktree: clean. `git diff --check` passed after Stage 1. The Stage 1 spike is ignored by the repository's singular `spike/` rule.
- Initial PATH Node: v24.13.1, outside the selected package engine range. No existing Node 22.23.2 installation was found in PATH or standard local version-manager directories.
- Node 22.23.2 was downloaded as a portable runtime to this spike only; the machine-wide Node installation was not changed. Download: `https://nodejs.org/dist/v22.23.2/node-v22.23.2-win-x64.zip`. SHA-256 was checked against `https://nodejs.org/dist/v22.23.2/SHASUMS256.txt`: `1177b4137ba5adaa56354ae40f1080c7450e8ae09cecb47da459d1c52ac99f97`.
- Runtime files are under `spike/.runtime/node-v22.23.2-win-x64/`; raw command outputs are under `spike/artifacts/`.

## Runtime and Dependency Evidence

- The isolated S148 spike reproduces the S147 package graph: Langium 4.4.2, Langium CLI 4.4.1, and Typir-Langium 0.3.4. Their shared Langium range is `~4.4.0`; the package engine intersection is `^22.23.2 || ^24.15.0 || >=26`.
- `bun install` installed 33 packages. `bun install --frozen-lockfile` checked 33 installs across 59 packages with no changes. `bun pm ls` showed one `langium@4.4.2`, with `langium-cli@4.4.1` and `typir-langium@0.3.4`.
- The generated spike files are `src/generated/ast.ts`, `src/generated/grammar.ts`, and `src/generated/module.ts`.
- `bun run probe` passed the S147 framing/AST/Typir probe under Bun. `bun run build:node22` produced `dist/probe.cjs` (about 1.4 MB). `node dist/probe.cjs`, with the isolated runtime on PATH, passed directly on Node v22.23.2 for both LF and CRLF. The probe reported matching public ASTs and source locations, exact fence recognition, arithmetic precedence, right-associative exponentiation, comparison/logical precedence, Number inference, and both assignability checks.
- This qualifies the selected candidate runtime; it does not qualify the full S148 production grammar or facade.

## VS Code Host Evidence

- The unchanged runner in `vscode-extension/src/test/runTest.ts` is pinned to VS Code 1.143.1. The S148 `bun run test` was run from `vscode-extension/` with Node v22.23.2 on PATH; no runner or test file was changed.
- The fresh Extension Host log is `vscode-extension/.vscode-test/user-data/logs/20261214T110722/window1/exthost/exthost.log`. Its compile-cache entry identifies the actual Extension Host Node runtime as `v24.21.0` (`vscode-extension` host log path suffix `extension-host/v24.21.0-x64-c3a7e8f2`). This is within `^24.15.0`.
- Use VS Code 1.143.1 as the minimum tested/declared candidate floor only after the separate production code gate. The evidence here is the direct run of the existing pinned host, not a claim that earlier VS Code releases were exhaustively tested.
- `bun run test` result: 31 passing, 1 failing. The first failure was `OpenAMX providers resolves imports from nested files within the containing workspace folder`, with `EBUSY: resource busy or locked, rmdir 'C:\Users\gamez\AppData\Local\Temp\openamx-workspace-import-jyFoWb'`. The Extension Host itself exited with code 0; the test process exited 1. No retry or test edits were made. Full transcript: `spike/artifacts/vscode-test-01.txt`.

## Commands and Results

| Command | CWD | Result |
| --- | --- | --- |
| `node --version` | S148 spike, isolated runtime on PATH | PASS: `v22.23.2`. |
| `bun --version` | S148 spike | PASS: `1.4.5`. |
| `bun install` | S148 spike | PASS: 33 packages installed. Output: `spike/artifacts/bun-install-01.txt`. |
| `bun install --frozen-lockfile` | S148 spike | PASS: 33 installs / 59 packages, no changes. Output: `spike/artifacts/bun-install-frozen-01.txt`. |
| `bun run generate` | S148 spike | PASS on the corrected attempt; Langium generator completed in 90 ms. Output: `spike/artifacts/generate-03.txt`. |
| `bun run probe` | S148 spike | PASS for LF and CRLF. Output: `spike/artifacts/probe-01.txt`. |
| `bun run build:node22` | S148 spike | PASS; CJS bundle targeted to Node 22. Output: `spike/artifacts/build-node22-01.txt`. |
| `node dist/probe.cjs` | S148 spike, isolated runtime on PATH | PASS directly on Node v22.23.2. Output: `spike/artifacts/node22-probe-01.txt`. |
| `bun run test` | `vscode-extension/` | FAIL: 31 passing / 1 failing, EBUSY cleanup failure described above. Output: `spike/artifacts/vscode-test-01.txt`. |
| `git diff --check` | Repository root | PASS; no output. |

The first `bun run generate` attempt exited 1 because PowerShell treated the npm-script banner on stderr as a `NativeCommandError`; the capture pipeline stopped before writing a log. The next attempted capture did not invoke the generator because the persistent PowerShell directory was already the spike and the relative path was duplicated. The corrected command used an explicit absolute `Set-Location` and captured the successful generator output. These shell/capture failures did not require a grammar change. The unchanged VS Code test failure was not retried.

## Output and Cache Preservation

- Before the VS Code test, `vscode-extension/dist` contained 1 file / 10,533,047 bytes and `vscode-extension/out` contained 33 files / 527,538 bytes. Both were snapshotted under `spike/pre-run-artifacts/vscode-extension/`; post-run SHA-256 comparison found no changed, added, or missing files in either directory.
- Before the VS Code test, `.vscode-test` contained 4,801 files / 1,462,934,337 bytes. The pre-run metadata inventory is `spike/artifacts/vscode-test-before.csv`. After the run, comparison found 26 changed, 39 added, and 140 missing paths; the exact delta is `spike/artifacts/vscode-test-after-delta.csv`. The test/cache changes are preserved in place; no cleanup or restoration was performed.
- The Bun cache path was observed as `C:\Users\gamez\.bun\install\cache`, and the npm cache path as `C:\Users\gamez\AppData\Local\npm-cache`. A file-count/size inventory was not captured before the first S148 `bun install`; this is an evidence limitation. No npm install was run.
- The root transpiler cache was inventoried before Stage 1 at 1,137 files / 2,476,061 bytes. Root and desktop tests/builds were not run in this stage.

## Scope Boundary and Next Gate

- No production manifest, lockfile, source, public AST, parser, test, desktop, or extension source file was changed. `planning/STATUS.json` and the planning state/decision/question ledgers remain untouched.
- The S147 root baseline remains 833 passing / 10 failing; it was not rerun in Stage 1. Root, desktop, and final post-integration VS Code commands remain unrun.
- Runtime entry gate: PASS. Production adoption remains pending a separate Builder code-gate approval of an exact production file list, acceptance boundary, and verification/output plan. No release or platform-support claim follows from this Stage 1 evidence.
