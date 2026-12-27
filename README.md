# OYL — Own Your Life

**Your Personal Life Operating System.**

OYL is a Personal Life Operating System that connects real-life goals, habits, practical development, adaptive knowledge, and measurable progression with a unique living fantasy story shaped by each user's interests and actions.

> Real-life progress comes first. The game layer makes progress visible and motivating; it never replaces real life.

## Product direction

OYL combines four connected systems:
- **Life OS:** a private place to organize goals, habits, priorities, and personal development.
- **Real-life progression:** effort earns transparent XP while demonstrated ability is assessed separately.
- **Adaptive development:** contextual knowledge, simulated practice, optional real-world application, and feedback—not mandatory courses.
- **Living fantasy story:** a unique world, evolving character, persistent relationships, and optional character conversations shaped by the user's real journey.
- **Optional AI mentor:** practical guidance and in-world mentorship that never takes control away from the user.

## Core principles

- Private by default; local-first and offline-capable.
- No mandatory account or AI dependency for core use.
- Users own their goals, habits, data, and decisions.
- No shame, punishment, XP loss, or forced catch-up for missed habits.
- Recommendations must be realistic and respect time, ability, money, and responsibilities.
- Story consequences are fictional and non-punitive; story generation never fabricates real-life progress.
- XP measures effort; competency requires evidence of ability.
- Export and restore must protect user data.
- Measure meaningful progress, not time spent in the app.

## Visual direction

The approved homepage direction is **Modern Dashboard (Concept 2)**: a modern light interface with white/off-white surfaces, black typography, restrained red accents, and selective glassmorphism. Daily productivity remains practical and readable; the optional fantasy world can be more atmospheric without changing the core identity. See [Design System](./docs/DESIGN-SYSTEM.md).

This is an approved design direction, not a claim that the current app UI has already been redesigned.

## Current technical foundation

- React + TypeScript + Vite
- Tailwind CSS
- IndexedDB local persistence
- Progressive Web App shell and service worker
- Existing modules for dashboard, habits, goals, missions, learning, fitness, skills, finance, analytics, and profile

The presence of a module does not mean it has passed production-readiness testing. See the roadmap and audit plan before treating any capability as complete.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Product documentation

- [Product Requirements](./docs/PRD.md)
- [MVP Definition](./docs/MVP.md)
- [Development Roadmap](./docs/ROADMAP.md)
- [Next Update](./docs/NEXT-UPDATE.md)
- [Product Strategy](./docs/PRODUCT-STRATEGY.md)
- [Living World Simulation](./docs/LIVING-WORLD-SIMULATION.md)
- [Persistent Memory Architecture](./docs/PERSISTENT-MEMORY-ARCHITECTURE.md)


### Living World Bible

The fantasy civilization is documented separately from the app's implementation:
- [World Bible Index](./docs/world/README.md)
- [World Foundations & Ancient History](./docs/world/WORLD-FOUNDATIONS-AND-ANCIENT-HISTORY.md)
- [Kingdoms & Laws](./docs/world/KINGDOMS-AND-LAWS.md)
- [Economy & Currency](./docs/world/ECONOMY-AND-CURRENCY.md)
- [Academies & Guilds](./docs/world/ACADEMIES-AND-GUILDS.md)
- [Families & Houses](./docs/world/FAMILIES-AND-HOUSES.md)
- [Races & Society](./docs/world/RACES-AND-SOCIETY.md)
- [Important Characters & Admin Steward](./docs/world/CHARACTERS-AND-ADMIN-STEWARD.md)
- [Admin Panel Specification](./docs/world/ADMIN-PANEL-SPEC.md)

These are initial worldbuilding specifications, not implemented application features. Canon and character continuity must be persisted using the [Persistent Memory Architecture](./docs/PERSISTENT-MEMORY-ARCHITECTURE.md).

## MVP focus

The first release should prove one dependable loop:

1. Choose the life areas that matter.
2. Create a personal goal.
3. Build a manageable habit.
4. Complete or adjust a useful quest.
5. Track progress and earn fair XP.
6. Keep data safe on the user's device.

The full living-world simulation, AI character interaction, adaptive knowledge engine, cloud sync, subscriptions, and advanced analytics are later phases. Before AI-generated story and character conversations launch, OYL must implement persistent, exportable life and world memory so continuity never depends on a temporary AI chat context. Build them incrementally after the core data and progression systems are reliable.

## Status

OYL is under active development. Build, lint, accessibility, offline behavior, persistence, backup/restore, and progression integrity must be verified before a public production launch.
