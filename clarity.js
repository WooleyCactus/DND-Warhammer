/* Rogue Trader Manifest: the Vial of Pure Clarity (Session 5 legendary loot, two in the world).
 * Drinking one (Stims tab → Use) rolls a d20 for one of 20 permanent gifts (20 = +2 to one ability score).
 * A gift the character already has (darkvision from their species, a maxed ability, a skill they're already trained in...)
 * is rerolled, so nobody wastes a vial. The result waits on the GM: the GM screen shows a card to reroll, change or confirm.
 * On confirm the GM screen writes it to the sheet (ability scores, speed, max HP, saves and skills change for real; every
 * gift is also written into the sheet's features text) and the player's sheet plays a full-screen reveal with a sound.
 * State: character state.clarity = [{id, roll, first, k, ab, st, status:'pending'|'confirmed', at}].
 * Loaded by index.html (player sheet) and gm.html (GM screen). Hooks: index.html kituse calls RTM_CLARITY.drink. */
(function(){
 const ABN={str:'Strength',dex:'Dexterity',con:'Constitution',int:'Intelligence',wis:'Wisdom',cha:'Charisma'};
 const ABK=Object.keys(ABN);
 const txt=s=>[s.features,s.race,s.equipment,s.languages].filter(Boolean).join(' \n ');
 const lvlOf=s=>(s.classes||[]).reduce((a,x)=>a+(+x.level||0),0)||1;
 const prof=(s,k)=>+((s.skills||{})[k]||0)>=1;
 const hasSpell=(s,n)=>(s.spells||[]).some(x=>String(x).toLowerCase()===n);
 const DV_RACE=/elf|drow|dwarf|duergar|gnome|orc|goliath|tiefling|aasimar|dragonborn|abhuman|ogryn|ratling|squat|aeldari|eldar|kroot|navigator/i;
 // 15 boons (6-20). has(s,ch) = the character already has it, so it can't be rolled. apply(d) changes the sheet for real.
 const BOONS=[
  {r:1,k:'quick',n:'Warp-Quick',t:'+3 to your initiative rolls. You move a heartbeat before anyone else.',has:s=>/\balert\b|bonus to initiative|initiative rolls/i.test(txt(s))},
  {r:2,k:'irongut',n:'Iron Gut',t:'Resistance to poison damage, and advantage on saving throws against being Poisoned.',has:s=>/resist[^.]{0,60}poison|poison resist/i.test(txt(s))},
  {r:3,k:'stealth',n:'Shadow of the Gala',t:'Proficiency in Stealth (already added).',has:s=>prof(s,'stealth'),apply:d=>{d.src.skills=d.src.skills||{};d.src.skills.stealth=1;}},
  {r:4,k:'endure',n:'Not Today',t:'Once per long rest, when you drop to 0 HP but aren\'t killed outright, you drop to 1 HP instead.',has:s=>/relentless endurance|drop to 1 (hit point|hp) instead/i.test(txt(s))},
  {r:5,k:'spell3',n:"Navigator's Gift",t:'Choose any level 3 power on your Spells tab. You can cast it once per long rest without using a slot, and it never risks Perils of the Warp.',
   apply:d=>{d.src.feats=(d.src.feats||[]).concat([{level:lvlOf(d.src),key:'pureclarity',name:'Pure Clarity',w40:"Navigator's Gift",text:'One level 3 power of your choice, once per long rest without a slot, never Perils.'}]);}},
  {r:6,k:'darkvision',n:'Violet Sight',t:'Darkvision 60 ft. Your pupils glow faint violet in the dark.',
   has:s=>/darkvision/i.test(txt(s))||DV_RACE.test(s.race||'')},
  {r:7,k:'warpsight',n:'Warp-Sight',t:'Blindsight 10 ft: you perceive anything within 10 ft, invisible or not, even blind.',has:s=>/blindsight/i.test(txt(s))},
  {r:8,k:'glimpse',n:"Navigator's Glimpse",t:'Once per long rest, as a bonus action, you gain truesight 60 ft for 1 minute.',has:s=>/truesight/i.test(txt(s))},
  {r:9,k:'speed',n:'Fleet of Foot',t:'Your walking speed increases by 5 ft (already added).',apply:d=>{d.src.speed=(+d.src.speed||30)+5;}},
  {r:10,k:'hardened',n:'Tonic-Hardened',t:'Your max HP increases by your level, and by 1 more every level you gain (already added).',
   has:s=>/\btough\b/i.test(txt(s)),apply:d=>{const n=lvlOf(d.src);d.src.maxHp=(+d.src.maxHp||1)+n;const st=d.state||{};if(st.hp!=null)st.hp=+st.hp+n;}},
  {r:11,k:'save',n:'Iron Mind',t:'Proficiency in one saving throw you lacked (already added).',
   has:s=>ABK.every(a=>(s.saves||{})[a]),pick:s=>{const L=ABK.filter(a=>!(s.saves||{})[a]);return L[Math.floor(Math.random()*L.length)];},
   apply:(d,e)=>{d.src.saves=d.src.saves||{};d.src.saves[e.ab]=true;},label:e=>`proficiency in ${ABN[e.ab]} saves`},
  {r:12,k:'perception',n:'Clarity of Sight',t:'Proficiency in Perception (already added).',has:s=>prof(s,'perception'),apply:d=>{d.src.skills=d.src.skills||{};d.src.skills.perception=1;}},
  {r:13,k:'insight',n:'Read the Room',t:'Proficiency in Insight (already added). You see the price of people.',has:s=>prof(s,'insight'),apply:d=>{d.src.skills=d.src.skills||{};d.src.skills.insight=1;}},
  {r:14,k:'psychic',n:'Psychic Callus',t:'Resistance to psychic damage.',has:s=>/resist[^.]{0,60}psychic/i.test(txt(s))},
  {r:15,k:'unshaken',n:'Unshaken',t:'Advantage on saving throws against being Frightened.',has:s=>/(advantage|immun)[^.]{0,50}frighten/i.test(txt(s))},
  {r:16,k:'telepathy',n:'Whisper-Link',t:'Telepathy 30 ft: you can speak mind to mind with any creature that knows a language.',has:s=>/telepath/i.test(txt(s))},
  {r:17,k:'warpstep',n:'Warp Step',t:'Once per long rest you can cast Misty Step without a slot or components.',has:s=>hasSpell(s,'misty step')||/misty step|warp step/i.test(txt(s))},
  {r:18,k:'flinch',n:'Foresight Flinch',t:'Once per long rest, when you fail a saving throw, you can reroll it and must use the new roll.',has:s=>/\blucky\b/i.test(txt(s))},
  {r:19,k:'awake',n:'Ever-Awake',t:"You can't be surprised while you're conscious.",has:s=>/can.?t be surprised|\balert\b/i.test(txt(s))},
  {r:20,k:'plus2',n:'The Market Provides',t:'+2 to one ability score (max 20) (already added). The jackpot.',
   has:s=>ABK.every(a=>+s.abilities[a]>=19),pick:s=>{const L=ABK.filter(a=>+s.abilities[a]<19);return L[Math.floor(Math.random()*L.length)];},
   apply:(d,e)=>{d.src.abilities[e.ab]=Math.min(20,(+d.src.abilities[e.ab]||10)+2);},label:e=>`+2 ${ABN[e.ab]}`}];
 const STAT={k:'plus1',n:'Clarity of Mind',t:'+1 to one ability score (max 20) (already added).',
  has:s=>ABK.every(a=>+s.abilities[a]>=20),pick:s=>{const L=ABK.filter(a=>+s.abilities[a]<20);return L[Math.floor(Math.random()*L.length)];},
  apply:(d,e)=>{d.src.abilities[e.ab]=Math.min(20,(+d.src.abilities[e.ab]||10)+1);},label:e=>`+1 ${ABN[e.ab]}`};
 const byRoll=r=>BOONS.find(b=>b.r===r); // STAT (+1, old 1-5) is kept only so older results still read
 const byKey=k=>k==='plus1'?STAT:BOONS.find(b=>b.k===k);
 const doneKeys=st=>(st&&st.clarity||[]).filter(e=>e.status==='confirmed').map(e=>e.k);
 // Can this character still get gift g? (not already part of the character, not already given by an earlier vial)
 function ok(g,s,st){if(!g)return false;if(g.k!=='plus1'&&g.k!=='plus2'&&doneKeys(st).includes(g.k))return false;try{return !(g.has&&g.has(s));}catch(e){return true;}}
 function entry(g,s,roll,first){const e={k:g.k,roll};if(first!=null&&first!==roll)e.first=first;if(g.pick)e.ab=g.pick(s);return e;}
 // Roll the d20; anything they already have is rerolled (the first roll is kept for the GM to see).
 function roll(s,st){const d20=()=>1+Math.floor(Math.random()*20),first=d20();let r=first;
  for(let i=0;i<60&&!ok(byRoll(r),s,st);i++)r=d20();
  if(!ok(byRoll(r),s,st)){r=[...Array(20)].map((_,i)=>i+1).find(x=>ok(byRoll(x),s,st))||1;}
  return entry(byRoll(r),s,r,first);}
 const name=e=>{const g=byKey(e.k);return g?g.n:e.k;};
 const what=e=>{const g=byKey(e.k);if(!g)return e.k;return g.label?g.label(e):g.n;};
 const text=e=>{const g=byKey(e.k);if(!g)return'';return g.label?`${g.label(e)}, permanently. It's already on your sheet.`:g.t;};
 const options=(s,st)=>{const out=[];
  BOONS.forEach(b=>{if(b.k==='plus2'){ABK.forEach(a=>{if(+s.abilities[a]<19)out.push({v:'plus2:'+a,l:'20 · +2 '+ABN[a]});});return;}
   if(b.k==='save'){ABK.forEach(a=>{if(!(s.saves||{})[a])out.push({v:'save:'+a,l:'11 · '+b.n+' ('+ABN[a]+' saves)'});});return;}
   out.push({v:b.k,l:b.r+' · '+b.n+(ok(b,s,st)?'':' (already has it)'),off:!ok(b,s,st)});});return out;};
 // Write the confirmed gift into the character data d ({src,state}).
 function apply(d,e){const g=byKey(e.k);if(!g)return;if(g.apply)g.apply(d,e);
  const line=`Pure Clarity (d20: ${e.roll}): ${g.n}. ${g.label?g.label(e)+'.':g.t}`;d.src.features=(d.src.features?d.src.features.replace(/\s+$/,'')+'\n':'')+line;}
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const uid=()=>Math.random().toString(36).slice(2,10);

 /* ---------- player sheet ---------- */
 // index.html kituse: the Vial of Pure Clarity is drunk here instead of the normal "used one".
 function drink(ch,it){if(!ch||!it)return false;if(ch.example)return true;const st=ch.state=ch.state||{};
  if((st.clarity||[]).some(e=>e.status==='pending')){toastMsg('The last vial is still waiting on the GM. Hang on.');return true;}
  const e=Object.assign(roll(ch.src,st),{id:uid(),status:'pending',at:Date.now()});
  st.clarity=(st.clarity||[]).concat([e]);
  const inv=st.inv||[];it.qty=Math.max(0,(+it.qty||1)-1);if(it.qty===0)st.inv=inv.filter(x=>x!==it);
  if(e.first)TAPE.push([20,e.first,1]);TAPE.push([20,e.roll]); // the 3D dice: the reroll first, then the one that counts
  persist(ch,true);
  pushRoll({label:it.name||'Vial of Pure Clarity',total:e.roll,detail:`d20[${e.first?e.first+',':''}${e.roll}]`,ch,done(){render();toastMsg(`🔮 Vial of Pure Clarity: d20 ${e.first?e.first+' (you already had that) → '+e.roll:e.roll}: ${what(e)}. The GM is confirming it…`);}});
  return true;}
 // Big reveal once the GM confirms (once per device per gift).
 let showing=null;
 function seen(id){try{return localStorage.getItem('rtm.clarity.seen.'+id)==='1';}catch(e){return false;}}
 function markSeen(id){try{localStorage.setItem('rtm.clarity.seen.'+id,'1');}catch(e){}}
 function sound(){try{const C=new (window.AudioContext||window.webkitAudioContext)();const t=C.currentTime;const out=C.createGain();out.gain.value=.22;out.connect(C.destination);
   // low warp drone, a rising glass chord, then a bell
   const o=C.createOscillator(),g=C.createGain();o.type='sawtooth';o.frequency.setValueAtTime(55,t);o.frequency.exponentialRampToValueAtTime(110,t+2.2);
   const f=C.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(200,t);f.frequency.exponentialRampToValueAtTime(1800,t+2.2);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.6);g.gain.linearRampToValueAtTime(0,t+2.6);o.connect(f);f.connect(g);g.connect(out);o.start(t);o.stop(t+2.7);
   [523.25,659.25,783.99,1046.5].forEach((hz,i)=>{const a=C.createOscillator(),ga=C.createGain();a.type='sine';a.frequency.value=hz;const s0=t+.5+i*.28;
    ga.gain.setValueAtTime(0,s0);ga.gain.linearRampToValueAtTime(.35,s0+.05);ga.gain.exponentialRampToValueAtTime(.001,s0+2.4);a.connect(ga);ga.connect(out);a.start(s0);a.stop(s0+2.5);});
   const b=C.createOscillator(),gb=C.createGain();b.type='triangle';b.frequency.value=1567.98;const s1=t+1.9;gb.gain.setValueAtTime(0,s1);gb.gain.linearRampToValueAtTime(.4,s1+.02);gb.gain.exponentialRampToValueAtTime(.001,s1+3);
   b.connect(gb);gb.connect(out);b.start(s1);b.stop(s1+3.1);setTimeout(()=>{try{C.close();}catch(e){}},5500);}catch(e){}}
 function css(){if(document.getElementById('rtm-clar-css'))return;const st=document.createElement('style');st.id='rtm-clar-css';st.textContent=`
#rtm-clar{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,rgba(120,60,200,.55),rgba(10,4,20,.96) 60%);animation:rcIn .6s ease-out;overflow:hidden;font-family:inherit}
#rtm-clar .rc-card{position:relative;text-align:center;max-width:640px;padding:28px 34px;color:#efe6ff}
#rtm-clar .rc-eye{font-size:96px;line-height:1;filter:drop-shadow(0 0 28px #b07fe0) drop-shadow(0 0 60px #7a3fd0);animation:rcPulse 1.6s ease-in-out infinite}
#rtm-clar .rc-k{letter-spacing:.32em;text-transform:uppercase;font-size:13px;color:#c9a8ff;margin-top:14px}
#rtm-clar h1{font-size:46px;margin:8px 0 6px;color:#fff;text-shadow:0 0 18px #b07fe0,0 0 40px #7a3fd0;animation:rcRise .9s .5s both}
#rtm-clar .rc-what{font-size:22px;color:#E0A33A;font-weight:700;animation:rcRise .9s .8s both}
#rtm-clar p{font-size:17px;line-height:1.45;color:#ddd0f5;animation:rcRise .9s 1.1s both}
#rtm-clar .rc-roll{font-size:13px;color:#a990d0;margin-top:4px}
#rtm-clar button{margin-top:18px;font:700 15px inherit;letter-spacing:.12em;text-transform:uppercase;padding:10px 26px;background:#3a1d63;color:#fff;border:1px solid #b07fe0;cursor:pointer;animation:rcRise .9s 1.5s both}
#rtm-clar .rc-mote{position:absolute;width:6px;height:6px;border-radius:50%;background:#d9b8ff;box-shadow:0 0 10px #b07fe0;animation:rcMote linear infinite;opacity:0}
#rtm-clar .rc-ring{position:absolute;left:50%;top:45%;width:20px;height:20px;margin:-10px;border:1px solid #b07fe0;border-radius:50%;animation:rcRing 2.4s ease-out infinite}
@keyframes rcIn{from{opacity:0}to{opacity:1}}@keyframes rcPulse{50%{transform:scale(1.08)}}
@keyframes rcRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes rcMote{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-70vh)}}
@keyframes rcRing{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(45)}}
#rtm-clar-gm{position:fixed;left:14px;bottom:14px;z-index:8000;width:380px;max-width:calc(100vw - 28px);background:#1b1226;border:1px solid #b07fe0;box-shadow:0 0 24px rgba(176,127,224,.45);padding:12px 14px;color:#eee;font-size:14px;line-height:1.4}
#rtm-clar-gm b.h{display:block;color:#d9b8ff;font-size:15px;margin-bottom:4px}#rtm-clar-gm .muted{color:#a990d0;font-size:12.5px}
#rtm-clar-gm .res{font-size:17px;color:#E0A33A;font-weight:700;margin:4px 0}#rtm-clar-gm select{width:100%;margin:6px 0;background:#120c1a;color:#eee;border:1px solid #6b4a9e;padding:4px}
#rtm-clar-gm .row{display:flex;gap:6px}#rtm-clar-gm button{flex:1;padding:6px 8px;background:#2a1a40;color:#fff;border:1px solid #6b4a9e;cursor:pointer;font-weight:700}
#rtm-clar-gm button.go{background:#5a2f96;border-color:#d9b8ff}#rtm-clar-gm+#rtm-clar-gm{bottom:auto}`;document.head.appendChild(st);}
 function reveal(ch,e){if(showing)return;showing=e.id;css();sound();const g=byKey(e.k)||{};const el=document.createElement('div');el.id='rtm-clar';
  const motes=Array.from({length:40},(_,i)=>`<span class="rc-mote" style="left:${Math.random()*100}%;bottom:${-5+Math.random()*30}%;animation-duration:${3+Math.random()*4}s;animation-delay:${Math.random()*3}s"></span>`).join('');
  el.innerHTML=`${motes}<span class="rc-ring"></span><span class="rc-ring" style="animation-delay:1.2s"></span><div class="rc-card"><div class="rc-eye">👁</div><div class="rc-k">The Vial of Pure Clarity</div>
   <h1>${esc(g.n||'Clarity')}</h1><div class="rc-what">${esc(what(e))}</div><p>${esc(text(e))}</p>
   <div class="rc-roll">${esc(String(ch.src.name||'').split(',')[0])} · d20: ${e.roll} · permanent</div><button type="button">It is done</button></div>`;
  el.querySelector('button').onclick=()=>{markSeen(e.id);el.remove();showing=null;};document.body.appendChild(el);}
 function playerTick(){if(typeof S==='undefined'||S.view!=='sheet'||typeof cur!=='function')return;const ch=cur();if(!ch||!ch.state)return;
  const e=(ch.state.clarity||[]).find(x=>x.status==='confirmed'&&!seen(x.id)&&Date.now()-(x.ok||x.at||0)<6*3600e3);if(e)reveal(ch,e);}

 /* ---------- GM screen ---------- */
 const told=new Set();let gmBusy=false;
 function gmTick(){if(typeof G==='undefined'||!G.allChars)return;css();
  const pend=[];G.allChars.forEach(r=>{const st=(r.data&&r.data.state)||{};(st.clarity||[]).forEach(e=>{if(e.status==='pending')pend.push({r,e});});});
  let box=document.getElementById('rtm-clar-gm');
  if(!pend.length){if(box)box.remove();return;}
  const {r,e}=pend[0];const s=r.data.src||{};const nm=String(s.name||'?').split(',')[0];
  if(!told.has(e.id)){told.add(e.id);try{toast(`🔮 ${nm} drank a Vial of Pure Clarity: ${what(e)} (d20 ${e.roll}). Confirm it bottom-left.`,true);}catch(x){}}
  const key=e.id+'|'+e.k+'|'+(e.ab||'')+'|'+e.roll+'|'+gmBusy;if(box&&box.dataset.key===key)return;
  if(!box){box=document.createElement('div');box.id='rtm-clar-gm';document.body.appendChild(box);}box.dataset.key=key;
  const g=byKey(e.k)||{};const opts=options(s,r.data.state);const curV=e.ab&&(e.k==='plus1'||e.k==='plus2'||e.k==='save')?e.k+':'+e.ab:e.k;
  box.innerHTML=`<b class="h">🔮 ${esc(nm)} drank the Vial of Pure Clarity</b>
   <div class="muted">d20: ${e.first?`${e.first} (already had it, rerolled) → `:''}${e.roll}${pend.length>1?` · ${pend.length-1} more waiting`:''}</div>
   <div class="res">${esc(what(e))}</div><div class="muted">${esc(g.label?'':g.t||'')}</div>
   <select data-c="pick">${opts.map(o=>`<option value="${esc(o.v)}" ${o.v===curV?'selected':''} ${o.off?'disabled':''}>${esc(o.l)}</option>`).join('')}</select>
   <div class="row"><button data-c="reroll" ${gmBusy?'disabled':''}>🎲 Reroll</button><button class="go" data-c="ok" ${gmBusy?'disabled':''}>✓ Confirm</button></div>
   <div class="muted" style="margin-top:6px">Confirm writes it to the sheet and plays the reveal on ${esc(nm)}'s screen.</div>`;
  box.querySelector('[data-c=reroll]').onclick=()=>gmSet(r.id,e.id,d=>{const n=roll(d.src,Object.assign({},d.state,{clarity:(d.state.clarity||[]).filter(x=>x.id!==e.id)}));delete n.first;return n;});
  box.querySelector('[data-c=pick]').onchange=ev=>{const[k,ab]=ev.target.value.split(':');const gg=byKey(k);gmSet(r.id,e.id,()=>({k,ab:ab||undefined,roll:gg.r}));};
  box.querySelector('[data-c=ok]').onclick=()=>gmSet(r.id,e.id,null,true);}
 function gmSet(charId,eid,fn,confirm){if(gmBusy)return;gmBusy=true;gmTick();
  pcWrite(charId,d=>{d.state=d.state||{};const L=d.state.clarity||[];const e=L.find(x=>x.id===eid);if(!e||e.status!=='pending')return;
   if(fn){const n=fn(d);delete e.first;delete e.ab;Object.assign(e,n);if(n.ab===undefined)delete e.ab;}
   if(confirm){apply(d,e);e.status='confirmed';e.ok=Date.now();}},confirm?'Confirmed. The sheet is updated and the reveal is playing on their screen.':null);
  setTimeout(()=>{gmBusy=false;gmTick();},900);}

 const isGM=typeof G!=='undefined'&&typeof pcWrite==='function';
 setInterval(isGM?gmTick:playerTick,1000);
 window.RTM_CLARITY={drink,roll,apply,options,BOONS,STAT,byKey,what,reveal,isVial:it=>!!it&&/^vial of pure clarity$/i.test(String(it.name||'').trim())};
})();
