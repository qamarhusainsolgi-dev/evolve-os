# OYL — World Bible

**Status:** Initial canon draft for the Living World; subject to user revision.  
**Purpose:** The canonical index for OYL's persistent fantasy civilization.

OYL's world is a coherent, persistent high-fantasy setting. The world bible defines facts and rules that must remain consistent across generated chapters, character conversations, quests, and simulations.

## Canon hierarchy
1. This world bible and its approved child documents define world canon.
2. User-approved canon changes supersede earlier canon and must be recorded as versioned events.
3. Story chapters may reveal unknown facts, but cannot contradict established canon.
4. AI-generated ideas remain proposals until accepted or validated by deterministic rules.
5. The Admin Steward may inspect and manage world configuration; admin authority is not automatically known to ordinary characters.

## World documents
- [World foundations, cosmology, history and ancient mysteries](./WORLD-FOUNDATIONS-AND-ANCIENT-HISTORY.md)
- [Anime fantasy benchmark and worldbuilding gap analysis](./WORLDBUILDING-GAP-ANALYSIS-AND-ANIME-BENCHMARK.md)
- [Missing world systems expansion](./MISSING-WORLD-SYSTEMS-EXPANSION.md)
- [Interconnected world simulation and cause-and-effect](./WORLD-SYSTEMS-AND-CAUSE-EFFECT.md)
- [Expanded world chronology and historical foundations](./WORLD-CHRONOLOGY-AND-HISTORY.md)
- [Detailed kingdom profiles and foundations](./KINGDOM-PROFILES-AND-FOUNDATIONS.md)
- [Family histories and genealogy foundations](./FAMILY-HISTORY-AND-GENEALOGIES.md)
- [House Valemont — family tree and succession](./HOUSE-VALEMONT-FAMILY-TREE.md)
- [House Solaryn — royal family tree and succession](./HOUSE-SOLARYN-ROYAL-FAMILY-TREE.md)
- [Important characters and background roster](./IMPORTANT-CHARACTERS-ROSTER.md)
- [The Margrave's Heir — complete character dossier](./THE-MARGRAVES-HEIR-COMPLETE-DOSSIER.md)
- [Kingdoms, government, law and diplomacy](./KINGDOMS-AND-LAWS.md)
- [Currency, trade, merchant houses and economy](./ECONOMY-AND-CURRENCY.md)
- [Academies, guilds, training and traditions](./ACADEMIES-AND-GUILDS.md)
- [Noble, royal, merchant and magical families](./FAMILIES-AND-HOUSES.md)
- [Races, peoples, cultures and hierarchy](./RACES-AND-SOCIETY.md)
- [Important characters and Admin Steward](./CHARACTERS-AND-ADMIN-STEWARD.md)
- [Admin panel requirements](./ADMIN-PANEL-SPEC.md)

## Future plans and roadmap
- [Aetheria future worldbuilding and development plans](./FUTURE-PLANS.md)

## First playable region — Greywatch March
The first regional prototype is Greywatch March, a frontier territory under House Valemont in Aurelia. These documents define its settlements, route graph, daily life, factions, laws, economy, ecology, exploration sites, and quest framework. Local details are provisional until explicitly approved. They are specifications, not implemented application features.

- [Greywatch March — regional overview](./PLAYABLE-REGION-GREYWATCH-MARCH.md)
- [Settlements, routes and daily life](./GREYWATCH-SETTLEMENTS-ROUTES-AND-DAILY-LIFE.md)
- [Factions, law and local economy](./GREYWATCH-FACTIONS-LAWS-AND-LOCAL-ECONOMY.md)
- [Creatures, exploration and quests](./GREYWATCH-CREATURES-EXPLORATION-AND-QUESTS.md)

## Initial world premise
The setting is **Aetheria**, a continent shaped by ancient magical fractures known as the Veilfall. Several sovereign kingdoms share a fragile balance of power. Magic, martial skill, trade, scholarship, bloodline traditions, guild influence, and old treaties all shape society.

The world should feel large and inhabited beyond the protagonist: each kingdom has its own laws, customs, economy, institutions, rivalries, and ordinary people. No single kingdom or family controls every important resource.

## Canon status labels
- **Established:** fixed world fact.
- **Provisional:** initial design that may be revised.
- **Secret:** true in canon but not generally known in-world.
- **Rumour:** a belief circulating among characters; may be false.
- **Unknown:** intentionally unresolved; AI must not invent a definitive answer without an approved reveal.

## Continuity rules
- Every named entity receives a stable ID in persistent storage.
- Every important event records its cause, affected entities, story time, and source.
- Laws and customs are jurisdiction-specific; never apply one kingdom's law everywhere.
- Characters know only what they witnessed, were told, researched, or could reasonably know.
- A character's rank, power, wealth, and influence are separate attributes.
- Power does not grant automatic legal authority.
- The protagonist's special Admin privileges are system-level permissions, not an excuse to break ordinary story logic.
- The world clock pauses when the user is away, unless the user explicitly enables a separate simulation mode.

## Implementation note
These documents define lore and product requirements only. They do not mean that kingdoms, characters, an economy, or an admin panel are already implemented in the application. See the persistent memory architecture before building any world-state feature.

## Development commitment
The Living World is a core OYL pillar, not a cosmetic side feature. The world bible must be translated into structured, versioned application data after the data-safety foundation is complete. Delivery order: world schemas and canon registry → one playable region and rules → economy/families/institutions → protagonist and character relationships → persistent story and hidden discoveries → private Admin Panel → optional AI narrative. Expand incrementally; preserve canon, event history, and backups. Do not claim any of these systems are implemented until verified in application code and tests.
