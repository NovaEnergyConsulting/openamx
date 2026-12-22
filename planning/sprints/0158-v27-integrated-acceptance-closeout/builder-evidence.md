# Sprint 158 Builder Evidence — V0.27 Integrated Acceptance and Closeout

**Status:** ACCEPTED/CLOSED by the Product Owner on 2026-12-22 after the
Builder's verification closeout. The Product Owner confirmed that checks and
tests were performed and V0.27.0 feature implementation is complete.

The Product Owner stated: “I have now performed checks and tests. The sprint
can be accepted and closed. This completes the implementation of features for
version 0.27.0.”

## Authority and starting state

- The Lead Developer authorized the exact command matrix and inventory roots
  listed in the handoff. The response was: “Authorize the exact full command
  matrix and inventory roots listed above.”
- Starting branch: `feat/create-v0.27`; starting commit:
  `c52716e034edcc367f1e1698cbe83f214f0ac490`; initial tracked worktree clean.
- Host: Windows 11 Home, build 26300; Bun `1.4.5`; PATH Node `v24.13.1`;
  existing portable Node `v22.23.2`. No dependency installation, network
  access, or runtime download/substitution occurred.
- All authorized verification commands ran once. No test or host suite was
  retried to force green. No cache, temp, or output was cleaned or restored.

## Integrated status matrix

| Surface / row | Exact command and CWD | Runtime / result | Raw evidence and residual owner |
| --- | --- | --- | --- |
| Native catalog | `bun run check:native-api-catalog` — repository root | Bun 1.4.5; PASS, exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 pinned package files. | [`01-catalog-check.txt`](./artifacts/01-catalog-check.txt); no residual. |
| Language generation | `bun run generate:language` — repository root | Bun 1.4.5; PASS, exit 0; Langium generated into `src/language/generated`; no unexpected tracked source change. | [`02-language-generation.txt`](./artifacts/02-language-generation.txt); no residual. |
| Root build | `bun run build` — repository root | Bun 1.4.5; PASS, exit 0; offline diagram runtime reported 11 inputs and excluded `numpy-ts`. | [`03-root-build.txt`](./artifacts/03-root-build.txt); protected diagram unchanged. |
| Focused native/transpiler/example tests | `bun test tests/nativeApi.test.ts tests/nativeApiRuntime.test.ts tests/transpiler.test.ts tests/examples.test.ts` — repository root | Bun 1.4.5; PASS, 75 passed / 0 failed / 1,197 expectations across 4 files. | [`04-root-focused-native-transpiler-example-tests.txt`](./artifacts/04-root-focused-native-transpiler-example-tests.txt); no residual. |
| Focused language/measurement tests | `bun test tests/parser.test.ts tests/listSemantics.test.ts tests/measurements.test.ts tests/v14MathLibrary.test.ts tests/transpiler.test.ts tests/examples.test.ts` — repository root | Bun 1.4.5; PASS, 162 passed / 0 failed / 1,351 expectations across 6 files. | [`05-root-focused-language-measurement-tests.txt`](./artifacts/05-root-focused-language-measurement-tests.txt); no residual. |
| Full root suite | `bun test` — repository root | Bun 1.4.5; PASS, 875 passed / 0 failed / 6,958 expectations across 59 files. | [`06-root-full-tests.txt`](./artifacts/06-root-full-tests.txt); compare with distinct S152/S157 baselines below. |
| Bun native smoke | `bun run scripts/smoke-native-api-node.mjs` — repository root | Bun 1.4.5; PASS, exit 0; numeric, Measurement, Complex FFT, and seeded Generator outcomes passed. | [`07-bun-native-smoke.txt`](./artifacts/07-bun-native-smoke.txt); no residual. |
| Portable Node version | `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version` — repository root | Existing Node `v22.23.2`; PASS, exit 0. | [`08-node22-version.txt`](./artifacts/08-node22-version.txt); no runtime substitution. |
| Node 22 native smoke | `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\scripts\smoke-native-api-node.mjs` — repository root | Node 22.23.2; PASS, exit 0; numeric, Measurement, Complex FFT, and seeded Generator outcomes passed. | [`09-node22-native-smoke.txt`](./artifacts/09-node22-native-smoke.txt); no residual. |
| S153 Node package probe | `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs` — repository root | Node 22.23.2; PASS, exit 0; `numpy-ts@1.8.0`, inverse and seed-2027 values returned. | [`10-s153-node22-package-probe.txt`](./artifacts/10-s153-node22-package-probe.txt); historical package artifact was read-only. |
| S153 desktop-worker probe | `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js` — repository root | Bun 1.4.5; PASS, exit 0; existing worker package probe returned expected inverse and seed-2027 values. | [`11-s153-desktop-worker-probe.txt`](./artifacts/11-s153-desktop-worker-probe.txt); historical package artifact was read-only. |
| Desktop typecheck | `bun run typecheck` — `desktop-app/` | Bun 1.4.5; PASS, exit 0; Hutch prepare and `vue-tsc --noEmit` completed. | [`12-desktop-typecheck.txt`](./artifacts/12-desktop-typecheck.txt); no residual. |
| Desktop tests | `bun run test` — `desktop-app/` | Bun 1.4.5; PASS, 9 passed / 0 failed / 116 expectations across 2 files. | [`13-desktop-tests.txt`](./artifacts/13-desktop-tests.txt); service contract passed. |
| Direct desktop worker tests | `bun test src/bun/jobWorker.test.ts` — `desktop-app/` | Bun 1.4.5; PASS, 14 passed / 0 failed / 86 expectations. | [`14-desktop-worker-tests.txt`](./artifacts/14-desktop-worker-tests.txt); direct worker behavior passed. |
| Desktop web build | `bun run build:web` — `desktop-app/` | Bun 1.4.5; PASS, exit 0; Vite transformed 4,130 modules and bundled the worker. | [`15-desktop-web-build.txt`](./artifacts/15-desktop-web-build.txt); build is not browser UI acceptance. |
| Desktop browser/UI | `bun run test:ui` — `desktop-app/` | BLOCKED; one attempt exited 1 before tests started because Windows did not recognize the configured `.` web-server command. | [`16-desktop-ui-tests.txt`](./artifacts/16-desktop-ui-tests.txt); residual owner: desktop Playwright/web-server configuration. No retry or repair. |
| VS Code compile | `bun run compile` — `vscode-extension/` | Bun 1.4.5; PASS, exit 0. | [`17-vscode-compile.txt`](./artifacts/17-vscode-compile.txt); no residual. |
| Current Node 22 LSP handshake | `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0152-v26-integrated-parity-closeout\artifacts\node22-lsp-probe.cjs vscode-extension/dist/server.js` — repository root | Node 22.23.2; PASS, exit 0; initialize/initialized/shutdown/exit completed with empty stderr. | [`18-current-node22-lsp-handshake.txt`](./artifacts/18-current-node22-lsp-handshake.txt); no residual. |
| VS Code host suite | `bun run test` — `vscode-extension/` | FAIL; one run, 32 passing / 1 failing; test process exit 1, Extension Host exit 0. Failure was `EBUSY` removing `C:\Users\gamez\AppData\Local\Temp\openamx-workspace-import-cNvKt1`. | [`19-vscode-host-tests.txt`](./artifacts/19-vscode-host-tests.txt); residual owner: VS Code host/temp-workspace test harness. No retry, diagnosis, or repair. |
| Final whitespace check | `git diff --check` — repository root | PASS, exit 0; no output. | [`20-git-diff-check.txt`](./artifacts/20-git-diff-check.txt); no residual. |

## Historical comparisons and retained residuals

Keep every result distinct; the test sets and commands differ.

| Surface | S152 evidence | S157 evidence | S158 evidence |
| --- | --- | --- | --- |
| Root full suite | Original 834/9, then separately authorized 844/0 follow-up. | 875/0, 6,954 expectations. | 875/0, 6,958 expectations. |
| Desktop tests | Initial inherited AMX3002, then follow-up 9/0. | 9/0. | 9/0, 116 expectations; direct worker selection separately 14/0. |
| Desktop browser UI | Failed before Playwright startup. | Not run. | Blocked before tests started; Windows did not recognize the configured `.` server command. |
| VS Code host | 31/1 EBUSY. | 31/2 EBUSY. | 32/1 EBUSY. |

- S156's VS Code 32/1 EBUSY and desktop Playwright pre-start failure remain
  separate historical outcomes; S158 does not replace them.
- The S155 omitted-tolerance `an.allclose` defect remains separately
  assigned. No separate completion evidence was present, so this correction
  is NOT RUN/ATTENTION. The known failing call form was not re-probed.
- S157's CLI transpilation returned AMX6001 because its configured output
  target already existed. It was not rerun; no fresh destination/artifact is
  authorized or required.
- No manual visual UI acceptance was performed or inferred from builds,
  service tests, or Extension Host results.

## Documentation and help references

Read-only inspection confirmed the intended V0.27 links and disclosure remain
present:

- Root README links the example and specification (`README.md:171-174`).
- Desktop help links the specification/example and discloses the
  omitted-tolerance limitation (`desktop-app/src/mainview/components/help-content.json:104-105`);
  the desktop README links the same docs (`desktop-app/README.md:75-78`).
- VS Code README links the specification/example and records the limitation
  (`vscode-extension/README.md:32-36`).
- The V0.27 specification documents the limitation and links the example
  (`docs/language-spec-v0.27.md:115,130`); the example TOC points to the
  numbered example (`examples/00_Table_of_Contents.amx:39`).

## Inventory and protected output

Read-only recursive inventories were saved as
[`pre-run-inventory.csv`](./artifacts/pre-run-inventory.csv),
[`pre-run-inventory-summary.csv`](./artifacts/pre-run-inventory-summary.csv),
[`post-run-inventory.csv`](./artifacts/post-run-inventory.csv), and
[`post-run-inventory-summary.csv`](./artifacts/post-run-inventory-summary.csv).
All counts are files / bytes; `%TEMP%` and `%TMP%` resolved to the same
`C:\Users\gamez\AppData\Local\Temp` directory.

| Root | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Root `dist` | 301 / 8,379,294 | 301 / 8,379,294 | unchanged |
| Root `node_modules/.cache` | 4,885 / 10,851,944 | 5,191 / 11,604,584 | +306 / +752,640 |
| Desktop `build` | 99 / 304,951,431 | 99 / 304,951,431 | unchanged |
| Desktop `.hutch` | 267 / 2,967,194 | 267 / 2,967,194 | unchanged |
| Desktop `dist` | 77 / 47,477,448 | 77 / 47,477,448 | unchanged |
| Desktop `artifacts` | 4 / 120,153,605 | 4 / 120,153,605 | unchanged |
| Desktop `test-results` | 1 / 45 | 1 / 45 | unchanged |
| Desktop Vite cache | 76 / 57,387,266 | 76 / 57,387,266 | unchanged |
| VS Code `out` | 48 / 20,379,160 | 48 / 20,379,160 | unchanged |
| VS Code `dist` | 2 / 16,505,346 | 2 / 16,505,346 | unchanged |
| VS Code `.vscode-test` | 4,749 / 1,479,151,705 | 4,750 / 1,479,183,051 | +1 / +31,346 |
| S153 Node probe artifacts | 3 / 3,217,709 | 3 / 3,217,709 | unchanged |
| S153 desktop-worker artifacts | 3 / 3,053,129 | 3 / 3,053,129 | unchanged |
| Resolved OS temp | 2,211 / 716,251,442 | 2,340 / 716,497,908 | +129 / +246,466 |

The protected `src/renderer/diagramBrowserRuntime.ts` remained 83,556 bytes,
Git blob `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
`2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.
The root build reported 11 inputs and no `numpy-ts`. No cleanup/restoration
was performed.

## Changed files

No source, test, application, generated source, catalog, configuration,
package manifest, or lockfile changed. Builder-owned tracked changes are:

- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/sprints/0158-v27-integrated-acceptance-closeout/builder-evidence.md`

The local S158 `artifacts/` folder contains the 20 command transcripts and
four inventory CSV/summary files named above. No prior sprint evidence or
artifact was modified. `planning/ROADMAP.md` does not exist, so no roadmap
row was changed.

## Recommendation

**Builder recommendation:** Close Sprint 158 with recorded residuals. The
Product Owner accepted and closed the sprint. The evidence proves the listed
root, runtime, desktop service/worker, build, compile, and protocol surfaces
only. It does not establish browser visual acceptance, a clean VS Code host
run, completion of the S155 `an.allclose` correction, fresh CLI file
emission, release readiness, or platform certification. The Product Owner's
acceptance does not reclassify these recorded residuals.

## Plan corrections

None — the plan held. The desktop startup and host cleanup outcomes were
classified as required; no source changes or runner repairs were needed.
