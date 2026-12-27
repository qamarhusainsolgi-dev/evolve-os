# Greywatch March — Settlements, Routes, and Daily Life

**Canon status:** Provisional.  
**Region ID:** `region_greywatch_march`

## 1. Settlement records

### Valewatch
**ID:** `settlement_valewatch`  
**Type:** Fortified market town and regional seat  
**Functions:** Administration, public court, market, garrison, river crossing, stables, healers, lodging, records.

Districts:
- **Hall Quarter:** Margrave's local hall, steward's offices, archives, guest rooms.
- **Market Ward:** Grain exchange, general stalls, money changers, public notice board.
- **Riverside:** Docks, warehouses, mill channel, boat repair.
- **Craft Lane:** Smiths, leatherworkers, carpenters, tailors, potters.
- **Common Ward:** Inns, homes, shrine, schoolroom, public well.

### Millhaven
**ID:** `settlement_millhaven`  
**Type:** River and mill town  
**Key assets:** Watermills, granaries, barges, flour market, repair workshops.  
**Pressure points:** Water rights, mill maintenance, river floods, grain storage, toll disputes.

### Ashcombe
**ID:** `settlement_ashcombe`  
**Type:** Farming village  
**Key assets:** Fields, orchards, livestock, communal well, shrine, schoolroom.  
**Pressure points:** Harvest failure, grazing rights, labour shortages, animal disease, seed debt.

### Thornrest
**ID:** `settlement_thornrest`  
**Type:** Woodland hamlet  
**Key assets:** Timber, charcoal, herbs, hunting knowledge, path guides.  
**Pressure points:** Forest access, poaching, fire risk, unsafe trails, conflict over protected groves.

### Northwatch
**ID:** `settlement_northwatch`  
**Type:** Border fort and patrol post  
**Key assets:** Watchtower, stables, signal beacon, armoury, supply store.  
**Pressure points:** Limited manpower, supply delays, damaged walls, patrol fatigue, uncertain reports.

## 2. Route graph

The initial route graph is intentionally small. Each route is a separate record with endpoints, distance, terrain, normal travel estimate, seasonal modifiers, hazards, toll rules, and maintenance state.

| Route ID | From → To | Terrain | Normal estimate |
|---|---|---|---|
| `route_valewatch_millhaven` | Valewatch → Millhaven | River road | Half day by cart |
| `route_valewatch_ashcombe` | Valewatch → Ashcombe | Farm road | Half day by cart |
| `route_valewatch_thornrest` | Valewatch → Thornrest | Wooded track | One day |
| `route_valewatch_northwatch` | Valewatch → Northwatch | Crown Road | One long day by cart |
| `route_thornrest_oldtimber` | Thornrest → Old Timber Road | Forest track | Variable |

These are planning estimates, not guaranteed ETAs. Weather, load, injuries, mounts, road damage, escorts, and night travel modify outcomes. The app must calculate travel from structured route data.

## 3. A day in the region

Daily routines vary by occupation, season, age, health, wealth, and personal obligations.

- Farmers rise early and work around weather and daylight.
- Mill workers follow water flow and grain deliveries.
- Shopkeepers open according to market activity.
- Guards rotate watches and patrols; they also rest, eat, train, and maintain equipment.
- Healers divide time between patients, supplies, and study.
- Children may attend lessons or help their households according to local custom.
- Nobles and officials handle petitions, accounts, correspondence, training, and public duties.
- Travellers need lodging, food, water, transport, and reliable information.

NPC schedules are flexible plans, not rigid scripts. Emergencies and personal choices can change them, and those changes should be recorded as events.

## 4. Food, housing, and services

Common foods include bread, porridge, river fish, beans, seasonal vegetables, orchard fruit, cheese, eggs, and preserved meats. Wealth and season affect variety.

Housing ranges from farm cottages and shared worker rooms to townhouses, inns, workshops with attached homes, and the Margrave's fortified hall.

Essential services:
- Inns and stables.
- Healer and apothecary.
- Smith, carpenter, cobbler, and wheelwright.
- Mills, granaries, and market scales.
- Public wells and river access points.
- Shrine and community gathering space.
- Notice board for public work, missing property, escorts, and official announcements.

Services have capacity, costs, opening routines, stock, and staff. They should not behave as unlimited menus.

## 5. Calendar and seasons

Use a consistent world calendar defined by the main chronology document. For this regional prototype, seasons affect:
- Planting, harvest, grazing, and food prices.
- River levels, floods, and mill operation.
- Road condition and travel safety.
- Woodland work, hunting, and fire risk.
- Disease pressure and healer demand.
- Patrol visibility and caravan frequency.

Do not introduce a second incompatible calendar. If the world calendar is not yet final, store dates in a neutral structured format and label regional seasonal details provisional.

## 6. Social customs

- Market contracts are normally witnessed or recorded for significant exchanges.
- Public notices are read aloud for residents who cannot read.
- Hospitality is expected but not unlimited; hosts may refuse dangerous or disruptive guests.
- Local festivals follow harvest, river, and community traditions.
- Nobles are expected to hear formal petitions, but access depends on office, urgency, and protocol.
- Customs vary between settlements and households; never assume one practice represents every person.

## 7. Implementation records

Every settlement should eventually contain:
`id`, `name`, `type`, `jurisdictionId`, `coordinates`, `populationBand`, `services`, `marketProfileId`, `routeIds`, `localRules`, `residents`, `currentConditions`, `canonStatus`.

Every route should contain:
`id`, `fromSettlementId`, `toSettlementId`, `distance`, `terrain`, `baseTravelTime`, `seasonalModifiers`, `hazards`, `tolls`, `maintenanceState`, `lastUpdatedEventId`.

Do not use prose paragraphs as the operational database. These documents are reference specifications.
