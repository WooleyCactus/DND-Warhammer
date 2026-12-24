// Mother Sabine's quest as the siege of the singing room: the rewrite reaches a log that already holds the old text, GM edits win, the map and its waves work.
// Run: node tests/siege.test.js [desktop|ipad]
const assert = require('assert'), fs = require('fs'), path = require('path');
const {BASE, open, close, database} = require('./harness');
const SCREEN = process.argv[2] || 'desktop', SHOTS = process.env.SHOTS;
const load = (f, g) => new Function('window', fs.readFileSync(path.join(__dirname, '..', f), 'utf8') + ';return ' + g)({});
const {MAPS, ffMeta} = load('footfall-maps.js', '{MAPS:FOOTFALL_MAPS,ffMeta}');
const NPCS = load('footfall-npcs.js', 'FOOTFALL_NPCS'), BRIEFS = load('quest-briefs.js', 'window.RTM_QUEST_GM');
const until = async (fn, what, ms = 8000) => { const t = Date.now(); for (;;) { let v; try { v = await fn(); } catch (e) {} if (v) return v; if (Date.now() - t > ms) throw new Error('Timed out: ' + what); await new Promise(r => setTimeout(r, 60)); } };
const shot = async (page, n) => { if (SHOTS) { await page.waitForTimeout(700); await page.screenshot({path: path.join(SHOTS, n + '.png')}); } };
const hash = t => { let x = 5381; for (let i = 0; i < t.length; i++) x = (Math.imul(x, 33) + t.charCodeAt(i)) >>> 0; return x; };
function siege() { const f = MAPS.find(m => m.key === 'singing'), db = database(); db.meta = ffMeta(f, null); db.meta.live = true; delete db.tokens.e0;
  Object.values(db.tokens).forEach((t, i) => { t.x = f.start.x + i % 2; t.y = f.start.y + (i >> 1); }); return db; }

const tests = {
  async 'the new text replaces the shipped text and leaves GM edits alone'() {
    const db = database(), OLD = 'Has a vox-log of Oriel\'s sermon (the Q1 payoff). Knows fragment #2 is scratched on the wall behind him.', H = NPCS.find(n => n.name === 'Brother Hollis');
    assert.strictEqual(H.was.lever, hash(OLD));
    db.gm.quests = [{id: 'q-sabine', title: "Mother Sabine's missing flock", kind: 'main', status: 'open', known: true, steps: [], notes: 'my own note', gm: {hook: 'KEVIN WROTE THIS', scenes: ''}}];
    db.gm.gmSeeded = ['q-sabine'];
    db.gm.npcs.push({id: 'h1', name: H.prev, loreKey: H.prev, lever: OLD, look: 'KEVIN CHANGED HIS LOOK', maps: ['hush']}); db.gm.loreSeeded = [H.prev];
    const page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'gm.html');
    const d = await until(() => page.evaluate(() => { const D = G.data, q = D && D.quests.find(x => x.id === 'q-sabine'); return q && q.gmRev === 2 && JSON.parse(JSON.stringify({q, npcs: D.npcs, vox: D.voxReady})); }), 'migration');
    assert.strictEqual(d.q.gm.hook, 'KEVIN WROTE THIS'); assert.strictEqual(d.q.notes, 'my own note'); assert.strictEqual(d.q.gm.scenes, BRIEFS['q-sabine'].scenes); assert.strictEqual(d.q.steps.length, 6);
    const hs = d.npcs.filter(n => /Hollis/.test(n.name)); assert.strictEqual(hs.length, 1, 'one Hollis'); assert.strictEqual(hs[0].id, 'h1'); assert.strictEqual(hs[0].name, 'Brother Hollis');
    assert.strictEqual(hs[0].lever, H.lever); assert.strictEqual(hs[0].look, 'KEVIN CHANGED HIS LOOK'); assert.deepStrictEqual(hs[0].maps, ['singing']);
    assert(d.vox.filter(v => /^hs-/.test(v.id)).length === 11);
    await page.evaluate(() => document.querySelector('.ctab[data-v=quests]').click()); await shot(page, 'quest-log');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'nobody in the Hush gives Dario away'() {
    const q = BRIEFS['q-sabine']; Object.entries(q).forEach(([k, v]) => { if (typeof v === 'string' && k !== 'truth') assert(!/Dario|Vell\b/.test(v), k); });
    const b = NPCS.find(n => n.name === 'Acolyte Bram'); assert(!/Dario/.test(JSON.stringify(b)));
  },
  async 'the siege map: both sides placed, three waves, secret pipe hidden'() {
    const db = siege(), page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'map.html'); await until(() => page.evaluate(() => !!(S.meta && S.meta.cells && S.signs)), 'map');
    const n = await page.evaluate(() => { ffSeed('singing'); changed(); return Object.values(S.tokens).filter(t => t.kind === 'npc').map(t => [t.typeId, t.hidden, t.wave, t.name]); });
    const c = id => n.filter(t => t[0] === id).length;
    assert.deepStrictEqual(['ff-hesk-damarr', 'ff-warden-sergeant', 'ff-claw-warden', 'ffn-brother-hollis', 'choir-whisperer', 'ff-militiaman', 'choir-remade'].map(c), [1, 1, 4, 1, 2, 4, 2]);
    assert.deepStrictEqual(n.filter(t => t[1]).map(t => t[0]), ['choir-remade', 'choir-remade']); assert(n.some(t => t[3] === 'Brother Hollis'));
    if (SHOTS) { await page.evaluate(() => { S.meta.rooms.forEach(r => r.on = true); terrainDirty(); changed(); }); await page.waitForTimeout(300); await page.locator('#zFit, [data-act=fit], #zAll').first().click().catch(() => {}); await shot(page, 'siege-gm'); }
    for (const [w, ids] of [['hollis', 7], ['ahead', 2], ['storm', 6]]) { const m = await page.evaluate(w => launchWave(w), w); assert(m.includes(`: ${ids} enem`), w + ': ' + m); }
    assert(await page.evaluate(() => Object.values(S.tokens).filter(t => t.kind === 'npc').every(t => !t.hidden && t.init != null)));
    assert.deepStrictEqual(page.errs, []);
    const pl = await open(db, {screen: SCREEN, me: 'pal'}); await pl.goto(BASE + 'map.html'); await until(() => pl.evaluate(() => !!(S.meta && S.signs)), 'player map');
    assert(!(await pl.evaluate(() => S.signs.map(q => q.s.n))).some(x => /Coolant/.test(x)), 'secret pipe shown');
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
