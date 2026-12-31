/* Small copies of the pictures, so tokens, lists and cards don't download the 1-2 MB originals.
   Every picture <bucket>/<file> has a WebP copy at <bucket>/s/<file>.webp (supabase/small_pictures.sql lists them, the edge function
   small-pictures makes them). Load this before portraits.js, bestiary.js, item-images.js and vox.js: they hand out the small address.
   - An <img> drawn bigger than its small copy swaps itself for the full picture (no code needed where it is drawn).
   - A picture with no copy yet, or a copy that fails to load, uses the full picture.
   - fill(): the GM screen asks the server to make copies of newly uploaded or replaced pictures. */
(function(){
 const URL='https://xpljuyatduvrbhiwfbwn.supabase.co',KEY='sb_publishable_zU8au39xaYFxmL3cZH09gQ_w95iJkD5',PUB=URL+'/storage/v1/object/public/';
 const SMALL=/\/s\/([^/?]+)\.webp(\?.*)?$/,ROOM=1.25;   // ROOM: how far a small copy may be stretched before the full picture is fetched
 let have={},todo=0;
 const list=fetch(URL+'/rest/v1/rpc/small_pictures',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}'})
  .then(r=>r.ok?r.json():null).then(d=>{if(d&&d.have){have=d.have;todo=+d.todo||0;}}).catch(()=>{});
 const ready=Promise.race([list,new Promise(ok=>setTimeout(ok,4000))]);   // never hold the pictures up for long
 function small(u){if(!u||!u.startsWith(PUB))return u;const m=u.slice(PUB.length).match(/^([^/]+)\/([^/?]+)$/);if(!m)return u;
  const v=(have[m[1]]||{})[decodeURIComponent(m[2])];return v?PUB+m[1]+'/s/'+m[2]+'.webp?v='+v:u;}
 const isSmall=u=>!!u&&u.startsWith(PUB)&&SMALL.test(u);
 const full=u=>isSmall(u)?u.replace(SMALL,'/$1'):u;
 // A picture for canvas drawing: .ok once loaded.
 function image(u,done){const e=new Image();e.decoding='async';e.onload=()=>{e.ok=true;done&&done();};
  e.onerror=()=>{if(isSmall(e.src))e.src=full(e.src);else e.bad=true;};e.src=u;return e;}
 // The version of canvas picture e to draw at w device pixels wide: the full one once it is needed and has arrived.
 function sharp(e,w,done){if(e.big&&e.big.ok)return e.big;if(!e.big&&isSmall(e.src)&&w>e.naturalWidth*ROOM)e.big=image(full(e.src),done);return e;}
 document.addEventListener('load',ev=>{const i=ev.target;if(!i||i.tagName!=='IMG'||!isSmall(i.src)||i.src.includes('/item-images/'))return;   // item copies are full size
  const b=i.getBoundingClientRect(),x=b.width/i.naturalWidth,y=b.height/i.naturalHeight,fit=getComputedStyle(i).objectFit;
  if((fit==='contain'||fit==='scale-down'?Math.min(x,y):Math.max(x,y))*(window.devicePixelRatio||1)<=ROOM)return;
  const was=i.src,big=new Image();big.onload=()=>{if(i.src===was)i.src=big.src;};big.src=full(was);},true);
 document.addEventListener('error',ev=>{const i=ev.target;if(!i||i.tagName!=='IMG'||!isSmall(i.src))return;ev.stopImmediatePropagation();i.src=full(i.src);},true);
 async function fill(){await list;let bad=0;
  for(let n=0;todo&&n<300&&bad<4;n++){try{const r=await fetch(URL+'/functions/v1/small-pictures',{method:'POST'});const d=await r.json();
    if(d.done===null)return;bad=d.done?0:bad+1;}   // the server now and then runs out of time on one: just ask again
   catch(e){bad++;}}}
 window.RTM_PICS={ready,small,full,isSmall,image,sharp,fill};
})();
