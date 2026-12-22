/* Rogue Trader Manifest: roaming patrols on the battle map (shared by map.html and gm.html).
 * Needs mapgen.js (walkable, stepOK, cellAtM). No network and no drawing here: map.html runs the clock and saves the moves.
 *
 * A patrol is a normal enemy token with token.patrol:
 *   {m:'room'}                 wanders around the room it's standing in
 *   {m:'map'}                  wanders through every room the players haven't been shown
 *   {m:'route',pts:[[x,y]..]}  walks the points in order, then back to the first
 *   {m:'follow',id}            keeps up with another patrol
 *   s:1 on any of them         stopped: the players have been shown its room, the GM has it now
 * A patrol never sets foot on a square the players can see. When a room is revealed, whoever is in it stops where they are.
 * Map-wide settings live in meta.patrol {off, sec}. Everything waits while combat is on.
 *
 *   RTM_PATROL.tick(meta, tokens, mem, opt)  {moves:[{id,x,y}], spotted:[id]} for one step; mem is kept between ticks
 *   RTM_PATROL.seen(meta, t)      can the players see where this token stands (or, on a map without rooms, the token itself)?
 *   RTM_PATROL.state(meta, t)     'none' | 'dead' | 'seen' | 'stopped' | 'combat' | 'paused' | 'walking'
 *   RTM_PATROL.assign(spec, toks) sets token.patrol on freshly built tokens (map-foes.js `patrol`); the first leads, the rest follow
 *   RTM_PATROL.tokHTML / mapHTML  the GM's controls (buttons carry data-act="pat…")
 */
(function(){
 const SPEEDS=[[5,'Slow'],[3,'Normal'],[1.5,'Fast']];
 const MAX_PTS=20;
 const inR=(r,x,y,p)=>x>=r.x0-p&&x<=r.x1+p&&y>=r.y0-p&&y<=r.y1+p;
 // Open rooms show their walls and doors too, hence the 1-square margin (same as cellOpen in map.html).
 const openAt=(m,x,y)=>(m.rooms||[]).some(r=>r.on&&inR(r,x,y,1));
 const hasRooms=m=>!!(m.rooms&&m.rooms.length);
 function each(x,y,s,f){for(let j=0;j<s;j++)for(let i=0;i<s;i++)if(f(x+i,y+j))return true;return false;}
 const dead=t=>+t.maxHp>0&&t.hp!=null&&+t.hp<=0;
 const isPatrol=t=>!!(t&&t.kind!=='pc'&&t.patrol&&t.patrol.m);
 const secOf=m=>Math.max(1,Math.min(20,+(m&&m.patrol&&m.patrol.sec)||3));
 function seen(m,t){return hasRooms(m)?each(t.x,t.y,t.size||1,(x,y)=>openAt(m,x,y)):!t.hidden&&m.live!==false;}
 function state(m,t){if(!isPatrol(t))return'none';if(dead(t))return'dead';if(seen(m,t))return'seen';if(t.patrol.s)return'stopped';
  if(m.init&&m.init.on)return'combat';if(m.patrol&&m.patrol.off)return'paused';return'walking';}
 // The smallest room a square is in (rooms can overlap); null in a corridor that belongs to no room.
 function roomAt(m,x,y){let b=null,a=1e9;(m.rooms||[]).forEach(r=>{if(!inR(r,x,y,0))return;const k=(r.x1-r.x0+1)*(r.y1-r.y0+1);if(k<a){a=k;b=r;}});return b;}
 const hits=(t,x,y,s)=>{const q=t.size||1;return x<t.x+q&&x+s>t.x&&y<t.y+q&&y+s>t.y;};
 const gap=(a,b)=>{const p=a.size||1,q=b.size||1;return Math.max(b.x-(a.x+p-1),a.x-(b.x+q-1),b.y-(a.y+p-1),a.y-(b.y+q-1),0);};
 // Squares this token may stand on: walkable, not a hazard, out of the players' sight.
 const free=(m,x,y,s)=>walkable(m,x,y,s)&&!each(x,y,s,(i,j)=>cellAtM(m,i,j)==='h'||(hasRooms(m)&&openAt(m,i,j)));
 /* Breadth-first walk from the token, same movement rules as mapgen.flood. block(x,y) = squares taken by others.
    Returns {d: steps to each square (-1 = can't), prev}. */
 function walk(m,t,block,only){const s=t.size||1,N=m.w*m.h,d=new Int32Array(N).fill(-1),prev=new Int32Array(N).fill(-1);const q=[t.y*m.w+t.x];d[q[0]]=0;
  const ok=new Int8Array(N);const can=(x,y)=>{if(x<0||y<0||x>=m.w||y>=m.h)return false;const i=y*m.w+x;if(!ok[i])ok[i]=free(m,x,y,s)&&(!only||only(x,y))&&!block(x,y)?1:2;return ok[i]===1;};
  for(let k=0;k<q.length;k++){const c=q[k],x=c%m.w,y=(c/m.w)|0;
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy;if(!can(nx,ny))continue;const n=ny*m.w+nx;if(d[n]>=0)continue;
    if(dx&&dy&&(!walkable(m,nx,y,s)||!walkable(m,x,ny,s)))continue;if(!stepOK(m,x,y,nx,ny))continue;d[n]=d[c]+1;prev[n]=c;q.push(n);}}
  return{d,prev,order:q};}
 function firstStep(W,from,to){let c=to;while(W.prev[c]>=0&&W.prev[c]!==from)c=W.prev[c];return W.prev[c]===from?c:-1;}
 const leaderId=t=>t.patrol.m==='follow'?t.patrol.id:t.id;
 function tick(m,tokens,mem,opt){opt=opt||{};const R=opt.rand||Math.random,skip=opt.skip||(()=>false);const moves=[],spotted=[];
  const A=Object.values(tokens).map(t=>({id:t.id,x:t.x,y:t.y,size:t.size||1,t})),by={};A.forEach(a=>by[a.id]=a);
  const go=A.filter(a=>isPatrol(a.t));for(const id in mem)if(!by[id]||!isPatrol(by[id].t))delete mem[id];
  go.forEach(a=>{if(!a.t.patrol.s&&!dead(a.t)&&seen(m,a.t))spotted.push(a.id);});
  const move=(a,x,y)=>{a.x=x;a.y=y;moves.push({id:a.id,x,y});};
  // leaders first, so the ones behind them step into the space they leave
  go.filter(a=>state(m,a.t)==='walking'&&!skip(a.id)).sort((p,q)=>(p.t.patrol.m==='follow')-(q.t.patrol.m==='follow')).forEach(a=>{
   const p=a.t.patrol,M=mem[a.id]||(mem[a.id]={});const lead=p.m==='follow'?by[p.id]:null;const chase=lead&&lead!==a&&!dead(lead.t);
   const mode=p.m==='follow'?(chase?'follow':'room'):p.m;
   if(moves.some(o=>o.id===a.id)||chase&&gap(a,lead)<=1)return; // already shoved aside this step, or right beside its leader
   if(M.wait>0){M.wait--;return;}
   const pack=b=>isPatrol(b.t)&&leaderId(b.t)===leaderId(a.t)&&state(m,b.t)==='walking'&&!skip(b.id);
   const others=A.filter(b=>b!==a&&!pack(b));const block=(x,y)=>others.some(b=>hits(b,x,y,a.size));
   const rm=mode==='room'?roomAt(m,a.x,a.y):null;const W=walk(m,a,block,rm?(x,y)=>each(x,y,a.size,(i,j)=>!inR(rm,i,j,0))?false:true:null);
   const at=a.y*m.w+a.x;let to=-1;
   if(mode==='follow'){let b=1e9;for(const c of W.order){const g=gap({x:c%m.w,y:(c/m.w)|0,size:a.size},lead);if(g<1)continue;const k=g*1000+W.d[c];if(k<b){b=k;to=c;}}}
   else if(mode==='route'){const P=p.pts||[];if(!P.length)return;let i=(M.i||0)%P.length;
    for(let k=0;k<P.length;k++,i=(i+1)%P.length){const c=P[i][1]*m.w+P[i][0];if(c===at||!(W.d[c]>0))continue;to=c;break;}M.i=i;}
   else{to=M.to!=null?M.to:-1;if(to===at||!(W.d[to]>0)){// pick somewhere new, not right next door when there's a choice
     const far=W.order.filter(c=>W.d[c]>=4&&W.d[c]<=30),L=far.length?far:W.order.slice(1);if(!L.length){M.to=null;return;}to=L[Math.floor(R()*L.length)];M.to=to;}}
   if(to<0||to===at)return;
   const n=firstStep(W,at,to);if(n<0)return;const nx=n%m.w,ny=(n/m.w)|0;
   const inWay=A.filter(b=>b!==a&&hits(b,nx,ny,a.size));
   if(inWay.length){// only pack mates can be here: each one steps aside (into the space being left, if need be), or everyone waits a beat
    const me={x:nx,y:ny,size:a.size},put=[];
    for(const b of inWay){if(moves.some(o=>o.id===b.id))return;let best=null;
     for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=b.x+dx,y=b.y+dy;if(!dx&&!dy||!free(m,x,y,b.size)||!stepOK(m,b.x,b.y,x,y)||dx&&dy&&(!walkable(m,x,b.y,b.size)||!walkable(m,b.x,y,b.size))||hits(me,x,y,b.size))continue;
      if(A.some(q=>q!==a&&q!==b&&hits(q,x,y,b.size))||put.some(q=>hits({x:q.x,y:q.y,size:q.b.size},x,y,b.size)))continue;const g=(a.x-x)*(nx-a.x)+(a.y-y)*(ny-a.y);if(!best||g>best.g)best={b,x,y,g};}
     if(!best)return;put.push(best);}
    put.forEach(q=>move(q.b,q.x,q.y));}
   move(a,nx,ny);
   if(n===to&&mode!=='follow'){M.to=null;if(mode==='route')M.i=((M.i||0)+1)%p.pts.length;M.wait=mode==='route'?1:Math.floor(R()*3);}});
  return{moves,spotted};}
 // spec: 'room' | 'map' | {route:[[x,y],...]}
 function assign(spec,toks,leader){toks.forEach((t,i)=>{const L=leader||(i?toks[0]:null);t.patrol=L?{m:'follow',id:L.id}:spec.route?{m:'route',pts:spec.route.slice(0,MAX_PTS)}:{m:spec};});return leader||toks[0];}

 /* ---------- GM controls ---------- */
 const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const SAY={walking:'\u{1F463} Walking its patrol.',seen:'✋ Holding: the players can see this spot. It’s yours to move.',stopped:'✋ Stopped when the players saw its room.',combat:'⏸ Waiting: patrols hold still while combat is on.',paused:'⏸ All patrols are paused.',dead:'Down.'};
 function tokHTML(m,tokens,t){if(!m||!t||t.kind==='pc')return'';const p=t.patrol||{},st=state(m,t);
  const B=(k,txt,title,id)=>{const on=k==='off'?!p.m:p.m===k&&(!id||p.id===id);return`<button class="sm${on?' on':''}" data-act="patset" data-id="${e(t.id)}" data-m="${k}"${id?` data-to="${e(id)}"`:''} title="${e(title)}">${e(txt)}</button>`;};
  const leads=Object.values(tokens||{}).filter(x=>x.id!==t.id&&isPatrol(x)&&x.patrol.m!=='follow'&&!dead(x));
  const led=Object.values(tokens||{}).some(x=>isPatrol(x)&&x.patrol.m==='follow'&&x.patrol.id===t.id);
  return`<h2>Patrol</h2><div class="row" style="flex-wrap:wrap;gap:4px">${B('off','Stands still','Only moves when you move it')}${B('room','Roams its room','Wanders around the room it’s in')}${B('map','Roams everywhere','Wanders through every room the players haven’t been shown')}${B('route',p.m==='route'?`Route (${(p.pts||[]).length} points) ✎`:'Draw a route…','Click squares on the map; it walks them in order, then starts again')}</div>
  ${leads.length&&!led?`<div class="row" style="flex-wrap:wrap;gap:4px;margin-top:4px"><span class="muted" style="font-size:12.5px">Follow</span>${leads.map(x=>B('follow',x.name||'?','Walks along with '+(x.name||'this patrol'),x.id)).join('')}</div>`:''}
  ${SAY[st]?`<p class="muted" style="margin:4px 0 0;font-size:12.5px">${SAY[st]}${st==='stopped'?` <button class="sm" data-act="patgo" data-id="${e(t.id)}">▶ Walk again</button>`:''}</p>`:''}`;}
 function mapHTML(m,tokens){if(!m||!m.cells)return'';const P=Object.values(tokens||{}).filter(isPatrol);const n={};P.forEach(t=>{const s=state(m,t);n[s]=(n[s]||0)+1;});const off=!!(m.patrol&&m.patrol.off),sec=secOf(m);
  if(!P.length)return`<div class="tm-l">\u{1F463} Patrols</div><p class="muted" style="margin:0;font-size:12.5px">Nobody is patrolling. Click an enemy on the map and pick a patrol in its panel.</p>`;
  const bits=[n.walking&&n.walking+' walking',n.paused&&n.paused+' paused',n.combat&&n.combat+' waiting for combat to end',(n.seen||n.stopped)&&((n.seen||0)+(n.stopped||0))+' stopped (seen)',n.dead&&n.dead+' down'].filter(Boolean).join(' · ');
  return`<div class="tm-l">\u{1F463} Patrols</div><div class="row" style="flex-wrap:wrap;gap:4px;align-items:center"><button class="sm${off?' on':''}" data-act="patpause">${off?'▶ Resume':'⏸ Pause all'}</button>${SPEEDS.map(([s,l])=>`<button class="sm${sec===s?' on':''}" data-act="patspd" data-m="${s}" title="One square every ${s} seconds">${l}</button>`).join('')}<span class="muted" style="font-size:12.5px">${bits}</span></div>
  <p class="muted" style="margin:0;font-size:12px">They keep out of rooms the players can see, and stop where they are when you reveal the room they’re in.</p>`;}
 const api={tick,seen,state,assign,isPatrol,secOf,free,tokHTML,mapHTML,SPEEDS,MAX_PTS};
 if(typeof window!=='undefined')window.RTM_PATROL=api;if(typeof module!=='undefined')module.exports=api;
})();
