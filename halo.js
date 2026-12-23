/* The trauma team: the armed rescue teams of St. Deductius Medicae, and the policies that pay for them.
 * A policyholder who is about to die gets a gunship: the team drops in, shoots everyone nearby who isn't covered, and flies the client
 * out to the hospital. Party members and enemies can both hold one.
 *
 * TO RENAME THE TEAM: change TEAM below. The ring on the map (map.html) and the guide spell it out too; everything else says "trauma team". The four types are named in
 * tools/bestiary/09-trauma-team.txt (name: lines, then run build.py).
 *
 * Where it is kept:  character data.state.halo = {t: tier id, at}   ·   enemy token.pol = tier id
 *                    map meta.halo = [{id: token id, n: name, t: tier, pc: character id or '', r: rounds to go, k: how many come, on: team is on the map}]
 * Used by gm.html (selling, the call, the landing, the lift-out), map.html (the 30 ft ring) and index.html (the player's sheet).
 */
(function(){
const HOSPITAL="St. Deductius Medicae",TEAM='Claims Adjusters',POLICY='Trauma policy';
const T=TEAM.toUpperCase();
/* How many turn up: one d6, never fewer than 2 (a 1 counts as a 2). SQUAD[n] = who that is. */
const SQUAD={2:['surgeon','veteran'],3:['surgeon','veteran','longshot'],4:['commander','surgeon','veteran','longshot'],
 5:['commander','surgeon','veteran','veteran','longshot'],6:['commander','surgeon','veteran','veteran','veteran','longshot']};
const squad=n=>{const c={};SQUAD[Math.max(2,Math.min(6,n))].forEach(k=>c[k]=(c[k]||0)+1);return Object.entries(c).map(([k,m])=>({id:'trauma-'+k,n:m,exact:true}));};
function muster(){const d=1+Math.floor(Math.random()*6);return{d,k:Math.max(2,d)};}
/* Kevin's pricing (2026-12-23): 10,000 Thrones calls the team at 0 HP, and every further 5 HP costs another 10,000. at = the HP the call goes
   out at. Everything else is the same for every policy: 1d4 rounds to land, one rescue, up to four friends covered, wakes at full HP.
   pitch = what players read, flo = the seller's line, gm = how it runs. */
const ARRIVE='1d4 rounds',roll=()=>1+Math.floor(Math.random()*4);
const TIERS=[
 {id:'hp0',n:'0 HP',at:0,col:'#c98a54',price:10000,name:'Thoughts & Prayers',
  pitch:"TRAUMA COVER: \"THOUGHTS & PRAYERS\"\n\nYou're dying. We're sorry to hear that. We're on our way.\n\n10,000 Thrones. We come when you hit the floor. Good for one rescue. Name up to four friends we promise not to shoot.*\n\n*Please hold still.",
  flo:"It's our most popular plan with people who've never needed one!",
  gm:'The call goes out at 0 HP. The client keeps rolling death saves until the team lands.'},
 {id:'hp5',n:'5 HP',at:5,col:'#c9d0d4',price:20000,name:'The Emperor Protects (Terms Apply)',
  pitch:"TRAUMA COVER: \"THE EMPEROR PROTECTS (TERMS APPLY)\"\n\nWhy wait until you're dying? Dying is so expensive.\n\n20,000 Thrones. We come when you're nearly on the floor. Good for one rescue. Name up to four friends we promise not to shoot.\n\nActs of Chaos count as a pre-existing condition.",
  flo:"You get to be awake for it! Some people like that!",
  gm:'The call goes out at 5 HP or less.'},
 {id:'hp10',n:'10 HP',at:10,col:'#e9f4ff',price:30000,name:'Not Today',
  pitch:"TRAUMA COVER: \"NOT TODAY\"\n\nWe were already above you.\n\n30,000 Thrones. We come when somebody makes you uncomfortable. Good for one rescue. Name up to four friends we promise not to shoot.\n\nIncludes a private suite, a harpist, and a fruit basket.",
  flo:"I'm not allowed to touch the brochure! I have to use the tongs!",
  gm:'The call goes out at 10 HP or less.'}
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
// Is somebody with this much HP left due a rescue on policy t?
const due=(t,hp,max)=>hp<=t.at&&(hp<=0||!max||hp<max);
// Does this enemy happen to be covered? Chance by how much their life is worth to somebody, then a tier.
const cr=b=>{const s=String(b&&b.cr||0);return s.includes('/')?1/+s.split('/')[1]:+s||0;};
const insurable=b=>!b||!/beast|undead|fiend|swarm|ooze|plant|construct/i.test(b.type||'');
function odds(b){if(!insurable(b))return 0;if(b&&b.legendary)return 60;const c=cr(b);return c>=6?45:c>=4?30:c>=2?15:c>=1?8:3;}
function pick(b){const p=odds(b),d=1+Math.floor(Math.random()*100);if(d>p)return{d,p,t:null};const c=cr(b),r=Math.random()+(b&&b.legendary?.5:c>=6?.3:c>=4?.15:0);return{d,p,t:r>1.05?'hp10':r>.7?'hp5':'hp0'};}
// The Vox everyone nearby hears.
const vox={
 call:(n,t)=>`THE ${T} HAVE RECEIVED A SIGNAL.\n\nClient: ${n}. Plan: ${t.name}.\nA rescue team is on its way. Please don't move the client. Please don't improve the client. Please don't loot the client.`,
 land:(n,t,k)=>`THE ${T} ARE ON SITE.\n\nWe're here to adjust a claim. There are ${k} of us. The client is ${n}. Drop your weapons and step back thirty feet.\n\nAnyone without cover who remains inside thirty feet has chosen to be part of the incident.`,
 wake:(n,t)=>`GOOD MORNING, ${n.toUpperCase()}.\n\nYou're at ${HOSPITAL}. You died a little. We've dealt with it, and with everyone near it.\n\nYour policy has now been used. Would you like to hear about renewal?`};
const RULES=['Roll a d6 for how many turn up, never fewer than 2 (a 1 counts as a 2). 2: medic and soldier. 3: add a sniper. 4: add the commander. 5 and 6: another soldier each.','Two is a hard fight for two level 6 characters. Four or more is a reason to leave. They are allies when a party member is the client and enemies when somebody else is.','When the client\'s HP falls to the number on the policy (0, 5 or 10), the wristband calls. They land in 1d4 rounds.',
 'They land beside the client and join initiative. They shoot anyone uncovered and armed within 30 ft of the client, on any side.',
 'Dropping your weapons or getting 30 ft clear makes you none of their business. So does being on the client\'s list, which holds up to four friends.',
 'They came for the client, not to win. Once the medic has spent a full turn beside the client, everyone lifts out.',
 'One policy, one rescue. The client wakes in the hospital at full HP, with nothing more to pay. Shoot at a team and the hospital remembers: no treatment and no cover until the bill is settled.'];
window.RTM_HALO={HOSPITAL,TEAM,POLICY,TIERS,LORE,by,roll,ARRIVE,due,odds,pick,vox,RULES,squad,muster,FROM:TEAM,KEYS:['medicae','town']};
})();
