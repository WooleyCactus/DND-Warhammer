/* Rogue Trader Manifest: the Insanity ladder.
   Insanity runs 0-100 in ten steps of 10. Each step has ten possible effects, drawn at random when a character crosses it;
   heal below it and cross again, and a different one is drawn. Effects last only while the character stays at or above
   their step. index.html reads window.RTM_LADDERS.insanity. */
(function(){
 const E=(id,n,t)=>({id,n,t});
 const steps={
  1:[
   E('sweat','Nervous Sweat','They sweat through everything. Disadvantage on Deception; advantage on Constitution saves against heat.'),
   E('voices','Phantom Voices','They hear their name in crowds and machine noise. Disadvantage on Perception checks that rely on hearing.'),
   E('jumpy','Jumpy','+1 to Initiative; disadvantage on Sleight of Hand.'),
   E('shoulder','Over the Shoulder','They keep checking behind them. Advantage on Perception to notice someone following them; disadvantage on Investigation, because they can\'t focus.'),
   E('dejavu','Déjà Vu','Once per session they may say "I\'ve seen this before", and the GM gives a true hint about the scene.'),
   E('teeth','Grinding Teeth','Advantage on Constitution saves to keep concentration; disadvantage on Performance and Persuasion.'),
   E('burning','Smell of Burning','They smell smoke that isn\'t there. Real fires don\'t alert them: disadvantage on Perception against fire and gas.'),
   E('charms','Superstition','They touch a dozen charms before every fight. Advantage on their first save each combat. If a charm is lost or taken, disadvantage on it instead.'),
   E('mutter','Muttering','They talk to themselves under stress. Disadvantage on Stealth in combat.'),
   E('dreams','Bad Dreams','Their first long rest each week brings no Heroic Inspiration, but the dream holds one true omen.')
  ],
  2:[
   E('counting','Counting','They count rivets, steps and bullets. Advantage on checks to tally or estimate numbers; disadvantage on Initiative.'),
   E('litany','Litany Hum','They hum a litany under their breath. Advantage on saves against fear; disadvantage on Stealth.'),
   E('flinch','Bell Flinch','Sudden loud noises make them flinch: an enemy\'s first attack each combat has advantage against them.'),
   E('ritualcheck','Ritual Check','They must check their weapon three times before a fight. If they don\'t, disadvantage on their first attack. If they do, +1 to it.'),
   E('knuckles','Knuckle Cracking','A nervous habit. Advantage on Intimidation; disadvantage on Persuasion with nobility.'),
   E('echolalia','Echolalia','Once per session they repeat an NPC\'s last words aloud without meaning to. Advantage on Insight with that NPC afterwards.'),
   E('hoarder','Hoarder','They pocket small things. Once per session they find a useful trinket on themselves, but they can\'t drop or sell gear without a DC 10 Wisdom save.'),
   E('sleepwalk','Sleepwalker','They wander at night. Once per long rest the GM rolls a d6: on a 1 they wake somewhere odd.'),
   E('scratch','Scratching','They scratch at their skin until it bleeds. Disadvantage on saves against disease; advantage on Constitution checks against pain.'),
   E('doorway','Doorway Pause','They stop at every threshold. Speed is 5 ft lower indoors, but they always spot traps on doorways.')
  ],
  3:[
   E('cracks','Cracks','Each time they gain Insanity, they roll short-term madness. In combat it lasts only until the end of their next turn, and they never lose control of their character: the GM rerolls stunned, paralysed or unconscious results.'),
   E('shaking','Shaking Hands','Disadvantage on ranged attacks for the first round of combat. After that, adrenaline steadies them: +1 to ranged attacks for the rest of it.'),
   E('startle','Startle','When an enemy appears suddenly, a DC 10 Wisdom save or they use their reaction to fire or lash out at it, wanted or not.'),
   E('terrors','Night Terrors','They need a DC 12 Wisdom save to benefit from a long rest\'s hit dice. On a fail they recover half.'),
   E('shutdown','Shutdown','When they drop below half HP, a DC 10 Wisdom save or they lose their bonus action next turn.'),
   E('laugh','Hollow Laugh','They laugh at terrible moments. Disadvantage on Persuasion after violence; advantage on saves against fear.'),
   E('blank','Blank Spots','They forget names. Disadvantage on History and on recalling NPC details; the party must remind them.'),
   E('overalert','Over-alert','+2 to Initiative, but they can\'t take a short rest without a DC 10 Wisdom save.'),
   E('freeze','Freeze','Once per session the GM can make them lose their movement for one turn as they lock up.'),
   E('survivor','Survivor\'s Edge','Each time they gain Insanity, they also gain temp HP equal to their level.')
  ],
  4:[
   E('dark','Fear of the Dark','In darkness: a DC 12 Wisdom save at the start of each turn or be frightened. But they never sleep through an ambush.'),
   E('void','Void Terror','Fear of open space. Disadvantage on checks and attacks during void walks and outside; advantage in tight corridors.'),
   E('xenorage','Xenophobic Rage','Advantage on attacks against xenos; disadvantage on every Charisma check involving them.'),
   E('clean','Cleanliness','They must wash after any fight or gain 1 Insanity. Advantage on saves against disease.'),
   E('gunfix','Gun Fixation','They will not part with their favourite weapon. +1 to hit with it; disadvantage with any other weapon.'),
   E('blood','Fear of Blood','Seeing an ally drop to 0 HP: a DC 12 Wisdom save or be frightened for a round. Advantage on Medicine.'),
   E('machine','Machine Dread','They distrust servitors and machines. Disadvantage on Tech-Use, but advantage on saves against machine-spirit and cogitator effects.'),
   E('ammo','Hoard the Ammo','They refuse to fire their last 5 rounds. Once per long rest, a "spare" magazine appears when they run out.'),
   E('debt','Debt Obsession','They must repay every favour, and collect every debt. Advantage on Insight with anyone who owes them; disadvantage on Persuasion when asking for help.'),
   E('number','Number Obsession','One number is holy to them. Rolling it on a die gives +2; rolling the number one less gives -2.')
  ],
  5:[
   E('breaking','Breaking Point','When an ally drops to 0 HP or a daemon appears, a DC 12 Wisdom save or be frightened or stunned for a round.'),
   E('longterm','Long-term Madness','Roll a lasting derangement on the long-term madness table. It lasts while they stay at 50 or above.'),
   E('berserk','Berserk Snap','When an ally drops to 0 HP, they rage: +2 melee damage and advantage on Strength checks, but they must attack the nearest enemy until combat ends.'),
   E('catatonic','Catatonic Spell','Once per long rest the GM can make them lose one full turn. Afterwards they get advantage on their next three rolls.'),
   E('fightflight','Fight or Flight','At the start of combat, roll a d6. On 1 to 3 they must move away from enemies on their first turn; on 4 to 6 they must charge.'),
   E('shell','Shell','Resistance to psychic damage, but they can\'t give or receive the Help action.'),
   E('weeping','Weeping','After every fight, a DC 10 Wisdom save or they can\'t take a short rest for an hour.'),
   E('tunnel','Tunnel Vision','Advantage on attacks against the last creature that hit them; disadvantage against anything else.'),
   E('fracture','Mind Fracture','Their Wisdom saves have disadvantage, but their Intelligence checks have advantage.'),
   E('breakaway','Breaking Away','When they fail a save against fear, they may choose to gain 1 Insanity to succeed instead.')
  ],
  6:[
   E('notes','Secret Notes','The GM passes them private notes about things only they see. Some are real.'),
   E('whisperweapon','Whispering Weapon','Their weapon talks to them. +1 to hit with it, but outside combat they need a DC 10 Wisdom save to put it away.'),
   E('deadspeak','The Dead Speak','A fallen comrade talks to them. Once per session it gives a true warning; once per session a lie.'),
   E('mirror','Mirror Self','They see a twin who acts a moment early. Advantage on Initiative; disadvantage on Insight.'),
   E('walls','Walls Breathe','Disadvantage on Investigation indoors, but they sense hidden doors and vents with a passive check.'),
   E('swarming','Swarming Vision','Insects crawl on everything. Disadvantage on Medicine and Survival checks to judge food or wounds.'),
   E('falsemap','False Map','Once per session the GM may tell them a corridor or route is there when it isn\'t.'),
   E('light','The Emperor\'s Light','They see holy light on the righteous. Once per long rest, ask the GM whether an NPC is lying, and get a true yes or no.'),
   E('rot','Rot Sight','Healthy people look like corpses to them. Disadvantage on Persuasion; advantage on spotting disease and infiltrators.'),
   E('doubled','Doubled Sound','Every sound echoes twice. They can\'t be deafened, but have disadvantage on Perception to locate a sound.')
  ],
  7:[
   E('trustnone','Trust No One','They can\'t take the Help action from allies, and have disadvantage on Insight. They have advantage against illusions and once per session see through a lie.'),
   E('traitor','The Traitor Among Us','They are sure one NPC ally or contact is a traitor; the GM secretly picks who, and decides whether it\'s true. Advantage on Insight against that NPC; disadvantage on Persuasion with them.'),
   E('armed','Sleeps Armed','They never take armour off. They can\'t be caught unarmoured, but they recover one fewer hit die per long rest.'),
   E('cup','Poisoned Cup','They won\'t eat or drink what others prepare. Immune to being poisoned by food; disadvantage on Persuasion at feasts and negotiations.'),
   E('clarity','Cold Clarity','Once per long rest, after the GM describes a scene, they ask one question and get a full, true answer.'),
   E('escape','Escape Routes','They always know the way out. +10 ft speed when moving away from enemies; disadvantage on attacks while cornered.'),
   E('ledger','Watcher\'s Ledger','They keep notes on everyone. Advantage on History and Investigation about people; NPCs who find the notes turn hostile.'),
   E('ears','Sharp Ears','Passive Perception +5, but they can\'t sleep near noise. Long rests in loud places give no benefit.'),
   E('mask','Behind the Mask','They see through disguises automatically. Allies who lie to them, even kindly, give them 1 Insanity.'),
   E('preempt','Pre-emptive Strike','When an NPC acts suspiciously, they may attack first with advantage. The GM decides whether the NPC was ever a threat.')
  ],
  8:[
   E('focus','Berserk Focus','When they hit, their next attack that turn has advantage. They can\'t stop attacking until no enemy is within reach.'),
   E('second','Second Personality','When they roll a natural 1, the other one takes over until the end of their next turn. It has different goals, and the GM tells the player what.'),
   E('savant','Savant Genius','Expertise in one Intelligence skill. They can\'t make Charisma checks without a DC 12 Wisdom save first.'),
   E('messiah','Messiah Complex','They believe the Emperor speaks through them. Advantage on Persuasion with the devout. If a Persuasion check with clergy fails, the clergy turn hostile.'),
   E('pain','Pain Doesn\'t Matter','Resistance to bludgeoning damage, but they can\'t tell how hurt they are: the GM tracks their HP privately.'),
   E('martyr','Martyr','When an ally within 5 ft is hit, they may take the hit instead. They must, if they fail a DC 12 Wisdom save.'),
   E('strategist','Mad Strategist','Once per combat, as a bonus action, they shout a wild plan: one ally gets advantage on their next attack and +10 ft speed this turn. They have disadvantage on their own next attack, because they\'re watching the plan and not the enemy.'),
   E('routine','Iron Routine','They must follow the same morning ritual. When the day starts with it, advantage on their first save that day; when it\'s disrupted, disadvantage on their first attack.'),
   E('belief','Unkillable Belief','When they drop to 0 HP, a DC 10 Wisdom save to drop to 1 HP instead. The DC rises by 5 each time until a long rest.'),
   E('machinetalk','Talking to the Machine','They speak to machine spirits, and the machines answer. Advantage on Tech-Use; servitors may obey them over their owners.')
  ],
  9:[
   E('hyperfocus','Hyperfocus','Once per short rest, pick a creature: advantage on every attack against it until it drops.'),
   E('recall','Perfect Recall','They remember everything they have ever seen. Advantage on all Intelligence checks.'),
   E('fearless','Fearless','Immune to the frightened condition. They can\'t retreat from a fight they started.'),
   E('calculated','Calculated Violence','Once per turn, add their Intelligence modifier to a damage roll.'),
   E('threads','Sees the Threads','Once per long rest, after any roll, they declare it was foreseen and it is rerolled.'),
   E('emptymind','Empty Mind','Immune to psychic damage and to being charmed. Psykers can\'t read or touch their mind.'),
   E('unstoppable','Unstoppable','They ignore the first level of exhaustion and the effects of being prone.'),
   E('pattern','The Pattern','Once per session, the GM must tell them the next thing an enemy plans to do.'),
   E('endurance','Mad Endurance','+2 HP per level while at 90 or above.'),
   E('saint','Laughing Saint','Allies within 10 ft have advantage on saves against fear. They themselves get no Heroic Inspiration from long rests.')
  ],
  10:[
   E('broken','Broken','The character retires, or becomes an NPC. Make a new character.'),
   E('catatonia','Catatonia','They stop. The body lives on, but the player makes a new character.'),
   E('asylum','The Asylum','Arbites drag them to a sanatorium. A rescue mission could bring them back at 70.'),
   E('laststand','Last Stand','One final scene at full power, with advantage on everything. Then they are gone.'),
   E('turned','Turned','Their mind belongs to someone else now. They become an enemy NPC.'),
   E('pilgrim','Pilgrim','They walk off to find the Emperor. They might appear later as a prophet.'),
   E('servitor','Servitor','The Mechanicus takes them for parts. They may meet the party again, lobotomised.'),
   E('wiped','Mind Wiped','The Inquisition wipes their mind. The player makes a new character.'),
   E('host','Daemon Host','Their empty mind lets something in. They become the GM\'s monster.'),
   E('shattered','Shattered Mirror','Roll twice on this step; both happen, in whatever order makes the best story.')
  ]
 };
 window.RTM_LADDERS=window.RTM_LADDERS||{};
 window.RTM_LADDERS.insanity={steps};
})();
