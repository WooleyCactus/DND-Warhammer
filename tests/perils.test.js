// The d100 Perils of the Warp table (perils.js), the sheet's roll and the guide's ranges. Run: node tests/perils.test.js [ipad|iphone|desktop]
const assert = require('assert');
const fs = require('fs'), path = require('path');
const {BASE, open, close, database} = require('./harness');
const SCREEN = process.argv[2] || 'ipad';
const load = f => { const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))(w); return w; };
const {RTM_PERILS: P} = load('perils.js'), {list} = load('bestiary-data.js').RTM_BESTIARY_DATA;

const tests = {
  async '100 different results, and the bands cover 1 to 100 with no gaps'() {
    assert.strictEqual(P.rows.length, 100);
    for (const k of ['n', 't']) assert.strictEqual(new Set(P.rows.map(r => r[k])).size, 100);
    let next = 1; for (const [a, b] of P.BANDS) { assert.strictEqual(a, next); next = b + 1; } assert.strictEqual(next, 101);
    P.rows.forEach((r, i) => assert.strictEqual(!!r.foes, i + 1 >= 86, `row ${i + 1}`));
  },
  async 'every creature is in the Bestiary under the name the row uses'() {
    for (const r of P.rows) for (const id of r.foes || []) { const m = list.find(x => x.id === id); assert(m, id); assert(r.t.includes(m.name), `${r.n}: ${m.name}`); }
  },
  async 'a failed check on the sheet rolls d100 and shows that row'() {
    const page = await open(database(), {screen: SCREEN}); await page.goto(BASE + 'guide.html');
    await page.evaluate(() => { document.body.innerHTML = '<iframe src="index.html?panel=brd" style="width:480px;height:800px"></iframe>'; });
    const f = await (await page.waitForSelector('iframe')).contentFrame(); await f.click('.sh-tab[data-v=spells]');
    for (const n of [1, 50, 100]) {
      await f.evaluate(n => { const q = [0, (n - 0.5) / 100]; Math.random = () => q.length ? q.shift() : 0.5; }, n); // a natural 1 on the save, then n
      await f.click('[data-act=perils]'); const out = await f.textContent('.perils-out');
      assert(out.includes(`(d100) ${n}: ${P.rows[n - 1].n}. ${P.rows[n - 1].t}`), out);
      assert.strictEqual(await f.evaluate(() => document.querySelectorAll('#dice .die:first-child .rm').length), 0, 'the save die is not counted in the d100 total');
    }
    assert.deepStrictEqual(page.errs, []);
  },
  async 'the guide shows the ranges but none of the 100 results'() {
    const page = await open(database(), {screen: SCREEN}); await page.goto(BASE + 'guide.html');
    await page.waitForSelector('#powers', {state: 'attached'});
    const text = await page.evaluate(() => document.querySelector('#guide').textContent);
    for (const b of P.BANDS) assert(text.includes(b[2]), b[2]);
    for (const r of P.rows) assert(!text.includes(r.t), r.n);
    assert.deepStrictEqual(page.errs, []);
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
