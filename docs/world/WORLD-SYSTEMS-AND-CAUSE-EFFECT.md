# Aetheria — Interconnected World Simulation & Cause-and-Effect

**Status:** Proposed system specification.  
**Purpose:** Prevent the world from feeling like disconnected lore pages. Define how geography, economy, politics, ecology, institutions, and characters affect one another.

## 1. Core principle

Aetheria should behave as a connected world, not as a list of features. A meaningful event can change several systems, but every change needs a plausible causal path and a recorded event.

Example:
A severe storm damages a coastal harbour:
1. Ships are delayed.
2. Food and material deliveries arrive late.
3. Market prices and port revenues change.
4. Merchant houses negotiate emergency credit.
5. The Sea Council debates repair funding.
6. Sailors and dock workers face lost wages or dangerous work.
7. Rival ports may gain trade.
8. The event remains in local memory and future policy.

AI may narrate these consequences, but deterministic world records and validated rules determine what actually changes.

## 2. World state layers

Maintain separate but linked records:
- Geography and environment.
- Settlements and infrastructure.
- Population groups and civilian livelihoods.
- Kingdoms, laws, and political offices.
- Families, titles, estates, and succession.
- Economy, resources, prices, and trade routes.
- Magic, technology, and institutions.
- Factions, relationships, and knowledge.
- Characters, routines, commitments, and personal goals.
- Quests, expeditions, ruins, creatures, and discoveries.
- Historical events, rumours, secrets, and sources.

Never store the whole world as one unstructured AI-generated summary.

## 3. Event model

Every state-changing event requires:
- Unique event ID and event type.
- In-world date and location.
- Initiating actor and affected entities.
- Preconditions and evidence.
- Actions and outcomes.
- Direct and indirect effects.
- Resource or relationship changes.
- Public knowledge, private knowledge, and secret truth.
- Source/provenance and confidence.
- Canon status and creator approval where required.
- Reversal or correction event if later amended.

Events should be append-only. Corrections create new records rather than silently erasing history.

## 4. Causal links

Represent effects as explicit links:
- Cause event → affected system.
- Affected system → changed state.
- Changed state → new opportunity, pressure, or risk.
- Character/faction response → subsequent event.

Do not simulate every theoretical consequence. Resolve only changes relevant to the current world scale, user actions, active region, and enabled simulation mode.

## 5. Character agency

Characters and factions need:
- Goals and priorities.
- Resources and constraints.
- Knowledge and beliefs.
- Relationships and obligations.
- Current commitments and location.
- A decision policy appropriate to their personality and role.

An AI can propose a decision, but the world engine validates whether the actor has authority, information, resources, and opportunity. Important irreversible outcomes require creator/user approval according to product settings.

## 6. Time and simulation

Default: world time pauses when the user is inactive. If the user enables simulation:
- Show the time interval being simulated.
- Use bounded event batches.
- Respect character schedules and travel durations.
- Do not create major irreversible events without explicit permissions.
- Provide a reviewable summary and event ledger.
- Allow rollback through a verified snapshot, while retaining audit history.

## 7. Simulation invariants

- No money appears without a source.
- No army moves without personnel, supplies, routes, and authority.
- No character knows information without a knowledge path.
- No title changes without a lawful or recorded basis.
- No creature appears outside a plausible habitat or established migration.
- No spell ignores its source, form, cost, limits, and counterplay.
- No settlement survives without food, water, trade, or local production.
- No faction changes loyalty without a motive and event.
- No historical fact changes without a canon revision.
- No AI-generated suggestion becomes canon silently.

## 8. Playability test

A playable region is ready only when:
- It has a map and travel routes.
- Its settlements have services and livelihoods.
- Its laws and authorities are known.
- It has at least three factions with distinct goals.
- It has a small cast with independent motivations and knowledge boundaries.
- Its economy has basic goods, services, and plausible prices.
- It has local ecology, hazards, and at least one exploration site.
- It supports non-combat, social, investigative, and combat choices.
- Player actions create persistent, inspectable consequences.
- Backup, export, and restore preserve all records.
