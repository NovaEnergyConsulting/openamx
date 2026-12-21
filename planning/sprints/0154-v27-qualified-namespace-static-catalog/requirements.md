# Sprint 154 Requirements: V0.27 Qualified Namespace Syntax and Static API Catalog

## Document Status

Architect-prepared implementation packet. On 2026-12-22, the Product Owner
accepted Sprint 153's GO recommendation for the exact `numpy-ts@1.8.0`
candidate. Sprint 154 may add that pinned package as a production dependency
within the approved scope. This packet is not approval to begin code changes:
the Builder must first present its file-by-file implementation plan and wait
for explicit approval at the Builder code gate. No release, publication,
deployment, distribution, certification, or broader platform authority is
granted.

## Objective

Add qualified native calls rooted at `an` and one versioned, typed static API
catalog derived from the accepted Sprint 153 inventory. Preserve existing
AMX parsing, name resolution, type checking, completion/signature facts, and
source-location behavior. This sprint establishes syntax and static contracts;
it does not execute numerical calls.

## Authority and Inputs

- [V0.27 Master Sprint Plan](../../plan-openamxV27MasterSprintPlan.md) is the
  authority for the feature sequence and confirmed product semantics.
- [Sprint 153 Builder evidence](../0153-v27-numpy-ts-qualification/builder-evidence.md),
  [complete callable inventory](../0153-v27-numpy-ts-qualification/api-inventory.csv),
  [inventory rules](../0153-v27-numpy-ts-qualification/api-inventory-notes.md),
  and [numerical contract](../0153-v27-numpy-ts-qualification/numerical-contract.md)
  define the accepted, version-specific package surface.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md) record the S153
  recommendation, Product Owner decision, historical baselines, and plan
  corrections.
- The accepted package candidate is exactly `numpy-ts@1.8.0`, MIT,
  Node `>=22`. Do not float or silently replace this version. If the latest
  stable release or package integrity has changed before implementation,
  stop and seek a new Product Owner decision rather than upgrading.

## In Scope

- Add the exact `numpy-ts@1.8.0` dependency to the repository-root package
  manifest and Bun lockfile, after verifying registry metadata against S153.
  Do not add it separately to desktop or VS Code packages.
- Extend the Langium grammar and generated language model to parse calls such
  as `an.linalg.inv(matrix)` and `an.ndarray.slice(values, range)`. Represent
  these with an explicit qualified-native-call AST node containing the
  namespace path, arguments, and source locations.
- Resolve only catalogued calls rooted at the reserved `an` namespace.
  Preserve existing unqualified user/builtin calls, ordinary field access,
  imports, and identifiers. Reject arbitrary JavaScript properties, backend
  constructors, unknown namespaces/functions, and excluded package APIs with
  source-located OpenAMX diagnostics. `np` is not an alias.
- Reserve `an` against shadowing by declarations, imports, parameters, and
  local bindings. Report name conflicts explicitly without changing other
  name-resolution behavior.
- Create one strongly typed catalog from the accepted S153 `PROPOSE` and
  `EXCLUDE` inventory rows. Canonicalize the 1,203 proposed rows to the
  406 distinct AMX call paths, retain exact overloads and package-entry
  provenance, and preserve explicit exclusion paths/reasons. The catalog
  records package version, signatures, argument/result categories,
  optionality/arity, ndarray wrappers, random Generator categories, and
  Measurement-rule references.
- Use this shared catalog for static qualified-call resolution and argument/
  result checking, plus core editor completion and signature-help facts for
  namespace paths. Do not add desktop UI, RPC, VS Code client/server, or
  editor-surface wiring; that is Sprint 156 scope.
- Add a catalog consistency check that verifies the pinned package version
  and checks the canonical catalog against the accepted inventory and
  package declarations. It must fail on missing/stale callable entries or a
  package-version change rather than silently accepting drift.
- Add focused parser, typechecker, completion, signature-help, namespace
  conflict, exclusion, and diagnostic-location tests.
- Add only the exhaustive runtime/interpreter/transpiler guards needed to
  handle the new AST safely. Until the later runtime/transpiler sprints,
  attempting to evaluate or transpile an `an` call must fail explicitly; no
  package callable may be invoked in this sprint.

## Out of Scope

- Numerical execution, list/backend conversion, Measurement calculations,
  Generator creation/execution, mutation, or serialization. Those belong to
  Sprint 155.
- Transpiling qualified calls to the numerical runtime, authoring the V0.27
  language specification, or adding numerical examples. Those belong to
  Sprint 157.
- Desktop/VS Code UI wiring or visual acceptance. Those belong to Sprint 156.
- An `NDArray` AMX value, dtype persistence, implicit/global randomness,
  `np` alias, receiver-call syntax, arbitrary JavaScript property access,
  or changes to unrelated existing language behavior.
- Changing the accepted S153 numerical/Measurement contract, moving the
  package into child-package manifests, changing runtime support floors,
  repairing inherited test-runner issues, or modifying prior sprint evidence.
- Release, publication, deployment, distribution, certification, or claims
  beyond the directly qualified S153 environments.

## Plan Correction Carried Forward

Sprint 153's VS Code test run used OS temporary roots that were not
pre-inventoried. Before running any Sprint 154 command that uses the VS Code
host/test runner, the Builder must resolve and inventory `%TEMP%`, `%TMP%`,
and all actual runner roots, including the previously observed
`C:\Users\gamez\AppData\Local\Temp` and `D:\AppData\Local\Temp` when present.
Record exact scoped directories and before/after deltas; do not clean or
restore them. This is a visible process correction from S153, not a claim
that its missing historical delta can be reconstructed.

## Constraints and Baselines

- Obtain separate Product Owner authorization for package installation,
  code/test/build commands, host runners, network access, retry policy, and
  output/cache/temp roots. Product Owner acceptance of the candidate and this
  Architect pack do not replace the Builder's mandatory code gate.
- Before write-capable commands, record branch/commit, worktree state,
  operating system/runtime versions, installed-package state, and inventories
  for repository output/cache roots and OS temp roots the commands may touch.
  Preserve first failures and every authorized retry; do not clean/restore
  caches or test outputs.
- Preserve Sprint 153 baselines as time-scoped evidence: root `bun test`
  845/0; desktop typecheck, 9/0 tests plus RPC contract, and web build pass;
  desktop `test:ui` fails before tests on its Windows webServer command; VS
  Code `bun run test` is 31/1 at the inherited Windows EBUSY cleanup
  assertion. S151's separate 32/0 remains historical and distinct.
- Preserve S152's original root 834/9 and later 844/0, original desktop
  AMX3002/UI-runner failures and later desktop/RPC pass, S152 Node 22.23.2
  handshake PASS, and Builder visual rows NOT RUN/BLOCKED separately from
  Product Owner reports. Do not reopen or reclassify these results.
- Keep all package call binding static and catalogued. No user-controlled
  path may be used for JavaScript property lookup or package invocation.
- Do not modify desktop or VS Code manifests/lockfiles, prior sprint
  evidence, or `planning/STATUS.json` except for the standard Architect
  `apply-pack` marker after preparing this pack.

## Deliverables

- Root dependency pinned to exactly `numpy-ts@1.8.0` and matching Bun
  lockfile update.
- Qualified-call grammar/AST, generated language artifacts, name/type
  checking, core completion/signature facts, and explicit pre-runtime
  evaluator/transpiler guards.
- A versioned native API catalog with a deterministic package/inventory
  consistency check.
- Focused regression tests, updated planning ledgers, and Builder evidence
  documenting exact changed files, commands, baselines, failures/retries,
  and any deviations.
