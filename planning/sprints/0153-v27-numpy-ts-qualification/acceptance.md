# Sprint 153 Acceptance Criteria

Sprint 153 is complete when the exact `numpy-ts` candidate, its callable
surface, numerical/Measurement contracts, and required host compatibility
have been evaluated with reproducible evidence, and a clear recommendation is
submitted before production integration. No package adoption or release is
authorized by acceptance of this sprint.

## Package Provenance and API Inventory

- Registry metadata and the published package are inspected for one exact
  latest stable version. Record the version, integrity, license, repository,
  engines, exports, dependency tree, source/API references, and package size.
  The plan's `1.8.0` value is not accepted without rechecking.
- `api-inventory.csv` contains every discovered public callable export,
  including nested namespace functions and ndarray instance methods; each
  callable is classified for inclusion or explicit exclusion. Entries
  include signatures/overloads, input/output categories, side effects,
  async/random behavior, dtype behavior, Measurement applicability, wrapper
  mapping, and rationale. The inventory's enumeration method and source
  references make its completeness reviewable.
- Eligible APIs are limited to synchronous, in-memory operations with AMX
  representable inputs/results and defined behavior. Path I/O, async-only
  calls, BigInt, implicit/global random-state operations, unsupported values,
  arbitrary JS properties, and operations without a safe contract are
  explicitly excluded.
- Proposed `an.ndarray` wrappers are only methods with no equivalent
  standalone/module function. No `np` alias or receiver-call syntax is
  proposed.

## Numerical and Measurement Contract

- `numerical-contract.md` identifies the package version and defines shape,
  rectangularity, broadcasting, scalar/list returns, supported Number/
  Boolean/Complex conversions, dtype inference/explicit dtype rules,
  errors, and no-retained-dtype behavior.
- Every proposed Measurement-aware callable or clearly identified operation
  row states input dimensions, normalization, result dimensions, display-unit
  choice, affine restrictions, and error behavior. Existing aggregate rules
  are preserved: `sum`/`mean` use the first display unit; `min`/`max` preserve
  the selected value's unit. No unit is silently discarded.
- Explicit seeded Generator creation/passing is defined. Evidence shows
  repeatability for equal seeds and no shared state for independent
  generators; implicit/global or time-seeded behavior is excluded.
- AMX aliasing, mutation, function-parameter deep-copy, imported-value
  immutability, error atomicity, and serialization behavior are defined for
  each proposed mutating/returning operation.
- The reserved `an` root, namespace collisions, unsupported values, and
  diagnostic/source-location expectations are explicit. Any unresolved
  product semantic is recorded as an open question and prevents a GO
  recommendation.

## Prototypes and Runtime Qualification

- The Sprint 153 isolated spike demonstrates `an.linalg.inv`, nested-list
  input/output conversion, one Measurement-aware operation, explicit seeded
  randomness, one method-only ndarray wrapper, and one transpiled call through
  the existing runtime boundary. No production source, configuration,
  manifest, lockfile, or test file is changed.
- All five required host rows are classified PASS, FAIL, BLOCKED, or NOT RUN:
  root Bun, direct Node 22.23.2, VS Code-style Node 22 CommonJS server bundle,
  desktop Bun worker, and actual browser/Vite runtime.
- A PASS row records the exact runtime/version, package version, import
  format, target, WASM initialization, probe input/result, bundle size and
  hash, duplicate-package inspection, command/CWD, and raw evidence location.
  Builds alone are not runtime passes.
- No runtime/browser download or substitution occurs. An unavailable host is
  explicitly BLOCKED/NOT RUN with its prerequisite; it is not upgraded by
  documentation, compile targets, another host, or Product Owner report.

## Baseline, Scope, and Decision Gate

- Existing root, desktop, and VS Code checks are run unchanged only after
  separate exact authorization, or individually classified BLOCKED/NOT RUN
  with reason. Preserve S152's original and follow-up results separately:
  root 834/9 then 844/0; desktop initial `AMX3002` and later 9/0 plus RPC
  contract pass; desktop UI runner startup failure; VS Code 31/1 EBUSY; and
  S151's separate 32/0. Do not claim a new `test:ui` result or repair/relabel
  these historical outcomes.
- Preserve S152's Node 22.23.2 handshake PASS and visual UI Builder statuses
  NOT RUN/BLOCKED; keep the Product Owner's reported acceptance separate.
  Do not modify prior evidence, caches, or output roots.
- Starting environment, pre/post inventories, exact commands/CWDs, first
  failures, uncapped approved retries, versions, package and bundle data, and
  residual owners are recorded in `builder-evidence.md` and tracked
  `evidence/`.
- The package recommendation is explicitly GO, CONDITIONAL, or NO-GO and
  follows the blueprint's gate. Any required host failure or blocked row
  prohibits unconditional GO. A GO is a recommendation only; a separate
  Product Owner decision is required before production dependency adoption.
- Only S153 planning/evidence files and explicitly allowed S153 ledger
  entries change. No source, test, production manifest/lockfile, prior
  evidence, or unrelated output/cache is changed. `git diff --check` passes.
- No publication, deployment, distribution, certification, release, or
  broader platform support claim is made.
