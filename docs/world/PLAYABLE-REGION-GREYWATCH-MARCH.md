# Greywatch March — First Playable Region

**Canon status:** Provisional regional foundation. Existing continent, kingdom, and House Valemont facts remain governed by the World Bible. Names, distances, and local details in this document are proposed canon until approved.
**Region ID:** `region_greywatch_march`
**Jurisdiction:** Aurelia, the Crownlands
**Liege:** House Valemont, a powerful margrave house
**Design purpose:** The first small, coherent region where OYL can test travel, daily life, local economy, law, factions, quests, creatures, and persistent cause-and-effect.

## 1. Regional identity

Greywatch March is a frontier territory on Aurelia's north-eastern border, where cultivated river valleys gradually give way to wooded hills and old Veilfall-scarred highlands. It is not an empty wilderness: farms, hamlets, roads, shrines, patrol posts, workshops, and trading stops connect its people.

The region's central tension is practical rather than apocalyptic. Recent storms damaged roads and irrigation channels; caravan traffic has become less reliable; livestock have gone missing near the old woodland; and local officials disagree about how much money should go to repairs, patrols, and relief.

These pressures create quests with meaningful civilian consequences without forcing a single main plot.

## 2. Geography at a glance

- **The Vale River:** Main source of drinking water, irrigation, mills, and transport for the settled valley.
- **The Crown Road:** Maintained route linking the regional seat to Aurelia's interior.
- **The Old Timber Road:** Narrow woodland route used by charcoal burners, hunters, and some smugglers.
- **The Greywood:** Managed forest with ancient sections where ordinary maps become unreliable.
- **The Watch Hills:** Rocky uplands with grazing land, quarries, ruined watch posts, and dangerous ravines.
- **The Veil-scar:** A restricted site where strange weather and minor magical disturbances are reported. It is not a portal that can be freely entered.

## 3. Settlements

### Valewatch — regional seat
A fortified market town and administrative centre. It contains the Margrave's local hall, a public court, a market square, a healer's house, a small garrison, a stable yard, and a river crossing. It is the region's largest settlement, not a capital city.

### Millhaven — river town
A working town built around mills, granaries, workshops, and river trade. Its livelihood depends on reliable water flow and road access. Millers, boatmen, farmers, and merchants have competing priorities.

### Ashcombe — farming village
A modest agricultural settlement of tenant farms, freeholders, livestock pens, a shrine, a schoolroom, and a communal well. Seasonal labour and harvest conditions matter more here than court politics.

### Thornrest — woodland hamlet
A small community of foresters, charcoal burners, herbalists, hunters, and woodworkers. Residents know local paths better than visiting officials, but their knowledge is not infallible.

### Northwatch — border fort
A small military post overlooking the Crown Road and the Watch Hills. It provides patrols and warning signals, but has limited manpower and supplies.

## 4. Travel and scale

Distances are measured along usable routes, not straight lines. Travel time depends on weather, road condition, mount, cargo, health, daylight, and security.

Initial planning estimates (provisional):
- Valewatch ↔ Millhaven: half a day by cart; faster on horseback.
- Valewatch ↔ Ashcombe: half a day by cart.
- Valewatch ↔ Thornrest: one day by ordinary road; longer in bad weather.
- Valewatch ↔ Northwatch: one long day by cart; shorter for a mounted courier.

The application must store route segments and travel modifiers as data. AI must not silently teleport characters or invent precise travel times that conflict with route state.

## 5. Local authority and law

House Valemont administers the march under Aurelia's law and the limits of royal charter, Crown law, and applicable Concord Accords. The Margrave is influential but not above law.

Local responsibilities:
- The Margrave's steward manages administration, taxes, records, and public works.
- The town reeve handles routine civic matters.
- The public court hears ordinary civil disputes and lower-level offences.
- The garrison handles defence and lawful security duties; it is not a private licence to punish civilians.
- Serious crimes, noble disputes, and charter questions may be appealed to higher authority.

No character may be arrested, fined, searched, or punished solely because an AI narrator wants drama. Legal actions require jurisdiction, a known rule, evidence, and an accountable authority.

## 6. Regional economy

The region produces grain, wool, timber, charcoal, stone, milled flour, leather goods, basic tools, and preserved foods. It imports fine cloth, specialist medicines, luxury goods, advanced spell components, and some metalwork.

The local economy depends on:
- Harvest yields and storage.
- River and mill operation.
- Road maintenance and caravan safety.
- Fair weights, contracts, and market trust.
- Seasonal labour and access to common resources.

Prices are stored as regional market data with date, source, and supply conditions. AI may propose a price but cannot record a transaction or alter balances without validated rules and user confirmation where required.

## 7. Local threats and exploration

Threats should be varied and proportionate:
- Ordinary banditry, fraud, theft, and disputes.
- Dangerous animals displaced by weather or habitat changes.
- Unstable ruins and old defensive structures.
- Minor Aether disturbances near the Veil-scar.
- Political pressure, corruption, shortages, and misinformation.

Not every problem is solved by combat. Investigation, negotiation, repair, escort, healing, research, and logistics are valid solutions.

## 8. Playable-region completion test

The region is ready for implementation only when the app can represent:
1. A map with named settlements and route segments.
2. A calendar and weather state that affect travel and work.
3. Residents with homes, roles, schedules, needs, relationships, and knowledge boundaries.
4. A basic inventory and regional market model.
5. Local laws, services, and accountable authorities.
6. Factions with goals, resources, relationships, and limited knowledge.
7. Creature/ecology records and location-based hazards.
8. Quest records with causes, stakes, alternatives, outcomes, and persistent effects.
9. An append-only event history and reliable backup/restore.

## 9. Canon guardrails

- Greywatch March is one region, not the whole of Aurelia.
- House Valemont's power is significant but constrained.
- Ordinary people have agency and lives independent of the protagonist.
- No faction has perfect information.
- Rumours are not facts.
- The Veil-scar's origin and deepest secrets remain governed by existing ancient-history canon.
- All distances, prices, local NPC identities, and unresolved details remain provisional until validated.
