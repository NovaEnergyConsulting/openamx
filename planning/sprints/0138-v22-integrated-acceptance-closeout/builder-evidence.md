# Sprint 138 Builder Evidence

## Status

Execution status: STOPPED; NOT READY FOR CLOSEOUT. Separate Product Owner
authorization was received for the packet envelope. S138 stopped after two
acceptance blockers were observed: transpiler tests wrote new outputs under
accepted S137 artifacts despite the S123 override, and one strict-compiled
generated module accepted a cast value rejected by core. No product source
files were changed. Do not clean or restore the S137 outputs without a
separate exact recovery amendment.

## Authorization and Baseline

- Product Owner authorization: confirmation of the proposed S138 envelope on
  2026-11-30. Source fixes were not authorized; outer Electrobun build,
  installed-app testing, and other OS/architecture lanes were excluded.
- Baseline: `9280d15a4246af950c097e70ba7670f48988b50d`, branch
  `feat/create-V0.22.0`, worktree
  `C:\Users\gamez\Programming\openamx`.
- Initial `git status --short --untracked-files=all`: clean. Final status has
  the authorized S138 artifact tree and the four S137 incident directories
  listed below; no product-source modification is reported.
- Source-fix policy: no product source fixes without a separate amendment.
- Evidence root: `planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/`.
- Transpiler test environment:
  `OPENAMX_S123_ARTIFACT_ROOT=planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/isolation/transpiler-tests`.
- Toolchain: root Bun `1.4.5`; cached Hutch-managed Bun executable `1.4.4`;
  TypeScript `5.9.3`; Node `v24.13.1`; VS Code Extension Development Host
  `1.143.1`; Windows x64. Hutch/Electrobun were not invoked.
- Authorized hosts: Windows x64 only. Worker, Extension Host, packaged VSIX,
  and isolated CLI results are separate evidence categories. No outer app or
  installed-app evidence.
- Retry policy: no retry cap within the authorized envelope. Stop rules in
  the S138 packet apply. Product Owner closeout disposition remains separate.

## Protected-Path and Preservation Audit

- S123/S127: pre-run manifest `protected-paths-before.csv`, 2,258 files,
  SHA-256 `96CE015B7F97C94E1F28336ECD3805FD0708F4DF8FD7EF9A82C5807C5093FD27`.
  Final `protected-paths-after-final.csv` compared equal for path, byte count,
  and SHA-256: `PROTECTED_PATHS_UNCHANGED`.
- S133-S136 evidence: no changes reported in final Git status. S137 was
  unintentionally written by the focused transpiler suite; see incident below.
- Existing `desktop-app/dist`, `vscode-extension/dist/out`, prior VSIX, and
  release outputs were not output targets. S138 bundles and packages were
  written under this run root.
- Initial unrelated changes: none (initial status was clean).
- Preservation incident: the transpiler suite includes hard-coded S137
  artifact roots in addition to the three paths honoring
  `OPENAMX_S123_ARTIFACT_ROOT`. Two S138 transpiler attempts created these
  untracked directories under accepted S137 `artifacts/run-01/`:
  `example-17-attempt-PSgRti/`, `example-17-attempt-bv3O1C/`,
  `parity-attempt-f9T373/`, and `parity-attempt-jMxXZc/`. The final status and
  S137 directory inventory confirmed them. They have not been opened, cleaned,
  restored, or otherwise modified. Stop and obtain a separate Product Owner
  recovery amendment before any action on them.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| S138 `artifacts/run-01/` | Raw logs, isolated CLI/worker/extension/VSIX outputs, parity fixture and evidence | Yes |
| S137 `artifacts/run-01/example-17-attempt-PSgRti/` | Created by transpiler test attempt 01 despite isolated S123 override | No; incident, preserve untouched |
| S137 `artifacts/run-01/example-17-attempt-bv3O1C/` | Created by transpiler test attempt 02 despite isolated S123 override | No; incident, preserve untouched |
| S137 `artifacts/run-01/parity-attempt-f9T373/` | Created by transpiler test attempt 01 despite isolated S123 override | No; incident, preserve untouched |
| S137 `artifacts/run-01/parity-attempt-jMxXZc/` | Created by transpiler test attempt 02 despite isolated S123 override | No; incident, preserve untouched |
| Product source | No product source changes | N/A |

## Integrated Acceptance Results

| Area/surface | Exact command and CWD | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Area/surface | Exact command and CWD | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Core parser/checker/runtime | `bun test tests/parser.test.ts tests/typescriptBlocks.test.ts tests/modules.test.ts`; repo root | PASS on attempt 02; attempt 01 timeout | 147/0, 681 expectations on retry. Attempt 01: 146/1 because one diagnostics aggregation test exceeded Bun's default 5-second timeout (5.22s). Logs `raw/root-core-attempt-01.log`, `root-core-attempt-02.log`. |
| CLI run/render/PDF/DOCX/data/report | `bun test tests/outputCli.test.ts tests/pdfCli.test.ts tests/docxCli.test.ts tests/reportIdentityCli.test.ts`; repo root | PASS with timeout override; two default attempts timed out | Attempt 01 and 02: 25/1, same repeated-mapping case at 5.04s/5.03s. Attempt 03: `bun test --timeout=15000 ...`, 26/0, 156 expectations. |
| Root typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`; repo root | PASS | Exit 0. |
| Isolated transpiler/golden/graph/parser/runtime | Five-file `bun test` command; repo root; `OPENAMX_S123_ARTIFACT_ROOT` set to the S138 child path | STOPPED after pass and preservation incident | Attempt 01: 137/1 default timeout. Attempt 02 with `--timeout=15000`: 138/0, 573 expectations. Both attempts also wrote the four S137 directories above; this is a preservation blocker despite S123/S127 remaining unchanged. Logs `raw/transpiler-attempt-01.log` and `transpiler-attempt-02-timeout-15000.log`. |
| Root CLI runtime | Isolated root `tsc` output; run `examples/17_TypeScript_Blocks.amx` with Bun 1.4.5 and 1.4.4; repo root | PASS | Both runs returned `base=4`, `adjusted=10`, `finalScore=20`. Root TypeScript `5.9.3` resolved from the isolated compiled CLI. |
| V0.20/no-TS CLI transpile | Isolated CLI `transpile examples/16_TypeScript_Transpilation.amx --out-dir <S138>`; repo root | PASS | Two modules emitted under S138; generated code was not executed. Golden/no-TS cases also passed in the isolated transpiler suite. |
| Desktop worker source/job tests | `bun test desktop-app/src/bun/jobWorker.test.ts`; repo root | PASS | 14/0, 86 expectations, including run, preview, HTML, PDF/DOCX, data, static preflight, runtime stop, and graph operation. |
| Desktop worker bundles | Bun 1.4.5 and cached Bun 1.4.4 builds to S138; isolated bundle smoke under each Bun | PASS | Both bundles include `createProgram`; run result `{base:4, adjusted:10, finalScore:20}`; graph transpile emits a throwing sentinel without executing it. Worker bundles are not outer-app evidence. |
| Extension Host diagnostics | Focused `@vscode/test-electron` host run, version 1.143.1; CWD `vscode-extension`; isolated development bundle and package | PASS | 4/4 for both staged bundle and unpacked VSIX. Example 17 had no diagnostics in the actual host, including no OpenAMX `adjusted` error; exact-TS throw stayed static-only; imported-file/owner and inert-fence tests passed. Host emitted unsigned-session GitHub resource messages; no authenticated request is evidenced. |
| Isolated VSIX | Local `@vscode/vsce package --no-dependencies`; temp staging CWD; output under S138 | PASS | Compiler marker present; package bundle equals staged bundle. VSIX SHA-256 `eda4f79f3edd1f260d4c5cc07fbc6a5f14ebca7b9372b898d6025608d4b209ec`; bundle SHA-256 `ea7ed1a21de96160ba92c8ea169bdb445733617cbdbdd2520f2db69be6faba62`. Loaded the unpacked package in the actual Host. |
| Generated invalid/cast parity | `bun .../isolation/generated-invalid-parity.ts`; repo root; strict TS 5.9.3 compile then separate Bun execution | BLOCKER; stop condition | Core rejected cast string as `AMX4003` (“Expected a finite Number value”) at the output line. Generated module strict-compiled and executed successfully, returning string `"not-a-number"`. Raw outcome `isolation/generated/invalid-cast-scalar/parity.json`; no further invalid probes run. |
| Outer Electrobun / installed app / other OS | Not authorized | NOT RUN | Not inferred from worker evidence. Windows x64 only. |
| Full documentation audit | Manual review only; S138 interrupted | PARTIAL | V0.22 spec/example were reviewed; CLI example 17 returns 20 and V0.20 example 16 transpiles. Further doc audit stopped after the blockers. |

## S137 Residual Disposition

| Residual/blocker | S138 evidence | Status | Product Owner disposition needed |
| --- | --- | --- | --- |
| S137 `adjusted` editor diagnostic | Actual Extension Host example-17 run: no OpenAMX diagnostics; all host diagnostics empty | Resolved at Extension Host scope; prior `get_errors` discrepancy is inferred-project tooling, not reproduced by extension | Record resolution at this evidence boundary |
| Invalid/cast generated runtime validation parity | `parity.json`: core `AMX4003` reject vs generated accepted string | BLOCKER; triggers S138 stop rule | Yes; authorize corrective scope or separately disposition this gap |
| S137 artifact preservation incident | Four new untracked directories listed above; S123/S127 hashes unchanged | BLOCKER; untouched, not restored/removed | Yes; exact recovery amendment required before any cleanup |
| Complete TypeScript compatibility | Focused supported-subset tests only | Not claimed; residual | Yes; retain limitation |
| Bun <1.4.4 / root engine `>=1.0.0` | Direct runtime lanes 1.4.4 and 1.4.5 only | Unverified below 1.4.4; metadata unchanged | Yes if broader support is required |
| Outer Electrobun app and installed app | No build/run authorized | NOT RUN | Retain residual |
| Non-Windows targets | No host authorized | NOT RUN | Retain residual |
| Six S136 full Extension Host failures | S136 raw logs | Historical residual, not rerun in S138 | Retain or separately supersede |

## First Failures and Retries

Preserve attempts chronologically. Never replace a first failure with a later
pass.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| Root core 01 | `bun test tests/parser.test.ts tests/typescriptBlocks.test.ts tests/modules.test.ts`; repo root | FAIL 146/1; one case exceeded 5s | Preserved `raw/root-core-attempt-01.log`; exact retry passed 147/0. |
| CLI 01-02 | Four-file CLI/PDF/DOCX/report command; repo root | Both FAIL 25/1 on repeated mapping timeout (~5s) | Preserved both raw logs; rerun with `--timeout=15000` passed 26/0. |
| Bun 1.4.4 runtime 01 | `bun.exe test tests/typescriptBlocks.test.ts`; repo root | FAIL 21/1; unsupported-syntax aggregate exceeded 5s | Preserved raw log; retry with `--timeout=15000` passed 22/0. |
| Transpiler 01 | Five-file focused command with isolated S123 override; repo root | FAIL 137/1; same aggregate test exceeded 5s | Preserved raw log. Also wrote an example-17 attempt and parity attempt under S137. |
| Transpiler 02 | Same five files with `--timeout=15000` and same override | PASS 138/0 | Preserved raw log. Also wrote a second example-17 attempt and parity attempt under S137. Detected after final status; stopped without cleanup. |
| Extension Host 01 | Cached VS Code 1.143.1 focused harness | FAIL before tests: custom `.js` entry inherited ESM package mode | Preserved `raw/extension-host-focused-attempt-01.log`; added artifact-local CommonJS package metadata. |
| Extension Host 02-03 | Same host with CommonJS metadata; then `NODE_PATH` | FAIL before tests: compiled test could not resolve `vscode-textmate` | Preserved logs; `NODE_PATH` alone did not resolve from the host. Added isolated `test-out/node_modules` junction. |
| Extension Host 04 | Focused test suite after junction | PASS 4/4 | Imported diagnostics, ownership, inert fences, example 17, and static-only checks pass. |
| VSIX extraction 01 | `Expand-Archive` on `.vsix` | FAIL: PowerShell accepts `.zip` only | Preserved `raw/vsix-extract-attempt-01.txt`; copied identical archive bytes to an S138 `.zip` path and extraction succeeded. |

## Closeout Recommendation

- Acceptance criteria: focused parsing/checker/runtime, CLI, worker, Host,
  packaged VSIX, and valid generated parity passed at the recorded scope.
  Generated invalid/cast runtime parity FAILED; S137 artifact preservation
  was violated by test-side output. Remaining acceptance work is BLOCKED by
  the packet stop conditions.
- Builder recommendation: **BLOCKED / NOT READY FOR CLOSEOUT.** Request a
  separate Product Owner decision on the generated/core validation mismatch
  and an exact recovery amendment for the four S137 directories. No source fix
  or cleanup is authorized by this evidence.
- Product Owner disposition: pending and separate; do not mark V0.22 closed.
- Release/publication/distribution authority: None.
- Platform certification: None; only Windows x64 evidence was collected.
