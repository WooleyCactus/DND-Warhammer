// Planned enemies for the ready-made Footfall maps (Session 4-5 quest fights + the Pit ladder).
// When the GM loads one of these maps with "Place the planned enemies" ticked, map.html adds these
// Bestiary tokens. Each group: id = Bestiary id, n = how many, at = a room name on that map
// ('@foe' = the map's enemy start point), hide = start hidden from players (ambushes, things that rise later).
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
  {id:'ff-rustcrow',n:2,at:'Cargo hold'},{id:'lament-reveller',n:4,at:"Founder's Promenade",hide:true},{id:'lament-prodigy',n:1,at:'Mirror salon (tonic bar)',hide:true},
  {id:'lament-warden',n:1,at:'Engine room'},{id:'lament-cherub',n:1,at:'Engine room'},
  {id:'lament-castor',n:1,at:"Founder's sanctum (Navigator's chamber)",hide:true},{id:'lament-reveller',n:2,at:"Founder's sanctum (Navigator's chamber)",hide:true}],
 hush:[{id:'ff-hush-mutant',n:4,at:'Corridors',hide:true}],
 singing:[{id:'choir-whisperer',n:2,at:'Catwalk (dry)'},{id:'choir-remade-preacher',n:1,at:'Flooded reactor hall'},
  {id:'choir-cultist',n:4,at:'Flooded reactor hall'},{id:'choir-remade',n:2,at:'Flooded reactor hall',hide:true}],
 fangz:[{id:'ffn-gorbad-bigmouf',n:1,at:"Gorbad's bunk (the banner)"},{id:'ork-boy',n:5,at:'Bunk hold'},{id:'gretchin',n:6,at:'Gretchin corner'},{id:'squig-attack',n:2,at:'Squig pen'}]
};
