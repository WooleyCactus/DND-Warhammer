#!/usr/bin/env python3
"""Turn the named Footfall NPCs' stat text (footfall-npcs.js, field "stats") into Bestiary blocks, so every named NPC
can go on the battle map with rollable attacks and abilities. Writes 07-footfall-npcs.txt; NPCs that already have a
Bestiary entry (matched by name words) are skipped. Re-run after editing footfall-npcs.js, then run build.py.
The output is a starting point: read it and fix by hand in 07-footfall-npcs.txt if a line parsed oddly
(this script refuses to overwrite a file that has a "# hand-edited" line)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(HERE, '07-footfall-npcs.txt')
if os.path.exists(OUT) and '# hand-edited' in open(OUT).read(): sys.exit('07-footfall-npcs.txt is hand-edited; not overwriting')
s = open(os.path.join(ROOT, 'footfall-npcs.js')).read(); NPCS = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
b = open(os.path.join(ROOT, 'bestiary-data.js')).read(); BEST = json.loads(b[b.index('=') + 1:].rstrip().rstrip(';'))['list']
W = lambda x: set(w for w in re.split(r'[^a-z0-9]+', x.lower()) if w)
SKIP = {'Footfall nobodies (generic stat blocks)', 'Gaius', 'Silvian', 'Paulianus', 'Captain Talia'}   # generics; crew have full sheets
TYPE = {'Kaptin Gitgrabba': 'Medium humanoid (ork)', 'Wazbolt the Mek': 'Medium humanoid (ork)', 'Skabrak': 'Medium humanoid (ork)',
        'Gorbad Bigmouf': 'Medium humanoid (ork)', 'Grubnatz': 'Small humanoid (gretchin)', 'Gaunt-Ghhul': 'Medium humanoid (stryxis)',
        'Ennie': 'Medium humanoid (human)', 'Jory Kell (and the Kell brothers)': 'Medium humanoid (human)'}
RANGED = re.compile(r'pistol|gun|shoota|blasta|slugga|flamer|stubber|rifle|las|revolver|sawn-off|crossbow', re.I)
SK = {'athletics': 0, 'acrobatics': 1, 'sleight of hand': 1, 'stealth': 1, 'arcana': 3, 'history': 3, 'investigation': 3, 'nature': 3,
      'religion': 3, 'animal handling': 4, 'insight': 4, 'medicine': 4, 'perception': 4, 'survival': 4, 'deception': 5,
      'intimidation': 5, 'performance': 5, 'persuasion': 5}

def slug(n): return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', n.lower().replace('"', ''))).strip('-')

def dmg(t):
    """'1d10+3 bludgeoning + 1d6 poison' -> same; bare dice get a type."""
    t = t.replace('−', '-').strip()
    return t

def atk_line(kind, name, rest):
    m = re.match(r'([+-]\d+),\s*(.+)$', rest)
    if not m: return None
    bonus, tail = m.group(1), m.group(2).rstrip('.')
    parts = [p.strip() for p in re.split(r',\s*(?![^()]*\))', tail)]
    dice = parts.pop(0); rng = ''; rider = []
    for p in parts:
        if re.fullmatch(r'\d+/\d+( ft\.?)?', p): rng = p.split(' ')[0] + ' ft'
        elif re.fullmatch(r'\d+\s*ft\.?', p): rng = p.replace('.', '')
        else: rider.append(p)
    ex = re.search(r'\(([^)]*)\)\s*$', dice)
    if ex and not re.search(r'\dd\d', ex.group(1)) or (ex and 'crit' in ex.group(1)):
        rider.insert(0, ex.group(1)); dice = dice[:ex.start()].strip()
    ext = re.search(r';\s*(.+)$', dice)
    if ext: rider.insert(0, ext.group(1)); dice = dice[:ext.start()].strip()
    if not re.search(r'[a-z]{3,}', re.sub(r'\d+d\d+', '', dice)):
        dice += ' piercing' if (rng or RANGED.search(name)) else ' bludgeoning'
    if not re.match(r'^\d+d\d+|^\d+\b', dice): return None
    mr = 'R' if rng or RANGED.search(name) else 'M'
    if mr == 'R' and not rng: rng = '30/90 ft'
    r = '. '.join(x[0].upper() + x[1:] for x in rider if x)
    return f"{kind} {name} | {mr} {bonus} | {rng or '5 ft'} | {dmg(dice)} | {r + ('.' if r and not r.endswith('.') else '')}"

def save_line(name, rest):
    m = re.search(r'(Str|Dex|Con|Int|Wis|Cha)\w*\s+DC\s*(\d+)|DC\s*(\d+)\s+(Str|Dex|Con|Int|Wis|Cha)', rest)
    d = re.search(r'(\d+d\d+(?:[+-]\d+)?)\s+([a-z]+)', rest)
    if not m or not d: return None
    ab = m.group(1) or m.group(4); dc = m.group(2) or m.group(3)
    half = 'half' if re.search(r'half', rest, re.I) else 'none'
    area = re.match(r'([^,]*(?:radius|cone|line|cube|sphere)[^,]*)', rest)
    return f"save {name} | DC {dc} {ab} | {d.group(1)} {d.group(2)} | {half} | {(area.group(1).strip() + '.') if area else ''}"

def rule(line):
    it = line.strip()
    star = it.startswith('*') and it.endswith('*')
    it = it.strip('*').strip()
    if re.match(r'Multiattack', it, re.I):
        return 'act Multiattack | ' + re.sub(r'^Multiattack[:.]\s*', '', it, flags=re.I).rstrip('.') + '.'
    m = re.match(r'^(.+?)(?:\.|:)\s+(.+)$', it)
    if not m: return f"trait {it} | {it}" if star else None
    name, rest = m.group(1).strip(), m.group(2).strip()
    low = (name + ' ' + rest).lower()
    if not star:
        a = atk_line('atk', name, rest)
        if a: return a
        sv = save_line(name, rest)
        if sv: return sv
        return f"act {name} | {rest[0].upper() + rest[1:]}"
    kind = 'react' if 'reaction' in low else 'bonus' if 'bonus action' in low else 'trait'
    return f"{kind} {name} | {rest[0].upper() + rest[1:]}"

def block(n):
    st = n['stats'].replace('−', '-'); lines = st.split('\n')
    h = lines[0]
    cr = re.search(r'CR\s*([\d/]+)', h).group(1); ac = re.search(r'AC\s*(\d+(?:\s*\([^)]*\))?)', h).group(1)
    hp = re.search(r'HP\s*(\d+\s*\([^)]*\))', h).group(1); sp = re.search(r'Speed\s*([^·]+)', h).group(1).strip()
    extra = re.search(r'CR\s*[\d/]+\s*\(([^)]*)\)', h)
    ab = [int(x) for x in re.findall(r'(?:STR|DEX|CON|INT|WIS|CHA)\s+(\d+)', lines[1])]
    skills = ''; rules = []; notes = []
    for l in lines[2:]:
        if l.startswith('Skills:'): skills = re.sub(r'\s*\([^)]*\)', '', l[7:].strip())
        elif l.startswith('-'):
            r = rule(l[1:].strip()); (rules if r else notes).append(r or l[1:].strip())
        elif l.strip(): notes.append(l.strip())
    pp = 10 + (ab[4] - 10) // 2
    m = re.search(r'Perception\s*\+(\d+)', skills)
    if m: pp = 10 + int(m.group(1))
    sk = ', '.join(x for x in [x.strip() for x in skills.split(',')] if x.split(' +')[0].strip().lower() in SK)
    tact = ' '.join(x for x in [n.get('howto', ''), ('If attacked: ' + n['attacked']) if n.get('attacked') else ''] if x)
    if extra: tact = f"Comes with: {extra.group(1)}. " + tact
    sp = re.sub(r'^(\d+)$', r'\1 ft.', sp)
    out = [f"@ffn-{slug(n['name'])}", f"name: {n['name'].replace(chr(34), '')}", 'faction: footfall', 'group: Named NPCs',
           f"type: {TYPE.get(n['name'], 'Medium humanoid (human)')}", f'cr: {cr}', f'ac: {ac}', f'hp: {hp}', f'speed: {sp}',
           'abil: ' + ' '.join(map(str, ab))]
    if sk: out.append('skills: ' + sk)
    out += [f'senses: passive Perception {pp}', 'lang: Low Gothic', 'src: Campaign: Footfall NPC sheets (footfall-npcs.js)',
            f"desc: {n.get('tagline') or n.get('role', '')}.", 'lore: ']
    tact = ('Background (GM only): ' + n['background'] + ' ' + tact) if n.get('background') else tact
    if tact: out.append('tactics: ' + tact.replace('\n', ' '))
    if n.get('look'): out.append('look: ' + n['look'])
    out += rules
    for x in notes: out.append(f"trait Note | {x}")
    return '\n'.join(out)

blocks = []
for n in NPCS:
    if n['name'] in SKIP or not n.get('stats'): continue
    if any(len(W(b['name'])) >= 2 and W(b['name']) <= W(n['name']) for b in BEST if not b['id'].startswith('ffn-')): continue
    blocks.append(block(n))
open(OUT, 'w').write('# GENERATED by footfall_npc_blocks.py from footfall-npcs.js (named NPCs without a Bestiary entry).\n\n' + '\n\n'.join(blocks) + '\n')
print(len(blocks), 'blocks ->', OUT)
