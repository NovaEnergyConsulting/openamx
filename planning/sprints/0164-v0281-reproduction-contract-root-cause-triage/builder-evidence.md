# Sprint 0164 Builder Evidence

## Outcome

Five of the six focused UI files were run once, serially, after the Lead
Developer separately authorized each exact command/output gate. All five
produced at least one failure; the Help Center viewport test also passed.
The chart data-table expectation conflicts with the documented V0.19
`showTable` contract: the kitchen-sink chart declarations omit the option, so
zero emitted chart-table rows are expected. The diagram file was not run
because it writes protected and other prior-sprint artifacts that this sprint
forbids changing. The Graph timeout remains blocked for lack of attributable
incident evidence.

No application, source, test, or dependency file and no protected or
prior-sprint project artifact was changed. Playwright wrote its expected
results under `desktop-app/test-results/`; no cleanup or restoration was
attempted. V0.28 remains closed; no release or readiness claim follows.

## Starting Identity and Environment

- Repository: `NovaEnergyConsulting/openamx`
- Branch: `feat/create-V0.28`
- Starting and final revision: `824adcb66d50d69050108085b558aa3fcf8e55ff`
- Starting and final `git status --short --untracked-files=all`: no output.
- OS: Windows 11, build `26300`; PowerShell `5.1.26100.10248`.
- Bun `1.4.5`; Node `v24.13.1`; Git `2.56.1.windows.2`.
- Desktop Playwright `1.64.1`; installed Chromium executable metadata:
  `156.0.8078.4`; desktop source package version `0.27.0`.
- Playwright configuration uses Chromium headless, the Vite workflow harness,
  and the shared `desktop-app/test-results/` output directory.

## Protected Sprint 112 Output Inventory

Both protected paths were present and tracked-clean at the start and
immediately before every authorized UI command. The hashes and sizes were
identical after each command:

| Protected path | Size | Pre-run SHA-256 | Post-run SHA-256 |
| --- | ---: | --- | --- |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json` | 2,746 bytes | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` | `448E6CB1D8EB5EC72097B280F4552128867AC29F2C9514C1C6ED6F51AFD30C14` |
| `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png` | 51,123 bytes | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` | `7C43E8DF4D4D4A1835606064FD8B7A415F3547165F1AC4C0E9CB8D63BEFD66EF` |

All five runs began and ended at the starting revision. Full tracked and
untracked worktree status was empty before and after every run.

## Focused UI Commands and Results

Each command ran from `D:\Programming\openamx\desktop-app` with one worker.
The Lead Developer authorized each command and its expected output location
separately. Playwright results and screenshots were written to its configured
`test-results/` directory. No test was rerun.

| Exact command | Result and assertion reached | Exit |
| --- | --- | ---: |
| `bun run test:ui --workers=1 tests/ui/help-center.pw.ts` | 2 tests: 1 passed, 1 failed. At `help-center.pw.ts:52`, expected 17 topic IDs, received 18. The viewport-bounded layout test passed. | 1 |
| `bun run test:ui --workers=1 tests/ui/html-chart-security.pw.ts` | 1 test failed. Browser reported 10 chart nodes, 10 canvases, and no browser errors. At line 71, expected more than 100 chart data rows, received 0. | 1 |
| `bun run test:ui --workers=1 tests/ui/shell-components.pw.ts` | 1 test failed. At line 54, expected `Saved report.html`, received `Saved report.pdf (256 bytes)`. | 1 |
| `bun run test:ui --workers=1 tests/ui/v13-language-editor.pw.ts` | 1 test failed. At line 122, the source editor was inactive after the outline-toggle/Tab sequence. | 1 |
| `bun run test:ui --workers=1 tests/ui/v27-native-api-editor.pw.ts` | 1 test failed. At line 60, `.editor-signature-help` was absent after clicking within the second `an.add` argument. | 1 |

Aggregate for the five executed files: **1 passing, 5 failing**. The diagram
file was not run, so it is not counted as a pass, failure, or skip.

## Diagram Test Safety Blocker

The exact handoff command,
`bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts`, was not run.
Inspection of that test shows hard-coded writes under prior-sprint artifact
directories, including the two protected S112 files listed above and
`artifacts/ui/standalone-diagram-playback.png`,
`artifacts/ui/64-cap-composition-v2.png`,
`artifacts/ui/desktop-preview-harness-diagram-error.png`, and
`artifacts/outputs/64-cap-composition-corrupt-v2.html`. Running the file would
violate Sprint 0164's explicit prohibition on modifying protected or
prior-sprint outputs. No restoration or output redirection was attempted.
Record the row as blocked until the Architect defines a safe plan that
preserves those constraints.

The `desktop-app/test-results/` directory existed before testing. Its
pre-run contents were not inventoried. Playwright uses this shared result
directory across serial invocations, and the final listing contains only the
last run's result directory; this evidence cannot establish whether any
pre-existing ignored results were replaced or removed. No cleanup or
restoration was attempted. The command gates authorized the test-result
output location, and no tracked/untracked worktree delta was observed.

## Contract Triage and Graph Blocker

- **Chart table:** `docs/language-spec-v0.19.md`, §§1–2, says omitted
  `showTable` resolves to false and false output omits the associated table.
  The chart declarations in `tests/fixtures/examples/kitchen-sink.amx`, §12,
  omit `showTable`; the Help Center repeats the default. The S164 assertion
  requiring more than 100 rows is therefore a test-contract mismatch, not
  evidence of a renderer defect. See `issue-ledger.md`.
- **Help inventory:** the current Help Center data has 18 topics, while the
  test expects 17 and omits `language-v0.27`. No approved stable inventory was
  found; keep the result unresolved pending Product Owner confirmation.
- **Export format:** the current export workflow initializes to PDF; the test
  does not choose HTML. Help content lists supported formats but does not
  define the default. Keep the expected default unresolved pending a Product
  Owner decision.
- **Focus and signature help:** the test observations are direct. The focus
  order lacks an approved contract; the signature-help feature is described
  for executable AMX blocks, but the failure does not identify whether cursor
  context, analysis, or presentation caused the missing UI.
- **Diagram:** S162's observed failure and the V0.13 error contract remain
  historical evidence only. S164 could not run the focused file safely.
- **Graph:** S163 found no attributable sanitized fixture, timestamped
  app/webview logs, or verified target build/revision. No new attributable
  inputs were supplied in S164. Do not infer an operation from mock/service
  results or static source.

## Validation Evidence

- `git rev-parse HEAD` -> exit 0;
  `824adcb66d50d69050108085b558aa3fcf8e55ff`.
- `git status --short --untracked-files=all` -> exit 0; five modified
  planning files and the two new S164 records listed below, with no other
  tracked or untracked changes.
- `git diff --check` -> exit 0, no output.
- `planning/STATUS.json` parsed successfully; phase `sprint-closed`,
  sprint `164`.
- Before/after each of the five authorized test commands, both protected S112
  files remained present, tracked-clean, and byte-identical at the SHA-256
  values recorded above.
- No native Graph action, Graph mock/service test, installer, or desktop
  executable was launched.

## Changed Files

At closeout, only these Sprint 0164 planning records are expected to change:

- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

Final status showed five modified planning records and two new S164 records;
no other tracked or untracked changes. `planning/ROADMAP.md` is absent, so no
roadmap row was available to update. No commit was created.

## Plan Corrections

The diagram-test command and the no-prior-sprint-output-change constraint
cannot both be satisfied with the current test's hard-coded artifact paths.
The next Architect plan must provide a safe output strategy or retain the
diagram row as blocked; the Builder must not improvise a workaround.

The shared Playwright result directory was not inventoried before the first
run. Future gated UI runs should either preserve/uniquely route prior result
artifacts or explicitly authorize replacement of the existing output
directory.

## Recommended Next Architect Action

**Do**: Plan the single supported chart test-contract correction and resolve
the diagram-output conflict; obtain the remaining product decisions and
Graph evidence before assigning repair work.
**Owner**: Architect for scope and safe test-output planning; Product Owner /
Lead Developer for behavior decisions and Graph inputs.
**Decision**: Keep all unsupported causes unresolved, preserve V0.28 as
closed, and do not authorize source changes from assertion mismatches alone.
