/* Buildings and landmarks on the hub and dungeon overview maps: small structures standing on the corridor map, with a glowing
 * door tile in front; walk up to the door and the GM can take the party inside (the building's own map). Used by isomap.js and map.html.
 * Ways on into the next map of a dungeon (a door, stair or tug) work the same but have no building: just the glowing tiles and a sign.
 * They are f.exits in the map data (kind 'exit', built with m.exit; gm: true = only the GM sees it), and are read from there, not from the
 * saved map, so a map that was already loaded has them too.
 * Buildings come from the map data: meta.structs = [{id, k: kind, n: name ('' = scenery, no sign), x, y, w, h: footprint in squares,
 *   v: which look, for kinds with several, b: which way a ship's bow points ('n'|'e'|'s'|'w'), z: height in ft, m: [[x, y, side]] door tiles (side 'n'|'e'|'s'|'w' = the wall the door is in), to: key of the map inside, at: [x, y] where that map is entered,
 *   take: item id the party can carry off, i: one line players may read}]
 * Built in tools/footfall_maps.py (m.struct). A solid building's squares are walls ('#'), so moves, range and line of sight need nothing new;
 * a footprint over other terrain (a market stall on low cover) only changes how those squares look.
 *
 *   RTM_STRUCT.list(m)                 the map's structures and exits
 *   RTM_STRUCT.links(m)                the maps the party can go on to from here, one {s, f} per map (through an exit where there is one)
 *   RTM_STRUCT.icon(s)                 its sign symbol
 *   RTM_STRUCT.draw(c, g, m, s, z0, a) draw it in the isometric view (c in base px, g = RTM_ISO.geo, z0 = floor height, a = opacity)
 *   RTM_STRUCT.mat(c, g, s, d, z)      a door tile, isometric      RTM_STRUCT.flat(c, P, s)   the building and its door tiles seen from above
 *   RTM_STRUCT.outline(g, m, s)        its silhouette in base px   RTM_STRUCT.top(g, m, s)    where its sign goes (base px)
 *   RTM_STRUCT.hides(g, m, s, x, y, by) is something on square x,y (drawn from base-px y `by` down to its foot) behind it?
 *   RTM_STRUCT.at(g, m, bx, by)        the structure under a base-px point (nearest first)
 *   RTM_STRUCT.door(m, x, y, size)     the structure or exit whose door tile the token at x,y stands on
 *   RTM_STRUCT.drop(m, x, y)           is this square an open drop (a berth: see room.drop in tools/footfall_maps.py)?   RTM_STRUCT.overDrop(m, s): does ship s hang over one?
 *   RTM_STRUCT.hubOf(key)              {f, s}: the overview map and building that lead into map `key`
 *   RTM_STRUCT.back(meta)              the same for the loaded map, with the door the party used, or null when it isn't inside anything
 *   RTM_STRUCT.trip(code, meta, tokens, key, s)   GM: leave the loaded map for map `key` through building s (or out again: s = null).
 *       Remembers the map being left (rooms opened, enemies, waves) on this device for 12 hours, and returns {meta, npcs, at, fresh}:
 *       the map to save, the tokens it had last time, the square to arrive at (null = the map's start), fresh = first visit.
 */
(function(){
// roof/wall = main colours (the flat view uses the roof), glow = lights and sign ring
const K={
 tavern:{ic:'🍺',wall:'#6b4a2c',roof:'#8d2f24',glow:'#ffcf6a'},turret:{ic:'🔫',wall:'#5d6468',roof:'#7d868b',glow:'#ffb347'},
 tent:{ic:'👁',wall:'#4b2f63',roof:'#6b3f8f',glow:'#7ff0d0'},forge:{ic:'⚔',wall:'#54504c',roof:'#3f3a38',glow:'#ff7a2a'},
 chapel:{ic:'🕯',wall:'#7a7264',roof:'#38465c',glow:'#ffd98a'},bank:{ic:'⚖',wall:'#cfc9b8',roof:'#b9b2a0',glow:'#fff2c4'},
 ork:{ic:'👊',wall:'#7a3b20',roof:'#5d3a1e',glow:'#9be04a'},wreck:{ic:'🔧',wall:'#8a2f22',roof:'#a33a28',glow:'#ffb347'},
 lander:{ic:'🚩',wall:'#6a4a32',roof:'#7d5638',glow:'#9be04a'},scrap:{ic:'⚙',wall:'#6a5a44',roof:'#7a6a4e',glow:'#ffd06a'},
 crane:{ic:'⚓',wall:'#a87a22',roof:'#c4922c',glow:'#ffd06a'},ship:{ic:'🚀',wall:'#4d5a68',roof:'#63727f',glow:'#7fc6ff'},
 tug:{ic:'🪝',wall:'#a8742a',roof:'#c08a34',glow:'#ffd06a'},barge:{ic:'🌾',wall:'#6a4a30',roof:'#7d5a3a',glow:'#ffd98a'},launch:{ic:'💰',wall:'#e9dfc4',roof:'#f1e8d0',glow:'#8affd8'},
 pilgrim:{ic:'🕯',wall:'#6d675c',roof:'#4a5262',glow:'#ffd98a'},hulk:{ic:'👊',wall:'#7a3320',roof:'#93402a',glow:'#9be04a'},post:{ic:'⛓',wall:'#5a5344',roof:'#6b6250',glow:'#e0b050'},
 gantry:{ic:'',wall:'#a87a22',roof:'#c4922c',glow:'#ffd06a'},office:{ic:'📋',wall:'#4d6a64',roof:'#5c7d76',glow:'#ffd98a'},
 flop:{ic:'🛏',wall:'#5a5048',roof:'#3d3630',glow:'#ff8ac0'},stack:{ic:'🛏',wall:'#4a5254',roof:'#363d3f',glow:'#8fe3ff'},
 den:{ic:'🎲',wall:'#3a2240',roof:'#562a5e',glow:'#ff5ad0'},hatch:{ic:'⬇',wall:'#4a463e',roof:'#2a2824',glow:'#ffb347'},
 guns:{ic:'💰',wall:'#e9dfc4',roof:'#f1e8d0',glow:'#8affd8'},cart:{ic:'',wall:'#5a4a3a',roof:'#8a5a34',glow:'#ffd98a'},
 stall:{ic:'',wall:'#6b5434',roof:'#b0552e',glow:'#ffd98a'},
 bar:{ic:'🍸',wall:'#3a2a1c',roof:'#c9a24a',glow:'#c08bff'},fallen:{ic:'',wall:'#8a6a2a',roof:'#b8933f',glow:'#ffe09a'},
 clarity:{ic:'🧪',wall:'#26242c',roof:'#c9a24a',glow:'#c08bff'},motto:{ic:'',wall:'#26242c',roof:'#302d37',glow:'#ffe6a0'},
 statue:{ic:'',wall:'#8a6a2a',roof:'#c9a24a',glow:'#ffe09a'},fountain:{ic:'',wall:'#2a2830',roof:'#c9962e',glow:'#ffe09a'},pod:{ic:'🎟',wall:'#8a6424',roof:'#c9962e',glow:'#9fe0ff'},
 banner:{ic:'🚩',wall:'#4a3524',roof:'#a3231c',glow:'#9be04a'},
 cradle:{ic:'📡',wall:'#3c4a4c',roof:'#4d6064',glow:'#7ff0d0'},throne:{ic:'👑',wall:'#8a6a2a',roof:'#c9a24a',glow:'#c08bff'},
 medicae:{ic:'🚑',wall:'#d9dcd8',roof:'#aeb6b8',glow:'#ff5a5a'},medship:{ic:'',wall:'#e4e4de',roof:'#c9cdcb',glow:'#ff5a5a'},desk:{ic:'',wall:'#d9dcd8',roof:'#eceee9',glow:'#ff5a5a'},
 ticket:{ic:'',wall:'#3a3f42',roof:'#5a6164',glow:'#ff5a5a'},saint:{ic:'',wall:'#cfcabd',roof:'#e6e1d4',glow:'#ff5a5a'},bed:{ic:'',wall:'#8d9698',roof:'#d5dad8',glow:'#9fe0ff'},
 optable:{ic:'',wall:'#7b8588',roof:'#aab4b6',glow:'#c8f4ff'},lockers:{ic:'',wall:'#6b777b',roof:'#7f8b8f',glow:'#9fe0ff'},crib:{ic:'',wall:'#aab4b6',roof:'#d5dad8',glow:'#ffb070'},pipe:{ic:'',wall:'#5f8a98',roof:'#8fc4d4',glow:'#9fe0ff'},lift:{ic:'🛗',wall:'#aab4b6',roof:'#7f8b8f',glow:'#ff5a5a'},
 crawler:{ic:'',wall:'#7a6a3a',roof:'#a08a3e',glow:'#ffb347'},command:{ic:'📋',wall:'#4a5446',roof:'#5c6a54',glow:'#ffd98a'},horns:{ic:'',wall:'#3a4042',roof:'#6b757a',glow:'#ff7a5a'},
 exit:{ic:'🚪',wall:'#3b4448',roof:'#8fe3ff',glow:'#8fe3ff'},
 core:{ic:'☢',wall:'#3b4448',roof:'#556066',glow:'#58d8ff'},spiral:{ic:'🌀',wall:'#8a6a2a',roof:'#c9a24a',glow:'#ffe09a'}};
const kind=s=>K[s.k]||K.scrap;
const DIR={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
const LIST=new WeakMap();
function list(m){if(!m)return[];const b=Array.isArray(m.structs)?m.structs:[],was=LIST.get(m);if(was&&was.b===b&&was.t===m.title)return was.all;
 const f=m.exits?m:typeof FOOTFALL_MAPS!=='undefined'&&FOOTFALL_MAPS.find(q=>q.name===m.title&&q.w===m.w&&q.h===m.h),x=f&&f.exits||[],all=x.length?b.concat(x):b;
 if(m.structs)LIST.set(m,{b,t:m.title,all});return all;}
const isExit=s=>s.k==='exit';
const rgb=c=>{if(c[0]!=='#')return c.match(/[\d.]+/g).map(Number);const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255];};
const sh=(c,k)=>{const a=rgb(c),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(a[0])},${f(a[1])},${f(a[2])})`;};
const al=(c,a)=>{const v=rgb(c);return`rgba(${v[0]},${v[1]},${v[2]},${a})`;};
// which way a map direction points in the turned view
const turn=(rot,d)=>rot===0?d:rot===1?[-d[1],d[0]]:rot===2?[-d[0],-d[1]]:[d[1],-d[0]];
function rect(g,s){const a=g.fw(s.x,s.y),b=g.fw(s.x+s.w,s.y+s.h);return{u0:Math.min(a[0],b[0]),v0:Math.min(a[1],b[1]),u1:Math.max(a[0],b[0]),v1:Math.max(a[1],b[1])};}
function baseZ(m,s){if(!m||!m.elev)return 0;let e=0;for(let y=s.y;y<s.y+s.h;y++)for(let x=s.x;x<s.x+s.w;x++)e=Math.max(e,(parseInt(m.elev[y*m.w+x]||'0',36)||0)*5);return e;}

/* A pen for one structure: everything in turned (u,v) squares and feet above its floor. The two faces you see are 'v' (front left)
   and 'u' (front right); along a face, a runs 0..1 from left to right on screen. */
function pen(c,g,z0){
 const P=(u,v,z)=>g.P(u,v,z0+z);
 const poly=(pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke();}};
 const line=(a,b,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw||1;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
 const D={P,poly,line,c,g,
  box(r,a,b,col,o){o=o||{};poly([P(r.u0,r.v1,a),P(r.u1,r.v1,a),P(r.u1,r.v1,b),P(r.u0,r.v1,b)],sh(col,.62));poly([P(r.u1,r.v0,a),P(r.u1,r.v1,a),P(r.u1,r.v1,b),P(r.u1,r.v0,b)],sh(col,.82));
   poly([P(r.u0,r.v0,b),P(r.u1,r.v0,b),P(r.u1,r.v1,b),P(r.u0,r.v1,b)],o.top||sh(col,1.15));if(o.trim){const q=[P(r.u0,r.v1,b),P(r.u1,r.v1,b),P(r.u1,r.v0,b)];c.strokeStyle=o.trim;c.lineWidth=o.lw||1.4;c.beginPath();c.moveTo(...q[0]);c.lineTo(...q[1]);c.lineTo(...q[2]);c.stroke();}},
  // sloped roof: footprint r at height a, shrinking by iu / iv squares on each side at height b
  hip(r,a,b,iu,iv,col,trim){const t={u0:r.u0+iu,v0:r.v0+iv,u1:r.u1-iu,v1:r.v1-iv};
   poly([P(r.u0,r.v0,a),P(r.u1,r.v0,a),P(t.u1,t.v0,b),P(t.u0,t.v0,b)],sh(col,1.05));poly([P(r.u0,r.v0,a),P(r.u0,r.v1,a),P(t.u0,t.v1,b),P(t.u0,t.v0,b)],sh(col,.95));
   poly([P(r.u0,r.v1,a),P(r.u1,r.v1,a),P(t.u1,t.v1,b),P(t.u0,t.v1,b)],sh(col,.78),trim,1);poly([P(r.u1,r.v0,a),P(r.u1,r.v1,a),P(t.u1,t.v1,b),P(t.u1,t.v0,b)],sh(col,1),trim,1);
   poly([P(t.u0,t.v0,b),P(t.u1,t.v0,b),P(t.u1,t.v1,b),P(t.u0,t.v1,b)],sh(col,1.2),trim,1);},
  F:(r,f,a,z)=>f==='v'?P(r.u0+a*(r.u1-r.u0),r.v1,z):P(r.u1,r.v1-a*(r.v1-r.v0),z),
  fq(r,f,a0,a1,z0,z1,fill,stroke,lw){poly([D.F(r,f,a0,z0),D.F(r,f,a1,z0),D.F(r,f,a1,z1),D.F(r,f,a0,z1)],fill,stroke,lw);},
  len:(r,f)=>f==='v'?r.u1-r.u0:r.v1-r.v0,
  // a row of lit windows on both faces, about one every `step` squares; `skip(f,a)` leaves a gap for the door
  wins(r,z0,z1,step,glow,o){o=o||{};for(const f of['v','u']){const L=D.len(r,f),n=Math.max(1,Math.floor(L/step)),hw=(o.w||.42)/L/2;
    for(let i=0;i<n;i++){const a=(i+.5)/n;if(o.skip&&o.skip(f,a,hw))continue;const lit=!o.dark||((i*7+z0*3+(f==='u'?5:0))%o.dark)!==0;
     D.fq(r,f,a-hw,a+hw,z0,z1,lit?sh(glow,f==='v'?.85:1):'#17130f',o.frame||'rgba(10,8,6,.8)',1);
     if(lit&&o.arch){const q=D.F(r,f,a,z1);c.fillStyle=sh(glow,f==='v'?.85:1);c.beginPath();c.ellipse(q[0],q[1],hw*L*g.IW*.5,g.IH*.16,0,0,7);c.fill();}}}},
  ell:(u,v,z,rr,fill,stroke,lw)=>{const q=P(u,v,z);c.beginPath();c.ellipse(q[0],q[1],rr*g.IW/Math.SQRT2,rr*g.IH/Math.SQRT2,0,0,7);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke();}},
  cyl(u,v,rr,a,b,col,topCol,trim){const q=P(u,v,a),t=P(u,v,b),rx=rr*g.IW/Math.SQRT2,ry=rr*g.IH/Math.SQRT2;const gr=c.createLinearGradient(q[0]-rx,0,q[0]+rx,0);gr.addColorStop(0,sh(col,.5));gr.addColorStop(.65,sh(col,1.05));gr.addColorStop(1,sh(col,.75));
   c.fillStyle=gr;c.beginPath();c.ellipse(q[0],q[1],rx,ry,0,0,Math.PI);c.lineTo(t[0]-rx,t[1]);c.ellipse(t[0],t[1],rx,ry,0,Math.PI,0,true);c.closePath();c.fill();D.ell(u,v,b,rr,topCol||sh(col,1.2),trim,1.3);},
  dome(u,v,rr,z,hh,col){const q=P(u,v,z),rx=rr*g.IW/Math.SQRT2,ry=rr*g.IH/Math.SQRT2,H=Math.max(hh*g.ZPX,ry*1.45);const gr=c.createLinearGradient(q[0]-rx,0,q[0]+rx,0);gr.addColorStop(0,sh(col,.55));gr.addColorStop(.62,sh(col,1.25));gr.addColorStop(1,sh(col,.8));
   c.fillStyle=gr;c.beginPath();c.ellipse(q[0],q[1],rx,ry,0,0,Math.PI);c.ellipse(q[0],q[1],rx,H,0,Math.PI,0);c.closePath();c.fill();},
  glow(q,r,col,a){const gr=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);gr.addColorStop(0,al(col,a));gr.addColorStop(1,al(col,0));c.fillStyle=gr;c.beginPath();c.arc(q[0],q[1],r,0,7);c.fill();},
  smoke(u,v,z){for(let i=0;i<4;i++){const q=P(u,v,z+3+i*3.2);c.fillStyle=`rgba(150,140,130,${.3-i*.06})`;c.beginPath();c.arc(q[0]+i*4,q[1],g.IH*(.16+i*.07),0,7);c.fill();}}};
 return D;}
const inset=(r,a,b)=>({u0:r.u0+a,v0:r.v0+(b==null?a:b),u1:r.u1-a,v1:r.v1-(b==null?a:b)});
const mid=r=>[(r.u0+r.u1)/2,(r.v0+r.v1)/2];
// doors on the faces you can see: [{f, a}] (a = how far along the face)
function doors(g,s,r){const out=[];for(const d of s.m||[]){const t=turn(g.rot,DIR[d[2]]);const f=t[1]===1?'v':t[0]===1?'u':null;if(!f)continue;const q=g.fw(d[0]+.5,d[1]+.5);out.push({f,a:f==='v'?(q[0]-r.u0)/(r.u1-r.u0):(r.v1-q[1])/(r.v1-r.v0)});}return out;}
function doorway(D,r,ds,hh,col,glow){for(const d of ds){const L=D.len(r,d.f),w=.38/L;D.fq(r,d.f,d.a-w*1.3,d.a+w*1.3,0,hh+1,sh(col,.7),'rgba(0,0,0,.5)',1);D.fq(r,d.f,d.a-w,d.a+w,0,hh,'#1a120b');
  D.fq(r,d.f,d.a-w,d.a+w,0,hh*.96,al(glow,.75));D.fq(r,d.f,d.a-w*.08,d.a+w*.08,0,hh*.96,'rgba(20,12,6,.7)');const q=D.F(r,d.f,d.a,1);D.glow(q,D.g.IH*1.1,glow,.35);}}
const skipDoor=ds=>(f,a,hw)=>ds.some(d=>d.f===f&&Math.abs(d.a-a)<hw+.09);
// long axis of the footprint in the turned view
const longU=r=>(r.u1-r.u0)>=(r.v1-r.v0);
// position along the long axis (t 0..1) and across it (w 0..1)
const ax=(r,t,w)=>longU(r)?[r.u0+t*(r.u1-r.u0),r.v0+w*(r.v1-r.v0)]:[r.u0+w*(r.u1-r.u0),r.v0+t*(r.v1-r.v0)];
const sub=(r,t0,t1,w0,w1)=>{const a=ax(r,t0,w0),b=ax(r,t1,w1);return{u0:a[0],v0:a[1],u1:b[0],v1:b[1]};};

/* ---- shared details ---- */
const rng=n=>{let h=(n*2654435761)>>>0||1;return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296;};};
const FACES=['v','u'],HULL=['#5b5f60','#6b5a48','#74502f','#4d565c','#7a4630','#5a5348'];
const at2=(b,u,v,w,d)=>({u0:u-w/2,v0:v-(d==null?w:d)/2,u1:u+w/2,v1:v+(d==null?w:d)/2});
// welded hull plates with rivets and rust runs: what everything on Footfall is made of
function plates(D,r,z0,z1,seed,o){o=o||{};const R=rng(seed),cols=o.cols||HULL,c=D.c;for(const f of FACES){const L=D.len(r,f);for(let z=z0,row=0;z<z1-.4;row++){const zh=Math.min(z1,z+2+R()*1.8);let a=0;while(a<1){let b=Math.min(1,a+(.5+R()*1.1)/L);if(1-b<.3/L)b=1;
   D.fq(r,f,a,b,z,zh,sh(cols[Math.floor(R()*cols.length)],(f==='v'?.72:.95)*(.9+R()*.2)),'rgba(12,9,6,.55)',.9);
   c.fillStyle='rgba(225,205,170,.35)';for(const[x,y]of[[a+.09/L,zh-.35],[b-.09/L,zh-.35]]){const q=D.F(r,f,x,y);c.fillRect(q[0]-.6,q[1]-.6,1.2,1.2);}
   if(R()<.3){const x=a+(b-a)*R(),w=.06/L;D.fq(r,f,x-w,x+w,Math.max(z0,z-1.5),zh-.3,'rgba(150,72,28,.38)');}a=b;}z=zh;}}}
// draw flat on a wall: 20 units = one square along it, 4 units = one foot up; y runs down, the origin is (a, z)
function onWall(D,r,f,a,z,fn){const c=D.c,o=D.F(r,f,a,z),p=D.F(r,f,0,z),q=D.F(r,f,1,z),L=D.len(r,f)*20;c.save();c.transform((q[0]-p[0])/L,(q[1]-p[1])/L,0,D.g.ZPX/4,o[0],o[1]);fn(c);c.restore();}
function words(D,r,f,a,z,t,ft,col,o){o=o||{};onWall(D,r,f,a,z,c=>{c.font=`${o.w||900} ${ft*4}px ${o.font||"'Alegreya Sans SC','Arial Narrow',Impact,sans-serif"}`;c.textAlign='center';c.textBaseline='middle';const m=(o.max||D.len(r,f)*.94)*20;if(o.glow){c.shadowColor=o.glow;c.shadowBlur=8;}c.fillStyle=col;c.fillText(t,0,0,m);if(o.glow)c.fillText(t,0,0,m);});}
// a lit sign board along both walls you can see
function board(D,r,z0,z1,t,bg,col,o){o=o||{};for(const f of o.f||FACES){const T=Array.isArray(t)?t[f==='v'?0:1]:t;D.fq(r,f,o.a0||.04,o.a1||.96,z0,z1,bg,o.rim||col,1.4);words(D,r,f,((o.a0||.04)+(o.a1||.96))/2,(z0+z1)/2,T,(z1-z0)*.78,col,{glow:o.glow,max:D.len(r,f)*((o.a1||.96)-(o.a0||.04))*.92,font:o.font});}}
// a hanging string of little lamps
function lamps(D,a,b,n,sag,col){const c=D.c,at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*sag*D.g.IH];c.strokeStyle='rgba(20,14,8,.9)';c.lineWidth=1;c.beginPath();for(let i=0;i<=12;i++){const q=at(i/12);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.stroke();
 for(let i=1;i<n;i++){const q=at(i/n);D.glow([q[0],q[1]+2],6,Array.isArray(col)?col[i%col.length]:col,.6);dot(D,[q[0],q[1]+2],1.5,Array.isArray(col)?col[i%col.length]:col);}}
function dot(D,q,r,col){D.c.fillStyle=col;D.c.beginPath();D.c.arc(q[0],q[1],r,0,7);D.c.fill();}
function flag(D,q,h,w,l,col,mark){const c=D.c,I=D.g.IH;D.line(q,[q[0],q[1]-h*I],'#6a5a44',2.4);const x=q[0],y=q[1]-h*I;c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+w*I,y+.12*I);c.lineTo(x+w*.8*I,y+l*.55*I);c.lineTo(x+w*I,y+l*I);c.lineTo(x+w*.5*I,y+l*.86*I);c.lineTo(x,y+l*I);c.closePath();c.fill();if(mark){c.font=`900 ${l*.62*I}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f4ead0';c.fillText(mark,x+w*.42*I,y+l*.5*I);}}
const POSTERS=[['#b3262a','#ffe08a','DA LAST','WAAAGH'],['#141414','#e23a34','GROT','FLIX'],['#1f6b3c','#f4ead0','DRAFT','SQUIGZ'],['#c9a24a','#2a1408','JOIN','NOW']];
function poster(D,r,f,a,z,i){const p=POSTERS[i%4];onWall(D,r,f,a,z,c=>{c.rotate(((i*37)%7-3)*.02);c.fillStyle=p[0];c.fillRect(-6,-16,12,16);c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=.8;c.strokeRect(-6,-16,12,16);c.fillStyle=p[1];c.beginPath();c.arc(0,-10.5,3,0,7);c.fill();c.font='900 4px sans-serif';c.textAlign='center';c.fillText(p[2],0,-4.4,11);c.fillText(p[3],0,-.8,11);});}
function gun(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col;c.fillRect(-9,-1.6,13,3.2);c.fillRect(4,-.8,7,1.4);c.fillRect(8.6,-1.8,1,1);c.beginPath();c.moveTo(-9,-1.4);c.lineTo(-14,.2);c.lineTo(-14,4);c.lineTo(-9,1.6);c.fill();c.beginPath();c.moveTo(-1,1);c.lineTo(2.4,1);c.lineTo(3.6,6);c.lineTo(.6,6.4);c.fill();c.fillRect(-6,1,2,3.6);c.restore();}
function person(D,q,h,col,o){o=o||{};const c=D.c;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(q[0],q[1],h*.24,h*.1,0,0,7);c.fill();c.fillStyle=col;c.beginPath();c.moveTo(q[0]-h*.2,q[1]);c.lineTo(q[0]-h*.17,q[1]-h*.68);c.lineTo(q[0]+h*.17,q[1]-h*.68);c.lineTo(q[0]+h*.2,q[1]);c.fill();dot(D,[q[0],q[1]-h*.82],h*.15,o.head||'#c79a78');if(o.gun)D.line([q[0]-h*.22,q[1]-h*.3],[q[0]+h*.26,q[1]-h*.6],'#15181a',2);}
// a debtor's cage on its chain, hanging from q
function cage(D,q,drop,k){const c=D.c,I=D.g.IH,x=q[0],y=q[1]+drop*I,w=.26*I*k,h=.95*I*k;D.line(q,[x,y],'#8d8674',1.4);c.fillStyle='rgba(15,11,8,.55)';c.fillRect(x-w,y+h*.16,w*2,h);dot(D,[x-w*.1,y+h*.5],w*.36,'#b98d6a');c.fillStyle='#6b5a48';c.fillRect(x-w*.5,y+h*.64,w*.9,h*.46);D.line([x+w*.3,y+h*.7],[x+w*1.35,y+h*.86],'#b98d6a',1.6);
 c.strokeStyle='#c2ab7c';c.lineWidth=1.2;c.beginPath();for(let i=0;i<=4;i++){c.moveTo(x,y);c.quadraticCurveTo(x-w+i*w/2,y,x-w+i*w/2,y+h*.18);c.lineTo(x-w+i*w/2,y+h*1.16);}c.stroke();D.line([x-w,y+h*1.16],[x+w,y+h*1.16],'#c2ab7c',2.4);D.line([x-w,y+h*.18],[x+w,y+h*.18],'#c2ab7c',1.6);}
/* art deco, for the Lament */
const GOLD='#d8ad4e',GOLDL='#ffe6a0',NOIR='#1b1a20';
function rays(D,q,R,a0,a1,n,col,lw){for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n,k=i%2?.78:1;D.line([q[0]+Math.cos(t)*R*.34,q[1]+Math.sin(t)*R*.34],[q[0]+Math.cos(t)*R*k,q[1]+Math.sin(t)*R*k],col,lw||2);}}
// the Founder's gold eye
function eye(D,q,R,col){const c=D.c;c.fillStyle='#120e14';c.strokeStyle=col||GOLD;c.lineWidth=R*.15;c.beginPath();c.moveTo(q[0]-R,q[1]);c.quadraticCurveTo(q[0],q[1]-R*1.05,q[0]+R,q[1]);c.quadraticCurveTo(q[0],q[1]+R*.8,q[0]-R,q[1]);c.fill();c.stroke();dot(D,q,R*.33,col||GOLD);dot(D,q,R*.15,'#b07cff');c.beginPath();c.moveTo(q[0]-R*1.05,q[1]-R*.5);c.quadraticCurveTo(q[0],q[1]-R*1.45,q[0]+R*1.05,q[1]-R*.4);c.moveTo(q[0]-R*.12,q[1]+R*.42);c.lineTo(q[0]-R*.2,q[1]+R);c.moveTo(q[0]+R*.2,q[1]+R*.4);c.quadraticCurveTo(q[0]+R*.4,q[1]+R*1.1,q[0]+R*.85,q[1]+R*.8);c.stroke();}
// Castor Vey in brass, chin up, pointing at the future; q = his feet, h = height in px
function castor(D,q,h,lean){const c=D.c;c.save();c.translate(q[0],q[1]);if(lean){c.rotate(lean);c.scale(-1,1);}const g=c.createLinearGradient(-h*.2,0,h*.22,0);g.addColorStop(0,'#7a5a1e');g.addColorStop(.6,'#ecc766');g.addColorStop(1,'#a87f30');c.fillStyle=g;
 c.beginPath();c.moveTo(-h*.15,0);c.lineTo(-h*.12,-h*.44);c.lineTo(-h*.17,-h*.76);c.lineTo(h*.15,-h*.78);c.lineTo(h*.11,-h*.44);c.lineTo(h*.15,0);c.lineTo(h*.03,0);c.lineTo(0,-h*.36);c.lineTo(-h*.04,0);c.closePath();c.fill();
 c.beginPath();c.ellipse(h*.01,-h*.89,h*.085,h*.11,.25,0,7);c.fill();c.lineCap='round';c.strokeStyle='#e0b956';c.lineWidth=h*.075;c.beginPath();c.moveTo(h*.12,-h*.72);c.lineTo(h*.34,-h*.98);c.stroke();c.lineWidth=h*.035;c.beginPath();c.moveTo(h*.34,-h*.98);c.lineTo(h*.43,-h*1.08);c.stroke();c.strokeStyle='#a87f30';c.lineWidth=h*.07;c.beginPath();c.moveTo(-h*.14,-h*.72);c.lineTo(-h*.2,-h*.46);c.lineTo(-h*.08,-h*.42);c.stroke();
 c.strokeStyle='rgba(60,38,8,.7)';c.lineWidth=Math.max(.8,h*.015);c.beginPath();c.moveTo(-h*.05,-h*.77);c.lineTo(0,-h*.56);c.lineTo(h*.06,-h*.78);c.stroke();c.restore();}
const MOTTO='NO TITHE · NO PRIEST · NO THRONE';
const DECO="'Poiret One','Limelight','Century Gothic',Futura,sans-serif";
// black marble with gold veins and fluting
function marble(D,r,z0,z1,seed){const R=rng(seed);D.box(r,z0,z1,'#26242c',{trim:GOLD,lw:1.8,top:'#302d37'});for(const f of FACES){for(let i=0;i<D.len(r,f)*1.4;i++){let a=R(),z=z0+R()*(z1-z0);for(let j=0;j<3;j++){const b=Math.min(.99,a+.05*R()+.01),y=Math.max(z0,Math.min(z1,z+(R()-.5)*3));D.line(D.F(r,f,a,z),D.F(r,f,b,y),'rgba(216,173,78,.33)',.8);a=b;z=y;}}}}

/* ---- ships: little solid models, so they are ship-shaped from all four sides and from above ----
   A ship is built along its own length: t = squares from the stern (0) to the bow (L), w = squares off the centre line (+ is port, the ship's left),
   z = feet up. MODEL[kind](M, L, W, s) adds solids; ship3d turns them into faces, drops the ones facing away and paints from back to front. */
function flatPen(c,P){const D=pen(c,{P:(u,v,z)=>[u*P+(z||0)*P*.004,v*P-(z||0)*P*.012],IH:P*.62,IW:P*1.24,ZPX:P*.05},0);return D;}
function ship3d(D,rot,s,r,above){
 const c=D.c,d=turn(rot,DIR[s.b||'s']),a=[d[0],d[1]],p=[d[1],-d[0]],[cu,cv]=mid(r),L=d[0]?r.u1-r.u0:r.v1-r.v0,W=d[0]?r.v1-r.v0:r.u1-r.u0,out=[],E=above?[0,.05,1]:[1,1,1.11];
 const at=(t,w,z)=>[cu+a[0]*(t-L/2)+p[0]*w,cv+a[1]*(t-L/2)+p[1]*w,z],S=q=>D.P(q[0],q[1],q[2]),dep=q=>q[0]*E[0]+q[1]*E[1]+q[2]/5*E[2];
 const avg=l=>l.reduce((m,q)=>[m[0]+q[0]/l.length,m[1]+q[1]/l.length,m[2]+q[2]/l.length],[0,0,0]);
 const mix=(q,o,f)=>[q[0]+(o[0]-q[0])*f,q[1]+(o[1]-q[1])*f,q[2]+(o[2]-q[2])*f];
 function face(l,cen,col,o,deco){const g=avg(l);let nx=0,ny=0,nz=0;for(let i=0;i<l.length;i++){const q=l[i],e=l[(i+1)%l.length];nx+=(q[1]-e[1])*(q[2]+e[2])/5;ny+=(q[2]-e[2])/5*(q[0]+e[0]);nz+=(q[0]-e[0])*(q[1]+e[1]);}
  const m=Math.hypot(nx,ny,nz);if(m<1e-6)return;nx/=m;ny/=m;nz/=m;if(nx*(g[0]-cen[0])+ny*(g[1]-cen[1])+nz*(g[2]-cen[2])/5<0){nx=-nx;ny=-ny;nz=-nz;}if(nx*E[0]+ny*E[1]+nz*E[2]<=1e-4)return;
  const k=above?.55+.55*Math.max(0,nz)-(nx+ny)*.12:nx*nx*(nx>0?.84:.42)+ny*ny*(ny>0?.6:.5)+nz*nz*(nz>0?1.18:.3);
  out.push({d:dep(g)+(o.bias||0),f(){D.poly(l.map(S),o.lit?col:sh(col,k),o.trim||(o.lit?null:sh(col,k*.72)),o.lw||.8);if(deco)deco(l,k);}});}
 const M={L,W,at,S,D,I:D.g.IH,above,
  // a solid between two rings of [t,w,z] points; side i runs from point i to i+1. o.skin(i) = that side's colour, o.deco(i,quad,k) paints on it, o.a / o.b = end caps (false: open)
  solid(A,B,col,o){o=o||{};const X=A.map(q=>at(...q)),Y=B.map(q=>at(...q)),cen=avg(X.concat(Y)),n=X.length;for(let i=0;i<n;i++){const j=(i+1)%n;face([X[i],X[j],Y[j],Y[i]],cen,o.skin&&o.skin(i)||col,o,o.deco&&((l,k)=>o.deco(i,l,k)));}
   if(o.a!==false)face(X,cen,o.a||col,o.aLit?{...o,lit:1}:o);if(o.b!==false)face(Y,cen,o.b||col,o);},
  // a hull: rings one behind the other
  loft(R,col,o){o=o||{};for(let i=0;i<R.length-1;i++)M.solid(R[i],R[i+1],col,{...o,a:i?false:o.a,b:i<R.length-2?false:o.b,skin:o.skin&&(j=>o.skin(j,i)),deco:o.deco&&((j,l,k)=>o.deco(j,l,k,i))});},
  // eight-sided hull section: sides 1 port chine, 2 port side, 3 port shoulder, 4 deck, 5-7 the same to starboard, 0 keel
  ring:(t,h,z0,z1,w)=>{const H=z1-z0;w=w||0;return[[t,w-h*.5,z0],[t,w+h*.5,z0],[t,w+h,z0+H*.32],[t,w+h,z1-H*.2],[t,w+h*.76,z1],[t,w-h*.76,z1],[t,w-h,z1-H*.2],[t,w-h,z0+H*.32]];},
  box(t0,t1,w0,w1,z0,z1,col,o){o=o||{};const e=o.in||0,f=o.inw==null?e:o.inw;M.solid([[t0,w0,z0],[t1,w0,z0],[t1,w1,z0],[t0,w1,z0]],[[t0+e,w0+f,z1],[t1-e,w0+f,z1],[t1-e,w1-f,z1],[t0+e,w1-f,z1]],col,o);},
  tube(t0,t1,w,z,r0,r1,col,o){const R=(t,q)=>[...Array(10)].map((_,i)=>[t,w+Math.cos(i*.628)*q,z+Math.sin(i*.628)*q*5]);M.solid(R(t0,r0),R(t1,r1),col,o);},
  drum(t,w,q,z0,z1,q1,col,o){const R=(z,k)=>[...Array(10)].map((_,i)=>[t+Math.cos(i*.628)*k,w+Math.sin(i*.628)*k,z]);M.solid(R(z0,q),R(z1,q1),col,o);},
  spire(t,w,h,z0,z1,col,trim){M.box(t-h,t+h,w-h,w+h,z0,z1,col,{in:h*.96,trim,lw:.7});},
  turret(t,w,z,q,col,fwd){M.box(t-q,t+q,w-q*.8,w+q*.8,z,z+2,col,{in:q*.25,trim:'#c9b27a',lw:.7});const f=fwd===false?-1:1;for(const o of[-.32,.32])M.solid([[t,w+o*q-.06,z+1],[t,w+o*q+.06,z+1],[t,w+o*q+.06,z+1.6],[t,w+o*q-.06,z+1.6]],[[t+f*q*2.3,w+o*q-.05,z+1.3],[t+f*q*2.3,w+o*q+.05,z+1.3],[t+f*q*2.3,w+o*q+.05,z+1.8],[t+f*q*2.3,w+o*q-.05,z+1.8]],'#2f363b',{bias:.2});},
  // anything drawn flat at one spot (glows, smoke, an eagle)
  spot(t,w,z,f,bias){const q=at(t,w,z);out.push({d:dep(q)+(bias||0),f:()=>f(S(q))});},
  // lettering along a vertical side at w (side +1 port, -1 starboard), only when that side faces us
  text(t0,t1,w,z,ft,str,col,o){o=o||{};const sd=w<0?-1:1,n=[p[0]*sd,p[1]*sd];if(above||n[0]+n[1]<=0)return;const q=at((t0+t1)/2,w,z);out.push({d:dep(q)+(t1-t0)/2+(o.bias||.5),f(){let A=S(at(t0,w,z)),B=S(at(t1,w,z));if(A[0]>B[0])[A,B]=[B,A];const l=(t1-t0)*20;c.save();const m=S(q);c.transform((B[0]-A[0])/l,(B[1]-A[1])/l,0,D.g.ZPX/4,m[0],m[1]);c.font=`900 ${ft*4}px 'Alegreya Sans SC','Arial Narrow',Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';if(o.glow){c.shadowColor=o.glow;c.shadowBlur=8;}c.fillStyle=col;c.fillText(str,0,0,l*.96);c.restore();}});},
  quad(l,a0,a1,b0,b1,fill,stroke,lw){const q=(x,y)=>S(mix(mix(l[0],l[3],x),mix(l[1],l[2],x),y));D.poly([q(a0,b0),q(a1,b0),q(a1,b1),q(a0,b1)],fill,stroke,lw||.6);},
  // a row of lit windows on a quad (n of them, between b0 and b1 of its height)
  wins(l,n,b0,b1,col,dark){for(let i=0;i<n;i++)M.quad(l,(i+.25)/n,(i+.75)/n,b0,b1,dark&&(i*7+Math.round(l[0][2]*3+l[0][0]*5))%dark===0?'#15120f':col);}};
 MODEL[s.k](M,L,W,s);out.sort((x,y)=>x.d-y.d).forEach(q=>q.f());}
// plate colours for hull segment i, side j
const hullSkin=(cols,seed)=>(j,i)=>{const h=((i*73856093)^((j+3)*19349663)^(seed*83492791))>>>0;return cols[h%cols.length];};
// the docking claw's jaws, one from each pier
function jaws(M,t,w,z){for(const o of[-1,1]){const A=o*M.W/2,B=o*w,lo=Math.min(A,B),hi=Math.max(A,B);M.box(t-.55,t+.55,lo,hi,0,2.6,'#b8862a',{trim:'#f0c65a',lw:1});M.box(t-.8,t+.8,Math.min(B,B+o*.35),Math.max(B,B+o*.35),0,z,'#c4922c',{trim:'#f0c65a',lw:1,in:.15,inw:0,deco(i,l){for(let k=0;k<3;k++)M.quad(l,k*.36,k*.36+.16,0,1,'rgba(20,16,8,.7)');}});}}
const MODEL={
 // The Reckoner's Due: a small Imperial corvette, gothic stern castle and armoured prow. Her port engine is dead and leaking plasma,
 // and there's a hole blown in her port side (the explosion on the way in, Session 3).
 ship(M,L,W){const I=M.I,D=M.D,H=['#5d6b77','#53606c','#697682','#5a6671','#6a5a4c'],G='#c9a24a',k=L/17,T=t=>t*k,h=W/7;
  // engines
  M.loft([M.ring(T(1.1),2*h,2.5,12),M.ring(T(2.2),2.45*h,1.5,13.5),M.ring(T(5),2.35*h,1.5,13.5),M.ring(T(5.9),1.8*h,2.5,11.5)],'#56636f',{skin:hullSkin(H,3),trim:'rgba(18,22,26,.6)'});
  for(const[w,z,ok]of[[-1.45,6.6,1],[0,8.6,1],[1.45,6.6,0]]){M.tube(T(-.25),T(1.2),w*h,z,.78*h,.5*h,'#45403a',{a:ok?'#bfe6ff':'#1a120d',aLit:1,trim:'#8a7a5a'});if(ok)M.spot(T(-.3),w*h,z,q=>D.glow(q,I*1.5,'#58b8ff',.75),-.3);}
  M.spot(T(-.2),1.45*h,8,q=>{D.glow(q,I*1.1,'#ff7a2a',.6);for(let i=0;i<5;i++){D.c.fillStyle=`rgba(120,112,108,${.34-i*.055})`;D.c.beginPath();D.c.arc(q[0]+i*I*.16,q[1]-I*(.5+i*.55),I*(.26+i*.11),0,7);D.c.fill();}},3);
  // waist
  M.loft([5.6,6.9,8.2,9.5,10.8,12.1].map(t=>M.ring(T(t),1.85*h,2.5,11.5)),'#5d6b77',{skin:hullSkin(H,8),trim:'rgba(18,22,26,.6)',deco(j,l){if(j===3||j===5)M.wins(l,3,.3,.75,'#9fdcff',4);}});
  M.box(T(5.8),T(12.4),-.62*h,.62*h,11.5,13.4,'#6f7d89',{in:.2,trim:G});
  // gun decks
  for(const o of[-1,1]){const a=o*1.8*h,b=o*2.35*h;M.box(T(6.3),T(11.3),Math.min(a,b),Math.max(a,b),3.4,6.6,'#4a5560',{trim:G,lw:1,in:.12,inw:0});
   for(let i=0;i<5;i++){if(o>0&&(i===1||i===2))continue;const t=T(6.8+i);const c0=Math.min(b,b+o*.75*h),c1=Math.max(b,b+o*.75*h);M.box(t-.13,t+.13,c0,c1,4.5,5.4,'#272d31',{trim:'#6a7074',lw:.6});}}
  // the hole in her port side
  M.spot(T(8.4),2.4*h,6.2,q=>{const c=D.c,J=[[-1.1,.25],[-.7,-.5],[-.35,-.3],[-.05,-.95],[.35,-.45],[.8,-.75],[.75,-.05],[1.15,.35],[.5,.45],[.3,.9],[-.15,.5],[-.6,.8]],X=M.S(M.at(T(9.4),2.4*h,6.2)),Y=M.S(M.at(T(8.4),2.4*h,11.2)),e=[X[0]-q[0],X[1]-q[1]],f=[Y[0]-q[0],Y[1]-q[1]],pp=k=>J.map(([x,y])=>[q[0]+(e[0]*x*1.05-f[0]*y*.62)*k,q[1]+(e[1]*x*1.05-f[1]*y*.62)*k]);
   D.poly(pp(1.3),'rgba(14,10,8,.75)');D.poly(pp(1),'#0c0807','#8a4a22',1.6);D.poly(pp(.5),'#2a0f06');D.glow(q,I*1.2,'#ff6a1a',.5);D.glow([q[0]+e[0]*.3,q[1]+I*.2],I*.75,'#58d8ff',.75);
   for(const[x,n]of[[-.5,1.5],[.25,2.1],[.6,1.2]]){const a=[q[0]+e[0]*x,q[1]+e[1]*x+I*.15];D.line(a,[a[0],a[1]+I*n],'rgba(110,220,255,.75)',2);D.glow([a[0],a[1]+I*n],I*.3,'#58d8ff',.8);}},2.2);
  // armoured prow with the blade
  M.loft([M.ring(T(11.9),1.7*h,2.5,11.5),M.ring(T(12.4),2.25*h,.8,13.6),M.ring(T(13.9),2.05*h,.8,13.8)],'#7a6334',{trim:'#e8c66a',lw:1});
  M.loft([M.ring(T(13.9),1.95*h,1,13.4),M.ring(T(15.4),1.12*h,1.4,12.6),M.ring(T(16.95),.1,2.6,11.2)],'#8a7038',{trim:'#e8c66a',lw:1});
  M.solid([[T(13),-.12,13.4],[T(13),.12,13.4],[T(13.4),.12,17],[T(13.4),-.12,17]],[[T(17.2),-.05,9],[T(17.2),.05,9],[T(16.6),.05,12.4],[T(16.6),-.05,12.4]],'#b08c3c',{trim:'#ffe6a0'});
  for(const o of[-1,1])M.spot(T(14.6),o*1.62*h,8,q=>{const n=M.S(M.at(T(14.6),0,8));if(!M.above&&q[1]>n[1])eagle(D,q,I*.85);},1.2);
  // stern castle, spires, bridge
  const C='#74808b';
  M.box(T(1.7),T(5.6),-1.75*h,1.75*h,13.5,18,C,{in:.12,trim:G});
  const tier=(t0,t1,w,z0,z1,n,col)=>{M.box(T(t0),T(t1),-w*h,w*h,z0,z1,col,{in:.1,trim:G,lw:1});for(const o of[-1,1])for(let i=0;i<n;i++){const t=T(t0+.35+(t1-t0-.7)*(i+.5)/n),b=o*w*h;M.solid([[t-.15,b,z0+1],[t+.15,b,z0+1],[t+.15,b,z1-1.2],[t-.15,b,z1-1.2]],[[t-.15,b+o*.03,z0+1],[t+.15,b+o*.03,z0+1],[t+.15,b+o*.03,z1-1.2],[t-.15,b+o*.03,z1-1.2]],(i*5+z0)%7===0?'#1a1510':'#ffd98a',{lit:1,bias:.3});}
   for(let i=0;i<3;i++){const x=(i-1)*w*h*.6;M.solid([[T(t1),x-.16,z0+1],[T(t1),x+.16,z0+1],[T(t1),x+.16,z1-1.2],[T(t1),x-.16,z1-1.2]],[[T(t1)+.03,x-.16,z0+1],[T(t1)+.03,x+.16,z0+1],[T(t1)+.03,x+.16,z1-1.2],[T(t1)+.03,x-.16,z1-1.2]],'#ffd98a',{lit:1,bias:.3});}};
  tier(1.7,5.6,1.75,13.5,18,5,C);tier(2.2,5,1.2,18,22.5,4,'#7d8a96');
  M.box(T(2.7),T(4.9),-.85*h,.85*h,22.5,24,'#5d6b77',{trim:G});M.box(T(2.8),T(4.8),-.75*h,.75*h,24,26,'#7fd8ff',{lit:1,trim:'#1d2a33',lw:1});M.box(T(2.6),T(5),-.95*h,.95*h,26,27,'#68757f',{trim:G,in:.15});
  for(const t of[2,5.2])for(const o of[-1.5,1.5])M.spire(T(t),o*h,.26,18,26,'#8a96a1',G);M.spire(T(3.3),0,.3,27,37,'#97a3ad',G);
  M.turret(T(7.6),0,13.4,.72*h,'#74808b');M.turret(T(10.6),0,13.4,.72*h,'#74808b');
  // stern fins
  for(const o of[-1,1])M.solid([[T(1.4),o*2.3*h,6],[T(5),o*2.3*h,6],[T(5),o*2.3*h,7.4],[T(1.4),o*2.3*h,7.4]],[[T(.9),o*3.45*h,7],[T(2.8),o*3.45*h,7],[T(2.8),o*3.45*h,7.8],[T(.9),o*3.45*h,7.8]],'#4d5a66',{trim:G,lw:1});
  for(const o of[-1,1])M.text(T(2.1),T(5.3),o*2.42*h,8.6,2.5,'RECKONER’S DUE','#f0e6cc',{bias:.8});
  jaws(M,T(12.05),2.3*h,8);},
 // Ironjaw's tug, Old Biddy: a stubby brass thing with one big clamp arm
 tug(M,L,W){const I=M.I,D=M.D,h=W/4,k=L/6,T=t=>t*k,G='#ffd98a';M.tube(T(-.1),T(1),0,5,.95*h,.6*h,'#4a4038',{a:'#ffb060',aLit:1,trim:'#c9a24a'});M.spot(T(-.1),0,5,q=>D.glow(q,I*1.1,'#ff9a3a',.6),-.3);
  M.loft([M.ring(T(.7),1.1*h,1.5,8),M.ring(T(1.4),1.5*h,.8,9.5),M.ring(T(3.2),1.55*h,.8,9.5),M.ring(T(4.4),1.1*h,1.5,8)],'#b07a2c',{skin:hullSkin(['#b07a2c','#a06c26','#c08a38','#7a5a34'],5),trim:'rgba(60,36,10,.7)'});
  M.box(T(1.3),T(2.9),-.8*h,.8*h,9.5,14,'#8a6430',{trim:G});M.box(T(1.4),T(3),-.72*h,.72*h,11,13,'#ffe0a0',{lit:1,trim:'#3a2810',lw:1,bias:.2});M.box(T(1.1),T(3.1),-.95*h,.95*h,14,15,'#6a4a22',{trim:G});M.drum(T(1.1),.75*h,.2,9,18,.24,'#4a4038',{b:'#15100c'});
  M.spot(T(2),0,15.6,q=>{D.glow(q,I*.8,'#ff5a30',.7);dot(D,q,I*.1,'#ffb090');});
  // the arm
  M.solid([[T(3.6),-.22,8.6],[T(3.6),.22,8.6],[T(3.6),.22,10],[T(3.6),-.22,10]],[[T(5),-.18,11.6],[T(5),.18,11.6],[T(5),.18,12.8],[T(5),-.18,12.8]],'#c4922c',{trim:G,lw:1});for(const o of[-1,1])M.solid([[T(4.9),o*.1,10.6],[T(4.9),o*.4,10.6],[T(4.9),o*.4,13.4],[T(4.9),o*.1,13.4]],[[T(5.95),o*.55,9],[T(5.95),o*.85,9],[T(5.95),o*.75,11],[T(5.95),o*.5,11]],'#5a5650',{trim:'#c9b27a',lw:1});
  for(const o of[-1,1])M.text(T(1.3),T(3.4),o*1.57*h,5.2,2.4,'OLD BIDDY','#2a1608');},
 // a grain barge, with half a Navy cruiser's broken spine welded across her
 barge(M,L,W){const I=M.I,D=M.D,h=W/8,k=L/16,T=t=>t*k,H=['#6e4d32','#7d5a3a','#5f4a38','#85552f','#64584a'];
  for(const w of[-1.8,1.8])M.tube(T(-.1),T(1.2),w*h,5,.85*h,.6*h,'#3f3a35',{a:'#2a1a10',trim:'#7a6a4a'});
  M.loft([1,3.2,5.4,7.6,9.8,12,14].map(t=>M.ring(T(t),3.1*h,1,9)).concat([M.ring(T(15.6),1.9*h,2.5,8.4)]),'#6e4d32',{skin:hullSkin(H,2),trim:'rgba(24,14,8,.7)'});
  for(const t of[8.6,11.2,13.6])for(const w of[-1.35,1.35]){M.drum(T(t),w*h,1.12*h,9,13.5,1.12*h,'#a8905c',{trim:'rgba(50,38,20,.5)'});M.drum(T(t),w*h,1.12*h,13.5,16,.25,'#c0a566',{trim:'rgba(50,38,20,.5)'});}
  M.box(T(1.2),T(3.2),-2*h,2*h,9,15,'#7d6a50',{trim:'#c8a468'});M.box(T(1.3),T(3.3),-1.7*h,1.7*h,12,13.8,'#ffd98a',{lit:1,trim:'#2a1c10',lw:1,bias:.2});
  // the spine: keel beam and ribs, Navy grey, hanging over both sides
  M.solid([[T(5),-3.9*h,10],[T(6.2),-3.9*h,10],[T(6.2),-3.9*h,12.5],[T(5),-3.9*h,12.5]],[[T(5.4),3.9*h,11.5],[T(6.6),3.9*h,11.5],[T(6.6),3.9*h,14],[T(5.4),3.9*h,14]],'#8b98a4',{trim:'#d6dee4',lw:1});
  for(let i=0;i<7;i++){const w=(-3.4+i*1.13)*h,t=T(5.6+.05*i),z=11+i*.25;for(const o of[-1,1])M.solid([[t+o*.5,w-.12,z],[t+o*.5,w+.12,z],[t+o*.5,w+.12,z+1.8],[t+o*.5,w-.12,z+1.8]],[[t+o*(i===5?.8:1.35),w-.1,z+5],[t+o*(i===5?.8:1.35),w+.1,z+5],[t+o*(i===5?.7:1.15),w+.08,z+6.4],[t+o*(i===5?.7:1.15),w-.08,z+6.4]],'#75828e',{trim:'#b8c2ca'});}
  M.spot(T(5.8),3.2*h,11,q=>{D.glow(q,I*.7,'#ffe9a0',.8);for(let i=0;i<6;i++)D.line(q,[q[0]+Math.cos(i*1.3)*I*.5,q[1]+Math.sin(i*1.3)*I*.4],'#ffe9a0',1);},2);
  for(const o of[-1,1])M.text(T(8),T(14),o*3.12*h,4.9,2.8,'LOAF OF TERRA','#e8d6a8');jaws(M,T(4),3.12*h,5);},
 // House Strand's launch: a cream and gold dart that wants you to look at it
 launch(M,L,W){const I=M.I,D=M.D,h=W/5,k=L/10,T=t=>t*k,C='#ece2c8',G='#e0b84e';for(const w of[-.62,.62]){M.tube(T(-.05),T(1),w*h,5.2,.5*h,.42*h,'#8a7a5a',{a:'#a8ffe6',aLit:1,trim:G});M.spot(T(-.1),w*h,5.2,q=>D.glow(q,I*.8,'#8affd8',.7),-.3);}
  for(const o of[-1,1]){M.solid([[T(1),o*.9*h,4.4],[T(5.2),o*.9*h,4.4],[T(5.2),o*.9*h,5.4],[T(1),o*.9*h,5.4]],[[T(.4),o*2.4*h,5.4],[T(1.7),o*2.4*h,5.4],[T(1.7),o*2.4*h,5.9],[T(.4),o*2.4*h,5.9]],'#ddd0ac',{trim:G,lw:1.2});M.solid([[T(.3),o*2.3*h,5.4],[T(1.8),o*2.3*h,5.4],[T(1.8),o*2.45*h,5.4],[T(.3),o*2.45*h,5.4]],[[T(.1),o*2.35*h,10],[T(.8),o*2.35*h,10],[T(.8),o*2.42*h,10],[T(.1),o*2.42*h,10]],C,{trim:G});}
  M.loft([M.ring(T(.7),1*h,2.4,7.4),M.ring(T(2.4),1.25*h,2,8.6),M.ring(T(5),1.1*h,2,8.4),M.ring(T(7.4),.7*h,2.6,7),M.ring(T(9.9),.05,4,5)],C,{trim:G,lw:1,skin:j=>j===2||j===6?'#f4ecd6':null});
  M.box(T(3.4),T(6),-.6*h,.6*h,8.2,10.6,'#24586a',{in:.5,inw:.25,trim:G,lw:1.2});for(const o of[-1,1])M.text(T(1.6),T(4.8),o*1.27*h,5.4,2,'STRAND','#a8842a');},
 // a pilgrim ship: a cathedral with engines, its prow over the quay and candles in every window
 pilgrim(M,L,W){const I=M.I,D=M.D,h=W/8,k=L/16,T=t=>t*k,G='#c9a24a',S=['#767064','#6a6458','#807a6c','#655c50'],gl=['#ffcf6a','#ff8a5a','#8fc8ff','#c79aff'];
  for(const w of[-1.5,1.5]){M.tube(T(-.1),T(1.2),w*h,5,.8*h,.55*h,'#46403a',{a:'#ffcf8a',aLit:1,trim:'#9a865a'});M.spot(T(-.1),w*h,5,q=>D.glow(q,I,'#ffb45a',.5),-.3);}
  M.loft([1,3.4,5.8,8.2,10.6,13].map(t=>M.ring(T(t),2.7*h,1,9)).concat([M.ring(T(15.9),.15,2.5,11)]),'#767064',{skin:hullSkin(S,6),trim:'rgba(28,24,18,.6)'});
  // nave: walls, pitched roof, buttresses and stained glass
  for(let i=0;i<6;i++)M.box(T(1.65+i*1.5),T(3.15+i*1.5),-1.7*h,1.7*h,9,17,'#7d776a',{trim:'rgba(201,162,74,.5)'});M.solid([[T(1.4),-1.95*h,17],[T(1.4),1.95*h,17],[T(1.4),0,25]],[[T(11.2),-1.95*h,17],[T(11.2),1.95*h,17],[T(11.2),0,25]],'#4c5568',{trim:G});
  for(const o of[-1,1])for(let i=0;i<6;i++){const t=T(2.4+i*1.5),b=o*1.7*h;M.solid([[t-.32,b,10],[t+.32,b,10],[t+.32,b,14.6],[t,b,16.2],[t-.32,b,14.6]],[[t-.32,b+o*.04,10],[t+.32,b+o*.04,10],[t+.32,b+o*.04,14.6],[t,b+o*.04,16.2],[t-.32,b+o*.04,14.6]],gl[i%4],{lit:1,trim:'#2a2418',bias:.3});
    const u=t+T(.75);M.solid([[u-.14,o*2.6*h,8],[u+.14,o*2.6*h,8],[u+.14,o*2.2*h,8],[u-.14,o*2.2*h,8]],[[u-.12,o*1.8*h,16],[u+.12,o*1.8*h,16],[u+.12,o*1.6*h,16.6],[u-.12,o*1.6*h,16.6]],'#8d8778',{trim:'#b8ae96'});M.spire(u,o*2.45*h,.2,8,15,'#8d8778',G);}
  // bell towers over the prow, and the rose window
  for(const o of[-1,1]){M.box(T(10.7),T(12.7),o*1.15*h-.8*h,o*1.15*h+.8*h,9,25,'#857f71',{in:.06,trim:G});M.spire(T(11.7),o*1.15*h,.85*h,25,38,'#4c5568',G);M.spot(T(12.72),o*1.15*h,20,q=>{D.glow(q,I*.7,'#ffd98a',.7);dot(D,q,I*.16,'#ffe6a8');},.8);}
  M.spot(T(12.75),0,15,q=>{if(M.above||DIRV(M)<=0)return;for(let i=0;i<8;i++){D.c.fillStyle=gl[i%4];D.c.beginPath();D.c.moveTo(q[0],q[1]);D.c.ellipse(q[0],q[1],I*.55,I*.6,0,i*.785,i*.785+.7);D.c.fill();}D.glow(q,I*1.2,'#ffcf6a',.5);},1);
  M.spire(T(6),0,.35,24,36,'#8d8778',G);for(const o of[-1,1])M.text(T(4),T(12.6),o*2.72*h,4.8,2.2,'OUR LADY OF THE LONG QUEUE','#ecdcae');jaws(M,T(13),2.3*h,5);},
 // an Ork hulk: other people's ships hammered into one, with teeth
 hulk(M,L,W){const I=M.I,D=M.D,h=W/9,k=L/15,T=t=>t*k,H=['#8a3a24','#6a4a32','#9a4a28','#5a5046','#7a6a3a','#6f2f20'],R=rng(41);
  for(const[w,z,q]of[[-2.2,6,1.1],[.3,8,1.4],[2.5,5,.8]])M.tube(T(-.1),T(1.6),w*h,z,q*h,q*.8*h,'#3a322c',{a:'#ff8a2a',aLit:1,trim:'#a0683a'});M.spot(T(-.1),.3*h,8,q=>D.glow(q,I*2,'#ff7a1a',.6),-.3);
  M.loft([[1.2,3.2,1,11],[3.4,3.9,.5,12.5],[5.6,3.5,1,11.5],[7.8,3.9,.5,13],[10,3.6,1,12],[11.6,3.2,1,11]].map(q=>M.ring(T(q[0]),q[1]*h,q[2],q[3])),'#8a3a24',{skin:hullSkin(H,12),trim:'rgba(20,10,6,.8)',lw:1.1});
  // welded-on lumps
  for(let i=0;i<15;i++){const t=T(1.8+R()*8.4),w=(R()*5.6-2.8)*h,a=.45+R()*.8,b=.4+R()*.7,z=10.5+R()*1.5;M.box(t-a,t+a,w-b,w+b,z,z+2+R()*4.5,H[Math.floor(R()*6)],{in:R()*.2,trim:R()<.4?'#c27a42':'rgba(20,10,6,.7)'});}
  M.box(T(3),T(5.4),-1.4*h,1.4*h,12,21,'#7a3320',{in:.25,trim:'#c27a42'});M.box(T(3.1),T(5.6),-1.2*h,1.2*h,17,19,'#9be04a',{lit:1,trim:'#1a120b',lw:1.4,bias:.3});for(const o of[-1,1])M.spire(T(4.2),o*1.1*h,.22,21,28,'#d8cfb0','#8a7a5a');
  for(const[t,w]of[[7.4,1.8],[8.6,-1.9],[2.2,2.2]]){M.drum(T(t),w*h,.38,12,20,.46,'#4a3a30',{b:'#1a0e08',trim:'#b0683a'});M.spot(T(t),w*h,21,q=>{for(let i=0;i<4;i++){D.c.fillStyle=`rgba(90,82,76,${.4-i*.08})`;D.c.beginPath();D.c.arc(q[0]+i*4,q[1]-I*i*.45,I*(.24+i*.1),0,7);D.c.fill();}},1);}
  M.turret(T(9),.2*h,13.5,1.1*h,'#6a4a32');
  // the jaw
  M.loft([M.ring(T(11.3),3.3*h,6.8,13.4),M.ring(T(13.2),2.9*h,7,12.6),M.ring(T(14.8),1.5*h,7.6,10.6)],'#a8402a',{trim:'#e07a3a',lw:1.2});M.loft([M.ring(T(11.3),3.4*h,.4,3.6),M.ring(T(13.4),3.1*h,.4,3.4),M.ring(T(15),1.8*h,.8,3)],'#6a4a32',{trim:'#c27a42',lw:1.2});
  M.box(T(11.3),T(13),-2.4*h,2.4*h,3.4,7,'#1a0a06');for(const o of[-1,1])for(let i=0;i<5;i++){const t=T(11.8+i*.68),w=o*(3-.02*i-(i>2?(i-2)*.5:0))*h;M.spire(t,w,.24,3,7.4,'#efe6c8','#8a7a5a');}for(let i=0;i<4;i++)M.spire(T(14.7),(-1.2+i*.8)*h,.24,2.8,7.6,'#efe6c8','#8a7a5a');
  for(const o of[-1,1]){M.spot(T(13),o*2.75*h,10.6,q=>{D.glow(q,I*.6,'#ff3a20',.9);dot(D,q,I*.17,'#ffe08a');},1.4);M.text(T(3),T(9.6),o*3.95*h,6.6,4,'WAAAGH','#f0d34a',{bias:1});}}
};
const DIRV=M=>{const a=M.S(M.at(0,0,0)),b=M.S(M.at(1,0,0));return b[1]-a[1];};

const ART={
/* ---- Footfall ---- */
 // the old officers' wardroom: a warship's gilded stern galleries, and a gold grox on the roof
 tavern(D,r,H,k,ds){const b=inset(r,.12),sk=skipDoor(ds);D.box(b,0,H*.66,k.wall);plates(D,b,0,2,31);for(const f of FACES)D.fq(b,f,0,1,2,H*.66,f==='v'?'#4a2f1a':'#694427');
  D.wins(b,2.7,5.4,.95,k.glow,{skip:sk,w:.56,arch:1,frame:'#c79a4a'});D.wins(b,6.9,8.5,.75,'#ffb95a',{w:.5,frame:'#c79a4a',dark:6});for(const z of[2.1,6.3,H*.64])for(const f of FACES)D.fq(b,f,0,1,z-.25,z+.25,sh('#d9a94a',f==='v'?.75:1.05));
  for(const f of FACES){const n=Math.round(D.len(b,f)/1.9);for(let i=0;i<=n;i++){D.line(D.F(b,f,i/n,0),D.F(b,f,i/n,H*.64),'#a87a32',3);dot(D,D.F(b,f,i/n,H*.6),2.6,'#ffd97a');}}
  doorway(D,b,ds,6,'#c79a4a',k.glow);D.hip(inset(r,-.15),H*.66,H*.92,longU(r)?1.7:(r.u1-r.u0)*.36,longU(r)?(r.v1-r.v0)*.36:1.7,k.roof,'#d9a94a');
  const o=inset(r,-.17);for(const f of FACES){const L=D.len(o,f);board(D,o,H*.65,H*.8,'THE GILDED GROX','#2a120c','#ffd97a',{f:[f],a0:.5-1.9/L,a1:.5+1.9/L,glow:'#ffb040',rim:'#d9a94a'});}
  const[cu,cv]=ax(r,.16,.3);D.box(at2(0,cu,cv,.5),H*.74,H*1.14,'#5b5048',{trim:'#8a7a68'});D.smoke(cu,cv,H*1.14);
  const[u,v]=mid(r),q=D.P(u,v,H*.92),I=D.g.IH,c=D.c;D.glow([q[0],q[1]-I*.7],I*2.1,'#ffcf6a',.4);D.box(at2(0,u,v,1.7,.9),H*.9,H*.98,'#4a2f1a',{trim:'#d9a94a'});c.save();c.translate(q[0],q[1]-I*.1);c.scale(I*1.15,I*1.15);const g=c.createLinearGradient(0,-1.4,0,.1);g.addColorStop(0,'#fff0b0');g.addColorStop(.45,'#e6b340');g.addColorStop(1,'#8a5f16');c.fillStyle=g;
  for(const x of[-.72,-.42,.3,.58])c.fillRect(x,-.42,.17,.42);c.beginPath();c.moveTo(-1.35,-.35);c.quadraticCurveTo(-1,-.95,-.55,-1.02);c.quadraticCurveTo(0,-1.2,.55,-1.05);c.lineTo(.95,-1.18);c.quadraticCurveTo(1.4,-1.05,1.42,-.68);c.lineTo(1.08,-.6);c.quadraticCurveTo(.85,-.35,.5,-.34);c.lineTo(-.7,-.32);c.quadraticCurveTo(-1,-.5,-1.35,-.35);c.fill();
  c.beginPath();c.moveTo(1,-1.12);c.lineTo(1.16,-1.58);c.lineTo(1.22,-1.06);c.moveTo(1.28,-.98);c.lineTo(1.62,-1.24);c.lineTo(1.42,-.82);for(let i=0;i<5;i++){c.moveTo(-.55+i*.25,-1.04);c.lineTo(-.45+i*.25,-1.34);c.lineTo(-.33+i*.25,-1.06);}c.fill();c.restore();dot(D,[q[0]+I*1.4,q[1]-I*1.2],1.8,'#b3262a');},
 // an old battleship turret with guns all over it, under the giant autogun
 turret(D,r,H,k,ds){const b=inset(r,.1),c=D.c;D.box(b,0,H*.42,k.wall,{trim:'#d9a94a',lw:2});plates(D,b,0,H*.42,17,{cols:['#5d6468','#6b7276','#50585c','#6a5a48']});doorway(D,b,ds,H*.38,'#d9a94a',k.glow);
  for(const f of FACES){const L=D.len(b,f),n=Math.floor(L/1.15);for(let i=0;i<n;i++){const a=(i+.5)/n;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.62/L+.1))continue;onWall(D,b,f,a,3.1,x=>{x.fillStyle='rgba(12,9,6,.6)';x.fillRect(-10,-9,20,18);gun(x,1,-4.6,.66,'#d3c9ae');gun(x,1,3.2,.66,'#c39a52');});}}
  const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.46;D.cyl(u,v,R,H*.42,H*.52,'#4a5054',null,'#d9a94a');D.hip(at2(0,u,v,R*1.8,R*1.6),H*.52,H*.86,R*.25,R*.2,k.roof,'#c3ccd0');
  for(const o of[-.32,.32]){const a=D.P(u+R*o,v+R*.6,H*.66),q=D.P(u+R*o,v+R*.6+1.9,H*.74);D.line(a,q,'#1c2023',D.g.IH*.28);D.line(a,q,'#8b969b',D.g.IH*.11);dot(D,q,4,'#0a0a0a');}
  const s={u0:u-2.3,v0:v-.1,u1:u+2.3,v1:v+.1};for(const x of[-1.6,1.6])D.line(D.P(u+x,v,H*.8),D.P(u+x,v,H*1.32),'#2a2624',4);D.box(s,H*1.12,H*1.42,'#2a1608',{trim:'#ffb347'});D.fq(s,'v',0,1,H*1.12,H*1.42,'#2a1608','#ffb347',2);words(D,s,'v',.5,H*1.27,'GUNS GUNS GUNS',3.2,'#ffc46a',{glow:'#ff8a1a',max:4.3});
  D.glow(D.P(u,v,H*1.86),D.g.IH*2.4,'#ffb347',.34);for(const x of[-.7,.9])D.line(D.P(u+x,v,H*1.4),D.P(u+x,v,H*1.8),'#2a2624',3);onWall(D,s,'v',.5,H*1.9,x=>{x.shadowColor='#ff9a2a';x.shadowBlur=10;gun(x,3,0,3.5,'#7a4a10');x.shadowBlur=0;gun(x,3,-.6,3.3,'#ffcf7a');});},
 // Strand's place across the way: cream, gold, plate glass, and a bigger sign
 guns(D,r,H,k,ds){const b=inset(r,.12);D.box(r,0,.7,'#8f8468',{trim:'#e8c66a'});D.box(b,.7,H*.6,'#e9dfc4',{trim:'#e8c66a',lw:2});for(const f of FACES){const L=D.len(b,f),n=Math.max(2,Math.round(L/1.5));for(let i=0;i<n;i++){const a=(i+.5)/n,w=.6/L;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<w+.02))continue;D.fq(b,f,a-w,a+w,1.6,H*.46,f==='v'?'#24465a':'#2f5a72','#d9a94a',1.6);D.fq(b,f,a-w,a+w*.2,1.6,H*.46,'rgba(200,235,255,.16)');onWall(D,b,f,a,H*.27,x=>gun(x,1,0,.74,'#fff2c8'));}D.fq(b,f,0,1,H*.5,H*.54,'#c9962e');}
  doorway(D,b,ds,H*.46,'#d9a94a','#fff0c0');D.box(inset(r,-.05),H*.6,H*.68,'#d9cba4',{trim:'#e8c66a',lw:2,top:'#b9ab86'});const t=inset(r,.55);D.box(t,H*.68,H*.98,'#e6dcc0',{trim:'#e8c66a',lw:2,top:'#d2c5a0'});board(D,t,H*.71,H*.95,['MORE GUNS MORE GUNS','MORE GUNS'],'#123a34','#fff6d8',{glow:'#8affd8',rim:'#e8c66a',a0:.02,a1:.98});
  const[u,v]=mid(r),q=D.P(u,v,H*.98),I=D.g.IH;D.box(at2(0,u,v,1.1),H*.98,H*1.05,'#d9cba4',{trim:'#e8c66a'});rays(D,[q[0],q[1]-I*.3],I*1,-Math.PI,0,10,'#e8c66a',2.2);D.c.fillStyle='#e8c66a';D.c.font=`900 ${I*.8}px Georgia,serif`;D.c.textAlign='center';D.c.fillText('S',q[0],q[1]-I*.12);for(const d of ds.slice(0,1))for(const o of[-.8,.8])person(D,D.F(b,d.f,Math.max(.05,Math.min(.95,d.a+o/D.len(b,d.f))),0),I*.8,'#e9dfc4',{gun:1});},
 // a ragged Stryxis pavilion hung with hundreds of glowing memory jars
 tent(D,r,H,k,ds){const b=inset(r,.15),J=['#7ff0d0','#ff9ad8','#ffd98a','#8fb8ff','#c79aff'],R=rng(77);D.box(b,0,H*.42,'#2a1a38',{trim:'#d6b35a'});
  for(const f of FACES){const L=D.len(b,f),n=Math.round(L*3.2);for(let z=.7,row=0;z<H*.36;z+=1.55,row++){D.line(D.F(b,f,0,z),D.F(b,f,1,z),'#7a5a34',1.6);for(let i=0;i<n;i++){const a=(i+.5)/n;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.5/L))continue;const w=.1/L,col=J[Math.floor(R()*5)],q=D.F(b,f,a,z+.6);D.glow(q,6,col,.4);D.fq(b,f,a-w,a+w,z,z+1.05,col);D.fq(b,f,a-w*.7,a+w*.7,z+1.05,z+1.25,'#8a6a3a');}}}
  doorway(D,b,ds,H*.38,'#6b3f8f',k.glow);const[u,v]=mid(r),hu=(r.u1-r.u0)/2,hv=(r.v1-r.v0)/2,e=inset(r,-.2);D.hip(e,H*.42,H*.68,hu*.58,hv*.58,k.roof,'#d6b35a');
  for(const[f,a,w,col]of[['v',.16,.16,'#8a4a6a'],['v',.62,.14,'#3f5a7a'],['u',.3,.18,'#7a5a34'],['u',.74,.12,'#8a4a6a']]){const x=D.F(e,f,a,H*.45),y=D.F(e,f,a+w,H*.45);D.poly([x,y,[y[0]-(f==='v'?-2:6),y[1]-D.g.IH*.42],[x[0]+(f==='v'?6:-2),x[1]-D.g.IH*.4]],sh(col,.9),'rgba(230,210,160,.6)',.9);}
  for(const f of FACES){const n=Math.round(D.len(e,f)*2);for(let i=0;i<n;i++)D.poly([D.F(e,f,i/n,H*.42),D.F(e,f,(i+1)/n,H*.42),D.F(e,f,(i+.5)/n,H*.35)],i%2?'#d6b35a':'#8f5ab8');for(let i=0;i<n;i+=2){const p=D.F(e,f,(i+.5)/n,H*.35),q=[p[0],p[1]+D.g.IH*(.24+.12*(i%3))],col=J[(i>>1)%5];D.line(p,q,'#8a7a5a',1);D.glow(q,9,col,.65);dot(D,q,2.7,col);}}
  D.hip(at2(0,u,v,hu,hv),H*.68,H*1.06,hu*.46,hv*.46,sh(k.roof,1.2),'#d6b35a');const q=D.P(u,v,H*1.08);D.glow(q,D.g.IH*1.5,k.glow,.75);D.c.fillStyle='rgba(127,240,208,.55)';D.c.strokeStyle='#e9fff7';D.c.lineWidth=1.4;D.c.beginPath();D.c.ellipse(q[0],q[1]-D.g.IH*.3,D.g.IH*.32,D.g.IH*.42,0,0,7);D.c.fill();D.c.stroke();D.c.fillStyle='#6b4a2c';D.c.fillRect(q[0]-D.g.IH*.2,q[1]-D.g.IH*.84,D.g.IH*.4,D.g.IH*.16);dot(D,[q[0],q[1]-D.g.IH*.3],D.g.IH*.12,'#fff');},
 // a ship's furnace with the doors open; chainswords hang along the eaves like smoked meat
 forge(D,r,H,k,ds){const b=inset(r,.12),c=D.c,I=D.g.IH;D.box(b,0,H*.72,'#3b3634',{trim:'#8a7a68'});plates(D,b,0,H*.72,9,{cols:['#45403d','#524a45','#3a3533','#5a3a2a']});
  for(const f of FACES){const L=D.len(b,f),n=Math.max(1,Math.floor(L/1.7));for(let i=0;i<n;i++){const a=(i+.5)/n,w=.5/L;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<w+.42/L))continue;const q=D.F(b,f,a,2.4);D.fq(b,f,a-w,a+w,.8,4.2,'#ff6a1a','#1a100a',3);D.fq(b,f,a-w*.7,a+w*.7,.9,2.8,'#ffd070');for(let j=1;j<5;j++)D.line(D.F(b,f,a-w+2*w*j/5,.8),D.F(b,f,a-w+2*w*j/5,4.2),'#241611',2);D.glow(q,I*1.3,k.glow,.45);}}
  doorway(D,b,ds,6,'#7a2a1a',k.glow);const e=inset(r,-.12);D.box(e,H*.72,H*.8,'#2c2826',{trim:'#ff7a2a',lw:2});
  for(const f of FACES){const n=Math.round(D.len(e,f)*2);for(let i=0;i<n;i++){const a=(i+.5)/n;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.1))continue;onWall(D,e,f,a,H*.72,x=>{x.strokeStyle='#9a9184';x.lineWidth=.9;x.beginPath();x.moveTo(0,0);x.lineTo(0,2);x.stroke();x.fillStyle=i%2?'#8a2a1a':'#3a3f42';x.fillRect(-1.5,2,3,3.6);x.fillStyle='#c4cbce';x.fillRect(-1.2,5.6,2.4,9);x.fillStyle='#6a7074';for(let j=0;j<4;j++){x.fillRect(-2,6.2+j*2.2,.8,1.1);x.fillRect(1.2,6.2+j*2.2,.8,1.1);}});}}
  const[cu,cv]=ax(r,.22,.35);D.cyl(cu,cv,.62,H*.78,H*1.5,'#5d4a40','#1a0e08','#ff7a2a');D.cyl(cu,cv,.7,H*1.2,H*1.28,'#7a5a3a');D.glow(D.P(cu,cv,H*1.54),I*1.7,k.glow,.8);D.poly([[D.P(cu,cv,H*1.5)[0]-I*.24,D.P(cu,cv,H*1.5)[1]],[D.P(cu,cv,H*1.5)[0]+I*.05,D.P(cu,cv,H*1.5)[1]-I*.8],[D.P(cu,cv,H*1.5)[0]+I*.26,D.P(cu,cv,H*1.5)[1]]],'#ffb040');D.smoke(cu,cv,H*1.62);
  // the saint herself, with a saw blade for a halo
  const[u,v]=ax(r,.66,.55),q=D.P(u,v,H*.8),y=q[1]-I*1.5,R=I*.66;D.box(at2(0,u,v,.9),H*.8,H*.9,'#524a45',{trim:'#b98a4a'});c.fillStyle='#c4cbce';c.strokeStyle='#3a3230';c.lineWidth=1.2;c.beginPath();for(let i=0;i<28;i++){const t=i/28*Math.PI*2+(i%2?.12:0),x=i%2?R:R*.8;c.lineTo(q[0]+Math.cos(t)*x,y+Math.sin(t)*x);}c.closePath();c.fill();c.stroke();dot(D,[q[0],y],R*.55,'#ffb040');
  c.fillStyle='#d8d0c0';c.beginPath();c.moveTo(q[0]-I*.34,q[1]-I*.2);c.lineTo(q[0]-I*.24,y+I*.3);c.lineTo(q[0]+I*.24,y+I*.3);c.lineTo(q[0]+I*.34,q[1]-I*.2);c.fill();c.fillStyle='#8a1f22';c.fillRect(q[0]-I*.1,y+I*.34,I*.2,I*.86);dot(D,[q[0],y+I*.08],I*.2,'#d8d0c0');D.line([q[0]+I*.42,q[1]-I*.2],[q[0]+I*.42,y-I*.2],'#c4cbce',3);D.line([q[0]+I*.26,y+I*.5],[q[0]+I*.58,y+I*.5],'#8a2a1a',2.4);},
 // a chapel ship that never flew again: prow, nave and a cracked spire, with patched stained glass and a sea of candles
 chapel(D,r,H,k,ds){const L=longU(r),n0=sub(r,.02,.8,.12,.88),I=D.g.IH,c=D.c,G=['#c0413a','#3f78c0','#e0a83a','#4a9a62','#8a5ac0'];
  const pr=sub(r,.76,1,.2,.8);D.hip(pr,0,H*.6,L?.35:.7,L?.7:.35,'#6a6258','#c9a24a');const tip=ax(r,1.02,.5);D.line(D.P(...ax(r,.86,.5),H*.6),D.P(tip[0],tip[1],H*.82),'#c9a24a',5);
  D.box(n0,0,H*.56,k.wall,{trim:'#c9a24a'});plates(D,n0,0,H*.56,43,{cols:['#7a7264','#867c6c','#6a6258','#5f6468','#74563f']});
  for(const f of FACES){const len=D.len(n0,f),n=Math.max(2,Math.round(len/1.15));for(let i=0;i<n;i++){const a=(i+.5)/n,w=.27/len;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<w+.4/len))continue;const patched=(i*5+(f==='u'?2:0))%4===3;
    for(let j=0;j<4;j++)for(let s=0;s<2;s++)D.fq(n0,f,a-w+s*w,a+s*w,2+j*1.15,3.15+j*1.15,patched&&j>1?'#6b6f70':sh(G[(i*3+j*2+s)%5],f==='v'?1:1.25),'#241d16',.9);
    const t=D.F(n0,f,a,6.6);D.poly([D.F(n0,f,a-w,6.6),D.F(n0,f,a+w,6.6),D.F(n0,f,a,8)],patched?'#6b6f70':'#ffd98a','#241d16',.9);if(!patched)D.glow(t,I*.8,'#ffd98a',.28);}
   for(let i=0;i<=n;i++)D.fq(n0,f,Math.max(0,i/n-.07/len),Math.min(1,i/n+.07/len),0,H*.6,sh('#8e8472',f==='v'?.65:1));}
  D.hip(inset(n0,-.12),H*.56,H*.9,L?.1:(n0.u1-n0.u0)*.5,L?(n0.v1-n0.v0)*.5:.1,k.roof,'#c9a24a');doorway(D,n0,ds.map(d=>({f:d.f,a:Math.min(.9,d.a*(D.len(r,d.f)/D.len(n0,d.f)))})),6.5,'#c9a24a',k.glow);
  // engine bells at the stern
  for(const w of[.3,.7]){const q=ax(r,.03,w);D.cyl(q[0],q[1],.42,H*.5,H*.76,'#5a5650','#120d0a','#8a7a68');}
  const[u,v]=ax(r,.6,.5),t=at2(0,u,v,1.5);D.box(t,H*.6,H*1.12,k.wall,{trim:'#c9a24a'});for(const f of FACES){const q=D.F(t,f,.5,H*.93);D.glow(q,I*.9,'#ffd98a',.5);dot(D,q,I*.26,'#c9a24a');for(let i=0;i<6;i++)dot(D,[q[0]+Math.cos(i*1.047)*I*.13,q[1]+Math.sin(i*1.047)*I*.13],I*.075,G[i%5]);}
  D.hip(at2(0,u,v,1.8),H*1.12,H*1.85,.87,.87,k.roof,'#c9a24a');const q=D.P(u,v,H*1.85);D.glow([q[0],q[1]-I*.1],I*1.6,'#ffe6a0',.8);dot(D,[q[0],q[1]-I*.1],I*.2,'#fff6d0');D.line([q[0]-6,q[1]+I*1],[q[0]+1,q[1]+I*1.9],'rgba(8,6,4,.8)',1.6);
  const R=rng(5);for(const f of FACES)for(let i=0;i<D.len(r,f)*4;i++){const a=R();if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.06))continue;const h=.5+R()*1.1,p=D.F(inset(r,.04),f,a,0),e=D.F(inset(r,.04),f,a,h);D.line(p,e,'#efe6cc',2);D.glow(e,5,'#ffb950',.7);dot(D,e,1.1,'#fff2c0');}},
 // white, cold and expensive: stepped deco stone, the scales in gold, and wardens on the door
 bank(D,r,H,k,ds){const I=D.g.IH;D.box(r,0,.8,'#b9b8b2',{trim:'#ece9de'});D.box(inset(r,.18),.8,1.5,'#cfcfca',{trim:'#f4f2ea'});const b=inset(r,.4);D.box(b,1.5,H*.66,'#dcdedf');
  for(const f of FACES){const len=D.len(b,f),n=Math.round(len/1.05);for(let i=0;i<n;i++){const a=(i+.5)/n,w=.2/len;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<1/len))continue;D.fq(b,f,a-w,a+w,2.4,H*.56,f==='v'?'#5f7f96':'#8fb2c8','#c9a24a',1);for(let z=4;z<H*.55;z+=2)D.line(D.F(b,f,a-w,z),D.F(b,f,a+w,z),'#d6d9d8',1.2);}
   for(let i=0;i<=n;i++){const a=i/n,w=.11/len;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.75/len))continue;D.fq(b,f,Math.max(0,a-w),Math.min(1,a+w),1.5,H*.64,f==='v'?'#c4c7c8':'#fafaf6','rgba(110,118,124,.5)',.7);}}
  for(const d of ds){const L=D.len(b,d.f),w=.72/L;D.fq(b,d.f,d.a-w,d.a+w,1.5,H*.6,'#d8dad8','#c9a24a',2);const q=D.F(b,d.f,d.a,H*.6);D.fq(b,d.f,d.a-w*.6,d.a+w*.6,1.5,8,'#c9a24a');}
  doorway(D,b,ds,7,'#c9a24a','#e8f4ff');const e=inset(r,.2);D.box(e,H*.66,H*.8,'#dcdcd6',{trim:'#c9a24a',lw:2,top:'#b4babd'});board(D,e,H*.675,H*.79,'LEDGER HOUSE','#eceae2','#8a6a22',{a0:.25,a1:.75,font:"Georgia,'Times New Roman',serif",rim:'#c9a24a'});
  const L=Math.min(r.u1-r.u0,r.v1-r.v0),[u,v]=mid(r);D.box(inset(r,L*.2),H*.8,H*.94,'#e2e2dc',{trim:'#c9a24a',top:'#c6cbcd'});D.box(inset(r,L*.3),H*.94,H*1.08,'#ecece6',{trim:'#c9a24a',top:'#d9dddd'});const t=inset(r,L*.3);
  for(const f of FACES){const n=Math.round(D.len(t,f)*2.4);for(let i=1;i<n;i++)D.line(D.F(t,f,i/n,H*.95),D.F(t,f,i/n,H*1.07),'rgba(120,130,138,.55)',1.4);}
  const q=D.P(u,v,H*1.08),y=q[1]-I*2.1;D.box(at2(0,u,v,1.1),H*1.08,H*1.2,'#dcdcd6',{trim:'#c9a24a'});D.glow([q[0],y],I*2.4,'#e8f4ff',.3);D.line([q[0],q[1]-I*.4],[q[0],y],'#c9a24a',5);D.line([q[0]-I*1.25,y+I*.12],[q[0]+I*1.25,y-I*.12],'#e8c66a',4);dot(D,[q[0],y],I*.18,'#ffe9a8');for(const x of[-1,1]){const p=[q[0]+x*I*1.2,y-x*I*.12];for(const o of[-.36,.36])D.line(p,[p[0]+o*I,p[1]+I*.8],'#c9a24a',1.4);D.c.fillStyle='#e8c66a';D.c.beginPath();D.c.ellipse(p[0],p[1]+I*.8,I*.44,I*.24,0,0,Math.PI);D.c.fill();}
  for(const d of ds)for(const o of[-1.25,1.25])person(D,D.F(inset(r,.1),d.f,d.a+o/D.len(r,d.f),.8),I*.95,'#f1f1ec',{gun:1,head:'#c9a24a'});},
 // a scrap-iron fighting pit, open to the smoke, with the ring in the middle
 ork(D,r,H,k,ds){const b=inset(r,.15),c=D.c,I=D.g.IH,W=H*.72,i1=inset(b,.45),R=rng(91);
  // inside first: far walls, crowd on the bleachers, ring
  D.poly([D.P(b.u0,b.v0,W),D.P(b.u1,b.v0,W),D.P(b.u1,b.v1,W),D.P(b.u0,b.v1,W)],'#5a3018');D.poly([D.P(i1.u0,i1.v0,W),D.P(i1.u1,i1.v0,W),D.P(i1.u1,i1.v1,W),D.P(i1.u0,i1.v1,W)],'#1c120c');
  c.save();c.beginPath();[D.P(i1.u0,i1.v0,W+9),D.P(i1.u1,i1.v0,W+9),D.P(i1.u1,i1.v0,W),D.P(i1.u1,i1.v1,W),D.P(i1.u0,i1.v1,W),D.P(i1.u0,i1.v0,W)].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();
  for(let s=0;s<3;s++){const q=inset(i1,s*.5),z=W-1-s*1.7;D.poly([D.P(q.u0,q.v0,z),D.P(q.u1,q.v0,z),D.P(q.u1,q.v1,z),D.P(q.u0,q.v1,z)],['#6a4426','#573619','#452a14'][s]);const n=Math.round((q.u1-q.u0)*2.4),m=Math.round((q.v1-q.v0)*2.4);for(let j=0;j<n;j++)if(R()<.8)dot(D,D.P(q.u0+(j+.5)/n*(q.u1-q.u0),q.v0+.24,z+1.2),3.1,['#5f9a3a','#7ab84a','#4c7d30','#8a5a3a'][Math.floor(R()*4)]);for(let j=0;j<m;j++)if(R()<.8)dot(D,D.P(q.u0+.24,q.v0+(j+.5)/m*(q.v1-q.v0),z+1.2),3.1,['#5f9a3a','#7ab84a','#4c7d30','#8a5a3a'][Math.floor(R()*4)]);}
  const[u,v]=mid(r),ring=at2(0,u,v,3.1);D.glow(D.P(u,v,W-4),I*3.6,'#ffe09a',.5);D.box(ring,W-6,W-3.4,'#4a3a30',{trim:'#c26a2a',top:'#c9b48a'});const m0=D.P(u,v,W-3.4);c.fillStyle='rgba(150,24,20,.75)';for(const[x,y,q]of[[-9,2,7],[7,-3,5],[12,6,4]]){c.beginPath();c.ellipse(m0[0]+x,m0[1]+y,q,q/2,0,0,7);c.fill();}
  person(D,[m0[0]-I*.5,m0[1]+2],I*.95,'#5f9a3a',{head:'#7ab84a'});person(D,[m0[0]+I*.55,m0[1]+3],I*1.05,'#8d9aa2',{head:'#e8b89a'});
  const P4=[[ring.u0,ring.v0],[ring.u1,ring.v0],[ring.u1,ring.v1],[ring.u0,ring.v1]];for(let i=0;i<4;i++){const a=P4[i],e=P4[(i+1)%4];for(const z of[W-2.2,W-1])D.line(D.P(a[0],a[1],z),D.P(e[0],e[1],z),z>W-2?'#e23a34':'#f4ead0',1.6);D.line(D.P(a[0],a[1],W-3.4),D.P(a[0],a[1],W-.4),'#c9a24a',3);}c.restore();
  // outside walls
  for(const f of FACES)D.fq(b,f,0,1,0,W,f==='v'?'#4c2614':'#6d3a20');plates(D,b,0,W,23,{cols:['#8f4a22','#5a4632','#4c5a38','#a3582a','#6d3a20','#7a2a1c']});
  D.poly([D.P(b.u0,b.v1,W),D.P(b.u1,b.v1,W),D.P(i1.u1,i1.v1,W),D.P(i1.u0,i1.v1,W)],'#7a4222');D.poly([D.P(b.u1,b.v0,W),D.P(b.u1,b.v1,W),D.P(i1.u1,i1.v1,W),D.P(i1.u1,i1.v0,W)],'#8f5230');
  for(const f of FACES){const n=Math.round(D.len(b,f)*1.3);for(let i=0;i<n;i++)D.poly([D.F(b,f,i/n,W),D.F(b,f,(i+.9)/n,W),D.F(b,f,(i+.45+(i%3-1)*.2)/n,W+(i%2?3.2:1.9))],i%4?'#9a9184':'#b0683a','#3a2a1c',1);
   for(let i=0,p=0;i<Math.round(D.len(b,f)/1.25);i++){const a=(i+.5)/Math.round(D.len(b,f)/1.25);if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<2.1/D.len(b,f)))continue;poster(D,b,f,a,2+(i%2)*1.4,p++);}}
  for(const d of ds){const L=D.len(b,d.f),w=1.5/L;D.fq(b,d.f,d.a-w,d.a+w,0,H*.6,'#2c2622','#c9a24a',2);D.fq(b,d.f,d.a-w*.7,d.a+w*.7,0,H*.48,al(k.glow,.5));for(let i=0;i<5;i++){const a=d.a-w*.8+i*w*.4;D.poly([D.F(b,d.f,a-w*.16,H*.5),D.F(b,d.f,a+w*.16,H*.5),D.F(b,d.f,a,H*.28)],'#efe6cc','#5a4a30',1);if(i!==2)D.poly([D.F(b,d.f,a-w*.16,0),D.F(b,d.f,a+w*.16,0),D.F(b,d.f,a,H*.16)],'#efe6cc','#5a4a30',1);}
   const p={u0:b.u0,v0:b.v0,u1:b.u1+(d.f==='u'?.06:0),v1:b.v1+(d.f==='v'?.06:0)};D.fq(p,d.f,d.a-w*1.15,d.a+w*1.15,H*.62,H*.98,'#241510','#9be04a',2.4);words(D,p,d.f,d.a,H*.8,'DA PIT',4.6,'#c8ff7a',{glow:'#7ae02a',max:3});for(const e of[-1,1])D.glow(D.F(p,d.f,d.a+w*e*1.15,H*.98),I*.4,'#ff3a20',1);}
  // Grubnatz's private box on stilts at the back, stolen chandelier and all
  const[gu,gv]=[b.u1-1.3,b.v0+1.1],gb=at2(0,gu,gv,2,1.5);for(const x of[-.8,.8])D.line(D.P(gu+x,gv+.6,W-2),D.P(gu+x,gv+.6,H*1.1),'#6a5a44',3.4);D.box(gb,H*1.1,H*1.55,'#6a1f2a',{trim:'#e8c66a',lw:2});for(const f of FACES)D.fq(gb,f,.12,.88,H*1.2,H*1.45,'#ffd98a','#e8c66a',1.4);D.hip(inset(gb,-.12),H*1.55,H*1.72,.5,.4,'#8a2432','#e8c66a');D.glow(D.F(gb,'v',.5,H*1.32),I*.9,'#ffd98a',.6);
  lamps(D,D.P(b.u0,b.v0,H*1.5),D.P(gu-1,gv,H*1.5),11,.7,['#ff5a3a','#ffd06a','#9be04a']);const fq=D.P(b.u0,b.v0+.2,W);D.line(fq,D.P(b.u0,b.v0+.2,H*1.5),'#6a5a44',3);flag(D,D.P(b.u0+.2,b.v1-.4,W),2.6,1.5,1.1,'#b3262a','☠');},
 // a crashed fighta with a shack welded on: guns on chains, sparks, shark teeth
 wreck(D,r,H,k,ds){const f0=sub(r,.02,.78,.28,.8),I=D.g.IH,L=longU(r);for(const[a,w]of[[0,.28],[.8,1]])D.hip(sub(r,.3,.58,a,w),.3,1.7,.08,.08,'#8a3a26','#e08a3a');
  const nose=sub(r,.78,1,.34,.74);D.hip(nose,0,H*.56,L?.25:.3,L?.3:.25,'#a33a28','#e08a3a');D.box(f0,0,H*.6,k.wall,{trim:'#e08a3a'});plates(D,f0,0,H*.6,61,{cols:['#a33a28','#8a2f22','#6d5a44','#b0502e','#5a5a52']});const nf=L?'v':'u';
  for(let i=0;i<6;i++)D.poly([D.F(nose,nf,(i)/6,H*.3),D.F(nose,nf,(i+1)/6,H*.3),D.F(nose,nf,(i+.5)/6,H*.08)],'#f4ead0','#3a1a10',.8);dot(D,D.F(nose,nf,.5,H*.42),4,'#fff2c0');dot(D,D.F(nose,nf,.56,H*.42),1.9,'#1a0a06');
  D.hip(f0,H*.6,H*.84,.35,.35,k.roof,'#e08a3a');const cp=sub(r,.5,.7,.42,.66);D.box(cp,H*.8,H*1,'#3a5a4a',{trim:'#9be04a',top:'#7ac09a'});
  const door=ds.map(d=>({f:d.f,a:.5}));doorway(D,f0,door,H*.5,'#5a4632',k.glow);for(const f of FACES){const n=Math.round(D.len(f0,f)*1.1),e=inset(f0,-.08);for(let i=0;i<n;i++){const a=(i+.5)/n;if(door.some(d=>d.f===f&&Math.abs(a-.5)<.55/D.len(f0,f)))continue;onWall(D,e,f,a,H*.6,x=>{x.strokeStyle='#c9c0aa';x.lineWidth=.8;x.setLineDash([1.2,.8]);x.beginPath();x.moveTo(0,0);x.lineTo(0,6+i%2*3);x.stroke();x.setLineDash([]);gun(x,1,8+i%2*3,.62,i%3?'#2a2624':'#d8a83a');});}}
  const a=ax(r,.03,.54),b=ax(r,.24,.54);D.poly([D.P(a[0],a[1],H*.7),D.P(b[0],b[1],H*.8),D.P(a[0]+(L?.2:0),a[1]+(L?0:.2),H*1.5)],'#c23a28','#3a1a10',1.5);
  const s=sub(r,.26,.74,.5,.54);if(L){D.line(D.F(s,'v',.1,H*.8),D.F(s,'v',.1,H*1.1),'#4a3a30',3);D.line(D.F(s,'v',.9,H*.8),D.F(s,'v',.9,H*1.1),'#4a3a30',3);}const sf=L?'v':'u';D.fq(s,sf,0,1,H*1.05,H*1.42,'#2a1a10','#ffb347',2);words(D,s,sf,.5,H*1.235,'WAZBOLT’S KUSTOM',2.6,'#ffd06a',{glow:'#ff8a1a',max:D.len(s,sf)*.92});
  const e=D.P(...ax(r,.9,.54),H*.62),R=rng(8);D.glow(e,I*1.1,'#8fd8ff',.7);for(let i=0;i<9;i++){const t=-Math.PI*R(),l=I*(.3+R()*.8);D.line([e[0]+Math.cos(t)*l*.4,e[1]+Math.sin(t)*l*.4],[e[0]+Math.cos(t)*l,e[1]+Math.sin(t)*l],i%2?'#fff2c0':'#ffb347',1.3);}},
 // a rusted lander lying on its side, cargo ramp down
 lander(D,r,H,k,ds){const b=inset(r,.2),I=D.g.IH;D.hip(b,0,H*.5,-.2,-.2,sh('#7a4a2c',.95),'#b0683a');const o=inset(r,0);D.hip(o,H*.5,H*.86,.7,.7,k.roof,'#c27a42');
  for(const f of FACES){const R=rng(f==='v'?12:13);for(let i=0;i<9;i++){const a=R()*.82,z=R()*H*.34;D.fq(inset(r,.1),f,a+.02,a+.08+R()*.1,z,z+1.4+R()*1.6,['#8f5230','#5a4632','#a3582a','#6a6258'][i%4],'rgba(0,0,0,.4)',.9);}for(let i=0;i<5;i++){const a=.1+i*.2;D.fq(inset(r,.05),f,a-.012,a+.012,H*.1,H*.48,'rgba(170,80,30,.5)');}}
  D.wins(inset(r,.08),H*.33,H*.43,1.4,k.glow,{skip:skipDoor(ds),w:.4,dark:3});
  for(const d of ds){const L=D.len(b,d.f),w=.75/L,x=inset(r,.12);D.fq(x,d.f,d.a-w,d.a+w,0,H*.46,'#1a120b','#c27a42',2.4);D.fq(x,d.f,d.a-w*.9,d.a+w*.9,0,H*.43,al(k.glow,.4));const p=q=>D.F(x,d.f,q,0),l=I*.45*(d.f==='v'?-1:1);D.poly([p(d.a-w),p(d.a+w),[p(d.a+w)[0]+l,p(d.a+w)[1]+I*.24],[p(d.a-w)[0]+l,p(d.a-w)[1]+I*.24]],'#8a6a44','#d8a020',1.4);}
  for(const t of[.16,.84]){const[u,v]=ax(r,t,.3);D.cyl(u,v,.42,H*.76,H*1.12,'#4a3a30','#1a0e08','#b0683a');D.cyl(u,v,.3,H*1.12,H*1.13,'#5a2a12','#7a3a16');}
  const s=inset(r,.75);board(D,s,H*.84,H*1.12,['DA RUSTY FANGZ','FANGZ'],'#241510','#ffcf5a',{glow:'#d86a1a',rim:'#c27a42',a0:0,a1:1});flag(D,D.P(...ax(r,.5,.35),H*.84),3,1.7,1.2,'#d8a020','☠');},
 // a scrap heap the size of a cathedral, with a door in it
 scrap(D,r,H,k,ds){const R=rng(29),I=D.g.IH,C=['#6a5a44','#7a4a2c','#54626a','#8a7a4e','#4c5a62','#9a5a30','#5f5a52','#a08550'],hu=(r.u1-r.u0)/2,hv=(r.v1-r.v0)/2,[u,v]=mid(r);
  for(let t=0;t<6;t++){const f=t/6,z=f*H*.98,e=inset(r,f*hu*.8+.05,f*hv*.8+.05),h=H*.2;D.box(e,z*.9,z*.9+h,'#4a4034');const it=[];for(const[side,len]of[['v',e.u1-e.u0],['u',e.v1-e.v0]])for(let i=0;i<len*1.9;i++){const a=R(),w=.35+R()*.65,d=.3+R()*.4;it.push(side==='v'?at2(0,e.u0+a*len,e.v1-d*.3,w,d):at2(0,e.u1-d*.3,e.v0+a*len,d,w));}
   it.sort((a,b)=>a.u1+a.v1-b.u1-b.v1).forEach(q=>{const zz=z*.9+R()*h*.5;D.box(q,zz,zz+1+R()*2.2,C[Math.floor(R()*8)],{trim:R()<.3?'#c8a468':null});});
   for(let i=0;i<2;i++){const q=D.P(e.u0+R()*(e.u1-e.u0),e.v1,z*.9+h*.7);D.line(q,[q[0]+(R()-.5)*I*1.4,q[1]-I*(.4+R()*.8)],['#9a9184','#b0683a','#6a7074'][i],3);}}
  const g=D.P(...ax(r,.76,.86),H*.32),c=D.c;c.strokeStyle='#a89a78';c.lineWidth=4;c.beginPath();c.arc(g[0],g[1],I*.42,0,7);c.stroke();for(let i=0;i<8;i++){const t=i*.785;D.line([g[0]+Math.cos(t)*I*.42,g[1]+Math.sin(t)*I*.42],[g[0]+Math.cos(t)*I*.6,g[1]+Math.sin(t)*I*.6],'#a89a78',4);}
  for(const d of ds){const L=D.len(r,d.f),p=inset(r,-.02),w=.95/L;D.fq(p,d.f,d.a-w,d.a+w,0,7.6,'#4c5a62','#c8a468',2);doorway(D,p,[d],5.4,'#4c5a62',k.glow);D.fq(p,d.f,d.a-w*1.7,d.a+w*1.7,7.4,10,'#2a2018','#ffd06a',1.8);words(D,p,d.f,d.a,8.7,'JUNK TITHE',2.1,'#ffe09a',{glow:'#ffb040',max:3});}
  // Granny in her hovering chair, and a one-armed servitor
  const q=D.P(u,v,H*1.12);D.glow([q[0],q[1]+I*.12],I*.9,'#7fd8ff',.7);c.fillStyle='#5a3a2a';c.fillRect(q[0]-I*.36,q[1]-I*.9,I*.16,I*.9);c.fillRect(q[0]-I*.36,q[1]-I*.2,I*.8,I*.18);person(D,[q[0]+I*.02,q[1]-I*.16],I*.82,'#8a5a7a',{head:'#e0c0a4'});dot(D,[q[0]+I*.01,q[1]-I*.94],I*.13,'#d8d8d8');const s=D.P(...ax(r,.94,.96),0);person(D,s,I*.95,'#6a6f70',{head:'#a8b0a0'});D.line([s[0]+I*.16,s[1]-I*.6],[s[0]+I*.55,s[1]-I*.8],'#9aa2a4',3);},
 // the gallows crane: her office is the cab, and the debtors swing under the boom
 crane(D,r,H,k,ds){const[u,v]=mid(r),b=inset(r,.2),I=D.g.IH;D.box(b,0,3,'#4a463e',{trim:'#e0b050'});plates(D,b,0,3,3);for(const f of FACES)for(let i=0,n=Math.round(D.len(b,f)*2);i<n;i++)if(i%2)D.fq(b,f,i/n,(i+1)/n,2.3,3,'#e0b050');
  const w=.75,z=H*.66,t=at2(0,u,v,w*2);for(const f of FACES){D.fq(t,f,0,1,3,z,'rgba(30,26,18,.5)');for(let i=0;i<4;i++){const a=3+(z-3)*i/4,e=3+(z-3)*(i+1)/4;D.line(D.F(t,f,0,a),D.F(t,f,1,e),'#7a5a22',3);D.line(D.F(t,f,1,a),D.F(t,f,0,e),'#7a5a22',3);D.line(D.F(t,f,0,e),D.F(t,f,1,e),k.roof,3);}D.line(D.F(t,f,0,3),D.F(t,f,0,z),k.roof,4);D.line(D.F(t,f,1,3),D.F(t,f,1,z),k.roof,4);}
  for(const o of[.38,.62])D.line(D.F(t,'v',o,3),D.F(t,'v',o,z),'#e8dcc0',1.6);for(let y=3.6;y<z;y+=1.1)D.line(D.F(t,'v',.38,y),D.F(t,'v',.62,y),'#e8dcc0',1.3);
  const cb=at2(0,u,v,2.4);D.box(cb,z,H*.95,k.wall,{trim:'#ffe09a'});plates(D,cb,z,z+1.6,4,{cols:['#a87a22','#8a6420','#7a4a2c']});D.wins(cb,z+2,H*.95-1,.8,k.glow,{w:.62});D.box(inset(cb,-.12),H*.95,H,'#5a4a2a',{trim:'#ffe09a'});board(D,inset(cb,-.1),z-.2,z+1.6,'IRONJAW','#1c1712','#ffe09a',{f:['u'],a0:.02,a1:.98});
  const a0=D.P(u,v,H+1),e=D.P(u,v-6.2,H*1.24),k2=D.P(u,v+2,H*.98),top=D.P(u,v,H*1.42);D.line(k2,e,'#3a2c12',9);D.line(k2,e,k.roof,6);for(let i=0;i<9;i++){const p=[a0[0]+(e[0]-a0[0])*i/9,a0[1]+(e[1]-a0[1])*i/9];D.line(p,[p[0]+3,p[1]+4],'#3a2c12',2);}D.line(D.P(u,v,H),top,k.wall,5);D.line(top,e,'#bbb3a0',2);D.line(top,k2,'#bbb3a0',2);D.box(at2(0,u,v+1.8,1),H*.84,H*.96,'#5a5650',{trim:'#8a7a68'});
  [[.42,1.2],[.62,2],[.8,1],[.98,1.7]].forEach(([q,d],i)=>{const p=[k2[0]+(e[0]-k2[0])*(.2+q*.8),k2[1]+(e[1]-k2[1])*(.2+q*.8)];cage(D,p,d,1.1);if(i===2)D.poly([[p[0]-I*.5,p[1]+I*1],[p[0],p[1]+I*.72],[p[0]+I*.5,p[1]+I*1]],'#b0552e','#e8dcc0',1);});dot(D,e,3,'#ff3a20');D.glow(e,I*.5,'#ff3a20',.8);
  for(const d of ds)D.fq(b,d.f,d.a-.1,d.a+.1,0,3,al(k.glow,.8),'#1a120b',1);},
 // a berth's number board, on its post at the head of the slip (v = the number; 0 = no number, no light)
 post(D,r,H,k,ds,s){const[u,v]=mid(r),b=at2(0,u,v,1.3,.18),c=D.c,on=!!s.v;D.box(at2(0,u,v,.55),0,1.2,'#5a5344',{trim:'#e0b050'});for(const o of[-.45,.45])D.line(D.P(u+o,v,1),D.P(u+o,v,H),'#6b6250',3);D.box(b,H*.5,H,on?'#1c1a16':'#141312',{trim:on?'#e0b050':'#4a443a'});
  words(D,b,'v',.5,H*.75,on?String(s.v):'—',H*.42,on?'#ffd06a':'#3a352c',{glow:on?'#ffb040':null});if(on)D.glow(D.P(u,v,H*.75),D.g.IH*1.1,'#ffb040',.25);const w=at2(0,u,v,.18,1.3);D.box(w,H*.5,H,'#1c1a16');words(D,w,'u',.5,H*.75,on?String(s.v):'—',H*.42,on?'#ffd06a':'#3a352c',{glow:on?'#ffb040':null});},
 // a quay crane with a cargo pod swinging off it
 gantry(D,r,H,k){const I=D.g.IH,L=longU(r),leg=[[.06,.12],[.94,.12],[.06,.88],[.94,.88]].map(q=>ax(r,q[0],q[1]));for(const[u,v]of leg){D.box(at2(0,u,v,.5),0,1.4,'#4a463e',{trim:'#e0b050'});D.box(at2(0,u,v,.28),1.4,H*.82,k.wall,{trim:'#f0c65a'});}
  const a=D.P(...ax(r,.5,.5),H*.82),p=[a[0],a[1]+I*2.2];for(const o of[-.4,.4])D.line([a[0]+o*I,a[1]],[p[0]+o*I,p[1]],'#a89a78',1.4);const q=ax(r,.5,.5),z=H*.82-2.2*I/D.g.ZPX;D.box(at2(0,q[0],q[1],L?1.7:1,L?1:1.7),z-3.2,z,'#3f6a78',{trim:'#8fc4d4'});
  D.box(sub(r,0,1,.36,.64),H*.82,H*.96,k.roof,{trim:'#ffe09a'});D.box(at2(0,...ax(r,.24,.5),1),H*.96,H*1.12,'#5a4a2a',{trim:'#ffe09a'});const e=D.P(...ax(r,.5,.5),H*.98);D.glow(e,I*.5,'#ff3a20',.8);dot(D,e,2.4,'#ff6a4a');},
 // Oskar Vay's office: two cargo containers, one lamp, a great many forms
 office(D,r,H,k,ds){const b=inset(r,.12),I=D.g.IH,t=sub(r,.3,1,.1,.8);const cont=(q,z0,z1,col)=>{D.box(q,z0,z1,col,{trim:'#a8c8c0'});for(const f of FACES){const n=Math.round(D.len(q,f)*5);for(let i=1;i<n;i++)D.line(D.F(q,f,i/n,z0+.4),D.F(q,f,i/n,z1-.4),'rgba(10,20,18,.35)',1);}};
  cont(b,0,H*.5,k.wall);D.wins(b,H*.14,H*.36,1.4,k.glow,{w:.7,frame:'#d8c07a'});cont(t,H*.5,H,'#8a4a30');board(D,t,H*.62,H*.9,['DOCK CONTROL','NO REFUNDS'],'#15120e','#ffd98a',{glow:'#ffb040'});const q=D.P(...ax(r,.12,.4),H*.5);D.line(q,[q[0],q[1]-I*2.4],'#8a8272',2);D.glow([q[0],q[1]-I*2.4],I*.6,'#ff3a20',.8);dot(D,[q[0],q[1]-I*2.4],2.5,'#ff8a70');
  const s=D.P(...ax(r,.16,.6),H*.8);D.glow(s,I*.5,'#7fd8ff',.7);dot(D,s,I*.2,'#d8d0b8');dot(D,[s[0]+I*.06,s[1]+I*.02],I*.06,'#ff3a20');},
 // hab boxes piled up anyhow, washing strung between them
 flop(D,r,H,k,ds){const b=inset(r,.15),R=rng(15),I=D.g.IH,C=['#6a5a4c','#54605f','#74503a','#5c5548'];let q=b;for(let z=0,i=0;z<H-1;z+=H/4,i++){q=i?{u0:b.u0+R()*.4,v0:b.v0+R()*.4,u1:b.u1+.22-R()*.42,v1:b.v1+.22-R()*.42}:b;D.box(q,z,z+H/4-.25,C[i%4],{trim:'#9a8a70'});plates(D,q,z+.1,z+H/4-.3,50+i,{cols:[C[i%4],sh2(C[i%4],1.15),'#6b5a48']});D.wins(q,z+1.3,z+2.9,1,'#ffc46a',{skip:z<1?skipDoor(ds):null,dark:3,w:.36});
    if(i)for(const f of FACES){D.fq(inset(q,-.1),f,.02,.98,z-.35,z,'#8a7a5a');for(let j=0;j<=6;j++)D.line(D.F(inset(q,-.1),f,.02+j*.16,z),D.F(inset(q,-.1),f,.02+j*.16,z+1),'#b0a080',1);D.line(D.F(inset(q,-.1),f,.02,z+1),D.F(inset(q,-.1),f,.98,z+1),'#b0a080',1.2);}}
  doorway(D,b,ds,3.6,'#6a5a48',k.glow);const[u,v]=ax(r,.28,.4);D.cyl(u,v,.55,H,H*1.24,'#6a5a48','#7a6a55','#8a7a68');washing(D,D.F(b,'v',0,H*1.06),D.F(b,'v',1,H*1.02),7);washing(D,D.F(b,'u',0,H*.8),D.F(b,'u',1,H*.8),6);
  const s=inset(r,.02);for(const f of FACES)board(D,s,H*.27,H*.42,f==='v'?'VACANCY':'BUNKS',"#1a0f16",'#ff9ad0',{f:[f],a0:.2,a1:.8,glow:'#ff4aa8',rim:'#ff8ac0'});},
 // coffin bunks in tiers behind gantries, and the sign with the asterisk
 stack(D,r,H,k,ds){const b=inset(r,.28),I=D.g.IH;D.box(b,0,H,'#3f484a',{trim:'#8fb4bc'});let i=0;const n5=5,h=H/n5;for(let t=0;t<n5;t++){const z=t*h;for(const f of FACES){const n=Math.round(D.len(b,f)/.72);for(let j=0;j<n;j++){i++;const a=(j+.5)/n,w=.27/D.len(b,f);if(t<2&&ds.some(d=>d.f===f&&Math.abs(d.a-a)<(t?0:.5)/D.len(b,f)))continue;const lit=i%4===0?'#8fe3ff':i%7===0?'#ffb060':null,q=D.F(b,f,a,z+h*.55);D.fq(b,f,a-w,a+w,z+.5,z+h*.86,'#59666a','#9ab0b6',.9);
     onWall(D,b,f,a,z+h*.52,c=>{c.fillStyle=lit||'#14191b';c.beginPath();c.arc(0,0,3.3,0,7);c.fill();c.strokeStyle='#aebfc4';c.lineWidth=1;c.stroke();});if(lit)D.glow(q,8,lit,.4);}
    if(t){const e=inset(r,.06);D.fq(e,f,0,1,z-.4,z,sh('#8a9aa0',f==='v'?.7:1));for(let j=0;j<=8;j++)D.line(D.F(e,f,j/8,z),D.F(e,f,j/8,z+1.3),'#c79a4a',1.1);D.line(D.F(e,f,0,z+1.3),D.F(e,f,1,z+1.3),'#d9a94a',1.4);}}
    if(t){const e=inset(r,.06);D.line(D.F(e,'u',.86,z-h),D.F(e,'u',.86,z),'#e8dcc0',1.4);D.line(D.F(e,'u',.94,z-h),D.F(e,'u',.94,z),'#e8dcc0',1.4);for(let y=.5;y<h;y+=.8)D.line(D.F(e,'u',.86,z-h+y),D.F(e,'u',.94,z-h+y),'#e8dcc0',1);}}
  doorway(D,b,ds,3.7,'#8fb4bc',k.glow);D.box(inset(r,.1),H,H+.8,'#363d3f',{trim:'#8fb4bc'});washing(D,D.F(r,'v',0,H*.7),D.F(r,'v',.9,H*.72),8);
  const s=inset(r,.3);D.box(s,H+.8,H*1.36,'#10181a',{trim:'#8fe3ff',lw:2});for(const f of FACES){words(D,s,f,.5,H*1.27,'THE COFFIN STACK',2.5,'#c8f2ff',{glow:'#4ad0ff'});words(D,s,f,.5,H*1.165,'ROOMS FROM 3₮',1.5,'#ffd98a');words(D,s,f,.5,H*1.085,'NOW WITH WINDOWS*',1.2,'#ff9ad0');}},
 den(D,r,H,k,ds){const b=inset(r,.12),I=D.g.IH;D.box(b,0,H*.75,k.wall,{trim:k.glow,lw:2.4});plates(D,b,0,2.4,18,{cols:['#4a2a52','#3a2240','#5a3a3a']});D.wins(b,3,4.8,1.2,k.glow,{skip:skipDoor(ds)});doorway(D,b,ds,5,'#8a2a7a',k.glow);board(D,inset(r,.06),H*.52,H*.74,['LUCKY YOU','DICE'],'#1c0a20','#ff9aea',{glow:'#ff3ac8',rim:k.glow});for(const f of FACES)for(let i=0,n=Math.round(D.len(b,f)*3.5);i<=n;i++)dot(D,D.F(inset(r,.05),f,i/n,H*.77),1.6,i%2?'#ffe08a':'#ff5ad0');
  D.box(inset(r,.4),H*.75,H*.88,k.roof,{trim:'#ffd06a'});const[u,v]=mid(r),d=at2(0,u,v,1.24);D.box(d,H*.95,H*1.5,'#f1ead8',{trim:'#b3262a'});for(const f of FACES)for(const p of f==='v'?[[.28,.3],[.72,.7],[.5,.5]]:[[.3,.3],[.3,.7],[.7,.3],[.7,.7]])dot(D,D.F(d,f,p[0],H*.95+p[1]*H*.55),2.4,'#b3262a');D.glow(D.P(u,v,H*1.2),I*1.6,k.glow,.25);},
 // the way down to where the lights died: a flooded stair, one lamp left
 hatch(D,r,H,k,ds,s){D.box(r,0,1.2,k.wall,{trim:'#e0b050'});plates(D,r,0,1.2,2);for(const f of FACES)for(let i=0,n=Math.round(D.len(r,f)*3);i<n;i+=2)D.fq(r,f,i/n,(i+1)/n,.7,1.2,'#d8a83a');const b=inset(r,.28),X=(a,e,c1)=>D.poly([D.P(b.u0,b.v0+(b.v1-b.v0)*a,1.2),D.P(b.u1,b.v0+(b.v1-b.v0)*a,1.2),D.P(b.u1,b.v0+(b.v1-b.v0)*e,1.2),D.P(b.u0,b.v0+(b.v1-b.v0)*e,1.2)],c1);
  X(0,1,'#030506');for(let i=2;i<7;i++)X(i/7,i/7+.09,`rgba(120,130,110,${i/7*.7})`);X(0,.3,'#06252a');for(const y of[.08,.17,.25])D.line(D.P(b.u0+.1,b.v0+(b.v1-b.v0)*y,1.2),D.P(b.u1-.2,b.v0+(b.v1-b.v0)*y,1.2),'rgba(80,220,200,.55)',1.3);D.glow(D.P(mid(b)[0],b.v0+.4,1.2),D.g.IH*1.1,'#3ad0c0',.35);
  const g={u0:r.u0,v0:r.v0,u1:r.u1,v1:r.v0+.3};for(const u of[r.u0+.15,r.u1-.15])D.box(at2(0,u,r.v0+.15,.26),1.2,H,'#6a5a3a',{trim:'#e0b050'});D.box(g,H,H+2.6,'#1c1a16',{trim:'#e0b050'});words(D,g,'v',.5,H+1.3,s.v?'LAUNDRY':'THE HUSH',1.9,'#8fe0d0',{glow:'#2aa090'});
  const q=D.P(r.u0+.5,r.v0+.3,H),e=[q[0]+3,q[1]+D.g.IH*.6];D.line(q,e,'#6a6a60',1.2);D.glow(e,D.g.IH*.9,k.glow,.55);dot(D,e,2.4,'#ffd98a');const p=D.P(r.u1-.5,r.v0+.3,H);D.line(p,[p[0]-6,p[1]+D.g.IH*.9],'#6a6a60',1.2);dot(D,[p[0]-6,p[1]+D.g.IH*.9],2.4,'#2a2a28');},
 // Bazaar stalls: patched canopies, lanterns, incense, things on hooks
 stall(D,r,H,k,ds,s){const L=longU(r),b=inset(r,.16),R=rng(s.x*31+s.y),I=D.g.IH;D.box(b,0,3.2,k.wall,{trim:'#a08550'});plates(D,b,0,3,s.x+s.y,{cols:['#6b5434','#5a4632','#5b5f60','#74502f']});const n=Math.max(2,Math.round((L?r.u1-r.u0:r.v1-r.v0)*2)),v=((s.x*5+s.y)>>2)%4,cols=[['#b0552e','#d8c8a0'],['#2f6b62','#c8c0a0'],['#8a6a2a','#5a3a5a'],['#7a2f4a','#d0a868']][v];
  for(let i=0;i<n*2;i++){const p=D.P(...ax(b,(i+.5)/n/2,.72),3.7);if(v===0)dot(D,p,I*.13,['#d86a2a','#c0342a','#e0b03a','#8a3a1a'][i%4]);else if(v===1){D.c.fillStyle=['#7a9ac0','#c8b98a','#9a5a30'][i%3];D.c.fillRect(p[0]-3,p[1]-4,6,6);}else if(v===2)person(D,p,I*.36,['#c9a24a','#7a4a6a','#4a7a6a'][i%3]);else dot(D,p,I*.11,['#8fb8ff','#ff9ad8','#7ff0d0'][i%3]);}
  for(const t of[.03,.97]){D.line(D.P(...ax(b,t,1),3),D.P(...ax(b,t,1),6.2),'#8a6a3a',2);D.line(D.P(...ax(b,t,0),3),D.P(...ax(b,t,0),H),'#8a6a3a',2);}
  for(let i=0;i<n;i++){const a=ax(r,i/n,0),a2=ax(r,(i+1)/n,0),e=ax(r,(i+1)/n,1),e0=ax(r,i/n,1),col=R()<.18?'#6b5a48':cols[i%2];D.poly([D.P(...a,H),D.P(...a2,H),D.P(...e,6),D.P(...e0,6)],col);const j=5.1-R()*.7;D.poly([D.P(...e0,6),D.P(...e,6),D.P(...e,j),D.P(...ax(r,(i+.5)/n,1),j-.5),D.P(...e0,j)],sh(col,.72));if(R()<.22){const p=D.P(...ax(r,(i+.5)/n,.5),7);D.c.fillStyle='rgba(90,70,50,.9)';D.c.fillRect(p[0]-5,p[1]-3,9,6);}}
  for(const t of[.12,.5,.88]){const p=D.P(...ax(r,t,1),5.2),q=[p[0],p[1]+I*.2];D.line(p,q,'#8a7a5a',1);D.glow(q,I*.6,k.glow,.6);dot(D,q,2.6,'#fff0c0');}if(v>1){const q=ax(r,.3,.6);D.smoke(q[0],q[1],H-3);}},
 // carts along the Spine: food, the recruiter, the gold-suit seller, a Grotflix screen
 cart(D,r,H,k,ds,s){const I=D.g.IH,b=inset(r,.12),c=D.c,L=longU(r),f=L?'v':'u',t=(s.v|0)%5;const wheels=()=>{for(const a of[.18,.82]){const q=D.F(b,f,a,.7);dot(D,q,I*.2,'#15110d');dot(D,q,I*.09,'#8a7a68');}};
  if(t===3){for(const w of[.08,.92])D.line(D.P(...ax(r,w,.5),0),D.P(...ax(r,w,.5),H),'#4a4038',4);D.box(sub(r,0,1,.2,.7),0,1.6,'#4a4038',{trim:'#8a7a68'});const e=sub(r,.02,.98,.4,.6);D.box(e,2.6,H,'#1a1414',{trim:'#8a7a68'});D.fq(e,f,.05,.95,3.2,H-.6,'#2a0a0c','#e23a34',1.6);words(D,e,f,.5,H*.66,'GROTFLIX',2.1,'#ff5a4a',{glow:'#ff2a1a'});words(D,e,f,.5,H*.44,'BUFFERIN…',1,'#f4ead0');D.glow(D.F(e,f,.5,H*.6),I*1.6,'#ff3a2a',.3);return;}
  if(t===1){D.box(b,0,3.4,'#7a2420',{trim:'#e8c66a'});for(const a of[.06,.94])D.line(D.P(...ax(b,a,.4),3),D.P(...ax(b,a,.4),H*1.3),'#c9a24a',3);const e=sub(r,0,1,.32,.46);D.box(e,H*.95,H*1.35,'#7a2420',{trim:'#e8c66a'});words(D,e,f,.5,H*1.15,'RECRUITMENT',1.9,'#fff0c0',{glow:'#ffb040'});words(D,b,f,.5,1.7,'SIGN HERE',1.4,'#ffe09a');person(D,D.P(...ax(b,.5,.45),3.2),I*.78,'#4a5a3a');return;}
  if(t===2){D.box(sub(r,.05,.75,.2,.8),0,2.6,'#c9a24a',{trim:'#fff0b0'});words(D,sub(r,.05,.75,.2,.8),f,.5,1.35,'MEMBERSHIPS 50₮',1.2,'#3a1f08');person(D,D.P(...ax(r,.86,.6),0),I*1.25,'#f0c24a');const q=D.P(...ax(r,.4,.5),2.6);D.glow([q[0],q[1]-I*.5],I,'#c08bff',.35);D.line(q,[q[0],q[1]-I*1.2],'#c9a24a',2.4);eye(D,[q[0],q[1]-I*1.4],I*.46);return;}
  D.box(b,.8,3.4,t?'#5a4a3a':'#7a4a2a',{trim:'#c8a468'});plates(D,b,.9,3.3,s.x,{cols:t?HULL:['#7a4a2a','#8a5a34','#6b3a24']});wheels();if(t){for(let i=0;i<5;i++){const p=ax(b,.12+i*.19,.5);D.box(at2(0,p[0],p[1],.42),3.4,4.4+(i*7%3),['#54626a','#9a5a30','#8a7a4e'][i%3],{trim:'#c8a468'});}}
  else{D.glow(D.P(...ax(b,.5,.5),4),I*.9,'#ff7a2a',.6);for(let i=0;i<5;i++){const p=D.P(...ax(b,.15+i*.17,.6),3.6);D.line(p,[p[0]+3,p[1]-I*.5],'#c8b98a',1.4);dot(D,[p[0]+1.6,p[1]-I*.3],3,'#a0522d');}D.smoke(...ax(b,.5,.4),3);}
  for(const a of[.06,.94])D.line(D.P(...ax(b,a,.5),3),D.P(...ax(b,a,.5),H*.86),'#8a6a3a',2);D.hip(inset(r,-.05),H*.8,H,L?.2:.45,L?.45:.2,t?'#4a5a5a':'#b0552e','#c8a468');const q=D.P(...ax(r,.96,1),H*.7);D.glow(q,I*.6,'#ffd98a',.7);dot(D,q,2.5,'#fff0c0');},
/* ---- the Saint Ossian's Lament ---- */
 // the long mirror and the back bar, black marble and gold
 bar(D,r,H,k){const b=inset(r,.08),I=D.g.IH;marble(D,b,0,H,14);for(const f of FACES){const L=D.len(b,f);if(L<2){D.fq(b,f,.15,.85,1,H-1,'#2a2438',GOLD,1.4);continue;}
   D.fq(b,f,.03,.97,2.4,H-.8,'#30465a',GOLD,2);for(let i=0;i<5;i++){const a=.06+i*.19;D.poly([D.F(b,f,a,2.5),D.F(b,f,a+.05,2.5),D.F(b,f,a+.13,H-.9),D.F(b,f,a+.08,H-.9)],'rgba(205,232,255,.17)');}const n=Math.round(L*4);D.line(D.F(b,f,.03,2.4),D.F(b,f,.97,2.4),GOLDL,2);
   for(let i=0;i<n;i++){const a=.05+.9*(i+.5)/n,w=.055/L,col=['#a060ff','#c08bff','#e0b050','#8a4ae0','#58d8c8'][(i*3)%5],t=2.6+[1.7,2.3,1.4][i%3];if(i%7===5)continue;D.fq(b,f,a-w,a+w,2.5,t,col);D.fq(b,f,a-w*.4,a+w*.4,t,t+.6,col);}
   D.fq(b,f,.03,.97,.3,2,'#121016',GOLD,1.2);for(let i=1;i<L*3;i++)D.line(D.F(b,f,.03+.94*i/(L*3),.3),D.F(b,f,.03+.94*i/(L*3),2),'rgba(216,173,78,.55)',1);const e=D.F(b,f,.5,H);D.glow([e[0],e[1]-I*.4],I*2.4,'#a060ff',.45);rays(D,e,I*1.5,-Math.PI,0,12,GOLD,2.6);words(D,b,f,.5,H-2.1,'C L A R I T Y',2.2,'#ecd8ff',{glow:'#a04aff',font:DECO,max:L*.6});eye(D,[e[0],e[1]-I*.6],I*.52);}},
 // the vending shrine, with the Founder's smiling face
 clarity(D,r,H,k,ds,s){const b=inset(r,.12),I=D.g.IH;D.box(r,0,.6,'#3a3640',{trim:GOLD});marble(D,b,.6,H*.8,5);D.box(inset(r,.22),H*.8,H*.9,'#3a3340',{trim:GOLD});for(const f of FACES){D.fq(b,f,.14,.86,1.2,H*.44,'#5a2aa0',GOLD,1.4);for(let i=0;i<3;i++)D.fq(b,f,.2+i*.22,.34+i*.22,1.4,H*.36,'#c89aff');const q=D.F(b,f,.5,H*.62);D.glow(q,I*.9,'#c08bff',.6);dot(D,q,I*.32,GOLD);dot(D,[q[0]-I*.11,q[1]-I*.05],1.7,'#2a1608');dot(D,[q[0]+I*.11,q[1]-I*.05],1.7,'#2a1608');D.c.strokeStyle='#2a1608';D.c.lineWidth=1.6;D.c.beginPath();D.c.arc(q[0],q[1]+I*.02,I*.17,.2,2.9);D.c.stroke();}
  const q=D.P(...mid(r),H*.9);rays(D,q,I*.9,-Math.PI,0,8,GOLDL,2);dot(D,q,I*.2,GOLDL);},
 // the Founder's motto in gold on the promenade wall
 motto(D,r,H){marble(D,r,0,H,33);for(const f of FACES){const L=D.len(r,f);if(L<2)continue;D.fq(r,f,.015,.985,H*.36,H*.8,'#120f16',GOLD,2);words(D,r,f,.5,H*.58,MOTTO,H*.27,GOLDL,{glow:'#d89a2a',font:DECO,max:L*.92});for(let i=0,n=Math.round(L*2.5);i<=n;i++)D.line(D.F(r,f,i/n,0),D.F(r,f,i/n,H*.28),'rgba(216,173,78,.6)',1.3);const q=D.F(r,f,.5,H);rays(D,q,D.g.IH*1.1,-Math.PI,0,10,GOLD,2.2);eye(D,[q[0],q[1]-D.g.IH*.42],D.g.IH*.42);}},
 // a brass Founder knocked off his plinth, propped where he fell, still pointing
 fallen(D,r,H,k,ds,s){const S=Math.min(r.u1-r.u0,r.v1-r.v0),I=D.g.IH,[u,v]=mid(r);marble(D,at2(0,u-S*.12,v-S*.12,S*.62),0,2.2,s.x);const q=D.P(u+S*.1,v+S*.2,0);D.c.fillStyle='rgba(0,0,0,.4)';D.c.beginPath();D.c.ellipse(q[0]+I*.3,q[1]+I*.02,I*.75,I*.2,0,0,7);D.c.fill();castor(D,[q[0]+I*.62,q[1]],I*1.9,-.72);for(const[x,y]of[[-.5,.12],[-.2,.3],[.9,.16]])dot(D,[q[0]+x*I,q[1]+y*I],I*.07,'#c9962e');},
 // still on his plinth
 statue(D,r,H,k,ds,s){const[u,v]=mid(r),I=D.g.IH;marble(D,inset(r,.14),0,2.6,s.x);D.box(inset(r,.24),2.6,3.2,'#3a3340',{trim:GOLD});for(const f of FACES)words(D,inset(r,.14),f,.5,1.3,'CASTOR',1.2,GOLDL,{font:DECO});castor(D,D.P(u,v,3.2),(H-3.2)*D.g.ZPX*.95);},
 // an Ork war-banner on its pole: squig skull, red cloth, crossed teeth
 banner(D,r,H){const[u,v]=mid(r),c=D.c,I=D.g.IH,p=D.P(u,v,0),t=D.P(u,v,H);D.cyl(u,v,.3,0,.8,'#4a3524','#33241a');D.line(p,t,'#2a1c10',5);D.line(p,t,'#7a5a34',2.6);
  const w=I*1.15,y0=t[1]+I*.2,h=(p[1]-t[1])*.62;D.line([t[0]-w*.6,y0],[t[0]+w*.6,y0],'#7a5a34',3);
  c.beginPath();c.moveTo(t[0]-w*.52,y0);c.lineTo(t[0]+w*.52,y0);c.lineTo(t[0]+w*.48,y0+h*.86);c.lineTo(t[0]+w*.24,y0+h);c.lineTo(t[0]+w*.04,y0+h*.84);c.lineTo(t[0]-w*.2,y0+h*.98);c.lineTo(t[0]-w*.5,y0+h*.8);c.closePath();c.fillStyle='#a3231c';c.fill();c.strokeStyle='#3a0c08';c.lineWidth=1.4;c.stroke();
  c.fillStyle='#f0e4c0';for(const k of[-1,1]){c.save();c.translate(t[0],y0+h*.42);c.rotate(k*.7);c.beginPath();c.moveTo(-w*.07,-h*.27);c.lineTo(w*.07,-h*.27);c.lineTo(0,h*.29);c.closePath();c.fill();c.restore();}
  dot(D,[t[0],t[1]-I*.05],I*.2,'#d8cfae');dot(D,[t[0]-I*.08,t[1]-I*.07],I*.05,'#2a0c08');dot(D,[t[0]+I*.08,t[1]-I*.07],I*.05,'#2a0c08');},
 // champagne tower, long dry
 fountain(D,r,H){const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.5,I=D.g.IH;D.cyl(u,v,R,0,1.6,'#2a2830','#17151c',GOLD);D.ell(u,v,1.6,R*.82,'#3a3020','rgba(255,230,160,.5)',1);let z=1.6;for(const k of[.62,.42,.24]){D.cyl(u,v,.12,z,z+(H-2)/3.4,GOLD);z+=(H-2)/3.4;const q=D.P(u,v,z);D.cyl(u,v,R*k,z-.5,z,'#c9962e','#5a4418',GOLDL);for(let i=0;i<8;i++){const t=i*.785;dot(D,[q[0]+Math.cos(t)*R*k*D.g.IW*.66,q[1]+Math.sin(t)*R*k*D.g.IH*.66],1.6,'#fff2c8');}}castor(D,D.P(u,v,z),I*1.15);},
 // the choir seat: a brass sunburst round an empty chair
 cradle(D,r,H,k){const b=inset(r,.1),I=D.g.IH;marble(D,b,0,1.6,7);const[u,v]=mid(r),q=D.P(u-.2,v-.2,H*.62);rays(D,q,I*1.7,-Math.PI*1.08,Math.PI*.08,14,GOLD,2.6);D.c.strokeStyle=GOLD;D.c.lineWidth=3;D.c.beginPath();D.c.arc(q[0],q[1],I*.62,0,7);D.c.stroke();D.glow(q,I*1.5,k.glow,.55);eye(D,q,I*.42);D.box(at2(0,u,v,.9),1.6,3.4,'#1f3a3c',{trim:k.glow});for(const[t,w]of[[.12,.15],[.88,.15],[.12,.85],[.88,.85]]){const p=ax(r,t,w);D.line(D.P(...p,1),D.P(...p,H*.6),GOLD,2.4);D.glow(D.P(...p,H*.6),7,k.glow,1);dot(D,D.P(...p,H*.6),2.2,'#e9fff7');}},
 // the Navigator's throne, between two tonic vats
 throne(D,r,H,k){const[u,v]=mid(r),I=D.g.IH,R=Math.min(r.u1-r.u0,r.v1-r.v0)*.5,W=Math.max(.42,R*.62);D.box(inset(r,.03),0,.7,'#2c2a32',{trim:GOLD});D.box(inset(r,.03+R*.14),.7,1.3,'#3a3742',{trim:GOLD});
  const L=longU(r),vat=t=>{const q=L?[u+t,v-R*.35]:[u-R*.35,v+t];D.cyl(q[0],q[1],R*.24,1.3,H*.78,'#7a3ae0','#d8b8ff',GOLD);D.cyl(q[0],q[1],R*.28,1.3,2,GOLD);D.glow(D.P(...q,H*.45),I*.9,k.glow,.5);const a=D.P(...q,H*.78),e=D.P(u,v-W*.7,H*.95);D.c.strokeStyle='#c9962e';D.c.lineWidth=2.4;D.c.beginPath();D.c.moveTo(...a);D.c.quadraticCurveTo(a[0],e[1]-6,e[0],e[1]);D.c.stroke();},far=(L?r.u1-r.u0:r.v1-r.v0)*.5-R*.3;vat(-far);
  const q=D.P(u,v-W*.7,H);rays(D,q,I*1.35,-Math.PI*1.05,Math.PI*.05,12,GOLD,2.8);marble(D,{u0:u-W,v0:v-W,u1:u+W,v1:v-W*.35},1.3,H,21);D.box({u0:u-W*.85,v0:v-W*.4,u1:u+W*.85,v1:v+W*.7},1.3,3.4,'#5a1f4a',{trim:GOLD});for(const x of[-1,1])D.box({u0:u+x*W*.85-.08,v0:v-W*.4,u1:u+x*W*.85+.08,v1:v+W*.7},3.4,4.8,GOLD);D.glow(q,I*1.5,k.glow,.55);eye(D,q,I*.5);vat(far);},
 // the warp drive in its brass cage
 core(D,r,H,k,ds){const I=D.g.IH;marble(D,r,0,2,9);const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.4;for(const f of FACES)for(let i=1,n=Math.round(D.len(r,f)*3);i<n;i++)D.line(D.F(r,f,i/n,.2),D.F(r,f,i/n,1.7),'rgba(216,173,78,.5)',1.1);const long=longU(r)||(r.v1-r.v0)>(r.u1-r.u0)+.5,far=long?[.11,.89]:[];
  const side=t=>{const q=ax(r,t,.5);D.cyl(q[0],q[1],.46,2,H*.6,'#a87a2c',null,GOLDL);D.cyl(q[0],q[1],.5,H*.28,H*.36,'#6a4a18');D.dome(q[0],q[1],.4,H*.6,1.2,GOLD);const a=D.P(...q,H*.5),e=D.P(u,v,H*.85);D.c.strokeStyle='#8a6424';D.c.lineWidth=5;D.c.beginPath();D.c.moveTo(...a);D.c.quadraticCurveTo(a[0],e[1],e[0],e[1]);D.c.stroke();};if(long)side(far[0]);
  D.cyl(u,v,R*1.05,2,H*.24,'#a87a2c',null,GOLDL);D.cyl(u,v,R*.7,H*.24,H*.78,k.glow,'#d8f8ff');for(let i=0;i<4;i++)D.ell(u,v,H*(.3+i*.12),R*.74,null,'rgba(20,40,50,.55)',3);D.glow(D.P(u,v,H*.5),D.g.IW*R*1.1,k.glow,.45);
  for(let i=0;i<5;i++){const t=.1+i*.38,x=Math.cos(t+.25)*R*.98,y=Math.sin(t+.25)*R*.98;D.line(D.P(u+x,v+y,H*.24),D.P(u+x,v+y,H*.8),GOLD,3.4);}D.cyl(u,v,R*1.05,H*.78,H,'#a87a2c',null,GOLDL);D.dome(u,v,R*.62,H,3,'#d8ad4e');const q=D.P(u+R*.55,v+R*.55,H*.88);eye(D,q,I*.42);if(long)side(far[1]);for(const d of ds)D.fq(r,d.f,d.a-.08,d.a+.08,0,2,al(k.glow,.85));},
 spiral(D,r,H,k){const[u,v]=mid(r),I=D.g.IH,R=Math.min(r.u1-r.u0,r.v1-r.v0)*.47;D.cyl(u,v,R,0,.8,'#2a2830','#201e26',GOLD);D.ell(u,v,.8,R*.7,null,'rgba(216,173,78,.6)',1.4);const n=20,st=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2.8-1;st.push({t,z:.8+i/n*(H-1)});}
  const seg=o=>{const a=D.P(u,v,o.z),b=D.P(u+Math.cos(o.t)*R,v+Math.sin(o.t)*R,o.z),e=D.P(u+Math.cos(o.t+.46)*R,v+Math.sin(o.t+.46)*R,o.z),h=D.g.ZPX*3;D.poly([b,e,[e[0],e[1]+3],[b[0],b[1]+3]],'#8a6424');D.poly([a,b,e],'#2f2b36',GOLD,1.3);D.line(b,[b[0],b[1]-h],GOLD,1.4);D.line([b[0],b[1]-h],[e[0],e[1]-h-D.g.ZPX*(H-1)/n],GOLDL,2.6);};
  st.filter(o=>Math.cos(o.t)+Math.sin(o.t)<0).forEach(seg);D.cyl(u,v,.17,.8,H+2,'#c9962e',GOLDL);st.filter(o=>Math.cos(o.t)+Math.sin(o.t)>=0).forEach(seg);const q=D.P(u,v,H+2);D.glow([q[0],q[1]-I*.3],I*.9,'#ffe6a0',.6);dot(D,[q[0],q[1]-I*.25],I*.24,'#fff2c8');rays(D,[q[0],q[1]-I*.25],I*.8,-Math.PI,0,8,GOLD,2);},
/* ---- the siege of the singing room ---- */
 // a dockyard hauler on tracks, with a girder where the bumper was
 crawler(D,r,H,k){const L=longU(r),I=D.g.IH,f=L?'v':'u';for(const w of[[.02,.24],[.76,.98]]){const t=sub(r,.02,.84,w[0],w[1]);D.box(t,0,2.2,'#2a2622',{trim:'#5a5248'});for(let i=0;i<5;i++)dot(D,D.F(t,f,(i+.5)/5,1.1),I*.15,'#6a6258');}
  const b=sub(r,.04,.82,.12,.88);D.box(b,1.8,H*.55,k.wall,{trim:'#d8c06a'});plates(D,b,1.9,H*.5,57,{cols:['#7a6a3a','#8a7840','#6a5a34','#74502f']});const cab=sub(r,.44,.78,.2,.8);D.box(cab,H*.55,H,'#8a7840',{trim:'#d8c06a'});for(const q of FACES)D.fq(cab,q,.15,.85,H*.66,H*.9,'#ffd98a','#2a2218',1.4);
  words(D,b,f,.42,H*.36,'WIDE LOAD',1.5,'#1c1810',{max:D.len(b,f)*.8});const a=D.P(...ax(r,.8,.5),2.6),e=D.P(...ax(r,1.12,.5),2.6);D.line(a,e,'#1c1a18',I*.34);D.line(a,e,'#8b969b',I*.16);dot(D,e,I*.2,'#b0562a');for(const w of[.22,.78])D.glow(D.P(...ax(r,.84,w),3.2),I*.6,k.glow,.6);},
 // a folding table under an awning
 command(D,r,H,k){const b=inset(r,.2),I=D.g.IH;D.box(sub(r,.14,.86,.25,.75),0,2.8,'#4a4438',{trim:'#8a7a68',top:'#cfc5a8'});const q=D.P(...mid(r),2.9);D.poly([[q[0]-I*.3,q[1]],[q[0],q[1]-I*.13],[q[0]+I*.26,q[1]],[q[0]-I*.04,q[1]+I*.13]],'#f4f0e0','#8a7a68',1);
  for(const[t,w]of[[.05,.1],[.95,.1],[.05,.9],[.95,.9]]){const p=ax(r,t,w);D.line(D.P(...p,0),D.P(...p,H*.8),'#8a7a68',2.4);}D.hip(b,H*.78,H,.5,.5,k.roof,'#a8b49a');D.glow(q,I*1.2,k.glow,.35);},
 // a stack of loudspeakers on a scaffold
 horns(D,r,H,k){const I=D.g.IH,b=inset(r,.1);for(const f of FACES)for(const a of[.05,.95])D.line(D.F(b,f,a,0),D.F(b,f,a,H),'#5a5248',3);for(let j=0;j<3;j++){const z=1+j*(H-1)/3;D.box(inset(r,.16),z,z+(H-1)/3-.4,k.wall,{trim:'#8b979b'});for(const f of FACES){const n=Math.max(1,Math.round(D.len(b,f)));for(let i=0;i<n;i++){const q=D.F(inset(r,.16),f,(i+.5)/n,z+(H-1)/6-.2);dot(D,q,I*.26,'#8b979b');dot(D,q,I*.2,'#15181a');dot(D,q,I*.07,k.glow);}}}},
/* ---- St. Deductius (the hospital) ---- */
 // white tile and cold light, a glowing red halo over the door, and a much smaller sign for everyone else
 medicae(D,r,H,k,ds){const I=D.g.IH,L=longU(r),W='#d9dcd8',RED='#e2302f';D.box(r,0,.7,'#9aa1a2',{trim:'#e9ecea'});const b=inset(r,.3);
  const tiles=(q,z0,z1)=>{for(const f of FACES){const n=Math.round(D.len(q,f)*2);for(let z=z0+1.5;z<z1;z+=1.5)D.line(D.F(q,f,0,z),D.F(q,f,1,z),'rgba(120,132,136,.32)',.7);for(let i=1;i<n;i++)D.line(D.F(q,f,i/n,z0),D.F(q,f,i/n,z1),'rgba(120,132,136,.2)',.7);}};
  D.box(b,.7,H*.5,W,{trim:'#f6f8f6',lw:2,top:'#aeb6b8'});tiles(b,.7,H*.5);const sk=skipDoor(ds.map(d=>d));
  D.wins(b,1.9,4.1,1.15,'#d8f2ff',{skip:(f,a,hw)=>ds.some(d=>d.f===f&&Math.abs(d.a-a)<hw+1.5/D.len(b,f)),w:.72,frame:'#6d787c',dark:7});D.wins(b,H*.31,H*.42,.95,'#d8f2ff',{w:.6,frame:'#6d787c',dark:4});
  for(const f of FACES)D.fq(b,f,0,1,H*.245,H*.275,f==='v'?'#b8262a':RED);
  // grime where nobody important looks
  {const R=rng(61);for(const f of FACES)for(let i=0;i<D.len(b,f)*1.3;i++){const a=R(),w=.05+R()*.05;D.fq(b,f,Math.max(0,a-w/D.len(b,f)),Math.min(1,a+w/D.len(b,f)),.7,.7+R()*3,'rgba(96,82,58,.28)');}}
  // the canopy over the doors
  for(const d of ds){const n=D.len(b,d.f),w=1.5/n,a0=Math.max(0,d.a-w),a1=Math.min(1,d.a+w);D.fq(b,d.f,a0,a1,.7,H*.24,'#f2f5f3','#8a9498',1.4);}
  doorway(D,b,ds,4.4,'#c9cfcd','#eaffff');for(const d of ds){const n=D.len(b,d.f);words(D,b,d.f,d.a,H*.262,'MEMBERS',1.5,'#fff',{max:2.4});onWall(D,b,d.f,Math.min(.94,d.a+2.3/n),3.4,c=>{c.fillStyle='#8a7a4a';c.fillRect(-11,-4,22,7);c.fillStyle='#1c1810';c.font='900 4px sans-serif';c.textAlign='center';c.fillText('EVERYONE ELSE \u2192',0,1,20);});}
  // upper block, set back, with the name in lights
  const u1=L?sub(r,.1,.72,.16,.8):sub(r,.16,.86,.14,.8);D.box(u1,H*.5,H*.94,W,{trim:'#f6f8f6',lw:2,top:'#8f999c'});tiles(u1,H*.5,H*.94);D.wins(u1,H*.55,H*.63,.8,'#d8f2ff',{w:.5,frame:'#6d787c',dark:3});
  board(D,u1,H*.69,H*.87,"ST. DEDUCTIUS",'#f7f9f7','#c4201f',{glow:'#ff8a80',rim:'#c4201f',a0:.03,a1:.97,font:"'Alegreya Sans SC','Arial Narrow',sans-serif"});
  // landing ring on the low roof
  {const q=L?ax(r,.86,.5):ax(r,.92,.5),R=Math.min(1.25,(r.v1-r.v0)*.2);D.ell(q[0],q[1],H*.5,R,'#59646a','#f1f3f0',2);D.ell(q[0],q[1],H*.5,R*.66,null,RED,2.4);D.glow(D.P(q[0],q[1],H*.5),I*1.2,RED,.35);}
  // tanks and vents
  {const q=[u1.u0+.7,u1.v0+.7];D.cyl(q[0],q[1],.42,H*.94,H*1.12,'#b9c2c2',null,'#f1f3f0');D.cyl(q[0]+1.1,q[1],.32,H*.94,H*1.06,'#b9c2c2',null,'#f1f3f0');}
  // the halo
  const[mu,mv]=mid(u1),q=D.P(mu,mv,H*.94),c=D.c,y=q[1]-I*2.05;D.box(at2(0,mu,mv,1.3,.8),H*.94,H*1.02,'#aeb6b8',{trim:'#f1f3f0'});for(const x of[-.5,.5])D.line([q[0]+x*I*.7,q[1]-I*.25],[q[0]+x*I*.7,y+I*.95],'#6d787c',3);
  D.glow([q[0],y],I*3.1,'#ff3b30',.42);c.lineWidth=I*.3;c.strokeStyle='#ff3b30';c.beginPath();c.arc(q[0],y,I*1.12,0,7);c.stroke();c.lineWidth=I*.1;c.strokeStyle='#ffd9d2';c.beginPath();c.arc(q[0],y,I*1.12,0,7);c.stroke();
  c.fillStyle='#fff4ee';c.beginPath();c.moveTo(q[0]-I*.42,y-I*.55);c.lineTo(q[0]+I*.42,y-I*.55);c.quadraticCurveTo(q[0]+I*.42,y+I*.05,q[0]+I*.09,y+I*.16);c.lineTo(q[0]+I*.09,y+I*.46);c.lineTo(q[0]+I*.32,y+I*.6);c.lineTo(q[0]-I*.32,y+I*.6);c.lineTo(q[0]-I*.09,y+I*.46);c.lineTo(q[0]-I*.09,y+I*.16);c.quadraticCurveTo(q[0]-I*.42,y+I*.05,q[0]-I*.42,y-I*.55);c.fill();dot(D,[q[0],y-I*.28],I*.13,'#ff3b30');
  // the queue
  for(const d of ds.slice(0,1)){const n=D.len(b,d.f),C=['#7a6a52','#5a6470','#6f4a3a','#59604a','#80705a'];for(let i=0;i<5;i++)person(D,D.F(r,d.f,Math.max(.03,d.a-(1.7+i*.62)/n),0),I*(.66+.06*(i%2)),C[i]);person(D,D.F(r,d.f,Math.min(.97,d.a+1.1/n),0),I*.86,'#e9ebe6',{gun:1,head:'#c4201f'});}},
 // the gunship that comes for you: white armour, red halo, engines either side, a gun on the nose
 medship(D,r,H,k){const L=longU(r),I=D.g.IH,W='#e4e4de',far=sub(r,.18,.62,0,.22),near=sub(r,.18,.62,.78,1);
  for(const t of[.24,.7])for(const w of[.34,.66]){const q=ax(r,t,w);D.line(D.P(q[0],q[1],0),D.P(q[0],q[1],2.2),'#4a5256',4);}
  const pod=p=>{D.hip(p,H*.3,H*.72,.08,.08,'#b9bfbd','#f1f3f0');const e=ax(p,0,.5),z=D.P(e[0],e[1],H*.5);D.glow(z,I*.8,'#ff8a4a',.6);dot(D,z,I*.15,'#ffd9a0');};pod(far);
  const a=sub(r,.06,.8,.24,.76);D.hip(a,1.6,H*.95,.14,.14,W,'#f8f8f4');for(const f of FACES){D.fq(a,f,0,1,2.6,3.5,f==='v'?'#a81f20':'#d42a2a');}
  const n=sub(r,.76,1,.3,.7);D.hip(n,1.8,H*.72,L?.4:.16,L?.16:.4,'#cfd4d2','#f8f8f4');const g=D.P(...ax(r,.96,.5),2.4);D.line(g,D.P(...ax(r,1.1,.5),2.2),'#1c2023',5);D.glow(D.P(...ax(r,.88,.5),H*.66),I*.55,'#9fe0ff',.7);
  pod(near);const f=L?'v':'u';words(D,sub(r,.06,.8,.24,.8),f,.5,H*.62,'TRAUMA',2,'#c4201f',{max:D.len(a,f)*.7});
  const[u,v]=ax(r,.42,.5),q=D.P(u,v,H*.95),c=D.c;D.glow([q[0],q[1]-I*.5],I*1,'#ff3b30',.5);c.strokeStyle='#ff3b30';c.lineWidth=I*.13;c.beginPath();c.ellipse(q[0],q[1]-I*.45,I*.62,I*.26,0,0,7);c.stroke();c.strokeStyle='#ffd9d2';c.lineWidth=I*.04;c.beginPath();c.ellipse(q[0],q[1]-I*.45,I*.62,I*.26,0,0,7);c.stroke();},
 desk(D,r,H){const b=inset(r,.12);D.box(b,0,H,'#d9dcd8',{trim:'#f6f8f6',top:'#f1f3ef'});for(const f of FACES)D.fq(b,f,0,1,H*.55,H*.72,f==='v'?'#a81f20':'#d42a2a');const L=longU(r),n=Math.max(1,Math.round((L?r.u1-r.u0:r.v1-r.v0)/2.4));for(let i=0;i<n;i++){const q=ax(r,(i+.5)/n,.45),s=at2(0,q[0],q[1],.34,.34);D.box(s,H,H+1.6,'#3a4448');D.fq(s,'v',.12,.88,H+.4,H+1.4,'#9fe8ff');D.fq(s,'u',.12,.88,H+.4,H+1.4,'#c8f4ff');}},
 ticket(D,r,H){const b=inset(r,.24);D.box(b,0,H,'#4a5256',{trim:'#ff5a5a'});for(const f of FACES){D.fq(b,f,.1,.9,H*.55,H*.92,'#1a0606','#ff5a5a',1);words(D,b,f,.5,H*.735,'4',2.2,'#ff5a5a',{glow:'#ff3b30'});D.fq(b,f,.3,.7,H*.36,H*.42,'#f4f4ee');}const q=D.P(...mid(r),H);D.glow(q,D.g.IH*.7,'#ff5a5a',.4);},
 // the saint, holding out a hand for your card
 saint(D,r,H){const[u,v]=mid(r),I=D.g.IH,c=D.c;D.box(inset(r,.15),0,1.4,'#8f999c',{trim:'#f1f3f0'});D.box(inset(r,.4),1.4,3,'#b9c2c2',{trim:'#f1f3f0'});const q=D.P(u,v,3),h=(H-3)*D.g.ZPX*1.25,g=c.createLinearGradient(q[0]-h*.2,0,q[0]+h*.2,0);g.addColorStop(0,'#9a968a');g.addColorStop(.6,'#f4f0e4');g.addColorStop(1,'#bdb8aa');c.fillStyle=g;c.beginPath();c.moveTo(q[0]-h*.26,q[1]);c.quadraticCurveTo(q[0]-h*.12,q[1]-h*.5,q[0]-h*.15,q[1]-h*.74);c.lineTo(q[0]+h*.15,q[1]-h*.74);c.quadraticCurveTo(q[0]+h*.12,q[1]-h*.5,q[0]+h*.26,q[1]);c.fill();
  dot(D,[q[0],q[1]-h*.84],h*.1,'#efeadd');D.line([q[0]+h*.12,q[1]-h*.66],[q[0]+h*.36,q[1]-h*.52],'#e4dfd2',Math.max(3,h*.07));D.glow([q[0],q[1]-h*.9],I*.9,'#ff3b30',.5);c.strokeStyle='#ff3b30';c.lineWidth=Math.max(2,h*.045);c.beginPath();c.arc(q[0],q[1]-h*.86,h*.2,0,7);c.stroke();},
 bed(D,r,H,k,ds,s){const b=inset(r,.12,.06),lux=s.v===3,C=lux?'#7a1f2a':['#a9b8bc','#b8b29c','#9aa99a'][s.v|0];D.box(b,.8,H*.6,lux?'#c9a24a':'#8d9698',{trim:lux?'#ffe6a0':'#d5dad8'});D.box(inset(b,.05),H*.6,H,C,{top:sh(C,1.2)});const p=ax(r,.14,.5);D.box(at2(0,p[0],p[1],.5,.34),H,H+.7,'#f4f4ee');if(s.v!==1){const a=D.P(...ax(r,.24,.5),H+.9),e=D.P(...ax(r,.82,.5),H+.5);D.line(a,e,sh(C,.85),D.g.IH*.26);dot(D,D.P(...ax(r,.17,.5),H+1),D.g.IH*.13,'#c79a78');}},
 optable(D,r,H,k,ds,s){const b=inset(r,.2);const[u,v]=mid(r);D.box(at2(0,u,v,.6),0,H*.6,'#5a6468');D.box(b,H*.6,H*.85,'#aab4b6',{trim:'#e4ecec',top:'#c4cecf'});if(s.v===1){D.line(D.P(...ax(r,.12,.5),H),D.P(...ax(r,.88,.5),H),'#e9ebe4',D.g.IH*.36);return;}
  D.ell(u,v,H*.86,.5,'rgba(150,16,18,.75)');const q=D.P(u,v,H+7);D.glow(D.P(u,v,H),D.g.IH*1.9,'#d8f6ff',.4);D.line([q[0]-D.g.IH*1.2,q[1]-D.g.IH*.5],q,'#6d787c',3);D.c.fillStyle='#eaffff';D.c.beginPath();D.c.ellipse(q[0],q[1],D.g.IH*.55,D.g.IH*.26,0,0,7);D.c.fill();},
 lockers(D,r,H){D.box(r,0,H,'#6b777b',{trim:'#aab4b6'});for(const f of FACES){const L=D.len(r,f),n=Math.max(1,Math.round(L));for(let i=0;i<n;i++)for(let j=0;j<3;j++){const z=.5+j*(H-1)/3;D.fq(r,f,(i+.07)/n,(i+.93)/n,z,z+(H-1)/3-.4,(i*3+j)%7===2?'#2a3236':'#8b979b','#4a5458',1);D.fq(r,f,(i+.4)/n,(i+.6)/n,z+1,z+1.3,'#dfe6e6');}}},
 // Ward 9: a crib under a heat lamp (v 0) or a tank with something small asleep in it (v 1)
 crib(D,r,H,k,ds,s){const[u,v]=mid(r),I=D.g.IH;D.box(inset(r,.14),0,1.6,'#aab4b6',{trim:'#f1f3f0'});if(s.v){D.cyl(u,v,.3,1.6,H,'rgba(110,230,190,.55)',null,'#d9fff2');const q=D.P(u,v,3.4);D.glow(q,I*.7,'#7ff0d0',.5);dot(D,q,I*.13,'#3f7a68');dot(D,[q[0]+I*.09,q[1]+I*.13],I*.09,'#3f7a68');}
  else{D.box(inset(r,.2),1.6,2.8,'#dfe9ea',{trim:'#ffffff',top:'#f4e2c8'});const q=D.P(u,v,2.9),w=D.P(u,v,H);dot(D,q,I*.12,'#8a9ac0');D.line(D.P(u-.3,v-.3,1.6),D.P(u-.3,v-.3,H),'#6d787c',2);D.line(D.P(u-.3,v-.3,H),w,'#6d787c',2);dot(D,w,I*.1,'#ffb070');D.glow(q,I*.7,'#ff9a50',.5);}},
 // the frosted coolant main
 pipe(D,r,H,k){const L=longU(r),b=sub(r,0,1,.12,.88);D.box(b,1,H*.8,'#5f8a98',{trim:'#cfeef6',top:'#8fc4d4'});const n=Math.max(1,Math.round((L?r.u1-r.u0:r.v1-r.v0)/2));for(let i=0;i<n;i++){const t=(i+.5)/n;D.box(sub(r,t-.03,t+.03,.02,.98),0,H,'#3f5a64',{trim:'#e6fbff'});const q=ax(r,t,.5);D.glow(D.P(q[0],q[1],H),D.g.IH*.8,'#9fe0ff',.3);}},
 // the hospital lift: steel shaft, lit doors, red band
 lift(D,r,H,k,ds){const b=inset(r,.1);D.box(b,0,H,k.wall,{trim:'#f1f3f0',top:'#59646a'});for(const f of FACES)D.fq(b,f,0,1,H*.8,H*.9,f==='v'?'#a81f20':'#d42a2a');doorway(D,b,ds,H*.62,'#6d787c','#eaffff');for(const d of ds)words(D,b,d.f,d.a,H*.7,'LIFT',1.4,'#c4201f',{max:2});D.glow(D.P(...mid(r),H),D.g.IH*.8,'#ff5a5a',.35);},
 // Nix's tourist ball
 pod(D,r,H){const[u,v]=mid(r),I=D.g.IH,R=Math.min(r.u1-r.u0,r.v1-r.v0)*.42,c=D.c;D.box(inset(r,.1),0,1.2,'#4a4038',{trim:'#b0683a'});plates(D,inset(r,.1),0,1.2,6);const q=D.P(u,v,1.2),X=R*D.g.IW*.72,cy=q[1]-X*.92;for(const x of[-.7,.7])D.line([q[0]+x*X,q[1]+2],[q[0]+x*X*.6,q[1]-X*.4],'#6a5a44',4);const g=c.createRadialGradient(q[0]+X*.3,cy-X*.4,X*.1,q[0],cy,X);g.addColorStop(0,'#ffe6a0');g.addColorStop(.45,'#c9962e');g.addColorStop(1,'#5a3a12');c.fillStyle=g;c.beginPath();c.arc(q[0],cy,X,0,7);c.fill();c.strokeStyle='#6a4a18';c.lineWidth=2;c.beginPath();c.ellipse(q[0],cy,X,X*.26,0,0,7);c.stroke();
  for(const x of[-.52,.06,.6]){const p=[q[0]+x*X,cy-X*.12+Math.abs(x)*4];dot(D,p,X*.2,'#5a3a12');dot(D,p,X*.14,'#9fe0ff');}D.line([q[0],cy-X],[q[0],cy-X-I*.4],'#8a7a68',3);const s=inset(r,.08);board(D,s,.2,2.9,'WRECK TOURS','#e8dcc0','#8a1f22',{rim:'#5a3a2a'});}
};
const sh2=(c,k)=>{const a=rgb(c),h=v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0');return'#'+h(a[0])+h(a[1])+h(a[2]);};
// washing on a line
function washing(D,a,b,n){const C=['#d8c8b0','#8aa0b0','#b06a5a','#c8b060','#7a8a6a'],I=D.g.IH;D.line(a,b,'#cfc4a8',1);for(let i=0;i<n;i++){const t=(i+.6)/(n+.3),x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;D.c.fillStyle=C[(i*3)%5];if(i%3===1){D.c.fillRect(x-I*.08,y,I*.07,I*.42);D.c.fillRect(x+I*.02,y,I*.07,I*.42);}else D.c.fillRect(x-I*.12,y,I*.24,I*(.28+.06*(i%3)));}}
// a two-headed eagle for a prow
function eagle(D,q,R){const c=D.c;c.fillStyle='#e8c66a';c.beginPath();c.moveTo(q[0],q[1]+R*.5);c.lineTo(q[0]-R,q[1]-R*.35);c.lineTo(q[0]-R*.25,q[1]-R*.12);c.lineTo(q[0]-R*.2,q[1]-R*.5);c.lineTo(q[0],q[1]-R*.2);c.lineTo(q[0]+R*.2,q[1]-R*.5);c.lineTo(q[0]+R*.25,q[1]-R*.12);c.lineTo(q[0]+R,q[1]-R*.35);c.closePath();c.fill();}
function sign(c,q,s,R,glow){const ic=kind(s).ic;if(!ic)return;c.save();c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=6;c.fillStyle='#15110d';c.beginPath();c.arc(q[0],q[1],R,0,7);c.fill();c.shadowBlur=0;c.lineWidth=R*.16;c.strokeStyle=glow;c.stroke();
 c.font=`${R*1.05}px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(ic,q[0],q[1]+R*.06);c.restore();}
// extra height above s.z that a kind's art reaches (chimneys, spires, booms), as a share of s.z
const TALL={chapel:2.05,tavern:1.5,turret:2.2,guns:1.4,tent:1.45,forge:2,ork:1.8,crane:1.5,wreck:1.5,lander:1.85,den:1.5,scrap:1.4,bank:1.75,ship:2.5,tug:2,barge:1.9,launch:1.5,pilgrim:2.9,hulk:1.9,post:1.3,gantry:1.2,office:1.6,flop:1.3,stack:1.4,hatch:2.3,bar:1.5,clarity:1.35,motto:1.3,cradle:1.4,throne:1.45,spiral:1.55,pod:1.6,medicae:2.2,medship:1.6,saint:1.35,ticket:1.2,desk:1.3};
const reach=s=>(s.z||10)*(TALL[s.k]||1.15)+2;
const maxZ=m=>list(m).reduce((a,s)=>Math.max(a,baseZ(m,s)+reach(s)),0);
function draw(c,g,m,s,z0,a){if(isExit(s))return;const r=rect(g,s),k=kind(s),D=pen(c,g,z0||0);c.save();if(a!=null&&a<1)c.globalAlpha=a;c.lineJoin='round';
 // shadow on the ground, falling to the front right like the walls'
 const H=s.z||10;if(!MODEL[s.k]){const f=Math.min(1.1,H/18);D.poly([D.P(r.u0,r.v1,0),D.P(r.u1,r.v1,0),D.P(r.u1,r.v0,0),D.P(r.u1+f,r.v0+f*.4,0),D.P(r.u1+f,r.v1+f,0),D.P(r.u0+f*.4,r.v1+f,0)],'rgba(0,0,0,.34)');}
 MODEL[s.k]?ship3d(D,g.rot,s,r):(ART[s.k]||ART.scrap)(D,r,H,k,doors(g,s,r),s);c.restore();}
function mat(c,g,s,d,z){const col=kind(s).glow,p=[[d[0]+.08,d[1]+.08],[d[0]+.92,d[1]+.08],[d[0]+.92,d[1]+.92],[d[0]+.08,d[1]+.92]].map(q=>g.B(q[0],q[1],z));
 c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=al(col,.34);c.fill();c.strokeStyle=col;c.lineWidth=1.8;c.stroke();chev(c,(x,y)=>g.B(x,y,z),d,col);}
function chev(c,B,d,col){const o=DIR[d[2]],cx=d[0]+.5,cy=d[1]+.5,ux=-o[0],uy=-o[1],px=uy,py=ux;const pt=(a,b)=>B(cx+ux*a+px*b,cy+uy*a+py*b);const q=[pt(.28,0),pt(-.14,.26),pt(-.02,0),pt(-.14,-.26)];c.fillStyle=col;c.beginPath();q.forEach((x,i)=>i?c.lineTo(x[0],x[1]):c.moveTo(x[0],x[1]));c.closePath();c.fill();}
function flat(c,P,s){const k=kind(s),X=s.x*P,Y=s.y*P,W=s.w*P,H=s.h*P,i=Math.min(W,H)*.06;c.save();
 for(const d of s.m||[]){c.fillStyle=al(k.glow,.32);c.fillRect(d[0]*P+4,d[1]*P+4,P-8,P-8);c.strokeStyle=k.glow;c.lineWidth=2;c.strokeRect(d[0]*P+4,d[1]*P+4,P-8,P-8);chev(c,(x,y)=>[x*P,y*P],d,k.glow);}
 if(isExit(s)){c.restore();return;}
 if(MODEL[s.k]){ship3d(flatPen(c,P),0,s,{u0:s.x,v0:s.y,u1:s.x+s.w,v1:s.y+s.h},true);if(s.n)sign(c,[X+W/2,Y+H/2],s,Math.min(P*.8,Math.min(W,H)*.2),k.glow);c.restore();return;}
 c.fillStyle='rgba(0,0,0,.45)';c.fillRect(X+i+5,Y+i+7,W-2*i,H-2*i);
 if(s.k==='stall'){const n=Math.max(2,Math.round(Math.max(s.w,s.h)*2));for(let j=0;j<n;j++){c.fillStyle=j%2?'#e8dcc0':k.roof;if(W>=H)c.fillRect(X+W*j/n,Y+P*.12,W/n+.5,H-P*.24);else c.fillRect(X+P*.12,Y+H*j/n,W-P*.24,H/n+.5);}c.restore();return;}
 const x0=X+i,y0=Y+i,x1=X+W-i,y1=Y+H-i,q=Math.min(x1-x0,y1-y0)*.3,tri=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((z,j)=>j?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.closePath();c.fill();};
 const a=[x0+q,y0+q],b=[x1-q,y0+q],d=[x1-q,y1-q],e=[x0+q,y1-q];tri([[x0,y0],[x1,y0],b,a],sh(k.roof,1.2));tri([[x0,y0],a,e,[x0,y1]],sh(k.roof,1.02));tri([[x1,y0],[x1,y1],d,b],sh(k.roof,.82));tri([[x0,y1],e,d,[x1,y1]],sh(k.roof,.66));tri([a,b,d,e],k.roof);
 c.strokeStyle='#c9a24a';c.lineWidth=2.5;c.strokeRect(x0,y0,x1-x0,y1-y0);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.strokeRect(a[0],a[1],b[0]-a[0],e[1]-a[1]);
 if(s.n)sign(c,[X+W/2,Y+H/2],s,Math.min(P*.95,Math.min(W,H)*.34),k.glow);c.restore();}
function outline(g,m,s){const r=rect(g,s),z=baseZ(m,s),t=z+(s.z||10),P=g.P;return[P(r.u0,r.v1,z),P(r.u1,r.v1,z),P(r.u1,r.v0,z),P(r.u1,r.v0,t),P(r.u0,r.v0,t),P(r.u0,r.v1,t)];}
const inPoly=(p,x,y)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])k=!k;return k;};
function top(g,m,s){if(!g.iso)return g.B(s.x+s.w/2,s.y,0);const r=rect(g,s),q=mid(r);return g.P(q[0],q[1],baseZ(m,s)+reach(s));}
function hides(g,m,s,x,y,by){if(!g.iso||isExit(s))return false;const r=rect(g,s),q=g.fw(x,y);if(q[0]>=r.u1||q[1]>=r.v1||(q[0]>=r.u0&&q[1]>=r.v0))return false;const o=outline(g,m,s),f=g.B(x,y,0);return inPoly(o,f[0],f[1])||(by!=null&&inPoly(o,f[0],by));}
// an open drop: a berth with nothing under it (hazard squares in a room marked drop: true), drawn as the dark outside instead of red hazard
const drop=(m,x,y)=>m.cells[y*m.w+x]==='h'&&(m.rooms||[]).some(r=>r.drop&&x>=r.x0&&x<=r.x1&&y>=r.y0&&y<=r.y1);
const overDrop=(m,s)=>!!MODEL[s.k]&&(m.rooms||[]).some(r=>r.drop&&s.x>=r.x0&&s.x<=r.x1&&s.y>=r.y0&&s.y<=r.y1);
const floorZ=(m,x,y)=>m.elev?(parseInt(m.elev[y*m.w+x]||'0',36)||0)*5:0;
const onMat=(g,m,s,bx,by)=>(s.m||[]).some(([x,y])=>{const z=floorZ(m,x,y);return inPoly([g.B(x,y,z),g.B(x+1,y,z),g.B(x+1,y+1,z),g.B(x,y+1,z)],bx,by);});
function at(g,m,bx,by){const L=list(m),mat=L.find(s=>s.n&&onMat(g,m,s,bx,by));if(mat)return mat;if(!g.iso){const q=g.inv(bx,by);return L.find(s=>s.n&&q[0]>=s.x&&q[1]>=s.y&&q[0]<s.x+s.w&&q[1]<s.y+s.h)||null;}
 const dep=s=>g.depth(s.x+s.w/2,s.y+s.h/2);return L.filter(s=>s.n&&inPoly(outline(g,m,s),bx,by)).sort((a,b)=>dep(b)-dep(a))[0]||null;}
function door(m,x,y,n){n=n||1;return list(m).find(s=>(s.m||[]).some(d=>d[0]>=x&&d[0]<x+n&&d[1]>=y&&d[1]<y+n))||null;}
function hubOf(key){if(typeof FOOTFALL_MAPS==='undefined'||!key)return null;for(const f of FOOTFALL_MAPS){const s=list(f).find(q=>q.to===key&&!isExit(q));if(s)return{f,s};}return null;}
function links(m){const out=[],L=list(m);if(typeof FOOTFALL_MAPS!=='undefined')for(const q of L){const f=q.to&&!out.some(o=>o.f.key===q.to)&&FOOTFALL_MAPS.find(x=>x.key===q.to);if(f)out.push({s:L.find(x=>isExit(x)&&x.to===q.to)||q,f});}return out;}
const keyOf=m=>{const f=typeof FOOTFALL_MAPS!=='undefined'&&m&&FOOTFALL_MAPS.find(x=>x.name===m.title);return f?f.key:null;};
function back(m){const key=keyOf(m);if(!key)return null;const fr=m.from;if(fr){const f=FOOTFALL_MAPS.find(x=>x.key===fr.key),s=f&&list(f).find(q=>q.id===fr.id&&q.to===key);if(s)return{f,s};}return hubOf(key);}
const STASH=12*3600e3,stashKey=(code,key)=>'rtm.map.stash.'+code+'.'+key;
function trip(code,meta,tokens,key,s){
 const f=FOOTFALL_MAPS.find(x=>x.key===key),cur=keyOf(meta);if(!f)return null;const out=!s&&back(meta);
 if(cur)try{localStorage.setItem(stashKey(code,cur),JSON.stringify({t:Date.now(),meta,npcs:Object.values(tokens||{}).filter(t=>t.kind!=='pc')}));}catch(e){}
 let old=null;try{old=JSON.parse(localStorage.getItem(stashKey(code,key))||'null');}catch(e){}
 if(!old||!old.meta||Date.now()-old.t>STASH||old.meta.w!==f.w||old.meta.h!==f.h)old=null;
 const m=old?old.meta:ffMeta(f,meta);if(meta&&meta.init)m.init=meta.init; // "Back out" always leads to the overview map. Walking on through an exit only changes that when the map being left is one.
 if(s&&(!isExit(s)||list(meta).some(q=>q.to===key&&!isExit(q))))m.from={key:cur,id:s.id};
 // the players keep watching, unless planned enemies are about to be placed in plain sight: then the GM reveals the map
 m.live=!!meta&&meta.live!==false&&(!!old||!(window.FF_FOES&&FF_FOES[key])||!!(window.FF_CALM&&FF_CALM[key]));
 // a second way in (the lander on the town map): arrive there, with that part of the map open
 const via=s&&Array.isArray(s.at)?s.at:null;if(via)(m.rooms||[]).forEach(r=>{if(via[0]>=r.x0&&via[0]<=r.x1&&via[1]>=r.y0&&via[1]<=r.y1)r.on=true;});
 const d=out&&out.f.key===key&&(out.s.m||[])[0];
 return{meta:m,npcs:old?old.npcs||[]:[],at:d?{x:d[0],y:d[1]}:via?{x:via[0],y:via[1]}:null,fresh:!old};}
window.RTM_STRUCT={links,isExit,back,trip,keyOf,list,icon:s=>kind(s).ic,glow:s=>kind(s).glow,draw,mat,flat,outline,top,hides,at,door,hubOf,maxZ,baseZ,sign,rect,drop,overDrop};
})();
