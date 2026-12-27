# OYL — Product Requirements Document

**Version:** 1.0  
**Status:** Core product decisions completed; detailed technical specifications remain phase-based  
**Product:** OYL  
**Category:** Personal Life Operating System and Adaptive Human Development Experience  
**Tagline:** Your Life. Your Journey. Your Progress.

---

## 1. Product vision

OYL is a private, mobile-first Personal Life Operating System that helps users transform their real lives through goals, habits, practical development, adaptive knowledge, and measurable progress. A unique living fantasy story evolves alongside each user's goals, interests, and actions.

OYL does not simply put a fantasy skin over a task tracker. It connects real-life development, contextual knowledge, practical skill-building, and an evolving personal story. The story reflects the user's journey; it never replaces real-world action.

OYL combines:
1. A Personal Life Operating System.
2. A habit tracker and habit builder.
3. A real-life RPG progression system.
4. An optional AI mentor.
5. A personalized, evolving fantasy story.

**Core principle:** Real-life progress drives character progression and fantasy-world evolution.

OYL is not simply a habit tracker, task manager, chatbot, or separate fantasy game. These systems should work together as one coherent personal development experience.

## 2. Target audience

OYL is intended for everyone: students, working professionals, creators, entrepreneurs, beginners, and people pursuing personal growth.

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
11. OYL must not pressure users into starting businesses, investing, making purchases, or taking other major life decisions as habit assignments.
12. Missing a habit is a normal interruption, not a personal failure.

## 4. Onboarding and first-time experience

The initial onboarding sequence:

1. **Welcome screen:** Introduce OYL and show a Get Started action.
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

The approved visual direction is documented in [Design System](./DESIGN-SYSTEM.md): Modern Dashboard with a white/off-white foundation, black typography, controlled red accents, and selective glassmorphism. Navigation and detailed screen hierarchy remain subject to usability validation.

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

### 6.1 Approved visual direction

**Selected concept: Modern Dashboard (Concept 2).** This is the balanced direction between the clean Minimal Glass concept and the immersive Fantasy Gateway concept.

- Use a white/off-white base, black/dark typography, neutral greys, and a restrained crimson/coral red accent.
- Use modern glassmorphism selectively for emphasis, floating controls, selected summary panels, and overlays; do not make every card translucent.
- Keep primary information on high-contrast, readable surfaces. Avoid placing long text over busy imagery or blur.
- Keep real-life productivity practical and immediately understandable. Fantasy content may use richer artwork and atmosphere while retaining the same red/white/black identity.
- Use Inter for interface text and Cinzel sparingly for fantasy titles.
- Design for narrow mobile screens, touch-friendly controls, reduced motion, and low-end Android performance.
- Treat the generated three-concept image as visual ideation, not production UI or proof of implementation.
- Detailed tokens and component guidance live in [Design System](./DESIGN-SYSTEM.md).

The selected direction is a product design decision; implementation remains subject to the roadmap and data-safety priority.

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

Users control habit difficulty and can ask OYL for help adjusting it. Recommendations must be gradual, achievable, and sensitive to available time, resources, ability, and circumstances. OYL must not assign impossible tasks or disrupt real-world responsibilities.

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

Users control deadlines and priorities. OYL tracks progress and can connect goals to relevant habits and quests. Any optional AI suggestions must remain suggestions and require user approval before changing user data.

## 9. Quest system

**Selected approach: Hybrid.**

OYL recommends personalized quests while allowing users to create and manage their own quests.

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
1. OYL announces journey completion.
2. The completed journey is preserved.
3. Previous achievements, stats, titles, and history remain in the legacy record.
4. A new personalized journey begins at Level 1.
5. New progression requirements are established.
6. The fantasy story evolves to reflect the next chapter.

Journey completion means fulfilling defined requirements, not achieving perfection in real life. The transition must be transparent and must never delete the user's legacy.

## 11. Living Fantasy Universe

The fantasy story is unique to each user. It is not a fixed plot with a few personalized names. Its setting, character identity, relationships, conflicts, opportunities, and chapters evolve from the user's selected goals, interests, preferences, and verified real-life actions.

The full rules are documented in [Living World Simulation](./LIVING-WORLD-SIMULATION.md). Persistent world memory and achievement history are mandatory foundations, specified in [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md).

### 11.1 Personal world and identity
- Each user receives a distinct story configuration and persistent world state.
- One primary current character identity provides narrative coherence, while multiple skills and interests can develop simultaneously.
- Character identity, responsibilities, career, and status may evolve as the user's real goals and progress change.
- Starting paths (student, merchant, creator, explorer, and others) are starting contexts, not permanent classes.
- Do not assume a user has started a business merely because they selected a business-related goal.

### 11.2 Real-life actions drive story events
- Map each approved real-life task, habit, milestone, or rest day to an appropriate fictional event.
- Preserve the meaning and completion state of the original action.
- Partial, skipped, rescheduled, and missed actions must be reflected accurately.
- AI must never fabricate completed real-life work or award real XP through story generation.
- Users who miss tasks can still read, explore, and interact with the world.

### 11.3 Living story and free interaction
- Chapters may be presented automatically in a reader-style experience.
- Users may freely initiate natural-language conversations with story characters.
- Introduce mentors, friends, rivals, teachers, family, guild members, and companions as appropriate.
- Characters retain consistent personalities and relationship histories.
- Character interaction is optional; no dialogue choice is mandatory to continue.
- Story arcs have coherent beginnings, developments, turning points, and resolutions.
- Preserve important events and unresolved threads in structured story memory.

### 11.4 Time and consequences
- Real-life calendar deadlines continue independently of app usage.
- Fictional story time pauses when the user is away or simulation is paused.
- Fictional deadlines do not expire during a paused simulation.
- Character aging happens gradually at meaningful milestones, not every task or calendar day.
- Missed actions may cause proportionate fictional setbacks, but never XP loss, humiliation, forced catch-up, permanent relationship destruction, character death, or irreversible dead ends.
- Returning users resume from saved state without a catch-up burden.

### 11.5 Free-time experience
Completing planned responsibilities may unlock celebration scenes or additional story moments, but OYL must not lock all fantasy enjoyment behind task completion. Reading, exploring, and optional character interaction remain available on difficult days and rest days.

Fantasy status is fictional and must never be presented as a real-world qualification, financial status, or social standing.

## 12. Adaptive Knowledge and Skill Development

**Selected approach: Hybrid knowledge discovery and hybrid skill development.** OYL is not a conventional course platform. It does not require users to complete video courses, lengthy lessons, or a fixed curriculum.

### 12.1 Knowledge discovery
OYL identifies relevant development areas using:
- The user's chosen goals.
- The user's stated interests and preferences.
- Evidence from user-approved tasks, answers, simulations, practical work, and reflections.

Users always retain final control and can accept, edit, prioritize, or reject suggestions.

### 12.2 Development loop
**Relevant knowledge → simulated practice → real-world application → feedback → gradual improvement.**

Knowledge is contextual and on demand:
- Explain a concept when it becomes relevant.
- Use concise explanations and practical examples.
- Offer deeper explanations when requested.
- Create realistic practice scenarios.
- Suggest manageable, optional real-world applications.
- Give constructive feedback and a next improvement.
- Adapt challenge difficulty to demonstrated progress and user preference.

External courses or resources may be used if the user chooses, but they are not mandatory and are not the core OYL experience.

### 12.3 Goal-relevant capability development
For a business-related goal, OYL may help users develop customer understanding, communication, sales, problem-solving, negotiation, decision-making, strategic thinking, basic financial literacy, planning, and leadership. For other goals, it identifies the capabilities relevant to that user's chosen direction.

OYL must not automatically instruct users to start a company, spend money, buy inventory, invest, or make major life decisions. Practical real-world exercises must be safe, proportionate, optional, and approved by the user.

### 12.4 Skill measurement
Keep effort and ability distinct:
- **XP / experience** represents eligible effort and practice.
- **Competency** represents demonstrated ability.
- **AI assessment** interprets evidence from answers, simulations, practical work, and reflections.
- **User control** allows review, correction, challenge, or hiding an assessment.

Illustrative competency stages: Beginner, Developing, Capable, Advanced, Expert. These are descriptive product indicators, not accredited qualifications or validated judgments of personal worth. Reading an explanation alone does not establish competence. If evidence is insufficient, OYL must say so rather than invent a rating.

The detailed rules are documented in [Living World Simulation](./LIVING-WORLD-SIMULATION.md).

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
- Users must be able to use OYL normally without recording mood information.

Mood and journal data should receive appropriate privacy protections.

## 14. AI Mentor

**Selected approach: Optional adaptive AI mentor, including an in-world story mentor.**

The mentor can be both a practical development guide and a persistent character inside the user's fantasy world. Its identity, role, personality, and teaching style should fit the user's story context (for example, academy professor, experienced merchant, master artisan, or trainer).

When enabled, AI may:
- Analyze user-approved progress and identify relevant development needs.
- Explain knowledge in context rather than forcing a course.
- Create realistic simulations and practical challenges.
- Give feedback on user attempts and suggest improvements.
- Recommend manageable next actions related to user-selected goals.
- Generate personalized story chapters and character dialogue.
- Remember approved story facts, character relationships, and unresolved narrative threads.
- Support the user when progress stalls without blame or pressure.

### AI control and evidence rules
- Users can enable or disable AI and control what data may be shared.
- Share only the minimum context needed for the current task.
- AI cannot silently change goals, schedules, tasks, or important personal data.
- Real-world tasks and major decisions require user approval.
- AI must respect available time, ability, resources, and responsibilities.
- AI cannot fabricate real-life task completion, skill evidence, or achievements.
- Story generation cannot modify real-life records or award XP.
- Competency assessments must cite the evidence considered and communicate uncertainty.
- AI must not present fictional mentor dialogue as professional medical, legal, or financial advice.
- Provider credentials must never be exposed in frontend code.
- Core tracking and saved story access must have non-AI fallbacks.

AI is a guide and storyteller, not the owner of the user's life.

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

Users have private, individually generated story worlds by default. Any future common lore may be used as optional background canon, but personal story state and progress remain private and separate.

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
| StoryChapter | Saved chapters and narrative snapshots |
| StoryEvent | Verified real-life event mapped to a fictional event |
| StoryCharacter | Persistent fictional character profile |
| CharacterRelationship | Relationship state and interaction history |
| StoryArc | Structured narrative arc and unresolved threads |
| StoryState | Story clock, pause state, current location, and continuity |
| SkillEvidence | User-approved evidence from practice and application |
| SimulationAttempt | Scenario prompt, user attempt, and feedback |
| CompetencyAssessment | Evidence-based, revisable skill assessment |
| KnowledgeInteraction | Contextual explanation and user feedback |
| JournalEntry | Optional journal records |
| MoodEntry | Optional mood records |
| LearningPath | Learning objectives |
| LearningActivity | Learning progress |
| Reminder | Notification configuration |
| BackupMetadata | Backup history and state |

These are logical entities, not finalized database schemas. Their fields, relationships, indexes, validation rules, and migrations must be designed against the existing codebase.

## 19A. Persistent memory requirement

OYL must maintain a durable, structured record of real-life achievements and the evolving fantasy world so AI can continue consistently across sessions, restarts, long breaks, and provider changes. The event ledger, world state, character profiles, relationships, important conversations, user corrections, and rebuildable AI context summaries must be stored separately with stable IDs and schema versions. AI summaries and chat transcripts are never the source of truth. See [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md) for required entities, event provenance, retrieval, validation, backup, and acceptance tests. This is mandatory before releasing AI-generated story chapters or persistent character conversations.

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
- Fantasy world canon, personalized world generation, structured story memory, and character-interaction rules.
- Story clock, pause/resume, fictional deadlines, and character-aging rules.
- Goal-to-knowledge mapping, simulation design, and competency evidence standards.
- AI provider, usage limits, and subscription costs.
- Cloud backup provider and conflict resolution.
- Subscription prices, tiers, and payment providers.
- Contextual knowledge sources, quality standards, and content safety rules.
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

OYL is a private, mobile-first Personal Life Operating System that connects real-life goals, habits, practical development, adaptive knowledge, and evidence-based skill growth with RPG progression and a unique living fantasy world shaped by each user's goals, interests, and actions.

Users develop themselves at their own pace. Their real actions drive measurable progress and shape a persistent fantasy story, while contextual knowledge, simulations, and feedback help them build capabilities that matter in their chosen direction.

**AI is optional. Progress is personal. The user stays in control.**

---

**Document note:** This PRD records the confirmed product decisions and a proposed development roadmap. It is the product-level source of truth; detailed technical specifications and implementation tasks should be created phase by phase after auditing the existing repository.

## 16. Living World is a core development pillar

The Aetheria Living World is an essential part of OYL's product identity and long-term development, not disposable flavour text or an optional cosmetic skin. OYL development must deliberately build the world systems defined in [World Bible](./world/README.md): kingdoms and jurisdiction-specific laws, currency and trade, academies, guilds, royal/noble/merchant/magical families, peoples and cultures, ancient history, magic rules, hidden realms, important characters, relationships, and the private Admin Panel.

The world must be persistent, internally consistent, explorable, and extensible. Its canon, entities, events, relationships, and timeline must be stored as structured versioned data using the [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md). AI narration is not the database and cannot silently rewrite canon.

**Development commitment:** After the existing data-safety foundation is secured, allocate explicit roadmap phases to the structured world foundation, world data and rules, protagonist and character systems, story continuity, and Admin Panel. Do not indefinitely defer the Living World as a vague future feature. Do not attempt to build every world subsystem in one release; ship coherent slices with tests and preserved data.

The user's requested protagonist concept (Margrave's heir, betrothed to a princess of a major rival kingdom) and Admin Steward permissions are documented in the World Bible. Names and provisional lore remain editable through an explicit canon workflow.
