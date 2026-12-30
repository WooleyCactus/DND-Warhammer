// The GM's Map / Tonight's session / Quest log / Session log tabs never scroll out of reach. Run: node tests/gm-tabs.test.js [ipad|iphone|desktop]
const assert = require('assert');
const {BASE, open, close, database} = require('./harness');
const SCREEN = process.argv[2] || 'ipad';
const SIZES = {ipad: [[1194, 790], [1080, 780], [834, 1150]], iphone: [[390, 664]], desktop: [[1440, 900], [1707, 850], [2560, 1305]]}[SCREEN];

async function check([width, height]) {
  const page = await open(database(), {screen: SCREEN, gm: true});
  await page.setViewportSize({width, height});
  await page.goto(BASE + 'gm.html');
  await page.waitForSelector('.ctab');
  // Clicks in the page: Playwright's own click nudges the scroll position first, which a finger doesn't
  const tab = v => ({click: () => page.evaluate(v => document.querySelector(`.ctab[data-v=${v}]`).click(), v)});
  const y = () => page.evaluate(() => scrollY);
  // Really on screen and not under the header: a tap in the middle of the Map tab lands on it
  const reachable = () => page.evaluate(() => { const b = document.querySelector('.ctab[data-v=map]'), r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b; });
  const at = `${SCREEN} ${width}x${height}: `;

  if (SCREEN === 'desktop') { // The map runs down to the bottom of the window, whatever its height
    const gap = await page.evaluate(() => innerHeight - document.querySelector('#vMap').getBoundingClientRect().bottom);
    assert(gap >= 0 && gap <= 16, at + 'the map does not end at the bottom of the window: ' + gap);
  }
  await tab('tonight').click();
  assert(await reachable(), at + 'Map tab is out of reach right after opening the session');
  await page.evaluate(() => document.querySelectorAll('.rs-sec')[5].scrollIntoView());
  const deep = await y();
  assert(deep > 2000, at + 'the page did not scroll');
  assert(await reachable(), at + 'Map tab is out of reach deep in the session');
  const [title, bar] = await page.evaluate(() => [document.querySelectorAll('.rs-st')[5].getBoundingClientRect().top, document.querySelector('#ctabs').getBoundingClientRect().bottom]);
  assert(title >= bar, at + 'the section title is hidden behind the tabs');

  await tab('map').click();
  assert(await page.locator('#mapf').isVisible(), at + 'Map tab did not show the map');
  const top = await page.evaluate(() => document.querySelector('#vMap').getBoundingClientRect().top);
  assert(top >= 0 && top < height / 2, at + 'the map is off screen: ' + top);

  await tab('tonight').click();
  assert(Math.abs(await y() - deep) < 5, at + 'lost the place in the session');
  await tab('tonight').click();
  assert(await y() < 1000, at + 'tapping the open tab did not go back to the top');
  assert(await reachable(), at + 'Map tab is out of reach at the top');
  assert.deepStrictEqual(page.errs, []);
}
Promise.all(SIZES.map(check)).then(() => console.log('ok   GM tabs, ' + SCREEN)).catch(e => { console.error('FAIL ' + e.message); process.exitCode = 1; }).finally(async () => { await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit(); });
