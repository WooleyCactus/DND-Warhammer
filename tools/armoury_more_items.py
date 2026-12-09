"""Gear expansion (2026-12-09): grenades & explosives, Rare-and-up armour, and attachments up to Relic / Artefact.
Imported by tools/armoury40k.py (ITEMS2, ATTX) and tools/use40k.py (USE2). All text is original.
Grenade ladder for a plain damage grenade (the frag line): Frag 2d6 (Common, unchanged) -> Assault frag 3d6 (Uncommon)
-> Siege frag 4d6 (Rare) -> Artificer frag 6d6 (Relic) -> Sunburst frag 8d6 (Artefact). DCs climb 13 / 13 / 15 / 17 / 18."""

G = dict(a='Action', r='60 ft')
L = None

# (name, cat, rarity, cost, desc (rules), extra fields)
GRENADES = [
 # common
 ('Scrap frag','grenade','common',30,'Thrown 40 ft. 10-ft radius, DC 12 Dex save: 2d4 piercing, half on a success. Made in a back room from a tin, a charge and a lot of nails.',{}),
 ('Tar grenade','grenade','common',60,'Thrown 60 ft. Splashes a 15-ft radius with sticky tar for 1 minute: difficult terrain, and anyone who starts a turn in it makes a DC 12 Str save or its speed is 0 for that turn.',{}),
 ('Firecracker grenade','grenade','common',20,'Thrown 60 ft. A minute of bangs, pops and flashes in a 20-ft radius. Creatures inside have disadvantage on Perception checks that rely on hearing, and everyone nearby thinks a firefight has started.',{}),
 ('Flare grenade','grenade','common',40,'Thrown 60 ft. Bright light in a 30-ft radius for 1 minute. Creatures in a 10-ft radius make a DC 12 Dex save or glow too: they can\'t benefit from being invisible or hidden while the flare burns.',{}),
 ('Grit bomb','grenade','common',30,'Thrown 40 ft. A burst of sand and glass dust in a 10-ft radius: DC 12 Con save or blinded until the end of its next turn.',{}),
 ('Concussion grenade','grenade','common',200,'Thrown 60 ft. 10-ft radius, DC 12 Str save: 1d6 thunder and knocked prone, or half and stays standing.',{}),
 ('Tripwire charge','grenade','common',300,'Placed (action) with a tripwire up to 15 ft long. When the wire is crossed: 15-ft radius, DC 13 Dex save, 2d6 piercing, half on a success. Spotting the wire: DC 13 Perception.',{}),
 # uncommon
 ('Assault frag grenade','grenade','uncommon',900,'Thrown 60 ft. Creatures in a 20-ft radius make a DC 13 Dex save: 3d6 piercing, half on a success. The next step up from a frag: a denser casing and a cleaner fuse.',{}),
 ('Cryo grenade','grenade','uncommon',600,'Thrown 60 ft. 15-ft radius, DC 13 Con save: 2d6 cold and speed halved until the end of its next turn, or half damage only.',{}),
 ('Shock grenade','grenade','uncommon',600,'Thrown 60 ft. 15-ft radius, DC 13 Dex save: 2d6 lightning and no reactions until its next turn, or half damage only.',{}),
 # rare
 ('Siege frag grenade','grenade','rare',2000,'Thrown 60 ft. Creatures in a 20-ft radius make a DC 15 Dex save: 4d6 piercing, half on a success. Guard siege regiments\' pattern, with a fragmentation sleeve inside a fragmentation sleeve.',{}),
 ('Thermite grenade','grenade','rare',2000,'Thrown 60 ft. 10-ft radius, DC 15 Dex save: 3d6 fire and the target\'s worn armour gives 1 less AC until repaired, or half damage only. It burns through a door or hatch in 1 round.',{}),
 ('Blight grenade','grenade','rare',2000,'Thrown 60 ft. 20-ft cloud for 1 minute. Entering it or starting a turn there: DC 15 Con save, 4d6 poison and poisoned, or half and not poisoned. Rebreathers give advantage.',{}),
 ('Grav grenade','grenade','rare',2500,'Thrown 60 ft. 15-ft radius, DC 15 Str save: 3d6 force, pulled 10 ft toward the centre and knocked prone, or half damage only.',{}),
 ('Rad grenade','grenade','rare',2200,'Thrown 60 ft. 15-ft radius, DC 15 Con save: 3d6 necrotic and it can\'t regain HP for 1 minute, or half damage only. The area stays hot for an hour.',{}),
 # very rare (Relic)
 ('Artificer frag grenade','grenade','veryrare',8000,'Thrown 60 ft. Creatures in a 20-ft radius make a DC 17 Dex save: 6d6 piercing, half on a success. Each one is hand-made by a forge artisan and named.',{}),
 ('Thermal grenade','grenade','veryrare',8000,'Thrown 60 ft. 10-ft radius, DC 17 Dex save: 6d6 fire, half on a success. Double damage to vehicles, doors and structures.',{}),
 ('Psyk-out grenade','grenade','veryrare',9000,'Thrown 60 ft. Blank-null dust in a 20-ft radius. Psykers, daemons and Warp entities there make a DC 17 Wis save: 4d6 psychic and stunned until the end of their next turn, or half damage only. Nobody inside can use psychic powers for 1 minute.',{}),
 ('Stasis grenade','grenade','veryrare',10000,'Thrown 60 ft. 10-ft radius, DC 17 Con save or frozen in stasis until the end of its next turn: paralysed, but it can\'t be harmed or moved either.',{}),
 ('Rot grenade','grenade','veryrare',8000,'Thrown 60 ft. 15-ft radius, DC 17 Con save: 6d6 necrotic, half on a success. Food, water and medicine in the area spoil.',{}),
 ('Void grenade','grenade','veryrare',9000,'Thrown 60 ft. A brief bubble of vacuum, 15-ft radius: DC 17 Str save, 4d10 force and pulled to the centre, or half damage only. Creatures without a void seal also lose their breath (they can\'t speak until their next turn).',{}),
 ('Sanctified fire-bomb','grenade','veryrare',8000,'Thrown 60 ft. 20-ft radius, DC 17 Dex save: 5d6 fire, half on a success. Daemons and undead take double.',{}),
 ('Cluster bomb','grenade','veryrare',9000,'Thrown 60 ft. Splits into three bomblets: three 10-ft-radius blasts, each centred within 20 ft of the first. DC 17 Dex save: 4d6 piercing, half on a success. A creature in more than one blast is only hit once.',{}),
 ('Haywire cascade grenade','grenade','veryrare',8500,'Thrown 60 ft. 20-ft radius, DC 17 Dex save: 6d6 lightning, half on a success. Constructs, servitors, vehicles and powered armour take double and shut down until the end of their next turn.',{}),
 ('Breaching krak','grenade','veryrare',8000,'Placed or thrown 30 ft at one target (ranged attack): 8d6 force. Double damage against vehicles and structures; a 5-ft hole in any bulkhead.',{}),
 # legendary (Artefact)
 ('Vortex grenade','grenade','legendary',L,'Thrown 60 ft. Tears a 10-ft sphere of raw Warp open for 1 minute. Anything that starts its turn inside or touches it makes a DC 18 Str save or takes 10d10 force; a creature reduced to 0 is gone. At the start of each round the vortex drifts 1d6 × 5 ft in a random direction.',{}),
 ('Sunburst frag','grenade','legendary',L,'Thrown 60 ft. Creatures in a 30-ft radius make a DC 18 Dex save: 8d6 piercing, half on a success. Dark Age munitions: the best frag grenade anyone in the sector has seen.',{}),
 ('Grenade with a Daemon in It','grenade','legendary',L,'Thrown 60 ft. 20-ft radius, DC 18 Wis save: 8d6 necrotic, half on a success. Then the daemon is out: a minor daemon (GM\'s pick) appears in the centre and attacks the nearest creature, which might be you. Throwing it costs 1 Corruption.',{}),
 ('Chronal stasis bomb','grenade','legendary',L,'Thrown 60 ft. 20-ft radius, DC 18 Con save or frozen in time for 1 minute: paralysed and untouchable. It saves again at the end of each of its turns.',{}),
 ('Collapse charge','grenade','legendary',L,'Thrown 60 ft. A grav-collapse in a 20-ft radius: DC 18 Str save, 8d6 force, pulled to the centre and restrained until the end of its next turn, or half damage only.',{}),
 ('Shard of the Emperor\'s Light','grenade','legendary',L,'Thrown 60 ft. A blinding burst of faith in a 30-ft radius. Daemons and undead make a DC 18 Cha save: 8d6 radiant, half on a success; a summoned daemon left with 50 HP or fewer is banished. Everyone else is only dazzled (no effect).',{}),
 ('Entropic grenade','grenade','legendary',L,'Thrown 60 ft. 20-ft radius, DC 18 Con save: 6d6 necrotic, half on a success. All worn armour in the area loses 2 AC until repaired.',{}),
 ('Phosphex bomb','grenade','legendary',L,'Thrown 60 ft. 20-ft radius, DC 18 Dex save: 6d6 fire, half on a success. The ground burns for 1 minute: anything entering or starting a turn there takes 3d6 fire. Water does not put it out.',{}),
 ('Warp-shriek grenade','grenade','legendary',L,'Thrown 60 ft. 30-ft radius, DC 18 Wis save: 6d6 psychic and frightened for 1 minute (save again each turn), or half damage only. Gain 1 Corruption if you hear it too.',{}),
 ('Da Big Boomstikk','grenade','legendary',L,'Ork-made. Thrown 40 ft. 30-ft radius, DC 15 Dex save: 10d6 fire, half on a success. When you pull the pin, roll a d6: on a 1 it goes off in your hand.',{}),
]

USE2 = {
 'Scrap frag':{**G,'r':'40 ft','area':'10-ft radius','dmg':'2d4','dt':'piercing','save':'DEX 12','half':1},
 'Tar grenade':{**G,'area':'15-ft radius','save':'STR 12','dur':'1 minute','eff':'Difficult terrain; fail: speed 0 that turn'},
 'Firecracker grenade':{**G,'area':'20-ft radius','dur':'1 minute','eff':'Disadvantage on hearing Perception; sounds like a firefight'},
 'Flare grenade':{**G,'area':'30-ft light','save':'DEX 12','dur':'1 minute','eff':'Fail: can\'t be invisible or hidden'},
 'Grit bomb':{**G,'r':'40 ft','area':'10-ft radius','save':'CON 12','eff':'Blinded until the end of its next turn'},
 'Concussion grenade':{**G,'area':'10-ft radius','dmg':'1d6','dt':'thunder','save':'STR 12','half':1,'eff':'Fail: prone'},
 'Tripwire charge':{'a':'Action (placed)','r':'Touch','area':'15-ft radius','dmg':'2d6','dt':'piercing','save':'DEX 13','half':1,'eff':'Wire up to 15 ft; spot DC 13'},
 'Assault frag grenade':{**G,'area':'20-ft radius','dmg':'3d6','dt':'piercing','save':'DEX 13','half':1},
 'Cryo grenade':{**G,'area':'15-ft radius','dmg':'2d6','dt':'cold','save':'CON 13','half':1,'eff':'Fail: speed halved'},
 'Shock grenade':{**G,'area':'15-ft radius','dmg':'2d6','dt':'lightning','save':'DEX 13','half':1,'eff':'Fail: no reactions'},
 'Siege frag grenade':{**G,'area':'20-ft radius','dmg':'4d6','dt':'piercing','save':'DEX 15','half':1},
 'Thermite grenade':{**G,'area':'10-ft radius','dmg':'3d6','dt':'fire','save':'DEX 15','half':1,'eff':'Fail: armour −1 AC until repaired'},
 'Blight grenade':{**G,'area':'20-ft cloud','dmg':'4d6','dt':'poison','save':'CON 15','half':1,'dur':'1 minute','eff':'Fail: poisoned'},
 'Grav grenade':{**G,'area':'15-ft radius','dmg':'3d6','dt':'force','save':'STR 15','half':1,'eff':'Fail: pulled 10 ft and prone'},
 'Rad grenade':{**G,'area':'15-ft radius','dmg':'3d6','dt':'necrotic','save':'CON 15','half':1,'eff':'Fail: no healing for 1 minute'},
 'Artificer frag grenade':{**G,'area':'20-ft radius','dmg':'6d6','dt':'piercing','save':'DEX 17','half':1},
 'Thermal grenade':{**G,'area':'10-ft radius','dmg':'6d6','dt':'fire','save':'DEX 17','half':1,'eff':'Double vs vehicles and structures'},
 'Psyk-out grenade':{**G,'area':'20-ft radius','dmg':'4d6','dt':'psychic','save':'WIS 17','half':1,'eff':'Psykers and daemons only; fail: stunned. No powers inside for 1 minute'},
 'Stasis grenade':{**G,'area':'10-ft radius','save':'CON 17','eff':'Paralysed and untouchable until the end of its next turn'},
 'Rot grenade':{**G,'area':'15-ft radius','dmg':'6d6','dt':'necrotic','save':'CON 17','half':1},
 'Void grenade':{**G,'area':'15-ft radius','dmg':'4d10','dt':'force','save':'STR 17','half':1,'eff':'Fail: pulled to the centre'},
 'Sanctified fire-bomb':{**G,'area':'20-ft radius','dmg':'5d6','dt':'fire','save':'DEX 17','half':1,'eff':'Double vs daemons and undead'},
 'Cluster bomb':{**G,'area':'Three 10-ft blasts','dmg':'4d6','dt':'piercing','save':'DEX 17','half':1},
 'Haywire cascade grenade':{**G,'area':'20-ft radius','dmg':'6d6','dt':'lightning','save':'DEX 17','half':1,'eff':'Machines take double and shut down'},
 'Breaching krak':{'a':'Action','r':'30 ft','area':'One target','atk':1,'dmg':'8d6','dt':'force','eff':'Double vs vehicles and structures'},
 'Vortex grenade':{**G,'area':'10-ft sphere','dmg':'10d10','dt':'force','save':'STR 18','dur':'1 minute','eff':'Drifts 1d6 × 5 ft each round'},
 'Sunburst frag':{**G,'area':'30-ft radius','dmg':'8d6','dt':'piercing','save':'DEX 18','half':1},
 'Grenade with a Daemon in It':{**G,'area':'20-ft radius','dmg':'8d6','dt':'necrotic','save':'WIS 18','half':1,'eff':'A minor daemon appears; 1 Corruption'},
 'Chronal stasis bomb':{**G,'area':'20-ft radius','save':'CON 18','dur':'1 minute','eff':'Frozen in time; save each turn'},
 'Collapse charge':{**G,'area':'20-ft radius','dmg':'8d6','dt':'force','save':'STR 18','half':1,'eff':'Fail: pulled in and restrained'},
 'Shard of the Emperor\'s Light':{**G,'area':'30-ft radius','dmg':'8d6','dt':'radiant','save':'CHA 18','half':1,'eff':'Daemons and undead only; banishes weak daemons'},
 'Entropic grenade':{**G,'area':'20-ft radius','dmg':'6d6','dt':'necrotic','save':'CON 18','half':1,'eff':'Armour −2 AC until repaired'},
 'Phosphex bomb':{**G,'area':'20-ft radius','dmg':'6d6','dt':'fire','save':'DEX 18','half':1,'dur':'1 minute','eff':'Burning ground: 3d6 fire'},
 'Warp-shriek grenade':{**G,'area':'30-ft radius','dmg':'6d6','dt':'psychic','save':'WIS 18','half':1,'eff':'Fail: frightened 1 minute'},
 'Da Big Boomstikk':{**G,'r':'40 ft','area':'30-ft radius','dmg':'10d6','dt':'fire','save':'DEX 15','half':1,'eff':'On a d6 roll of 1 it goes off in your hand'},
}

# armour (armour:[AC base, Dex cap]; 99 = no cap, 0 = none), shields (name has "shield": +2 AC),
# slot pieces (slot, acb = AC, pa = power armour). Rare and up only.
ARMOUR2 = [
 # rare
 ('Hexagrammic carapace','armour','rare',9000,'Medium armour. AC 15 + Dex (max 2). Warding hexagrams in every plate: advantage on saves against being charmed or possessed by Warp entities.',{'armour':[15,2]}),
 ('Ballistic bodyglove','armour','rare',8000,'Light armour. AC 13 + Dex. Woven ballistic mesh: resistance to damage from Burst and Full Auto.',{'armour':[13,99]}),
 ('Kroot hunter\'s hide','armour','rare',7000,'Medium armour. AC 14 + Dex (max 2). Treated beast hide and bone plates: advantage on Stealth in jungle, forest and undergrowth.',{'armour':[14,2]}),
 ('Arbites riot plate','armour','rare',8500,'Heavy armour. AC 17 (Str 13). Disadvantage on Stealth. Built for riots: resistance to bludgeoning damage from mundane weapons.',{'armour':[17,0]}),
 ('Tempestus carapace','armour','rare',9500,'Medium armour. AC 15 + Dex (max 2). Storm-trooper plate with a built-in grav-chute: no falling damage, and you glide 2 ft sideways for every 1 ft you fall.',{'armour':[15,2]}),
 ('Boarding shield','armour','rare',6000,'Shield, +2 AC. Action: brace it on the deck and it becomes three-quarters cover for you and one ally behind you until you move.',{}),
 ('Vox-command helm','armour','rare',6000,'Helm, +1 AC. Built-in vox and auspex: allies who can hear you on the vox can use your Help action from up to 60 ft away.',{'slot':'helm','acb':1}),
 ('Carapace greaves','armour','rare',5000,'Greaves, +1 AC.',{'slot':'pants','acb':1}),
 ('Ceramite vambraces','armour','rare',6500,'Bracers, +1 AC. Heat-proof ceramite: resistance to fire damage from Flame weapons and grenades.',{'slot':'bracers','acb':1}),
 ('Void-runner boots','armour','rare',5500,'Boots. Speed +5 ft. Mag-locks: walk on metal walls and ceilings at full speed.',{'slot':'boots'}),
 # very rare (Relic)
 ('Artificer carapace','armour','veryrare',22000,'Medium armour. AC 16 + Dex (max 2). Masterwork plate etched with the deeds of its owners. No Stealth penalty.',{'armour':[16,2]}),
 ('Ignis-pattern power armour','armour','veryrare',26000,'Power-armour core (chest). Heavy armour, AC 17. Fire-hardened plate: resistance to fire damage.',{'pa':True,'armour':[17,0]}),
 ('Aeldari ghost-plate','armour','veryrare',24000,'Light armour. AC 15 + Dex. Wraithbone plates that weigh almost nothing: advantage on Acrobatics checks.',{'armour':[15,99]}),
 ('Ork mega-armour','armour','veryrare',16000,'Heavy armour. AC 19 (Str 17). Speed −10 ft, disadvantage on Stealth and Dex checks. Scrap plate with a power plant bolted to the back: your unarmed strikes deal 1d10 bludgeoning.',{'armour':[19,0]}),
 ('Bulwark of the Last Wall','armour','veryrare',20000,'Shield, +2 AC. Once per short rest, as a reaction when you are hit, cast Shield (no slot): +5 AC until your next turn.',{}),
 ('Mk VIII cuirass','armour','veryrare',25000,'Power-armour core (chest). Heavy armour, AC 17. A reinforced collar guards the neck: critical hits against you deal normal damage once per short rest.',{'pa':True,'armour':[17,0]}),
 ('Helm of the Watchful Eye','armour','veryrare',18000,'Helm, +1 AC. You see invisible creatures and objects within 30 ft, and you can\'t be surprised.',{'slot':'helm','acb':1}),
 ('Grav-boots','armour','veryrare',20000,'Boots. Once per short rest, bonus action: fly at 30 ft for 1 minute. If you\'re still in the air when it ends, you float down gently.',{'slot':'boots'}),
 ('Shroudweave gloves','armour','veryrare',16000,'Gloves. Advantage on Sleight of Hand. Once per long rest, cast Invisibility on yourself (no slot, concentration, 1 hour).',{'slot':'gloves'}),
 ('Iron-saint pauldrons','armour','veryrare',20000,'Pauldrons, +1 AC. Blessed iron: resistance to radiant and necrotic damage.',{'slot':'pauldrons','acb':1}),
 # legendary (Artefact)
 ('Salvaged Terminator plate','armour','legendary',L,'Power-armour core (chest). Heavy armour, AC 20 (Str 15). Speed −10 ft, can\'t Dash or swim. Resistance to slashing, piercing and bludgeoning damage from weapons without Power.',{'pa':True,'armour':[20,0]}),
 ('Living-metal shroud','armour','legendary',L,'Medium armour. AC 16 + Dex (max 2). Necron living metal: it repairs itself, and while you have at least 1 HP you regain 1 HP at the start of each of your turns.',{'armour':[16,2]}),
 ('Domino-field suit','armour','legendary',L,'Light armour. AC 14 + Dex. A Harlequin holo-suit that breaks into a thousand fragments when you move: if you moved 20 ft or more this turn, attacks against you have disadvantage until your next turn.',{'armour':[14,99]}),
 ('Armour of the Ashgrave Founder','armour','legendary',L,'Power-armour core (chest). Heavy armour, AC 18. The first Rogue Trader of the Ashgrave line wore it. Advantage on Charisma checks with Imperial nobles. Once per long rest, when an ally within 30 ft would drop to 0 HP, you take the damage instead, with resistance to it.',{'pa':True,'armour':[18,0]}),
 ('Storm shield of the Unbroken','armour','legendary',L,'Shield, +2 AC. Once per short rest, as a reaction, reduce one hit\'s damage by 4d10. Ranged attacks against you from more than 30 ft away have disadvantage.',{}),
 ('Halo-helm of the Sainted','armour','legendary',L,'Helm, +1 AC. Once per long rest, when you die, the halo flares: at the start of your next turn you return to life with 1 HP (Revivify). Each time it does, gain 1 Insanity.',{'slot':'helm','acb':1}),
 ('Daemon-bound plate','armour','legendary',L,'Heavy armour. AC 18. Cursed (see Cursed trait). Whenever you reduce a creature to 0 HP, you regain 10 HP. It whispers when you sleep.',{'armour':[18,0]}),
 ('Gauntlets of Mars Ascendant','armour','legendary',L,'Gloves. Your Strength score is 25 while you wear them (no effect if it is already higher). Servos whine with every handshake.',{'slot':'gloves'}),
 ('Seven-league grav-boots','armour','legendary',L,'Boots. You have a fly speed equal to your walking speed. Once per long rest, cast Dimension Door (no slot), up to 500 ft.',{'slot':'boots'}),
 ('Ring of the Unbowed Warrant','armour','legendary',L,'Ring, +1 AC and +1 to all saves. Once per long rest, as a reaction, gain resistance to all damage for 1 minute.',{'slot':'ring','acb':1}),
]

ITEMS2 = GRENADES + ARMOUR2

# attachments: key -> n name, for (ranged/rifle/pistol/clip/las/blade/melee/any), atk (to hit), dmg (flat damage),
# clip (clip multiplier), t rules, f lore, ov icon overlay, ty attachment type (one of each type per weapon), r rarity
# Caps per weapon (index.html ATT_CAP_BY_RAR): +1 to hit at every rarity; damage +2, or +3 with a Rare/Relic
# attachment fitted, or +4 with an Artefact attachment fitted.
ATTX = {
 # common
 'gunsling':dict(n='Combat sling',for_='ranged',t='Drawing or stowing this weapon doesn\'t use your free object interaction.',f='A grox-leather strap and quick-release clips. Every veteran has one; every recruit loses theirs.',ov='grip',ty='sling',r='common'),
 'lumen':dict(n='Lumen mount',for_='ranged',t='Bonus action: switch on a 30-ft cone of bright light. While it\'s on, anyone in the dark can see you too.',f='A bulb in a cage, clamped to the barrel. It lights the way and the target.',ov='dot',ty='rail',r='common'),
 'brake':dict(n='Muzzle brake',for_='clip',t='Burst and Full Auto save DC +1.',f='Slotted steel that throws the muzzle-flash sideways and keeps the barrel down.',ov='supp',ty='barrel',r='common'),
 'serrate':dict(n='Serrated edge',for_='blade',t='On a critical hit, add 1d4 slashing damage.',f='Teeth ground into the back of the blade by a bored sergeant.',ov='mono',ty='edge',r='common'),
 'baskethilt':dict(n='Basket hilt',for_='melee',t='You can\'t be disarmed of this weapon.',f='A cage of steel around the grip. Duellists call it cowardly, right before they fail to disarm you.',ov='grip',ty='guard',r='common'),
 # uncommon
 'holo':dict(n='Holo-sight',for_='ranged',atk=1,t='+1 to attack rolls with this weapon. Dim light doesn\'t give disadvantage on Perception to aim.',f='A glowing reticle that floats in a glass pane. It flickers when it is sulking.',ov='dot',ty='sight',r='uncommon'),
 'compensator':dict(n='Recoil compensator',for_='clip',t='Burst and Full Auto save DC +1, and Brace doesn\'t give disadvantage when you fire a Burst.',f='Gas vents that push the barrel down as fast as the recoil pushes it up.',ov='supp',ty='barrel',r='uncommon'),
 'bipod':dict(n='Bipod',for_='rifle',t='While you\'re prone or resting it on cover, the weapon counts as braced and gains Accurate.',f='Two folding legs. Snipers call them the most reliable friends they have.',ov='bayo',ty='stock',r='uncommon'),
 'drum':dict(n='Drum magazine',for_='clip',clip=2,t='Clip size doubled. Reloading takes your action and your bonus action.',f='A heavy round drum that holds far too many rounds for anyone\'s good.',ov='mag',ty='magazine',r='uncommon'),
 'burnedge':dict(n='Promethium-coated edge',for_='blade',dmg=1,t='+1 fire damage on a hit. The blade sheds dim light for 10 ft.',f='The edge is painted with promethium gel and lit. It smells like a refinery.',ov='hot',ty='edge',r='uncommon'),
 # rare
 'auspexsight':dict(n='Auspex sight',for_='ranged',atk=1,t='+1 to attack rolls. Ignore half cover, and see heat outlines through smoke and fog within 60 ft.',f='A sight that shows the world in heat and motion. Hiding is harder than it used to be.',ov='scope',ty='sight',r='rare'),
 'mcbarrel':dict(n='Mastercrafted barrel',for_='ranged',dmg=2,t='+2 damage on a hit.',f='A barrel bored true by a forge artisan over a month of prayer.',ov='supp',ty='barrel',r='rare'),
 'gyro':dict(n='Gyro-stabiliser',for_='rifle',t='Heavy and Brace never give disadvantage with this weapon, even after you move.',f='A humming gyroscope that holds the gun steady while you run.',ov='grip',ty='stock',r='rare'),
 'overcell':dict(n='Overcharged power cell',for_='las',dmg=3,clip=0.5,t='+3 damage on a hit; clip size halved.',f='A power cell pushed beyond safe limits by a tech-adept with a gambling problem.',ov='hot',ty='power cell',r='rare'),
 'powerfield':dict(n='Power-field generator',for_='melee',t='This weapon gains the Power trait.',f='A retrofit field generator that wraps a mundane weapon in a disruption field.',ov='shock',ty='power cell',r='rare'),
 'toxres':dict(n='Toxin reservoir',for_='blade',t='This weapon gains the Toxic trait (DC 14).',f='A tiny tank in the hilt that drips venom down a channel in the blade.',ov='mono',ty='injector',r='rare'),
 'markerlight':dict(n='Markerlight',for_='ranged',atk=1,t='+1 to attack rolls. On a hit, the next attack roll an ally makes against the target before your next turn has advantage.',f='A T\'au targeting laser. It paints targets for everyone else.',ov='dot',ty='sight',r='rare'),
 'sanctbarrel':dict(n='Sanctified barrel',for_='ranged',t='This weapon gains the Sanctified trait (+1d6 radiant against daemons, undead and Warp entities).',f='A barrel washed in holy water and engraved with litanies.',ov='supp',ty='barrel',r='rare'),
 'arcemitter':dict(n='Arc emitter',for_='melee',t='This weapon gains the Arc trait.',f='A coil that throws lightning off every strike.',ov='shock',ty='power cell',r='rare'),
 'quickload':dict(n='Quick-loader',for_='clip',t='Reloading this weapon is a bonus action.',f='A spring-loaded feed that slams in a new clip in a heartbeat.',ov='mag',ty='magazine',r='rare'),
 'gravgrip':dict(n='Grav-dampened grip',for_='melee',atk=1,t='+1 to attack rolls. This weapon loses the Unwieldy trait.',f='A grip with a tiny grav-plate that makes a heavy weapon feel light.',ov='grip',ty='grip',r='rare'),
 # very rare (Relic)
 'spirittarget':dict(n='Machine-spirit targeter',for_='ranged',atk=1,t='+1 to attack rolls. Once per short rest, when you miss with this weapon, reroll the attack.',f='A targeting cogitator housing a proud little machine spirit. It takes misses personally.',ov='scope',ty='sight',r='veryrare'),
 'relicbarrel':dict(n='Relic barrel',for_='ranged',dmg=3,t='+3 damage on a hit.',f='A barrel from a Dark Age weapon, fitted with reverence and a lot of shims.',ov='supp',ty='barrel',r='veryrare'),
 'plasmacoil':dict(n='Plasma coil',for_='clip',dmg=3,t='+3 damage on a hit; the damage becomes fire, and the weapon gains Overheat.',f='A plasma coil wrapped round the barrel. It turns bullets into small stars.',ov='hot',ty='power cell',r='veryrare'),
 'disruptor':dict(n='Disruption field emitter',for_='melee',dmg=2,t='+2 damage on a hit, and the weapon gains Power.',f='A field emitter salvaged from a relic power sword.',ov='shock',ty='power cell',r='veryrare'),
 'warpmag':dict(n='Warp-bound magazine',for_='clip',t='Never needs reloading. Each long rest: DC 13 Wis save or gain 1 Corruption.',f='A magazine with something trapped inside that makes more rounds. Don\'t ask where from.',ov='mag',ty='magazine',r='veryrare'),
 'phaseedge':dict(n='Phase edge',for_='blade',dmg=1,t='+1 damage on a hit, and the weapon gains Phase.',f='An edge that slips partly out of reality.',ov='mono',ty='edge',r='veryrare'),
 'hellinjector':dict(n='Hellfire injector',for_='any',t='This weapon gains Toxic (DC 15) and Agonising.',f='A Drukhari venom pump. It makes every wound a lesson.',ov='hot',ty='injector',r='veryrare'),
 'gravaccel':dict(n='Grav-accelerator',for_='ranged',t='Range doubled, and the weapon gains Knockback.',f='Grav-rings around the barrel that hurl rounds faster than they were meant to go.',ov='supp',ty='rail',r='veryrare'),
 'cryochamber':dict(n='Cryo-chamber',for_='any',dmg=1,t='+1 cold damage on a hit, and the weapon gains Cryo.',f='A coolant chamber that frosts the weapon. It mists when you breathe on it.',ov='hot',ty='coolant',r='veryrare'),
 'relicgrip':dict(n='Duellist\'s relic grip',for_='melee',atk=1,dmg=1,t='+1 to attack rolls and +1 damage. You can use Dexterity for attack and damage with it (Finesse).',f='The grip of a famous duellist\'s sword, worn smooth by a lifetime of victories.',ov='grip',ty='grip',r='veryrare'),
 # legendary (Artefact)
 'wrathcore':dict(n='Wrathful Core',for_='any',atk=1,dmg=2,t='+1 to attack rolls and +2 damage. Once per long rest, your next hit with this weapon is a critical hit.',f='An archeotech machine spirit of immense age and temper. It hates everything you hate, only more.',ov='shock',ty='machine spirit',r='legendary'),
 'sunbarrel':dict(n='Sunforged barrel',for_='ranged',dmg=4,t='+4 damage on a hit. Against daemons, the damage is radiant.',f='A barrel forged in the heart of a sun-engine. It glows in the dark.',ov='supp',ty='barrel',r='legendary'),
 'warpedge':dict(n='Warp-forged edge',for_='blade',dmg=3,t='+3 damage on a hit, and the weapon gains Rending. Cursed: each day you carry it, DC 12 Wis save or gain 1 Corruption.',f='An edge sharpened on a daemon\'s bones.',ov='mono',ty='edge',r='legendary'),
 'omnieye':dict(n='Eye of the Omnissiah',for_='ranged',atk=1,t='+1 to attack rolls. Ignore half and three-quarters cover, no disadvantage at long range, and you see invisible creatures within 60 ft.',f='A sight with a crystal lens that sees through lies and walls.',ov='scope',ty='sight',r='legendary'),
 'stellarcell':dict(n='Stellar power cell',for_='las',dmg=2,clip=2,t='+2 damage on a hit; clip size doubled; the weapon never overheats.',f='A power cell with a sliver of a star inside.',ov='hot',ty='power cell',r='legendary'),
 'knucklebone':dict(n='Saint\'s knucklebone',for_='any',t='Once per long rest, turn a miss with this weapon into a hit. Daemons and undead hit by it take +1d8 radiant.',f='A saint\'s finger bone in a silver reliquary, wired to the weapon with prayer-thread.',ov='grip',ty='charm',r='legendary'),
 'voidmag':dict(n='Void-shard magazine',for_='clip',t='Never needs reloading, and shots ignore resistance.',f='A magazine built round a void-shard that never runs empty.',ov='mag',ty='magazine',r='legendary'),
 'thundercore':dict(n='Thunder-core',for_='melee',dmg=2,t='+2 damage on a hit, and the weapon gains Concussive and Knockback.',f='A thunder hammer\'s generator packed into a smaller weapon. Every hit is a thunderclap.',ov='shock',ty='power cell',r='legendary'),
 'bloodrune':dict(n='Blood-drinker rune',for_='melee',dmg=1,t='+1 damage on a hit, and the weapon gains Life-drain.',f='A rune of red iron that drinks what the weapon spills and shares it with you.',ov='mono',ty='rune',r='legendary'),
 'displacer':dict(n='Displacer muzzle',for_='ranged',t='Shots teleport to the target: ignore all cover, even full cover if you know where the target is. The weapon gains Phase.',f='An archeotech muzzle that folds space for every shot.',ov='supp',ty='barrel',r='legendary'),
}
