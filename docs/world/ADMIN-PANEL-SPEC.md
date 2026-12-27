# OYL — Living World Admin Panel Specification

**Status:** Product specification only; not implemented.  
**Audience:** Product, design, and engineering.

## 1. Purpose
Provide the world owner with a private control centre to inspect, curate, and maintain the persistent fantasy civilization. The panel manages world canon and simulation state; it is not a cheat menu that silently rewrites real-life progress.

## 2. Access and security
- Admin access belongs to the authenticated OYL owner, not to an in-world character name alone.
- Keep authorization checks in the application/data layer; hiding a button is not security.
- Local-first mode must still protect against accidental access on a shared device using an app lock where available.
- AI tools and generated content never receive admin privileges.
- Record every admin action in an immutable audit log with actor, action, target, timestamp, before/after references, and reason.
- Destructive actions require explicit confirmation and a recoverable backup.
- Never expose private admin controls to ordinary story characters or player-facing prompts.

## 3. Navigation
Suggested sections:
1. **World Overview** — world health, active story, current story clock, canon version, unresolved warnings.
2. **World Bible** — continents, locations, history, magic rules, hidden realms.
3. **Kingdoms & Laws** — rulers, government, jurisdiction, treaties, legal revisions.
4. **Economy** — currencies, exchange rates, goods, prices, trade routes, transactions.
5. **Institutions** — academies, guilds, orders, admissions, ranks, rules, traditions.
6. **Families & Houses** — royal dynasties, noble houses, merchant families, lineages, family trees.
7. **Peoples & Cultures** — races/peoples, communities, languages, rights, cultural records.
8. **Characters** — profiles, relationships, knowledge boundaries, status, timeline.
9. **Story & Timeline** — arcs, chapters, events, unresolved threads, branches.
10. **Secrets & Discoveries** — hidden lore, reveal conditions, who knows what.
11. **AI & Memory** — context packet preview, source references, summaries, validation errors.
12. **Audit & Backups** — change history, export, restore, recovery.
13. **Settings** — simulation pause, narrative tone, user permissions, safety preferences.

## 4. Core interactions
- Search and filter all world entities by type, kingdom, status, and relationship.
- View entity detail with linked characters, events, and source documents.
- Create and edit records with schema validation.
- Mark records as established, provisional, secret, rumour, or unknown.
- Preview how a canon edit affects linked records before saving.
- Compare versions and revert a prior edit.
- Review AI-generated proposals and accept, reject, or revise them.
- Inspect why a story event occurred and which real-life event triggered it.
- Pause/resume the story clock and inspect pending events.
- Export selected entities or the full world package.

## 5. Data model requirements
Use stable IDs and versioned schemas. Entity types should include:
- World, region, location, kingdom, jurisdiction, law, treaty.
- Currency, exchange rate, good, market, trade route, transaction.
- Academy, guild, order, rank, course/discipline, tradition, rule.
- Family, house, dynasty, lineage, family relationship.
- People/community, culture, language.
- Character, relationship, affiliation, title, role.
- Story arc, chapter, scene, event, secret, discovery, timeline branch.
- Admin action, canon revision, backup, restore operation.

Do not store the whole world as one unstructured text blob. Lore documents are readable references; IndexedDB records are the operational source of truth after implementation.

## 6. Canon workflow
1. Admin creates or edits a proposal.
2. Validate required fields, IDs, references, and timeline.
3. Show linked entities and possible conflicts.
4. Admin confirms the change.
5. Write the canonical event and updated state atomically.
6. Rebuild derived AI context summaries.
7. Preserve the previous version and allow rollback.

AI-generated lore starts as a proposal unless a deterministic rule explicitly allows safe automatic creation of non-canonical decorative content.

## 7. MVP scope
Do not build a giant CMS in the first MVP.

**First version:** read-only world overview, searchable character and kingdom records, view canon details, inspect story timeline, and export/backup.

**Next version:** controlled editing of characters, families, institutions, and lore with version history.

**Later version:** advanced simulation controls, branching timelines, secret-reveal rules, economy balancing, bulk import/export, and detailed AI context debugging.

## 8. UX and accessibility
Follow OYL's approved Modern Dashboard design system: light surfaces, black typography, restrained red accents, selective glassmorphism, Inter UI, and Cinzel only for occasional fantasy headings. Keep tables usable on narrow screens, provide card/list alternatives, use clear confirmation language, and avoid heavy blur or animations on low-end Android devices.
