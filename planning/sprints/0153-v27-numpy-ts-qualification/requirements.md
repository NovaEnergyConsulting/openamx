# Sprint 153 Requirements: V0.27 numpy-ts Qualification and Numerical Contract

## Document Status

Architect-prepared qualification packet. Sprint 153 produces evidence and a
numerical/API contract for a Product Owner decision; it does not adopt
`numpy-ts` into production or implement V0.27. Obtain separate, exact Product
Owner authorization before network access, package installation, builds,
runtime probes, or other write-capable verification. No release, publication,
deployment, distribution, certification, or broader platform authority is
granted.

## Objective

Determine whether one exact, current stable `numpy-ts` release can safely and
consistently support the V0.27 `an` numerical API across every required
OpenAMX runtime/bundle, and deliver a complete callable inventory plus
operation-level numerical and Measurement rules before any production
integration begins.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md) is the
  authority for the V0.27 product decisions, sequence, and Sprint 153 gate.
- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md),
  [planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the
  [Architect briefing](../../ARCHITECT_BRIEFING.md) provide the prior
  technical and status context.
- [S152 closeout evidence](../0152-v26-integrated-parity-closeout/builder-evidence.md)
  and its [manual UI matrix](../0152-v26-integrated-parity-closeout/artifacts/manual-ui-matrix.md)
  are authoritative for V0.26's recorded outcomes and evidence limits.
- The V0.27 plan's package research baseline is `numpy-ts@1.8.0`, MIT,
  Node `>=22`, and 476 of 507 functions reported implemented. These are
  planning-time facts only. Recheck the latest stable version and package
  contents at Sprint 153 execution, record the exact version and integrity,
  and pin that version in the isolated spike. Do not float the dependency.

## In Scope

- Verify the exact latest stable package release, registry metadata, license,
  package exports, runtime requirements, dependency tree, source/API reference,
  WASM/backend initialization, and package/bundle sizes. Record the evidence
  and select an exact candidate version.
- Inventory every callable export in that pinned version, including nested
  namespaces and ndarray instance methods. Classify each as proposed for the
  AMX API or excluded, with its signature/overloads, input and output
  categories, side effects, async status, random-state requirements, and
  inclusion/exclusion rationale.
- Qualify isolated representative imports and runtime behavior through root
  Bun, Node 22.23.2, a VS Code-style Node 22 CommonJS server bundle, a desktop
  Bun worker bundle, and a browser/Vite bundle. Directly verify imports,
  WASM initialization, ESM/CommonJS interoperability, and whether a host
  bundle contains duplicate `numpy-ts` instances. A successful build alone
  does not establish runtime qualification.
- Prototype, only in the Sprint 153 spike, each of:
  `an.linalg.inv`, conversion of nested AMX-like lists to and from backend
  arrays, one Measurement-aware operation, an explicitly seeded Generator
  operation, an ndarray method that has no standalone equivalent, and one
  transpiled call through the existing transpiler runtime boundary.
- Define a versioned operation-level matrix for supported shapes, scalar and
  list result categories, dtype conversions, Measurement dimensions and
  display-unit selection, random-state behavior, mutation/alias behavior,
  error cases, and APIs that must remain unsupported.
- Submit an evidence-based GO, CONDITIONAL, or NO-GO recommendation for a
  later production-integration sprint. A GO recommendation requires all
  required host rows to be directly qualified and all product contracts to be
  explicit; it does not itself authorize dependency adoption.

## Non-Goals

- No production dependency, manifest, lockfile, generated bundle, source,
  configuration, or test-file changes. No extension of the parser/grammar,
  AST, checker, runtime, editor services, or transpiler.
- No complete implementation of the `an` namespace, general-purpose ndarray
  value type, arbitrary JavaScript property access, `np` alias, or persistent
  dtype metadata.
- No product decision to broaden runtime support, change existing AMX
  Measurement/list semantics, or weaken OpenAMX filesystem boundaries.
- No path-based I/O, async-only functions, implicit/global random state,
  BigInt-backed dtypes, unsupported value coercion, or undefined
  Measurement-unit behavior.
- No repair, cleanup, restoration, or reclassification of S152 outputs,
  caches, failures, or acceptance evidence. No release work.

## Qualification Constraints

- Keep all dependency installation and probe code in this sprint's isolated
  `spike/` directory. Generated bundles and transient output may go under this
  sprint's ignored `artifacts/` directory; durable inventories, decisions,
  transcripts, and summaries belong in tracked sprint files or `evidence/`.
  Do not use the repository's root, desktop, or VS Code package manifests to
  install the candidate.
- Use only the exact pinned package version recorded after registry
  verification. Do not add a production dependency or change any production
  lockfile. Do not download or substitute Node if the required Node 22.23.2
  runtime is unavailable; classify that row BLOCKED and explain the
  prerequisite.
- Record the starting branch/commit, worktree status, host/architecture,
  Bun/Node versions, package state, and inventories of any output/cache roots
  that an authorized command may change. Preserve raw first failures and
  retries. Do not clean or restore outputs/caches.
- Keep each evidence class separate: registry/package metadata, isolated
  spike probes, production build/test baselines, actual host execution,
  Product Owner reports, and visual UI observations. S152's Product Owner
  report is not direct S153 runtime evidence.
- Do not infer browser or worker runtime success from TypeScript compilation,
  bundle generation, or package documentation. If an actual required host
  cannot be exercised, record BLOCKED/NOT RUN and recommend no unconditional
  GO.

## S152 Closeout Facts to Preserve

- S152 was accepted/closed with recorded residuals. Its original root suite
  was 834 passing / 9 failing; a separately authorized follow-up later
  recorded 844 passing / 0 failing. Preserve both time-scoped outcomes.
- The original desktop suite recorded the inherited `AMX3002` assertion and
  Windows UI-runner startup failure. The later authorized follow-up passed
  the desktop tests and RPC contract. No new `test:ui` result is implied.
- The S152 VS Code result remains 31/1 at the inherited Windows EBUSY cleanup
  assertion; S151's separate 32/0 result remains distinct.
- The direct Node 22.23.2 VS Code server handshake passed in S152.
- S152 Builder-observed visual rows remain NOT RUN/BLOCKED because row-level
  host/action/result artifacts were not supplied. The Product Owner's report
  of accepted manual testing is recorded separately and does not upgrade
  those Builder evidence classifications.

## Deliverables

- A complete, version-specific `api-inventory.csv` at the sprint root, with
  an accompanying explanation of source and classification rules.
- A `numerical-contract.md` containing the operation-level shape/dtype/
  Measurement/random/mutation/error matrix and unresolved product decisions.
- `spike/` source and configuration sufficient to reproduce the isolated
  qualification probes without modifying production files.
- `evidence/` containing exact package metadata, host/runtime results, sizes,
  probe transcripts, baseline comparisons, and any blocked prerequisites.
- `builder-evidence.md` with the final host matrix, all first failures and
  retries, GO/CONDITIONAL/NO-GO recommendation, residual owners, and
  S153-specific ledger updates where required.
