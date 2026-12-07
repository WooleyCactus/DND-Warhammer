/* Rogue Trader Manifest: the party's enemy codex (what the players have learned about each monster type).
 * Needs bestiary.js. The GM reveals everything by hand; nothing is ever unlocked automatically.
 *
 * Stored per party in Supabase table codex_known (supabase/codex_known.sql), read with codex_known_get (anyone with the
 * party code) and written with codex_known_set (GM PIN). Only REVEALED knowledge is stored, so nothing secret leaks.
 *   data = {types:{<bestiary id>:{fought:true|false, e:[{id, k, t}]}}}
 *   k: 'tag' (psyker, daemon...), 'weak', 'res', 'tactic', 'abil' (ability they've seen, name only), 'note'.
 * Players: RTM_KNOW.show(el,{typeId,name,type,pic}) fills the map's right-hand enemy panel; RTM_KNOW.open(o) shows the same as a window (GM preview) (portrait, name, lore, revealed records;
 *   never stats, attacks or rolls). The map calls it when a player clicks an enemy token or turn-bar card.
 * GM: RTM_KNOW.gmHTML(typeId) is the reveal control (gm.html token and Bestiary drawers); RTM_KNOW.bindGM(ctx) wires its buttons.
 * After a GM write the map channel gets a broadcast 'know' event, and maps reload the codex.
 * NPCs the party has met (GM ticks "met" in gm.html's NPC drawer) are copied here as PUBLIC info only:
 *   data.npcs = {<gm npc id>:{n (name), role, fac, look, know ("What the players know"), pl (place, groups People met), at (met time),
 *     q (quests they gave: [{t title, o objective, r reward, s open|active|done|failed}])}}. Never the GM secret or lore sheet.
 *   RTM_KNOW.setNpcs(obj) (GM) writes it when it changed; the player sheet's Codex tab reads it.
 */
(function(){
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const KINDS=[['tag','Traits'],['weak','Weaknesses'],['res','Resistances'],['tactic','Tactics seen'],['abil','Abilities witnessed'],['note','Notes']];
 const KN={};KINDS.forEach(([k,n])=>KN[k]=n);
 let data={types:{}};let onChange=null;
 const B=()=>window.RTM_BESTIARY||{byId:{},faction:()=>null,img:()=>null,glyph:()=>'☠'};
 const of=id=>(id&&data.types&&data.types[id])||null;
 function norm(d){d=d&&typeof d==='object'?d:{};if(!d.types||typeof d.types!=='object')d.types={};if(!d.npcs||typeof d.npcs!=='object'||Array.isArray(d.npcs))d.npcs={};
  Object.keys(d.types).forEach(k=>{const v=d.types[k]||{};v.e=Array.isArray(v.e)?v.e.filter(x=>x&&x.t&&KN[x.k]):[];v.fought=!!v.fought;d.types[k]=v;});return d;}
 let loaded=false,gctx=null;
 async function load(client,party){try{const{data:r,error}=await client.rpc('codex_known_get',{p_party:party});if(error)throw error;data=norm(r);loaded=true;onChange&&onChange();}catch(e){}return data;}
 async function saveGM(){const ctx=gctx;if(!ctx)return;try{const{error}=await ctx.client().rpc('codex_known_set',{p_party:ctx.party(),p_pin:ctx.pin(),p_data:data});if(error)throw error;ctx.send&&ctx.send();}
  catch(e){ctx.toast&&ctx.toast('Codex: '+(e.message||'couldn’t save'));await load(ctx.client(),ctx.party());}ctx.rerender&&ctx.rerender();}
 // GM: replace the met-NPC list (public fields only). Saves only when the codex has loaded and something changed.
 function setNpcs(obj){if(!loaded||!gctx)return false;obj=obj||{};if(JSON.stringify(obj)===JSON.stringify(data.npcs||{}))return false;data.npcs=obj;saveGM();return true;}

 /* What the GM can reveal for a Bestiary entry: type tags, weaknesses, resistances, tactics sentences, ability names. */
 function suggestions(id){const b=B().byId[id];if(!b)return[];const out=[];const add=(k,t)=>{t=String(t||'').trim().replace(/\.$/,'');if(t&&!out.some(x=>x.k===k&&x.t.toLowerCase()===t.toLowerCase()))out.push({k,t});};
  const ty=String(b.type||'');const m=ty.match(/^(\w+)\s+([^()]+?)\s*(?:\((.+)\))?$/);
  if(m){(m[3]||'').split(',').forEach(x=>add('tag',x.trim().replace(/^./,c=>c.toUpperCase())));add('tag',m[2].trim().replace(/^./,c=>c.toUpperCase()));add('tag',m[1]);}
  if(b.legendary)add('tag','Legendary');
  String(b.vuln||'').split(/;\s*/).forEach(x=>add('weak',x));
  String(b.res||'').split(/;\s*/).forEach(x=>add('res',x));
  String(b.imm||'').split(/;\s*/).forEach(x=>x&&add('res','Immune to '+x.replace(/^./,c=>c.toLowerCase())));
  String(b.cimm||'').split(/;\s*/).forEach(x=>x&&add('res','Can’t be '+x.replace(/^./,c=>c.toLowerCase())));
  String(b.tactics||'').split(/(?<=[.!?])\s+(?=[A-Z])/).forEach(x=>add('tactic',x));
  [...(b.traits||[]),...(b.actions||[]).filter(r=>r.k!=='atk'&&r.n!=='Multiattack'),...(b.bonus||[]),...(b.react||[])].forEach(r=>add('abil',String(r.n||'').replace(/\s*\(.*\)$/,'')));
  return out;}

 /* ---------- styles ---------- */
 const CSS=`
 .kw-ov{position:fixed;inset:0;z-index:55;background:rgba(5,4,3,.72);display:grid;place-items:center;padding:24px;animation:kwIn .18s ease-out}
 @keyframes kwIn{from{opacity:0}to{opacity:1}}
 .kw-box{position:relative;display:flex;flex-direction:column;width:460px;max-width:96vw;max-height:92vh;overflow:auto;background:linear-gradient(180deg,#211c17,#16130f);border:1px solid #7A5C1E;box-shadow:0 0 0 1px #000,0 0 0 4px #1b1612,0 0 0 5px #4a3a1a,0 20px 60px rgba(0,0,0,.8);color:#E8DEC6;font:15px/1.5 'Alegreya Sans',system-ui,sans-serif}
 /* In a side panel (player battle map): fills the panel, the panel scrolls */
 .kw-side .kw-box{width:auto;max-width:none;max-height:none;overflow:visible;border:0;box-shadow:none;background:none}
 .kw-pic{position:relative;flex:none;width:100%;aspect-ratio:1/1;max-height:62vh;background:radial-gradient(circle at 50% 42%,rgba(120,26,22,.35),transparent 68%),#0b0a08;border-bottom:1px solid #3B3229;overflow:hidden;display:grid;place-items:center}
 .kw-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:auto}
 .kw-pic .ph{font-size:110px;opacity:.35;filter:grayscale(1)}
 .kw-pic::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 60px rgba(0,0,0,.85);background:linear-gradient(180deg,transparent 70%,rgba(11,10,8,.7))}
 .kw-txt{padding:16px 18px 18px;display:flex;flex-direction:column;gap:10px}
 .kw-x{position:absolute;right:8px;top:8px;z-index:2;background:rgba(13,12,10,.85);border:1px solid #3B3229;color:#A0957D;width:32px;height:32px;padding:0;font-size:16px;cursor:pointer}
 .kw-x:hover{border-color:#7A5C1E;color:#EBCB7A}
 .kw-nm{text-transform:none;font:700 24px/1.15 Cinzel,Georgia,serif;color:#EBCB7A;letter-spacing:.03em;margin:0;padding-right:30px;text-shadow:0 2px 6px #000}
 .kw-sub{font:600 12px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#A0957D}
 .kw-lore{margin:0;color:#d8cdb2}
 .kw-desc{margin:0;font-style:italic;color:#A0957D}
 .kw-seal{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 6px;font:700 11px Cinzel,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;border:1px solid #3B3229;background:#120f0c;color:#8a8070}
 .kw-seal i{width:22px;height:22px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#5a544c,#1a1714);box-shadow:0 0 0 1px #000}
 .kw-seal.on{border-color:#5E0F12;background:linear-gradient(90deg,#2a0b0c,#160c0a);color:#e8c9a0}
 .kw-seal.on i{background:radial-gradient(circle at 35% 30%,#c23a30,#5E0F12 60%,#2a0507);box-shadow:0 0 0 1px #000,0 0 8px rgba(179,38,42,.5)}
 .kw-h{font:700 12px Cinzel,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#C8A24A;margin:8px 0 0;padding-bottom:3px;border-bottom:1px solid #3B3229}
 .kw-tags{display:flex;flex-wrap:wrap;gap:5px}
 .kw-tag{padding:2px 9px;border:1px solid #7A5C1E;background:#1f1912;font:600 13px 'Alegreya Sans',sans-serif;color:#EBCB7A}
 .kw-ul{margin:0;padding:0 0 0 18px}.kw-ul li{margin:2px 0}
 .kw-ul.weak li::marker{color:#c23a30}.kw-ul.res li::marker{color:#7a8a96}
 .kw-none{margin:0;color:#8a8070;font-style:italic}
 .kw-foot{margin-top:auto;padding-top:8px;font-size:12px;color:#6f6656}
 @media (max-width:760px){.kw-ov{padding:8px}.kw-pic{max-height:44vh}}
 /* GM reveal control */
 .kw-gm{display:flex;flex-direction:column;gap:8px;border:1px solid #3B3229;background:rgba(10,9,8,.5);padding:10px}
 .kw-gm .kw-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
 .kw-gm .kw-ttl{font:700 13px Cinzel,Georgia,serif;letter-spacing:.1em;text-transform:uppercase;color:#C8A24A;flex:1}
 .kw-gm button{font:inherit;font-size:13px;padding:3px 9px;cursor:pointer;background:#25201B;border:1px solid #3B3229;color:#E8DEC6;border-radius:2px}
 .kw-gm button:hover{border-color:#7A5C1E}
 .kw-gm button.kw-on{background:linear-gradient(90deg,#3a1012,#22100e);border-color:#7a1d1f;color:#f0d0b0}
 .kw-gm .kw-k{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#A0957D;margin-top:2px}
 .kw-gm .kw-rev{display:flex;gap:6px;align-items:flex-start;font-size:14px;padding:3px 6px;background:#1c1612;border-left:2px solid #C8A24A}
 .kw-gm .kw-rev span{flex:1}.kw-gm .kw-rev button{padding:0 6px;font-size:12px;flex:none}
 .kw-gm .kw-sug{display:flex;flex-wrap:wrap;gap:4px}
 .kw-gm .kw-sug button{text-align:left;font-size:12.5px;color:#A0957D;border-style:dashed;max-width:100%}
 .kw-gm .kw-sug button:hover{color:#E8DEC6}
 .kw-gm details summary{cursor:pointer;color:#A0957D;font-size:13px}
 .kw-gm select,.kw-gm input{font:inherit;font-size:13px;background:#0A0908;border:1px solid #3B3229;color:#E8DEC6;padding:4px 6px;border-radius:2px}
 .kw-gm input{flex:1;min-width:120px}`;
 function css(){if(document.getElementById('kw-css'))return;const s=document.createElement('style');s.id='kw-css';s.textContent=CSS;document.head.appendChild(s);}

 /* ---------- player window ---------- */
 // o: {typeId, name (token name), type (type name), color, preview (GM preview flag)}
 function playerHTML(o){const R=B();const b=R.byId[o.typeId]||null;const f=b&&R.faction(b.faction);const u=o.pic||R.img(o.typeId);const k=of(o.typeId);
  const typeName=b?b.name:o.type||'';const nm=o.name||typeName||'Unknown';
  const by={};((k&&k.e)||[]).forEach(x=>(by[x.k]=by[x.k]||[]).push(x.t));
  const sec=([kk,label])=>{const L=by[kk];if(!L||!L.length)return'';return`<h3 class="kw-h">${esc(label)}</h3>`+(kk==='tag'?`<div class="kw-tags">${L.map(t=>`<span class="kw-tag">${esc(t)}</span>`).join('')}</div>`:`<ul class="kw-ul ${kk}">${L.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`);};
  const known=KINDS.map(sec).join('');
  return`<div class="kw-box" role="dialog" aria-modal="true" aria-label="${esc(nm)}"><button class="kw-x" data-kwx aria-label="Close" title="Close (Esc)">✕</button>
   <div class="kw-pic">${u?`<img src="${esc(u)}" alt="${esc(typeName)}" decoding="async">`:`<span class="ph">${b?R.glyph(b.faction):'☠'}</span>`}</div>
   <div class="kw-txt"><h2 class="kw-nm">${esc(nm)}</h2>
    <div class="kw-sub">${[nm!==typeName?typeName:'',f?f.name:''].filter(Boolean).map(esc).join(' · ')||'&nbsp;'}</div>
    <span class="kw-seal${k&&k.fought?' on':''}"><i></i>${k&&k.fought?'Fought before':'No battle records'}</span>
    ${b&&b.desc?`<p class="kw-desc">${esc(b.desc)}</p>`:''}
    ${b&&b.lore?`<p class="kw-lore">${esc(b.lore)}</p>`:''}
    ${known||`<p class="kw-none">${k&&k.fought?'You have met this foe before, but nothing more is recorded yet.':'Nothing is known of how this foe fights. Survive it and learn.'}</p>`}
    <div class="kw-foot">${o.preview?'Preview: this is exactly what players see.':'Codex records grow as you learn about your enemies.'}</div></div></div>`;}
 function open(o){css();close();const d=document.createElement('div');d.className='kw-ov';d.id='kwOv';d._o=o;d.innerHTML=playerHTML(o);
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-kwx]'))close();});document.body.appendChild(d);}
 function close(){const d=document.getElementById('kwOv');if(d)d.remove();}
 // Render into a side panel (the player battle map's right-hand panel). o=null empties it.
 function show(el,o){css();if(!el)return;el._o=o||null;el.classList.add('kw-side');const h=o?playerHTML(o):'';if(el._h!==h){el._h=h;el.innerHTML=h;el.scrollTop=0;}}
 function refreshOpen(){const d=document.getElementById('kwOv');if(d&&d._o)d.innerHTML=playerHTML(d._o);
  document.querySelectorAll('.kw-side').forEach(el=>{if(el._o){const h=playerHTML(el._o);if(el._h!==h){el._h=h;el.innerHTML=h;}}});}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('kwOv')){close();e.stopPropagation();}},true);

 /* ---------- GM reveal control ---------- */
 const ui={open:{}};
 function gmHTML(id){css();const b=B().byId[id];if(!b)return'';const k=of(id)||{fought:false,e:[]};
  const sq=t=>String(t).toLowerCase().replace(/[.!\s]+$/,'');const has=(kk,t)=>k.e.some(x=>x.k===kk&&sq(x.t)===sq(t));
  const sug=suggestions(id).filter(x=>!has(x.k,x.t));
  const rev=KINDS.map(([kk,label])=>{const L=k.e.filter(x=>x.k===kk);return L.length?`<div class="kw-k">${esc(label)}</div>${L.map(x=>`<div class="kw-rev"><span>${esc(x.t)}</span><button data-kw="hide" data-type="${esc(id)}" data-e="${esc(x.id)}" title="Hide this from the players again">Hide</button></div>`).join('')}`:'';}).join('');
  const sugH=KINDS.map(([kk,label])=>{const L=sug.filter(x=>x.k===kk);return L.length?`<div class="kw-k">${esc(label)}</div><div class="kw-sug">${L.map(x=>`<button data-kw="add" data-type="${esc(id)}" data-k="${kk}" data-t="${esc(x.t)}" title="Reveal to the players">+ ${esc(x.t)}</button>`).join('')}</div>`:'';}).join('');
  return`<div class="kw-gm" data-kwtype="${esc(id)}"><div class="kw-row"><span class="kw-ttl">What the players know</span>
   <button data-kw="fought" data-type="${esc(id)}" class="${k.fought?'kw-on':''}" title="Players see a ‘Fought before’ seal on this enemy type">${k.fought?'✓ Fought before':'Mark as fought before'}</button>
   <button data-kw="preview" data-type="${esc(id)}" title="See the enemy window exactly as players see it">Player view</button></div>
   ${rev||'<div class="kw-k" style="text-transform:none;letter-spacing:0">Nothing revealed yet. Players see the picture, name and lore only.</div>'}
   <details ${ui.open[id]?'open':''} data-kwdet="${esc(id)}"><summary>Reveal more (${sug.length} from the Bestiary, or write your own)</summary>
    <div style="display:flex;flex-direction:column;gap:4px;margin-top:6px">${sugH}
    <div class="kw-row" style="margin-top:6px"><select data-kwk="${esc(id)}">${KINDS.map(([kk,n])=>`<option value="${kk}"${kk==='note'?' selected':''}>${esc(n)}</option>`).join('')}</select><input data-kwin="${esc(id)}" placeholder="e.g. Flees when its leader falls" maxlength="300"><button data-kw="custom" data-type="${esc(id)}">Reveal</button></div></div></details></div>`;}
 // ctx: {client, party(), pin(), send(event,payload), rerender()}
 function bindGM(ctx){css();gctx=ctx;
  const save=saveGM;
  const T=id=>{const v=data.types[id]||(data.types[id]={fought:false,e:[]});return v;};
  document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.kwdet)ui.open[d.dataset.kwdet]=d.open;},true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.kwin){e.preventDefault();const b=e.target.parentElement.querySelector('[data-kw=custom]');if(b)b.click();}});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-kw]');if(!b)return;const id=b.dataset.type;if(!id)return;e.preventDefault();
   const act=b.dataset.kw;
   if(act==='preview'){const bb=B().byId[id];open({typeId:id,name:bb?bb.name:id,preview:true});return;}
   if(act==='fought'){T(id).fought=!T(id).fought;}
   else if(act==='add'){T(id).e.push({id:Math.random().toString(36).slice(2,9),k:b.dataset.k,t:b.dataset.t});}
   else if(act==='hide'){T(id).e=T(id).e.filter(x=>x.id!==b.dataset.e);}
   else if(act==='custom'){const box=b.closest('.kw-gm');const inp=box&&box.querySelector(`[data-kwin]`);const sel=box&&box.querySelector('[data-kwk]');const t=inp&&inp.value.trim();if(!t)return;
    T(id).e.push({id:Math.random().toString(36).slice(2,9),k:sel?sel.value:'note',t});inp.value='';}
   else return;
   const v=data.types[id];if(v&&!v.fought&&!v.e.length)delete data.types[id];
   ctx.rerender&&ctx.rerender();save();});}

 /* "New in your Codex": every revealed thing gets a key that changes when its content changes (a met NPC, a foe type the
  party has fought, and the records revealed about it). Each player device remembers which keys a character has looked at
  (localStorage rtm.cdx.seen.<party>.<charId>); the sheet's Codex tab and the map's Sheets link pulse while any key is unseen.
  The GM's own device keeps its own list, so a GM opening a sheet never clears a player's marker. */
 const hash=s=>{let h=0;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36);};
 function keys(){const out={people:[],beasts:[]};const P=data.npcs||{},T=data.types||{};
  Object.keys(P).forEach(id=>{const p=P[id];if(p&&p.n)out.people.push({id,key:'n:'+id+'#'+hash([p.n,p.role,p.fac,p.look,p.know].concat(p.q&&p.q.length?[JSON.stringify(p.q.map(x=>[x.t,x.s,x.o,x.r]))]:[]).concat(p.st&&p.st.length?[JSON.stringify(p.st.map(x=>[x.t,x.x]))]:[]).join('|'))});});
  Object.keys(T).forEach(id=>{const t=T[id];if(t&&t.fought)out.beasts.push({id,key:'b:'+id+'#'+hash((t.e||[]).map(x=>x.id).sort().join(','))});});
  return out;}
 const seenKey=(party,cid)=>'rtm.cdx.seen.'+String(party||'').replace('-','')+'.'+cid;
 function seenGet(party,cid){try{const v=JSON.parse(localStorage.getItem(seenKey(party,cid))||'null');return Array.isArray(v)?v:null;}catch(e){return null;}}
 function seenAdd(party,cid,list){const cur=new Set(seenGet(party,cid)||[]);const n=cur.size;(list||[]).forEach(k=>cur.add(k));
  if(cur.size!==n||!seenGet(party,cid))try{localStorage.setItem(seenKey(party,cid),JSON.stringify([...cur].slice(-600)));}catch(e){}}
 // How many revealed people/foes this character hasn't looked at yet (0 until the codex has loaded).
 function unseen(party,cid){if(!loaded||!cid)return 0;const S=new Set(seenGet(party,cid)||[]);const K=keys();return [...K.people,...K.beasts].filter(x=>!S.has(x.key)).length;}

 window.RTM_KNOW={KINDS,load,of,suggestions,open,close,show,refresh:refreshOpen,playerHTML,gmHTML,bindGM,css,setNpcs,keys,seenGet,seenAdd,unseen,
  get data(){return data;},get loaded(){return loaded;},set onChange(f){onChange=f;}};
})();
