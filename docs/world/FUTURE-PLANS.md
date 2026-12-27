# Aetheria — Future Worldbuilding and Development Plans

**Document ID:** `world_future_plans`  
**Status:** Planning roadmap; all future content remains proposed until reviewed and approved.  
**Scope:** Aetheria's worldbuilding, Greywatch March's playable slice, and the staged integration of the Living World into OYL.

This document records what should be built next, why it matters, dependencies, and completion criteria. It is a roadmap, not a promise that any listed feature is already implemented.

## 1. Guiding principles

1. Build a believable, interconnected world rather than a large collection of disconnected lore entries.
2. Establish a small playable region before expanding the whole continent.
3. Give ordinary residents independent lives, needs, relationships, knowledge, and agency.
4. Make every major change traceable to a cause and recorded event.
5. Keep established canon separate from provisional ideas, rumours, secrets, and unknowns.
6. The protagonist is important but is not the centre of every event or the automatic solution to every problem.
7. AI proposes and narrates; OYL's validated data and rules own persistent world state.
8. Protect user life-history data and world canon with reliable backups, export, restore, and recovery.
9. Do not copy existing anime settings, characters, names, signature powers, or plotlines. Learn from their craft, then create original systems.
10. Develop features in small, testable milestones. Do not build every system at once.

## 2. Priority roadmap

### Phase 0 — Protect OYL's foundation
**Priority:** Blocking prerequisite

- Complete the existing data-safety work: IndexedDB failure handling, safe imports, atomic restore, XP correctness, regression tests.
- Confirm that failed reads or writes cannot silently replace or erase user data.
- Verify build, lint, tests, offline behaviour, and low-end Android performance.
- Preserve existing working features; do not rebuild the app from scratch.

**Exit criteria:** Data can be loaded, changed, exported, restored, and recovered safely, with tests covering failure paths.

### Phase 1 — Structured Living World foundation
**Priority:** Critical

- Define versioned schemas for regions, settlements, routes, jurisdictions, characters, families, factions, institutions, items, quests, events, and world state.
- Create stable IDs and explicit canon-status fields.
- Implement an append-only world event ledger with causes, affected entities, timestamps, provenance, and reversibility/correction records.
- Define character knowledge boundaries and source provenance.
- Add world-canon validation and conflict detection.
- Add versioned export/import and backup/restore for world data.
- Keep AI-generated summaries as rebuildable caches, never the only copy of important history.

**Exit criteria:** A world fact or event can be created, validated, retrieved, corrected through a recorded revision, exported, and restored without losing continuity.

### Phase 2 — Greywatch's first playable slice
**Priority:** Critical

Build only the region defined in the Greywatch documents.

- Region map, settlement records, route graph, travel calculations, calendar, and weather.
- Valewatch, Millhaven, Ashcombe, Thornrest, and Northwatch.
- Basic services, inventory, local market, currency ledger, and resource availability.
- Jurisdiction-specific laws, civic offices, courts, and lawful security actions.
- Six proposed local factions with goals, resources, relationships, constraints, and limited knowledge.
- Local ecology, hazards, exploration sites, and evidence quality.
- Quest lifecycle with refusal, alternatives, partial success, failure, and persistent outcomes.

**Exit criteria:** A user can travel between settlements, interact with services and people, accept or refuse quests, and see validated consequences reflected in the region.

### Phase 3 — Living population and character simulation
**Priority:** High

- Create a modest, coherent resident population for all five settlements.
- Define character identity, age band, role, home, family, personality, goals, needs, routines, skills, relationships, possessions, and knowledge.
- Create recurring characters with independent ambitions and obligations.
- Track family trees, household membership, marriages, inheritance, titles, and succession as separate structured records.
- Add daily schedules that can adapt to events without making every resident omniscient.
- Add dialogue context retrieval from character memories and witnessed events.
- Ensure NPCs can disagree, refuse, change their minds, and pursue goals when the protagonist is absent.

**Exit criteria:** Residents behave consistently, remember relevant events, maintain relationships, and act within their resources and knowledge.

### Phase 4 — Protagonist, House Valemont, and royal betrothal
**Priority:** High; details require user approval

- Expand the Margrave's household, estate, staff, retainers, political obligations, and family relationships.
- Define the protagonist's personal profile only with user-approved details.
- Develop the betrothed princess as an independent character with her own duties, ambitions, skills, relationships, and choices.
- Define the political and legal context of the betrothal, including consent, expectations, succession implications, and diplomatic consequences.
- Create a relationship system that tracks trust, familiarity, conflict, respect, and shared history separately.
- Keep romance optional and age-appropriate; never force a relationship outcome.
- Make the protagonist's privileges meaningful but constrained by law, resources, capability, and other people's agency.

**Exit criteria:** The protagonist and major family relationships have consistent, user-controlled records and do not overwrite the agency of other characters.

### Phase 5 — Academies, guilds, training, and progression
**Priority:** High

- Detail entry requirements, fees, schedules, ranks, exams, instructors, rivalries, traditions, and disciplinary rules.
- Connect the Grand Arcanum, Royal Sword Academy, Knight Academy, Verdant College, Navigator & Commerce Institute, and Crucible Institute to their jurisdictions and sponsors.
- Define Adventurers' Compact contracts, rank assessments, rewards, insurance/responsibility, and dispute procedures.
- Track effort separately from demonstrated competency.
- Use supervised practice, scenarios, real-world evidence, and feedback for skill assessment.
- Ensure reading or XP alone cannot grant mastery.

**Exit criteria:** Training and advancement require coherent practice, evidence, and institution-specific rules.

### Phase 6 — Deeper civilization and continent expansion
**Priority:** Medium; after Greywatch works

Develop the wider world in connected layers:
- Geography, maps, climates, biomes, coastlines, mountain systems, rivers, and travel corridors.
- Languages, scripts, translation, regional naming conventions, and literacy.
- Religions, philosophies, rituals, festivals, and competing interpretations of history.
- Food, clothing, housing, architecture, crafts, medicine, education, entertainment, and ordinary work.
- Technology, transport, agriculture, construction, magical materials, and manufacturing.
- Military organization, logistics, intelligence, diplomacy, and treaty systems.
- Independent factions, trade networks, criminal organizations, scholarly orders, and humanitarian groups.
- More detailed histories and the consequences of past wars, migrations, disasters, and discoveries.
- The other four major kingdoms and their internal regions, cities, families, laws, and rivalries.

**Exit criteria:** New regions feel culturally and economically distinct while remaining consistent with shared world rules.

### Phase 7 — Hidden worlds, ancient mysteries, and cosmology
**Priority:** Medium; reveal gradually

- Expand the Umbral Reach, Verdant Beyond, Astral Archive, and Hollow Deep.
- Define access conditions, risks, inhabitants, time behaviour, resources, and limits.
- Expand the Seven Concord Seals, Nameless Cartographer, Crown Beneath the Lake, and Last Observatory.
- Establish rules for souls, death, spirits, memory, and afterlife only when their narrative purpose is clear.
- Use layered evidence and conflicting accounts; do not reveal every mystery in one exposition dump.
- Preserve secrets as restricted canon with explicit knowledge permissions.

**Exit criteria:** Mysteries have consistent underlying answers, but characters discover them through evidence, choices, and earned reveals.

### Phase 8 — AI narrative and continuity layer
**Priority:** Only after structured data is reliable

- Retrieve relevant world canon, current state, character memories, and event history before generating a scene.
- Separate narration from state-changing commands.
- Validate proposed changes against laws, inventories, travel, time, character knowledge, and world rules.
- Ask for confirmation when a consequential user-controlled decision is required.
- Save approved events and affected state atomically.
- Detect contradictions and ask for resolution rather than silently rewriting canon.
- Support chapter summaries as caches linked to source events.
- Allow story reset without deleting real-life achievement history or user-owned records.

**Exit criteria:** A long-running story survives restarts, long breaks, model changes, and conversation loss without relying on the chat transcript as its database.

### Phase 9 — Private Admin Steward tools
**Priority:** After core world data and permissions are stable

- Inspect and search canon, events, characters, factions, locations, and relationships.
- Review AI-generated proposals before approval.
- Edit provisional details and create versioned canon revisions.
- Inspect timeline and causal links.
- Manage secrets and character knowledge permissions.
- Run controlled simulations and pause/resume the world clock.
- Export, restore, and inspect backups.
- Log every administrative action with actor, timestamp, before/after state, and recovery path.
- Enforce permission checks; AI cannot grant itself admin access.

**Exit criteria:** The owner can inspect, correct, approve, and recover world data without bypassing audit or safety controls.

## 3. Future content backlog

The following are ideas to consider after the relevant foundations exist. They are not commitments to build all of them.

### World and exploration
- Regional map layers and discoverable map annotations.
- Caravans, ports, ships, roads, tolls, and seasonal trade routes.
- Ruins, caves, libraries, abandoned keeps, magical anomalies, and multi-stage expeditions.
- Creature habitats, migration, breeding cycles, and ecological recovery.
- Weather events, harvest variation, floods, fires, and infrastructure maintenance.

### Society and culture
- Regional dialects and translation difficulties.
- Festivals, ceremonies, cuisine, music, theatre, crafts, and sports.
- Schools, apprenticeships, public libraries, healing houses, and charitable institutions.
- Social mobility, prejudice, rights, local customs, and legal protections.
- Family traditions, inheritance disputes, patronage, and household politics.

### Politics and institutions
- Royal councils, noble assemblies, charter disputes, succession law, and diplomacy.
- Merchant banking, credit, insurance, trade monopolies, and market regulation.
- Military supply chains, border intelligence, fortification networks, and veteran care.
- Religious orders, scholarly disputes, reform movements, and competing historical records.

### Story experiences
- Long-term personal arcs and companion ambitions.
- Optional tournaments, examinations, festivals, expeditions, and diplomatic visits.
- Multi-path investigations and mysteries with evidence tracking.
- Consequences that can emerge slowly rather than immediately.
- Quiet chapters focused on daily life, friendship, study, recovery, and family.

## 4. Explicit non-goals and safeguards

- Do not simulate every citizen every second. Use event-driven updates and meaningful time steps.
- Do not make the world clock advance while the user is away unless the user explicitly enables it.
- Do not create infinite resources, instant travel, unlimited healing, or consequence-free actions.
- Do not let AI invent completed transactions, legal judgments, titles, relationships, or canon facts without validation.
- Do not make every quest combat-focused or every mystery connected to one secret villain.
- Do not make all characters admire, obey, or revolve around the protagonist.
- Do not turn the Admin Steward into an in-world omnipotent character.
- Do not expand the world faster than the app can reliably preserve and retrieve it.
- Do not confuse worldbuilding documents with implemented features.

## 5. Roadmap status tracking

Each phase should be tracked with:
- **Not started**
- **In design**
- **Ready for implementation**
- **In progress**
- **Blocked**
- **Implemented**
- **Verified**

A phase can be marked **Implemented** only when the corresponding code exists. It can be marked **Verified** only after relevant tests and manual checks pass, including mobile and data-recovery checks where applicable.

## 6. Next immediate actions

1. Finish OYL's data-safety foundation before adding persistent world simulation.
2. Review and approve the Greywatch provisional regional facts.
3. Design the structured world schemas and event ledger.
4. Build the smallest Greywatch data slice and test export/restore.
5. Populate a small cast of recurring residents and test memory continuity.
6. Expand only after the playable slice works reliably.

**Core commitment:** Build a small world that remembers what happened before building a huge world that forgets.
