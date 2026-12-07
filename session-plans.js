/* Session run sheets for the GM Command Center's "Tonight's session" tab. One plan per prep packet / PDF.
 * Built by tools/session_plan.py from the packet's HTML; safe to edit by hand (keep the PLANS/END markers).
 * Plan: {id, n (session number), title, date (YYYY-MM-DD), pdf (file name), sub (one line), goals [text],
 *        sections [{id, title, blocks [...]}]}
 * Block: {h: sub-heading} {p: text} {read: read-aloud} {gm: GM tip} {ul: [text]} {ol: [text]} {table: [[header...], [cell...], ...]}
 * Text marks: **bold**, *italic*, {{a line to say out loud}}, newline = line break.
 * What the GM ticks off or writes at the table is NOT stored here: it lives in gm_data.planState[planId]. */
window.RTM_PLANS=/*PLANS*/[
 {
  "id": "s3",
  "n": 3,
  "title": "Session 3 — The Run to Footfall",
  "date": "2026-12-06",
  "pdf": "session-3-run-to-footfall.pdf",
  "sub": "GM packet · Rogue Trader 5e · Party: Antonio Sopranius, Garrus Rook, Captain Talia (pilot) + Antonio's cousins Gaius, Silvian, Paulianus (GM-run) · Prisoner: Helmsman Dask · Ship: corvette *Reckoner's Due* (limping) · 1 gp = 10 Thrones (₮)",
  "played": "**Played 2026-12-06.** They snuck through the picket and refused the 200₮ shakedown; Antonio's Rosette selfie got the first berth free; Oskar was paid 100₮ for silence; Ironjaw offered the *Saint Ossian's Lament* job. Dask is still a prisoner. Full account: the Session 3 entry in the session log.",
  "goals": [
   "The short trip: question Dask, read the hymn-book, the thing on the hull",
   "The picket: roll the secret d20 (talk, shakedown or ambush)",
   "Dock with Oskar Vay: the bribe, the gangway, Venn leaves, decide Dask",
   "Read aloud: what Footfall is; Talia's where-to-go-first",
   "Free roam, then dangle quests A (Sabine), C (Venn) and D (Vell)"
  ],
  "sections": [
   {
    "id": "0-read-this-first",
    "title": "0 · Read this first",
    "blocks": [
     {
      "h": "Where we are (confirmed by Kevin)"
     },
     {
      "ul": [
       "The party is **on the ship, en route** from the Breach to Footfall. They have **not** landed.",
       "**Deacon Morrow is dead.** (Save him for a possible second boss later. Nothing tonight needs him.)",
       "**Dask hasn't been questioned yet.** Antonio hasn't read his mind.",
       "The *Penitent Fortune* is gone. The **Bloodletter** came through the breach and is still out there.",
       "Loot on hand: Morrow's **hymn-book**, Garrus's **forged Inquisitorial Rosette**, servo-skull **Brother Snark**, grey ration bars. 1,600₮ each to Antonio and Garrus.",
       "**Level 6:** sheets still say 5. Level them up before the first scene."
      ]
     },
     {
      "h": "Tonight's shape"
     },
     {
      "table": [
       [
        "Time",
        "Scene"
       ],
       [
        "0:00–0:20",
        "§1 The short trip (Dask, the hymn-book, a scare)"
       ],
       [
        "0:20–0:50",
        "§2 The picket: **secret d20**. Talk, shakedown or ambush fight"
       ],
       [
        "0:50–1:10",
        "§3 Docking and the bribe; the gangway"
       ],
       [
        "1:10–1:25",
        "§4 Read-aloud: what Footfall *is*"
       ],
       [
        "1:25–end",
        "§5–7 Free roam, then dangle the side quests"
       ]
      ]
     },
     {
      "h": "Why they can't just leave"
     },
     {
      "ul": [
       "Dask's sabotage: full repair **6,000₮** (partial, \"flies badly\", 2,000₮), or free through Wazbolt (§6, quest C).",
       "Berth: **50₮ a day**.",
       "Auditor Venn: the dynasty's debt now sits on *them*, personally."
      ]
     },
     {
      "h": "Clocks"
     },
     {
      "p": "Ledgerer debt **0/8** (+1 as they dock) · Maw collapses 0/12 · Footfall **Heat 0/6** (see §8)."
     },
     {
      "gm": "**Off-path rule of thumb:** whatever they do, let it work, then have one of the quest-givers in §6 cross their path. Every NPC there has a \"comes to find them\" line."
     }
    ]
   },
   {
    "id": "1-the-short-trip-15-20-min",
    "title": "1 · The short trip (15–20 min)",
    "blocks": [
     {
      "read": "**Read aloud:** The Breach is a red smear behind you now. The *Reckoner's Due* shudders every few seconds, like an animal that's been shot and hasn't noticed yet. Two days to Footfall, if the drive holds. In the hold, Helmsman Dask is still taped to a chair, and he's still humming. Low, high, low. Gaius has put a bucket over his head. It hasn't helped."
     },
     {
      "p": "Ask each player: {{\"What are you doing on the trip?\"}} Then use one or two of these. Skip anything that doesn't grab them."
     },
     {
      "h": "A · Dask (the prisoner)"
     },
     {
      "p": "Terrified, sullen, then eerily calm. Begs, then preaches. Give **one fact per good roll or good idea** (Intimidation/Persuasion DC 13, or a clever threat from the cousins):"
     },
     {
      "ol": [
       "\"The Choir found me on our last Footfall stop. They're in every deck now.\"",
       "\"I cut the drive so you'd *have* to stay at Footfall. The singer wants guests.\"",
       "\"There's a shrine up-spine. Mother Sabine's. Half her flock sings with us now.\" (→ quest A)",
       "**Antonio reads his mind** (telepathy or Insight DC 13): under the humming, {{\"the Prophet's voice speaks in the dark under Footfall. He'll remake us all.\"}} Don't explain who the Prophet is."
      ]
     },
     {
      "p": "If told Morrow is dead, he laughs: {{\"Dead? The Deacon? Dead's just a door.\"}} (Optional seed for Morrow's return.)"
     },
     {
      "p": "**Cousins:** Gaius wants to \"put him out the airlock, just a little bit.\" Paulianus: \"I TOLD you he was weird!\" Silvian has started billing Dask for the tape."
     },
     {
      "h": "B · The hymn-book clue"
     },
     {
      "p": "Whoever reads Morrow's book notices the margin notes are in a neat, aristocratic hand, and the verses are numbered oddly: {{\"Seventh light, then three to the dark, then the singer at the hundred and twelfth.\"}} If Talia sees it, she goes quiet: {{\"I've seen that handwriting on dynasty orders.\"}} **Don't** say it's star coordinates."
     },
     {
      "h": "C · Something on the hull (night 2, a scare, not a fight)"
     },
     {
      "read": "The lights dim. In the viewport, your reflections move a heartbeat after you do. Then, slowly, something drags along the outside of the hull, from the bow to the stern. Like claws. Like it's taking its time. Then nothing. In the hold, Dask has stopped humming for the first time in two days."
     },
     {
      "p": "Dask whispers: {{\"It followed the song.\"}} Optional: Wis save DC 12 or a point of Insanity. It's gone by morning. (It's the Bloodletter, still out there. Don't confirm.)"
     },
     {
      "h": "D · Talia sets up the arrival"
     },
     {
      "p": "On day 2, Talia comes down to the hold: {{\"Footfall in six hours. Station rules: there aren't any. Keep your hands where people can see them, keep the cousins off the gangway, and let me do the talking at the picket. That's not a request.\"}} (Her full \"where I'd go first\" speech is in §5.)"
     }
    ]
   },
   {
    "id": "2-the-picket-the-secret-d20",
    "title": "2 · The picket (the secret d20)",
    "blocks": [
     {
      "read": "**Read aloud:** Six hours later, Footfall comes out of the dark. At first it's just a glow, like a city on fire seen from very far away. Then it fills the viewport: a mountain of dead ships. Then something closer, between you and it: a loose line of armed tugs, gunboats and scavenger barges, painted in a hundred different colours, drifting across the approach lane like dogs across a road. Every one of them turns its running lights toward you. The vox clicks.\n\"Unknown corvette. You're leaking plasma, you're flying slow, and you're in the toll lane. Cut your drive and state your business.\""
     },
     {
      "h": "How the roll works"
     },
     {
      "p": "Roll a **d20 behind the screen** as they cross the picket. Add these, then read the result:"
     },
     {
      "table": [
       [
        "Modifier"
       ],
       [
        "They answer the hail politely, or Talia does the talking",
        "+2"
       ],
       [
        "Talia makes a Piloting/Dex check DC 14 to fly \"like we're not wounded\" (success)",
        "+3"
       ],
       [
        "They name the Ashgrave dynasty on the open vox (everyone knows it's broke and weak)",
        "−3"
       ],
       [
        "They're rude, threaten the picket, or refuse to cut the drive",
        "−3"
       ],
       [
        "Garrus flashes the forged Rosette on the vox",
        "see below"
       ]
      ]
     },
     {
      "table": [
       [
        "Total",
        "What happens"
       ],
       [
        "**1–5**",
        "**AMBUSH.** Pick or roll d3: **1** Rustcrow boarders · **2** Ork raiders · **3** the toll boat turns ugly. Fights below."
       ],
       [
        "**6–10**",
        "**Shakedown.** A gunboat demands a **200₮** \"Maw toll\" from a ship that clearly can't run. Persuasion DC 13 halves it. Refusing hard = fight 3."
       ],
       [
        "**11–16**",
        "**Routine.** A bored warden: \"Toll's 50. Welcome to Footfall. Don't die in my lane.\" Waved through."
       ],
       [
        "**17+**",
        "**Lucky.** A dock-tug pilot (Old Sorrow) offers a free tow (\"Can't stand watching a ship limp\") and gives them one rumour (§8) on the way in."
       ]
      ]
     },
     {
      "p": "**The forged Rosette:** Deception with advantage. Success = whatever the roll was, they're waved through in terrified silence, no toll. But **word spreads**: the dock already knows \"an Inquisitor came in on a limping corvette\" by the time they land. Anyone on Footfall who has seen a real rosette (Brass Uncle, Sister Gristle) is hostile if they see it. Failure: treat as a **1–5** result, fight 3 (the wardens want a closer look)."
     },
     {
      "gm": "**Spooky extra (any result):** as they cross the line, every open vox channel plays three notes, low-high-low, sung by a crowd, for six seconds. Then normal dock chatter resumes as if nothing happened. Antonio hears it louder than anyone. Nobody on the picket mentions it."
     },
     {
      "h": "Who fights, and where"
     },
     {
      "p": "Every enemy below is in the app's **Bestiary** (map → add token → search the name). No stat blocks needed."
     },
     {
      "p": "**The map:** Map → Footfall locations → **\"Picket ambush: boarding the Reckoner's Due\"** (search \"picket\"). Bridge, corridor, quarters, galley, airlock, engine room with plasma leaks, cargo hold with Dask's chair, the boarding tube and gangway, and the enemy craft's deck (starts hidden; reveal it if they push across)."
     },
     {
      "p": "**Sizing:** the base numbers are for Antonio, Garrus and Talia. If the cousins jump in (they will, it's their ship), add the \"+ cousins\" line."
     }
    ]
   },
   {
    "id": "2a-the-three-ambushes",
    "title": "2a · The three ambushes",
    "blocks": [
     {
      "h": "Fight 1 · Rustcrow boarders"
     },
     {
      "read": "A scavenger barge drifts alongside with its lights off. Then a clang shakes the whole ship: a boarding tube has bitten into the cargo hold. The vox crackles with a woman's amused voice. \"Salvage law, sweethearts. Whoever's still breathing.\""
     },
     {
      "ul": [
       "**Bestiary:Bosun Krell** + **5 × Rustcrow Scavenger**. + cousins: 3 more Rustcrow Scavengers. (Footfall Station → Rustcrows)",
       "**Where:** they come through the **boarding tube** into the **cargo hold**, where **Dask is taped to his chair**.",
       "**Twist:** round 2, a pirate cuts Dask loose (\"bonus cargo\"). Dask runs for the boarding tube. If he makes it, he's gone to Footfall (and turns up in the Hush later).",
       "**Crowmother Nix** (in the Bestiary too, but she's CR 6: only if they storm her deck) stays on her barge, talking on the vox the whole time. She calls it off when the Bosun drops or half her crew is down: \"Fair's fair. No hard feelings, eh?\"",
       "**Talk it down:** Persuasion DC 15, or 300₮, ends it. Nix admits a rich man on Footfall pays well for anything from Ashgrave ships (Factor Strand). She's a hireable salvage crew later.",
       "**Loot:** 2d10×10₮, boarding cutter (as a heavy axe, ignores 5 points of a door's or hull's damage threshold), a Rustcrow crow-feather token (\"Nix owes you a drink\")."
      ]
     },
     {
      "h": "Fight 2 · Ork raiders (Da Rusty Fangz)"
     },
     {
      "read": "Something huge and rusty swings out of the picket line, painted red, with teeth welded to the bow. \"OI! DAT ONE'S BROKE! FREE SHIP, LADZ!\" It rams you. The whole deck jumps. Then the hatch is being chopped open from the outside, and the chopping is singing."
     },
     {
      "ul": [
       "**Bestiary:Ork Nob** (name him Skabrak) + **4 × Ork Boy** + **4 × Gretchin**. + cousins: 3 more Ork Boyz. (Orks)",
       "**Where:** the Orks ram the **airlock** (the gangway on the map); the Gretchin scatter to the **engine room** to \"borrow\" parts. Each round a Gretchin is in the engine room unchecked, roll d6: on a 1 the drive is damaged more (repairs +500₮).",
       "**Orks respect a fight.** If the Nob drops in melee, the rest grin, cheer and leave: \"Dat was propa! Come to da Pit!\" (A direct hook to Gitgrabba, quest B.)",
       "These are **Da Rusty Fangz**, the crew that won Gitgrabba's banner. If anyone searches the Nob: a dice-cup and a scrap of red banner cloth.",
       "**Loot:** a choppa, a slugga, 1d6×20₮ in teeth (Ork money; Wazbolt and Gitgrabba accept it)."
      ]
     },
     {
      "h": "Fight 3 · The toll boat turns ugly"
     },
     {
      "read": "The gunboat comes alongside, too close. A boarding ramp slams across. Wardens in battered flak armour step aboard with shock mauls humming. Their sergeant chews an unlit cigar. \"Inspection. Hands where I can see them. Let's see what a ship this broke is hiding.\""
     },
     {
      "ul": [
       "**Bestiary:Warden Sergeant** + **5 × Claw Warden**. + cousins: 3 more Claw Wardens. (Footfall Station → Claw Wardens)",
       "**It's a shakedown, not a death match.** They want money or something shiny. 300₮, the rosette (if it works), or anything worth 300₮ ends it. Spotting **Dask** taped up makes them greedy: \"That's a kidnapping. That's expensive.\"",
       "Wardens fight to **subdue** (shock mauls). They surrender if the Sergeant falls.",
       "**Consequence:** if they kill wardens, start Footfall at **Heat 2** (§8): Warden-Captain Hesk Damarr wants a word when they dock."
      ]
     }
    ]
   },
   {
    "id": "2b-bestiary-quick-list-for-tonight",
    "title": "2b · Bestiary quick list for tonight",
    "blocks": [
     {
      "table": [
       [
        "Situation",
        "Search the Bestiary for"
       ],
       [
        "Picket: Rustcrow boarders",
        "Rustcrow Scavenger · Bosun Krell · Crowmother Nix"
       ],
       [
        "Picket: Ork raiders",
        "Ork Boy · Gretchin · Ork Nob"
       ],
       [
        "Picket / docks: wardens",
        "Claw Warden · Warden Sergeant · Warden-Captain Hesk Damarr"
       ],
       [
        "Dask gets loose",
        "Helmsman Dask (Hollow Choir)"
       ],
       [
        "Brawl on the Spine",
        "Spine Knuckle · Vell Family Soldier · Vell Capo · Black Brotherhood Enforcer"
       ],
       [
        "Locals defend their corridor",
        "Deck Militiaman · Militia Sharpshooter · Militia Watch-Captain"
       ],
       [
        "Heat 4+ hunters",
        "Ledgerer Collector · Death-Cult Assassin"
       ],
       [
        "They attack the Dockmaster",
        "Dockmaster Ironjaw (+ Claw Wardens)"
       ],
       [
        "Anyone goes into the Hush",
        "Hush Mutant · Choir Cultist · Choir Whisperer"
       ],
       [
        "Pit fight / Gitgrabba",
        "Ork Nob · Ork Kaptin · Ork Boy"
       ]
      ]
     },
     {
      "gm": "**If a fight goes badly:** the picket's horn blares, the Dockmaster's tugs are coming, and everyone scatters."
     }
    ]
   },
   {
    "id": "3-docking-the-bribe-and-the-gangway-15-2",
    "title": "3 · Docking, the bribe and the gangway (15–20 min)",
    "blocks": [
     {
      "read": "**Read aloud:** Past the picket, the station swallows the sky. Up close, Footfall isn't one thing. It's thousands. A cathedral-ship's prow juts out over an Ork hulk's rusted belly. A Navy cruiser's broken spine has been welded sideways onto a grain barge. Cranes as tall as hive-spires swing between them, dragging cargo pods on chains. Everywhere, little craft dart and weave like flies around a carcass. Your vox is full of noise: hawkers, prayers, dock-music, threats, a man selling \"genuine\" saints' bones, someone screaming in a language you don't know. Then one bored voice cuts through all of it."
     },
     {
      "h": "The berth-master: Oskar Vay"
     },
     {
      "p": "Oskar runs berth assignments for **Dockmaster Ironjaw** from a booth at the docking claw. He's the guy you bribe. Thin, greasy, fingerless gloves, a data-slate in each hand, a cup of recaff that's been cold since last week. He calls everyone \"Captain\" and says the berth number like he's doing you a favour."
     },
     {
      "p": "\"Name of vessel. Intentions. Or a bribe. Whichever's shorter.\""
     },
     {
      "table": [
       [
        "They give Oskar…",
        "They get…"
       ],
       [
        "**Nothing / argue**",
        "**The Rust Berths** in the Claw. Leaky, dark, next to the Ork hulks. Berth 50₮/day anyway. Urchins strip a hull panel overnight unless someone guards it (repairs +200₮)."
       ],
       [
        "**20₮**",
        "A good berth on the **Spine side**, a short walk to the bars and the Bazaar."
       ],
       [
        "**100₮**",
        "Spine-side berth **and** \"I didn't see anybody taped to any chairs.\" Nobody asks about Dask."
       ],
       [
        "**500₮**",
        "The ship **isn't logged at all**. The Ledgerers and Factor Strand can't find them for 2 days (Venn still knows, he's on board)."
       ],
       [
        "**Intimidate (DC 14)**",
        "Works once. Oskar smiles, gives the Spine berth, and tells Ironjaw. Prices at the Junk Tithe are +25% for them."
       ],
       [
        "**The forged Rosette**",
        "Free best berth, no questions, very sweaty Oskar. Word spreads (Heat doesn't rise, but everyone now knows \"the Inquisitor's ship\")."
       ]
      ]
     },
     {
      "p": "**Dockmaster Ironjaw** herself (broad woman, steel jaw riveted to her skull, chews bolts when thinking) comes down to look at the ship once it's clamped: {{\"Who did *that* to a good corvette? Shameful. You want it fixed, it's six thousand. You want it fixed cheap, go find an Ork named Wazbolt and don't tell me about it.\"}} She is the honest one; she doesn't take bribes, but she does hire salvage crews (quest E)."
     },
     {
      "h": "The docking claw"
     },
     {
      "read": "A pair of iron jaws, each the size of a hab-block, closes around the *Reckoner's Due*. The hull groans like it's in pain. Talia pats the bulkhead. \"Sorry, girl.\" Then the gangway drops, and Footfall's smell comes in: hot metal, cooking fat, incense, engine oil and too many people."
     },
     {
      "h": "The gangway crowd (pick two)"
     },
     {
      "ul": [
       "A **press-gang** of four big men looking the cousins up and down: \"Strong lads. Ever fancied a career in the void?\" Gaius: \"We got careers.\"",
       "**Three urchins** offer to \"guard\" the ship for 5₮ a day. \"From us, mostly.\"",
       "A hawker selling **genuine saints' fingers**, 10₮ each. He has at least eleven of the same saint.",
       "An **Ork** who wants to buy Gaius. Opening offer: 40 teeth. \"'E's big. I like 'im.\"",
       "(If they killed Wardens at the picket) **Warden-Captain Hesk Damarr** waiting with four Wardens and an unlit cigar: \"I don't care what you did. I care who saw it.\""
      ]
     },
     {
      "h": "Venn leaves, and the Dask decision"
     },
     {
      "p": "**Auditor Venn** straightens his coat: {{\"I shall be at the Ledger House. We'll discuss the payment schedule. Today is the—\"}} and he says the date. **Ledgerer debt +1.**"
     },
     {
      "p": "**What happens to Dask?**"
     },
     {
      "ul": [
       "**Sell him to Venn:** 500₮. He's evidence of sabotage, and Venn loves evidence.",
       "**Keep him** on the ship: Paulianus sleeps with one eye open. He's useful later.",
       "**Let him go and tail him:** Stealth DC 14. He runs down into the lower decks (the Hush) to a shrine-side stair. A good lead into quest A.",
       "**Hand him to the Wardens:** they'll \"lose\" him for 50₮. He's free by tomorrow."
      ]
     }
    ]
   },
   {
    "id": "4-what-footfall-is-read-this-to-them",
    "title": "4 · What Footfall is (read this to them)",
    "blocks": [
     {
      "read": "**Read aloud, as they walk off the gangway:**\nFootfall was never built. It *happened*. For three thousand years, ships have limped out of the Maw, the only safe road into the Koronus Expanse, and some of them never left. Their crews welded them to the ships beside them. Then more ships came, and more, until the wrecks became a reef, and the reef became a city. Nobody knows how many hulls are in it now. Some of them aren't human.\nAt the centre of it all is the **Furnace Core**, a reactor so old that nobody alive understands it. It glows through every deck like a sunset that never ends, and everything here is always a little too hot. Tech-priests chant at it in shifts. Nobody turns it off, because nobody knows how.\nThere's no Governor here. No Arbites. No Imperial law at all. The rule on Footfall is simple: **whoever owns the deck you're standing on makes the law on it.** The Ledgerers own the debts. The Vell family owns the Spine. The Orks own the Pit. Everyone else rents.\nYou walk out of the Claw, the docks, into a canyon of iron. Cranes groan overhead. A Warden hangs a debtor's cage off a chain above the walkway, and the man inside weeps and begs for 100 Thrones. Further on, the corridors open up into a street, if a street can run through the inside of a dead battleship. Ceilings three storeys high, strung with prayer-flags, cargo nets and washing. Food stalls fry something on hot plates. A preacher on a crate shouts that the Maw is closing, and people laugh, a little too loud. Somebody's hab-shrine plays a hymn on a cracked vox. An Ork walks past carrying a squealing pig-thing under one arm and a door under the other.\nEvery face you pass is from somewhere else: voidborn with long thin limbs, hive-scum with gang tattoos, pilgrims, deserters, merchants in silk, mutants who don't bother hiding it. Everyone is selling something. Everyone owes somebody. And all of them glance once, quickly, at your ship's crest, at your weapons and at the size of your cousins, and then decide whether you're customers, marks or trouble.\nWelcome to Footfall. The last stop before the dark."
     },
     {
      "h": "Talia's \"here's where I'd go first\" (read or paraphrase)"
     },
     {
      "read": "\"Right. Listen, because I'm only saying this once and then I'm going to go yell at a mek. If it were me? **Ma Ketta's Gilded Grox** on the Spine first. Rooms, food, and Ketta hears everything. Buy a round and you'll hear what's going on. Need iron? **Brass Uncle's Arms** in the Bazaar of Hulls for guns. **Sister Gristle** at the Hacksaw Saint for blades and plate. If you want the cheapest mechanic on this rock, that's an Ork called **Wazbolt**, in the Pit. Bring earplugs. And don't buy anything from the hooded thing with the jars unless you're ready to pay in something other than coin. Me? I'll be on the ship. Somebody has to stop the cousins selling the plating.\""
     }
    ]
   },
   {
    "id": "5-the-districts-one-read-aloud-each-as-t",
    "title": "5 · The districts (one read-aloud each, as they wander)",
    "blocks": [
     {
      "h": "The Claw (the docks)"
     },
     {
      "read": "Clanging cranes, oil that drips like rain, shouting in forty accents. Ships hang in iron jaws all around you, being fed, fixed or stripped. A crane-cab dangles over everything on a chain, and from its window someone with a steel jaw is watching."
     },
     {
      "p": "**Who:** Dockmaster Ironjaw (quest E), Oskar Vay, press-gangs, Granny Ferris's **Junk Tithe** (scrap, tools, cybernetics; roll on Curios for 200₮). The **Gallows Crane** where debtors hang in cages."
     },
     {
      "h": "The Spine (main street)"
     },
     {
      "read": "The main road of Footfall runs through the gutted keel of a battleship. Taverns, flophouses and gambling dens are built into the old gun decks. Music from six bars at once. Men in good suits stand on every corner and don't buy anything."
     },
     {
      "p": "**Who:Ma Ketta** and the **Gilded Grox** (rooms 20₮/night; best place for rumours), the **Vell family** (they own this street), **Sister Gristle's Hacksaw Saint** (melee, armour)."
     },
     {
      "h": "The Bazaar of Hulls"
     },
     {
      "read": "A market inside a dead cathedral-ship. Stalls fill the nave from wall to wall, under stained glass that's been patched with sheet metal. Incense, spice, gunsmoke and fried grox. Somewhere a servitor is reading out prices in a dead man's voice."
     },
     {
      "p": "**Who:Brass Uncle's Arms** (three augmetic arms; guns, ammo, grenades), **Gaunt-Ghhul's Memory Stall** (a hooded xenos selling memories in jars, only trades in secrets and promises), **Factor Iolo Strand** (rival, see §6)."
     },
     {
      "h": "The Pit"
     },
     {
      "read": "You hear it before you see it: drums, cheering and a noise like a ship being hit with another ship. An Ork drinking-hall built around a fighting ring. Teeth on the floor. A banner-pole stands empty above the bar, and nobody's allowed to mention it."
     },
     {
      "p": "**Who:Kaptin Gitgrabba** (quest B), **Wazbolt the Mek** and his Kustom Shop (quest C). Fights every few hours; betting welcome. Brawling is fine here. Murder still isn't."
     },
     {
      "h": "The Ledger House"
     },
     {
      "read": "The only clean deck on the station. White walls, cold air, silent clerks with quills. Every sound you make echoes. On the wall, in gold letters: *ALL DEBTS ARE PAID.*"
     },
     {
      "p": "**Who:Auditor Venn**, and his superior **Lady Merrow Quill**. The party's debt lives here (quest C)."
     },
     {
      "h": "Shrine of the Last Light"
     },
     {
      "read": "A tiny chapel built into an old escape-pod bay, crammed with candles and cracked saints. It's far too full. The congregation prays shoulder to shoulder, and when they finish a prayer, a few of them keep humming."
     },
     {
      "p": "**Who:Mother Sabine Varro** (quest A). **Saints & Sundries** next door (medicine, holy water; a Healing Potion is 500₮)."
     },
     {
      "h": "The Hush (below everything)"
     },
     {
      "read": "Below the Spine, below the Bazaar, the lights stop working. Nobody fixed them. The lower decks are damp, dark, and so quiet you can hear water dripping three corridors away. People who live down here don't come up much. People who go down sometimes don't come back."
     },
     {
      "gm": "**What the Hush is (keep it simple):** the old, dead lower decks of the station. Smugglers, mutants and the poor live there. Tonight it's just **a rumour and a direction**. The only thing they need to know: \"people go down there and don't come back,\" and lately the ones who come back **hum**. Don't send them down unless they choose quest A. You can decide what's really down there later."
     }
    ]
   },
   {
    "id": "6-the-side-quests-clear-dangles",
    "title": "6 · The side quests (clear dangles)",
    "blocks": [
     {
      "p": "Let them wander first. Then dangle **two or three**. Each quest has: who gives it, how it **finds them** (so you never have to force it), the exact pitch, and what they get. Recommended tonight: **A, C, D** (main plot, fix the ship, Antonio's spotlight). B is your \"they want a fight\" option, E your \"they want to go back into space\" option."
     },
     {
      "h": "A · Mother Sabine's missing flock (main plot)"
     },
     {
      "p": "**Giver:** Mother Sabine Varro, exhausted priest, hasn't slept in days. Kind. **Pay:** 3,000₮."
     },
     {
      "p": "**Finds them:** a thin girl, **Ennie**, tugs a sleeve on the Spine: \"Are you the ship from the Breach? Mother Sabine prays for people like you. She needs help.\" Or Ma Ketta: \"If you're looking for honest work, the shrine's priest is desperate, pet.\""
     },
     {
      "p": "**The pitch:** {{\"My congregation doubled in a month. I thought it was a miracle. Then twelve of them went down into the Hush and didn't come back. The ones who stayed hum when they pray. The same three notes. Please. Bring them home.\"}}"
     },
     {
      "p": "**Hooks for the players:** the three notes are **Dask's song**. Antonio hears it in the congregation's heads. Ennie (Insight DC 13) secretly wants to go \"down to the singing room\" too."
     },
     {
      "p": "**Next session:** into the Hush. You don't need to prep it for tonight. If they go straight down, use the Hush read-aloud, a dark corridor, 4 × **Hush Mutant** (Bestiary), and end the session at a door that's humming."
     },
     {
      "h": "B · Gitgrabba's banner (fun, fights)"
     },
     {
      "p": "**Giver:** Kaptin Gitgrabba, huge Ork, gold teeth, red coat, a squig on a chain. Very fair, by Ork rules. **Pay:** 2,000₮ + a Special Curio + an Ork favour."
     },
     {
      "p": "**Finds them:** if they fought Da Rusty Fangz at the picket, he's already heard and sends a Gretchin with an invite. Otherwise, a rumour at the Grox, or they wander into the Pit."
     },
     {
      "p": "**The pitch:** {{\"Da Rusty Fangz won me banner at dice. CHEATED. I fink. Can't start a propa war, 'cos dat's for later. You get it back, I owe ya. Orks pay deir debts. Mostly.\"}}"
     },
     {
      "p": "**Ways to do it:** win it back at dice (Sleight of Hand DC 15) · beat their champion in the Pit (Bestiary: **Ork Nob**) · steal it from their bunk-hull (Bestiary: 5 × Ork Boy, 6 × Gretchin, 2 × Attack Squig)."
     },
     {
      "h": "C · Venn's collection (fixes their ship)"
     },
     {
      "p": "**Giver:** Auditor Venn. **Pay:** clears 2,000₮ of their debt."
     },
     {
      "p": "**Finds them:** Venn sends a clerk with a printed invitation: \"Your presence is requested at the Ledger House. Today is the—\""
     },
     {
      "p": "**The pitch:** {{\"An Ork mechanic named Wazbolt owes the Guild three thousand. Collect it, politely, and I'll take two thousand off your schedule. You'd be surprised how much I can be persuaded to forget.\"}}"
     },
     {
      "p": "**The twist:** Wazbolt is broke. But he can **fix the *Reckoner* for free** (saves 6,000₮) if they \"lose\" his debt paperwork. **Their choice:** Venn (debt down) or Wazbolt (ship fixed). Either way someone's annoyed."
     },
     {
      "h": "D · The sit-down (Antonio's spotlight)"
     },
     {
      "p": "**Giver:** Don Lucan Vell, head of the family that owns the Spine. Old-world courtesy. Feeds caged birds."
     },
     {
      "p": "**Finds them:** the morning after they arrive, a boy delivers a **caged songbird** to the ship with a card: {{\"A new family in town should introduce itself. Dinner. The Gilded Grox, back room, eight bells. — L.V.\"}}"
     },
     {
      "p": "**The dinner:** six courses; the birds sing between them. Vell asks about Antonio's family \"back home.\" Then: {{\"Ten percent. Of anything you do on my street.\"}}"
     },
     {
      "ul": [
       "**Agree:** Vell is an ally; Spine shops 10% off; soldiers on loan.",
       "**Negotiate** (Persuasion DC 15): 5%, and Vell leans on the Ledgerers (debt clock −1).",
       "**Refuse:** rival. In 1d4 days a \"warning\" hits the *Reckoner* (a cousin roughed up, a fire in the hold)."
      ]
     },
     {
      "p": "**Hidden layer:** his son **Dario** arrives late, distracted, and hums under his breath. Telepathy DC 14: {{\"Soon I'll be new. Soon Father will be proud.\"}} Telling Vell (with proof) makes him an ally against the Choir."
     },
     {
      "h": "E · Ironjaw's salvage (back to the void)"
     },
     {
      "p": "**Giver:** Dockmaster Ironjaw. **Pay:** 2,500₮ + a month's free berth."
     },
     {
      "p": "**Finds them:** when she inspects their ship at docking (§3), or they visit her crane-cab."
     },
     {
      "p": "**The pitch:** {{\"A Navigator-house yacht, the *Saint Ossian's Lament*, drifted in dead last week. Out in the Hulk Graveyard. I want it stripped before House Strand's scavengers get there. You've got a ship. Of sorts.\"}}"
     },
     {
      "p": "**Inside:** the Rustcrows again (Bestiary: Crowmother Nix + 4 × Rustcrow Scavenger; if they met at the picket, a rematch or a deal), and 3 × **Warp Reflection** (Hollow Choir) in the Navigator's chamber. **Payoff:** proof the dynasty's Navigator was murdered."
     },
     {
      "h": "Rival · Factor Iolo Strand"
     },
     {
      "p": "Charming, rich, never sweats. Two bodyguards. Meets them \"by chance\" at the Grox and offers, very nicely, to **buy their debt**. (That would give House Strand the dynasty's Warrant.) If they refuse, he smiles and starts racing them for every rumour and wreck. He's the one paying the Rustcrows."
     }
    ]
   },
   {
    "id": "7-quick-npc-voices",
    "title": "7 · Quick NPC voices",
    "blocks": [
     {
      "table": [
       [
        "Who",
        "Look",
        "Voice / line"
       ],
       [
        "**Oskar Vay** (berth-master)",
        "Thin, greasy, two data-slates",
        "Calls everyone \"Captain.\" \"Bribe, intentions, or name. Whichever's shorter.\""
       ],
       [
        "**Dockmaster Ironjaw**",
        "Fifties, oil-black coveralls, steel jaw",
        "Blunt, fair. \"You want a berth or a sermon? Sermons are up-spine.\""
       ],
       [
        "**Auditor Venn**",
        "Neat coat, smile, ledger",
        "Always says the date. \"Today is the… Wonderful.\""
       ],
       [
        "**Ma Ketta**",
        "Built like a bulkhead",
        "Calls everyone \"pet.\" \"No blood on my floors. Blood costs extra.\""
       ],
       [
        "**Mother Sabine**",
        "Grey robes, red eyes from no sleep",
        "Soft, kind, cracking. \"Please. They're my people.\""
       ],
       [
        "**Kaptin Gitgrabba**",
        "Huge, gold teeth, red coat, squig",
        "Booming. Laughs at insults; furious at cheating."
       ],
       [
        "**Wazbolt**",
        "Ork mek, goggles, a big hammer",
        "Fixes everything by hitting it. \"Dat's not broke. Dat's *unhit*.\""
       ],
       [
        "**Don Lucan Vell**",
        "Old, silver hair, feeds birds",
        "Quiet, polite, never threatens directly. \"We're all family here.\""
       ],
       [
        "**Factor Strand**",
        "Silk, rings, perfect teeth",
        "Charming. \"Let me take that burden off your hands.\""
       ],
       [
        "**Warden-Capt. Hesk Damarr**",
        "Scarred, unlit cigar",
        "\"I don't care what you did. I care who saw it.\" 200₮ buys a blind eye."
       ],
       [
        "**Brass Uncle** (guns)",
        "Three augmetic arms",
        "Gruff craftsman. Has seen real Inquisitors."
       ],
       [
        "**Gaunt-Ghhul** (xenos)",
        "Hooded, twitchy, smells of vinegar",
        "Speaks in sales pitches. Takes memories, not money."
       ]
      ]
     }
    ]
   },
   {
    "id": "8-table-tools",
    "title": "8 · Table tools",
    "blocks": [
     {
      "h": "Random Footfall moments (d8)"
     },
     {
      "ol": [
       "A deck-quake: gravity drops to half for a minute; everyone floats.",
       "A pickpocket (Sleight of Hand +5). Perception DC 14 to catch.",
       "A press-gang tries to \"recruit\" one of the cousins.",
       "A street preacher shouts that the Maw is closing. People laugh, too nervously.",
       "An Ork brawl spills into the corridor. Join in, bet, or walk round.",
       "A Ledgerer clerk follows them, taking notes.",
       "The lights die across the deck. In the dark, someone hums three notes. The lights come back.",
       "A beggar recognises the Ashgrave crest and spits: \"Your lot left us all to die.\""
      ]
     },
     {
      "h": "Rumours (d6; one per drink, bribe or favour)"
     },
     {
      "ol": [
       "\"Ships that go near the singing in the void don't come back.\"",
       "\"The Ledgerers own half this station and want the other half.\"",
       "\"There's a preacher down in the Hush who can make you new. Remade.\"",
       "\"Gitgrabba lost his banner at dice. He'll pay to get it back.\"",
       "\"A Navigator died on the Ashgrave ship last year. Wasn't the Warp.\"",
       "\"The Maw's been rougher lately. Ships coming through late, or not at all.\""
      ]
     },
     {
      "h": "Heat (if they go murder-hobo; 6 boxes)"
     },
     {
      "table": [
       [
        "They…",
        "Heat"
       ],
       [
        "Brawl, steal, threaten",
        "+1"
       ],
       [
        "Kill someone in public",
        "+2"
       ],
       [
        "Kill a shopkeeper, Warden, or anyone with friends",
        "+3"
       ],
       [
        "Lay low a day / bribe 500₮",
        "−1"
       ]
      ]
     },
     {
      "p": "**2** prices +50%, Wardens trail them · **3** squad: Warden Sergeant + 4 Claw Wardens · **4** 1,000₮ bounty, a Ledgerer Collector hunts them · **5** clamps lock the *Reckoner* · **6** the whole station turns on them."
     },
     {
      "h": "Prices at a glance"
     },
     {
      "p": "Room at the Grox 20₮/night · Berth 50₮/day · Healing Potion 500₮ · Curios roll 200₮ · Full repair 6,000₮ · Partial repair 2,000₮ · Refuel 500₮ · Fake transponder codes 1,500₮ (back room) · Hire an armsman 50₮/week."
     },
     {
      "h": "In the app"
     },
     {
      "ul": [
       "GM screen → Vox: **\"Dock control\"** message for the picket hail.",
       "Shops tab: six Footfall vendors. Use **📣 Show wares** so players see stock.",
       "Map → Footfall locations: Claw docks, Gilded Grox, the Pit, every shop, Ledger House, the Hush.",
       "More detail on everyone: the 22-page Footfall cheat sheet."
      ]
     },
     {
      "h": "After the session"
     },
     {
      "p": "Tell Claude \"log this\": what happened at the picket, what they did with Dask, which berth, which quests they took, whether they noticed the hymn-book, the debt clock, and anything you made up at the table."
     },
     {
      "p": "Not canon unless you use it: Oskar Vay and Bosun Krell are new tonight; rename freely. The new Bestiary entries and the picket map go live once the app update (PR 44) is merged. Ironjaw is written as a woman in earlier prep; swap if you prefer."
     }
    ]
   }
  ]
 }
]/*END*/;
