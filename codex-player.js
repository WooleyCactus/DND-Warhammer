/* Rogue Trader Manifest: the player's Codex tab on the character sheet (between Vox and Notes).
 * A limited, discovered-only view. Players see only what they would see by clicking a token on the battle map:
 *  - Bestiary: enemy types the GM marked "Fought before" (knowledge.js, Supabase codex_known). Picture, name, faction,
 *    description, lore and the records the GM revealed. Never stats, attacks or rolls. Not fought = not listed.
 *  - People: NPCs the GM ticked "The party has met them" in gm.html. Public info only (codex_known.data.npcs:
 *    name, role, faction, look, "What the players know", backstory stages the GM ticked "Revealed" (player text only)).
 *    Never the secret, the stage GM notes or the roleplay sheet.
 *  - Arms & gear: every weapon this character has ever bonded and every item they have ever worn.
 *    Kept in character state.gearSeen (a snapshot per item, so it stays after the item is sold or lost).
 *    codexTrack(ch) adds new ones; index.html calls it from persist() and when the sheet is drawn.
 * Loaded by index.html after its main script; uses its globals (S, DB, derive, bondState, eqWorn, RARITY, WEAPONS...).
 * bestiary-data.js, bestiary.js and knowledge.js load on first use, so the sheet stays light.
 */
(function(){
 const CX={busy:false,at:0,imgs:false,failed:false};
 const fresh=()=>window.RTM_KNOW&&window.RTM_BESTIARY&&RTM_KNOW.loaded&&Date.now()-CX.at<20000;
 const redraw=()=>{if(S.view==='sheet'&&S.shTab==='codex'){const a=document.activeElement;if(a&&a.matches&&a.matches('input,select,textarea'))S.pending=true;else render();}};
 /* Load the Bestiary, the knowledge module and this party's codex (again after 20 s, so GM reveals show up) */
 function need(){if(!DB||!DB.client||CX.busy||fresh())return;CX.busy=true;
  (async()=>{try{
   if(!window.RTM_BESTIARY){await loadScript('bestiary-data.js');await loadScript('bestiary.js');}
   if(!window.RTM_KNOW)await loadScript('knowledge.js');
   RTM_KNOW.css();
   if(!CX.imgs){CX.imgs=true;RTM_BESTIARY.loadImages(DB.client,SUPA_URL).then(redraw);}
   await RTM_KNOW.load(DB.client,DB.code);CX.failed=!RTM_KNOW.loaded;
  }catch(e){CX.failed=true;}
  CX.at=Date.now();CX.busy=false;redraw();})();}

 /* ---------- "new in your Codex" marker ----------
  * While a sheet is open, the party codex is re-read every 20 s (knowledge.js only, no Bestiary), so a GM reveal makes the
  * Codex tab pulse within seconds. Nothing opens by itself; the marker clears once the player looks (RTM_KNOW.seenAdd). */
 let pollT=0,lastN=-1;
 function poll(){if(!DB||!DB.client||S.view!=='sheet'||document.visibilityState!=='visible')return;if(fresh()||CX.busy)return;
  CX.busy=true;(async()=>{try{if(!window.RTM_KNOW)await loadScript('knowledge.js');await RTM_KNOW.load(DB.client,DB.code);}catch(e){}
   CX.at=Date.now();CX.busy=false;const ch=typeof cur==='function'&&cur();const prev=lastN;const n=ch?cdxBadge(ch):0;
   if(S.shTab==='codex')redraw();else if(n!==prev&&S.view==='sheet'){const a=document.activeElement;if(a&&a.matches&&a.matches('input,select,textarea'))S.pending=true;else render();}})();}
 function startPoll(){if(pollT)return;pollT=setInterval(poll,20000);setTimeout(poll,600);document.addEventListener('visibilitychange',()=>setTimeout(poll,300));}
 const gearKeys=ch=>((ch.state||{}).gearSeen||[]).map(x=>'g:'+GK(x));
 // Unseen keys per Codex view for this character on this device. The first time, the character's own gear counts as seen.
 function unseenBy(ch){const code=DB&&DB.code;const out={people:[],beasts:[],gear:[]};if(!code||!ch||ch.example)return out;
  if(!window.RTM_KNOW)return out;
  if(!RTM_KNOW.seenGet(code,ch.id))RTM_KNOW.seenAdd(code,ch.id,gearKeys(ch));
  const S0=new Set(RTM_KNOW.seenGet(code,ch.id)||[]);
  if(RTM_KNOW.loaded){const K=RTM_KNOW.keys();out.people=K.people.filter(x=>!S0.has(x.key));
   out.beasts=K.beasts.filter(x=>!S0.has(x.key)&&(!window.RTM_BESTIARY||RTM_BESTIARY.byId[x.id]));}
  out.gear=gearKeys(ch).filter(k=>!S0.has(k)).map(k=>({id:k.slice(2),key:k}));return out;}
 // Count for the sheet's Codex tab button. Called by index.html on every sheet draw.
 function cdxBadge(ch,tab){if(!ch||ch.example||!DB)return 0;startPoll();
  const C=S.cdx=S.cdx||{view:'beasts',open:null};if(tab&&tab!=='codex'){C.entered=false;C.fresh=null;}
  const u=unseenBy(ch);const n=u.people.length+u.beasts.length+u.gear.length;lastN=n;return n;}

 /* ---------- arms & gear history ---------- */
 const GK=x=>x.k+':'+N(x.n);
 function wSnap(w){const k=wKeyOf(w)||'';const W=(k&&WEAPONS[k])||{};const b=(k&&W5E[k])||[];
  const o={k:'w',n:w.to,from:w.from||'',r:w.rarity||'common',desc:w.desc||W.desc||'',props:(w.props||[]).slice(),range:w.range||'',clip:w.clip||0,dice:W.dice||b[0]||'',dt:W.type||b[1]||'',kind:w.kind||'',base:k};
  if(qOf(w)!=='standard')o.q=qOf(w);return o;}
 function iSnap(it){const o={k:'i',n:it.name,cid:it.cid||'',r:it.rarity||'common',desc:it.desc||'',cat:it.cat||'',slot:slotType(wornSlot(it)||'')||''};
  if(Array.isArray(it.armour))o.armour=it.armour.slice();if(it.acb)o.acb=+it.acb;if(it.pa)o.pa=1;if(qOf(it)!=='standard')o.q=qOf(it);return o;}
 function inUse(ch){if(!ch||!ch.src)return [];const d=derive(ch);const bs=bondState(ch,d);const out=[];
  d.weapons.forEach((w,i)=>{if(bs.on[i]&&w.to)out.push(wSnap(w));});const worn=eqWorn(ch);worn.forEach(it=>{if(it.name)out.push(iSnap(it));});
  // armour that only exists in the imported sheet (src.armor, shown as a ghost on the paper doll) counts as worn
  if(d.armor&&d.armor.to&&!worn.some(it=>wornSlot(it)==='chest')){const c=typeof eqCat==='function'?eqCat(N(d.armor.to)):null;
   const o={k:'i',n:d.armor.to,cid:(c&&c.id)||'',r:(c&&c.rarity)||'common',desc:(c&&c.desc)||'',cat:'armour',slot:'chest'};if(c&&Array.isArray(c.armour))o.armour=c.armour.slice();out.push(o);}
  return out;}
 // Adds bonded weapons and worn items to state.gearSeen (and refreshes their snapshot). Returns true when something changed.
 function codexTrack(ch){if(!ch||ch.example||!ch.src)return false;let now;try{now=inUse(ch);}catch(e){return false;}
  const st=ch.state=ch.state||{};const L=Array.isArray(st.gearSeen)?st.gearSeen:(st.gearSeen=[]);let changed=false;const t=Date.now();
  now.forEach(x=>{const key=GK(x);const old=L.find(y=>GK(y)===key);
   if(!old){L.push(Object.assign(x,{t}));changed=true;return;}
   const before=JSON.stringify(old);['q','armour','acb','pa'].forEach(f=>{if(!(f in x))delete old[f];});Object.assign(old,x,{t:old.t});if(JSON.stringify(old)!==before)changed=true;});
  return changed;}

 /* ---------- cards ---------- */
 const RLAB={common:'Common',uncommon:'Uncommon',rare:'Rare',veryrare:'Relic',legendary:'Artefact'};
 const SLOTN={helm:'Helm',pauldrons:'Pauldrons',chest:'Chest',bracers:'Bracers',gloves:'Gloves',belt:'Belt',pants:'Greaves',boots:'Boots',ring:'Ring',curio:'Curio',shield:'Shield'};
 function statOf(x){
  if(x.k==='w'){return [x.dice&&`${esc(x.dice)} ${esc(String(x.dt||'').toLowerCase())}`.trim(),x.range?`${esc(x.range)} ft`:'melee',x.clip?`clip ${x.clip}`:''].filter(Boolean).join(' · ');}
  const out=[];if(x.slot&&SLOTN[x.slot])out.push(SLOTN[x.slot]);
  if(Array.isArray(x.armour)){const [a,cap]=x.armour;out.push(`AC ${a}${cap>=99?' + Dex':cap>0?` + Dex (max ${cap})`:''}`);}
  else if(x.acb)out.push(`+${x.acb} AC`);
  else{const m=String(x.desc||'').match(/(?:^|, |\. )\+(\d+) AC\b/);if(m)out.push(`+${m[1]} AC`);}
  if(x.pa)out.push('Power armour');return out.map(esc).join(' · ');}
 /* full weapon facts and every property's rules written out, the same as the GM Codex card */
 const WCLS={pistol:'Pistol',basic:'Basic (rifle)',special:'Special weapon',heavy:'Heavy weapon',melee:'Melee',twohanded:'Two-handed melee',thrown:'Thrown',exotic:'Exotic'};
 const dl=rows=>rows.length?`<dl class="cdx-wsp">${rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:'';
 function wSpecs(x){const P=x.props||[];const W=(x.base&&WEAPONS[x.base])||{};const rows=[];const r=String(x.range||'');
  if(x.dice)rows.push(['Damage',`${x.dice} ${String(x.dt||'').toLowerCase()}`.trim()+(P.includes('Versatile')?' (one size up two-handed)':'')]);
  if(!r){const m=P.includes('Reach')?'Melee, reach 10 ft':'Melee, reach 5 ft';rows.push(['Range',P.includes('Thrown')?m+'; thrown 20 ft (long 60 ft)':m]);}
  else{const [a,b]=r.split('/');rows.push(['Range',P.includes('Flame')||P.includes('Spray')?`${a}-ft cone (no attack roll)`:b?`${a} ft (long ${b} ft, disadvantage)`:`${a} ft`]);}
  if(x.clip)rows.push(['Clip',`${x.clip} shot${x.clip>1?'s':''}, reload is an action`]);
  const two=W.cls==='heavy'||P.includes('Two-handed');rows.push(['Type',`${WCLS[W.cls]||'Weapon'} · ${two?'two hands, 2 bond slots':'one hand, 1 bond slot'}`]);
  return dl(rows);}
 function useSpecs(u){if(!u)return '';const rows=[];
  if(u.a)rows.push(['Use',u.a]);if(u.r)rows.push(['Range',u.r]);if(u.area)rows.push(['Area',u.area]);if(u.atk)rows.push(['Attack',/melee/i.test(u.r||'')?'Melee attack roll':'Ranged attack roll']);
  if(u.dmg)rows.push(['Damage',`${u.dmg} ${u.dt||(/^\+/.test(u.dmg)?'damage':'')}`.trim()]);if(u.heal)rows.push(['Heals',u.heal+' HP']);if(u.temp)rows.push(['Temp HP',u.temp]);
  if(u.save)rows.push(['Save',`${u.save}${u.half?', half damage on a success':''}`]);if(u.dur)rows.push(['Lasts',u.dur]);if(u.eff)rows.push(['Effect',u.eff]);
  return dl(rows);}
 const propRules=P=>(P||[]).length?`<div class="cdx-prl">${P.map(p=>`<div><b>${esc(p)}.</b> ${PROP_TEXT[p]?esc(PROP_TEXT[p]):'<i>No rules text yet.</i>'}</div>`).join('')}</div>`:'';
 function gearCard(x,on,nw){const rc=(RARITY[x.r]||RARITY.common)[1];const W=x.base&&WEAPONS[x.base];
  const f=imgFile(x.n,W&&W.to,x.from);const ph=x.k==='w'?(x.kind==='ranged'?'⌐':'†'):(SLOTN[x.slot]&&EQ_ICON[x.slot])||'✦';
  const q=x.q&&QUAL[x.q]?QUAL[x.q][0]+' ':'';const st=statOf(x);
  return `<article class="cdx-g${nw?' cdx-new':''}" style="--rc:${rc}">
   <div class="cdx-gi">${nw?'<span class="cdx-nb">New</span>':''}${picOr(f,`<span class="ph">${ph}</span>`,'')}</div>
   <div class="cdx-gb"><div class="cdx-gh"><b>${esc(q+x.n)}</b><span class="rr" style="color:${rc}">${esc(RLAB[x.r]||x.r||'Common')}</span></div>
    ${x.k==='w'?wSpecs(x):`${st?`<div class="cdx-gs">${st}</div>`:''}${typeof useOf==='function'?useSpecs(useOf({name:x.n})):''}`}
    ${propRules(x.props)}
    ${x.desc?`<div class="cdx-ds">${esc(x.desc)}</div>`:''}
    <div class="cdx-when${on?' on':''}">${on?(x.k==='w'?'Bonded now':'Worn now'):(x.k==='w'?'Bonded before':'Worn before')}</div></div></article>`;}

 /* ---------- lists ---------- */
 function foes(){if(!window.RTM_KNOW||!window.RTM_BESTIARY)return [];const T=RTM_KNOW.data.types||{};
  return Object.keys(T).filter(id=>T[id]&&T[id].fought&&RTM_BESTIARY.byId[id]).map(id=>({id,b:RTM_BESTIARY.byId[id],k:T[id]})).sort((a,b)=>a.b.name.localeCompare(b.b.name));}
 function people(){if(!window.RTM_KNOW)return [];const P=RTM_KNOW.data.npcs||{};
  return Object.keys(P).filter(id=>P[id]&&P[id].n).map(id=>Object.assign({id},P[id])).sort((a,b)=>a.n.localeCompare(b.n));}
 // People met, grouped by place (GM sets it per NPC). The place where they met someone most recently comes first; the crew goes last.
 function groups(P){const G={};P.forEach(p=>{const k=p.pl||'Elsewhere';(G[k]=G[k]||[]).push(p);});
  const last=L=>Math.max(0,...L.map(p=>+p.at||0));
  return Object.entries(G).sort((a,b)=>((a[0]==='Your crew')-(b[0]==='Your crew'))||(last(b[1])-last(a[1]))||a[0].localeCompare(b[0]));}
 const QS={open:'Offered',active:'Active',done:'Completed',failed:'Failed'};
 function quests(Q){if(!Q||!Q.length)return '';const rk=s=>({active:0,open:1})[s||'active']??2;const L=Q.slice().sort((a,b)=>rk(a.s)-rk(b.s));
  return `<h3 class="kw-h">Tasks they set you</h3><div class="cdx-qq">${L.map(q=>{const st=QS[q.s]?q.s:'active';
   return `<div class="cdx-q q-${st}"><div class="cdx-qh"><b>${esc(q.t)}</b><span class="cdx-qs">${QS[st]}</span></div>
    ${q.o?`<div class="cdx-qo"><span>Objective</span>${esc(q.o)}</div>`:''}${q.r?`<div class="cdx-qo"><span>Reward</span>${esc(q.r)}</div>`:''}</div>`;}).join('')}</div>`;}
 const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
 function face(id,n){return (window.RTM_PORTRAITS&&RTM_PORTRAITS.url({id,name:n}))||null;}
 function tile(act,id,name,sub,pic,ph,sel,nw){return `<button class="cdx-t${sel?' sel':''}${nw?' cdx-new':''}" data-act="${act}" data-id="${esc(id)}"><span class="cdx-tp">${nw?'<span class="cdx-nb">New</span>':''}${pic?`<img src="${esc(pic)}" alt="" loading="lazy">`:`<span class="ph">${esc(ph)}</span>`}</span><span class="cdx-tn"><b>${esc(name)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span></button>`;}

 function tabCodex(ch){css();need();const C=S.cdx=S.cdx||{view:'beasts',open:null};
  const ready=window.RTM_KNOW&&window.RTM_BESTIARY&&RTM_KNOW.loaded;
  const F=ready?foes():[],P=ready?people():[];
  // New things: on arriving at the tab, open the view that has them; mark what this view shows as seen, but keep the
  // "New" marks on screen until the player leaves the Codex tab.
  const U=ready?unseenBy(ch):{people:[],beasts:[],gear:[]};
  if(ready&&!C.entered){C.entered=true;C.fresh={};const pick=['people','beasts','gear'].find(v=>U[v].length);if(pick&&!C.open)C.view=pick;}
  C.fresh=C.fresh||{};if(ready&&U[C.view].length){U[C.view].forEach(x=>C.fresh[x.key]=1);if(DB&&!ch.example)RTM_KNOW.seenAdd(DB.code,ch.id,U[C.view].map(x=>x.key));U[C.view]=[];}
  const K=ready?RTM_KNOW.keys():{people:[],beasts:[]};const keyOf={};K.people.forEach(x=>keyOf['n'+x.id]=x.key);K.beasts.forEach(x=>keyOf['b'+x.id]=x.key);
  const isNew=(t,id)=>!!C.fresh[t==='g'?'g:'+id:keyOf[t+id]];
  const seen=((ch.state||{}).gearSeen||[]);const using=new Set(inUse(ch).map(GK));
  const tabs=[['beasts','Bestiary',F.length],['people','People met',P.length],['gear','Arms & gear',seen.length]];
  const head=`<div class="cdx-v" role="tablist">${tabs.map(([k,l,n])=>`<button class="${C.view===k?'on':''}${U[k]&&U[k].length?' cdx-nv':''}" data-act="cdxview" data-v="${k}" role="tab" aria-selected="${C.view===k}"${U[k]&&U[k].length?` title="${U[k].length} new"`:''}>${l}${ready||k==='gear'?` <small>${n}</small>`:''}</button>`).join('')}</div>`;
  const wait=!DB?`<p class="muted">Join the party to read its Codex.</p>`:CX.failed&&!ready?`<p class="muted">Couldn’t reach the Codex. It will try again in a moment.</p>`:`<p class="muted">Opening the Codex…</p>`;
  let body='';
  if(C.view==='gear'){
   const L=seen.slice().sort((a,b)=>(using.has(GK(b))-using.has(GK(a)))||(a.k===b.k?0:a.k==='w'?-1:1)||String(a.n).localeCompare(String(b.n)));
   body=L.length?`<div class="cdx-gg">${L.map(x=>gearCard(x,using.has(GK(x)),isNew('g',GK(x)))).join('')}</div>`:`<p class="cdx-e">Nothing yet. Weapons you bond and gear you wear are recorded here, and stay here after you lose them.</p>`;}
  else if(!ready)body=wait;
  else if(C.view==='people')body=P.length?groups(P).map(([pl,L])=>`<h3 class="cdx-pl">${esc(pl)}<small>${L.length}</small></h3><div class="cdx-tt">${L.map(p=>tile('cdxopen',p.id,p.n,[p.role,p.fac].filter(Boolean).join(' · '),face(p.id,p.n),initials(p.n),C.open&&C.open.t==='n'&&C.open.id===p.id,isNew('n',p.id)).replace('data-act="cdxopen"','data-act="cdxopen" data-t="n"')).join('')}</div>`).join(''):`<p class="cdx-e">No one recorded yet. People you meet are added here by the GM.</p>`;
  else body=F.length?`<div class="cdx-tt">${F.map(f=>{const fac=RTM_BESTIARY.faction(f.b.faction);return tile('cdxopen',f.id,f.b.name,fac?fac.name:'',RTM_BESTIARY.img(f.id),RTM_BESTIARY.glyph(f.b.faction),C.open&&C.open.t==='b'&&C.open.id===f.id,isNew('b',f.id)).replace('data-act="cdxopen"','data-act="cdxopen" data-t="b"');}).join('')}</div>`:`<p class="cdx-e">No foes recorded yet. Enemies appear here once you have fought them.</p>`;
  const blurb={beasts:'Foes you have fought, and what you have learned about them.',people:'People you have met, and what you know of them.',gear:'Every weapon you have bonded and every piece you have worn.'}[C.view];
  return `<section class="sec cdx"><h2 class="sec-h">Codex<small>${esc(blurb)}</small></h2>${head}${body}</section>`;}

 /* right-hand panel, the same as the battle map's enemy panel */
 function cdxDrawer(ch){const C=S.cdx;const o=C&&C.open;if(!o||!window.RTM_KNOW)return '';let h='';
  if(o.t==='b'){const b=window.RTM_BESTIARY&&RTM_BESTIARY.byId[o.id];const k=RTM_KNOW.of(o.id);if(!b||!k||!k.fought)return '';
   h=RTM_KNOW.playerHTML({typeId:o.id,name:b.name}).replace('data-kwx','data-act="cdxclose" data-kwx');}
  else{const p=(RTM_KNOW.data.npcs||{})[o.id];if(!p)return '';const u=face(o.id,p.n);
   h=`<div class="kw-box" role="dialog" aria-label="${esc(p.n)}"><button class="kw-x" data-act="cdxclose" aria-label="Close" title="Close">✕</button>
    <div class="kw-pic">${u?`<img src="${esc(u)}" alt="${esc(p.n)}" decoding="async">`:`<span class="ph cdx-ini">${esc(initials(p.n))}</span>`}</div>
    <div class="kw-txt"><h2 class="kw-nm">${esc(p.n)}</h2><div class="kw-sub">${[p.role,p.fac].filter(Boolean).map(esc).join(' · ')||'&nbsp;'}</div>
     ${p.look?`<p class="kw-desc">${esc(p.look)}</p>`:''}
     <h3 class="kw-h">What you know</h3>${p.know?`<p class="kw-lore" style="white-space:pre-line">${esc(p.know)}</p>`:`<p class="kw-none">Little more than a name and a face.</p>`}
     ${p.st&&p.st.length?`<h3 class="kw-h">Their story so far</h3>${p.st.map(z=>`<div class="cdx-st">${z.t?`<b>${esc(z.t)}</b>`:''}<p class="kw-lore" style="white-space:pre-line">${esc(z.x)}</p></div>`).join('')}`:''}
     ${quests(p.q)}
     <div class="kw-foot">The GM adds what you learn.</div></div></div>`;}
  return `<div class="spd-scrim" data-act="cdxclose"></div><aside class="spd cdx-side kw-side" role="dialog">${h}</aside>`;}

 function cdxClick(a,b){const C=S.cdx=S.cdx||{view:'beasts',open:null};
  if(a==='cdxview'){C.view=b.dataset.v;C.open=null;render();return true;}
  if(a==='cdxopen'){const o={t:b.dataset.t,id:b.dataset.id};C.open=C.open&&C.open.t===o.t&&C.open.id===o.id?null:o;render();return true;}
  if(a==='cdxclose'){C.open=null;render();return true;}
  return false;}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.cdx&&S.cdx.open&&S.view==='sheet'&&S.shTab==='codex'){S.cdx.open=null;render();}});

 const CSS=`
 .cdx-v{display:flex;gap:0;margin:0 0 12px;border:1px solid var(--line);width:max-content;max-width:100%}
 .cdx-v button{font:600 13px var(--f-caps,Cinzel,serif);letter-spacing:.1em;text-transform:uppercase;padding:7px 14px;background:var(--sunk,#120f0c);color:var(--ink-dim,#A0957D);border:0;border-right:1px solid var(--line);cursor:pointer}
 .cdx-v button:last-child{border-right:0}.cdx-v button small{font:600 11px 'Alegreya Sans',sans-serif;opacity:.7;letter-spacing:0;margin-left:4px}
 .cdx-v button.on{background:linear-gradient(180deg,#3a1012,#22100e);color:#EBCB7A;box-shadow:inset 0 -2px 0 #C8A24A}
 .cdx-v button:hover:not(.on){color:#E8DEC6}
 .cdx-e{color:#8a8070;font-style:italic;margin:6px 0 10px}
 .cdx-tt{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
 .cdx-t{display:flex;flex-direction:column;padding:0;text-align:left;cursor:pointer;background:#0b0a08;border:1px solid var(--line,#3B3229);box-shadow:0 2px 0 #000;color:#E8DEC6;font:inherit;transition:border-color .15s}
 .cdx-t:hover{border-color:#7A5C1E}.cdx-t.sel{border-color:#C8A24A;box-shadow:0 0 0 1px #C8A24A,0 2px 0 #000}
 .cdx-tp{position:relative;display:grid;place-items:center;aspect-ratio:1/1;overflow:hidden;background:radial-gradient(circle at 50% 42%,rgba(120,26,22,.35),transparent 68%),#0b0a08;border-bottom:1px solid var(--line,#3B3229)}
 .cdx-tp img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 .cdx-tp .ph{font:700 40px var(--f-caps,Cinzel,serif);color:#6f6656;opacity:.7}
 .cdx-tp::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 30px rgba(0,0,0,.8);pointer-events:none}
 .cdx-tn{display:flex;flex-direction:column;gap:1px;padding:7px 9px 9px}.cdx-tn b{font:700 14px/1.2 var(--f-caps,Cinzel,serif);color:#EBCB7A;letter-spacing:.02em;word-break:normal;overflow-wrap:normal}
 .cdx-tn small{font-size:12px;color:#A0957D;line-height:1.25}
 .cdx-gg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}
 .cdx-g{display:grid;grid-template-columns:92px minmax(0,1fr);border:1px solid var(--line,#3B3229);border-left:3px solid var(--rc);background:var(--rivets),var(--plate-bg,#1a1612);box-shadow:0 2px 0 #000;min-width:0}
 .cdx-gi{position:relative;display:grid;place-items:center;border-right:1px solid var(--line,#3B3229);background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--rc) 22%,transparent),transparent 70%),var(--sunk,#0b0a08);min-height:92px}
 .cdx-gi img{width:84px;height:84px;object-fit:contain}.cdx-gi .ph{font-size:34px;color:var(--rc);opacity:.7}
 .cdx-gb{padding:8px 11px 9px;display:flex;flex-direction:column;gap:3px;min-width:0}
 .cdx-gh{display:flex;gap:8px;align-items:baseline}.cdx-gh b{flex:1;font-size:15px;color:#E8DEC6}.cdx-gh .rr{font:600 11px var(--f-caps,Cinzel,serif);letter-spacing:.1em;text-transform:uppercase}
 .cdx-st{font:700 13px var(--f-mono,monospace);color:#EBCB7A}
 .cdx-gs{font:700 13px var(--f-mono,monospace);color:#EBCB7A}
 .cdx-wsp{display:grid;grid-template-columns:auto 1fr;gap:1px 9px;margin:2px 0;font-size:13px}
 .cdx-wsp dt{color:#8a8070;font:600 11px var(--f-caps,Cinzel,serif);letter-spacing:.06em;text-transform:uppercase;padding-top:2px}
 .cdx-wsp dd{margin:0;color:#E8DEC6}
 .cdx-prl{display:flex;flex-direction:column;gap:3px;font-size:13px;color:#cfc4aa;line-height:1.35;border-left:2px solid #5a4a33;padding-left:8px;margin:2px 0}
 .cdx-prl b{color:#EBCB7A}
 .cdx-pp{display:flex;flex-wrap:wrap;gap:4px}.cdx-pp span{font-size:11.5px;padding:0 6px;border:1px solid var(--line,#3B3229);color:#A0957D;cursor:help}
 .cdx-ds{font-size:13.5px;color:#cfc4aa;line-height:1.4}
 .cdx-when{margin-top:2px;font:600 10.5px var(--f-caps,Cinzel,serif);letter-spacing:.12em;text-transform:uppercase;color:#6f6656}.cdx-when.on{color:#9BD08A}
 .spd.cdx-side{padding:0;border-top:2px solid var(--blood,#5E0F12)}
 .cdx-pl{display:flex;align-items:baseline;gap:8px;margin:14px 0 8px;padding-bottom:4px;border-bottom:1px solid var(--line,#3B3229);font:700 14px var(--f-caps,Cinzel,serif);letter-spacing:.14em;text-transform:uppercase;color:#C8A24A}
 .cdx-pl:first-of-type{margin-top:2px}.cdx-pl small{font:600 11px 'Alegreya Sans',sans-serif;color:#8a8070;letter-spacing:0}
 .cdx-qq{display:flex;flex-direction:column;gap:8px}
 .cdx-st{border-left:2px solid #5a4a33;padding:2px 0 2px 10px;margin:0 0 10px}.cdx-st b{display:block;font:600 13px var(--f-caps,Cinzel,serif);letter-spacing:.06em;color:#EBCB7A;margin-bottom:2px}.cdx-st .kw-lore{margin:0}
 .cdx-q{border:1px solid #3B3229;border-left:3px solid #C8A24A;background:linear-gradient(180deg,#1d1813,#14110d);padding:9px 11px 10px;box-shadow:0 2px 0 #000}
 .cdx-q.q-open{border-left-color:#7A5C1E}.cdx-q.q-done{border-left-color:#5d7a4a;opacity:.75}.cdx-q.q-failed{border-left-color:#7a1a1d;opacity:.7}
 .cdx-qh{display:flex;align-items:baseline;gap:10px}.cdx-qh b{flex:1;font:700 15px/1.25 var(--f-caps,Cinzel,serif);color:#EBCB7A;letter-spacing:.02em}
 .cdx-q.q-done .cdx-qh b,.cdx-q.q-failed .cdx-qh b{color:#A0957D;text-decoration:line-through;text-decoration-color:rgba(160,149,125,.5)}
 .cdx-qs{font:600 10.5px var(--f-caps,Cinzel,serif);letter-spacing:.14em;text-transform:uppercase;color:#C8A24A;border:1px solid #7A5C1E;padding:1px 6px 0}
 .cdx-q.q-done .cdx-qs{color:#9BB88A;border-color:#3c5a2c}.cdx-q.q-failed .cdx-qs{color:#d98a8c;border-color:#5E0F12}
 .cdx-qo{margin-top:5px;font-size:14px;line-height:1.4;color:#cfc4aa}.cdx-qo span{display:block;font:600 10.5px var(--f-caps,Cinzel,serif);letter-spacing:.14em;text-transform:uppercase;color:#8a8070;margin-bottom:1px}
 .cdx-ini{font:700 90px var(--f-caps,Cinzel,serif)!important;opacity:.3!important}
 /* new since you last looked: a slow tarnished-gold breath on the card and a small "New" seal */
 .cdx-t.cdx-new,.cdx-g.cdx-new{animation:cdxBreath 2.8s ease-in-out infinite}
 @keyframes cdxBreath{0%,100%{box-shadow:0 0 0 1px rgba(200,162,74,.25),0 2px 0 #000}50%{box-shadow:0 0 0 1px rgba(200,162,74,.7),0 0 14px rgba(200,162,74,.22),0 2px 0 #000}}
 .cdx-nb{position:absolute;z-index:2;left:6px;top:6px;font:700 10px var(--f-caps,Cinzel,serif);letter-spacing:.16em;text-transform:uppercase;color:#E6C878;background:linear-gradient(180deg,#4a1416,#2a0c0d);border:1px solid #7A5C1E;padding:2px 7px 1px;box-shadow:0 1px 0 #000}
 .cdx-v button.cdx-nv:not(.on){color:#D9BE78}
 .cdx-v button.cdx-nv::after{content:'';display:inline-block;width:6px;height:6px;margin-left:7px;vertical-align:2px;transform:rotate(45deg);background:#B8923F;box-shadow:0 0 6px rgba(200,162,74,.6);animation:cdxDot 2.2s ease-in-out infinite}
 @keyframes cdxDot{0%,100%{opacity:.45}50%{opacity:1}}
 @media (prefers-reduced-motion:reduce){.cdx-t.cdx-new,.cdx-g.cdx-new,.cdx-v button.cdx-nv::after{animation:none}}`;
 function css(){if(document.getElementById('cdx-css'))return;const s=document.createElement('style');s.id='cdx-css';s.textContent=CSS;document.head.appendChild(s);}

 window.tabCodex=tabCodex;window.cdxDrawer=cdxDrawer;window.cdxClick=cdxClick;window.codexTrack=codexTrack;window.cdxBadge=cdxBadge;
})();
