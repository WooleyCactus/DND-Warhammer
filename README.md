# Rogue Trader Manifest

Converts D&D 5e characters into Warhammer 40k Rogue Trader characters for a homebrew campaign.

- Create a new character step by step (2024 rules, D&D Beyond order)
- Import a D&D Beyond PDF export, or an .xlsx / .xls / .csv character sheet
- Review and fix what was read, then convert: classes → careers, species → origins, skills, weapons, armour and spells
- Play from the sheet: HP, spell slots, ammo, Corruption, Insanity, Perils of the Warp, dice

- Battle map (`map.html`): 5-ft square grid shared live with the party. The GM generates maps (voidship deck, hive underworks, Egarian labyrinth, open ground), paints terrain, adds enemies and runs initiative; players move their own tokens.

Single-file app (`index.html`). Without a party, characters save in the browser. With a party code, they save to Supabase and sync live across the table (schema in `supabase/schema.sql`; battle map in `supabase/maps.sql`).

Live site: https://wooleycactus.github.io/DND-Warhammer/
Player guide: https://wooleycactus.github.io/DND-Warhammer/guide.html
Battle map: https://wooleycactus.github.io/DND-Warhammer/map.html

- Bestiary (GM Codex → Bestiary, and the map's Add enemies picker): monsters live in `tools/bestiary/*.txt` (one block per monster: lore, tactics, full 5e 2024 stat block). Run `python3 tools/bestiary/build.py` to rebuild `bestiary-data.js` and `tools/bestiary/monster-portrait-prompts.csv`. Portraits go in the Supabase bucket `monster-images` as `<id>.png`.
- Perils of the Warp (`perils.js`): when a psyker fails the save, the sheet shows only the d100 number. The player calls it out and the GM looks it up under 🌀 Perils on the map bar. The guide shows only the ranges. Daemons are named by Bestiary id, and `node tests/perils.test.js` checks they exist.
- Roaming patrols (`patrol.js`): enemies with a `patrol` setting walk by themselves on the battle map, out of the players' sight, and stop when their room is revealed. Set one from an enemy's panel, or in `map-foes.js` with `patrol:'room'`, `'map'` or `{route:[[x,y],...]}`. The clock runs in the GM's open map, so nothing moves without a GM screen open.
- Ships in the berths (`structures.js`, MODEL): each ship is a small solid model, so it looks right from all four sides and from above. Add one with `m.struct('ship', ..., b='s')` in `tools/footfall_maps.py` (b = where the bow points), over hazard squares in a room with `drop=True`.
- Past event marks (`event-marks.js`): faint "this happened here" marks on the battle maps for random events that were really rolled in play. Hover or tap one for the story. Players see them too, so keep secrets out.
- Home screen app: `index.html` and `gm.html` install as two separate apps (`manifest.webmanifest`, `gm.webmanifest`). `pwa.js` keeps links in the app window and offers a reload when a newer version is live. There is no service worker, so nothing can go stale; it needs internet.
- iPhone Duo (`duo.js`, `duo.css`): the folding iPhone gets its own layouts open sideways, open upright and folded, and folding keeps your place. `duo.js` puts the pose on `<html>` (`duo-side`, `duo-up`, `duo-shut`); no other device gets a class. All Duo styling goes in `duo.css`. Test: `node tests/duo.test.js`.
- Small pictures (`pics.js`, `supabase/small_pictures.sql`, edge function `small-pictures`): every uploaded picture gets a small WebP copy in the bucket's `s/` folder, and the app shows that one. An `<img>` drawn bigger than its copy swaps to the original by itself; for a guaranteed original use `RTM_PICS.full(url)`. Opening the GM screen makes copies of new or replaced uploads; until then the original shows. Never edit the `s/` folders by hand. Test: `node tests/pictures.test.js`.
- Tests: `node tests/drawer.test.js [ipad|iphone|desktop]` (needs Playwright). Runs the real pages against a fake Supabase: a player running a companion, the GM's controls on both maps, and a check that the map's character panel has every action the full sheet has.
