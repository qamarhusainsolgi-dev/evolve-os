# EVOLVE — Next Update Plan

**Update:** 01  
**Title:** MVP Baseline Audit and Critical Reliability Pass  
**Status:** Ready to execute after plan approval  
**Parent documents:** [PRD](./PRD.md) · [MVP](./MVP.md) · [Roadmap](./ROADMAP.md)

## 1. Objective

Prepare the current repository for MVP development by verifying what already works and fixing only the highest-priority reliability problems found during the audit.

This is a controlled engineering update, not a redesign and not a full feature build.

## 2. Why this is next

The repository already has a React + TypeScript + Vite application and contains:
- A multi-view application shell.
- Shared Evolve context.
- IndexedDB snapshot persistence.
- Domain types for habits, goals, missions, learning, and other modules.
- A progression engine with XP, levels, ranks, streaks, and achievement helpers.
- Existing views for dashboard, habits, goals, missions, learning, profile, and analytics.

However, the existence of these files does not prove every behavior is complete or reliable. The next update must inspect and test actual flows before adding more modules.

## 3. Scope

### Part A — Audit and baseline
Inspect:
- src/App.tsx
- src/context/EvolveContext.tsx
- src/db/indexedDb.ts
- src/engine/progression.ts
- src/types/evolve.ts
- Current Habits, Goals, Missions, Dashboard, and Profile views.

Then:
- Run existing build and lint commands.
- Record which MVP requirements are working, partial, placeholder, broken, or absent.
- Trace the real data path for habit completion, quest completion, XP awards, IndexedDB persistence, and JSON import/export.

### Part B — Fix only critical defects confirmed by Part A
Prioritize:
1. Prevent duplicate XP awards for the same source activity.
2. Ensure completed habit/mission actions and their XP event are persisted consistently.
3. Ensure local data survives reload and app restart.
4. Validate imported JSON before replacing current data.
5. Prevent invalid or partial imports from destroying current user data.
6. Correct critical calculation or date-boundary bugs discovered in progression/streak logic.

Do not rewrite systems if they already pass verification.

### Part C — Verification and report
- Run npm run build.
- Run npm run lint.
- Add or update focused automated tests for critical XP, progression, and import-validation behavior using the smallest suitable test setup.
- If introducing a test dependency is necessary, explain why and keep it limited.
- Test fresh data, existing data, duplicate completion, reload persistence, invalid import, and valid restore.
- Report exact commands and outcomes. Do not claim tests passed unless they were actually run.

## 4. Expected file boundaries

Potential files to inspect:
- src/App.tsx
- src/context/EvolveContext.tsx
- src/db/indexedDb.ts
- src/engine/progression.ts
- src/types/evolve.ts
- Relevant existing views under src/views/
- package.json only if a test command or minimal test dependency is justified.

Only edit files where a verified defect or necessary test requires a change. Do not create duplicate versions of existing systems.

## 5. Explicitly out of scope

- No complete UI redesign.
- No new AI integration.
- No cloud database or synchronization.
- No subscription or payment system.
- No fantasy story generator.
- No new social features.
- No broad module expansion.
- No replacement of the existing IndexedDB architecture without evidence.
- No deleting existing views simply because they are outside MVP scope.
- No removal of the planner view in this update; product/navigation alignment should be handled as a separately reviewed UX task.

## 6. Acceptance criteria

Update 01 is complete when:
- A concise feature audit is added to the repository or included in the completion report.
- Baseline build and lint results are recorded.
- Habit/mission XP behavior has been traced and tested.
- Duplicate reward behavior is verified.
- IndexedDB persistence behavior is verified.
- JSON import is proven safe for both valid and invalid input.
- Any critical defects found in scope are fixed with focused regression coverage.
- No unrelated features or styling have been changed.
- Final report lists files changed, tests run, outcomes, limitations, and recommended Update 02.

## 7. Update 02 preview

After Update 01 is verified, the likely next update is **MVP onboarding and life-area setup**:
- Welcome / Get Started.
- Lightweight local profile and character setup.
- Life-area selection.
- Edit selected life areas later.
- Persist onboarding state.
- Connect selected areas to the dashboard.

Do not begin Update 02 until Update 01's audit confirms the foundation is safe to extend.

## 8. Instructions for the coding agent

Work only in the repository's existing architecture. Read relevant files before editing. Make small, reviewable changes. Do not regenerate the project. Do not assume a feature works because a component or function exists. Preserve user data and backward compatibility. If the requested scope cannot be completed safely, stop and report the blocker instead of inventing a workaround.

**Deliverable:** A verified baseline and only the necessary reliability fixes, with a concise implementation report.
