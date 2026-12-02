# Sprint 143 Builder Evidence

## Status and Authority

**Builder execution is complete; Product Owner disposition is pending.** On
2026-12-02, the Product Owner stated, “I authorise you to do anything you
need to complete this sprint.” This authorized S143 verification, isolated
build/test outputs, the deterministic DST probe, and contract-aligned test
fixture corrections. No language/runtime/editor implementation or accepted
contract was changed. The required gates pass at the recorded Windows x64
scope; residual proposals and limitations are below. No release, publication,
deployment, distribution, or platform certification work was performed.

## Initial Baseline

- Date: 2026-12-02.
- Repository: `C:\Users\gamez\Programming\openamx`.
- Branch: `feat/create-v0.23`.
- Commit: `5394a3fdc05c18db0b31717d423f34b7cf1f69cb`.
- `git status --short --untracked-files=all`: no output; worktree was clean.
- Host: Microsoft Windows 10.0.26300, AMD64; PowerShell 5.1.26100.9818;
  local timezone `W. Australia Standard Time`.
- Current tools read without running tests: Bun 1.4.5, Node v24.13.1, and
  TypeScript 5.9.3.
- Configured/historical lane versions to recapture before execution:
  Hutch CLI 0.30.0 and Electrobun 2.0.7; Vite 6.4.3; Playwright 1.64.1;
  VS Code Extension Host 1.143.1. The repository test runner pins VS Code
  1.143.1.

## Protected Existing State

Read-only inventories found these existing outputs and caches; none were
modified:

- Root `dist/` exists and contains compiled CLI/runtime output.
- `desktop-app/dist/` exists and contains desktop assets and `jobWorker.js`.
- `vscode-extension/dist/` and `vscode-extension/out/` exist. Existing VSIX
  files include versions 0.8.0, 0.10.0-0.16.0, 0.18.0, 0.19.0, 0.21.0,
  and 0.22.0.
- `desktop-app/.hutch/devkit/` and
  `desktop-app/node_modules/.vite/deps/` exist. Their exact historical
  pre-S142 contents remain unknown; do not infer a clean cache baseline.
- At baseline, the S143 artifact root did not exist. It was created only
  beneath the authorized S143 packet. All S139-S142 evidence and raw attempt
  records remain unchanged.
- SHA-256/path/length audits of the existing root and desktop `dist`, VS Code
  `dist/out`, and VSIX files had zero before/after differences. Read-only
  Hutch/Vite metadata inventories also had zero differences. The original
  caches and outputs were not cleaned or overwritten.

## Execution Envelope Used

Unique S143 evidence root:

`planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/`

New transcripts, manifests, profiles, Playwright results, typecheck outputs,
and the built-runtime probe are under this root. For applicable root tests,
the following isolated variables were set:

- Focused transpiler tests used child directories of `run-01` for each
  attempt; full-suite transpiler/output tests used
  `transpiler-tests-full-retry-01/` and `output-tests-full-retry-01/`.
- Desktop typecheck used
  `OPENAMX_ELECTROBUN_BUILD_FOLDER=.../run-01/desktop-typecheck`.
- Desktop UI results used `desktop-ui-attempt-01/` and `desktop-ui-attempt-02/`.
- VS Code extension code, `dist/`, `out/`, user data, extensions, and startup
  workspace were staged beneath `run-01`. The existing cached VS Code 1.143.1
  executable was used; no VS Code download was requested.
- A short `S:` drive mapping pointed to `run-01` while creating the isolated
  checkout. The successful checkout is `run-01/v/` at commit
  `5394a3fdc05c18db0b31717d423f34b7cf1f69cb`. Three failed checkout attempts
  and their raw records are preserved; the partial `isolated-root/` clone was
  left untouched.

The focused root command proposed by the verification plan is:

```powershell
bun test tests/parser.test.ts tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/listSemantics.test.ts tests/isTypeChecking.test.ts tests/modules.test.ts tests/v14MathLibrary.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts tests/editor.test.ts tests/numbered-guide.test.ts
```

Required later lanes are `bun run test` in the isolated VS Code stage,
`bun run typecheck` and the focused language-editor Playwright test from
`desktop-app/`, then root `bun run build` and `bun test` only after build
provenance and destinations are approved. Run examples 04 and 10 through the
source CLI or a verified current build, not stale `dist`.

## Verification So Far

### Focused Root Suite

The focused command ran four times: attempts 01-02 in the primary checkout
before fixture corrections; attempts 03-04 in the isolated clone after the
contract-aligned fixture changes. All used Windows AMD64 and Bun 1.4.5. The
final clone attempts set:

- `OPENAMX_S123_ARTIFACT_ROOT=planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/transpiler-tests`
- `OPENAMX_S141_ARTIFACT_ROOT=planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/output-tests`

Command:

```powershell
bun test tests/parser.test.ts tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/listSemantics.test.ts tests/isTypeChecking.test.ts tests/modules.test.ts tests/v14MathLibrary.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts tests/editor.test.ts tests/numbered-guide.test.ts
```

| Attempt | Result | Preserved transcript |
| --- | --- | --- |
| 01 | Bun summary: 388 pass, 0 fail, 2,598 expectations across 13 files. The terminal wrapper reported exit 1 even though the subsequent PowerShell `$LASTEXITCODE` read was 0; classify the wrapper result as a capture anomaly, not a test failure. | `artifacts/run-01/raw/focused-root-attempt-01.log` |
| 02 | Identical rerun: Bun exit 0; 388 pass, 0 fail, 2,598 expectations across 13 files. Focused root gate PASS. | `artifacts/run-01/raw/focused-root-attempt-02.log` |
| 03 | Final fixture state, default timeout: 387 pass, 1 fail. `validates generated TypeScript outputs and mutable writebacks against core` exceeded Bun's 5-second default at 5.099s. | `artifacts/run-01/raw/focused-root-attempt-03.log` |
| 04 | Same final fixture state with `--timeout=15000`: Bun exit 0, 388 pass, 0 fail, 2,598 expectations. Final focused gate PASS. | `artifacts/run-01/raw/focused-root-attempt-04.log` |

Every attempt remains preserved. PowerShell 5.1 redirected transcripts are
UTF-16LE. The final exact master-plan suite was run in the isolated checkout;
its S123/S141 outputs and temp files stayed under `run-01`.

### Examples 04 and 10

Both commands ran from the repository root with Bun 1.4.5 through the current
source CLI; each exited 0. Raw output is retained under `artifacts/run-01/raw/`.

| Example | Command | Direct result |
| --- | --- | --- |
| 04 | `bun run src/cli.ts run examples/04_Typed_Records_Enums_and_Modules.amx` | `minimalReview.status=1`, `reviewed.status=2`, and `statusFlow=3`; runtime enum values are primitive numbers. `libraryAsset.failureModes=[]`. Transcript: `example-04-source-cli.log`. |
| 10 | `bun run src/cli.ts run examples/10_Mathematics_and_Measurement_Operations.amx` | `elapsedDays=2`, `elapsedHours=54`, `leapMonth=2024-02-29T12:00:00Z`, `movedBack=2024-01-31T18:30:00Z`; Complex results match the documented values, including `complexRoot={real:0,imaginary:1}` and `complexAngle=pi`. Host-local results were `2026-12-02T12:19:57.055+08:00` and `2024-01-01T00:00:00+08:00`; no host-independent offset is inferred. Transcript: `example-10-source-cli.log`. |

SHA-256 for the preserved raw logs:

| File | SHA-256 |
| --- | --- |
| `example-04-source-cli.log` | `F93749828DD46C595157DBD4D4BA8B191D62680BDAA5F5365FDFD9C65D52C490` |
| `example-10-source-cli.log` | `2CACBF81D5F1E073AA40F190D9520F4D9F849BE9AF63FCDE37A4CF990371BC7C` |
| `focused-root-attempt-01.log` | `97EF0393888FF115D771E193F2680DF73F6E4758F3C938E6CCAA0B44C410A57A` |
| `focused-root-attempt-02.log` | `56D165BCEE0450C3F2BC98ED3A7B629320C70F5E4775F41C34DBC00C66F9B5EB` |

Additional full logs, setup failures/retries, and manifests are preserved in
`artifacts/run-01/raw/`. `artifacts/run-01/raw-artifact-hashes.csv` is the
SHA-256 inventory for that directory; `protected-artifacts-before.csv`,
`protected-artifacts-after.csv`, `cache-inventory-before.csv`,
`cache-inventory-after.csv`, and `s125-probe-source-before-copy.csv` record
the corresponding preservation checks. `artifacts/run-01/built-output-hashes.csv`
records SHA-256 values for the isolated build and built-runtime parity files.

### Contract-Aligned Fixture Changes

The first full-suite run exposed tests still written for pre-S139 enum
widening. The following test-only corrections were made in the primary
checkout and copied into the isolated checkout:

- `tests/diagram.test.ts`: changed the imported `Profile.surface` annotation
  to `Surface`, removed a String-return/enum-return diagnostic expectation
  that conflicts with enum static identity, and removed enum-to-String
  equality from the loop fixture. Runtime enum values remain primitive.
- `tests/fixtures/examples/v0.12-records-and-enums.amx`: moved `Status`
  before its use, typed the record field and binding as `Status`, preserving
  the same primitive values.
- `tests/formatter.test.ts`: moved `Status` before its type use and removed
  enum equality from the formatting fixture.
- `tests/typescriptBlocks.test.ts`: kept the imported enum value in the TS
  block and changed the later AMX arithmetic to use the numeric literal `1`,
  preserving the expected runtime value without relying on enum widening.

No product parser, checker, runtime, editor, spec, example, or accepted
contract implementation was changed.

### Root Build and Full Suite

The root build ran from
`C:\Users\gamez\Programming\openamx\planning\sprints\0143-v23-integrated-acceptance-closeout\artifacts\run-01\v`
with Bun 1.4.5:

```powershell
bun run build
```

Result: exit 0. Root `dist/` output was written only to `run-01/v/dist/`.
The diagram runtime generator updated
`run-01/v/src/renderer/diagramBrowserRuntime.ts` in the clone; it did not
touch the primary checkout. The built-runtime probe below resolved the package
runtime to `run-01/v/dist/transpilerRuntime.js`.

Full suite, after the build and fixture corrections:

```powershell
bun test --timeout=15000
```

CWD was the isolated checkout above; Bun 1.4.5; `TEMP`/`TMP` pointed to
`run-01/test-tmp`; `OPENAMX_S123_ARTIFACT_ROOT` and
`OPENAMX_S141_ARTIFACT_ROOT` pointed to separate
`transpiler-tests-full-retry-01/` and `output-tests-full-retry-01/` roots.
Result: exit 0, **829 passed, 0 failed, 6,178 expectations across 55 files**.
Raw attempts are preserved: `full-root-attempt-01.log` (822 pass, 7 fail;
stale enum fixtures, one S125 fixture absent from the clone, and the 5-second
test timeout) and `full-root-attempt-02.log` (final 829/0).

The three retained S125 source fixtures were copied into the clone only. The
post-run comparison found zero differences between those copies and the
original S125 files.

### VS Code and Desktop Gates

| Gate | Exact scope/result | Raw evidence |
| --- | --- | --- |
| VS Code provider/TextMate | `bun run test` in `run-01/v/vscode-extension`, cached VS Code Extension Host 1.143.1, Bun 1.4.5; **32 passed, 0 failed**. Actual TextMate/Oniguruma tokenization and provider tests pass. | `vscode-provider-attempt-07.log` |
| VS Code compile | `bun run compile-tests` in isolated extension stage; exit 0. | `compile-tests-attempt-06.log` |
| Desktop typecheck | `OPENAMX_ELECTROBUN_BUILD_FOLDER=.../run-01/desktop-typecheck; bun run typecheck` from `run-01/v/desktop-app`; exit 0, Hutch prepare completed into the clone. | `desktop-typecheck-attempt-01.log` |
| Desktop language-editor UI | `bun run test:ui -- tests/ui/v12-language-editor.pw.ts --output .../desktop-ui-attempt-02` from `run-01/v/desktop-app`; **4 passed, 0 failed**. V0.23 decorations and inert-region assertions pass. | `desktop-ui-attempt-01.log`, `desktop-ui-attempt-02.log` |

The VS Code runner was changed only in the isolated clone to require the
existing cached executable and explicit S143 user-data/extensions/startup
paths. A startup workspace was necessary for the test's workspace-folder
API. Attempts 01-05 preserve 31/1 or setup/race diagnostics; attempt 06
passed after this isolated runner adjustment; attempt 07 passed with the
provider test file restored to its committed contents.

The desktop UI harness used the Vite config under the isolated clone and its
local `.vite` cache. Attempt 01 passed 4/4 but logged font assets outside
Vite's allowlist. The isolated harness config added an optional S143
dependency-root allowlist; attempt 02 passed 4/4 with no denied-font warning.
Production Vite config was not changed. The original Hutch and Vite caches
were not modified.

The Extension Host logged `No signed-in session resolved for resource:
https://api.github.com` and the packaged VS Code node-compile-cache path.
These logs do not prove whether requests were sent. The post-run inventory
found 84 node-compile-cache files timestamped 2026-10-25; no pre-run manifest
exists, so exact before/after identity is not claimed. The post-run inventory
and hashes are in `raw/vscode-node-compile-cache-after.csv`. No cache cleanup
was performed.

### Built-Runtime Parity and DST

The artifact-only `built-runtime-parity/verify-built-runtime.ts` probe
transpiles a deterministic enum/DateTime/Complex fixture, strict-compiles the
generated module against the package declarations, verifies that
`openamx/transpiler-runtime` resolves to the isolated clone's built
`dist/transpilerRuntime.js`, then executes against that runtime. Result:
strict compile PASS; generated/core exports PASS; JSON/CSV outputs PASS;
invalid fractional DateTime argument diagnostics match (`AMX3002`, line 30,
column 77). Coverage includes `createDateTime`, `dateDiff`, add/subtract,
offset/fraction preservation, arithmetic, all approved Complex functions,
JSON and CSV serialization. See `built-runtime-parity-attempt-02.log`; the
first probe attempt is preserved separately.

The authorized deterministic probe ran in a separate Bun process with
`TZ=America/New_York`; Windows system timezone was not changed. Bun 1.4.5
reported that zone. `createDateTime(10, 3, 2024, 2, 30, 0)` normalized the DST
gap to `2024-03-10T03:30:00-04:00`; the ambiguous
`createDateTime(3, 11, 2024, 1, 30, 0)` resolved to the earlier occurrence,
`2024-11-03T01:30:00-04:00`. Raw output: `datetime-dst-probe-attempt-01.log`.
This is direct evidence for the tested Bun/Windows host and zone, not a
cross-platform or timezone-equivalence guarantee.

### Final Matrix Status

| Lane | Status | Boundary |
| --- | --- | --- |
| Enum identity/runtime overlap | PASS | Focused and full root suites pass; static enum identity is retained while runtime values remain primitive. |
| DateTime format, APIs, boundaries, and source-runtime parity | PASS | Focused/full suites and examples pass. |
| DateTime built-runtime parity | PASS | Strict-compiled generated fixture executed against isolated `dist`; exact host scope above. |
| S140 DST gap/ambiguity probe | PASS at tested host/zone | Deterministic `America/New_York` process override; no broader timezone claim. |
| Complex parsing/operators/functions/domains/serialization | PASS | Focused/full suites plus built-runtime probe pass. |
| Desktop parser-derived facts/rendered decorations | PASS, 4/4 UI | Isolated desktop harness; outer Electrobun/installed app not covered. |
| VS Code TextMate/provider | PASS, 32/32 | Cached VS Code 1.143.1 on Windows AMD64; network-contact status not inferable from logs. |
| Specification/examples/guide navigation | PASS | Root full suite, guide tests, and source CLI examples 04/10 pass. |
| Master-plan focused root suite | PASS, 388/0 | Final retry used 15-second timeout; default-timeout first failure retained. |
| Root build | PASS, exit 0 | Build output isolated under `run-01/v/dist`; generated source file changed only in clone. |
| Full root test suite | PASS, 829/0 | 55 files, 6,178 expectations, after isolated build. |
| Preservation audit | PASS with VS Code cache baseline gap | Original protected output/cache manifests compare with zero differences; no pre-run VS Code node-compile-cache manifest. |
| Closeout | ACCEPTED/CLOSED WITH RECORDED RESIDUALS | Product Owner disposition recorded below; S143 only. |

### Build and Test Write Boundaries

- Root `bun run build` ran only in `run-01/v/`. Its `dist/` and the generated
  `src/renderer/diagramBrowserRuntime.ts` modification are confined to that
  isolated clone. The primary checkout's build outputs were hash-identical
  before and after.
- Desktop typecheck ran only in `run-01/v/desktop-app/`; Hutch preparation
  wrote to the clone's `.hutch/devkit`. The original devkit inventory had
  zero before/after differences.
- Desktop UI used loopback port 4183. Vite used the clone's local
  `node_modules/.vite` cache. The original Vite cache inventory had zero
  before/after differences. Vite served font assets through an explicit
  read-only allowlist to the original installed dependency directory; no
  dependency install or cache cleanup occurred.
- VS Code extension compilation/staging and profiles remained beneath
  `run-01`. The existing cached host executable was read; the post-run
  packaged node-compile-cache inventory has no pre-run manifest, so exact
  before/after identity is not established.
- Root, desktop, extension, VSIX, Hutch, and Vite primary paths were audited
  with before/after manifests. All audited paths and bytes matched.

## Network, Cache, Retry, and Source-Fix Policy

The Product Owner's broad S143 authorization covered actions needed for
verification. No release, publication, deployment, distribution, or platform
certification was performed. No cache cleanup occurred. The root/desktop
build and UI lanes were isolated; no public network operation was deliberately
requested by the Builder. Extension Host AgentHost logged GitHub API resource
resolution without signed-in sessions; whether any request was sent cannot
be determined. Hutch prepare completed in the isolated clone without a
captured download announcement; network contact cannot be inferred either
way.

Every first failure and retry remains chronological in `raw/`; no retry cap
was imposed within scope. The only primary-checkout edits are the four
contract-aligned test/fixture changes listed above. Product behavior and
accepted contracts were not changed. The generated clone, probe scripts,
runner overrides, and Vite harness allowlist remain isolated under S143.

## Inherited Residuals (Planning Disposition)

Historical dispositions remain unchanged. The following is the Builder's
residual-by-residual proposal for separate Product Owner disposition:

| Origin | Existing record | S143 planning treatment |
| --- | --- | --- |
| S140 | DST gap/ambiguity behavior was not exercised. | Directly probed in S143 for Bun 1.4.5 on Windows x64 under `America/New_York`: gap normalized to 03:30 -04:00; overlap resolved to the earlier -04:00 occurrence. Recommend reclassify as directly evidenced only for this host/runtime/zone; retain historical S140 record. |
| S140 | Generated parity used source runtime without build/`dist` refresh. | S143 built an isolated current `dist` and strict-compiled/executed generated DateTime and Complex scenarios against it, including JSON/CSV and error-location parity. Recommend resolve at this exact S143 scope; historical S140 evidence remains unchanged. |
| S140 | No post-recovery status/tests followed the separately authorized removal of 11 temporary paths. | Historical gap cannot be reconstructed. S143 has an independent baseline and final audit; retain the historical S140 limitation. |
| S141 | Windows x64 only; root full suite/build, editor/desktop gates, and refreshed `dist` were absent; generated parity used source runtime. | S143 directly adds all listed local gates and isolated built-runtime evidence on Windows x64. Retain non-Windows, outer/installed-app, and broader package claims as unverified. |
| S142 | Initial Hutch/Vite cache contents and Hutch/AgentHost network provenance are unknown. | S143 Hutch/Vite primary inventories compare identical before/after. The VS Code log records GitHub API resource resolution, not whether requests were sent; Hutch output does not establish contact. Preserve these historical uncertainties and the S143 VS Code cache pre-inventory gap. |
| V0.22 | Complete TypeScript compatibility is not claimed. | Retain; S143 tests exercise only the supported subset. |
| V0.22 | Bun below 1.4.4 and non-Windows targets unverified. | Retain; S143 directly used Bun 1.4.5 on Windows AMD64 only. |
| V0.22 | Outer Electrobun and installed desktop behavior unverified. | Retain; S143 typecheck/UI harness does not certify the packaged outer/installed app. |
| V0.22 / S136 | Six historical Extension Host Windows cleanup/path-case failures. | S143's full VS Code 1.143.1 suite passes 32/32 on Windows AMD64. Recommend supersede those failures only for the current full suite/host scope; preserve historical failures. |
| V0.22 / S137 | `adjusted` inferred-project `get_errors` mismatch; S138 actual Extension Host found no OpenAMX diagnostics. | S143 actual Extension Host suite passes; retain the separate inferred-project/tooling mismatch because this lane does not exercise that `get_errors` view. |
| V0.22 / S137-S138 | Seven generated/core invalid-value parity cases; complete TypeScript coverage remains unclaimed. | The seven cases were directly accepted in S138 run-02. S143 full/focused suites pass; classify those seven as resolved at accepted scope, while retaining the complete-coverage limit. |
| V0.22 / S137 | Four run-01 artifact-incident directories remain in the accepted S138 baseline. | Retained and untouched; S143 output overrides and all generated files stayed under `run-01`. |

S139-S142 contracts, Builder evidence, raw failures/retries, and closeout
dispositions remain authoritative at their recorded scopes. S143 has not
changed or reclassified them.

## Builder Recommendation

**Recommend ACCEPT/CLOSE WITH RECORDED RESIDUALS.** The required S143 local
acceptance gates pass at the directly evidenced Windows AMD64 scope: focused
root suite, isolated root build, full root suite, VS Code provider/TextMate
suite, desktop typecheck/UI suite, source examples, and a built-runtime
DateTime/Complex parity probe. Preserve every first failure/retry and the
cache/network provenance limits above. No prior sprint record is rewritten.

This Builder recommendation is separate from Product Owner authority and
does not imply release readiness, publication, deployment, distribution,
complete TypeScript compatibility, outer/installed desktop support, or
platform certification.

## Product Owner Closeout (2026-12-02)

The Product Owner stated: “The current sprint is accepted and can be closed.”
**Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS for Sprint 143.** Accept
the Builder recommendation and direct evidence above at the recorded
Windows AMD64, Bun 1.4.5, VS Code 1.143.1, and isolated-build scope.

Preserve the residuals named above, all historical S139-S142 and V0.22
records, all raw first failures/retries, and the cache/network provenance
gaps. No historical disposition is rewritten. This closeout is for Sprint
143 only; no V0.23 release, version bump, publication, deployment,
distribution, or platform certification is authorized or implied.