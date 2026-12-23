// Exits between dungeon maps: signs, buttons, travel, and what players may see. Run: node tests/exits.test.js [desktop|ipad] (on a phone the map strip is too short for these clicks)
const assert = require('assert'), fs = require('fs'), path = require('path');
const {BASE, open, close, database, clone} = require('./harness');
const SCREEN = process.argv[2] || 'desktop', SHOTS = process.env.SHOTS;
const {MAPS, ffMeta} = new Function(fs.readFileSync(path.join(__dirname, '..', 'footfall-maps.js'), 'utf8') + ';return {MAPS:FOOTFALL_MAPS,ffMeta};')();
const until = async (fn, what, ms = 8000) => { const t = Date.now(); for (;;) { let v; try { v = await fn(); } catch (e) {} if (v) return v; if (Date.now() - t > ms) throw new Error('Timed out: ' + what); await new Promise(r => setTimeout(r, 60)); } };
const by = key => MAPS.find(m => m.key === key);
function on(key) { const db = database(), f = by(key); db.meta = ffMeta(f, null); db.meta.live = true; db.tokens = Object.fromEntries(Object.entries(db.tokens).filter(([k]) => k !== 'e0'));
  Object.values(db.tokens).forEach((t, i) => { t.x = f.start.x + i % 2; t.y = f.start.y + (i >> 1); }); return db; }
const map = async (db, o) => { const page = await open(db, {screen: SCREEN, ...o}); await page.goto(BASE + 'map.html'); await until(() => page.evaluate(() => !!(S.meta && S.meta.cells && S.signs)), 'map'); return page; };
const bar = page => page.evaluate(() => $('#goBar').hidden ? [] : [...document.querySelectorAll('#goBar button')].map(b => b.textContent));
// `going` ignores a second click for a moment after each trip
const title = (page, re) => until(() => page.evaluate(r => new RegExp(r).test(S.meta.title) && !going, re), 'arrive at ' + re);
const shot = async (page, n) => { if (SHOTS) { await page.waitForTimeout(500); await page.screenshot({path: path.join(SHOTS, n + '.png')}); } };

const tests = {
  async 'every exit has a way back'() {
    for (const m of MAPS) for (const x of m.exits || []) { const t = by(x.to); assert([...(t.exits || []), ...(t.structs || [])].some(b => b.to === m.key), m.key + ' -> ' + x.to + ' has no way back');
      if (x.gm) assert.strictEqual(m.cells[x.y * m.w + x.x], '#', m.key + ': a secret way must look like wall'); }
  },
  async 'the GM walks the Lament by buttons and signs, and Back out still finds the yacht'() {
    const db = on('lament'), page = await map(db, {gm: true});
    const b = await bar(page); for (const w of ['Promenade', 'sanctum', 'engine room', 'Claw']) assert(b.some(x => x.includes(w)), 'no button for ' + w + ' in ' + b);
    await shot(page, 'lament-buttons');
    await page.locator('#goBar button', {hasText: 'Promenade'}).click(); await title(page, 'Promenade');
    assert(!('exits' in db.meta), 'exits are not saved with the map');
    assert((await bar(page))[0].startsWith('🚪 Back out to The Saint Ossian'));
    // click the sign on the map itself
    await page.evaluate(() => { const s = RTM_STRUCT.list(S.meta).find(q => q.n === "Founder's sanctum"); centerOn({x: s.x, y: s.y + 1}); });
    await page.waitForTimeout(300); await shot(page, 'promenade-exits');
    const p = await page.evaluate(() => { const q = S.signs.find(q => q.s.n === "Founder's sanctum"), r = cv.getBoundingClientRect(); return {x: r.left + q.x / dpr, y: r.top + (q.ly + q.h / 2) / dpr}; });
    await page.mouse.click(p.x, p.y); await until(() => page.isVisible('#bld'), 'card'); await shot(page, 'sanctum-card');
    await page.locator('#bld [data-bld=in]').click(); await title(page, 'sanctum');
    await page.locator('#goBar button', {hasText: 'Promenade'}).click(); await title(page, 'Promenade');
    const at = await page.evaluate(() => Object.values(S.tokens).filter(t => t.kind === 'pc').map(t => [t.x, t.y]));
    assert(at.every(([x, y]) => Math.abs(x - 22) < 4 && y < 5), 'they come back out on the gallery: ' + JSON.stringify(at));
    await page.locator('#goBar button', {hasText: 'Back out'}).click(); await title(page, 'Lament \\(derelict');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'a door tile opens the card, in the flat view too'() {
    const page = await map(on('lengine'), {gm: true});
    for (const iso of [true, false]) {
      if (await page.evaluate(() => G().iso) !== iso) await page.click('#zIso');
      await page.evaluate(() => { openBld(null); centerOn({x: 1, y: 12}); }); await page.waitForTimeout(300);
      const p = await page.evaluate(() => { const q = PT(1.5, 12.5, 0), r = cv.getBoundingClientRect(); return {x: r.left + q[0] / dpr, y: r.top + q[1] / dpr}; });
      await page.mouse.click(p.x, p.y); await until(() => page.evaluate(() => BLD && /Service hatch/.test($('#bld').textContent)), 'card, iso ' + iso); await shot(page, 'engine-' + (iso ? '3d' : 'flat'));
    }
    assert.deepStrictEqual(page.errs, []);
  },
  async 'the Command Center travels the same way'() {
    const db = on('lpromenade'), page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'gm.html');
    const f = await until(() => page.frames().find(f => /map\.html/.test(f.url())), 'map frame'); await until(() => f.evaluate(() => !!S.meta && !$('#goBar').hidden), 'buttons'); await shot(page, 'command-center');
    await f.locator('#goBar button', {hasText: 'engine room'}).click(); await until(() => /engine room/.test(db.meta.title), 'engine room saved');
  },
  async 'players see open exits, never the secret ones, and cannot travel'() {
    const db = on('hush'); db.meta.rooms.forEach(r => r.on = true); const page = await map(db, {me: 'pal'});
    assert.deepStrictEqual(await bar(page), []);
    const n = await page.evaluate(() => S.signs.map(q => q.s.n)); assert(n.includes('Down to the singing room')); assert(!n.some(x => /Hidden/.test(x)), 'secret stair shown: ' + n);
    assert(await page.evaluate(() => !structShown(RTM_STRUCT.list(S.meta).find(s => s.gm))));
    db.meta.rooms.forEach(r => r.on = r.id !== 'r3'); await page.reload(); await until(() => page.evaluate(() => !!(S.meta && S.signs)), 'map');
    assert.deepStrictEqual(await page.evaluate(() => S.signs.map(q => q.s.n)), [], 'an exit in a closed room stays hidden');
  },
  async 'the town map keeps its doors and gets no wall of buttons'() {
    const page = await map(on('town'), {gm: true}); assert.deepStrictEqual(await bar(page), []);
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { if (process.env.ONLY && !n.includes(process.env.ONLY)) continue; try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
