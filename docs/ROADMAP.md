# EVOLVE Development Phases and Release Roadmap

**Version:** 1.0  
**Status:** Proposed implementation sequence  
**Parent documents:** [PRD](./PRD.md) · [MVP](./MVP.md)

## 1. Roadmap strategy

Build EVOLVE in small, verifiable releases. Each phase should produce a usable improvement and preserve existing user data.

1. Stabilize the foundation.
2. Complete the MVP real-life progress loop.
3. Improve habit depth and progression.
4. Add the fantasy universe.
5. Add optional AI and cloud services only after privacy, cost, and reliability decisions are ready.

**Do not rebuild the application from scratch.** The repository already contains a React + TypeScript + Vite application, IndexedDB persistence, shared context, progression logic, and multiple views. First audit what actually works, then extend it.

## 2. Delivery phases

### Phase 0 — Repository audit and stabilization
**Outcome:** A trustworthy baseline and verified feature inventory.

Work:
- Inspect existing routes/views, shared context, types, IndexedDB code, and progression engine.
- Classify each PRD feature as working, partial, placeholder, broken, or absent.
- Run production build and lint; record baseline results.
- Verify persistence, XP deduplication, habit logs, goal/quest operations, and JSON import/export.
- Identify data-loss, migration, duplicate reward, and mobile navigation risks.
- Record current data schema and a safe-change plan.

Exit criteria:
- Audit report exists.
- Critical data and progression defects are prioritized.
- No feature is called complete based only on its filename or UI presence.
- Next implementation update is scoped to a small set of files.

### Phase 1 — MVP foundation and first-run experience
**Outcome:** A new user can start a local EVOLVE profile and understand the core system.

Work:
- Welcome / first-run setup.
- Local profile and character identity.
- Select and edit life areas.
- Dashboard empty states and useful summaries.
- Navigation aligned with approved product scope.
- Preserve current black/white mobile-first visual direction.

Exit criteria:
- Setup works on a fresh install.
- Setup state persists.
- Users can edit selected areas.
- Existing user data is not reset or overwritten.

### Phase 2 — MVP habit and goal loop
**Outcome:** Users can build habits and pursue manually managed goals.

Work:
- Habit create/read/update/delete and schedule/target configuration.
- Adaptive completion, quantity, and duration tracking.
- Date-specific logs and weekly consistency.
- Missed-habit recovery behavior.
- User-controlled goals, milestones, and tasks.
- Basic quest creation and rule-based suggestions.

Exit criteria:
- Habit and goal operations persist.
- Habit logs are date-aware.
- Recovery is non-punitive.
- Users can use the system without AI.

### Phase 3 — Progression integrity and MVP release
**Outcome:** A dependable, testable MVP with fair rewards and safe data handling.

Work:
- Audit and consolidate XP event processing.
- Ensure idempotent rewards (same source activity cannot award twice).
- Finalize initial level/rank and attribute rules.
- Basic achievements.
- Dashboard progress summaries.
- JSON export/import validation and recovery.
- Offline verification and critical automated tests.
- Mobile performance and accessibility pass.

Exit criteria:
- All MVP release gates in MVP.md pass.
- No known critical data-loss or duplicate-XP defects.
- Build and lint results are recorded.
- MVP release notes are published.

### Phase 4 — Deeper habit system and personalization
**Outcome:** Habits become more flexible and sustainable.

Work:
- Expanded custom schedules.
- More tracking units and target types.
- Pause/archive and habit editing improvements.
- Optional user-selected notifications where supported.
- More detailed habit history and adaptive analytics.
- Personalization of dashboard modules.

Exit criteria:
- Tracking methods remain consistent across edits and historical records.
- Notification permissions are optional and clearly explained.
- Analytics are based on real saved records.

### Phase 5 — RPG progression and journey system
**Outcome:** Real-life progress produces coherent long-term character progression.

Work:
- Attribute mapping and balance.
- Rank progression and unlock rules.
- Achievement/title collection.
- Journey requirements and completion.
- Legacy records and optional rebirth transition.
- Anti-farming and reward abuse protections.

Exit criteria:
- Progression formulas are documented and tested.
- Journey completion never deletes legacy progress.
- Rewards are transparent and reproducible.

### Phase 6 — Fantasy Universe
**Outcome:** The user can read a story that evolves with verified progress.

Work:
- Shared Great Kingdoms lore and canon.
- Personal Kingdom story profile.
- Story library and saved chapters.
- Milestone-driven story events.
- Hidden Realm unlock rules.
- Non-AI story templates/fallback.
- Clear separation between fictional roles and real-world status.

Exit criteria:
- Story changes are triggered by meaningful, verified milestones.
- Existing chapters remain saved.
- Story generation cannot award itself XP or fabricate real-life achievements.
- Feature works in a limited non-AI mode.

### Phase 7 — Learning, journal, and mood expansion
**Outcome:** More development domains become first-class modules.

Work:
- Learning paths, skills, practice records, and milestones.
- Optional journal improvements.
- Optional mood check-ins with private-by-default handling.
- Domain-specific analytics.

Exit criteria:
- Modules remain optional where the PRD says optional.
- Users can use EVOLVE without mood or journal data.
- Learning progress is linked to real activities and goals.

### Phase 8 — Optional AI Mentor
**Outcome:** AI enhances the product without becoming a dependency.

Work:
- AI settings and consent controls.
- Explicit data-sharing scope.
- Progress summaries and habit suggestions.
- Learning assistance.
- Quest recommendations.
- Optional story generation.
- Approval flow for changes to user data.
- Usage limits, cost controls, and non-AI fallback.

Exit criteria:
- AI can be disabled without breaking core features.
- No provider secret is exposed in frontend code.
- AI suggestions are distinguishable from saved user decisions.
- Important changes require user approval.
- Data sent to AI follows selected consent settings.

### Phase 9 — Optional cloud backup and subscription launch
**Outcome:** Secure optional cross-device backup and validated commercial model.

Work:
- Choose cloud provider and account model.
- Define encryption, retention, deletion, and recovery policies.
- Design sync conflict resolution and offline queue behavior.
- Implement opt-in cloud backup.
- Define subscription tiers, pricing, payment provider, entitlements, cancellation, and export access.
- Test account recovery and subscription edge cases.

Exit criteria:
- Cloud features are opt-in.
- Local-only use remains possible.
- Conflicts never silently overwrite local data.
- Subscription status is validated server-side.
- Users retain access to exported data.

## 3. Priority classification

| Priority | Scope |
|---|---|
| P0 | Data safety, local persistence, core habit/goal/quest loop, fair XP |
| P1 | Onboarding, life areas, adaptive tracking, useful dashboard |
| P2 | Advanced habit options, analytics, learning module depth |
| P3 | RPG journey system and fantasy universe |
| P4 | Optional AI, cloud sync, subscription infrastructure |

This is a delivery guide, not a statement that lower-priority PRD features are unimportant.

## 4. Release checkpoints

- **MVP Alpha:** Internal use; core loop works with test data.
- **MVP Beta:** Fresh-install and returning-user flows tested; backup/restore and offline behavior verified.
- **MVP 1.0:** All MVP acceptance gates pass; known limitations documented.
- **Evolution releases:** Add one major capability at a time, with migration and regression tests.

Do not set calendar deadlines until each phase has been estimated against the actual code and available development capacity.

## 5. Rules for every update

Every implementation update must:
1. State objective and scope.
2. Inspect relevant current files before editing.
3. List files to create, edit, and avoid touching.
4. Preserve existing functionality and user data.
5. Avoid unrelated redesigns and dependency additions.
6. Include data migration notes if persisted structures change.
7. Include tests and verification commands.
8. Report changed files, test results, known limitations, and next step.
9. Stop at the agreed scope; do not continue into the next phase automatically.

A phase is complete only when its exit criteria are demonstrated, not when code has merely been generated.
