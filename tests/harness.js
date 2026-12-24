// Runs the real pages in Chromium with a fake Supabase: no network, nothing touches the live party.
const {chromium, devices} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'https://app.test/';
const TYPES = {html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', svg: 'image/svg+xml'};
const CODE = 'TEST-TEST', PIN = '1234';
const clone = x => JSON.parse(JSON.stringify(x));

const generate = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'mapgen.js'), 'utf8') + ';window.g=generate;')(w); return w.g; })();
const baseSrc = (() => { const s = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); const a = s.indexOf('function testCharSrc(){'), b = s.indexOf('function ensureTestChar');
  return new Function('ORIGIN_FEATS', s.slice(a, b) + ';return testCharSrc();')({savageattacker: ['Savage', 'Savage', '']}); })();

function character(id, name, player, over = {}, state = {}, extra = {}) {
  return {id, data: {src: {...clone(baseSrc), name, player, features: '', ...over}, choices: {homeworld: 'void', crewRole: 'militant'}, state, createdAt: 1, ...extra}};
}
function party() {
  const inv = [{id: 'g1', name: 'Frag grenade', qty: 3, cat: 'grenade'}, {id: 'g2', name: 'Medi-kit', qty: 2, cat: 'gear'}, {id: 'g3', name: 'Stimm', qty: 2, cat: 'stim'}];
  return [
    character('pal', 'Garrus', 'Gabe', {}, {inv}),
    character('brd', 'Antonio', 'Izzi', {classes: [{cls: 'bard', level: 6, sub: 'College of Lore'}], spells: ['Vicious Mockery', 'Healing Word', 'Thunderwave', 'Hold Person', 'Fireball', 'Bless'], shield: false, armor: 'Leather'}, {}),
    character('ftr', 'Captain Talia', 'GM (NPC)', {classes: [{cls: 'fighter', level: 7, sub: 'Battle Master'}], spells: [], opts: {order: '', maneuvers: ['precision', 'rally', 'riposte'], masteries: ['longsword'], metamagic: [], invocations: []}}, {inv: clone(inv)}, {ctrl: 'pal'}),
    character('bar', 'Gaius', 'GM (NPC)', {classes: [{cls: 'barbarian', level: 5, sub: 'Path of the Berserker'}], spells: [], shield: false}, {}),
  ];
}
function database(chars = party()) {
  const meta = generate('ship', 40, 28, '7'); meta.live = true; meta.init = {on: false, order: [], turn: 0, round: 1};
  const tokens = {};
  chars.forEach((c, i) => { tokens['pc-' + c.id] = {id: 'pc-' + c.id, charId: c.id, kind: 'pc', name: c.data.src.name, x: meta.start.x + i % 2, y: meta.start.y + (i >> 1), size: 1}; });
  tokens.e0 = {id: 'e0', kind: 'foe', name: 'Ganger', x: meta.start.x + 2, y: meta.start.y, size: 1, hp: 11, maxHp: 11, ac: 12};
  const comp = chars.find(c => /npc/i.test(c.data.src.player) && c.data.src.classes[0].cls === 'fighter') || chars[0];
  const npcs = [{id: 'n1', name: comp.data.src.name, met: true, companion: true, attitude: 1, status: 'alive', notes: 'A captain.', secret: 'SECRET-TEXT',
    story: [{id: 's1', t: 'Old habit', gm: 'GM-ONLY-TEXT', pl: 'She was a Sister once.', on: false}]}];
  return {chars, meta, tokens, gm: {npcs, factions: [], sessions: [], quests: []}, known: {}, saves: []};
}
function rpc(db, name, a) {
  const gm = a.p_pin === PIN;
  switch (name) {
    case 'party_list': return db.chars;
    case 'party_save': { const {_auth, ...d} = a.p_data; db.saves.push(a.p_id); const c = db.chars.find(x => x.id === a.p_id); if (c) c.data = d; else db.chars.push({id: a.p_id, data: d}); return null; }
    case 'map_claim_gm': return gm;
    case 'map_get': return {meta: db.meta, tokens: db.tokens, has_pin: true, gm};
    case 'map_token_put': db.tokens[a.p_token.id] = a.p_token; return null;
    case 'map_save_meta': if (!gm) throw new Error('Wrong PIN'); db.meta = a.p_meta; return null;
    case 'map_token_del': delete db.tokens[a.p_id]; return null;
    case 'gm_get': if (!gm) throw new Error('Wrong PIN'); return {data: db.gm, updated_at: '1'};
    case 'gm_save': if (!gm) throw new Error('Wrong PIN'); db.gm = a.p_data; return '1';
    case 'codex_known_get': return db.known;
    case 'codex_known_set': if (!gm) throw new Error('Wrong PIN'); db.known = a.p_data; return null;
    case 'session_log_get': return {data: {}};
    case 'chart_get': case 'shopfront_get': return null;
    default: return [];
  }
}
// window.supabase for every page and frame; broadcasts really reach the other pages, as they do live.
const FAKE = `window.supabase={createClient:()=>({
 rpc:async(n,a)=>{const r=JSON.parse(await window.__rpc(n,JSON.stringify(a||{})));return r.error?{data:null,error:new Error(r.error)}:{data:r.data,error:null};},
 channel(name){const bc=new BroadcastChannel(name),on=[];bc.onmessage=e=>on.forEach(([f,fn])=>f.event===e.data.event&&fn({payload:e.data.payload}));
  const c={on:(t,f,fn)=>{on.push([f,fn]);return c;},subscribe:cb=>{cb&&setTimeout(()=>cb('SUBSCRIBED'),10);return c;},send:m=>{bc.postMessage({event:m.event,payload:JSON.parse(JSON.stringify(m.payload||{}))});},unsubscribe(){bc.close();}};return c;},
 removeChannel(){},storage:{from:()=>({getPublicUrl:()=>({data:{publicUrl:''}})})}})};`;

// iPhone Duo as an installed app: the phone reports the folded screen's size in every pose
const DUO = {...devices['iPhone 13'], viewport: {width: 867, height: 669}, screen: {width: 466, height: 678}};
const SCREENS = {duo: DUO, ipad: devices['iPad Pro 11 landscape'], iphone: devices['iPhone 13'], desktop: {viewport: {width: 1440, height: 900}}};
let browser;
async function open(db, {screen = 'ipad', gm = false, me = ''} = {}) {
  browser = browser || await chromium.launch();
  const ctx = await browser.newContext(SCREENS[screen]);
  await ctx.exposeFunction('__rpc', (n, a) => { try { return JSON.stringify({data: rpc(db, n, JSON.parse(a))}); } catch (e) { return JSON.stringify({error: e.message}); } });
  await ctx.addInitScript(([code, pin, gm, me]) => {
    localStorage.setItem('rtm.party.code', code);
    if (gm) localStorage.setItem('rtm.map.pin.' + code, pin);
    localStorage.setItem('rtm.map.role.' + code, gm ? 'gm' : me);
    localStorage.setItem('rtm.dice3d', '0');
  }, [CODE, PIN, gm, me]);
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url());
    if (/supabase-js/.test(u.href)) return r.fulfill({contentType: 'text/javascript', body: FAKE});
    if (u.origin + '/' !== BASE) return r.abort();
    const f = path.join(ROOT, u.pathname === '/' ? 'index.html' : u.pathname);
    if (!fs.existsSync(f)) return r.fulfill({status: 404});
    r.fulfill({contentType: TYPES[f.split('.').pop()] || 'application/octet-stream', body: fs.readFileSync(f)});
  });
  ctx.setDefaultTimeout(8000);
  const page = await ctx.newPage(); page.errs = []; page.on('pageerror', e => page.errs.push(e.message));
  return page;
}
const close = () => browser && browser.close();
module.exports = {BASE, open, close, database, party, clone};
