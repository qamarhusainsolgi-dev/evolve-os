# OYL Development Phases and Release Roadmap

**Version:** 1.0  
**Status:** Proposed implementation sequence  
**Parent documents:** [PRD](./PRD.md) · [MVP](./MVP.md)

## 1. Roadmap strategy

Build OYL in small, verifiable releases. Each phase should produce a usable improvement and preserve existing user data.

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
**Outcome:** A new user can start a local OYL profile and understand the core system.

Work:
- Welcome / first-run setup.
- Local profile and character identity.
- Select and edit life areas.
- Dashboard empty states and useful summaries.
- Navigation aligned with approved product scope.
- Apply the approved Modern Dashboard direction from [Design System](./DESIGN-SYSTEM.md): white/off-white base, black typography, restrained red accents, and selective glassmorphism.
- Keep dashboard implementation lightweight, readable, responsive, and usable on low-end Android devices.
- Validate the selected layout on narrow screens before expanding visual treatments.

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

### Phase 6 — Personalized Living World Foundation
**Outcome:** Every user has a coherent fantasy story state that reflects their own goals and verified actions.

Work:
- Unique personal world configuration and flexible character identity.
- Deterministic mapping from real-life events to story events.
- Story clock with pause/resume and fictional deadline rules.
- Structured story arcs, saved chapters, and continuity state.
- Versioned persistent memory: real-life achievement history, append-only story event ledger, canonical world state, character profiles, relationships, and important interaction memories.
- Bounded retrieval/context assembly, generated-content validation, user corrections, and atomic event/state persistence.
- Portable master backup/export and restore for life and story history.
- Non-punitive narrative consequences and free-time access.
- Non-AI story templates and fallback.

Exit criteria:
- Only verified real-life events trigger corresponding story progress.
- Missed tasks never remove XP or create irreversible story failure.
- Story time pauses when the user is away.
- Existing chapters and story state survive app restarts and long breaks.
- Characters retain relevant shared experiences and consistent relationships after restart and restore.
- AI context summaries can be rebuilt from canonical records; no critical history exists only in a chat transcript.
- Export/restore preserves the full user-owned life and world history.
- Story logic cannot write to real-life goals, habits, or XP.

### Phase 7 — Adaptive Knowledge and Skill Development
**Outcome:** Users build useful capabilities through contextual knowledge and practice, not mandatory courses.

Work:
- Goal-, preference-, and evidence-based knowledge discovery.
- Short on-demand explanations and practical examples.
- Realistic AI or deterministic simulations.
- Optional, manageable real-world application challenges.
- Feedback, reflection, and difficulty adaptation.
- Separate XP/effort records from competency evidence and assessment.
- Optional journal and mood improvements remain separate and user-controlled.

Exit criteria:
- Users can benefit without enrolling in a course or completing a video curriculum.
- Competency claims require evidence; insufficient evidence remains unassessed.
- Users can review and challenge AI feedback.
- Practical actions are optional and cannot silently create major life obligations.

### Phase 8 — Optional AI Mentor
**Outcome:** AI enhances the product without becoming a dependency.

Work:
- AI settings and consent controls.
- Explicit data-sharing scope.
- Progress summaries and user-approved suggestions.
- Contextual knowledge explanations and scenario feedback.
- Goal-relevant capability recommendations.
- Optional story chapter generation and in-world mentor dialogue.
- User-initiated character conversations.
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
| P3 | RPG journey system and deterministic living-world foundation |
| P4 | Adaptive knowledge, simulations, and evidence-based competency |
| P5 | Persistent world memory foundation, then optional AI narrative/mentor, cloud sync, and subscription infrastructure |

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

## Living World delivery track — committed scope

The Aetheria Living World is a core OYL development track. It must be explicitly planned and delivered after the P0 data-safety foundation, not left as an unspecified future idea.

| Track | Deliverable | Dependency |
|---|---|---|
| W0 | Versioned world schemas, canon registry, stable IDs, event ledger and backup coverage | Data safety |
| W1 | One region, kingdom, locations, laws, timeline and deterministic world rules | W0 |
| W2 | Currency, trade basics, families, factions, peoples and cultures | W0–W1 |
| W3 | Academies, guilds, orders, ranks, rules and traditions | W0–W2 |
| W4 | Protagonist, Margrave family, Princess, supporting characters and relationships | W0–W3 |
| W5 | Story arcs, chapters, secrets, discoveries, hidden realms and continuity validation | W0–W4 |
| W6 | Private Admin Panel, canon editing, audit history, proposal review and world backup/restore | W0–W5 |
| W7 | Optional AI narrative and character interaction grounded in retrieved canon | W0–W6 |

Do not build every kingdom and every character before proving the data model. Start with a coherent vertical slice and expand through migrations and regression tests. World content documents are the initial canon reference; structured records become operational truth once implemented.

The world track does not supersede P0 safety work. The release order remains: data safety → core real-life loop → world data foundation and playable slice → deeper world systems and Admin Panel → AI narrative integration. Keep real-life progression and world progression linked through validated events, not direct AI edits.
