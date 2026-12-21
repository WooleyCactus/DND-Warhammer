"""Loot and tonics from the Saint Ossian's Lament (Session 5, Kevin's asks 2026-12-15/16).
The yacht is Patriarch Castor Vey's art-deco "free vessel" (a BioShock-style parody, all names original).
Party level 6 (rt-relic-forge budget: Rare ~ +2; one step up, Very rare, for the boss's own weapons).
Tonics: one-use spells of level 3-4, bought for Thrones from the yacht's vending shrine (Kevin: affordable, not cheap).
Pure Clarity (harvested from a Vial-Cherub): a d20 table of permanent gifts, run by clarity.js (Kevin's 2026-12-17 design).
Imported by tools/armoury40k.py (W5, PROPS5, ITEMS5) and tools/use40k.py (USE5)."""
U, R, V, A = 'uncommon', 'rare', 'veryrare', 'legendary'
L = None  # not for sale

PROPS5 = {
 'Founder\'s Riposte': '+2 to attack and damage rolls with it. Once per short rest, when a creature within 5 ft misses you with an attack, use your reaction to strike back with the cane; on a hit it deals an extra 2d6 lightning.',
 'Return on Investment': '+2 to attack and damage rolls with it. Once per long rest, when you hit, the target makes a DC 15 Wis save or is charmed by you until the end of its next turn ("Think of the margins, friend.").',
 'Drill-grip': 'On a hit against a Large or smaller creature, you can keep the auger spinning in it: the target is grappled (escape DC 14) and takes 1d6 piercing at the start of each of its turns. While it is grappled you can\'t attack anything else with the auger.',
 'Rivet-pin': 'On a hit, the target\'s speed drops by 10 ft until the end of its next turn. If it is within 5 ft of a wall, deck or bulkhead, it is pinned there instead: restrained until it uses an action to tear free (DC 14 Str check).',
}

# Weapons: ('W', name, class, rarity, dice, type, range, clip, traits, cost, lore)
# Gear: ('I', name, cat, rarity, cost, desc, extra)
_T = ' Drink as a bonus action; within the next minute you can cast the spell once as an action, no components needed (save DC 15, spell attack +7). Afterward roll a d20: on a 1 you gain 1 Insanity and hear three notes for an hour.'
LAMENT = [
 # ---- weapons the PDF describes ----
 ('W','The Founder\'s Cane','melee',V,'1d8','bludgeoning','',None,['Power','Shock','Founder\'s Riposte'],16000,'Patriarch Castor Vey\'s gold power-cane, its head a sunburst, its shaft engraved with his favourite line: WHAT YOU EARN, YOU KEEP. He never once used it to walk.'),
 ('W','Founder\'s gilded laspistol','pistol',V,'2d6','radiant','60/180',12,['Light','Accurate','Return on Investment'],15000,'A gold-plated duelling laspistol with Castor\'s face on the grip. It was a gift to himself, for being himself.'),
 ('W','Void-Warden breaching auger','twohanded',R,'2d6','piercing','',None,['Two-handed','Heavy','Armourbane','Drill-grip'],6000,'The drill-arm of a hull-diver\'s hardsuit, cut free and fitted with a grip. It was made to bore through ship plating. People are easier.'),
 ('W','Hull-rivet gun','special',R,'2d6','piercing','60/120',6,['Two-handed','Rivet-pin'],5500,'A hull-diver\'s rivet cannon, for patching breaches in the void. It still patches things to walls.'),
 ('W','Vial-Cherub syringe-staff','melee',U,'1d6','piercing','',None,['Reach','Finesse','Toxic'],900,'A long brass needle on a pole, made for a child\'s hands, for drawing tonic out of the dead. It still has a little violet in the barrel.'),
 ('W','Gala derringer','pistol',U,'1d6','piercing','30/90',2,['Light','Hidden'],500,'A tiny gold two-shot pistol that fits in an evening glove. Every Founding Member carried one. Etiquette.'),
 # ---- boss trinket ----
 ('I','Castor\'s gold Founder\'s pin','curio',R,800,'A gold sunburst pin. Doors, servitors and locks on any Vey family property treat you as a Founder. Once per long rest, flash it at someone rich: advantage on one Persuasion or Deception check with them.',{'icon':'coin'}),
 # ---- Session 6 quest items (Kevin 2026-12-21): Crake's things from the frisked seller, the 14C lockbox, and Polly's mail-order pin ----
 ('I','Crake\'s gold eye pin','gear',U,L,'A gold Founder\'s pin shaped like a staring eye, the Lament\'s insignia, engraved A. CRAKE on the back. Oddly genuine. Aboard the Saint Ossian\'s Lament it opens the grand airlock and every members-only door. The yacht logs the wearer as Aurelian Crake, who is dead: using it at the grand airlock adds 1 to Castor\'s alarm, and Castor wants to know who you are.',{'icon':'coin'}),
 ('I','Half-empty vial of violet tonic','consumable',U,L,'Taken off the membership seller ("for my anxiety, man"). Half a dose of Clarity. Drink it (bonus action): for 1 hour you can\'t hear the three notes, and you have advantage on saves against being charmed or frightened. Then roll a d20: on a 1-5 you gain 1 Insanity and hum for an hour.',{'icon':'stimm'}),
 ('I','Coffin Stack key, room 14C','gear','common',L,'A brass key on a plastic fob shaped like a coffin: FLOPHOUSE ROW · THE COFFIN STACK · 14C. The late Aurelian Crake\'s bunk. Nessa Brill would like it back, and would like you to strip the bed.',{'icon':'key'}),
 ('I','Crake\'s gala invitation','gear',U,L,'A gold-edged card: "The Founder requests the pleasure of your company. Black tie. Admit one Founder." Aboard the Lament, show it to a Gilded Reveller (action): it bows and escorts you and your companions as honoured guests instead of attacking, until anyone hurts it. One use: the reveller keeps the card.',{'icon':'scroll'}),
 ('I','Polly\'s bronze Founding Member pin','gear','common',L,'Plastic, a bit bent, came in the post: FOUNDING MEMBER #48,113 · BRONZE TIER. Aboard the Lament it opens the servants\' door into the cargo hold (bronze members use the tradesman\'s entrance) without raising the alarm. Castor recognises it on sight and will not stop talking about it.',{'icon':'coin'}),
 # ---- tonics: one-use spells (vending shrine, Thrones) ----
 ('I','Clarity tonic: Spark','consumable',R,750,'Casts Lightning Bolt (level 3): a 100-ft line, 8d6 lightning, Dex save half.'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Kindle','consumable',R,750,'Casts Fireball (level 3): a 20-ft radius within 150 ft, 8d6 fire, Dex save half.'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Lullaby','consumable',R,750,'Casts Hypnotic Pattern (level 3): a 30-ft cube within 120 ft; each creature that fails a Wis save is charmed and incapacitated for up to 1 minute (concentration).'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Molasses','consumable',R,750,'Casts Slow (level 3): up to 6 creatures in a 40-ft cube within 120 ft make a Wis save or are slowed for up to 1 minute (concentration).'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Encore','consumable',R,750,'Casts Mass Healing Word (level 3): up to 6 creatures you can see within 60 ft each regain 2d4+3 HP. Cast it as a bonus action instead of an action.'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Hailstorm','consumable',V,1250,'Casts Ice Storm (level 4): a 20-ft-radius cylinder within 300 ft, 2d10 bludgeoning + 4d6 cold, Dex save half; the ground becomes difficult terrain.'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Undertow','consumable',V,1250,'Casts Evard\'s Black Tentacles (level 4): a 20-ft square within 90 ft becomes grasping tentacles; creatures there make a Str save or take 3d6 bludgeoning and are restrained (concentration, up to 1 minute).'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Doorway','consumable',V,1250,'Casts Dimension Door (level 4): teleport up to 500 ft with one willing creature you touch.'+_T,{'icon':'stimm'}),
 ('I','Clarity tonic: Gone','consumable',V,1250,'Casts Greater Invisibility (level 4) on you or a creature you touch: invisible for up to 1 minute even while attacking (concentration).'+_T,{'icon':'stimm'}),
 # ---- the harvest (permanent) ----
 ('I','Vial of Pure Clarity','consumable',A,L,'Only two were ever drawn from the Lament\'s cherubs, and nobody knows what one is worth. Drink it (action), once: roll a d20 for one of 20 PERMANENT gifts of Navigator clarity (darkvision, warp-sight, a saving throw, +2 to an ability on a 20...). You never get a gift you already have. The GM confirms the roll, then the sheet updates. Price: unknown.',{'icon':'relic'}),
]

W5, ITEMS5 = [], []
for e in LAMENT:
    (W5 if e[0] == 'W' else ITEMS5).append(e[1:])

_D = {'a': 'Bonus action, then action', 'dur': '1 minute to cast'}
USE5 = {
 'Half-empty vial of violet tonic': {'a': 'Bonus action', 'dur': '1 hour', 'eff': 'No three notes; advantage on saves vs charmed and frightened. Then d20: 1-5 = 1 Insanity.'},
 'Vial of Pure Clarity': {'a': 'Action, once', 'eff': 'Roll d20 for a permanent gift. The GM confirms it.'},
 'Clarity tonic: Spark': {**_D, 'r': 'Self', 'area': '100-ft line', 'dmg': '8d6', 'dt': 'lightning', 'save': 'DEX 15', 'half': 1, 'eff': 'Lightning Bolt (level 3)'},
 'Clarity tonic: Kindle': {**_D, 'r': '150 ft', 'area': '20-ft radius', 'dmg': '8d6', 'dt': 'fire', 'save': 'DEX 15', 'half': 1, 'eff': 'Fireball (level 3)'},
 'Clarity tonic: Lullaby': {**_D, 'r': '120 ft', 'area': '30-ft cube', 'save': 'WIS 15', 'eff': 'Hypnotic Pattern (level 3): charmed + incapacitated'},
 'Clarity tonic: Molasses': {**_D, 'r': '120 ft', 'area': '40-ft cube, 6 creatures', 'save': 'WIS 15', 'eff': 'Slow (level 3)'},
 'Clarity tonic: Encore': {'a': 'Bonus action, then bonus action', 'r': '60 ft', 'heal': '2d4+3', 'eff': 'Mass Healing Word (level 3), up to 6 creatures'},
 'Clarity tonic: Hailstorm': {**_D, 'r': '300 ft', 'area': '20-ft radius', 'dmg': '2d10+4d6', 'dt': 'bludgeoning + cold', 'save': 'DEX 15', 'half': 1, 'eff': 'Ice Storm (level 4)'},
 'Clarity tonic: Undertow': {**_D, 'r': '90 ft', 'area': '20-ft square', 'dmg': '3d6', 'dt': 'bludgeoning', 'save': 'STR 15', 'eff': 'Black Tentacles (level 4): restrained'},
 'Clarity tonic: Doorway': {**_D, 'r': '500 ft', 'eff': 'Dimension Door (level 4)'},
 'Clarity tonic: Gone': {**_D, 'r': 'Touch', 'eff': 'Greater Invisibility (level 4)'},
}

TONICS = [e[1] for e in LAMENT if e[1].startswith('Clarity tonic')]
