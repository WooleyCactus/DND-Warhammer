// The GM's Scams tab: opens, rolls in place, keeps the Suspicion clock, and its fight wave works. Run: node tests/hustles.test.js [desktop|ipad|duo]
const assert = require('assert');
const {BASE, open, close, database} = require('./harness');
const screen = process.argv[2] || 'desktop';
(async () => {
  const db = database(), page = await open(db, {screen, gm: true});
  await page.goto(BASE + 'gm.html');
  await page.waitForSelector('.ctab');
  const click = async s => { await page.waitForSelector(s, {state: 'attached'}); await page.evaluate(s => document.querySelector(s).click(), s); };
  await click('.ctab[data-v=hustles]');
  const box = page.locator('#pHustles');
  assert(await box.isVisible()); assert(await page.locator('#pTonight').isHidden());
  // every "(dN)" table has N rows, and its button lights up exactly one of them
  const rolls = await box.locator('.rs-h button[data-act=rsroll]').count();
  assert(rolls >= 5, 'roll tables: ' + rolls);
  assert.deepStrictEqual(await page.evaluate(() => rsRolls(RTM_HUSTLES).filter(r => r.n !== rsDie(r.h)).map(r => r.h)), []);
  for (let i = 0; i < rolls; i++) await page.evaluate(i => document.querySelectorAll('#pHustles .rs-h button[data-act=rsroll]')[i].click(), i);
  await page.waitForFunction(n => document.querySelectorAll('#pHustles .rs-roll').length === n, rolls);
  assert.strictEqual(await box.locator('.hit').count(), rolls);
  // Suspicion lives with the Pressure clocks, stays inside 0..6 and is saved
  const susp = () => page.evaluate(() => G.data.story.clocks.filter(c => c.id === 'ck-deposit').map(c => c.filled));
  await click('[data-act=hustleclock]'); assert.deepStrictEqual(await susp(), [0]);
  await click('[data-act=hustleclock][data-d="-1"]'); assert.deepStrictEqual(await susp(), [0]);
  for (let i = 0; i < 8; i++) await click('[data-act=hustleclock][data-d="1"]');
  assert.deepStrictEqual(await susp(), [6]);
  await page.waitForFunction(() => /6 \/ 6/.test(document.querySelector('#pHustles h2').textContent));
  // the quest and its Voxes arrive once
  assert(await page.evaluate(() => G.data.quests.filter(q => q.id === 'q-deposit').length === 1 && G.data.voxReady.filter(v => /^ds-/.test(v.id)).length === 7));
  // Tonight's session is untouched and still rolls its own tables
  await click('.ctab[data-v=tonight]'); await page.waitForSelector('#pTonight .rs-h button[data-act=rsroll]'); await click('#pTonight .rs-h button[data-act=rsroll]');
  await page.waitForFunction(() => document.querySelectorAll('#pTonight .rs-roll').length === 1);
  // move-in day: two mobs for two characters, on the flophouse street
  const wave = await page.evaluate(() => { const w = FF_WAVES.flophouse.find(w => w.id === 'buyers'); return w && w.spawn.every(g => RTM_BESTIARY.byId[g.id]); });
  assert(wave);
  if (process.env.SHOT) { await page.evaluate(() => document.querySelectorAll('.toast').forEach(t => t.remove())); await click('.ctab[data-v=hustles]'); await page.waitForTimeout(400); await page.screenshot({path: process.env.SHOT}); }
  await page.waitForTimeout(1500);
  assert(db.gm.story.clocks.some(c => c.id === 'ck-deposit' && c.filled === 6), 'clock not saved');
  assert.deepStrictEqual(page.errs, []);
  console.log('ok   scams tab, ' + screen);
})().catch(e => { console.error('FAIL ' + e.message); process.exitCode = 1; }).finally(async () => { await close(); process.exit(); });
