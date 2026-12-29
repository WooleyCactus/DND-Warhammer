/* Rogue Trader Manifest: enemy names, planned enemies and scripted waves (shared by map.html and gm.html).
 * Needs bestiary.js (RTM_BESTIARY), mapgen.js (nearestWalk, hashStr), footfall-maps.js and map-foes.js (FF_FOES, FF_WAVES).
 *
 *   RTM_ENC.names(b, n, taken)        n unique names for Bestiary entry b, never one already in `taken` (names on the map)
 *   RTM_ENC.build(meta, tokens, groups, extra)   new Bestiary tokens for groups [{id, n, at|xy, hide, wave}], placed on free squares
 *   RTM_ENC.keyOf(meta)               the Footfall map key of the loaded map ('lpromenade'...), or null
 *   RTM_ENC.waves(meta)               that map's scripted waves (FF_WAVES[key]) or []
 *   RTM_ENC.summary(groups)           "4 Gilded Revellers, 1 Third-Eye Prodigy"
 *   RTM_ENC.autoTier(meta, levels)    {r, tier}: how strong the party present is vs the party the map was built for (FF_SCALE)
 *   RTM_ENC.tierOf(meta)              the scaling step saved on the map (meta.scale.tier): -1 Tougher, 0 As written, 1 Reduced,
 *                                     2 Light, 3 Minimal. build() and launch() use it when no tier is passed, so map.html scales too.
 *   RTM_ENC.rescale(meta, tokens, tier)  {put, del, add}: re-fit what is already on the map to a new step (bosses' HP, legendary
 *                                     actions, DCs; hidden, not-yet-launched planned enemies added or removed)
 *   RTM_ENC.scaleNotes(meta, tier)    short lines for the GM: "Patriarch Castor Vey: 115 HP, 2 legendary actions"
 *   RTM_ENC.slim(sheet)               a token's copy of the stat card without the long rules text (tokens are capped at 4 KB in
 *                                     the database; the text is read back from the Bestiary by name)
 * Names are made here, instantly, with no network call. The optional "Claude names them" step can still replace them later.
 */
(function(){
 const pick=(R,a)=>a[Math.floor(R()*a.length)];
 const L={
  ork:{a:['Grak','Snag','Rukk','Dakka','Zog','Skab','Gob','Morg','Narg','Krump','Urk','Gutz','Bad','Mog','Rotgob','Wazz','Snot','Drog','Zagga','Krag','Burna','Grub','Nazdreg','Skulk','Uzgob'],
   b:['teef','skull','basha','rippa','snik','krumpa','fang','gob','chompa','smasha','boota','stompa','gitz','krusha','spikka'],
   e:['the Loud','Big-Gob','Skarface','One-Eye','Tin-Jaw','Da Biter','Toofgrin','Iron-Gut','Gitstompa','the Sneaky']},
  grot:{a:['Snikkit','Gitz','Weedle','Nibbz','Skrit','Pokka','Zip','Grizzle','Snotbag','Ratgob','Tikk','Pib','Nobbit','Squeek','Grabbit','Skweel'],b:[],e:['Sneaky','Quick-Fingers','Lil','Runty','Squinty']},
  human:{f:['Aurelia','Castus','Vexa','Ottilie','Brannoc','Severin','Lucan','Ines','Corvin','Marius','Tibalt','Odessa','Quill','Hester','Ambrose','Livia','Darrow','Junia','Petra','Silas','Mordecai','Tamsin','Halvard','Isolde','Garran','Seraphine','Ulric','Wren','Desmond','Calla','Orrin','Bastien','Mireille','Thaddeus','Ysolde','Kasimir'],
   l:['Vane','Morrow','Hask','Delacroix','Thorne','Calder','Revel','Ashby','Quell','Marlowe','Sterne','Halloway','Graves','Kessick','Varro','Lisle','Brandt','Orsk','Dunmore','Pell','Ruskin','Vashti','Corwen','Hargrove','Strake','Veil','Ostrander','Rook']},
  gala:{m:['Lord','Baron','Count','Sir','Master'],w:['Lady','Baroness','Countess','Dame','Madame'],
   mf:['Ambrose','Lucan','Bastien','Thaddeus','Percival','Augustin','Florian','Leopold','Casimir','Montague','Rupert','Fitzroy','Barnaby','Cornelius'],
   wf:['Ottilie','Seraphine','Isolde','Mireille','Ysolde','Genevieve','Cordelia','Valeska','Odette','Henrietta','Arabella','Celestine','Philippa','Rosalind'],
   l:['Delacroix','Vashti','Ostrander','Hargrove','Lisle','Montclair','Vandermeer','Asquith','Beaumont','Carrow','Fairweather','Grisholm','Lockhart','Pemberton','Ravensworth','Sinclair','Thistlewood','Whitcombe']},
  child:{f:['Pip','Dot','Wren','Tilly','Bea','Mimi','Lottie','Nell','Clem','Posy','Ada','Juno','Kit','Mouse','Penny','Rosie']},
  warden:{f:['Moss','Kessel','Brine','Hollis','Rivet','Ballast','Keel','Tarrow','Bulkhead','Anchor','Gage','Hawser'],l:['the Diver','of Deck Six','the Patcher','Seven','Nine','the Deep']},
  servitor:{a:['Unit','Servitor','Drone','Cog','Hand'],b:['Kappa','Theta','Sigma','Iota','Omicron','Rho','Delta','Epsilon','Lambda','Tau']},
  daemon:{a:['Vhoss','Skarr','Ulgath','Ixxa','Malthor','Zherek','Nyl','Ghast','Orrodax','Sythe','Kharn','Vel','Azgoth','Mhurr'],b:['the Unmade','of the Breach','Many-Mouths','the Hungering','the Whisper','Bleeding Eye','Thrice-Born','the Ash']},
  mutant:{f:['Scab','Two-Teeth','Gristle','Muck','Patch','Stitches','Grub','Lumpy','Sump','Rot','Knuckles','Slag','Tallow','Weep','Crook','Mangle']},
  xenos:{a:['Ka','Vho','Sar','Ith','Zel','Mor','Ul','Tyr','Ae','Nyx','Rha','Kel','Ossa','Vyr'],b:['ruun','thiel','kesh','arra','vos','ilith','dran','eth','oruk','sael','mak','iss']}
 };
 const KIND={ork:'ork',choir:'human',footfall:'human',chaos:'human',imperium:'human',civilian:'human',mutant:'mutant',daemon:'daemon',mechanicus:'servitor',
  eldar:'xenos',drukhari:'xenos',rakgol:'xenos',yuvath:'xenos',stryxis:'xenos',kroot:'xenos',necron:'servitor',tyranid:'xenos',beast:'beast',void:'beast'};
 const UNIQUE=new Set(['choir-dask','choir-morrow','ff-hesk-damarr','ff-rustcrow-bosun','ff-crowmother-nix','ff-ironjaw','ff-snazz-paulz','ff-rokky-balgrot','ff-ivan-drakka','lament-castor','peril-better-you','peril-warp-clerk','peril-party-clown','ffn-brother-hollis']);
 const isUnique=b=>!!b&&(UNIQUE.has(b.id)||b.group==='Named NPCs');
 function kindOf(b){if(!b)return'human';const id=b.id||'',ty=(b.type||'').toLowerCase();
  if(id==='lament-reveller'||id==='lament-prodigy')return'gala';if(id==='lament-cherub')return'child';if(id==='lament-warden')return'warden';
  if(b.faction==='choir'&&/fiend/.test(ty))return'daemon';if(/gretchin|snotling|grot/.test(id))return'grot';if(/servitor|skull|construct/.test(id+' '+ty))return'servitor';
  if(/squig/.test(id))return'beast';return KIND[b.faction]||'human';}
 const SKIP=new Set(['lord','lady','baron','baroness','count','countess','sir','dame','madame','master','the','unit','servitor','drone','cog','hand']);
 const firstWord=n=>{const w=String(n||'').toLowerCase().replace(/[",]/g,'').split(/\s+/).filter(x=>x&&!SKIP.has(x));return w[0]||'';};
 function one(R,k,b){const T=L[k];
  switch(k){
   case'ork':return R()<.45?pick(R,T.a)+pick(R,T.b):pick(R,T.a)+' '+pick(R,T.e);
   case'grot':return R()<.5?pick(R,T.e)+' '+pick(R,T.a):pick(R,T.a);
   case'gala':return R()<.5?pick(R,T.m)+' '+pick(R,T.mf)+' '+pick(R,T.l):pick(R,T.w)+' '+pick(R,T.wf)+' '+pick(R,T.l);
   case'child':return pick(R,T.f);
   case'warden':return'Warden '+pick(R,T.f)+(R()<.4?' '+pick(R,T.l):'');
   case'servitor':return pick(R,T.a)+' '+pick(R,T.b)+'-'+(10+Math.floor(R()*89));
   case'daemon':return pick(R,T.a)+' '+pick(R,T.b);
   case'mutant':return pick(R,T.f);
   case'xenos':return pick(R,T.a)+pick(R,T.b);
   case'beast':{const base=String(b&&b.name||'Beast').replace(/\s*\(.*\)$/,'');const tags=['Scarred','Old','One-Eye','Big','Hungry','Grey','Torn-Ear','Limping','Patchy','Red'];return pick(R,tags)+' '+base;}
   default:{const H=L.human;return pick(R,H.f)+' '+pick(R,H.l);}}}
 function names(b,n,taken){const out=[];const used=new Set((taken||[]).map(x=>String(x).toLowerCase()));const usedFirst=new Set((taken||[]).map(firstWord).filter(Boolean));
  const R=(()=>{let a=(Date.now()^Math.floor(Math.random()*1e9))>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();
  if(isUnique(b)){for(let i=0;i<n;i++){let nm=b.name;let k=2;while(used.has(nm.toLowerCase()))nm=`${b.name} (${k++})`;used.add(nm.toLowerCase());out.push(nm);}return out;}
  const k=kindOf(b);
  for(let i=0;i<n;i++){let nm='',tries=0;
   do{nm=one(R,k,b);tries++;}while(tries<60&&(used.has(nm.toLowerCase())||(k!=='beast'&&usedFirst.has(firstWord(nm)))));
   if(used.has(nm.toLowerCase())){let j=2;const base=nm;while(used.has(nm.toLowerCase()))nm=`${base} ${j++}`;}
   used.add(nm.toLowerCase());usedFirst.add(firstWord(nm));out.push(nm);}
  return out;}
 // Token badge: initials of the name, skipping titles ("Lady Ottilie Vane" -> OV, "Rukkteef" -> RU).
 function label(nm){const w=String(nm||'').replace(/["(),]/g,'').split(/[\s-]+/).filter(x=>x&&!SKIP.has(x.toLowerCase()));
  return w.length>1?(w[0][0]+w[1][0]).toUpperCase():(w[0]||'?').slice(0,2).toUpperCase();}

 const slim=sh=>sh?{init:sh.init||0,abilities:(sh.abilities||[]).map(a=>{const o={};for(const k in a)if(k!=='text')o[k]=a[k];return o;})}:null;
 const NPC_COL=['#B3262A','#7E2B2B','#5E7A2E','#6B4A9E','#555048','#2E5E7A'];
 const occ=(T,x,y,s)=>T.some(t=>{const ts=t.size||1;return x<t.x+ts&&x+s>t.x&&y<t.y+ts&&y+s>t.y;});
 function anchor(meta,g,i){if(g.xy&&g.xy.length){const p=g.xy[Math.min(i,g.xy.length-1)];return{x:p[0],y:p[1]};}
  if(g.at&&g.at!=='@foe'&&g.at!=='@start'){const r=(meta.rooms||[]).find(r=>r.name===g.at);if(r)return{x:Math.floor((r.x0+r.x1)/2),y:Math.floor((r.y0+r.y1)/2)};}
  return g.at==='@start'?meta.start:meta.foe;}
 /* Scaling to whoever is actually there. The party's strength is the 2024 DMG "High" XP budget summed over the characters
    present; the map's design party is FF_SCALE.design[key] (or .default). The ratio picks a step; the GM can nudge it.
    Per-group counts: g.sc = [tougher, as written, reduced, light, minimal]; otherwise groups of 2+ scale by GEN.n.
    Bosses: FF_SCALE.foes[id] = 5 steps of {hp, leg, lres, abil:{name start:{dc, dmg, drop}}}; other legendary foes scale HP by GEN.hp.
    Waves: w.maxSc = 5 steps of how many times it can launch (0 = skipped at that step). */
 const XPH=[0,100,200,400,500,1100,1400,1700,2100,2600,3100,4100,4700,5400,6200,7800,9800,11700,14200,17200,22000];
 const budget=lv=>(lv||[]).reduce((a,l)=>a+(XPH[Math.max(1,Math.min(20,Math.round(+l)||1))]||0),0);
 const TIERS={'-1':'Tougher','0':'As written','1':'Reduced','2':'Light','3':'Minimal'};
 const GEN={n:[1.25,1,.75,.55,.4],hp:[1.15,1,.85,.7,.52]};
 const step=(a,tier)=>a[Math.max(0,Math.min(a.length-1,(tier|0)+1))];
 const clampT=t=>Math.max(-1,Math.min(3,Math.round(+t)||0));
 function designOf(meta){const k=keyOf(meta);const d=(window.FF_SCALE&&FF_SCALE.design)||{};return(k&&d[k])||d.default||[6,6];}
 function autoTier(meta,levels){const r=budget(levels)/Math.max(1,budget(designOf(meta)));return{r,tier:r>=1.4?-1:r>=.85?0:r>=.65?1:r>=.45?2:3};}
 function tierOf(meta){const s=meta&&meta.scale;return s&&s.tier!=null?clampT(s.tier):0;}
 function countFor(g,tier){const n=g.n||1;if(g.exact)return n;if(g.sc)return step(g.sc,tier);if(n<2||!tier)return n;return Math.max(1,Math.round(n*step(GEN.n,tier)));}
 function foeRule(b,tier){const F=window.FF_SCALE&&FF_SCALE.foes&&FF_SCALE.foes[b.id];if(F)return step(F,tier)||null;
  if(b.legendary&&tier)return{hpMul:step(GEN.hp,tier)};return null;}
 const bareN=n=>String(n).replace(/^(Bonus|Reaction|Legendary|Lair \(init 20\)): /,'');
 const abRule=(r,n)=>{if(!r||!r.abil)return null;const k=Object.keys(r.abil).find(k=>bareN(n).startsWith(k));return k?r.abil[k]:null;};
 const avgOf=d=>{let t=0;String(d).replace(/(\d*)d(\d+)/g,(m,n,s)=>{t+=(+(n||1))*((+s)+1)/2;return'';});const k=String(d).match(/[+-]\s*\d+(?!\s*d)/g);(k||[]).forEach(x=>t+=+x.replace(/\s/g,''));return Math.floor(t);};
 // HP and stat card for Bestiary entry b at step tier (a fresh copy; counters start unused).
 function scaled(b,tier){const r=foeRule(b,tier);let mx=b.hp;if(r){if(r.hp)mx=r.hp;else if(r.hpMul)mx=Math.max(1,Math.round(b.hp*r.hpMul));}
  let sheet=b.sheet?slim(b.sheet):null;
  if(r&&sheet&&(r.leg!=null||r.lres!=null||r.abil)){sheet.abilities=sheet.abilities.filter(a=>{const x=abRule(r,a.n);return!(x&&x.drop);}).map(a=>{const keys=[];
    if(a.n==='Legendary actions'&&r.leg!=null){a.uses=r.leg;keys.push('uses');}
    if(a.n==='Legendary Resistance'&&r.lres!=null){a.uses=r.lres;keys.push('uses');}
    const x=abRule(r,a.n);if(x){const full=b.sheet.abilities.find(z=>z.n===a.n)||{};let tx=full.text||'';
     if(x.dc!=null){a.dc=x.dc;keys.push('dc');tx=tx.replace(/DC \d+/,'DC '+x.dc);}
     if(x.dmg){a.dmg=x.dmg;keys.push('dmg');tx=tx.replace(/\d+ \(\d*d\d+(?:\s*[+-]\s*\d+)?\)/,`${avgOf(x.dmg)} (${x.dmg})`);}
     if(tx){a.text=tx;keys.push('text');}}
    if(keys.length)a.sc=keys;return a;});}
  return{maxHp:mx,sheet,rule:r};}
 // New tokens for groups (does not save them). tokens = what's on the map now (object or array). tier: scaling step
 // (defaults to the map's saved one); a group with exact:true keeps its count (the GM typed it).
 function build(meta,tokens,groups,extra,tier){const T=Object.values(tokens||{}).slice();const out=[];let boss=null;if(tier==null)tier=tierOf(meta);
  (groups||[]).forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b)return;const s=b.size||1;const n=countFor(g,tier);if(n<1)return;
   const nm=names(b,n,T.map(t=>t.name));const col=NPC_COL[hashStr(b.name)%NPC_COL.length];const sc=scaled(b,tier);const made=[];
   for(let i=0;i<n;i++){const a=anchor(meta,g,i);const p=nearestWalk(meta,a.x,a.y,s,(x,y,ss)=>occ(T,x,y,ss));if(!p)break;
    const tk={id:'n-'+Math.random().toString(36).slice(2,9),kind:'npc',name:nm[i],label:label(nm[i]),color:col,x:p.x,y:p.y,size:s,hp:sc.maxHp,maxHp:sc.maxHp,ac:b.ac,speed:b.speed,
     hidden:!!g.hide,cond:[],type:b.name,typeId:b.id};
    {const lk=RTM_BESTIARY.newLook(b.id,T);if(lk!=null)tk.look=lk;}
    if(sc.sheet)tk.sheet=JSON.parse(JSON.stringify(sc.sheet));if(sc.rule)tk.sc=tier;if(g.wave)tk.wave=g.wave;if(g.fly)tk.fly=g.fly;if(extra)Object.assign(tk,extra);
    T.push(tk);out.push(tk);made.push(tk);}
   // g.patrol: 'room' | 'map' | {route:[[x,y],...]}; g.escort: this group walks with the patrol built just before it
   if(made.length&&window.RTM_PATROL){if(g.patrol)boss=RTM_PATROL.assign(g.patrol,made,g.escort?boss:null);else boss=null;}});
  return out;}
 function keyOf(meta){const t=meta&&meta.title;if(!t||typeof FOOTFALL_MAPS==='undefined')return null;const f=FOOTFALL_MAPS.find(x=>x.name===t);return f?f.key:null;}
 const waves=meta=>{const k=keyOf(meta);return k&&window.FF_WAVES&&FF_WAVES[k]||[];};
 function summary(groups){const c={};(groups||[]).forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b)return;const n=b.name.replace(/,.*$/,'');c[n]=(c[n]||0)+(g.n||1);});
  return Object.entries(c).map(([n,k])=>k>1?`${k} ${n}${/s$/.test(n)?'':'s'}`:`${k} ${n}`).join(', ');}
 /* Launch scripted wave w on the map: reveals the hidden tokens tagged w.id, builds w.spawn, reveals w.reveal rooms, rolls
    initiative for everything it brought in and slots it into the turn order when combat is running. Mutates meta (rooms,
    meta.waves counter, init order); returns {toks: tokens to save, meta: true when meta changed, msg}. */
 function launch(meta,tokens,w,tier){const T=Object.values(tokens||{});const toks=[];if(tier==null)tier=tierOf(meta);
  meta.waves=meta.waves||{};const done=+meta.waves[w.id]||0,max=waveMax(w,tier);
  if(!max)return{toks,msg:`${w.name} is skipped at this party size (${TIERS[tier]}).`};
  if(done>=max)return{toks,msg:`${w.name} has already been used${max>1?` ${max} times`:''}.`};
  const roll=t=>{const b=RTM_BESTIARY.byId[t.typeId];const m=b?+b.init||0:+((t.sheet||{}).init)||0;return 1+Math.floor(Math.random()*20)+m;};
  T.filter(t=>t.wave===w.id&&t.kind!=='pc'&&(t.hidden||done===0)).forEach(t=>toks.push(Object.assign({},t,{hidden:false,init:t.init==null||t.init===''?roll(t):t.init})));
  // a named NPC who is already on the map (as a regular, or in another group) joins in with that token; move: put them on their xy first
  const fresh=(w.spawn||[]).filter(g=>{const b=RTM_BESTIARY.byId[g.id];if(!isUnique(b)||countFor(g,tier)<1)return true;
   const h=T.find(t=>t.kind!=='pc'&&(t.typeId===b.id||t.name===b.name)&&!(+t.maxHp>0&&+t.hp<=0));if(!h)return true;
   const x=Object.assign({},h,{hidden:false,bystander:false,init:h.init==null||h.init===''?roll(h):h.init});delete x.patrol;
   if(g.move&&g.xy){const p=nearestWalk(meta,g.xy[0][0],g.xy[0][1],x.size||1,(cx,cy,s)=>occ(T.filter(t=>t.id!==h.id),cx,cy,s));if(p){x.x=p.x;x.y=p.y;}}
   toks.push(x);return false;});
  build(meta,tokens,fresh,null,tier).forEach(t=>{t.init=roll(t);t.hidden=false;toks.push(t);});
  (w.reveal||[]).forEach(nm=>{const r=(meta.rooms||[]).find(r=>r.name===nm);if(r)r.on=true;});
  // rooms the wave's enemies stand in open up too, so players can see them
  toks.forEach(t=>(meta.rooms||[]).forEach(r=>{if(!r.on&&t.x>=r.x0-1&&t.x<=r.x1+1&&t.y>=r.y0-1&&t.y<=r.y1+1)r.on=true;}));
  let healed='';
  if(w.heal){const h=T.find(t=>t.typeId===w.heal.typeId)||toks.find(t=>t.typeId===w.heal.typeId);if(h){const r=RTM_BESTIARY.roll(w.heal.dice);const cur=toks.find(x=>x.id===h.id)||Object.assign({},h);
   const base=cur.hp==null?+cur.maxHp||0:+cur.hp;cur.hp=Math.min(+cur.maxHp||Infinity,base+r.tot);if(!toks.includes(cur))toks.push(cur);healed=` ${String(h.name||'').split(',')[0]} heals ${r.tot} (${w.heal.dice}: ${r.txt}).`;}}
  const I=meta.init;if(I&&I.on){const all={};T.forEach(t=>all[t.id]=t);toks.forEach(t=>all[t.id]=t);const cur=I.order[I.turn];
   toks.forEach(t=>{if(I.order.includes(t.id)||t.hp<=0&&t.maxHp)return;let k=I.order.findIndex(id=>(+((all[id]||{}).init)||-99)<(+t.init||-99));if(k<0)k=I.order.length;I.order.splice(k,0,t.id);});
   I.turn=Math.max(0,I.order.indexOf(cur));}
  meta.waves[w.id]=done+1;
  const n=toks.filter(t=>t.typeId!==(w.heal&&w.heal.typeId)||!w.heal).length;
  return{toks,meta:true,msg:`${w.name}: ${n?n+' enem'+(n>1?'ies':'y')+' in, initiative rolled'+(I&&I.on?' and added to the turn order':''):'done'}.${healed}`};}
 const waveMax=(w,tier)=>w.maxSc?step(w.maxSc,tier):(w.max||1);
 /* Re-fit what's already on the map to step tier. Bosses and other scaled foes get the new max HP (damage taken is kept), legendary
    actions and DCs (used counters kept). Hidden planned enemies of waves not yet launched are added or removed to match the new
    counts. Returns {put: tokens to save, del: token ids to delete, add: new tokens}. */
 function rescale(meta,tokens,tier){const T=Object.values(tokens||{});const put=[],del=[];
  T.forEach(t=>{if(t.kind==='pc'||!t.typeId)return;const b=RTM_BESTIARY.byId[t.typeId];if(!b)return;const sc=scaled(b,tier);
   if(!sc.rule&&t.sc==null)return;if(t.sc===tier&&(t.maxHp===sc.maxHp))return;
   const lost=Math.max(0,(+t.maxHp||sc.maxHp)-(t.hp==null?+t.maxHp||sc.maxHp:+t.hp));const nt=Object.assign({},t,{maxHp:sc.maxHp,hp:t.hp!=null&&+t.hp<=0&&t.maxHp?0:Math.max(1,sc.maxHp-lost)});
   if(sc.sheet){const old=(t.sheet&&t.sheet.abilities)||[];sc.sheet.abilities.forEach(a=>{const o=old.find(x=>x.n===a.n);if(o&&o.used)a.used=Math.min(+o.used,+a.uses||+o.used);});
    if(t.sheet&&t.sheet.lairLast){sc.sheet.lairLast=t.sheet.lairLast;sc.sheet.lairAt=t.sheet.lairAt;}nt.sheet=sc.sheet;}
   if(sc.rule)nt.sc=tier;else delete nt.sc;put.push(nt);});
  const key=keyOf(meta);const plan=key&&window.FF_FOES&&FF_FOES[key]||[];const done=meta.waves||{};const add=[];
  const near=(g,t)=>{if(g.xy&&g.xy.length)return g.xy.some(p=>Math.abs(p[0]-t.x)<=3&&Math.abs(p[1]-t.y)<=3);
   if(g.at&&g.at[0]!=='@'){const r=(meta.rooms||[]).find(r=>r.name===g.at);if(r)return t.x>=r.x0-2&&t.x<=r.x1+2&&t.y>=r.y0-2&&t.y<=r.y1+2;}return true;};
  const taken=new Set();let all=T.slice();const placed=T.some(t=>t.kind!=='pc'&&plan.some(g=>g.id===t.typeId));
  plan.forEach(g=>{if(!(g.hide||g.wave)||(g.wave&&done[g.wave]))return;
   const M=all.filter(t=>!taken.has(t.id)&&t.typeId===g.id&&t.hidden&&(g.wave?t.wave===g.wave:!t.wave)&&near(g,t));M.forEach(t=>taken.add(t.id));
   const want=countFor(g,tier);
   if(M.length>want)M.slice(want).forEach(t=>del.push(t.id));
   else if(M.length<want&&placed){const nw=build(meta,all,[Object.assign({},g,{n:want-M.length,exact:true,hide:true})],null,tier);nw.forEach(t=>{taken.add(t.id);add.push(t);});all=all.concat(nw);}});
  return{put:put.filter(t=>!del.includes(t.id)),del,add};}
 // What the step changes, for the GM: bosses on this map (planned or wave spawns) and counts that differ from the plan.
 function scaleNotes(meta,tier){const key=keyOf(meta);const plan=(key&&window.FF_FOES&&FF_FOES[key])||[];const W=waves(meta);const out=[];const seen=new Set();
  plan.concat(...W.map(w=>w.spawn||[])).forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b||seen.has(b.id))return;const sc=scaled(b,tier);if(!sc.rule)return;seen.add(b.id);
   const r=sc.rule;const bits=[sc.maxHp+' HP'+(sc.maxHp!==b.hp?` (was ${b.hp})`:'')];
   if(r.leg!=null)bits.push(r.leg+' legendary action'+(r.leg===1?'':'s'));if(r.lres!=null)bits.push(r.lres+' Legendary Resistance');
   Object.entries(r.abil||{}).forEach(([k,x])=>bits.push(x.drop?'no '+k:`${k} ${[x.dc!=null?'DC '+x.dc:'',x.dmg||''].filter(Boolean).join(' ')}`));
   out.push(`${b.name.split(',')[0]}: ${bits.join(', ')}`);});
  plan.forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b||!(g.n>1||g.sc))return;const n=countFor(g,tier);if(n!==(g.n||1))out.push(`${b.name.split(',')[0]}${g.wave?` (${(W.find(w=>w.id===g.wave)||{}).name||g.wave})`:g.at&&g.at[0]!=='@'?` (${g.at})`:''}: ${n} instead of ${g.n||1}`);});
  W.forEach(w=>{const m=waveMax(w,tier),o=w.max||1;if(m!==o)out.push(`${w.name}: ${m?m+'× instead of '+o+'×':'skipped'}`);});
  return out;}
 window.RTM_ENC={names,label,build,keyOf,waves,summary,slim,isUnique,launch,autoTier,tierOf,rescale,scaleNotes,budget,TIERS,waveMax};
})();
