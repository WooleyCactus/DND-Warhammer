/* Rogue Trader Manifest — Vox: in-world transmissions the GM pushes to players.
   Loaded by index.html and map.html.
   A new vox takes over the screen: static, a ringing tone, the sender's vox pict (if one exists) and an
   "Accept transmission" button. The message then plays in the same frame. Older unread ones (missed while
   away) wait in a smaller banner instead of ringing. The sheet's Vox tab is the history.

   Who is listening on this device:
   - a player: their own sheet (claimed on this device) when it's open in index.html (window.RTMVoxFocus),
     remembered in rtm.vox.me.<PARTY>, so private vox reach them even if they never picked a role on the
     map; otherwise the role picked on the map, rtm.map.role.<PARTY> (same as polls);
   - the GM: whichever sheet he has open (GM-run companions, the test character).
   A GM device with no sheet open never rings: he sent it.

   Vox picts: public bucket "vox-portraits", listed by vox_portraits() (supabase/vox_portraits.sql).
   File named by the speaker as written in "From", e.g. gaius.png, captain-talia.png, deacon-morrow.png.
   A file fits when any of its name words (3+ letters) is in the From name, so "Dask" finds corvin-dask and
   "Captain Talia" finds talia-voss; more matching words wins ("Lucan Vell" beats dario-vell). */
(function(){
 if(/[?&]embed=1/.test(location.search))return;            // the GM screen's embedded map
 const URL='https://xpljuyatduvrbhiwfbwn.supabase.co',KEY='sb_publishable_zU8au39xaYFxmL3cZH09gQ_w95iJkD5',
  LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3/dist/umd/supabase.js',BUCKET='vox-portraits';
 const RING_WINDOW=20*60*1000;                              // older unread vox don't ring, they wait in the banner
 const get=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
 const put=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
 const norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^(.{4})(.+)$/,'$1-$2').slice(0,9);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const code=()=>{const c=norm(get('rtm.party.code'));return c.length===9?c:'';};
 const role=()=>{const c=code();return c?get('rtm.map.role.'+c)||'':'';};
 const isGM=()=>role()==='gm';
 const focus=()=>{const c=code();if(!c)return'';let f=null;try{f=window.RTMVoxFocus&&window.RTMVoxFocus();}catch(e){}f=f?String(f):'';
  if(isGM())return f;                                       // GM: only the sheet he has open
  if(f&&get('rtm.key.'+c+'.'+f)){if(get('rtm.vox.me.'+c)!==f)put('rtm.vox.me.'+c,f);return f;}   // a player on their own sheet
  const r=role();return r&&r!=='gm'?r:(get('rtm.vox.me.'+c)||'');};
 const seenKey=f=>'rtm.vox.seen.'+code()+'.'+(f||'party');
 const seen=f=>{try{return new Set(JSON.parse(get(seenKey(f))||'[]'));}catch(e){return new Set();}};
 const markSeen=(ids,f)=>{const s=seen(f);ids.forEach(i=>s.add(i));put(seenKey(f),JSON.stringify([...s].slice(-400)));};
 let client=null,chan=null,chanCode='',msgs=[],busy=false,queue=[],showing=null,first=true,lastFocus=null,again=false;

 function load(){return new Promise((ok,no)=>{if(window.supabase)return ok();const s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
 async function ready(){
  const c=code();if(!c)return false;try{await load();}catch(e){return false;}
  client=client||window.supabase.createClient(URL,KEY,{auth:{persistSession:false}});
  if(!picts)loadPicts();
  if(chanCode!==c){if(chan)try{client.removeChannel(chan);}catch(e){}
   chanCode=c;chan=client.channel('vox-'+c.replace('-',''),{config:{broadcast:{self:false}}})
    .on('broadcast',{event:'vox'},({payload})=>{const f=focus();if(!payload)return;const all=!payload.chars||!payload.chars.length;
     if(isGM()?f&&(all||payload.chars.includes(f)):(all||(f&&payload.chars.includes(f))))check(true);}).subscribe();}
  return true;
 }
 async function check(live){
  if(busy){if(live)again=true;return;}
  const f=focus(),gm=isGM();
  if(f!==lastFocus){queue=[];if(!showing)rm('rtm-vox-b');first=true;lastFocus=f;}
  if(gm&&!f){msgs=[];fab();return;}
  if(!await ready())return;busy=true;
  try{let data,error;const c=code();
   if(gm){({data,error}=await client.rpc('vox_list',{p_party:c,p_pin:get('rtm.map.pin.'+c)}));
    if(!error)data=(data||[]).filter(v=>!v.chars||!v.chars.length||v.chars.includes(f)).map(v=>({id:v.id,data:v.data,created_at:v.created_at,private:!!(v.chars&&v.chars.length)})).reverse();}
   else ({data,error}=await client.rpc('vox_mine',{p_party:c,p_char:f||null,p_pin:f?get('rtm.key.'+c+'.'+f):null}));
   if(!error&&focus()===f){msgs=data||[];
    // A GM opening a sheet for the first time on this device starts with everything already read: no flood of old vox.
    if(gm&&first&&get(seenKey(f))==null)markSeen(msgs.map(x=>x.id),f);
    const s=seen(f);const fresh=msgs.filter(x=>!s.has(x.id)&&!queue.some(q=>q.id===x.id)&&!(showing&&showing.id===x.id));
    fresh.forEach(x=>{x.ring=live||(Date.now()-new Date(x.created_at).getTime()<RING_WINDOW);});
    queue.push(...fresh);first=false;}}catch(e){}
  busy=false;fab();
  if(!showing){const r=queue.find(q=>q.ring);if(r)incoming(r);else banner();}
  if(again){again=false;check(true);}
 }

 /* ---------- vox picts (green pict-feed portraits) ---------- */
 let picts=null,pictLoading=false;
 const pn=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(.)\1+/g,'$1');
 const words=s=>pn(s).split(/[^a-z0-9]+/).filter(Boolean);
 async function loadPicts(){if(pictLoading||!client)return;pictLoading=true;
  try{const[{data,error}]=await Promise.all([client.rpc('vox_portraits'),RTM_PICS.ready]);if(error)throw error;picts={};
   (data||[]).forEach(f=>{const m=String(f).match(/^(.+)\.(webp|png|jpe?g)$/i);if(m)picts[m[1].toLowerCase()]=RTM_PICS.small(URL+'/storage/v1/object/public/'+BUCKET+'/'+encodeURIComponent(f));});
   Object.values(picts).forEach(u=>{const i=new Image();i.decoding='async';i.src=u;});   // warm the cache so the pict is there when it rings
  }catch(e){picts={};}
  try{window.dispatchEvent(new Event('rtm-vox-picts'));}catch(e){}}
 function pict(from){if(!picts)return null;const have=new Set(words(from));if(!have.size)return null;let best=null,score=0,bestLen=99;
  for(const k in picts){const w=words(k);const s=w.filter(x=>x.length>2&&have.has(x)).length;if(s>score||(s===score&&s&&w.length<bestLen)){score=s;best=picts[k];bestLen=w.length;}}
  return best;}

 /* ---------- sound + buzz ---------- */
 let ac=null;document.addEventListener('pointerdown',()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();}catch(e){}},{passive:true});
 function noise(t,len,hz,vol){const n=Math.floor(ac.sampleRate*len);const b=ac.createBuffer(1,n,ac.sampleRate);const d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const src=ac.createBufferSource();src.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=hz;f.Q.value=.7;const g=ac.createGain();g.gain.value=vol;src.connect(f).connect(g).connect(ac.destination);src.start(t);}
 function tone(t,hz,len,vol,type){const o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02);}
 function ring(){try{navigator.vibrate&&navigator.vibrate([90,50,90,50,220]);}catch(e){}
  if(!ac)return;try{const t=ac.currentTime;noise(t,.45,1600,.28);tone(t+.1,55,.5,.12,'sawtooth');            // static crack + a low thrum
   [740,555,740,555].forEach((hz,i)=>tone(t+.5+i*.16,hz,.12,.07));}catch(e){}}
 function hiss(){if(!ac)return;try{noise(ac.currentTime,.25,2400,.18);}catch(e){}}
 let ringT=0;
 function ringLoop(){clearInterval(ringT);let n=0;ring();ringT=setInterval(()=>{if(++n>=5||!document.querySelector('#rtm-vox.ringing')){clearInterval(ringT);return;}ring();},2200);}

 /* ---------- look ---------- */
 const css=`
 #rtm-vox-b{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:60;background:#0b150c;border:1px solid #3f8f4a;color:#9BF0A6;padding:12px 16px;font:700 14px 'Share Tech Mono',ui-monospace,Menlo,monospace;letter-spacing:.08em;box-shadow:0 0 0 1px #000,0 8px 30px rgba(0,0,0,.7),0 0 18px rgba(80,220,110,.35);cursor:pointer;display:flex;gap:10px;align-items:baseline;animation:rtmvp 1.6s ease-in-out infinite}
 #rtm-vox-b .vx-all{margin-left:10px;background:none;border:1px solid #3f8f4a;color:#9BF0A6;font:700 13px 'Share Tech Mono',monospace;padding:1px 7px;cursor:pointer}#rtm-vox-b .vx-all:hover{background:#163a1b}
 #rtm-vox-b small{font-weight:400;color:#6fbf7a;letter-spacing:.02em;white-space:nowrap}
 #rtm-vox-b>span{white-space:nowrap}
 @keyframes rtmvp{50%{box-shadow:0 0 0 1px #000,0 8px 30px rgba(0,0,0,.7),0 0 28px rgba(80,220,110,.7)}}

 #rtm-vox{position:fixed;inset:0;z-index:61;display:grid;place-items:center;padding:18px;background:radial-gradient(ellipse at center,rgba(6,24,10,.86) 0%,rgba(1,5,2,.97) 75%);font:15px/1.5 'Share Tech Mono',ui-monospace,Menlo,monospace;color:#9BF0A6;overflow:auto}
 #rtm-vox canvas.snow{position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:.13;pointer-events:none;mix-blend-mode:screen}
 #rtm-vox:before{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 1px,transparent 1px 3px);z-index:1}
 #rtm-vox:after{content:'';position:fixed;left:0;right:0;height:22vh;top:-22vh;pointer-events:none;z-index:1;background:linear-gradient(180deg,transparent,rgba(120,255,150,.06),transparent);animation:rtmroll 5.5s linear infinite}
 @keyframes rtmroll{to{top:110vh}}
 #rtm-vox.enter .frame{animation:rtmin .55s steps(6) both}
 #rtm-vox.ringing.enter{animation:rtmshake .5s .05s both}
 @keyframes rtmin{0%{opacity:0;transform:scaleY(.02) scaleX(1.2);filter:brightness(4)}40%{opacity:1;transform:scaleY(.06) scaleX(1);filter:brightness(3)}70%{transform:scaleY(1.04)}100%{transform:none;filter:none}}
 @keyframes rtmshake{0%,100%{transform:none}20%{transform:translate(-7px,3px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-4px,2px)}80%{transform:translate(3px,-1px)}}
 #rtm-vox .frame{position:relative;z-index:2;width:min(880px,100%);background:linear-gradient(180deg,#0a130b,#050a06);border:1px solid #2f6b38;outline:1px solid #000;box-shadow:0 0 0 4px #121612,0 0 0 5px #3a3a2c,0 0 60px rgba(70,200,100,.22),0 30px 80px rgba(0,0,0,.85),inset 0 0 80px rgba(0,0,0,.7);padding:22px 24px}
 #rtm-vox .frame:before,#rtm-vox .frame:after{content:'';position:absolute;width:18px;height:18px;border:2px solid #6b6446;opacity:.8}
 #rtm-vox .frame:before{left:-6px;top:-6px;border-right:0;border-bottom:0}
 #rtm-vox .frame:after{right:-6px;bottom:-6px;border-left:0;border-top:0}
 #rtm-vox .hd{display:flex;justify-content:space-between;gap:12px;font-size:11px;letter-spacing:.22em;color:#5fae6b;text-transform:uppercase;border-bottom:1px solid #1d3f22;padding-bottom:8px}
 #rtm-vox .hd .live{color:#C8FFD0;animation:rtmblink 1s steps(2) infinite}
 @keyframes rtmblink{50%{opacity:.25}}
 #rtm-vox .grid{display:grid;grid-template-columns:240px minmax(0,1fr);gap:22px;margin-top:16px;align-items:start}
 @media (max-width:640px){#rtm-vox .grid{grid-template-columns:1fr}#rtm-vox .pict{width:min(240px,70vw);margin:0 auto}}
 #rtm-vox .pict{position:relative;aspect-ratio:1;background:#020603;border:1px solid #2f6b38;box-shadow:0 0 0 3px #0b0f0b,0 0 0 4px #3a3a2c,inset 0 0 40px rgba(0,0,0,.9);overflow:hidden}
 #rtm-vox .pict img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(1) hue-rotate(70deg) saturate(2.2) brightness(.95) contrast(1.15);animation:rtmpict 3.2s steps(1) infinite}
 #rtm-vox .pict.raw img{filter:none}
 @keyframes rtmpict{0%{opacity:1;transform:none}91%{opacity:.75;transform:translateX(3px) skewX(-2deg)}93%{opacity:1;transform:none}96%{opacity:.55;transform:translateY(-2px)}97%{opacity:1;transform:none}}
 #rtm-vox .pict:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.65));pointer-events:none}
 #rtm-vox .pict canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:.28;mix-blend-mode:screen}
 #rtm-vox .pict .nofeed{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font-size:11px;letter-spacing:.2em;color:#4f9a5a}
 #rtm-vox .pict .nofeed i{display:block;width:96px;height:96px;margin:0 auto 10px;border-radius:50%;border:1px solid #2f6b38;box-shadow:0 0 0 12px rgba(47,107,56,.15),0 0 0 26px rgba(47,107,56,.07);animation:rtmping 1.8s ease-out infinite}
 @keyframes rtmping{0%{box-shadow:0 0 0 0 rgba(95,208,110,.45),0 0 0 0 rgba(95,208,110,.25)}100%{box-shadow:0 0 0 22px rgba(95,208,110,0),0 0 0 44px rgba(95,208,110,0)}}
 #rtm-vox .sig{display:flex;gap:3px;align-items:flex-end;height:16px;margin-top:10px}
 #rtm-vox .sig b{width:6px;background:#3f8f4a;animation:rtmsig 1.1s ease-in-out infinite}
 #rtm-vox .sig b:nth-child(1){height:30%}#rtm-vox .sig b:nth-child(2){height:50%;animation-delay:.15s}#rtm-vox .sig b:nth-child(3){height:70%;animation-delay:.3s}#rtm-vox .sig b:nth-child(4){height:90%;animation-delay:.45s}#rtm-vox .sig b:nth-child(5){height:100%;animation-delay:.6s}
 @keyframes rtmsig{50%{background:#9BF0A6;opacity:.4}}
 #rtm-vox .cap{font-size:11px;letter-spacing:.2em;color:#4f9a5a;margin-top:8px;text-transform:uppercase;text-align:center}
 #rtm-vox .ttl{font-size:12px;letter-spacing:.32em;color:#5fae6b;text-transform:uppercase}
 #rtm-vox h2{font:700 clamp(22px,3.4vw,34px)/1.15 'Share Tech Mono',ui-monospace,monospace;margin:6px 0 4px;color:#D6FFDC;letter-spacing:.05em;text-shadow:0 0 12px rgba(120,255,150,.45)}
 #rtm-vox .sub{color:#6fbf7a;font-size:13px}
 #rtm-vox .sub em{font-style:normal;color:#C8FFD0}
 #rtm-vox .body{white-space:pre-wrap;min-height:5em;margin-top:14px;font-size:17px;line-height:1.55;color:#B6F8BF;text-shadow:0 0 6px rgba(120,255,150,.25);max-height:52vh;overflow:auto}
 #rtm-vox .body.static{animation:rtmflk .18s steps(2) infinite}
 @keyframes rtmflk{50%{opacity:.82}}
 #rtm-vox .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}
 #rtm-vox button{font:700 13px 'Share Tech Mono',ui-monospace,monospace;letter-spacing:.08em;padding:9px 14px;border:1px solid #3f8f4a;background:#123a19;color:#C8FFD0;cursor:pointer;text-transform:uppercase}
 #rtm-vox button:hover{background:#185022}
 #rtm-vox button.ghost{background:transparent;color:#6fbf7a}
 #rtm-vox button.accept{font-size:17px;padding:14px 22px;letter-spacing:.16em;background:#0f3a17;border-color:#5fd06e;animation:rtmacc 1.1s ease-in-out infinite}
 @keyframes rtmacc{50%{box-shadow:0 0 0 1px #5fd06e,0 0 26px rgba(95,208,110,.6);background:#175a22}}
 #rtm-vox .hint{font-size:11px;color:#3f7a49;letter-spacing:.12em;margin-top:10px;text-align:right}
 #rtm-vox .log{display:flex;flex-direction:column;gap:10px;margin-top:14px;max-height:60vh;overflow:auto}
 #rtm-vox .log .it{display:flex;gap:10px;border:1px solid #1f4a26;padding:9px 10px;cursor:pointer}
 #rtm-vox .log .it:hover{border-color:#3f8f4a}
 #rtm-vox .log .it.new{border-color:#5fd06e}
 #rtm-vox .log .it img{width:44px;height:44px;object-fit:cover;flex:none;filter:sepia(1) hue-rotate(70deg) saturate(2) brightness(.9);border:1px solid #2f6b38}
 #rtm-vox .log .it b{color:#C8FFD0}
 #rtm-vox .log .it p{margin:4px 0 0;color:#86d892;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 @media (prefers-reduced-motion:reduce){#rtm-vox *,#rtm-vox,#rtm-vox:after{animation:none!important}}
 #rtm-voxfab{position:fixed;left:14px;bottom:calc(max(14px,env(safe-area-inset-bottom)) + var(--rtm-fab-lift,0px));z-index:38;background:#0b150c;border:1px solid #3f8f4a;color:#9BF0A6;padding:9px 12px;font:700 13px 'Share Tech Mono',ui-monospace,monospace;letter-spacing:.06em;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.6)}
 #rtm-voxfab i{font-style:normal;background:#7a1d1f;color:#f3e3c8;padding:1px 6px;margin-left:6px}`;
 function host(id){if(!document.getElementById('rtm-vox-css')){const st=document.createElement('style');st.id='rtm-vox-css';st.textContent=css;document.head.appendChild(st);}
  let el=document.getElementById(id);if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el);}return el;}
 const rm=id=>{const el=document.getElementById(id);if(el)el.remove();};
 const when=t=>{try{return new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});}catch(e){return'';}};
 const STY={clear:'CLEAR CHANNEL',static:'HEAVY INTERFERENCE',cipher:'ENCRYPTED'};

 // Animated snow on canvases: one full-screen, one over the pict.
 let snowT=0;
 function snow(){cancelAnimationFrame(snowT);let last=0;const tick=ts=>{const h=document.getElementById('rtm-vox');if(!h)return;
   if(ts-last>55){last=ts;h.querySelectorAll('canvas').forEach(c=>{const x=c.getContext('2d');const w=c.width,hh=c.height;const im=x.createImageData(w,hh);const d=im.data;
    for(let i=0;i<d.length;i+=4){const v=Math.random()*255|0;d[i]=v*.45;d[i+1]=v;d[i+2]=v*.55;d[i+3]=255;}x.putImageData(im,0,0);});}
   snowT=requestAnimationFrame(tick);};snowT=requestAnimationFrame(tick);}
 function pictBox(from,cap){const u=pict(from);
  return`<div><div class="pict">${u?`<img src="${esc(u)}" alt="">`:`<div class="nofeed"><div><i></i>NO PICT-FEED</div></div>`}<canvas width="80" height="80"></canvas></div>
   <div class="sig"><b></b><b></b><b></b><b></b><b></b></div><div class="cap">${esc(cap)}</div></div>`;}
 function overlay(cls,html){const h=host('rtm-vox');h.className=cls+' enter';
  h.innerHTML=`<canvas class="snow" width="200" height="120"></canvas><div class="frame" role="dialog" aria-modal="true" aria-label="Vox transmission">${html}</div>`;
  snow();setTimeout(()=>{h.classList.remove('enter');},700);return h;}

 function banner(){const q=queue[0];if(!q||showing){rm('rtm-vox-b');return;}const d=q.data||{};
  const b=host('rtm-vox-b');b.innerHTML=`<span>+++ INCOMING VOX${queue.length>1?' ('+queue.length+')':''} +++</span><small>${esc(d.from||'Unknown source')} · tap to open</small><button class="vx-all" title="Dismiss ${queue.length>1?'all '+queue.length:'it'}. They stay in the Vox log." aria-label="Dismiss">✕</button>`;
  b.onclick=e=>{if(e.target.closest('.vx-all')){e.stopPropagation();dismissAll();return;}open(queue[0]);};}
 function fab(){const c=code();if(!c||!msgs.length||(isGM()&&!focus())){rm('rtm-voxfab');return;}const s=seen(focus());const n=msgs.filter(x=>!s.has(x.id)).length;
  const f=host('rtm-voxfab');f.innerHTML=`Vox log${n?`<i>${n}</i>`:''}`;f.onclick=log;}

 // Text effects: static garbles characters and then clears; cipher stays scrambled until "Decrypt".
 const GL='▒░▓#%&@$*/\\|';
 function scramble(t,p){return[...t].map(ch=>/\s/.test(ch)||Math.random()>p?ch:GL[Math.floor(Math.random()*GL.length)]).join('');}
 let fx=0;
 function play(el,text,style){clearInterval(fx);let i=0;const step=Math.max(1,Math.round(text.length/90));
  if(style==='cipher'){el.textContent=scramble(text,.85);fx=setInterval(()=>{el.textContent=scramble(text,.85);},140);return;}
  fx=setInterval(()=>{i=Math.min(text.length,i+step);const shown=text.slice(0,i);el.textContent=style==='static'?scramble(shown,.12)+(i<text.length?'▌':''):shown+(i<text.length?'▌':'');
   if(i>=text.length){clearInterval(fx);if(style==='static'){let k=0;fx=setInterval(()=>{k++;el.textContent=scramble(text,.12/k);if(k>5){clearInterval(fx);el.textContent=text;el.classList.remove('static');}},160);}}},30);}

 // Step 1: it rings. The whole screen is taken until the player accepts it or puts it off.
 function incoming(m){showing=m;rm('rtm-vox-b');const d=m.data||{};const st=d.style||'clear';
  overlay('ringing',`<div class="hd"><span class="live">● Incoming transmission</span><span>${esc(STY[st]||STY.clear)}</span></div>
   <div class="grid">${pictBox(d.from,'Acquiring signal…')}
    <div><div class="ttl">+++ Vox-link request +++</div><h2>${esc(d.from||'Unknown source')}</h2>
     <div class="sub">${m.private?'<em>Tight-beam. Only you are receiving this.</em>':'Open channel. The whole party is receiving this.'}</div>
     <div class="body static" id="rtm-vox-t" aria-hidden="true"></div>
     <div class="row">${queue.filter(q=>q.id!==m.id).length?`<button class="ghost" data-v="all" title="Skip every waiting transmission. They stay in the Vox log.">Dismiss all (${queue.filter(q=>q.id!==m.id).length+1})</button>`:''}<button class="ghost" data-v="later">Later</button><button class="accept" data-v="accept">Accept transmission</button></div>
     <div class="hint">ENTER to accept · ESC for later</div></div></div>`);
  const el=document.getElementById('rtm-vox-t');clearInterval(fx);const junk='.'.repeat(140);fx=setInterval(()=>{el.textContent=scramble(junk,.5);},90);
  ringLoop();setTimeout(()=>{const a=document.querySelector('#rtm-vox .accept');a&&a.focus({preventScroll:true});},60);}

 // Step 2: the message plays.
 function open(m){if(!m)return;showing=m;queue=queue.filter(q=>q.id!==m.id);markSeen([m.id],focus());rm('rtm-vox-b');clearInterval(ringT);fab();hiss();
  const d=m.data||{};const st=d.style||'clear';
  overlay('open',`<div class="hd"><span>${esc(STY[st]||STY.clear)}${m.private?' · only you received this':''}</span><span>${esc(when(m.created_at))}</span></div>
   <div class="grid">${pictBox(d.from,st==='cipher'?'Signal encrypted':'Link established')}
    <div><div class="ttl">+++ Transmission +++</div><h2>${esc(d.from||'Unknown source')}</h2>
     <div class="body ${st==='static'?'static':''}" id="rtm-vox-t"></div>
     <div class="row">${st==='cipher'?'<button data-v="dec">Decrypt</button>':''}<button class="ghost" data-v="log">Vox log</button>${queue.length?`<button class="ghost" data-v="all" title="Close this and skip the ${queue.length} still waiting. They stay in the Vox log.">Dismiss all</button>`:''}<button data-v="close">${queue.length?'Next ▸':'Close'}</button></div></div></div>`);
  play(document.getElementById('rtm-vox-t'),String(d.text||''),st);
  setTimeout(()=>{const b=document.querySelector('#rtm-vox [data-v="close"]');b&&b.focus({preventScroll:true});},60);}
 function log(){showing={id:'_log'};clearInterval(fx);clearInterval(ringT);const s=seen(focus());const list=[...msgs].reverse();
  overlay('log',`<div class="hd"><span>Vox log · ${esc(code())}</span><span>${list.length} message${list.length===1?'':'s'}</span></div><h2>Recorded transmissions</h2>
   <div class="log">${list.map(x=>{const d=x.data||{};const u=pict(d.from);return`<div class="it ${s.has(x.id)?'':'new'}" data-id="${esc(x.id)}">${u?`<img src="${esc(u)}" alt="">`:''}<div><b>${esc(d.from||'Unknown source')}</b> <span style="color:#5fae6b;font-size:12px">${esc(when(x.created_at))}${x.private?' · private':''}</span><p>${esc(d.style==='cipher'?scramble(String(d.text||''),.85):d.text||'')}</p></div></div>`;}).join('')||'<p>No transmissions yet.</p>'}</div>
   <div class="row"><button data-v="close">Close</button></div>`);}
 function close(){clearInterval(fx);clearInterval(ringT);cancelAnimationFrame(snowT);
  const r=queue.find(q=>q.ring);if(r){incoming(r);return;}if(queue.length){open(queue[0]);return;}
  showing=null;rm('rtm-vox');banner();fab();}
 // Dismiss all: everything waiting (and the one on screen) counts as seen and the screen clears. The Vox log still has them all.
 function dismissAll(){clearInterval(fx);clearInterval(ringT);cancelAnimationFrame(snowT);const ids=queue.map(q=>q.id);if(showing&&showing.id&&showing.id!=='_log')ids.push(showing.id);
  markSeen(ids,focus());queue=[];showing=null;rm('rtm-vox');rm('rtm-vox-b');fab();}
 function later(){const m=showing;clearInterval(fx);clearInterval(ringT);cancelAnimationFrame(snowT);
  queue.forEach(q=>q.ring=false);if(m&&!queue.some(q=>q.id===m.id))queue.unshift(m);showing=null;rm('rtm-vox');banner();fab();}

 document.addEventListener('click',e=>{const h=document.getElementById('rtm-vox');if(!h||!h.contains(e.target))return;
  // Clicking outside the transmission panel gets you back to the app: a ringing call waits (Later), anything else is dismissed.
  if(!e.target.closest('.frame')){h.classList.contains('ringing')?later():dismissAll();return;}
  const it=e.target.closest('.it');if(it){const m=msgs.find(x=>x.id===it.dataset.id);if(m)open(m);return;}
  const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;
  if(v==='accept'){open(showing);return;}
  if(v==='later'){later();return;}
  if(v==='all'){dismissAll();return;}
  if(v==='dec'){const m=showing;const el=document.getElementById('rtm-vox-t');if(m&&el){clearInterval(fx);let k=0;const t=String((m.data||{}).text||'');fx=setInterval(()=>{k++;el.textContent=scramble(t,.85/k);if(k>7){clearInterval(fx);el.textContent=t;}},140);}b.remove();return;}
  if(v==='log'){log();return;}
  if(v==='close')close();
 });
 document.addEventListener('keydown',e=>{const h=document.getElementById('rtm-vox');if(!h)return;
  if(e.key==='Escape'){e.preventDefault();h.classList.contains('ringing')?later():close();}
  else if(e.key==='Enter'&&h.classList.contains('ringing')){e.preventDefault();open(showing);}},true);

 // The sheet's Vox tab replays a message through here.
 function replay(id){const m=msgs.find(x=>x.id===id);if(m){open(m);return true;}return false;}
 function show(m){if(m&&m.data)open(m);}
 window.RTMVox={check,log,replay,show,pict,get pictsLoaded(){return!!picts;}};
 setInterval(()=>{if(document.visibilityState==='visible')check();},30000);
 setInterval(()=>{if(focus()!==lastFocus)check();},1500);          // switching sheets changes who is listening
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});
 window.addEventListener('storage',e=>{if(e.key&&/^rtm\.(party|map\.role|map\.pin|key)/.test(e.key))check();});
 setTimeout(check,1200);
})();
