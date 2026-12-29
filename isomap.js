/* Isometric ("2.5D") battle-map view, used by map.html.
 * The map data does not change: cells + optional elev (see mapgen.js). This file only draws it so height reads at a glance:
 * walls, pillars and raised floors are boxes with lit side faces, railings and glass stand up, ledges throw shadows.
 * All rules (moves, range, cover, line of sight) still run on the square grid underneath.
 *
 *   RTM_ISO.geo(m,rot,TP)  projection for map m turned rot quarter-turns, at TP base px per square:
 *       {iso:true, baseW, baseH, B(x,y,z)->[bx,by] base px, inv(bx,by,z)->[x,y] grid (float), depth(x,y)}
 *   RTM_ISO.build(m,g,opt) draws the terrain into a canvas in base px * opt.k; opt = {k, vis(x,y), open(x,y), gm, palette, arch}
 *       arch: 'roof' see-through walls and ceilings, 'walls' see-through walls only, 'solid' (default) opaque walls, cut low at the front.
 *       See-through is only a look: walls still block movement, sight and shots. Squares that vis() hides get no walls or ceiling.
 *       A ceiling covers each walled-in space; streets and yards (room names matching OUTDOOR, or room.sky:true) and the 'open' theme stay open.
 *       Buildings and landmarks (meta.structs, structures.js) are drawn in place of the squares under them; opt.fade(s) = true draws one faint
 *       (someone is behind it), and arch 'walls' draws them all half see-through.
 *   RTM_ISO.palette(key)   colours for a map ('deco' for the Saint Ossian's Lament maps, 'hull' otherwise)
 */
(function(){
const SQ=Math.SQRT2;
function geo(m,rot,TP){
 rot=((rot|0)%4+4)%4;const W=m.w,H=m.h,Wr=rot%2?H:W,Hr=rot%2?W:H;
 const IW=TP*SQ,IH=IW/2,ZPX=IH*.9/5;
 let maxE=0;if(m.elev)for(let i=0;i<m.elev.length;i++){const n=parseInt(m.elev[i]||'0',36)*5;if(n>maxE)maxE=n;}
 const PADX=IW*.6,PADT=Math.max(maxE+16,window.RTM_STRUCT?RTM_STRUCT.maxZ(m):0)*ZPX+IH*.6;
 const fw=(x,y)=>rot===0?[x,y]:rot===1?[H-y,x]:rot===2?[W-x,H-y]:[y,W-x];
 const bk=(u,v)=>rot===0?[u,v]:rot===1?[v,H-u]:rot===2?[W-u,H-v]:[W-v,u];
 const P=(u,v,z)=>[PADX+(u-v+Hr)*IW/2,PADT+(u+v)*IH/2-(z||0)*ZPX];
 return{iso:true,rot,W,H,Wr,Hr,IW,IH,ZPX,PADX,PADT,maxE,fw,bk,P,
  baseW:PADX*2+(Wr+Hr)*IW/2,baseH:PADT+(Wr+Hr)*IH/2+IH*.8,
  B(x,y,z){const[u,v]=fw(x,y);return P(u,v,z);},
  inv(bx,by,z){const a=(bx-PADX)/(IW/2)-Hr,b=(by-PADT+(z||0)*ZPX)/(IH/2);return bk((a+b)/2,(b-a)/2);},
  depth(x,y){const[u,v]=fw(x,y);return u+v;}};
}
const PAL={
 hull:{floor:['#2c2822','#29251f'],hi:[70,54,26],wall:'#2f2a24',wallTop:'#4a4034',trim:'#b8933f',face:.62,side:.8,crate:'#6b5434',pillar:'#3b342b',bg:'#08070a'},
 deco:{floor:['#20302f','#1c2928'],lv:{10:['#4b1f27','#451c23'],20:['#4a3424','#443022']},hi:[60,40,18],wall:'#26302e',wallTop:'#3a4744',trim:'#c9a24a',face:.62,side:.8,crate:'#7a5a32',pillar:'#36403d',bg:'#07090b'}};
// the warm smoke of see-through walls; armourglass stays blue so the two can't be mistaken for each other
const GHOST={face:'rgba(214,178,112,.13)',side:'rgba(214,178,112,.19)',top:'rgba(235,205,140,.10)',edge:'rgba(232,196,112,.62)',roof:'rgba(206,190,160,.075)',shut:'rgba(10,8,12,.30)',rib:'rgba(232,206,150,.2)',rim:'rgba(236,206,136,.42)'};
const OUTDOOR=/\b(street|spine|aisle|alley|dock|docks|dockside|berth|yard|scrapyard|wreck|steps|ramp|rooftops|breach)\b/i;
function palette(key){return key&&/^l(promenade|sanctum)/.test(key)?PAL.deco:PAL.hull;}
function hex(c){if(c[0]!=='#'){const a=c.match(/[\d.]+/g).map(Number);return[a[0],a[1],a[2]];}const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255];}
function shade(c,k){const a=Array.isArray(c)?c:hex(c);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(a[0])},${f(a[1])},${f(a[2])})`;}
function build(m,g,opt){
 opt=opt||{};const k=opt.k||1,pal=opt.palette||PAL.hull,vis=opt.vis||(()=>true),open=opt.open||(()=>true);
 const cv=opt.canvas||document.createElement('canvas');cv.width=Math.max(1,Math.round(g.baseW*k));cv.height=Math.max(1,Math.round(g.baseH*k));
 const c=cv.getContext('2d');c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,g.baseW,g.baseH);
 const{Wr,Hr,P,bk}=g;
 // the map seen in turned (u,v) space: u+v grows toward the viewer
 const src=(u,v)=>{if(u<0||v<0||u>=Wr||v>=Hr)return null;const[x,y]=bk(u+.5,v+.5);return[Math.floor(x),Math.floor(y)];};
 const cell=(u,v)=>{const s=src(u,v);if(!s)return' ';const ch=m.cells[s[1]*m.w+s[0]];return ch&&vis(s[0],s[1])?ch:' ';};
 const ev=(u,v)=>{const s=src(u,v);if(!s||!m.elev)return 0;return(parseInt(m.elev[s[1]*m.w+s[0]]||'0',36)||0)*5;};
 const isDrop=(u,v)=>{const s=src(u,v);return!!(s&&window.RTM_STRUCT&&RTM_STRUCT.drop(m,s[0],s[1]));};
 const FLOORISH='.+cdhslkrgq';
 const floorish=ch=>ch!==' '&&ch!=='#'&&FLOORISH.includes(ch);
 const wallTop=(u,v)=>{let mx=0;for(let dv=-1;dv<=1;dv++)for(let du=-1;du<=1;du++){const ch=cell(u+du,v+dv);if(floorish(ch))mx=Math.max(mx,ev(u+du,v+dv));}
  const near=cell(u+1,v)===' '||cell(u,v+1)===' '||cell(u+1,v+1)===' ';return mx+(near?2.5:10);};
 const arch=opt.arch||'solid',ghost=arch!=='solid';
 // ceilings: every walled-in space (floor joined up without crossing a door) gets one, 10 ft above its highest floor
 const roofs=[],roofOf=new Map();
 if(arch==='roof'&&m.theme!=='open'){
  const area=r=>(r.x1-r.x0+1)*(r.y1-r.y0+1),rooms=(m.rooms||[]).slice().sort((a,b)=>area(a)-area(b));
  const sky=(u,v)=>{const s=src(u,v),r=rooms.find(r=>s[0]>=r.x0&&s[0]<=r.x1&&s[1]>=r.y0&&s[1]<=r.y1);return!!r&&(r.sky!=null?r.sky:OUTDOOR.test(r.name||''));};
  const roofed=(u,v)=>floorish(cell(u,v))&&!sky(u,v),D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let v=0;v<Hr;v++)for(let u=0;u<Wr;u++){if(roofOf.has(u+','+v)||cell(u,v)==='+'||!roofed(u,v))continue;
   const R={cells:[[u,v]],z:0};roofOf.set(u+','+v,R);
   for(let i=0;i<R.cells.length;i++){const[a,b]=R.cells[i];R.z=Math.max(R.z,ev(a,b)+10);if(cell(a,b)==='+')continue;
    for(const[du,dv]of D){const n=(a+du)+','+(b+dv);if(roofOf.has(n)||!roofed(a+du,b+dv))continue;roofOf.set(n,R);R.cells.push([a+du,b+dv]);}}
   roofs.push(R);}}
 const ghostTop=(u,v)=>{let mx=0;for(let dv=-1;dv<=1;dv++)for(let du=-1;du<=1;du++){const R=roofOf.get((u+du)+','+(v+dv));if(R)mx=Math.max(mx,R.z);else if(floorish(cell(u+du,v+dv)))mx=Math.max(mx,ev(u+du,v+dv)+10);}return mx||10;};
 const hAt=(u,v)=>{const ch=cell(u,v);if(ch===' ')return 0;if(ch==='#')return wallTop(u,v);if(ch==='q')return ev(u,v)+12;return ev(u,v);};
 const poly=(pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke();}};
 const top=(u0,v0,u1,v1,z,fill,stroke,lw)=>poly([P(u0,v0,z),P(u1,v0,z),P(u1,v1,z),P(u0,v1,z)],fill,stroke,lw);
 const box=(u0,v0,u1,v1,z0,z1,col,trim,topCol)=>{
  if(z1>z0){poly([P(u0,v1,z0),P(u1,v1,z0),P(u1,v1,z1),P(u0,v1,z1)],shade(col,pal.face));
   poly([P(u1,v0,z0),P(u1,v1,z0),P(u1,v1,z1),P(u1,v0,z1)],shade(col,pal.side));}
  top(u0,v0,u1,v1,z1,topCol||col);
  if(trim){c.strokeStyle=trim;c.lineWidth=1.3;c.beginPath();const a=P(u0,v1,z1),b=P(u1,v1,z1),d=P(u1,v0,z1);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.stroke();}};
 const floorCol=(u,v,e)=>{const s=src(u,v);const par=s?(s[0]+s[1])&1:0;const L=pal.lv&&(e>=20?pal.lv[20]:e>=10?pal.lv[10]:null);if(L)return L[par];
  const b=hex(pal.floor[par]);if(!e)return pal.floor[par];const f=Math.min(1.2,e/18);return shade([b[0]+pal.hi[0]*f,b[1]+pal.hi[1]*f,b[2]+pal.hi[2]*f],1);};
 const shadowK=(u,v,e)=>{let s=1;if(hAt(u,v-1)>e+2)s*=.6;if(hAt(u-1,v)>e+2)s*=.7;else if(hAt(u-1,v-1)>e+2)s*=.85;return s;};
 const runsAlong=(u,v,ch)=>{const a=cell(u-1,v),b=cell(u+1,v);return a===ch||b===ch||((a==='#'||b==='#')&&cell(u,v-1)!==ch&&cell(u,v+1)!==ch);};
 const upDir=(u,v)=>{let best=[0,-1],bd=-1;for(const[du,dv]of[[0,-1],[1,0],[0,1],[-1,0]]){const ch=cell(u+du,v+dv);if(!floorish(ch))continue;const d=ev(u+du,v+dv)-ev(u,v);if(d>bd){bd=d;best=[du,dv];}}return best;};
 const seg=(a,b)=>{c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);};
 // a see-through wall square: a solid kerb on the floor, clear faces above it, lines only where the wall ends or changes height
 const KERB=1.4;
 const ghostWall=(u,v,dim)=>{const z=ghostTop(u,v),nz=(du,dv)=>cell(u+du,v+dv)==='#'?ghostTop(u+du,v+dv):0;
  const f=nz(0,1),r=nz(1,0),b=nz(0,-1),l=nz(-1,0);
  box(u,v,u+1,v+1,0,KERB,pal.wall,null,pal.wallTop);if(dim)top(u,v,u+1,v+1,KERB,'rgba(8,7,10,.55)');
  const zf=Math.max(KERB,f),zr=Math.max(KERB,r);
  if(z>zf)poly([P(u,v+1,zf),P(u+1,v+1,zf),P(u+1,v+1,z),P(u,v+1,z)],GHOST.face);
  if(z>zr)poly([P(u+1,v,zr),P(u+1,v+1,zr),P(u+1,v+1,z),P(u+1,v,z)],GHOST.side);
  top(u,v,u+1,v+1,z,GHOST.top);
  c.strokeStyle=GHOST.edge;c.lineWidth=1.2;c.beginPath();
  if(f<z)seg(P(u,v+1,z),P(u+1,v+1,z));if(r<z)seg(P(u+1,v,z),P(u+1,v+1,z));if(b<z)seg(P(u,v,z),P(u+1,v,z));if(l<z)seg(P(u,v,z),P(u,v+1,z));
  if(f<z&&r<z)seg(P(u+1,v+1,Math.max(zf,zr)),P(u+1,v+1,z));
  c.stroke();
  c.strokeStyle=pal.trim;c.lineWidth=1.1;c.beginPath();if(!f)seg(P(u,v+1,KERB),P(u+1,v+1,KERB));if(!r)seg(P(u+1,v,KERB),P(u+1,v+1,KERB));c.stroke();};
 // a ceiling: one faint pane (one path, so no seams), ribs every 4 squares, a bright rim. GM: rooms still closed to the players wear a smoked one.
 const ceiling=R=>{const z=R.z,has=(u,v)=>roofOf.get(u+','+v)===R,shut=opt.gm?R.cells.filter(([u,v])=>{const s=src(u,v);return!open(s[0],s[1]);}):[];
  const pane=(cells,fill)=>{c.beginPath();for(const[u,v]of cells){[P(u,v,z),P(u+1,v,z),P(u+1,v+1,z),P(u,v+1,z)].forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();}c.fillStyle=fill;c.fill();};
  pane(R.cells,GHOST.roof);if(shut.length)pane(shut,GHOST.shut);
  c.strokeStyle=GHOST.rib;c.lineWidth=1.6;c.beginPath();for(const[u,v]of R.cells){if(u%4===0&&has(u-1,v))seg(P(u,v,z),P(u,v+1,z));if(v%4===0&&has(u,v-1))seg(P(u,v,z),P(u+1,v,z));}c.stroke();
  c.strokeStyle=GHOST.rim;c.lineWidth=1.3;c.beginPath();for(const[u,v]of R.cells){if(!has(u,v-1))seg(P(u,v,z),P(u+1,v,z));if(!has(u,v+1))seg(P(u,v+1,z),P(u+1,v+1,z));if(!has(u-1,v))seg(P(u,v,z),P(u,v+1,z));if(!has(u+1,v))seg(P(u+1,v,z),P(u+1,v+1,z));}c.stroke();};
 c.lineJoin='round';
 // an open drop (a berth): the dark outside with a few stars; where the deck ends behind or in front of it, the cut edge of the deck and a striped lip
 const dropAt=(u,v,x,y)=>{top(u-.02,v-.02,u+1.02,v+1.02,0,'#050509');let h=(x*73856093^y*19349663)>>>0;const r=()=>(h=(h*1103515245+12345)>>>0)/4294967296;r();
  if(r()<.4){const q=P(u+.2+r()*.6,v+.2+r()*.6,0);c.fillStyle=`rgba(190,210,235,${.25+r()*.5})`;c.beginPath();c.arc(q[0],q[1],.7+r()*.8,0,7);c.fill();}
  const deck=(a,b)=>{const ch=cell(a,b);return ch!==' '&&ch!=='#'&&!isDrop(a,b);};
  c.save();top(u,v,u+1,v+1,0,null);c.clip();for(const i of[-1,0,1]){if(deck(u+i,v-1)&&!deck(u+i,v))poly([P(u+i,v,0),P(u+i+1,v,0),P(u+i+1,v,-4),P(u+i,v,-4)],'#2a251e','#2a251e',.6);if(deck(u-1,v+i)&&!deck(u,v+i))poly([P(u,v+i,0),P(u,v+i+1,0),P(u,v+i+1,-4),P(u,v+i,-4)],'#3a3329','#3a3329',.6);}c.restore();
  for(const[du,dv,a,b]of[[0,-1,[u,v],[u+1,v]],[-1,0,[u,v],[u,v+1]],[0,1,[u,v+1],[u+1,v+1]],[1,0,[u+1,v],[u+1,v+1]]]){if(!deck(u+du,v+dv))continue;for(let i=0;i<4;i++){const f=k=>P(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,0),p=f(i/4),q=f((i+1)/4);c.strokeStyle=i%2?'#1a1712':'#d9a83a';c.lineWidth=3;c.beginPath();seg(p,q);c.stroke();}}};
 // Buildings: which squares each covers, and its door tiles (in turned squares).
 const ST=window.RTM_STRUCT,stAt=new Map(),matAt=new Map();
 if(ST)for(const s of ST.list(m)){if(ST.isExit(s)){if(!s.gm||opt.gm)for(const d of s.m){const q=g.fw(d[0]+.5,d[1]+.5);matAt.set(Math.floor(q[0])+','+Math.floor(q[1]),{s,d});}continue;}
  let seen=false;for(let y=s.y;y<s.y+s.h&&!seen;y++)for(let x=s.x;x<s.x+s.w&&!seen;x++)seen=m.cells[y*m.w+x]!==' '&&vis(x,y);if(!seen)continue;
  const r=ST.rect(g,s),o={s,u0:Math.round(r.u0),v0:Math.round(r.v0),u1:Math.round(r.u1),v1:Math.round(r.v1),done:false};
  for(let v=o.v0;v<o.v1;v++)for(let u=o.u0;u<o.u1;u++)stAt.set(u+','+v,o);
  for(const d of s.m||[]){const q=g.fw(d[0]+.5,d[1]+.5);matAt.set(Math.floor(q[0])+','+Math.floor(q[1]),{s,d});}}
 // Back to front. A building is one block, so it comes after everything behind any of its squares and before everything in front of it.
 const order=[],put=new Set();
 const place=(u,v)=>{if(u<0||v<0||u>=Wr||v>=Hr)return;const o=stAt.get(u+','+v);
  if(o){if(o.done)return;o.done=true;for(let i=o.u0;i<o.u1;i++)place(i,o.v0-1);for(let j=o.v0;j<o.v1;j++)place(o.u0-1,j);order.push(o);return;}
  const k=v*Wr+u;if(put.has(k))return;put.add(k);place(u-1,v);place(u,v-1);order.push([u,v]);};
 for(let s=0;s<=Wr+Hr;s++)for(let u=Math.max(0,s-Hr+1);u<=Math.min(Wr-1,s);u++)place(u,s-u);
 for(const at of order){
  if(at.s){const s=at.s,z=ST.baseZ(m,s),shut=opt.gm&&!open(s.x+(s.w>>1),s.y+(s.h>>1));
   for(let v=at.v0;v<at.v1;v++)for(let u=at.u0;u<at.u1;u++){const e=ev(u,v),sq=src(u,v);if(ST.overDrop(m,s)){dropAt(u,v,sq[0],sq[1]);continue;}if(e>0)box(u,v,u+1,v+1,0,e,shade(floorCol(u,v,e),1.75),null,shade(floorCol(u,v,e),.8));else top(u,v,u+1,v+1,0,shade(floorCol(u,v,0),.8));}
   ST.draw(c,g,m,s,z,(opt.fade&&opt.fade(s)?.3:arch==='walls'?.55:1)*(shut?.5:1));continue;}
  const[u,v]=at,ch=cell(u,v);if(ch===' ')continue;
  const e=ev(u,v);const sc=src(u,v);const dim=opt.gm&&!open(sc[0],sc[1]);
  if(ch==='#'&&ghost){ghostWall(u,v,dim);continue;}
  if(ch==='#'){box(u,v,u+1,v+1,0,wallTop(u,v),pal.wall,pal.trim,pal.wallTop);if(dim)top(u,v,u+1,v+1,wallTop(u,v),'rgba(8,7,10,.55)');continue;}
  if(ch==='h'&&isDrop(u,v)){dropAt(u,v,sc[0],sc[1]);if(dim)top(u,v,u+1,v+1,0,'rgba(8,7,10,.55)');continue;}
  let fc=floorCol(u,v,e);if(ch==='h')fc='#5a1d16';
  const sk=shadowK(u,v,e);
  if(ch==='k'){// catwalk: a thin grated deck over the drop, with its shadow on the floor below
   const below=Math.max(0,Math.min(ev(u-1,v),ev(u+1,v),ev(u,v-1),ev(u,v+1),e-10));
   if(e>below){top(u+.08,v+.08,u+.92,v+.92,below,'rgba(0,0,0,.45)');box(u,v,u+1,v+1,e-1.2,e,'#3e4347','#a08550');}
   else box(u,v,u+1,v+1,0,e,'#3e4347','#a08550');
   c.strokeStyle='rgba(180,160,120,.45)';c.lineWidth=.8;c.beginPath();for(let i=1;i<4;i++){let a=P(u+i/4,v,e),b=P(u+i/4,v+1,e);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);a=P(u,v+i/4,e);b=P(u+1,v+i/4,e);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}c.stroke();
   if(dim)top(u,v,u+1,v+1,e,'rgba(8,7,10,.55)');continue;}
  if(e>0){box(u,v,u+1,v+1,0,e,shade(fc,1.75),null,shade(fc,sk));
   c.lineWidth=1;c.strokeStyle='rgba(212,172,82,.33)';for(let z=5;z<e;z+=5){c.beginPath();
    if(ev(u,v+1)<z&&cell(u,v+1)!=='#'){const a=P(u,v+1,z),b=P(u+1,v+1,z);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}
    if(ev(u+1,v)<z&&cell(u+1,v)!=='#'){const a=P(u+1,v,z),b=P(u+1,v+1,z);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}c.stroke();}
   // bright lip on every ledge you could fall off
   c.strokeStyle=pal.trim;c.lineWidth=1.6;c.beginPath();
   for(const[du,dv,a0,a1]of[[0,1,[u,v+1],[u+1,v+1]],[1,0,[u+1,v],[u+1,v+1]],[0,-1,[u,v],[u+1,v]],[-1,0,[u,v],[u,v+1]]]){const n=cell(u+du,v+dv);if(n==='#'||n===' '||ch==='s'||n==='s'||n==='l')continue;if(ev(u+du,v+dv)<e){const a=P(a0[0],a0[1],e),b=P(a1[0],a1[1],e);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}}
   c.stroke();}
  else top(u,v,u+1,v+1,0,shade(fc,sk));
  if(floorish(ch))top(u,v,u+1,v+1,e,null,'rgba(232,210,150,.12)',.7);
  if(matAt.has(u+','+v)){const q=matAt.get(u+','+v);ST.mat(c,g,q.s,q.d,e);}
  if(ch==='h'){c.save();top(u,v,u+1,v+1,e,null);c.clip();c.strokeStyle='rgba(230,70,50,.55)';c.lineWidth=2;c.beginPath();for(let i=-1;i<=1;i+=.34){const a=P(u+i,v,e),b=P(u+i+1,v+1,e);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}c.stroke();c.restore();}
  if(ch==='d'){let h=(sc[0]*73856093^sc[1]*19349663)>>>0;const r=()=>(h=(h*1103515245+12345)>>>0)/4294967296;c.fillStyle='#5a4c3e';for(let i=0;i<6;i++){const q=P(u+.15+r()*.7,v+.15+r()*.7,e);c.beginPath();c.ellipse(q[0],q[1],2+r()*3,1.2+r()*1.6,0,0,7);c.fill();}}
  if(ch==='s'){const[du,dv]=upDir(u,v);c.strokeStyle='rgba(240,215,150,.6)';c.lineWidth=1.4;c.beginPath();for(let i=1;i<4;i++){const f=i/4;let a,b;if(du){a=P(u+f,v+.08,e);b=P(u+f,v+.92,e);}else{a=P(u+.08,v+f,e);b=P(u+.92,v+f,e);}c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}c.stroke();
   const q=P(u+.5,v+.5,e),q2=P(u+.5+du*.3,v+.5+dv*.3,e);c.fillStyle='rgba(255,240,200,.9)';c.beginPath();const ang=Math.atan2(q2[1]-q[1],q2[0]-q[0]);c.moveTo(q[0]+Math.cos(ang)*7,q[1]+Math.sin(ang)*7);c.lineTo(q[0]+Math.cos(ang+2.4)*5,q[1]+Math.sin(ang+2.4)*5);c.lineTo(q[0]+Math.cos(ang-2.4)*5,q[1]+Math.sin(ang-2.4)*5);c.closePath();c.fill();}
  if(ch==='l'){const[du,dv]=upDir(u,v);const hi=Math.max(e+8,ev(u+du,v+dv)+3);const cu=u+.5+du*.32,cv2=v+.5+dv*.32;const side=du?[0,.22]:[.22,0];
   c.strokeStyle='#c9a24a';c.lineWidth=2;c.beginPath();for(const sg of[-1,1]){const a=P(cu+side[0]*sg,cv2+side[1]*sg,e),b=P(cu+side[0]*sg,cv2+side[1]*sg,hi);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}
   for(let z=e+2;z<hi;z+=2.5){const a=P(cu-side[0],cv2-side[1],z),b=P(cu+side[0],cv2+side[1],z);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);}c.stroke();}
  if(ch==='+'){const hor=floorish(cell(u,v-1))||floorish(cell(u,v+1));// door in a wall running along u (hor) or v
   const posts=hor?[[u+.06,v+.42,u+.18,v+.58],[u+.82,v+.42,u+.94,v+.58]]:[[u+.42,v+.06,u+.58,v+.18],[u+.42,v+.82,u+.58,v+.94]];
   top(u+.1,v+.1,u+.9,v+.9,e,'rgba(120,95,40,.35)');for(const p of posts)box(p[0],p[1],p[2],p[3],e,e+8,'#5b4a2a',pal.trim);
   hor?box(u+.06,v+.42,u+.94,v+.58,e+8,e+9.2,'#7a6333',pal.trim):box(u+.42,v+.06,u+.58,v+.94,e+8,e+9.2,'#7a6333',pal.trim);}
  if(ch==='c')box(u+.14,v+.14,u+.86,v+.86,e,e+3.5,pal.crate,'#e0bb66');
  if(ch==='q'){box(u+.18,v+.18,u+.82,v+.82,e,e+12,pal.pillar,'#e0bb66');top(u+.12,v+.12,u+.88,v+.88,e+12,'#b8933f');}
  if(ch==='g'){const hor=runsAlong(u,v,'g');c.globalAlpha=.45;hor?box(u,v+.43,u+1,v+.57,e,e+11,'#7fc6e6','#bfefff'):box(u+.43,v,u+.57,v+1,e,e+11,'#7fc6e6','#bfefff');c.globalAlpha=1;}
  if(ch==='r'){const hor=runsAlong(u,v,'r');for(const f of[.18,.5,.82]){const pu=hor?u+f:u+.5,pv=hor?v+.5:v+f;box(pu-.04,pv-.04,pu+.04,pv+.04,e,e+3.2,'#b8933f');}
   hor?box(u,v+.46,u+1,v+.54,e+3.2,e+3.7,'#e3bf66'):box(u+.46,v,u+.54,v+1,e+3.2,e+3.7,'#e3bf66');}
  if(dim)top(u,v,u+1,v+1,e,'rgba(8,7,10,.55)');
 }
 roofs.sort((a,b)=>a.z-b.z).forEach(ceiling);
 // "▲ 20 FT UP" tag on each raised area
 if(m.elev&&opt.labels!==false){const seen=new Set();c.textAlign='center';c.textBaseline='middle';c.font=`700 ${g.IH*.5}px 'Share Tech Mono',monospace`;
  for(let v=0;v<Hr;v++)for(let u=0;u<Wr;u++){const key=u+','+v;const e=ev(u,v),ch=cell(u,v);if(seen.has(key)||!e||!'.cdhk'.includes(ch))continue;
   const q=[[u,v]],cells=[];seen.add(key);while(q.length){const[a,b]=q.pop();cells.push([a,b]);for(const[du,dv]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(a+du)+','+(b+dv);if(seen.has(n)||ev(a+du,b+dv)!==e||!'.cdhk'.includes(cell(a+du,b+dv)))continue;seen.add(n);q.push([a+du,b+dv]);}}
   if(cells.length<3)continue;let su=0,sv=0;cells.forEach(p=>{su+=p[0];sv+=p[1];});su/=cells.length;sv/=cells.length;
   // tag sits on the front lip of the area (nearest the viewer), mid-way along it, so it marks the ledge and stays clear of room names
   const front=Math.max(...cells.map(p=>p[0]+p[1]));const lip=cells.filter(p=>p[0]+p[1]>=front-1);const md=(su-sv);
   const best=lip.reduce((b,p)=>{const d=Math.abs(p[0]-p[1]-md);return d<b.d?{p,d}:b;},{p:lip[0],d:1e9}).p;
   const[lx,ly]=P(best[0]+.5,best[1]+.5,e);const txt=`▲ ${e} FT UP`;const tw=c.measureText(txt).width+12,th=g.IH*.75;
   c.fillStyle='rgba(13,12,10,.82)';c.fillRect(lx-tw/2,ly-th/2,tw,th);c.strokeStyle='rgba(224,189,98,.9)';c.lineWidth=1.2;c.strokeRect(lx-tw/2+.5,ly-th/2+.5,tw-1,th-1);c.fillStyle='#e0bd62';c.fillText(txt,lx,ly+1);}}
 return cv;
}
window.RTM_ISO={geo,build,palette};
})();
