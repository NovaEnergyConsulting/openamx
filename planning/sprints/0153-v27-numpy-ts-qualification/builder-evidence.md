# Sprint 153 Builder Evidence — numpy-ts Qualification

**Status:** Builder closeout complete; Product Owner disposition is pending.
**Recommendation:** **GO for `numpy-ts@1.8.0` as the V0.27 candidate**, subject
to a separate Product Owner decision before any production dependency
adoption. This sprint made no production source, manifest, lockfile, generated
bundle, or test-file changes.

## Authority and Starting State

- The Product Owner explicitly authorized the full Sprint 153 protocol and
  stated: “Use protocol exactly as described.” This covered registry access,
  isolated spike installation, direct host probes, the named baseline
  commands, and the inventoried output/cache roots. It did not authorize
  production integration, release, publication, deployment, distribution, or
  certification.
- Starting branch: `feat/create-v0.27`; starting commit:
  `10880140614d09ae7f924759909151c851600723`; initial worktree clean.
- Host: Windows AMD64 `10.0.26300.0`; Bun `1.4.5`; PATH Node `v24.13.1`;
  npm `11.8.0`; VS Code CLI `1.151.1` x64. The existing required runtime at
  `planning/sprints/0148-v26-langium-ast-complete-document-facade/spike/.runtime/node-v22.23.2-win-x64/node.exe`
  exists and reports `v22.23.2`. The pre-existing Playwright Chromium
  `chromium-1248` was present; no Node or browser was downloaded or installed.
- The initial root `node_modules` did not contain `numpy-ts`, and none of the
  root, desktop, or VS Code manifests listed it.
- The repository `.gitignore` intentionally ignores directories named
  `spike/` as local-only prototypes. The reproduction source, isolated
  manifest, and lockfile remain in the S153 ignored `spike/` directory; the
  durable inventory, contract, package hashes, transcripts, and host evidence
  are in non-ignored S153 files. No ignore rule was changed and no files were
  force-staged.
- The full environment and pre-run inventories are in
  [`pre-run-environment.md`](./evidence/pre-run-environment.md),
  [`pre-run-inventory.csv`](./evidence/pre-run-inventory.csv), and
  [`pre-run-inventory-summary.csv`](./evidence/pre-run-inventory-summary.csv).
  They include the Bun/npm/Playwright caches, S153 spike/evidence/artifacts
  roots, and the root/desktop/VS Code build and test outputs.

## Package Provenance and Inventory

- Exact registry command from repository root:
  `npm view numpy-ts@latest version license engines exports repository dist.integrity dist.unpackedSize deprecated --json`
  — exit 0; latest stable was `1.8.0`, MIT, Node `>=22`, repository
  `https://github.com/dupontcyborg/numpy-ts`, exports `.`, `./node`, and
  `./core`.
- Exact pinned metadata command from repository root:
  `npm view numpy-ts@1.8.0 version time.1.8.0 license engines dependencies optionalDependencies peerDependencies exports dist --json`
  — exit 0. No production `dependencies` field was declared. Registry
  integrity is
  `sha512-ZhVAy86NHvUoxYS2Kbl2tOODXTXLafyuZG5TpvgGiv8H67ObS8v78RlQHqG5DBpv3tEWUhcd8kTgqBLnFXKjig==`;
  shasum is `1f1cb5e0e8ccdfa5024e83d876150b27c1025d73`.
- Exact package size command from `spike/`:
  `npm pack numpy-ts@1.8.0 --dry-run --json` — exit 0; 700 files,
  1,597,656 packed bytes, 6,790,222 unpacked bytes. The local unpacked
  inventory matched the registry size exactly. SHA-256 for each published
  file is in [`numpy-ts-package-files.csv`](./evidence/numpy-ts-package-files.csv).
- The pinned lockfile is only under `spike/`. Final
  `bun install --frozen-lockfile` checked 23 installs across 74 packages with
  no changes; `@types/node`, Bun typings, esbuild, TypeScript, Vite, and
  Playwright are isolated probe tooling, not production dependencies.
- [`api-inventory.csv`](./api-inventory.csv) has **2,047 rows** across `.`,
  `./node`, and `./core`: **1,203 PROPOSE**, **844 EXCLUDE**, zero
  CONDITIONAL. There are 406 distinct proposed AMX mappings, including eight
  method-only `an.ndarray` wrappers. The generator cross-checks declaration
  callables against runtime exports, namespaces, class statics/prototypes,
  symbol methods, and seeded-Generator return methods; it found no missing or
  undeclared callable. Enumeration/classification rules are in
  [`api-inventory-notes.md`](./api-inventory-notes.md).
- The product-facing operation, shape, dtype, Measurement, random, mutation,
  aliasing, error, and serialization matrix is in
  [`numerical-contract.md`](./numerical-contract.md). Non-finite values,
  BigInt-backed dtypes/results, unsupported Measurement operations, global
  randomness, I/O, async, callbacks, backend objects, and unqualified
  mutators are explicit errors or exclusions.

## Direct Host and Bundle Matrix

All rows below directly executed a package probe; a successful build alone is
not counted as a pass. Bundle sizes report raw bytes and gzip bytes; hashes are
SHA-256.

| Required row | Exact command / CWD | Runtime, import, and WASM evidence | Duplicate package check and bundle evidence | Result |
| --- | --- | --- | --- | --- |
| Root Bun | `bun run probe:bun` from `spike/` | Bun `1.4.5`; ESM import of `numpy-ts@1.8.0`; inverse, list round-trip, Measurement mean, explicit Generator, method-only slice, and transpiler builtin boundary passed. `wasmFreeBytes`: `251658240` before, `251657672` after. | Direct package import; no bundle. | PASS |
| Direct Node 22.23.2 | `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version` then `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs` from repository root | Exact existing Node `v22.23.2`; CommonJS bundle initialized WASM and returned the expected inverse and seeded sample. `wasmFreeBytes`: `251658240` → `251658120`. | Bundle contained one `numpy-ts` root and 340 package inputs. `2,927,065` raw / `620,225` gzip bytes; SHA-256 `d4172c40eb7c5aa3e66cde78b9c4b34f2a8779bbac77cc0fc50b2f60087d4ad0`. | PASS |
| VS Code-style Node 22 server bundle | `bun run bundle:vscode-node22` from `spike/`; directly executed by the exact Node 22.23.2 command above | esbuild settings match the extension: bundled CommonJS, `platform=node`, `target=node22`; direct execution passed, not inferred from compilation. | One package root; the same size, hash, and 340 inputs as the direct Node row. | PASS |
| Desktop Bun worker | `bun run bundle:desktop-worker` from `spike/`; `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js` from repository root | Bun `1.4.5`; target `bun`, ESM worker-style bundle; direct execution initialized WASM and returned the expected inverse and seeded sample. `wasmFreeBytes`: `251658240` → `251658120`. | One package root and 271 package inputs. `2,806,874` raw / `603,310` gzip bytes; SHA-256 `1e6bdb32f00b10aff768697d1a97b35619561b0219f3d12dd4cd01b391bbcf03`. | PASS |
| Browser/Vite | `bun run bundle:browser` then `bun run probe:browser` from `spike/` | Vite `6.4.3`; actual cached Chromium `156.0.8078.4` executed the browser entry. Inverse, seeded random, and WASM checks passed; no page errors. `wasmFreeBytes`: `251658240` → `251658120`. | Module graph reports one package root and one browser package module. Main JS: `2,753,356` raw / `581,386` gzip bytes, SHA-256 `01b0ac4a0af7285bcf0a17332c0ef3f531cbfeb43bfa3ea3ef46a9752400a774`. Browser external stub: 81 / 80 bytes, SHA-256 `2250e568dffafb83650aac263f3dae34ef7b28acf07fb3ac030a41ed943da31b`. | PASS |

Final raw host transcripts are `probe-bun-verified.txt`,
`probe-node22-verified.txt`, `probe-desktop-worker-verified.txt`, and
`probe-browser-verified.txt`; build reports, module graphs, and generated
bundles are under the ignored S153 `artifacts/` directory.

### Representative Operations

- `linalg.inv([[4,7],[2,6]])` returned shape `[2,2]` and
  `[[0.6000000000000001,-0.7000000000000001],[-0.2,0.4]]`; values were checked
  against the expected inverse with absolute tolerance `<1e-12`.
- Nested `[[1,2],[3,4]]` round-tripped with shape `[2,2]` and `float64`.
  Default inference observed integer `[1]` as `float64`, Boolean `[true]` as
  `bool`, and Complex as `complex128`. `bool` `tolist()`/`.item()` returned
  numeric `1`, while `all()` returned Boolean `true`; the adapter rule to
  restore Boolean array leaves from dtype/catalog metadata is explicit in the
  contract.
- Two `default_rng(2027)` instances produced the same four-value sequence;
  interleaved separate generators independently produced matching first and
  second draws.
- The Measurement prototype normalized `1000 m` and `1 km` to physical
  `[1000,1000]`, used the existing AMX Measurement helpers and `numpy.mean`,
  then returned `1000 m` in the first display unit.
- `NDArray.slice('1:')` returned `[20,30]`; there is no standalone root/core
  `slice` export, so only the explicit `an.ndarray.slice(list, ...)` wrapper is
  proposed.
- The transpiler probe compiled `export let answer: Number = sqrt(9)` and
  executed it through the existing `__amxBuiltin` runtime boundary, returning
  `3`. It did not add or test `an` syntax.

## Existing Baselines

| Exact command | CWD | Result | Transcript |
| --- | --- | --- | --- |
| `bun test` | Repository root | PASS, 845 tests / 57 files; 845 passed, 0 failed, 6,254 assertions. | [`baseline-root-bun-test.txt`](./evidence/baseline-root-bun-test.txt) |
| `bun run build` | Repository root | PASS, exit 0. | [`baseline-root-build.txt`](./evidence/baseline-root-build.txt) |
| `bun run typecheck` | `desktop-app/` | PASS, exit 0. | [`baseline-desktop-typecheck.txt`](./evidence/baseline-desktop-typecheck.txt) |
| `bun run test` | `desktop-app/` | PASS, 9 tests / 0 failures / 112 assertions; RPC and service contracts passed. | [`baseline-desktop-test.txt`](./evidence/baseline-desktop-test.txt) |
| `bun run test:ui` | `desktop-app/` | FAIL before tests start, exit 1: the configured Windows webServer command `'.'` is not recognized. | [`baseline-desktop-test-ui.txt`](./evidence/baseline-desktop-test-ui.txt) |
| `bun run build:web` | `desktop-app/` | PASS, exit 0; 1,321 modules bundled. | [`baseline-desktop-build-web.txt`](./evidence/baseline-desktop-build-web.txt) |
| `bun run compile` | `vscode-extension/` | PASS, exit 0. | [`baseline-vscode-compile.txt`](./evidence/baseline-vscode-compile.txt) |
| `bun run compile-tests` | `vscode-extension/` | PASS, exit 0. | [`baseline-vscode-compile-tests.txt`](./evidence/baseline-vscode-compile-tests.txt) |
| `bun run bundle-tests` | `vscode-extension/` | PASS, exit 0; existing `vscode-oniguruma/release/onig.wasm` `require.resolve` warning. | [`baseline-vscode-bundle-tests.txt`](./evidence/baseline-vscode-bundle-tests.txt) |
| `bun run test` | `vscode-extension/` | FAIL, 31 passing / 1 failing at the inherited Windows `EBUSY` temp-workspace `rmdir`; Extension Development Host exited 0. | [`baseline-vscode-test.txt`](./evidence/baseline-vscode-test.txt) |
| `bun run typecheck` | `spike/` | PASS, `tsc --noEmit -p tsconfig.json`. | [`typecheck-closeout.txt`](./evidence/typecheck-closeout.txt) |
| `bun run inventory` | `spike/` | PASS, 2,047 rows; 1,203 proposed / 844 excluded; no missing or undeclared runtime callables. | [`inventory-runtime-audit-final.txt`](./evidence/inventory-runtime-audit-final.txt) |
| `bun run contract` | `spike/` | PASS, 2,047 rows and 406 unique proposed mappings. | [`contract-closeout.txt`](./evidence/contract-closeout.txt) |
| `git diff --check` | Repository root | PASS, exit 0, no output after final closeout edits. | Final command run in this session. |

Preserve S152's separate history: initial root 834/9, later authorized root
844/0; initial desktop `AMX3002` and Windows UI-runner startup failure, later
desktop 9/0 plus RPC pass; VS Code 31/1 EBUSY; S151's distinct 32/0; and the
S152 direct Node 22.23.2 handshake PASS. S152 Builder-observed visual rows
remain NOT RUN/BLOCKED, separate from the Product Owner's report. No S153
`test:ui` result or visual VS Code/Electrobun acceptance is claimed.

## First Failures and Retries

- The first isolated `bun install` transcript recorded Bun adding single-letter
  dependencies after a PowerShell `$args` splat invoked Bun's add path. I
  removed only those accidental entries from the S153 spike manifest, reran
  plain `bun install` and `bun install --frozen-lockfile`, and verified the
  lock. Later isolated type-tool additions were also installed and frozen.
  No production manifest or lockfile changed. Raw records are
  `bun-install.txt`, `bun-install-frozen.txt`,
  `bun-install-repair-01.txt`, `bun-install-frozen-repair-01.txt`,
  `bun-install-typecheck.txt`, and `bun-install-typecheck-02.txt` with their
  frozen counterparts.
- The first Bun inverse assertion used exact floating-point equality and
  failed on the package's `0.6000000000000001` / `-0.7000000000000001`
  outputs. The single focused repair uses an absolute tolerance of `1e-12`;
  the final probe passes.
- The first Node bundle build completed but the module-root checker did not
  recognize relative `node_modules/numpy-ts/...` metafile paths. I preserved
  that failure, corrected path normalization, rebuilt, found one package root,
  and directly executed the bundle on Node 22.23.2.
- The first browser build externalized the spike's own `node:assert/strict`
  import. The smoke helper was changed to use platform-neutral assertions.
  Final Vite builds still report the package browser entry's `node:fs` and
  `node:fs/promises` imports as externalized; the actual Chromium probe passes
  for the proposed in-memory operations. File I/O is excluded.
- The first browser report had an incorrectly joined module-root path and
  contained a stale earlier JS asset from `emptyOutDir: false`. Root joining
  was corrected, final browser artifacts were isolated under
  `artifacts/browser-final/`, and the final module graph/runtime probe passes.
- The first `bun run contract` check did not normalize a line break in a
  required phrase. The validator now normalizes whitespace; the final contract
  validation passes.
- The first `bun run typecheck` failed on Bun-only `import.meta.dir`, missing
  spike-local Node/Bun typings, TypeScript `.ts` import settings, and a
  readonly signature type. The spike now uses `fileURLToPath`, pins
  `@types/node`/`@types/bun`, enables `allowImportingTsExtensions`, and handles
  readonly signatures; `typecheck-02.txt` and `typecheck-verified-final.txt`
  preserve the retry and pass.
- The runtime inventory cross-check first keyed an already-qualified package
  path twice; after that fix it exposed seven `ArrayStorage` methods missing
  from the core entry inventory. The final generator includes those backend
  methods as explicit exclusions and cross-checks class statics, ordinary and
  symbol-keyed prototypes, namespaces, and Generator return methods.
  `inventory-runtime-audit-01.txt`, `inventory-runtime-audit-02.txt`, and
  `inventory-runtime-audit-final.txt` preserve the failures and final pass.
- The initial inventory review also found inherited built-in array methods,
  void/unknown ndarray methods, callbacks, and raw backend classes. The final
  classifier excludes them; the final `bun run inventory` and
  `bun run contract` pass.
- The known desktop UI startup and VS Code EBUSY baseline failures were not
  retried or repaired; they are outside this isolated package qualification.

## Output/Cache Inventory and Evidence Gap

The final post-run inventory and summary are
[`post-run-inventory-closeout.csv`](./evidence/post-run-inventory-closeout.csv)
and
[`post-run-inventory-closeout-summary.csv`](./evidence/post-run-inventory-closeout-summary.csv).
The overall path/size/timestamp comparison is
[`post-run-inventory-closeout-delta-summary.json`](./evidence/post-run-inventory-closeout-delta-summary.json).
It records 4,362 added, 453 changed (size or timestamp), 109,287 unchanged,
and 29 missing paths against the pre-run inventory. “Changed” compares bytes
and timestamps, not content hashes. At enumeration, S153 `evidence/`
contained 80 files / 55,215,335 bytes; the snapshot omits the three closeout
inventory files it writes afterward. No output or cache was cleaned or
restored.

Per-root changes include S153 `spike/` 0 → 2,814 files / 79,954,529 bytes;
S153 `artifacts/` 0 → 148 files / 21,626,504 bytes; Bun cache +1,204 files /
38,160,438 bytes; npm cache +5 / 1,773,483 bytes; Playwright cache unchanged;
root test cache +81 / 170,858 bytes; root `dist` same file count / +1,585
bytes; VS Code `out` same file count / +1,543 bytes; and VS Code
`.vscode-test` +1 file / -35,443 bytes. Desktop `.hutch`, `build`, `dist`,
`artifacts`, and `test-results` retained their pre-run file counts and total
bytes. Exact per-file paths, lengths, and timestamps are in the CSV
inventories.

**Evidence limitation:** the pre-run inventory did not include either OS
temporary root used by VS Code tests (`C:\Users\gamez\AppData\Local\Temp` and
`D:\AppData\Local\Temp`), so their full before/after deltas cannot be
reconstructed. The final test transcript shows an `EBUSY` cleanup failure at
`C:\Users\gamez\AppData\Local\Temp\openamx-workspace-import-P67QHh`; the
post-run targeted observation records that the remaining directory is empty.
Other exact test workspace paths in the transcript were absent afterward.
Nothing was removed or restored. Future host-test handoffs should explicitly
inventory temp roots before running suites.

## Recommendation, Residual Owners, and Scope

**GO recommendation for `numpy-ts@1.8.0` as the V0.27 candidate.** All five
required hosts directly passed; package provenance and runtime/API surfaces
are recorded; proposed call families have an explicit shape/dtype/
Measurement/random/mutation/error contract; unsupported cases fail or are
excluded. This is a recommendation only. The Product Owner must separately
accept or reject it before Sprint 154 adds any production dependency.

- Product Owner: decide whether to accept the candidate recommendation and
  authorize a separate production-integration sprint.
- Architect: use the API inventory and numerical matrix as inputs to the next
  sprint; no unresolved S153 operation/Measurement contract question remains.
- VS Code test-harness owner: inherited EBUSY temp-workspace cleanup failure.
- Desktop test-runner owner: Windows Playwright webServer command startup
  failure. Neither baseline was changed here.
- Vite/package integration owner: review the browser-build `node:fs`
  externalization warnings while keeping path I/O excluded; the qualified
  browser numeric/Measurement/random smoke path passed.

No product source, parser, grammar, typechecker, runtime, editor, transpiler,
production dependency, package manifest/lockfile, or test file was changed.
No release, publication, deployment, distribution, certification, or broader
platform-support claim is made.
