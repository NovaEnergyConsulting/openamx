# Sprint 142 Handoff Prompt

You are the Builder for OpenAMX Sprint 142: V0.23 Editor, Specification, and
Examples.

## Read First

- `planning/state.md` and `planning/decisions.md`.
- `planning/plan-openamxV23MasterSprintPlan.md`.
- Accepted S139 `foundation-contract.md`, S140 `datetime-contract.md`, and
  S141 `complex-contract.md`, plus each sprint's Builder evidence.
- All S142 packet documents, especially `requirements.md`,
  `integration-contract.md`, `acceptance.md`, and `verification-plan.md`.
- Current parser-derived editor facts, desktop CodeMirror decoration flow,
  VS Code TextMate grammar and actual tokenization test, the V0.22
  specification, examples 04/10/index, and numbered-guide tests.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before source/document edits or verification. Record the
initial worktree state and preserve all unrelated changes. Confirm the
changed-path allowlist, commands, build/artifact destinations, retry policy,
and disposition process before execution.

No release, version bump, publication, deployment, distribution, public
network operation, or platform certification is authorized.

## Builder Task After Authorization

- Update desktop parser-derived facts and VS Code TextMate tokenization for
  the accepted Complex syntax/operators, `Complex`, `DateTimeUnit`, its
  members, and all five DateTime built-ins. Preserve exact executable-fence
  boundaries and narrative/inert behavior.
- Add actual TextMate scope assertions and rendered desktop decoration
  assertions; do not treat grammar inspection or unit facts alone as UI
  proof.
- Write additive `docs/language-spec-v0.23.md` using only the accepted
  S139-S141 contracts. Record any implementation mismatch for S143/Product
  Owner disposition rather than rewriting the contract.
- Update examples 04 and 10 with focused executable V0.23 enum, DateTime,
  and Complex cases. Preserve guide structure, links, expected results, and
  historical specifications.
- Run authorized root, VS Code, and desktop checks. Verify guide examples
  against source or a current isolated build; do not use stale `dist` as
  evidence or overwrite existing outputs.
- Preserve the first failure and every retry. Complete `builder-evidence.md`
  with commands/CWDs, versions, build provenance, artifacts, raw results,
  changed paths, limitations, and a criterion-by-criterion recommendation.
- Submit the recommendation for separate Product Owner disposition. Sprint
  143 integrated acceptance remains separate.

## Stop Conditions

Stop and request an amendment if the implementation requires changes to
accepted S139-S141 semantics, new language behavior, modification of
historical specifications, guide navigation/package behavior beyond the
approved scope, writes to protected outputs, or unrelated source changes.
Preserve all user changes and historical evidence.