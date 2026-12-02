# Sprint 143 Requirements: V0.23 Integrated Acceptance and Closeout

## Document Status

Architect-prepared integrated acceptance packet. S139-S142 are
ACCEPTED/CLOSED, with the environment limitations recorded for S142 and
technical evidence limits recorded for S140/S141. This packet authorizes
planning only. Obtain separate exact Product Owner authorization before
verification, builds, environment/network-affecting actions, corrective
source changes, or closeout disposition.

## Goal

Establish integrated evidence that V0.23 enum flow, DateTime construction and
arithmetic, Complex evaluation and serialization, both editor integrations,
the language specification, and examples work together at the explicitly
tested scope. Reconcile all prior residuals without silently rewriting
accepted sprint records, and submit a Builder closeout recommendation for
separate Product Owner disposition.

## Inputs and Authority

- V0.23 scope and Sprint 143 sequence:
  [`plan-openamxV23MasterSprintPlan.md`](../../plan-openamxV23MasterSprintPlan.md).
- Accepted S139-S142 packets and Builder evidence:
  `planning/sprints/0139-v23-enum-flow-complex-syntax-foundations/`,
  `planning/sprints/0140-v23-datetime-api-arithmetic/`,
  `planning/sprints/0141-v23-complex-evaluation-serialization/`, and
  `planning/sprints/0142-v23-editor-spec-examples/`.
- Normative contracts: S139 `foundation-contract.md`, S140
  `datetime-contract.md`, S141 `complex-contract.md`, and S142
  `integration-contract.md`.
- Prior dispositions and residuals: `planning/state.md` and
  `planning/decisions.md`.
- Focused source/test surfaces are enumerated in the V0.23 master plan and
  the preceding sprint packets. Do not expand source scope by default.

## In Scope

- Verify enum identity through arguments/returns, assignments, records,
  lists, nullable values, conditionals, and imported declarations, including
  numeric/string enums with overlapping primitive values. Confirm runtime
  values remain primitive and overlap membership semantics remain unchanged.
- Verify `DateTimeUnit` and all five DateTime functions, explicit-offset
  validation, local construction, signed/truncated differences, anniversary
  and elapsed-unit rules, month-end/leap-day clamping, negative amounts,
  preserved offsets/fractions, output boundaries, and interpreter/generated
  parity.
- Verify Complex parsing/precedence, promotion, all accepted operators and
  functions, principal branches, domains, finite-result diagnostics,
  canonical formatting, signed-zero normalization, JSON/CSV output, and
  interpreter/generated parity.
- Verify parser-derived desktop highlighting, actual VS Code TextMate
  tokenization/provider behavior, rendered desktop decorations, narrative
  and inert-fence boundaries, the additive V0.23 specification, examples 04
  and 10, and guide navigation.
- Run the master-plan focused root suite, VS Code test suite, desktop
  typecheck and language-editor UI suite, root build, and full root tests
  within a separately authorized and safely isolated execution envelope.
- Record exact commands, working directories, environment, tool/host
  versions, outputs, first failures and every retry, artifact provenance,
  and residual-by-residual disposition recommendation.
- Submit a Builder recommendation. Product Owner acceptance/closeout remains
  separate and authoritative.

## Out of Scope

- New language features, semantics, syntax, library functions, editor
  behavior, documentation, or examples. Any discrepancy is a finding; do not
  fix it without a separate exact amendment.
- Rewriting prior Builder evidence, accepted contracts, historical language
  specifications, or prior Product Owner dispositions to make results appear
  consistent after the fact.
- Claiming complete TypeScript compatibility, resolving unrelated V0.22
  residuals without direct evidence and separate disposition, or inferring
  outer-app/installed-app/other-platform support from narrower test lanes.
- Release/version changes, package publication, deployment, distribution,
  marketplace actions, public network operations, or platform certification.
- Destructive cache cleanup or removal of user/generated files without
  separate exact authorization.

## Constraints and Authority Gate

- Before running checks, obtain separate exact Product Owner authorization
  for baseline, dirty-worktree policy, commands, output roots, build target,
  package/host surfaces, network policy, cache policy, source-fix policy,
  retry/stop policy, and closeout procedure.
- Preserve the initial worktree, all S139-S142 evidence, root/desktop
  `dist`, extension bundles, test artifacts, and unrelated user changes.
- Isolate transpiler and output-test artifacts under the authorized S143
  evidence root. Never fall back to earlier sprint artifact paths.
- Record S142 Hutch/Vite cache and VS Code AgentHost network-provenance
  limitations as historical evidence gaps. Do not infer clean environment
  state, network absence, or network contact from incomplete prior logs.
- A passing Windows x64 result, build, or full root suite is not platform
  certification or release authorization.