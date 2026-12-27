# Aetheria — Economy, Currency & Trade

**Status:** Initial canon draft.  
**Economic principle:** Money, resources, labour, and trade must obey consistent rules.

## 1. Currency system
The five major kingdoms accept a common trade standard called the **Concord Mark (CM)** for cross-border accounting. Each kingdom may issue local coins, but major exchanges publish conversion rates.

### Standard denominations
- **1 Crown (Cr):** 100 silver Marks.
- **1 silver Mark (M):** 100 copper Bits.
- **1 copper Bit (B):** smallest common coin.
- **1 Concord Mark (CM):** an accounting unit pegged by the Concord Exchange; not necessarily a physical coin.

Therefore: 1 Crown = 100 Marks = 10,000 Bits. This is a bookkeeping convention, not a claim about modern purchasing power.

### Currency integrity
- Coins can be clipped, forged, debased, or withdrawn; exchange houses test weight and mint marks.
- Local currencies and rates must be stored as data, not hard-coded into story prose.
- Rates can change through recorded economic events.
- AI must not invent a conversion rate during a transaction.
- The user-facing economy simulation must distinguish fictional money from real money.

## 2. Illustrative price bands
These are starting worldbuilding ranges, not strict universal prices. Region, scarcity, season, quality, and local law affect prices.

| Item or service | Indicative price |
|---|---:|
| Simple street meal | 2–5 Bits |
| Basic loaf or fruit portion | 1–3 Bits |
| Modest inn bed | 5–12 Bits |
| Common worker's daily wage | 8–20 Bits |
| Skilled artisan's daily wage | 1–3 Marks |
| Ordinary travel by coach for a short route | 2–8 Marks |
| Basic training equipment | 1–5 Marks |
| Common healing draught | 2–10 Marks |
| Quality sword | 1–5 Crowns |
| Enchanted item | Highly variable; appraisal required |

Prices should be internally consistent. The story engine should use a regional price table and an economy event ledger before narrating purchases.

## 3. Economic sectors
- Agriculture, livestock, fisheries, forestry.
- Mining, stone, metal, magical crystals.
- Craft production, smithing, enchanting, alchemy.
- Transport, shipping, caravans, courier networks.
- Banking, insurance, exchange, lending.
- Education, research, healing, licensed magical services.
- Adventuring, exploration, monster-hazard response, relic recovery.
- Hospitality, entertainment, food markets, construction.

## 4. Merchant institutions
**Concord Exchange:** cross-border settlement, exchange standards, and dispute arbitration.  
**Thalassian Maritime Bank:** shipping finance, deposits, letters of credit, and marine insurance.  
**Caravan Compact:** shared route standards and protection agreements.  
**Independent Market Courts:** resolve registered commercial disputes where local charters permit.

Merchant institutions can be influential without controlling monarchs. Their power comes from capital, contracts, logistics, information, and trust.

## 5. Merchant families and trade houses
Merchant houses may own ships, workshops, warehouses, banks, caravan routes, or licensed trade rights. Their influence depends on assets, reputation, contracts, and political relationships.

A merchant house cannot legally claim noble rank merely by being wealthy, though it may receive a charter, title, or marriage alliance through a recognized process.

## 6. Adventurer contracts and payment
Every guild contract should specify:
- Contract issuer and verified authority.
- Objective and location.
- Hazard classification and known uncertainty.
- Required skills or party size.
- Payment, deposit, expenses, and reward conditions.
- Proof of completion.
- Ownership and appraisal of recovered items.
- Rescue and withdrawal terms.
- Legal jurisdiction and dispute route.

Rewards should be proportionate to risk and economic context. Do not create unlimited money from repeatable trivial quests.

## 7. Wealth and social status
Track wealth separately from social rank and personal power. A character can be wealthy but untitled, titled but indebted, magically powerful but poor, or politically influential without military command.

Suggested wealth bands for narrative context:
- Destitute
- Modest
- Comfortable
- Affluent
- Wealthy
- Great House / Institutional Fortune

These labels are descriptive, not a rigid moral hierarchy.

## 8. Economy simulation boundaries
For MVP, use simple deterministic transactions and a small catalogue of goods. Do not simulate every market or individual price continuously. More advanced supply, demand, inflation, trade routes, taxes, and scarcity can be added later.

Fictional economy records must never connect to, imply, or control a user's real bank account or real finances.
