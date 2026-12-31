/* The list of item pictures in the public Supabase bucket "item-images" (file = squashed item name .webp/.png/.jpg).
   Supabase sends at most 1000 names per request, and the bucket holds more than that, so ask page by page.
   rtmItemImages() -> {squashed item name: file name}; it rejects when the list can't be fetched. Used by index.html, gm.html and shopfront.js. */
(function(){
 const URL='https://xpljuyatduvrbhiwfbwn.supabase.co',KEY='sb_publishable_zU8au39xaYFxmL3cZH09gQ_w95iJkD5',PAGE=1000;
 const squash=x=>String(x??'').toLowerCase().replace(/[^a-z0-9]/g,'');
 window.rtmItemImages=async function(){const m={};
  for(let at=0;;at+=PAGE){
   const r=await fetch(`${URL}/rest/v1/rpc/item_images?limit=${PAGE}&offset=${at}`,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}'});
   if(!r.ok)throw new Error('Item pictures: '+r.status);
   const list=await r.json();if(!Array.isArray(list))throw new Error('Item pictures: unexpected answer');
   list.forEach(n=>{const x=String(n).match(/^(.*)\.(webp|png|jpe?g)$/i);if(x&&!m[squash(x[1])])m[squash(x[1])]=n;});
   if(list.length<PAGE){await RTM_PICS.ready;return m;}}};
 // The address of an item picture: its small copy when there is one (same size, about a fifth of the download).
 window.rtmItemUrl=f=>RTM_PICS.small(URL+'/storage/v1/object/public/item-images/'+encodeURIComponent(f));
})();
