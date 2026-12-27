# Greywatch March — Ecology, Exploration, and Quest Framework

**Canon status:** Provisional.  
**Region ID:** `region_greywatch_march`

## 1. Ecological design

Creatures belong to habitats and food webs. They move because of season, food, breeding, disturbance, injury, and environmental change. They are not random combat encounters.

### Common wildlife
- **Vale deer:** Common herbivores near woodland edges and meadows.
- **Greywood fox:** Small predator and scavenger; usually avoids people.
- **River otter:** Found along clean stretches of the Vale River.
- **Hill boar:** Powerful omnivore; dangerous when cornered or protecting young.
- **Cliff hawk:** A bird of prey nesting in the Watch Hills.

### Unusual Aether-touched wildlife
- **Glimmer moth:** A harmless nocturnal insect whose wings faintly reflect ambient Aether.
- **Mist hare:** A shy woodland animal sometimes mistaken for a spirit in fog.
- **Stonehide grazer:** Rare, thick-skinned hill herbivore with mineral-rich plates.
- **Ash-wisp:** A small, unstable magical phenomenon near old ruins; not automatically sentient or hostile.

These are regional species proposals. Their abilities must remain modest, ecological, and internally consistent. Do not make every unusual creature a boss monster.

## 2. Threat classification

Threat is assessed from evidence, not appearance alone:
- **Routine:** Ordinary wildlife, weather, terrain, minor theft.
- **Elevated:** Aggressive animal, hazardous ruin, organized theft, unstable bridge.
- **Severe:** Multiple coordinated threats, major structural failure, dangerous magical instability.
- **Unknown:** Insufficient reliable information.

Threat ratings should be location- and time-specific. A dangerous species does not make every encounter dangerous.

## 3. Exploration sites

### Old Northwatch Ruin
**ID:** `site_old_northwatch_ruin`  
A disused watch post above a ravine. It contains collapsed masonry, old records, unstable floors, and signs of later scavenging. It is a modest exploration site, not a world-ending dungeon.

### The Rootbound Hollow
**ID:** `site_rootbound_hollow`  
A sheltered cave and root system beneath an ancient Greywood rise. It has unusual plant growth and faint Aether readings. Access may be restricted by local ecological protections.

### The Flooded Survey Vault
**ID:** `site_flooded_survey_vault`  
A partly submerged pre-Veilfall survey chamber near an old river course. Water level, air quality, structural stability, and safe access matter more than monster density.

## 4. Exploration rules

Every site record should include:
- Stable ID, location, owner/jurisdiction, discovery status.
- Known entrances and route conditions.
- Terrain, hazards, weather exposure, and visibility.
- Structural condition and environmental state.
- Known inhabitants and evidence quality.
- Resources and salvage rules.
- Access restrictions and local claims.
- Last survey event and uncertainty level.

Exploration requires preparation appropriate to the site: light, food, water, tools, medical supplies, maps, protective equipment, and companions where justified. Injuries, fatigue, lost equipment, and time are persistent state changes.

The AI must not secretly create an exit, treasure, monster, or hidden room to rescue a failed scene. New discoveries may be proposed, then validated and recorded.

## 5. Quest variety

Quest categories should include:
- **Civic:** Repair, public works, missing supplies, records.
- **Social:** Mediation, family obligations, misunderstandings, reputation.
- **Trade:** Escort, delivery, price disputes, contracts, lost cargo.
- **Investigation:** Evidence gathering, fraud, theft, uncertain rumours.
- **Ecology:** Wildlife relocation, habitat repair, fire prevention.
- **Exploration:** Survey, mapping, ruin safety, lost routes.
- **Training:** Lessons, supervised practice, examinations.
- **Defence:** Patrol, warning, evacuation, lawful protection.
- **Personal:** Character ambitions, promises, relationships, private fears.
- **Mystery:** Clues connected to larger history, with gradual and earned reveals.

## 6. Quest data contract

A quest should store:
`id`, `title`, `category`, `issuerId`, `locationId`, `jurisdictionId`, `discoveredAt`, `acceptedAt`, `deadline`, `knownFacts`, `unknowns`, `objectives`, `approaches`, `risks`, `costs`, `rewards`, `affectedEntityIds`, `status`, `outcomeEventIds`, `canonStatus`.

A quest must support:
- Refusal without punishment.
- Abandonment and changed circumstances.
- More than one valid approach.
- Partial success and unintended consequences.
- No reward if no valid source funds it.
- Follow-up events caused by the outcome.
- Character-specific knowledge and memories.

## 7. Initial quest seeds

These are hooks, not active quests until triggered by world state:
1. **The Broken Channel:** Millhaven's water channel is damaged after heavy rain.
2. **The Quiet Herd:** A shepherd reports missing animals near the woodland edge.
3. **The Unmarked Cart:** A cart is found abandoned; its owner and cargo are uncertain.
4. **A Surveyor's Request:** The local office needs a safe route survey near the old ruin.
5. **The Disputed Grove:** Thornrest residents challenge a new timber restriction.
6. **The Late Supply Wagon:** Northwatch's expected supplies have not arrived.
7. **The Apprentice's Trial:** A local apprentice needs supervised practical assessment.
8. **The Lanterns in the Mist:** Several residents report strange lights; testimony conflicts.

## 8. Consequence rules

Quest outcomes can affect:
- Resident safety and trust.
- Food and material availability.
- Route safety and travel times.
- Faction relationships and public confidence.
- Local budgets and work schedules.
- Ecology and creature movement.
- Character relationships, knowledge, and future choices.

Every effect must have a causal event link. No consequence should be applied only because it would make a dramatic chapter ending.
