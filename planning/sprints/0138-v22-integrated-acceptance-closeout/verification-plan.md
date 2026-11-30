# Sprint 138 Verification Plan

## Status and Authorization

Architect-prepared candidate. S133-S137 are ACCEPTED/CLOSED WITH RECORDED
RESIDUALS. This packet does not authorize implementation, packaging,
verification, or closeout disposition. Obtain separate exact Product Owner
authorization for baseline, worktree, commands, package targets, hosts,
artifact roots, source-fix policy, preservation, retry/stop policy, and
disposition process.

## Baseline and Preservation

- Record commit/branch, initial `git status --short --untracked-files=all`,
  root/desktop/extension dependency state, Bun/Hutch/Electrobun/TypeScript/
  Node/VS Code versions, and authorized hosts/architectures.
- Preserve S133-S137 accepted evidence and every raw failure/retry. Do not
  edit prior sprint records to make later outcomes appear historically clean.
- Create a unique root at
  `planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/`
  or another authorized isolated root.
- Set `OPENAMX_S123_ARTIFACT_ROOT` to a child of that root for each command
  that runs transpiler tests. Verify no S123/S127 artifact paths changed
  before and after the test matrix.
- Preserve all unrelated dirty files and existing package outputs. Do not
  overwrite `desktop-app/dist`, existing VSIX files, release bundles, S133-S137
  artifacts, or generated examples.
- No public network, marketplace, release, publication, or distribution
  operation is authorized. Use local fixtures only.

## Focused Command Matrix

Run only after authorization; execute from the specified CWD and preserve
each raw command/output separately.

From repository root, candidate focused suites:

```powershell
bun test tests/parser.test.ts tests/typescriptBlocks.test.ts tests/modules.test.ts
bun test tests/outputCli.test.ts tests/pdfCli.test.ts tests/docxCli.test.ts tests/reportIdentityCli.test.ts
$env:OPENAMX_S123_ARTIFACT_ROOT = "planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/transpiler-tests"
bun test tests/transpiler.test.ts tests/transpilerGolden.test.ts tests/transpilerGraph.test.ts
bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json
git diff --check
git status --short --untracked-files=all
```

Run the transpiler suite in a process with the isolated environment variable
set. Do not allow the override to fall back to S123 or S127 locations.

From `desktop-app/`, run the approved focused worker/job tests and desktop
typecheck. Build the actual worker only to a unique S138 artifact location.
Build/run the outer Electrobun application only with separate authorization
and an isolated output plan that does not overwrite existing package state.

From `vscode-extension/`, run focused Extension Development Host checks for
example 17 and static-only behavior, plus configured extension test compile.
Use S136's isolated staging approach for a focused test host and VSIX
inspection. If the full host suite is run, preserve the known six Windows
cleanup/path-case failures as separate raw results; do not hide them behind a
focused pass.

## Integrated Scenario Execution

Use `integrated-matrix.md` and the S137 example/parity fixtures. At minimum:

1. Re-run exact fence, AST location, source-order analysis, supported mapping,
   collision, mutability, and unsupported-syntax checks.
2. Verify a later static diagnostic prevents an earlier side-effect sentinel
   from running through core, CLI, and desktop worker evaluation.
3. Verify source-ordered valid value flow and permitted assignments through
   core, CLI run/render/report/data paths, and desktop worker jobs.
4. Verify runtime exception/validation errors stop later blocks, preserve
   original source coordinates, and do not claim rollback of earlier effects.
5. Exercise invalid/cast TS values against core and generated executions for
   the ratified runtime validator cases. Record expected rejection and
   observed error separately for each side; any mismatch remains a finding.
6. Strict-compile generated mixed graphs and example 17 under TypeScript
   5.9.3, ES2022, ESNext, strict and bundler resolution. Execute generated
   modules only in a separate explicit harness and compare to core results.
7. Prove graph preparation/transpilation leaves source-side-effect sentinels
   unchanged. A subsequent explicit execution may change the sentinel.
8. Open example 17 in the actual Extension Development Host. Record all
   OpenAMX diagnostics and determine whether `adjusted` is genuinely reported
   unknown. Do not rely on VS Code inferred-project `get_errors` output alone.
9. Verify multi-file diagnostic grouping/refresh, no extension-side
   evaluation, nonmatching fence inertness, and VSIX compiler inclusion.
10. Check V0.20 historical spec/example and no-TS generated goldens remain
    unchanged; verify V0.22 spec/example match observed accepted behavior.

## Toolchain and Package Evidence

- Record root Bun 1.4.5, Hutch-managed Bun 1.4.4, TypeScript 5.9.3, VS Code
  Extension Host/Node versions, and Hutch/Electrobun versions if used.
- Verify root CLI TypeScript production resolution in an isolated compiled
  CLI output; do not write to root `dist` unless explicitly authorized.
- Verify the actual generated desktop worker artifact contains/resolves the
  compiler and runs local mixed fixtures. Distinguish this from the outer
  Electrobun package and from an installed application.
- Inspect the isolated VSIX bundle for TypeScript compiler presence and
  verify the extension host loads the packaged entry.
- Root `engines.bun` is `>=1.4.4`, matching the oldest directly tested Bun
  version. Earlier versions and other OS/architectures remain unverified; do
  not claim their support.
- Record any outer app/non-Windows package lane as `NOT AUTHORIZED`,
  `BLOCKED/UNAVAILABLE`, or `NOT RUN` unless directly built and exercised.

## Stop Rules

- Stop if any S134/S135 contract is bypassed, TS executes in the extension,
  generated graph preparation executes source, or a later static error allows
  earlier execution.
- Stop if invalid/cast-value parity differs; preserve evidence and request a
  Product Owner decision or separate corrective scope. Do not silently change
  S134/S135 semantics during closeout.
- Stop if the S137 `adjusted` diagnostic is a real Extension Host false
  positive; record it as an acceptance blocker unless a narrow corrective
  amendment is authorized.
- Stop if a command writes to S123/S127, existing accepted bundles, release
  outputs, or unrelated worktree files. Preserve and report the incident; do
  not clean or restore without explicit authorization.
- Preserve initial failures and every authorized retry; no retry cap. Do not
  report unrun checks as passes or infer platform certification.
