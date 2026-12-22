/* Buildings and landmarks on the hub and dungeon overview maps: small structures standing on the corridor map, with a glowing
 * door tile in front; walk up to the door and the GM can take the party inside (the building's own map). Used by isomap.js and map.html.
 * They come from the map data: meta.structs = [{id, k: kind, n: name ('' = scenery, no sign), x, y, w, h: footprint in squares,
 *   z: height in ft, m: [[x, y, side]] door tiles (side 'n'|'e'|'s'|'w' = the wall the door is in), to: key of the map inside, i: one line players may read}]
 * Built in tools/footfall_maps.py (m.struct). A solid building's squares are walls ('#'), so moves, range and line of sight need nothing new;
 * a footprint over other terrain (a market stall on low cover) only changes how those squares look.
 *
 *   RTM_STRUCT.list(m)                 the map's structures
 *   RTM_STRUCT.icon(s)                 its sign symbol
 *   RTM_STRUCT.draw(c, g, m, s, z0, a) draw it in the isometric view (c in base px, g = RTM_ISO.geo, z0 = floor height, a = opacity)
 *   RTM_STRUCT.mat(c, g, s, d, z)      a door tile, isometric      RTM_STRUCT.flat(c, P, s)   the building and its door tiles seen from above
 *   RTM_STRUCT.outline(g, m, s)        its silhouette in base px   RTM_STRUCT.top(g, m, s)    where its sign goes (base px)
 *   RTM_STRUCT.hides(g, m, s, x, y, by) is something on square x,y (drawn from base-px y `by` down to its foot) behind it?
 *   RTM_STRUCT.at(g, m, bx, by)        the structure under a base-px point (nearest first)
 *   RTM_STRUCT.door(m, x, y, size)     the structure whose door tile the token at x,y stands on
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
 flop:{ic:'🛏',wall:'#5a5048',roof:'#3d3630',glow:'#ff8ac0'},stack:{ic:'🛏',wall:'#4a5254',roof:'#363d3f',glow:'#8fe3ff'},
 den:{ic:'🎲',wall:'#3a2240',roof:'#562a5e',glow:'#ff5ad0'},hatch:{ic:'⬇',wall:'#4a463e',roof:'#2a2824',glow:'#ffb347'},
 stall:{ic:'',wall:'#6b5434',roof:'#b0552e',glow:'#ffd98a'},
 bar:{ic:'🍸',wall:'#3a2a1c',roof:'#c9a24a',glow:'#c08bff'},fallen:{ic:'',wall:'#8a6a2a',roof:'#b8933f',glow:'#ffe09a'},
 cradle:{ic:'📡',wall:'#3c4a4c',roof:'#4d6064',glow:'#7ff0d0'},throne:{ic:'👑',wall:'#8a6a2a',roof:'#c9a24a',glow:'#c08bff'},
 core:{ic:'☢',wall:'#3b4448',roof:'#556066',glow:'#58d8ff'},spiral:{ic:'🌀',wall:'#8a6a2a',roof:'#c9a24a',glow:'#ffe09a'}};
const kind=s=>K[s.k]||K.scrap;
const DIR={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
const list=m=>m&&Array.isArray(m.structs)?m.structs:[];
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

const ART={
 tavern(D,r,H,k,ds){const b=inset(r,.12);D.box(b,0,H*.62,k.wall,{trim:'#c79a4a'});D.wins(b,2.6,5.8,1.5,k.glow,{skip:skipDoor(ds)});for(const f of['v','u']){const n=Math.round(D.len(b,f)/1.5);for(let i=0;i<=n;i++)D.line(D.F(b,f,i/n,0),D.F(b,f,i/n,H*.62),'rgba(40,24,12,.7)',2);}
  doorway(D,b,ds,6,'#8a5a2a',k.glow);const[cu,cv]=ax(r,.2,.3);D.hip(inset(r,-.15),H*.62,H,longU(r)?1.4:(r.u1-r.u0)*.42,longU(r)?(r.v1-r.v0)*.42:1.4,k.roof,'#c79a4a');
  D.box({u0:cu-.3,v0:cv-.3,u1:cu+.3,v1:cv+.3},H*.7,H*1.2,'#5b5048',{trim:'#8a7a68'});D.smoke(cu,cv,H*1.2);},
 turret(D,r,H,k,ds){const b=inset(r,.1);D.box(b,0,H*.38,k.wall,{trim:'#c9a24a'});D.wins(b,2,3.2,1.3,k.glow,{skip:skipDoor(ds),w:.7});doorway(D,b,ds,H*.36,'#c9a24a',k.glow);
  const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.46;D.cyl(u,v,R,H*.38,H*.52,'#4a5054',null,'#c9a24a');D.hip({u0:u-R*.85,v0:v-R*.75,u1:u+R*.85,v1:v+R*.75},H*.52,H,R*.25,R*.2,k.roof,'#aab3b8');
  for(const o of[-.32,.32]){const a=D.P(u+R*o,v+R*.6,H*.74),q=D.P(u+R*o,v+R*.6+1.7,H*.8);D.line(a,q,'#22262a',D.g.IH*.24);D.line(a,q,'#7d868b',D.g.IH*.1);D.glow(q,4,'#111111',.9);}},
 tent(D,r,H,k,ds){const b=inset(r,.15);D.box(b,0,H*.35,k.wall,{trim:'#d6b35a'});D.wins(b,1.6,4,.9,k.glow,{skip:skipDoor(ds),w:.3});doorway(D,b,ds,H*.34,'#6b3f8f',k.glow);const[u,v]=mid(r),hu=(r.u1-r.u0)/2,hv=(r.v1-r.v0)/2;
  D.hip(inset(r,-.1),H*.35,H*.62,hu*.55,hv*.55,k.roof,'#d6b35a');D.hip({u0:u-hu*.5,v0:v-hv*.5,u1:u+hu*.5,v1:v+hv*.5},H*.62,H,hu*.46,hv*.46,sh(k.roof,1.2),'#d6b35a');D.glow(D.P(u,v,H+1),D.g.IH*.7,k.glow,.8);},
 forge(D,r,H,k,ds){const b=inset(r,.1);D.box(b,0,H*.7,k.wall,{trim:'#8a7a68'});for(const f of['v','u'])for(let z=2.5;z<H*.68;z+=2.5)D.line(D.F(b,f,0,z),D.F(b,f,1,z),'rgba(0,0,0,.25)',1);
  D.wins(b,3,4.6,1.4,k.glow,{skip:skipDoor(ds),w:.8});doorway(D,b,ds,6.5,'#7a2a1a',k.glow);D.box(inset(r,.45),H*.7,H*.8,k.roof,{trim:'#ff7a2a'});const[cu,cv]=ax(r,.24,.4);D.cyl(cu,cv,.55,H*.75,H*1.45,'#5d4a40','#1a0e08','#ff7a2a');D.glow(D.P(cu,cv,H*1.47),D.g.IH*1.1,k.glow,.75);D.smoke(cu,cv,H*1.5);
  const[u,v]=ax(r,.68,.5),q=D.P(u,v,H*.95),R=D.g.IH*.62,c=D.c;c.fillStyle='#b9c0c4';c.strokeStyle='#3a3230';c.lineWidth=1.2;c.beginPath();for(let i=0;i<24;i++){const t=i/24*Math.PI*2,x=i%2?R:R*.78;c.lineTo(q[0]+Math.cos(t)*x,q[1]+Math.sin(t)*x);}c.closePath();c.fill();c.stroke();c.fillStyle='#8a2a1a';c.beginPath();c.arc(q[0],q[1],R*.3,0,7);c.fill();},
 chapel(D,r,H,k,ds){const b=inset(r,.15),L=longU(r);D.box(b,0,H*.5,k.wall,{trim:'#c9a24a'});D.wins(b,2.4,6,1.1,k.glow,{skip:skipDoor(ds),w:.34,arch:1});for(const f of['v','u']){const n=Math.round(D.len(b,f)/1.1);for(let i=0;i<=n;i++)D.line(D.F(b,f,i/n,0),D.F(b,f,i/n,H*.5),'rgba(50,44,36,.8)',2.5);}
  D.hip(inset(r,0),H*.5,H*.86,L?.1:(r.u1-r.u0)*.47,L?(r.v1-r.v0)*.47:.1,k.roof,'#c9a24a');doorway(D,b,ds,6.5,'#c9a24a',k.glow);
  const[u,v]=ax(r,.78,.5),t={u0:u-.8,v0:v-.8,u1:u+.8,v1:v+.8};D.box(t,H*.55,H*1.05,k.wall,{trim:'#c9a24a'});D.wins(t,H*.78,H*.98,1.6,k.glow,{w:.5,arch:1});D.hip({u0:u-.95,v0:v-.95,u1:u+.95,v1:v+.95},H*1.05,H*1.75,.92,.92,k.roof,'#c9a24a');
  const q=D.P(u,v,H*1.75);D.line(q,[q[0],q[1]-D.g.IH*.6],'#e3bf66',2.2);D.line([q[0]-4,q[1]-D.g.IH*.4],[q[0]+4,q[1]-D.g.IH*.4],'#e3bf66',2.2);D.glow([q[0],q[1]-D.g.IH*.4],D.g.IH*.7,k.glow,.5);},
 bank(D,r,H,k,ds){D.box(r,0,1,'#a8a290',{trim:'#e3d9b8'});const b=inset(r,.35);D.box(b,1,H*.66,k.wall);for(const f of['v','u']){const n=Math.round(D.len(b,f)/1.1);for(let i=0;i<=n;i++){const a=(i+.0)/n;if(ds.some(d=>d.f===f&&Math.abs(d.a-a)<.04))continue;D.line(D.F(b,f,a,1),D.F(b,f,a,H*.64),'#f1ecdc',4.5);D.line(D.F(b,f,a,1),D.F(b,f,a,H*.64),'rgba(120,112,92,.5)',1);}}
  doorway(D,b,ds,7.5,'#c9a24a',k.glow);D.box(inset(r,.12),H*.66,H*.8,k.roof,{trim:'#c9a24a',lw:2});const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.27;D.cyl(u,v,R,H*.8,H*.95,k.wall,null,'#c9a24a');D.dome(u,v,R*.96,H*.95,H*.42,'#c9a24a');const q=D.P(u,v,H*.95);q[1]-=Math.max(H*.42*D.g.ZPX,R*.96*D.g.IH/Math.SQRT2*1.45);D.line(q,[q[0],q[1]-D.g.IH*.6],'#ffe9a8',2.5);},
 ork(D,r,H,k,ds){const b=inset(r,.15),c=D.c;D.box(b,0,H*.75,k.wall,{trim:'#c26a2a'});let h=7;const R=()=>(h=(h*1103515245+12345)>>>0)/4294967296;for(const f of['v','u'])for(let i=0;i<10;i++){const a=R()*.86,z=R()*H*.55;D.fq(b,f,a,a+.05+R()*.09,z,z+1.6+R()*2.6,['#8f4a22','#5a4632','#4c5a38','#a3582a'][i%4],'rgba(0,0,0,.45)',1);}
  D.wins(b,4,6.4,2.2,k.glow,{skip:skipDoor(ds),dark:4});
  // the jaw over the door: iron teeth round the way in
  for(const d of ds){const L=D.len(b,d.f),w=1.5/L;D.fq(b,d.f,d.a-w,d.a+w,0,H*.62,'#2c2622','#c9a24a',2);D.fq(b,d.f,d.a-w*.7,d.a+w*.7,0,H*.5,al(k.glow,.45));for(let i=0;i<5;i++){const a=d.a-w*.8+i*w*.4;D.poly([D.F(b,d.f,a-w*.16,H*.52),D.F(b,d.f,a+w*.16,H*.52),D.F(b,d.f,a,H*.3)],'#efe6cc','#5a4a30',1);if(i!==2)D.poly([D.F(b,d.f,a-w*.16,0),D.F(b,d.f,a+w*.16,0),D.F(b,d.f,a,H*.16)],'#efe6cc','#5a4a30',1);}
   for(const e of[-.5,.5])D.glow(D.F(b,d.f,d.a+w*e,H*.68),D.g.IH*.34,'#ff3a20',1);}
  D.box(inset(r,.7),H*.75,H*.9,k.roof,{trim:'#c26a2a'});const m=inset(r,.15);for(const f of['v','u']){const n=Math.round(D.len(m,f)*1.1);for(let i=0;i<n;i++)D.poly([D.F(m,f,i/n,H*.75),D.F(m,f,(i+.9)/n,H*.75),D.F(m,f,(i+.45)/n,H*.75+(i%2?3.4:2.2))],'#9a9184','#3a2a1c',1);}
  const[u,v]=ax(r,.2,.35);D.cyl(u,v,.4,H*.85,H*1.35,'#4a3a30','#140c08','#c26a2a');D.smoke(u,v,H*1.35);const[u2,v2]=ax(r,.82,.4),q=D.P(u2,v2,H*.9),t=D.P(u2,v2,H*1.5);D.line(q,t,'#6a5a44',3);c.fillStyle='#b3262a';c.beginPath();c.moveTo(t[0],t[1]);c.lineTo(t[0]+D.g.IW*.8,t[1]+D.g.IH*.25);c.lineTo(t[0],t[1]+D.g.IH*.7);c.fill();},
 wreck(D,r,H,k,ds){const f0=sub(r,.02,.82,.3,.78);D.box(sub(r,.3,.55,0,.3),0,1.6,'#7a6a52',{trim:'#b0683a'});D.box(f0,0,H*.6,k.wall,{trim:'#e08a3a'});D.wins(f0,2.4,4,1.5,k.glow,{skip:skipDoor(ds)});D.hip(f0,H*.6,H*.85,.35,.35,k.roof,'#e08a3a');
  const nose=sub(r,.82,1,.38,.7);D.hip(nose,0,H*.5,.1,.1,'#5d5650','#e08a3a');D.box(sub(r,.34,.6,.78,1),0,1.6,'#7a6a52',{trim:'#b0683a'});const d2=[];for(const d of ds)d2.push(d);doorway(D,f0,d2.map(d=>({f:d.f,a:.5})),H*.5,'#5a4632',k.glow);
  const a=ax(r,.04,.54),b=ax(r,.24,.54);D.poly([D.P(a[0],a[1],H*.7),D.P(b[0],b[1],H*.8),D.P(a[0],a[1],H*1.5)],'#c23a28','#3a1a10',1.5);const e=D.P(...ax(r,.98,.54),H*.4);D.glow(e,D.g.IH*.7,k.glow,.5);},
 lander(D,r,H,k,ds){const b=inset(r,.12);D.hip(b,0,H*.5,-.12,-.12,sh(k.wall,.9),'#8a5a34');D.hip(inset(r,0),H*.5,H*.9,.6,.6,k.roof,'#b0683a');D.wins(b,3,4.4,1.7,k.glow,{skip:skipDoor(ds),dark:3});doorway(D,b,ds,H*.45,'#8a5a34',k.glow);
  for(const t of[.2,.8]){const[u,v]=ax(r,t,.3);D.cyl(u,v,.34,H*.8,H*1.12,'#4a3a30','#ff7a2a','#b0683a');}const[u,v]=ax(r,.5,.5),q=D.P(u,v,H*.9),t=D.P(u,v,H*1.6);D.line(q,t,'#6a5a44',3);D.c.fillStyle='#d8a020';D.c.fillRect(t[0],t[1],D.g.IW*.6,D.g.IH*.7);D.c.fillStyle='#1a1208';D.c.beginPath();D.c.arc(t[0]+D.g.IW*.3,t[1]+D.g.IH*.33,D.g.IH*.2,0,7);D.c.fill();},
 scrap(D,r,H,k,ds){const b=sub(r,.08,.8,.1,.9);D.box(b,0,H*.55,k.wall,{trim:'#a08550'});for(const f of['v','u'])for(let i=1;i<8;i++)D.line(D.F(b,f,i/8,0),D.F(b,f,i/8,H*.55),'rgba(0,0,0,.28)',1.4);D.wins(b,3,4.6,1.6,k.glow,{skip:skipDoor(ds)});doorway(D,b,ds,5.6,'#4c5a62',k.glow);
  D.hip(inset(b,-.15),H*.55,H*.68,.25,.25,'#7d4a2c','#a08550');D.box(sub(r,.2,.55,.25,.7),H*.68,H,'#54626a',{trim:'#a08550'});D.box(sub(r,.8,1,.2,.8),0,H*.3,'#7a5a3a',{trim:'#a08550'});const[u,v]=ax(r,.3,.45),q=D.P(u,v,H),t=D.P(u,v,H*1.45);D.line(q,t,'#9a9184',2);const R=D.g.IH*.36;D.c.strokeStyle='#c8b98a';D.c.lineWidth=2;D.c.beginPath();D.c.arc(t[0],t[1],R,.2,2.9);D.c.stroke();},
 crane(D,r,H,k,ds){const[u,v]=mid(r),b=inset(r,.2);D.box(b,0,3,'#4a463e',{trim:'#e0b050'});const w=.7,z=H*.72,t={u0:u-w,v0:v-w,u1:u+w,v1:v+w};for(const f of['v','u']){D.fq(t,f,0,1,3,z,'rgba(30,26,18,.55)');for(let i=0;i<4;i++){const a=3+(z-3)*i/4,e=3+(z-3)*(i+1)/4;D.line(D.F(t,f,0,a),D.F(t,f,1,e),k.wall,3);D.line(D.F(t,f,1,a),D.F(t,f,0,e),k.wall,3);D.line(D.F(t,f,0,e),D.F(t,f,1,e),k.roof,3);}D.line(D.F(t,f,0,3),D.F(t,f,0,z),k.roof,4);D.line(D.F(t,f,1,3),D.F(t,f,1,z),k.roof,4);}
  D.box({u0:u-1,v0:v-1,u1:u+1,v1:v+1},z,H,k.wall,{trim:'#ffe09a'});D.wins({u0:u-1,v0:v-1,u1:u+1,v1:v+1},z+1.4,H-1.2,1,k.glow,{w:.7});const a=D.P(u,v,H+1),e=D.P(u,v-5.5,H+7),bk=D.P(u,v+1.8,H);D.line(bk,e,k.roof,6);D.line(D.P(u,v,H+5),e,k.wall,2);D.line(D.P(u,v,H),D.P(u,v,H+5),k.wall,3);D.line(D.P(u,v,H+5),bk,k.wall,2);const ho=[e[0],e[1]+D.g.IH*3];D.line(e,ho,'#bbb3a0',1.6);D.c.fillStyle='#7a5a32';D.c.fillRect(ho[0]-D.g.IH*.4,ho[1],D.g.IH*.8,D.g.IH*.55);
  for(const d of ds)D.fq(b,d.f,d.a-.1,d.a+.1,0,3,al(k.glow,.8),'#1a120b',1);},
 ship(D,r,H,k){const hull=sub(r,.1,.74,.2,.8);D.box(sub(r,.16,.5,0,.2),H*.18,H*.3,k.wall,{trim:'#a9c4d8'});D.hip(hull,H*.06,H*.55,-.1,-.1,k.wall,'#a9c4d8');D.hip(inset(hull,-.1),H*.55,H*.72,.35,.35,k.roof,'#a9c4d8');const n=sub(r,.74,1,.24,.76);const L=longU(r);D.hip(n,H*.1,H*.5,.12,.12,k.wall,'#a9c4d8');D.box(sub(r,.16,.5,.8,1),H*.18,H*.3,k.wall,{trim:'#a9c4d8'});
  D.box(sub(r,.18,.42,.34,.66),H*.7,H*1.05,k.roof,{trim:'#d8c07a'});D.wins(sub(r,.18,.42,.34,.66),H*.82,H*.96,.8,k.glow,{w:.5});D.wins(hull,H*.3,H*.42,1,k.glow,{w:.35});for(const w of[.32,.68])D.glow(D.P(...ax(r,.06,w),H*.35),D.g.IH*.8,'#58b8ff',.75);const g=D.P(...ax(r,.98,.5),H*.4);D.glow(g,D.g.IH*.3,'#ffe09a',.9);},
 flop(D,r,H,k,ds){const b=inset(r,.12);D.box(b,0,H,k.wall,{trim:'#8a7a68'});for(let z=1.8;z+3<H;z+=5){D.wins(b,z+(z<3?1:0),z+3,1.1,'#ffc46a',{skip:z<5?skipDoor(ds):null,dark:3});for(const f of['v','u'])D.line(D.F(b,f,0,z+3.8),D.F(b,f,1,z+3.8),'rgba(0,0,0,.4)',1.6);}doorway(D,b,ds,5.4,'#6a5a48',k.glow);D.box(inset(r,.6),H,H+1.2,k.roof,{trim:'#8a7a68'});
  const[u,v]=ax(r,.25,.4);D.cyl(u,v,.5,H+1,H+4.5,'#6a5a48','#7a6a55','#8a7a68');for(const d of ds.slice(0,1)){D.fq(b,d.f,d.a-.24,d.a+.24,6.6,8.8,'#1a0f16',k.glow,2);D.glow(D.F(b,d.f,d.a,7.7),D.g.IH*.8,k.glow,.55);}},
 stack(D,r,H,k,ds){const b=inset(r,.1);D.box(b,0,H,k.wall,{trim:'#8fb4bc'});let i=0;for(let z=1.4;z+2.6<H;z+=3.6)for(const f of['v','u']){const n=Math.round(D.len(b,f)/.95);for(let j=0;j<n;j++){i++;const a0=(j+.12)/n,a1=(j+.88)/n,m=(a0+a1)/2;if(z<4&&ds.some(d=>d.f===f&&Math.abs(d.a-m)<.17))continue;D.fq(b,f,a0,a1,z,z+2.5,i%5===0?sh(k.glow,.8):i%7===0?'#ffb060':'#20282a','#7a9096',1);}}
  doorway(D,b,ds,5.2,'#8fb4bc',k.glow);D.box(inset(r,.5),H,H+1.4,k.roof,{trim:'#8fb4bc'});const[u,v]=ax(r,.7,.5);D.line(D.P(u,v,H+1),D.P(u,v,H+7),'#9aa8ac',2);D.glow(D.P(u,v,H+7),5,'#ff3a20',1);},
 den(D,r,H,k,ds){const b=inset(r,.12);D.box(b,0,H*.75,k.wall,{trim:k.glow,lw:2.4});D.wins(b,3,5.4,1.2,k.glow,{skip:skipDoor(ds)});doorway(D,b,ds,6,'#8a2a7a',k.glow);D.box(inset(r,.4),H*.75,H*.88,k.roof,{trim:'#ffd06a'});const[u,v]=mid(r),d={u0:u-.62,v0:v-.62,u1:u+.62,v1:v+.62};D.box(d,H*.95,H*1.5,'#f1ead8',{trim:'#b3262a'});for(const f of['v','u'])for(const p of f==='v'?[[.28,.3],[.72,.7],[.5,.5]]:[[.3,.3],[.3,.7],[.7,.3],[.7,.7]]){const q=D.F(d,f,p[0],H*.95+p[1]*H*.55);D.c.fillStyle='#b3262a';D.c.beginPath();D.c.arc(q[0],q[1],2.4,0,7);D.c.fill();}},
 hatch(D,r,H,k,ds){D.box(r,0,1.2,k.wall,{trim:'#e0b050'});const b=inset(r,.28);D.poly([D.P(b.u0,b.v0,1.2),D.P(b.u1,b.v0,1.2),D.P(b.u1,b.v1,1.2),D.P(b.u0,b.v1,1.2)],'#050404','#e0b050',1.5);for(let i=1;i<5;i++){const t=i/5;D.poly([D.P(b.u0,b.v0+(b.v1-b.v0)*t,1.2-0),D.P(b.u1,b.v0+(b.v1-b.v0)*t,1.2),D.P(b.u1,b.v0+(b.v1-b.v0)*(t+.12),1.2),D.P(b.u0,b.v0+(b.v1-b.v0)*(t+.12),1.2)],`rgba(150,130,90,${t*.75})`);}
  for(const[u,v]of[[r.u0+.15,r.v0+.15],[r.u1-.15,r.v0+.15]])D.box({u0:u-.12,v0:v-.12,u1:u+.12,v1:v+.12},1.2,H,'#7a6a3a',{trim:'#e0b050'});D.box({u0:r.u0,v0:r.v0,u1:r.u1,v1:r.v0+.3},H,H+1.6,'#2a2824',{trim:'#e0b050'});D.glow(D.P(...mid(r),2),D.g.IH*1.2,k.glow,.25);},
 stall(D,r,H,k,ds,s){const L=longU(r),b=inset(r,.16);D.box(b,0,3.2,k.wall,{trim:'#a08550'});const n=Math.max(2,Math.round((L?r.u1-r.u0:r.v1-r.v0)*2)),cols=[['#b0552e','#e8dcc0'],['#2f6b62','#e8dcc0'],['#8a7a2a','#e8dcc0'],['#7a2f4a','#e8dcc0']][((s.x*5+s.y)>>2)%4];const c=D.c;
  for(let i=0;i<n;i++){const q=['#c04a3a','#6aa04a','#d8a83a','#7a9ac0'][i%4],p=D.P(...ax(b,(i+.5)/n,.75),3.6);c.fillStyle=q;c.beginPath();c.arc(p[0],p[1],D.g.IH*.11,0,7);c.fill();}
  for(const t of[.03,.97]){D.line(D.P(...ax(b,t,1),3),D.P(...ax(b,t,1),6.2),'#8a6a3a',2);D.line(D.P(...ax(b,t,0),3),D.P(...ax(b,t,0),H),'#8a6a3a',2);}
  for(let i=0;i<n;i++){const a=ax(r,i/n,0),a2=ax(r,(i+1)/n,0),e=ax(r,(i+1)/n,1),e0=ax(r,i/n,1);D.poly([D.P(...a,H),D.P(...a2,H),D.P(...e,6),D.P(...e0,6)],cols[i%2]);D.poly([D.P(...e0,6),D.P(...e,6),D.P(...e,5),D.P(...e0,5)],sh(cols[i%2],.75));}},
 bar(D,r,H,k){const b=inset(r,.08);D.box(b,0,H,k.wall,{trim:k.roof,lw:2});for(const f of['v','u']){const L=D.len(b,f);D.fq(b,f,.03,.97,1.5,H-1.2,'#1b2430',k.roof,1.4);D.fq(b,f,.03,.97,1.5,H-1.2,al('#9fd0ff',.18));const n=Math.max(2,Math.round(L*3));for(const z of[1.8,4.6])for(let i=0;i<n;i++){const a=.06+.88*(i+.5)/n,w=.028*7/L/2;D.fq(b,f,a-w,a+w,z,z+1.9,['#a06ae0','#58d8a0','#e0b050','#d85a7a'][i%4]);}}
  const[u,v]=mid(r),q=D.P(u,v,H);const c=D.c;for(let i=-4;i<=4;i++){const t=-Math.PI/2+i*.3;D.line(q,[q[0]+Math.cos(t)*D.g.IH*1.1,q[1]+Math.sin(t)*D.g.IH*1.1],k.roof,2.2);}c.fillStyle='#ffe9a8';c.beginPath();c.arc(q[0],q[1],D.g.IH*.32,Math.PI,0);c.fill();D.glow(q,D.g.IH*1.6,k.glow,.35);},
 fallen(D,r,H,k){const[u,v]=mid(r),b=sub(r,.02,.98,.3,.7);D.box({u0:r.u0+.05,v0:r.v0+.2,u1:r.u0+.38,v1:r.v1-.2},0,1.8,'#5b5a52',{trim:'#a08550'});D.box({u0:r.u0+.38,v0:v-.17,u1:r.u1-.2,v1:v+.17},0,1.7,k.roof,{trim:'#ffe09a'});D.dome(r.u1-.12,v,.17,.4,1.6,k.roof);D.line(D.P(u,v+.1,1.7),D.P(u+.1,v+.55,.4),k.roof,4);},
 cradle(D,r,H,k){const b=inset(r,.12);D.box(b,0,2.4,k.wall,{trim:'#a9c4b8'});D.box(inset(r,.45),2.4,4.2,'#2a3436',{trim:k.glow});const[u,v]=mid(r);D.dome(u,v,.5,4.2,2.6,'#5a8a84');D.glow(D.P(u,v,6),D.g.IH*1.1,k.glow,.55);for(const[t,w]of[[.12,.15],[.88,.15],[.12,.85],[.88,.85]]){const q=ax(r,t,w);D.line(D.P(...q,1),D.P(...q,H),'#a9c4b8',2);D.glow(D.P(...q,H),6,k.glow,1);}},
 throne(D,r,H,k,ds,s){const[u,v]=mid(r),R=Math.min((r.u1-r.u0),(r.v1-r.v0))*.5;D.box(inset(r,.03),0,1.2,'#3a3a38',{trim:k.roof});const W=Math.max(.42,R*.7);D.box({u0:u-W,v0:v-W,u1:u+W,v1:v-W*.35},1.2,H,k.wall,{trim:'#ffe09a'});D.box({u0:u-W*.8,v0:v-W*.4,u1:u+W*.8,v1:v+W*.7},1.2,3.6,'#5a1f33',{trim:k.roof});const q=D.P(u,v-W*.7,H);for(let i=-3;i<=3;i++){const t=-Math.PI/2+i*.34;D.line(q,[q[0]+Math.cos(t)*D.g.IH*.8,q[1]+Math.sin(t)*D.g.IH*.8],k.roof,2);}D.glow(q,D.g.IH*1.2,k.glow,.6);},
 core(D,r,H,k,ds){D.box(r,0,2,'#2c3336',{trim:'#8a7a3a'});const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.4;for(const t of longU(r)||(r.v1-r.v0)>(r.u1-r.u0)+.5?[.12,.88]:[]){const q=ax(r,t,.5);D.cyl(q[0],q[1],.42,2,H*.55,k.wall,null,'#c9a24a');}
  D.cyl(u,v,R,2,H*.25,k.wall,null,'#c9a24a');D.cyl(u,v,R*.72,H*.25,H*.75,k.glow,'#d8f8ff');for(let i=0;i<4;i++){const z=H*(.3+i*.12);D.ell(u,v,z,R*.76,null,'rgba(20,40,50,.55)',3);}D.cyl(u,v,R,H*.75,H,k.wall,null,'#c9a24a');D.dome(u,v,R*.6,H,3,k.roof);D.glow(D.P(u,v,H*.5),D.g.IW*R*1.1,k.glow,.4);for(const d of ds)D.fq(r,d.f,d.a-.08,d.a+.08,0,2,al(k.glow,.85));},
 spiral(D,r,H,k){const[u,v]=mid(r),R=Math.min(r.u1-r.u0,r.v1-r.v0)*.46;D.cyl(u,v,R,0,.8,'#3a4744',null,k.roof);const n=16,st=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2.6-1;st.push({t,z:.8+i/n*(H-1)});}
  const seg=o=>{const a=D.P(u,v,o.z),b=D.P(u+Math.cos(o.t)*R,v+Math.sin(o.t)*R,o.z),e=D.P(u+Math.cos(o.t+.5)*R,v+Math.sin(o.t+.5)*R,o.z);D.poly([a,b,e],k.roof,'#4a3a18',1);D.line(b,[b[0],b[1]-D.g.ZPX*3],'#ffe09a',1.4);};
  st.filter(o=>Math.cos(o.t)+Math.sin(o.t)<0).forEach(seg);D.cyl(u,v,.14,.8,H+2,k.wall,'#ffe09a');st.filter(o=>Math.cos(o.t)+Math.sin(o.t)>=0).forEach(seg);}
};
function sign(c,q,s,R,glow){const ic=kind(s).ic;if(!ic)return;c.save();c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=6;c.fillStyle='#15110d';c.beginPath();c.arc(q[0],q[1],R,0,7);c.fill();c.shadowBlur=0;c.lineWidth=R*.16;c.strokeStyle=glow;c.stroke();
 c.font=`${R*1.05}px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(ic,q[0],q[1]+R*.06);c.restore();}
// extra height above s.z that a kind's art reaches (chimneys, spires, booms), as a share of s.z
const TALL={chapel:1.95,tavern:1.6,forge:1.9,ork:1.75,crane:1.6,wreck:1.5,lander:1.6,den:1.5,scrap:1.5,bank:1.95};
const reach=s=>(s.z||10)*(TALL[s.k]||1.15)+2;
const maxZ=m=>list(m).reduce((a,s)=>Math.max(a,baseZ(m,s)+reach(s)),0);
function draw(c,g,m,s,z0,a){const r=rect(g,s),k=kind(s),D=pen(c,g,z0||0);c.save();if(a!=null&&a<1)c.globalAlpha=a;c.lineJoin='round';
 // shadow on the ground, falling to the front right like the walls'
 const H=s.z||10;c.fillStyle='rgba(0,0,0,.34)';const f=Math.min(1.1,H/18);D.poly([D.P(r.u0,r.v1,0),D.P(r.u1,r.v1,0),D.P(r.u1,r.v0,0),D.P(r.u1+f,r.v0+f*.4,0),D.P(r.u1+f,r.v1+f,0),D.P(r.u0+f*.4,r.v1+f,0)],'rgba(0,0,0,.34)');
 (ART[s.k]||ART.scrap)(D,r,H,k,doors(g,s,r),s);c.restore();}
function mat(c,g,s,d,z){const col=kind(s).glow,p=[[d[0]+.08,d[1]+.08],[d[0]+.92,d[1]+.08],[d[0]+.92,d[1]+.92],[d[0]+.08,d[1]+.92]].map(q=>g.B(q[0],q[1],z));
 c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=al(col,.34);c.fill();c.strokeStyle=col;c.lineWidth=1.8;c.stroke();chev(c,(x,y)=>g.B(x,y,z),d,col);}
function chev(c,B,d,col){const o=DIR[d[2]],cx=d[0]+.5,cy=d[1]+.5,ux=-o[0],uy=-o[1],px=uy,py=ux;const pt=(a,b)=>B(cx+ux*a+px*b,cy+uy*a+py*b);const q=[pt(.28,0),pt(-.14,.26),pt(-.02,0),pt(-.14,-.26)];c.fillStyle=col;c.beginPath();q.forEach((x,i)=>i?c.lineTo(x[0],x[1]):c.moveTo(x[0],x[1]));c.closePath();c.fill();}
function flat(c,P,s){const k=kind(s),X=s.x*P,Y=s.y*P,W=s.w*P,H=s.h*P,i=Math.min(W,H)*.06;c.save();
 for(const d of s.m||[]){c.fillStyle=al(k.glow,.32);c.fillRect(d[0]*P+4,d[1]*P+4,P-8,P-8);c.strokeStyle=k.glow;c.lineWidth=2;c.strokeRect(d[0]*P+4,d[1]*P+4,P-8,P-8);chev(c,(x,y)=>[x*P,y*P],d,k.glow);}
 c.fillStyle='rgba(0,0,0,.45)';c.fillRect(X+i+5,Y+i+7,W-2*i,H-2*i);
 if(s.k==='stall'){const n=Math.max(2,Math.round(Math.max(s.w,s.h)*2));for(let j=0;j<n;j++){c.fillStyle=j%2?'#e8dcc0':k.roof;if(W>=H)c.fillRect(X+W*j/n,Y+P*.12,W/n+.5,H-P*.24);else c.fillRect(X+P*.12,Y+H*j/n,W-P*.24,H/n+.5);}c.restore();return;}
 const x0=X+i,y0=Y+i,x1=X+W-i,y1=Y+H-i,q=Math.min(x1-x0,y1-y0)*.3,tri=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((z,j)=>j?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.closePath();c.fill();};
 const a=[x0+q,y0+q],b=[x1-q,y0+q],d=[x1-q,y1-q],e=[x0+q,y1-q];tri([[x0,y0],[x1,y0],b,a],sh(k.roof,1.2));tri([[x0,y0],a,e,[x0,y1]],sh(k.roof,1.02));tri([[x1,y0],[x1,y1],d,b],sh(k.roof,.82));tri([[x0,y1],e,d,[x1,y1]],sh(k.roof,.66));tri([a,b,d,e],k.roof);
 c.strokeStyle='#c9a24a';c.lineWidth=2.5;c.strokeRect(x0,y0,x1-x0,y1-y0);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.strokeRect(a[0],a[1],b[0]-a[0],e[1]-a[1]);
 if(s.n)sign(c,[X+W/2,Y+H/2],s,Math.min(P*.95,Math.min(W,H)*.34),k.glow);c.restore();}
function outline(g,m,s){const r=rect(g,s),z=baseZ(m,s),t=z+(s.z||10),P=g.P;return[P(r.u0,r.v1,z),P(r.u1,r.v1,z),P(r.u1,r.v0,z),P(r.u1,r.v0,t),P(r.u0,r.v0,t),P(r.u0,r.v1,t)];}
const inPoly=(p,x,y)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])k=!k;return k;};
function top(g,m,s){if(!g.iso)return g.B(s.x+s.w/2,s.y,0);const r=rect(g,s),q=mid(r);return g.P(q[0],q[1],baseZ(m,s)+reach(s));}
function hides(g,m,s,x,y,by){if(!g.iso)return false;const r=rect(g,s),q=g.fw(x,y);if(q[0]>=r.u1||q[1]>=r.v1||(q[0]>=r.u0&&q[1]>=r.v0))return false;const o=outline(g,m,s),f=g.B(x,y,0);return inPoly(o,f[0],f[1])||(by!=null&&inPoly(o,f[0],by));}
function at(g,m,bx,by){const L=list(m);if(!g.iso){const q=g.inv(bx,by);return L.find(s=>s.n&&q[0]>=s.x&&q[1]>=s.y&&q[0]<s.x+s.w&&q[1]<s.y+s.h)||null;}
 const dep=s=>g.depth(s.x+s.w/2,s.y+s.h/2);return L.filter(s=>s.n&&inPoly(outline(g,m,s),bx,by)).sort((a,b)=>dep(b)-dep(a))[0]||null;}
function door(m,x,y,n){n=n||1;return list(m).find(s=>(s.m||[]).some(d=>d[0]>=x&&d[0]<x+n&&d[1]>=y&&d[1]<y+n))||null;}
function hubOf(key){if(typeof FOOTFALL_MAPS==='undefined'||!key)return null;for(const f of FOOTFALL_MAPS){const s=list(f).find(q=>q.to===key);if(s)return{f,s};}return null;}
const keyOf=m=>{const f=typeof FOOTFALL_MAPS!=='undefined'&&m&&FOOTFALL_MAPS.find(x=>x.name===m.title);return f?f.key:null;};
function back(m){const key=keyOf(m);if(!key)return null;const fr=m.from;if(fr){const f=FOOTFALL_MAPS.find(x=>x.key===fr.key),s=f&&list(f).find(q=>q.id===fr.id&&q.to===key);if(s)return{f,s};}return hubOf(key);}
const STASH=12*3600e3,stashKey=(code,key)=>'rtm.map.stash.'+code+'.'+key;
function trip(code,meta,tokens,key,s){
 const f=FOOTFALL_MAPS.find(x=>x.key===key),cur=keyOf(meta);if(!f)return null;const out=!s&&back(meta);
 if(cur)try{localStorage.setItem(stashKey(code,cur),JSON.stringify({t:Date.now(),meta,npcs:Object.values(tokens||{}).filter(t=>t.kind!=='pc')}));}catch(e){}
 let old=null;try{old=JSON.parse(localStorage.getItem(stashKey(code,key))||'null');}catch(e){}
 if(!old||!old.meta||Date.now()-old.t>STASH||old.meta.w!==f.w||old.meta.h!==f.h)old=null;
 const m=old?old.meta:ffMeta(f,meta);if(meta&&meta.init)m.init=meta.init;if(s)m.from={key:cur,id:s.id};
 // the players keep watching, unless planned enemies are about to be placed in plain sight: then the GM reveals the map
 m.live=!!meta&&meta.live!==false&&(!!old||!(window.FF_FOES&&FF_FOES[key]));
 const d=out&&out.f.key===key&&(out.s.m||[])[0];
 return{meta:m,npcs:old?old.npcs||[]:[],at:d?{x:d[0],y:d[1]}:null,fresh:!old};}
window.RTM_STRUCT={back,trip,keyOf,list,icon:s=>kind(s).ic,glow:s=>kind(s).glow,draw,mat,flat,outline,top,hides,at,door,hubOf,maxZ,baseZ,sign,rect};
})();
