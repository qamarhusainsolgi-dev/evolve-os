# OYL MVP Definition

**Version:** 1.0  
**Status:** Proposed scope based on the approved PRD and preliminary repository review  
**Parent:** [PRD](./PRD.md)

## 1. MVP objective

Deliver the smallest complete, reliable version of OYL that proves its central promise:

**A user can choose what to improve, build and track habits, work toward personal goals, complete useful quests, earn fair progression rewards, and keep progress safely on their own device.**

The MVP is not the full long-term vision. It establishes a dependable real-life development loop before adding complex systems such as AI, cloud synchronization, and a large generated fantasy universe.

## 2. Target MVP user journey

1. Open OYL and understand its purpose.
2. Complete lightweight first-run setup and create a local profile/character.
3. Select life areas to focus on.
4. Create at least one personal goal.
5. Create habits connected to a life area or goal.
6. Track each habit using a suitable method.
7. View and complete relevant quests, including user-created quests.
8. Receive transparent XP and character progression for eligible actions.
9. Review progress on a simple dashboard.
10. Close and reopen the app without losing local progress.
11. Export a backup and restore it safely.

First-run setup should be short and skippable where possible. Do not block exploration with a long questionnaire.

## 3. Must-have MVP scope

### 3.1 First-run setup and profile
- Welcome and Get Started experience.
- Local profile with editable display name.
- Character name and simple selectable avatar.
- Select life areas; allow adding/removing them later.
- Store setup completion locally.
- No mandatory account or cloud registration.

### 3.2 Dashboard
- Character level, total XP, and rank/title.
- Today's habits and relevant quests.
- Goal progress summary.
- Selected life-area overview.
- Recent activity or earned rewards.
- Clear empty states for new users.
- Present a balanced overview with a clear next action, progress summary, and a small number of relevant shortcuts.
- Follow the approved Modern Dashboard visual direction: light background, black typography, restrained red accents, and selective glassmorphism.
- Keep dashboard information readable on solid surfaces; glass effects must not reduce contrast or make text difficult to scan.
- Use responsive mobile-first layout and lightweight effects suitable for low-end Android devices.
- No separate daily calendar or time-blocking planner.

Visual tokens and component rules: [Design System](./DESIGN-SYSTEM.md).

### 3.3 Habits — MVP core
- Create, edit, pause/archive, and delete a habit.
- Set title, life area/category, schedule or target frequency, difficulty, and target.
- Support three initial adaptive tracking methods:
  - Completion: done/not done.
  - Quantity: numeric target and unit.
  - Duration: minutes.
- Record date-specific progress and prevent duplicate completion rewards.
- Show history and simple daily/weekly consistency.
- Provide a recovery action after a missed habit, such as choosing a smaller next target or restarting.
- Never deduct XP for missing a habit.
- User-selected reminders only if browser/device support and permission are available. Smart reminders are not MVP.

### 3.4 Goals
- Manually create, edit, pause, complete, and delete goals.
- Support short-, medium-, and long-term time horizons.
- Support milestones and smaller tasks.
- Show goal completion/progress.
- Goals remain user-controlled; no AI goal creation.

### 3.5 Quests / missions
- User-created quests.
- A small deterministic recommendation/rule system using selected life areas, goals, and current habits.
- Clear difficulty and reward previews.
- Complete, skip, edit, or delete quests.
- Prevent duplicate XP for the same completion.
- Do not generate impossible or disruptive tasks.

### 3.6 RPG progression
- One transparent XP event ledger.
- XP is awarded only for valid, eligible activities.
- Duplicate event protection.
- Character level and rank/title derived consistently from documented rules.
- A small initial attribute set or existing attributes, provided each reward mapping is clear.
- Achievement milestones for meaningful activity.
- No XP penalties.
- No journey reset/rebirth in MVP; preserve progression history.

### 3.7 Local data and reliability
- Local-first persistence using the repository's existing IndexedDB approach.
- Core MVP screens remain usable offline after the app has loaded.
- Loading, empty, and storage-error states.
- Versioned data shape and safe migration strategy.
- Manual JSON export and validated import/restore.
- Never silently overwrite user data during restore.
- Clear confirmation before destructive reset/delete operations.

### 3.8 Basic progress
- Simple progress overview.
- Habit completion and weekly consistency.
- Goal and quest progress.
- XP and level history.
- Advanced analytics can wait.

## 4. Explicitly out of MVP

These remain in the long-term PRD but should not delay the first reliable release:
- AI Mentor and external AI API integration.
- AI-generated story chapters.
- Smart reminders and 30-day AI schedule analysis.
- Cloud accounts, cloud backup, and cross-device synchronization.
- Shared Great Kingdoms content system.
- Personalized kingdom simulation or complex fantasy lore engine.
- Hidden Realm unlock system.
- Journey completion/rebirth.
- Subscription billing and premium entitlements.
- Friends, public profiles, leaderboards, multiplayer, or social features.
- Advanced mood analytics.
- Advanced journal intelligence.
- Large built-in course/content library.
- Separate daily planner and time-blocking calendar.
- Complex attribute balancing and elaborate rank tiers.

The fantasy universe is a major differentiator, but the first core MVP should establish reliable real-life achievement events, durable history, schema versioning, and complete backup/restore. A small static story preview may be added only if it does not delay the core loop; label it clearly as a preview, not a fully dynamic universe. Before AI-generated story chapters or persistent character conversations ship, the complete [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md) must be implemented and pass its continuity tests.

## 5. MVP release gates

### Product behavior
- A new user can complete setup without an account.
- User can select and later edit life areas.
- User can create and track habits using completion, quantity, and duration methods.
- Missed habits do not cause punishment or XP deductions.
- User can manage goals and milestones manually.
- User can create and complete quests.
- XP is awarded once per eligible event and is explainable.
- Character progression persists across sessions.

### Data safety
- Local data survives reload, app restart, and offline reopening after initial load.
- Export creates a usable backup.
- Import validates the file before changing stored data.
- Invalid import leaves current data untouched.
- Destructive reset requires explicit confirmation.

### Quality
- Production build passes.
- Lint passes or known issues are documented.
- Critical progression and data functions have automated tests.
- No critical mobile layout or navigation blockers.
- No placeholder action is presented as if it successfully saved data.
- No secret key is stored in client-side source.

## 6. MVP success measures

Use product measurements rather than vanity metrics:
- First-run setup completion rate.
- Percentage of new users who create their first habit.
- Percentage who log a habit on a second separate day.
- Goal creation and milestone completion rate.
- Percentage of eligible activities with correct one-time XP awards.
- Data persistence and restore success during testing.
- Crash/error reports and support issues.

Do not optimize for time spent in the app. The desired outcome is sustainable real-life progress, not compulsive app use.

## 7. MVP implementation rule

Before implementing any MVP feature:
1. Inspect the current implementation and its actual behavior.
2. Reuse existing working components and data models where appropriate.
3. Identify migration impact before changing persisted types.
4. Make the smallest safe change.
5. Test the feature and related regression paths.
6. Update documentation to reflect what is actually implemented.

A file existing in the repository is not proof that the feature is complete. Verify behavior before marking an acceptance criterion as done.

## 8. Living World development commitment

The Living World is a core OYL pillar and must receive explicit implementation phases; it is not being abandoned or reduced to a static story preview. The first MVP release remains focused on reliable real-life progress and safe local data. World development follows immediately after that foundation and proceeds in small, testable increments.

### Required world development sequence
1. **World data foundation:** versioned schemas, stable IDs, canon registry, locations, kingdoms, laws, factions, family trees, institutions, peoples, currencies, and world timeline.
2. **World rules and economy:** deterministic magic constraints, legal jurisdiction, currency ledger, prices and trade rules; no arbitrary AI-created transactions.
3. **Protagonist and character system:** user's Margrave-heir protagonist, Princess fiancé character, Margrave/family, supporting cast, profiles, knowledge boundaries, relationships and character timelines.
4. **Institutions and progression:** Magic Academy, Sword Academy, Knight Academy, Adventurers' Guild, other guilds/orders, admissions, traditions, ranks and rules.
5. **Persistent story engine:** arcs, chapters, events, secrets, discoveries, hidden worlds, cause/effect validation and story clock.
6. **Admin Panel:** private owner access, searchable world records, canon editing workflow, timeline inspection, AI proposal review, audit log, backup/restore and simulation controls.
7. **AI integration:** context retrieval from canonical records, proposal validation, continuity tests, and optional character conversations only after memory is reliable.

### MVP boundary
The first public/core MVP does not need a fully simulated continent or unrestricted AI world generation. It must, however, preserve the architecture and data-safety foundations needed for the Living World. Deliver a usable world slice before expanding breadth: one playable region, a small number of institutions and characters, and a consistent story loop are preferable to dozens of shallow unfinished systems.

See [Aetheria World Bible](./world/README.md), [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md), and [Admin Panel Specification](./world/ADMIN-PANEL-SPEC.md).
