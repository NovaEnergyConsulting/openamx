# Sprint 144 Handoff Prompt

You are the Builder for OpenAMX Sprint 144: V0.25 Project Graph Foundation.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV25MasterSprintPlan.md`.
- The authoritative `planning/ideas/features-V25.md` brief.
- Every S144 packet document, especially `requirements.md`,
  `graph-contract.md`, `acceptance.md`, and `verification-plan.md`.
- The S143 accepted closeout and evidence, plus current desktop RPC,
  configuration, workflow, and module-analysis owners/tests identified in
  `blueprint.md`.

## Authority Gate

This packet is planning only. Obtain separate exact Product Owner
authorization before source edits, dependency changes/installation,
network-affecting qualification, verification/builds, cache actions, or
closeout disposition. Record branch/commit, complete initial worktree state,
authorized commands and surfaces, output roots, network/cache policy,
retry/stop policy, and source-fix policy.

Preserve user changes, build outputs, lockfiles, Hutch/Vite caches, and all
prior sprint evidence. Do not update `planning/STATUS.json`; the V25 master
plan identifies it as stale and not numbering authority. Do not edit the
feature brief, V25 master plan, accepted S143 records, or unrelated
implementation surfaces as part of S144.

## Builder Task After Authorization

- Implement the agreed typed graph DTO and separate `getProjectGraph` RPC.
- Add bounded static discovery for listed project files, AMX imports/exports,
  mapped inputs, output endpoints, and open-tab overlays. Reuse existing
  module/input/output helpers; never execute documents or load mapped data.
- Preserve file nodes and isolate malformed/missing/cyclic imports. Fail
  project-wide inventory overflow explicitly and report per-document module
  overflow as a path-specific issue. Keep local/private and per-run mappings
  as labeled endpoints without path disclosure.
- Extend project configuration for graph positions/viewport using the
  existing strict validation, revision checks, and atomic write path; prove
  existing input/report settings are preserved.
- Qualify the exact Vue Flow candidate. Stop and request a decision if
  licensing, compatibility, bundle, accessibility, or styling requirements
  fail; do not select a replacement silently.
- Run only authorized focused checks. Preserve first failures and retries,
  exact commands/CWDs, raw evidence, output/cache provenance, and direct
  criterion results.
- Complete Builder evidence and a closeout recommendation, then wait for
  separate Product Owner disposition. Confirm S145 entry criteria.

## Stop Conditions

Stop and request an amendment for a product-contract mismatch, unsafe
containment/path behavior, private path/content disclosure, silent graph
truncation, unapproved dependency substitution, unexplained writes, or
unauthorized network/cache activity. Preserve evidence and user changes; do
not clean, restore, or rewrite earlier records without explicit authorization.

No release, version change, publication, deployment, distribution, or
platform-certification authority follows from this handoff.
