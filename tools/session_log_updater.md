# Weekly session-log updater (runbook)

Kevin records every session with Wispr Flow and never types notes. A scheduled task runs this every
**Wednesday morning** (sessions are Tuesdays 7–10 PM America/Indianapolis). Kevin clicks nothing.

## Inputs
- Wispr Flow folder **"DND Transcripts"** (id `a917eb84-3750-4def-ba8c-52245aa8b647`). Read the transcript itself
  (`get_meeting` with `view_transcript`, page through it), not just the summary. Speaker labels are unreliable
  (Kevin's lines often show under a player's name).
- Already-ingested meetings: `session_log.data->'processed'` in Supabase (project `xpljuyatduvrbhiwfbwn`, party `3SKQ-Z22R`).
  A meeting in the folder that isn't listed there is new. Several new ones: do them oldest first.
- Canon so far: `/mnt/project-files/knowledge/claude/session-log.md` (source of truth). Also read the latest
  `knowledge/claude/session-N-plan.md` if there is one: plans never survive the table, log what *happened*.

## Steps (per new transcript)
1. **Back up** before any write:
   `insert into gm_data_history (party,kind,data,note) select party,'gm_data',data,'before session N update' from gm_data where party='3SKQ-Z22R';`
   (session_log is backed up by the SQL that `tools/session_log.py` writes.)
2. **Session log file**: add `### Session N — YYYY-MM-DD (notes)` at the top of `## Sessions` in the same style as Session 3
   (what happened, quotes worth keeping, rolls only when they mattered, "Loose threads for Session N+1"). Update
   `## Current state`, `## Threads the players started`, `## Improvised canon`. Only what was played; mark guesses.
3. **In-app log** (gm.html "Session log" tab):
   `python3 tools/session_log.py /mnt/project-files/knowledge/claude/session-log.md --processed <every processed id> --meeting N=<id> ... --source "Wispr: <meeting title>" --sql /tmp/sl.sql`
   then run `/tmp/sl.sql` with the Supabase MCP `execute_sql`. No PR needed: it's data, not code.
4. **Quests** (`gm_data.data.quests`, shape in gm.html QUESTS block): change `status` (open/active/done/failed), tick
   `steps[].done`, set `known:true` when the party learned of it, add new quests the table created (`from:"Session N"`).
   Write with `jsonb_set` on the single field you change, never by rewriting the whole row. gm.html merges updater
   changes into an open GM tab (SYNC-GUARD), so a stale tab won't undo them.
5. **NPCs**: in `knowledge/claude/footfall-npc-sheets.md` and `gm_data.data.npcs[]` (`notes`, `where`, `status`,
   `attitude` -2..2, `met`) update only what the transcript shows changed. New named NPCs: add them to both.
6. **Player recap** (Claude Doc "Beyond the Maw: The Story So Far", doc id `ee12f87f-280f-4e4e-b25b-df4942e364a8`):
   add the session, spoiler-free. Keep the secrets listed in project memory `player-recap` out.
7. **Event marks**: for each random event Kevin *rolled* (he asks a player for a d12 or similar and an event follows), add an
   entry to `event-marks.js` under the map it happened on: square, roll, session, a short player-safe line. This is code, so
   it goes in a PR; mention the PR in the report. No rolled events, no PR.
8. **Report** to Kevin in the project thread: 4–6 lines (what happened, what changed in the app), then only real
   ambiguities as questions (a name you can't make out, whether something was a joke or canon). No transcript? Say
   nothing unless it's been two weeks.

## Never
- Don't change code without a PR, and don't merge one without Kevin's OK.
- Don't put planned-but-unplayed content in the log, the recap, or quest statuses.
- Don't invent enemy statblocks (Kevin's rule): enemies come from the app's bestiary.
