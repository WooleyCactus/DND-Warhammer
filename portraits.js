/* Character portraits (players and GM-run companions).
 * Files live in the public bucket "character-images", listed once through character_images().
 * A file belongs to a character when either
 *   - its name is the character's id (cmw1dvmlp31p2h.png), or
 *   - its first word is a word of the character's name: "garrus-rook.png" fits "Garrus Rook",
 *     "talia-voss.png" fits "Captain Talia", "antonio-sopranius.png" fits "Lord-Captain Antoniio Sopranius, ...".
 *   Doubled letters are ignored when comparing (Antoniio = Antonio). When several files fit, the one with
 *   more matching words wins. Files ending in "-full" are full-body versions and are not used for faces.
 * The addresses given out are the small copies (pics.js); RTM_PICS.full(url) is the original.
 * Anything without a portrait keeps the old look (token colour + initials).
 */
(function(){
 const BUCKET='character-images';
 let files=null,base='';const els={};let onReady=null,loading=null;
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/(.)\1+/g,'$1');
 const words=s=>norm(s).split(/[^a-z0-9]+/).filter(Boolean);
 function load(client,url){if(loading)return loading;base=url;
  loading=(async()=>{try{const[{data}]=await Promise.all([client.rpc('character_images'),RTM_PICS.ready]);files={};
   (data||[]).forEach(f=>{const m=String(f).match(/^(.+)\.(webp|png|jpe?g)$/i);if(m)files[m[1].toLowerCase()]=RTM_PICS.small(url+'/storage/v1/object/public/'+BUCKET+'/'+encodeURIComponent(f));});
  }catch(e){files={};}return files;})();return loading;}
 const memo={};
 // The file name (without extension) of the bust that fits c, or null.
 function fileKey(c){if(!files||!c)return null;const id=String(c.id||'').toLowerCase();if(id&&files[id])return id;
  const key=id+'|'+(c.name||'');if(key in memo)return memo[key];
  const have=new Set(words(c.name));let best=null,score=0;
  for(const k in files){if(/-full$/.test(k))continue;const w=words(k);if(!w.length||!have.has(w[0]))continue;
   const s=w.filter(x=>have.has(x)).length;if(s>score){score=s;best=k;}}
  return memo[key]=best;}
 // c: {id, name} (a character). Returns the portrait URL or null.
 function url(c){const k=fileKey(c);return k?files[k]:null;}
 // The full-body version (<bust name>-full.png) of the same person, or null.
 function full(c){const k=fileKey(c);return k&&files[k+'-full']||null;}
 // Loaded <img> for canvas drawing, or null until it has loaded (onReady fires then).
 function image(c){const u=url(c);if(!u)return null;let e=els[u];
  if(!e)e=els[u]=RTM_PICS.image(u,()=>onReady&&onReady());
  return e.ok?e:null;}
 window.RTM_PORTRAITS={load,url,full,image,get loaded(){return!!files;},set onReady(f){onReady=f;}};
})();
