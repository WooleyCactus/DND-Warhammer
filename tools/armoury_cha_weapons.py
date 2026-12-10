"""Charisma weapons (2026-12-10, Kevin's ask): new weapons that answer to the wielder's voice and will, so a
Charisma character (Antonio the bard) can use Cha for attack and damage. Lore themes: voice-keyed and oath-keyed
guns, servitors and mechadendrites that obey spoken orders, psyber-familiars, warp-bound guns, and five
Slaaneshi Artefacts. Imported by tools/armoury40k.py (merged like armoury_more_weapons.py).

The shared trait is 'Commanding'. tools/armoury40k.py flags() turns it into the word 'cha' in the weapon's
W5E flags, and weaponCalc() in index.html / guide.html then uses Charisma when it beats the normal ability.
Balance: Commanding counts as the weapon's one minor trait, so each of these sits on the same rarity ladder as
the other weapons (Common = mundane dice, Uncommon = one rider, Rare = about +2, Relic = about +3, Artefact =
a big die plus one signature trait). Slaaneshi Artefacts charge Corruption on their big moments."""

PROPS3 = {
 'Commanding': 'It answers to your voice and will, not your grip: use Charisma instead of Strength or Dexterity for its attack and damage rolls (the sheet uses whichever is higher).',
 # Slaaneshi signature traits (Artefacts)
 'Encore': 'Once per short rest, when you hit, play the encore: each creature you choose within 30 ft of the target that can hear it makes a DC 17 Wis save or is charmed by you until the end of its next turn (it can\'t attack you, and stands enraptured with speed 0). Each use: DC 12 Wis save or 1 Corruption.',
 'Crescendo': 'The music builds: on each turn in a row that you hit with it, hits deal +1d8 thunder for every earlier turn in the row (up to +3d8). A turn without a hit ends the crescendo. While at +3d8, each other creature within 10 ft of you, allies too, makes a DC 15 Con save at the start of your turn or is deafened for 1 minute.',
 'Agony Ecstatic': 'On a hit, the target makes a DC 17 Wis save or is lost in rapture until the end of its next turn: disadvantage on attack rolls against anyone but you, and no reactions. Once per long rest, a target that fails is instead knocked prone and incapacitated until the end of its next turn (1 Corruption to you, DC 12 Wis save negates).',
 'Perfect Cut': 'Scores a critical hit on a roll of 19–20. On a critical hit, the target is charmed by you until the end of its next turn. Each critical hit: DC 12 Wis save or 1 Corruption, because it felt wonderful.',
 'Standing Ovation': 'When you reduce a creature to 0 HP with it, each enemy within 30 ft that sees it makes a DC 17 Wis save or falls prone in awe and can\'t stand up until the end of its next turn, and you gain temporary HP equal to twice your Charisma modifier. On a natural 1 with it, you gain 1 Corruption: the audience demands more.',
}

L = None  # not for sale
# (name, class, rarity, dice, damage type, range, clip, traits, cost in Thrones, lore)
W3 = [
 # ================= RANGED =================
 ('Voice-keyed stub pistol','pistol','common','1d6','piercing','40/120',8,['Light','Commanding'],250,'A noble\'s sidearm that only fires for its owner\'s voice-print. It is mostly used for pointing while giving orders, and occasionally for ending the discussion.'),
 ('Gun-skull','exotic','common','1d6','piercing','30/90',6,['Commanding'],300,'A servo-skull with a stub barrel bolted under the jaw. It hovers at your shoulder and shoots whatever you shout at. Shouting "not him" is not a supported command.'),
 ('Drill-sergeant\'s lascarbine','basic','common','1d8','radiant','80/240',30,['Two-handed','Commanding'],300,'A lascarbine with a vox-trigger, built for officers who never learned to aim but never stopped yelling. It fires on "fire", and, regrettably, on "fire hazard".'),
 ('Preacher\'s hailer-pistol','pistol','uncommon','1d6','thunder','30/90',6,['Light','Commanding','Pinning'],1000,'A vox-hailer with a trigger. It fires a compressed burst of sermon that knocks the faith back into people, or the teeth out.'),
 ('Tethered gun-servitor','exotic','uncommon','1d10','piercing','60/180',20,['Commanding','Burst'],1400,'A lobotomised servitor on a chain leash, its right arm swapped for an autogun. It walks two steps behind you and fires when you bark. It used to be an accountant. Some of it still is.'),
 ('Oath-keyed lasgun','basic','uncommon','1d10','radiant','100/300',30,['Two-handed','Reliable','Commanding'],1200,'A lasgun whose machine spirit was sworn to one officer\'s voice. Pick it up and give it a reason: it shoots better for conviction than for skill.'),
 ('Herald\'s bolt pistol','pistol','rare','2d4','piercing','40/120',8,['Explosive','Commanding','Marking'],4500,'A gilded bolt pistol with a vox-relay in the grip. Every shot is announced to your allies over the bead, which is either tactics or vanity, depending on who you ask.'),
 ('Psyber-raven','exotic','rare','1d10','psychic','60/180',6,['Commanding','Seeking'],5000,'A cybernetic raven wired into your will. Point, think something cruel, and it dives, screaming your thought into the target\'s skull. It needs a rest after six thoughts.'),
 ('Servitor-slaved hellgun','basic','rare','1d12','radiant','100/300',20,['Two-handed','Commanding','Rending'],5500,'A hellgun on a stabiliser rig linked to a servitor\'s targeting cogitator. You choose the target and say the word; the servitor does the maths and takes the blame.'),
 ('Choir-lens pistol','pistol','veryrare','2d6','psychic','60/180',8,['Light','Commanding','Pinning','Seeking'],15000,'A pistol with a crystal lens where the barrel should be. It fires nothing but your own certainty, sharpened. Astropaths find it vulgar.'),
 ('Heavy gun-servitor','exotic','veryrare','2d10','piercing','120/360',40,['Commanding','Burst','Reliable'],19000,'A hulking combat servitor with a heavy stubber for an arm and a muzzle for a mouth. It obeys your voice exactly, which is the whole problem with servitors.'),
 ('Warp-bound longrifle','basic','veryrare','2d8','necrotic','150/600',8,['Two-handed','Accurate','Commanding','Life-drain'],18000,'A sniper rifle with a minor daemon sealed in the stock under three purity seals. It shoots where you want because it likes you. Do not ask why it likes you.'),
 # ================= MELEE =================
 ('Officer\'s dress sabre','melee','common','1d8','slashing','',None,['Commanding'],200,'A parade-ground sabre, made for pointing at things and shouting. It turns out pointing at things very hard also works.'),
 ('Bell-flail','melee','common','1d8','bludgeoning','',None,['Commanding'],150,'A preacher\'s flail with a prayer-bell for a head. Every swing rings a note, and congregations learn to flinch in tune.'),
 ('Staff of office','melee','uncommon','1d8','lightning','',None,['Versatile','Commanding','Shock'],900,'A shock-staff topped with a house crest. Nobles carry it to remind lessers who they are; the charge reminds them faster.'),
 ('Servo-arm harness','exotic','uncommon','1d10','bludgeoning','',None,['Reach','Commanding'],1000,'A backpack mechadendrite with a clamp on the end. It swings on command, leaving both your hands free for gesturing dramatically.'),
 ('Commissar\'s power sabre','melee','rare','1d8','slashing','',None,['Power','Commanding','Pinning'],5000,'A power sabre made to be drawn in front of wavering troops. It has executed more cowards than enemies, and it knows whose side it is on.'),
 ('Mechadendrite lash','exotic','rare','1d8','lightning','',None,['Reach','Commanding','Arc'],5000,'A cluster of charged mechadendrites that strike whatever you name. Tech-priests call it a prayer; everyone else calls it a whip.'),
 ('Ministorum banner-pike','twohanded','rare','1d12','piercing','',None,['Reach','Two-handed','Commanding','Marking'],4500,'A war-banner with a blessed blade on top. Wave it and the faithful charge. Stab someone with it and they charge faster.'),
 ('Duellist\'s force rapier','melee','veryrare','1d10','slashing','',None,['Finesse','Force','Commanding','Rending'],16000,'A noble-house force rapier tuned to its wielder\'s ego. The surer you are that you deserve to win, the sharper it gets.'),
 ('Mechadendrite cluster','exotic','veryrare','2d6','slashing','',None,['Reach','Power','Commanding','Cleave'],17000,'Six power-bladed mechadendrites on a spinal mount. They fight while you talk, and they never interrupt.'),
 ('Herald\'s thunder-standard','twohanded','veryrare','2d8','bludgeoning','',None,['Reach','Two-handed','Commanding','Concussive'],18000,'A standard pole with a thunder-hammer head under the banner. When it lands, everyone in earshot remembers whose side they are on.'),
 # ================= SLAANESHI ARTEFACTS =================
 ('The Lover\'s Lament','pistol','legendary','2d8','thunder','60/180',12,['Light','Commanding','Encore'],L,'A sonic pistol of pink-gold and screaming brass, its grip warm like a held hand. It plays a different love song for every target, and every one of them ends the same way.'),
 ('The Symphony Unending','basic','legendary','3d8','thunder','90/270',20,['Two-handed','Commanding','Crescendo'],L,'A sonic long-gun of organ pipes, a daemon\'s throat and an arrangement no mortal composer survived writing. It never plays the same piece twice, and it never stops for applause.'),
 ('Lash of Exquisite Ruin','melee','legendary','2d6','slashing','',None,['Finesse','Reach','Commanding','Agony Ecstatic'],L,'A whip of silver hooks bound in skin that is still, technically, alive. It doesn\'t hurt the people it strikes. That is the horrible part.'),
 ('Velvet Ruin','melee','legendary','2d8','slashing','',None,['Finesse','Commanding','Life-drain','Perfect Cut'],L,'A duelling sword so beautiful that people forget to dodge. Its edge is lacquered with a daemon\'s perfume. Each kill makes it a little more beautiful, and you a little less able to look away.'),
 ('The Final Ovation','twohanded','legendary','2d10','slashing','',None,['Reach','Two-handed','Commanding','Standing Ovation'],L,'A glaive shaped like a conductor\'s baton grown monstrous, chimes ringing along its haft. It was made for a single performance. The performance is still going.'),
]
