// Small copies of the pictures (pics.js). Run: node tests/pictures.test.js
const assert = require('assert');
const {BASE, open, close, database} = require('./harness');
const SVG = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#a33"/></svg>`;

// A page with its pictures: copies = {bucket: {file: version}} that have a small copy; broken = copies that fail to load.
async function start(url, {copies = {}, todo = 0, broken = /^$/, faces = ['garrus-rook.png'], gm = false} = {}) {
  const page = await open(database(), {screen: 'desktop', gm, me: 'pal'}); page.got = []; page.made = 0;
  await page.exposeFunction('__names', () => faces);
  await page.context().route(/supabase\.co/, r => {
    const u = new URL(r.request().url()), p = u.pathname; const cors = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*'};
    if (/rpc\/small_pictures$/.test(p)) return r.fulfill({headers: cors, json: {have: copies, todo}});
    if (/functions\/v1\/small-pictures$/.test(p)) { page.made++; return r.fulfill({headers: cors, json: {done: page.made > todo ? null : 'item-images/x.png'}}); }
    const m = p.match(/object\/public\/(.+)$/); if (!m) return r.fulfill({headers: cors, json: []});
    page.got.push(m[1]); if (broken.test(m[1])) return r.fulfill({status: 404, headers: cors});
    const s = /\/s\//.test(m[1]) ? 512 : 1024; r.fulfill({contentType: 'image/svg+xml', headers: cors, body: SVG(s, s)});
  });
  // the fake client answers the picture lists with nothing: give it the portraits
  await page.addInitScript(() => { let s; Object.defineProperty(window, 'supabase', {configurable: true, get: () => s, set: v => { const mk = v.createClient; v.createClient = (...a) => { const c = mk(...a), rpc = c.rpc; c.rpc = async (n, x) => n === 'character_images' ? {data: await window.__names(), error: null} : rpc(n, x); return c; }; s = v; }}); });
  await page.goto(BASE + url); return page;
}
const V = {'character-images': {'garrus-rook.png': 7}};
const SMALL = 'character-images/s/garrus-rook.png.webp', FULL = 'character-images/garrus-rook.png';
const put = (page, px, fit = 'cover') => page.evaluate(async ([px, fit]) => { await RTM_PICS.ready; const i = document.createElement('img'); i.id = 'probe'; i.style.cssText = `position:fixed;left:0;top:0;width:${px}px;height:${px}px;object-fit:${fit}`;
  i.src = RTM_PICS.small('https://xpljuyatduvrbhiwfbwn.supabase.co/storage/v1/object/public/character-images/garrus-rook.png'); document.body.append(i); }, [px, fit]);
const wide = (page, w) => page.waitForFunction(w => { const i = document.querySelector('#probe'); return i.complete && i.naturalWidth === w; }, w);

const tests = {
  async 'a small picture on the page loads only the small copy, a large one ends up with the full picture'() {
    let page = await start('gm.html', {copies: V}); await put(page, 100); await wide(page, 512); await page.waitForTimeout(200); assert.deepStrictEqual(page.got, [SMALL]);
    page = await start('gm.html', {copies: V}); await put(page, 900, 'contain'); await wide(page, 1024); assert.deepStrictEqual(page.got, [SMALL, FULL]);
  },
  async 'no copy yet, or a broken copy: the full picture shows'() {
    let page = await start('gm.html'); await put(page, 100); await wide(page, 1024); assert.deepStrictEqual(page.got, [FULL]);
    page = await start('gm.html', {copies: V, broken: /\/s\//}); await put(page, 100); await wide(page, 1024);
  },
  async 'map tokens draw the small copy, and the full picture only when zoomed far in'() {
    const page = await start('map.html', {copies: V}); await page.waitForFunction(() => window.RTM_PORTRAITS && RTM_PORTRAITS.image({id: 'pal', name: 'Garrus'}));
    await page.waitForTimeout(300); assert.deepStrictEqual([...new Set(page.got)], [SMALL]);
    const e = await page.evaluate(async () => { const e = RTM_PORTRAITS.image({id: 'pal', name: 'Garrus'}); const near = RTM_PICS.sharp(e, 600) === e; const none = !e.big; RTM_PICS.sharp(e, 900); await new Promise(r => setTimeout(r, 400)); return [near, none, RTM_PICS.sharp(e, 900).naturalWidth]; });
    assert.deepStrictEqual(e, [true, true, 1024]); assert.deepStrictEqual(page.errs, []);
  },
  async 'a broken copy of a token picture falls back too'() {
    const page = await start('map.html', {copies: V, broken: /\/s\//}); await page.waitForFunction(() => { const e = window.RTM_PORTRAITS && RTM_PORTRAITS.image({id: 'pal', name: 'Garrus'}); return e && e.naturalWidth === 1024; });
  },
  async 'the GM screen has copies made for new uploads, and stops when none are left'() {
    const page = await start('gm.html', {gm: true, todo: 3}); await page.waitForTimeout(500);
    if (await page.isVisible('#lock')) await page.evaluate(() => unlock('TEST-TEST', '1234'));
    await page.waitForTimeout(1200); assert.strictEqual(page.made, 4);
    const none = await start('gm.html', {gm: true}); await none.waitForTimeout(500); if (await none.isVisible('#lock')) await none.evaluate(() => unlock('TEST-TEST', '1234'));
    await none.waitForTimeout(800); assert.strictEqual(none.made, 0); assert.deepStrictEqual(page.errs, []);
  },
};
(async () => {
  let bad = 0; for (const [n, fn] of Object.entries(tests)) { try { await fn(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 1500)); } }
  console.log(bad ? bad + ' failed' : 'all passed'); process.exitCode = bad ? 1 : 0; await Promise.race([close(), new Promise(r => setTimeout(r, 3000))]); process.exit();
})();
