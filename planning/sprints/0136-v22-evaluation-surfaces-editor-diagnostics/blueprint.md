# Sprint 136 Blueprint: V0.22 Evaluation Surfaces and Editor Diagnostics

## Approach

1. Confirm S135's ACCEPTED/CLOSED WITH RECORDED RESIDUALS disposition and
   obtain exact S136 authorization. Record baseline, branch/worktree, dirty
   state, surface matrix, changed-file allowlist, and evidence roots.
2. Use `surface-contract.md` as the parity contract. Do not change the S134
   static map or S135 runtime bridge. Preserve the S135 Windows x64-only and
   outer-app-package residuals accurately.
3. Inventory the actual run paths. Core and root CLI use `loadEntryModule`;
   desktop jobs use `jobWorker` and `loadEntryModule`; VS Code uses
   `analyzeEditorDocument`/`analyzeEditorModules` and must remain static-only.
   Test the paths before adding abstractions.
4. Add reusable local AMX fixtures containing prior AMX values, one or more
   TS blocks, supported outputs/mutation, a later AMX consumer, and failure
   cases. Use the same source/error locations across core, CLI, desktop, and
   extension checks.
5. Add CLI integration coverage for run and report/render entry points, and
   assert output or identical diagnostics. Ensure static errors in later
   nodes prevent earlier AMX side effects and runtime errors stop later nodes.
6. Exercise desktop worker/job operations for run, preview, HTML, and report
   paths through the actual packaged worker and, when authorized, the outer
   Electrobun application package. Distinguish direct worker artifacts from
   packaged-app results in evidence.
7. Update the extension diagnostic publisher to consume all entries in
   `AmxError.diagnostics`, group by file URI, and clear stale multi-file
   results safely. Preserve the shared checker as the sole diagnostic engine.
8. Add Extension Development Host tests for TS compiler/output-contract
   diagnostics, exact positions, ordinary-fence inertness, diagnostic refresh
   and dependency-file locations. Include a valid TS block with a top-level
   throw/side-effect expression and prove extension analysis does not execute
   it.
9. Build/package the extension in an isolated output location and inspect the
   VSIX for the bundled TypeScript compiler and expected Node-hosted entry.
   Do not rely solely on extension development dependencies.
10. Run focused root, desktop, and extension tests plus applicable typechecks.
    Record command, CWD, tool versions, raw failures/retries, package hashes,
    hosts exercised, and remaining residuals for S138.

## Evidence Matrix

| Surface | Primary check | Required limitation record |
| --- | --- | --- |
| Core/CLI | Same local fixture produces equivalent results/diagnostics | Not evidence of package or OS certification |
| Desktop job worker | Worker runs mixed fixture through shared loader | Keep distinct from outer Electrobun app exercise |
| Outer desktop app | Preview/render/run jobs in built app where available | Record host/architecture; otherwise retain residual |
| VS Code Extension Host | Multiple TS/AMX diagnostics and source mapping | Static analysis only; no execution |
| VSIX package | Packaged entry includes/resolves TS compiler | Local packaging only; no marketplace/distribution claim |

## Risks and Stop Conditions

- `AmxError.diagnostics` can span imported files. Diagnostic replacement must
  not erase messages owned by another open entry document.
- The extension package is bundled by esbuild while its local TypeScript
  package is currently a dev dependency. Confirm the compiler is actually in
  the VSIX; change dependency/package behavior only if inspection proves it
  necessary and approval covers the change.
- Desktop worker pass evidence is not outer application package evidence.
  Do not overwrite existing `desktop-app/dist`, release bundles, or accepted
  artifacts without explicit authorization and a safe isolated output path.
- Stop if parity requires changing accepted type/runtime semantics, executing
  TypeScript inside the extension, or broad renderer/desktop architecture
  changes outside the allowlist.
- Stop on external network access, user-data risk, release mutation, or any
  need to claim an untested OS/architecture.
