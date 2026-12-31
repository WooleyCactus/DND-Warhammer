// Every roll button plays the 3D dice, they land on the numbers rolled, and each character keeps their last 100 rolls.
// Run: node tests/dice.test.js [faces|sheet|gm|map] (no argument = all four)
const assert = require('assert');
const {BASE, open, close, database} = require('./harness');
const only = process.argv[2];
// Record what each click sends to the 3D dice, and settle them at once.
const spy = p => p.evaluate(() => { window.tapes = []; Dice3D.on = () => true; Dice3D.roll = async t => { tapes.push(t.map(x => x.slice(0, 2))); }; });
const rolled = async (p, sides, what) => { await p.waitForFunction(() => tapes.length, null, {timeout: 5000}).catch(() => { throw new Error('no dice: ' + what); });
  const t = await p.evaluate(() => tapes.splice(0).flat()); if (sides) assert.deepStrictEqual(t.map(x => x[0]), sides, what); t.forEach(([s, v]) => assert(v >= 1 && v <= s, what)); return t; };
const click = (p, s) => p.evaluate(s => { const b = document.querySelector(s); if (!b) throw new Error('no button ' + s); b.click(); }, s);

const tests = {
  async faces() { // the real 3D dice, read off the models once they stop
    const p = await open(database(), {screen: 'desktop', gm: true}); await p.addInitScript(() => localStorage.setItem('rtm.dice3d', '1'));
    await p.goto(BASE + 'gm.html'); await p.waitForFunction(() => Dice3D.status !== 'not started', null, {timeout: 30000});
    assert.strictEqual(await p.evaluate(() => Dice3D.status), 'ready');
    const norm = L => L.map(([t, v]) => String(t).replace('d', '') + ':' + v).sort();
    for (const [tape, want] of [
      [[[20, 7], [6, 2], [6, 5], [20, 18], [6, 1], [6, 6]], null], // two attacks with damage: d20 and d6 each appear twice
      [[[10, 4], [100, 37], [4, 3], [8, 8], [12, 11]], [[10, 4], [100, 30], [10, 7], [4, 3], [8, 8], [12, 11]]],
      [[[100, 100]], [[100, 100], [10, 10]]], [[[1000, 1000]], [[10, 10], [10, 10], [10, 10]]], [[[1000, 42]], [[10, 10], [10, 4], [10, 2]]],
      [[[13, 13], [3, 2]], [[20, 13], [4, 2]]]]) {
      const got = await p.evaluate(async t => { await Dice3D.roll(t); return Dice3D.showing(); }, tape);
      assert.deepStrictEqual(norm(got), norm(want || tape), JSON.stringify(tape));
    }
    if (process.env.SHOT) await p.screenshot({path: process.env.SHOT});
    assert.deepStrictEqual(p.errs, []);
  },
  async sheet() {
    const db = database(), p = await open(db, {screen: 'desktop', gm: true}); await p.goto(BASE + 'index.html');
    await p.waitForFunction(() => S.party.length); await spy(p);
    await p.evaluate(() => { S.cur = 'pal'; go('sheet'); for (let i = 1; i <= 130; i++) d20('Check ' + i, 0); });
    await p.waitForFunction(() => tapes.length === 130); await p.evaluate(() => { tapes = []; });
    let log = await p.evaluate(() => cur().state.rollLog); assert.strictEqual(log.length, 100); assert.strictEqual(log[0].l, 'Check 130'); assert.strictEqual(log[99].l, 'Check 31');
    // level up: the hit die is rolled on screen, used for the level and saved with the character's rolls
    await p.evaluate(() => { document.querySelector('[data-act=levelup]').click(); });
    await p.evaluate(() => { const i = [...document.querySelectorAll('[data-act=lustep]')]; for (let k = 0; k < 8 && !document.querySelector('[data-act=luhp][data-v=roll]'); k++) { S.lu.step = k; render(); } });
    await click(p, '[data-act=luhp][data-v=roll]'); const [[hd, v]] = await rolled(p, null, 'level up');
    await p.waitForFunction(v => S.lu.roll === v, v); log = await p.evaluate(() => S.party.find(c => c.id === 'pal').state.rollLog); assert(log[0].l.startsWith('Level up') && log[0].t === v && log.length === 100, 'level-up roll saved');
    // a new character's ability scores
    await p.evaluate(() => { S.lu = null; S.build = newBuild(); go('build'); S.build.method = 'roll'; rollStats(S.build); }); await rolled(p, Array(24).fill(6), 'ability scores');
    assert.strictEqual(await p.evaluate(() => S.build.rolls.length), 6);
    // GM loot on the sheet is shown but never saved as the character's roll
    for (const [k, s] of [['loot', 20], ['cur', 13], ['rc', 100]]) { await p.evaluate(k => { S.cur = 'pal'; go('sheet'); lootRoll(k); }, k); assert.strictEqual((await rolled(p, null, k))[0][0], s); }
    assert(await p.evaluate(() => S.loot.length && cur().state.rollLog[0].l.startsWith('Level up')));
    // the vial's d20 is saved too
    await p.evaluate(() => { const it = {id: 'v', name: 'Vial of Pure Clarity', qty: 1}; cur().state.inv.push(it); RTM_CLARITY.drink(cur(), it); });
    const vial = await rolled(p, null, 'vial'); assert.strictEqual(await p.evaluate(() => cur().state.rollLog[0].t), vial[vial.length - 1][1]);
    await p.waitForTimeout(800); assert.strictEqual(db.chars.find(c => c.id === 'pal').data.state.rollLog.length, 100, 'saved to the party');
    assert.deepStrictEqual(p.errs, []);
  },
  async gm() {
    const db = database(); db.chars[0].data.state.rollLog = Array.from({length: 100}, (_, i) => ({l: 'Roll ' + i, t: i, d: 'd20', c: 0, at: 1}));
    const p = await open(db, {screen: 'desktop', gm: true}); await p.goto(BASE + 'gm.html'); await p.waitForFunction(() => G.data && G.map && G.catalog !== undefined && G.chars.length);
    await p.evaluate(() => openDrawer('pc', 'pal')); await p.waitForFunction(() => document.querySelectorAll('#dBody .groll').length === 100);
    assert(await p.evaluate(() => document.querySelector('#dBody .rolls').clientHeight > 250), 'the roll list is on screen');
    assert(await p.evaluate(() => { const x = document.querySelector('#dBody .rolls'); x.scrollTop = 500; paint('#dBody', vDrawer() + ' '); return document.querySelector('#dBody .rolls').scrollTop === 500; }), 'the roll list keeps its place');
    if (process.env.SHOT) { await p.evaluate(() => document.querySelector('#dBody .rolls').scrollIntoView({block: 'center'})); await p.screenshot({path: process.env.SHOT}); }
    // a real Bestiary enemy with a multiattack and a recharge
    const id = await p.evaluate(async () => { const b = RTM_BESTIARY_DATA.list.find(m => { const A = m.sheet ? m.sheet.abilities : RTM_BESTIARY.byId[m.id].sheet.abilities; return A.some(a => a.multi) && A.some(a => a.rech); });
      const s = clone(RTM_ENC.slim(RTM_BESTIARY.byId[b.id].sheet)); const t = {id: 'n-x', kind: 'npc', typeId: b.id, name: b.name, x: 3, y: 3, size: 1, hp: b.hp, maxHp: b.hp, ac: b.ac, sheet: s};
      s.abilities.forEach(a => { if (a.rech || RTM_BESTIARY.rowOf(t, a).rech) a.used = 9; }); await tokPut(t); openDrawer('tok', 'n-x'); return b.id; });
    await p.waitForSelector('#dBody [data-act=tmulti]'); await spy(p);
    await click(p, '#dBody [data-act=tturn]'); await rolled(p, null, 'recharge');
    await click(p, '#dBody [data-act=tmulti]'); assert.strictEqual((await rolled(p, null, 'multiattack'))[0][0], 20); await p.waitForFunction(() => /^Multiattack/.test(G.tokRoll.txt));
    await click(p, '#dBody [data-act=troll]:not([disabled])'); await rolled(p, null, 'attack');
    await click(p, '#dBody [data-act=tinit]'); const [[, d]] = await rolled(p, [20], 'initiative'); await p.waitForFunction(() => mapToks()['n-x'].init != null);
    assert.strictEqual(await p.evaluate(() => mapToks()['n-x'].init - (+RTM_BESTIARY.byId[mapToks()['n-x'].typeId].init || 0)), d);
    await p.waitForFunction(() => { if (!G.catalog) loadCatalog(); return G.catalog && G.catalog.items; }); await p.evaluate(() => doLootRoll('tok:n-x')); assert.strictEqual((await rolled(p, null, 'loot'))[0][0], 100); await p.waitForFunction(() => G.loot);
    await p.evaluate(id => { const o = RTM_BESTIARY.rollInit(RTM_BESTIARY.byId[id]); bxRollShow(id, 'x' + o.tot); }, id); await rolled(p, [20], 'Bestiary initiative');
    // tables
    await p.evaluate(() => { G.pop = null; }); await click(p, '.ctab[data-v=hustles]'); await p.waitForSelector('#pHustles [data-act=rsroll]'); await click(p, '#pHustles [data-act=rsroll]'); await rolled(p, null, 'scam table'); await p.waitForSelector('#pHustles .hit', {state: 'attached'});
    // Morris: a miss or a hit, then his free trick
    await p.evaluate(() => morrisRoll()); await rolled(p, [100], 'Morris');
    await p.evaluate(() => { morrisD().here = true; morrisD().free = null; morrisFree(0); }); assert((await rolled(p, null, 'free trick'))[0][0] >= 1000); await p.waitForFunction(() => morrisD().free);
    // anything a button rolls on this page goes through the dice: no bare "1 + random" left
    const src = require('fs').readFileSync(__dirname + '/../gm.html', 'utf8') + require('fs').readFileSync(__dirname + '/../map.html', 'utf8');
    assert.deepStrictEqual(src.match(/[^0]1\+Math\.floor\(Math\.random\(\)[^)]*\)/g) || [], []);
    assert.deepStrictEqual(p.errs, []);
  },
  async map() {
    const db = database(), p = await open(db, {screen: 'desktop', gm: true}); await p.goto(BASE + 'map.html'); await p.waitForFunction(() => window.S !== undefined || typeof S !== 'undefined'); await p.waitForFunction(() => S.gm && S.meta && S.tokens.e0);
    assert.strictEqual(await p.evaluate(() => Dice3D.status), 'not started'); await spy(p);
    await p.evaluate(() => rollInits([S.tokens.e0], 'x')); const [[, d]] = await rolled(p, [20], 'initiative'); await p.waitForFunction(d => S.tokens.e0.init === d, d);
    await p.evaluate(() => { const t = S.tokens.e0; t.sheet = {abilities: [{n: 'Axe', t: 'atk', hit: 4, dmg: '2d6+2'}]}; sheetRoll(t, 0); }); assert.strictEqual((await rolled(p, null, 'attack'))[0][0], 20); await p.waitForFunction(() => /to hit/.test(S.lastRoll.txt));
    assert.deepStrictEqual(p.errs, []);
  },
};
(async () => { for (const [n, f] of Object.entries(tests)) if (!only || n === only) { await f(); console.log('ok   ' + n); } })()
  .catch(e => { console.error('FAIL ' + (e.stack || e)); process.exitCode = 1; }).finally(async () => { await close(); process.exit(); });
