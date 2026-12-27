# Sprint 0160 Acceptance Criteria

Sprint 0160 is complete when:

## Explorer Tree and Toolbar

- The Explorer presents a readable, indented hierarchy built from the
  existing `files` and `folders` inputs. Folders, including empty folders,
  are expanded on first load and can be collapsed individually.
- All currently listed file kinds remain visible. The active file remains
  distinguishable, and generated output files retain their external-open
  behavior.
- Search remains case-insensitive path-substring matching. Matching paths
  and their ancestors are visible during search; counts remain project-wide
  and unchanged; clearing the query restores the expansion state from before
  the search.
- The compact, icon-led toolbar is keyboard-accessible, has accessible names
  and tooltips, visible focus, and fits supported standard and narrow
  workbench widths without obscuring counts or search.
- Graph view, project-wide actions, search, minimize/restore, and the
  collapsed rail's expand/Graph/project actions remain usable.
- Existing project/file/folder context menus retain all prior commands,
  eligibility, mouse and keyboard access, focus restoration, and Escape
  behavior.
- Eligible-file drag-and-drop continues to invoke the existing move flow;
  invalid file drops remain rejected without mutation.

## Workbench Splitter

- The Builder records a real-App reproduction of the frozen
  editor/context-preview splitter with the Explorer minimized and identifies
  the observed root cause before the fix.
- After the fix, pointer and keyboard resizing of the editor/context-preview
  splitter works with the Explorer minimized and restored.
- Existing Explorer and preview splitters, min/max constraints, responsive
  layout, and per-project size persistence continue to work.
- The regression test exercises minimized and restored states and does not
  substitute typecheck/build success for an interaction assertion.

## Help, UI, and Visual Verification

- The Project Explorer Help Center entry describes the tree, toolbar, and
  search behavior.
- Focused regressions cover tree expansion, search, toolbar controls,
  context-menu behavior, and the minimized/restored splitter lifecycle.
- `bun run typecheck`, `bun run test`, `bun run build:web`, and
  `bun run test:ui` pass from `desktop-app`; `git diff --check` passes from
  repository root.
- The UI test evidence states whether Playwright reached its assertions.
  If the startup failure recurs, the first result is preserved; only the
  separately approved narrow configuration correction is permitted. A
  blocked test run is not a pass.
- A direct visual review at standard and narrow widths records expanded and
  minimized states, tree readability, toolbar fit, search results, and
  splitter operation. Visual review is reported separately from automated
  checks.

## Scope and Closeout

- Changes stay within the approved S160 files, any separately approved
  `desktop-app/playwright.config.ts` startup correction, and S160 evidence/
  planning entries.
- No RPC/event, filesystem, persistence, package/dependency, or unrelated
  desktop surface changes occur. S158/S159 evidence and dispositions remain
  unchanged.
- `builder-evidence.md` records the exact file list, commands/CWDs,
  tool/runtime versions, test counts per command, first failures and
  assertion reachability, visual review, deviations, and residuals.
- No release, publication, deployment, distribution, certification, or
  platform-readiness claim is made. Sprint 161 remains the integrated
  acceptance and V0.28 closeout sprint.
