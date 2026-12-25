// Dario Vell stays hard to catch before the wedding: nothing players see gives him away, and the rewritten dinner reaches a log on either older text.
// Run: node tests/dario.test.js [desktop|ipad]
const assert = require('assert'), fs = require('fs'), path = require('path');
const {BASE, open, close, database} = require('./harness');
const SCREEN = process.argv[2] || 'desktop', SHOTS = process.env.SHOTS;
const load = (f, g) => new Function('window', fs.readFileSync(path.join(__dirname, '..', f), 'utf8') + ';return ' + g)({});
const NPCS = load('footfall-npcs.js', 'FOOTFALL_NPCS'), V = load('quest-briefs.js', 'window.RTM_QUEST_GM')['q-vell'];
const npc = n => NPCS.find(x => x.name === n);
const until = async (fn, what, ms = 8000) => { const t = Date.now(); for (;;) { let v; try { v = await fn(); } catch (e) {} if (v) return v; if (Date.now() - t > ms) throw new Error('Timed out: ' + what); await new Promise(r => setTimeout(r, 60)); } };
// The payoff line as it stood in the first and second shipped versions
const PAY = x => `- **Ally:** 10% off on the Spine, 2 soldiers on loan once a week, rumours from every bar on the street.\n- **Proving Dario is Choir:** Vell's full support against the Choir: ${x} 1,000 Thrones "for my son's life".`;
const PAY1 = PAY('his soldiers help clear the singing room, and he pays'), PAY2 = PAY('he puts his soldiers at their disposal and pays');

const tests = {
  async 'catching Dario is DC 20 and only when a player asks'() {
    assert(!/automatic for Antonio|DC 14/.test(V.checks)); assert.strictEqual((V.checks.split('### Catching Dario')[1].match(/DC 20/g) || []).length, 5);
    assert(!/three notes/.test(V.scenes.split('### 3')[1].split('Don\'t say')[0])); assert(!V.steps.some(s => /Dario/.test(s)));
    assert(!/Bram|Choir/.test(npc('Teska Vane').lever + npc('Signora Pell Hask').lever)); assert(!/hymn|three notes/i.test(npc('Dario Vell').look));
  },
  async 'both older texts get the new one, GM edits stay'() {
    for (const [rev, pay] of [[undefined, PAY1], [2, PAY2]]) {
      const db = database(); db.gm.quests = [{id: 'q-vell', title: 'The sit-down with Don Vell', kind: 'personal', status: 'open', known: false, notes: 'my own note', gmRev: rev, steps: [{t: 'Notice Dario humming (telepathy DC 14)', done: false}], gm: {hook: 'KEVIN WROTE THIS', scenes: 'KEVIN CHANGED THIS', payoff: pay}}];
      db.gm.gmSeeded = ['q-vell'];
      db.gm.npcs.push({id: 't1', name: 'Teska Vane', loreKey: 'Teska Vane', lever: 'Has seen Dario Vell hand casino winnings to Bram in an alley.', look: 'KEVIN CHANGED HER LOOK'}); db.gm.loreSeeded = ['Teska Vane'];
      const page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'gm.html');
      const d = await until(() => page.evaluate(() => { const D = G.data, q = D && D.quests.find(x => x.id === 'q-vell'); return q && q.gmRev === 3 && JSON.parse(JSON.stringify({q, npcs: D.npcs})); }), 'migration');
      assert.strictEqual(d.q.gm.payoff, V.payoff); assert.strictEqual(d.q.gm.hook, 'KEVIN WROTE THIS'); assert.strictEqual(d.q.gm.scenes, 'KEVIN CHANGED THIS'); assert.strictEqual(d.q.notes, 'my own note');
      assert.deepStrictEqual(d.q.steps.map(s => s.t), V.steps);
      const t = d.npcs.find(n => n.id === 't1'); assert.strictEqual(t.lever, npc('Teska Vane').lever); assert.strictEqual(t.look, 'KEVIN CHANGED HER LOOK');
      assert.deepStrictEqual(page.errs, []);
    }
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
