# OYL — Next Update Plan

**Update:** 01  
**Title:** Data Safety and MVP Reliability  
**Status:** Data-safety implementation remains the next engineering priority; expanded product vision is documented but not implemented  
**Parent documents:** [PRD](./PRD.md) · [MVP](./MVP.md) · [Roadmap](./ROADMAP.md) · [Product Strategy](./PRODUCT-STRATEGY.md)  
**Audit:** [Repository Audit](./AUDIT-2026-12-27.md)

## Objective

Fix the highest-risk reliability problems in the existing OYL application before expanding features. This is a focused safety update, not a rebuild or visual redesign. The Modern Dashboard visual direction (Concept 2) is now approved and documented in [Design System](./DESIGN-SYSTEM.md); implementing that visual direction is a later scoped task after the data-safety baseline is verified.

## Confirmed findings

1. **IndexedDB load failure can look like a first-time user.** `loadSnapshotFromIndexedDB` catches every error and returns a new empty snapshot. The application then marks loading complete and its persistence effect can save that empty snapshot. This creates a data-loss risk if a returning user's database cannot be read temporarily.
2. **Persistence failures are hidden.** The context catches IndexedDB save errors without surfacing a storage status. The UI can appear usable while changes are not safely persisted.
3. **Backup import validation is too shallow.** Import currently checks only that the parsed value has an `attributes` array, then shallow-merges it with defaults. It does not validate the complete snapshot shape, field types, supported schema version, or cross-record consistency before saving.
4. **XP helper return value needs review.** `awardXp` assigns its return flag inside a React state updater and returns it immediately. React may execute the updater later, so callers may receive a stale result. Inspect all call sites before changing its contract.
5. **First-run experience needs verification.** The current application shell starts at the dashboard; the approved lightweight welcome/profile/life-area onboarding flow is not yet confirmed in the implementation.

## Part A — Reproduce and baseline

- Run `npm ci`, `npm run build`, and `npm run lint` in a real project environment.
- Inspect all callers of `awardXp`.
- Verify current fresh-install, returning-user, offline, reload, and storage-failure behavior.
- Verify duplicate XP protection for habit and mission events.
- Test export/import with valid, malformed, incomplete, unsupported-version, and oversized JSON.
- Record actual results; do not claim tests passed unless they ran.

## Part B — Safe fixes

1. Distinguish a genuinely empty first install from an IndexedDB read/open failure.
2. Never persist a fallback empty snapshot after a storage read error.
3. Surface storage failures and keep the user's current in-memory state intact.
4. Add complete runtime backup validation and supported-version checks before any write.
5. Make import atomic: invalid data must leave current data untouched.
6. Fix `awardXp` result semantics based on verified call sites.
7. Add focused regression tests for each corrected behavior.

## Part C — Verification

- Production build passes.
- Lint passes or remaining issues are documented.
- Tests cover first install, returning user, read failure, write failure, duplicate XP, valid import, invalid import, and restore.
- No existing IndexedDB/localStorage keys are renamed as part of the brand change.
- No existing user data is deleted or silently replaced.
- Mobile layout remains usable on narrow screens.

## Out of scope for Update 01

- No AI API integration.
- No cloud sync or account system.
- No subscriptions or payment processing.
- No living-world simulation implementation.
- No adaptive knowledge or competency engine implementation.

The future product direction is specified in [Living World Simulation](./LIVING-WORLD-SIMULATION.md), with mandatory continuity requirements in [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md). Keep Update 01 focused; do not introduce the new memory stores or story schema until the existing data foundation is safe. When memory implementation begins, use explicit schema versioning, migrations, atomic writes, and full backup/restore coverage.
- No broad UI redesign.
- No deletion of existing modules.
- No database key rename or destructive schema migration.

## Completion report

Record files changed, migration impact, exact commands, test results, known limitations, and the next smallest update. Only move to onboarding and dashboard refinement after data safety is verified.

## Living World scope commitment

The Aetheria World Bible has been created under [docs/world](./world/README.md). Treat it as an approved initial product direction and provisional canon reference, not as implemented functionality. The Living World is a core OYL development track and must be included in the roadmap after the current data-safety update.

The next engineering task remains Update 01: fix IndexedDB read/write failure handling, validated atomic backup restore, XP result semantics, and regression coverage. Do not mix world-system implementation into Update 01. Once the safety gate passes, begin W0 (world schemas, stable IDs, canon registry, event ledger and backup coverage), then deliver one coherent playable region and expand incrementally.

Every future world feature must preserve kingdom-specific law, magic limits, economic consistency, character agency, family/relationship continuity, hidden-knowledge boundaries, event provenance, and Admin audit history. AI-generated content is a proposal until validated and accepted. The private Admin Panel must never be confused with the protagonist's in-world legal authority.
