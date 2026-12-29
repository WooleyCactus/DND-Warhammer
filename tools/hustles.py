#!/usr/bin/env python3
"""Turn the "Scams and Side Hustles" page (the HTML its PDF is printed from) into hustles.js, the Scams tab in gm.html.
Usage: python3 tools/hustles.py scams-and-side-hustles.html      Same packet layout as tools/session_plan.py."""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from session_plan import Packet, slug

p = Packet(); p.feed(open(sys.argv[1], encoding='utf-8').read()); p.flush()
page = {'id': 'hustles', 'title': p.title, 'pdf': 'scams-and-side-hustles.pdf', 'sub': p.sub,
        'clock': {'id': 'ck-deposit', 'name': 'Deposit scam: Suspicion', 'size': 6, 'filled': 0},
        'sections': [{'id': 'hu-' + slug(s['title']), 'title': s['title'], 'blocks': s['blocks']} for s in p.sections]}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hustles.js')
open(out, 'w', encoding='utf-8').write(
    '/* Scams and side hustles: the Scams tab in the GM Command Center (gm.html). Built by tools/hustles.py from the page\'s HTML\n'
    ' * (the PDF is printed from the same file). Blocks are the same as in session-plans.js. */\n'
    'window.RTM_HUSTLES=' + json.dumps(page, ensure_ascii=False, indent=1) + ';\n')
print(len(page['sections']), 'sections,', sum(len(s['blocks']) for s in page['sections']), 'blocks')
