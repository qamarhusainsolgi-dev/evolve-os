# EVOLVE — Product Requirements Document

**Version:** 1.0  
**Status:** Core product decisions completed; detailed technical specifications remain phase-based  
**Product:** EVOLVE  
**Category:** All-in-One Human Development System  
**Tagline:** Your Life. Your Journey. Your Evolution.

---

## 1. Product vision

EVOLVE is a private, mobile-first human development system that connects real-life habits, goals, learning, quests, and measurable progress with RPG character progression and a personalized living fantasy universe.

Users develop themselves at their own pace. Their actions build habits, habits support goals, progress earns rewards, and their fantasy world evolves alongside their real journey.

EVOLVE combines:
1. A Personal Life Operating System.
2. A habit tracker and habit builder.
3. A real-life RPG progression system.
4. An optional AI mentor.
5. A personalized, evolving fantasy story.

**Core principle:** Real-life progress drives character progression and fantasy-world evolution.

EVOLVE is not simply a habit tracker, task manager, chatbot, or separate fantasy game. These systems should work together as one coherent personal development experience.

## 2. Target audience

EVOLVE is intended for everyone: students, working professionals, creators, entrepreneurs, beginners, and people pursuing personal growth.

The experience must adapt to different ages, abilities, circumstances, resources, and available time. It should support both beginners and experienced users without assuming that everyone has the same lifestyle or ambitions.

## 3. Product principles

1. Real-life improvement comes first.
2. Users remain in control of their lives and decisions.
3. Tasks and recommendations must be realistic and manageable.
4. No punishment, shaming, or XP deductions for failure.
5. AI is optional, never mandatory.
6. Core features should work offline.
7. Personal information is private by default.
8. Features should contribute to a connected development system.
9. Fantasy progression should reflect meaningful real-life progress.
10. Users can customize their experience.
11. EVOLVE must not pressure users into starting businesses, investing, making purchases, or taking other major life decisions as habit assignments.
12. Missing a habit is a normal interruption, not a personal failure.

## 4. Onboarding and first-time experience

The initial onboarding sequence:

1. **Welcome screen:** Introduce EVOLVE and show a Get Started action.
2. **Choose life areas:** Users select the areas they want to develop.
3. **Character creation:** Create a fantasy RPG identity, character name, and avatar.
4. **Life assessment:** Understand the user's current situation, experience, strengths, and starting point.
5. **Goal setting:** Users define outcomes they want to pursue.
6. **Complete onboarding:** Initialize the character, development system, and personalized dashboard.

### Life areas

Suggested initial categories:
- Physical health and fitness
- Mental and emotional development
- Intelligence and education
- Skills and career
- Business and entrepreneurship
- Financial growth
- Social development and relationships
- Discipline and habits
- Creativity
- Purpose and personal growth

Users can add or remove areas later. Selected areas influence dashboard content, goals, habits, quests, analytics, and fantasy progression. These categories should be configurable rather than rigid.

## 5. Main application modules

| Module | Purpose |
|---|---|
| Dashboard | Personal command center |
| Character | RPG identity and progression |
| Habits | Habit tracking and building |
| Goals | User-managed goals |
| Quests | Personalized development missions |
| Learning | Education and skill development |
| Fantasy Universe | Living personal fantasy story |
| Achievements | Milestones, titles, and rewards |
| Analytics | Personal development insights |
| Journal | Optional reflections and notes |
| Mood | Optional emotional check-ins |
| AI Mentor | Optional intelligent assistant |
| Settings | Privacy, backup, and customization |

Final navigation and screen hierarchy should be established during UX design.

## 6. Dashboard

**Selected approach: Balanced Command Center.**

The dashboard combines:
- Character level, XP, and rank.
- Today's habits and quests.
- Goal progress.
- Selected life-area development.
- Recent achievements.
- Fantasy-world updates.
- Recommendations and progress insights.

The dashboard must be mobile-first, clean, customizable, and not overwhelming. Users should be able to understand their next useful actions without being forced into a separate calendar or time-blocking planner.

## 7. Habit Builder and Tracker

The habit system is a core feature.

### 7.1 Habit creation and management

Provide three creation methods:
- Guided habit creation.
- Manual habit creation.
- Optional AI-assisted habit planning.

Users can add, edit, pause, resume, archive, and delete habits.

Each habit can include:
- Name and description.
- Associated life area.
- Schedule: daily, weekly, or custom.
- Difficulty.
- Target.
- Tracking method.
- Reminder settings.
- Optional notes.

### 7.2 Adaptive tracking

Each habit receives a tracking method appropriate to its nature. Examples:

| Habit | Suitable tracking |
|---|---|
| Reading | Pages or minutes |
| Exercise | Duration, sets, or repetitions |
| Drinking water | Quantity |
| Meditation | Minutes |
| Studying | Focused time |
| Sleep | Hours |
| General routine | Completion status |

Users can change a habit's tracking method when needed.

### 7.3 Habit difficulty and safety

Users control habit difficulty and can ask EVOLVE for help adjusting it. Recommendations must be gradual, achievable, and sensitive to available time, resources, ability, and circumstances. EVOLVE must not assign impossible tasks or disrupt real-world responsibilities.

Habit-building recommendations should focus on manageable behaviors. They must not turn major decisions—such as starting a company, buying stocks, or making a major purchase—into routine habit assignments.

### 7.4 Habit recovery

**Selected approach: Recovery system.**

When a user misses a habit:
- Encourage a restart without blame.
- Offer a smaller, manageable next action when appropriate.
- Help rebuild consistency gradually.
- Never shame the user.
- Never impose forced catch-up tasks.
- Never deduct XP for a missed habit.

### 7.5 Streaks and consistency

Track both:
- Daily streaks: consecutive successful days.
- Weekly consistency: how regularly the user completes a habit across the week.

A missed day must not erase historical progress or weekly consistency records. The recovery system should remain more important than maintaining a perfect streak.

### 7.6 Reminders

- Users choose their initial reminder times.
- Basic user-controlled notifications are supported.
- After 30 days of relevant history, optional AI-assisted smart reminders may analyze patterns and suggest more suitable times.
- AI may set or change reminder times only with explicit user permission.
- Users can edit or disable reminders at any time.
- A missed habit must not be interpreted as proof that the user is available.

### 7.7 Habit rewards

Meaningful habit completion can contribute to:
- XP.
- Character attributes.
- Achievements and titles.
- Character progression.
- Fantasy-world evolution.

Rewards should reflect genuine effort, difficulty, consistency, and meaningful progress. Repetitive or meaningless actions must not become an easy XP-farming method.

## 8. Goals system

**Selected approach: Fully user-managed.**

Users create, edit, organize, pause, complete, and delete their own goals. AI must not autonomously create or change goals.

Goals use two connected structures:

**Time horizon**
- Short-term.
- Medium-term.
- Long-term.

**Hierarchy**
- Main goal.
- Milestones.
- Smaller tasks.

Users control deadlines and priorities. EVOLVE tracks progress and can connect goals to relevant habits and quests. Any optional AI suggestions must remain suggestions and require user approval before changing user data.

## 9. Quest system

**Selected approach: Hybrid.**

EVOLVE recommends personalized quests while allowing users to create and manage their own quests.

Potential quest types:
- Daily quests.
- Weekly quests.
- Personal development quests.
- Learning quests.
- Habit-related quests.
- Goal milestones.
- Special achievement quests.

Users can create, edit, skip, and remove quests. Recommendations can use selected life areas, goals, habits, and progress. Quest difficulty and XP must reflect realistic effort and importance. Repetitive actions must not provide a simple way to farm XP.

## 10. Character and RPG progression

Every user has a persistent RPG character.

### 10.1 Character profile

- Character name and avatar.
- Level and XP.
- Rank.
- Attributes.
- Achievements and titles.
- Completed journeys.
- Progression history.

### 10.2 Attributes

Potential attributes include:
- Strength.
- Intelligence.
- Discipline.
- Wisdom.
- Creativity.
- Endurance.
- Social ability.

The final attribute list and reward calculations must be defined during game-system design. Attributes should represent in-app development signals, not medical or scientifically validated assessments of a person's worth or abilities.

### 10.3 Rank progression

Ranks are awarded automatically when users meet progression thresholds. An illustrative hierarchy is:

**F → E → D → C → B → A → S → SS → SSS**

Exact thresholds and rank names remain subject to balancing.

### 10.4 Journey completion and rebirth

When a user completes all defined requirements of a journey:
1. EVOLVE announces journey completion.
2. The completed journey is preserved.
3. Previous achievements, stats, titles, and history remain in the legacy record.
4. A new personalized journey begins at Level 1.
5. New progression requirements are established.
6. The fantasy story evolves to reflect the next chapter.

Journey completion means fulfilling defined requirements, not achieving perfection in real life. The transition must be transparent and must never delete the user's legacy.

## 11. Living Fantasy Universe

The fantasy universe is a major differentiating feature. It is connected to real-life development.

The user reads a personalized story that evolves as they make progress. This is a reader-style experience, not a separate kingdom-management game.

### 11.1 Three layers

**Great Kingdoms — Shared world**
- One common universe and core lore for all users.
- Shared kingdoms, history, factions, guilds, locations, and world events.
- Establishes a consistent fantasy setting.

**Personal Kingdoms — Unique world**
- Each user receives a personalized kingdom and story.
- It evolves according to goals, achievements, habits, quests, and development.
- The user's fictional role may evolve—for example, adventurer, guild leader, prince, king, or legendary hero—according to story progression.

**Hidden Realms — Exclusive discoveries**
- Unlock through significant milestones and achievements.
- Contain special chapters, locations, lore, and rewards.
- Reward meaningful progress rather than repetitive activity.

### 11.2 Story experience

- Reader-style experience with automatically generated chapters.
- No interactive story choices or kingdom-management gameplay.
- Chapters remain saved in a story library.
- Users read at their own pace.
- New chapters reflect real-life progress.
- AI-generated content is optional, with a fallback experience when AI is unavailable.

Fantasy status is fictional and must never be presented as a real-world qualification, achievement, or financial/social status.

## 12. Learning and Skill Development

**Selected approach: Habit tracking plus dedicated learning modules.**

Potential capabilities:
- Create learning paths.
- Add subjects and skills.
- Break learning objectives into milestones.
- Track lessons, practice, and study sessions.
- Record learning progress.
- Connect learning activities to habits and quests.
- Award XP and achievements for meaningful progress.

Support different kinds of development, not only academic education. Content sources, curriculum scope, and any content licensing requirements must be decided before launch.

## 13. Optional Journal and Mood Tracking

### 13.1 Journal

Journal is optional. Potential capabilities:
- Daily entries.
- Personal reflections.
- Notes about achievements and experiences.
- Searchable history.
- Optional connections to habits and goals.

### 13.2 Mood and emotional check-ins

Mood tracking is optional and user-controlled:
- Optional mood history and patterns.
- No forced emotional check-ins.
- Any AI analysis requires explicit permission.
- Users must be able to use EVOLVE normally without recording mood information.

Mood and journal data should receive appropriate privacy protections.

## 14. AI Mentor

**Selected approach: Full optional AI mentor, with user approval for important changes.**

EVOLVE must remain useful when AI is disabled or unavailable.

When enabled, AI may:
- Analyze development progress.
- Review habits and consistency.
- Recommend realistic improvements.
- Help users overcome habit difficulties.
- Explain progress and patterns.
- Assist with learning.
- Recommend quests.
- Generate personalized fantasy chapters.
- Help users understand strengths and improvement opportunities.

### AI control rules

- Users can enable or disable AI.
- Users decide what information can be shared with AI.
- AI cannot force habit changes.
- AI cannot autonomously change important goals or life decisions.
- Important changes require user approval.
- AI must respect available time, circumstances, and resources.
- AI must not recommend unrealistic tasks or major financial/business decisions as ordinary habit-building assignments.
- AI provider credentials and secret keys must never be exposed in frontend code.
- Core functionality must have non-AI fallbacks.

AI is an assistant, not the owner of the user's life.

## 15. Analytics and Progress

**Selected approach: Adaptive analytics.**

The default view should be simple, with detailed views available when requested.

Basic analytics:
- Overall development progress.
- XP earned.
- Character level.
- Habit completion.
- Quest completion.
- Goal progress.
- Life-area development.

Advanced analytics:
- Historical trends.
- Habit consistency.
- Daily and weekly performance.
- Learning progress.
- Attribute development.
- Strengths and improvement opportunities.
- Journey completion history.

Analytics should provide constructive insights rather than make users feel inadequate.

## 16. Social Experience and Privacy

**Selected approach: Completely private, solo experience.**

- No mandatory public profile.
- No friend system.
- No public leaderboards.
- No social competition.
- No required community participation.
- Personal progress remains private by default.

The shared Great Kingdoms universe means common fictional lore, not shared personal user data.

## 17. Data, Storage, Offline Functionality, and Backup

### 17.1 Storage strategy

**Selected approach: Local-first with optional cloud backup.**

- Store core application data locally.
- Use IndexedDB for structured local data.
- Cloud backup and synchronization are optional and only enabled by the user.
- Users control data sharing and backup preferences.
- Do not require an account for local-only use unless a later technical or commercial requirement is explicitly approved.

Cloud backup requires a secure service and appropriate account/data handling. It must not be silently enabled.

### 17.2 Offline support

Core functionality should work offline, including:
- Character information.
- Habits.
- Goals.
- Quests.
- Progress tracking.
- Local journal entries.
- Story library.
- Achievements and historical records.

AI services and cloud operations require an internet connection. Offline changes should be queued safely for synchronization when available.

### 17.3 Backup and recovery

- Manual backup and restore.
- Optional cloud backup.
- Data validation before restoring.
- Recovery from corrupted or incomplete backups.
- Clear indication of the latest successful backup.
- Conflict handling before cloud synchronization.
- Local data must not be silently overwritten by cloud data.

## 18. Monetization

**Selected approach: Subscription-based model.**

Possible packaging for validation:
- **Free:** Basic personal development experience.
- **Premium:** Expanded development tools and customization.
- **AI Premium:** Higher AI usage and advanced AI capabilities.

These are packaging concepts, not finalized tiers, prices, or entitlements.

Commercial principles:
- Core habit and progression functionality should remain useful without AI.
- Subscription must not make users lose access to their own data.
- Users should be able to export their data.
- AI costs and usage limits should be transparent.
- Pricing and regional affordability must be validated.
- Payment, entitlement, and subscription validation must be handled securely; never trust frontend-only subscription checks.

## 19. Technical Requirements

### 19.1 Recommended technical foundation

The current project direction is:
- Frontend: React + TypeScript.
- Local data: IndexedDB.
- Application format: Progressive Web App (PWA).
- Hosting: Cloudflare.
- AI: Optional external AI service.
- Cloud backup: Optional service, only when enabled.

Preserve the existing project architecture and working functionality. Do not regenerate the entire application when implementing a new module.

### 19.2 Design requirements

- Mobile-first.
- Black background.
- White typography.
- No blue or purple in the core visual identity.
- Clean, readable interface.
- Lightweight and responsive.
- Optimized for low-end Android devices.
- Minimal animations and efficient rendering.
- Accessible touch targets.
- Responsive layouts for larger screens.

### 19.3 Engineering requirements

- Modular architecture.
- Reusable components.
- Typed data models.
- Reliable local data persistence.
- Safe import/export.
- Offline support.
- Error handling and recovery.
- Automated tests for critical progression and data logic.
- Secure AI integration without exposing provider secret keys in frontend code.
- Versioned data schemas and safe migrations.
- Clear separation between core local features and optional network services.

### 19.4 Initial logical data entities

| Entity | Purpose |
|---|---|
| UserProfile | Local user identity and preferences |
| LifeArea | Selected development areas |
| Character | RPG character and attributes |
| Journey | Current and completed journeys |
| Habit | Habit definitions |
| HabitLog | Individual habit records |
| Goal | User-created goals |
| Milestone | Goal milestones |
| Quest | Development missions |
| QuestLog | Quest completion records |
| Achievement | Unlocked achievements |
| Story | Fantasy universe and lore |
| StoryChapter | Saved chapters |
| JournalEntry | Optional journal records |
| MoodEntry | Optional mood records |
| LearningPath | Learning objectives |
| LearningActivity | Learning progress |
| Reminder | Notification configuration |
| BackupMetadata | Backup history and state |

These are logical entities, not finalized database schemas. Their fields, relationships, indexes, validation rules, and migrations must be designed against the existing codebase.

## 20. Development Roadmap

Development must be incremental. Audit the current foundation before each phase, preserve working code, and implement only the next agreed set of files and features.

### Phase 1 — Foundation
- Project architecture and navigation.
- Onboarding.
- User profile and life areas.
- Character creation.
- Local data persistence.
- Dashboard foundation.

### Phase 2 — Habit Engine
- Habit creation and management.
- Adaptive tracking.
- Habit history.
- Reminders.
- Streaks and recovery.
- Habit XP rewards.

### Phase 3 — Goals and Quests
- Goal hierarchy.
- Milestones and tasks.
- Quest recommendations.
- Quest management.
- Progress tracking.

### Phase 4 — RPG Progression
- XP calculation engine.
- Character attributes.
- Levels and automatic ranks.
- Achievements and titles.
- Journey completion and rebirth.

### Phase 5 — Fantasy Universe
- Shared world lore.
- Personal kingdoms.
- Story library.
- Automatic story progression.
- Hidden realms and unlocks.

### Phase 6 — Learning and Personal Development
- Learning paths.
- Skill tracking.
- Optional journal.
- Optional mood tracking.
- Analytics.

### Phase 7 — AI Mentor
- Optional AI configuration.
- Progress analysis.
- Habit recommendations.
- Learning assistance.
- Story generation.
- Permission and approval controls.

### Phase 8 — Reliability and Launch
- Offline testing.
- Backup and restore.
- Optional cloud synchronization.
- Security and privacy checks.
- Performance optimization.
- Subscription infrastructure.
- Release testing.

This is a proposed implementation order, not a requirement to deliver every feature in one release.

## 21. Non-functional Requirements

| Area | Requirement |
|---|---|
| Performance | Fast on low-end Android |
| Responsiveness | Mobile-first, adaptable layouts |
| Reliability | No lost progress after app restart |
| Offline | Core functionality remains available |
| Privacy | Private by default |
| Security | Protect personal data and AI credentials |
| Maintainability | Modular, documented code |
| Accessibility | Readable text and usable controls |
| Recovery | Safe backup and restoration |
| Scalability | Add future modules without rewriting the foundation |

## 22. Core Acceptance Criteria

The foundation should not be considered complete until:
1. A user can finish onboarding and create a character.
2. Users can select, add, and remove life areas.
3. Users can create and manage habits.
4. Every habit supports an appropriate tracking method.
5. Habit completion and recovery work correctly.
6. XP is awarded accurately without duplicate rewards.
7. Character progression is persistent.
8. Users can create and manage goals manually.
9. Quests connect correctly to development progress.
10. The fantasy story reflects genuine milestones.
11. Offline data remains available after closing and reopening the app.
12. Backup and restore work safely.
13. AI can be disabled without breaking core functionality.
14. No feature silently changes important user decisions.
15. The interface remains usable on low-end mobile devices.

## 23. Detailed Design Decisions Still Required

The core product direction is established, but the following need detailed design during the relevant development phase:
- Exact XP formula and anti-farming rules.
- Level thresholds and rank requirements.
- Attribute calculation and balancing.
- Journey completion requirements.
- Quest generation and recommendation rules.
- Fantasy universe lore and story-generation rules.
- AI provider, usage limits, and subscription costs.
- Cloud backup provider and conflict resolution.
- Subscription prices, tiers, and payment providers.
- Learning content sources and curriculum structure.
- Notification permissions and supported device behavior.

These are implementation decisions, not reasons to delay building the foundation.

## 24. Scope Boundaries

Not part of the initial product:
- Public social networks.
- Friends and leaderboards.
- Multiplayer RPG battles.
- Kingdom-management simulation.
- Mandatory AI.
- Mandatory cloud accounts.
- Mandatory journal or mood tracking.
- A separate daily calendar or time-blocking planner.
- AI making major life or financial decisions.

## 25. Final Product Definition

EVOLVE is a private, mobile-first human development system that connects real-life habits, goals, learning, quests, and measurable progress with RPG character progression and a personalized living fantasy universe.

Users develop themselves at their own pace. Their actions build habits, habits support goals, progress earns rewards, and their fantasy world evolves alongside their real journey.

**AI is optional. Progress is personal. The user stays in control.**

---

**Document note:** This PRD records the confirmed product decisions and a proposed development roadmap. It is the product-level source of truth; detailed technical specifications and implementation tasks should be created phase by phase after auditing the existing repository.
