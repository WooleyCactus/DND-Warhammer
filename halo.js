/* Red Halo: the armed rescue teams of St. Deductius Medicae, and the policies that pay for them.
 * A policyholder who is about to die gets a gunship: the team drops in, shoots everyone nearby who isn't covered, and flies the client
 * out to the hospital. Party members and enemies can both hold one.
 *
 * To rename the hospital or the team, change HOSPITAL / TEAM / POLICY here, then search the repo for the old names
 * (tools/footfall_maps.py, tools/bestiary/09-red-halo.txt, tools/footfall-npc-sheets.md, shops.json, structures.js, guide.html).
 *
 * Where it is kept:  character data.state.halo = {t: tier id, at}   ·   enemy token.pol = tier id
 *                    map meta.halo = [{id: token id, n: name, t: tier, pc: character id or '', r: rounds to go, on: team is on the map}]
 * Used by gm.html (selling, the call, the landing, the lift-out), map.html (the 30 ft ring) and index.html (the player's sheet).
 */
(function(){
const HOSPITAL="St. Deductius Medicae",TEAM='Red Halo',POLICY='Red Halo policy';
/* price = Thrones for one policy, good for ONE rescue. bill = charged after the rescue. arr = rounds until they land ([dice sides, plus]; 0 = flat).
   heal = share of max HP the client wakes up with. stable = no death saves once the call is out. safe = friends on the do-not-shoot list.
   team = Bestiary groups. pitch = what players read, flo = the seller's line, gm = how it runs. */
const TIERS=[
 {id:'bronze',n:'Bronze',col:'#c98a54',price:300,bill:1500,arr:[4,1],heal:0,stable:false,safe:0,name:'Thoughts & Prayers',
  team:[{id:'halo-trooper',n:2,exact:true}],
  pitch:"RED HALO BRONZE: \"THOUGHTS & PRAYERS\"\n\nYou're dying. We're sorry to hear that. We're on our way.*\n\n300 Thrones. Good for one rescue.\n\n*When we can. Cover applies on Footfall, excluding the Hush, the Pit, and anywhere it's likely to happen.",
  flo:"It's our most popular plan with people who've never needed one!",
  gm:'Two Red Halo Troopers in 1d4+1 rounds. The client keeps rolling death saves until they land. Wakes up in the common ward with 1 HP and a 1,500₮ bill. Two level 6 characters can beat this team.'},
 {id:'silver',n:'Silver',col:'#c9d0d4',price:900,bill:1000,arr:[4,0],heal:.5,stable:true,safe:1,name:'The Emperor Protects (Terms Apply)',
  team:[{id:'halo-trooper',n:2,exact:true},{id:'halo-medicae',n:1}],
  pitch:"RED HALO SILVER: \"THE EMPEROR PROTECTS (TERMS APPLY)\"\n\nThe wristband keeps your heart going. The gunship does the rest.\n\n900 Thrones. Good for one rescue. Name one friend we promise not to shoot.\n\nCovers Footfall and any ship in dock range. Acts of Chaos count as a pre-existing condition.",
  flo:"You get to pick a favourite friend! People find out so much about each other!",
  gm:'Two Troopers and a Medicae in 1d4 rounds. The client is Stable from the moment the call goes out. Wakes with half HP and a 1,000₮ bill. A hard fight for two level 6 characters.'},
 {id:'gold',n:'Gold',col:'#ebcb7a',price:2500,bill:500,arr:[2,0],heal:1,stable:true,safe:4,name:'Golden Hour',
  team:[{id:'halo-trooper',n:3,exact:true},{id:'halo-gunner',n:1},{id:'halo-medicae',n:1}],
  pitch:"RED HALO GOLD: \"GOLDEN HOUR\"\n\nSomebody just shot you. They're about to have a much worse day.\n\n2,500 Thrones. Good for one rescue. Your whole crew goes on the do-not-shoot list.*\n\n*Up to four. Beyond four it's a crowd, and crowds are a risk factor.",
  flo:"This is the one I have! Well, it's the one I'd like!",
  gm:'Three Troopers, a Heavy and a Medicae in 1d2 rounds. Wakes at full HP with a 500₮ bill. Two level 6 characters should not stand and fight this: get 30 ft clear or put the guns down.'},
 {id:'platinum',n:'Platinum',col:'#e9f4ff',price:6000,bill:0,arr:[0,1],heal:1,stable:true,safe:4,name:'Not Today',
  team:[{id:'halo-lead',n:1},{id:'halo-trooper',n:4,exact:true},{id:'halo-gunner',n:1},{id:'halo-medicae',n:1}],
  pitch:"RED HALO PLATINUM: \"NOT TODAY\"\n\nWe were already above you.\n\n6,000 Thrones. Good for one rescue, anywhere in the Expanse. No bill. No queue. No witnesses.\n\nIncludes a private suite, a harpist, and a fruit basket.",
  flo:"I'm not allowed to touch the brochure! I have to use the tongs!",
  gm:'The Team Lead, four Troopers, a Heavy and a Medicae at the end of the next round. Wakes at full HP in a Platinum suite, no bill, one fruit basket. Nobody on Footfall fights this team twice.'}
];
// Who owns the hospital. pub = the leaflet players can read; gm = the truth behind it. The insurer and its founder are invented.
const LORE={co:'Unified Terran Healthcover',
 pub:"UNIFIED TERRAN HEALTHCOVER: OUR STORY\n\nIt began on Old Terra, with one man, one desk and one very long form.\n\nWhen the Great Crusade carried humanity to the stars, we were on the second ship. The Legions brought each world the Emperor's light. We brought the enrolment packs.\n\nToday we cover* more worlds than some segmentums. On Footfall you know us as St. Deductius Medicae, named for our Founder, who still takes a personal interest in every claim.\n\n*Cover is a feeling. Consult your policy.",
 gm:["It started on ancient Terra as an ordinary health insurer, got too big to regulate, and then too big to notice. By the Great Crusade it had cover written into fleet contracts, so wherever humanity settled, the claims desk landed next. Conquest damage was ruled a pre-existing condition.",
  "The Imperium has mostly forgotten it owns the company, or the other way round. Every branch is a saint's hospital with its own name. The premiums all go the same way.",
  "The Founder, Maximus Deductius, was murdered on Terra before anyone had left it. The company charter says nothing is valid without his signature, so the board dug him up. What's left is a corpse in vestments and a brain in a jar, wired into a cogitator throne. He is still Chief Executive. He has never lost a vote.",
  "The first claim he reviewed was on his own life policy. He denied it. The appeal is in its twenty-eighth millennium.",
  "Staff call him the Founder and think he's a figure of speech. Haus suspects otherwise. Where the throne actually sits is open: head office, somewhere in the Expanse, or closer than that."]};
const by=Object.fromEntries(TIERS.map(t=>[t.id,t]));
const roll=t=>(t.arr[0]?1+Math.floor(Math.random()*t.arr[0]):0)+t.arr[1];
const arrTxt=t=>t.arr[0]?`1d${t.arr[0]}${t.arr[1]?'+'+t.arr[1]:''} rounds`:t.arr[1]+(t.arr[1]===1?' round':' rounds');
// Does this enemy happen to be covered? Chance by how much their life is worth to somebody, then a tier.
const cr=b=>{const s=String(b&&b.cr||0);return s.includes('/')?1/+s.split('/')[1]:+s||0;};
const insurable=b=>!b||!/beast|undead|fiend|swarm|ooze|plant|construct/i.test(b.type||'');
function odds(b){if(!insurable(b))return 0;if(b&&b.legendary)return 60;const c=cr(b);return c>=6?45:c>=4?30:c>=2?15:c>=1?8:3;}
function pick(b){const p=odds(b),d=1+Math.floor(Math.random()*100);if(d>p)return{d,p,t:null};const c=cr(b),r=Math.random()+(b&&b.legendary?.6:c>=6?.35:c>=4?.2:0);return{d,p,t:r>1.15?'platinum':r>.85?'gold':r>.5?'silver':'bronze'};}
// The Vox everyone nearby hears.
const vox={
 call:(n,t)=>`${TEAM.toUpperCase()} HAS RECEIVED A SIGNAL.\n\nClient: ${n}. Plan: ${t.n}.\nA rescue team is on its way. Please don't move the client. Please don't improve the client. Please don't loot the client.`,
 land:(n,t)=>`${TEAM.toUpperCase()} ON SITE.\n\nWe are here for ${n}. Drop your weapons and step back thirty feet.\n\nAnyone without cover who remains inside thirty feet has chosen to be part of the incident.`,
 wake:(n,t,due)=>`GOOD MORNING, ${n.toUpperCase()}.\n\nYou're at ${HOSPITAL}. You died a little. We've dealt with it, and with everyone near it.\n\n${due?`Today's balance: ${due.toLocaleString()} Thrones.`:'Today\'s balance: nothing. There is a fruit basket.'}\nYour ${t.n} policy has now been used. Would you like to hear about renewal?`};
const RULES=['When the client drops to 0 HP, the wristband calls. You can also send the team early.',
 'They land beside the client and join initiative. They shoot anyone uncovered and armed within 30 ft of the client, on any side.',
 'Dropping your weapons or getting 30 ft clear makes you none of their business. So does being on the client\'s list.',
 'They came for the client, not to win. Once the Medicae (or a Trooper, on Bronze) has spent a full turn beside the client, everyone lifts out.',
 'One policy, one rescue. Shoot at a team and the hospital remembers: no treatment and no cover until the bill is settled.'];
window.RTM_HALO={HOSPITAL,TEAM,POLICY,TIERS,LORE,by,roll,arrTxt,odds,pick,vox,RULES,FROM:TEAM,KEYS:['medicae','town']};
})();
