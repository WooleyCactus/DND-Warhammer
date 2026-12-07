#!/usr/bin/env python3
"""Turn the campaign log (knowledge/claude/session-log.md) into the row that gm.html's "Session log" tab shows.

    python3 tools/session_log.py /mnt/project-files/knowledge/claude/session-log.md \
        --processed MEETING_ID [--processed ...] --source "Wispr: DND Warhammer session 4" --sql out.sql

Prints the JSON. With --sql it also writes one SQL script that (1) backs up the current session_log row into
gm_data_history and (2) upserts the new one for party 3SKQ-Z22R. Run that script with the Supabase MCP
(execute_sql, project xpljuyatduvrbhiwfbwn). The markdown file stays the source of truth: edit it, then re-run this.

Layout the parser expects (the file already has it):
  # Session Log            (title + intro: skipped)
  ## Current state / ## Threads ... / ## Improvised canon ...   -> state_md (everything before "## Sessions")
  ## Sessions
  ### Session N — DATE (notes)                                  -> one entry each, newest first
"""
import argparse, datetime, json, re, secrets, sys

PARTY = '3SKQ-Z22R'


def parse(md):
    lines = md.replace('\r\n', '\n').split('\n')
    state, sessions, cur, mode = [], [], None, 'intro'
    for ln in lines:
        if re.match(r'^##\s+Sessions\s*$', ln):
            mode = 'sessions'
            continue
        if mode == 'intro':
            if ln.startswith('## '):
                mode = 'state'
            else:
                continue
        if mode == 'state':
            state.append(ln)
            continue
        m = re.match(r'^###\s+Session\s+(\d+)\s*[—–-]+\s*(.*)$', ln)
        if m:
            cur = {'n': int(m.group(1)), 'head': m.group(2).strip(), 'body': []}
            sessions.append(cur)
            continue
        if cur is not None:
            cur['body'].append(ln)
    out = []
    for s in sessions:
        head = s['head']
        d = re.match(r'\d{4}-\d{2}-\d{2}', head)
        note = re.search(r'\((.*)\)', head)
        out.append({'n': s['n'], 'date': d.group(0) if d else '', 'head': head,
                    'note': note.group(1) if note else '',
                    'md': '\n'.join(s['body']).strip()})
    out.sort(key=lambda s: -s['n'])
    return '\n'.join(state).strip(), out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('md')
    ap.add_argument('--processed', action='append', default=[], help='Wispr meeting ids already ingested')
    ap.add_argument('--meeting', action='append', default=[], help='N=meeting_id, links a session to its transcript')
    ap.add_argument('--source', default='')
    ap.add_argument('--sql')
    a = ap.parse_args()
    state, sessions = parse(open(a.md, encoding='utf-8').read())
    if not sessions:
        sys.exit('No "### Session N — ..." headings found under "## Sessions".')
    links = dict(x.split('=', 1) for x in a.meeting)
    for s in sessions:
        if str(s['n']) in links:
            s['meeting'] = links[str(s['n'])]
    data = {'v': 1, 'updated': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
            'source': a.source, 'processed': sorted(set(a.processed)), 'state_md': state, 'sessions': sessions}
    js = json.dumps(data, ensure_ascii=False)
    print(js)
    if a.sql:
        tag = 'j' + secrets.token_hex(6)
        sql = f"""insert into public.gm_data_history (party, kind, data, note)
  select party, 'session_log', data, 'before session_log.py' from public.session_log where party = '{PARTY}';
insert into public.session_log (party, data, updated_at) values ('{PARTY}', ${tag}${js}${tag}$::jsonb, now())
  on conflict (party) do update set data = excluded.data, updated_at = now();
"""
        open(a.sql, 'w', encoding='utf-8').write(sql)


if __name__ == '__main__':
    main()
