# Sprint 153 Pre-Run Environment

## Repository

- Initial branch: `feat/create-v0.27`
- Initial commit: `10880140614d09ae7f924759909151c851600723`
- Initial `git status --short --branch`: `## feat/create-v0.27` (clean)
- Before the first package command, the only tracked change is the authorized
  Builder phase update in `planning/STATUS.json`; the new S153 `evidence/`
  directory contains the pre-run inventory files.

## Host and Package State

- OS: Windows `10.0.26300.0`, AMD64
- Bun: `1.4.5`
- PATH Node: `v24.13.1` (not a qualifying Node runtime)
- Required existing Node executable:
  `planning/sprints/0148-v26-langium-ast-complete-document-facade/spike/.runtime/node-v22.23.2-win-x64/node.exe`
  exists and reports `v22.23.2`.
- npm: `11.8.0`
- VS Code CLI: `1.151.1`, x64
- `numpy-ts` is absent from root `node_modules`; the root, desktop, and VS
  Code package manifests do not list it.
- The S153 `spike/`, `evidence/`, and `artifacts/` directories did not exist
  when the inventory was taken.
- An existing Playwright browser cache is present at
  `C:\Users\gamez\AppData\Local\ms-playwright`, including Chromium
  `chromium-1248` and `chromium_headless_shell-1248`. No browser was installed
  or downloaded for this sprint.

## Output and Cache Inventory

The pre-run inventory was taken before querying the registry, installing the
candidate, building, executing probes, or running suites. The exact per-file
paths, byte counts, and modification timestamps are in
[`pre-run-inventory.csv`](pre-run-inventory.csv); root totals and existence
states are in [`pre-run-inventory-summary.csv`](pre-run-inventory-summary.csv).
The inventory includes the S153-owned roots, Bun/npm/Playwright caches, and
all known root, desktop, and VS Code output/test roots.

| Root | Files | Bytes |
| --- | ---: | ---: |
| Bun install cache | 72,652 | 1,682,688,544 |
| npm cache | 28,235 | 3,001,755,957 |
| Playwright browser cache | 606 | 752,832,602 |
| Root `dist` | 292 | 2,702,948 |
| Root transpiler-test cache | 2,749 | 5,888,377 |
| Desktop `.hutch` | 267 | 2,967,194 |
| Desktop `build` | 99 | 304,951,431 |
| Desktop `dist` | 76 | 44,065,733 |
| Desktop `artifacts` | 4 | 120,153,605 |
| Desktop `test-results` | 1 | 45 |
| VS Code `out` | 47 | 12,729,400 |
| VS Code `dist` | 2 | 13,006,270 |
| VS Code `.vscode-test` | 4,739 | 1,478,902,104 |

No cleanup or restoration was performed. Any additional output or cache root
identified during the authorized work will be recorded before a command that
may change it is run.
