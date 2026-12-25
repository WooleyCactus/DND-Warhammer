#!/usr/bin/env python3
"""Build footfall-npcs.js (roleplay notes + 5e 2024 stat blocks for every named NPC)
from tools/footfall-npc-sheets.md plus the Reckoner's Due crew below.
gm.html fills these into the GM's NPC list (only empty fields; nothing the GM typed is overwritten)
and uses `maps` to rank NPCs to the top when that Footfall map is loaded.
Run: python3 tools/footfall_npcs.py"""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'tools' / 'footfall-npc-sheets.md'

# name in the sheet -> (word(s) that identify the same NPC already in the GM list, faction, Footfall map keys)
META = {
 'Auditor Tobias Venn': ('venn', 'Footfall Guild of Ledgerers', ['ledger']),
 'Senior Assessor Lady Merrow Quill': ('quill', 'Footfall Guild of Ledgerers', ['ledger']),
 'Stacy Hopkins': ('stacy|hopkins', 'Footfall Guild of Ledgerers', ['ledger']),
 'Florence "Flo" Progressa': ('progressa|florence', 'St. Deductius Medicae', ['medicae', 'town']),
 'Chirurgeon Grigor Haus': ('haus', 'St. Deductius Medicae', ['medicae']),
 'Matron Mildrit Ratchet': ('ratchet|mildrit', 'St. Deductius Medicae', ['medicae', 'medicae2']),
 'Maximus Deductius, the Founder': ('deductius', 'Unified Terran Healthcover', ['medicae']),
 'Patriarch Castor Vey': ('castor', 'House Vey', ['lament', 'lpromenade', 'lsanctum']),
 'Ilsabet Vey': ('ilsabet', 'House Vey', ['lsanctum']),
 'Pim': ('pim', 'Footfall', ['lament', 'claw']),
 'Dockmaster Mabrenn "Ironjaw"': ('ironjaw|mabrenn', 'Footfall', ['claw']),
 'Warden-Captain Hesk Damarr': ('damarr', 'Claw Wardens', ['claw', 'town', 'singing']),
 'Ma Ketta': ('ketta', 'Footfall', ['grox']),
 'Don Lucan Vell': ('lucan', 'Vell family', ['den', 'town']),
 'Dario Vell': ('dario', 'Vell family', ['den']),
 'Signora Pell Hask': ('hask', 'Vell family', ['den']),
 'Vell capo "Big Sal" Morrano': ('morrano|big sal', 'Vell family', ['den']),
 '"Low" Ennis Marr': ('ennis marr', 'Footfall', ['den', 'hush']),
 'Old Sorrow': ('old sorrow', 'Footfall', ['grox']),
 'Teska Vane': ('teska', 'Footfall', ['grox', 'den']),
 'Jory Kell (and the Kell brothers)': ('jory', 'Footfall', ['grox', 'town']),
 'Mother Sabine Varro': ('sabine', 'Ecclesiarchy', ['shrine']),
 'Acolyte Bram': ('bram', 'Hollow Choir', ['shrine']),
 'Ennie': ('ennie', 'Ecclesiarchy', ['shrine', 'den']),
 'Brother Hollis': ('hollis', 'Hollow Choir', ['singing']),
 'Choir Whisperer': ('whisperer', 'Hollow Choir', ['hush', 'shrine']),
 'Kaptin Gitgrabba': ('gitgrabba', "Gitgrabba's Freebooterz", ['pit']),
 'Wazbolt the Mek': ('wazbolt', "Gitgrabba's Freebooterz", ['wazbolt', 'pit']),
 'Grubnatz': ('grubnatz', "Gitgrabba's Freebooterz", ['pit']),
 'Skabrak': ('skabrak', "Gitgrabba's Freebooterz", ['pit']),
 'Gorbad Bigmouf': ('gorbad', 'Da Rusty Fangz', ['pit']),
 'Brass Uncle': ('brass uncle', 'Footfall', ['brass']),
 'Sister Gristle': ('gristle', 'Footfall', ['hacksaw']),
 'Granny Ferris': ('ferris', 'Footfall', ['junk', 'claw']),
 'Gaunt-Ghhul': ('ghhul', 'Stryxis', ['ghhul']),
 'Factor Iolo Strand': ('iolo', 'House Strand', ['grox']),
 'Vladaym Tocara': ('tocara', 'Kasballica Mission', ['town']),
 'Calcus Calinnicus': ('calinnicus', 'Black Brotherhood', ['hush']),
 'Attar Soloket': ('soloket', 'Footfall', ['town']),
 '"Crowmother" Nix': ('crowmother', 'Rustcrows', ['claw']),
 'Luigi Verdigris': ('luigi', 'Footfall', ['medicae', 'claw']),
 'Marius Verdigris': ('marius', 'St. Deductius Medicae', ['medicae']),
 'Nurse Kay': ('nurse kay', 'St. Deductius Medicae', ['medicae2']),
 'Helmsman Dask': ('dask', 'Hollow Choir', []),
}

# NPCs who aren't in the Footfall sheet (the Reckoner's Due crew). Written to match session logs 1-2.
EXTRA = [
 dict(name='Gaius', match='gaius', tagline="Antonio's cousin · the muscle", look="Huge, shaven-headed, neck wider than his head, knuckles taped. Wears a dead Guardsman's flak vest two sizes too small.",
  personality="Simple, loyal, cheerful about violence. Talks in short sentences and calls Antonio 'boss'. Voice: slow, deep, Old-Hive accent. 'He was hummin', boss. A guy hums like that, somethin's wrong with him.'",
  background="Grew up running numbers for the Sopranius Syndicate with Antonio. Never learned to read; learned to hit first. Came aboard the Reckoner's Due because Antonio did.",
  wants="Antonio safe, a decent meal, someone to punch who deserves it.",
  lever="An Ork in Footfall wants to buy him as a pit fighter. He's flattered, not offended.",
  howto="Comic muscle and a loyal body. Give him one line of bad advice per scene ('We could just hit him'). He'll carry anything and guard anyone the party asks.",
  attacked="Wades in swinging. Never runs while Antonio is in the fight. Drops to his knees and surrenders if Antonio tells him to.",
  stats="CR 2 · AC 13 (flak vest) · HP 52 (7d8+21) · Speed 30\nSTR 18 DEX 10 CON 16 INT 7 WIS 10 CHA 9\nSkills: Athletics +6, Intimidation +1\n- Multiattack: two fist or club attacks.\n- Fists / club. +6, 1d6+4 bludgeoning.\n- Stub pistol. +2, 1d6 piercing, 50/150.\n- *Brute: a melee hit can shove the target 10 ft or knock it prone (his choice).*",
  loot="Brass knuckles, 15₮, a photo-pict of his mum.", faction='Sopranius Syndicate', maps=[]),
 dict(name='Silvian', match='silvian|sylvian', tagline="Antonio's cousin · the books", look="Narrow, neat, round lenses, a data-slate always under one arm. Sleeves rolled exactly twice.",
  personality="Calm, dry, quietly smug. Takes notes during arguments. Speaks softly so people lean in. 'I've written that down. You'll want me to have written that down.'",
  background="The Syndicate's bookkeeper since he was fifteen. Knows every debt, bribe and hidey-hole the family ever used. Antonio's right hand in all but title.",
  wants="Order, leverage, and to be the one who knows where everything is.",
  lever="Keeps a private ledger of what everyone in the family owes everyone else, Antonio included.",
  howto="The party's fixer and memory. Ask him for a fact and he has it on the slate. He haggles well (advantage on one Persuasion check per shop visit if he's there). Makes deals the party didn't quite agree to.",
  attacked="Hides behind cover and shoots only when he's sure. Surrenders the moment it's sensible, then negotiates.",
  stats="CR 1/2 · AC 12 · HP 16 (3d8+3) · Speed 30\nSTR 9 DEX 14 CON 12 INT 16 WIS 13 CHA 12\nSkills: Insight +3, Investigation +5, Persuasion +3, Sleight of Hand +4\n- Laspistol. +4, 1d6+2 radiant, 40/120.\n- Stiletto. +4, 1d4+2 piercing.\n- *Careful Shot: advantage on a ranged attack if he didn't move this turn.*",
  loot="Data-slate (family accounts), 60₮ in sealed notes.", faction='Sopranius Syndicate', maps=[]),
 dict(name='Paulianus', match='paulianus', tagline="Antonio's cousin · the paranoid one", look="Wiry, twitchy, three days unshaven, a wrench in one hand and a stub-gun in his boot. Checks behind every door.",
  personality="Loud, nervous, sure everyone is out to get them. Talks fast, waves his hands. 'I TOLD you! Nobody listens to me!'",
  background="Survived two Syndicate purges by trusting no one. Spotted Dask's sabotage before anyone else and was ignored.",
  wants="To be listened to. To be proved right, loudly.",
  lever="He's right more often than people think. He noticed the Choir's three-note hum on the ship weeks ago.",
  howto="The early warning system. Have him blurt a true suspicion once a session (the Choir's hum, a tail, a rigged door) wrapped in three false ones.",
  attacked="Panics, fires wildly, then fights like a cornered rat. Never surrenders: he's sure they'll kill him anyway.",
  stats="CR 1/2 · AC 13 · HP 22 (4d8+4) · Speed 35\nSTR 11 DEX 16 CON 12 INT 11 WIS 14 CHA 8\nSkills: Perception +6, Stealth +5\n- Wrench. +2, 1d6 bludgeoning.\n- Stub-gun. +5, 1d8+3 piercing, 40/120.\n- *Paranoid: can't be surprised; advantage on initiative.*",
  loot="Wrench, stub-gun, a list of 'suspects' that includes the whole party.", faction='Sopranius Syndicate', maps=[]),
 dict(name='Deacon Morrow', match='morrow', tagline="Choir priest · went into the breach", look="Thin, kindly-faced, deacon's robes stained at the hem, a hymn-book always open in one hand. Smiles like an old friend.",
  personality="Gentle, warm, utterly certain. Sings when he could speak. Never raises his voice. 'I'll be remade. Will you?'",
  background="Chaplain of the Penitent Fortune, turned to the Hollow Choir by Navigator Oriel's notes. Led the bilge-chapel ritual that opened the breach and brought the Bloodletter through.",
  wants="To be 'remade' and to bring everyone he loves with him.",
  lever="The hymn-book he dropped holds Oriel's margin notes and coordinate fragment #1. If he returns, he wants it back.",
  howto="He went to 0 HP and fell into the tear; whether he died is open. If he returns 'remade', he is calmer, wrong in small ways (no shadow, hums in two voices at once).",
  attacked="Doesn't flee from pain; walks backward into danger singing. Uses cultists as shields.",
  stats="CR 2 · AC 13 (chain shirt) · HP 38 (7d8+7) · Speed 25\nSTR 10 DEX 10 CON 12 INT 13 WIS 16 CHA 14\nSkills: Medicine +7, Persuasion +4, Religion +5\n- Mace. +2, 1d6 bludgeoning plus 2d6 psychic (once per turn).\n- Spellcasting (Wis, DC 13): sacred flame, thaumaturgy; 3/day each: cure wounds, command, spiritual weapon.\n- *Hymn of the Hollow (1/day): cultists within 30 ft gain 2d6 temp HP.*",
  loot="(Already looted: the hymn-book.)", faction='Hollow Choir', maps=[]),
 dict(name='Captain Talia', match='talia|ventalia', tagline="The party's pilot · Battle Master 7", look="Lean, sun-scarred, flight jacket with the Ashgrave crest picked off. Keeps a lho-stick behind one ear she never lights.",
  personality="Dry, competent, protective of the crew. Gives orders like suggestions. 'Here's where I'd stop first.'",
  background="Ashgrave Dynasty officer who escaped the Penitent Fortune with the party. Took the helm of the Reckoner's Due once Dask was exposed.",
  wants="The dynasty to survive; her ship and crew home in one piece.",
  lever="Loyal to the Warrant, not to any one heir. If the party acts against the dynasty, she says so plainly.",
  howto="Always 2 levels above the PCs. Give her a job every scene (guard Venn, hold a door, fix the drive) and give her to whichever group is weaker in a split.",
  attacked="Full fighter; see her character sheet in the party list.",
  stats="See her party character sheet (Battle Master fighter 7).", loot='', faction='Ashgrave Dynasty', maps=[]),
 dict(name='Morris the Magician', match='morris|morrisini', tagline="Travelling stage magician · specialty shop · met only by chance",
  look="Sixty-ish, soft around the middle, comb-over held down with lho-wax. Powder-blue tuxedo with a ruffled shirt and a hot-dish stain, a cape with THE GREAT MORRISINI hand-sewn on the back, and a top hat that something lives in. Pushes a tall cabinet on squeaky wheels.",
  personality="Relentlessly friendly, a little passive-aggressive, Midwestern to the bone. Tells you about the drive here, and about Anderson, which he loves the way you love a dog that bites. 'Ope, didn't see ya there.' 'Oh, for cute!' 'Well, that's different.' 'You betcha.' Every trick goes slightly wrong and he never acknowledges it. Voice: flat vowels, sing-song, says 'real quick' about things that take an hour.",
  background="Born and raised in Anderson, Indiana (in-game: a rust-belt manufactorum town in the Indiana sub-sector that never recovered from the gas running out in 1912 or the GM plants closing). Thirty-one years of birthday parties, church basements, the Anderson Speedway infield and one night opening for a hypnotist at the Paramount Theatre. Bought a 'disappearing cabinet' at a dead Rogue Trader's estate sale. It works. Every few days it drops him somewhere random in the Expanse, and he thinks he's on a real good regional tour. Everything he sells comes from back home: Texas Roadhouse, Culver's, the Chick-fil-A on Scatterfield, the dead Delco Remy and Guide Lamp plants, and his pride and joy, the Uranus Fudge Factory on W. 53rd Street.",
  wants="A good crowd, a hot meal, someone to say 'that was a great trick' and mean it, and to get home for his granddaughter's recital (he has missed six).",
  lever="The cabinet is warp-touched, and the box marked SPARES has a real wand in it. Sometimes, when the cabinet door opens, there is faint singing on the other side: three notes. He thinks it's the radio.",
  howto="Never planned: roll for him on the GM screen (🎩 in the command bar) when the party arrives somewhere new or spends a day in town. When he shows, read his entrance, open his shop (Shops tab), and do tonight's bad trick. One player rolls a d1000 for his free item each visit (951-1000 = Uranus Fudge Factory items, the best he has). Everything costs too much; the free roll is the hook. He leaves when they leave (💨 Morris leaves).",
  attacked="'Ope! Okay!' Steps into the cabinet and is gone, no roll, every time. Next visit he mentions it, hurt, and charges that character +50% forever.",
  stats="CR 1/2 · AC 13 (sequinned tailcoat) · HP 27 (6d8) · Speed 25\nSTR 9 DEX 14 CON 10 INT 11 WIS 12 CHA 13\nSkills: Performance +3 (mediocre), Sleight of Hand +4, Persuasion +5\n- Linking rings. +4, 1d8+2 bludgeoning, thrown 20/60; on a hit a second creature within 5 ft makes DC 12 Dex or is linked to the target.\n- Dove-pistol. +4, 1d10+2 bludgeoning, 40/120; DC 12 Wis or blinded by doves until his next turn.\n- *Exit, Stage Left (reaction, at will): when he takes damage or is grappled, he steps into his cabinet and vanishes. He's gone until the GM next rolls for him.*",
  loot="Nothing: if he drops, the cabinet closes itself and wheels away. Taped inside the door: BACK IN 5 MIN - M.", faction='Independent', maps=[]),
]

# Sheets rewritten after they were first seeded: rev, prev (the old name, if renamed) and was = {field: hash of the text it replaces}
# (txtHash in gm.html; lists hashed as compact JSON). gm.html swaps in the new text once, only where the GM hasn't edited the old one.
REV = {
 'Warden-Captain Hesk Damarr': {'rev': 2, 'was': {'wants': 1728088706, 'lever': 2401814375, 'howto': 3928917763, 'maps': 2806833216}},
 '"Low" Ennis Marr': {'rev': 2, 'was': {'lever': 4074330304}},
 'Acolyte Bram': {'rev': 2, 'was': {'background': 943610918, 'howto': 1975820666, 'loot': 333092779}},
 'Ennie': {'rev': 2, 'was': {'background': 738884432, 'lever': 2793522270}},
 'Brother Hollis': {'rev': 2, 'prev': 'Brother Hollis, the Remade Preacher', 'was': {'name': 1170887915, 'role': 2842556501, 'tagline': 2842556501, 'look': 1533935907, 'personality': 3841350275, 'background': 3805185029, 'wants': 4049651396, 'lever': 114272991, 'howto': 3297039833, 'attacked': 385984209, 'stats': 2138204510, 'loot': 1356597017, 'maps': 2876541625}},
 'Don Lucan Vell': {'rev': 2, 'was': {'howto': 1079075974, 'loot': 2631424983, 'secret': 4114985781}, 'secret': "Wants 10% of Antonio's Footfall business. His son is Choir (very hard to spot, see the dinner quest). Spy + 6 Toughs."},
 'Dario Vell': {'rev': 2, 'was': {'look': 3035862385, 'personality': 211124376, 'howto': 557789179, 'attacked': 2869886295}},
 'Signora Pell Hask': {'rev': 2, 'was': {'lever': 1160380289}},
 'Teska Vane': {'rev': 2, 'was': {'lever': 1855265699, 'howto': 1664330302}},
 'Choir Whisperer': {'rev': 2, 'was': {'howto': 3120720643}},
}

FIELDS = {'Look': 'look', 'Personality & voice': 'personality', 'Background': 'background', 'Wants': 'wants',
          'Secret / lever': 'lever', 'How to run': 'howto', 'If attacked': 'attacked'}

def num(stats, pat):
    m = re.search(pat, stats)
    return int(m.group(1)) if m else None

def parse():
    txt = SRC.read_text()
    out = []
    body = txt.split('## Nobodies')[0]
    for blk in re.split(r'^### ', body, flags=re.M)[1:]:
        lines = blk.strip('\n').split('\n')
        name = lines[0].strip()
        if name not in META:
            raise SystemExit('No META for ' + name)
        match, fac, maps = META[name]
        e = dict(name=name, match=match, faction=fac, maps=maps, tagline=lines[1].strip('* '))
        rest = '\n'.join(lines[2:])
        for lab, key in FIELDS.items():
            m = re.search(r'^- \*\*' + re.escape(lab) + r':\*\*\s*(.+)$', rest, re.M)
            e[key] = m.group(1).strip() if m else ''
        m = re.search(r'\*\*Stats:\*\*(.*?)(?=\n\*\*Loot|\Z)', rest, re.S)
        e['stats'] = re.sub(r'  +\n', '\n', m.group(1)).strip() if m else ''
        m = re.search(r'\*\*Loot:\*\*\s*(.+)', rest)
        e['loot'] = m.group(1).strip() if m else ''
        out.append(e)
    nob = '## Nobodies' + txt.split('## Nobodies')[1]
    nob = re.sub(r'^## .*\n', '', nob).strip()
    out.append(dict(name='Footfall nobodies (generic stat blocks)', match='nobodies', faction='Footfall',
        maps=['town', 'grox', 'pit', 'den', 'brass', 'hacksaw', 'shrine', 'junk', 'ghhul', 'wazbolt', 'claw', 'ledger', 'hush'],
        tagline='Civilians, shopkeepers, urchins, pilgrims, sell-swords, mutants, servitors, Collectors, assassins',
        howto='Use these for anyone unnamed: a shop clerk who draws a gun, a crowd that turns, the Heat 4 hunters.',
        stats=nob))
    out += EXTRA
    for e in out:
        s = e.get('stats', '')
        e['ac'] = num(s, r'AC (\d+)'); e['hp'] = num(s, r'HP (\d+)'); e['speed'] = num(s, r'hover-chair (\d+)') or num(s, r'Speed (\d+)')
        if e['match'] == 'nobodies': e['ac'] = e['hp'] = e['speed'] = None
        e['role'] = e['tagline'].split(' · ')[0]
        e.update(REV.get(e['name'], {}))
    return out

if __name__ == '__main__':
    d = parse()
    js = ('/* Footfall NPC roleplay sheets + 5e 2024 stat blocks (built by tools/footfall_npcs.py from tools/footfall-npc-sheets.md; edit those, not this). Loaded by gm.html. */\n'
          'const FOOTFALL_NPCS=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
    (ROOT / 'footfall-npcs.js').write_text(js)
    print(len(d), 'NPCs ->', ROOT / 'footfall-npcs.js')
