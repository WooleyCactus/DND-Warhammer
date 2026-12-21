#!/usr/bin/env python3
"""Turn a session prep packet (the HTML a cheat-sheet PDF is printed from) into a plan in session-plans.js,
so the GM Command Center's "Tonight's session" tab shows the same run sheet as the PDF.

Usage:
  python3 tools/session_plan.py PACKET.html --id s4 --n 4 --date 2026-12-08 [--pdf "session-4.pdf"] [--goal "..."]... [--clock "id|name|size|filled"]...
It adds the plan to session-plans.js, or replaces the plan with the same id.

Packet layout it understands (the format the prep PDFs already use):
  <h1> title, <div class="sub"> one-line summary, then one <h2> per section ("2 · The picket").
  Inside a section: <h3> sub-heads, <p>, <ul>/<ol>, <table>, <div class="read"> read-alouds,
  <div class="gm"> GM tips, <span class="say"> lines to say. Wrapper divs (cols, box) are looked through.

If there is no HTML, write the plan by hand in the same shape (see the header of session-plans.js).
"""
import argparse, html, json, re, sys
from html.parser import HTMLParser

INLINE = {'b': '**', 'strong': '**', 'i': '*', 'em': '*'}


class Packet(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ''; self.sub = ''; self.sections = []
        self.buf = None          # text being collected
        self.kind = None         # block kind being collected
        self.list = None         # current ul/ol block
        self.table = None; self.row = None
        self.stack = []          # open tags, with their class
        self.say = 0

    # -- helpers
    def sec(self):
        if not self.sections:
            self.sections.append({'title': 'Notes', 'blocks': []})
        return self.sections[-1]

    def start_text(self, kind):
        self.flush(); self.kind = kind; self.buf = []

    def flush(self):
        if self.buf is None: return
        t = clean(''.join(self.buf)); k = self.kind; self.buf = None; self.kind = None
        if not t: return
        if k == 'h1': self.title = t
        elif k == 'sub': self.sub = t
        elif k == 'h2': self.sections.append({'title': t, 'blocks': []})
        elif k == 'li' and self.list is not None: self.list[next(iter(self.list))].append(t)
        elif k == 'cell' and self.row is not None: self.row.append(t)
        elif k in ('h', 'p', 'read', 'gm', 'small'): self.sec()['blocks'].append({k if k != 'small' else 'p': t})

    # -- parser
    def handle_starttag(self, tag, attrs):
        a = dict(attrs); cls = (a.get('class') or '').split()
        self.stack.append((tag, cls))
        if tag in ('style', 'script', 'head'): self.start_text('skip'); return
        if tag == 'br':
            if self.buf is not None: self.buf.append('\n')
            return
        if tag in INLINE:
            if self.buf is not None: self.buf.append(INLINE[tag])
            return
        if tag == 'span' and 'say' in cls:
            if self.buf is not None: self.buf.append('{{'); self.say += 1
            return
        if tag == 'h1': self.start_text('h1')
        elif tag == 'h2': self.start_text('h2')
        elif tag in ('h3', 'h4'): self.start_text('h')
        elif tag == 'div' and 'sub' in cls and not self.sections: self.start_text('sub')
        elif tag == 'div' and 'read' in cls: self.start_text('read')
        elif tag == 'div' and 'gm' in cls: self.start_text('gm')
        elif tag == 'p':
            if self.kind in ('read', 'gm'): self.buf.append('\n')
            else: self.start_text('small' if 'small' in cls else 'p')
        elif tag in ('ul', 'ol'):
            self.flush(); self.list = {tag: []}
        elif tag == 'li': self.start_text('li')
        elif tag == 'table': self.flush(); self.table = []
        elif tag == 'tr': self.row = []
        elif tag in ('td', 'th'): self.start_text('cell')

    def handle_endtag(self, tag):
        while self.stack:
            t, cls = self.stack.pop()
            if t == tag: break
        else:
            cls = []
        if tag in INLINE:
            if self.buf is not None: self.buf.append(INLINE[tag])
            return
        if tag == 'span' and self.say and self.buf is not None:
            self.buf.append('}}'); self.say -= 1; return
        if tag in ('style', 'script', 'head'): self.buf = None; self.kind = None; return
        if tag in ('h1', 'h2', 'h3', 'h4', 'li', 'td', 'th'): self.flush()
        elif tag == 'p' and self.kind not in ('read', 'gm'): self.flush()
        elif tag == 'div' and self.kind in ('sub', 'read', 'gm'):
            if 'read' in cls or 'gm' in cls or 'sub' in cls: self.flush()
        elif tag in ('ul', 'ol'):
            self.flush()
            if self.list and self.list[tag]: self.sec()['blocks'].append(self.list)
            self.list = None
        elif tag == 'tr':
            if self.row: self.table.append(self.row)
            self.row = None
        elif tag == 'table':
            if self.table: self.sec()['blocks'].append({'table': self.table})
            self.table = None

    def handle_data(self, d):
        if self.buf is not None and self.kind != 'skip': self.buf.append(d)


def clean(t):
    t = re.sub(r'[ \t\r\f\v]+', ' ', t)
    t = re.sub(r' *\n *', '\n', t).strip()
    t = re.sub(r'\*\*\s*\*\*', '', t)
    t = re.sub(r'\n{2,}', '\n', t)
    return t


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'sec'


def clock(spec):
    i, name, size, filled = (spec.split('|') + ['', '', '6', '0'])[:4]
    return {'id': i, 'name': name, 'size': int(size or 6), 'filled': int(filled or 0)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('packet'); ap.add_argument('--id', required=True); ap.add_argument('--n', type=int)
    ap.add_argument('--date', default=''); ap.add_argument('--pdf', default=''); ap.add_argument('--title')
    ap.add_argument('--goal', action='append', default=[]); ap.add_argument('--out', default='session-plans.js')
    ap.add_argument('--clock', action='append', default=[],
                    help='mission timer "id|name|size|filled" (an existing clock id is renamed/resized when the plan is run)')
    o = ap.parse_args()
    p = Packet(); p.feed(open(o.packet, encoding='utf-8').read()); p.flush()
    secs = []
    for s in p.sections:
        if not s['blocks'] and not s['title']: continue
        base = slug(s['title']); sid = base; k = 2
        while any(x['id'] == sid for x in secs): sid = f'{base}-{k}'; k += 1
        secs.append({'id': sid, 'title': s['title'], 'blocks': s['blocks']})
    plan = {'id': o.id, 'n': o.n, 'title': o.title or p.title, 'date': o.date, 'pdf': o.pdf, 'sub': p.sub,
            'goals': o.goal, 'clocks': [clock(c) for c in o.clock], 'sections': secs}
    plan = {k: v for k, v in plan.items() if v not in (None, '', [])}
    write(o.out, plan)
    print(f"{plan['id']}: {len(secs)} sections, {sum(len(s['blocks']) for s in secs)} blocks -> {o.out}")


def read_plans(path):
    try: src = open(path, encoding='utf-8').read()
    except FileNotFoundError: return []
    m = re.search(r'/\*PLANS\*/(.*)/\*END\*/', src, re.S)
    return json.loads(m.group(1)) if m else []



def write(path, plan):
    plans = [x for x in read_plans(path) if x.get('id') != plan['id']] + [plan]
    plans.sort(key=lambda x: (x.get('n') or 0, x.get('date') or ''))
    body = json.dumps(plans, ensure_ascii=False, indent=1)
    open(path, 'w', encoding='utf-8').write(JS_HEAD + 'window.RTM_PLANS=/*PLANS*/' + body + '/*END*/;\n')


JS_HEAD = """/* Session run sheets for the GM Command Center's "Tonight's session" tab. One plan per prep packet / PDF.
 * Built by tools/session_plan.py from the packet's HTML; safe to edit by hand (keep the PLANS/END markers).
 * Plan: {id, n (session number), title, date (YYYY-MM-DD), pdf (file name), sub (one line), goals [text],
 *        sections [{id, title, blocks [...]}]}
 * Block: {h: sub-heading} {p: text} {read: read-aloud} {gm: GM tip} {ul: [text]} {ol: [text]} {table: [[header...], [cell...], ...]}
 * Text marks: **bold**, *italic*, {{a line to say out loud}}, newline = line break.
 * What the GM ticks off or writes at the table is NOT stored here: it lives in gm_data.planState[planId]. */
"""

if __name__ == '__main__':
    main()
