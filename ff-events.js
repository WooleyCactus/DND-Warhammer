/* Footfall random event tables for the GM Command Center (from the Session 4 cheat sheet, section 6). Edit freely. */
/* kind 'event' = town events, rolled from the Tonight's session tab; kind 'rumour' = the 🍺 Rumours button over the map
   (taverns and bars). area = where the table applies, so a town's tables are reused every visit. Add new tables only when
   Kevin asks for new ones while planning a session. */
window.FF_EVENTS=[
{
"key": "street",
"title": "Street events",
"die": "d20",
"rows": [
"Deck-quake. Gravity drops to half for a minute. Everything loose floats, including a stall of live squigs.",
"Pickpocket (Sleight of Hand +5) goes for the hymn-book. Perception DC 14 to catch a grubby kid with a three-note charm round her neck.",
"Dock Stop. A tech-priest contractor's \"copper-to-holy-optic upgrade\" crashes Oskar's dock cogitator. Every berth clamp on Footfall freezes for four hours; nothing launches. Strand's shuttle is stuck too (Strand clock paused), unless they're already out.",
"Press-gang tries to \"recruit\" a cousin (Gaius volunteers to be recruited so he can beat them up inside). Can become brawl 3.",
"The job interview. A smiling recruiter on Flophouse Row: \"Senior Void-Engineer, fully remote, unlimited leave, equity in the ship!\" Step one of the interview is giving him your ship's access codes to \"run a quick skills test\". (He's a thief. The last crew who took the test woke up with no ship.) Insight DC 12 spots it. Can become brawl 8.",
"The petition. 165,000 signatures, mostly servitors, demanding the tech-priests bring back the old Fabricator \"in the leather robe\". The council of the Furnace Core has rejected it. A servitor sobs, which servitors can't do.",
"Ork brawl spills out of a corridor. Join in, bet on it, or walk round. (Brawl 1.)",
"A Ledgerer clerk follows them taking notes. If confronted: \"Just a routine valuation of your kidneys, sir.\"",
"Lights die across the deck. In the dark, a hundred people hum three notes. The lights come back. Nobody mentions it.",
"A beggar sees the Ashgrave crest: \"Your lot left us all to die.\" Spits. Walks off. Has an old dynasty coin.",
"The lottery chit. A weeping man is digging through Granny Ferris's scrap for the Ledgerer lottery chit he binned by accident. It's worth 12,000₮. He'll give 10% to anyone who finds it (Investigation DC 15, an hour). If they find it: the Ledgerers honour it \"in convenient instalments over four hundred years\".",
"The streamer. Claw Wardens are arresting a vox-streamer who rode a cargo pallet down the coolant canal for views. His visa ran out three years ago. He begs the party to film it. Tobble Wrent (if rescued) is furious he didn't think of it.",
"Tip screen. A servitor at a stew stall asks for a tip: 20%, 25%, 30%, or \"a finger\". Ma Ketta, if she hears: \"We don't do that here, pet. Yet.\"",
"The Spine-Line tram rattles past and a door panel falls off it, mid-run. The tram company's vox: \"Within tolerances.\" A PC on board: Dex save DC 12 or dangles.",
"Bricked arm. A dock worker's bionic arm locks up mid-handshake with a PC: his Omnissiah+ subscription lapsed. 10₮ unlocks it. He can't reach his wallet; it's in the other hand.",
"A Vell boy with a caged bird finds Antonio: dinner, eight bells, the Grox back room. (The sit-down.)",
"Street preacher: \"The Maw is closing!\" People laugh, a bit too nervously. He's right (Maw clock, if you want it, +1).",
"Snazz Paulz walks past filming. He points the skull at a PC: \"Who's dis? Are you famous? Say PRYME.\" (Hook for §3.)",
"Squig loose. A runaway Attack Squig from the Pit races down the Spine with a Gretchin hanging onto the chain. Catch it (Athletics DC 13): Gitgrabba owes them a drink. (Brawl 2 if they fail.)",
"Vox from the singer (Antonio only): \"You found the Navigator. She sang beautifully, at the end.\" Use only after the Lament."
],
"area": "Footfall",
"kind": "event"
},
{
"key": "brawl",
"title": "When it turns into a fight",
"die": "d8",
"rows": [
"Ork brawl / post-fight riot. Nobody's angry; it's how Orks say hello. Foes: 4 Ork Boy + 4 Gretchin. Map: The Pit, or Footfall: the Spine.",
"Escaped squigs in the Spine market. Foes: 3 Attack Squig. Map: Footfall: the Spine.",
"The press-gang won't take no. Foes: 2 Claw Warden + Warden Sergeant (bribe: 300₮). Map: The Claw docks.",
"Jory Kell picks a fight at the bar: \"Inquisitor, eh? Prove it.\" Foes: Jory Kell (and the Kell brothers) + 2 Spine Knuckle. Map: The Gilded Grox, or Spine dive.",
"A Choir snatch team goes for the hymn-book in a crowd. Foes: Choir Whisperer + 2 Choir Cultist. Map: Footfall: the Spine.",
"Vell rent collectors lean on the stall the party is shopping at. Foes: 2 Vell Family Soldier + Vell Capo. Map: Spine dive, or Brass Uncle's.",
"Blackout: Hush mutants come up through a floor grate. Foes: 4 Hush Mutant. Map: The Hush.",
"The \"recruiter\" (7A, roll 5) and his crew try it the hard way at night. Foes: Bounty Hunter + 3 Underhive Ganger. Map: Flophouse Row."
],
"note": "Heat: brawl, no deaths +0 · public killing +2 · killing a Warden or shopkeeper +3. Whistle = 1d4 Claw Wardens in 1d4 rounds.",
"area": "Footfall",
"kind": "event"
},
{
"key": "rumour",
"title": "Overheard on Footfall",
"die": "d20",
"rows": [
"\"Ships that go near the singing in the void don't come back.\"",
"\"Strand hired the Rustcrows for something on a dead yacht. Then Nix started selling tickets to it.\"",
"\"Drakka's heart rate never goes over sixty. The Ledgerers check it on a slate. Like a bill.\"",
"\"Never bet DraftSquigz on credit. My brother's in a cage. He got Cage+, at least.\"",
"\"There's an Inquisitor on the station. Wears his seal in a little leather wallet. Very modern.\"",
"\"Somebody's buying Ashgrave star charts in old dynasty coin. Lots of them.\"",
"\"A preacher in the Hush can make you new. Remade.\"",
"\"Gitgrabba lost his banner at dice. Fixed dice, if you ask Grubnatz. Don't ask Grubnatz.\"",
"\"Old Soloket by the Wall of Names keeps dreaming the same star. Says there's a man standing on it.\"",
"\"The Kasballica pay good money for anything about a dead Navigator.\"",
"\"An unmarked shuttle docks at Berth Null every nine days. The Wardens don't log it.\"",
"\"Snazz Paulz wanted to fight Drakka. Drakka's people said no. So he fought someone's grandad.\"",
"\"Grubnatz never pays in cash. You get DraftSquigz 'Bonus Bets'. My cousin's got nine thousand in Bonus Bets and no teeth.\"",
"\"Rokky's coach is going round asking about a water bottle. Grotflix already bought the story, so he's asking for the sequel.\"",
"\"Man in a blue tux did a card trick at the Grox. The card caught fire. He said, 'Well, that's different.'\"",
"\"The Ledgerers do 'buy now, pay later' on augmetics now. Later is your kidneys. Both of them.\"",
"\"The Spine-Line says it runs on time ninety per cent of the time. They count the days it doesn't run at all as on time.\"",
"\"Claw Wardens get paid per arrest. End of the month, keep your papers in one hand and your purse in the other.\"",
"\"A tech-priest's going door to door with 'blessed' cogitator updates. My servitor took one. Now it only speaks in hymns and ads.\"",
"\"Ma Ketta watered the amasec once, back in '38. The Grox still had a riot. Don't mention '38.\""
],
"area": "Footfall",
"kind": "rumour"
},
{
"key": "inq",
"title": "The Inquisitor rumour (Antonio's lie)",
"die": "d12",
"rows": [
"A shopkeeper slides Antonio 50₮ \"for the Emperor's work\", unasked, and begs him not to look in the back room.",
"A sobbing man falls to his knees in the Spine and confesses to heresy (he once ate a xenos fruit). Crowd gathers. What does the Inquisitor do?",
"Snazz Paulz calls him out on the vox-feed (§3, way in 1).",
"Three ships try to leave Footfall at once \"for unrelated reasons\". The Claw jams for an hour. Ironjaw sends a one-word Vox: \"Really?\"",
"Brass Uncle sends a polite note: he's met a real one, and he'd like to \"compare seals sometime\". Heat +1 if Antonio ignores it.",
"A quiet woman in grey asks Antonio which Ordo he's with, then leaves without waiting for the answer. (Seed: a real Witch Hunter is on Footfall. Use her later, not tonight.)",
"Two Claw Wardens snap to attention when Antonio walks past and ask him to \"sign off\" on their arrest quota: forty names, mostly people who owe the Ledgerers money.",
"A shopkeeper offers Antonio 200₮ to \"investigate\" the stall next door for heresy. Ten minutes later the stall next door offers 300₮ to investigate the first one.",
"A street kid is selling \"OFFICIAL INQUISITION SEALS\" in the Spine, copied from a sketch of Antonio's badge. They're selling better than his, and they're better made.",
"A Ledgerer clerk asks, very politely, whether the Inquisition's Footfall office is registered for station tax, and leaves a 14-page form. It's due Friday.",
"A drunk at the Grox swears he served with \"Inquisitor Sopranius\" on a hive world Antonio has never heard of, and tells the whole bar a heroic story about him. It's flattering, and very easy to check.",
"Someone paints a big Inquisitorial \"I\" on the *Reckoner's Due* at its berth, with \"WE SEE YOU\" underneath. Fans or a threat? Nobody saw who did it."
],
"area": "Footfall",
"kind": "rumour"
}
];
