# Sprint 0168 Acceptance Criteria

Sprint 0168 is complete as a current-build verification sprint when:

- The current checkout is built into a unique Sprint 0168 native package,
  and the exact source revision, package version, and build folder are
  recorded.
- The full repository matrix passes: root build/tests, desktop typecheck,
  desktop unit/RPC tests, desktop web build, full desktop UI suite, desktop
  theme suite, and VS Code tests. Every suite has zero failures and zero
  skips, and each required test reaches its assertions.
- The desktop UI suite uses the dedicated current-build package through the
  localhost-only WebView2/CDP endpoint. The native Graph test passes and its
  operation-level timings and save/reload evidence are retained.
- All commands, working directories, exit codes, test counts, environment,
  output paths, and generated-file deltas are recorded in
  `builder-evidence.md`.
- The two protected Sprint 112 outputs are unchanged by hash, and Sprint 0168
  test output folders were absent before use.
- The S164 issue ledger has an append-only current-disposition section. It
  preserves historic results and states that the historical Graph incident
  remains unresolved because the original executable/build, revision,
  project, logs, and triggering action are unavailable.
- No source or test code, user profile, prior-sprint output, or protected
  artifact is changed.
- Sprint 0168 closeout explicitly states that current-build evidence does not
  reproduce or attribute the historical Graph timeout and that V0.28.1
  remains open.

If a required suite fails, skips, or cannot run, Sprint 0168 acceptance is
incomplete. If the historical incident inputs remain unavailable, that is a
continuing V0.28.1 blocker even when Sprint 0168's current-build matrix passes.
