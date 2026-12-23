/* Footfall random event tables for the GM Command Center (from the Session 4 cheat sheet, section 6). Edit freely. */
/* kind 'event' = town events, rolled from the Tonight's session tab; kind 'rumour' = the 🍺 Rumours button over the map
   (taverns and bars). area = where the table applies, so a town's tables are reused every visit. Add new tables only when
   Kevin asks for new ones while planning a session. Session 6 (2026-12-21) added Flophouse Row, the tug ride and the Lament. */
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
},
{
"key": "flophouse",
"kind": "event",
"area": "Flophouse Row",
"title": "Flophouse Row street events",
"die": "d8",
"rows": [
"Micro-living open house. A realtor in a sash leads six couples through a single coffin bunk: \"Cozy, walkable, steps from the reactor. Three hundred thousand Thrones, and that's a steal in this market.\" The couples start a bidding war. One asks Antonio if he's the seller.",
"Rent-a-Saint. A man in a cardboard halo blesses bunks for 5₮, and un-blesses your neighbour's for 10₮. Two flophousers are about to knife each other over a \"blessing dispute\". Breaking it up: Persuasion DC 12, or Polly just stands between them.",
"The rent strike. Forty bunkers are picketing \"dynamic pricing\" (the rent goes up while you sleep). They want the party to sign the petition. Signing: the landlord Nessa won't tell them anything for free. Refusing: they boo, and someone throws a shoe.",
"Gig courier. A servitor in a SwiftGrot cap delivers a cold stew to the wrong coffin, rates Antonio one star and rolls off. For the rest of the night, every shopkeeper on Footfall can see Antonio is a one-star customer (+10% prices until he fixes it).",
"The guard board. \"GUARDS WANTED. 100₮ A DAY. BRING YOUR OWN GUN, ARMOUR AND BLOOD.\" A queue of sad hard men. For 100₮ one of them will stand on the tug's dock and \"watch it\" (he does; nothing more).",
"The doom-scroller. A man in bunk 9A reads the Ledger feed out loud to nobody: Strand's shares are up, Ledger loans are 229%, and \"Founding Memberships are BACK, by popular demand.\" He also says Strand's shuttle has been fuelling since dawn.",
"The recruiter is watching. Across the row, the smiling recruiter is on his vox, looking right at them. He waves. \"Servus Ben Doveris! Rock star! Your access codes bounced. Let's circle back.\" Then he's gone into the crowd. (His crew jumps them on the way out of the Coffin Stack: wave \"On the way out: the recruiter's crew\" on the Coffin Stack map.)",
"Every bunk on Tier C hums three notes at the same moment, then stops. Nessa, without looking up: \"Pipes.\""
]
},
{
"key": "tug",
"kind": "event",
"area": "The tug",
"title": "On the tug out",
"die": "d6",
"rows": [
"Hold music. Silvian insists the tug has \"the good vox\". It only plays the Ledger House's hold music: \"Your debt is important to us. You are caller number... four hundred... and twelve.\" For the whole trip.",
"Space toll. An Ork toll-drone pulls alongside: \"SPACE ROAD TAX. TWENTY FRONES.\" Silvian outflies it (Dex DC 12), or they pay, or it slaps a parking clamp on the tug. The tug flies fine; it just honks every ten seconds until someone shoots the clamp off.",
"Champagne debris. Frozen bottles from the yacht drift past the window. One is real amasec (150₮). Garrus's mag boots let him walk out on the hull and grab it (Athletics DC 10); anyone else, DC 15 or they're dangling on a tether.",
"Overtaken. Strand's shuttle flashes past, all cream and gold, and its pilot says on the open channel: \"On your left.\" (If Strand's race is at 1, it's behind them instead, and Silvian floors it: they arrive first.)",
"Space-sick. Polly throws up in his helmet. He blames the sandwiches. His Founding Member pin floats off; catching it is a Dex DC 10. If nobody catches it, Polly sulks: disadvantage on his first attack aboard, and he can't use the servants' door.",
"A beacon. Nix's little tour pod is drifting loose with its pilot, Kettle, inside, out of fuel and terrified. Towing it costs ten minutes. Kettle tells them three tourists are still alive in the radio room, and one of them is \"a Strand\"."
]
},
{
"key": "lament",
"kind": "event",
"area": "The Lament",
"title": "Aboard the Lament",
"die": "d10",
"rows": [
"The ship's speakers play an ad: \"Tired of paying for things? Become the thing people pay for. Founding Membership: because the Throne never sent YOU a thank-you card.\" Castor's voice. Nothing else happens.",
"A cleaning servitor has polished the same brass statue of Castor for a year and worn its face off. If anyone talks to it, it follows them politely offering warm towels, which helps nobody, all night.",
"The tipping machine. A gilded automat at the next doorway asks: \"Would you like to leave a tip? 18% · 22% · 25%.\" Ignoring it locks the door for one round. Punching it opens it. It says \"Thank you!\" either way.",
"Lights out for a minute. A little girl giggles from inside a vent. When the lights come back, a trail of Thrones leads toward the engine room (1d6 × 10₮ if they pick it up).",
"A frozen guest at a table is still holding a full bottle of Clarity. Taking it: one random tonic (section 9). The hand comes with it.",
"A camera-skull follows them and reads out each person's estimated net worth. Garrus scores highest. Antonio comes out negative. Polly's says \"BRONZE\". Silvian's says \"UNDISCLOSED\", and he looks very pleased.",
"Gravity hiccup. The deck tilts ten degrees for a moment. Glasses, chairs and Thrones slide; 1d6 × 10₮ ends up at someone's feet, and anyone on a railing or gallery makes a Dex save DC 10 or falls prone.",
"Two Gilded Revellers waltz past, oblivious. They only fight if someone interrupts: \"Excuse me, we're DANCING.\" (On whatever map you're on: ⚔ Encounter → quick add → \"Gilded Reveller\" × 2.)",
"A brass plaque plays one of Castor's speeches by itself. Under it, Antonio hears the three notes. Wisdom save DC 12 or 1 Insanity.",
"A Void-Warden's whale-groan shakes the whole deck. Somewhere far off, a girl's voice: \"Mister Warden! More guests!\" Tick Strand's race if they're dawdling."
]
}
];
