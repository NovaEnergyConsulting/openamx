# Sprint 0166 Builder Handoff: V0.28.1 Preview Image Regression Follow-up

You are the Builder for OpenAMX Sprint 0166. Execute only the scope in this
folder. Sprint 0165 remains incomplete until its focused chart-security test
passes in full.

## Read First

- `.agents/120x-agent-identity.md`
- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md`
- Sprint 0165 requirements, blueprint, acceptance, handoff, and
  `builder-evidence.md`
- Sprint 0166 requirements, blueprint, acceptance, and this handoff
- `desktop-app/tests/ui/html-chart-security.pw.ts`
- The S165 failure context under
  `desktop-app/test-results/sprint0165-chart-contract/`
- `src/renderer/renderHtml.ts`, `src/renderer/narrativeModel.ts`, and
  `desktop-app/src/mainview/App.vue` as read-only investigation candidates

## Task Contract

- **objective:** Resolve the focused test's missing embedded-preview narrative
  image and obtain a full 1/0/0 result.
- **owns:** Diagnose whether the generated preview markup contains the image
  and whether the embedded iframe retains it; run only the focused UI test
  with one worker and the unique output paths below; after explicit,
  file-specific code-gate approval, make the smallest correction to the
  confirmed cause; create `builder-evidence.md`; update only Sprint 0166
  closeout entries and record Sprint 0165 acceptance accurately.
- **must_not:** Overwrite/clean the S165 output; weaken/remove assertions;
  modify shared fixtures, specifications, unrelated tests, protected or
  prior-sprint outputs; diagnose or repair other S164 residuals; run broad
  suites; reopen V0.28 or imply release/readiness authority.
- **acceptance:** Meet every criterion in `acceptance.md`. The final focused
  result must be 1 passed, 0 failed, 0 skipped.
- **verification:** Run the exact commands below only after checking their
  matching output path is absent. If a path exists, stop and request a new
  authorized path.

## Mandatory Code Gates

Before adding diagnostic logging/assertions, present a concrete code gate for
`desktop-app/tests/ui/html-chart-security.pw.ts` and wait for explicit
approval. The diagnostic must report whether `previewHtml` contains the image
markup and whether the embedded iframe's current `srcdoc` still contains it.

After diagnosis, present a second file-by-file code gate for the exact
cause-specific repair. Wait for explicit approval before changing source or
test behavior. If the cause requires more than the focused test and one
directly implicated preview-path implementation file, stop for replan.

## Test Output Gates

Before the diagnostic run, verify that
`desktop-app/test-results/sprint0166-preview-image-diagnosis` does not exist.
From `desktop-app`, run:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-diagnosis tests/ui/html-chart-security.pw.ts
```

Before final acceptance, verify that
`desktop-app/test-results/sprint0166-preview-image-acceptance` does not exist.
From `desktop-app`, run:

```powershell
bun run test:ui --workers=1 --output test-results/sprint0166-preview-image-acceptance tests/ui/html-chart-security.pw.ts
```

Do not reuse either directory. Do not replace or clean the shared
`desktop-app/test-results/` directory or Sprint 0165 output.

From the repository root, run:

```powershell
git diff --check
git status --short --untracked-files=all
```

## Closeout

Record the exact diagnosis evidence, commands and result counts, output
preconditions, final revision/worktree, files changed, and any divergence in
`builder-evidence.md` and Sprint 0166 planning records. Preserve the first
S165 failure as historical evidence. Mark S165 complete only if the entire
focused test now passes 1/0/0. Stop if the verified cause expands beyond this
scope; do not assign other S164 residuals or close V0.28.
