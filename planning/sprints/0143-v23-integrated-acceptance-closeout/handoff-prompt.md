# Sprint 143 Handoff Prompt

You are the Builder for OpenAMX Sprint 143: V0.23 Integrated Acceptance and
Closeout.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV23MasterSprintPlan.md`.
- All S143 packet documents, especially `requirements.md`,
  `integrated-matrix.md`, `acceptance.md`, and `verification-plan.md`.
- S139-S142 accepted contracts and Builder evidence, including all raw
  failures/retries and recorded environment/platform/build limitations.
- `docs/language-spec-v0.23.md`, examples 04/10/index, current parser,
  checker, runtime, serializers, transpiler, desktop highlighter, VS Code
  grammar/provider tests, and desktop language-editor UI tests.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before verification, root/desktop builds, network-affecting
tests, cache changes, source fixes, or closeout disposition. Record initial
worktree state, exact outputs/artifact roots, tool/host matrix, build
destination, network/cache policy, retry policy, and source-fix policy.

Preserve all S139-S142 evidence, user changes, existing `dist`, VSIX/app
outputs, Hutch/Vite caches, and V0.22 residuals. Set both
`OPENAMX_S123_ARTIFACT_ROOT` and `OPENAMX_S141_ARTIFACT_ROOT` beneath the
unique authorized S143 root for applicable tests. No public release,
publication, deployment, distribution, or platform certification is
authorized.

## Builder Task After Authorization

- Execute the S143 integrated matrix across enum flow, DateTime, Complex,
  interpreter/generated parity, editor surfaces, docs, examples, and guide
  navigation.
- Run the master-plan focused root tests, VS Code provider suite, desktop
  typecheck/UI suite, then root build and full tests at the exact authorized
  output scope. Do not overwrite existing outputs without approval.
- Revisit S140 DST behavior only if a deterministic host/timezone probe is
  authorized. Preserve S141 platform/build limits and S142 Hutch/Vite/cache
  and network-provenance uncertainty unless direct evidence changes a named
  item.
- Reconcile all V0.22 residuals from state/decision records. Report each as
  resolved with direct evidence, retained, blocked, or not run; never erase
  historical dispositions.
- Preserve raw first failures and every retry. Complete `builder-evidence.md`
  with exact commands/CWDs, versions, environment, output provenance,
  artifact hashes/audits, matrix results, and residual-by-residual proposal.
- Submit a Builder recommendation. Wait for a separate Product Owner
  disposition before calling S143/V0.23 closed. Do not infer release or
  platform certification from passing tests.

## Stop Conditions

Stop and request an amendment for source changes, any discrepancy requiring
accepted-contract changes, writes outside approved roots, cache cleanup,
unexpected network operations, or attempts to infer unsupported host/package
coverage. Preserve the evidence and user changes; do not restore or delete
files without explicit authorization.