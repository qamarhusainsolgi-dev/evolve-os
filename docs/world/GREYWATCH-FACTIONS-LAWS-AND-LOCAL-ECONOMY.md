# Greywatch March — Factions, Law, and Local Economy

**Canon status:** Provisional regional design.  
**Region ID:** `region_greywatch_march`

## 1. Local institutions and factions

Factions are organizations with limited resources, internal disagreements, goals, obligations, and incomplete knowledge. None exists only to give the protagonist quests.

### Valemont March Office
**ID:** `faction_valemont_march_office`  
**Public role:** Administration, tax records, roads, granaries, petitions, charter obligations.  
**Resources:** Officials, records, funds, authority delegated by House Valemont.  
**Internal tension:** Some officials prioritize stability and careful spending; others demand visible security measures.

### Greywatch Garrison
**ID:** `faction_greywatch_garrison`  
**Public role:** Defence, patrols, border observation, lawful response to threats.  
**Resources:** Soldiers, mounts, fortifications, supplies, signal network.  
**Constraints:** Limited manpower, chain of command, laws, supply needs, political oversight.

### Millers' and Riverworkers' Association
**ID:** `faction_riverworkers_association`  
**Public role:** Coordinate mill maintenance, river transport, safety, and fair measures.  
**Resources:** Mills, barges, skilled labour, local knowledge.  
**Internal tension:** Upstream and downstream members may disagree about water allocation.

### Greywood Foresters' Circle
**ID:** `faction_greywood_foresters`  
**Public role:** Woodland stewardship, trail knowledge, fire prevention, sustainable timber.  
**Resources:** Guides, work crews, maps, practical ecological knowledge.  
**Internal tension:** Timber merchants and local households place different demands on the forest.

### Valewatch Merchants' Compact
**ID:** `faction_valewatch_merchants`  
**Public role:** Market standards, caravan coordination, commercial dispute mediation.  
**Resources:** Credit, warehouses, trade contacts, transport contracts.  
**Internal tension:** Larger traders may seek rules that disadvantage small stallholders.

### Hearth and Mercy House
**ID:** `faction_hearth_mercy_house`  
**Public role:** Healing, basic care, herbal supplies, aid during shortages.  
**Resources:** Healers, apprentices, medicines, donations, local trust.  
**Constraints:** Limited beds, scarce ingredients, uncertain diagnoses, no miraculous cure for every condition.

## 2. Jurisdiction and law

Greywatch follows Aurelia's Crown law, House Valemont's lawful charter, and applicable Concord Accords. Local rules may fill gaps but cannot silently override higher law.

Core principles:
- A noble title does not erase liability.
- Soldiers must follow lawful orders and may be held accountable for abuse.
- Property, contracts, inheritance, tenancy, and water rights require records or credible evidence.
- Accusations are not proof.
- A hearing must allow the accused to respond.
- Emergency measures must be limited, recorded, and reviewable.
- Different peoples and visitors retain applicable legal protections; local prejudice is not automatically lawful.

### Local dispute path
1. Attempt voluntary mediation for minor neighbour, trade, or boundary disputes.
2. Refer unresolved ordinary disputes to the town reeve or public court.
3. Refer serious crimes, noble privilege disputes, or charter questions to the appropriate higher court.
4. Record evidence, witnesses, decision, penalty, appeal route, and responsible authority.

### Example local rules (provisional)
- Market weights must be certified by the town office.
- Mill operators must follow recorded water-sharing schedules during scarcity.
- Timber cutting requires permission in protected Greywood zones.
- Armed visitors may be asked to declare dangerous equipment at the gate under lawful local rules.
- Garrison members cannot seize civilian goods without lawful authority and a recorded requisition.

These rules must be implemented as jurisdiction-scoped data with effective dates and appeal paths.

## 3. Economy and markets

### Production
- Ashcombe: grain, beans, orchard fruit, eggs, livestock, wool.
- Millhaven: flour, river transport, mill services, repairs.
- Thornrest: timber, charcoal, herbs, hides, hunting products.
- Valewatch: tools, leather goods, textiles, lodging, services, administration.
- Northwatch: security services, basic repairs, military supply demand.

### Trade flows
Farm goods move toward Valewatch and Millhaven. Flour and preserved food supply smaller settlements and the garrison. Timber and charcoal supply workshops. Imported medicines, specialist components, fine cloth, and luxury goods arrive through larger trade routes.

### Market state
Each commodity needs:
- Item ID and quality band.
- Local stock and storage capacity.
- Recent production and consumption.
- Import/export availability.
- Base price and current price modifier.
- Market date and last event.
- Seller/buyer identity for completed transactions.

Prices change because of observable causes: harvest, weather, transport, demand, scarcity, taxes, damage, and trade disruption. Never change prices merely to force a plot.

### Currency
Use the established continental currency specification. Do not create a competing Greywatch currency. Local ledgers may record Crown, silver Marks, copper Bits, and approved cross-border accounting units. Exchange rates must come from dated authoritative records.

## 4. Resource and public works conflicts

Initial regional issues:
- A damaged river channel threatens mill output and irrigation.
- The Crown Road needs repairs before the next heavy-trade season.
- A granary roof leak risks stored grain.
- The garrison requests additional patrol supplies.
- Foresters ask for limits on cutting near a fragile woodland boundary.

These are competing budget priorities, not simultaneous emergencies that must all be solved by the protagonist. Officials, workers, merchants, and residents should propose solutions and bear consequences.

## 5. Faction relationship model

Track relationships by pair, issue, and time:
- Cooperation.
- Trade dependency.
- Trust.
- Rivalry.
- Legal dispute.
- Shared threat.
- Personal ties between members.

A faction's public position may differ from private opinion, but secrets need provenance and restricted character knowledge. Relationship changes must be caused by recorded events.

## 6. Quest and event examples

- **The Broken Channel:** Investigate the damaged mill channel; solutions include repair, negotiation over water, or funding a diversion.
- **A Missing Caravan Ledger:** Find whether a ledger was lost, stolen, or deliberately altered; do not assume guilt before evidence.
- **The Granary Roof:** Organize repairs before stored food is damaged; success depends on labour, materials, and weather.
- **Woodland Boundary:** Mediate between foresters and households needing fuel; ecological and livelihood effects both matter.
- **North Road Escort:** Escort a supply cart; danger level depends on current route reports, not a fixed ambush.
- **Market Weights:** Investigate inconsistent scales through inspection, records, and testimony.

Each quest must include multiple possible approaches, costs, risks, affected parties, and persistent outcomes. Combat is never the default solution.

## 7. Implementation safeguards

- Faction goals are not identical to individual member goals.
- Resource values must reconcile with inventories and ledgers.
- Legal consequences require a valid jurisdiction and evidence.
- A quest cannot grant money, items, titles, or reputation without a recorded transaction/event.
- AI may propose a new rule or price, but deterministic validation and authorized approval govern canon and state changes.
