// Item pictures in the gear, grenade and stim lists, and which powers are marked PERILS. Run: node tests/gear-pictures.test.js [ipad|iphone|desktop]
const assert = require('assert');
const fs = require('fs'), path = require('path');
const {BASE, open, close, database} = require('./harness');
const SCREEN = process.argv[2] || 'ipad';
const PNG = fs.readFileSync(path.join(__dirname, '..', 'img/icon/favicon-192.png'));

async function panel(tab, {items = [], state = {}, names = []} = {}) {
  const db = database(); const c = db.chars.find(x => x.id === 'brd');
  c.data.state = {...state, inv: items.map(([name, cat], i) => ({id: 'i' + i, name, cat, qty: 1}))};
  const page = await open(db, {screen: SCREEN});
  await page.context().route(/supabase\.co/, r => {
    const u = new URL(r.request().url()), at = +u.searchParams.get('offset') || 0;
    if (/item_images$/.test(u.pathname)) return r.fulfill({json: names.slice(at, at + 1000)}); // like the live server: never more than 1000 at once
    if (/item-images\//.test(u.pathname)) return r.fulfill({contentType: 'image/png', body: PNG});
    return r.abort();
  });
  await page.goto(BASE + 'guide.html');                                      // the panel only runs inside another page
  await page.evaluate(() => { document.body.innerHTML = '<iframe src="index.html?panel=brd" style="width:480px;height:800px"></iframe>'; });
  const f = await (await page.waitForSelector('iframe')).contentFrame(); await f.click(`.sh-tab[data-v=${tab}]`);
  f.errs = page.errs; return f;
}
const shown = (page, sel) => page.waitForFunction(s => { const i = document.querySelector(s); if (!i) return false; i.scrollIntoView(); return i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 20; }, sel);
const marked = page => page.evaluate(() => [...document.querySelectorAll('.spb-row')].filter(r => r.querySelector('.perils')).map(r => r.dataset.sp).sort());

const tests = {
  async 'gear rows and grenade cards show the picture, or the icon when there is none'() {
    const o = {items: [['Tar grenade', 'grenade'], ['Oddment', 'gear']], names: ['targrenade.png']};
    let page = await panel('gear', o); await shown(page, '.gi-row img[src$="/targrenade.png"]');
    assert.strictEqual(await page.evaluate(() => document.querySelectorAll('.gcats .gi-row .gw-ic:not(.pic) svg').length), 1);
    page = await panel('loadout', o); await shown(page, '.kit img[src$="/targrenade.png"]');
    assert.deepStrictEqual(page.errs, []);
  },
  async 'pictures past the first 1000 are found'() {
    const names = [...Array.from({length: 1000}, (_, i) => `aaa${i}.png`), 'webgrenade.png'];
    const page = await panel('gear', {items: [['Web grenade', 'grenade']], names}); await shown(page, '.gi-row img[src$="/webgrenade.png"]');
  },
  async 'only a cast that risks Perils is marked'() { // a level 6 bard: highest slot is 3rd
    let page = await panel('spells'); assert.deepStrictEqual(await marked(page), ['Fireball']);
    await page.click('.spb-tabs [data-v="3"]'); assert((await marked(page)).includes('Healing Word'), 'a level 1 power cast with the highest slot is marked');
    await page.click('.spb-tabs [data-v="1"]'); assert.deepStrictEqual(await marked(page), []);
    await page.click('[data-act=spopen][data-sp="Healing Word"]');
    assert.deepStrictEqual(await page.evaluate(() => [...document.querySelectorAll('.spd [data-act=spcast]')].map(b => /Perils/.test(b.textContent))), [false, false, true]);
    page = await panel('spells', {state: {corruption: 29}}); assert.deepStrictEqual(await marked(page), ['Fireball']);
    page = await panel('spells', {state: {corruption: 30}}); assert.deepStrictEqual(await marked(page), ['Bless', 'Fireball', 'Healing Word', 'Hold Person', 'Thunderwave']);
    assert.deepStrictEqual(page.errs, []);
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(`${SCREEN}: ${bad ? bad + ' failed' : 'all passed'}`); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
