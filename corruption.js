/* Rogue Trader Manifest: the Corruption ladder.
   Corruption runs 0-100 as ten steps of 10. Steps 1, 4, 5, 7, 9 and 10 are fixed. Steps 2, 3, 6 and 8 draw a random
   effect from their pool each time the character crosses that step; cleanse below it and cross again, and they draw anew.
   Every effect lasts only while the character stays at or above its step. index.html reads window.RTM_CORR. */
(function(){
 const E=(id,n,t)=>({id,n,t});
 const FIXED={
  1:E('whispers','Whispers','Once per session the GM may whisper a temptation. Take it and you gain advantage on one roll, and 2 more Corruption.'),
  4:E('attention','Attention','Something in the warp is watching. Once per long rest the GM can force disadvantage on one of your d20 rolls. If you are a psyker, your Perils of the Warp save is rolled on a d10 instead of a d20.'),
  5:E('marked','Marked','A Chaos god has claimed you. Faith casters lose their spellcasting until cleansed.'),
  7:E('stain','Warp-stain and Hunted','The taint shows, and it lets hunters find you. Clergy and the devout know you for a heretic and will fight. You have disadvantage on saves against warp effects. The GM may roll on the Hunted table at any time, including each time you take a turn in combat.'),
  9:E('edge','The Edge','You stand at the brink, and the warp pays well. You gain a boon from the Edge table. After every long rest, make a flat d20 roll: 11 or higher holds, 10 or lower and you gain 1 Corruption.'),
  10:E('lost','Lost','The warp takes you. The character dies, or becomes the GM\'s to command.')
 };
 const MARKS=[
  E('khorne','Mark of Khorne','Boon: +2 damage on melee hits, and advantage on saves against psychic powers. Bane: you cannot knowingly flee a fight without a DC 12 Wisdom save, and you have disadvantage on Persuasion.'),
  E('nurgle','Mark of Nurgle','Boon: resistance to poison damage, immunity to disease, and +1 hit point per level. Bane: your speed drops by 10 ft, and the stench gives you disadvantage on Stealth and Persuasion.'),
  E('tzeentch','Mark of Tzeentch','Boon: +1 to your spell save DC and spell attacks, and once per long rest you may reroll any d20. Bane: you cannot leave a mystery alone, and you have disadvantage on saves against illusions and charms.'),
  E('slaanesh','Mark of Slaanesh','Boon: advantage on Charisma checks and +10 ft speed. Bane: when offered a luxury or indulgence, make a DC 13 Wisdom save or take it. You also have disadvantage on saves against charms.')
 ];
 const POOLS={
  2:[
   E('coldspots','Cold Spots','Animals, servitors and machine spirits shy from you: disadvantage on Animal Handling and on Tech-Use with cogitators. Once per session a light or screen near you flickers at a dramatic moment.'),
   E('warpluck','Warp Luck','Once per session you may reroll any one die. The GM then gets one reroll against you before your next long rest.'),
   E('flickers','Flickers','When you roll a natural 1, something visible happens: icons weep, lumens die, a vox crackles with your name. Harmless, but people notice.'),
   E('gravechill','Grave Chill','Your touch is cold as a tomb. Resistance to cold damage, but anyone you touch flinches: disadvantage on Persuasion after a handshake or embrace.'),
   E('weepingicons','Weeping Icons','Imperial icons near you weep red. Advantage on Intimidation against the devout, disadvantage on Religion checks.'),
   E('echo','Echoing Voice','A second, fainter voice speaks under yours. Advantage on Intimidation; disadvantage on Stealth while you talk.'),
   E('restless','Restless Sleep','You need only 4 hours for a long rest, but you recover one fewer hit die from it.'),
   E('witchsight','Witch-sight','You can tell if a creature within 30 ft is a psyker. Bright sunlight gives you headaches: disadvantage on Perception in it.'),
   E('lagshadow','Lagging Shadow','Your shadow moves a moment after you. Advantage on Stealth in dim light; animals are hostile to you.'),
   E('warptongue','Warp Tongue','Once per long rest you understand any one sentence, spoken or written, in any language. Once per session the GM may make you blurt out a truth at the worst moment.'),
   E('statictouch','Static Touch','Once per long rest, touch a cogitator, door lock or vox to make it fail for 1 minute. Disadvantage on checks to repair machines.'),
   E('luckystain','Ill Omen','Once per long rest, add 1d4 to a roll after you see it. A small bad omen follows each use: milk sours, a candle gutters, a dog howls.'),
   E('bloodscent','Bloodscent','You smell blood within 60 ft: advantage on Survival to track the wounded. When a creature next to you is below half HP, you have disadvantage on Concentration saves.'),
   E('nighteyes','Night Eyes','Darkvision 60 ft, or 30 ft more if you have it. Your eyes glint: others have advantage on Perception to spot you in darkness.'),
   E('unquietdead','Unquiet Dead','Corpses twitch as you pass. Advantage on Medicine and Investigation to learn how something died. Servitors and hounds won\'t come near you.'),
   E('feverheat','Fever Heat','Your skin runs hot. Advantage on saves against extreme cold, disadvantage on Constitution saves against extreme heat.'),
   E('latereflection','Late Reflection','Mirrors show you half a second late. Once per session, an NPC who sees it is frightened until the end of their next turn.'),
   E('flies','Halo of Flies','Flies gather around you. Disadvantage on Stealth; advantage on Intimidation against commoners.'),
   E('glimpse','Fleeting Glimpse','Once per long rest, when you are hit, you saw it a heartbeat early: use your reaction to give the attack disadvantage, then take 1d4 psychic damage.'),
   E('ashtaste','Ashen Taste','All food tastes of ash. You can go a week without eating, but stims and medicae heal you 2 fewer hit points.')
  ],
  3:[
   E('warpdreams','Warp Dreams','Nightmares. Your first short rest each day heals only half of the hit dice you spend. Once per long rest you may ask the GM one question and get a cryptic but true answer.'),
   E('firstpact','The First Pact','The GM offers three boons, such as +1 to hit, resistance to one damage type, or darkvision; pick one. When you lean on it in a scene, the GM may ask for a DC 10 Wisdom save or 1 more Corruption.'),
   E('surges','Surges','On a natural 20, roll a d6 for a warp boon: +2d6 psychic damage, a 15 ft blink, or temp HP equal to your level. On a natural 1, roll a d6 for a bane: you fall prone, are deafened for a round, or take 1d6 psychic damage.'),
   E('ironhide','Iron Hide','Your skin thickens into plates. +1 AC, but helmets no longer fit.'),
   E('warpeyes','Warp Eyes','Darkvision 60 ft, or 30 ft more if you have it. Sunlight sensitivity: disadvantage on attacks and Perception in direct sunlight.'),
   E('barbedtongue','Barbed Tongue','Advantage on Intimidation and Deception; disadvantage on Persuasion.'),
   E('quicksilver','Quicksilver Blood','+10 ft speed; disadvantage on Constitution saves against poison and disease.'),
   E('grasping','Grasping Fingers','Long, jointed fingers. Advantage on Athletics to grapple and climb, but gloves and gauntlets no longer fit.'),
   E('calm','Unnatural Calm','Advantage on saves against being frightened. Other people\'s feelings seem far away: disadvantage on Insight.'),
   E('hollowbones','Hollow Bones','No damage from falls of 30 ft or less. Bludgeoning hits against you deal 2 extra damage.'),
   E('secondpulse','Second Pulse','Once per long rest, when you drop to 0 HP, roll a d6. On 4 or more you drop to 1 HP instead. On a 1 you gain 2 Corruption.'),
   E('warpwhisperer','Warp Whisperer','You learn one cantrip of your choice from any list (Wisdom is its ability). Each time you cast it, the GM gets a free Whisper this session.'),
   E('bitterblood','Bitter Blood','Anything that bites or drains you takes 1d6 poison damage. Medicae have disadvantage on Medicine checks to treat you.'),
   E('thornskin','Thorned Skin','A creature that grapples you or hits you unarmed takes 1d4 piercing damage. Armour takes twice as long to put on.'),
   E('mirrormind','Mirror Mind','Advantage on saves against charms; disadvantage on Insight.'),
   E('ravenous','Ravenous','Once per short rest, regain 1d8 HP by eating something raw. Anyone who watches is put off: disadvantage on Persuasion with them for the scene.'),
   E('warppocket','Warp Pocket','One fist-sized object can vanish into your palm; bring it back as a bonus action. Searches never find it, but auspex scans flag you as anomalous.'),
   E('daemonsight','Daemon Sight','Once per long rest, for 1 minute, you see invisible creatures and through illusions. While it lasts you have disadvantage on Wisdom saves.'),
   E('bloodprice','Blood Price','Once per long rest, spend up to 2 hit dice as a bonus action in combat. You can\'t spend hit dice on your next short rest.'),
   E('sixthfinger','Sixth Finger','Advantage on Sleight of Hand. Guards search you harder: disadvantage on Deception at checkpoints.')
  ],
  6:[
   E('fleshwarp','Fleshwarp Claws','Your nails become claws: unarmed strikes deal 1d6 slashing. Fine work is beyond you: disadvantage on Sleight of Hand and delicate Tech-Use.'),
   E('boundthing','Bound Thing','A minor warp entity nests in your weapon: +1d6 psychic damage on hits. Once a day it demands feeding, by a kill or 1 more Corruption. Refuse and it falls silent until fed.'),
   E('carapace','Carapace','+2 AC while you are not in heavy armour, and heavy armour no longer fits.'),
   E('warpmaw','Warp Maw','A second mouth opens on your torso: bite as a bonus action for 1d8 piercing. Disadvantage on Persuasion and Deception unless it is covered.'),
   E('tentacle','Tentacle Arm','One arm becomes a tentacle: your melee reach grows by 5 ft. That arm can\'t hold a two-handed weapon.'),
   E('eyeseverywhere','Eyes Everywhere','Extra eyes open across your skin. You can\'t be surprised and have advantage on sight-based Perception, but bright flashes (flashbangs, photon flares) blind you for 1 minute with no save.'),
   E('acidblood','Acid Blood','A creature that hits you in melee takes 1d6 acid damage. Healing from medicae, stims and spells is halved.'),
   E('shadowstep','Shadowstep','Once per short rest, in dim light or darkness, teleport 30 ft as a bonus action. You can\'t take a short rest in bright light.'),
   E('unholystr','Unholy Strength','+2 Strength (to a maximum of 22). Disadvantage on Sleight of Hand and fine tools.'),
   E('warptough','Warp-touched Flesh','Resistance to necrotic and psychic damage; vulnerability to radiant damage.'),
   E('glamour','Glamour','Once per long rest, cast charm person without a slot (DC 8 + proficiency + Charisma). Afterwards the target knows something unnatural happened, and talks.'),
   E('bonespurs','Bone Spurs','Unarmed strikes deal 1d8 piercing. Armour sits badly over the spurs: -1 AC while armoured.'),
   E('mindsong','Mindsong','Telepathy out to 30 ft. Psykers within 30 ft hear your surface thoughts too.'),
   E('regrowth','Warp Regrowth','In combat, regain 1 HP at the start of each of your turns while you have at least 1 HP. Fire damage stops it until your next turn.'),
   E('swarm','Insect Swarm','Once per short rest, release a swarm for 1 minute: a 10 ft radius around you is lightly obscured, and others who start their turn in it take 2d4 piercing. You smell of rot: disadvantage on Persuasion.'),
   E('livingshadow','Living Shadow','Your shadow can take the Help action as your bonus action, within 15 ft. Once per session, the GM may have it act on its own.'),
   E('doomsight','Doom Sight','Once per long rest, when the GM says an attack hits you, you foresaw it and it misses instead. The next attack against you that turn has advantage.'),
   E('corrosive','Corrosive Touch','Once per short rest, touch a mundane object to corrode it: ruin a lock, or give a weapon -1 to damage or armour -1 AC. Gloves rot on your hands.'),
   E('fellvoice','Fell Voice','Once per short rest, a shout: creatures within 15 ft make a Wisdom save against your spell DC or are frightened for 1 round. Your voice is ruined: disadvantage on Performance and Persuasion.'),
   E('fangs','Fangs','Bite for 1d6 + Strength, and heal half the damage dealt, once per turn. After a long rest without drinking blood, you have disadvantage on Wisdom checks until you do.')
  ],
  8:[
   E('thevoice','The Voice','Once per session the GM speaks an impulse. Obey and you have advantage on that action. Resist with a DC 15 Wisdom save: on a fail you do it anyway; on a success you lose your bonus action and reaction this turn.'),
   E('thedeal','The Deal','Once per session the voice offers a deal: take one action of its choosing and gain an Edge boon until your next long rest. Refuse and you have disadvantage on your next Wisdom save.'),
   E('possession','Possession Flicker','Once per session the GM controls you for one round of combat. You have advantage on every attack that round, and you remember all of it.'),
   E('daemonarm','Daemon Arm','One arm becomes a daemonic limb: melee attacks with it deal 2d8 slashing and count as magical. It can hold nothing else.'),
   E('warpgate','Warp Gate','Once per long rest, cast dimension door without a slot. Each time, something small comes through with you; the GM decides what.'),
   E('soulhunger','Soul Hunger','When you kill a creature, gain temp HP equal to its level or CR (minimum 1). A day without a kill gives you disadvantage on Wisdom saves.'),
   E('watcher','The Watcher','A daemon looks out through your eyes. You can\'t be blinded. Once per session the GM may use what you have seen against the party.'),
   E('unholyres','Unholy Resilience','Resistance to damage from mundane weapons; vulnerability to radiant damage and blessed weapons.'),
   E('twinsoul','Twin Soul','When you fail a Wisdom save, the other one takes over until the end of your next turn. You still roll, but the GM chooses your actions.'),
   E('bloodrites','Blood Rites','Before a fight, cut yourself for 1d10 damage. Your first attack has advantage and deals +1d10 damage.'),
   E('frenzy','Warp Frenzy','Below half HP you frenzy: +2 to hit and damage, but you must attack the nearest creature, friend or foe if no enemy is in reach.'),
   E('blackhalo','Black Halo','The light within 10 ft of you is always dim. Allies inside have advantage on Stealth; holy places reject you, and doors there won\'t open for you.'),
   E('hexeye','Hex Eye','Once per short rest, curse a creature you can see: it has disadvantage on its next save. The first use each day costs you 1d6 psychic damage.'),
   E('painfeast','Pain Feast','When an ally within 30 ft takes damage, gain 1 temp HP (up to your level). Allies who rest beside you recover one fewer hit die.'),
   E('hollowheart','Hollow Heart','Immune to charmed and frightened. You can\'t receive Heroic Inspiration, and you have disadvantage on Insight.'),
   E('daemontongue','Daemon Tongue','You speak the daemon tongue. Once per long rest, command a daemon (Charisma save) not to attack you for 1 minute. Daemons on the Hunted table go for you first.'),
   E('warpburn','Warp Burn','Your skin smoulders. Melee attackers take 1d6 fire damage. Paper and cloth you hold for long start to burn.'),
   E('longfall','The Long Fall','Once, when you would die, you vanish and reappear 1d100 ft away at 1 HP. After that, this effect ends.'),
   E('reaching','Reaching Hands','Once per short rest, hands from the warp hold a creature within 30 ft: Strength save or restrained for 1 minute. Each use costs you 1 Insanity.'),
   E('puppet','Puppet Strings','Once per long rest, a creature within 60 ft makes a Wisdom save or takes one action you choose. In return, the GM chooses one action for you this session.')
  ]
 };
 const EDGE=[
  ['Unholy Vigour','Regenerate 5 HP at the start of each turn while above 0 HP.'],
  ['Warp Step','Teleport 30 ft as a bonus action, three times per long rest.'],
  ['Daemon Hide','Resistance to bludgeoning, piercing and slashing from mundane weapons.'],
  ['Second Shadow','A shadow-double gives you advantage on attacks against anything you flank.'],
  ['Eyes of the Abyss','Truesight 30 ft.'],
  ['Hunger','Each kill heals you for 2d10.'],
  ['Unbreakable Will','Immune to the charmed and frightened conditions.'],
  ['Warp Flame','Melee hits deal +1d8 fire damage that ignores resistance.'],
  ['Dread Presence','Enemies that start their turn within 10 ft make a DC 15 Wisdom save or are frightened.'],
  ['Uncanny Speed','+15 ft speed and an extra reaction each round.'],
  ['Refusal of Death','The first time each day you drop to 0 HP, you drop to 1 HP instead.'],
  ['Mind Spike','Once per short rest, 4d10 psychic damage to a creature within 60 ft (Wisdom save for half).'],
  ['Iron Grip','Your weapon can\'t be disarmed, and each hit pushes the target 10 ft.'],
  ['Warp Wings','Fly speed 40 ft.'],
  ['Fated','Once per long rest, turn any roll within 60 ft into a natural 20 or a natural 1.'],
  ['Many Mouths','You speak and understand every language. Advantage on Intimidation.'],
  ['Blood Tithe','Spend 10 HP to cast a spell or use a limited power without spending a slot or use.'],
  ['Unseen','Invisible while you don\'t move, attack or cast.'],
  ['Daemon Strength','Your Strength becomes 24.'],
  ['Roll twice','The voice laughs. Roll twice more on this table and keep both.']
 ];
 // The GM rolls Hunted by hand. Middle odds: about 2.75 arrivals in a 5-round fight.
 const HUNTED=[[1,9,'Nothing comes.'],[10,14,'One daemon: roll the d10 below.'],[15,17,'A daemon, then roll the d10 again for a second.'],[18,20,'An Inquisitor squad arrives.']];
 const DAEMONS=['Nurgling swarm: weak, many, and slow to kill.','Bloodletter: a hard-hitting melee daemon.','Pink Horror: when it dies it splits into two lesser horrors.','Daemonette: fast, and goes for the most charming character.','Plaguebearer: its aura poisons everyone nearby.','Flesh Hound: tracks the Hunted character through anything.','Screamer pack: flying, diving at the back line.','Warp Fury: unaligned and erratic, attacking the nearest creature.','A daemon of the god whose Mark you bear.','A Herald: a mini-boss that commands any other daemons present.'];
 window.RTM_CORR={FIXED,MARKS,POOLS,EDGE,HUNTED,DAEMONS};
})();
