// Planned enemies for the ready-made Footfall maps (Session 4-6 quest fights + the Pit ladder).
// When the GM loads one of these maps with "Place the planned enemies" ticked (map.html or the Command Center), these
// Bestiary tokens are added. Each group: id = Bestiary id, n = how many, at = a room name on that map
// ('@foe' = the map's enemy start point, '@start' = the party's), or xy = [[x,y],...] exact squares, hide = start hidden
// from players (ambushes, things that rise later), wave = the scripted wave (FF_WAVES below) that reveals them (a wave's spawn of a named NPC who is already
// on the map uses that token instead of a second one; move = put them on xy),
// patrol = walks by itself until the players are shown its room (patrol.js): 'room', 'map' or {route:[[x,y],...]}; escort = this group
// walks with the patrol listed just before it.
window.FF_FOES={
 ladder1:[{id:'snotling-mob',n:2,at:'Pen gate'},{id:'gretchin',n:6,at:'Pen gate'},{id:'gretchin',n:6,at:'@foe'}],
 ladder2:[{id:'squig-attack',n:3,at:'Pen gate'},{id:'squig-bomb',n:1,at:'Pen gate'},{id:'squig-attack',n:3,at:'@foe'}],
 ladder3:[{id:'hive-mob',n:1,at:'Pen gate'},{id:'hive-mob',n:1,at:'@foe'},{id:'underhive-ganger',n:2,at:'Pen gate'},{id:'underhive-ganger',n:2,at:'@foe'}],
 ladder4:[{id:'ork-runtherd',n:1,at:'Pen gate'},{id:'gretchin',n:4,at:'Pen gate'},{id:'ork-boy',n:5,at:'@foe'}],
 ladder5:[{id:'ff-snazz-paulz',n:1,at:'@foe'},{id:'ork-boy',n:2,at:'@foe'},{id:'ork-boy',n:2,at:'Pen gate'}],
 ladder6:[{id:'ork-burna-boy',n:2,at:'@foe'},{id:'ork-boy',n:3,at:'Pen gate'}],
 ladder7:[{id:'ffn-gorbad-bigmouf',n:1,at:'@foe'},{id:'ork-nob',n:1,at:'@foe'},{id:'ork-boy',n:3,at:'Pen gate'}],
 ladder8:[{id:'ork-mad-dok',n:1,at:'@foe'},{id:'mutant-brute',n:1,at:'@foe'},{id:'mutant-brute',n:1,at:'Pen gate'}],
 ladder9:[{id:'ff-ivan-drakka',n:1,at:'@foe'}],
 ladder10:[{id:'squiggoth',n:1,at:'@foe'},{id:'gretchin',n:4,at:'Pen gate'}],
 lament:[{id:'ff-crowmother-nix',n:1,at:"Nix's barge (Rustcrows)"},{id:'ff-rustcrow',n:4,at:"Nix's barge (Rustcrows)"},
  {id:'ff-rustcrow',n:2,at:'Cargo hold',patrol:'room'},{id:'lament-reveller',n:4,at:"Founder's Promenade",hide:true},{id:'lament-prodigy',n:1,at:'Mirror salon (tonic bar)',hide:true},
  {id:'lament-warden',n:1,at:'Engine room',patrol:'room'},{id:'lament-cherub',n:1,at:'Engine room',patrol:'room',escort:true},
  // the boss fight has its own map (lsanctum), so Castor isn't placed on the overview
  ],
 lpromenade:[{id:'lament-reveller',n:4,xy:[[13,9],[31,13],[14,17],[30,20]],hide:true,wave:'gala'},{id:'lament-prodigy',n:1,xy:[[5,9]],hide:true,wave:'gala'},
  {id:'lament-reveller',n:3,xy:[[16,26],[28,26],[25,2]],hide:true,wave:'balcony'}],
 // Session 6: the Void-Warden and its Vial-Cherub are met in the engine room (lengine), not on the Promenade.
 lengine:[{id:'lament-warden',n:1,xy:[[27,10]],patrol:'room'},{id:'lament-cherub',n:1,xy:[[29,12]]}],
 // Kevin 2026-12-23: Footfall is still just Antonio and Garrus (the cousins join for the Lament). Two fights back to back here, built for two as a pair:
 // on the way in, the Choir "cleaners" (Mr. Spotless + a Whisperer, a Choir Fanatic, four cultists; they can be scared off or talked past),
 // on the way out, the recruiter's crew (wave below) over the fake access codes.
 lcoffin:[{id:'choir-whisperer',n:1,xy:[[26,1]]},{id:'choir-whisperer',n:1,xy:[[21,7]],sc:[1,1,1,1,0]},
  {id:'choir-fanatic',n:1,xy:[[16,11],[28,16]],sc:[2,1,1,1,0]},
  {id:'choir-cultist',n:4,xy:[[22,3],[30,3],[11,7],[24,12],[17,7],[31,7]],sc:[6,4,3,2,2]},
  {id:'choir-cultist',n:2,xy:[[25,19],[22,19],[26,19]],hide:true,wave:'van',sc:[3,2,2,1,0]}],
 lsanctum:[{id:'lament-castor',n:1,xy:[[17,4]],hide:true,wave:'audience'},{id:'lament-reveller',n:2,xy:[[13,18],[22,18]],hide:true,wave:'audience',sc:[3,2,2,1,0]},
  {id:'lament-prodigy',n:1,xy:[[30,15]],hide:true,wave:'audience',sc:[1,1,1,0,0]}],
 hush:[{id:'ff-hush-mutant',n:4,at:'Corridors',hide:true}],
 // The siege of the singing room (2026-12-24, built for Antonio and Garrus). Two sides, and the party should only ever fight one of them:
 // the Wardens on the cordon (wave 'storm') or Hollis's people inside (wave 'hollis'); the two who "went ahead" wait in the shafts.
 singing:[{id:'ff-hesk-damarr',n:1,xy:[[10,5]],wave:'storm'},{id:'ff-warden-sergeant',n:1,xy:[[21,5]],wave:'storm',sc:[1,1,1,0,0]},{id:'ff-claw-warden',n:4,xy:[[12,6],[20,6],[26,6],[34,6],[5,6],[40,6]],wave:'storm',sc:[6,4,3,2,2]},
  {id:'ffn-brother-hollis',n:1,xy:[[22,17]],wave:'hollis'},{id:'choir-whisperer',n:2,xy:[[21,12],[25,12]],wave:'hollis',sc:[3,2,1,1,0]},{id:'ff-militiaman',n:4,xy:[[17,11],[28,11],[20,11],[26,11],[30,12],[16,12]],wave:'hollis',sc:[6,4,3,2,2]},
  {id:'choir-remade',n:2,xy:[[20,21],[29,25],[23,27]],hide:true,wave:'ahead',sc:[3,2,2,1,1]}],
 // Session 6 side threads (Kevin 2026-12-21: "prepare all those, including their maps"), built for the four (Antonio, Garrus, Polly, Silvian).
 // Luigi's Final Appeal (side quest, 2026-12-23): the night shift on the hospital's second floor. Built for Antonio and Garrus.
 medicae2:[{id:'trauma-orderly',n:2,at:'Night desk',sc:[3,2,2,1,1]},{id:'ffn-matron-mildrit-ratchet',n:1,at:'Night desk'},{id:'ffn-nurse-kay',n:1,xy:[[30,20]]}],
 wazbolt:[{id:'ffn-wazbolt-the-mek',n:1,xy:[[12,9]]},{id:'gretchin',n:3,xy:[[9,10],[16,8],[18,15],[22,5]],sc:[4,3,2,2,1]}],
 // The Pit, extended 2026-12-23: out the back door is Da Rusty Fangz' yard and bunk-hull, with the banner over Gorbad's bunk.
 // Built for Antonio and Garrus in three bites (yard, hold, Gorbad), so it's only one big brawl if they wake everybody.
 pit:[{id:'ork-boy',n:1,xy:[[44,9]],patrol:'room'},{id:'squig-attack',n:2,xy:[[44,17],[45,18]]},{id:'gretchin',n:1,xy:[[38,12]]},
  {id:'gretchin',n:1,xy:[[54,3]]},{id:'ork-boy',n:3,xy:[[52,9],[56,16],[59,20],[51,20],[56,9]],sc:[5,3,2,2,1],wave:'alarm'},{id:'gretchin',n:3,xy:[[53,12],[56,12],[53,18]],sc:[4,3,2,1,1],wave:'alarm'},
  {id:'ffn-gorbad-bigmouf',n:1,xy:[[64,10]],wave:'gorbad'},{id:'ork-boy',n:1,xy:[[63,15]],sc:[2,1,1,0,0],wave:'gorbad'}]
};
// Maps where people live AND planned enemies wait out of sight: the regulars are placed too, and the players keep watching as they walk in.
window.FF_CALM={pit:{at:[4,13]},singing:{at:[13,4]}}; // at = where the regulars stand (by the bar; at the command post)

// Scripted waves: one click in the GM screen launches each one. Launching a wave reveals the hidden tokens tagged with its id
// (placed with the map above), adds any `spawn` groups, reveals `reveal` rooms, rolls initiative for everything it brought in
// and drops it into the turn order if combat is running. `max` = how many times it can be launched (default 1).
// `heal` = {typeId, dice}: heals that enemy (Castor's third eye). `lair` = the lair action that launches it from the stat card.
// `when` and `gm` are GM-only reminders.
window.FF_WAVES={
 singing:[
  {id:'hollis',name:'The aviators come off (Hollis fights)',when:'The party attacks him, tries to drag him out, or breaks his hold on the flock and he won\u2019t come quietly.',
   gm:'Hollis, two Choir Whisperers and four frightened people with autoguns (Deck Militiamen). The four aren\u2019t Choir: an action and Persuasion or Intimidation DC 13 makes one put the gun down, and all of them stop when Hollis drops. Nobody else inside fights. They kneel, and stray blasts can hit them.'},
  {id:'ahead',name:'The two who \u201cwent ahead\u201d',when:'Round 2 of the fight with Hollis, or anyone goes into the water near the shafts.',
   gm:'Two Remade climb out of the shafts, still wearing their soup-kitchen aprons. The flock recognises them. From now on nobody but the Whisperers fights for Hollis.'},
  {id:'storm',name:'Damarr goes in',when:'The Lights-up clock is full, someone fires on the cordon, or the party fights the Wardens.',reveal:['Front hall (barricades)'],
   gm:'The crawler takes the gate off (anyone within 5 ft of it: Dex save DC 13 or 2d10 bludgeoning and prone). Damarr, a Sergeant and four Claw Wardens come in behind it. They shoot at anyone armed who isn\u2019t with the Inquisitor, and Hollis\u2019s people shoot back, so let the two sides fight each other while the party gets families out. Damarr stops if the Inquisitor orders it to his face (Intimidation or Persuasion DC 15), or when he\u2019s below half HP.'}],
 medicae2:[
  {id:'security',name:'Hospital security',when:'Hospital alert reaches 6 (Luigi\u2019s Final Appeal). Two rounds after the call.',
   spawn:[{id:'trauma-orderly',n:3,at:'Second floor lobby',sc:[4,3,2,2,1]}],
   gm:'Three more orderlies in the lift, saying \u201cThis is for your comfort\u201d slightly out of time with each other. They restrain and throw out. No guns, and no trauma team: nobody up here has a policy except the Matron.'},
  {id:'matron',name:'The Matron\u2019s policy pays out',when:'ONLY if Matron Ratchet drops to 0 HP. Her wristband calls them; they arrive next round.',
   spawn:[{id:'trauma-veteran',n:1,at:'Second floor lobby'},{id:'ffn-marius-verdigris',n:1,at:'Second floor lobby'}],
   gm:'The smallest team: one Copay Commando and a short, loud medic, Marius Verdigris. They want the Matron on the stretcher and leave once she\u2019s aboard. Say \u201cLuigi\u201d and Marius lowers his gun for two rounds. He won\u2019t shoot toward Ward 9.'}],
 medicae:[
  {id:'scramble',name:'The trauma team scrambles',when:'Someone fires a gun inside the hospital, or tries to walk out with a client.',
   spawn:[{id:'trauma-veteran',n:1,at:'Trauma team ready room'},{id:'trauma-surgeon',n:1,at:'Trauma team ready room'}],
   gm:'The duty team comes out of the ready room with their coffee still warm. They want the shooting to stop, not a massacre: guns down and hands up ends it, with a fine.'},
  {id:'orderlies',name:'Admissions calls the orderlies',when:'A patient, relative or player raises their voice at the front desk.',
   spawn:[{id:'trauma-orderly',n:3,at:'Waiting hall'}],
   gm:'Three very large orderlies with one very small smile between them. They restrain and escort out. They only fight back.'}],
 pit:[
  {id:'alarm',name:'The hull wakes up',when:'Someone fails a sneak roll in the hull, a gun goes off, or the yard fight lasts past round 2.',
   gm:'Three Ork Boyz and three Gretchin fall out of their bunks. They were asleep: they roll initiative with disadvantage and spend their first turn standing up and finding a choppa. The lookout grot on the gantry is already awake.'},
  {id:'gorbad',name:'Gorbad gets out of bed',when:'Anyone opens his door, touches the banner loudly, or round 3 after the hull wakes up.',
   gm:'\u201cOI! DAT\u2019S A PAID EXHIBIT!\u201d Gorbad Bigmouf and one Ork Boy stand between them and the banner. When Gorbad is below half HP he offers the ring instead: one on one, winner keeps the banner. When he drops, the rest of the Fangz stop fighting. He was the boss; now whoever dropped him is.'},
  {id:'ring',name:'Gorbad in the ring (one on one)',when:'They challenge him for the banner, or he offers it. One fighter only.',
   spawn:[{id:'ffn-gorbad-bigmouf',n:1,xy:[[19,12]],move:true}],
   gm:'Moves Gorbad to the ring. To zero or \u201cENUFF!\u201d, no killing. Bad knee: Medicine DC 12 spots it, and a critical hit then knocks him prone. If anyone helps from the crowd, the crowd helps too: launch \u201cThey swing at Gitgrabba\u201d.'},
  {id:'bar',name:'They swing at Gitgrabba (bar brawl)',when:'They decide the Kaptin is the thief and throw the first punch, or draw a gun on him.',maxSc:[1,1,1,1,0],
   spawn:[{id:'ffn-kaptin-gitgrabba',n:1,xy:[[16,20]]},{id:'ork-boy',n:2,xy:[[12,21],[21,21],[24,20]],sc:[3,2,1,1,0]},{id:'gretchin',n:3,xy:[[11,22],[22,22],[15,22]],sc:[4,3,2,1,0]}],
   gm:'Hard for two characters, and winnable. Everybody else in the bar cheers and takes bets. At half HP Gitgrabba laughs, spits a gold tooth and calls it: \u201cGOOD SCRAP!\u201d Then he tells the truth: he hasn\u2019t got the banner, Da Rusty Fangz have, out the back door. If both characters go down they wake up in the squig pen with 1 HP and their purse lighter by 200\u20ae. He doesn\u2019t kill customers.'}],
 flophouse:[
  {id:'recruiter',name:'The recruiter\u2019s crew (the fake codes)',when:'Night, after the party fed the job-interview \u201crecruiter\u201d fake ship codes and he found out.',
   spawn:[{id:'bounty-hunter',n:1,at:'Flophouse Row (street)'},{id:'underhive-ganger',n:3,at:'Flophouse Row (street)'}],
   gm:'The smiling recruiter isn\u2019t smiling. A Bounty Hunter and three Underhive Gangers come down Flophouse Row to collect the real codes the hard way. They want the codes, not a massacre: two down and the rest run.'},
  {id:'buyers',name:'Move-in day: the buyers',when:'The deposit scam (Scams tab) blows up and they decide to fight their way out of the queue.',
   spawn:[{id:'hive-mob',n:2,at:'Flophouse Row (street)',sc:[3,2,2,1,1]}],
   gm:'Two Rioting Mobs with suitcases, a cot and a grandfather. A mob that drops to half health scatters. Handing back half the money, or somebody to blame, stops it at any point.'}],
 lpromenade:[
  {id:'gala',name:'The gala wakes up',when:'Halfway down the Promenade, or the moment anyone touches a guest. Perception DC 13 first spots one breathing.',
   gm:'Four masked guests rise out of the deck chairs, giggling; a Third-Eye Prodigy stands up behind the tonic bar counter (10 ft up, behind armourglass: they can see her, they can\u2019t shoot her until they take the stairs or the door).'},
  {id:'balcony',name:'Guests on the galleries',when:'Round 2, or when the party heads for a stair.',
   gm:'Three more revellers lean over the gallery railings 20 ft up with gold derringers. From below they have three-quarters cover (only head and shoulders show); from the galleries they shoot down over the railings with none.'},
  {id:'late',name:'Fashionably late',when:'If the fight is too easy, or someone runs for the airlock.',
   spawn:[{id:'lament-reveller',n:2,xy:[[42,12],[42,15]]}],gm:'Two more guests stroll in through the airlock behind the party: \u201cDid we miss the toast?\u201d'},
  {id:'strand',name:'Strand\u2019s men (race clock at 3)',when:'Strand\u2019s race hits 3 while they\u2019re aboard, or they\u2019re slow or loud on the way back out.',maxSc:[1,1,1,1,0],
   spawn:[{id:'household-trooper',n:4,xy:[[41,11],[41,16],[40,12],[40,15]],sc:[5,4,3,2,0]}],
   gm:'A sleek shuttle clamps on at the lounge airlock and House Troopers in cream and gold walk out. Strand on the Vox: \u201cGentlemen. I have a permit that says this is mine.\u201d They wait for orders if talked to (Persuasion or Intimidation DC 14) and retreat to the shuttle at half strength.'}],
 lcoffin:[
  {id:'van',name:'Backup from the van',when:'Round 3, or when someone runs for the back fire door.',
   gm:'Two more \u201ccleaners\u201d in white hazmat hoods come in through the back fire door from the van, humming. If Mr. Spotless (the Whisperer in 14C) is down, they turn and run instead.'},
  {id:'recruiter',name:'On the way out: the recruiter\u2019s crew (the fake codes)',when:'As they step back out onto Flophouse Row after 14C, whether the cleaners fought, fled or were talked past.',
   spawn:[{id:'bounty-hunter',n:1,xy:[[31,20]]},{id:'underhive-ganger',n:4,xy:[[1,20],[2,22],[32,21],[30,22],[1,21]],sc:[5,4,3,2,1]}],
   gm:'The smiling recruiter from Amazeon Void Fulfilment isn\u2019t smiling: \u201cServus Ben Doveris! Rock star! Your access codes bounced. Let\u2019s circle back.\u201d A Bounty Hunter and four Underhive Gangers close in from both ends of the street. They want the real codes, not a massacre: two down and the rest run. The cleaners\u2019 van makes good cover.'}],
 lengine:[
  {id:'alarm',name:'Castor sends the help (alarm clock full)',when:'Only if Castor\u2019s alarm clock is full (they were loud) while they\u2019re in the engine room.',maxSc:[1,1,1,0,0],
   spawn:[{id:'lament-reveller',n:3,xy:[[2,10],[3,12],[2,13]],sc:[4,3,2,2,0]}],
   gm:'Three masked guests stroll in from the service corridor behind the party, clapping. Castor on the speakers: \u201cStaff meeting! If you\u2019d be so good.\u201d They don\u2019t touch the girl.'}],
 wazbolt:[
  {id:'boyz',name:'Gitgrabba\u2019s boyz (Wazbolt yells for help)',when:'Round 3 if Wazbolt is still loose, or the moment he drops below half HP. He\u2019s the Kaptin\u2019s mek.',maxSc:[1,1,1,1,0],
   spawn:[{id:'ork-boy',n:3,xy:[[24,3],[24,16],[23,3],[24,17]],sc:[4,3,2,2,0]}],
   gm:'Three Ork Boyz vault the yard fence: \u201cOi! Dat\u2019s DA KAPTIN\u2019S MEK!\u201d They want Wazbolt back, not a war: if the party shows the Ledger House contract (or Wazbolt is already tied up), Persuasion or Intimidation DC 13 and they stand around arguing instead. If Wazbolt is badly hurt, Gitgrabba hears about it either way.'}],
 claw:[
  {id:'dask',name:'The Choir comes for Dask (night, at the berth)',when:'Only if they keep Dask on the ship and leave it with nobody but Gaius on guard, or Dask gets loose. Night, at the Reckoner\u2019s berth.',
   spawn:[{id:'choir-whisperer',n:1,xy:[[16,3]]},{id:'choir-cultist',n:2,xy:[[14,4],[18,4],[15,6]],sc:[3,2,2,1,1]}],
   gm:'Humming from the gantry. Two \u201cdock workers\u201d and a Whisperer walk down to the berth to take Dask home. Gaius holds the hatch for two rounds. If they get Dask, he\u2019s back with the Choir and the trail leads into the Hush (Mother Sabine\u2019s quest).'}],
 lsanctum:[
  {id:'audience',name:'An audience with the Founder',when:'As the party walks in under the dome.',
   gm:'Castor on his balcony, 20 ft up behind the railing (three-quarters cover from the floor), two revellers at the gala tables, a Prodigy on the east catwalk 10 ft over the vats. He talks first and offers them a Founding Membership. Phase 1 until he is Bloodied.'},
  {id:'gala-goes-on',name:'The Gala Goes On (lair action)',lair:'The Gala Goes On',max:2,maxSc:[3,2,2,1,0],when:'Lair action on initiative 20, at most twice (four revellers in all).',
   spawn:[{id:'lament-reveller',n:2,xy:[[2,24],[33,24]],sc:[2,2,2,1,1]}],gm:'Two corpses at the edges of the room sit up and start clapping.'},
  {id:'eye',name:'The third eye opens (Castor Bloodied)',when:'The first time Castor drops to half his max HP or less (his token shows it).',heal:{typeId:'lament-castor',dice:'2d10'},
   gm:'He drinks Ilsabet\u2019s last vial (heals 2d10, done for you) and tears the cloth off his forehead. His refractor field shorts out (no more resistance to ranged attacks). Navigator\u2019s Gaze and Warp Step are live; refill his Gaze. Lights flicker.'},
  {id:'warden',name:'Staff meeting: his Void-Warden',when:'Optional: if the party is winning too easily.',maxSc:[1,1,1,0,0],spawn:[{id:'lament-warden',n:1,xy:[[17,24]]}],
   gm:'The sanctum doors buckle and a Void-Warden pushes in behind the party. Castor\u2019s Staff Meeting legendary action can move it and make it attack.'}]
};

// Scaling to who actually shows up (GM screen: ⚔ Encounter → Who's here). design = the party (character levels) each map's fight
// was balanced for. Castor's sanctum was built for the whole crew (Antonio 6, Garrus 6, Talia 7, three cousins at 5); the other Lament
// maps and room 14C for Session 6's four (Antonio 6, Garrus 6, two cousins at 5); the rest for the two players. foes = bosses' numbers per step [Tougher, As written, Reduced, Light, Minimal] (null = as written);
// any other legendary foe just scales its HP. Groups use sc:[...] counts per step, waves maxSc:[...] launches per step.
window.FF_SCALE={
 design:{default:[6,6],lament:[6,6,5,5],lpromenade:[6,6,5,5],lengine:[6,6,5,5],lsanctum:[6,6,7,5,5,5],wazbolt:[6,6,5,5],claw:[6,6,5,5]},
 foes:{
  'lament-castor':[{hp:200,lres:3},null,{hp:140},{hp:115,leg:2,abil:{"Navigator's Gaze":{dc:16,dmg:'5d8'},"Founder's Address":{dc:15}}},
   {hp:85,leg:1,lres:1,abil:{"Navigator's Gaze":{dc:15,dmg:'4d8'},"Founder's Address":{drop:true}}}]
 }
};
