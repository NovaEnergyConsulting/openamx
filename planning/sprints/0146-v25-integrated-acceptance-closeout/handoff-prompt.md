# Sprint 146 Handoff Prompt

You are the Builder for OpenAMX Sprint 146: V0.25 Integrated Acceptance and
Closeout.

## Product Owner Amendment

The Product Owner amended the pending S146 graph contract on 2026-12-06:
only listed project files are graph nodes; retain file-to-file import edges
and validated project-mapped CSV/JSON input edges. A mapped data file is
represented once by its ordinary project-file node, with project-relative
path and kind; do not create a duplicate input node. Omit all endpoint-only
input/output/export nodes and edges; outside-root mappings do not produce
external nodes. Exported names are implicit in imports. S144/S145 records
remain historical and must not be rewritten. This planning amendment does
not authorize source changes or verification.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV25MasterSprintPlan.md`.
- The authoritative `planning/ideas/features-V25.md` brief.
- Every S146 packet document, especially `requirements.md`,
  `integrated-matrix.md`, `acceptance.md`, and `verification-plan.md`.
- S144/S145 accepted packets and Builder evidence, including exact commands,
  first failures/retries, host/build scope, and retained residuals.
- Current graph service/configuration/session tests, Graph View and Project
  Explorer UI, Help Center content, and relevant Playwright suites identified
  in `blueprint.md`.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before verification, `build:web`, network/cache-affecting
actions, source fixes, or closeout disposition. Record baseline, full
worktree state, exact commands and surfaces, output roots, build destination,
network/cache policy, retry/stop policy, and source-fix policy.

Preserve S144/S145 evidence, user changes, desktop `dist`, generated
resources, package lockfiles, Hutch/Vite caches, and existing Playwright
outputs. Do not clean or overwrite prior artifacts without explicit
authorization. Keep browser-harness evidence distinct from native/installed
app or platform claims.

Carry the S144 RPC-contract runner failure at the earlier V0.12 editor
assertion (`Expected Number, got Status`) before graph assertions. Do not
modify unrelated editor behavior or report graph assertions as passed unless
direct evidence reaches them. Retain the archived status of
`@vue-flow/core@1.48.2` as a watch-item despite S145's scoped successful
bundle and keyboard evidence.

## Builder Task After Authorization

- Execute the S146 integrated matrix across graph discovery, relationships,
  mapped-file edges, freshness, error isolation, bounds, containment,
  persistence, navigation, explorer session behavior, Help Center,
  accessibility, and responsive layouts.
- Enforce the amended file-only graph invariant: no endpoint or declaration
  nodes; only file-to-file imports and concrete project-mapped data-input
  edges. Verify each mapped project data file appears once as a file node,
  output-only and endpoint-only mappings produce no nodes or edges, and
  outside-root/private paths are not exposed.
- Run focused graph/configuration/workflow/session tests, typecheck, the
  approved web bundle, and relevant Playwright tests only within their
  authorized output/cache/network scope.
- On Windows, preserve the known Playwright server-launch limitation and use
  the recorded Bun workflow-harness workaround only if authorized. Verify
  loopback readiness and stop the specific server process after use.
- Audit S144/S145 residuals individually. Reclassify only with direct
  evidence and separate Product Owner disposition; do not rewrite historical
  records.
- Preserve all first failures and retries. Complete Builder evidence with
  exact commands/CWDs, versions, output provenance, per-row status, and
  proposed residual ownership.
- Submit a Builder closeout recommendation. Wait for Product Owner
  disposition before calling S146 or V0.25 closed. No release or platform
  certification follows from passing local checks.

## Stop Conditions

Stop and request an amendment for accepted-contract discrepancies, any
unapproved source fix, writes outside authorized roots, destructive cache
cleanup, unexpected network activity, unapproved release activity, or
unsupported host/package claims. Preserve the evidence and user changes; do
not restore or delete files without authorization.
