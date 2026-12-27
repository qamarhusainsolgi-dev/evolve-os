# OYL Product Strategy

**Product:** OYL — Own Your Life  
**Category:** Personal Life Operating System  
**Positioning:** A private, mobile-first personal development system with real-life RPG progression and an optional AI mentor.

## Product thesis
People do not need another app that fills their day with tasks. They need a calm, trustworthy system that helps them choose what matters, take manageable actions, and see meaningful progress over time. OYL connects goals, habits, learning, quests, reflection, and character progression. Success means progress in real life—not more screen time.

## Initial audience
Start with students and young adults who want more structure, consistency, learning progress, and personal direction. Keep the product inclusive so it can expand to a broader audience.

## Product pillars
1. **Life direction:** user-selected life areas and user-owned goals.
2. **Daily action:** flexible habits and manageable quests.
3. **Visible growth:** transparent XP, attributes, achievements, and history.
4. **Reflection:** optional journal and mood check-ins.
5. **Guidance:** optional AI suggestions with clear consent and approval.
6. **Adaptive development:** contextual knowledge, simulated practice, real-world application, feedback, and evidence-based skill growth.
7. **Living story:** a unique fantasy world shaped by the user's goals, interests, actions, and character relationships.
8. **Persistent memory:** durable achievement history, world canon, event ledger, character and relationship memory, and reliable AI context retrieval.
9. **Trust:** local-first storage, offline core, export/restore, and privacy controls.

## Non-negotiable principles
- Real life comes before app engagement.
- Never shame, punish, or deduct XP for missed habits.
- No forced streak recovery or catch-up workload.
- Never assign major life decisions as routine tasks.
- AI suggestions do not silently change goals, schedules, or personal data.
- Users can add, edit, pause, archive, and delete their own records.
- Core features must not depend on a paid AI API or cloud account.
- No public social feed, leaderboard, or competitive pressure in the core product.
- Do not infer diagnoses or personal worth from app statistics.

## MVP: one complete loop
A new user must be able to start without an account, select life areas, create goals and habits, track completion/quantity/duration, complete useful quests, earn eligible XP once, review progress, retain data after reopening, and safely export/restore a backup.

## Scope discipline
**MVP:** onboarding, local profile, life areas, dashboard, habits, goals, simple quests, fair progression, basic insights, safe local persistence, export/restore.

**Later:** adaptive AI mentor, personalized living-world simulation, character interaction, contextual knowledge and skill assessment, cloud sync, subscriptions, and advanced analytics. Avoid building a large mandatory course library or public social features.

Existing modules should be audited and selectively integrated. Do not delete useful work or present unfinished modules as production-ready.

## UX direction
- Mobile-first PWA, optimized for small screens and low-end Android devices.
- Calm, premium interface without visual clutter or excessive game decoration.
- Show a clear next action rather than an overwhelming wall of statistics.
- RPG language motivates but never replaces clear real-world labels.
- Keep onboarding short, skippable, and editable.
- Respect accessibility, readable contrast, and reduced motion.
- Approved visual direction: **Modern Dashboard (Concept 2)** — white/off-white surfaces, black typography, restrained crimson/coral red accents, neutral greys, and selective glassmorphism.
- Use glass as a hierarchy and emphasis tool, not a blanket treatment; keep dense information and long-form text on solid readable surfaces.
- Keep daily productivity clean and fast; reserve richer fantasy artwork and atmosphere for the optional world experience.
- Use Inter for UI and Cinzel sparingly for fantasy headings. Optimize blur, animation, and artwork for low-end mobile devices.
- See [Design System](./DESIGN-SYSTEM.md) for approved tokens and usage rules.

## Persistent memory principle

OYL—not the AI provider—owns the user's life history and story continuity. Keep structured, versioned records in local-first storage; treat AI summaries as rebuildable caches; validate generated changes against canonical state; and make complete history exportable. See [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md). This foundation is mandatory before AI-generated living-story features ship.

## Trust and data architecture
- Keep the existing IndexedDB data compatible during the rebrand.
- Storage read/write failures must be visible; never treat an error as permission to replace data with an empty snapshot.
- Validate imports completely before changing stored data.
- Never silently overwrite local data during restore.
- Confirm destructive actions.
- Add schema versioning and migrations before changing persisted structures.
- Never expose secrets in frontend bundles.

## Business model
Start with a useful free core. Consider premium only after repeated use demonstrates genuine value. Potential premium features include deeper analytics, optional AI usage, personalization, and opt-in cloud backup. Do not paywall data export, basic privacy controls, or access to users' own records. Delay subscriptions until retention and willingness to pay are validated.

## Success metrics
- First-session activation: user creates a first habit or goal.
- Meaningful return: user records progress on a separate day.
- Week-one and week-four retention.
- Habit follow-through and recovery after missed days.
- Correct one-time XP awards.
- Backup export and restore success.
- Data-loss incidents, crashes, and accessibility defects.

Do not optimize for screen time, notification opens, or perfect streaks.

## Delivery strategy
1. Audit current implementation and record real behavior.
2. Fix data safety, persistence, backup/restore, and progression integrity.
3. Simplify onboarding and dashboard around the core loop.
4. Validate MVP with a small group of real users.
5. Improve retention and usability using observed feedback.
6. Add the living story in small slices: deterministic event mapping, persistent story state, pause/resume, then optional AI narrative and character interaction.
7. Add contextual knowledge, simulations, real-world practice, and evidence-based competency assessment without turning OYL into a course platform.
8. Add opt-in cloud and paid features only after trust and demand are demonstrated.

## Release rule
Every update must be small, reversible, tested, and documented. Never mark a feature complete because a screen exists. Report exact files changed, commands run, test outcomes, and known limitations.
