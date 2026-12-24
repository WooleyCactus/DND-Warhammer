// iPhone Duo: the open and folded layouts, and folding never loses your place. Run: node tests/duo.test.js
const assert = require('assert');
const {BASE, open, close, database} = require('./harness');
const POSES = {side: [867, 669, {bottom: 34}], sideOld: [867, 587, {}], up: [669, 951, {top: 82, bottom: 34}], shut: [466, 678, {right: 84, bottom: 20}], safariSide: [951, 543, {}], safariUp: [669, 825, {}], safariShut: [382, 580, {}]};
const PAGES = [['gm.html', {gm: true}], ['map.html', {gm: true}], ['map.html', {me: 'pal'}], ['index.html#sheet-pal', {me: 'pal'}], ['guide.html', {}]];

async function duo(url, opts, pose = 'side') {
  const page = await open(database(), {screen: 'duo', ...opts});
  const cdp = await page.context().newCDPSession(page);
  page.hold = async p => { const [width, height, insets] = POSES[p]; await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets}); await cdp.send('Emulation.setDeviceMetricsOverride', {width, height, screenWidth: 466, screenHeight: 678, deviceScaleFactor: 1, mobile: true}); if (page.url() !== 'about:blank') { await page.waitForFunction(w => document.documentElement.clientWidth === w, width); await page.waitForTimeout(100); await page.waitForFunction(() => !RTM_DUO.moving); await page.waitForTimeout(150); } };
  await page.hold(pose); await page.goto(BASE + url);
  await page.waitForFunction(() => document.querySelector('.ctab, .sh-tab, #toc') || (typeof S !== 'undefined' && S.tokens && S.tokens['pc-pal']));
  return page;
}
const box = (page, sel) => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return {l: r.left, t: r.top, r: r.right, b: r.bottom, h: r.height, w: r.width}; }, sel);
const done = async page => { assert.deepStrictEqual(page.errs, []); await page.context().close(); };

const tests = {
  async 'every page fits the width in every pose'() {
    await Promise.all(PAGES.map(async ([url, opts]) => {
      const page = await duo(url, opts);
      for (const p of Object.keys(POSES)) { await page.hold(p);
        for (const v of url === 'gm.html' ? ['tonight', 'quests', 'log', 'map'] : []) { await page.evaluate(v => document.querySelector(`.ctab[data-v=${v}]`).click(), v); await page.waitForTimeout(80);
          const [a, b] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]); assert(a <= b, `${v} ${p}: scrolls sideways (${a} > ${b})`); }
        const [sw, w, cls] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth, document.documentElement.className]);
        assert(sw <= w, `${url} ${p}: scrolls sideways (${sw} > ${w})`);
        assert(cls.includes('duo-' + (/shut/i.test(p) ? 'shut' : /up/i.test(p) ? 'up' : 'side')), `${url} ${p}: got "${cls}"`); }
      await done(page);
    }));
  },
  async 'GM, open: the whole map is on screen and stays there while the party scrolls'() {
    const page = await duo('gm.html', {gm: true});
    for (const p of ['side', 'sideOld', 'up', 'safariSide', 'safariUp']) { await page.hold(p); await page.evaluate(() => scrollTo(0, 0)); const h = POSES[p][1];
      const a = await box(page, '#mapf'); assert(a.t >= 0 && a.b <= h, `${p}: map runs ${a.t}-${a.b} of ${h}`); assert(a.h > h * .4, `${p}: map only ${a.h} tall`);
      await page.evaluate(() => scrollTo(0, 500)); const b = await box(page, '#mapf'); assert(b.t >= 0 && b.b <= h, `${p}: map scrolled away (${b.t}-${b.b})`);
      if (/side/i.test(p)) assert((await box(page, '.colL')).l >= a.r, p + ': the party is not beside the map'); }
    await page.hold('side'); const w = (await box(page, '#mapf')).w; await page.click('#bigBtn'); assert((await box(page, '#mapf')).w > w + 200, '⤢ gives the map the full width');
    await done(page);
  },
  async 'folding on the map keeps the map, unfolding brings it back'() {
    const page = await duo('gm.html', {gm: true}); await page.evaluate(() => scrollTo(0, 400));
    await page.evaluate(() => { window.stay = true; document.querySelector('#mapf').contentWindow.stay = true; });
    await page.hold('shut'); const a = await box(page, '#ctabs'); const hdr = await box(page, '#hdr'); assert(a.t >= hdr.b - 1 && a.t < hdr.b + 30, 'folded: the map is not at the top (' + a.t + ')');
    assert(await page.evaluate(() => document.querySelector('#cmd').parentNode === document.body));
    await page.hold('side'); const b = await box(page, '#mapf'); assert(b.t >= 0 && b.b <= 669);
    assert(await page.evaluate(() => window.stay && document.querySelector('#mapf').contentWindow.stay), 'nothing reloaded');
    await done(page);
  },
  async 'folding keeps your place in the guide, the session page and the sheet'() {
    const spot = async (page, sel, i) => { await page.evaluate(([s, i]) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); scrollBy(0, r.top - innerHeight * .36 + 5); }, [sel, i]); await page.waitForTimeout(250);
      for (const p of ['shut', 'up', 'side', 'shut', 'side']) { await page.hold(p); const [t, h] = await page.evaluate(([s, i]) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); return [r.top, document.documentElement.clientHeight]; }, [sel, i]); assert(t > 0 && t < h * .75, `${sel} ${p}: ended up at ${Math.round(t)} of ${h}`); } };
    await Promise.all([
      (async () => { const page = await duo('guide.html', {}); await spot(page, 'main h2', 8); await done(page); })(),
      (async () => { const page = await duo('gm.html', {gm: true}); await page.click('.ctab[data-v=tonight]'); await spot(page, '.rs-st', 5); await done(page); })(),
      (async () => { const page = await duo('index.html#sheet-pal', {me: 'pal'}); await spot(page, '.sh-r2', 0); await done(page); })(),
    ]);
  },
  async 'folded: nothing sits under the clock column'() {
    for (const [url, opts, sel] of [['gm.html', {gm: true}, '#pParty'], ['index.html#sheet-pal', {me: 'pal'}, '.sh-r1'], ['guide.html', {}, 'main h1'], ['map.html', {me: 'pal'}, '#role']]) { const page = await duo(url, opts, 'shut'); assert((await box(page, sel)).r <= 466 - 84, url); await done(page); }
    const page = await duo('gm.html', {gm: true}, 'shut'); await page.click('#pParty .pcs [data-act]'); await done(page);
  },
  async 'the home screen style is set on the Duo only, and other devices get no Duo layout'() {
    for (const screen of ['duo', 'iphone', 'ipad', 'desktop']) { const page = await open(database(), {screen, gm: true}); await page.goto(BASE + 'gm.html');
      const [style, cls] = await page.evaluate(() => [document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]').content, document.documentElement.className]);
      assert.strictEqual(style, screen === 'duo' ? 'black-translucent' : 'black', screen); assert.strictEqual(/duo/.test(cls), screen === 'duo', screen); await done(page); }
  },
};
(async () => {
  const r = await Promise.all(Object.entries(tests).map(([n, f]) => f().then(() => console.log('ok   ' + n), e => { console.error('FAIL ' + n + '\n     ' + e.message); return 1; })));
  if (r.some(Boolean)) process.exitCode = 1;
  await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
