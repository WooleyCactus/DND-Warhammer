"""Morris the Magician's stock (2026-12-12, Kevin's ask): a recurring specialty shopkeeper, a mediocre stage
magician from a Midwestern agri-world, met only by chance. He sells Rare-and-up joke weapons, armour and curios,
and gives one free item per visit, rolled for on his d20 table (MORRIS_FREE below; gm.html Shops tab).

Imported by tools/armoury40k.py (W4, PROPS4, ITEMS4) and tools/use40k.py (USE4). All text is original.
Balance (rt-relic-forge, party level 6): Rare ~ +2 weapon (one extra trait or a short-rest trick), Very rare ~ +3
(a big die plus a once-per-rest trick), Artefact only on the free roll's 20 or his back room. Every joke cuts both
ways: each upside has a noise, a social cost or a way to backfire. Curios carry no combat numbers above their rarity.
"""
R, V, A = 'rare', 'veryrare', 'legendary'

PROPS4 = {
 'Ta-Da': 'Once per short rest, when you hit a creature that didn\'t know this was a weapon (it never saw you use it, or it\'s still disguised), the hit deals an extra 2d6 damage and you may bow. Everyone who saw it now knows it is a weapon.',
 'Linked Rings': 'On a hit, choose a second creature within 5 ft of the target: it makes a DC 14 Dex save or the two are locked together by a steel ring until one uses an action on a DC 14 Str check to break free. Linked creatures can only move together, at half speed. On a natural 1, the ring links the target to you instead.',
 'Fifty-Two Pickup': 'Once per short rest, as an action, throw the whole deck: each creature in a 15-ft cone makes a DC 14 Dex save, 4d6 slashing, half on a success. You can\'t throw a single card again until you spend an action picking the deck back up (it\'s now 51 cards, then 52 again by dawn: nobody knows where the extra one comes from).',
 'Stage Doves': 'On a hit, the target makes a DC 13 Wis save or is blinded until the start of your next turn by an explosion of furious doves. The doves come home to roost: wherever you sleep, they are there in the morning.',
 'Abracadabra': 'Say the magic word before you attack and roll a d6. 1: a bouquet of paper flowers comes out instead (no damage; the target is so embarrassed for you it has disadvantage on its next attack roll). 2-5: a normal shot. 6: the shot deals +2d8 lightning.',
 'Heckler': 'Once per short rest, as a bonus action, the dummy heckles a creature within 60 ft that can hear it: DC 15 Wis save or it has disadvantage on its next attack roll. On a natural 1 on any attack with it, the dummy says something true and humiliating about you, loudly, to everyone.',
 'Breakaway': 'If you would be disarmed, or it would be broken, it falls apart into paper flowers and reassembles in your hand at the start of your next turn. Once per short rest, on a hit, flowers burst in the target\'s face: DC 15 Con save or blinded until the end of its next turn.',
 'Magician\'s Assistant': 'Once per long rest, when you hit a creature with 40 HP or fewer left, it makes a DC 15 Con save or is "sawn in half": its legs walk off on their own (speed 0, and it falls prone) until the end of its next turn. It is fine. It is in two places now, but it is fine.',
 'Disappearing Act': 'Once per long rest, as an action, name a creature you can see within 60 ft. It makes a DC 18 Cha save or vanishes (Banishment) for up to 1 minute. When it comes back, roll a d20: on a 1 it comes back as somebody else (the GM picks who). Each use: DC 12 Wis save or 1 Corruption, because this one isn\'t a trick.',
}

L = None  # not for sale
# (name, class, rarity, dice, damage type, range, clip, traits, cost in Thrones, lore)
W4 = [
 ('Sword-cane of moderate astonishment','melee',R,'1d8','piercing','',None,['Finesse','Hidden','Ta-Da'],5000,'A walking cane with a rubber ferrule and a silver duck\'s-head handle. Twist the duck and a rapier comes out. Morris used it for twenty years in his act before he noticed the blade was real, which explains a lot about his old assistants.'),
 ('The linking rings','thrown',R,'1d8','bludgeoning','20/60',None,['Thrown','Returning','Linked Rings'],4500,'Eight chrome rings that go together and come apart, except for the one that doesn\'t. Morris\'s finale for thirty years. They come back to your hand like a puppy that has seen things.'),
 ('Fifty-two pickup deck','thrown',R,'1d4','slashing','30/90',None,['Thrown','Light','Fifty-Two Pickup'],4000,'A deck of plasteel playing cards with monomolecular edges, sold at the Sangre County Fair as "a fun one for the grandkids". Every card is the three of clubs.'),
 ('Dove-pistol','pistol',R,'1d10','bludgeoning','40/120',6,['Light','Seeking','Stage Doves'],5500,'A flintlock-looking stage pistol that fires a live, extremely angry dove. The doves are servitor-grown and come pre-loaded. The man who sold it to Morris also sold him the doves\' feed subscription, which he cannot cancel.'),
 ('Sawing-in-half chainsaw','twohanded',R,'2d6','slashing','',None,['Two-handed','Serrated','Magician\'s Assistant'],6000,'A chainsaw with a sequinned guard and the words "THE GREAT MORRISINI" stencilled on the bar. Morris swears the assistant was fine. She lives in two towns now. Both send Christmas cards.'),
 ('Ventriloquist\'s gun-dummy "Lil\' Lyle"','exotic',R,'1d10','piercing','60/180',12,['Commanding','Heckler'],6000,'A wooden dummy in a tiny Guard uniform with a stub-gun in its mouth. You hold it on one knee and it shoots whoever you\'re mad at. It answers to your voice, sort of. It also has opinions about your love life.'),
 ('Wand of pretty good lightning','exotic',V,'2d8','lightning','60/180',6,['Light','Arc','Abracadabra'],16000,'A black-and-white stage wand with a real arc coil inside. Works about two times in three, which Morris says is "better than the act". Comes with a sticker that says HELLO MY NAME IS: WAND.'),
 ('Breakaway power wand','melee',V,'1d10','bludgeoning','',None,['Versatile','Power','Breakaway'],15000,'The gag wand that falls apart when a volunteer holds it, upgraded with a power field by a Mechanicus tech-priest who lost a bet. It reassembles itself, it hits like a mace, and it is still very funny.'),
 ('Morris\'s spare wand (the real one)','exotic',A,'3d8','psychic','60/180',3,['Light','Seeking','Disappearing Act'],60000,'A plain wooden wand from a box marked SPARES - DO NOT SELL in Morris\'s handwriting. He thinks it is a cheap prop and priced it as a collectable. It isn\'t a prop. It is the reason he keeps appearing in places he never meant to go.'),
]

# Armour and curios: (name, cat, rarity, cost, desc, extra). cat 'curio' shows in the Codex's curios list.
ITEMS4 = [
 # ---- armour ----
 ('Sequinned tailcoat of misdirection','armour',R,7000,'Light armour. AC 13 + Dex. Once per short rest, when a creature you can see attacks you, use your reaction and wave a hand at something behind it: the attack has disadvantage. Sparkles under any light: disadvantage on Stealth.',{'armour':[13,99]}),
 ('Escape artist\'s straitjacket','armour',R,6500,'Light armour. AC 13 + Dex. Advantage on checks and saves to escape a grapple, restraints or the restrained condition, and once per long rest you can slip all of them as a bonus action. It is still a straitjacket: disadvantage on Sleight of Hand, and people assume things.',{'armour':[13,99]}),
 ('Mystery-cabinet shield','armour',R,6000,'Shield, +2 AC. Once per long rest, when you are hit, use your reaction to step "into" the shield: the attack misses and you appear in an empty space you can see within 30 ft. On a d6 roll of 1 you come out one round late, wearing someone else\'s hat.',{}),
 ('Top hat of holding','armour',R,5000,'Helm, +1 AC. The inside is a pocket dimension: it holds up to 100 lb (10 cubic ft) and draws an item out as a bonus action. Something lives in there. Its name is Dale. Dale takes one random small item a week and gives back one he likes better.',{'slot':'helm','acb':1}),
 ('Lovely assistant\'s sequinned bodyglove','armour',V,16000,'Light armour. AC 14 + Dex. Once per long rest, when you would drop to 0 HP, you drop to 1 HP instead and you are "sawn in half" for show: your legs wander 10 ft away and back, and every enemy that sees it makes a DC 15 Wis save or is frightened of you until the end of its next turn.',{'armour':[14,99]}),
 ('Agri-world puffer parka of Being Nice','armour',V,15000,'Medium armour. AC 15 + Dex (max 2). Resistance to cold. Once per short rest, when a creature hits you with a melee attack, use your reaction to say "Ope, sorry": it makes a DC 15 Wis save or apologises back and has disadvantage on attack rolls against you until the end of its next turn. You can\'t stop saying it. You say it to doors.',{'armour':[15,2]}),
 # ---- grenade ----
 ('Gender-reveal frag','grenade',R,2500,'Thrown 60 ft. Creatures in a 20-ft radius make a DC 15 Dex save: 4d6 fire, half on a success. Billows coloured smoke (roll a d2: pink or blue) for 1 minute, and anything flammable in the blast keeps burning: the fire spreads 10 ft a round until someone puts it out. It is always a boy. Nobody ever finds out how.',{'icon':'grenade'}),
 # ---- curios (Rare) ----
 ('Is-this-your-card deck','curio',R,3000,'Once per long rest, ask a creature to pick a card (action): DC 15 Wis save or you learn its surface thoughts for 1 minute (as Detect Thoughts). It is never their card. Win or lose, they are annoyed with you: disadvantage on your next Persuasion check with them.',{'icon':'curio'}),
 ('Endless handkerchief chain','curio',R,2500,'Pull out up to 60 ft of knotted silk handkerchiefs (10 ft per action). They work as rope that holds 1,000 lb and never run out. Every pull also brings out one handkerchief monogrammed with a stranger\'s initials, and sooner or later the stranger asks for it back.',{'icon':'curio'}),
 ('Hot-dish of holding','curio',R,3500,'A covered casserole dish. Once per long rest, lift the lid: a tater-tot hot-dish that feeds 6, and each eater gains 2d6 temporary HP. The lid also holds 1 cubic ft as a pocket dimension. Somebody always asks for the recipe, and you always have to return the dish to somebody.',{'icon':'curio'}),
 ('Sleeve full of doves','curio',R,3000,'Action: fling your arm and release the doves: each creature in a 15-ft cone makes a DC 14 Dex save or is blinded until the end of its next turn. 3 charges, regained at dawn. The doves leave their mark on everything within 15 ft, you included.',{'icon':'curio'}),
 ('Self-checkout cogitator','curio',R,2500,'Once per shop visit, scan your own purchases: 10% off. Every time you use it, roll a d6: on a 1 it says "unexpected item in the bagging area" and locks you in place (speed 0) for 1 minute until a shopkeeper comes over with a key, and they never come over.',{'icon':'curio'}),
 ('Convenience-fee stamp','curio',R,4000,'Stamp a bill (bonus action): once per shop visit, an item you sell goes for 25% more, as a "convenience fee". Every merchant within a mile can smell it on you: your own purchases cost 10% more while you carry it, as a "service fee". Nobody knows what either fee is for.',{'icon':'curio'}),
 ('AI-generated grimoire ("probably accurate")','curio',R,4500,'Once per long rest, as an action, read a random page (d6): 1 Grease (on you), 2 Cure Wounds (2d8+3, touch), 3 Shield, 4 Hold Person (DC 14), 5 Invisibility (self, 1 minute), 6 Misty Step. Each cast also prints one confident, wrong fact about the area. The GM tells you which fact, but not that it\'s wrong.',{'icon':'curio'}),
 ('Insulated recaf tumbler (limited colourway)','curio',R,2500,'Keeps recaf hot for a year. Once per long rest, drink as a bonus action: regain 2d4+2 HP and advantage on your next Con save. It is the most wanted object in every hive: in town, 1 in 6 each day that someone tries to steal it, and you have disadvantage on Stealth because people keep pointing.',{'icon':'curio'}),
 ('County-fair blue ribbon','curio',R,3000,'Pin it on an ally (action) once per long rest: for 10 minutes they have advantage on one kind of ability check you name ("Best Athletics, Sangre County"). They then have to tell everyone they meet about the ribbon, which costs disadvantage on Stealth and Deception for the same 10 minutes.',{'icon':'curio'}),
 ('Pickleball paddle of unwanted conversation','curio',R,2500,'Hold it up (action): each creature within 30 ft that sees it makes a DC 14 Wis save or spends its next turn talking about pickleball (it can move but takes no action or reaction). Once per short rest. You can\'t take reactions either: you are also talking about pickleball.',{'icon':'curio'}),
 # ---- curios (Very rare) ----
 ('Disappearing cabinet (flat-pack)','curio',V,14000,'Ten minutes to assemble, with one screw left over. Once per long rest, step in and close the door: you and up to 2 willing creatures arrive at a place you have seen within 1 mile. On a d20 roll of 1, you all step out of Morris\'s cabinet instead, wherever he is (the GM rolls for Morris, and he\'s there).',{'icon':'curio'}),
 ('Speculative Throne wallet','curio',V,12000,'Load it with up to 5,000 Thrones. At the end of each week of downtime, roll a d6: 1 half is gone, 2-3 lose 10%, 4-5 gain 20%, 6 it doubles (cap 5,000; the excess "goes to the community"). A man on the vox keeps telling you to hold. You can only empty it on a 4 or higher.',{'icon':'curio'}),
 ('The rabbit (it\'s a squig)','curio',V,13000,'Reach into any hat (action) once per long rest: out comes a red, furious "rabbit". It fights for you for 1 minute: AC 13, 45 HP, speed 40, bite +7 for 2d8+4 piercing, and it acts on your turn. When the minute ends it goes back in the hat, and you have to feed it something you own (GM picks).',{'icon':'curio'}),
 # ---- curio (Artefact, free-roll jackpot) ----
 ('The Prestige','curio',A,L,'A trick that is not a trick. Once ever, name a creature you can see within 60 ft with CR 10 or lower: it makes a DC 19 Cha save or it is gone, for good. Years later it turns up in Morris\'s act, smiling, and doesn\'t remember you. On a success it lands 1d100 ft straight up instead. Using it: 1d4 Corruption.',{'icon':'curio'}),
]

# Stat boxes (use40k.py) for the grenade.
USE4 = {
 'Gender-reveal frag': {'a':'Action', 'r':'60 ft', 'area':'20-ft radius', 'dmg':'4d6', 'dt':'fire', 'save':'DEX 15', 'half':1, 'eff':'Coloured smoke 1 minute; fire spreads 10 ft a round'},
}

# Morris's free d20 table, by item name (one free roll per visit). 1-14 Rare, 15-19 Very rare, 20 The Prestige.
MORRIS_FREE = [
 'Is-this-your-card deck', 'Endless handkerchief chain', 'Self-checkout cogitator', 'Pickleball paddle of unwanted conversation',
 'Insulated recaf tumbler (limited colourway)', 'Sleeve full of doves', 'County-fair blue ribbon', 'Convenience-fee stamp',
 'Hot-dish of holding', 'Gender-reveal frag', 'AI-generated grimoire ("probably accurate")', 'Top hat of holding',
 'The linking rings', 'Sword-cane of moderate astonishment',
 'Speculative Throne wallet', 'The rabbit (it\'s a squig)', 'Breakaway power wand', 'Agri-world puffer parka of Being Nice', 'Disappearing cabinet (flat-pack)',
 'The Prestige',
]
assert len(MORRIS_FREE) == 20
