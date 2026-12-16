/* Rogue Trader Manifest: enemy names, planned enemies and scripted waves (shared by map.html and gm.html).
 * Needs bestiary.js (RTM_BESTIARY), mapgen.js (nearestWalk, hashStr), footfall-maps.js and map-foes.js (FF_FOES, FF_WAVES).
 *
 *   RTM_ENC.names(b, n, taken)        n unique names for Bestiary entry b, never one already in `taken` (names on the map)
 *   RTM_ENC.build(meta, tokens, groups, extra)   new Bestiary tokens for groups [{id, n, at|xy, hide, wave}], placed on free squares
 *   RTM_ENC.keyOf(meta)               the Footfall map key of the loaded map ('lpromenade'...), or null
 *   RTM_ENC.waves(meta)               that map's scripted waves (FF_WAVES[key]) or []
 *   RTM_ENC.summary(groups)           "4 Gilded Revellers, 1 Third-Eye Prodigy"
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
   l:['Vane','Morrow','Hask','Delacroix','Thorne','Calder','Revel','Ashby','Quell','Marlowe','Sterne','Halloway','Graves','Kessick','Varro','Lisle','Brandt','Orsk','Dunmore','Pell','Ruskin','Vashti','Corwen','Harrowgate','Strake','Veil','Ostrander','Rook']},
  gala:{m:['Lord','Baron','Count','Sir','Master'],w:['Lady','Baroness','Countess','Dame','Madame'],
   mf:['Ambrose','Lucan','Bastien','Thaddeus','Percival','Augustin','Florian','Leopold','Casimir','Montague','Rupert','Fitzroy','Barnaby','Cornelius'],
   wf:['Ottilie','Seraphine','Isolde','Mireille','Ysolde','Genevieve','Cordelia','Valeska','Odette','Henrietta','Arabella','Celestine','Philippa','Rosalind'],
   l:['Delacroix','Vashti','Ostrander','Harrowgate','Lisle','Montclair','Vandermeer','Asquith','Beaumont','Carrow','Fairweather','Grisholm','Lockhart','Pemberton','Ravensworth','Sinclair','Thistlewood','Whitcombe']},
  child:{f:['Pip','Dot','Wren','Tilly','Bea','Mimi','Lottie','Nell','Clem','Posy','Ada','Juno','Kit','Mouse','Penny','Rosie']},
  warden:{f:['Moss','Kessel','Brine','Hollis','Rivet','Ballast','Keel','Tarrow','Bulkhead','Anchor','Gage','Hawser'],l:['the Diver','of Deck Six','the Patcher','Seven','Nine','the Deep']},
  servitor:{a:['Unit','Servitor','Drone','Cog','Hand'],b:['Kappa','Theta','Sigma','Iota','Omicron','Rho','Delta','Epsilon','Lambda','Tau']},
  daemon:{a:['Vhoss','Skarr','Ulgath','Ixxa','Malthor','Zherek','Nyl','Ghast','Orrodax','Sythe','Kharn','Vel','Azgoth','Mhurr'],b:['the Unmade','of the Breach','Many-Mouths','the Hungering','the Whisper','Bleeding Eye','Thrice-Born','the Ash']},
  mutant:{f:['Scab','Two-Teeth','Gristle','Muck','Patch','Stitches','Grub','Lumpy','Sump','Rot','Knuckles','Slag','Tallow','Weep','Crook','Mangle']},
  xenos:{a:['Ka','Vho','Sar','Ith','Zel','Mor','Ul','Tyr','Ae','Nyx','Rha','Kel','Ossa','Vyr'],b:['ruun','thiel','kesh','arra','vos','ilith','dran','eth','oruk','sael','mak','iss']}
 };
 const KIND={ork:'ork',choir:'human',footfall:'human',chaos:'human',imperium:'human',civilian:'human',mutant:'mutant',daemon:'daemon',mechanicus:'servitor',
  eldar:'xenos',drukhari:'xenos',rakgol:'xenos',yuvath:'xenos',stryxis:'xenos',kroot:'xenos',necron:'servitor',tyranid:'xenos',beast:'beast',void:'beast'};
 const UNIQUE=new Set(['choir-dask','choir-morrow','ff-hesk-damarr','ff-rustcrow-bosun','ff-crowmother-nix','ff-ironjaw','ff-snazz-paulz','ff-rokky-balgrot','ff-ivan-drakka','lament-castor']);
 const isUnique=b=>!!b&&(UNIQUE.has(b.id)||b.group==='Named NPCs');
 function kindOf(b){if(!b)return'human';const id=b.id||'',ty=(b.type||'').toLowerCase();
  if(id==='lament-reveller'||id==='lament-prodigy')return'gala';if(id==='lament-cherub')return'child';if(id==='lament-warden')return'warden';
  if(/gretchin|snotling|grot/.test(id))return'grot';if(/servitor|skull|construct/.test(id+' '+ty))return'servitor';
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
 // New tokens for groups (does not save them). tokens = what's on the map now (object or array).
 function build(meta,tokens,groups,extra){const T=Object.values(tokens||{}).slice();const out=[];
  (groups||[]).forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b)return;const s=b.size||1;
   const nm=names(b,g.n||1,T.map(t=>t.name));const col=NPC_COL[hashStr(b.name)%NPC_COL.length];
   for(let i=0;i<(g.n||1);i++){const a=anchor(meta,g,i);const p=nearestWalk(meta,a.x,a.y,s,(x,y,ss)=>occ(T,x,y,ss));if(!p)break;
    const tk={id:'n-'+Math.random().toString(36).slice(2,9),kind:'npc',name:nm[i],label:label(nm[i]),color:col,x:p.x,y:p.y,size:s,hp:b.hp,maxHp:b.hp,ac:b.ac,speed:b.speed,
     hidden:!!g.hide,cond:[],type:b.name,typeId:b.id};
    if(b.sheet)tk.sheet=slim(b.sheet);if(g.wave)tk.wave=g.wave;if(g.fly)tk.fly=g.fly;if(extra)Object.assign(tk,extra);
    T.push(tk);out.push(tk);}});
  return out;}
 function keyOf(meta){const t=meta&&meta.title;if(!t||typeof FOOTFALL_MAPS==='undefined')return null;const f=FOOTFALL_MAPS.find(x=>x.name===t);return f?f.key:null;}
 const waves=meta=>{const k=keyOf(meta);return k&&window.FF_WAVES&&FF_WAVES[k]||[];};
 function summary(groups){const c={};(groups||[]).forEach(g=>{const b=RTM_BESTIARY.byId[g.id];if(!b)return;const n=b.name.replace(/,.*$/,'');c[n]=(c[n]||0)+(g.n||1);});
  return Object.entries(c).map(([n,k])=>k>1?`${k} ${n}${/s$/.test(n)?'':'s'}`:`${k} ${n}`).join(', ');}
 /* Launch scripted wave w on the map: reveals the hidden tokens tagged w.id, builds w.spawn, reveals w.reveal rooms, rolls
    initiative for everything it brought in and slots it into the turn order when combat is running. Mutates meta (rooms,
    meta.waves counter, init order); returns {toks: tokens to save, meta: true when meta changed, msg}. */
 function launch(meta,tokens,w){const T=Object.values(tokens||{});const toks=[];
  meta.waves=meta.waves||{};const done=+meta.waves[w.id]||0,max=w.max||1;
  if(done>=max)return{toks,msg:`${w.name} has already been used${max>1?` ${max} times`:''}.`};
  const roll=t=>{const b=RTM_BESTIARY.byId[t.typeId];const m=b?+b.init||0:+((t.sheet||{}).init)||0;return 1+Math.floor(Math.random()*20)+m;};
  T.filter(t=>t.wave===w.id&&t.kind!=='pc'&&(t.hidden||done===0)).forEach(t=>toks.push(Object.assign({},t,{hidden:false,init:t.init==null||t.init===''?roll(t):t.init})));
  build(meta,tokens,w.spawn||[],null).forEach(t=>{t.init=roll(t);t.hidden=false;toks.push(t);});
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
 window.RTM_ENC={names,label,build,keyOf,waves,summary,slim,isUnique,launch};
})();
