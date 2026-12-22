/* Installed app (Add to Home Screen). Two installs share these files: the sheets (manifest.webmanifest) and the GM screen (gm.webmanifest).
   There is no service worker on purpose: nothing is stored offline, so an installed copy can't get stuck on an old version.
   An installed app has no reload button and iOS keeps the page open for days, so this offers a reload when a newer version is live. */
(function(){
 const NAV=navigator;
 const app=NAV.standalone===true||matchMedia('(display-mode: standalone)').matches;
 const framed=window.top!==window;                      // the map and sheet panels inside another page
 const iOS='standalone' in NAV&&NAV.maxTouchPoints>0;

 /* Launch screen: iOS shows plain white without one, and wants the exact screen size, so draw it here. It is read when the app is added. */
 function splash(){
  const img=new Image();img.onload=()=>{
   const r=window.devicePixelRatio||1,a=Math.min(screen.width,screen.height)*r,b=Math.max(screen.width,screen.height)*r;
   [['portrait',a,b],['landscape',b,a]].forEach(([o,w,h])=>{
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const s=Math.round(a*.3);
    x.fillStyle='#0D0C0A';x.fillRect(0,0,w,h);x.drawImage(img,(w-s)/2,(h-s)/2,s,s);
    const l=document.createElement('link');l.rel='apple-touch-startup-image';l.media='screen and (orientation: '+o+')';l.href=c.toDataURL('image/png');document.head.appendChild(l);});};
  img.src='img/icon/favicon-192.png';}
 if(iOS&&!app&&!framed)splash();
 if(!app)return;
 document.documentElement.classList.add('app');

 /* Links that open a new tab on the web stay in the app's one window. Other sites still open separately. */
 document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[target=_blank]');if(!a||a.origin!==location.origin||a.hasAttribute('download'))return;
  a.target='_top';},true);
 if(framed)return;

 /* New version? The host stamps every file with the time it went live; compare that with the page that is open. */
 const mine=Date.parse(document.lastModified),born=Date.now();let last=0,busy=false;
 async function check(){
  if(busy||document.visibilityState!=='visible'||Date.now()-last<60000||document.getElementById('rtm-upd'))return;
  busy=true;last=Date.now();
  try{const r=await fetch(location.pathname,{method:'HEAD',cache:'no-store'});const live=Date.parse(r.headers.get('last-modified')||'');
   if(r.ok&&live&&mine&&Math.abs(mine-born)>5000&&live>mine+1000)offer();}catch(e){}
  busy=false;}
 function offer(){
  const d=document.createElement('div');d.id='rtm-upd';d.setAttribute('role','status');
  d.style.cssText="position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:58;display:flex;gap:8px;align-items:center;width:max-content;max-width:calc(100% - 24px);background:#1B1815;border:1px solid #C8A24A;color:#E8DEC6;padding:8px 10px 8px 14px;font:15px 'Alegreya Sans',system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.7)";
  const b=(t,css,fn)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.style.cssText='font:inherit;min-height:40px;padding:4px 12px;border-radius:2px;cursor:pointer;'+css;x.onclick=fn;return x;};
  const go=b('Reload','background:linear-gradient(180deg,#EBCB7A,#C8A24A);color:#140F06;border:1px solid #7A5C1E;font-weight:700',async()=>{
   go.disabled=true;go.textContent='Loading…';
   // Refresh the browser's copy of every file first (they are kept for 10 minutes), so the reload can't mix old and new.
   const src=new Set([location.pathname,'map.html','gm.html','index.html','guide.html','./','catalog.json','shops.json'].map(u=>new URL(u,location.href).href));
   performance.getEntriesByType('resource').forEach(r=>{if(r.name.startsWith(location.origin)&&/\.(js|json|css)(\?|$)/.test(r.name))src.add(r.name);});
   await Promise.race([Promise.all([...src].map(u=>fetch(u,{cache:'reload'}).then(r=>r.arrayBuffer()).catch(()=>{}))),new Promise(ok=>setTimeout(ok,12000))]);
   location.reload();});
  const no=b('Later','background:none;color:#A0957D;border:1px solid #3B3229',()=>{d.remove();last=Date.now()+30*60000;});
  d.append(document.createTextNode('A new version is ready.'),go,no);document.body.appendChild(d);}
 document.addEventListener('visibilitychange',check);
 setInterval(check,5*60000);setTimeout(check,4000);
})();
