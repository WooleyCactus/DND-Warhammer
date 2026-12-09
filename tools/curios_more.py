"""100 more curios, Rare and up only (2026-12-09). They form the GM's "Rare curio (d100)" table.
Generates the /* CURIOS-MORE-START */ ... /* CURIOS-MORE-END */ block right after `const CURIO_ITEMS=` in index.html
and guide.html. Safe to re-run. Then run tools/build_catalog.py.
Curio rules (rt-relic-forge Curio mode): one memorable trick with numbers and a limit, and the joke cuts both ways."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

R, V, A = 'rare', 'veryrare', 'legendary'
C = [
 # ---- Rare (1-50) ----
 ('Subscription Purity Seal', R, 'Requires bonding (Faith). Advantage on saves against Corruption while it is "active". Every dawn, pay 50 Thrones or it lapses and you have disadvantage on those saves until you pay twice. Cancelling needs a DC 18 Persuasion check against a servitor that only says "Praise be".'),
 ('Influencer Servo-Skull', R, 'Follows you and records everything. Once a day, play back a heroic moment: one ally who watches gains 1d8 temporary HP. It also posts the footage on every public vox-board, so your enemies always know roughly where you are.'),
 ('Self-Righteous Commissar Hat', R, 'While worn: once per short rest, bonus action, shout an order; an ally who can hear you can use its reaction to move up to half its speed or make one attack. On a natural 1 on any of your rolls, the hat demands you "make an example" of someone and you have disadvantage on Persuasion for 1 hour.'),
 ('Cogitator That Only Says "Have You Tried Turning It Off"', R, 'Action: hold it against a device. The device shuts down for 1 minute (constructs and servitors: DC 14 Con save). Once per short rest. It says the line out loud, every time, at full volume.'),
 ('Bottomless Bag of Corpse-Starch', R, 'Pull out a ration as a bonus action: it counts as a meal and gives 1d4 temporary HP. Unlimited. Every tenth bar is something you should not have eaten: DC 12 Con save or poisoned for 1 hour.'),
 ('Grox in a Stasis Capsule (Organic, Free-Range)', R, 'Crack the capsule (action): a fully grown grox appears for 1 hour and fights for you (use riding horse stats, 2d6 bludgeoning bite). Once per long rest. It is absolutely furious about the capsule, so on a d6 roll of 1 it attacks you first.'),
 ('Ministorum Tithe Collection Plate', R, 'Pass it round a crowd (1 minute): it collects 2d10 Thrones from strangers, once a day. A priest within 1 mile always knows you have it and wants their cut (half, or a sermon).'),
 ('Psychic Horoscope Slate', R, 'Each dawn it gives a vague prophecy. Once a day, add 1d6 to one roll that matches the prophecy (GM decides). On a 1 on that d6, the prophecy was about someone else and you take 1d6 psychic.'),
 ('The Ledgerers\' Overdue Notice', R, 'A cursed invoice. Present it to someone (action): DC 15 Wis save or they believe they owe you money and spend their next turn trying to pay you. Once per long rest. Each use, your own debts grow by 10% (GM tracks).'),
 ('Emergency Lho-Stick (Break Glass)', R, 'Smoke it as a bonus action: you are immune to the frightened condition for 1 minute and have advantage on one Intimidation check. Then you cough for an hour: disadvantage on Stealth. 3 sticks per pack; the pack refills at dawn.'),
 ('Battle-Ready Pet Squig', R, 'A squig that likes you. Bonus action: it bites a creature within 5 ft (+5 to hit, 1d8 piercing). It eats 1 Thrones\' worth of anything a day, including your boots, and screams if left alone.'),
 ('Haunted Vox-Bead', R, 'Once a day, ask it one question about a place within 1 mile: a dead crewman answers truthfully, but only about things that happened there. It also whispers the last words of every corpse you walk past.'),
 ('Ork Mega-Kustom Lighter', R, 'Action: a 15-ft cone of flame, DC 13 Dex save, 3d6 fire, half on a success. 3 charges, regains 1d3 at dawn. On a natural 1 on any attack roll you make while carrying it, it lights by itself.'),
 ('Indulgence Coupon (Valid on Minor Heresies Only)', R, 'Tear it up to remove 1 Corruption gained in the last 24 hours. One use. A Ministorum clerk will later ask for the stub, and you do not have the stub.'),
 ('Mechanicus Terms and Conditions Scroll', R, 'Unroll it (action): every construct and servitor within 30 ft must stop and read it: DC 14 Int save or incapacitated until the end of its next turn. Once per long rest. You are now legally bound by clause 4,117.'),
 ('Glow-in-the-Dark Ogryn Teddy', R, 'Any Ogryn or Ork who sees it must make a DC 13 Wis save or become friendly to you for 10 minutes (they want to hug it). Dim light 10 ft. Children and Ogryns follow you around.'),
 ('Self-Stirring Recaf Mug of Vigilance', R, 'Drink from it at the start of a long rest: you need only 4 hours of sleep and gain advantage on your next initiative roll. You also cannot stop talking until midday.'),
 ('Hive Ganger\'s Lucky Rat', R, 'A rat that lives in your coat. Once per long rest, when an attack hits you, the rat jumps out and the attack hits it instead (the rat dies dramatically). It always comes back by dawn, slightly different each time.'),
 ('Collapsible Shrine', R, 'Action: it unfolds into a 5-ft shrine for 10 minutes. Allies who pray there during a short rest regain an extra 1d6 HP. Pilgrims will turn up to worship and leave offerings that you are not allowed to take.'),
 ('Tin of Sardines From the Before-Times', R, 'Open it (action): every creature within 15 ft that can smell makes a DC 14 Con save or is poisoned for 1 minute. One use. Inside there is one sardine, which is still alive.'),
 ('Bureaucratic Seal of Approval', R, 'Stamp a document (action): Imperial officials accept it as real unless they beat DC 17 on Investigation. Three stamps, regained at dawn. Each stamp also files a copy with the Administratum, who now know what you are doing.'),
 ('Ratling\'s Bottomless Hip Flask', R, 'Never runs dry. Once per long rest, a drink cures the poisoned condition. Each drink after the first in a day: disadvantage on Dex checks for 1 hour.'),
 ('Imperial Infantryman\'s Uplifting Pocket Speaker', R, 'Plays tinny martial hymns. While it plays, you and allies within 30 ft have advantage on saves against being frightened. Everyone within 300 ft can hear it, and it has no off switch, only "louder".'),
 ('Bootleg Rosarius (Made in Footfall)', R, 'Once per long rest, when you take damage, reduce it by 2d10. On a d6 roll of 1 when it triggers, it shorts out and you also take 1d6 lightning, and it can\'t be used again until repaired (100 Thrones).'),
 ('Eldar Wraithbone Toothpick', R, 'Pick your teeth with it (bonus action): advantage on your next Insight check. Aeldari who see it are horrified: disadvantage on Persuasion with them, forever.'),
 ('The Commissar\'s Clipboard', R, 'While you hold it, people assume you are in charge: advantage on Deception to give orders to Imperial troops and crew. If anyone checks the clipboard, it lists them for summary execution.'),
 ('Probably-Blessed Bolt Shells (Box of 6)', R, 'Bolt shells. Load one: on a hit, +2d6 radiant. On a d6 roll of 1, it was not blessed and it jams the weapon. When the box is empty, a priest refills it for a "donation" of 300 Thrones.'),
 ('Grot Butler', R, 'A tiny grot in a waistcoat. Bonus action: it hands you an item from your pack or picks one up within 5 ft. It also steals 1d6 Thrones a day, and if you find out, it cries.'),
 ('Hivequake Insurance Policy', R, 'Once, when you would take falling or crushing damage, you take none instead. Then the policy is void, and a Ledgerer turns up within a week to raise your premium (100 Thrones a month, or it is void anyway).'),
 ('Tactical Inflatable Space Marine', R, 'Action: inflate it in a space within 10 ft. From more than 60 ft away it looks real: enemies must make a DC 14 Wis (Insight) check or treat it as a threat. It has AC 10, 1 HP, and a very loud squeak when popped.'),
 ('Fortune Squig', R, 'A squig that spits out a fortune once a day. Roll a d6: on 1-3 it\'s nonsense; on 4-5 you gain advantage on your next check; on 6 the GM tells you one true fact about the next room.'),
 ('Grox-Leather Wallet That Bites Thieves', R, 'Anyone but you who touches it takes 1d6 piercing and is grappled (escape DC 14). It also occasionally bites you, for no reason (1 damage, about once a session).'),
 ('Mono-Wire Garden Shears', R, 'Cuts through any rope, chain, cable or wire in one action. Thrown or swung, it\'s a 1d6 slashing finesse weapon with Rending. It also cuts through your pocket if you don\'t sheath it.'),
 ('Can of Spray-On Purity', R, 'Spray it on something (action): for 1 hour that object counts as blessed: daemons and undead can\'t touch it without a DC 14 Cha save. 3 uses. Smells strongly of incense and solvent.'),
 ('Snack-Dispensing Servo-Cherub', R, 'A flying cherub that hands you a snack each hour. Once a day, it can give an ally a snack as a bonus action: they gain 1d6 temporary HP. It sings while it flies, and it knows one song.'),
 ('Very Large Comfortable Chair', R, 'Fold it out (1 minute). Anyone who finishes a short rest sitting in it regains an extra 1d8 HP. It weighs 80 lb. You will not leave it behind.'),
 ('Pocket Cogitator With Autocorrect', R, 'Advantage on Intelligence checks to calculate, decrypt or cross-reference. On a natural 1, it "corrects" your answer to something wildly wrong and you believe it.'),
 ('Ecclesiarchy Megaphone', R, 'Shout into it (action): every creature within a 30-ft cone that hears it makes a DC 14 Wis save or is frightened of you until the end of its next turn. Once per short rest. Deafens you for 1 minute.'),
 ('A Very Old Map of Footfall', R, 'Once a day, while in Footfall, ask the map where something is. It shows you where it was 300 years ago. 50% of the time that is still right.'),
 ('Gilded Bolt-Casing Earring', R, 'While worn: advantage on Persuasion with Rogue Traders, nobles and pirates. Disadvantage on Stealth: it jingles. Ork Nobs want it badly.'),
 ('Hand-Cranked Psy-Detector', R, 'Action: crank it for 1 round. It squeals if any psyker or Warp entity is within 60 ft. It squeals louder if they are angry. They hear it too.'),
 ('Hot Sauce of Saint Jalapenos the Unbearable', R, 'Drink a dose (bonus action): resistance to cold damage and immunity to being frightened for 1 minute, and you can breathe a 15-ft cone of fire once (DC 13 Dex, 2d6 fire). Afterwards: DC 13 Con save or disadvantage on everything for 10 minutes. 3 doses.'),
 ('Fake Inquisitorial Rosette (Good Forgery)', R, 'Advantage on Deception and Intimidation against anyone who has seen a real one only from a distance. If you roll a 1, a real Inquisitor hears about it within a week.'),
 ('Personal Weather Balloon', R, 'Action: launch it. For 1 hour it hovers 100 ft above you and lights your position (dim light, 30 ft radius) and tells you the weather an hour ahead. Everyone within a mile can see exactly where you are.'),
 ('Augmetic Party Trick Finger', R, 'Your finger is a lighter, a screwdriver, a bottle opener and a tiny laser pointer. Once a day, the laser can blind a creature within 30 ft (DC 13 Con save) until the end of its next turn.'),
 ('Box of Instant Noodles (Warp-Cooked)', R, 'Add water and wait 1 round: a hot meal that heals 2d6 HP. 6 boxes, refilled at dawn. Each meal: DC 10 Wis save or you briefly see something terrible in the broth (no effect, just upsetting).'),
 ('Brass Monocle of Judgement', R, 'Look at a creature through it (bonus action): you learn its current HP, roughly (healthy, wounded, near death). Advantage on Insight against it for 1 minute. Others think you look ridiculous.'),
 ('Sacred Duct Tape of Mars', R, 'Action: repair a broken item, armour piece or weapon, or seal a hull breach up to 1 ft across, for 1 hour. 5 uses a day. Tech-Priests find this heretical and tell you so at length.'),
 ('Pre-Recorded Battle Cry', R, 'Press the button (bonus action): a deafening war cry. You and allies within 30 ft have advantage on the next attack roll each makes before the end of your next turn. Once per long rest. The recording is of someone else\'s name.'),
 ('Neural Clicker Training Device', R, 'Click it at a beast or a servitor (action): DC 14 Wis save or it obeys one simple command on its next turn. 3 clicks a day. Humans who hear it get the sudden urge to sit.'),
 # ---- Very rare / Relic (51-82) ----
 ('Rogue Trader\'s Golden Parachute', V, 'Once per long rest, when you would drop to 0 HP, you are instead teleported up to 120 ft to a safe spot you can see, with 1 HP. A nearby ally takes 2d6 psychic damage (golden parachutes are paid for by someone).'),
 ('Ministorum-Approved Crypto-Relic', V, 'A data-slate holding a "holy coin". Its value changes daily: at dawn roll a d6. 1: worthless. 2-5: worth 1,000 Thrones. 6: worth 10,000 Thrones. You can only sell it on a 6, and only to an idiot.'),
 ('Servo-Skull With Strong Political Opinions', V, 'Hovers, records, and argues. Once per short rest, it can take the Help action from 30 ft. Once a day it casts Command (DC 15) on someone it disagrees with. It disagrees with everyone, including you.'),
 ('Tome of Forbidden Life-Hacks', V, 'Read it (10 minutes) once a day: choose one skill, you gain proficiency in it for 1 hour (expertise if you already have it). Gain 1 Corruption each time. The hacks are all extremely bad advice in the long run.'),
 ('Warp-Delivery Package (No Return Address)', V, 'Once a day, write down an item worth 500 Thrones or less. Within 1 hour it arrives, by any means necessary. Roll a d6: on a 1, something else arrives with it (GM\'s call, usually hostile).'),
 ('The Endless Meeting Room', V, 'A small brass door. Action: place it on a wall. It opens into a 20-ft room with a table and no clock. Up to 8 creatures can rest there: 1 hour inside is 10 minutes outside. Once per long rest. Inside, someone always says "let\'s circle back".'),
 ('Ogryn\'s Lucky Brick', V, 'A thrown weapon (20/60 ft, 2d10 bludgeoning, Concussive). It always returns to your hand. Once per long rest, an Ogryn will appear within 1 hour and ask for it back. You must refuse politely or lose it.'),
 ('Unread Imperial Edict', V, 'Unroll it in front of a crowd (action): every humanoid within 60 ft that can read must make a DC 16 Wis save or stop to read it, incapacitated for 1 minute (or until harmed). Once per long rest. It is 400 pages about tax.'),
 ('Grandmother\'s Haunted Lasgun Stock', V, 'Fit it to any lasgun. +1 to hit with that lasgun, and once per short rest grandmother "helps": your next miss becomes a hit. She also criticises your aim, out loud, constantly.'),
 ('Self-Assembling Bunker', V, 'Action: throw it. It unfolds into a 10-ft cube bunker with walls of AC 18 and 100 HP each, firing slits, and a door. Lasts 8 hours, once per long rest. The instructions are in an ancient dialect of Ork.'),
 ('Pocket Warp Rift (Leaky)', V, 'Action: open it on a creature within 30 ft: DC 16 Cha save or it is pulled into the Warp until the end of its next turn, then returns with 4d10 psychic damage. Once per long rest. Each use: DC 14 Wis save or gain 1 Corruption.'),
 ('Archeotech Pager', V, 'Once a day, press the button: a Dark Age machine spirit answers one question about any technology, truthfully. It then pages you back randomly for a week, waking you from long rests (DC 12 Con save or no rest).'),
 ('Ork Tellyport Belt (Mostly Works)', V, 'Bonus action: teleport up to 60 ft to a space you can see. 3 charges a day. Roll a d6 each use: on a 1 you land in a random spot within 60 ft instead, possibly inside something soft.'),
 ('Saint Bureaucratius\' Stamp of Denial', V, 'Once per long rest, as a reaction when a creature you can see casts a power or spell, stamp it DENIED: it is countered (as Counterspell, level 3). The caster later receives a form explaining why.'),
 ('Mirror of the Better You', V, 'Once a day, look into it: gain advantage on all Charisma checks for 1 hour. For the next hour after that, you have disadvantage on them, because the mirror-you went home with the good looks.'),
 ('Space Hulk Timeshare Deed', V, 'Proof you own a week each year on a drifting space hulk. Once, wave it at Ledgerers or any creditor: they accept it as payment for up to 10,000 Thrones. When they visit their new property, they never come back. Neither does the money.'),
 ('Genestealer-Proof Cardigan', V, 'While worn: advantage on saves against being grappled and restrained, and creatures with Rending get no crit bonus against you. It is very ugly and very warm (disadvantage on saves against heat).'),
 ('Jar of Bottled Ork Enthusiasm', V, 'Drink it (bonus action): for 1 minute, your melee attacks deal +1d6 damage, you have advantage on Strength checks and saves, and you can\'t speak in anything but shouting. Then: 1 level of exhaustion. 2 doses.'),
 ('Psychic Group Chat Medallion', V, 'Bond up to 6 creatures to it (1 hour). They can speak telepathically with each other at any distance on the same world. Everyone hears everything. Including thoughts. Including about each other.'),
 ('Auto-Hymnal Choir Box', V, 'Action: it sings. For 1 minute, allies within 30 ft gain +1d4 to saves, and daemons there have disadvantage on attacks. Once per long rest. The Hollow Choir would very much like to know where you got it.'),
 ('Recalled Sentinel Walker Key', V, 'Turns on any Imperial vehicle or walker that uses a standard key. Once a day, summons a stray utility servitor-walker (ogre stats, AC 15) for 1 hour. It has a recall notice on it: Mechanicus collectors are looking for it.'),
 ('Dowsing Rod for Loot', V, 'Hold it for 1 minute: it points to the most valuable unattended object within 300 ft. Once a day. It is often wrong about what "valuable" means (GM rolls d6: 1-2 sentimental value).'),
 ('Phial of Concentrated Plot Armour', V, 'Once, drink it as a reaction when you take damage: you take none, and for 1 minute you have resistance to all damage. Then the GM may make your next big moment go badly on purpose (dramatic irony).'),
 ('Auto-Quill of Sarcasm', V, 'Writes everything said near it in the margins, with commentary. Once a day, read its notes on a creature you\'ve talked to for 10 minutes: you learn one secret it let slip. It also writes notes on you, and leaves them where people find them.'),
 ('Bionic Translator Tongue', V, 'You speak and understand every language, including Ork, Aeldari and machine-code. Once a day, cast Tongues on someone else. You can\'t lie in any language except Low Gothic.'),
 ('Hydra-Pattern Selfie Stick', V, 'A telescopic pole (reach 15 ft) with a pict-recorder and a tiny autogun. Bonus action: shoot a creature within 15 ft (+6 to hit, 1d6 piercing). Each kill is automatically posted to every vox-board. Your enemies get a feed.'),
 ('Sanctioned Nap Pod', V, 'Climb in (1 minute): a full long rest takes only 2 hours. Once a week. Comes out smelling like recaf and regret.'),
 ('The Inquisitor\'s Bad Day Mug', V, 'Drink from it before a fight: advantage on Intimidation and Insight for 1 hour, and once you can force a creature to reroll a successful save against a power. Anyone who sees the mug assumes the worst and calls their lawyer.'),
 ('Mutant Pet Rock', V, 'It\'s a rock. It loves you. Once a day, throw it (60 ft, 3d8 bludgeoning): it always returns, and on a crit it bites. If you leave it, it follows, slowly, for years.'),
 ('Dark Age Fitness Tracker', V, 'Counts your steps. If you walked at least 10,000 steps since the last long rest, gain 2d8 temporary HP when you finish one. If you didn\'t, it shames you publicly (disadvantage on Persuasion for 1 day).'),
 ('Chaos Cultist\'s Loyalty Card', V, 'Nine stamps out of ten. Show it to Chaos cultists: they treat you as one of them unless they beat DC 18 Insight. Get the tenth stamp (GM\'s choice of terrible deed): something from the Warp gives you a free wish. Do not get the tenth stamp.'),
 ('Ghost-Engine Hip Flask', V, 'Drink (bonus action, 3 a day): regain 2d4+2 HP and the dead crewman inside tells you a rumour. Once a day it\'s a true rumour.'),
 # ---- Legendary / Artefact (83-100) ----
 ('The Last Good Recaf in the Sector', A, 'Drink it (action): for 24 hours you have advantage on all Wisdom saves, immunity to exhaustion and sleep, and +2 to initiative. Once only, then it\'s gone forever. Everyone who saw you drink it becomes your enemy.'),
 ('Emperor\'s Spare Thumb (Unverified)', A, 'Requires bonding (Faith). Once per long rest, cast Resurrection on a creature that died within 10 days. Each use, the Ecclesiarchy sends someone to "verify" it. Three verifications and they take it.'),
 ('Black Ship Boarding Pass', A, 'Show it to any Imperial officer: you and up to 6 companions are given passage anywhere, no questions asked. One use. You are recorded as psykers for the rest of your lives.'),
 ('Galaxy\'s Largest Loyalty Program', A, 'Each time you spend Thrones, roll a d100: on a 100, the purchase is free and the merchant must give you one item from their back room as a gift. The program sends you mail. All of it. Constantly.'),
 ('Paper Crown of the Undying King', A, 'A paper crown from a Necron tomb. While worn: you can\'t die of old age, Necrons treat you as minor nobility, and once per long rest you cast Power Word Stun (DC 18). You can never take it off without dying.'),
 ('Fully Functional Daemonhost Doll', A, 'A doll with a daemon in it. Once per long rest, it casts any spell of level 5 or lower that you name (DC 18, +10 to hit). Each cast: 1d4 Corruption, and it gains one more thing it wants from you.'),
 ('Retired Titan Princeps\' Whistle', A, 'Blow it once ever: within 1 hour, a retired Warhound Titan answers and stays for one battle. Its shots are 10d10. After the battle it asks to be taken somewhere nice. You must take it somewhere nice.'),
 ('Phone That Calls the Emperor (Busy Tone)', A, 'Once per long rest, call. Roll a d20: on 1-19, it\'s busy (no effect, but you feel watched). On a 20, he answers: one Wish, but the GM decides how literally he listens.'),
 ('Undying Rogue Trader\'s Golden Accountant', A, 'A servo-skull covered in gold leaf that runs your finances. Your Thrones grow by 10% per week of downtime. Once per long rest, it bribes a person with exactly enough to get what you want. It also bribes people against you, to "diversify".'),
 ('Shard of the Astronomican', A, 'A crystal that hums with the Emperor\'s light. While you carry it: no ship you are on can lose its way in the Warp, daemons within 30 ft have disadvantage on attacks, and once per long rest cast Holy Aura. Psykers who touch it scream.'),
 ('The Perfect Excuse', A, 'Once, say it out loud: any one crime, debt or insult you committed is forgiven by everyone affected, completely. Afterward you remember the excuse, but whenever you try to repeat it you only hum.'),
 ('Old One Eye\'s Contact Lens', A, 'Fitted into one eye: truesight 60 ft, and once per long rest your next attack is a critical hit. The lens is huge, alive, and needs feeding a raw grox steak every week or it blinks out the eye.'),
 ('Unmarked Stasis Coffin With Someone Famous In It', A, 'Open it once: a legendary hero (GM picks, ideally inconvenient) wakes, fights for you for 24 hours, then leaves to fix their own problems. They are owed a favour, and they will collect.'),
 ('Ring of Three Wishes (Two Used)', A, 'One Wish, unrestricted. The previous owner used the other two on "more wishes" and "more wishes again". You can see how that went.'),
 ('Dynastic Warrant Codicil', A, 'A codicil to the Ashgrave Warrant. Present it to any Imperial authority: they must grant one reasonable request within their power. Three uses. Each use reveals one more secret about the Ashgrave line to you (GM).'),
 ('Ork Mek\'s Universal Remote', A, 'Point it at any machine within 120 ft and press a button (action). Roll a d6: 1 it explodes (6d6 fire, 20-ft radius), 2-3 it switches off, 4-5 you control it for 1 minute, 6 you control it for a day. Once per short rest. It has 80 buttons and no labels.'),
 ('Cradle of the Last Egarian', A, 'A stone cradle that hums when Egarian stone is near. Rest beside it: you dream of the maze-cities and wake knowing one true thing about the Egarian mystery. Once per week. Each dream: DC 15 Wis save or 1 Insanity.'),
 ('Bottle of Warp Lightning (Do Not Shake)', A, 'Action: uncork it at a point within 120 ft: 40-ft radius, DC 18 Dex save, 12d6 lightning, half on a success. One use. If anyone shakes it before then (you, a fall, a grot), it uncorks at your feet.'),
]

def block():
    items = [dict(n=i+1, name=n, rarity=r, desc=d) for i, (n, r, d) in enumerate(C)]
    return ("/* CURIOS-MORE-START: 100 Rare-and-up curios (d100), generated by tools/curios_more.py */\n"
            f"const CURIOS_D100={json.dumps(items, ensure_ascii=False)}.map(x=>CUR(x.n,x.name,x.rarity,x.desc,'rc'));\n"
            "CURIO_ITEMS.push(...CURIOS_D100);\n/* CURIOS-MORE-END */\n")

if __name__ == '__main__':
    assert len(C) == 100, len(C)
    assert all(r in (R, V, A) for _, r, _ in C)
    js = block()
    for f in ('index.html', 'guide.html'):
        p = os.path.join(ROOT, f); s = open(p, encoding='utf-8').read()
        s = re.sub(r'/\* CURIOS-MORE-START.*?/\* CURIOS-MORE-END \*/\n', '', s, flags=re.S)
        anchor = 'const CURIO_ITEMS=[...LOOT_D20,...CURIOS];\n'
        if s.count(anchor) != 1:
            print('skip (no curio table):', f); continue
        s = s.replace(anchor, anchor + js)
        open(p, 'w', encoding='utf-8').write(s)
        print('inserted into', f)
    from collections import Counter
    print(Counter(r for _, r, _ in C))
