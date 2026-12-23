// The character panel: one drawer, and nothing lost in it. Run: node tests/drawer.test.js [ipad|iphone|desktop]
// PARTY=/path/to/party_list.json runs the parity check on real characters too (an array of {id, data}).
const assert = require('assert');
const {BASE, open, close, database, clone} = require('./harness');
const SCREEN = process.argv[2] || 'ipad';
const until = async (fn, what, ms = 8000) => { const t = Date.now(); for (;;) { let v; try { v = await fn(); } catch (e) {} if (v) return v; if (Date.now() - t > ms) throw new Error('Timed out: ' + what); await new Promise(r => setTimeout(r, 60)); } };
const frame = (page, re) => until(() => page.frames().find(f => re.test(f.url())), 'frame ' + re);

// Every action on screen, as "action|its data". Links that manage the character (level up, print, remove…) stay on the full sheet.
const collect = () => {
  const SKIP = new Set(['go', 'shtab', 'levelup', 'managepw', 'edit', 'savefile', 'printsheet', 'dice3d', 'dice3dsnd', 'askdel', 'aim', 'pnclose', 'spclose']);
  const out = new Set();
  const read = () => {
    document.querySelectorAll('#app [data-act]').forEach(e => { const {act, ...d} = e.dataset; if (!SKIP.has(act)) out.add(act + '|' + Object.keys(d).filter(k => k !== 'lit').sort().map(k => k + '=' + d[k]).join(',')); });
    document.querySelectorAll('#app [data-st]').forEach(e => out.add('field|' + e.dataset.st));
  };
  const go = () => { render(); read(); };
  const tabs = [...document.querySelectorAll('.sh-tab')].map(b => b.dataset.v).filter(t => !['vox', 'codex', 'notes', 'ctl'].includes(t));
  for (const t of tabs) { S.shTab = t; S.spOpen = null; go();
    if (t === 'spells') for (const s of [...document.querySelectorAll('[data-act=spopen]')].map(e => e.dataset.sp)) { S.spOpen = s; go(); } S.spOpen = null; }
  for (const r of ['short', 'long']) { S.rest = r; go(); } S.rest = null; render();
  return [...out];
};

const tests = {
  async 'the panel has every action the full sheet has'() {
    const extra = process.env.PARTY ? JSON.parse(require('fs').readFileSync(process.env.PARTY, 'utf8')) : [];
    const db = database(); db.chars.push(...(extra.party_list || extra));
    db.chars.forEach(c => { c.data.state = c.data.state || {}; c.data.state.inv = c.data.state.inv || []; }); // a starting kit gets random ids on every load
    const page = await open(db, {screen: SCREEN}); await page.goto(BASE + 'guide.html');
    for (const c of db.chars) {
      const load = async (url) => { await page.evaluate(u => { document.body.innerHTML = '<iframe id="t" style="width:480px;height:900px"></iframe>'; document.getElementById('t').src = u; }, url);
        const f = await until(() => page.frames().find(x => x !== page.mainFrame() && x.url().endsWith(url)), url);
        await until(() => f.evaluate(() => !!document.querySelector('.sh-tab')), c.id + ' sheet'); return f; };
      const full = await (await load('index.html#sheet-' + c.id).catch(async () => { const f = await until(() => page.frames()[1], 'sheet'); await until(() => f.evaluate(() => !!document.querySelector('.sh-tab')), c.id + ' full sheet'); return f; })).evaluate(collect);
      const player = new Set(await (await load('index.html?panel=' + c.id)).evaluate(collect));
      const gm = new Set(await (await load('index.html?panel=' + c.id + '&gm=lo')).evaluate(collect));
      assert(full.length > 30, 'the full sheet listed only ' + full.length + ' actions');
      assert.deepStrictEqual(full.filter(k => !player.has(k)), [], c.data.src.name + ': missing from the player panel');
      // the GM's Corruption and Insanity buttons are on the Controls tab instead
      assert.deepStrictEqual(full.filter(k => !gm.has(k) && !/^(meter|ladreveal)\|/.test(k)), [], c.data.src.name + ': missing from the GM panel');
    }
    assert.deepStrictEqual(page.errs, []);
  },
  async 'a player runs a companion like their own character'() {
    const db = database(); const page = await open(db, {screen: SCREEN, me: 'pal'}); await page.goto(BASE + 'map.html');
    await until(() => page.evaluate(() => !!S.tokens['pc-ftr'] && !!S.chars.ftr), 'map');
    assert.deepStrictEqual(await page.evaluate(() => ['pal', 'ftr', 'bar', 'brd'].map(id => !!actChar(S.tokens['pc-' + id]))), [true, true, false, false], 'only their own token and the companion they were given');
    await page.evaluate(() => openAct('ftr')); const f = await frame(page, /panel=ftr/);
    await until(() => f.evaluate(() => !!document.querySelector('.sh-tab')), 'panel');
    const st = () => db.chars.find(c => c.id === 'ftr').data.state;
    const tabs = await f.evaluate(() => [...document.querySelectorAll('.sh-tab')].map(b => b.dataset.v));
    assert.deepStrictEqual(tabs, ['loadout', 'powers', 'stims', 'gear', 'skills'], 'no GM Controls tab for players');
    await f.click('[data-v=skills]'); await f.fill('#hpamt', '7'); await f.click('[data-act=hpadj][data-d="-1"]');
    await until(() => st().hp === 37, 'damage saved');
    await f.click('[data-act=insp]'); await until(() => st().insp === true, 'inspiration saved');
    await f.click('[data-act=how][data-kind=save]'); await until(() => f.evaluate(() => !!S.how), 'save roll opens'); await f.evaluate(() => { S.how = null; drawHow(); });
    await f.click('[data-act=restask][data-v=long]'); await f.click('[data-act=restdo][data-v=long]'); await until(() => st().hp === 44, 'long rest saved');
    await f.click('[data-v=loadout]'); await f.click('.aim-b'); await until(() => page.evaluate(() => !!ACT.aim), 'targeting starts');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'a caster casts from the panel and the slot is spent'() {
    const db = database(); const page = await open(db, {screen: SCREEN, me: 'brd'}); await page.goto(BASE + 'map.html');
    await until(() => page.evaluate(() => !!S.chars.brd), 'map'); await page.evaluate(() => openAct('brd'));
    const f = await frame(page, /panel=brd/); await f.click('[data-v=spells]'); await f.click('[data-act=spopen][data-sp="Healing Word"]');
    await f.click('.spd [data-act=spcast]'); await until(() => Object.values(db.chars.find(c => c.id === 'brd').data.state.slots || {}).some(n => n > 0), 'slot spent');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'GM screen: one drawer, with corruption and backstory'() {
    const db = database(); const page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'gm.html');
    const map = await frame(page, /map\.html/); await until(() => map.evaluate(() => S.gm && !!S.chars.ftr), 'map');
    await until(() => page.evaluate(() => !!(G.data && mapToks()['pc-ftr'] && G.chars.length)), 'GM data');
    await page.evaluate(() => pickFromMap('pc-ftr')); const f = await frame(page, /panel=ftr/);
    await until(() => page.evaluate(() => PF.rdy), 'drawer ready');
    assert.strictEqual(await map.evaluate(() => { openAct('ftr'); return document.querySelector('#act').hidden; }), true, 'no second drawer inside the map');
    assert.strictEqual(await f.evaluate(() => document.querySelector('.sh-tab').dataset.v), 'ctl');
    await f.click('[data-v=ctl]'); await until(() => page.isVisible('#dBody [data-act]'), 'controls show');
    await controls(page.mainFrame(), db);
    assert.deepStrictEqual(page.errs, []);
  },
  async 'GM on the full-screen map: same controls'() {
    const db = database(); const page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'map.html');
    await until(() => page.evaluate(() => S.gm && !!S.chars.ftr), 'map');
    await page.evaluate(() => { S.sel = 'pc-ftr'; openAct('ftr'); changed(); }); const f = await frame(page, /panel=ftr/);
    await f.click('[data-v=ctl]'); const c = await frame(page, /gm\.html\?pc=ftr/); await until(() => c.isVisible('#dBody [data-act]'), 'controls show');
    assert.strictEqual(page.frames().filter(x => /map\.html/.test(x.url())).length, 1, 'no second map loaded');
    await controls(c, db);
    await page.evaluate(() => { S.sel = 'pc-pal'; openAct('pal'); changed(); }); await until(() => c.evaluate(() => G.drawer.id === 'pal'), 'controls follow the token');
    await page.evaluate(() => { S.sel = 'e0'; changed(); }); assert.strictEqual(await page.evaluate(() => document.querySelector('#act').hidden), true, 'an enemy closes the character panel');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'GM Codex: NPCs, full version and as players see them'() {
    const db = database(); db.gm.npcs.push({id: 'n2', name: 'Zed Unmet', met: false, faction: 'Test Guild', status: 'alive', notes: 'PUBLIC-NOTE', secret: 'ZED-SECRET', stats: 'ZED-STATS'});
    const page = await open(db, {screen: SCREEN, gm: true}); await page.goto(BASE + 'gm.html'); await until(() => page.evaluate(() => !!G.data), 'GM data');
    await page.click('[data-act=tab][data-v=codex]'); await page.click('[data-act=cxview][data-v=npcs]'); await until(() => page.isVisible('#nxQ'), 'NPCs view');
    const names = () => page.evaluate(() => [...document.querySelectorAll('#nxBody .cdx-tn b')].map(b => b.textContent));
    assert((await names()).includes('Zed Unmet') && (await names()).includes('Captain Talia'), 'full version lists everyone');
    await page.fill('#nxQ', 'zed-secret'); assert.deepStrictEqual(await names(), ['Zed Unmet'], 'full version searches secrets');
    await page.click('#nxBody [data-id=n2]'); await until(() => page.isVisible('.nx-bar'), 'NPC page opens');
    const body = () => page.innerText('#dBody'); assert(/ZED-SECRET/.test(await body()) && /ZED-STATS/.test(await body()));
    await page.click('#dBody [data-act=nxas][data-v=pl]'); await until(() => page.isVisible('#dBody .kw-box'), 'player card');
    assert(/PUBLIC-NOTE/.test(await body()) && !/ZED-SECRET|ZED-STATS/.test(await body()) && /can’t see this card yet/.test(await body()));
    assert.deepStrictEqual(await names(), [], 'the player view leaves out unmet people and never searches secrets');
    await page.click('#drawer .dh [data-act=dclose]'); await page.fill('#nxQ', ''); assert.deepStrictEqual(await names(), ['Captain Talia'], 'only met people');
    await page.click('#nxBody [data-id=n1]'); await until(() => page.isVisible('#dBody .kw-box'), 'card');
    const card = await page.innerHTML('#dBody .kw-box'); assert(!/SECRET-TEXT|GM-ONLY-TEXT/.test(card));
    const pl = await open(db, {screen: SCREEN, me: 'pal'}); await pl.goto(BASE + 'index.html#sheet-pal'); await until(() => pl.evaluate(() => !!document.querySelector('.sh-tab')), 'sheet');
    await pl.click('.sh-tab[data-v=codex]'); await until(() => pl.isVisible('.cdx-v [data-v=people]'), 'Codex tab'); await pl.click('.cdx-v [data-v=people]');
    await until(() => pl.isVisible('.cdx-t[data-id=n1]'), 'person tile'); await pl.click('.cdx-t[data-id=n1]'); await until(() => pl.isVisible('.cdx-side .kw-box'), 'player card');
    const mine = (await pl.innerHTML('.cdx-side .kw-box')).replace(/<button class="kw-x"[^]*?<\/button>/, '');
    assert.strictEqual(card, mine, 'the GM player view is the same card players get');
    assert.deepStrictEqual(page.errs.concat(pl.errs), []);
  },
  async 'players never get the GM side'() {
    const db = database(); const page = await open(db, {screen: SCREEN, me: 'pal'}); await page.goto(BASE + 'gm.html'); await page.waitForTimeout(600);
    assert(await page.isVisible('#lock'), 'the GM screen asks for the PIN');
    await page.goto(BASE + 'map.html'); await until(() => page.evaluate(() => !!S.chars.ftr), 'map'); await page.evaluate(() => openAct('ftr')); await frame(page, /panel=ftr/);
    assert(!page.frames().some(f => /gm\.html/.test(f.url())));
    for (const f of page.frames()) assert(!/SECRET-TEXT|GM-ONLY-TEXT/.test(await f.content()));
  },
};
async function controls(c, db) {
  const ch = () => db.chars.find(x => x.id === 'ftr').data.state;
  await c.locator('#dBody .gmm.cor button', {hasText: '+10'}).click(); await until(() => ch().corruption === 10, 'corruption saved');
  await c.locator('#dBody .gmm.ins button', {hasText: '+1'}).first().click(); await until(() => ch().insanity > 0, 'insanity saved');
  await c.locator('#dBody [data-act=pccond][data-c=Prone]').click(); await until(() => (ch().cond || []).includes('Prone'), 'condition saved');
  await c.locator('#dBody .npc-story input[type=checkbox]').check(); await until(() => db.gm.npcs[0].story[0].on, 'reveal saved');
  await until(() => JSON.stringify(db.known).includes('She was a Sister once.'), "reveal reached the players' Codex");
  assert(!/GM-ONLY-TEXT|SECRET-TEXT/.test(JSON.stringify(db.known)), 'GM notes stay out of the Codex');
  await c.locator('#dBody [data-act=dnpc]').click(); await until(() => c.evaluate(() => G.drawer.type === 'npc'), 'NPC page opens');
}
(async () => {
  const only = process.env.ONLY; let bad = 0;
  await Promise.all(Object.entries(tests).filter(([n]) => !only || n.includes(only)).map(async ([n, fn]) => { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }));
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
