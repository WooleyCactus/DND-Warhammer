#!/usr/bin/env python3
"""Builds footfall-maps.js: hand-laid battle maps for Footfall (town overview, bars, shops, landmarks).
Terrain codes match mapgen.js: ' ' void, '.' floor, '#' wall, '+' door, 'c' cover (half cover, difficult),
'd' difficult, 'h' hazard, 's' stairs, 'l' ladder, 'k' catwalk (see and shoot under it), 'r' railing (low, see over),
'g' armourglass (see through, can't shoot through), 'q' high cover (three-quarters).
Heights: m.lift(x0, y0, x1, y1, ft) raises squares (5 ft steps); the map then carries 'elev' (base 36, ft / 5 per cell).
Rooms are labelled zones; rooms with on=False start hidden from players.
Buildings on the hub and overview maps: m.struct(kind, name, x, y, w, h, ft, doors, to, info), drawn by structures.js.
Ways on into the next map of a dungeon (a door, stair or tug): m.exit(...). Give every map of a new dungeon its exits, both ways.
Run: python3 tools/footfall_maps.py  (writes footfall-maps.js next to map.html)."""
import json, os, re


class M:
    def __init__(s, key, name, w, h, blurb):
        s.key, s.name, s.w, s.h, s.blurb = key, name, w, h, blurb
        s.g = [[' '] * w for _ in range(h)]
        s.rooms = []
        s.structs = []
        s.exits = []
        s.start = s.foe = None
        s.e = [[0] * w for _ in range(h)]
        s.open_drops = False  # True: no wall where a hazard square reaches the edge of the map (berths open onto the void)

    def grow_north(s, n):
        """Add n empty rows on top; everything laid out so far moves down with its rooms, buildings, exits and start squares."""
        s.g = [[' '] * s.w for _ in range(n)] + s.g
        s.e = [[0] * s.w for _ in range(n)] + s.e
        s.h += n
        for r in s.rooms:
            r['y0'] += n; r['y1'] += n
        for b in s.structs + s.exits:
            b['y'] += n
            for d in b.get('m', []):
                d[1] += n
        s.start, s.foe = [q and (q[0], q[1] + n) for q in (s.start, s.foe)]

    def lift(s, x0, y0, x1, y1, ft):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                if 0 <= x < s.w and 0 <= y < s.h:
                    s.e[y][x] = ft

    def at(s, c, ft, *xy):
        """Put terrain c at height ft on each (x, y)."""
        for x, y in xy:
            s.put(x, y, c)
            s.e[y][x] = ft

    def put(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h:
            s.g[y][x] = c

    def fill(s, x0, y0, x1, y1, c='.'):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                s.put(x, y, c)

    def box(s, x0, y0, x1, y1, floor='.'):
        """Walls on the border, floor inside. Doesn't overwrite existing floor on the border (so boxes can share space)."""
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                edge = x in (x0, x1) or y in (y0, y1)
                if edge:
                    if s.g[y][x] in (' ',):
                        s.put(x, y, '#')
                else:
                    s.put(x, y, floor)

    def wallbox(s, x0, y0, x1, y1):
        for x in range(x0, x1 + 1):
            s.put(x, y0, '#'); s.put(x, y1, '#')
        for y in range(y0, y1 + 1):
            s.put(x0, y, '#'); s.put(x1, y, '#')

    def hline(s, x0, x1, y, c):
        for x in range(x0, x1 + 1): s.put(x, y, c)

    def vline(s, x, y0, y1, c):
        for y in range(y0, y1 + 1): s.put(x, y, c)

    def pts(s, c, *xy):
        for x, y in xy: s.put(x, y, c)

    def room(s, name, x0, y0, x1, y1, on=True, sky=None, drop=False):
        """sky=True: no ceiling drawn over it in the 3D view (streets, yards).
        drop=True: hazard squares in it are open drops (berths over the void), drawn dark with a striped lip instead of red."""
        s.rooms.append({'id': 'r%d' % (len(s.rooms) + 1), 'name': name, 'x0': x0, 'y0': y0, 'x1': x1, 'y1': y1, 'on': on,
                        **({} if sky is None else {'sky': sky}), **({'drop': True} if drop else {})})

    def struct(s, kind, name, x, y, w, h, ft, doors='', to=None, info='', solid=True, v=0, at=None, take=None, b=None):
        """A little building or landmark on an overview map (kinds: structures.js). doors: sides with a door tile in front, e.g. 's' or 'se'
        (a number after the side shifts that door along the wall from the middle: 's-2'). to: key of the map inside.
        info: one line PLAYERS can read, so no secrets. solid=False keeps the terrain under it (stalls on low cover); name '' = scenery.
        v: which look, for kinds with several (cart: 0 food, 1 recruiter, 2 membership seller, 3 Grotflix screen, 4 scrap; bed: 0-2 common ward, 3 Platinum;
        optable: 1 morgue slab; crib: 0 heat-lamp crib, 1 tank; hatch: 1 laundry shaft).
        at: square of the inside map where the party arrives (default: that map's start); its room opens for the players.
        b: which way a ship's bow points, 'n' 'e' 's' 'w' (ship, tug, barge, launch, pilgrim, hulk; default 's'). post: v = the berth's number.
        take: item id the party can carry off (map.html shows the GM who takes it; the thing then leaves the map)."""
        if solid:
            s.fill(x, y, x + w - 1, y + h - 1, '#')
        mats = []
        for side, off in re.findall(r'([nesw])(-?\d*)', doors):
            o = int(off or 0)
            cx, cy = x + (w - 1) // 2 + o, y + (h - 1) // 2 + o
            mats.append({'n': [cx, y - 1, 'n'], 's': [cx, y + h, 's'], 'w': [x - 1, cy, 'w'], 'e': [x + w, cy, 'e']}[side])
        s.structs.append({'id': 'b%d' % (len(s.structs) + 1), 'k': kind, 'n': name, 'x': x, 'y': y, 'w': w, 'h': h, 'z': ft,
                          **({'m': mats} if mats else {}), **({'to': to} if to else {}), **({'v': v} if v else {}), **({'b': b} if b else {}), **({'at': list(at)} if at else {}), **({'take': take} if take else {}), **({'i': info} if info else {})})

    def exit(s, name, x, y, w, h, side, to, at=None, info='', gm=False, door=True):
        """A way on into another map. x, y, w, h: the doorway, in the wall; side: the side of it the party stands on (glowing tiles go there).
        name: its sign, which players can read once they see the doorway; info: one line players can read. gm=True: only the GM sees it (secret ways).
        at: square of the other map where the party arrives (default: that map's start); its room opens for the players.
        door=False: leave the terrain alone (the end of a street, a berth, and every gm=True one: a drawn door would give it away)."""
        if door:
            s.fill(x, y, x + w - 1, y + h - 1, '+')
        xs, ys = range(x, x + w), range(y, y + h)
        mats = {'n': [[i, y - 1, 'n'] for i in xs], 's': [[i, y + h, 's'] for i in xs],
                'w': [[x - 1, j, 'w'] for j in ys], 'e': [[x + w, j, 'e'] for j in ys]}[side]
        if door: # the doorway sits at the height of the floor in front of it
            s.lift(x, y, x + w - 1, y + h - 1, s.e[mats[0][1]][mats[0][0]])
        s.exits.append({'id': 'x%d' % (len(s.exits) + 1), 'k': 'exit', 'n': name, 'x': x, 'y': y, 'w': w, 'h': h, 'z': 8, 'm': mats, 'to': to,
                        **({'at': list(at)} if at else {}), **({'gm': True} if gm else {}), **({'i': info} if info else {})})

    def edge_walls(s):
        """Any void touching floor becomes wall, so open edges read as the edge of the map."""
        walk = set('.+cdhslkrgq')
        out = [r[:] for r in s.g]
        for y in range(s.h):
            for x in range(s.w):
                if s.g[y][x] != ' ':
                    continue
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        yy, xx = y + dy, x + dx
                        if 0 <= yy < s.h and 0 <= xx < s.w and s.g[yy][xx] in walk:
                            out[y][x] = '#'
        s.g = out
        # floor on the map border becomes wall (doors and armourglass on the hull stay)
        edge = set('.cdhslkrq') if set('slkrgq') & set(c for r in s.g for c in r) else walk
        for x in range(s.w):
            for y in (0, s.h - 1):
                if s.g[y][x] in edge and not (s.open_drops and (y == 0 or s.g[y][x] == 'h')): s.g[y][x] = '#'
        for y in range(s.h):
            for x in (0, s.w - 1):
                if s.g[y][x] in edge and not (s.open_drops and s.g[y][x] == 'h'): s.g[y][x] = '#'

    def check(s):
        walk = set('.+cdhslk')
        cells = [[c for c in r] for r in s.g]
        sx, sy = s.start
        assert cells[sy][sx] in walk, (s.key, 'start not walkable', s.start)
        fx, fy = s.foe
        assert cells[fy][fx] in walk, (s.key, 'foe not walkable', s.foe)
        seen = {(sx, sy)}; q = [(sx, sy)]
        while q:
            x, y = q.pop()
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                n = (x + dx, y + dy)
                if 0 <= n[0] < s.w and 0 <= n[1] < s.h and n not in seen and cells[n[1]][n[0]] in walk and s.step_ok(x, y, *n):
                    seen.add(n); q.append(n)
        total = [(x, y) for y in range(s.h) for x in range(s.w) if cells[y][x] in walk]
        cut = [p for p in total if p not in seen]
        if cut:
            print('WARN', s.key, 'unreachable cells:', len(cut), cut[:6])
        for b in s.structs + s.exits:
            for x, y, _ in b.get('m', []):
                assert (x, y) in seen, (s.key, b['n'], 'door tile not reachable', x, y)
        if s.rooms:
            lost = [p for p in total if not any(r['x0'] - 1 <= p[0] <= r['x1'] + 1 and r['y0'] - 1 <= p[1] <= r['y1'] + 1 for r in s.rooms)]
            if lost:
                print('WARN', s.key, 'cells outside every room:', len(lost), lost[:6])

    def step_ok(s, x, y, nx, ny):
        a, b = s.e[y][x], s.e[ny][nx]
        return a == b or (abs(a - b) <= 10 and (s.g[y][x] in 'sl' or s.g[ny][nx] in 'sl'))

    def ascii(s):
        """Terrain with heights, for eyeballing a layout: raised floor shows its height digit (ft / 5)."""
        return '\n'.join(''.join((str(s.e[y][x] // 5) if s.g[y][x] == '.' and s.e[y][x] else s.g[y][x]) for x in range(s.w)) for y in range(s.h))

    def out(s):
        s.edge_walls()
        s.check()
        extra = {}
        if any(v for r in s.e for v in r):
            d36 = '0123456789abcdefghijklmnopqrstuvwxyz'
            extra['elev'] = ''.join(d36[s.e[y][x] // 5] for y in range(s.h) for x in range(s.w))
        if s.structs:
            extra['structs'] = s.structs
        if s.exits:
            extra['exits'] = s.exits
        return {**extra, 'key': s.key, 'name': s.name, 'blurb': s.blurb, 'tags': TAGS.get(s.key, ''), 'w': s.w, 'h': s.h, 'theme': 'footfall',
                'seed': s.key, 'cells': ''.join(''.join(r) for r in s.g),
                'start': {'x': s.start[0], 'y': s.start[1]}, 'foe': {'x': s.foe[0], 'y': s.foe[1]},
                'rooms': s.rooms}


MAPS = []
# Extra search words for the type-ahead lookup (people, jobs, what you'd type at the table).
TAGS = {
    'town': 'overview district street spine chase riot whole station docks berths quay claw ships reckoner',
    'grox': 'bar tavern inn pub drink rooms ma ketta home base vell sit-down rumours',
    'pit': 'bar orks ork fight ring arena gitgrabba banner squig fight night snazz paulz rokky balgrot ivan drakka ladder grotflix boxing bout betting session 4 rusty fangz bunk hull lander gorbad gretchin boyz steal gristle standard second skin session 6',
    'den': 'bar dive gambling dice cards thugs bookie spine',
    'brass': 'guns gunsmith ammo weapons grenades brass uncle bazaar shop',
    'hacksaw': 'melee armour armor shields forge sister gristle shop',
    'shrine': 'church chapel healing medicine holy mother sabine bram saints sundries choir shop',
    'junk': 'scrap gear tools cybernetics curios granny ferris servitors shop claw',
    'ghhul': 'xenos stryxis memories jars gaunt-ghhul bazaar shop',
    'wazbolt': 'ork orks mek kustom shop repair ship',
    'claw': 'docks dock berth ship ironjaw salvage press-gang crane hangar',
    'ledger': 'bank debt auditor venn ledgerers vault collection',
    'hush': 'lower decks dark sewer smugglers mutants choir cell cult sump',
    'lpromenade': 'lament yacht promenade gala revellers tonic bar mirror salon prodigy balcony gallery spiral stairs vial cherub void warden vey founder session 5',
    'lsanctum': 'lament yacht castor vey founder boss sanctum navigator chamber dome balcony vats catwalk throne ilsabet legendary lair session 5',
    'lament': 'yacht derelict ironjaw salvage nix rustcrows barge navigator ilsabet ashgrave vey founder castor boss free vessel gala tonic revellers void warden vial cherub art deco drive ship boarding saint ossian tourists wreck tour pod session 4 session 5',
    'medicae': 'hospital doctor medic healing trauma team claims adjusters copay insurance policy cover morgue surgery ward pharmacy st saint deductius deductia haus florence ratchet lander',
    'medicae2': 'hospital medicae st deductius upstairs upper floors second floor lift luigi heist ward 9 nursery cradle xenos archive records shaft',
    'medicae3': 'hospital medicae st deductius upstairs upper floors third floor lift closed',
    'medicae4': 'hospital medicae st deductius upstairs upper floors top floor lift closed',
    'singing': 'singing room hush choir hollis sabine flooded reactor water faithful remade whisperers star map wall cult siege standoff cordon wardens damarr compound waco crawler ram ennie',
    'flophouse': 'flophouse row vosk rooftops snipers ambush night street',
    'lcoffin': 'flophouse row coffin stack 14c crake bunk capsule landlord cleaners choir cult walls session 6',
    'lengine': 'lament yacht engine room drive core void warden vial cherub little girl pim coolant catwalk session 6',
    **{f'ladder{i}': f'pit ladder {i} arena fight orks fight night session 4' for i in range(1, 11)},
    'picket': 'picket toll ambush boarding ship corvette reckoner dues pirates rustcrows krell nix orks rusty fangz wardens shakedown void session 3',
}


def reg(f):
    MAPS.append(f().out())
    return f


# ---------------------------------------------------------------- TOWN
@reg
def town():
    m = M('town', 'Footfall: the Spine and districts', 84, 66,
          "The whole town as a walk-around map: the Spine runs east to west, every district opens off it, and each shop, bar and landmark is a small building with a glowing door tile. "
          "Click a building (or walk a token onto its door tile) to take the party inside: it loads that building's own map. Also good for chases, ambushes in the street, or a riot.")
    # The Spine: main street, y 26..33
    m.fill(1, 26, 82, 33)
    m.room('The Spine', 1, 26, 82, 33)
    # market carts / barricades along the Spine
    for x, a, b in ((8, 4, 0), (22, 3, 1), (36, 0, 2), (50, 2, 3), (64, 0, 4), (76, 3, 0)):
        m.pts('c', (x, 28), (x + 1, 28), (x, 31), (x + 1, 31))
        for y, v in ((28, a), (31, b)):
            m.struct('cart', '', x, y, 2, 1, 8, solid=False, v=v)
    m.pts('d', (30, 29), (31, 29), (31, 30), (57, 30), (58, 30), (58, 31))
    # --- The Claw (docks), west, north of Spine: the cargo decks. The berths are laid out at the end, along the top of the map.
    m.fill(1, 1, 24, 25)
    m.room('The Claw (docks)', 1, 2, 24, 25)
    for (x, y) in ((3, 4), (6, 6), (12, 4), (18, 7)):
        m.fill(x, y, x + 1, y + 1, 'c')
    for (x, y) in ((3, 14), (7, 14), (19, 14), (3, 18), (21, 19), (3, 22)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.struct('crane', "Ironjaw's crane", 12, 18, 4, 4, 22, 's', 'claw', "The dockmaster's office: berths, repairs, crew and salvage rights.")
    # --- The Junk Tithe: west, south of the Spine
    m.wallbox(1, 34, 20, 47); m.fill(2, 35, 19, 46, '.')
    m.put(10, 34, '+'); m.put(11, 34, '+')
    for (x, y) in ((3, 37), (15, 36), (3, 43), (13, 44), (16, 41)):
        m.fill(x, y, x + 2, y + 1, 'd')
    m.pts('c', (4, 40), (15, 39), (17, 45))
    m.room('The Junk Tithe (scrapyard)', 2, 35, 19, 46)
    m.struct('scrap', 'The Junk Tithe', 7, 37, 6, 4, 19, 's', 'junk', "Granny Ferris's scrapyard: gear, cybernetics and curios.")
    # --- The Hush: south-west lower decks, reached through Flophouse Row only
    m.wallbox(1, 47, 34, 58); m.fill(2, 48, 33, 57, '.')
    for i in range(14):
        m.put(3 + (i * 7) % 29, 49 + (i * 5) % 8, 'd'); m.put(4 + (i * 7) % 29, 49 + (i * 5) % 8, 'd')
    m.fill(22, 50, 25, 53, 'h')  # flooded sump
    m.fill(8, 51, 9, 55, '#'); m.fill(15, 49, 16, 52, '#'); m.fill(30, 54, 31, 57, '#')
    m.room('The Hush (lower decks)', 2, 48, 33, 57)
    m.struct('hatch', 'Down into the Hush', 18, 51, 3, 3, 6, 's', 'hush', 'A service ramp into the decks where the lights died.')
    # --- Flophouse Row
    m.wallbox(21, 34, 34, 47); m.fill(22, 35, 33, 46, '.')
    m.put(27, 34, '+'); m.put(28, 34, '+'); m.put(26, 47, '+'); m.put(27, 47, '+')
    m.pts('d', (22, 45), (23, 45), (23, 46), (31, 45), (32, 46))
    m.room('Flophouse Row', 22, 35, 33, 46)
    m.struct('flop', "Vosk's flophouse", 22, 37, 4, 4, 16, 's', 'flophouse', 'Cheap bunks, no questions.')
    m.struct('stack', 'The Coffin Stack', 30, 37, 4, 5, 20, 's', 'lcoffin', 'A capsule flophouse: coffin bunks, three tiers high.')
    # --- Bazaar of Hulls: north centre, big gutted battleship hall
    m.wallbox(25, 1, 54, 25); m.fill(26, 2, 53, 24, '.')
    for x in (30, 31, 39, 40, 48, 49):
        m.put(x, 25, '+')
    m.fill(35, 4, 35, 5, '#'); m.fill(44, 4, 44, 5, '#')  # fallen bulkhead pillars
    m.room('Bazaar of Hulls', 26, 2, 53, 24)
    m.struct('turret', "Brass Uncle's Arms", 28, 4, 5, 4, 13, 's', 'brass', 'Weapons and ammunition, out of an old gun turret. Honest prices, no credit.')
    m.struct('guns', "Strand's More Guns", 37, 4, 6, 4, 13, 's', None, "Factor Iolo Strand's shop, right across from Brass Uncle's. The sign is bigger. So are the prices.")
    m.struct('tent', "Gaunt-Ghhul's Memory Stall", 47, 4, 4, 4, 14, 's', 'ghhul', 'A Stryxis trader. Sells memories in jars; pays in stranger things.')
    for y in (12, 16, 20):  # stall rows (low cover)
        for x0 in (28, 37, 46):
            m.fill(x0, y, x0 + 4, y, 'c')
            m.struct('stall', '', x0, y, 5, 1, 8, solid=False)
    # --- The Pit: north-east, the Ork quarter
    m.wallbox(55, 1, 82, 25); m.fill(56, 2, 81, 24, '.')
    m.put(66, 25, '+'); m.put(67, 25, '+'); m.put(75, 25, '+')
    for (x, y) in ((57, 4), (57, 18), (62, 20), (71, 20), (72, 3)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.pts('d', (73, 10), (74, 10), (80, 12), (58, 15), (59, 15))
    m.room('The Pit (Ork quarter)', 56, 2, 81, 24)
    m.struct('ork', 'The Pit', 60, 5, 10, 8, 15, 's', 'pit', "Kaptin Gitgrabba's bar and fighting ring. Bets taken at the door.")
    m.struct('wreck', "Wazbolt's Kustom Shop", 74, 16, 7, 5, 10, 's', 'wazbolt', 'An Ork mek in a crashed fighter. Fixes anything by hitting it.')
    m.struct('lander', "Da Rusty Fangz' lander", 75, 4, 5, 4, 11, 's', 'pit', 'A rival Ork crew sleeps in this one. It backs onto the Pit.', at=(39, 13))
    # --- South of the Spine, centre: one open plaza with the Gilded Grox, a gambling den and the Hacksaw Saint
    m.wallbox(35, 34, 60, 47); m.fill(36, 34, 59, 46, '.')
    m.pts('c', (36, 37), (36, 41), (36, 45), (49, 45), (50, 45))
    m.room('Spine plaza', 36, 34, 59, 46)
    m.struct('tavern', 'The Gilded Grox', 38, 36, 9, 7, 14, 'sn', 'grox', "Ma Ketta's tavern. Rooms, food, rumours, and no blood on her floors.")
    m.struct('den', 'Gambling den', 49, 37, 4, 4, 10, 's', 'den', 'Dice, cards, and people who are owed money.')
    m.struct('forge', 'The Hacksaw Saint', 55, 36, 4, 5, 12, 's', 'hacksaw', "Sister Gristle's forge: blades, armour and shields.")
    # --- Shrine of the Last Light: south, below the plaza
    m.wallbox(35, 47, 60, 58); m.fill(36, 48, 59, 57, '.')
    m.put(47, 47, '+'); m.put(48, 47, '+')
    for (x, y) in ((38, 50), (38, 54), (57, 50), (57, 54)):
        m.put(x, y, 'c')  # cracked saints on plinths
    m.room('Shrine close', 36, 48, 59, 57)
    m.struct('chapel', 'Shrine of the Last Light', 43, 50, 9, 5, 14, 's', 'shrine', "Mother Sabine's chapel. Healing, and Saints & Sundries at the back.")
    # --- Ledger House: east, south of the Spine
    m.wallbox(61, 34, 82, 50); m.fill(62, 34, 81, 49, '.')
    for x in (63, 80):
        for y in (37, 41, 45):
            m.put(x, y, 'c')  # white stone planters
    m.room('Ledger steps', 62, 34, 81, 49)
    m.struct('bank', 'The Ledger House', 66, 37, 12, 8, 15, 'sn', 'ledger', "The Ledgerers' bank: silent, white, and it knows what you owe.")
    # --- St. Deductius Medicae (hospital): south-east, straight down the steps from the bank
    m.wallbox(61, 50, 82, 65); m.fill(62, 51, 81, 64, '.')
    m.pts('+', (71, 50), (72, 50), (60, 55), (61, 55))
    m.pts('c', (63, 63), (64, 63), (66, 63), (67, 63), (76, 63), (77, 63))  # benches for the queue
    m.pts('d', (79, 60), (80, 61))  # a dropped stretcher, spilled crutches
    m.room("St. Deductius forecourt", 62, 51, 81, 64)
    m.struct('medicae', "St. Deductius Medicae", 64, 53, 11, 8, 26, 's1', 'medicae', "The hospital, four storeys of it. Clean, bright, and it would like to see some proof of cover. Home of the trauma teams.")
    m.struct('medship', 'Rescue lander', 77, 54, 4, 5, 8, '', None, 'An armoured rescue gunship with its engines warm. Clients only.')
    m.struct('cart', '', 72, 63, 2, 1, 8, solid=False, v=0)
    m.start = (3, 29)
    m.foe = (80, 30)
    # --- The berths: one long quay across the top of town. Slips are open drops into the void, piers between them.
    # Berth 1 is right above Ironjaw's crane; the far end hangs over the Ork quarter (Oskar's first offer was slot 19, next to the Orks).
    Q = 25
    m.grow_north(Q)
    m.open_drops = True
    m.fill(1, 0, 82, Q)
    m.rooms.insert(0, {'id': 'r%d' % (len(m.rooms) + 1), 'name': 'The berths', 'x0': 1, 'y0': 0, 'x1': 82, 'y1': Q, 'on': True, 'drop': True})
    slips = ((3, 13, 1), (16, 21, 2), (24, 33, 3), (36, 42, 4), (45, 54, 5), (57, 63, 19), (66, 76, 20), (79, 81, 0))
    for x0, x1, n in slips:
        m.fill(x0, 0, x1, 18, 'h')
        px = x0 - 1 if n else 78
        m.struct('post', '' if n not in (0, 19) else 'Berth 19 (Rust Berths)' if n else 'Unlit berth', px, 19, 1, 1, 8, v=n,
                 info='' if n not in (0, 19) else "Empty, rusted, and right next door to the Orks. 50 Thrones a day. This is the one Oskar tried to give you." if n
                 else "The lamp is out and the number has been filed off. It isn't on Oskar's list of berths.")
    m.struct('ship', "The Reckoner's Due", 5, 1, 7, 17, 14, '', None, "Your ship, in Berth 1. One engine dead, a hole in her left side, still leaking plasma. She needs a new drive.", b='s')
    m.struct('tug', "Ironjaw's tug", 17, 11, 4, 6, 12, '', None, "Berth 2. Old Biddy: stubby, brass, one big clamp arm. She hauls whatever the dockmaster says she hauls.", b='s')
    m.struct('barge', 'The Loaf of Terra', 25, 2, 8, 16, 12, '', None, "Berth 3. A grain barge. Somebody has welded half a Navy cruiser's broken spine across her, and nobody has asked her crew if they mind.", b='s')
    m.struct('launch', "House Strand's launch", 37, 7, 5, 10, 11, '', None, "Berth 4. Cream paint, gold trim, polished daily. A deckhand is paid to stop people breathing on it.", b='s')
    m.struct('pilgrim', 'Our Lady of the Long Queue', 46, 2, 8, 16, 14, '', None, "Berth 5. A cathedral with engines. Nine hundred pilgrims aboard, all waiting for one form to be stamped. It has been four years.", b='s')
    m.struct('hulk', 'The Ork hulk', 67, 3, 9, 15, 14, '', None, "Berth 20. Several other people's ships, hammered into one and painted red. There is singing. It's about teeth.", b='s')
    m.struct('office', 'Oskar Vay, dock control', 15, 21, 4, 2, 11, '', None, "The berth-master's office. Berths 1 to 5 and the Rust Berths are on this quay; 6 to 18 are stacked on the gantries overhead.")
    for x in (30, 48):
        m.struct('gantry', '', x, 20, 4, 2, 16)
    for (x, y) in ((26, 22), (39, 21), (55, 22), (59, 21), (68, 21), (74, 22)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.pts('d', (58, 19), (62, 23), (63, 23), (66, 19), (71, 20), (77, 21))  # rust and scrap at the far end
    m.pts('+', (40, Q + 1), (41, Q + 1), (66, Q + 1), (67, Q + 1))  # ways down into the Bazaar and the Ork quarter
    for r in m.rooms:
        r['sky'] = True  # hub map: no ceilings over the buildings
    return m


# ---------------------------------------------------------------- BARS
@reg
def grox():
    m = M('grox', 'The Gilded Grox (tavern)', 34, 24,
          "Ma Ketta's tavern, a former officers' wardroom. Common room, bar, kitchen, the private back room (Vell sit-down) and the stairs to the rooms. Street outside.")
    m.fill(1, 1, 30, 4); m.room('The Spine (street)', 1, 1, 30, 4)
    m.pts('c', (5, 2), (6, 2), (24, 3), (25, 3))  # carts
    m.wallbox(1, 5, 30, 22)
    m.fill(2, 6, 19, 21); m.room('Common room', 2, 6, 19, 21)
    m.put(9, 5, '+'); m.put(10, 5, '+')
    # tables (cover) and booths
    for (x, y) in ((4, 8), (9, 9), (14, 8), (4, 13), (9, 14), (14, 13), (5, 18)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.hline(2, 4, 21, 'c')  # booth
    # the bar
    m.vline(17, 8, 17, 'c'); m.hline(17, 19, 18, 'c')
    m.room('Behind the bar', 18, 7, 19, 17)
    # kitchen
    m.vline(20, 6, 21, '#'); m.put(20, 12, '+')
    m.wallbox(20, 5, 30, 13); m.put(20, 12, '+')
    m.fill(21, 6, 29, 12); m.room('Kitchen', 21, 6, 29, 12)
    m.fill(27, 7, 29, 8, 'h')  # stove
    m.hline(22, 25, 10, 'c')
    m.put(30, 9, '+')  # back alley door
    # back room
    m.fill(21, 14, 29, 21); m.room('Back room (private)', 21, 14, 29, 21, on=False)
    m.hline(21, 29, 13, '#'); m.put(20, 17, '+')
    m.fill(23, 16, 27, 18, 'c')  # long table
    m.put(29, 21, '+')  # bolt-hole
    # stairs to rooms (difficult)
    m.fill(2, 6, 3, 7, 'd')
    # alley outside
    m.fill(31, 6, 32, 22); m.room('Back alley', 31, 6, 32, 22)
    m.wallbox(20, 5, 30, 22); m.put(20, 12, '+'); m.put(20, 17, '+'); m.put(30, 9, '+'); m.put(29, 21, '.'); m.put(30, 21, '+')
    m.put(9, 5, '+'); m.put(10, 5, '+')
    m.start = (10, 3); m.foe = (25, 17)
    return m


@reg
def pit():
    m = M('pit', 'The Pit (Ork bar and fight ring)', 70, 26,
          "Kaptin Gitgrabba's Ork bar. Sunken ring in the middle (difficult to climb out of), crowd benches, the bar made from a gutted engine, and Gitgrabba's loft. The back door leads out to the yard behind the Pit and Da Rusty Fangz' bunk-hull, where the banner hangs over Gorbad's bunk (yard, hold and bunk start hidden).")
    m.wallbox(0, 0, 33, 25)
    m.fill(1, 1, 32, 24); m.room('The Pit (bar floor)', 1, 1, 32, 24)
    # ring: low wall with gaps, inner floor
    m.wallbox(10, 7, 23, 17)
    m.put(16, 7, '+'); m.put(10, 12, '+'); m.put(23, 12, '+'); m.put(17, 17, '+')
    m.fill(11, 8, 22, 16, '.'); m.room('The ring', 11, 8, 22, 16)
    m.pts('h', (13, 10), (14, 10), (19, 14))  # blood and promethium slick
    m.pts('d', (16, 12), (17, 12), (12, 15), (21, 9))  # teef and junk
    # crowd benches
    for y in (5, 19):
        m.hline(8, 14, y, 'c'); m.hline(19, 25, y, 'c')
    m.vline(7, 9, 15, 'c'); m.vline(26, 9, 15, 'c')
    # engine bar
    m.fill(2, 2, 2, 10, 'c'); m.hline(2, 5, 10, 'c')
    m.fill(1, 1, 1, 9, '#')
    # Gitgrabba's loft (difficult stairs)
    m.wallbox(26, 0, 33, 6); m.fill(27, 1, 32, 5)
    m.put(29, 6, '+'); m.room("Gitgrabba's loft", 27, 1, 32, 5, on=False)
    m.fill(30, 2, 31, 3, 'c')
    m.fill(27, 7, 28, 8, 'd')
    # squig pen
    m.wallbox(1, 18, 6, 24); m.fill(2, 19, 5, 23, 'd'); m.put(6, 21, '+')
    m.room('Squig pen', 2, 19, 5, 23)
    # --- out the back door: Da Rusty Fangz' yard and their bunk-hull (added 2026-12-23; the bar above is unchanged)
    m.put(33, 21, '+')
    m.fill(34, 1, 47, 24); m.room("Behind the Pit (Fangz' yard)", 34, 1, 47, 24, on=False, sky=True)
    for (x, y) in ((36, 4), (41, 2), (37, 17), (40, 10), (36, 23)):
        m.fill(x, y, x + 1, y, 'c')  # scrap heaps
    m.pts('h', (38, 8), (39, 20))  # burning fuel drums
    m.hline(41, 47, 15, 'r'); m.vline(41, 16, 20, 'r'); m.hline(41, 47, 20, 'r')  # squig pen fence
    m.fill(42, 16, 47, 19, 'd'); m.put(41, 18, '+')
    m.fill(45, 11, 47, 13, 'd')  # cargo ramp (steep, greasy)
    m.wallbox(48, 2, 68, 23)
    m.vline(48, 11, 13, '.')  # ramp mouth
    # the hold: bunks, a dice table, loose junk
    m.fill(49, 6, 60, 22); m.room("Bunk-hull: the hold", 48, 3, 60, 22, on=False)
    for y in (8, 17, 21):
        for x in (50, 54, 58):
            m.fill(x, y, x + 1, y, 'c')
    m.fill(54, 11, 55, 11, 'c')  # dice table
    m.pts('d', (52, 14), (57, 10), (57, 19), (51, 19))
    # Gorbad's bunk, behind a scrap bulkhead
    m.vline(61, 3, 22, '#'); m.put(61, 13, '+')
    m.fill(62, 6, 67, 22); m.room("Gorbad's bunk (the banner)", 62, 3, 67, 22, on=False)
    m.fill(63, 7, 64, 8, 'c')  # his bunk
    m.pts('d', (64, 19), (65, 19), (65, 20), (66, 20)); m.put(66, 21, 'c')  # loot pile
    # pipe gantry 10 ft up along the north wall, from the roof breach right over Gorbad's bunk
    m.fill(49, 3, 67, 4); m.lift(49, 3, 67, 4, 10); m.at('+', 10, (61, 3), (61, 4))
    for x in range(49, 68): m.at('r', 10, (x, 5))
    m.put(61, 5, '#'); m.e[5][61] = 0
    m.at('l', 5, (50, 5), (67, 5))
    m.at('s', 5, (47, 4)); m.at('.', 10, (48, 4))  # scrap pile up to the breach
    m.struct('banner', 'The banner', 65, 6, 1, 1, 14, info="A ten-foot pole with a squig skull on top. Red paint, crossed teeth, a lot of holes. A sign reads: BANNER VIEWIN 5 TEEF. NO REFUNDZ.", solid=False, take='std:stolenwaaaghbanner')
    m.start = (16, 23); m.foe = (16, 12)
    return m


@reg
def den():
    m = M('den', 'Spine dive and gambling den', 28, 20,
          'Any cheap Spine drinking hole: dice pit, card tables, a cage bookie and a back exit into the alley. Use it for the thugs.')
    m.fill(1, 1, 26, 3); m.room('The Spine (street)', 1, 1, 26, 3)
    m.wallbox(1, 4, 26, 18)
    m.fill(2, 5, 25, 17); m.room('Den floor', 2, 5, 25, 17)
    m.put(6, 4, '+'); m.put(7, 4, '+')
    m.hline(2, 8, 9, 'c')  # bar
    for (x, y) in ((11, 7), (15, 7), (11, 12), (15, 12)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.fill(19, 6, 23, 9, 'd')  # sunken dice pit
    # bookie cage
    m.wallbox(19, 12, 25, 18); m.fill(20, 13, 24, 17); m.put(19, 15, '+')
    m.room("Bookie's cage", 20, 13, 24, 17, on=False)
    m.fill(22, 15, 23, 16, 'c')
    m.put(2, 18, '+'); m.fill(1, 19, 10, 19)  # back exit
    m.vline(2, 14, 17, 'c')
    m.start = (6, 2); m.foe = (20, 8)
    return m


# ---------------------------------------------------------------- SHOPS
@reg
def brass():
    m = M('brass', "Brass Uncle's Arms", 26, 20,
          'A gunsmith stall built into an old gun turret in the Bazaar. Racks are full cover, the counter is half cover, the back room holds the rare stock and the powder store.')
    m.fill(1, 1, 24, 5); m.room('Bazaar aisle', 1, 1, 24, 5)
    for x in (3, 9, 17):
        m.hline(x, x + 3, 3, 'c')
    m.wallbox(1, 6, 24, 18)
    # turret: round-ish shop
    m.fill(2, 7, 16, 17); m.room('Turret shop floor', 2, 7, 16, 17)
    m.put(8, 6, '+'); m.put(9, 6, '+')
    m.vline(2, 8, 16, '#'); m.vline(16, 8, 10, '#')  # wall racks
    m.hline(4, 6, 10, '#'); m.hline(10, 12, 10, '#')  # display racks
    m.hline(4, 13, 14, 'c')  # counter
    m.put(17, 12, '+')
    m.vline(17, 7, 17, '#'); m.put(17, 12, '+')
    m.fill(18, 7, 23, 17); m.room('Back room', 18, 7, 23, 17, on=False)
    m.fill(21, 15, 23, 17, 'h')  # powder and promethium store
    m.pts('c', (19, 9), (22, 9), (19, 12))
    m.start = (8, 3); m.foe = (8, 16)
    return m


@reg
def hacksaw():
    m = M('hacksaw', 'The Hacksaw Saint (forge)', 28, 20,
          "Sister Gristle's forge in an old ship's furnace on the Spine. The furnace mouth and slag channel burn (hazard). Anvils and armour stands are cover.")
    m.fill(1, 1, 26, 4); m.room('The Spine (street)', 1, 1, 26, 4)
    m.pts('c', (4, 2), (20, 3))
    m.wallbox(1, 5, 26, 18)
    m.fill(2, 6, 25, 17); m.room('Forge floor', 2, 6, 25, 17)
    m.put(12, 5, '+'); m.put(13, 5, '+')
    m.fill(10, 14, 16, 17, 'h')  # furnace mouth
    m.fill(12, 13, 14, 13, 'h')
    m.hline(2, 9, 12, 'h')  # slag channel
    m.pts('c', (6, 8), (7, 8), (18, 9), (19, 9), (8, 15))  # anvils
    m.vline(25, 7, 12, 'c')  # armour stands
    m.vline(2, 6, 10, 'c')  # weapon hooks
    m.wallbox(19, 12, 26, 18); m.fill(20, 13, 25, 17); m.put(19, 15, '+')
    m.room('Back room (good steel)', 20, 13, 25, 17, on=False)
    m.pts('c', (22, 14), (24, 16))
    m.start = (12, 2); m.foe = (20, 8)
    return m


@reg
def shrine():
    m = M('shrine', 'Shrine of the Last Light & Saints and Sundries', 30, 24,
          "Mother Sabine's shrine. Pews are cover, candles are a fire hazard near the altar. Saints & Sundries is the side chapel; Bram's crate is under its altar. A hidden stair leads down toward the Choir.")
    m.fill(1, 1, 28, 3); m.room('Shrine steps', 1, 1, 28, 3)
    m.wallbox(1, 4, 28, 22)
    m.fill(2, 5, 19, 21); m.room('Nave', 2, 5, 19, 21)
    m.put(10, 4, '+'); m.put(11, 4, '+')
    for y in (8, 10, 12, 14, 16):
        m.hline(3, 8, y, 'c'); m.hline(13, 18, y, 'c')
    m.fill(8, 19, 13, 20, 'c')  # altar
    m.pts('h', (7, 20), (14, 20), (7, 19), (14, 19))  # candle banks
    m.vline(20, 5, 21, '#'); m.put(20, 9, '+'); m.put(20, 18, '+')
    m.fill(21, 5, 27, 12); m.room('Saints & Sundries (side chapel)', 21, 5, 27, 12)
    m.hline(21, 27, 13, '#')
    m.vline(27, 6, 11, 'c'); m.fill(22, 11, 24, 11, 'c')  # shelves and altar
    m.fill(21, 14, 27, 21); m.room("Sabine's vestry", 21, 14, 27, 21, on=False)
    m.put(25, 20, 'd'); m.put(26, 20, 'd')  # hidden stair down
    m.pts('c', (23, 16), (24, 16))
    m.exit('Hidden stair to the Hush', 28, 16, 1, 1, 'w', 'hush', at=(19, 24), gm=True, door=False)
    m.start = (10, 2); m.foe = (10, 18)
    return m


@reg
def junk():
    m = M('junk', 'The Junk Tithe (scrapyard)', 34, 26,
          "Granny Ferris's scrap heap the size of a cathedral, in the Claw. Junk piles are difficult, scrap walls are cover, the crusher is a hazard. Two combat servitors.")
    m.wallbox(0, 0, 33, 25)
    m.fill(1, 1, 32, 24); m.room('Scrapyard', 1, 1, 32, 24)
    m.put(0, 12, '+'); m.put(0, 13, '+')
    piles = ((3, 3, 7, 6), (12, 2, 17, 5), (24, 3, 29, 7), (4, 17, 9, 21), (20, 18, 26, 22), (13, 10, 16, 13))
    for (a, b, c, d) in piles:
        m.fill(a, b, c, d, 'd')
    for (x, y, l) in ((10, 8, 4), (20, 9, 5), (8, 14, 3), (22, 14, 4)):
        m.hline(x, x + l, y, 'c')
    m.fill(28, 11, 31, 15, 'h'); m.room('Crusher', 28, 11, 31, 15)
    m.fill(18, 2, 20, 3, '#')  # crane leg
    m.fill(11, 20, 12, 23, '#')
    m.wallbox(26, 18, 33, 25); m.fill(27, 19, 32, 24); m.put(28, 18, '+')
    m.room("Granny's den (back room)", 27, 19, 32, 24, on=False)
    m.pts('c', (29, 21), (31, 23))
    m.start = (2, 12); m.foe = (24, 12)
    return m


@reg
def ghhul():
    m = M('ghhul', "Gaunt-Ghhul's Memory Stall", 24, 18,
          'A maze of shelves full of glowing memory jars. Shelves block sight. Smashed jars (hazard) release memories: Wis save DC 12 or stunned for a turn.')
    m.fill(1, 1, 22, 4); m.room('Bazaar aisle', 1, 1, 22, 4)
    m.hline(5, 8, 2, 'c'); m.hline(15, 18, 3, 'c')
    m.wallbox(1, 5, 22, 16); m.fill(2, 6, 21, 15); m.room('Stall of jars', 2, 6, 15, 15)
    m.put(4, 5, '+')
    for x in (4, 8, 12):
        m.vline(x, 7, 12, '#')
    m.put(4, 10, '.'); m.put(12, 8, '.')
    m.pts('h', (6, 8), (10, 13), (14, 7))
    m.vline(16, 6, 15, '#'); m.put(16, 13, '+')
    m.fill(17, 6, 21, 15); m.room("Ghhul's nest", 17, 6, 21, 15, on=False)
    m.fill(18, 8, 20, 9, 'c')
    m.put(21, 15, '+')  # bolt-hole
    m.fill(22, 15, 22, 16)
    m.put(22, 16, '.')
    m.start = (4, 2); m.foe = (19, 12)
    return m


@reg
def wazbolt():
    m = M('wazbolt', "Wazbolt's Kustom Shop", 26, 20,
          'A shack welded out of a crashed Ork fighter, next to the Pit. Wing and fuselage are cover, the leaking engine is a hazard, scrap everywhere.')
    m.fill(1, 1, 24, 18); m.room("Wazbolt's yard", 1, 1, 24, 18)
    # fuselage
    m.wallbox(5, 6, 20, 12); m.fill(6, 7, 19, 11); m.room('Fuselage workshop', 6, 7, 19, 11)
    m.put(5, 9, '+'); m.put(12, 12, '+')
    m.hline(7, 18, 9, '.'); m.pts('c', (8, 8), (14, 10), (17, 8))
    m.fill(20, 8, 23, 10, 'h')  # leaking engine
    m.put(20, 9, '+')
    # wings
    m.hline(9, 14, 3, 'c'); m.hline(9, 14, 15, 'c')
    m.vline(11, 4, 5, 'c'); m.vline(11, 13, 14, 'c')
    for (a, b) in ((2, 2), (2, 15), (21, 2), (21, 15)):
        m.fill(a, b, a + 1, b + 1, 'd')
    m.wallbox(15, 13, 21, 18); m.fill(16, 14, 20, 17); m.put(15, 16, '+')
    m.room("Wazbolt's stash (back room)", 16, 14, 20, 17, on=False)
    m.start = (2, 9); m.foe = (12, 9)
    return m


@reg
def claw():
    m = M('claw', "The Claw docks & Ironjaw's office", 34, 24,
          "Berth 1 with the Reckoner's Due in it, Berth 2 with Ironjaw's tug, cargo stacks and cranes. The berth edges are an open drop (hazard). Ironjaw's office is a crane cab reached by a ladder (difficult). Good for press-gangs or Ironjaw's salvage job.")
    m.fill(1, 1, 32, 22); m.room('Dockside', 1, 8, 32, 22); m.room('Gantry', 13, 1, 19, 7)
    m.open_drops = True
    m.fill(0, 0, 12, 7, 'h'); m.room('Berth 1 (open drop)', 0, 0, 12, 7, drop=True); m.room('Berth 2 (open drop)', 20, 0, 33, 7, drop=True)
    m.hline(1, 12, 8, '.')
    m.fill(20, 0, 33, 6, 'h')
    m.struct('ship', "The Reckoner's Due", 1, 2, 12, 5, 10, '', None, "Your ship, in Berth 1. One engine dead, a hole in her left side, still leaking plasma. She needs a new drive.", b='w')
    m.struct('tug', '', 23, 2, 6, 4, 10, b='e')  # Old Biddy; the exit below is her sign
    for (x, y) in ((4, 11), (9, 11), (4, 16), (9, 16), (16, 9), (16, 14), (22, 11), (27, 11)):
        m.fill(x, y, x + 2, y + 2, 'c')
    m.fill(14, 18, 15, 22, 'd')  # chains
    m.fill(25, 16, 26, 18, '#')  # crane leg
    m.wallbox(26, 17, 33, 23); m.fill(27, 18, 32, 22); m.put(28, 17, '+')
    m.room("Ironjaw's crane cab", 27, 18, 32, 22, on=False)
    m.pts('d', (28, 16), (28, 15))  # ladder
    m.pts('c', (30, 20), (31, 20))
    m.exit("Ironjaw's tug", 26, 6, 2, 1, 's', 'lament', at=(4, 11), info="The dockmaster's tug, engine running. It goes out to the wreck.", door=False)
    m.start = (2, 19); m.foe = (24, 9)
    return m


@reg
def ledger():
    m = M('ledger', 'The Ledger House', 30, 22,
          "Auditor Venn's counting house: silent, white, the only clean deck on the station. Desks are cover, the vault door is the only way to the vault, and the guards are armed.")
    m.fill(1, 1, 28, 3); m.room('Ledger steps', 1, 1, 28, 3)
    m.wallbox(1, 4, 28, 20)
    m.fill(2, 5, 27, 12); m.room('Counting hall', 2, 5, 27, 12)
    m.put(14, 4, '+'); m.put(15, 4, '+')
    for x in (4, 9, 19, 24):
        m.fill(x, 7, x + 1, 7, 'c'); m.fill(x, 10, x + 1, 10, 'c')
    m.hline(12, 17, 11, 'c')  # Venn's high desk
    m.hline(2, 27, 13, '#'); m.put(6, 13, '+'); m.put(22, 13, '+')
    m.fill(2, 14, 13, 19); m.room("Venn's office", 2, 14, 13, 19)
    m.vline(14, 14, 19, '#')
    m.fill(4, 16, 7, 16, 'c')
    m.fill(15, 14, 27, 19); m.room('Vault', 15, 14, 27, 19, on=False)
    m.fill(17, 16, 25, 17, 'c')
    m.put(14, 16, '#')
    m.start = (14, 2); m.foe = (14, 9)
    return m


@reg
def hush():
    m = M('hush', 'The Hush (dark lower decks)', 34, 26,
          'Lower decks where the lights died. Damp, dark, humming. Flooded sumps (hazard), collapsed decking (difficult). The old pump chamber is where the Choir used to meet; past it, the Claw Wardens have the singing room surrounded. GM only: a coolant pipe in the south-west corner comes up inside the bunk room there.')
    m.fill(1, 1, 32, 3); m.room('Service ramp', 1, 1, 32, 3)
    m.wallbox(0, 4, 33, 25)
    m.fill(1, 5, 20, 24); m.room('Corridors', 1, 5, 20, 24)
    m.put(5, 4, '+'); m.put(6, 4, '+')
    # maze-ish walls
    for (x0, y0, x1, y1) in ((4, 7, 4, 13), (8, 5, 8, 10), (12, 8, 17, 8), (8, 14, 15, 14), (17, 11, 17, 20), (4, 17, 12, 17), (11, 19, 11, 24)):
        m.fill(x0, y0, x1, y1, '#')
    m.fill(2, 20, 6, 23, 'h')  # flooded sump
    for (x, y) in ((6, 6), (10, 11), (14, 16), (3, 15), (14, 22), (19, 6)):
        m.fill(x, y, x + 1, y, 'd')
    m.vline(21, 5, 24, '#'); m.put(21, 12, '+'); m.put(21, 21, '+')
    m.fill(22, 5, 32, 24); m.room('Pump chamber (Choir cell)', 22, 5, 32, 24, on=False)
    m.fill(25, 9, 29, 13, 'c')  # pump housings
    m.fill(24, 18, 30, 20, 'h')  # sump
    m.pts('c', (23, 16), (31, 16), (27, 23))
    m.exit('Down to the singing room', 33, 14, 1, 1, 'w', 'singing', at=(1, 2), info='Two kinds of music are coming up from down here, and they are fighting.')
    m.exit('Coolant pipe to the bunk room', 0, 24, 1, 1, 'e', 'singing', at=(2, 28), gm=True, door=False)
    m.exit('Hidden stair to the shrine', 19, 25, 1, 1, 'n', 'shrine', at=(27, 16), gm=True, door=False)
    m.start = (5, 2); m.foe = (27, 15)
    return m


# ---------------------------------------------------------------- APPROACH (Session 3)
@reg
def picket():
    m = M('picket', "Picket ambush: boarding the Reckoner's Due", 43, 22,
          "The party's corvette at the Footfall picket, with an enemy craft clamped alongside. Boarders come in through the airlock (gangway or Ork ram) and the cargo-hold boarding tube. The enemy deck starts hidden. Plasma leak in the engine room (hazard); Dask's chair is in the cargo hold.")
    m.box(1, 7, 7, 14); m.room('Bridge', 2, 8, 6, 13)
    m.box(7, 9, 28, 12); m.room('Main corridor', 8, 10, 27, 11)
    m.box(8, 2, 17, 9); m.room('Crew quarters', 9, 3, 16, 8)
    m.box(17, 2, 24, 9); m.room('Galley & armoury', 18, 3, 23, 8)
    m.box(24, 2, 28, 9); m.room('Airlock', 25, 3, 27, 8)
    m.box(8, 12, 18, 20); m.room('Engine room', 9, 13, 17, 19)
    m.box(18, 12, 28, 20); m.room('Cargo hold', 19, 13, 27, 19)
    m.pts('+', (7, 10), (7, 11), (12, 9), (20, 9), (26, 9), (13, 12), (23, 12), (28, 5))
    m.pts('c', (3, 9), (3, 12), (5, 9), (5, 12))  # bridge consoles
    m.pts('c', (10, 4), (10, 7), (14, 4), (14, 7))  # bunks
    m.fill(19, 4, 20, 5, 'c'); m.pts('c', (22, 7), (23, 7))  # galley table, gun rack
    m.fill(13, 15, 15, 17, '#')  # drive housing
    m.fill(10, 14, 11, 15, 'h'); m.pts('h', (16, 18), (17, 18))  # plasma leaks (Dask's cut lines)
    m.pts('d', (9, 18), (10, 18), (11, 18))  # loose cables
    m.fill(20, 14, 21, 15, 'c'); m.fill(25, 14, 26, 15, 'c'); m.fill(20, 18, 21, 19, 'c')  # cargo crates
    m.pts('c', (23, 16))  # Dask's chair
    m.put(28, 16, '.')  # hull cut by the boarding tube
    m.fill(29, 16, 31, 16, 'd'); m.room('Boarding tube', 29, 16, 31, 16)
    m.fill(29, 5, 31, 5, '.'); m.room('Gangway / ram', 29, 5, 31, 5)
    m.box(32, 2, 41, 20); m.room('Enemy deck', 33, 3, 40, 19, on=False)
    m.pts('.', (32, 5), (32, 16))
    for (x, y) in ((34, 7), (38, 7), (34, 12), (38, 12), (36, 17)):
        m.fill(x, y, x + 1, y + 1, 'c')
    m.fill(37, 3, 40, 4, '#')  # enemy cockpit bulkhead
    m.start = (4, 10); m.foe = (36, 10)
    return m


# ---------------------------------------------------------------- QUEST FIGHTS (Session 4 prep)
@reg
def lament():
    m = M('lament', "The Saint Ossian's Lament (derelict yacht)", 46, 24,
          "Ironjaw's salvage job: the Vey family's art-deco \"free vessel\", dead in the dark. Nix's Rustcrow barge is clamped on by a boarding tube. The Founder's Promenade (toppled brass statues of Patriarch Vey; masked gala guests lying very still), the mirror salon and tonic bar, the astropath's comms nook, the cargo hold (two live Rustcrows, barricaded), the engine room with the drive core (a Void-Warden and its Vial-Cherub work here), and the Founder's sanctum under the black dome, where Castor Vey holds court. Only the barge and the boarding tube start open: reveal the yacht room by room, and whatever is patrolling in the dark keeps moving until you do.")
    # Nix's barge (west)
    m.box(1, 5, 9, 18); m.room("Nix's barge (Rustcrows)", 2, 6, 8, 17)
    m.fill(3, 7, 4, 8, 'c'); m.fill(6, 14, 7, 15, 'c'); m.pts('c', (3, 12), (7, 9))  # salvage crates
    m.fill(2, 16, 3, 17, '#')  # barge cockpit bulkhead
    m.struct('pod', "Nix's tour pod", 2, 16, 2, 2, 9, '', None, "A brass ball with portholes. WRECK TOURS: Nix's Haunted Experience.")
    m.pts('.', (9, 11), (9, 12))
    m.fill(10, 11, 13, 12, 'd'); m.room('Boarding tube', 10, 11, 13, 12)
    # the yacht
    m.box(14, 9, 44, 14); m.room("Founder's Promenade", 15, 10, 43, 13, on=False)
    m.pts('+', (14, 11), (14, 12))  # yacht airlock
    for x, y in ((18, 10), (24, 13), (31, 10), (37, 13)):  # toppled brass statues of the Founder
        m.put(x, y, 'c'); m.struct('fallen', '', x, y, 1, 1, 2, solid=False)
    m.struct('motto', '', 22, 9, 7, 1, 10)  # the Founder's motto, on the promenade's north wall
    m.struct('spiral', 'The Spiral', 42, 10, 2, 2, 10, 's', 'lpromenade', 'A grand brass stair up to the galleries.')
    m.pts('d', (27, 11), (28, 11))  # open duct grille
    m.box(14, 1, 26, 9); m.room('Mirror salon (tonic bar)', 15, 2, 25, 8, on=False)
    m.struct('bar', 'Tonic bar and the galleries', 17, 2, 7, 1, 9, 's', 'lpromenade', 'A long mirror, a brass counter, and a great many bottles.')  # the long mirror wall
    m.pts('c', (19, 4), (21, 4), (16, 7), (24, 7))  # couches; the two dead Rustcrows face the mirror
    m.struct('clarity', 'The Clarity Bar', 16, 7, 1, 1, 8, info="A tonic machine with the Founder's smiling face on it. It takes Thrones.", solid=False)
    m.box(26, 1, 33, 9); m.room('Comms nook (astropath)', 27, 2, 32, 8, on=False)
    m.fill(29, 3, 30, 4, 'c')  # astropath's cradle and signals log
    m.struct('cradle', "Astropath's cradle", 29, 3, 2, 2, 8, info='The seat where the ship listened to the void.', solid=False)
    m.box(33, 1, 44, 9); m.room("Founder's sanctum (Navigator's chamber)", 34, 2, 43, 8, on=False)
    m.fill(35, 2, 42, 2, 'h')  # cracked tonic vats along the black glass dome
    m.pts('h', (34, 3), (43, 3))
    m.fill(38, 5, 39, 5, 'c')  # Ilsabet's throne
    m.struct('throne', "The Navigator's throne", 38, 5, 2, 1, 8, 's', 'lsanctum', 'An empty throne under a black glass dome.', solid=False)
    m.box(14, 14, 28, 22); m.room('Cargo hold', 15, 15, 27, 21, on=False)
    m.hline(18, 24, 17, 'c'); m.pts('c', (18, 18), (24, 18))  # the Rustcrows' barricade
    m.fill(16, 20, 17, 21, 'c'); m.fill(25, 20, 26, 21, 'c')
    m.box(28, 14, 44, 22); m.room('Engine room', 29, 15, 43, 21, on=False)
    m.struct('core', 'The drive core', 33, 17, 5, 3, 9, 's', 'lengine', 'The warp drive, still warm.')  # the prize
    m.pts('h', (32, 16), (38, 20), (42, 16))  # plasma vents
    m.pts('d', (30, 20), (31, 20), (40, 18), (41, 18))  # cables
    m.pts('+', (20, 9), (30, 9), (38, 9), (21, 14), (36, 14))
    m.exit("Founder's Promenade", 14, 11, 1, 2, 'w', 'lpromenade', info='Big-band music, and frost on the door.')
    m.exit('Tug back to the Claw', 1, 11, 1, 2, 'e', 'claw', at=(26, 7), info='The way home.')
    m.start = (4, 11); m.foe = (38, 6)
    return m


@reg
def lpromenade():
    m = M('lpromenade', "Lament: the Founder's Promenade and tonic bar", 44, 30,
          "Session 5 fight map. The yacht's two-storey art-deco atrium: the Promenade floor (deck chairs, toppled brass statues of the Founder, a dry champagne fountain) between two galleries 20 ft up behind brass railings. "
          "The Spiral, a grand spiral stair, climbs from the observation lounge to the north gallery; the grand stair at the west end climbs to the south gallery. The tonic bar sits on a 10 ft mezzanine behind armourglass (see in, can't shoot in) with a short stair down and a service ladder up to the gallery. "
          "The party comes in through the lounge airlock in the east. A Void-Warden and its Vial-Cherub work in the service hatch (starts hidden).")
    # atrium floor + east lounge (ground)
    m.fill(10, 6, 34, 23); m.room("Founder's Promenade", 10, 6, 34, 23)
    m.fill(35, 6, 42, 23); m.room('Observation lounge', 35, 6, 42, 23)
    # galleries, 20 ft up, railings overlooking the Promenade
    m.fill(10, 1, 34, 4); m.lift(10, 1, 34, 4, 20); m.room('North gallery (20 ft)', 10, 1, 34, 4)
    for x in range(10, 35): m.at('r', 20, (x, 5))
    m.fill(10, 25, 34, 28); m.lift(10, 25, 34, 28, 20); m.room('South gallery (20 ft)', 10, 25, 34, 28)
    for x in range(12, 35): m.at('r', 20, (x, 24))
    m.pts('c', (14, 26), (20, 27), (26, 26), (31, 27), (15, 2), (24, 3), (30, 2))  # gallery settees
    # grand stair (west end, ground -> south gallery)
    m.at('s', 5, (10, 23), (11, 23)); m.at('s', 10, (10, 24), (11, 24))
    # The Spiral (east end, lounge -> north gallery): a ring round a brass column, climbing 5 ft every two steps
    m.wallbox(35, 0, 40, 6)
    m.fill(36, 2, 38, 4, '#')  # the column
    ring = [((37, 5), 0), ((38, 5), 0), ((39, 5), 5), ((39, 4), 5), ((39, 3), 10), ((39, 2), 10), ((39, 1), 15), ((38, 1), 15), ((37, 1), 15), ((36, 1), 20), ((35, 1), 20), ((35, 2), 20)]
    for (x, y), ft in ring: m.at('s', ft, (x, y))
    m.pts('#', (35, 3), (35, 4), (35, 5), (36, 5))
    m.put(37, 6, '.'); m.room('The Spiral', 35, 1, 39, 5)
    # tonic bar on a 10 ft mezzanine (west), behind armourglass
    m.fill(1, 6, 8, 23); m.lift(1, 6, 8, 23, 10); m.room('Tonic bar (mirror salon, 10 ft)', 1, 6, 8, 23)
    m.hline(1, 7, 6, '#'); m.struct('bar', '', 1, 6, 7, 1, 9)  # the long mirror
    for x in range(2, 8): m.at('q', 10, (x, 7))  # back bar: tonic shelves
    for x in range(3, 7): m.at('q', 10, (x, 10))  # the counter
    for xy in ((3, 14), (6, 14), (3, 18), (6, 18), (2, 21), (5, 21)): m.at('c', 10, xy)  # tables
    m.vline(9, 6, 23, '#')
    for y in range(7, 13): m.at('g', 10, (9, y))  # display window onto the Promenade
    m.at('s', 5, (9, 14), (9, 15))  # short stair down to the Promenade
    for y in range(16, 23): m.at('r', 10, (9, y))  # balustrade over the Promenade
    m.at('l', 10, (8, 6)); m.at('l', 15, (8, 5), (9, 5)); m.at('.', 20, (10, 5))  # service ladder up to the north gallery
    # Promenade dressing: deck chairs with masked guests, toppled statues (high cover), the dry fountain
    m.pts('c', (13, 9), (14, 9), (13, 13), (14, 13), (13, 17), (14, 17), (13, 20), (30, 9), (31, 9), (30, 13), (31, 13), (30, 17), (31, 17), (30, 20))
    m.pts('q', (18, 10), (18, 19), (26, 10), (26, 19))
    m.fill(21, 13, 24, 16, 'd'); m.fill(22, 14, 23, 15, 'q'); m.struct('fountain', '', 22, 14, 2, 2, 9, solid=False)
    for x, y in ((18, 10), (18, 19), (26, 10), (26, 19)):
        m.struct('fallen', '', x, y, 1, 1, 3, solid=False)
    m.pts('c', (37, 9), (40, 9), (37, 18), (40, 18))  # lounge couches
    # east hull: big armourglass windows on the void, the airlock between them
    for y in range(8, 21): m.put(43, y, 'g')
    m.pts('+', (43, 13), (43, 14))
    # service hatch (Warden and cherub)
    m.box(35, 24, 43, 29); m.room('Service hatch', 36, 25, 42, 28, on=False)
    m.pts('+', (39, 24), (40, 24))
    m.pts('d', (37, 27), (41, 26))
    m.exit("Founder's sanctum", 22, 0, 2, 1, 's', 'lsanctum', info='Tall brass doors, and warm light under them.')
    m.exit('Engine room', 39, 29, 1, 1, 'n', 'lengine', info='A service passage. The deck hums underfoot.')
    m.exit('Boarding tube', 43, 13, 1, 2, 'w', 'lament', at=(12, 11), info='Back out the way you came aboard.')
    m.start = (41, 13); m.foe = (5, 15)
    return m


@reg
def lsanctum():
    m = M('lsanctum', "Lament: the Founder's sanctum (boss)", 36, 28,
          "Session 5 boss map: Castor Vey's sanctum under the black glass dome (armourglass: the warp is right there). The Founder holds court from his balcony 20 ft up behind a brass railing, with curved stairs down both sides. "
          "Tonic vats fill the west and east walls (hazard), with grated catwalks 10 ft above them (you can shoot under a catwalk), ladders at both ends. Gala tables (low cover), brass pillars (high cover) and Ilsabet's empty Navigator throne in the middle. The party comes in by the south doors.")
    m.fill(1, 1, 34, 26); m.room("Founder's sanctum", 1, 8, 34, 26)
    for x in range(4, 32): m.put(x, 0, 'g')  # the dome
    # Founder's balcony
    m.lift(11, 1, 24, 6, 20); m.room("Founder's balcony (20 ft)", 11, 1, 24, 6)
    m.fill(1, 1, 10, 7, '#'); m.fill(25, 1, 34, 7, '#')
    for x in range(13, 23): m.at('r', 20, (x, 7))
    m.fill(16, 2, 19, 2, 'q')  # the Founder's desk
    m.pts('c', (13, 3), (22, 3))  # tonic decanters on plinths
    for (x0) in (11, 23):  # curved stairs, west and east
        m.at('s', 15, (x0, 7), (x0 + 1, 7)); m.at('s', 10, (x0, 8), (x0 + 1, 8)); m.at('s', 5, (x0, 9), (x0 + 1, 9))
    # tonic vats + catwalks
    for (vx0, vx1, cw) in ((2, 7, 4), (28, 33, 30)):
        m.fill(vx0, 11, vx1, 21, 'h')
        for y in range(10, 23): m.at('k', 10, (cw, y), (cw + 1, y))
        m.at('l', 5, (cw, 9), (cw + 1, 9)); m.at('l', 5, (cw, 23), (cw + 1, 23))
    m.room('West vats (catwalk 10 ft)', 2, 9, 7, 23); m.room('East vats (catwalk 10 ft)', 28, 9, 33, 23)
    # floor dressing
    m.fill(17, 14, 18, 15, 'q')  # Ilsabet's throne
    m.struct('throne', "The Navigator's throne", 17, 14, 2, 2, 11, solid=False)
    m.pts('c', (11, 13), (13, 18), (22, 18), (24, 13), (15, 22), (20, 22), (12, 24), (23, 24))  # gala tables
    m.pts('q', (9, 11), (26, 11), (9, 21), (26, 21))  # brass pillars
    for x, y in ((9, 11), (26, 11), (9, 21), (26, 21)):
        m.struct('statue', '', x, y, 1, 1, 11, solid=False)  # each one is the Founder
    m.pts('d', (15, 11), (20, 11), (17, 19), (18, 19))  # spilled tonic, bodies
    m.pts('+', (17, 27), (18, 27))
    m.exit('Promenade galleries', 17, 27, 2, 1, 'n', 'lpromenade', at=(22, 2), info='Back down to the Promenade.')
    m.start = (17, 25); m.foe = (17, 4)
    return m


@reg
def singing():
    """The siege of the singing room: the Wardens' cordon along the north, Brother Hollis's compound behind the barricaded gate."""
    m = M('singing', 'The singing room (flooded reactor hall)', 46, 32,
          "Day 40 of the siege. North: the Claw Wardens' cordon (command post, loudspeakers, a cargo crawler with a ram on it). South, behind the barricaded gate: Brother Hollis's compound. Front hall, kitchen, bunk room, armoury, Hollis's room, the flooded reactor hall (water is difficult, open shafts are a hazard) and the scratched wall. "
          "Boarded windows are half cover and can be climbed through. GM only: an old coolant pipe comes up in the bunk room from the Hush. Only the cordon starts revealed.")
    m.fill(1, 1, 44, 9); m.room('Warden cordon', 1, 1, 44, 9)
    m.struct('crawler', 'Cargo crawler', 22, 1, 3, 5, 8, info='A dockyard hauler with a girder welded to the front. The sign on the back still says CAUTION: WIDE LOAD.')
    m.struct('command', 'Command post', 8, 2, 4, 2, 8, info='Cold recaf, forty days of forms, and a plan of attack drawn on a napkin.')
    for x in (16, 29):
        m.struct('horns', 'Loudspeakers', x, 6, 2, 1, 12, info='Aimed at the gate. They have been playing the same song for forty days.')
    m.struct('cart', 'Souvenirs', 38, 2, 2, 1, 7, info='"I SURVIVED THE FUMIGATION" shirts. Small and medium only.')
    for x0, x1 in ((3, 7), (10, 13), (19, 21), (25, 27), (33, 36), (39, 42)):
        m.hline(x0, x1, 7, 'c')  # the barricade line
    m.pts('c', (34, 3), (35, 3), (43, 5)); m.pts('d', (14, 9), (15, 8), (31, 9), (32, 9), (41, 8))
    m.wallbox(1, 10, 44, 30)
    # front hall: sandbags facing the gate
    m.fill(15, 11, 30, 14); m.room('Front hall (barricades)', 15, 11, 30, 14, on=False)
    m.pts('c', (18, 12), (19, 12), (27, 12), (28, 12), (22, 13), (24, 13))
    # kitchen: one long table, everybody eats together
    m.fill(2, 11, 13, 18); m.room('Kitchen and long table', 2, 11, 13, 18, on=False)
    m.hline(4, 11, 15, 'c'); m.pts('q', (2, 11), (3, 11), (2, 12)); m.pts('c', (13, 17), (13, 18))
    # bunk room
    m.fill(2, 20, 13, 29); m.room('Bunk room', 2, 20, 13, 29, on=False)
    for i, x in enumerate((4, 7, 10)):
        for y in (21, 25):
            m.vline(x, y, y + 1, 'c'); m.struct('bed', '', x, y, 1, 2, 3, solid=False, v=(i + y) % 3)
    # armoury
    m.fill(32, 11, 43, 15); m.room('Armoury', 32, 11, 43, 15, on=False)
    m.hline(37, 42, 15, 'q'); m.struct('lockers', '', 37, 15, 6, 1, 8, solid=False); m.pts('c', (34, 13), (35, 13))
    # the flooded reactor hall: a dry walkway all round, the pool in the middle
    m.fill(15, 16, 34, 29); m.room('Flooded reactor hall', 15, 16, 34, 29, on=False)
    m.fill(18, 19, 31, 27, 'd'); m.fill(23, 21, 26, 24, '#')  # the pool, the dead reactor
    m.pts('c', (18, 18), (31, 18), (18, 28), (31, 28), (21, 20), (28, 20), (21, 26), (28, 26))  # ring of dead lamps
    m.pts('h', (19, 21), (19, 22), (30, 24), (30, 25), (24, 27))  # open shafts: the two who "went ahead" rise here
    # Hollis's room, and the wall behind it all
    m.fill(36, 17, 43, 21); m.room("Hollis's room", 36, 17, 43, 21, on=False)
    m.vline(42, 18, 19, 'c'); m.struct('bed', '', 42, 18, 1, 2, 3, solid=False, v=1); m.pts('c', (38, 17), (39, 17))
    m.fill(36, 23, 43, 29); m.room('Scratched wall', 36, 23, 43, 29, on=False)
    m.vline(43, 23, 29, 'c')  # the scratched bulkhead
    m.pts('+', (22, 10), (23, 10), (24, 10), (14, 13), (7, 19), (14, 24), (31, 13), (22, 15), (23, 15), (35, 19), (35, 26))
    m.pts('c', (6, 10), (11, 10), (17, 10), (28, 10), (35, 10), (40, 10))  # boarded windows
    m.exit('Up to the Hush', 0, 2, 1, 1, 'e', 'hush', at=(31, 14), info='Back up to the pump chamber.')
    m.exit('Coolant pipe to the Hush', 1, 28, 1, 1, 'e', 'hush', at=(1, 24), gm=True, door=False)
    m.start = (5, 4); m.foe = (22, 17)
    return m


@reg
def flophouse():
    m = M('flophouse', "Flophouse Row (Vosk's flophouse & rooftops)", 36, 26,
          "A night ambush on a cheap flophouse. Vosk's flophouse (bunk room, Vosk's room, back stair), Flophouse Row outside, an empty gutted hab next door, and the rooftops across the street where snipers can shoot from. Only the street starts revealed. Windows are half cover; gaps between roofs are a drop (hazard); ladders up from the street are difficult.")
    m.wallbox(1, 1, 22, 12)
    m.fill(2, 2, 13, 11); m.room('Bunk room', 2, 2, 13, 11, on=False)
    for (x, y) in ((3, 3), (7, 3), (11, 3), (3, 7), (7, 7), (11, 7)):
        m.fill(x, y, x + 1, y, 'c')  # bunks
    m.vline(14, 2, 11, '#')
    m.fill(15, 2, 21, 6); m.room("Vosk's room", 15, 2, 21, 6, on=False)
    m.pts('c', (20, 3), (16, 5))  # cot, footlocker
    m.hline(15, 21, 7, '#')
    m.fill(15, 8, 21, 11); m.room('Back stair', 15, 8, 21, 11, on=False)
    m.fill(19, 9, 20, 10, 'd')
    m.pts('+', (14, 4), (14, 9), (18, 7), (10, 12), (11, 12))
    m.pts('c', (5, 12), (18, 12))  # windows
    m.wallbox(22, 1, 34, 12); m.fill(23, 2, 33, 11)
    m.room('Gutted hab (empty)', 23, 2, 33, 11, on=False)
    m.pts('d', (25, 4), (26, 4), (30, 8), (31, 8), (27, 10))
    m.pts('c', (24, 7), (31, 3))
    m.pts('+', (28, 12)); m.pts('c', (26, 12), (32, 12))
    m.fill(1, 13, 34, 17); m.room('Flophouse Row (street)', 1, 13, 34, 17)
    m.pts('c', (6, 15), (7, 15), (19, 14), (27, 16), (28, 16))  # carts, a dead lumen post
    m.hline(1, 34, 18, '#'); m.pts('d', (5, 18), (29, 18))  # ladders up
    m.fill(1, 19, 34, 24); m.room('Rooftops (across the row)', 1, 19, 34, 24, on=False)
    m.vline(12, 19, 24, 'h'); m.vline(23, 19, 24, 'h')  # gaps between roofs
    m.pts('.', (12, 21), (23, 22))  # planks across the gaps
    m.pts('c', (4, 20), (9, 22), (16, 20), (20, 23), (27, 20), (31, 22))  # chimneys and vents
    m.fill(17, 22, 18, 22, '#')
    m.exit('The Coffin Stack', 35, 15, 1, 1, 'w', 'lcoffin', at=(1, 20), info='Further down the row.', door=False)
    m.start = (17, 4); m.foe = (16, 21)
    return m



# ---------------------------------------------------------------- THE HOSPITAL
@reg
def medicae():
    m = M('medicae', "St. Deductius Medicae, ground floor (hospital)", 58, 36,
          "Footfall's hospital, and the home of the trauma teams. In from the street: the waiting hall (take a number), Client Happiness where the policies are sold, and the pharmacy. "
          "Behind the long corridor: the common ward, the operating theatre with a viewing gallery 10 ft up behind armourglass (see in, can't shoot in), and the Platinum suites. "
          "The morgue, the suites, the locked dispensary and the Trauma team ready room start hidden. The landing pad is at the back: its north edge is an open drop (hazard). The lift at the west end of the corridor goes up to three more floors, each its own map. Round the east side is the laundry and waste dock, where a service shaft climbs to the second floor.")
    # street
    m.fill(1, 31, 56, 34); m.room('Hospital steps (street)', 1, 31, 56, 34)
    m.pts('c', (8, 33), (9, 33), (15, 32), (16, 32), (33, 32), (34, 32), (40, 33), (41, 33))  # the queue's benches and bedrolls
    # walls first, then floors
    for b in ((1, 21, 13, 30), (13, 21, 35, 30), (35, 21, 49, 30), (1, 18, 49, 21), (1, 1, 18, 7), (1, 7, 18, 18), (18, 1, 32, 7), (18, 7, 32, 18), (32, 7, 49, 12), (32, 12, 49, 18), (49, 18, 57, 30)):
        m.wallbox(*b)
    # waiting hall
    m.fill(14, 22, 34, 29); m.room('Waiting hall', 14, 22, 34, 29)
    m.hline(19, 29, 24, 'c'); m.struct('desk', '', 19, 24, 11, 1, 4, solid=False)  # admissions
    for y in (26, 28):
        m.hline(15, 20, y, 'c'); m.hline(28, 33, y, 'c')  # rows of seats
    m.put(22, 27, 'c'); m.struct('ticket', 'Ticket machine', 22, 27, 1, 1, 7, info='NOW SERVING: 4. Your number is 88,412.', solid=False)
    m.fill(31, 22, 32, 23, 'q'); m.struct('saint', 'Saint Deductius, the Founder', 31, 22, 2, 2, 12, info='"Blessed are the covered."', solid=False)
    # client happiness (policy sales)
    m.fill(2, 22, 12, 29); m.room('Client Happiness (policy sales)', 2, 22, 12, 29)
    for x in (3, 9):
        m.hline(x, x + 1, 24, 'c'); m.struct('desk', '', x, 24, 2, 1, 4, solid=False)
    m.pts('c', (2, 28), (3, 28), (11, 28), (12, 28))  # sofas, a plant that isn't real
    # pharmacy, with the good stuff behind a cage
    m.fill(36, 22, 43, 29); m.room('Pharmacy', 36, 22, 43, 29)
    m.vline(44, 22, 29, '#'); m.fill(45, 22, 48, 29); m.room('Locked dispensary', 45, 22, 48, 29, on=False)
    m.vline(40, 23, 27, 'c'); m.struct('desk', '', 40, 23, 1, 5, 4, solid=False)
    m.pts('q', (37, 23), (37, 24), (37, 27), (37, 28), (48, 23), (48, 24), (48, 26), (48, 27), (46, 29))  # shelves
    # the long corridor
    m.fill(2, 19, 48, 20); m.room('Long corridor', 2, 19, 48, 20)
    m.struct('lift', 'Lift to the upper floors', 2, 19, 3, 2, 10, 'e1', 'medicae2', 'AUTHORISED CLINICIANS ONLY. Your number does not go up.')
    m.pts('c', (14, 19), (31, 20), (40, 19))  # parked trolleys (patients included)
    # round the side: where the sheets and everything else goes out, and a shaft that climbs to the second floor
    m.fill(50, 19, 56, 29); m.room('Laundry and waste dock', 50, 19, 56, 29)
    m.struct('hatch', 'Service shaft', 54, 19, 3, 3, 6, 'w', 'medicae2', 'Pipes, warm air and a ladder. It smells of bleach, and then of something the bleach was for.', v=1, at=(10, 2))
    m.pts('c', (50, 22), (50, 23), (51, 26), (52, 26), (55, 25), (56, 25), (56, 28)); m.pts('d', (54, 27), (51, 28))  # laundry carts, waste drums
    # common ward: two rows of beds
    m.fill(2, 8, 17, 17); m.room('Common ward', 2, 8, 17, 17)
    for x in (3, 6, 9, 12, 15):
        for y in (8, 14):
            m.vline(x, y, y + 1, 'c'); m.struct('bed', '', x, y, 1, 2, 3, solid=False, v=(x + y) % 3)
    # morgue
    m.fill(2, 2, 17, 6); m.room('Morgue (sign: REFUNDS)', 2, 2, 17, 6, on=False)
    m.hline(2, 17, 2, '#'); m.struct('lockers', '', 2, 2, 16, 1, 10)
    for x in (6, 12):
        m.hline(x, x + 1, 5, 'c'); m.struct('optable', '', x, 5, 2, 1, 4, solid=False, v=1)
    # operating theatre, a stairwell on its west side, the viewing gallery above
    m.fill(22, 8, 31, 17); m.room('Operating theatre', 22, 8, 31, 17)
    m.vline(21, 8, 17, '#'); m.fill(19, 8, 20, 17); m.room('Gallery stair', 19, 8, 20, 17)
    m.fill(26, 12, 27, 13, 'c'); m.struct('optable', 'Operating table', 26, 12, 2, 2, 5, info='Still wet.', solid=False)
    m.pts('q', (23, 9), (30, 9), (23, 16), (30, 16)); m.pts('c', (24, 13), (29, 12))  # servitor racks, instrument trolleys
    m.pts('h', (28, 14), (25, 11))  # sparking surgical rig
    m.fill(19, 2, 31, 6); m.lift(19, 2, 31, 6, 10); m.room('Viewing gallery (10 ft)', 19, 2, 31, 6)
    for x in range(22, 32): m.at('g', 10, (x, 7))
    m.at('s', 5, (19, 9), (20, 9)); m.at('s', 10, (19, 8), (20, 8)); m.at('.', 10, (19, 7), (20, 7))
    m.at('c', 10, *[(x, 5) for x in (23, 24, 25, 28, 29, 30)])  # seats
    # platinum suites
    m.fill(33, 13, 48, 17); m.vline(41, 13, 17, '#')
    m.room('Platinum suite I', 33, 13, 40, 17, on=False); m.room('Platinum suite II', 42, 13, 48, 17, on=False)
    for x in (36, 45):
        m.vline(x, 14, 15, 'c'); m.struct('bed', '', x, 14, 1, 2, 4, solid=False, v=3)
    m.pts('c', (39, 16), (40, 16), (48, 16), (33, 13))  # armchairs, a harp servitor
    # red halo ready room and the landing pad
    m.fill(33, 8, 48, 11); m.room('Trauma team ready room', 33, 8, 48, 11, on=False)
    m.pts('q', (33, 8), (34, 8), (47, 8), (48, 8)); m.hline(37, 44, 10, 'c')  # gun lockers, briefing table
    m.fill(33, 1, 48, 6); m.room('Landing pad', 33, 1, 48, 6, sky=True)
    m.hline(33, 48, 1, 'h')
    m.struct('medship', 'Rescue lander', 38, 3, 6, 3, 8, info='An armoured rescue gunship with its engines warm. Clients only.')
    m.pts('c', (34, 5), (35, 5), (47, 5))  # fuel drums, stretchers
    # doors
    m.pts('+', (23, 30), (24, 30), (25, 30), (13, 26), (35, 25), (44, 25), (7, 21), (23, 21), (24, 21), (42, 21),
          (53, 30), (49, 20), (8, 18), (9, 18), (19, 18), (26, 18), (27, 18), (37, 18), (45, 18), (4, 7), (36, 12), (45, 12), (39, 7), (40, 7), (41, 7))
    m.start = (24, 33); m.foe = (40, 9)
    return m


# The hospital's upper floors. The second holds the rooms Luigi's side quest needs (Ward 9, the archive, the pipe chase in); the third and top
# floors are shells with plain furniture, kept closed on purpose until Kevin decides what is up there. Players can read room and building
# names, so nothing here says what is in Ward 9. "Back out" on the map takes the party down the way they came.
@reg
def medicae2():
    m = M('medicae2', 'St. Deductius Medicae, second floor (closed)', 42, 28,
          'Two ways up: the lift (lobby) or the service shaft from the laundry dock, which comes out in a crawlspace behind the linen store. The night desk sits in the middle of the corridor, between the linen store and Ward 9. '
          'Ward 9 (GM: the xenos cradle ward) has an armourglass window on the corridor and the coolant main running through it. The Claims Archive is across the west corridor. Everything but the lobby starts hidden.')
    for b in ((1, 1, 11, 11), (11, 1, 17, 11), (17, 1, 25, 11), (25, 1, 31, 11), (31, 1, 40, 11), (1, 11, 40, 14), (1, 14, 15, 26), (15, 14, 26, 26), (26, 14, 40, 26)):
        m.wallbox(*b)
    m.fill(16, 15, 25, 25); m.room('Second floor lobby', 16, 15, 25, 25)
    m.struct('lift', 'Lift to the third floor', 19, 23, 4, 3, 10, 'n', 'medicae3', 'CLOSED FOR YOUR COMFORT.')
    m.pts('c', (17, 18), (17, 19), (24, 18), (24, 19))  # sofas in dust sheets
    # the back way in: a crawlspace one square wide, then out through a grate into the linen store
    m.hline(2, 10, 2, '.'); m.room('Pipe chase (crawl)', 2, 2, 10, 2, on=False)
    m.fill(2, 4, 10, 10); m.room('Linen store', 2, 4, 10, 10, on=False)
    m.hline(5, 10, 4, 'q'); m.pts('c', (3, 8), (4, 8), (8, 7), (9, 7), (9, 9))
    m.fill(2, 12, 17, 13); m.room('West corridor', 2, 12, 17, 13, on=False)
    m.fill(18, 7, 24, 13); m.room('Night desk', 18, 7, 24, 13, on=False)
    m.hline(19, 23, 10, 'c'); m.struct('desk', '', 19, 10, 5, 1, 4, solid=False)
    m.fill(18, 2, 24, 5); m.room('Staff room', 18, 2, 24, 5, on=False); m.pts('c', (20, 3), (21, 3))
    m.fill(25, 12, 39, 13); m.room('East corridor', 25, 12, 39, 13, on=False); m.pts('c', (27, 12), (36, 12))
    for n, x0, x1 in ((201, 12, 16), (202, 26, 30), (203, 32, 39)):
        m.fill(x0, 2, x1, 10); m.room('Room %d' % n, x0, 2, x1, 10, on=False)
        for x in (x0 + 1, x1 - 1):
            m.vline(x, 3, 4, 'c'); m.struct('bed', '', x, 3, 1, 2, 3, solid=False, v=(x + n) % 3)
    m.fill(2, 15, 14, 25); m.room('Claims Archive', 2, 15, 14, 25, on=False)
    for y in (17, 20, 23):
        m.hline(3, 11, y, '#'); m.struct('lockers', '', 3, y, 9, 1, 10)
    m.pts('c', (13, 16), (13, 17))
    # Ward 9: cribs, tanks and heat lamps round the walls, the coolant main down the middle, a window on the corridor
    m.fill(27, 15, 39, 25); m.room('Ward 9', 27, 15, 39, 25, on=False)
    m.vline(33, 18, 25, '#'); m.struct('pipe', 'Coolant main', 33, 18, 1, 8, 8, info='As wide as a man, and cold enough to burn.')
    for i, y in enumerate((17, 19, 21, 23)):
        for x in (27, 39):
            m.put(x, y, 'c'); m.struct('crib', '', x, y, 1, 1, 6, solid=False, v=(i + x) % 2)
    for i, x in enumerate((29, 31, 35, 37)):
        m.put(x, 25, 'c'); m.struct('crib', '', x, 25, 1, 1, 6, solid=False, v=(i + 1) % 2)
    m.hline(28, 37, 14, 'g')
    m.pts('+', (2, 3), (6, 11), (14, 11), (28, 11), (36, 11), (21, 6), (20, 14), (21, 14), (8, 14), (39, 14))
    m.exit('Shaft down to the laundry dock', 11, 2, 1, 1, 'w', 'medicae', at=(53, 21), info='Pipes, warm air and a ladder.', door=False)
    m.start = (22, 19); m.foe = (21, 8)
    return m


@reg
def medicae3():
    m = M('medicae3', 'St. Deductius Medicae, third floor (closed)', 46, 32,
          'Up the lift from the second floor. A corridor runs all the way round one large central hall, with small locked rooms down both sides. Only the lobby starts revealed. Nothing is written for it yet.')
    for b in ((1, 1, 10, 7), (1, 7, 10, 13), (1, 13, 10, 19), (1, 19, 10, 25), (35, 1, 44, 7), (35, 7, 44, 13), (35, 13, 44, 19), (35, 19, 44, 25), (10, 1, 35, 25), (15, 6, 30, 20), (16, 25, 29, 31)):
        m.wallbox(*b)
    m.fill(17, 26, 28, 30); m.room('Third floor lobby', 17, 26, 28, 30)
    m.struct('lift', 'Lift to the top floor', 25, 27, 3, 3, 10, 'w', 'medicae4', 'The button for this floor has been removed.')
    m.fill(11, 2, 34, 24); m.wallbox(15, 6, 30, 20); m.fill(16, 7, 29, 19)
    m.room('Round corridor, north', 11, 2, 34, 5, on=False); m.room('Round corridor, south', 11, 21, 34, 24, on=False)
    m.room('Round corridor, west', 11, 6, 14, 20, on=False); m.room('Round corridor, east', 31, 6, 34, 20, on=False)
    m.room('Central hall', 16, 7, 29, 19, on=False)
    m.pts('q', (19, 10), (26, 10), (19, 16), (26, 16)); m.fill(22, 12, 23, 13, 'c'); m.struct('optable', '', 22, 12, 2, 2, 5, solid=False)
    n = 0
    for x0, x1, dx in ((2, 9, 10), (36, 43, 35)):
        for y0 in (2, 8, 14, 20):
            n += 1
            m.fill(x0, y0, x1, y0 + 4); m.room('Room 30%d' % n, x0, y0, x1, y0 + 4, on=False)
            bx = x0 + 1 if x0 < 20 else x1 - 1
            m.vline(bx, y0 + 1, y0 + 2, 'c'); m.struct('bed', '', bx, y0 + 1, 1, 2, 3, solid=False, v=n % 3)
            m.pts('+', (dx, y0 + 2))
    m.pts('+', (22, 20), (23, 20), (22, 6), (23, 6), (22, 25), (23, 25))
    m.start = (20, 28); m.foe = (22, 9)
    return m


@reg
def medicae4():
    m = M('medicae4', 'St. Deductius Medicae, top floor (closed)', 44, 34,
          'Up the lift from the third floor. A small landing, a long approach, double doors, and one very large room with a raised platform 5 ft up at the far end. Two side rooms. Only the landing starts revealed. Nothing is written for it yet.')
    for b in ((8, 1, 35, 19), (17, 19, 26, 27), (13, 27, 30, 33), (1, 5, 8, 17), (35, 5, 42, 17)):
        m.wallbox(*b)
    m.fill(14, 28, 29, 32); m.room('Top floor landing', 14, 28, 29, 32)
    m.struct('lift', 'Lift (down)', 26, 29, 3, 3, 10)
    m.fill(18, 20, 25, 26); m.room('The approach', 18, 20, 25, 26, on=False)
    m.fill(9, 2, 34, 18); m.lift(15, 2, 28, 6, 5); m.room('The great room', 9, 2, 34, 18, on=False)
    m.at('s', 2, (21, 7), (22, 7))
    m.pts('q', (12, 6), (31, 6), (12, 10), (31, 10), (12, 14), (31, 14))
    m.fill(2, 6, 7, 16); m.room('West side room', 2, 6, 7, 16, on=False)
    m.fill(36, 6, 41, 16); m.room('East side room', 36, 6, 41, 16, on=False)
    m.pts('+', (21, 27), (22, 27), (21, 19), (22, 19), (8, 11), (35, 11))
    m.start = (21, 30); m.foe = (21, 4)
    return m


# ---------------------------------------------------------------- SESSION 6 (room 14C on Flophouse Row; the Lament's engine room)
@reg
def lcoffin():
    m = M('lcoffin', "Flophouse Row: the Coffin Stack (room 14C)", 34, 24,
          "Session 6. A capsule flophouse on Flophouse Row: coffin bunks stacked three high in a terraced hall. Ground aisle (free-standing bunk stacks are high cover), "
          "Tier B gantry 10 ft up and Tier C gantry 20 ft up, each behind a railing, linked by ladders (west) and stairs (east). Room 14C, Lord Crake's bunk, is on Tier C, its walls covered in his writing. "
          "Only the street is revealed at the start: reveal each tier as they go in. The landlord's caged booth is in the lobby; a back fire door opens onto the street. A fake 'bereavement cleaning' crew (Choir cultists) is painting over the walls when the party arrives.")
    # street
    m.fill(1, 19, 32, 22); m.room('Flophouse Row (street)', 1, 19, 32, 22)
    m.pts('c', (14, 20), (15, 20), (16, 20), (14, 21), (15, 21), (16, 21))  # the cleaners' van
    m.pts('c', (27, 21), (8, 22))  # carts
    # building shell
    m.wallbox(0, 0, 33, 18)
    # lobby
    m.fill(1, 10, 8, 17); m.room("Lobby (landlord's booth)", 1, 10, 8, 17, on=False)
    m.vline(9, 10, 17, '#'); m.hline(1, 8, 9, '#')
    m.fill(2, 11, 3, 12, 'q')  # the caged booth
    m.pts('c', (6, 16), (7, 16))  # bench, a 'complimentary' vending servitor
    m.pts('+', (4, 18), (5, 18), (9, 13), (9, 14))
    # the stack hall: ground aisle
    m.fill(10, 10, 32, 17); m.room('The Stack: ground aisle', 10, 10, 32, 17, on=False)
    for x0 in (13, 19, 25):  # free-standing bunk stacks (high cover)
        m.fill(x0, 12, x0 + 1, 15, 'q')
    m.pts('d', (17, 11), (23, 16), (29, 12))  # paint buckets, drop cloths
    m.pts('+', (24, 18))  # back fire door
    # Tier B gantry (10 ft)
    m.fill(10, 6, 32, 8); m.lift(10, 6, 32, 8, 10); m.room('Tier B gantry (10 ft)', 10, 6, 32, 8, on=False)
    for x in range(13, 30): m.at('r', 10, (x, 9))
    m.at('l', 5, (12, 9)); m.at('s', 5, (30, 9), (31, 9))
    m.at('r', 10, (10, 9), (11, 9), (32, 9))
    # Tier C gantry (20 ft), room 14C off it
    m.fill(10, 3, 32, 4); m.lift(10, 3, 32, 4, 20); m.room('Tier C gantry (20 ft)', 10, 3, 32, 4, on=False)
    for x in range(14, 30): m.at('r', 20, (x, 5))
    m.at('l', 15, (13, 5)); m.at('s', 15, (30, 5), (31, 5))
    m.at('r', 20, (10, 5), (11, 5), (12, 5), (32, 5))
    m.hline(10, 32, 2, '#')
    m.fill(25, 1, 29, 2); m.lift(25, 1, 29, 2, 20); m.room("Room 14C (Crake's bunk)", 25, 1, 29, 2, on=False)
    m.at('c', 20, (28, 1))  # the coffin bunk itself
    m.hline(1, 8, 5, '#')
    m.fill(1, 1, 8, 8); m.room('Washroom and lockers', 1, 1, 8, 8, on=False)
    m.vline(9, 1, 8, '#')
    m.pts('c', (2, 2), (4, 2), (6, 2), (2, 7))
    m.hline(1, 8, 9, '#')
    m.pts('+', (5, 9))
    m.exit("Vosk's flophouse", 0, 20, 1, 1, 'e', 'flophouse', at=(33, 15), info='Back up the row.', door=False)
    m.start = (5, 21); m.foe = (26, 3)
    return m


@reg
def lengine():
    m = M('lengine', "Lament: the engine room (the drive)", 36, 22,
          "Session 6. The yacht's engine room: the drive core (the prize) in the middle, ringed by hot plasma vents, with grated catwalks 10 ft up along the north and south walls (ladders at the ends; you can shoot under a catwalk). "
          "In the coolant bay to the east a Vial-Cherub kneels by a dead guest while her Void-Warden watches. The coolant shut-off valve is on the east wall. The party comes in from the service corridor in the west; a cramped maintenance crawlway runs along the north.")
    m.fill(1, 9, 4, 14); m.room('Service corridor', 1, 9, 4, 14)
    m.wallbox(5, 0, 35, 21)
    m.pts('+', (5, 11), (5, 12))
    m.fill(6, 1, 34, 20); m.room('Engine floor', 6, 6, 25, 17)
    # catwalks
    for y in (3, 4):
        for x in range(8, 33): m.at('k', 10, (x, y))
    for y in (19, 20):
        for x in range(8, 33): m.at('k', 10, (x, y))
    m.at('l', 5, (7, 3), (7, 20)); m.at('l', 5, (33, 4), (33, 19))
    m.room('North catwalk (10 ft)', 7, 3, 33, 4); m.room('South catwalk (10 ft)', 7, 19, 33, 20)
    m.fill(6, 1, 34, 1, 'd'); m.room('Maintenance crawlway', 6, 1, 34, 1)
    m.hline(6, 34, 2, '#'); m.pts('.', (6, 2), (34, 2))
    # the drive core
    m.struct('core', 'The drive core', 14, 9, 6, 6, 14, info='The warp drive, still warm.'); m.room('The drive core', 13, 8, 20, 15)
    m.pts('h', (13, 8), (20, 8), (13, 15), (20, 15), (16, 7), (17, 16))  # plasma vents
    m.pts('d', (12, 11), (12, 12), (21, 10), (21, 13))  # cables
    # coolant bay
    m.fill(26, 6, 34, 17); m.room('Coolant bay (the girl)', 26, 6, 34, 17, on=False)
    m.fill(31, 7, 33, 9, 'q')  # coolant tank
    m.fill(31, 14, 33, 16, 'q')  # coolant tank
    m.pts('d', (29, 12), (30, 11), (28, 14))  # dead guests
    m.pts('c', (34, 12))  # the shut-off valve
    m.pts('c', (10, 7), (10, 16), (23, 7), (23, 16))  # toolboxes, generators
    m.exit('Service hatch to the Promenade', 0, 11, 1, 2, 'e', 'lpromenade', at=(39, 27), info='Back up to the Promenade.')
    m.start = (2, 11); m.foe = (29, 11)
    return m

FIND_JS = r"""// Type-ahead lookup: every word typed must appear in the map's name, description or room names. Recently loaded maps rank first.
function ffRecent(){try{return JSON.parse(localStorage.getItem('rtm.ff.recent')||'[]');}catch(e){return[];}}
function ffTouch(k){try{const r=ffRecent().filter(x=>x!==k);r.unshift(k);localStorage.setItem('rtm.ff.recent',JSON.stringify(r.slice(0,8)));}catch(e){}}
function ffFind(q){const words=String(q||'').toLowerCase().split(/\s+/).filter(Boolean);const rec=ffRecent();
 return FOOTFALL_MAPS.map(f=>{const name=f.name.toLowerCase(),hay=(f.name+' '+(f.tags||'')+' '+f.blurb+' '+f.rooms.map(r=>r.name).join(' ')).toLowerCase();
  if(!words.every(w=>hay.includes(w)))return null;let sc=0;words.forEach(w=>{if(name.startsWith(w))sc+=40;else if(new RegExp('\\b'+w.replace(/[^a-z0-9]/g,'')).test(name))sc+=25;else if(name.includes(w))sc+=10;});
  const ri=rec.indexOf(f.key);if(ri>=0)sc+=(words.length?5:100)-ri;return{f,sc};}).filter(Boolean).sort((a,b)=>b.sc-a.sc).map(x=>x.f);}
// Results list: one button per match. act = the data-act the page's click handler loads with (data-key holds the map).
function ffResults(q,act){const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rec=ffRecent(),list=ffFind(q);if(!list.length)return'<p class="muted" style="margin:0">No Footfall map matches that. Try "bar", "guns", "docks" or a name.</p>';
 return list.map(f=>`<button class="ffres" data-act="${act}" data-key="${e(f.key)}" title="${e(f.blurb)}" style="display:block;width:100%;text-align:left;margin:0 0 4px">${rec.includes(f.key)?'🕘 ':'🗺 '}${e(f.name)}</button>`).join('');}
"""


# ---------------------------------------------------------------- PIT LADDER (Session 4: ten arena fights, ten different arenas)
def arena(key, name, blurb, w, h, shape='square', inset=5):
    """A Pit fighting arena. Every ladder fight uses a different size and shape: crowd stands round the edge,
    a pen gate (west) where enemies come in, the fighters' tunnel (south) where the party starts."""
    m = M(key, name, w, h, blurb)
    m.box(0, 0, w - 1, h - 1)
    m.room('Crowd stands', 1, 1, w - 2, h - 2)
    x0, y0, x1, y1 = inset, inset - 1, w - 1 - inset, h - inset
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    for y in (2, h - 3):
        m.hline(3, w - 4, y, 'c')
    m.wallbox(x0, y0, x1, y1)
    m.fill(x0 + 1, y0 + 1, x1 - 1, y1 - 1, '.')
    if shape == 'octagon':  # cut the corners
        k = max(2, min(x1 - x0, y1 - y0) // 4)
        for i in range(k):
            for j in range(k - i):
                for (xx, yy) in ((x0 + 1 + i, y0 + 1 + j), (x1 - 1 - i, y0 + 1 + j), (x0 + 1 + i, y1 - 1 - j), (x1 - 1 - i, y1 - 1 - j)):
                    m.put(xx, yy, '#')
    elif shape == 'cross':  # four pillars carve a plus-shaped ring
        qx, qy = (x1 - x0) // 3, (y1 - y0) // 3
        for (ax, ay) in ((x0 + 1, y0 + 1), (x1 - qx + 1, y0 + 1), (x0 + 1, y1 - qy + 1), (x1 - qx + 1, y1 - qy + 1)):
            m.fill(ax, ay, ax + qx - 2, ay + qy - 2, '#')
    elif shape == 'twin':  # two rings joined by a bridge
        m.vline(cx, y0 + 1, y1 - 1, '#')
        m.fill(cx, cy - 1, cx, cy + 1, 'd')
    elif shape == 'pit':  # a sunken pit in the middle of the ring (hazard edge)
        m.fill(cx - 3, cy - 2, cx + 3, cy + 2, 'h')
        m.fill(cx - 2, cy - 1, cx + 2, cy + 1, 'd')
    m.room('The ring', x0 + 1, y0 + 1, x1 - 1, y1 - 1)
    m.pts('+', (cx, y1), (cx + 1, y1), (x0, cy), (x1, cy), (cx, y0))
    m.fill(cx - 1, y1 + 1, cx + 2, h - 2, '.')
    m.room("Fighters' tunnel", cx - 1, y1 + 1, cx + 2, h - 2)
    m.fill(1, cy - 2, x0 - 1, cy + 2, '.'); m.room('Pen gate', 1, cy - 2, x0 - 1, cy + 2)
    m.start = (cx, h - 3); m.foe = (cx + (3 if shape == 'twin' else 0), y0 + 2)
    return m, (x0, y0, x1, y1, cx, cy)


@reg
def ladder1():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder1', 'Pit ladder 1: Da Grot Rush',
        'Ladder fight 1 (small square ring, 22x18). Junk piles the grots hide behind; a snotling hole in each corner. Grots pour in from the pen gate and the north door.', 22, 18)
    m.pts('c', (x0 + 2, y0 + 2), (x1 - 2, y0 + 2), (x0 + 2, y1 - 2), (x1 - 2, y1 - 2))
    m.pts('d', (x0 + 1, y0 + 1), (x1 - 1, y0 + 1), (x0 + 1, y1 - 1), (x1 - 1, y1 - 1))
    return m


@reg
def ladder2():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder2', 'Pit ladder 2: Squig Stampede',
        'Ladder fight 2 (long squig run, 36x16). The squig pen gate is wide open. Gnawed bones and squig dung (difficult); a feeding trough down the middle gives cover.', 36, 16, inset=4)
    m.hline(cx - 5, cx + 5, cy, 'c')
    for x in range(x0 + 2, x1 - 1, 3):
        m.put(x, y0 + 1, 'd'); m.put(x + 1, y1 - 1, 'd')
    return m


@reg
def ladder3():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder3', "Pit ladder 3: Debtors' Night",
        "Ladder fight 3 (octagon cage, 28x24). Empty debtor cages hang low over the ring (cover). The debtors come out of the cage pen at the pen gate, still in chains.", 28, 24, 'octagon')
    for x, y in ((cx - 5, cy - 3), (cx + 4, cy - 3), (cx - 5, cy + 3), (cx + 4, cy + 3)):
        m.fill(x, y, x + 1, y, 'c')
    m.pts('d', (cx - 2, cy), (cx + 2, cy), (cx, cy + 2))
    return m


@reg
def ladder4():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder4', 'Pit ladder 4: Da Boyz',
        'Ladder fight 4 (wide scrapyard ring, 34x22). Barricades of oil drums split the ring into lanes. The Runtherd stands on a crate by the north door with his grots.', 34, 22)
    m.vline(cx - 5, y0 + 2, cy - 1, 'c'); m.vline(cx + 5, cy + 1, y1 - 2, 'c'); m.vline(cx, cy - 2, cy + 2, 'c')
    m.fill(cx + 2, y0 + 1, cx + 3, y0 + 1, 'c')
    return m


@reg
def ladder5():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder5', 'Pit ladder 5: Snazz Paulz and his Hype Crew',
        "Ladder fight 5 (Snazz's cross-shaped stage, 30x26). Four lumen towers carve the ring into a plus; sponsor banners (cover), PRYME crates, and blinding lumen rigs (hazard).", 30, 26, 'cross')
    m.hline(cx - 3, cx + 3, cy, 'd')
    m.pts('c', (cx - 2, y0 + 2), (cx + 2, y1 - 2), (x0 + 2, cy - 1), (x1 - 2, cy + 1))
    m.pts('h', (cx - 1, y0 + 1), (cx + 1, y1 - 1))
    return m


@reg
def ladder6():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder6', 'Pit ladder 6: Burna Night',
        'Ladder fight 6 (big burn pit, 32x26). The floor is soaked in promethium: the hazard squares burst into flame the first time fire touches them. Burnt-out vehicle hulks give cover.', 32, 26)
    for x in range(x0 + 2, x1 - 1, 2):
        for y in range(y0 + 2, y1 - 1, 3):
            m.put(x, y, 'h')
    m.fill(cx - 6, cy - 1, cx - 5, cy, 'c'); m.fill(cx + 5, cy, cx + 6, cy + 1, 'c'); m.fill(cx, y0 + 4, cx + 1, y0 + 4, 'c')
    return m


@reg
def ladder7():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder7', 'Pit ladder 7: Da Rusty Fangz',
        "Ladder fight 7 (twin rings and a bridge, 38x22). Da Rusty Fangz hold the east ring, the party comes into the west. A wrecked trukk (cover) on their side and their banner pole; the bridge between is rubble.", 38, 22, 'twin')
    m.fill(cx + 4, y0 + 2, cx + 7, y0 + 3, 'c')
    m.pts('c', (x0 + 3, y1 - 3), (cx - 4, y0 + 3), (x1 - 3, y1 - 3))
    return m


@reg
def ladder8():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder8', "Pit ladder 8: Da Mad Dok's Masterpiece",
        "Ladder fight 8 (the Dok's operating theatre, 26x26). Operating slabs (cover), spilled fluids (difficult) and a crackling resurrection rig in a sunken drain (hazard edge) he uses to jolt his brutes back up.", 26, 26, 'pit')
    m.fill(cx - 1, y0 + 2, cx + 1, y0 + 2, 'c'); m.fill(x0 + 2, cy, x0 + 3, cy, 'c'); m.fill(x1 - 3, cy, x1 - 2, cy, 'c')
    return m


@reg
def ladder9():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder9', 'Pit ladder 9: Ivan Drakka',
        "Ladder fight 9 (the Ledgerers' clean square, 24x24). An empty, white-painted ring: no cover except the monitoring station by the north door, and cables across the floor (difficult). Nowhere to hide.", 24, 24)
    m.fill(cx - 1, y0 + 1, cx + 2, y0 + 1, 'c')
    m.hline(x0 + 2, x1 - 2, y0 + 3, 'd')
    return m


@reg
def ladder10():
    m, (x0, y0, x1, y1, cx, cy) = arena('ladder10', 'Pit ladder 10: Da Big Un',
        "Ladder fight 10 (the grand arena, 42x30). The ring's north wall is torn out so the Squiggoth fits. A sunken squig-pit in the middle (hazard edge), broken wall (cover), rubble (difficult), and grot handlers with long prods on the stands.", 42, 30, 'octagon', inset=6)
    m.hline(x0 + 4, x1 - 4, y0, '.')
    m.fill(cx - 2, y0 - 2, cx + 2, y0 - 1, '.')
    m.fill(cx - 3, cy - 1, cx + 3, cy + 2, 'h'); m.fill(cx - 2, cy, cx + 2, cy + 1, 'd')
    m.pts('c', (x0 + 4, y0 + 1), (x1 - 4, y0 + 1), (x0 + 4, cy + 4), (x1 - 4, cy - 4))
    m.foe = (cx, y0 + 2)
    return m


def check_links():
    """Every door leads to a real map, and lands on floor there."""
    by = {m['key']: m for m in MAPS}
    for m in MAPS:
        for b in m.get('structs', []) + m.get('exits', []):
            if 'to' not in b:
                continue
            assert b['to'] in by, (m['key'], b['n'], 'leads to no map', b['to'])
            t = by[b['to']]
            if 'at' in b:
                x, y = b['at']
                assert t['cells'][y * t['w'] + x] in '.+cdslk', (m['key'], b['n'], 'arrives inside something', b['at'])


def main():
    check_links()
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    js = ('/* Footfall battle maps (built by tools/footfall_maps.py; edit that, not this). Loaded by map.html. */\n'
          'const FOOTFALL_MAPS=' + json.dumps(MAPS, separators=(',', ':')) + ';\n'
          '// A fresh map meta from a Footfall preset (deep copy; keeps the current initiative tracker; starts hidden).\n'
          'function ffMeta(f,old){const m=JSON.parse(JSON.stringify(f));delete m.blurb;delete m.key;delete m.name;delete m.exits;m.title=f.name;'
          'm.init=old&&old.init||{on:false,order:[],turn:0,round:1};m.live=false;return m;}\n' + FIND_JS)
    open(os.path.join(root, 'footfall-maps.js'), 'w').write(js)
    print('wrote', len(MAPS), 'maps,', len(js), 'bytes')


if __name__ == '__main__':
    main()
