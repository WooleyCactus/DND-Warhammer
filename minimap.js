/* Mini map in the bottom-right corner of the battle map (map.html), shown on large and XL maps only.
 * It uses the same projection as the big map (flat or 3D, any rotation), so "up" is always the same way in both, and the gold frame is
 * exactly what the screen shows. Click or drag to move the view, wheel to zoom, hover for the room's name.
 * Players: closed rooms, hidden tokens and enemies in closed rooms are left out, by the same tests the big map uses.
 *
 *   RTM_MINI.init(api)  once; api = {map(), gm(), geo(), k() screen px per base px, view(), vis(x,y), open(x,y), z(x,y), cellBase(bx,by),
 *                       tokens() already filtered to what this person may see, me(t), turn(), moveTo(bx,by), zoom(f), get(k), set(k,v)}
 *   RTM_MINI.stale()    the terrain, rooms or projection changed: redraw the cached ground on the next paint
 *   RTM_MINI.paint()    called at the end of every map paint
 *   RTM_MINI.big(m)     does this map get a mini map?
 */
(function(){
const KEY='rtm.map.mini';
const CSS=`#mini{position:absolute;right:10px;bottom:10px;z-index:2;background:#0d0c0a;border:1px solid var(--gold-dk);box-shadow:0 4px 18px rgba(0,0,0,.6)}
body.player #mini{bottom:62px}
#mini .mh{display:flex;align-items:center;gap:6px;padding:2px 2px 2px 8px;border-bottom:1px solid var(--line);font:700 11px var(--f-display);letter-spacing:.08em;color:var(--gold)}
#mini .mh span{flex:1;width:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mini .mh button{padding:0 8px;font-size:14px;line-height:20px;border:0;background:transparent;color:var(--muted)}
#mini .mh button:hover{color:var(--gold-hi)}
#mini canvas{display:block;cursor:pointer;touch-action:none}
#mini.min{border:0;box-shadow:none;background:none}
#mini.min .mh,#mini.min canvas{display:none}
#mini .mo{display:none;padding:7px 10px;font-size:13px;background:rgba(27,24,21,.92)}
#mini.min .mo{display:block}`;
const COL={'.':[92,80,62],'+':[214,172,78],c:[128,98,58],d:[80,70,58],h:[150,42,38],s:[176,148,92],l:[196,156,74],k:[96,102,106],r:[150,122,66],g:[104,168,196],q:[140,108,62],'#':[46,39,32]};
let A=null,box=null,cv=null,ctx=null,ground=null,dirty=true,L=null,sizeKey='',hover='';
const big=m=>!!m&&(Math.max(m.w,m.h)>=40||m.w*m.h>=1000);
const rgb=(c,f)=>`rgb(${c.map(v=>Math.min(255,Math.round(v*f))).join(',')})`;
function init(api){
 A=api;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 box=document.createElement('div');box.id='mini';box.hidden=true;
 box.innerHTML='<div class="mh"><span>Mini map</span><button title="Hide the mini map" aria-label="Hide the mini map">–</button></div><canvas aria-label="Mini map: click to move the view"></canvas><button class="mo" title="Show the mini map">Mini map</button>';
 document.getElementById('stage').appendChild(box);cv=box.querySelector('canvas');ctx=cv.getContext('2d');
 const fold=on=>{A.set(KEY,on?'0':'1');box.classList.toggle('min',on);paint();};
 const saved=A.get(KEY);box.classList.toggle('min',saved?saved==='0':window.innerWidth<=760);
 box.querySelector('.mh button').onclick=()=>fold(true);box.querySelector('.mo').onclick=()=>fold(false);
 const base=e=>[L.x0+e.offsetX/L.q,L.y0+e.offsetY/L.q];
 let held=false;
 cv.addEventListener('pointerdown',e=>{if(!L||e.button)return;held=true;try{cv.setPointerCapture(e.pointerId);}catch(err){}A.moveTo(...base(e));});
 cv.addEventListener('pointermove',e=>{if(!L)return;if(held)A.moveTo(...base(e));name(base(e));});
 const drop=()=>{held=false;};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
 cv.addEventListener('pointerleave',()=>name(null));
 cv.addEventListener('wheel',e=>{e.preventDefault();A.zoom(Math.exp(-e.deltaY*.0015));},{passive:false});
}
// the header names the room under the pointer (only open rooms for players)
function name(b){let n='';const m=A.map();if(b&&m){const c=A.cellBase(b[0],b[1]);
  const r=(m.rooms||[]).find(r=>(r.on||A.gm())&&c.x>=r.x0&&c.x<=r.x1&&c.y>=r.y0&&c.y<=r.y1);if(r)n=r.name+(r.on?'':' (closed)');}
 if(n!==hover){hover=n;box.querySelector('.mh span').textContent=n||'Mini map';}}
// where the map sits in the mini map: L = {x0,y0 (base px of the corner), q (mini px per base px), w,h}
function layout(m,g,sw,sh){
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){if(m.cells[y*m.w+x]===' ')continue;const z=A.z(x,y);
  for(const p of[g.B(x,y,z),g.B(x+1,y,z),g.B(x,y+1,z),g.B(x+1,y+1,z)]){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}}
 if(x1<x0){x0=y0=0;x1=g.baseW;y1=g.baseH;}
 const pad=g.baseW*.015;x0-=pad;y0-=pad;x1+=pad;y1+=pad;
 const xl=Math.max(m.w,m.h)>=60,W=Math.min(xl?320:240,sw*.36),H=Math.min(xl?220:170,sh*.4),q=Math.min(W/(x1-x0),H/(y1-y0));
 return{x0,y0,q,w:Math.max(1,Math.round((x1-x0)*q)),h:Math.max(1,Math.round((y1-y0)*q))};
}
function build(m,g,dpr){
 ground=ground||document.createElement('canvas');ground.width=Math.round(L.w*dpr);ground.height=Math.round(L.h*dpr);
 const c=ground.getContext('2d'),k=L.q*dpr;c.setTransform(k,0,0,k,-L.x0*k,-L.y0*k);
 const quad=(pts,fill)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=.6/k;c.stroke();};
 const cells=[];for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.cells[y*m.w+x]!==' '&&A.vis(x,y))cells.push([x,y]);
 if(g.iso)cells.sort((a,b)=>g.depth(a[0],a[1])-g.depth(b[0],b[1]));
 for(const[x,y]of cells){const col=window.RTM_STRUCT&&RTM_STRUCT.drop(m,x,y)?[16,18,30]:COL[m.cells[y*m.w+x]]||COL['.'],z=A.z(x,y),f=(A.open(x,y)?1:.42)*(1+Math.min(.6,z/40));
  const top=[g.B(x,y,z),g.B(x+1,y,z),g.B(x+1,y+1,z),g.B(x,y+1,z)];
  if(g.iso&&z>0){// the raised block's silhouette down to the ground, darker than its top
   const lo=[g.B(x,y,0),g.B(x+1,y,0),g.B(x+1,y+1,0),g.B(x,y+1,0)];
   for(let i=0;i<4;i++){const j=(i+1)%4;quad([top[i],top[j],lo[j],lo[i]],rgb(col,f*.5));}}
  quad(top,rgb(col,f));}
}
function paint(){
 if(!A||!box)return;const m=A.map(),on=big(m);if(box.hidden===on)box.hidden=!on;
 if(!on){L=null;return;}if(box.classList.contains('min'))return;
 const g=A.geo(),v=A.view(),dpr=Math.min(2,window.devicePixelRatio||1),key=[v.w,v.h,dpr].join();
 if(dirty||key!==sizeKey||!L){dirty=false;sizeKey=key;L=layout(m,g,v.w,v.h);build(m,g,dpr);
  cv.width=ground.width;cv.height=ground.height;cv.style.width=L.w+'px';cv.style.height=L.h+'px';}
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(ground,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);
 const at=(bx,by)=>[(bx-L.x0)*L.q,(by-L.y0)*L.q],turn=A.turn();
 const rank=t=>A.me(t)?3:t.kind==='pc'?2:t.free?1:0;
 for(const t of A.tokens().sort((a,b)=>rank(a)-rank(b))){const s=t.size||1,[x,y]=at(...g.B(t.x+s/2,t.y+s/2,A.z(t.x,t.y))),r=Math.max(rank(t)>1?3.4:2.6,s*g.baseW/(m.w+m.h)*L.q*.4);
  const dead=t.kind!=='pc'&&+t.maxHp>0&&t.hp!=null&&t.hp!==''&&+t.hp<=0;
  ctx.globalAlpha=dead?.35:t.hidden?.6:1;ctx.beginPath();ctx.arc(x,y,r,0,7);
  ctx.fillStyle=t.kind==='pc'?'#FFD25E':t.free?'#6FB7E8':t.bystander?'#B9B09A':'#FF4A3D';ctx.fill();
  ctx.lineWidth=A.me(t)?1.6:.8;ctx.strokeStyle=A.me(t)?'#fff':'#0a0806';ctx.stroke();
  if(t.id===turn){ctx.beginPath();ctx.arc(x,y,r+2.5,0,7);ctx.lineWidth=1.3;ctx.strokeStyle='#EBCB7A';ctx.stroke();}
  ctx.globalAlpha=1;}
 // what the screen shows
 const k=A.k(),a=at(-v.x/k,-v.y/k),b=at((v.w-v.x)/k,(v.h-v.y)/k);
 const X0=Math.max(1,a[0]),Y0=Math.max(1,a[1]),X1=Math.min(L.w-1,b[0]),Y1=Math.min(L.h-1,b[1]);
 if(X1>X0&&Y1>Y0){ctx.fillStyle='rgba(235,203,122,.10)';ctx.fillRect(X0,Y0,X1-X0,Y1-Y0);ctx.strokeStyle='#EBCB7A';ctx.lineWidth=1.5;ctx.strokeRect(X0,Y0,X1-X0,Y1-Y0);}
}
window.RTM_MINI={init,paint,big,stale(){dirty=true;}};
})();
