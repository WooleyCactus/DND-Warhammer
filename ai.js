/* Rogue Trader Manifest: ask Claude from the app (GM only).
 * Calls the Supabase Edge Function "claude" (supabase/functions/claude). The Anthropic key never
 * reaches the browser; the function checks the GM PIN before spending anything.
 *
 *   RTM_AI.ask({party, pin, prompt, system?, model?: 'haiku'|'sonnet'|'opus', effort?, max_tokens?, schema?, timeout?})
 *     -> {text, json, model, usage}   (throws on failure)
 *   RTM_AI.names({party, pin, type, count, avoid?}) -> [name, ...] (unique, `count` long; throws on failure)
 *
 * Relies on SUPA_URL / SUPA_KEY declared by the page that loads it.
 */
(function(){
 async function ask(o){
  const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),o.timeout||20000);
  try{
   const r=await fetch(SUPA_URL+'/functions/v1/claude',{method:'POST',signal:ctl.signal,
    headers:{'Content-Type':'application/json',apikey:SUPA_KEY,Authorization:'Bearer '+SUPA_KEY},
    body:JSON.stringify({party:o.party,pin:o.pin,prompt:o.prompt,system:o.system,model:o.model||'haiku',effort:o.effort,max_tokens:o.max_tokens,schema:o.schema})});
   let j=null;try{j=await r.json();}catch(e){}
   if(!r.ok||!j||j.error)throw new Error((j&&j.error)||('Claude call failed ('+r.status+')'));
   return j;
  }finally{clearTimeout(tm);}
 }

 const NAME_SYSTEM='You name enemies for a grimdark Warhammer 40,000 tabletop campaign (Rogue Trader, run with D&D 5e rules). '+
  'Names must fit the creature’s faction and culture as the 40k setting portrays it: orks get crude, brutal, onomatopoeic names '+
  '(often with an epithet such as "Gutrippa" or "Skarface"), gretchin get small, sneaky ones, cultists and heretics get debased Imperial '+
  'or Gothic-sounding names, daemons get unsettling ones, servitors get designations, mutants get hive-gang nicknames, Imperial soldiers '+
  'get High Gothic first and last names. If the creature type is unfamiliar, infer what it probably is and name it to match. '+
  'Every name must be different from the others and from any listed as already in use, and should not share a first word with them. '+
  'Keep each name to one to three words and under 24 characters. No numbers. Be inventive; avoid famous named characters from the lore.';

 async function names(o){
  const n=Math.max(1,Math.min(20,o.count|0||1));
  const avoid=(o.avoid||[]).filter(Boolean).slice(0,60);
  const prompt=`Creature type: ${o.type}\nHow many names: ${n}\n`+(avoid.length?`Already in use (don't repeat or echo): ${avoid.join(', ')}\n`:'')+
   `Random flavour seed: ${Math.random().toString(36).slice(2,8)}`;
  const r=await ask({party:o.party,pin:o.pin,model:o.model||'haiku',effort:'low',max_tokens:2000,timeout:o.timeout,system:NAME_SYSTEM,prompt,
   schema:{type:'object',properties:{names:{type:'array',items:{type:'string'}}},required:['names'],additionalProperties:false}});
  const seen=new Set(avoid.map(s=>s.toLowerCase()));const out=[];
  for(const s of((r.json&&r.json.names)||[])){const v=String(s||'').replace(/\s+/g,' ').trim().slice(0,32);
   if(v&&!seen.has(v.toLowerCase())){seen.add(v.toLowerCase());out.push(v);}if(out.length===n)break;}
  if(out.length<n)throw new Error('Not enough names came back');
  return out;
 }
 window.RTM_AI={ask,names};
})();
