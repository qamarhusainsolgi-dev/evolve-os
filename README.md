# OYL — Own Your Life

**Your Personal Life Operating System.**

OYL helps people build a life they choose through manageable habits, user-owned goals, practical quests, learning, and RPG-inspired progression.

> Real-life progress comes first. The game layer makes progress visible and motivating; it never replaces real life.

## Product direction

OYL combines three ideas:
- **Life OS:** a private place to organize personal development.
- **Real-life RPG:** progress earns transparent character experience and achievements.
- **Optional AI mentor:** guidance and suggestions that never take control away from the user.

## Core principles

- Private by default; local-first and offline-capable.
- No mandatory account or AI dependency for core use.
- Users own their goals, habits, data, and decisions.
- No shame, punishment, XP loss, or forced catch-up for missed habits.
- Recommendations must be realistic and respect time, ability, money, and responsibilities.
- Export and restore must protect user data.
- Measure meaningful progress, not time spent in the app.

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

## MVP focus

The first release should prove one dependable loop:

1. Choose the life areas that matter.
2. Create a personal goal.
3. Build a manageable habit.
4. Complete or adjust a useful quest.
5. Track progress and earn fair XP.
6. Keep data safe on the user's device.

AI, cloud sync, subscriptions, advanced analytics, and a large fantasy story system come later—only after the core loop is reliable and useful.

## Status

OYL is under active development. Build, lint, accessibility, offline behavior, persistence, backup/restore, and progression integrity must be verified before a public production launch.
