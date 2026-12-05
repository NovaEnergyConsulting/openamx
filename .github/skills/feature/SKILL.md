---
name: feature
description: 'Use when planning features for a new OpenAMX version, eliciting product decisions, defining sprint scope and dependencies, or creating a versioned master sprint plan from a feature brief.'
argument-hint: 'Version and feature brief path or feature list'
---

# OpenAMX Feature Planning

Use this workflow for ideation and planning, not implementation. The user supplies the target version and the feature particulars, either directly or through a repository brief. The outcome is a reviewed, version-specific master sprint plan in the planning folder.

## Workflow

1. **Establish the request.** Capture the target version and the source of feature requirements. If either is missing or ambiguous, ask for it. Do not invent feature scope or begin coding.

2. **Read the authoritative inputs.** Read the supplied feature brief in full. Follow repository instructions that apply to planning. Inspect the latest authoritative master sprint plan, planning state/decision records, and relevant current sprint records to learn the document structure, current baseline, accepted closeouts, residuals, and next available sprint number.
   - Search for the exact requested path first. If it is absent, search for a uniquely matching versioned brief. Tell the user when the discovered path differs and ask whether it is authoritative before relying on it.
   - Distinguish current planning files from copies under sprint artifacts, validation worktrees, generated outputs, and archives. Do not treat those copies as current authority without confirmation.
   - If no current plan or state ledger is available, say what could not be established. Do not guess the next sprint number or claim a prior closeout.

3. **Run a focused business-analysis interview.** Before drafting, identify decisions that would materially change the product contract, architecture, sequence, acceptance criteria, or release boundary. Ask concise questions in small batches, using fixed choices plus freeform input when useful. Cover the relevant items for these features:
   - Expected user behavior, inputs/outputs, edge cases, error behavior, compatibility, and non-goals.
   - Type/runtime semantics, persistence or serialization, supported platforms, and any cross-surface behavior.
   - Dependencies, ordering, parallelizable work, documentation/examples, and acceptance evidence.
   - Whether release packaging, publication, deployment, or certification is in scope or separately controlled.
   Ask only questions that are not answered by the brief, repository evidence, or prior confirmed decisions. Offer a recommendation when helpful, but label it as a recommendation until the user confirms it. Record any low-risk assumptions explicitly; do not silently turn assumptions into product decisions.

4. **Ground the plan in the codebase.** Inspect only the implementation owners, neighboring tests, editor/runtime surfaces, documentation, and package scripts needed to make sequencing and verification credible. Identify likely dependencies and reusable test homes. Do not modify source code, tests, feature briefs, or release files during planning.

5. **Draft the master plan.** Follow the latest authoritative plan's style, adapting it to the request rather than copying stale version-specific content. Include the sections that apply:
   - Problem and Proposed Approach
   - Confirmed Product Decisions
   - Recommended Architecture
   - Confirmed Scope, grouped by feature or product surface
   - Explicit Exclusions
   - Sprint Sequence, with the verified next sprint numbers, dependencies, parallel work, and an integrated acceptance/closeout sprint
   - Relevant Files and Surfaces
   - Verification with repository-valid commands and concrete acceptance cases
   - Decisions and Assumptions
   - Further Considerations for genuinely unresolved risks

   Separate confirmed requirements from recommendations and assumptions. Keep V0.23-style details (feature contracts, source paths, old sprint numbers, and residuals) specific to their own version; never carry them into another plan without current evidence.

6. **Write only the requested plan.** Use the established name pattern `planning/plan-openamxVXXMasterSprintPlan.md`, matching the version and repository convention. If a target already exists, read it and preserve its contents; do not overwrite or replace it without the user's direction. Link the plan to its authoritative feature brief and relevant planning records where they exist.

7. **Validate and report.** Check the new or updated Markdown file for diagnostics and obvious structural issues. Do not run implementation test suites for a planning-only change. In the final response, link the plan, summarize the major scope/sequence decisions, identify any assumptions or unresolved questions, and state that no implementation files were changed.

## Planning Standards

- Be a business analyst first: make scope and acceptance behavior precise before recommending sprint assignments.
- Keep questions discriminating and economical. Ask domain-specific questions when a feature's semantics are ambiguous; examples include units, precision, timezone/calendar rules, identity, failure modes, and serialization.
- Base sprint dependencies on code ownership and prerequisite contracts. Keep unrelated work out of the plan and parallelize only when the dependency is real and understood.
- Use exact commands from package scripts and repository guidance. If a focused check cannot be verified, mark it as a proposed check rather than presenting it as an established command.
- Preserve accepted decisions and recorded residuals from current planning records. A new plan does not authorize reopening old work or imply release readiness.
- Keep release authority explicit. Never infer approval to publish, deploy, distribute, change product identity, or claim certification from a feature-planning request.
