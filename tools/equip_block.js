/* EQUIP-START: quality, equipment slots, bonded weapons (claude/item-ladder.md) */
const QUAL={broken:['Broken',0,'#c0583f'],shoddy:['Shoddy',1,'#a08a5a'],standard:['Standard',2,''],good:['Good',3,'#8fc7a0'],fine:['Fine',4,'#7fb6e8'],master:['Mastercrafted',5,'#e8c46a']};
const QUAL_TXT={broken:'Broken: −2 to hit and can\'t be used until repaired. Armour: chest −2 AC, other pieces\' perks don\'t work.',shoddy:'Shoddy: a weapon jams on a natural 1 (action to clear). Chest armour −1 AC.'};
function qOf(x){return x&&QUAL[x.q]?x.q:'standard';}
function qPrefix(x){const q=qOf(x);return q==='standard'?'':QUAL[q][0]+' ';}
const ATT_TYPE={reddot:'sight',scope:'sight',supp:'barrel',extmag:'magazine',hotshot:'power cell',bayonet:'underslung',launcher:'underslung',mono:'edge',shock:'power cell',grip:'grip'};
function attType(k,D){return (D&&D.ty)||ATT_TYPE[k]||k;}
function attTypeTaken(w,k,D){const ty=attType(k,D);return (w.att||[]).some(x=>attType(x,attDef(x,w.wx))===ty);}
function wSlots(w){return QUAL[qOf(w)][1];}
const ATT_ATK_CAP=1,ATT_DMG_CAP=2;
function wKeyOf(w){return WEAPON_KEYS.find(k=>N(w.from||'').includes(k))||WEAPON_KEYS.find(k=>N(w.to||'').includes(k));}
function wCls(w){const k=wKeyOf(w);return (k&&WEAPONS[k]&&WEAPONS[k].cls)||'';}
const RAR_ORD=['common','uncommon','rare','veryrare','legendary'];
function rarMax(a,b){return RAR_ORD.indexOf(a)>=RAR_ORD.indexOf(b)?a:b;}

/* ---- bonded weapons: 4 slots (two hands, two guns). Heavy weapons and two-handed melee take 2; everything else (rifles included) takes 1; a worn shield takes 1 ---- */
const BOND_MAX=4;
function twoHanded(w){return wCls(w)==='heavy'||(w.kind!=='ranged'&&(w.props||[]).includes('Two-handed'));}
function bigWhy(w){return wCls(w)==='heavy'?'heavy weapon':'two-handed';}
function bondCost(w){return twoHanded(w)?2:1;}
function shieldBond(ch){return ((ch.state||{}).inv||[]).some(x=>x.worn&&isShield(x))?1:0;}
/* explicit wx.bond true/false wins; weapons with no choice yet fill what's left, in order */
function bondState(ch,d){const wx=(ch.state||{}).wx||{};let used=shieldBond(ch);const on=d.weapons.map(()=>false);
 d.weapons.forEach((w,i)=>{if((wx[i]||{}).bond===true){on[i]=true;used+=bondCost(w);}});
 d.weapons.forEach((w,i)=>{const b=(wx[i]||{}).bond;if(b==null&&used+bondCost(w)<=BOND_MAX){on[i]=true;used+=bondCost(w);}});
 return {on,used};}
function bondFix(ch,d){const st=ch.state=ch.state||{};st.wx=st.wx||{};const {on}=bondState(ch,d);on.forEach((v,i)=>{(st.wx[i]=st.wx[i]||{}).bond=v;});}
function titleCase(t){return String(t||'').replace(/(^|[\s(\/-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());}
function bondBar(ch,d,bs){const over=bs.used>BOND_MAX;const pips=[];let n=0;
 let used=0;d.weapons.forEach((w,i)=>{if(!bs.on[i])return;const n=bondCost(w);used+=n;pips.push(`<span class="bd-pip on${n>1?' two':''}" title="${esc(titleCase(w.to))}${n>1?` (${bigWhy(w)}: 2 slots)`:''}">${esc(titleCase(w.to))}${n>1?'<small>×2</small>':''}</span>`);});
 if(shieldBond(ch)){used++;pips.push('<span class="bd-pip on sh" title="Worn shield">Shield</span>');}
 for(;used<BOND_MAX;used++)pips.push('<span class="bd-pip">Empty</span>');
 return `<div class="bd-bar${over?' over':''}"><span class="bd-k">Bonded ${bs.used}/${BOND_MAX}</span>${pips.join('')}${over?'<span class="bd-warn">Over the limit: unbond something</span>':''}</div>`;}
function bondAskPanel(ch,d,bs,where){const a=S.bondAsk;if(a==null||!d.weapons[a]||(S.bondAskFrom||'lo')!==(where||'lo'))return '';const w=d.weapons[a];const need=bondCost(w)-(BOND_MAX-bs.used);
 const opts=d.weapons.map((x,i)=>bs.on[i]?`<button class="btn sm" data-act="bdswap" data-i="${a}" data-v="${i}">Unbond ${esc(x.to)}${bondCost(x)>1?' (2 slots)':''}</button>`:'').join('');
 return `<div class="bd-ask"><b>${esc(w.to)} needs ${bondCost(w)} slot${bondCost(w)>1?'s':''}${twoHanded(w)?` (${bigWhy(w)})`:''}.</b> Free ${need} more by unbonding:<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">${opts}${shieldBond(ch)?'<span class="muted">or take off your shield</span>':''}<button class="btn sm ghost" data-act="bdcancel">Cancel</button></div></div>`;}
function bondStowed(ch,d,bs){const ex=!!ch.example;const off=d.weapons.map((w,i)=>bs.on[i]?'':`<div class="bd-off" style="--rc:${rarColor(w.rarity)}"><span><b>${esc(w.to)}</b><small>${esc(RARITY[w.rarity][0])}${bondCost(w)>1?` · ${bigWhy(w)}, 2 slots`:''}</small></span>${ex?'':`<button class="btn sm" data-act="bdon" data-i="${i}">Bond</button>`}</div>`).join('');
 return off?`<details class="bd-stow"${S.bondAsk!=null?' open':''}><summary>Stowed weapons (not bonded)</summary><div class="bd-offs">${off}</div><p class="note">Only bonded weapons can be used in a fight. Swap bonds on a short rest.</p></details>`:'';}
function bondClick(a,b,ch){const st=ch.state=ch.state||{};const d=derive(ch);const i=+b.dataset.i;
 if(b.dataset.from)S.bondAskFrom=b.dataset.from;else if(a==='bdon')S.bondAskFrom='lo';
 if(a==='bdoff'){bondFix(ch,d);st.wx[i].bond=false;S.bondAsk=null;if(b.dataset.from==='eq')S.eqOpen=null;persist(ch,true);render();return true;}
 if(a==='bdcancel'){S.bondAsk=null;render();return true;}
 if(a==='bdon'||a==='bdswap'){bondFix(ch,d);if(a==='bdswap')st.wx[+b.dataset.v].bond=false;
  const bs=bondState(ch,d);if(bs.used+bondCost(d.weapons[i])<=BOND_MAX){st.wx[i].bond=true;S.bondAsk=null;if(S.bondAskFrom==='eq')S.eqOpen=null;persist(ch,true);render();toastMsg(`${d.weapons[i].to} bonded.`);}
  else{if(a==='bdswap')persist(ch,true);S.bondAsk=i;render();}return true;}
 return false;}

/* ---- item pictures: Supabase bucket "item-images" (file = squashed item name .webp/.png/.jpg), listed once ---- */
let ITEM_IMGS=null,itemImgsBusy=false;
function loadItemImgs(){if(ITEM_IMGS||itemImgsBusy||typeof fetch!=='function')return;itemImgsBusy=true;
 fetch(SUPA_URL+'/rest/v1/rpc/item_images',{method:'POST',headers:{apikey:SUPA_KEY,'Content-Type':'application/json'},body:'{}'})
  .then(r=>r.ok?r.json():[]).then(list=>{const m={};(Array.isArray(list)?list:[]).forEach(n=>{const x=String(n).match(/^(.*)\.(webp|png|jpe?g)$/i);if(x&&!m[N(x[1])])m[N(x[1])]=n;});ITEM_IMGS=m;})
  .catch(()=>{ITEM_IMGS={};}).then(()=>{itemImgsBusy=false;if(!Object.keys(ITEM_IMGS).length)return;const a=document.activeElement;if(a&&a.matches&&a.matches('input,select,textarea'))S.pending=true;else render();});}
/* exact name first; otherwise the longest picture name inside the item's name ("Worn Autogun" -> autogun) */
function imgFile(...names){if(!ITEM_IMGS){loadItemImgs();return null;}const keys=Object.keys(ITEM_IMGS);names=names.filter(Boolean).map(N);
 for(const k of names)if(ITEM_IMGS[k])return ITEM_IMGS[k];
 for(const k of names){let best='';keys.forEach(x=>{if(x.length>=5&&x.length>best.length&&k.includes(x))best=x;});if(best)return ITEM_IMGS[best];}
 return null;}
function imgUrl(f){return `${SUPA_URL}/storage/v1/object/public/item-images/${encodeURIComponent(f)}`;}
function picOr(f,fb,cls){return f?`<img class="${cls}" src="${imgUrl(f)}" alt="" loading="lazy" data-fb="${esc(fb)}" onerror="this.outerHTML=this.dataset.fb">`:fb;}
function wImg(w){const k=wKeyOf(w);return imgFile(w.wx&&w.wx.name,w.to,k&&WEAPONS[k]&&WEAPONS[k].to,w.from);}
function itImg(it){return imgFile(it.name);}
function wArt(w){return picOr(wImg(w),bigIcon(w),'lo-pic');}

/* ---- equipment slots ---- */
const EQ_COLS=[[['pauldrons','Pauldrons'],['gloves','Gloves'],['ring1','Ring'],['ring2','Ring'],['ring3','Ring']],
 [['helm','Helm'],['chest','Chest'],['belt','Belt'],['pants','Greaves'],['boots','Boots']],
 [['bracers','Bracers'],['shield','Off-hand'],['curio1','Curio'],['curio2','Curio'],['curio3','Curio']]];
const EQ_LABEL=Object.fromEntries(EQ_COLS.flat());
const EQ_AREA={helm:'helm',pauldrons:'pau',chest:'chest',bracers:'brc',gloves:'glv',belt:'belt',pants:'pants',boots:'boots',ring1:'r1',ring2:'r2',ring3:'r3',curio1:'cu1',curio2:'cu2',curio3:'cu3'};
const EQ_ICON={helm:'⛑',pauldrons:'◭',chest:'⛨',belt:'▭',ring:'◯',bracers:'▥',gloves:'✋',pants:'▯',boots:'▙',shield:'⛉',curio:'✦'};
/* weapon slots on the doll: hands on top (right hand also holds a shield), guns at the bottom */
const WSLOT={w_lh:'Left hand',w_rh:'Right hand / shield',w_gl:'Gun',w_gr:'Gun'};
function wPlace(ch,d,bs){const P={w_lh:null,w_rh:null,w_gl:null,w_gr:null};const sh=inSlot(invOf(ch),'shield');if(sh)P.w_rh={sh};
 const idx=d.weapons.map((w,i)=>i).filter(i=>bs.on[i]).sort((a,b)=>bondCost(d.weapons[b])-bondCost(d.weapons[a]));
 idx.forEach(i=>{const w=d.weapons[i];const pairs=w.kind==='ranged'?[['w_gl','w_gr'],['w_lh','w_rh']]:[['w_lh','w_rh'],['w_gl','w_gr']];
  if(bondCost(w)>1){for(const [a,b] of pairs)if(!P[a]&&!P[b]){P[a]={i};P[b]={i,two:true};return;}}
  else{for(const [a,b] of pairs){if(!P[a]){P[a]={i};return;}if(!P[b]){P[b]={i};return;}}}
  const f=Object.keys(P).find(k=>!P[k]);if(f)P[f]={i};});
 return P;}
const PIECE_AC_CAP=3,ARMOUR_CEIL=21; /* chest + pieces never above 21 before shield and class features (= 5e +3 plate) */
function slotType(id){return id.replace(/\d$/,'');}
function itemSlot(it){if(!it)return null;if(it.slot)return it.slot;if(armourSpec(it))return 'chest';if(isShield(it))return 'shield';
 if(/refractor|conversion field|displacer|rosarius|iron halo/i.test(it.name||''))return 'belt';if(it.cat==='curio'||it.cat==='relic')return 'curio';return null;}
function wornSlot(it){if(!it.worn)return null;if(it.ws)return it.ws;const t=itemSlot(it);return t==='ring'||t==='curio'?t+'1':t;}
function inSlot(inv,id){return inv.find(x=>wornSlot(x)===id)||null;}
function eqDupe(ch,it,id){return invOf(ch).find(x=>x!==it&&x.worn&&wornSlot(x)!==id&&(x.cid&&x.cid===it.cid||x.name===it.name));}
function eqEquip(ch,it,id){const inv=invOf(ch);const cur=inSlot(inv,id);if(cur&&cur!==it){cur.worn=false;delete cur.ws;}
 if(it.worn){it.ws=id;return it;}
 if((+it.qty||1)>1){it.qty=(+it.qty)-1;const c=Object.assign({},it,{id:'i'+uid(),qty:1,worn:true,ws:id});inv.push(c);return c;}
 it.worn=true;it.ws=id;return it;}
function eqOff(it){it.worn=false;delete it.ws;}
function freeSlotFor(inv,it){const t=itemSlot(it);if(!t)return null;const ids=EQ_COLS.flat().map(x=>x[0]).filter(id=>slotType(id)===t);return ids.find(id=>!inSlot(inv,id))||ids[0];}
function eqWorn(ch){return ((ch.state||{}).inv||[]).filter(x=>x.worn&&itemSlot(x));}
function paInfo(ch){const w=eqWorn(ch);const chest=w.find(x=>wornSlot(x)==='chest');const core=!!(chest&&chest.pa&&qOf(chest)!=='broken');
 const n=w.filter(x=>x.pa&&wornSlot(x)!=='chest').length;return {chest:!!(chest&&chest.pa),core,n,sealed:core&&n>=3};}
function pieceAC(ch){const raw=eqWorn(ch).filter(x=>!['chest','shield'].includes(wornSlot(x))&&qOf(x)!=='broken').reduce((a,x)=>a+(+x.acb||0),0);return {raw,used:Math.min(PIECE_AC_CAP,raw)};}
function armourCeilHit(ch){const inv=invOf(ch);const body=inSlot(inv,'chest');if(!body||!armourSpec(body))return false;const dex=modOf(+((ch.src.abilities||{}).dex)||10);const [b,cap]=armourSpec(body);return b+Math.min(dex,cap)+chestQPen(body)+pieceAC(ch).used>ARMOUR_CEIL;}
function chestQPen(it){const q=qOf(it);return q==='broken'?-2:q==='shoddy'?-1:0;}
function eqThumb(it){return picOr(itImg(it),'','eq-th');}
function vEquip(ch,d){const inv=invOf(ch);const ex=!!ch.example;const gm=gmNow();const pa=paInfo(ch);const pc=pieceAC(ch);const bs=bondState(ch,d);const WP=wPlace(ch,d,bs);
 const cell=([id,l])=>{const it=inSlot(inv,id);const t=slotType(id);const on=S.eqOpen===id;const f=it&&itImg(it);
  return `<button class="eq-s${it?' full':''}${f?' pic':''}${on?' sel':''}${it&&it.pa?' pa':''}${id==='chest'?' big':''}" data-act="eqopen" data-s="${id}" style="grid-area:${EQ_AREA[id]};--rc:${it?rarColor(it.rarity):'transparent'}"${ex?' disabled':''}><span class="eq-l">${esc(l)}</span>${f?picOr(f,`<span class="eq-i">${EQ_ICON[t]}</span>`,'eq-pic'):`<span class="eq-i">${EQ_ICON[t]}</span>`}${it?`<span class="eq-n">${esc(qPrefix(it)+it.name)}</span>`:''}</button>`;};
 const wcell=id=>{const p=WP[id];const on=S.eqOpen===id;const area=id.slice(2);
  if(p&&p.sh){const it=p.sh;const f=itImg(it);return `<button class="eq-s wp full${f?' pic':''}${on?' sel':''}" data-act="eqopen" data-s="${id}" style="grid-area:${area};--rc:${rarColor(it.rarity)}"${ex?' disabled':''}><span class="eq-l">Shield</span>${picOr(f,`<span class="eq-i">${EQ_ICON.shield}</span>`,'eq-pic')}<span class="eq-n">${esc(qPrefix(it)+it.name)}</span></button>`;}
  if(p){const w=d.weapons[p.i];const f=wImg(w);return `<button class="eq-s wp full${f?' pic':''}${on?' sel':''}${p.two?' two':''}" data-act="eqopen" data-s="${id}" style="grid-area:${area};--rc:${RARITY[w.rarity][1]}"${ex?' disabled':''}><span class="eq-l">${p.two?(wCls(w)==='heavy'?'Heavy':'Two-handed'):esc(WSLOT[id])}</span>${picOr(f,bigIcon(w).replace('class="lo-ic"','class="eq-wic"'),'eq-pic')}<span class="eq-n">${esc(titleCase(w.to))}</span></button>`;}
  return `<button class="eq-s wp${on?' sel':''}" data-act="eqopen" data-s="${id}" style="grid-area:${area};--rc:transparent"${ex?' disabled':''}><span class="eq-l">${esc(WSLOT[id])}</span><span class="eq-i">${id==='w_rh'?'⛉':id.startsWith('w_g')?'⌐':'†'}</span><span class="eq-n muted">empty</span></button>`;};
 const wpicker=id=>{const p=WP[id];const shields=id==='w_rh'?inv.filter(x=>itemSlot(x)==='shield'&&!(p&&p.sh===x)):[];
  const curW=p&&!p.sh?d.weapons[p.i]:null;const ranged=id.startsWith('w_g');
  const off=d.weapons.map((w,i)=>({w,i})).filter(x=>!bs.on[x.i]).sort((a,b)=>((a.w.kind==='ranged')!==ranged)-((b.w.kind==='ranged')!==ranged));
  return `<div class="eq-pick"><div class="tk-h">${esc(WSLOT[id])}${curW?`: <b>${esc(curW.to)}</b>`:p&&p.sh?`: <b>${esc(p.sh.name)}</b>`:' (empty)'}</div>
   ${curW?`<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:6px"><button class="btn sm" data-act="bdoff" data-from="eq" data-i="${p.i}">Unbond ${esc(curW.to)}</button><span class="muted" style="font-size:12.5px">${bondCost(curW)>1?`${wCls(curW)==='heavy'?'Heavy weapon':'Two-handed melee'}: uses 2 of your 4 weapon slots.`:'Uses 1 of your 4 weapon slots.'}</span></div>`:''}
   ${p&&p.sh?`<div class="row" style="gap:6px;margin-bottom:6px"><button class="btn sm" data-act="eqoff" data-id="${p.sh.id}">Take off shield</button></div>`:''}
   ${bondAskPanel(ch,d,bs,'eq')}
   ${off.length||shields.length?`<div class="eq-list">${off.map(({w,i})=>`<button class="eq-opt" data-act="bdon" data-from="eq" data-i="${i}" style="--rc:${RARITY[w.rarity][1]}">${picOr(wImg(w),'','eq-th')}<span><b>Bond ${esc(w.to)}</b><small>${w.kind==='ranged'?'Ranged':'Melee'} · ${bondCost(w)>1?bigWhy(w)+', 2 slots':'1 slot'} · ${esc(RARITY[w.rarity][0])}</small></span></button>`).join('')}${shields.map(x=>`<button class="eq-opt" data-act="eqput" data-s="shield" data-id="${x.id}" style="--rc:${rarColor(x.rarity)}">${eqThumb(x)}<span><b>Wear ${esc(qPrefix(x)+x.name)}</b><small>Shield · takes 1 weapon slot · ${esc((x.desc||'').slice(0,90))}</small></span></button>`).join('')}</div>`:`<p class="muted">No stowed weapons${id==='w_rh'?' or shields':''} to add. Weapons fill the slots automatically: melee in your hands, guns below.</p>`}
   <button class="btn sm ghost" data-act="eqopen" data-s="">Close</button></div>`;};
 const picker=()=>{const id=S.eqOpen;if(!id||ex)return '';if(WSLOT[id])return wpicker(id);const t=slotType(id);const cur=inSlot(inv,id);
  const fits=inv.filter(x=>itemSlot(x)===t&&x!==cur);
  return `<div class="eq-pick"><div class="tk-h">${esc(EQ_LABEL[id])}${cur?`: <b>${esc(qPrefix(cur)+cur.name)}</b>`:' (empty)'}</div>
   ${cur?`<p class="note" style="margin-top:0">${esc(cur.desc||'')}${qOf(cur)!=='standard'&&QUAL_TXT[qOf(cur)]?' '+esc(QUAL_TXT[qOf(cur)]):''}</p><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" data-act="eqoff" data-id="${cur.id}">Take off</button>${gm?`<label class="f" style="min-width:150px"><span>Quality (GM)</span><select data-eqq="${cur.id}">${Object.entries(QUAL).map(([k,v])=>opt(k,v[0],qOf(cur))).join('')}</select></label>`:''}</div>`:''}
   ${fits.length?`<div class="eq-list">${fits.map(x=>`<button class="eq-opt" data-act="eqput" data-s="${id}" data-id="${x.id}" style="--rc:${rarColor(x.rarity)}">${eqThumb(x)}<span><b>${esc(qPrefix(x)+x.name)}${x.qty>1?` ×${x.qty}`:''}</b>${x.worn?` <small>(worn: ${esc(EQ_LABEL[wornSlot(x)]||'')})</small>`:''}<small>${esc(RARITY[x.rarity]?RARITY[x.rarity][0]:'')}${x.acb?` · +${x.acb} AC`:''}${x.pa?' · power armour':''} · ${esc((x.desc||'').slice(0,110))}${(x.desc||'').length>110?'…':''}</small></span></button>`).join('')}</div>`:`<p class="muted">Nothing in your gear fits this slot.</p>`}
   <button class="btn sm ghost" data-act="eqopen" data-s="">Close</button></div>`;};
 const fx=eqWorn(ch).filter(x=>!['chest','shield'].includes(wornSlot(x))).map(x=>{const dead=qOf(x)==='broken'||(x.pa&&!pa.core);
  return `<div class="eq-fx${dead?' dead':''}"><b>${esc(qPrefix(x)+x.name)}</b>${x.acb?` <span class="mono">+${x.acb} AC</span>`:''}${dead?` <small class="bad">${qOf(x)==='broken'?'broken, not working':'unpowered: needs a working power-armour chest'}</small>`:''}<small>${esc(x.desc||'')}</small></div>`;}).join('');
 const curios=eqWorn(ch).filter(x=>slotType(wornSlot(x))==='curio').length;
 const slots=EQ_COLS.flat().filter(([id])=>id!=='shield');
 return `<section class="sec eq"><h2 class="sec-h">Equipment<small>tap a slot to equip</small></h2>
  <div class="eq-doll">${['w_lh','w_rh','w_gl','w_gr'].map(wcell).join('')}${slots.map(cell).join('')}
   <div class="eq-badge" style="grid-area:ac"><span>AC</span><b>${d.ac}</b></div>
   <div class="eq-badge${bs.used>BOND_MAX?' bad':''}" style="grid-area:bd"><span>Weapons</span><b>${bs.used}/${BOND_MAX}</b></div></div>
  ${picker()}
  <div class="eq-sum">${d.ac&&eqWorn(ch).some(x=>wornSlot(x)==='chest')&&armourCeilHit(ch)?'<span class="bad">Armour ceiling 21 reached</span>':''}<span class="${pc.raw>PIECE_AC_CAP?'bad':''}">Pieces <b class="mono">+${pc.used}</b> of +${PIECE_AC_CAP}${pc.raw>PIECE_AC_CAP?` (${pc.raw-PIECE_AC_CAP} wasted)`:''}</span><span>Curios ${curios}/3</span>${pa.chest||pa.n?`<span class="${pa.sealed?'good':''}">Power armour: ${pa.sealed?'sealed ✓ (vacuum/toxin immune, advantage on Str checks)':!pa.core?(pa.chest?'core broken, unpowered':'no power-armour chest'):`${pa.n}/3 pieces to seal`}</span>`:''}</div>
  ${fx?`<details class="eq-fxs"><summary>What your pieces do</summary>${fx}</details>`:''}
 </section>`;}
function eqClick(a,b,ch){const inv=invOf(ch);
 if(a==='eqopen'){S.eqOpen=b.dataset.s&&S.eqOpen!==b.dataset.s?b.dataset.s:null;if(S.bondAskFrom==='eq')S.bondAsk=null;render();return true;}
 if(a==='eqput'){const it=inv.find(x=>x.id===b.dataset.id);if(!it)return true;const id=b.dataset.s;if(eqDupe(ch,it,id)){toastMsg(`You already wear a ${it.name}. Copies of the same item don't stack.`);return true;}
  if(slotType(id)==='shield'&&!it.worn){const d=derive(ch);const bs=bondState(ch,d);if(bs.used+1>BOND_MAX)toastMsg('A shield takes a bond slot: unbond a weapon in the Loadout.');}
  const w=eqEquip(ch,it,id);recalcAC(ch);persist(ch,true);S.eqOpen=null;render();toastMsg(`${w.name} on (${EQ_LABEL[id]}). AC is now ${ch.src.ac}.`);return true;}
 if(a==='eqoff'){const it=inv.find(x=>x.id===b.dataset.id);if(!it)return true;eqOff(it);recalcAC(ch);persist(ch,true);render();toastMsg(`${it.name} off. AC is now ${ch.src.ac}.`);return true;}
 return false;}
function eqToggle(ch,it){const inv=invOf(ch);if(it.worn){eqOff(it);return false;}const id=freeSlotFor(inv,it);if(!id||eqDupe(ch,it,id))return false;eqEquip(ch,it,id);return true;}
function eqInput(t){if(!t.dataset.eqq)return false;if(!gmNow())return true;const ch=cur();if(!ch)return true;const it=invOf(ch).find(x=>x.id===t.dataset.eqq);if(!it)return true;
 if(t.value==='standard')delete it.q;else it.q=t.value;recalcAC(ch);persist(ch,true);render();return true;}
/* ---- Loadout / Spells toggle: spell list by level, upcasts shown apart, slots spent by Cast ---- */
const ORD=['Cantrips','1st','2nd','3rd','4th','5th','6th','7th','8th','9th'];
function canSpell(d){return !!(d.cast.trads.length||d.spells.length);}
function spHigher(x,trad){const i=SPELL_INFO[N(x.src)];if(!i)return '';if(i.higher)return spellText(x.src,trad,'higher');const m=spellText(x.src,trad).match(/With a higher slot:\s*([^\n]+)/);return m?m[1]:'';}
function slotLevels(d){const L=[];d.cast.slots.forEach((n,i)=>{if(n>0)L.push(i+1);});if(d.cast.pact&&!L.includes(d.cast.pact[1]))L.push(d.cast.pact[1]);return L.sort((a,b)=>a-b);}
function slotsLeft(ch,d,l){const st=ch.state||{};const left=Math.max(0,(d.cast.slots[l-1]||0)-((st.slots||{})[l]||0));const pact=d.cast.pact&&d.cast.pact[1]===l?Math.max(0,d.cast.pact[0]-(st.pact||0)):0;return {left,pact,total:left+pact};}
/* wide screens: the effect text sits between the title and Cast (click to show all); phones keep the foldout */
function spEff(x,trad,hi){const t=spellText(x.src,trad);if(!t&&!hi)return '';
 const ps=t.split(/\n+/).map(p=>p.trim()).filter(p=>p&&!/^Summary written for this table/.test(p));
 return `<div class="spb-eff">${hi?`<p class="spb-effhi">▲ ${esc(hi)}</p>`:''}${ps.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;}
function vSpellbook(ch,d){const st=ch.state||{};const used=st.slots||{};const trad=d.cast.primaryTrad||'psyker';
 const spells=d.spells.slice().sort((a,b)=>(a.lvl==null?99:a.lvl)-(b.lvl==null?99:b.lvl)||String(a.name40k).localeCompare(b.name40k));
 const SL=slotLevels(d);const lv=[...new Set(spells.map(x=>x.lvl).filter(x=>x!=null).concat(SL))].sort((a,b)=>a-b);
 let tab=S.spTab==null?'all':S.spTab;if(tab!=='all'&&!lv.includes(+tab))tab='all';
 const PA=powerAttacks(ch,d);const ex=!!ch.example;
 const rolls=x=>{const i=PA.findIndex(p=>p.src===x.src);if(i<0)return '';const p=PA[i];return `<span class="spb-rl">${p.atk!=null?`<button class="roll" data-act="how" data-kind="patk" data-k="${i}">${sgn(p.atk)}</button>`:p.save?`<span class="mono">${esc(p.save.slice(0,3).toUpperCase())} ${p.dc}</span>`:''}<button class="roll" data-act="how" data-kind="pdmg" data-k="${i}">${esc(p.dice)}${p.flat?' '+sgn(p.flat):''}</button></span>`;};
 const row=(x,castL,up)=>{const left=castL?slotsLeft(ch,d,castL).total:0;const hi=up?spHigher(x,trad):'';
  return `<div class="sp sheet-sp spb-row${up?' up':''}${S.spOpen===x.src?' sel':''}" data-act="spopen" data-sp="${esc(x.src)}" role="button" tabindex="0" title="Show the full power"><div class="spb-nm"><span class="sp-n">${esc(x.name40k)}${x.perils?' <span class="perils">PERILS</span>':''}${up?` <span class="spb-lv">${ORD[x.lvl]} → ${ORD[castL]}</span>`:''}</span><span class="sp-m">${esc(x.src)}${x.discipline?' · '+esc(x.discipline):''}</span>${up&&hi?`<span class="spb-hi">▲ ${esc(hi.length>150?hi.slice(0,150)+'…':hi)}</span>`:`<span class="sp-q">${esc(powerSummary(powerMeta(x.src,trad)))}</span>`}${rolls(x)}</div>
   ${spEff(x,trad,up?hi:'')}
   ${castL?`<button class="btn sm${left?' primary':''} spb-cast" data-act="spcast" data-l="${castL}" data-n="${esc(x.name40k)}"${left&&!ex?'':' disabled'}>${left?(up?`Cast at ${ORD[castL]}`:'Cast'):'No slots'}</button>`:x.lvl===0?'<span class="spb-will">At will</span>':''}</div>`;};
 const res=resources(ch,d);const resTop=res.length?`<div class="slvl">Limited-use powers</div><div class="spb-res">${res.map(r=>resRowHtml(r,st.res||{})).join('')}</div>`:'';
 const psy=d.cast.trads.some(t=>t.trad==='psyker');
 let list='';
 if(tab==='all'){const by={};spells.forEach(x=>{const k=x.lvl==null?'?':x.lvl;(by[k]=by[k]||[]).push(x);});
  list=resTop+Object.keys(by).sort((a,b)=>(a==='?'?99:+a)-(b==='?'?99:+b)).map(k=>`<div class="slvl">${k==='?'?'Unlisted':k==='0'?'Cantrips':ORD[k]+' level'}</div>${by[k].map(x=>row(x,x.lvl>0&&SL.includes(x.lvl)?x.lvl:0,false)).join('')}`).join('')
   +(SL.length>1?`<p class="note">Casting a power with a higher slot is listed under that level's tab.</p>`:'');}
 else{const L=+tab;const own=spells.filter(x=>x.lvl===L);const ups=L>0&&SL.includes(L)?spells.filter(x=>x.lvl>0&&x.lvl<L&&spHigher(x,trad)):[];
  list=(own.length?own.map(x=>row(x,L>0&&SL.includes(L)?L:0,false)).join(''):`<p class="muted">No ${L?ORD[L]+'-level':'minor'} powers known.</p>`)
   +(ups.length?`<div class="spb-up"><div class="spb-up-h">Upcast with a ${ORD[L]}-level slot<small>lower-level powers that get stronger at ${ORD[L]}</small></div>${ups.map(x=>row(x,L,true)).join('')}</div>`:'');}
 const slotRows=SL.map(l=>{const n=d.cast.slots[l-1]||0;const u=used[l]||0;const pk=d.cast.pact&&d.cast.pact[1]===l;
  return `<div class="spb-slot${+tab===l?' on':''}"><span class="spb-sl">${ORD[l]}</span>${Array.from({length:n},(_,j)=>`<button class="pip${j<u?' used':''}" data-act="slot" data-l="${l}" data-j="${j}" aria-label="${ORD[l]}-level slot ${j+1}${j<u?' (spent: tap to restore)':''}"></button>`).join('')}${pk?`<span class="spb-pact">pact</span>${Array.from({length:d.cast.pact[0]},(_,j)=>`<button class="pip${j<(st.pact||0)?' used':''}" data-act="pact" data-j="${j}" aria-label="Pact slot ${j+1}"></button>`).join('')}`:''}<span class="spb-left mono">${slotsLeft(ch,d,l).total} left</span></div>`;}).join('');
 const tabs=['all',...lv].map(k=>`<button class="tab${String(tab)===String(k)?' on':''}" data-act="sptab" data-v="${k}">${k==='all'?'All':k===0?'Cantrips':ORD[k]}</button>`).join('');
 return `<section class="sec loadout spb"><h2 class="sec-h">${esc(TRAD[trad].power)}<small>tap a power for the full text · tap a spent slot to restore it</small></h2>
  ${d.cast.trads.map(t=>`<div class="trad"><b>${esc(TRAD[t.trad].name)}</b><span>Save DC <span class="mono">${t.dc+dcBonus(ch,d)}</span>${dcBonus(ch,d)?` <small class="muted">(gear +${dcBonus(ch,d)})</small>`:''}</span><span>Attack <button class="roll" data-act="d20" data-l="${esc(TRAD[t.trad].name)} attack" data-m="${t.atk}">${sgn(t.atk)}</button></span></div>`).join('')}
  ${slotRows?`<div class="spb-slots">${slotRows}</div>`:''}
  ${psy?`<div class="row" style="margin-bottom:6px"><button class="btn sm danger" data-act="perils">Perils of the Warp check</button><span class="muted" style="font-size:13px">Wis save DC 10 when casting at Corruption 10+, at your highest slot, or on a natural 1.${corrPerilsD10(ch)?' The warp is watching you: the save is rolled on a d10.':''}</span></div>${S.perils?`<div class="perils-out">${S.perils}</div>`:''}`:''}
  <div class="pk-tabs spb-tabs">${tabs}</div>
  <div class="spb-list">${list||'<p class="muted">No powers known yet.</p>'}</div></section>`;}
function spClick(a,b,ch){const st=ch.state=ch.state||{};
 if(a==='sptab'){S.spTab=b.dataset.v==='all'?'all':+b.dataset.v;render();return true;}
 if(a==='spcast'){const d=derive(ch);const l=+b.dataset.l;const sl=slotsLeft(ch,d,l);if(!sl.total){toastMsg(`No ${ORD[l]}-level slots left.`);return true;}
  if(sl.left){st.slots=st.slots||{};st.slots[l]=(st.slots[l]||0)+1;}else st.pact=(st.pact||0)+1;persist(ch);render();
  const psy=d.cast.trads.some(t=>t.trad==='psyker');const top=Math.max(...slotLevels(d));
  toastMsg(`${b.dataset.n} cast at ${ORD[l]} level. ${sl.total-1} ${ORD[l]}-level slot${sl.total-1===1?'':'s'} left.${psy&&l===top?' Highest slot: make a Perils of the Warp check.':''}`);return true;}
 return false;}
/* EQUIP-END */
