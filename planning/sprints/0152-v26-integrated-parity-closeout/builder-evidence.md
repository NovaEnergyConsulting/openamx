# Sprint 152 Builder Evidence: V0.26 Integrated Parity and Closeout

**Status: ACCEPTED/CLOSED WITH RECORDED RESIDUALS by the Product Owner on 2026-12-14.** The Product Owner stated: "This sprint is accepted and can now be closed." The Builder's original recommendation remains **BLOCKED/OPEN** because direct client-by-client visual acceptance was unavailable. No release or platform-readiness claim is made.

## Authority and Baseline

- The Product Owner authorized the S152 handoff plan and exact command/CWD matrix with: "Approved. Proceed as per this plan." The S152 handoff's uncapped-retry policy was followed. No manual network or download action was taken; the existing Node 22.23.2 runtime and VS Code 1.143.1 test host were already present. No command requested a dependency download.
- Branch `feat/create-V0.26`; starting commit `cbceb187e2442c6667a626fb2e012333c1e806c0`; initial tracked worktree clean. Host Windows x64. Bun `1.4.5`; initial PATH Node `v24.13.1`; installed VS Code CLI `1.150.0` x64.
- The pinned automated Extension Development Host was VS Code `1.143.1`. Its current `node-compile-cache/extension-host/v24.21.0-x64-c3a7e8f2` path records Extension Host Node `24.21.0`. This is automated-host runtime evidence, not visual acceptance.
- Relevant package baseline: Langium `4.4.2`, Typir-Langium `0.3.4`, `vscode-languageclient` `12.0.0`, and resolved `vscode-languageserver` `10.1.2`; desktop package version `0.26.0`.
- Pre-run Git/runtime facts and roots are in [pre-run environment](artifacts/pre-run-environment.txt). The user confirmed the root `.gitignore` `artifacts/` rule is theirs and intentional; it excludes S152 inventories and transcripts from Git history. The Builder did not modify that rule. During the original S152 verification, no test, source, dependency, lockfile, prior-sprint evidence, or `planning/STATUS.json` file was modified. Later, separately authorized follow-up changed the shared checker and focused regression/contract tests; those results are recorded below. No dependency or lockfile changes were made.

## Automated Verification

| Exact command | CWD | Result | Raw evidence |
| --- | --- | --- | --- |
| `bun test` | Repository root | FAIL, 834 pass / 9 fail / 6,146 assertions; 843 tests across 57 files. Matches the inherited S151/S150 baseline; the nine failures are the documentation/example group. | [root-test-01.txt](artifacts/root-test-01.txt) |
| `bun run build` | Repository root | PASS, exit 0. The build is quiet beyond the script banner. It was invoked twice only because the first PowerShell capture was incomplete; both invocations returned 0. | [root-build-01.txt](artifacts/root-build-01.txt), [root-build-02.txt](artifacts/root-build-02.txt) |
| `node --version` | Repository root, initial PATH | `v24.13.1`; not the required direct server runtime. | Recorded in [pre-run environment](artifacts/pre-run-environment.txt) |
| `bun run typecheck` | `desktop-app/` | PASS, exit 0; Hutch prepare and `vue-tsc --noEmit`. | [desktop-typecheck-01.txt](artifacts/desktop-typecheck-01.txt) |
| `bun run test` | `desktop-app/` | FAIL at inherited `AMX3002: Expected Number, got Status` in the V0.12 RPC assertion after 9 guide/starter passes. | [desktop-test-01.txt](artifacts/desktop-test-01.txt) |
| `bun run test:ui` | `desktop-app/` | FAIL before tests start: Windows cannot recognize the configured `'.'` web-server command. | [desktop-test-ui-01.txt](artifacts/desktop-test-ui-01.txt) |
| `bun run build:web` | `desktop-app/` | PASS, exit 0; 1,321 modules bundled, worker/resources staged. | [desktop-build-web-01.txt](artifacts/desktop-build-web-01.txt) |
| `bun run compile` | `vscode-extension/` | PASS, exit 0. | [vscode-compile-01.txt](artifacts/vscode-compile-01.txt) |
| `bun run compile-tests` | `vscode-extension/` | PASS, exit 0. | [vscode-compile-tests-01.txt](artifacts/vscode-compile-tests-01.txt) |
| `bun run bundle-tests` | `vscode-extension/` | PASS, exit 0; retains the existing `vscode-oniguruma` `require.resolve` warning. | [vscode-bundle-tests-01.txt](artifacts/vscode-bundle-tests-01.txt) |
| `bun run test` | `vscode-extension/` | FAIL, 31 passing / 1 failing at the inherited Windows `EBUSY` temp-workspace cleanup assertion. Extension Host exited 0; test process exited 1. Preserve S151's separate 32/0 run. | [vscode-test-01.txt](artifacts/vscode-test-01.txt) |
| `git diff --check` | Repository root | PASS, exit 0, no output; run after the authorized planning-ledger edits. | Final repository check |

## Subsequent Authorized Follow-Up

These actions followed the initial S152 Builder submission and do not rewrite
its first-run results above.

- The user requested removal of the README Language Specifications subsection.
	Its dependent README-link assertions were removed while retaining spec
	content, example-link, runtime, and transpiler coverage.
- The user then requested the root failures and desktop/RPC failures be fixed.
	`src/typechecker/checkDocument.ts` now treats an enum member as its matching
	`Number`/`String` primitive when that primitive is the expected annotation,
	while retaining enum identity for other contexts. Regression coverage in
	`tests/evaluator.test.ts` verifies numeric/string enum assignments and
	same-enum annotations; existing distinct-enum and DateTimeUnit tests pass.
	`desktop-app/tests/rpc-contract-check.ts` now expects the existing optional
	`explorerCollapsed: undefined` field in two normalized recent-project DTOs.
- Focused command from repository root:
	`bun test tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/transpiler.test.ts`
	PASS, 169 tests / 0 failures / 758 assertions.
- Final `bun test` from repository root PASS, 844 tests / 0 failures / 6,252
	assertions across 57 files.
- Final `bun run tests/rpc-contract-check.ts` from `desktop-app/` PASS, exit
	0; graph RPC, session, workflow, and safety assertions all completed.
- Final `bun run test` from `desktop-app/` PASS, 9 tests / 0 failures / 112
	assertions, followed by the passing RPC contract script.
- VS Code `bun run test` was not rerun after the shared checker follow-up.
	Preserve the S152 31/1 EBUSY result and S151's separate 32/0 run; no new
	VS Code host or visual acceptance is claimed.
- `git diff --check` PASS, exit 0. No dependencies, packages, or lockfiles
	changed.

## Direct Node 22 Server Probe

- The existing S148 portable runtime was found at `planning/sprints/0148-v26-langium-ast-complete-document-facade/spike/.runtime/node-v22.23.2-win-x64/node.exe`; it reported `v22.23.2`. No runtime was downloaded or substituted. PowerShell PATH was temporarily prefixed in the shared terminal for this probe, then restored; the terminal again resolves the original PATH Node `v24.13.1`.
- From repository root, the exact probe command was `node planning/sprints/0152-v26-integrated-parity-closeout/artifacts/node22-lsp-probe.cjs vscode-extension/dist/server.js`.
- Server SHA-256: `72A4A54AC8F3FDEFD45625A132C45AC71BB175628093C997A6F21EE03D165394`.
- Result: PASS. The bounded `--stdio` LSP exchange returned initialize request id 1 with `textDocumentSync` and the advertised capabilities, accepted `initialized`, returned `result: null` for shutdown request id 2, accepted `exit`, and exited code 0 with no signal or stderr. The harness uses 10-second response and exit bounds.
- Exact metadata: [node22-lsp-probe-metadata.txt](artifacts/node22-lsp-probe-metadata.txt). Harness: [node22-lsp-probe.cjs](artifacts/node22-lsp-probe.cjs). Full request/response transcript: [node22-lsp-probe.txt](artifacts/node22-lsp-probe.txt).

## Manual UI Acceptance

No native VS Code or Electrobun window interaction/capture tool was available; the available UI tools control browser pages. The installed VS Code CLI was not launched for manual acceptance, and the documented desktop path `bun run run:app` was not launched. No AMX document/project was opened in either client. S151 protocol/RPC probes and the Extension Host assertions are retained as separate evidence classes and do not satisfy these visual rows.

The complete per-client classification, intended actions, session setup, result, and evidence gaps are in [manual-ui-matrix.md](artifacts/manual-ui-matrix.md). Existing UI behaviors are NOT RUN; new feature presentation and cross-client freshness rows are BLOCKED. No row is PASS or FAIL, and no screenshot exists. The desktop application's runtime was not directly observed. Do not infer visual acceptance from the successful builds or the S151 Product Owner report.

## Output and Cache Inventory

- The ten roots inherited from S151 were inventoried before and after commands: `dist`, `node_modules/.cache/openamx-transpiler-tests`, `desktop-app/.hutch`, `desktop-app/build`, `desktop-app/dist`, `desktop-app/artifacts`, `desktop-app/test-results`, `vscode-extension/out`, `vscode-extension/dist`, and `vscode-extension/.vscode-test`.
- S152 pre-run: 7,553 files / 1,983,783,894 bytes. Post-run: 7,635 files / 1,983,978,928 bytes.
- S152 delta: 107 added, 17 content-changed, 434 metadata-only, 25 missing, and 7,077 unchanged. Within `.vscode-test`, 26 were added and 25 were missing. All outputs and caches remain untouched; no cleanup or restoration occurred.
- Full inventories and per-file hashes: [pre-run-inventory.csv](artifacts/pre-run-inventory.csv), [post-run-inventory.csv](artifacts/post-run-inventory.csv), and [output-cache-delta.csv](artifacts/output-cache-delta.csv). Totals: [pre-run-inventory-summary.json](artifacts/pre-run-inventory-summary.json) and [output-cache-summary.json](artifacts/output-cache-summary.json).
- Preserve S150's 23 missing host-cache entries and S151's 261 added / 238 missing `.vscode-test` entries as their historical deltas. S152 did not restore or reclassify them.
- Preserve S150's 23 missing host-cache entries and S151's 261 added / 238 missing `.vscode-test` entries as their historical deltas. S152 did not restore or reclassify them.
- After the later authorized follow-up test runs, the same ten roots were
	re-inventoried against S152's original post-run inventory. Delta: 585 added,
	14 content-changed, 81 metadata-only, 25 missing, and 7,515 unchanged.
	Full records are [post-followup-inventory.csv](artifacts/post-followup-inventory.csv),
	[followup-output-cache-delta.csv](artifacts/followup-output-cache-delta.csv),
	and [followup-output-cache-summary.json](artifacts/followup-output-cache-summary.json).
	Nothing was cleaned or restored; the user-confirmed `.gitignore` rule keeps
	these inventories and transcripts out of Git history.

## First Failures, Retries, and Residual Owners

- Root `bun test` first run reproduced 834/9. No retry or repair was made; the failures match the accepted inherited documentation/example group.
- Desktop `bun run test` reproduced the V0.12 `AMX3002` failure; `test:ui` reproduced the pre-test Windows startup failure. Neither was retried or repaired.
- VS Code `bun run test` first run returned 31/1 at the known EBUSY cleanup assertion. No retry was made to force a green result. Keep the separate S151 32/0 run distinct.
- Root build's first invocation passed (exit 0) but its captured output was incomplete; a second invocation also passed (exit 0) and preserved the available script-banner transcript. No build failure occurred.
- The first local Node-path lookup command had a PowerShell quoting parse error; a corrected existence check found the already-present S148 runtime. This was not a product/runtime failure.
- The first pre-run inventory invocation completed and wrote its files, although the terminal returned a partial summary. The saved CSV/JSON were checked directly. A later terminal-only delta check was interrupted; the generated summary and delta CSV were read and confirmed. No cache inventory was recomputed or cleaned.
- Retry policy was uncapped per the S152 handoff, as approved. No retry was warranted for known inherited failures under the no-repair scope; all first results are retained.
- Residual owners: root documentation/example failures remain with their documentation/example owners; desktop `AMX3002` and Windows UI startup remain with their existing service/test-runner owners; VS Code EBUSY remains with the host cleanup/test-harness owner; direct visual UI rows require an available native interaction session. Node 22.23.2 server execution is no longer a residual.

## Recommendation and Disposition

**Builder recommendation at submission: BLOCKED/OPEN.** The direct Node 22.23.2 handshake passed, but the per-client visual matrix remains BLOCKED/NOT RUN; neither builds nor the Product Owner's disposition upgrade those rows.

**Product Owner disposition on 2026-12-14: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** The original S152 failures and the later passing follow-up are both retained as separate evidence. Acceptance does not imply integrated visual parity, release readiness, publication, deployment, distribution, certification, or broader platform support.
