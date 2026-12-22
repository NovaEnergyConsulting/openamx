# Sprint 0158 Requirements: V0.27 Integrated Acceptance and Closeout

## Document Status

Architect-prepared evidence and closeout packet for V0.27. Sprint 157
implementation and Builder closeout are recorded with residuals, but no
separate Product Owner acceptance or release is claimed. Sprint 158 is an
acceptance-evidence sprint: it does not authorize product-code changes,
runner repair, publication, or release.

## Objective

Produce an auditable integrated PASS/FAIL/BLOCKED/NOT RUN matrix for the
delivered V0.27 native API, transpiler, documentation, example, and editor
surfaces. Compare current results with the accepted S152 baseline and S157
closeout without merging distinct runs or evidence classes. Submit a
closeout recommendation for separate Product Owner disposition.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md),
  Sprint 158, defines the integrated verification scope and prohibits release
  or broader platform claims.
- [S152 closeout evidence](../0152-v26-integrated-parity-closeout/builder-evidence.md)
  provides the accepted cross-surface baseline, including original and
  follow-up results.
- [S153 qualification evidence](../0153-v27-numpy-ts-qualification/builder-evidence.md)
  establishes the exact `numpy-ts@1.8.0` pin and prior direct runtime rows.
- [S155 runtime evidence](../0155-v27-numerical-runtime-measurement-adapter/builder-evidence.md)
  defines the accepted runtime and Measurement behavior. The separately
  assigned `an.allclose` omitted-tolerance defect remains conditional on
  separate authorization and completion evidence.
- [S156 editor evidence](../0156-v27-editor-desktop-vscode-integration/builder-evidence.md)
  records editor integration and its VS Code EBUSY and desktop UI-startup
  residuals.
- [S157 closeout evidence](../0157-v27-transpiler-parity-docs-examples/builder-evidence.md),
  [planning state](../../state.md), [decisions](../../decisions.md),
  [questions](../../questions.md), and the
  [Architect briefing](../../ARCHITECT_BRIEFING.md) are the current sources
  for S157 results, residuals, and the no-new-CLI-artifact disposition.

## In Scope

- Record branch, commit, worktree, Windows/runtime/tool versions, and fresh
  pre-run inventories before write-capable builds or test commands.
- Run the existing language generation, catalog consistency, build,
  focused-test, and full-root-test commands from the handoff. Verify the
  native API inventory, interpreter/transpiler parity, Measurements and
  units, dtype and result-shape behavior, list copy/mutation semantics,
  deterministic seeded randomness, serialization, diagnostics/source
  locations, and documented example outcomes.
- Run desktop typecheck, tests, worker tests, browser UI tests, and web build;
  run VS Code compilation and host tests. Classify each result by its actual
  evidence surface.
- Directly exercise supported current runtime surfaces where the existing
  scripts and approved artifacts permit: Bun and Node 22.23.2 native smoke,
  the current VS Code Node 22 server bundle, the desktop Bun worker, and the
  desktop browser/UI path. The prior S153 browser-package qualification is
  historical package evidence, not a substitute for S158's current desktop
  browser result.
- Verify current help/document links and the protected diagram output. Keep
  automated service, worker, Extension Host, browser UI, and any manual
  observations as separate evidence classes.
- Submit a Builder closeout recommendation with a complete status matrix,
  residual owners, and no release or platform-readiness claim.

## Out of Scope

- Any source, test, application, generated-code, package manifest, lockfile,
  catalog, or configuration changes. If a command changes generated source
  or an unexpected tracked file, stop and report; do not silently retain or
  revert it.
- Fixing or reclassifying the S155 `an.allclose` defect. Verify it only if a
  separately authorized and completed S155 correction is present with
  evidence; otherwise retain it as attention and do not claim the affected
  call form passed.
- Investigating, retrying, or repairing the S156/S157 EBUSY and desktop
  Playwright startup failures. The Lead Developer explicitly chose to
  preserve the S157 EBUSY result without diagnosis in S158.
- Rebuilding or modifying S153 probe bundles, rewriting earlier sprint
  evidence, or cleaning/restoring any cache, temp, bundle, or output.
- Re-running the S157 CLI file-output command, choosing a new output path,
  or overwriting the pre-existing target. No fresh CLI artifact is required.
- New features, visual redesign, direct manual UI acceptance, release,
  publication, deployment, distribution, certification, or broader platform
  support claims.

## Baselines and Residuals

Keep these as distinct historical results; do not compare totals as if every
run used the same test set:

- S152 root `bun test`: original 834 passed / 9 failed, followed by a
  separately authorized 844/0 follow-up. S157's full root suite was 875/0
  with 6,954 expectations.
- S152 desktop tests first exposed an inherited `AMX3002`, then a later
  follow-up passed 9/0. S157 desktop tests passed 9/0.
- S152's desktop `test:ui` failed before Playwright started. S156 recorded
  the same Windows webServer startup failure; S157 did not run the UI suite.
- S152 VS Code host result was 31/1 at EBUSY. S156's distinct final result
  was 32/1 at EBUSY; S157's single run was 31/2 at EBUSY. Do not retry to
  force a green result or merge these outcomes.
- S157 CLI transpilation returned AMX6001 because its configured target
  already existed. The file was not overwritten. Per Lead Developer
  disposition, no fresh destination or artifact is required.
- The S155 `an.allclose` omitted-tolerance limitation remains separately
  assigned. S156 visual/UI residuals and the accepted S155 diagram boundary
  remain unchanged.

## Constraints and Evidence Rules

- Obtain separate human authorization for the exact command set, host/runtime
  probes, and output/cache/temp roots before execution. This packet is not
  command authorization.
- Do not access the network, install dependencies, download or substitute a
  runtime, or change package versions. The accepted package pin remains
  `numpy-ts@1.8.0`.
- Record pre/post inventories for root `dist` and relevant cache roots;
  desktop `build`, `.hutch`, `dist`, `artifacts`, `test-results`, and Vite
  cache; VS Code `out`, `dist`, and `.vscode-test`; the S153 qualification
  artifacts if directly used; and resolved OS temp roots.
- The generated diagram runtime must remain the accepted S155 output:
  83,556 bytes, Git blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`,
  11 bundle inputs, and no `numpy-ts`. Stop and report if a build changes it;
  do not restore it manually.
- Use PASS/FAIL/BLOCKED/NOT RUN for every planned matrix row with exact
  command, CWD, runtime/version, raw result, evidence location, and residual
  owner. A build is not proof of runtime execution; protocol/service tests
  are not visual UI acceptance.
- Preserve first failures and do not retry solely to force green. Run
  `desktop-app`'s `test:ui` once as specified; if it fails before startup,
  classify the browser/UI row BLOCKED and do not repair its runner.
- Do not infer Product Owner acceptance from the Builder's recommendation.

## Deliverables

- `builder-evidence.md` with exact commands/CWDs, runtime versions, test
  arithmetic, pre/post inventories, direct runtime outcomes, changed-file
  list, all matrix rows, first failures, residual owners, and a closeout
  recommendation.
- S158-specific entries in planning state/decisions/questions, preserving
  S152-S157 history and the explicit EBUSY/no-new-CLI-artifact dispositions.
- No source changes, release artifact, or Product Owner disposition claim.
