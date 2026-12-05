#!/usr/bin/env python3
"""Build bestiary.js (and the portrait prompt CSV) from tools/bestiary/*.txt.

Each .txt holds monsters in a small line format, one block per monster, starting with "@<id>".
Header lines are "key: value". Rules lines start with a keyword:

  trait  Name | text
  act    Name | text
  atk    Name | M +5 | 5 ft | 1d12+3 slashing [+ 2d6 fire] | optional rider text
  atk    Name | R +4 | 60/240 ft | 2d6+2 piercing | rider          (M = melee, R = ranged, MR = either)
  save   Name (Recharge 5-6) | DC 13 Dex | 4d6 fire | half | text      (third field "-" = no damage)
  bonus  Name | text            (also accepts atk/save syntax via "bonus-atk" / "bonus-save")
  react  Name | text
  legendary 3 | optional intro
  leg    Name (Costs 2) | text   (also "leg-atk" / "leg-save")
  lair   Name | text            (lair actions, on initiative count 20)
  lres   3                      (Legendary Resistance uses per day)

Dice in any text can be written {2d6+4 fire}: shown as "11 (2d6 + 4) Fire" and rollable.

Run:  python3 tools/bestiary/build.py
"""
import glob, json, os, re, csv, io

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

XP = {'0': 10, '1/8': 25, '1/4': 50, '1/2': 100, '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800, '6': 2300, '7': 2900,
      '8': 3900, '9': 5000, '10': 5900, '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000, '16': 15000,
      '17': 18000, '18': 20000, '19': 22000, '20': 25000, '21': 33000, '22': 41000, '23': 50000, '24': 62000, '25': 75000}
SQUARES = {'tiny': 1, 'small': 1, 'medium': 1, 'large': 2, 'huge': 3, 'gargantuan': 4}
ABN = ['Str', 'Dex', 'Con', 'Int', 'Wis', 'Cha']


def crnum(cr):
    return eval(cr) if '/' in cr else float(cr)


def pb(cr):
    c = crnum(cr)
    return 2 if c < 5 else 3 if c < 9 else 4 if c < 13 else 5 if c < 17 else 6 if c < 21 else 7 if c < 25 else 8


def mod(s):
    return (s - 10) // 2


def avg(expr):
    """Average of '2d6+4' (floor), and a normalised display string '2d6 + 4'."""
    e = expr.replace(' ', '')
    tot = 0.0
    for sign, n, d, k in re.findall(r'([+-]?)(?:(\d*)d(\d+)|(\d+))', e):
        sg = -1 if sign == '-' else 1
        if d:
            tot += sg * int(n or 1) * (int(d) + 1) / 2
        elif k:
            tot += sg * int(k)
    disp = re.sub(r'([+-])', r' \1 ', e).strip()
    return int(tot), disp


DMG = re.compile(r'^\s*([0-9d+\- ]+?)\s+([a-zA-Z]+)\s*$')


def parse_damage(s):
    """'1d8+3 piercing + 2d6 fire' -> (roll expr '1d8+3+2d6', display '7 (1d8 + 3) Piercing damage plus 7 (2d6) Fire damage')."""
    parts = [p.strip() for p in re.split(r'\s\+\s(?=\d*d\d)', s)]
    rolls, disp = [], []
    for p in parts:
        m = DMG.match(p)
        if not m:
            raise ValueError('bad damage: ' + s)
        ex, ty = m.group(1).replace(' ', ''), m.group(2)
        a, d = avg(ex)
        rolls.append(ex)
        disp.append(f'{a} ({d}) {ty.capitalize()} damage' if 'd' in ex else f'{a} {ty.capitalize()} damage')
    return '+'.join(rolls), ' plus '.join(disp)


def inline(text):
    """{2d6+4 fire} -> '11 (2d6 + 4) Fire'; returns (display text, first roll expr or None)."""
    first = []

    def rep(m):
        ex, ty = m.group(1).replace(' ', ''), (m.group(2) or '').strip()
        a, d = avg(ex)
        first.append(ex)
        return f'{a} ({d}){" " + ty.capitalize() if ty else ""}'
    out = re.sub(r'\{([0-9d+\- ]+?)(?:\s+([a-zA-Z]+))?\}', rep, text)
    return out, (first[0] if first else None)


USE = re.compile(r'\((Recharge [^)]*|\d+/Day[^)]*|\d+/Fight|Costs \d+ Actions?)\)', re.I)


def uses_of(name):
    m = USE.search(name)
    if not m:
        return None
    u = m.group(1)
    if u.lower().startswith('recharge'):
        return {'kind': 'recharge', 'label': u, 'max': 1}
    if 'fight' in u.lower():
        return {'kind': 'fight', 'label': u, 'max': int(re.match(r'(\d+)', u).group(1))}
    if 'day' in u.lower():
        return {'kind': 'day', 'label': u, 'max': int(re.match(r'(\d+)', u).group(1))}
    return None


def rule(kind, line, src):
    f = [x.strip() for x in line.split('|')]
    name = f[0]
    r = {'n': name}
    u = uses_of(name)
    if u:
        r['use'] = u
    m = re.search(r'\(Costs (\d+)', name)
    if m:
        r['cost'] = int(m.group(1))
    if kind == 'atk':
        if len(f) < 4:
            raise ValueError(f'{src}: atk needs 4+ fields: {line}')
        mm = re.match(r'(MR|M|R)\s*([+-]\d+)', f[1])
        if not mm:
            raise ValueError(f'{src}: bad to-hit: {line}')
        r['k'] = 'atk'
        r['mode'] = {'M': 'Melee', 'R': 'Ranged', 'MR': 'Melee or Ranged'}[mm.group(1)]
        r['hit'] = int(mm.group(2))
        r['reach'] = f[2]
        roll, disp = parse_damage(f[3])
        r['dmg'] = roll
        r['hitText'] = disp
        if len(f) > 4 and f[4]:
            t, _ = inline(f[4])
            r['rider'] = t
    elif kind == 'save':
        if len(f) < 3:
            raise ValueError(f'{src}: save needs 3+ fields: {line}')
        mm = re.match(r'DC\s*(\d+)\s+(\w+)', f[1])
        if not mm:
            raise ValueError(f'{src}: bad DC: {line}')
        r['k'] = 'save'
        r['dc'] = int(mm.group(1))
        r['ab'] = mm.group(2)[:3].capitalize()
        if f[2] and f[2] != '-':
            roll, disp = parse_damage(f[2])
            r['dmg'] = roll
            r['failText'] = disp
        r['half'] = len(f) > 3 and f[3].lower().startswith('half')
        rest = f[4] if len(f) > 4 else (f[3] if len(f) > 3 and not f[3].lower().startswith('half') else '')
        if rest:
            t, ex = inline(rest)
            r['text'] = t
            if ex and 'dmg' not in r:
                r['dmg'] = ex
    else:
        t, ex = inline('|'.join(f[1:]))
        r['k'] = 'text'
        r['text'] = t
        if ex:
            r['dmg'] = ex
    return r


HEAD = {'name', 'faction', 'group', 'type', 'cr', 'ac', 'hp', 'speed', 'abil', 'saves', 'skills', 'vuln', 'res', 'imm',
        'cimm', 'senses', 'lang', 'src', 'desc', 'lore', 'tactics', 'look', 'gear', 'init', 'boss'}
LISTS = {'trait': 'traits', 'act': 'actions', 'bonus': 'bonus', 'react': 'react', 'lair': 'lair'}


def parse_file(path, factions):
    mons = []
    cur = None
    for ln, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.rstrip('\n')
        src = f'{os.path.basename(path)}:{ln}'
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        if line.startswith('@faction '):
            # @faction key | Display name | blurb | group1; group2; ...
            f = [x.strip() for x in line[9:].split('|')]
            factions.append({'id': f[0], 'name': f[1], 'blurb': f[2], 'groups': [g.strip() for g in f[3].split(';')]})
            continue
        if line.startswith('@'):
            cur = {'id': line[1:].strip(), 'traits': [], 'actions': [], 'bonus': [], 'react': [], 'lair': [], '_src': src}
            mons.append(cur)
            continue
        if cur is None:
            raise ValueError(f'{src}: line outside a monster')
        m = re.match(r'^(\w[\w-]*)\s*:\s?(.*)$', line)
        if m and m.group(1) in HEAD:
            k, v = m.group(1), m.group(2).strip()
            cur[k] = (cur.get(k, '') + ' ' + v).strip() if k in ('lore', 'tactics') and k in cur else v
            continue
        m = re.match(r'^(trait|act|atk|save|bonus-atk|bonus-save|bonus|react|leg-atk|leg-save|leg|lair|legendary|lres)\s+(.*)$', line)
        if not m:
            raise ValueError(f'{src}: unknown line: {line}')
        kw, rest = m.group(1), m.group(2)
        if kw == 'lres':
            cur['lres'] = int(rest)
        elif kw == 'legendary':
            f = [x.strip() for x in rest.split('|')]
            cur['legendary'] = {'uses': int(f[0]), 'intro': f[1] if len(f) > 1 else '', 'items': []}
        elif kw in ('atk', 'save'):
            cur['actions'].append(rule(kw, rest, src))
        elif kw.startswith('bonus'):
            cur['bonus'].append(rule(kw.split('-')[1] if '-' in kw else 'text', rest, src))
        elif kw.startswith('leg'):
            cur.setdefault('legendary', {'uses': 3, 'intro': '', 'items': []})['items'].append(rule(kw.split('-')[1] if '-' in kw else 'text', rest, src))
        else:
            cur[LISTS[kw]].append(rule('text', rest, src))
    return mons


def finish(m, fac_ids):
    src = m.pop('_src')
    for k in ('name', 'faction', 'group', 'type', 'cr', 'ac', 'hp', 'speed', 'abil', 'desc', 'lore', 'tactics', 'look'):
        if k not in m:
            raise ValueError(f'{src} {m["id"]}: missing {k}')
    if m['faction'] not in fac_ids:
        raise ValueError(f'{src} {m["id"]}: unknown faction {m["faction"]}')
    ab = [int(x) for x in m['abil'].split()]
    assert len(ab) == 6, m['id']
    m['abil'] = ab
    acm = re.match(r'(\d+)\s*(?:\((.*)\))?', m['ac'])
    m['acNote'] = acm.group(2) or ''
    m['ac'] = int(acm.group(1))
    hpm = re.match(r'(\d+)\s*\((.*)\)', m['hp'])
    m['hpDice'] = hpm.group(2)
    m['hp'] = int(hpm.group(1))
    a, _ = avg(m['hpDice'])
    if abs(a - m['hp']) > 1:
        print(f'  note: {m["id"]} hp {m["hp"]} vs dice average {a}')
    m['speedText'] = m['speed']
    m['speed'] = int(re.match(r'(\d+)', m['speed']).group(1))
    m['xp'] = XP[m['cr']]
    m['pb'] = pb(m['cr'])
    sz = m['type'].split()[0].lower()
    m['size'] = SQUARES.get(sz, 1)
    m['init'] = int(m['init']) if 'init' in m else mod(ab[1])
    m['crn'] = crnum(m['cr'])
    return m


def main():
    factions, mons = [], []
    for p in sorted(glob.glob(os.path.join(HERE, '*.txt'))):
        mons += parse_file(p, factions)
    fac_ids = [f['id'] for f in factions]
    ids = set()
    for m in mons:
        finish(m, fac_ids)
        if m['id'] in ids:
            raise ValueError('duplicate id ' + m['id'])
        ids.add(m['id'])
        fac = next(f for f in factions if f['id'] == m['faction'])
        if m['group'] not in fac['groups']:
            raise ValueError(f'{m["id"]}: group {m["group"]} not in {fac["groups"]}')
    order = {f: i for i, f in enumerate(fac_ids)}
    mons.sort(key=lambda m: (order[m['faction']], next(f for f in factions if f['id'] == m['faction'])['groups'].index(m['group']), m['crn'], m['name']))
    for m in mons:
        m.pop('crn', None)
    data = json.dumps({'factions': factions, 'list': mons}, ensure_ascii=False, separators=(',', ':'))
    out = os.path.join(ROOT, 'bestiary-data.js')
    with open(out, 'w', encoding='utf-8') as fh:
        fh.write('/* GENERATED by tools/bestiary/build.py from tools/bestiary/*.txt. Edit those, then re-run. */\n')
        fh.write('window.RTM_BESTIARY_DATA=' + data + ';\n')
    # Portrait prompts for ChatGPT (same conventions as the item prompt CSV).
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator='\n')
    w.writerow(['batch', 'filename', 'name', 'category', 'cr', 'prompt'])
    for i, m in enumerate(mons):
        fac = next(f for f in factions if f['id'] == m['faction'])
        prompt = (f"Grimdark Warhammer 40,000 style creature portrait: {m['name']} ({fac['name']}). {m['look']} "
                  "Single full-body figure in a dynamic three-quarter view, centred with empty margin on every side, "
                  "isolated on a fully transparent background (real alpha, no checkerboard, no floor, no cast shadow, no scenery), "
                  "painterly, dramatic rim lighting, gritty and battle-worn, no text, no logos, no frame. Square 1:1 (1024x1024), PNG.")
        w.writerow([i // 10 + 1, m['id'] + '.png', m['name'], f"{fac['name']} / {m['group']}", m['cr'], prompt])
    with open(os.path.join(HERE, 'monster-portrait-prompts.csv'), 'w', encoding='utf-8') as fh:
        fh.write(buf.getvalue())
    print(f'{len(mons)} monsters in {len(factions)} factions -> bestiary-data.js ({os.path.getsize(out)//1024} KB)')


if __name__ == '__main__':
    main()
