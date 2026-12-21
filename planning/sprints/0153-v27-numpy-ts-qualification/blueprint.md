# Sprint 153 Blueprint: V0.27 numpy-ts Qualification and Numerical Contract

## Approach

### 1. Establish the authorized baseline

- Obtain separate, exact Product Owner authorization for registry access,
  isolated package installation, the host/bundle matrix, output/cache roots,
  retry policy, and any browser execution. Do not treat approval of this
  planning packet as execution approval.
- Record branch and commit, tracked/untracked state, OS/architecture,
  Bun/Node/VS Code versions, existing package state, and pre-run inventories
  for all output/cache roots the authorized work may touch.
- Read the accepted S152 evidence and maintain its historical outcomes
  exactly as stated in `requirements.md`. Do not re-open the closeout or use
  PO-reported visual checks as S153 direct evidence.

### 2. Verify and pin a candidate

- Query the registry for the latest stable `numpy-ts` release and record the
  exact version, publish metadata, license, declared engines, exports,
  repository, integrity, and package size. The V0.27 plan's `1.8.0` finding is
  a baseline to verify, not a pre-approved pin.
- Inspect the pinned package's actual published files and API sources in
  `spike/`; compare those with the official API reference and record the
  source/version for every inventory entry.
- Install only the exact selected version inside `spike/`. Keep its manifest
  and lockfile inside the Sprint 153 folder. Record dependency versions and
  any license/engine conflict. Do not alter root, desktop, or VS Code
  manifests/lockfiles.

### 3. Build the callable inventory

- Enumerate exported functions recursively by namespace, plus callable
  ndarray instance methods. Cross-check public docs and implementation so
  non-enumerable exports and methods are not silently missed.
- Record, at minimum: namespace/name, callable kind, exact signature and
  overloads, supported input categories, output category, sync/async status,
  I/O or external-state effects, random generator requirements, dtype
  behavior, Measurement dimensional rule, AMX wrapper mapping, and
  inclusion/exclusion decision with rationale.
- Classify every discovered callable. Mark path-based I/O, async-only APIs,
  BigInt-only operations, implicit/global random-state calls, unsupported
  values, and APIs without a safe AMX shape/unit contract as excluded unless
  the V0.27 plan explicitly permits a safe synchronous in-memory use.
- Identify ndarray methods with no equivalent standalone/module function;
  propose only those for `an.ndarray.<method>(list, ...)`. Do not propose
  receiver syntax such as `list.reshape(...)`.

### 4. Define the numerical and Measurement contract

- Write `numerical-contract.md` before recommending production work. Include
  rows for every proposed callable or a clearly cross-referenced operation
  family, and include all excluded functions with their explicit reason.
- Define nested shape and rectangularity, broadcasting, scalar reductions,
  empty inputs, supported Number/Boolean/Complex leaves, dtype inference and
  explicit per-call dtype behavior, and diagnostic behavior for ragged,
  mixed, invalid, or unsupported values. Confirm that dtype is re-inferred
  after each call and is never retained on AMX lists.
- For each Measurement-capable operation, state accepted dimension vectors,
  normalization, output dimensions, output display-unit selection, affine
  restrictions, and error behavior. Preserve established aggregate rules:
  `sum`/`mean` use the first display unit; `min`/`max` preserve the selected
  value's unit. Evaluate elementary dimensionless functions, roots, matrix
  operations, FFT, gradients/differences, and higher-order functions
  individually. Unsupported/undefined cases must fail explicitly; never
  strip units.
- Specify explicit Generator creation and passing, deterministic same-seed
  behavior, independent generator state, and rejection of calls that would
  use implicit/global or time-seeded randomness.
- Specify AMX list identity/mutation, function-parameter deep-copy behavior,
  imported-value immutability, partial-mutation/error behavior, and
  serialization. Record a concrete policy for each proposed mutating
  ndarray method.
- Record namespace collision and reserved-root policy for `an`. This sprint
  may prototype a call boundary but does not implement parsing or commit to
  arbitrary JavaScript property resolution.

### 5. Prototype only the minimum integration seams

Keep all source and generated output within this sprint's `spike/` and
ignored `artifacts/` directories. Do not modify production sources or tests.

- Probe `an.linalg.inv` with a small rectangular matrix and verify expected
  numerical values and shape.
- Convert nested list inputs to backend arrays and results back to nested
  lists/scalars, recording dtype and shape.
- Exercise one compatible-unit Measurement operation using existing AMX
  Measurement conversion/rules as read-only inputs. Record physical
  normalization and resulting display unit.
- Create two explicit seeded Generators; show reproducibility for equal seeds
  and independent state for separate generators. Verify the exact package
  signature from its pinned API rather than assuming a generator argument
  order.
- Select and probe one ndarray method that has no module-function
  equivalent.
- Produce and execute one representative transpiled TypeScript call through
  the existing transpiler runtime builtin boundary. This is a spike for
  qualification only; do not extend the production emitter or qualified-call
  grammar, which are later sprint work.

### 6. Qualify every required runtime/bundle

For each row, record exact runtime and package versions, executable or browser
identity, import form, bundle target, WASM initialization result, probe input
and output, exit/result state, bundle size, and evidence path.

| Target | Required evidence |
| --- | --- |
| Root Bun | Direct package import, initialization, and representative numeric/Measurement/random smoke operations in the isolated spike. |
| Node 22.23.2 | Direct execution of an isolated CommonJS bundle on the exact Node 22.23.2 runtime; verify package import and WASM initialization. Do not substitute PATH Node or a compile target. |
| VS Code Node 22 server bundle | Build a representative CommonJS `node22` bundle using the extension's relevant bundler settings without editing the extension; execute it on Node 22.23.2 and inspect the module graph for duplicate package instances. |
| Desktop Bun worker | Build and directly execute a representative Bun worker bundle using the desktop worker target; record WASM loading and module resolution. |
| Browser/Vite | Build a browser-targeted Vite probe and execute it in an actual browser. Record browser/runtime and WASM behavior; a successful Vite build alone is insufficient. |

Use the isolated probe's bundler metadata/module graph to check for duplicate
`numpy-ts` copies within each host bundle. Report sizes consistently (at
minimum raw and compressed where applicable) and preserve output hashes.
If a host runtime or browser is not available, mark that row BLOCKED/NOT RUN
with the missing prerequisite; do not install a runtime or browser without
separate authorization.

### 7. Compare baselines and decide the gate

- Run the existing root, desktop, and VS Code commands listed in the handoff
  unchanged, subject to the separate execution authorization. Compare each
  result with the time-scoped S152 baseline in `requirements.md`.
- Preserve first failures and every authorized retry. Separate any new
  regression from accepted historical failures; do not repair unrelated
  failures or weaken tests.
- Classify package adoption as:
  - **GO recommendation** only if all required host rows pass, package/API
    provenance is complete, license/engine conditions are acceptable, all
    proposed operations have explicit contracts, and no AMX semantic
    decision remains open.
  - **CONDITIONAL recommendation** only when a specific, bounded,
    Product-Owner-resolvable prerequisite remains; state that production
    dependency adoption is not authorized.
  - **NO-GO recommendation** if a required host/bundle is incompatible, the
    license/engine/API surface is unsuitable, or the required semantics
    cannot be defined without violating existing AMX contracts.
- Update only S153-specific entries in planning ledgers if the evidence
  establishes decisions or open questions. Preserve all earlier sprint
  records. Submit the recommendation for a separate Product Owner decision;
  do not add the dependency to production in this sprint.

## Files and Boundaries

- Owned: this sprint's `spike/`, `evidence/`, `api-inventory.csv`,
  `numerical-contract.md`, and `builder-evidence.md`; S153-specific additions
  to `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md` when evidence requires them.
- `artifacts/` is ignored by the repository and may hold only regenerable
  bundles/transient outputs. Keep the durable API inventory, contract,
  transcripts, hashes, host results, and decisions in tracked sprint files
  or `evidence/`.
- Not owned: root/desktop/VS Code manifests and lockfiles, production source
  or generated files, test files, prior sprint evidence, `STATUS.json` except
  for the standard Builder phase marker, and any other release/platform
  claim.

## Stop Conditions

- Stop before registry, network, install, build, runtime, browser, or
  cache/output activity until the exact Product Owner authorization is
  recorded.
- Stop if a command would change files outside the Sprint 153-owned roots or
  the explicitly inventoried output/cache roots.
- Stop if package use requires production manifest/source/test changes,
  runtime downloads, security boundary changes, or a change to confirmed V0.27
  product decisions; record the blocker and seek a new sprint/decision.
- If any required runtime cannot be directly exercised, record BLOCKED/NOT
  RUN and do not recommend unconditional GO.
