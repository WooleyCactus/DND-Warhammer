/* Rogue Trader Manifest: how a person the party has met looks in the players' Codex.
 * Shared by the player sheet's Codex tab (codex-player.js) and the GM Codex's NPCs view (gm.html, "As players see it"),
 * so the GM's player view is always exactly what players get. It only ever receives the PUBLIC record
 * (gm.html pubNpc -> codex_known.data.npcs, fields listed in knowledge.js): never the secret, GM notes or stats.
 *   RTM_PEOPLE.groups(list)    -> [[place, people]] in the players' order
 *   RTM_PEOPLE.tile(...)       -> one picture tile (also used for the Bestiary)
 *   RTM_PEOPLE.card(p,{pic,close,foot}) -> the right-hand card. close = attributes for the ✕ button ('' = no button).
 * The card also uses knowledge.js's .kw-* styles: call RTM_KNOW.css() and RTM_PEOPLE.css() first.
 */
(function(){
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
 function tile(act,id,name,sub,pic,ph,sel,nw){return `<button class="cdx-t${sel?' sel':''}${nw?' cdx-new':''}" data-act="${act}" data-id="${esc(id)}"><span class="cdx-tp">${nw?'<span class="cdx-nb">New</span>':''}${pic?`<img src="${esc(pic)}" alt="" loading="lazy">`:`<span class="ph">${esc(ph)}</span>`}</span><span class="cdx-tn"><b>${esc(name)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span></button>`;}
 function card(p,o){o=o||{};const u=o.pic;
  return `<div class="kw-box" role="dialog" aria-label="${esc(p.n)}">${o.close?`<button class="kw-x" ${o.close} aria-label="Close" title="Close">✕</button>`:''}
    <div class="kw-pic">${u?`<img src="${esc(u)}" alt="${esc(p.n)}" decoding="async">`:`<span class="ph cdx-ini">${esc(initials(p.n))}</span>`}</div>
    <div class="kw-txt"><h2 class="kw-nm">${esc(p.n)}</h2><div class="kw-sub">${[p.role,p.fac].filter(Boolean).map(esc).join(' · ')||'&nbsp;'}</div>
     ${p.look?`<p class="kw-desc">${esc(p.look)}</p>`:''}
     <h3 class="kw-h">What you know</h3>${p.know?`<p class="kw-lore" style="white-space:pre-line">${esc(p.know)}</p>`:`<p class="kw-none">Little more than a name and a face.</p>`}
     ${p.st&&p.st.length?`<h3 class="kw-h">Their story so far</h3>${p.st.map(z=>`<div class="cdx-st">${z.t?`<b>${esc(z.t)}</b>`:''}<p class="kw-lore" style="white-space:pre-line">${esc(z.x)}</p></div>`).join('')}`:''}
     ${quests(p.q)}
     <div class="kw-foot">${esc(o.foot||'The GM adds what you learn.')}</div></div></div>`;}

 const CSS=`
 .cdx-tt{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
 .cdx-t{display:flex;flex-direction:column;padding:0;text-align:left;cursor:pointer;background:#0b0a08;border:1px solid var(--line,#3B3229);box-shadow:0 2px 0 #000;color:#E8DEC6;font:inherit;transition:border-color .15s}
 .cdx-t:hover{border-color:#7A5C1E}.cdx-t.sel{border-color:#C8A24A;box-shadow:0 0 0 1px #C8A24A,0 2px 0 #000}
 .cdx-tp{position:relative;display:grid;place-items:center;aspect-ratio:1/1;overflow:hidden;background:radial-gradient(circle at 50% 42%,rgba(120,26,22,.35),transparent 68%),#0b0a08;border-bottom:1px solid var(--line,#3B3229)}
 .cdx-tp img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 .cdx-tp .ph{font:700 40px var(--f-caps,Cinzel,serif);color:#6f6656;opacity:.7}
 .cdx-tp::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 30px rgba(0,0,0,.8);pointer-events:none}
 .cdx-tn{display:flex;flex-direction:column;gap:1px;padding:7px 9px 9px}.cdx-tn b{font:700 14px/1.2 var(--f-caps,Cinzel,serif);color:#EBCB7A;letter-spacing:.02em;word-break:normal;overflow-wrap:normal}
 .cdx-tn small{font-size:12px;color:#A0957D;line-height:1.25}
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
 .cdx-ini{font:700 90px var(--f-caps,Cinzel,serif)!important;opacity:.3!important}`;
 function css(){if(document.getElementById('ppl-css'))return;const s=document.createElement('style');s.id='ppl-css';s.textContent=CSS;document.head.appendChild(s);}
 window.RTM_PEOPLE={groups,tile,card,initials,css};
})();
