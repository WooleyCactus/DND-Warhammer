/* Rogue Trader Manifest: monster types (the Bestiary).
 * One entry per monster TYPE, keyed by a stable slug id. Map tokens store that id as `typeId`
 * (plus the display name as `type`), so a token named "Grukk Skullbasha" still knows it is an Ork boy,
 * can show the Ork boy portrait, and can open the Ork boy stat block.
 *
 * Entry fields (only id + name are required; the bigger Codex fills the rest):
 *   id       slug, also the portrait file name in the Supabase bucket "monster-images" (<id>.webp/.png/.jpg)
 *   name     display name ("Ork boy")
 *   faction  grouping for lists and fallback glyphs: ork | chaos | daemon | imperium | mechanicus | mutant | xenos | beast | other
 *   hp, ac, speed (ft), size (squares: 1, 2, 3, 4), cr
 *   swap     the SRD 5.2 stat block it borrows, if any
 *   desc     one or two lines of flavour
 *   stat     plain stat-block text ("Name: text" lines become bold labels)
 *   sheet    clickable stat card: {init, abilities:[{n, t:'atk'|'dmg'|'use'|'trait', hit?, dmg?, uses?, text?}], tactics}
 */
(function(){
 const B=[
  {id:'cultist',name:'Cultist',faction:'chaos',hp:9,ac:12,speed:30,size:1,swap:'Cultist',desc:'Robed heretic with a knife, an autopistol and a borrowed prayer.'},
  {id:'mutant',name:'Mutant',faction:'mutant',hp:22,ac:12,speed:30,size:1,swap:'Ghoul',desc:'Underhive outcast, twisted by warp-taint or toxic sludge.'},
  {id:'ork-boy',name:'Ork boy',faction:'ork',hp:32,ac:12,speed:30,size:1,swap:'Tough',desc:'Green, loud, and very keen on a fight.'},
  {id:'gretchin',name:'Gretchin',faction:'ork',hp:10,ac:15,speed:30,size:1,swap:'Goblin Warrior',desc:'Small, cowardly greenskin with a blasta and a grudge.'},
  {id:'servitor',name:'Servitor',faction:'mechanicus',hp:33,ac:18,speed:25,size:1,swap:'Animated Armor',desc:'Lobotomised flesh-and-iron drone running a single order.'},
  {id:'daemon',name:'Daemon',faction:'daemon',hp:21,ac:13,speed:20,size:1,swap:'Imp',desc:'A lesser warp entity wearing a borrowed shape.'},
  {id:'ork-nob',name:'Nob',faction:'ork',hp:68,ac:11,speed:40,size:2,swap:'Ogre',desc:'The biggest ork in the mob, and he knows it.'},
  {id:'space-marine',name:'Space Marine',faction:'imperium',hp:112,ac:18,speed:30,size:1,swap:'Gladiator',desc:'Transhuman Angel of Death in power armour.'},
 ];
 const GLYPH={ork:'\u{1FA93}',chaos:'\u{1F441}',daemon:'\u{1F525}',imperium:'\u{1F985}',mechanicus:'⚙',mutant:'☣',xenos:'\u{1F47D}',beast:'\u{1F43E}',other:'☠'};
 const slug=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
 const byId={};B.forEach(b=>{byId[b.id]=b;});
 // Look up by id, by exact name, or by slug of a typed name ("Ork Boy", "ork boys" -> ork-boy).
 function find(q){if(!q)return null;if(byId[q])return byId[q];const s=slug(q);if(byId[s])return byId[s];
  const lo=String(q).toLowerCase().trim();return B.find(b=>b.name.toLowerCase()===lo)||(s.endsWith('s')&&byId[s.slice(0,-1)])||null;}
 // Id for any type, even one not in the Bestiary yet (so its portrait can still be uploaded later).
 const idFor=q=>{const b=find(q);return b?b.id:slug(q);};

 // Portraits: files in the public bucket "monster-images", listed once through monster_images().
 let files=null;const urls={};
 async function loadImages(client,base){try{const{data}=await client.rpc('monster_images');files={};
  (data||[]).forEach(f=>{const m=String(f).match(/^(.+)\.(webp|png|jpe?g)$/i);if(m)files[m[1].toLowerCase()]=base+'/storage/v1/object/public/monster-images/'+encodeURIComponent(f);});
  }catch(e){files={};}return files;}
 const img=id=>files&&id?files[String(id).toLowerCase()]||null:null;
 // Cached <img> elements for canvas drawing; onReady fires when one finishes loading.
 let onReady=null;
 function image(id){const u=img(id);if(!u)return null;let e=urls[u];
  if(!e){e=urls[u]=new Image();e.decoding='async';e.onload=()=>{e.ok=true;onReady&&onReady();};e.onerror=()=>{e.bad=true;};e.src=u;}
  return e.ok?e:null;}
 window.RTM_BESTIARY={list:B,byId,find,idFor,slug,glyph:f=>GLYPH[f]||GLYPH.other,loadImages,img,image,set onReady(f){onReady=f;}};
})();
