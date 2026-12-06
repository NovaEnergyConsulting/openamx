# Sprint 146 Requirements: V0.25 Integrated Acceptance and Closeout

## Document Status

Architect-prepared integrated acceptance packet, amended by Product Owner
direction on 2026-12-06. Sprint 145 is ACCEPTED/CLOSED WITH RECORDED
RESIDUALS at its documented scope. This packet authorizes planning only.
Obtain separate exact Product Owner authorization before verification,
builds, environment/network/cache-affecting actions, source fixes, or
closeout disposition.

## Goal

Establish integrated evidence that graph discovery/settings and the S145 Vue
Flow workbench/explorer integration satisfy the amended V0.25 file-only graph
contract. Reconcile residuals without rewriting accepted S144/S145 records,
and submit a Builder closeout recommendation for separate Product Owner
disposition.

## Product Owner Amendment (2026-12-06)

- Only listed project files may be graph nodes. No import, export, output, or
  input declaration/endpoint node is permitted. A mapped CSV/JSON input file
  already listed in the project remains its ordinary single file node; do
  not create a duplicate mapping node.
- Retain directed, labeled file-to-file import edges and edges from a
  validated project-mapped CSV/JSON file to its consuming AMX file.
- Show the mapped input file's project-relative path and file kind. Do not
  show an absolute path or read/return input file contents for graph data.
- Exported values and types are implicit in file-to-file import edges. Omit
  export-only and output-only edges when no concrete listed file target
  exists.
- Omit endpoint-only nodes and edges for local, private, per-run, missing,
  invalid, outside-root, or otherwise unlisted input/output
  relationships. Do not expose their paths or create external file nodes.
  Existing safe issue reporting remains in scope.
- This amendment supersedes only the endpoint-node/endpoint-edge portions of
  the earlier V0.25 graph contract for pending S146 acceptance. S144/S145
  Builder evidence and accepted historical records remain unchanged.
- This is a planning amendment, not source-change or verification
  authorization. A separate exact code gate and Product Owner execution
  authorization are still required.

## Authority and Inputs

- V0.25 scope and sequence:
  [`plan-openamxV25MasterSprintPlan.md`](../../plan-openamxV25MasterSprintPlan.md).
- Authoritative feature brief: [`features-V25.md`](../../ideas/features-V25.md).
- S144 foundation evidence:
  [Sprint 144 Builder evidence](../0144-v25-project-graph-foundation/builder-evidence.md).
- S145 accepted implementation and limitations:
  [Sprint 145 Builder evidence](../0145-v25-vue-flow-workbench-integration/builder-evidence.md),
  [`state.md`](../../state.md), and [`decisions.md`](../../decisions.md).
- S144/S145 graph, persistence, and UI decisions remain the historical
  evidence baseline. The explicit 2026-12-06 S146 amendment supersedes only
  endpoint representation for pending integrated acceptance; it does not
  rewrite the accepted S144/S145 packets.

## Confirmed V0.25 Scope

- Verify every project file node/kind and the agreed AMX title/snippet
  behavior, including the 240 Unicode-code-point source cap and truncation
  ellipsis.
- Verify directed, labeled file-to-file import and validated mapped-input
  relationships; confirm no non-file nodes or endpoint-only edges; preserve
  project-relative path and content-disclosure rules.
- Verify open-buffer freshness, malformed/missing/cyclic import degradation,
  per-document module-limit issues, project inventory overflow, and
  containment/symlink/ignored-path policy.
- Verify graph settings persistence and preservation of existing `inputs`
  and `report` settings, revision-checked writes, and approved graph-state
  bounds.
- Verify graph entry/exit, active-node centering/no-active fit, editable-file
  navigation, generated-file external opening, file-only rendering, saved
  positions/viewport, and explorer minimization/per-project restore.
- Verify loading/empty/error/issue presentation, Help Center content,
  keyboard/ARIA affordances and Enter/Space activation, and responsive
  layouts.
- Run focused desktop graph/config/session tests, typecheck, approved Vite
  build, and the relevant UI suite. Classify every unavailable or unrun
  gate honestly.
- Record exact commands, working directories, host/tool versions, output and
  dependency provenance, failures/retries, and remaining limitations.
- Builder evidence/recommendation and Product Owner disposition remain
  separate. S146 does not authorize release activity.

## Accepted Evidence and Residuals to Preserve

- S144 focused graph/configuration/workflow tests passed 14/0 with 69
  assertions and desktop typecheck passed. Its broad RPC-contract runner
  failed at the earlier V0.12 assertion `Expected Number, got Status`, before
  reaching graph assertions.
- S145 focused service/UI suites passed 15/0 and 19/0 respectively;
  typecheck and the authorized Vite web bundle passed on Windows x64.
- The candidate `@vue-flow/core@1.48.2` remains archived. Its bundle and
  keyboard/ARIA behavior were directly exercised in the S145 Windows
  Vite/Chromium scope; this does not establish native/installed-app behavior
  or broader platform support.
- Preserve the S145 Vite chunk-size warning, the S144 RPC-contract failure,
  and the absence of native/installed-app, release-packaging, non-Windows,
  and platform-certification evidence.
- Do not rewrite S144/S145 Builder evidence or retroactively upgrade
  residuals based on S146 results.

## Explicit Exclusions

- Graph behavior beyond the explicit file-only amendment, unrelated V0.12
  editor repairs, broad cleanup, or any other accepted-contract change.
- Changes to AMX language/runtime, CLI, VS Code extension, language
  specifications, or numbered examples.
- Release/version changes, packaging for distribution, publication,
  deployment, marketplace actions, certification, or claims beyond the
  directly exercised host/package surface.
- Destructive cache cleanup or removal/overwriting of existing artifacts
  without separate exact authorization.

## Entry and Exit Boundaries

- Entry: S144 and S145 are accepted at their recorded scopes. Their evidence,
  commands, and residuals remain normative.
- Exit: all integrated criteria are classified with direct evidence; every
  inherited residual is retained or proposed for Product Owner disposition;
  exact host/output boundaries are recorded; a Builder recommendation is
  submitted separately.
- S146 closeout, if accepted, closes S146 only. It does not imply a release or
  platform certification.
